// src/components/MessageBubble.jsx
import React from 'react';
import { AGENTS } from '../agents/agentConfig';

function ToolOutput({ toolName, toolOutput, outputType }) {
  if (!toolName && (!toolOutput || toolOutput.length === 0)) return null;

  const colorMap = {
    ok: '#059669',
    info: '#2563EB',
    warn: '#D97706',
    error: '#DC2626',
  };
  const color = colorMap[outputType] || colorMap.info;

  return (
    <div className="tool-card">
      {toolName && (
        <div className="tool-label">
          <span className="tool-icon">⚡</span>
          <span>{toolName}</span>
        </div>
      )}
      <div className="tool-output">
        {toolOutput.map((line, i) => (
          <div key={i} className="tool-line" style={{ color }}>
            {line}
          </div>
        ))}
      </div>
      {outputType === 'ok' && (
        <div className="progress-bar">
          <div className="progress-fill" />
        </div>
      )}
    </div>
  );
}

export default function MessageBubble({ message }) {
  const { role, agent, content, toolName, toolOutput, outputType } = message;
  const agentData = AGENTS[agent] || AGENTS.orchestrator;
  const time = new Date(message.id).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (role === 'user') {
    return (
      <div className="msg user-msg">
        <div className="msg-avatar user-avatar">U</div>
        <div className="msg-body">
          <div className="bubble user-bubble">{content}</div>
          <div className="msg-meta">{time}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="msg ai-msg">
      <div
        className="msg-avatar"
        style={{ background: agentData.bgColor, color: agentData.color }}
      >
        {agentData.icon}
      </div>
      <div className="msg-body">
        <div
          className="agent-tag"
          style={{ background: agentData.bgColor, color: agentData.color }}
        >
          {agentData.fullName}
        </div>
        <div className="bubble ai-bubble">
          <p>{content}</p>
          <ToolOutput
            toolName={toolName}
            toolOutput={toolOutput}
            outputType={outputType}
          />
        </div>
        <div className="msg-meta">{time}</div>
      </div>
    </div>
  );
}
