import type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Tobu",
    tagline: "AI-powered personal memory platform, live on Google Play",
    description:
      "Developed and maintained the backend infrastructure, with integrated LLMs, and took the system to production fast enough to support the company's $1.5M raise. Shipped ML features for image analysis and conversation processing that turn unstructured photos and chats into structured, searchable information, and built PySpark pipelines for user analysis and feature optimization.",
    tech: ["Python", "LLMs", "PySpark"],
    href: "https://play.google.com/store/apps/details?id=life.tobu",
    size: "full",
    highlight: "1,000+ users · $1.5M raise",
    category: "Industry · Jaseci Lab",
  },
  {
    title: "Jaseci Stack",
    featured: true,
    tagline: "Open-source core contributor (jac-scale, jaclang)",
    description:
      "Core developer of jac-scale, Jac's Kubernetes deployment and scaling layer that takes identical local Jac code to production, auto-provisioning databases, Redis caching, and authentication with zero configuration. Contributor to jaclang, an AI-native language featuring graph-based Object-Spatial Programming with native Python, JavaScript, and C interoperability.",
    tech: ["Jac", "Python", "Kubernetes", "Redis"],
    github: "https://github.com/jaseci-labs/jac",
    href: "https://www.jaseci.org/",
    size: "large",
    highlight: "70+ merged PRs · 950+ GitHub stars",
    category: "Open source",
  },
  {
    title: "JacHammer",
    tagline: "AI app builder for the Jac language",
    description:
      "Backend developer on an agentic platform that orchestrates LLM-driven code generation, build, and one-click deployment of full-stack applications, with every user app running in its own sandbox pod.",
    tech: ["Jac", "LLM Agents", "Kubernetes"],
    href: "https://jachammer.ai/",
    size: "small",
    category: "Industry · Jaseci Lab",
  },
  {
    title: "Flowline",
    tagline: "AI-powered project management platform",
    description:
      "Lead developer of a Kubernetes-deployed platform that syncs with GitHub and keeps the team board current as issues and pull requests change. Work moves along the team's own flow line, with a coding agent for every role, a roadmap view, and an AI assistant that answers questions about the team's work, writes daily standup notes, and turns plain-language requests into tasks. Now rebuilt on neojac, the new Jac toolchain.",
    tech: ["Jac", "neojac", "LLM Agents", "PostgreSQL", "Kubernetes"],
    github: "https://github.com/kashmithnisakya/flowline-neojac",
    href: "https://flowline.so",
    size: "small",
    highlight: "Live",
    category: "Full-stack AI",
  },
  {
    title: "Spenzo",
    featured: true,
    tagline: "Personal money manager",
    description:
      "Lead backend developer of the Go API behind the mobile and web apps for tracking income, expenses, budgets, and net worth, with an OpenAPI contract, contract tests, and CI/CD from GitHub Actions to Google Cloud Run and Cloud SQL.",
    tech: ["Go", "PostgreSQL", "Google Cloud Run", "GitHub Actions"],
    href: "https://spenzo.synopshq.com/",
    size: "small",
    highlight: "Live on the App Store",
    category: "Product · Synops",
  },
  {
    title: "Mesh",
    featured: true,
    tagline: "Realtime team chat",
    description:
      "Main developer of a Slack-style chat product with web, mobile, and desktop clients. A Go modular-monolith backend and WebSocket hub use per-channel sequence numbers to drive message ordering, unread state, and reconnect backfill.",
    tech: ["Go", "WebSockets", "PostgreSQL", "Redis", "Next.js"],
    href: "https://mesh.synopshq.com/",
    size: "small",
    highlight: "Live",
    category: "Product · Synops",
  },
  {
    title: "Habitat",
    featured: true,
    tagline: "A secure home for AI agents on computers and phones",
    description:
      "An open-source design for giving an agent its own persistent space. The agent will run inside WebAssembly with no outside access, and a trusted Rust broker will mediate every request to reach the network, files, models, or secrets. Currently at the design and project skeleton stage.",
    tech: ["Rust", "WebAssembly", "Wasmtime", "Android"],
    github: "https://github.com/kashmithnisakya/habitat",
    size: "small",
    highlight: "Early development",
    category: "Open source",
  },
  {
    title: "Alfred",
    tagline: "A personal AI desktop agent",
    description:
      "An AI agent designed to run natively on macOS, Windows, and Linux. You will talk or type to it, and it will get things done on your computer with your permission, through a Rust policy layer the model can't influence. Currently in its foundation phase.",
    tech: ["Rust", "Tauri", "React", "TypeScript"],
    size: "small",
    highlight: "Early development",
    category: "Personal project",
  },
  {
    title: "neojac-deploy",
    tagline: "Deploy a neojac app to Kubernetes with one command",
    description:
      "A community deploy tool that builds a neojac app into a program, packages it as a Docker image, pushes it to a registry, and applies the Kubernetes objects so the pod runs with its Secret and volume. Version 0.1 runs one pod per app and is tested on local kind clusters.",
    tech: ["Jac", "Kubernetes", "Docker", "kind"],
    github: "https://github.com/kashmithnisakya/neojac-deploy",
    size: "small",
    highlight: "v0.1",
    category: "Open source",
  },
  {
    title: "Aeris",
    tagline: "Your air conditioner, in the macOS menu bar",
    description:
      "A native SwiftUI menu bar app (about 1 MB, no dependencies) for controlling Samsung SmartThings air conditioners: power, temperature, mode, fan, airflow, schedules, and a turn-off timer. The token is stored in the macOS Keychain, and the app is distributed through its own Homebrew tap.",
    tech: ["Swift", "SwiftUI", "SmartThings API", "Homebrew"],
    github: "https://github.com/kashmithnisakya/aeris",
    href: "https://kashmithnisakya.github.io/aeris/",
    size: "small",
    highlight: "brew install",
    category: "Personal project",
  },
  {
    title: "Intercom",
    tagline: "Self-hosted team messaging, calls, and a whereabouts board",
    description:
      "A small, self-hosted alternative to Slack and Discord for one organization: channels and direct lines, voice and video calls, and a board showing who is available, out, or back next. Messages arrive quietly while you step out, and you get one catch-up summary when you return. Written in Jac on neojac with PostgreSQL, and builds into a single program that serves both the API and the web app.",
    tech: ["Jac", "neojac", "PostgreSQL", "WebRTC"],
    github: "https://github.com/kashmithnisakya/intercom",
    size: "large",
    highlight: "New",
    category: "Open source",
  },
  {
    title: "Solace",
    tagline: "Open-source AI companion for mental and emotional support",
    description:
      "A safety-first AI companion that streams caring replies, supports real-time voice calls over WebRTC, and speaks English and Sinhala. Every message goes through two independent risk checks (a keyword screen and an AI screener) that switch it into crisis mode with helplines, and a trained counsellor can join the chat live with the person's consent. It also builds a private issue graph and cites trusted sources such as WHO and NHS guidance.",
    tech: ["Python", "FastAPI", "OpenAI", "WebRTC"],
    github: "https://github.com/kashmithnisakya/solace",
    size: "large",
    category: "Open source",
  },
  {
    title: "TLite (Tobu Lite)",
    tagline: "AI image-to-video generation",
    description:
      "Built the image-to-video feature: a generative media pipeline integrating Google's Veo 3 model that lets users create videos from their photos using selectable templates.",
    tech: ["Python", "Google Veo 3", "GenAI"],
    href: "https://apps.apple.com/us/app/tlite/id6753893452",
    size: "small",
    highlight: "Live on the App Store",
    category: "Industry · Jaseci Lab",
  },
  {
    title: "Einstein Pro",
    tagline: "AI patent generation & document management",
    description:
      "Backend developer for an AI platform that generates patents and manages documents, including a RAG-based chatbot over a vector database for fast, grounded answers.",
    tech: ["Python", "RAG", "Vector DB", "FastAPI"],
    size: "small",
    category: "Industry",
  },
  {
    title: "Deep Research Assistant",
    tagline: "Agentic AI research application",
    description:
      "Production-grade agentic app for analytical question answering. Uses LangGraph multi-step reasoning with web search and Chroma vector retrieval, deployed via Docker with a Streamlit interface.",
    tech: ["LangGraph", "Chroma", "Docker", "Streamlit"],
    github: "https://github.com/kashmithnisakya/Deep-Research-Assistan",
    size: "large",
    category: "Agentic AI",
  },
  {
    title: "Self-Adaptive NILM",
    tagline: "Deep learning research → 2 IEEE publications",
    description:
      "Designed WaveNet/CNN models with ensemble methods for appliance-level power prediction; applied pseudo-labeling and transfer learning for self-adaptation to appliance aging without retraining, reaching over 97% accuracy on a six-year dataset. Published at IEEE World AI IoT Congress 2024 and in IEEE Access.",
    tech: ["PyTorch", "WaveNet", "Transfer Learning"],
    github: "https://github.com/kashmithnisakya/Self_Adaptive_NILM_Web",
    size: "full",
    highlight: "Best Presented Paper · IEEE AIIoT 2024",
    category: "Research",
  },
];
