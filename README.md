<div align="center">

  # ⚡ Minomeet AI — Official Product Showcase & Motion Studio

  ### High-Performance Showcase, Interactive Simulator & Video Motion Engine for Minomeet AI

  <p align="center">
    <a href="https://github.com/shareefmx/minomeet"><img src="https://img.shields.io/badge/Product-Minomeet_AI-6366f1.svg?style=for-the-badge&logo=zap" alt="Minomeet AI" /></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-18-blue.svg?style=for-the-badge&logo=react" alt="React 18" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.8-3178c6.svg?style=for-the-badge&logo=typescript" alt="TypeScript" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8.svg?style=for-the-badge&logo=tailwindcss" alt="Tailwind CSS" /></a>
    <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-6.0-646cff.svg?style=for-the-badge&logo=vite" alt="Vite 6" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="License" /></a>
  </p>

  <p align="center">
    <b>Cyber-Dark UI • Frame-by-Frame Motion Engine • Live Audio & MOM Simulator • Multi-Model Matrix</b>
  </p>

  <p align="center">
    <a href="#-features">✨ Features</a> •
    <a href="#-video-analysis-engine">🎬 Video Motion Engine</a> •
    <a href="#-interactive-simulator">🕹️ Interactive Simulator</a> •
    <a href="#-quickstart">🚀 Quickstart</a> •
    <a href="#-deployment">🌐 Deployment</a>
  </p>

  ---

</div>

<br />

## 🌟 Overview

This repository hosts the official product showcase, interactive demo simulator, and frame-by-frame video motion engine for **[Minomeet AI](https://github.com/shareefmx/minomeet)** — the privacy-first autonomous AI Minutes of Meeting (MOM) assistant.

Inspired by the cyber-aesthetic of modern developer tools (like GraphSight), the website provides an immersive overview of how Minomeet records dual-channel audio, transcribes speech with on-device Whisper, orchestrates multi-model LLMs (Ollama, Claude 3.7, GPT-4o, Gemini 2.5), and auto-generates action item matrices and follow-up emails.

---

## ✨ Features & Architecture

- 🎬 **Video Motion Graph Studio**: Complete frame-by-frame mechanical analysis of the official walkthrough video (`https://youtu.be/2RuGooHVJUE`), with an interactive simulation player (1x, 1.5x, 2x speeds) and YouTube modal player.
- 🕹️ **Live In-Browser Simulator**: Interactive mockup of Minomeet allowing visitors to test live dual-audio waveforms, inspect generated Executive Summaries, toggle Action Items, test 1-click email templates, and query the semantic assistant.
- 🛡️ **Privacy & Benchmark Matrix**: Comprehensive comparison against cloud meeting bots (Otter.ai, Fireflies.ai, Granola, Fathom).
- 🧠 **Dynamic AI Model Showcase**: Interactive model catalog covering Ollama local models, Anthropic Claude 3.7 Sonnet, Google Gemini 2.5, OpenAI GPT-4o, and Groq LPUs.
- 💻 **Interactive CLI & Docker Quickstart**: Copyable setup snippets with global terminal launcher (`minomeet`).
- ⚡ **Ultra-Fast Performance**: Built with Vite 6, React 18, Tailwind CSS, Lucide icons, and Canvas Confetti.

---

## 🎬 Video Analysis & Frame Breakdown

| Frame | Stage | Mechanism & Under the Hood |
| :--- | :--- | :--- |
| **01 (0:00 - 0:28)** | *CLI Startup & Dual Capture* | Global `minomeet` runner spins up port 5001/5173. Web Audio API mixes Mic + loopback system audio. |
| **02 (0:28 - 1:02)** | *Live Whisper STT* | Streaming PCM buffers fed to Python Whisper neural decoder with sub-300ms latency. |
| **03 (1:02 - 1:44)** | *Multi-Model AI Engine* | Zero-loss prompt structuring into Ollama (100% offline) or Cloud LLMs with robust JSON schemas. |
| **04 (1:44 - 2:20)** | *Executive MOM & Action Matrix* | Structured output extraction: Executive Summary, Key Decisions with rationale, and task assignments. |
| **05 (2:20 - 2:55)** | *Ask Your Meetings AI* | Semantic RAG embeddings search answering natural-language queries with exact citations. |
| **06 (2:55 - 3:30)** | *1-Click Emails & Export* | Instant email drafting (Professional, Concise, Action) and Markdown/PDF multi-format export. |

---

## 🚀 Quickstart & Local Development

### 📋 Prerequisites
- **Node.js**: `v18.0.0+` (`v20+` or `v22+` recommended)
- **npm** or **pnpm** or **yarn**

### 📥 1. Clone & Install
```bash
# Clone the showcase website
git clone https://github.com/shareefmx/minomeet-website.git
cd minomeet-website

# Install dependencies
npm install
```

### ⚡ 2. Run Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5174`.

### 📦 3. Build for Production
```bash
npm run build
```
The optimized static build will be generated in `dist/`.

---

## 🌐 Deploy to Vercel, Netlify, or GitHub Pages

### Deploy with Vercel CLI
```bash
npm i -g vercel
vercel
```

### Deploy to GitHub Pages
The static output in `dist/` can be deployed directly to GitHub Pages via standard GitHub Actions.

---

## 📜 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.

Developed with ❤️ by **[Muhammed Shareef (@shareefmx)](https://github.com/shareefmx)**.

