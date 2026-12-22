/* =============================================================
   EDIT ME — all real content lives here.
   Replace every placeholder (marked with [brackets]) with your
   actual projects, jobs, education, and volunteering.
   ============================================================= */
const CONTENT = {
  skills: [

    {
      cat: "Languages",
      tags: ["Go", "Python", "C++", "Java", "JavaScript", "TypeScript", "SQL"]
    },

    {
      cat: "Frameworks / Backend",
      tags: [
        "React.js",
        "Next.js",
        "FastAPI",
        "Node.js",
        "Express.js",
        "LangChain",
        "LangGraph"
      ]
    },

    {
      cat: "AI / ML",
      tags: [
        "RAG",
        "Agentic AI",
        "PyTorch",
        "TensorFlow",
        "Scikit-Learn",
        "FAISS",
        "OpenAI",
        "Anthropic"
      ]
    },

    {
      cat: "Cloud / DevOps",
      tags: [
        "AWS",
        "Lambda",
        "Bedrock",
        "EC2",
        "ECS",
        "S3",
        "CDK",
        "Docker",
        "Kubernetes",
        "Git",
        "GitHub",
        "Linux"
      ]
    },

    {
      cat: "Databases / Systems",
      tags: [
        "MySQL",
        "MongoDB",
        "DynamoDB",
        "Redis",
        "TCP/IP",
        "Distributed Systems"
      ]
    }
  ],
  projects: [
    {
      status: "PUBLIC REPO",
      name: "Found It — Document Intelligence System",
      period: "Dec 2026",
      bullets: [
        "Developed a full-stack RAG application supporting document-grounded conversational AI and intelligent search across PDFs exceeding 300 pages and 71,000 words.",
        "Engineered a hybrid retrieval pipeline combining BM25, BGE embeddings and Reciprocal Rank Fusion, achieving 99.43% Recall@5 on a synthetic benchmark.",
        "Integrated MiniLM Cross-Encoder reranking, improving Top-1 retrieval accuracy from 90.29% to 95.43% and reducing first-result errors by 52.94%.",
        "Implemented Gemini-powered Q&A with source-grounded responses, conversational follow-ups, OCR fallback and interactive word-level citation highlighting.",
        "Built an automated evaluation pipeline executing 800 search requests across 200 questions and four retrieval strategies, measuring accuracy, recall and RMSE.",
        "Designed a session-isolated, in-memory architecture with automatic expiration, document replacement and stale-request invalidation."
      ],
      stack: ["Python", "FastAPI", "React", "TypeScript", "Gemini", "RAG", "BGE", "BM25", "ONNX", "PyMuPDF"],
      repo: "https://github.com/vedantvpednekar10/Contract-Intelligence-System---Found-It"
    },
    {
      status: "PUBLIC REPO",

      name: "Mini Redis — Distributed Systems Engineer",

      period: "Aug 2026 – Sep 2026",

      bullets: [
        "Built a Redis-compatible in-memory database from scratch in Go, implementing a TCP server and RESP protocol parsing for standard Redis client compatibility.",

        "Designed concurrent client handling using goroutines and sync.RWMutex, enabling multiple clients to safely read and modify shared in-memory state.",

        "Implemented Strings, Hashes, TTL expiration, and Sorted Sets backed by a hash map and probabilistic skip list for O(1) score lookups and average O(log n) updates.",

        "Developed durable snapshot persistence with temporary-file writes, fsync, and atomic rename to restore database state after server restarts.",

        "Implemented asynchronous master-replica replication with full initial synchronization followed by real-time propagation of write commands."
      ],

      stack: [
        "Go",
        "TCP/IP",
        "RESP",
        "Goroutines",
        "Skip Lists",
        "Replication"
      ],

      repo: "https://github.com/vedantvpednekar10/mini-redis"
    },
    {
      status: "PUBLIC REPO",
      name: "LangChain Chatbot — AI Agent Developer",
      period: "Feb 2026 – Mar 2026",
      bullets: [
        "Built a modular multi-agent RAG chatbot architecture using LangGraph and LangChain, decoupling orchestration from tools and reducing integration time by 40%.",
        "Developed a dynamic LLM switching layer supporting OpenAI and Anthropic models, reducing API latency by up to 30% while improving system flexibility.",
        "Implemented tool orchestration workflows and prompt-engineering pipelines to improve contextual response quality and retrieval accuracy.",
        "Designed real-time validation guardrails that eliminated broken-link (404) hallucinations and significantly improved response reliability.",
        "Automated environment provisioning and deployment workflows, reducing setup time by 50% through plug-and-play configuration management."
      ],
      stack: ["Python", "LangGraph", "LangChain", "RAG", "OpenAI", "Anthropic"],
      repo: "https://github.com/vedantvpednekar10/Lanchain-Chatbot"
    },
    {
      status: "RESEARCH",
      name: "Symbolically-Grounded HDC vs XGBoost for Economic Loss Prediction",
      period: "Aug 2025 – Dec 2025",
      bullets: [
        "Built a symbolically-grounded Hyperdimensional Computing (HDC) regression model for global disaster economic loss prediction, extending HDC techniques to continuous outputs.",
        "Achieved an R² score of 0.8775 with MAE of $2.10M, outperforming XGBoost under strict temporal validation simulating real-world deployment scenarios.",
        "Engineered a structured symbolic grounding framework that reduced prediction error by 27% while improving interpretability and model robustness.",
        "Conducted ablation studies and comparative performance analysis to evaluate feature importance, generalization capability, and deployment readiness."
      ],
      stack: ["Python", "Machine Learning", "Hyperdimensional Computing"],
      repo: null
    },
    {
      status: "PUBLIC REPO",
      name: "Electronic-Based Analysis for Advertising",
      period: "Aug 2023 – Apr 2024",
      bullets: [
        "Achieved a 93% F1-score in crowd detection using YOLOv4 and 90% accuracy in multi-angle facial detection using MTCNN, improving advertisement targeting precision.",
        "Analyzed optimal billboard placement strategies and improved advertisement cost estimation accuracy by 25% through computer vision-based crowd analytics.",
        "Processed and evaluated over 1,000 real-world test cases, increasing face detection and counting accuracy by 20%.",
        "Improved facial recognition accuracy by 35% using 3D landmark tracking, Dlib 68-point facial landmarks, and Kalman filtering techniques."
      ],
      stack: ["Python", "YOLOv4", "MTCNN", "OpenCV", "Dlib"],
      repo: "https://github.com/vedantvpednekar10/Electronic-Based-Analysis-for-Advertising"
    },
    {
      status: "TEAM PROJECT",
      name: "VerifAI-ML",
      period: "Spring 2026",
      bullets: [
        "Implemented a real Retrieval-Augmented Generation layer (ChromaDB + Sentence Transformers) grounding agent reasoning in curated ML engineering best practices, replacing an aspirational README claim with working retrieval.",
        "Added genuine MLflow experiment tracking to the training pipeline, logging params and metrics for every run.",
        "Built a pytest suite covering the memory store, leakage detection, and self-healing verification logic, and removed dead legacy code from the pre-LangGraph orchestrator.",
        "Built an in-app help chatbot grounded in the same RAG knowledge base, using deterministic keyword routing to identify and visually spotlight the relevant result tab.",
        "Added a SHAP-based feature importance tab so the trained model's predictions can be explained rather than treated as a black box.",
        "Audited the codebase for security issues, including an exposed API key in a committed .env file, and corrected the README to accurately reflect actual functionality."
      ],
      stack: ["Python", "LangGraph", "ChromaDB", "MLflow", "Streamlit", "SHAP"],
      repo: "https://github.com/vedantvpednekar10/verifal-ml"
    },
    {
      status: "PUBLIC REPO",
      name: "AI-Powered Security Alert Triage & Investigation Assistant",
      period: "Jun 2026",
      bullets: [
        "Architected a full-stack SOC alert triage platform, integrating ML classification, anomaly detection, and LLM-based investigation into a unified analyst dashboard.",
        "Fixed classifier overfitting, reducing model size 93% (259MB → 19MB) while boosting recall 20 to 50 points on rare, critical attack categories.",
        "Built a RAG investigation assistant with LangChain and FAISS, grounding LLM responses in 697 MITRE ATT&CK techniques for cited threat analysis.",
        "Identified and patched a critical (CVSS 10.0) RCE vulnerability (CVE-2025-66478) in the application stack prior to deployment."
      ],
      stack: ["Python", "FastAPI", "scikit-learn", "LangChain", "FAISS", "Next.js", "Google Gemini"],
      repo: "https://github.com/vedantvpednekar10/ai-security-triage"
    }
  ],
  experience: [
    {
      period: "Jul 2026 — Present",
      role: "Backend / AI Engineer",
      org: "ZenZiee, Corp. · Syracuse, NY · Remote",
      bullets: [
        "Develop backend services and authenticated admin APIs in Go for user management, activity workflows, technical reporting, and abuse-report handling.",
        "Analyze AWS architecture and service usage to identify cost-optimization opportunities while maintaining scalability, reliability, and secure secret management.",
        "Collaborate across backend, AWS, and AI workstreams to design cloud-native integrations, service workflows, and production-ready application capabilities.",
        "Research and evaluate agentic AI approaches for future product features, focusing on technical feasibility, reliability, and production readiness."
      ]
    },
    {
      period: "Nov 2025 — May 2026",
      role: "AI Engineer — Albany Health Management Platform",
      org: "iConsult Collaborative at Syracuse University · Syracuse, NY",
      bullets: [
        "Developed a RAG-based healthcare chatbot using Amazon Bedrock to retrieve and reason over processed Garmin health data.",
        "Created LLM-driven patient health summaries from multi-source time-series data including heart rate, sleep, steps, stress, and SpO2.",
        "Designed and integrated Bedrock-powered AI services into a serverless AWS pipeline leveraging Lambda."
      ]
    },
    {
      period: "May 2025 — Aug 2025",
      role: "Software Development Engineer Intern — AI LifeBOT",
      org: "Ignited Wings Technology Pvt. Ltd. · Gurugram, India",
      bullets: [
        "Developed a RAG-based chatbot to enhance customer experience, improving FAQ response accuracy by 35% and handling real-time user queries.",
        "Enabled users to seamlessly explore company information, increasing user engagement and session time by 25%.",
        "Leveraged retrieval-augmented generation to deliver context-aware responses, reducing irrelevant or incorrect answers by 30%."
      ]
    },
    {
      period: "Apr 2024 — May 2024",
      role: "Data Science Job Simulation Intern",
      org: "Boston Consulting Group (BCG) · Remote, Mumbai, India",
      bullets: [
        "Focused on European energy market liberalization, identifying 5 key churn drivers by aligning business understanding with hypothesis framing.",
        "Performed exploratory data analysis (EDA) on 1,000+ data points to uncover actionable trends and patterns.",
        "Built predictive models that contributed to a 10% reduction in churn for PowerCo, a BCG client in the energy sector.",
        "Delivered insights through a structured presentation with 3 strategic recommendations to improve SME customer retention."
      ]
    },
    {
      period: "Oct 2023 — Dec 2023",
      role: "Data Science Analytics Intern",
      org: "DevTown · Remote, Mumbai, India",
      bullets: [
        "Developed an IMDB movie prediction model using machine learning, improving prediction accuracy by 15%.",
        "Enhanced Walmart's database efficiency by 25% through the application of big data optimization techniques.",
        "Applied Natural Language Processing (NLP) to conduct sentiment analysis on 5,000+ Instagram comments and implemented disease prediction models.",
        "Gained hands-on experience with real-world data, machine learning, and big data tools in a production-like environment."
      ]
    }
  ],
  volunteering: [
    {
      period: "Jun 2023 — May 2024 · 1 yr",
      role: "Advisor",
      org: "IIC, SFIT · Science and Technology",
      bullets: ["Guided the IIC SFIT committee in fostering innovation and entrepreneurship by supporting event strategy, collaboration, and decision-making."]
    },
    {
      period: "Jun 2023 — May 2024 · 1 yr",
      role: "Advisor",
      org: "TEDxSFIT · Education",
      bullets: ["Advised the TEDxSFIT team on operational planning, finance, and team coordination, drawing from previous leadership experience to ensure a successful event."]
    },
    {
      period: "Jun 2022 — May 2023 · 1 yr",
      role: "Co-Overall Coordinator",
      org: "IIC, SFIT · Science and Technology",
      bullets: [
        "Led the committee as the top decision-maker, overseeing all strategic and operational aspects.",
        "Managed cross-functional teams, coordinated multiple events, and ensured smooth execution of committee goals.",
        "Took key leadership decisions to align team efforts with organizational vision and maximize impact.",
        "Fostered collaboration among different departments to drive participation and innovation.",
        "Played a pivotal role in planning, budgeting, conflict resolution, and final execution of events and initiatives."
      ]
    },
    {
      period: "Jun 2022 — May 2023 · 1 yr",
      role: "Head of Administration",
      org: "TEDxSFIT · Education",
      bullets: [
        "Oversaw administrative operations across multiple departments to ensure the seamless execution of the event TEDxSFIT.",
        "Played a central role in coordinating logistics, team workflows, and inter-departmental communication.",
        "Helped drive key financial decisions related to budgeting, including expenses for goodie bags, catering, and other event essentials.",
        "Actively attended to speaker needs, ensuring their schedules, logistics, and overall experience were managed professionally and efficiently, contributing to the event's success both onstage and behind the scenes.",
        "Ensured all teams from curation to design to technical were aligned with the event timeline and objectives.",
        "Had a strong voice in decision making processes, contributing actively to strategic planning and execution."
      ]
    },
    {
      period: "Jul 2021 — May 2022 · 11 mos",
      role: "E-Leader",
      org: "IIC, SFIT · Science and Technology",
      bullets: []
    },
    {
      period: "Jul 2021 — May 2022 · 11 mos",
      role: "Marketing Executive",
      org: "TEDxSFIT",
      bullets: []
    }
  ],
  education: [
    {
      period: "Graduated May 2026",
      role: "Master of Science in Computer Science",
      org: "Syracuse University · Syracuse, NY",
      desc: "GPA: 3.4 / 4.0"
    },
    {
      period: "Graduated May 2024",
      role: "Bachelor of Engineering in Computer Engineering",
      org: "St. Francis Institute of Technology · Mumbai, India",
      desc: "Honors in Cyber Security · GPA: 3.3 / 4.0"
    }
  ],
  certifications: [
    { period: "Certification", role: "Gemini Certification for Students (K12)", org: "Google for Education", desc: "" },
    { period: "Certification", role: "Cloud Computing with AWS Bootcamp", org: "Microsoft Learn Student Ambassadors Program", desc: "" },
    { period: "Certification", role: "Backend Web Development Bootcamp", org: "Google Developer Student Clubs · KIIT Chapter", desc: "JavaScript, Node.js, and Express" },
    { period: "Certification", role: "Front End Web Development Bootcamp", org: "AWS Community Builders", desc: "React.js and JavaScript" }
  ]
};

