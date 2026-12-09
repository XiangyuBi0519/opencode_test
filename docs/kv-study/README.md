# Agent KV 场景采集版 OpenCode

实验基线：`packages/opencode` 1.17.11，基线提交 `cd56c51e2d1fabe59e88d7128bb24e546a452053`，Bun **1.3.14**。使用旧版 session + AI SDK + HTTP OpenAI compatible 调用链。不要改用 `packages/cli` 或从官方安装脚本安装，否则不会运行本分支的改动。

这是场景观测版本：采集请求、工具执行和会话事件，向模型请求添加关联头。没有实现 KV pin、TTL、调度、release 或 HBM 管理，不改变已有压缩算法。采集默认关闭。

## Windows EXE 运行方式（无需 Bun）

拿到本分支构建的 Windows x64 ZIP 后，解压到独立目录。包内应包含 `opencode.exe`、`start-kv-study.cmd`、本说明、模型配置示例、代码提交号及 SHA256 校验文件。无需在公司电脑执行 bun install，也不需要覆盖原有官方 OpenCode。

在解压目录打开 PowerShell，执行：

```powershell
.\opencode.exe --version
.\start-kv-study.cmd "C:\你的测试项目"
```

启动脚本默认开启采集，日志写到 EXE 旁的 `kv-study-output\run-001`。可以提前设置 `$env:OPENCODE_KV_TRACE_DIR` 和 `$env:OPENCODE_KV_RUN_ID` 覆盖默认值。公司模型地址和鉴权仍需正常配置。EXE 没有内嵌 Web UI；本包面向终端 CLI。工具运行所需的 Git、shell、MCP 服务仍需在目标电脑准备，动态插件和额外工具的首次安装也可能需要网络。

交叉编译产物不能在 macOS 上完成 Windows 启动检查，交付时应单独说明实际完成的验证。请先执行 `--version` 再开展模型联调。

开发者构建：安装仓库依赖后，在 `packages/opencode` 运行 `bun run script/build.ts --target=windows-x64 --skip-embed-web-ui`。原有 `--single` 行为保持不变。`windows-build.workflow.yml` 是可选的 GitHub Actions 模板，须放到 `.github/workflows/` 才会执行；当前自动推送凭据没有 workflow 权限，未启用。

## 公司电脑安装与启动

### Windows（PowerShell）

本基线包含 Windows 构建目标；新增采集使用 Node/Bun 跨平台 API，无 macOS 专用依赖。但本分支尚未在 Windows 完成安装及端到端验证。

