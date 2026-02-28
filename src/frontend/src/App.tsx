import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Toaster } from "@/components/ui/sonner";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

// ── Types ──────────────────────────────────────────────
interface Project {
  num: string;
  title: string;
  acc: string;
  label: string;
  cat: string;
  github: string;
  extraLinks?: Array<{ label: string; url: string }>;
  desc: string;
  stack: string[];
  impact: string[];
}

// ── Data ───────────────────────────────────────────────
const PROJECTS: Project[] = [
  {
    num: "01",
    title: "Plant Disease Identification System",
    acc: "~96%",
    label: "Validation Accuracy",
    cat: "Deep Learning · Computer Vision · Flask",
    github: "https://github.com/Goutham296/plant-diseases-identification",
    desc: "Farmers lose 30–40% of crop yield annually due to undetected diseases — yet manual diagnosis is slow and inaccessible. <strong>Engineered a custom 38-class CNN</strong> in TensorFlow/Keras with Conv2D, BatchNorm, and Dropout layers, trained on <strong>87,000+ leaf images</strong> with advanced augmentation pipelines. Deployed via a <strong>Flask REST API</strong> for real-time inference, achieving ~96% validation accuracy and reducing overfitting by 18% — delivering an accessible precision agriculture tool.",
    stack: [
      "TensorFlow 2.x",
      "Keras",
      "CNN",
      "Conv2D",
      "BatchNorm",
      "Flask REST API",
      "NumPy",
      "Keras Augmentation",
    ],
    impact: [
      "38 plant disease classes classified",
      "87,000+ training images preprocessed",
      "~96% validation accuracy achieved",
      "18% overfitting reduction via regularisation",
      "Real-time Flask REST API deployed",
      "Applicable to precision agriculture",
    ],
  },
  {
    num: "02",
    title: "Duplicate Seeds Identification System",
    acc: "93%+",
    label: "Identification Accuracy",
    cat: "Transfer Learning · Computer Vision · React",
    github: "https://github.com/Goutham296/seeds-identification",
    desc: "Agricultural QC relies on slow manual inspection, creating bottlenecks and costly errors in seed supply chains. <strong>Architected a transfer learning pipeline using MobileNetV2</strong> (pretrained on ImageNet) combined with OpenCV preprocessing and scikit-learn cosine similarity scoring across a custom dataset of 5,000+ seed images. Integrated the inference engine with a <strong>React mobile-friendly frontend</strong> for real-time, on-device quality inspection — achieving 93%+ identification accuracy and automating the entire QC workflow.",
    stack: [
      "MobileNetV2",
      "OpenCV",
      "scikit-learn",
      "Transfer Learning",
      "Cosine Similarity",
      "ImageNet",
      "React.js",
    ],
    impact: [
      "5,000+ custom seed images processed",
      "93%+ identification accuracy",
      "Agricultural QC automation",
      "Mobile-friendly React frontend",
      "Real-time inference pipeline",
      "Cosine similarity scoring",
    ],
  },
  {
    num: "03",
    title: "Ensemble DDoS Attack Detection",
    acc: "99.1%",
    label: "Accuracy · <0.5% False Positive Rate",
    cat: "Ensemble ML · Cybersecurity · scikit-learn",
    github: "https://github.com/Goutham296/DDOS-attacks",
    desc: "DDoS attacks are increasingly sophisticated, and rule-based detection systems produce high false-positive rates that overwhelm security teams. <strong>Designed an ensemble VotingClassifier</strong> combining Random Forest, XGBoost, and SVM on the CIC-DDoS2019 dataset (50,000+ records). Applied SMOTE oversampling for class imbalance and GridSearchCV for hyperparameter tuning. <strong>Achieved 99.1% accuracy with &lt;0.5% false-positive rate</strong> — a result that demonstrably reduces alert fatigue in security operations.",
    stack: [
      "scikit-learn",
      "XGBoost",
      "Random Forest",
      "SVM",
      "VotingClassifier",
      "Pandas",
      "SMOTE",
      "GridSearchCV",
      "Seaborn",
    ],
    impact: [
      "50,000+ network records analysed",
      "99.1% classification accuracy",
      "<0.5% false-positive rate",
      "SMOTE class imbalance handling",
      "GridSearchCV hyperparameter tuning",
      "ROC-AUC & confusion matrix visualised",
    ],
  },
  {
    num: "04",
    title: "Legal Court Data Scraping Suite",
    acc: "3 Courts",
    label: "MP · Supreme · Telangana",
    cat: "Web Scraping · Automation · Internship",
    github: "https://github.com/Goutham296/Supreme-Court-Scrap",
    extraLinks: [
      {
        label: "MP High Court",
        url: "https://github.com/Goutham296/Madhya-Pradesh-High-Court-Scrap",
      },
      {
        label: "Telangana HC",
        url: "https://github.com/Goutham296/Telangana-High-Court-Scrap",
      },
    ],
    desc: "Legal teams at Treffersource Technologies spent hours manually tracking case statuses across 3 separate court portals — a process prone to errors and delays. <strong>Engineered a headless Selenium + BeautifulSoup automation suite</strong> targeting MP High Court, Supreme Court of India, and Telangana High Court. Extracted case numbers, party names, hearing dates, and judgement statuses via headless ChromeDriver and serialised structured JSON for direct consumption by a <strong>React.js dashboard — eliminating 100% of manual case-tracking effort</strong> for the client.",
    stack: [
      "Python",
      "Selenium",
      "BeautifulSoup",
      "ChromeDriver (Headless)",
      "JSON Serialisation",
      "React.js",
      "openpyxl",
    ],
    impact: [
      "3 court portals automated (MP HC, Supreme Court, Telangana HC)",
      "Case numbers, party names, dates & judgements extracted",
      "Headless browser for JS-rendered pages",
      "Structured JSON output for React dashboard",
      "100% manual tracking effort eliminated",
      "Delivered during Jan–Mar 2026 internship",
    ],
  },
];

