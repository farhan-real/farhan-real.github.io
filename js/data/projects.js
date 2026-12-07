/**
 * PROJECTS DATA & FILTER CATEGORIES
 * 
 * - projectCategories: Filter tabs on top
 * - projectsData: All portfolio projects with multi-category mapping
 *   - site: String URL if deployed live, or null if code-only repository
 *   - categories: Array of category IDs for the filter engine
 */

export const projectCategories = [
  { id: "all", label: "All" },
  { id: "web", label: "Web Apps" },
  { id: "tools", label: "Systems & Tools" },
  { id: "simulations", label: "Simulations" },
  { id: "python", label: "Python & ML" },
  { id: "mobile", label: "Mobile & PWA" }
];

export const projectsData = [
  {
    name: "XM-Studio",
    type: "Live Web App",
    categories: ["web", "tools", "mobile"],
    icon: "fa-solid fa-compact-disc",
    description: "Offline tracker player handling 5,000+ songs in a 32 node virtual list. Starts in 0ms via libopenmpt WebAssembly in a Web Worker piped to an AudioWorklet, compiles MP3/WAV and 64 point FFT data with 2 track lookahead, syncs encoder delay for a clickless native handoff at 0% CPU, and writes streaming ZIP backups.",
    technologies: ["JavaScript", "WebAssembly", "AudioWorklet", "Web Workers", "FFT", "Virtual DOM"],
    site: "https://farhan-real.github.io/XM-Studio/",
    code: "https://github.com/farhan-real/XM-Studio"
  },
  {
    name: "AudioDelta",
    type: "CLI Tool",
    categories: ["python", "tools"],
    icon: "fa-solid fa-headphones",
    description: "Audio mastering QA and arrangement diffing engine in Python. Computes ITU-R BS.1770-4 LUFS, 48-tap polyphase FIR 4x true peak, 100 ms sliding stereo correlation, and 4-band Welch PSD. Aligns tempo-scaled sections using 25D Chroma/MFCC vectors, bipartite interval subtraction, and HTML reports.",
    technologies: ["Python", "NumPy / SciPy", "Librosa", "Polyphase FIR", "Chroma / MFCC", "Pytest"],
    site: null, // CLI tool & Python library with standalone HTML report export
    code: "https://github.com/farhan-real/audiodelta"
  },
  {
    name: "Airspace Standoff",
    type: "Live Web App",
    categories: ["web", "mobile", "simulations"],
    icon: "fa-solid fa-satellite-dish",
    description: "Zero dependency radar combat and air strike simulator running at 200+ FPS on Canvas. Models aspect based radar visibility, proportional navigation missiles, SAM reload cycles, 113 aircraft, 44 ground defenses, live telemetry graphs, and delta compressed sortie replays.",
    technologies: ["JavaScript", "HTML5 Canvas", "Web Audio API", "Radar Physics", "ProNav Guidance"],
    site: "https://farhan-real.github.io/airspace-standoff/",
    code: "https://github.com/farhan-real/airspace-standoff"
  },
  {
    name: "Rail Signal Studio",
    type: "Live Web App",
    categories: ["web", "tools", "simulations"],
    icon: "fa-solid fa-diagram-project",
    description: "Offline 2D railway signal designer and interlocking simulator with its own scripting language, syntax highlighter, linter, and autocomplete. Runs a fixed 20 TPS logic clock with nonblocking timed latches alongside custom control desks and live track maps.",
    technologies: ["JavaScript", "HTML5 Canvas", "Custom DSL", "State Machines", "20 TPS Engine"],
    site: "https://farhan-real.github.io/rail-signal-studio/",
    code: "https://github.com/farhan-real/rail-signal-studio"
  },
  {
    name: "FreshRoute: Supply Chain Optimizer",
    type: "Web UI",
    categories: ["python", "tools", "simulations", "web"],
    icon: "fa-solid fa-route",
    description: "Built solo in an 8 hour hackathon to cut farm to market produce waste. Pairs a 0.26 ms dispatch heuristic with a SciPy HiGHS linear programming solver, Q10 heat decay modeling, and Monte Carlo risk analysis, eliminating spoilage in benchmark tests.",
    technologies: ["Python", "SciPy (HiGHS LP)", "Pydantic v2", "Streamlit", "Monte Carlo", "Pytest"],
    site: null, // CLI & Streamlit application
    code: "https://github.com/farhan-real/freshroute"
  },
  {
    name: "Information Pathway",
    type: "Windows App",
    categories: ["python", "simulations", "tools"],
    icon: "fa-solid fa-circle-nodes",
    description: "Simulates how leaks and rumors spread through social networks, or works backward from observed timestamps to infer hidden channels and physical overhearing. Combines Random Forest sharing models, Ridge delay regression, Bayesian belief updates, and Cytoscape.js.",
    technologies: ["Python", "Scikit-Learn", "NetworkX", "Cytoscape.js", "PyWebView"],
    site: null, // Desktop application / PyWebView
    code: "https://github.com/farhan-real/information-pathway"
  },
  {
    name: "Lumina",
    type: "Live Web App",
    categories: ["web", "simulations"],
    icon: "fa-solid fa-wave-square",
    description: "2D optics physics puzzle game running at 200+ FPS on HTML5 Canvas with zero heap allocations in the raycast loop. Models Snell's law refraction, prism color dispersion, convex and concave lenses, portals, and black hole light bending.",
    technologies: ["JavaScript", "HTML5 Canvas", "2D Raycasting", "Optics Physics"],
    site: "https://farhan-real.github.io/lumina/",
    code: "https://github.com/farhan-real/lumina"
  },
  {
    name: "Nothing X Advanced EQ Encoder/Decoder",
    type: "CLI Tool",
    categories: ["python", "tools"],
    icon: "fa-solid fa-sliders",
    description: "Python tool that decodes Nothing X 8 band EQ profiles from screenshots by unpacking their Gzip binary QR payload. Checks gains, frequencies, and Q values against hardware limits, exports CSVs, and generates working dot matrix QR share cards.",
    technologies: ["Python", "Binary Parsing", "Gzip", "ZBar", "QR Encoding"],
    site: null, // Python CLI
    code: "https://github.com/farhan-real/nothing-eq-decoder"
  },
  {
    name: "MDViewer",
    type: "Live Web App",
    categories: ["web", "tools"],
    icon: "fa-solid fa-file-code",
    description: "Offline Markdown and MathJax LaTeX viewer that opens straight from file:// with no server or build step. Includes syntax highlighting for 8 languages, heading based filename detection, binary search TOC scrollspy, A4 PDF export, and a quick code copy bar.",
    technologies: ["JavaScript", "MathJax v3", "Custom Parser", "Syntax Highlighter", "Binary Search TOC"],
    site: "https://farhan-real.github.io/MDViewer/",
    code: "https://github.com/farhan-real/MDViewer"
  },
  {
    name: "2048 Reimagined",
    type: "Web & Android",
    categories: ["web", "mobile"],
    icon: "fa-solid fa-gamepad",
    description: "Offline 2048 PWA and Android app tuned for high refresh displays. Includes 20+ themes with live light and dark toggles, a 25 track chiptune player with a live spectrum visualizer, canvas merge particles, and optional seeded RNG to prevent undo exploits.",
    technologies: ["JavaScript", "PWA", "Service Worker", "Kotlin", "HTML5 Canvas", "Web Audio API"],
    site: "https://farhan-real.github.io/2048Reimagined-Web/",
    code: "https://github.com/farhan-real/2048-reimagined"
  }
];