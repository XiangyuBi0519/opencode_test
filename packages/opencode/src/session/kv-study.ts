import type { LanguageModelV3StreamPart, LanguageModelV3StreamResult } from "@ai-sdk/provider"
import { randomUUID } from "node:crypto"
import { appendFile, mkdir } from "node:fs/promises"
import path from "node:path"

type Value = string | number | boolean | null | undefined
export type Fields = Record<string, Value>

const keys = new Set([
  "session_id",
  "parent_session_id",
  "message_id",
  "parent_message_id",
  "model_call_id",
  "request_id",
  "provider_id",
  "model_id",
  "agent",
  "request_type",
  "runtime",
  "tool_call_id",
  "tool_name",
  "status",
  "result",
  "reason",
  "duration_ms",
  "input_tokens",
  "output_tokens",
  "reasoning_tokens",
  "cache_read_tokens",
  "cache_write_tokens",
  "usage_source",
  "request_scope",
  "dropped_events",
  "source_message_id",
  "summary_message_id",
  "auto",
  "overflow",
  "response_id",
  "http_status",
  "request_message_count",
  "tool_count",
])

/** A bounded, per-process sink. It never writes payloads or fails a model request. */
export function createRecorder(directory: string, runID: string, limit = 4096) {
  const processID = randomUUID()
  const file = path.join(directory, `${process.pid}-${processID}.jsonl`)
  const queue: string[] = []
  let sequence = 0
  let dropped = 0
  let failed = false
  let pending: Promise<void> | undefined

  function emit(type: string, input: Fields = {}) {
    if (failed) return
    if (queue.length >= limit) {
      dropped++
      return
    }
    const fields = Object.fromEntries(
      Object.entries(input).filter(
        ([key, value]) => keys.has(key) && (typeof value !== "number" || Number.isFinite(value)),
      ),
    )
    queue.push(
      JSON.stringify({
        ...fields,
        schema_version: 1,
        type,
        run_id: runID,
        process_id: processID,
        pid: process.pid,
        sequence: ++sequence,
        wall_time_ms: Date.now(),
        monotonic_ns: process.hrtime.bigint().toString(),
      }) + "\n",
    )
    schedule()
  }

  async function write() {
    await mkdir(directory, { recursive: true, mode: 0o700 })
    while (queue.length) {
      const batch = queue.splice(0, 256).join("")
      await appendFile(file, batch, { mode: 0o600 })
      if (dropped) {
        const count = dropped
        dropped = 0
        emit("trace.dropped", { dropped_events: count })
      }
    }
  }

  function schedule() {
    if (pending || failed) return
    pending = Promise.resolve()
      .then(write)
      .catch(() => {
        failed = true
        queue.length = 0
        // Do not include filesystem errors: paths and error strings may contain user data.
        process.stderr.write("[kv-study] Trace output failed; collection disabled for this process.\n")
      })
      .finally(() => {
        pending = undefined
        if (queue.length) schedule()
      })
  }

  return {
    file,
    emit(type: string, input: Fields = {}) {
      emit(type, input)
    },
    async flush() {
      while (pending) await pending
    },
  }
}

type Recorder = ReturnType<typeof createRecorder>
let recorder: Recorder | false | undefined

function get() {
  if (recorder !== undefined) return recorder || undefined
  const directory = process.env.OPENCODE_KV_TRACE_DIR
  if (!directory) {
    recorder = false
    return
  }
  if (!path.isAbsolute(directory)) {
    process.stderr.write("[kv-study] OPENCODE_KV_TRACE_DIR must be absolute; collection disabled.\n")
    recorder = false
    return
  }
  recorder = createRecorder(directory, process.env.OPENCODE_KV_RUN_ID || randomUUID())
  recorder.emit("trace.started", { runtime: "packages/opencode; ai-sdk instrumentation" })
  return recorder
}

export function enabled() {
  return !!get()
}
export function emit(type: string, fields: Fields = {}) {
  get()?.emit(type, fields)
}
export async function flush() {
  await get()?.flush()
}

export function requestType(agent: string) {
  if (["title", "compaction", "summary", "plan"].includes(agent)) return agent
  return "build"
}

export function usage(value: unknown): Fields {
  if (!value || typeof value !== "object") return { usage_source: "unavailable" }
  const item = value as Record<string, unknown>
  const input = item.inputTokens
  const output = item.outputTokens
  const details = input && typeof input === "object" ? (input as Record<string, unknown>) : {}
  const outputs = output && typeof output === "object" ? (output as Record<string, unknown>) : {}
  const numbers = {
    input_tokens: typeof input === "number" ? input : details.total,
    output_tokens: typeof output === "number" ? output : outputs.total,
    reasoning_tokens: outputs.reasoning ?? item.reasoningTokens,
    cache_read_tokens: details.cacheRead ?? item.cacheReadInputTokens,
    cache_write_tokens: details.cacheWrite ?? item.cacheWriteInputTokens,
  }
  const fields = Object.fromEntries(
    Object.entries(numbers).filter(([, n]) => typeof n === "number" && Number.isFinite(n) && n >= 0),
  )
  return { ...fields, usage_source: Object.keys(fields).length ? "provider_usage" : "unavailable" }
}