const AWARDS = [
  {
    icon: "🏆",
    title: "1st Place · ANTRA Hackathon",
    org: "IIT Hyderabad · IRMA-ISEED · 2023",
    desc: "Top 20 of 200+ competing teams. Won ₹50,000 prize from ANTRA HACKATHON by IRMA-ISEED & Tihan IIT Hyderabad. Delivered live end-to-end Python ML inference demo before IIT judges.",
  },
  {
    icon: "🎓",
    title: "1st Place · IIT Odisha Hackathon",
    org: "IIT Odisha · National Level",
    desc: "Secured 1st place at the IIT Odisha hackathon, demonstrating advanced Python and AI/ML problem-solving skills in a competitive national-level engineering challenge.",
  },
  {
    icon: "🥇",
    title: "1st Place · Project Expo",
    org: "Annual Technical Fest · St. Peter's Engineering College",
    desc: "Awarded 1st place for a Python deep learning solution with quantifiable accuracy metrics and clean modular codebase. Evaluated by faculty judges and visiting industry professionals.",
  },
  {
    icon: "🌍",
    title: "1st Place · Smart India Challenge",
    org: "Medhanvesh 2023 · BVRIT · 9th National Level",
    desc: "Led a Python/ML team to 1st place at the national-level Students Tech Fest organised by BVRIT Hyderabad, competing against 50+ institution teams across India.",
  },
  {
    icon: "⚡",
    title: "CODE HUNTER · SPECFIESTA'24",
    org: "Annual Technical Fest · Feb 2024",
    desc: "Competed in a Python algorithmic contest solving DSA, dynamic programming, and string manipulation problems under strict time limits. Ranked among top college performers.",
  },
  {
    icon: "🚀",
    title: "Hack-Z Hackathon",
    org: "Edwisely + Osmania TBI · Oct 2023",
    desc: "Developed a Python Selenium web-scraping & Matplotlib data-visualisation prototype for a smart-city use case in a 24-hour hackathon at Osmania University TBI, Hyderabad.",
  },
  {
    icon: "📄",
    title: "Paper Presentation · AQUILA-2022",
    org: "Annual Technical Fest · May 2022",
    desc: "Authored and delivered 'Python Applications in ML' covering model selection, cross-validation, evaluation metrics, and deployment strategies to 100+ students and faculty.",
  },
];

const CERTS = [
  {
    icon: "📘",
    name: "Python & ML Workshop — End-to-End Pipelines",
    issuer: "St. Peter's Engineering College · Dept. CSE/IT & AIML",
    date: "Aug 2022 · 2-Day Intensive · 150+ attendees · Pandas, NumPy, scikit-learn",
    badge: "Completed",
  },
  {
    icon: "🎖️",
    name: "Python Data Science Research Poster Exhibition",
    issuer: "St. Peter's Engineering College",
    date: "75th Independence Day · Aug 2022 · 200+ audience including industry guests",
    badge: "Exhibited",
  },
  {
    icon: "🏅",
    name: "CODE HUNTER — Python Algorithmic Contest",
    issuer: "SPECFIESTA'24 · Annual Technical Fest",
    date: "Feb 2024 · DSA, Dynamic Programming & String Manipulation",
    badge: "Participated",
  },
  {
    icon: "🚀",
    name: "Hack-Z Hackathon · Smart City Challenge",
    issuer: "Edwisely & Osmania Technology Business Incubator",
    date: "Oct 2023 · 24-Hour Hackathon · Osmania University TBI, Hyderabad",
    badge: "Participated",
  },
];

const PUBLICATIONS = [
  {
    num: "01",
    type: "📢 Paper Presentation",
    title: `"Python Applications in Machine Learning: Model Selection, Cross-Validation & Deployment"`,
    venue:
      "AQUILA-2022 Annual Technical Fest · St. Peter's Engineering College · May 2022 · Audience: 100+ students & faculty",
    tags: [
      "Python",
      "scikit-learn",
      "Model Selection",
      "Cross-Validation",
      "ML Deployment",
    ],
  },
  {
    num: "02",
    type: "🗒️ Poster Presentation",
    title: "Python Data Science Research Poster — Applications & Methodologies",
    venue:
      "75th Independence Day Technical Exhibition · St. Peter's Engineering College · Aug 2022 · Audience: 200+ including students, industry guests & college management",
    tags: ["Data Science", "Pandas", "Matplotlib", "Research Methods"],
  },
];

const EDUCATION = [
  {
    years: "2020 – 2024",
    degree: "B.Tech — Artificial Intelligence & Machine Learning (CSM)",
    inst: "St. Peter's Engineering College, Hyderabad",
    score: "7.98",
    scoreLabel: "CGPA",
  },
  {
    years: "2018 – 2020",
    degree: "Intermediate (12th Standard)",
    inst: "Sri Chaitanya Junior College",
    score: "83%",
    scoreLabel: "Aggregate",
  },
  {
    years: "2005 – 2018",
    degree: "SSC (10th Standard) — Mathematics",
    inst: "Rainbow English Medium High School",
    score: "9.3",
    scoreLabel: "CGPA",
  },
];

