// src/hooks/useAgentChat.js
// Custom React hook that manages all chat state, API calls, and agent routing
// Uses Groq API (free) with OpenAI-compatible format

import { useState, useCallback, useRef } from 'react';
import { SYSTEM_PROMPT } from '../agents/systemPrompt';
import { detectIntent } from '../utils/intentDetector';

const API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.3-70b-versatile'; // free & fast on Groq

function parseAgentResponse(rawText, fallbackAgent) {
  try {
    const clean = rawText.replace(/```json|```/g, '').trim();
    return JSON.parse(clean);
  } catch {
    return {
      agent: fallbackAgent,
      response: rawText,
      tool_name: null,
      tool_output: [],
      output_type: 'info',
    };
  }
}

export function useAgentChat(apiKey) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeAgent, setActiveAgent] = useState('orchestrator');
  const historyRef = useRef([]);

  const sendMessage = useCallback(async (userText) => {
    if (!userText.trim() || isLoading) return;

    // 1. Add user message to UI
    const userMsg = { id: Date.now(), role: 'user', content: userText };
    setMessages((prev) => [...prev, userMsg]);

    // 2. Optimistic agent detection
    const guessedAgent = detectIntent(userText);
    setActiveAgent(guessedAgent);
    setIsLoading(true);

    // 3. Build API history
    historyRef.current = [
      ...historyRef.current,
      { role: 'user', content: userText },
    ];

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 1000,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...historyRef.current,
          ],
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err?.error?.message || `HTTP ${res.status}`);
      }

      const data = await res.json();
      const rawText = data.choices[0]?.message?.content || '';
      const parsed = parseAgentResponse(rawText, guessedAgent);

      // 4. Confirm real agent from API response
      const confirmedAgent = parsed.agent || guessedAgent;
      setActiveAgent(confirmedAgent);

      // 5. Add assistant message to UI
      const assistantMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        agent: confirmedAgent,
        content: parsed.response,
        toolName: parsed.tool_name,
        toolOutput: parsed.tool_output || [],
        outputType: parsed.output_type || 'info',
      };
      setMessages((prev) => [...prev, assistantMsg]);

      // 6. Update API history with assistant reply
      historyRef.current = [
        ...historyRef.current,
        { role: 'assistant', content: parsed.response },
      ];
    } catch (err) {
      const errorMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        agent: 'orchestrator',
        content: `Error: ${err.message}. Check your API key in .env and try again.`,
        toolName: 'System.error',
        toolOutput: [`ERROR: ${err.message}`],
        outputType: 'error',
      };
      setMessages((prev) => [...prev, errorMsg]);
      setActiveAgent('orchestrator');
    } finally {
      setIsLoading(false);
    }
  }, [apiKey, isLoading]);

  const clearChat = useCallback(() => {
    setMessages([]);
    historyRef.current = [];
    setActiveAgent('orchestrator');
  }, []);

  return { messages, isLoading, activeAgent, sendMessage, clearChat };
}
