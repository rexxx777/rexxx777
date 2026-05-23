// src/components/TopBar.jsx
import React from 'react';
import { AGENTS } from '../agents/agentConfig';

export default function TopBar({ activeAgent, onClear }) {
  const agent = AGENTS[activeAgent] || AGENTS.orchestrator;

  return (
    <header className="topbar">
      <span className="topbar-icon">🖥️</span>
      <span className="topbar-title">Command Terminal</span>
      <span
        className="topbar-badge"
        style={{ background: agent.bgColor, color: agent.color }}
      >
        {agent.icon} {agent.fullName}
      </span>
      <div className="topbar-actions">
        <button className="icon-btn" title="Clear chat" onClick={onClear}>
          🗑️
        </button>
      </div>
    </header>
  );
}
