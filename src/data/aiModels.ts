import { AIModel } from '../types';

export const supportedAIModels: AIModel[] = [
  {
    id: "ollama",
    name: "Ollama (Llama 3.3 / Qwen 2.5 / DeepSeek R1)",
    provider: "Ollama",
    tag: "100% Offline & Private",
    description: "Runs entirely on your local machine GPU/CPU. Zero API keys, zero network transmissions, and infinite free synthesis.",
    privacy: "100% On-Device",
    speed: "Very Fast (1-2s)",
    contextWindow: "128k Tokens",
    recommended: true,
    color: "emerald"
  },
  {
    id: "claude-3-7-sonnet",
    name: "Anthropic Claude 3.7 Sonnet & 3.5 Haiku",
    provider: "Anthropic",
    tag: "Highest Nuance & Reasoning",
    description: "Exceptional depth for complex multi-hour strategic meetings, nuanced executive takeaways, and high-fidelity action extraction.",
    privacy: "Zero-Data Retention",
    speed: "Very Fast (1-2s)",
    contextWindow: "200k Tokens",
    recommended: true,
    color: "amber"
  },
  {
    id: "gemini-2-5",
    name: "Google Gemini 2.5 Flash & Pro",
    provider: "Google",
    tag: "Massive Context & Multimodal",
    description: "Huge 1M+ token window capable of ingesting whole days of back-to-back conferences and cross-meeting synthesis.",
    privacy: "Zero-Data Retention",
    speed: "Ultra-Fast (<1s)",
    contextWindow: "1M+ Tokens",
    recommended: false,
    color: "cyan"
  },
  {
    id: "gpt-4o",
    name: "OpenAI GPT-4o & o3-mini",
    provider: "OpenAI",
    tag: "Industry Standard Synthesis",
    description: "High-precision instruction following, flawless structured JSON generation, and multi-language meeting translation.",
    privacy: "Zero-Data Retention",
    speed: "Very Fast (1-2s)",
    contextWindow: "128k Tokens",
    recommended: false,
    color: "indigo"
  },
  {
    id: "groq",
    name: "Groq LPU (Llama 3.3 70B Versatile)",
    provider: "Groq",
    tag: "Sub-Second Ingestion",
    description: "Ultra-fast hardware acceleration producing complete executive meeting notes and follow-up emails in less than 800 milliseconds.",
    privacy: "Zero-Data Retention",
    speed: "Ultra-Fast (<1s)",
    contextWindow: "128k Tokens",
    recommended: false,
    color: "rose"
  },
  {
    id: "custom-openai",
    name: "Custom OpenAI-Compatible Endpoint",
    provider: "Custom",
    tag: "LM Studio, vLLM, DeepSeek, Together",
    description: "Connect to any self-hosted server with automatic model discovery. Point to your endpoint URL and Minomeet auto-populates available models.",
    privacy: "100% On-Device",
    speed: "Balanced",
    contextWindow: "Dynamic",
    recommended: false,
    color: "purple"
  }
];