const SKILLS = [
  {
    icon: "🧠",
    title: "AI & Machine Learning",
    tags: [
      ["TensorFlow", "c"],
      ["Keras", "c"],
      ["scikit-learn", "c"],
      ["XGBoost", "c"],
      ["CNN", ""],
      ["MobileNetV2", ""],
      ["Transfer Learning", ""],
      ["VotingClassifier", ""],
      ["SMOTE", ""],
      ["GridSearchCV", ""],
    ],
  },
  {
    icon: "🐍",
    title: "Python Development",
    tags: [
      ["Python 3.x", "c"],
      ["Pandas", "c"],
      ["NumPy", "c"],
      ["Matplotlib", ""],
      ["Seaborn", ""],
      ["openpyxl", ""],
      ["pytest", ""],
    ],
  },
  {
    icon: "🌐",
    title: "Web & APIs",
    tags: [
      ["Flask", "c"],
      ["REST APIs", "c"],
      ["React.js", "v"],
      ["Google Sheets API", ""],
      ["OAuth2", ""],
      ["Postman", ""],
    ],
  },
  {
    icon: "🤖",
    title: "Automation & Scraping",
    tags: [
      ["Selenium", "c"],
      ["BeautifulSoup", "c"],
      ["Headless ChromeDriver", ""],
      ["JSON Pipelines", ""],
    ],
  },
  {
    icon: "👁️",
    title: "Computer Vision",
    tags: [
      ["OpenCV", "c"],
      ["Image Preprocessing", ""],
      ["Data Augmentation", ""],
      ["Cosine Similarity", ""],
    ],
  },
  {
    icon: "🗄️",
    title: "Tools & Databases",
    tags: [
      ["Git / GitHub", "c"],
      ["MySQL", "c"],
      ["Jupyter Notebook", ""],
      ["Postman", ""],
    ],
  },
  {
    icon: "🔗",
    title: "MuleSoft & Integration",
    tags: [
      ["MuleSoft", "v"],
      ["AnyPoint Studio", "v"],
      ["API-Led Connectivity", "v"],
      ["Integration Flows", ""],
    ],
  },
];

const SECTIONS = [
  "hero",
  "about",
  "skills",
  "experience",
  "projects",
  "awards",
  "certs",
  "publications",
  "education",
  "contact",
];
const SECTION_LABELS: Record<string, string> = {
  hero: "Home",
  about: "About",
  skills: "Skills",
  experience: "Experience",
  projects: "Projects",
  awards: "Awards",
  certs: "Certifications",
  publications: "Research",
  education: "Education",
  contact: "Contact",
};

// ── Neural Canvas (purple/violet tones) ───────────────
function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let W = 0;
    let H = 0;
    type Node = { x: number; y: number; vx: number; vy: number; r: number };
    let nodes: Node[] = [];
    let raf: number;
    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      nodes = Array.from({ length: 65 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.6 + 0.4,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            ctx.beginPath();
            // Alternate purple and pink connections
            const alpha = 0.15 * (1 - d / 130);
            ctx.strokeStyle =
              (i + j) % 3 === 0
                ? `rgba(236,72,153,${alpha})`
                : `rgba(168,85,247,${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(168,85,247,0.5)";
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    window.addEventListener("resize", resize);
    resize();
    draw();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <canvas ref={canvasRef} id="neural-canvas" />;
}

// ── Custom Cursor ─────────────────────────────────────
function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    const moveDot = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = `${mx - 3.5}px`;
      dot.style.top = `${my - 3.5}px`;
    };
    const lerp = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = `${rx - 19}px`;
      ring.style.top = `${ry - 19}px`;
      requestAnimationFrame(lerp);
    };
    document.addEventListener("mousemove", moveDot);
    const raf = requestAnimationFrame(lerp);
    const interactives = document.querySelectorAll(
      "a,button,.proj-card,.cert-card,.clink-card,.aw-card,.sk-card",
    );
    for (const el of interactives) {
      el.addEventListener("mouseenter", () => {
        ring.style.width = "58px";
        ring.style.height = "58px";
        dot.style.opacity = "0";
      });
      el.addEventListener("mouseleave", () => {
        ring.style.width = "38px";
        ring.style.height = "38px";
        dot.style.opacity = "1";
      });
    }
    return () => {
      document.removeEventListener("mousemove", moveDot);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <>
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{ position: "fixed", top: 0, left: 0 }}
      />
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{ position: "fixed", top: 0, left: 0 }}
      />
    </>
  );
}

// ── Fade up hook ──────────────────────────────────────
function useFadeUp() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-up");
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.classList.add("visible");
        }
      },
      { threshold: 0.1 },
    );
    for (const el of els) obs.observe(el);
    return () => obs.disconnect();
  });
}

// ── Counter ───────────────────────────────────────────
function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const numericMatch = value.match(/[\d.]+/);
    if (!numericMatch) {
      el.textContent = value;
      return;
    }
    const target = Number.parseFloat(numericMatch[0]);
    const prefix = value.replace(/[\d.]+.*$/, "");
    const rest = value.replace(/^[^0-9]*[\d.]+/, "");
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasRun.current) return;
        hasRun.current = true;
        const dur = 1500;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - (1 - t) ** 3;
          const current = eased * target;
          el.textContent =
            prefix +
            (target % 1 === 0
              ? Math.floor(current).toLocaleString()
              : current.toFixed(1)) +
            rest;
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);
  return <span ref={ref}>{value}</span>;
}

// ── Tag ───────────────────────────────────────────────
function Tag({
  variant = "",
  children,
}: { variant?: string; children: React.ReactNode }) {
  const cls =
    variant === "c"
      ? "t-tag-cyan"
      : variant === "v"
        ? "t-tag-violet"
        : variant === "g"
          ? "t-tag-green"
          : "";
  return <span className={`t-tag ${cls}`}>{children}</span>;
}

// ── Nav ───────────────────────────────────────────────
function Navbar() {
  return (
    <nav
      id="main-nav"
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4"
      style={{
        background: "rgba(6,10,26,0.85)",
        backdropFilter: "blur(24px)",
        borderBottom: "1px solid var(--t-border)",
      }}
    >
      <a href="#hero" className="nav-logo">
        GR<span style={{ color: "var(--t-text)" }}>.</span>
      </a>
      <ul
        className="hidden md:flex items-center gap-7"
        style={{ listStyle: "none", margin: 0, padding: 0 }}
      >
        {["about", "projects", "awards", "publications", "contact"].map((s) => (
          <li key={s}>
            <a href={`#${s}`} className="nav-link">
              {SECTION_LABELS[s]}
            </a>
          </li>
        ))}
      </ul>
      <div className="flex gap-2 items-center">
        <a
          href="https://github.com/Goutham296"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost-t"
          style={{ fontSize: 11, padding: "7px 14px", letterSpacing: 1 }}
        >
          GitHub
        </a>
        <a
          href="/assets/Gouthamraju_1Page_Full.pdf"
          download="Gouthamraju_Resume.pdf"
          className="btn-ghost-t btn-ghost-amber"
          style={{ fontSize: 11, padding: "7px 14px", letterSpacing: 1 }}
        >
          ⬇ Resume
        </a>
        <a
          href="https://www.linkedin.com/in/goutham-raj-40080a20b"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary-t"
          style={{ fontSize: 11, padding: "7px 14px", letterSpacing: 1 }}
        >
          LinkedIn
        </a>
      </div>
    </nav>
  );
}

