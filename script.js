// ===== 1. EMAIL & PROJECTS DATA =====
const USER_EMAIL = "vanshtailor482@gmail.com";

const projects = [
  {
    id: 1,
    title: "SQL Analytics — Text-to-SQL Studio",
    category: "Data & Python",
    badge: "Data Analytics & AI",
    description:
      "Natural language to MySQL query web app with auto database/table discovery and webcam-based admin face recognition.",
    tech: ["Python", "MySQL", "Excel", "AI Automation"],
    githubUrl: "https://github.com/vtailor321-design/voice-sql-assistant",
    thumbHTML: `
      <div class="thumb-top">
        <div class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></div>
        <span style="color:#818cf8;">SELECT * FROM sales_db</span>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1.1fr; gap:10px; margin-top:8px; flex:1; align-items:end;">
        <div style="background:#111118; border:1px solid #222230; border-radius:8px; padding:8px; font-family:monospace; font-size:0.68rem; color:#a1a1aa;">
          "Top 5 products by revenue"
          <div style="margin-top:8px; background:#181826; color:#a5b4fc; padding:5px; border-radius:5px;">GROUP BY item<br>ORDER BY rev DESC</div>
        </div>
        <div style="display:flex; align-items:flex-end; gap:6px; height:90px; background:#111118; border:1px solid #222230; border-radius:8px; padding:8px;">
          <div style="flex:1; height:35%; background:#312e81; border-radius:4px 4px 0 0;"></div>
          <div style="flex:1; height:60%; background:#4f46e5; border-radius:4px 4px 0 0;"></div>
          <div style="flex:1; height:90%; background:#818cf8; border-radius:4px 4px 0 0;"></div>
          <div style="flex:1; height:55%; background:#4f46e5; border-radius:4px 4px 0 0;"></div>
          <div style="flex:1; height:78%; background:#22c55e; border-radius:4px 4px 0 0;"></div>
        </div>
      </div>`,
    scenes: [
      `
      <div class="sim-window">
        <div class="sim-topbar"><div class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></div><span>Admin Biometric Verification</span></div>
        <div class="sim-body" style="text-align:center;">
          <div class="face-box"><div class="scan-line"></div><span style="font-size:2rem;">👤</span></div>
          <p style="color:#86efac; font-size:0.86rem; font-family:monospace;">Face Match: 98.4% — Admin Access Granted</p>
        </div>
      </div>`,
      `
      <div class="sim-window">
        <div class="sim-topbar"><div class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></div><span>Text-to-SQL Query Engine</span></div>
        <div class="sim-body">
          <p style="font-size:0.82rem; color:#9ca3af; margin-bottom:0.55rem;">Prompt: "Show top 4 products by revenue"</p>
          <div class="typing-line">SELECT product, SUM(rev) FROM sales LIMIT 4;</div>
        </div>
      </div>`,
      `
      <div class="sim-window">
        <div class="sim-topbar"><div class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></div><span>Live MySQL Result Visualization</span></div>
        <div class="sim-body">
          <div class="chart-bars">
            <div class="c-bar-wrap"><div class="c-bar" style="height:95px;"></div><span class="c-label">Laptop</span></div>
            <div class="c-bar-wrap"><div class="c-bar" style="height:75px;"></div><span class="c-label">Phone</span></div>
            <div class="c-bar-wrap"><div class="c-bar green" style="height:88px;"></div><span class="c-label">Tablet</span></div>
            <div class="c-bar-wrap"><div class="c-bar" style="height:50px;"></div><span class="c-label">Watch</span></div>
          </div>
        </div>
      </div>`
    ]
  },
  {
    id: 2,
    title: "Smart Clinic Management System",
    category: "Data & Python",
    badge: "Python & MySQL",
    description:
      "Python & MySQL system with role-based login (Doctor/Admin), automated PDF prescriptions & billing invoices, and WhatsApp delivery.",
    tech: ["Python", "MySQL", "AI Automation"],
    githubUrl: "https://github.com/vtailor321-design/SmartCare-Clinic-Management",
    thumbHTML: `
      <div class="thumb-top">
        <span style="color:#4ade80;">● Dr. Portal • Active</span>
        <span style="background:rgba(34,197,94,0.12); color:#4ade80; padding:2px 7px; border-radius:5px;">WhatsApp Sync</span>
      </div>
      <div style="display:grid; grid-template-columns:1.3fr 0.9fr; gap:10px; margin-top:10px; flex:1;">
        <div style="background:#111118; border:1px solid #222230; border-radius:10px; padding:10px; display:flex; flex-direction:column; justify-content:space-between;">
          <div style="font-size:0.78rem; font-weight:600;">Rx #4092 — Aarav Sharma</div>
          <div style="height:6px; background:#232330; border-radius:4px; width:80%;"></div>
          <span style="font-size:0.68rem; color:#4ade80; background:rgba(34,197,94,0.12); padding:3px 7px; border-radius:5px; width:fit-content;">✓ PDF Invoice Sent</span>
        </div>
        <div style="background:#111118; border:1px solid #222230; border-radius:10px; display:flex; flex-direction:column; align-items:center; justify-content:center;">
          <strong style="color:#4ade80; font-size:1.15rem;">₹850</strong>
          <span style="font-size:0.68rem; color:#9ca3af;">Auto-Billed</span>
        </div>
      </div>`,
    scenes: [
      `
      <div class="sim-window">
        <div class="sim-topbar"><div class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></div><span>Smart Clinic — Role Login</span></div>
        <div class="sim-body">
          <div class="typing-line">User: DR_VANSH | Role: Doctor [Authorized ✓]</div>
          <div class="sim-progress-track"><div class="sim-progress-fill"></div></div>
          <p style="font-size:0.82rem; color:#86efac;">Connected to MySQL (localhost:3306)</p>
        </div>
      </div>`,
      `
      <div class="sim-window">
        <div class="sim-topbar"><div class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></div><span>Invoice &amp; Prescription Generator</span></div>
        <div class="sim-body">
          <p style="font-size:0.86rem; margin-bottom:0.5rem;"><strong>Patient:</strong> Aarav Sharma &nbsp;|&nbsp; <strong>Bill:</strong> ₹850</p>
          <div class="sim-progress-track"><div class="sim-progress-fill"></div></div>
          <div class="typing-line">Generated: Rx_Invoice_4092.pdf (Ready)</div>
        </div>
      </div>`,
      `
      <div class="sim-window">
        <div class="sim-topbar"><div class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></div><span>WhatsApp Auto-Dispatch</span></div>
        <div class="sim-body">
          <div class="chat-bubble">📄 Rx_Invoice_4092.pdf — Smart Clinic Prescription &amp; Bill</div>
          <div class="chat-meta">✓✓ Sent directly to Patient's WhatsApp</div>
        </div>
      </div>`
    ]
  },
  {
    id: 3,
    title: "AI Voice Assistant",
    category: "AI Automation",
    badge: "AI Automation",
    description:
      "Local Python voice assistant that listens to commands, opens WhatsApp, searches contacts, and types & delivers messages automatically.",
    tech: ["Python", "AI Automation"],
    githubUrl: "https://github.com/vtailor321-design/jarvis_ai",
    thumbHTML: `
      <div class="thumb-top">
        <span style="color:#818cf8;">● Voice Engine Ready</span>
        <span>Local Python</span>
      </div>
      <div style="background:#111118; border:1px solid #222230; border-radius:10px; padding:12px; margin-top:10px; flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center;">
        <div class="wave-container" style="height:36px; margin-bottom:8px;">
          <div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div>
        </div>
        <div style="font-family:monospace; font-size:0.72rem; color:#86efac;">"Message Rohit on WhatsApp..."</div>
      </div>`,
    scenes: [
      `
      <div class="sim-window">
        <div class="sim-topbar"><div class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></div><span>voice_assistant.py — Listening</span></div>
        <div class="sim-body">
          <div class="wave-container">
            <div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div>
          </div>
          <div class="typing-line">"Message Rohit on WhatsApp: I am on my way"</div>
        </div>
      </div>`,
      `
      <div class="sim-window">
        <div class="sim-topbar"><div class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></div><span>WhatsApp Desktop — Auto Search</span></div>
        <div class="sim-body">
          <div class="typing-line">Searching contact: Rohit... [Match Found]</div>
          <div class="sim-progress-track"><div class="sim-progress-fill"></div></div>
          <p style="font-size:0.82rem; color:#9ca3af;">Opening chat window &amp; focusing input...</p>
        </div>
      </div>`,
      `
      <div class="sim-window">
        <div class="sim-topbar"><div class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></div><span>WhatsApp — Chat with Rohit</span></div>
        <div class="sim-body">
          <div class="chat-bubble">Hey Rohit, I am on my way!</div>
          <div class="chat-meta">✓✓ Delivered automatically in 0.8s</div>
        </div>
      </div>`
    ]
  },
  {
    id: 4,
    title: "Task Manager Web App",
    category: "Frontend",
    badge: "Frontend UI",
    description:
      "Keyboard-friendly JavaScript task manager featuring dynamic inline editing, strikethrough completion states, and a dark/light theme toggle.",
    tech: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/vtailor321-design/TaskManager",
    thumbHTML: `
      <div class="thumb-top">
        <div class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></div>
        <span>Dark / Light Mode</span>
      </div>
      <div style="background:#111118; border:1px solid #222230; border-radius:10px; padding:10px; margin-top:10px; flex:1; display:flex; flex-direction:column; gap:6px; justify-content:center;">
        <div style="font-size:0.75rem; color:#9ca3af; text-decoration:line-through;">✅ Revise MySQL Window Functions</div>
        <div style="font-size:0.75rem; color:#fafafa;">⬜ Deploy Portfolio in Jaipur</div>
      </div>`,
    scenes: [
      `
      <div class="sim-window">
        <div class="sim-topbar"><div class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></div><span>Task Manager — Quick Add</span></div>
        <div class="sim-body">
          <div class="typing-line" style="margin-bottom:0.8rem;">+ Prepare Data Analytics Interview Notes</div>
          <div class="sim-task">⬜ Revise MySQL Joins &amp; Window Functions</div>
        </div>
      </div>`,
      `
      <div class="sim-window">
        <div class="sim-topbar"><div class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></div><span>Task Manager — Completion State</span></div>
        <div class="sim-body">
          <div class="sim-task done">✅ Prepare Data Analytics Interview Notes</div>
          <div class="sim-task done">✅ Revise MySQL Joins &amp; Window Functions</div>
          <div class="sim-progress-track"><div class="sim-progress-fill"></div></div>
        </div>
      </div>`,
      `
      <div class="sim-window light-sim">
        <div class="sim-topbar"><div class="dots"><i class="r"></i><i class="y"></i><i class="g"></i></div><span>Task Manager — Light Mode Active ☀️</span></div>
        <div class="sim-body">
          <div class="sim-task done">✅ Prepare Data Analytics Interview Notes</div>
          <div class="sim-task">⬜ Deploy Portfolio Website on GitHub</div>
        </div>
      </div>`
    ]
  }
];

