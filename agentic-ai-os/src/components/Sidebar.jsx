// src/components/Sidebar.jsx
import React from 'react';
import { AGENTS, SIDEBAR_COMMANDS } from '../agents/agentConfig';

export default function Sidebar({ activeAgent, onCommand }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="brand">
          <div className="brand-icon">⚙️</div>
          <div>
            <div className="brand-name">AgentOS</div>
            <div className="brand-sub">Multi-Agent System</div>
          </div>
        </div>
      </div>

      <nav className="agents-nav">
        <div className="section-label">Active Agents</div>
        {Object.values(AGENTS).map((agent) => (
          <div
            key={agent.key}
            className={`agent-pill ${activeAgent === agent.key ? 'active' : ''}`}
            style={activeAgent === agent.key ? { borderLeft: `3px solid ${agent.color}` } : {}}
          >
            <span className="agent-icon">{agent.icon}</span>
            <div className="agent-info">
              <span className="agent-name">{agent.name}</span>
              <span className="agent-desc">{agent.description}</span>
            </div>
            <span
              className="agent-status-dot"
              style={{ background: activeAgent === agent.key ? agent.color : '#ccc' }}
            />
          </div>
        ))}
      </nav>

      <div className="cmd-shortcuts">
        <div className="section-label">Commands</div>
        {SIDEBAR_COMMANDS.map(({ icon, label, command }) => (
          <button
            key={label}
            className="cmd-chip"
            onClick={() => onCommand(command)}
          >
            <span>{icon}</span>
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="status-row">
          <span className="status-dot" />
          <span>All agents online</span>
        </div>
      </div>
    </aside>
  );
}
