// src/utils/intentDetector.js
// Client-side fast intent detection to optimistically set active agent
// before the API response arrives (reduces perceived latency)

const INTENT_MAP = [
  {
    agent: 'debug',
    keywords: ['debug', 'error', 'bug', 'fix', 'broken', 'crash', 'exception', 'traceback', 'undefined', 'null', 'typeerror', 'syntaxerror'],
  },
  {
    agent: 'deploy',
    keywords: ['deploy', 'ship', 'production', 'vercel', 'docker', 'release', 'ci/cd', 'pipeline', 'push to', 'go live', 'heroku', 'aws'],
  },
  {
    agent: 'ppt',
    keywords: ['ppt', 'presentation', 'slide', 'deck', 'powerpoint', 'keynote', 'make slides', 'create deck'],
  },
  {
    agent: 'analyst',
    keywords: ['summarize', 'analyze', 'folder', 'files', 'codebase', 'what is in', 'overview', 'structure', 'directory'],
  },
  {
    agent: 'dev',
    keywords: ['open', 'project', 'build', 'scaffold', 'create', 'code', 'component', 'feature', 'implement', 'write'],
  },
];

/**
 * Detects the most likely agent from a user command string.
 * @param {string} text - Raw user input
 * @returns {string} - Agent key: 'dev' | 'debug' | 'deploy' | 'analyst' | 'ppt' | 'orchestrator'
 */
export function detectIntent(text) {
  const lower = text.toLowerCase();

  for (const { agent, keywords } of INTENT_MAP) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return agent;
    }
  }

  return 'orchestrator';
}