/** Wrap the SDK model boundary, so retries get different request IDs. */
export async function request(
  fields: Fields,
  headers: Record<string, string | undefined> | undefined,
  execute: (headers: Record<string, string | undefined>) => PromiseLike<LanguageModelV3StreamResult>,
  signal?: AbortSignal,
): Promise<LanguageModelV3StreamResult> {
  if (!enabled()) return execute(headers ?? {})
  const requestID = randomUUID()
  const context = { ...fields, request_id: requestID, request_scope: "sdk_doStream" }
  const started = performance.now()
  const next = { ...headers }
  for (const key of Object.keys(next)) {
    if (
      ["x-deveco-agent", "x-kv-study-request-id", "x-kv-study-model-call-id", "x-kv-study-session-id"].includes(
        key.toLowerCase(),
      )
    )
      delete next[key]
  }
  next["x-deveco-agent"] = String(fields.request_type)
  next["x-kv-study-request-id"] = requestID
  next["x-kv-study-model-call-id"] = String(fields.model_call_id)
  next["x-kv-study-session-id"] = String(fields.session_id)
  emit("request.started", context)
  let ended = false
  let first = false
  let output = false
  let resultUsage: Fields = { usage_source: "unavailable" }
  const end = (status: string) => {
    if (ended) return
    ended = true
    signal?.removeEventListener("abort", abort)
    emit("request.finished", { ...context, ...resultUsage, status, duration_ms: performance.now() - started })
  }
  const abort = () => end("cancelled")
  signal?.addEventListener("abort", abort, { once: true })
  if (signal?.aborted) abort()
  try {
    const result = await execute(next)
    const reader = result.stream.getReader()
    return {
      ...result,
      stream: new ReadableStream<LanguageModelV3StreamPart>({
        async pull(controller) {
          try {
            const chunk = await reader.read()
            if (chunk.done) {
              end("completed")
              controller.close()
              return
            }
            if (!first) {
              first = true
              emit("request.first_event", context)
            }
            const item = chunk.value as { type?: string; usage?: unknown; toolCallId?: string; toolName?: string }
            if (
              !output &&
              ["text-delta", "reasoning-delta", "tool-input-delta", "tool-call"].includes(item.type ?? "")
            ) {
              output = true
              emit("request.first_output", context)
            }
            if (item.type === "tool-call")
              emit("request.tool_call", { ...context, tool_call_id: item.toolCallId, tool_name: item.toolName })
            if (item.type === "finish") resultUsage = usage(item.usage)
            if (item.type === "error") end(signal?.aborted ? "cancelled" : "error")
            controller.enqueue(chunk.value)
          } catch (error) {
            end(signal?.aborted ? "cancelled" : "error")
            controller.error(error)
          }
        },
        async cancel(reason) {
          end("cancelled")
          await reader.cancel(reason)
        },
      }),
    }
  } catch (error) {
    end(signal?.aborted ? "cancelled" : "error")
    throw error
  }
}

/** Observe constructed OpenCode tools without changing values or thrown errors. */
export function tool<T>(fields: Fields, execute: () => T, signal?: AbortSignal): T {
  if (!enabled()) return execute()
  const started = performance.now()
  emit("tool.started", fields)
  const finish = (status: string) =>
    emit("tool.finished", { ...fields, status, duration_ms: performance.now() - started })
  try {
    const value = execute()
    if (value && typeof value === "object" && Symbol.asyncIterator in value) {
      const iterable = value as unknown as AsyncIterable<unknown>
      return (async function* () {
        let status = "cancelled"
        try {
          yield* iterable
          status = signal?.aborted ? "cancelled" : "completed"
        } catch (error) {
          status = signal?.aborted ? "cancelled" : "error"
          throw error
        } finally {
          finish(status)
        }
      })() as T
    }
    if (value && typeof value === "object" && "then" in value && typeof value.then === "function") {
      return Promise.resolve(value).then(
        (result) => {
          finish(signal?.aborted ? "cancelled" : "completed")
          return result
        },
        (error) => {
          finish(signal?.aborted ? "cancelled" : "error")
          throw error
        },
      ) as T
    }
    finish(signal?.aborted ? "cancelled" : "completed")
    return value
  } catch (error) {
    finish(signal?.aborted ? "cancelled" : "error")
    throw error
  }
}

export * as KvStudy from "./kv-study"