/* ---------- shared icon ---------- */
const HEX_ICON = `<svg viewBox="0 0 24 24"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7"></polygon><circle cx="12" cy="12" r="2"></circle></svg>`;

/* ---------- highlight quantified numbers/stats within bullet text ---------- */
const STAT_REGEX = /(\$[\d,]+\.?\d*[MK]?|\d+(?:\.\d+)?%|\d+\s?(?:MB|KB|GB)|\d\.\d{2,4}\b|\b\d{1,3}(?:,\d{3})+\+?|\b\d+\+|CVSS\s?[\d.]+|CVE-[\d-]+)/g;
function hl(text){
  return text.replace(STAT_REGEX, '<span class="stat">$1</span>');
}

/* =============================================================
   RING STAGE — "Showcase Stream" — Skills
/* =============================================================
   SKILLS STRIP — each skill in its own chip, gliding continuously
   in a tight, looping band. Hover pauses it; a click locks it so
   someone can read whatever's currently in view.
   ============================================================= */
(function initSkillsStrip(){
  const stage = document.getElementById('skillsStripStage');
  const track = document.getElementById('skillsStripTrack');
  const CAT_COLORS = ['#e3a857', '#6ee7b7', '#7ab8e0', '#c9a6e8'];

  function hexToRgba(hex, a){
    const h = hex.replace('#','');
    const r = parseInt(h.substring(0,2),16), g = parseInt(h.substring(2,4),16), b = parseInt(h.substring(4,6),16);
    return `rgba(${r},${g},${b},${a})`;
  }

  const flat = [];
  CONTENT.skills.forEach((s, ci) => {
    const color = CAT_COLORS[ci % CAT_COLORS.length];
    flat.push({ type: 'divider', name: s.cat, color });
    s.tags.forEach(t => flat.push({ type: 'skill', name: t, color }));
  });
  const n = flat.length;
  const SLOT = window.innerWidth >= 1800 ? 210 : (window.innerWidth >= 1440 ? 192 : 168); // tight spacing between chip centers, scaled up on large screens
  const total = n * SLOT;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  track.innerHTML = flat.map(item => {
    if(item.type === 'divider'){
      return `
      <div class="skill-chip skill-divider" style="--cat-solid:${item.color};">
        <span class="skill-chip-name">${item.name}</span>
      </div>`;
    }
    return `
    <div class="skill-chip" style="--cat-border:${hexToRgba(item.color,0.4)};">
      <span class="skill-chip-name">${item.name}</span>
    </div>`;
  }).join('');

  const chips = track.querySelectorAll('.skill-chip');
  let offsetPx = 0;
  let hovered = false;
  let locked = false;
  const SPEED = 0.85; // px per frame — brisker than the old ring rotation

  function frame(){
    requestAnimationFrame(frame);
    if(!hovered && !locked && !prefersReduced) offsetPx += SPEED;

    chips.forEach((chip, i) => {
      let pos = (i * SLOT - offsetPx) % total;
      if(pos < -total / 2) pos += total;
      if(pos > total / 2) pos -= total;
      const dist = Math.abs(pos);
      const maxDist = total / 2;
      const t = Math.min(dist / maxDist, 1);
      const rot = Math.max(-40, Math.min(40, pos * -0.22));
      const scale = 1 - t * 0.32;
      const opacity = 1 - t * 0.85;
      const z = -dist * 0.5;
      chip.style.transform = `translate(-50%,-50%) translateX(${pos}px) translateZ(${z}px) rotateY(${rot}deg) scale(${scale})`;
      chip.style.opacity = opacity;
      chip.style.zIndex = String(1000 - Math.round(dist));
    });
  }

  stage.addEventListener('mouseenter', () => hovered = true);
  stage.addEventListener('mouseleave', () => hovered = false);

  let suppressNextClick = false;
  stage.addEventListener('click', () => {
    if(suppressNextClick){ suppressNextClick = false; return; }
    locked = !locked;
    stage.classList.toggle('locked', locked);
  });
  stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    offsetPx += (e.deltaY !== 0 ? e.deltaY : e.deltaX);
  }, { passive: false });

  // touch support: touching pauses it, dragging scrubs through skills,
  // lifting your finger resumes the auto-flow (no lasting "stuck" pause)
  let touchStartX = 0, touchStartOffset = 0, touchDragged = false;
  stage.addEventListener('touchstart', (e) => {
    hovered = true;
    touchDragged = false;
    touchStartX = e.touches[0].clientX;
    touchStartOffset = offsetPx;
  }, { passive: true });

  stage.addEventListener('touchmove', (e) => {
    const dx = touchStartX - e.touches[0].clientX;
    if(Math.abs(dx) > 5){
      touchDragged = true;
      offsetPx = touchStartOffset + dx;
      e.preventDefault(); // stop the page from scrolling once it's clearly a horizontal drag
    }
  }, { passive: false });

  stage.addEventListener('touchend', () => {
    hovered = false;
    if(touchDragged){ suppressNextClick = true; }
  });

  frame();
})();