// ===== 2. RENDER PROJECTS =====
const projectsGrid = document.getElementById("projectsGrid");

function renderProjects(filter = "all") {
  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  projectsGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card" data-id="${p.id}">
        <div class="thumb-stage">
          ${p.thumbHTML}
          <span class="demo-time-pill">▶ 0:45 Demo</span>
          <div class="thumb-hover-bar">
            <span style="color:#a5b4fc;">● Hover preview playing...</span>
            <strong style="color:#fff;">Watch Full →</strong>
          </div>
        </div>
        <div class="card-meta-row">
          <span class="cat-tag">${p.badge}</span>
          <span class="inspect-hint">Click to inspect</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="card-bottom">
          <div class="pill-wrap">
            ${p.tech.map((t) => `<span class="skill-pill">${t}</span>`).join("")}
          </div>
          <a href="${p.githubUrl}" target="_blank" class="github-btn" onclick="event.stopPropagation()">
            <i data-lucide="github"></i> GitHub
          </a>
        </div>
      </article>`
    )
    .join("");

  lucide.createIcons();

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = Number(card.dataset.id);
      openDemoModal(projects.find((p) => p.id === id));
    });
  });
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderProjects(tab.dataset.filter);
  });
});

// ===== 3. 60FPS ANIMATED DEMO PLAYER =====
const demoModal = document.getElementById("demoModal");
const demoPlayer = document.getElementById("demoPlayer");
const demoScreen = document.getElementById("demoScreen");
const demoScrubber = document.getElementById("demoScrubber");
const currentTimeEl = document.getElementById("currentTime");
const sceneIndicator = document.getElementById("sceneIndicator");
const playPauseBtn = document.getElementById("playPauseBtn");

let activeProject = null;
let demoProgress = 0;
let lastSceneIdx = -1;
let isPlaying = true;
let rafId = null;
let lastFrameTime = 0;

function formatTime(percent) {
  const secs = Math.floor((percent / 100) * 45);
  return `0:${secs < 10 ? "0" : ""}${secs}`;
}

function updateDemoUI(forceRender = false) {
  if (!activeProject) return;
  const total = activeProject.scenes.length;
  const idx = Math.min(total - 1, Math.floor((demoProgress / 100) * total));

  if (idx !== lastSceneIdx || forceRender) {
    lastSceneIdx = idx;
    demoScreen.innerHTML = activeProject.scenes[idx];
    sceneIndicator.textContent = `SCENE ${idx + 1}/${total}`;
  }
  demoScrubber.value = demoProgress;
  currentTimeEl.textContent = formatTime(demoProgress);
}

function tick(ts) {
  if (!lastFrameTime) lastFrameTime = ts;
  const delta = (ts - lastFrameTime) / 1000;
  lastFrameTime = ts;

  if (isPlaying) {
    demoProgress += (delta / 45) * 100;
    if (demoProgress >= 100) demoProgress = 0;
    updateDemoUI();
  }
  rafId = requestAnimationFrame(tick);
}

function openDemoModal(project) {
  activeProject = project;
  demoProgress = 0;
  lastSceneIdx = -1;
  isPlaying = true;
  lastFrameTime = 0;
  demoPlayer.classList.remove("paused");

  document.getElementById("modalCategory").textContent = project.badge.toUpperCase();
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalDesc").textContent = project.description;
  document.getElementById("modalGithub").href = project.githubUrl;
  document.getElementById("modalTech").innerHTML = project.tech
    .map((t) => `<span class="skill-pill">${t}</span>`)
    .join("");

  playPauseBtn.innerHTML = `<i data-lucide="pause"></i>`;
  lucide.createIcons();

  demoModal.classList.add("open");
  updateDemoUI(true);
  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(tick);
}

function closeDemoModal() {
  demoModal.classList.remove("open");
  cancelAnimationFrame(rafId);
}

playPauseBtn.addEventListener("click", () => {
  isPlaying = !isPlaying;
  demoPlayer.classList.toggle("paused", !isPlaying);
  playPauseBtn.innerHTML = `<i data-lucide="${isPlaying ? "pause" : "play"}"></i>`;
  lucide.createIcons();
});

demoScrubber.addEventListener("input", (e) => {
  demoProgress = Number(e.target.value);
  updateDemoUI();
});

document.getElementById("closeDemoModal").addEventListener("click", closeDemoModal);
demoModal.addEventListener("click", (e) => { if (e.target === demoModal) closeDemoModal(); });

// ===== 4. RESUME MODAL & COPY EMAIL =====
const resumeModal = document.getElementById("resumeModal");
const openResume = () => resumeModal.classList.add("open");
const closeResume = () => resumeModal.classList.remove("open");

["openResumeBtn", "heroResumeBtn", "ctaResumeBtn"].forEach((id) =>
  document.getElementById(id).addEventListener("click", openResume)
);
document.getElementById("closeResumeModal").addEventListener("click", closeResume);
resumeModal.addEventListener("click", (e) => { if (e.target === resumeModal) closeResume(); });

function copyEmail() {
  navigator.clipboard.writeText(USER_EMAIL);
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}
document.getElementById("copyEmailBtn").addEventListener("click", copyEmail);
document.getElementById("ctaCopyEmailBtn").addEventListener("click", copyEmail);

// ===== 5. CTRL + K COMMAND PALETTE =====
const cmdModal = document.getElementById("cmdModal");
const cmdInput = document.getElementById("cmdInput");
const cmdList = document.getElementById("cmdList");

const commands = [
  { label: "View Resume Summary", hint: "Popup", action: openResume },
  { label: "Copy Email Address", hint: "Clipboard", action: copyEmail },
  { label: "Jump to Projects", hint: "Section", action: () => document.getElementById("projects").scrollIntoView({ behavior: "smooth" }) },
  { label: "Jump to Tech Stack", hint: "Section", action: () => document.getElementById("stack").scrollIntoView({ behavior: "smooth" }) },
  ...projects.map((p) => ({ label: `Watch Demo: ${p.title}`, hint: p.badge, action: () => openDemoModal(p) }))
];

function renderCommands(query = "") {
  const matches = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));
  cmdList.innerHTML = matches.map((c, i) => `<button class="cmd-item" data-idx="${i}">${c.label} <span>${c.hint}</span></button>`).join("");
  cmdList.querySelectorAll(".cmd-item").forEach((btn, i) => {
    btn.addEventListener("click", () => {
      cmdModal.classList.remove("open");
      matches[i].action();
    });
  });
}

function openCmd() {
  cmdModal.classList.add("open");
  cmdInput.value = "";
  renderCommands();
  cmdInput.focus();
}

["openCmdBtn", "heroCmdBtn", "footerCmdBtn"].forEach((id) =>
  document.getElementById(id).addEventListener("click", openCmd)
);
cmdInput.addEventListener("input", (e) => renderCommands(e.target.value));
cmdModal.addEventListener("click", (e) => { if (e.target === cmdModal) cmdModal.classList.remove("open"); });

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmd(); }
  if (e.key === "Escape") { closeDemoModal(); closeResume(); cmdModal.classList.remove("open"); }
});

renderProjects();
lucide.createIcons();