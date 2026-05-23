// src/agents/agentConfig.js
// Defines all specialist agents in the multi-agent system

export const AGENTS = {
  orchestrator: {
    key: 'orchestrator',
    name: 'Orchestrator',
    fullName: 'Orchestrator Agent',
    icon: '⚙️',
    color: '#7C3AED',
    bgColor: '#EDE9FE',
    description: 'Routes commands to specialist agents',
  },
  dev: {
    key: 'dev',
    name: 'Dev Agent',
    fullName: 'Dev Agent',
    icon: '💻',
    color: '#059669',
    bgColor: '#D1FAE5',
    description: 'Opens projects, scaffolds code, builds features',
  },
  debug: {
    key: 'debug',
    name: 'Debug Agent',
    fullName: 'Debug Agent',
    icon: '🐛',
    color: '#D97706',
    bgColor: '#FEF3C7',
    description: 'Analyzes errors, stack traces, and runtime issues',
  },
  deploy: {
    key: 'deploy',
    name: 'Deploy Agent',
    fullName: 'Deploy Agent',
    icon: '🚀',
    color: '#DB2777',
    bgColor: '#FCE7F3',
    description: 'Handles CI/CD, Docker, Vercel deployments',
  },
  analyst: {
    key: 'analyst',
    name: 'Analyst Agent',
    fullName: 'Analyst Agent',
    icon: '📊',
    color: '#2563EB',
    bgColor: '#DBEAFE',
    description: 'Summarizes folders, reads files, analyzes codebases',
  },
  ppt: {
    key: 'ppt',
    name: 'PPT Agent',
    fullName: 'PPT Agent',
    icon: '📑',
    color: '#DC2626',
    bgColor: '#FEE2E2',
    description: 'Creates presentation outlines and slide structures',
  },
};

export const AGENT_KEYS = Object.keys(AGENTS);

export const QUICK_COMMANDS = [
  { label: '📂 open project', command: 'open my project' },
  { label: '🐛 debug this', command: 'debug this code' },
  { label: '🚀 deploy app', command: 'deploy this app to production' },
  { label: '📁 summarize', command: 'summarize folder structure' },
  { label: '📊 make ppt', command: 'make a ppt on AI trends 2025' },
];

export const SIDEBAR_COMMANDS = [
  { icon: '📂', label: 'open my project', command: 'open my project' },
  { icon: '🐛', label: 'debug this', command: 'debug this code' },
  { icon: '🚀', label: 'deploy this app', command: 'deploy this app' },
  { icon: '📁', label: 'summarize folder', command: 'summarize folder' },
  { icon: '📊', label: 'make ppt', command: 'make a ppt on AI trends 2025' },
];