/* =============================================================
   ORBIT CAROUSEL — Projects
   Coverflow-style depth carousel: the active project sits front
   and center, the others recede in an arc behind it.
   ============================================================= */
(function initProjectsOrbit(){
  const track = document.getElementById('orbitTrack');
  const dotsEl = document.getElementById('orbitDots');
  const n = CONTENT.projects.length;
  let active = 0;

  track.innerHTML = CONTENT.projects.map((p, i) => {
    const codeLink = p.repo
      ? `<a href="${p.repo}" target="_blank" rel="noopener">Code ↗</a>`
      : `<span style="font-family:var(--mono);font-size:12px;color:var(--text-faint);">Private repo</span>`;
    return `
    <div class="orbit-card orbit-card-wide" data-index="${i}">
      <div class="project-card">
        <div class="project-top">
          <span class="project-status">${p.status}</span>
          <span class="project-index">0${i+1}</span>
        </div>
        <h3 class="project-name">${p.name}</h3>
        ${p.bullets && p.bullets.length ? `<ul class="project-bullets">${p.bullets.map(b => `<li>${hl(b)}</li>`).join('')}</ul>` : `<p class="project-desc">${p.desc}</p>`}
        <div class="project-stack">${p.stack.map(s => `<span class="stack-pill">${s}</span>`).join('')}</div>
        <div class="project-links">
          <span style="font-family:var(--mono);font-size:11px;color:var(--text-faint);">${p.period}</span>
          ${codeLink}
        </div>
      </div>
    </div>`;
  }).join('');

  dotsEl.innerHTML = CONTENT.projects.map((p, i) =>
    `<button class="orbit-dot${i===0?' active':''}" data-index="${i}" aria-label="${p.name}"></button>`).join('');

  const cards = track.querySelectorAll('.orbit-card');
  const dots = dotsEl.querySelectorAll('.orbit-dot');
  const stage = document.getElementById('orbitStage');

  // size the stage to fit the tallest card so long entries never spill over the controls
  function sizeStage(){
    let maxH = 0;
    cards.forEach(card => {
      const h = card.querySelector('.project-card').getBoundingClientRect().height;
      if(h > maxH) maxH = h;
    });
    stage.style.height = Math.max(440, maxH + 130) + 'px';
  }
  sizeStage();
  setTimeout(sizeStage, 400);
  setTimeout(sizeStage, 1200);
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(sizeStage, 150);
  });
  window.addEventListener('load', sizeStage);
  if(document.fonts && document.fonts.ready){ document.fonts.ready.then(sizeStage); }

  function render(){
    cards.forEach((card, i) => {
      let offset = i - active;
      if(offset > n / 2) offset -= n;
      if(offset < -n / 2) offset += n;
      const x = offset * 460;
      const z = -Math.abs(offset) * 240;
      const rot = offset * -28;
      const scale = offset === 0 ? 1 : 0.76;
      const opacity = Math.abs(offset) > 1 ? 0 : (offset === 0 ? 1 : 0.45);
      card.style.transform = `translate(-50%,-50%) translateX(${x}px) translateZ(${z}px) rotateY(${rot}deg) scale(${scale})`;
      card.style.opacity = opacity;
      card.style.zIndex = 10 - Math.abs(offset);
      card.style.pointerEvents = Math.abs(offset) > 1 ? 'none' : 'auto';
      card.classList.toggle('is-active', offset === 0);
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === active));
  }
  function goTo(i){ active = ((i % n) + n) % n; render(); }

  cards.forEach((card, i) => card.addEventListener('click', () => { if(i !== active) goTo(i); }));
  dotsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.orbit-dot');
    if(btn) goTo(+btn.dataset.index);
  });
  document.getElementById('orbitPrev').addEventListener('click', () => goTo(active - 1));
  document.getElementById('orbitNext').addEventListener('click', () => goTo(active + 1));

  render();
})();

