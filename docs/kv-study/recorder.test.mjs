import { test } from "node:test"
import assert from "node:assert/strict"
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { stripTypeScriptTypes } from "node:module"

// Load the real, dependency-free recorder; omit only its Bun namespace re-export.
const source = await readFile(new URL("../../packages/opencode/src/session/kv-study.ts", import.meta.url), "utf8")
const code = stripTypeScriptTypes(source.replace('export * as KvStudy from "./kv-study"', ""))
const directory = await mkdtemp(path.join(tmpdir(), "opencode-kv-study-"))
process.env.OPENCODE_KV_TRACE_DIR = directory
const study = await import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`)
const fields = { session_id: "session", model_call_id: "call", request_type: "build" }

test("recorder bounds its queue, drops payload fields and flushes", async () => {
  const recorder = study.createRecorder(directory, "bounded", 2)
  recorder.emit("example", { session_id: "s", prompt: "SECRET", duration_ms: Infinity })
  recorder.emit("example")
  recorder.emit("overflow")
  await recorder.flush()
  const raw = await readFile(recorder.file, "utf8")
  assert.equal(raw.includes("SECRET"), false)
  const events = raw.trim().split("\n").map(JSON.parse)
  assert.equal(events.length, 3)
  assert.equal(events.at(-1).type, "trace.dropped")
  assert.equal(events.at(-1).dropped_events, 1)
  assert.equal("duration_ms" in events[0], false)
})

test("requests preserve streams, classify headers and distinguish attempts", async () => {
  const headers = []
  const parts = [
    { type: "text-delta", delta: "PRIVATE" },
    { type: "finish", usage: { inputTokens: { total: 50, cacheRead: 40 }, outputTokens: { total: 3 } } },
  ]
  for (let attempt = 0; attempt < 2; attempt++) {
    const result = await study.request(
      fields,
      { "X-Deveco-Agent": "wrong", authorization: "secret" },
      async (value) => {
        headers.push(value)
        return { marker: 42, stream: ReadableStream.from(parts) }
      },
    )
    assert.equal(result.marker, 42)
    assert.deepEqual(await Array.fromAsync(result.stream), parts)
  }
  assert.equal(headers[0]["x-deveco-agent"], "build")
  assert.equal(headers[0]["X-Deveco-Agent"], undefined)
  assert.equal(headers[0].authorization, "secret")
  assert.notEqual(headers[0]["x-kv-study-request-id"], headers[1]["x-kv-study-request-id"])
})

test("errors, cancellation and tool results retain behavior", async () => {
  const error = new Error("private failure")
  await assert.rejects(
    study.request(fields, {}, () => Promise.reject(error)),
    (value) => value === error,
  )
  const result = await study.request(fields, {}, async () => ({ stream: new ReadableStream() }))
  await result.stream.cancel()
  assert.equal(await study.tool({ tool_name: "ok" }, () => Promise.resolve(7)), 7)
  await assert.rejects(
    study.tool({ tool_name: "bad" }, () => Promise.reject(error)),
    (value) => value === error,
  )
  assert.throws(
    () =>
      study.tool({ tool_name: "sync" }, () => {
        throw error
      }),
    (value) => value === error,
  )
  const iterable = study.tool({ tool_name: "streaming" }, async function* () {
    yield 1
    yield 2
  })
  assert.deepEqual(await Array.fromAsync(iterable), [1, 2])
})

test("recorded boundaries contain usage without model payloads", async () => {
  await study.flush()
  const files = (await readdir(directory)).filter((file) => file.endsWith(".jsonl"))
  const raw = (await Promise.all(files.map((file) => readFile(path.join(directory, file), "utf8")))).join("")
  assert.equal(/PRIVATE|private failure|authorization|secret/.test(raw), false)
  const events = raw.trim().split("\n").map(JSON.parse)
  const finished = events.filter((event) => event.type === "request.finished")
  assert.equal(finished.length, 4)
  assert.equal(finished[0].cache_read_tokens, 40)
  assert.deepEqual(
    finished.map((event) => event.status),
    ["completed", "completed", "error", "cancelled"],
  )
  assert.equal(events.filter((event) => event.type === "tool.finished").length, 4)
  assert.equal(study.requestType("compaction"), "compaction")
  assert.equal(study.requestType("explore"), "build")
  await rm(directory, { recursive: true, force: true })
})

test("disabled collection preserves existing headers and tool identity", async () => {
  delete process.env.OPENCODE_KV_TRACE_DIR
  const disabled = await import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}#disabled`)
  const headers = { "x-deveco-agent": "existing" }
  await disabled.request(fields, headers, async (value) => {
    assert.equal(value, headers)
    return { stream: ReadableStream.from([]) }
  })
  const promise = Promise.resolve(42)
  assert.equal(
    disabled.tool({}, () => promise),
    promise,
  )
})
