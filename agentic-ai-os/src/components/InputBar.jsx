// src/components/InputBar.jsx
import React, { useState } from 'react';
import { QUICK_COMMANDS } from '../agents/agentConfig';

export default function InputBar({ onSend, isLoading }) {
  const [value, setValue] = useState('');

  function handleSend() {
    if (!value.trim() || isLoading) return;
    onSend(value.trim());
    setValue('');
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function handleQuick(command) {
    onSend(command);
  }

  return (
    <div className="input-section">
      <div className="quick-bar">
        {QUICK_COMMANDS.map(({ label, command }) => (
          <button
            key={label}
            className="quick-chip"
            onClick={() => handleQuick(command)}
            disabled={isLoading}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="input-bar">
        <input
          className="cmd-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command or ask anything..."
          disabled={isLoading}
        />
        <button
          className="send-btn"
          onClick={handleSend}
          disabled={isLoading || !value.trim()}
          aria-label="Send"
        >
          ↑
        </button>
      </div>
    </div>
  );
}
