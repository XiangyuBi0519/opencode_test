```
iex "& {$(irm https://bun.com/install.ps1)} -Version 1.3.14"
```

----
```
$env:OPENCODE_KV_TRACE_DIR = Join-Path (Get-Location).Path "kv-study-output\run-001"
$env:OPENCODE_KV_RUN_ID = "run-001"
$env:OPENCODE_EXPERIMENTAL = "false"
$env:OPENCODE_EXPERIMENTAL_NATIVE_LLM = "false"

bun run dev
```