准备 Git for Windows 和 Bun **1.3.14**。Bun 的 Windows 系统要求及指定版本安装方法见[官方安装文档](https://bun.sh/docs/installation)；不要使用下面 POSIX 示例的 `export`。在 PowerShell 中运行：

```powershell
git clone --branch codex/kv-retention-analysis --single-branch https://github.com/XiangyuBi0519/opencode_test.git
Set-Location opencode_test
bun --version # 应为 1.3.14
bun install --frozen-lockfile

$env:OPENCODE_KV_TRACE_DIR = Join-Path (Get-Location).Path "kv-study-output\run-001"
$env:OPENCODE_KV_RUN_ID = "run-001"
$env:OPENCODE_EXPERIMENTAL = "false"
$env:OPENCODE_EXPERIMENTAL_NATIVE_LLM = "false"
bun run dev
```

新模型配置的环境变量同样用 `$env:KV_STUDY_BASE_URL = "https://你的服务/v1"` 和 `$env:KV_STUDY_API_KEY = "你的密钥"` 设置（不要将真实密钥提交到仓库）。日志目录也可以直接指定为 `C:\kv-study\run-001` 等绝对路径。

请在 Windows 本机执行依赖安装，不要从 macOS/Linux 复制 node_modules。Agent 任务依赖的 shell、Git、编译器和 MCP 工具需在公司电脑可用；该基线的 Windows shell 支持 PowerShell、pwsh 和 Git Bash。如果任务依赖 Bash 命令，安装 Git Bash 并确认路径，必要时设置 `$env:OPENCODE_GIT_BASH_PATH = "C:\Program Files\Git\bin\bash.exe"`（以实际安装位置为准）。

关闭采集：`Remove-Item Env:OPENCODE_KV_TRACE_DIR -ErrorAction SilentlyContinue`，然后重启 OpenCode。这些 `$env:` 设置只作用于当前 PowerShell 及其启动的子进程。

### macOS / Linux（POSIX shell）

```sh
git clone --branch codex/kv-retention-analysis --single-branch https://github.com/XiangyuBi0519/opencode_test.git
cd opencode_test
bun --version # 应为 1.3.14
bun install --frozen-lockfile

# 在此仓库根目录运行；日志目录必须是绝对路径。
export OPENCODE_KV_TRACE_DIR="$PWD/kv-study-output/run-001"
export OPENCODE_KV_RUN_ID=run-001
export OPENCODE_EXPERIMENTAL=false
export OPENCODE_EXPERIMENTAL_NATIVE_LLM=false
bun run dev
```

按现有公司模型配置接入服务即可。如需新的 OpenAI compatible 配置，复制 `config.example.json` 为项目的 `opencode.json`，替换 **三处** `YOUR_MODEL_ID`，设置 `KV_STUDY_BASE_URL`（包含 `/v1`）与 `KV_STUDY_API_KEY`。`small_model` 也指向公司模型，避免标题请求跑到其他服务。模型的上下文/输出长度与工具调用能力需按部署填写确认，示例未预设。

已有安装再次拉取：`git fetch origin`，`git switch codex/kv-retention-analysis`，`git pull --ff-only`，然后重新执行 `bun install --frozen-lockfile`。用 `git rev-parse HEAD` 记录实验代码版本。

非交互任务可用 `bun run dev run "你的测试任务"`。服务模式用 `bun run dev serve --hostname 127.0.0.1 --port 4106`；环境变量必须设置在实际执行模型调用的服务进程。测试项目目录可通过项目内配置及正常 OpenCode 工作目录选项指定。

## 输出与请求头

每进程一个 `<pid>-<uuid>.jsonl` 文件，schema_version=1，逐行 JSON。包含 run_id、process_id、sequence、wall_time_ms 和 monotonic_ns。单进程队列上限 4096，满时丢弃并补记 `trace.dropped`；写入失败会输出一次固定警告并停用写入，不抛给业务调用。CLI 正常退出前 flush；强杀、崩溃或断电可能留下不完整配对。日志无轮转，请按实验管理目录容量。

启用采集后，每次 AI SDK `doStream` 尝试携带：

| Header                     | 用途                                                                                             |
| -------------------------- | ------------------------------------------------------------------------------------------------ |
| `x-deveco-agent`           | title / compaction / summary / plan，其余 agent（包括子 agent）归为 build；真实 agent 名另存日志 |
| `x-kv-study-request-id`    | 每次 SDK 尝试的新 UUID，重试会变化                                                               |
| `x-kv-study-model-call-id` | 同一逻辑模型调用的 UUID，SDK 重试间保持                                                          |
| `x-kv-study-session-id`    | OpenCode 会话 ID                                                                                 |

会替换同名头（忽略大小写），其余头保持。没有设置采集目录时不添加或覆盖这些头。如果公司代理以这些头触发既有策略，该策略仍会生效；采集模块自身不发送 release。需要代理转发关联头，并在服务端记录，才能把 CLI 时间线与 KV 指标连接起来。

## 事件含义

| 事件                                                     | 含义与限制                                                                                                                    |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `request.started` / `request.finished`                   | SDK 模型边界；含完成/错误/取消及耗时。不是服务端排队、prefill 或 decode 的独立耗时                                            |
| `request.first_event`                                    | 收到首个 provider stream 事件，可能是元数据                                                                                   |
| `request.first_output`                                   | 收到首个文本、推理或工具输入/调用事件；不是严格的可见文本 TTFT                                                                |
| `request.tool_call`                                      | tool_call_id + tool_name，与工具执行事件连接                                                                                  |
| `tool.started` / `tool.finished`                         | 包括工具包装层、插件、权限等待和实际工具执行；本地工具及 MCP，含失败/取消。显式 Task 子任务也记录；不能把并行工具耗时简单相加 |
| `session.created` / `session.forked` / `session.deleted` | 会话生命周期；fork 的 parent_session_id 表示来源                                                                              |
| `session.status`                                         | busy/idle/retry 等状态，idle **不代表会话结束**                                                                               |
| `compaction.started`                                     | 开始生成压缩摘要，尚未证明压缩已生效                                                                                          |
| `compaction.committed`                                   | 原有 Compacted 事件成功发布后的标记，附摘要/来源消息 ID                                                                       |
| `runtime.unsupported`                                    | 走了 native runtime，此版本不提供该链路的请求观测                                                                             |

普通请求按 session_id + message_id 关联，对具体工具再加 tool_call_id；父子会话用 parent_session_id。标题等辅助请求的 message_id 可引用源用户消息，request_type 用于排除它们。缓存 tokens 只保存 provider 明确返回的 usage；缺失则不填、usage_source=unavailable，不能按零命中解释，也不能当作真实 HBM 驻留指标。不记录提示词、工具参数/返回正文、鉴权头或错误正文；会话 ID、模型名、agent/tool 名仍属实验元数据。

首轮建议执行短工具、长工具、并行工具、工具失败/取消、子 agent、一次压缩和一次恢复旧会话。分析“工具等待窗口”应合并同一会话的重叠工具区间，并区分模型请求是否仍在进行。流式模型输出与工具执行可以重叠，不能直接以 request.finished 到下次 request.started 代替整个工具等待。

本版提供原始时间线，尚未给出 TTL 推荐或收益估计；缓存保留的收益仍需服务端缓存命中、重算 tokens、排队和显存占用指标验证。

## 检查

无需完整依赖、无需连接模型的采集模块检查（Node 24）：

```sh
node --test docs/kv-study/recorder.test.mjs
```

安装依赖后在包目录检查整包类型：

```sh
cd packages/opencode
bun typecheck
```

已在 macOS 构建机安装 Bun 1.3.14 和完整依赖，完成独立 recorder 的 5 项检查及 packages/opencode 整包类型检查。Windows EXE 的运行、真实 HTTP 头、工具时序与压缩流程仍需公司电脑验证。关闭实验只需取消 `OPENCODE_KV_TRACE_DIR` 后重启进程。
