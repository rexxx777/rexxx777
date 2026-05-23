# 🤖 Agentic AI OS

A desktop-like **multi-agent AI operating system** powered by Anthropic's Claude API. Built as a showcase of agentic AI systems, orchestrator patterns, and real-time multi-agent routing.

![AgentOS Demo](./public/demo.png)

## ✨ Features

- **Multi-Agent System** — 5 specialist agents (Dev, Debug, Deploy, Analyst, PPT) + Orchestrator
- **Smart Routing** — Orchestrator auto-routes commands to the right agent
- **Terminal Output** — Realistic tool/command output per agent
- **Conversation History** — Full multi-turn chat with context
- **Real-time UI** — Animated agent status, thinking states, progress indicators
- **Claude API Powered** — Uses `claude-sonnet-4-20250514` with structured JSON prompting

## 🧠 Architecture

```
User Command
     │
     ▼
Orchestrator Agent  ──── intent detection ────►  Route to specialist
     │
     ├── Dev Agent        → open project, build, scaffold
     ├── Debug Agent      → error analysis, stack traces
     ├── Deploy Agent     → CI/CD, Vercel, Docker
     ├── Analyst Agent    → summarize folder, file analysis
     └── PPT Agent        → slide outlines, presentations
```

## 🚀 Getting Started

### Prerequisites
- Node.js >= 16
- Anthropic API key → [console.anthropic.com](https://console.anthropic.com)

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/agentic-ai-os.git
cd agentic-ai-os
npm install
cp .env.example .env
# Add your API key to .env
npm start
```

## 📁 Project Structure

```
src/
├── agents/
│   ├── agentConfig.js       # Agent definitions & metadata
│   └── systemPrompt.js      # Claude system prompt
├── components/
│   ├── Sidebar.jsx          # Agent list + command shortcuts
│   ├── TopBar.jsx           # Active agent display
│   ├── ChatArea.jsx         # Message thread
│   ├── MessageBubble.jsx    # Individual message + tool output
│   ├── InputBar.jsx         # Command input + quick chips
│   └── ThinkingIndicator.jsx
├── hooks/
│   └── useAgentChat.js      # Core chat + API logic
├── utils/
│   └── intentDetector.js    # Client-side agent routing
├── styles/
│   └── global.css
└── App.jsx
```

## 🛠️ Tech Stack

- **React 18** — UI framework
- **Anthropic Claude API** — claude-sonnet-4-20250514
- **Structured JSON Prompting** — deterministic agent responses
- **CSS Variables** — theme system (light/dark ready)

## 📄 License

MIT