/* =============================================================
   ORBIT CAROUSEL — Volunteering
   Same big, focused depth-carousel as Projects. The active card
   is shown at full size with the complete description visible.
   ============================================================= */
(function initVolunteeringOrbit(){
  const track = document.getElementById('volOrbitTrack');
  const dotsEl = document.getElementById('volOrbitDots');
  const items = CONTENT.volunteering;
  const n = items.length;
  let active = 0;

  track.innerHTML = items.map(it => {
    const many = it.bullets && it.bullets.length > 1;
    const cardClass = many ? 'orbit-card orbit-card-wide' : 'orbit-card';
    const bulletsHTML = it.bullets && it.bullets.length
      ? `<ul class="t-bullets${many ? ' t-bullets-2col' : ''}">${it.bullets.map(b => `<li>${hl(b)}</li>`).join('')}</ul>`
      : '';
    return `
    <div class="${cardClass}">
      <div class="t-card" style="height:auto;">
        <div class="t-meta"><span class="t-period">${it.period}</span></div>
        <div class="t-role">${it.role}</div>
        <div class="t-org">${it.org}</div>
        ${bulletsHTML}
      </div>
    </div>`;
  }).join('');

  dotsEl.innerHTML = items.map((it, i) =>
    `<button class="orbit-dot${i===0?' active':''}" data-index="${i}" aria-label="${it.role}"></button>`).join('');

  const cards = track.querySelectorAll('.orbit-card');
  const dots = dotsEl.querySelectorAll('.orbit-dot');
  const stage = document.getElementById('volOrbitStage');

  // size the stage to fit the tallest card so long entries never spill over the controls
  // (re-measured on resize since mobile's single-column bullets are much taller than desktop's 2-column layout)
  function sizeStage(){
    let maxH = 0;
    cards.forEach(card => {
      const h = card.querySelector('.t-card').getBoundingClientRect().height;
      if(h > maxH) maxH = h;
    });
    stage.style.height = Math.max(440, maxH + 130) + 'px';
  }
  sizeStage();
  setTimeout(sizeStage, 400);
  setTimeout(sizeStage, 1200);
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(sizeStage, 150);
  });
  window.addEventListener('load', sizeStage);
  if(document.fonts && document.fonts.ready){ document.fonts.ready.then(sizeStage); }

  function render(){
    cards.forEach((card, i) => {
      let offset = i - active;
      if(offset > n / 2) offset -= n;
      if(offset < -n / 2) offset += n;
      const x = offset * 460;
      const z = -Math.abs(offset) * 240;
      const rot = offset * -28;
      const scale = offset === 0 ? 1 : 0.76;
      const opacity = Math.abs(offset) > 1 ? 0 : (offset === 0 ? 1 : 0.45);
      card.style.transform = `translate(-50%,-50%) translateX(${x}px) translateZ(${z}px) rotateY(${rot}deg) scale(${scale})`;
      card.style.opacity = opacity;
      card.style.zIndex = 10 - Math.abs(offset);
      card.style.pointerEvents = Math.abs(offset) > 1 ? 'none' : 'auto';
      card.classList.toggle('is-active', offset === 0);
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === active));
  }
  function goTo(i){ active = ((i % n) + n) % n; render(); }

  cards.forEach((card, i) => card.addEventListener('click', () => { if(i !== active) goTo(i); }));
  dotsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.orbit-dot');
    if(btn) goTo(+btn.dataset.index);
  });
  document.getElementById('volOrbitPrev').addEventListener('click', () => goTo(active - 1));
  document.getElementById('volOrbitNext').addEventListener('click', () => goTo(active + 1));

  render();
})();

