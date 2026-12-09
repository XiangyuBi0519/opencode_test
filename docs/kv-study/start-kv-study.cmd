@echo off
setlocal
if not defined OPENCODE_KV_TRACE_DIR set "OPENCODE_KV_TRACE_DIR=%~dp0kv-study-output\run-001"
if not defined OPENCODE_KV_RUN_ID set "OPENCODE_KV_RUN_ID=run-001"
set "OPENCODE_EXPERIMENTAL=false"
set "OPENCODE_EXPERIMENTAL_NATIVE_LLM=false"
"%~dp0opencode.exe" %*
exit /b %errorlevel%