// ── Side Dots ─────────────────────────────────────────
function SideDots({ activeSection }: { activeSection: string }) {
  return (
    <nav className="side-dots" aria-label="Section navigation">
      {SECTIONS.map((sec) => (
        <button
          key={sec}
          type="button"
          className={`sdot ${activeSection === sec ? "active" : ""}`}
          data-label={SECTION_LABELS[sec]}
          onClick={() =>
            document.getElementById(sec)?.scrollIntoView({ behavior: "smooth" })
          }
          aria-label={`Navigate to ${SECTION_LABELS[sec]}`}
        />
      ))}
    </nav>
  );
}

// ── Terminal Widget ───────────────────────────────────
function TerminalWidget() {
  return (
    <div className="terminal-wrap">
      <div className="terminal-bar">
        <div className="t-dot t-dot-r" />
        <div className="t-dot t-dot-y" />
        <div className="t-dot t-dot-g" />
        <span className="terminal-filename">profile.py</span>
      </div>
      <div className="terminal-body">
        <div>
          <span className="t-comment"># AI/ML Engineer — Hyderabad, India</span>
        </div>
        <div>
          <span className="t-kw">class</span>{" "}
          <span className="t-str">GouthamRaj</span>:
        </div>
        <div>
          &nbsp;&nbsp;<span className="t-key">degree</span> ={" "}
          <span className="t-str">"B.Tech AI&ML"</span>
        </div>
        <div>
          &nbsp;&nbsp;<span className="t-key">cgpa</span> ={" "}
          <span className="t-num">7.98</span>
        </div>
        <div>
          &nbsp;&nbsp;<span className="t-key">best_accuracy</span> ={" "}
          <span className="t-num">99.1</span>
          <span className="t-comment">%</span>
        </div>
        <div>
          &nbsp;&nbsp;<span className="t-key">images_trained</span> ={" "}
          <span className="t-str">"87,000+"</span>
        </div>
        <div>
          &nbsp;&nbsp;<span className="t-key">hackathon_wins</span> ={" "}
          <span className="t-num">3</span>
        </div>
        <div>
          &nbsp;&nbsp;<span className="t-key">iit_prize</span> ={" "}
          <span className="t-str">"₹50,000"</span>
        </div>
        <div>
          &nbsp;&nbsp;<span className="t-key">stack</span> = [
          <span className="t-str">"TF"</span>,
          <span className="t-str">"sklearn"</span>,
          <span className="t-str">"Flask"</span>]
        </div>
        <div>
          &nbsp;&nbsp;<span className="t-key">open_to_work</span> ={" "}
          <span className="t-kw">True</span>
          <span className="t-cursor" />
        </div>
      </div>
    </div>
  );
}