/* ---------- render timeline (experience / education / certifications) ---------- */
function renderTimeline(id, items){
  const el = document.getElementById(id);
  el.innerHTML = items.map(it => `
    <div class="t-item">
      <div class="t-dot"></div>
      <div class="t-card">
        <div class="t-meta"><span class="t-period">${it.period}</span></div>
        <div class="t-role">${it.role}</div>
        <div class="t-org">${it.org}</div>
        ${it.bullets && it.bullets.length ? `<ul class="t-bullets">${it.bullets.map(b => `<li>${hl(b)}</li>`).join('')}</ul>` : (it.desc ? `<div class="t-desc">${hl(it.desc)}</div>` : '')}
      </div>
    </div>`).join('');
}
renderTimeline('timeline-experience', CONTENT.experience);
renderTimeline('timeline-education', CONTENT.education);
renderTimeline('timeline-certifications', CONTENT.certifications);

/* ---------- tabs ---------- */
document.getElementById('tabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if(!btn) return;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('panel-' + btn.dataset.tab).classList.add('active');
});

/* ---------- mobile nav ---------- */
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
  document.getElementById('navLinks').classList.remove('open');
}));

/* ---------- scroll reveal ---------- */
const revealEls = document.querySelectorAll('.reveal, .t-item, #skillsCircuit');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));


