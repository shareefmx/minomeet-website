import { VideoScene } from '../types';

export const videoScenes: VideoScene[] = [
  {
    id: 1,
    title: "1-Click Launch & Dual Audio Capture",
    timestamp: "0:00 - 0:28",
    timeSeconds: 0,
    badge: "Ingestion Stage",
    shortDesc: "Terminal CLI startup with interactive single-key browser launcher and dual-source audio stream routing.",
    detailedAnalysis: "The video begins in the developer's terminal. Running the global `minomeet` command spins up the backend API (port 5001) and web frontend (port 5173). Pressing 'o' immediately launches the browser. The user initiates dual audio capture: simultaneously mixing hardware microphone input with system audio (Google Meet, Zoom, Slack) with zero sound quality degradation.",
    uiState: 'launch',
    architectureStep: "Web Audio API + Virtual Loopback Routing -> FFmpeg Transcoder -> AudioService",
    tags: ["CLI Launch", "Dual Audio", "Web Audio API", "Loopback Capture"]
  },
  {
    id: 2,
    title: "Live Neural Whisper Speech-to-Text",
    timestamp: "0:28 - 1:02",
    timeSeconds: 28,
    badge: "Transcription Engine",
    shortDesc: "Real-time speech-to-text decoding with dynamic audio waveforms and speaker segmentation.",
    detailedAnalysis: "As meeting participants speak, Minomeet feeds real-time PCM audio chunks into the local Whisper neural model. The live waveform pulses with speech energy while words stream onto the interface in real time with high accuracy, punctuation, and speaker separation, operating with zero external API calls.",
    uiState: 'stt_streaming',
    architectureStep: "Audio Stream Buffer -> Python Neural Whisper STT -> WebSocket Stream -> React UI",
    tags: ["Whisper STT", "Live Waveform", "Zero Lag", "On-Device Neural"]
  },
  {
    id: 3,
    title: "Multi-Model AI Orchestration & Synthesis",
    timestamp: "1:02 - 1:44",
    timeSeconds: 62,
    badge: "LLM Pipeline",
    shortDesc: "Routing transcripts through local Ollama or cloud frontier models (Claude 3.7, GPT-4o, Gemini 2.5).",
    detailedAnalysis: "Upon concluding the recording, Minomeet constructs a zero-loss contextual prompt containing the full transcript, timestamps, and structure schemas. The video demonstrates seamless switching between local Ollama (Llama 3.3 / Qwen 2.5 / DeepSeek R1) for total offline privacy, and frontier cloud models (Claude 3.7 Sonnet, GPT-4o, Gemini 2.5) for instant ultra-high nuance synthesis.",
    uiState: 'ai_synthesis',
    architectureStep: "Prompt Structurer -> Model Selector (Ollama / Anthropic / OpenAI / Gemini / Groq) -> Robust JSON Parser",
    tags: ["Ollama Local", "Claude 3.7", "GPT-4o", "Gemini 2.5", "Groq"]
  },
  {
    id: 4,
    title: "Executive Minutes of Meeting (MOM) & Action Matrix",
    timestamp: "1:44 - 2:20",
    timeSeconds: 104,
    badge: "Structured Output",
    shortDesc: "Automatic generation of Executive Summaries, Key Decisions, and interactive Action Item Matrices.",
    detailedAnalysis: "The AI output renders in a sleek, glassmorphic Notes interface. Minomeet automatically isolates the core Executive Summary, tabular Key Decisions with rationale, and a full Action Item matrix complete with assignees, due dates, priority tags, and interactive completion checkmarks.",
    uiState: 'mom_results',
    architectureStep: "JSON Normalizer -> Reactive State Store -> Interactive Task Board UI",
    tags: ["Executive Summary", "Key Decisions", "Action Matrix", "Task Tracking"]
  },
  {
    id: 5,
    title: "Semantic Q&A 'Ask Your Meetings' Assistant",
    timestamp: "2:20 - 2:55",
    timeSeconds: 140,
    badge: "Meeting Intelligence",
    shortDesc: "Natural language contextual assistant to query meeting transcripts and historical archives.",
    detailedAnalysis: "The video demonstrates clicking 'Ask Your Meetings'. The user enters a natural query (e.g., 'What was agreed on the API rate limit and who is leading the migration?'). Minomeet scans the transcript embeddings and returns a synthesized, citation-grounded response pinpointing exact timestamps and speaker quotes.",
    uiState: 'email_chat',
    architectureStep: "Semantic RAG / Transcript Index -> Contextual QA Chain -> Real-Time Chat Stream",
    tags: ["Semantic Search", "RAG Q&A", "Transcript Query", "Instant Citations"]
  },
  {
    id: 6,
    title: "1-Click Tailored Email Drafts & Universal Export",
    timestamp: "2:55 - 3:30",
    timeSeconds: 175,
    badge: "Workflow Automation",
    shortDesc: "Instant generation of Professional, Concise, or Action-Oriented email recaps & Markdown/PDF export.",
    detailedAnalysis: "With a single click, Minomeet generates executive-ready email recaps formatted in Professional, Concise, or Action-Oriented tones ready to paste into Gmail or Outlook. The user can also export the entire meeting dossier to Markdown, formatted PDF, or raw JSON for long-term archiving.",
    uiState: 'mom_results',
    architectureStep: "Template Engine -> Email Synthesizer -> Multi-Format PDF/Markdown/JSON Exporter",
    tags: ["1-Click Email", "Markdown Export", "PDF Generation", "Zero Effort"]
  }
];

