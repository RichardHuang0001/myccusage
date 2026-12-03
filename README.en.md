# myccusage

[English](README.en.md) | [中文](README.md)

[![PyPI Version](https://img.shields.io/pypi/v/myccusage.svg)](https://pypi.org/project/myccusage/)
[![Python Version](https://img.shields.io/badge/python-3.8%2B-blue.svg)](https://www.python.org/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

`myccusage` is a lightweight, local usage analytics and cost ledger for AI coding assistants.

If you write code with tools like Claude Code, Google Antigravity, or OpenAI Codex, `myccusage` aggregates your local session logs to track Token consumption, monitor Prompt Cache (KV Cache) hit rates, and estimate equivalent costs using pricing models such as DeepSeek or Gemini.

The tool runs entirely locally by parsing local log files in read-only mode, without uploading any code or prompts. When you close the browser tab, the background web server shuts down automatically to free system resources.

---

## Preview

### Usage Overview & Trends
View total token throughput, cache hit rates, cost estimates, daily usage charts, and token distributions.

![Usage Overview Dashboard](docs/images/dashboard-overview.png)

### Daily Usage by Provider and Model
The overview stacks daily token usage by model, grouping the legend with provider icons and brand-inspired colours. Gradients and patterns distinguish models from the same provider, larger segments show the provider icon, daily totals remain above the bars, and unrecognized models use neutral colours. The chart below uses sample data.

![Daily token usage grouped by provider and model](docs/images/model-brand-trend.png)

### Session Ledger & Breakdowns
Automatically resolves human-readable session titles, with weekly/daily subtotals and per-session hit rates and cost metrics.

![Session Details Ledger](docs/images/dashboard-details.png)

### macOS Dock Popover
Click the Dock icon to see today's usage for each agent. The values shown are examples; the frosted background varies with the desktop.

![macOS Dock popover preview](docs/images/dock-popover-preview.png)

---

## Features

- **Multi-Agent Support**: Aggregates usage data across Google Antigravity, Claude Code, Hermes Agent, OpenAI Codex, Grok, Pi Agent, OpenCode, WorkBuddy, and DeepSeek Harness.
- **Token Breakdown & Cost Estimation**: Details Input, Output, and Cache tokens, with configurable pricing models (e.g., DeepSeek-V4.1-Flash, Gemini 3.8 Flash).
- **Prompt Cache Analytics**: Visualizes KV cache hit rates to help you see how much context caching actually saves.
- **Readable Session Titles**: Parses local SQLite / JSONL / Protobuf metadata to display actual task titles instead of cryptic UUIDs.
- **Dual Tracking Modes**:
  - **Daily Ledger (`-d`)**: Accurate daily slicing to prevent cross-day metric drift, complete with daily and weekly subtotals.
  - **Project Lifetime (`-s`)**: Aggregates total token consumption per session or project.
- **Local & Low Overhead**:
  - 100% offline and read-only analysis without remote network requests.
  - Local slice caching for fast loading even with large historical logs.
  - Web service shuts down within 30 seconds after the browser tab is closed.

---

## Installation
 
### Install via pip directly (Zero Node.js / ccusage dependency)

`myccusage` now comes with high-performance native Python parsers for all supported agents. **No Node.js or external `ccusage` CLI is required**:

```bash
pip install myccusage
```

For users in China, you can use the Tsinghua PyPI mirror for faster downloads:
```bash
pip install -i https://pypi.tuna.tsinghua.edu.cn/simple myccusage
```

---

## Usage

### Local Web Dashboard

Run the following command to open the dashboard in your default browser:

```bash
# Launch local Web Dashboard
ccu web
# or
myccusage ui
```
Default URL: `http://127.0.0.1:8488`.

### Command Line Interface (CLI)

Full support for ultra-concise command **`ccu`** with natural positional arguments (no `--` required):

```bash
# 1. Zero-argument overview (today's token volume and costs across all agents)
ccu

# 2. View daily ledgers for specific agents
ccu agy             # Google Antigravity
ccu claude          # Claude Code
ccu codex           # OpenAI Codex
ccu workbuddy       # WorkBuddy
ccu dsh             # DeepSeek Harness
ccu grok            # Grok

# 3. View project lifetime totals (-s)
ccu agy -s

# 4. Sort by token volume descending (-t)
ccu agy -s -t
```

#### Quick Command Reference

| Concise Command | Original Flag | Description |
| :--- | :--- | :--- |
| `ccu` | `myccusage` | **Today's Overview**: Total tokens, cache hit rate & costs across all agents |
| `ccu agy` | `myccusage --agy` | View Antigravity daily usage ledger (default daily slices) |
| `ccu agy -s` | `myccusage --agy -s` | View Antigravity project lifetime summary |
| `ccu claude` | `myccusage --claude` | View Claude Code daily ledger |
| `ccu codex` | `myccusage --codex` | View OpenAI Codex ledger |
| `ccu web` | `myccusage --web` | Launch local Web Dashboard and open browser automatically |
| `ccu -t` | `myccusage -t` | Sort by token consumption descending |

#### Common CLI Flags

| Flag | Description |
| :--- | :--- |
| `dock`, `--dock` | Launch native macOS Dock persistent status app (auto-builds in 2s) |
| `ui` / `--web` | Launch local Web dashboard in browser |
| `--agy` / `--claude` / `--hermes` / ... | Select specific agent |
| `-d`, `--daily` | Daily ledger mode (default) with daily & weekly subtotals |
| `-s`, `--session` | Project lifetime mode aggregating total token consumption |
| `-t`, `--tokens` | Sort by token consumption descending |

---

### macOS Native Dock Status App (Optional)

`myccusage` includes a native macOS Dock companion app (`myccusage.app`):
- **Dynamic Dock Tile**: Updates every 60s with ~0% CPU overhead (5ms tick via per-agent mtime fingerprinting). Large centered token count, 100M daily goal progress bar, and KV Cache hit rate outer ring.
- **Glassmorphic Floating Popover**: Clicking the Dock icon pops up a native frosted-glass card pointing directly at the Dock icon, displaying per-agent breakdown and quick links.
- **One-Command Launch**:
  ```bash
  myccusage dock
  ```
  Or build manually:
  ```bash
  bash macos/build_app.sh
  open dist/myccusage.app
  ```

---

## Development & Internal Docs

For caching architecture, pricing schemas, and adding new agent adapters, please refer to:
👉 [README.agent.md](README.agent.md)

---

## License

Released under the [MIT License](LICENSE).