/* =============================================================
   HERO WIREFRAME — local, confined to the hero photo area only
   ============================================================= */
(function initHeroWireframe(){
  const canvas = document.getElementById('hero-canvas');
  if(!canvas || !window.THREE) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
  camera.position.set(0, 0, 9);

  function sizeCanvas(){
    const w = canvas.parentElement.clientWidth || canvas.clientWidth;
    const h = canvas.parentElement.clientHeight || canvas.clientHeight || 480;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  sizeCanvas();
  setTimeout(sizeCanvas, 200);
  setTimeout(sizeCanvas, 800);
  window.addEventListener('resize', sizeCanvas);
  if(window.ResizeObserver){
    new ResizeObserver(sizeCanvas).observe(canvas.parentElement);
  }

  // brass wireframe icosahedron
  const geo = new THREE.IcosahedronGeometry(2.6, 1);
  const mat = new THREE.MeshBasicMaterial({ color: 0xe3a857, wireframe:true, transparent:true, opacity:0.55 });
  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);

  // inner solid-ish core, dim
  const coreGeo = new THREE.IcosahedronGeometry(1.4, 0);
  const coreMat = new THREE.MeshBasicMaterial({ color: 0x6ee7b7, wireframe:true, transparent:true, opacity:0.25 });
  const core = new THREE.Mesh(coreGeo, coreMat);
  scene.add(core);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5);
    mouseY = (e.clientY / window.innerHeight - 0.5);
  });

  let raf;
  function animate(){
    raf = requestAnimationFrame(animate);
    if(!prefersReduced){
      mesh.rotation.x += 0.0016;
      mesh.rotation.y += 0.0024;
      core.rotation.x -= 0.001;
      core.rotation.y -= 0.0018;
    }
    camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.03;
    camera.position.y += (-mouseY * 1.5 - camera.position.y) * 0.03;
    camera.lookAt(0,0,0);
    renderer.render(scene, camera);
  }
  animate();

  document.addEventListener('visibilitychange', () => {
    if(document.hidden){ cancelAnimationFrame(raf); raf = null; }
    else if(!raf){ animate(); }
  });
})();

