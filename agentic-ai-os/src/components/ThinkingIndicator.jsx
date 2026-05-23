// src/components/ThinkingIndicator.jsx
import React from 'react';
import { AGENTS } from '../agents/agentConfig';

export default function ThinkingIndicator({ activeAgent }) {
  const agent = AGENTS[activeAgent] || AGENTS.orchestrator;

  return (
    <div className="msg ai-msg">
      <div
        className="msg-avatar"
        style={{ background: agent.bgColor, color: agent.color }}
      >
        {agent.icon}
      </div>
      <div className="msg-body">
        <div
          className="agent-tag"
          style={{ background: agent.bgColor, color: agent.color }}
        >
          {agent.fullName}
        </div>
        <div className="thinking-bubble">
          <div className="thinking-dots">
            <span /><span /><span />
          </div>
          <span className="thinking-text">Routing to {agent.name}...</span>
        </div>
      </div>
    </div>
  );
}
