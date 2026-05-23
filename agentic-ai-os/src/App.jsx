// src/App.jsx
import React from 'react';
import './styles/global.css';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import ChatArea from './components/ChatArea';
import InputBar from './components/InputBar';
import { useAgentChat } from './hooks/useAgentChat';

const API_KEY = process.env.REACT_APP_GROQ_API_KEY || '';

export default function App() {
  const { messages, isLoading, activeAgent, sendMessage, clearChat } =
    useAgentChat(API_KEY);

  return (
    <div className="app">
      <Sidebar activeAgent={activeAgent} onCommand={sendMessage} />
      <main className="main">
        <TopBar activeAgent={activeAgent} onClear={clearChat} />
        <ChatArea
          messages={messages}
          isLoading={isLoading}
          activeAgent={activeAgent}
        />
        <InputBar onSend={sendMessage} isLoading={isLoading} />
      </main>
    </div>
  );
}