/* =============================================================
   GLOBAL NETWORK BACKGROUND — connectivity constellation with
   flying pulses and periodic shooting stars, fixed behind the
   whole site, more responsive to the mouse for a "fun" feel
   ============================================================= */
(function initGlobalNetwork(){
  const canvas = document.getElementById('bg-canvas');
  if(!canvas || !window.THREE) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
  camera.position.set(0, 0, 11);

  function sizeCanvas(){
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  sizeCanvas();
  setTimeout(sizeCanvas, 200);
  setTimeout(sizeCanvas, 800);
  window.addEventListener('resize', sizeCanvas);

  // particle field
  const particleCount = 200;
  const positions = new Float32Array(particleCount * 3);
  for(let i=0;i<particleCount;i++){
    positions[i*3] = (Math.random()-0.5) * 18;
    positions[i*3+1] = (Math.random()-0.5) * 16;
    positions[i*3+2] = (Math.random()-0.5) * 8 - 2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({ color:0xe7e5de, size:0.04, transparent:true, opacity:0.55 });
  const points = new THREE.Points(pGeo, pMat);

  const particleGroup = new THREE.Group();
  particleGroup.add(points);
  scene.add(particleGroup);

  // connectivity lines between nearby particles (constellation effect)
  const linkThreshold = 2.6;
  const linkPositions = [];
  for(let i=0;i<particleCount;i++){
    for(let j=i+1;j<particleCount;j++){
      const dx = positions[i*3] - positions[j*3];
      const dy = positions[i*3+1] - positions[j*3+1];
      const dz = positions[i*3+2] - positions[j*3+2];
      const distSq = dx*dx + dy*dy + dz*dz;
      if(distSq < linkThreshold*linkThreshold){
        linkPositions.push(positions[i*3], positions[i*3+1], positions[i*3+2]);
        linkPositions.push(positions[j*3], positions[j*3+1], positions[j*3+2]);
      }
    }
  }
  const linkGeo = new THREE.BufferGeometry();
  linkGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linkPositions), 3));
  const linkMat = new THREE.LineBasicMaterial({ color:0x6ee7b7, transparent:true, opacity:0.2 });
  const links = new THREE.LineSegments(linkGeo, linkMat);
  particleGroup.add(links);

  // flying pulses that travel back and forth along real connections
  const pulseCount = Math.min(10, linkPositions.length / 6);
  const pulses = [];
  const pulseGeo = new THREE.SphereGeometry(0.05, 8, 8);
  const pulseMat = new THREE.MeshBasicMaterial({ color:0xe3a857, transparent:true, opacity:0.9 });
  for(let k=0;k<pulseCount;k++){
    const pairIndex = Math.floor(Math.random() * (linkPositions.length / 6)) * 6;
    const a = new THREE.Vector3(linkPositions[pairIndex], linkPositions[pairIndex+1], linkPositions[pairIndex+2]);
    const b = new THREE.Vector3(linkPositions[pairIndex+3], linkPositions[pairIndex+4], linkPositions[pairIndex+5]);
    const mesh = new THREE.Mesh(pulseGeo, pulseMat.clone());
    particleGroup.add(mesh);
    pulses.push({ mesh, a, b, speed: 0.3 + Math.random()*0.35, offset: Math.random()*Math.PI*2 });
  }

  // shooting stars — bright streaks that fly across the scene at random intervals
  const starPool = [];
  const starPoolSize = 3;
  for(let s=0;s<starPoolSize;s++){
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3)); // 2 points, head+tail
    const starMat = new THREE.LineBasicMaterial({ color:0xfff3dd, transparent:true, opacity:0 });
    const line = new THREE.Line(starGeo, starMat);
    scene.add(line);
    starPool.push({ line, active:false, t:0, duration:1, start:new THREE.Vector3(), vel:new THREE.Vector3(), nextSpawn: 1 + Math.random()*3 });
  }
  function spawnStar(star){
    const startX = (Math.random()-0.5) * 10 - 6;
    const startY = 8 + Math.random()*3;
    star.start.set(startX, startY, (Math.random()-0.5)*6);
    const angle = -0.55 - Math.random()*0.35; // mostly downward-right diagonal
    const speed = 16 + Math.random()*8;
    star.vel.set(Math.cos(angle)*speed, Math.sin(angle)*speed, 0);
    star.duration = 0.9 + Math.random()*0.5;
    star.t = 0;
    star.active = true;
    star.line.material.opacity = 0;
  }

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5);
    mouseY = (e.clientY / window.innerHeight - 0.5);
  });
  // a little extra "fun" drift target that eases toward the cursor's recent path
  let driftX = 0, driftY = 0;

  let raf;
  let clock = 0;
  function animate(){
    raf = requestAnimationFrame(animate);
    const dt = 0.016;
    if(!prefersReduced){
      particleGroup.rotation.y += 0.0005;
      particleGroup.rotation.x += 0.00012;
      clock += dt;
      pulses.forEach(p => {
        const t = (Math.sin(clock * p.speed + p.offset) + 1) / 2;
        p.mesh.position.lerpVectors(p.a, p.b, t);
      });

      // shooting stars
      starPool.forEach(star => {
        if(!star.active){
          star.nextSpawn -= dt;
          if(star.nextSpawn <= 0) spawnStar(star);
          return;
        }
        star.t += dt;
        const head = star.start.clone().addScaledVector(star.vel, star.t);
        const tail = star.start.clone().addScaledVector(star.vel, Math.max(star.t - 0.12, 0));
        const posAttr = star.line.geometry.attributes.position;
        posAttr.setXYZ(0, head.x, head.y, head.z);
        posAttr.setXYZ(1, tail.x, tail.y, tail.z);
        posAttr.needsUpdate = true;
        const lifeT = star.t / star.duration;
        star.line.material.opacity = lifeT < 0.15 ? lifeT / 0.15 : Math.max(0, 1 - (lifeT - 0.15) / 0.85);
        if(star.t >= star.duration){
          star.active = false;
          star.nextSpawn = 2.5 + Math.random()*4.5;
          star.line.material.opacity = 0;
        }
      });
    }
    // playful, slightly elastic parallax that overshoots a touch before settling
    driftX += (mouseX - driftX) * 0.06;
    driftY += (mouseY - driftY) * 0.06;
    camera.position.x += (driftX * 3 - camera.position.x) * 0.04;
    camera.position.y += (-driftY * 2.4 - camera.position.y) * 0.04;
    camera.lookAt(0,0,0);
    renderer.render(scene, camera);
  }
  animate();

  document.addEventListener('visibilitychange', () => {
    if(document.hidden){ cancelAnimationFrame(raf); raf = null; }
    else if(!raf){ animate(); }
  });
})();