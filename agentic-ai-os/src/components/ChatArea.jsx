// src/components/ChatArea.jsx
import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import ThinkingIndicator from './ThinkingIndicator';

const WELCOME_MSG = {
  id: 0,
  role: 'assistant',
  agent: 'orchestrator',
  content:
    "Hey! I'm AgentOS — your multi-agent AI desktop assistant. I route your commands to specialist agents: Dev 💻, Debug 🐛, Deploy 🚀, Analyst 📊, and PPT 📑.\n\nTry: open my project · debug this code · deploy this app · summarize folder · make a ppt on AI",
  toolName: null,
  toolOutput: [],
  outputType: 'info',
};

export default function ChatArea({ messages, isLoading, activeAgent }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const allMessages = messages.length === 0 ? [WELCOME_MSG] : messages;

  return (
    <div className="chat-area">
      {allMessages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}
      {isLoading && <ThinkingIndicator activeAgent={activeAgent} />}
      <div ref={bottomRef} />
    </div>
  );
}