// ── Hero Section ──────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center relative z-10"
      style={{ paddingTop: 120, paddingBottom: 80 }}
    >
      <div className="container max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="hero-badge">Open to AI/ML Opportunities</span>
              <span className="hero-badge-secondary">⚡ Immediate Joining</span>
            </div>
            <div className="mb-3">
              <span className="hero-name-line1 frost-gradient-text block">
                GOUTHAM
              </span>
              <span className="hero-name-line2 block">RAJ</span>
            </div>
            <p className="hero-role-text">
              <span className="hero-role-accent">Python Developer</span>
              &nbsp;·&nbsp; AI & ML Engineer &nbsp;·&nbsp; Deep Learning
              Specialist
            </p>
            <p className="hero-desc-text">
              Building production-grade AI systems with{" "}
              <strong className="text-accent-strong">
                93–99% model accuracy
              </strong>
              . Expert in deep learning, computer vision & intelligent
              automation.{" "}
              <strong className="text-accent-strong">
                1st Place · IIT Hyderabad ANTRA Hackathon · ₹50,000 prize.
              </strong>
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              <a href="#projects" className="btn-primary-t">
                View Projects →
              </a>
              <a href="#contact" className="btn-ghost-t">
                Hire Me
              </a>
              <a
                href="/assets/Gouthamraju_1Page_Full.pdf"
                download="Gouthamraju_Resume.pdf"
                className="btn-ghost-t btn-ghost-amber"
              >
                ⬇ Download Resume
              </a>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { n: "99.1%", l: "Best Accuracy" },
                { n: "87k+", l: "Images Trained" },
                { n: "3×", l: "Hackathon Wins" },
                { n: "₹50k", l: "IIT Prize" },
              ].map((s, i) => (
                <div
                  key={s.l}
                  className="stat-card fade-up"
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <span className="stat-number">
                    <AnimatedCounter value={s.n} />
                  </span>
                  <span className="stat-label">{s.l}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Right */}
          <div className="flex flex-col items-center gap-5">
            <div className="text-center">
              <div
                className="photo-ring-wrap"
                style={{ width: 220, height: 220 }}
              >
                <div className="photo-ring-inner">
                  <img src="/assets/uploads/photo-1.jpg" alt="Goutham Raj" />
                </div>
              </div>
              <div className="flex justify-center gap-2 flex-wrap mt-4">
                <a
                  href="https://wa.me/918639264132"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn social-btn-wa"
                >
                  📱 WhatsApp
                </a>
                <a href="mailto:gouthamraj044@gmail.com" className="social-btn">
                  ✉️ Email Me
                </a>
              </div>
            </div>
            <div className="w-full">
              <TerminalWidget />
            </div>
            <div className="w-full grid grid-cols-2 gap-3">
              {[
                { l: "Location", v: "Hyderabad, India" },
                { l: "Graduation", v: "B.Tech 2024" },
                { l: "Internship", v: "Python @ Treffersource" },
                { l: "Availability", v: "Immediate", accent: true },
              ].map((c) => (
                <div key={c.l} className="info-chip">
                  <div className="info-chip-label">{c.l}</div>
                  <div
                    className="info-chip-value"
                    style={c.accent ? { color: "var(--t-green)" } : undefined}
                  >
                    {c.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── About Section ─────────────────────────────────────
function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10"
      style={{ padding: "110px 0" }}
    >
      <div className="container max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="fade-up">
            <div className="sec-label-frost">About Me</div>
            <h2 className="section-title">
              Engineering AI that{" "}
              <span className="frost-gradient-text">Matters</span>
            </h2>
            <div className="about-body">
              <p>
                I'm a <strong>Python Developer and AI/ML Engineer</strong> with
                a B.Tech in Artificial Intelligence & Machine Learning from St.
                Peter's Engineering College, Hyderabad (CGPA 7.98). I specialise
                in building deep learning models, Flask REST APIs, and
                intelligent automation pipelines.
              </p>
              <p>
                During my internship at{" "}
                <strong>Treffersource Technologies</strong>, I built
                production-ready systems: automated court data scraping
                pipelines, Flask REST APIs integrated with React frontends, and
                Google Sheets automation that eliminated{" "}
                <strong style={{ color: "var(--t-accent)" }}>
                  100% of manual data-entry effort
                </strong>
                . I maintained 85%+ test coverage with pytest.
              </p>
              <p>
                My deep learning models consistently achieve{" "}
                <strong style={{ color: "var(--t-accent)" }}>
                  93–99% accuracy
                </strong>{" "}
                — from a 38-class plant disease CNN (96%) to an ensemble DDoS
                classifier (99.1%).
              </p>
            </div>
            <div className="career-objective-box">
              <div className="career-obj-label">Career Objective</div>
              <p className="career-obj-text">
                Highly motivated Python developer and AI/ML engineer with B.Tech
                in AI & ML (CGPA 7.98). Proficient across the full Python
                ecosystem — TensorFlow, scikit-learn, Pandas, Selenium, Flask,
                and Google APIs. Proven achiever:{" "}
                <strong style={{ color: "var(--t-accent)" }}>
                  1st at IIT Hyderabad ANTRA Hackathon (₹50,000 prize)
                </strong>
                , 1st at National Level Smart India Challenge, and 1st at Annual
                Technical Fest Project Expo. Seeking a Python developer or AI/ML
                role to build impactful products.
              </p>
            </div>
          </div>
          <div className="fade-up fade-up-delay-1">
            <div className="sec-label-frost">Personal Info</div>
            <div style={{ marginTop: 8 }}>
              {[
                {
                  l: "Email",
                  v: "gouthamraj044@gmail.com",
                  href: "mailto:gouthamraj044@gmail.com",
                },
                { l: "Phone", v: "+91 8639264132" },
                { l: "Location", v: "Gandhinagar, Sircilla, Telangana" },
                {
                  l: "GitHub",
                  v: "github.com/Goutham296",
                  href: "https://github.com/Goutham296",
                },
                {
                  l: "LinkedIn",
                  v: "linkedin.com/in/gouthamraj",
                  href: "https://www.linkedin.com/in/goutham-raj-40080a20b",
                },
                { l: "Languages", v: "English · Hindi · Telugu" },
              ].map((row) => (
                <div key={row.l} className="info-row">
                  <span className="info-row-label">{row.l}</span>
                  {row.href ? (
                    <a
                      href={row.href}
                      target={
                        row.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel="noopener noreferrer"
                      className="info-row-link"
                    >
                      {row.v}
                    </a>
                  ) : (
                    <span className="info-row-value">{row.v}</span>
                  )}
                </div>
              ))}
            </div>
            {/* GitHub Activity Widget */}
            <div className="github-activity-widget">
              <div className="github-activity-label">GitHub Activity</div>
              <img
                src="https://ghchart.rshah.org/a855f7/Goutham296"
                alt="Goutham's GitHub Contributions"
                className="github-activity-chart"
              />
              <a
                href="https://github.com/Goutham296"
                target="_blank"
                rel="noopener noreferrer"
                className="github-activity-link"
              >
                → View full profile &amp; repositories
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Skills Section ────────────────────────────────────
function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative z-10"
      style={{ padding: "110px 0" }}
    >
      <div className="container max-w-6xl mx-auto px-6 md:px-10">
        <div className="sec-label-frost">Technical Arsenal</div>
        <h2 className="section-title">
          Skills & <span className="frost-gradient-text">Technologies</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILLS.map((sk, i) => (
            <div
              key={sk.title}
              className={`sk-card ${sk.title === "MuleSoft & Integration" ? "sk-card-mulesoft" : ""} fade-up fade-up-delay-${Math.min(i, 5) as 0 | 1 | 2 | 3 | 4 | 5}`}
            >
              {sk.title === "MuleSoft & Integration" && (
                <div className="mulesoft-badge">
                  ★ Niche &amp; In-Demand Skill
                </div>
              )}
              <div style={{ fontSize: 26, marginBottom: 12 }}>{sk.icon}</div>
              <div className="sk-card-title">{sk.title}</div>
              <div className="flex flex-wrap gap-2">
                {sk.tags.map(([tag, v]) => (
                  <Tag key={tag} variant={v}>
                    {tag}
                  </Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Experience Section ────────────────────────────────
function ExperienceSection() {
  const points = [
    {
      title: "Google Sheets Automation",
      desc: "Engineered a Python backend using openpyxl to parse multi-sheet Excel workbooks, validate records, and batch-upload to Google Sheets API v4 with service-account OAuth2 — enabling secure, credential-free deployment for client reporting.",
    },
    {
      title: "Flask REST API + React",
      desc: "Designed Python/Flask RESTful endpoints consumed by a React.js frontend; enabled real-time Excel-upload-and-sync eliminating 100% of manual data-entry effort. Documented endpoints via Postman.",
    },
    {
      title: "Court Data Scraping",
      desc: "Automated extraction of case numbers, party names, hearing dates, and judgement statuses from MP High Court and Supreme Court portals using headless ChromeDriver and BeautifulSoup; serialised structured JSON for a React dashboard.",
    },
    {
      title: "Code Quality",
      desc: "Authored pytest unit tests achieving 85%+ code coverage across all modules; enforced PEP-8 standards and maintained Git feature-branch workflow with peer-reviewed pull requests.",
    },
  ];
  return (
    <section
      id="experience"
      className="relative z-10"
      style={{ padding: "110px 0" }}
    >
      <div className="container max-w-6xl mx-auto px-6 md:px-10">
        <div className="sec-label-frost">Work History</div>
        <h2 className="section-title">
          Internship <span className="frost-gradient-text">Details</span>
        </h2>
        <div className="timeline">
          <div className="tl-item fade-up">
            <div className="tl-dot" />
            <div className="tl-meta-text">
              Jan 2026 – Mar 2026 &nbsp;·&nbsp; Remote &nbsp;·&nbsp;
              Treffersource Technologies
            </div>
            <div className="tl-title-text">
              Python Intern &nbsp;
              <span style={{ color: "var(--t-accent)" }}>
                @ Treffersource Technologies
              </span>
            </div>
            <div style={{ display: "grid", gap: 14, marginBottom: 18 }}>
              {points.map((pt) => (
                <div key={pt.title} className="tl-point">
                  <span className="tl-point-arrow">→</span>
                  <span className="tl-point-text">
                    <strong style={{ color: "var(--t-text)" }}>
                      {pt.title}:
                    </strong>{" "}
                    {pt.desc}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "Python",
                "Flask",
                "Selenium",
                "BeautifulSoup",
                "Google Sheets API",
                "pytest",
                "React.js",
                "openpyxl",
                "OAuth2",
              ].map((t, i) => (
                <span
                  key={t}
                  className={i > 3 ? "exp-chip exp-chip-violet" : "exp-chip"}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Project Card & Modal ──────────────────────────────
function ProjectCard({
  proj,
  onOpen,
  index,
}: { proj: Project; onOpen: () => void; index: number }) {
  return (
    <article
      className={`proj-card fade-up fade-up-delay-${Math.min(index, 3) as 0 | 1 | 2 | 3}`}
      onClick={onOpen}
      onKeyDown={(e) => e.key === "Enter" && onOpen()}
    >
      <div className="proj-arrow">↗</div>
      <div className="proj-num-text">
        {proj.num} · {proj.cat.split(" · ")[0]}
      </div>
      <div className="proj-title-text">{proj.title}</div>
      {proj.num !== "04" ? (
        <div className="proj-acc-text">
          {proj.acc}
          <small className="proj-acc-small"> {proj.label}</small>
        </div>
      ) : (
        <div className="proj-acc-text" style={{ fontSize: 18 }}>
          3 Courts
          <small className="proj-acc-small"> {proj.label}</small>
        </div>
      )}
      <p className="proj-desc-text">{proj.desc.replace(/<[^>]*>/g, "")}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {proj.stack.slice(0, 5).map((t) => (
          <span key={t} className="proj-stack-tag">
            {t}
          </span>
        ))}
      </div>
      <div className="flex gap-2 flex-wrap">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
          className="proj-link-btn"
        >
          ▶ Case Study
        </button>
        <a
          href={proj.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="proj-link-btn proj-link-gh"
        >
          ⚡ GitHub
        </a>
      </div>
    </article>
  );
}

// Renders project description with <strong> tags
function DescWithBold({ desc }: { desc: string }) {
  const parts = desc.split(/(<strong>[^<]*<\/strong>)/g);
  return (
    <>
      {parts.map((part) => {
        const m = part.match(/^<strong>(.*)<\/strong>$/);
        if (m) {
          return (
            <strong key={`bold-${m[1]}`} style={{ color: "var(--t-accent)" }}>
              {m[1]}
            </strong>
          );
        }
        return part;
      })}
    </>
  );
}

function ProjectModal({
  proj,
  onClose,
}: { proj: Project; onClose: () => void }) {
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-2xl w-full"
        style={{
          background: "#0d0920",
          border: "1px solid rgba(168, 85, 247, 0.35)",
          borderRadius: 16,
          padding: 0,
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow:
            "0 0 60px rgba(168, 85, 247, 0.2), 0 25px 50px rgba(0,0,0,0.8)",
        }}
      >
        <div style={{ padding: "40px 40px 32px" }}>
          <div className="modal-meta">
            Project {proj.num} · {proj.cat}
          </div>
          <h2 className="modal-title">{proj.title}</h2>
          <div className="modal-acc">{proj.acc}</div>
          <div className="modal-label">{proj.label}</div>
          <div className="modal-desc">
            <DescWithBold desc={proj.desc} />
          </div>
          <div style={{ marginBottom: 24 }}>
            <div className="modal-section-label">Tech Stack</div>
            <div className="flex flex-wrap gap-2">
              {proj.stack.map((t) => (
                <span key={t} className="proj-stack-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 24 }}>
            <div className="modal-section-label">Key Results & Impact</div>
            {proj.impact.map((imp) => (
              <div key={imp} className="modal-impact-item">
                <span>✓</span> {imp}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={proj.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-t"
              style={{ fontSize: 12 }}
            >
              ⚡ View on GitHub
            </a>
            {proj.extraLinks?.map((l) => (
              <a
                key={l.label}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-t"
                style={{ fontSize: 12 }}
              >
                ⚡ {l.label}
              </a>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ── Projects Section ──────────────────────────────────
function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  return (
    <section
      id="projects"
      className="relative z-10"
      style={{ padding: "110px 0" }}
    >
      <div className="container max-w-6xl mx-auto px-6 md:px-10">
        <div className="sec-label-frost">Case Studies</div>
        <h2 className="section-title">
          Featured <span className="frost-gradient-text">Projects</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROJECTS.map((proj, i) => (
            <ProjectCard
              key={proj.title}
              proj={proj}
              onOpen={() => setActiveProject(i)}
              index={i}
            />
          ))}
        </div>
      </div>
      {activeProject !== null && (
        <ProjectModal
          proj={PROJECTS[activeProject]}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}

// ── Awards Section ────────────────────────────────────
function AwardsSection() {
  return (
    <section
      id="awards"
      className="relative z-10"
      style={{ padding: "110px 0" }}
    >
      <div className="container max-w-6xl mx-auto px-6 md:px-10">
        <div className="sec-label-frost">Recognition</div>
        <h2 className="section-title">
          Awards & <span className="frost-gradient-text">Accomplishments</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {AWARDS.map((aw, i) => (
            <div
              key={aw.title}
              className={`aw-card fade-up fade-up-delay-${Math.min(i % 3, 2) as 0 | 1 | 2}`}
            >
              <div style={{ fontSize: 28, marginBottom: 12 }}>{aw.icon}</div>
              <div className="aw-title-text">{aw.title}</div>
              <div className="aw-org-text">{aw.org}</div>
              <div className="aw-desc-text">{aw.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Certifications Section ────────────────────────────
function CertsSection() {
  return (
    <section
      id="certs"
      className="relative z-10"
      style={{ padding: "110px 0" }}
    >
      <div className="container max-w-6xl mx-auto px-6 md:px-10">
        <div className="sec-label-frost">Credentials</div>
        <h2 className="section-title">
          Certifications & <span className="frost-gradient-text">Training</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CERTS.map((c, i) => (
            <div
              key={c.name}
              className={`cert-card fade-up fade-up-delay-${Math.min(i, 3) as 0 | 1 | 2 | 3}`}
            >
              <div className="cert-icon-wrap">{c.icon}</div>
              <div style={{ flex: 1 }}>
                <div className="cert-name-text">{c.name}</div>
                <div className="cert-issuer-text">{c.issuer}</div>
                <div className="cert-date-text">{c.date}</div>
              </div>
              <span className="cert-badge">{c.badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Publications Section ──────────────────────────────
function PublicationsSection() {
  return (
    <section
      id="publications"
      className="relative z-10"
      style={{ padding: "110px 0" }}
    >
      <div className="container max-w-6xl mx-auto px-6 md:px-10">
        <div className="sec-label-frost">Research & Presentations</div>
        <h2 className="section-title">
          Publications & <span className="frost-gradient-text">Research</span>
        </h2>
        <div className="flex flex-col gap-5">
          {PUBLICATIONS.map((pub, i) => (
            <div
              key={pub.num}
              className={`pub-card fade-up fade-up-delay-${i as 0 | 1}`}
            >
              <div className="pub-num-text">{pub.num}</div>
              <div style={{ flex: 1 }}>
                <div className="pub-type-text">{pub.type}</div>
                <div className="pub-title-text">{pub.title}</div>
                <div className="pub-venue-text">{pub.venue}</div>
                <div className="flex flex-wrap gap-2">
                  {pub.tags.map((t, j) => (
                    <Tag
                      key={t}
                      variant={
                        j < 2 ? "c" : j === pub.tags.length - 1 ? "v" : ""
                      }
                    >
                      {t}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Education Section ─────────────────────────────────
function EducationSection() {
  return (
    <section
      id="education"
      className="relative z-10"
      style={{ padding: "110px 0" }}
    >
      <div className="container max-w-6xl mx-auto px-6 md:px-10">
        <div className="sec-label-frost">Academic Background</div>
        <h2 className="section-title">
          Education <span className="frost-gradient-text">Timeline</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {EDUCATION.map((ed, i) => (
            <div
              key={ed.years}
              className={`edu-card fade-up fade-up-delay-${i as 0 | 1 | 2}`}
            >
              <div className="edu-year-text">{ed.years}</div>
              <div className="edu-degree-text">{ed.degree}</div>
              <div className="edu-inst-text">{ed.inst}</div>
              <div className="edu-score-text">
                {ed.score}{" "}
                <small className="edu-score-label">{ed.scoreLabel}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Contact Section ───────────────────────────────────
function ContactSection() {
  const { actor } = useActor();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [enquiry, setEnquiry] = useState("");
  const [message, setMessage] = useState("");
  const mutation = useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      enquiry: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      await actor.submitContactForm(
        data.name,
        data.email,
        data.enquiry,
        data.message,
      );
    },
    onSuccess: () => {
      toast.success("✓ Message sent! I'll respond within 24 hours.");
      setName("");
      setEmail("");
      setEnquiry("");
      setMessage("");
    },
    onError: () => toast.error("Something went wrong. Please try again."),
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill all required fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email.");
      return;
    }
    mutation.mutate({ name, email, enquiry, message });
  };
  return (
    <section
      id="contact"
      className="relative z-10"
      style={{ padding: "110px 0 160px" }}
    >
      <div className="container max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div className="fade-up">
            <div className="sec-label-frost">Get In Touch</div>
            <h2 className="contact-heading">
              Let's Build <span className="frost-gradient-text">Something</span>
              <br />
              Intelligent Together
            </h2>
            <p className="contact-sub-text">
              Open to AI/ML engineering roles, Python developer positions, and
              freelance AI automation projects. Based in Hyderabad — available
              for remote and on-site roles. I respond within 24 hours.
            </p>
            <div className="looking-for-box">
              <div className="looking-for-label">What I'm Looking For</div>
              <div className="looking-for-text">
                Python Developer · AI/ML Engineer · Deep Learning Engineer ·
                Data Scientist · Backend Developer (Python) · Automation
                Engineer
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {[
                {
                  icon: "✉️",
                  label: "Email",
                  val: "gouthamraj044@gmail.com",
                  href: "mailto:gouthamraj044@gmail.com",
                },
                {
                  icon: "💬",
                  label: "WhatsApp",
                  val: "+91 8639264132",
                  href: "https://wa.me/918639264132",
                },
                {
                  icon: "⚡",
                  label: "GitHub",
                  val: "github.com/Goutham296",
                  href: "https://github.com/Goutham296",
                },
                {
                  icon: "💼",
                  label: "LinkedIn",
                  val: "linkedin.com/in/gouthamraj",
                  href: "https://www.linkedin.com/in/goutham-raj-40080a20b",
                },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clink-card"
                >
                  <div className="clink-icon-wrap">{c.icon}</div>
                  <div>
                    <div className="clink-label-text">{c.label}</div>
                    <div className="clink-val-text">{c.val}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
          <div className="fade-up fade-up-delay-1">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="form-label">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  className="form-input"
                  type="text"
                  placeholder="e.g. Priya Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-email" className="form-label">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  className="form-input"
                  type="email"
                  placeholder="hello@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-enquiry" className="form-label">
                  Enquiry Type
                </label>
                <select
                  id="contact-enquiry"
                  className="form-input"
                  value={enquiry}
                  onChange={(e) => setEnquiry(e.target.value)}
                  style={{ cursor: "pointer" }}
                >
                  <option value="">Select a topic...</option>
                  <option value="Job Opportunity">Job Opportunity</option>
                  <option value="Freelance / Collaboration">
                    Freelance / Collaboration
                  </option>
                  <option value="AI/ML Project">AI/ML Project</option>
                  <option value="General Query">General Query</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-message" className="form-label">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  className="form-input"
                  placeholder="Tell me about the role or project..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  style={{ height: 120, resize: "none" }}
                  required
                />
              </div>
              <button
                type="submit"
                className="btn-primary-t"
                style={{ alignSelf: "flex-start" }}
                disabled={mutation.isPending}
              >
                {mutation.isPending ? "Sending..." : "Send Message →"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="glass-footer">
      <span className="footer-logo">GR.</span>
      <span className="footer-copy">
        © {year} · Dyavanapelly Gouthamraju · All Rights Reserved
      </span>
      <div className="flex gap-4">
        {[
          { label: "Email", href: "mailto:gouthamraj044@gmail.com" },
          { label: "GitHub", href: "https://github.com/Goutham296" },
          {
            label: "LinkedIn",
            href: "https://www.linkedin.com/in/goutham-raj-40080a20b",
          },
          { label: "Back to Top ↑", href: "#hero" },
        ].map((l) => (
          <a
            key={l.label}
            href={l.href}
            target={l.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="footer-link"
          >
            {l.label}
          </a>
        ))}
      </div>
    </footer>
  );
}

// ── Fixed FAB (WhatsApp only) ─────────────────────────
function FixedButtons() {
  return (
    <a
      href="https://wa.me/918639264132"
      target="_blank"
      rel="noopener noreferrer"
      title="Chat on WhatsApp"
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 150,
        width: 48,
        height: 48,
        borderRadius: "50%",
        background: "#25d366",
        border: "none",
        cursor: "pointer",
        fontSize: 22,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
        boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
        transition: "all .3s",
      }}
    >
      💬
    </a>
  );
}

// ── Scroll Progress ───────────────────────────────────
function ScrollProgress() {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      setWidth((window.scrollY / (el.scrollHeight - window.innerHeight)) * 100);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div className="scroll-progress" style={{ width: `${width}%` }} />;
}

// ── Main App ──────────────────────────────────────────
export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  // Section observer
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.target.id) setActiveSection(e.target.id);
        }
      },
      { threshold: 0.45 },
    );
    for (const id of SECTIONS) {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    }
    return () => obs.disconnect();
  }, []);

  useFadeUp();

  return (
    <div
      className="theme-frost"
      style={{ minHeight: "100vh", position: "relative" }}
    >
      <Toaster />
      <ScrollProgress />

      {/* Background layers */}
      <NeuralCanvas />
      <CustomCursor />
      <div className="frost-orb frost-orb-1" />
      <div className="frost-orb frost-orb-2" />
      <div className="frost-orb frost-orb-3" />

      <Navbar />
      <SideDots activeSection={activeSection} />

      <main>
        <HeroSection />
        <div className="section-divider relative z-10" />
        <AboutSection />
        <div className="section-divider relative z-10" />
        <SkillsSection />
        <div className="section-divider relative z-10" />
        <ExperienceSection />
        <div className="section-divider relative z-10" />
        <ProjectsSection />
        <div className="section-divider relative z-10" />
        <AwardsSection />
        <div className="section-divider relative z-10" />
        <CertsSection />
        <div className="section-divider relative z-10" />
        <PublicationsSection />
        <div className="section-divider relative z-10" />
        <EducationSection />
        <div className="section-divider relative z-10" />
        <ContactSection />
      </main>

      <Footer />
      <FixedButtons />
    </div>
  );
}
