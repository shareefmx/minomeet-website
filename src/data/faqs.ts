import { FaqItem } from '../types';

export const faqsData: FaqItem[] = [
  {
    category: "Privacy",
    question: "How does Minomeet protect meeting privacy compared to cloud assistants?",
    answer: "Unlike traditional meeting bots (Otter, Fireflies, etc.) that send invasive meeting bots into your calls and store your audio recordings on their remote cloud databases, Minomeet runs 100% locally on your machine. Live microphone and system audio streams are captured on-device, transcribed via local Whisper models, and never uploaded. If you select Ollama as your AI provider, zero bytes of meeting data ever leave your computer."
  },
  {
    category: "Audio & AI",
    question: "How does Minomeet capture dual-channel audio (Mic + Meeting Participants)?",
    answer: "Minomeet uses a lightweight Web Audio API loopback pipeline that captures both your hardware microphone and your system/tab audio (Google Meet, Zoom, Microsoft Teams, Slack Huddles, or YouTube). Both audio streams are seamlessly mixed in real-time and passed to the transcription engine without requiring invasive kernel drivers or bot invitations."
  },
  {
    category: "Audio & AI",
    question: "Can I import pre-recorded meeting audio files?",
    answer: "Yes! Minomeet features a universal audio file importer supporting .mp3, .wav, .m4a, and .webm formats. Simply drag and drop your file to transcribe, summarize, and generate action items offline."
  },
  {
    category: "CLI & Docker",
    question: "How do I use the global terminal CLI ('minomeet')?",
    answer: "After running 'npm link' during setup, you can open your terminal in any directory and simply type 'minomeet'. An ASCII control panel appears on port 5001/5173. Press 'o' to open the app in your default browser, 'c' to clear screen, or 'q' to gracefully shutdown."
  },
  {
    category: "CLI & Docker",
    question: "Is Docker supported for team or home-lab deployment?",
    answer: "Yes! Minomeet includes a ready-to-run Dockerfile and docker-compose.yml. Run 'docker compose up -d' to start the containerized backend and UI on port 5001. Persistent Docker volumes (minomeet_data and minomeet_uploads) preserve all meeting notes and audio history across container restarts and updates."
  },
  {
    category: "Export & Integrations",
    question: "What export formats and follow-up tools are available?",
    answer: "Minomeet provides 1-click tailored email drafting (Professional, Concise, or Action-Oriented) with easy clipboard copy, as well as one-click exports to structured Markdown (.md), clean Plain Text (.txt), JSON, and print-ready formatted PDF."
  }
];

