import { SampleMeetingData } from '../types';

export const sampleMeeting: SampleMeetingData = {
  title: "Q3 AI Infrastructure & Global Production Architecture",
  date: "Today, 10:30 AM",
  duration: "34m 18s",
  participants: ["Alex Rivera (Tech Lead)", "Sarah Chen (Product)", "Devon Vance (DevOps)", "Elena Rostova (AI Eng)"],
  executiveSummary: [
    "Approved transition to localized on-device Whisper neural inference combined with hybrid cloud fallback for peak concurrent meeting synthesis.",
    "Decided to containerize the entire Minomeet stack via Docker Compose with dedicated persistent volumes for audio and meeting records.",
    "Targeted release date for v1.2.0 global CLI npm package set for next Tuesday, with seamless single-key browser launching.",
    "Agreed on zero-telemetry policy: 100% of audio buffers and vector embeddings remain strictly local to customer devices."
  ],
  keyDecisions: [
    {
      decision: "Standardize on Local Whisper & Hybrid Multi-Model Routing",
      rationale: "Ensures enterprise-grade privacy for confidential discussions while allowing high-speed summaries via Groq and Claude 3.7.",
      impact: "Zero cloud audio leaks, sub-second MOM generation."
    },
    {
      decision: "Global Terminal CLI with Interactive Single-Key Shortcuts",
      rationale: "Allows developers and power users to launch Minomeet from any workspace terminal using `minomeet` and press `o`.",
      impact: "Reduces app startup friction to under 2 seconds."
    },
    {
      decision: "One-Click Email Recaps with 3 Distinct Tone Presets",
      rationale: "Different stakeholders require different granularity: Executives need bulleted recaps; engineers need direct action matrices.",
      impact: "Saves attendees ~30 minutes of manual post-meeting administrative drafting."
    }
  ],
  actionItems: [
    {
      id: "act-1",
      task: "Finalize FFmpeg multi-channel virtual audio loopback script for macOS & Windows",
      assignee: "Devon Vance",
      due: "Friday, 5:00 PM",
      priority: "High",
      completed: false
    },
    {
      id: "act-2",
      task: "Implement dynamic custom OpenAI endpoint auto-model discovery in Settings",
      assignee: "Elena Rostova",
      due: "Monday, 12:00 PM",
      priority: "High",
      completed: false
    },
    {
      id: "act-3",
      task: "Prepare v1.2.0 release documentation, video walkthrough clips and GitHub release notes",
      assignee: "Sarah Chen",
      due: "Monday, 6:00 PM",
      priority: "Medium",
      completed: true
    },
    {
      id: "act-4",
      task: "Add Docker Compose persistent volume test coverage for data preservation across upgrades",
      assignee: "Alex Rivera",
      due: "Tuesday, 10:00 AM",
      priority: "Medium",
      completed: false
    }
  ],
  transcripts: [
    {
      speaker: "Alex Rivera",
      time: "00:04",
      channel: "Mic",
      text: "Alright team, let's lock in our Q3 infrastructure plan for Minomeet. Our primary directive is absolute privacy with zero cloud audio leakage."
    },
    {
      speaker: "Sarah Chen",
      time: "00:18",
      channel: "System Audio",
      text: "From the product feedback, users love having both local Ollama models and cloud APIs like Claude 3.7 Sonnet or Gemini 2.5 available on demand."
    },
    {
      speaker: "Devon Vance",
      time: "00:35",
      channel: "System Audio",
      text: "I've verified the dual-audio pipeline. Web Audio API captures the microphone while loopback grabs Zoom and Meet audio without installing kernel extensions."
    },
    {
      speaker: "Elena Rostova",
      time: "00:52",
      channel: "System Audio",
      text: "Whisper neural transcription latency is now down to under 300ms on Apple Silicon and modern RTX GPUs. The live waveform feedback is super smooth."
    },
    {
      speaker: "Alex Rivera",
      time: "01:10",
      channel: "Mic",
      text: "Fantastic. Let's make sure the 1-click email generator and export to Markdown/PDF are front and center in the new release."
    }
  ],
  emailDrafts: {
    professional: `Subject: Meeting Recap: Q3 AI Infrastructure & Global Production Architecture\n\nHi Team,\n\nThank you for attending today's alignment session. Here is the executive recap:\n\nKey Decisions:\n• Standardized on local Whisper STT with hybrid multi-model LLM routing for zero data leakage.\n• Approved global terminal CLI distribution ('minomeet') with single-key browser launching.\n• Containerized persistent Docker deployment validated for enterprise servers.\n\nNext Steps:\n• Devon: Finalize FFmpeg loopback script (Due: Friday)\n• Elena: Custom OpenAI endpoint auto-discovery (Due: Monday)\n• Sarah: v1.2.0 release documentation & notes (Due: Monday)\n\nPlease let me know if any corrections are needed.\n\nBest regards,\nMinomeet AI Assistant`,
    concise: `Subject: Quick Recap: Q3 AI Infrastructure & Next Actions\n\nTeam:\n• Privacy architecture approved (Local Whisper + Ollama/Cloud LLMs).\n• Global CLI 'minomeet' ready for launch.\n• High priority tasks assigned to Devon, Elena, and Sarah for Tuesday release.\n\nFull notes & action matrix saved in Minomeet.`,
    actionOriented: `Subject: ACTION ITEMS: Q3 Architecture & Production Release\n\nURGENT DELIVERABLES:\n[ ] Devon: Finalize audio loopback capture (Due Friday)\n[ ] Elena: Complete model discovery for custom endpoints (Due Monday)\n[ ] Sarah: Release notes & walkthrough clips (Due Monday)\n[ ] Alex: Docker persistent volume verification (Due Tuesday)\n\nAll tasks synced to project board.`
  }
};
