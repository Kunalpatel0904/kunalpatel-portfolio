import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BarChart3,
  BrainCircuit,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  Github,
  Globe,
  GraduationCap,
  Hand,
  Linkedin,
  Mail,
  Menu,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import './styles.css';

const profile = {
  name: 'Kunal Patel',
  firstName: 'Kunal',
  lastName: 'Patel',
  role: 'AI ENGINEER & DATA DEVELOPER',
  email: 'kunalpatel0904@gmail.com',
  phone: '+91 93430 26470',
  phoneHref: 'tel:+919343026470',
  github: 'https://github.com/kunalpatel0904',
  linkedin: 'https://www.linkedin.com/in/kunalpatel0904',
  location: 'Mumbai, India',
  college: 'SVKM’s NMIMS (MPSTME)',
  degree: 'B.Tech Information Technology (2022–2026)',
};

const heroRibbonCards = [
  {
    id: 'rib-python',
    visual: 'python',
    title: 'Python & FastAPI',
    sub: 'Core Systems',
    href: '#expertise',
    tilt: -3,
  },
  {
    id: 'rib-bi',
    visual: 'bars',
    title: 'Pharma Sales BI',
    sub: '5 Regions · 12+ Categories',
    href: '#work',
    tilt: -1.5,
  },
  {
    id: 'rib-ai',
    visual: 'brain',
    title: 'AI & Data Science',
    sub: 'Gemini · XGBoost · LSTM',
    href: '#work',
    tilt: 0,
  },
  {
    id: 'rib-code',
    visual: 'code',
    title: 'AI Codebase Assistant',
    sub: '70%+ Fewer API Calls',
    href: '#work',
    tilt: 0,
  },
  {
    id: 'rib-fraud',
    visual: 'network',
    title: 'Fraud Detection',
    sub: '98.7% Precision · SMOTE',
    href: '#work',
    tilt: 1.5,
  },
  {
    id: 'rib-unscroll',
    visual: 'ring',
    title: 'Unscroll Focus',
    sub: 'Block Reels & Shorts',
    href: '#work',
    tilt: 3,
  },
];

const ambientParticles = [
  { id: 1, x: '12%', y: '22%', size: 4, dur: 6 },
  { id: 2, x: '26%', y: '68%', size: 6, dur: 8 },
  { id: 3, x: '38%', y: '18%', size: 5, dur: 7 },
  { id: 4, x: '62%', y: '16%', size: 5, dur: 7.5 },
  { id: 5, x: '76%', y: '64%', size: 7, dur: 9 },
  { id: 6, x: '89%', y: '26%', size: 4, dur: 6.5 },
  { id: 7, x: '52%', y: '78%', size: 5, dur: 8.5 },
  { id: 8, x: '18%', y: '44%', size: 3, dur: 5.5 },
];

const techMarquee = [
  { name: 'PYTHON', tag: 'CORE' },
  { name: 'GEMINI API', tag: 'GENAI' },
  { name: 'POWER BI', tag: 'DAX / BI' },
  { name: 'XGBOOST', tag: 'ML' },
  { name: 'FASTAPI', tag: 'APIS' },
  { name: 'STREAMLIT', tag: 'APPS' },
  { name: 'PANDAS', tag: 'DATA' },
  { name: 'AWS CLOUD', tag: 'CLOUD' },
];

const caseStudies = [
  {
    num: '01',
    total: '05',
    id: 'ai-codebase-assistant',
    title: 'AI CODEBASE ASSISTANT',
    year: '2026',
    backdrop: 'orange-teal',
    deviceType: 'tablet',
    summary:
      'A Streamlit web app that clones public GitHub repositories, scans source files, computes repo statistics, and generates structured Markdown documentation.',
    tags: ['Python & Streamlit', 'Google Gemini API', 'SHA-256 Prompt Caching'],
    challenge:
      'Understanding an unfamiliar code repository and preparing clear technical documentation typically requires slow manual inspection across dozens of files.',
    highlights: [
      'Clones public GitHub repositories and scans source code automatically using GitPython.',
      'Generates repository statistics and structured Markdown documentation with Google Gemini API.',
      'Implemented prompt batching, SHA-256 prompt caching, and API retry handling—cutting initial API requests by over 70%.',
    ],
    metrics: [
      { label: 'API Call Reduction', value: '70%+' },
      { label: 'Caching Layer', value: 'SHA-256' },
      { label: 'Output Format', value: 'Markdown' },
    ],
    mockupHeadline: 'Automate repo docs with 70%+ fewer API calls',
    mockupBadge: 'Gemini + SHA-256 Cache',
    link: 'https://github.com/kunalpatel0904',
  },
  {
    num: '02',
    total: '05',
    id: 'credit-card-fraud',
    title: 'CREDIT CARD FRAUD',
    year: '2026',
    backdrop: 'cobalt-dark',
    deviceType: 'phone',
    summary:
      'An imbalanced machine learning pipeline detecting 0.17% fraudulent transactions across 284,807 records using SMOTE and tuned XGBoost.',
    tags: ['Python & Pandas', 'Scikit-learn & SMOTE', 'XGBoost Class-Weighting'],
    challenge:
      'With fraudulent transactions representing only ~0.17% of 284,807 records, standard models fail due to extreme class imbalance.',
    highlights: [
      'Executed exploratory data analysis (EDA) and feature engineering across transaction signals.',
      'Combined SMOTE oversampling with XGBoost class-weight tuning to surface rare fraud patterns.',
      'Evaluated strictly with precision and recall—achieving 98.7% precision and 79.5% recall.',
    ],
    metrics: [
      { label: 'Precision', value: '98.7%' },
      { label: 'Recall', value: '79.5%' },
      { label: 'Transactions', value: '284,807' },
    ],
    mockupHeadline: '98.7% Precision on 284,807 Transactions',
    mockupBadge: 'SMOTE + XGBoost',
    link: 'https://github.com/kunalpatel0904',
  },
  {
    num: '03',
    total: '05',
    id: 'pharma-sales-bi',
    title: 'PHARMA SALES BI',
    year: '2025',
    backdrop: 'amber-violet',
    deviceType: 'tablet',
    summary:
      'A two-page interactive Power BI suite uniting three disparate sales sources across 3+ years, 5 regions, and 12+ drug categories.',
    tags: ['Power BI & DAX', 'Power Query', 'Multi-Source Modeling'],
    challenge:
      'Sales records fragmented across multiple sources prevented consistent tracking of revenue, profit, customer segments, and regional performance.',
    highlights: [
      'Unified three distinct data sources with Power Query into a clean reporting model.',
      'Built custom DAX KPIs across two interactive dashboard pages covering 3+ years of sales.',
      'Delivered drill-down visuals across 5 regions and 12+ drug categories for commercial decisions.',
    ],
    metrics: [
      { label: 'Sales Span', value: '3+ Years' },
      { label: 'Coverage', value: '5 Regions' },
      { label: 'Categories', value: '12+ Drugs' },
    ],
    mockupHeadline: 'Unified 3 Sources Across 5 Regions & 12+ Categories',
    mockupBadge: 'Power BI · DAX',
    link: 'https://github.com/kunalpatel0904',
  },
  {
    num: '04',
    total: '05',
    id: 'unscroll',
    title: 'UNSCROLL',
    year: '2026',
    backdrop: 'emerald-indigo',
    deviceType: 'phone',
    summary:
      'A focus & child-safety tool designed to block Instagram Reels and YouTube Shorts—protecting kids from underage exposure, saving time, and restoring human concentration.',
    tags: ['Blocks IG Reels & YT Shorts', 'Child Safety Protection', 'Deep Focus & Time Saver'],
    challenge:
      'Short-form vertical feeds like Instagram Reels and YouTube Shorts trigger compulsive scrolling, reduce attention span, and expose children to unmoderated or underage content.',
    highlights: [
      'Intercepts and blocks Instagram Reels and YouTube Shorts feeds while keeping core messaging and educational videos accessible.',
      'Protects younger users from inappropriate, algorithm-driven underage content streams.',
      'Helps students and professionals reclaim daily hours and rebuild sustained concentration.',
    ],
    metrics: [
      { label: 'Feeds Blocked', value: 'Reels + Shorts' },
      { label: 'Protection', value: 'Child-Safe' },
      { label: 'Outcome', value: 'Deep Focus' },
    ],
    mockupHeadline: 'Block Reels & Shorts. Protect Kids. Reclaim Focus.',
    mockupBadge: 'Unscroll · Focus Guard',
    link: 'https://github.com/kunalpatel0904',
  },
  {
    num: '05',
    total: '05',
    id: 'foundit-web',
    title: 'FOUNDIT WEB APP',
    year: '2026',
    backdrop: 'ember-slate',
    deviceType: 'tablet',
    summary:
      'A lost-and-found web application concept built during my Web Development Internship at WeIntern Development.',
    tags: ['HTML & CSS', 'JavaScript UI', 'Firebase Data Layer'],
    challenge:
      'Reporting and searching for lost items requires structured item organization and intuitive user flows.',
    highlights: [
      'Collaborated with the WeIntern Development team to design and build FoundIT.',
      'Developed responsive web interface components using HTML, CSS, and JavaScript.',
      'Structured item categorization and usability workflows with Firebase planned for data management.',
    ],
    metrics: [
      { label: 'Role', value: 'Web Dev Intern' },
      { label: 'Company', value: 'WeIntern' },
      { label: 'Stack', value: 'JS + Firebase' },
    ],
    mockupHeadline: 'Report & Search Lost Items with Clean UX',
    mockupBadge: 'WeIntern · FoundIT',
    link: 'https://github.com/kunalpatel0904',
  },
];

const skillMatrix = [
  {
    title: 'Languages',
    items: ['Python', 'SQL', 'C++', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Analytics & ML',
    items: ['Power BI', 'Power Query', 'DAX', 'Excel', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'SMOTE', 'EDA'],
  },
  {
    title: 'Development & AI',
    items: ['FastAPI', 'Flask', 'REST APIs', 'Streamlit', 'Google Gemini API', 'Prompt Engineering', 'Firebase'],
  },
  {
    title: 'Cloud, Tools & Focus',
    items: ['AWS Cloud Fundamentals', 'ETL Pipelines', 'Git & GitHub', 'VS Code', 'Jupyter Notebook', 'Browser Extensions'],
  },
];

const expertiseList = [
  {
    id: 'genai',
    label: 'GEN AI APPS',
    accent: true,
    icon: BrainCircuit,
    grad: 'linear-gradient(135deg, #98a8ff 0%, #c89eff 100%)',
    detail: 'Prompt Engineering · Gemini API · SHA-256 Caching',
  },
  {
    id: 'ml',
    label: 'ML & DATA',
    accent: false,
    icon: ShieldCheck,
    grad: 'linear-gradient(135deg, #62c5ff 0%, #37e29a 100%)',
    detail: 'Scikit-learn · XGBoost · SMOTE · ARIMA / LSTM / Prophet',
  },
  {
    id: 'bi',
    label: 'POWER BI',
    accent: true,
    icon: BarChart3,
    grad: 'linear-gradient(135deg, #ffb48a 0%, #ff5a3c 100%)',
    detail: 'Power Query · DAX · Excel · Multi-Source KPI Modeling',
  },
  {
    id: 'web',
    label: 'APIS & WEB',
    accent: false,
    icon: Code2,
    grad: 'linear-gradient(135deg, #88c0ff 0%, #5c6cff 100%)',
    detail: 'FastAPI · Flask · Streamlit · REST APIs · HTML / CSS / JS',
  },
  {
    id: 'cloud',
    label: 'CLOUD & ETL',
    accent: true,
    icon: Database,
    grad: 'linear-gradient(135deg, #e0a3ff 0%, #6f62ff 100%)',
    detail: 'Python · SQL · Firebase · AWS Fundamentals · Git & GitHub',
  },
];

const journeyDeck = [
  {
    step: '01',
    kicker: 'JAN 2026 – MAR 2026',
    title: 'WeIntern Development',
    subtitle: 'Web Development Intern',
    desc: 'Collaborated on FoundIT, a lost-and-found web app built with HTML, CSS, and JavaScript, with Firebase planned for data management.',
    icon: Globe,
    cta: 'VIEW FOUNDIT',
    href: '#work',
  },
  {
    step: '02',
    kicker: 'JUN 2025 – AUG 2025',
    title: 'Zidio Development',
    subtitle: 'Data Science Intern · Remote',
    desc: 'Modelled 5+ years of stock market data using ARIMA, SARIMA, LSTM, and Prophet; compared models via RMSE on a 365-day test set with 10+ trend charts.',
    icon: BarChart3,
    cta: 'EXPLORE WORK',
    href: '#work',
  },
  {
    step: '03',
    kicker: 'AUG 2022 – MAY 2026',
    title: 'SVKM’s NMIMS (MPSTME)',
    subtitle: 'B.Tech Information Technology · Mumbai',
    desc: 'Undergraduate engineering curriculum focused on software engineering, databases, analytics, cloud fundamentals, and artificial intelligence.',
    icon: GraduationCap,
    cta: 'CREDENTIALS',
    href: '#credentials',
  },
  {
    step: '04',
    kicker: '2023 – 2026',
    title: 'Certs & Competitions',
    subtitle: 'Microsoft · AWS · Tata · HPCL · Flipkart',
    desc: 'Microsoft Career Essentials (Data Analysis & GenAI), AWS Cloud Fundamentals, Tata Data Visualisation, HP Power Lab Round 1, and Flipkart GRID 6.0.',
    icon: Award,
    cta: 'SEE ALL 6',
    href: '#credentials',
  },
];

const credentials = [
  {
    type: 'CERTIFICATION',
    title: 'Career Essentials in Data Analysis',
    issuer: 'Microsoft & LinkedIn Learning',
  },
  {
    type: 'CERTIFICATION',
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft & LinkedIn Learning',
  },
  {
    type: 'CERTIFICATION',
    title: 'AWS Academy Graduate – Cloud Fundamentals',
    issuer: 'Amazon Web Services',
  },
  {
    type: 'CERTIFICATION',
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    issuer: 'Tata Group (Forage)',
  },
  {
    type: 'ACHIEVEMENT',
    title: 'Qualified Round 1 — HP Power Lab',
    issuer: 'HPCL · 2024',
  },
  {
    type: 'ACHIEVEMENT',
    title: 'Participant — Flipkart GRID 6.0 Technology Quiz',
    issuer: 'Flipkart · 2024',
  },
];

const quickPrompts = [
  'Tell me about Unscroll',
  'Tell me about AI Codebase Assistant',
  'What internships has Kunal done?',
  'How can I contact Kunal?',
];

function answerAssistantQuestion(q) {
  const s = q.toLowerCase();
  if (s.includes('unscroll') || s.includes('reel') || s.includes('short') || s.includes('focus') || s.includes('child')) {
    return 'Unscroll is Kunal’s digital-wellbeing & child-safety project that blocks Instagram Reels and YouTube Shorts—protecting kids from underage/unmoderated content, saving wasted hours, and helping people build better concentration.';
  }
  if (s.includes('codebase') || s.includes('gemini') || s.includes('cache')) {
    return 'In AI Codebase Assistant (2026), Kunal built a Streamlit + GitPython app that clones public GitHub repos, scans source files, and generates Markdown docs via Google Gemini API—reducing API requests by 70%+ using prompt batching and SHA-256 caching.';
  }
  if (s.includes('fraud') || s.includes('xgboost') || s.includes('smote')) {
    return 'For Credit Card Fraud Detection (2026), Kunal addressed a 0.17% fraud imbalance across 284,807 transactions using EDA, feature engineering, SMOTE, and XGBoost class-weight tuning—achieving 98.7% precision and 79.5% recall.';
  }
  if (s.includes('pharma') || s.includes('power bi') || s.includes('dashboard')) {
    return 'Pharma Sales BI (2025) unifies 3 data sources with Power Query into a two-page interactive Power BI & DAX dashboard tracking 3+ years of sales across 5 regions and 12+ drug categories.';
  }
  if (s.includes('intern') || s.includes('zidio') || s.includes('weintern') || s.includes('exp')) {
    return 'Kunal interned at WeIntern Development (Jan–Mar 2026, Web Dev Intern building FoundIT with HTML/CSS/JS & Firebase) and Zidio Development (Jun–Aug 2025, Data Science Intern modelling 5+ yrs of stock data with ARIMA, SARIMA, LSTM & Prophet).';
  }
  if (s.includes('contact') || s.includes('email') || s.includes('phone') || s.includes('hire')) {
    return 'You can reach Kunal Patel at kunalpatel0904@gmail.com or +91 93430 26470, or connect on LinkedIn (linkedin.com/in/kunalpatel0904) and GitHub (github.com/kunalpatel0904).';
  }
  return 'Kunal Patel is an AI Engineer & Data Developer pursuing B.Tech IT at NMIMS Mumbai (2022–2026). Ask about his projects, internships at WeIntern & Zidio, certifications, or contact info!';
}

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeCase, setActiveCase] = useState(null);
  const [deckIdx, setDeckIdx] = useState(0);
  const [credFilter, setCredFilter] = useState('ALL');
  const [copied, setCopied] = useState(false);
  const [mailOpen, setMailOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi! Ask me about Kunal’s AI/ML projects, Unscroll, internships, tech stack, or contact details.',
    },
  ]);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  // Interactive 3D mouse parallax for animated & moveable background elements
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMX = useSpring(mouseX, { stiffness: 75, damping: 18 });
  const smoothMY = useSpring(mouseY, { stiffness: 75, damping: 18 });
  const bgParallaxX = useTransform(smoothMX, [-0.5, 0.5], [-34, 34]);
  const bgParallaxY = useTransform(smoothMY, [-0.5, 0.5], [-18, 18]);
  const auraParallaxX = useTransform(smoothMX, [-0.5, 0.5], [45, -45]);
  const auraParallaxY = useTransform(smoothMY, [-0.5, 0.5], [25, -25]);
  const portraitParallaxX = useTransform(smoothMX, [-0.5, 0.5], [10, -10]);

  const handleHeroPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleHeroPointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setActiveCase(null);
        setMailOpen(false);
        setCvOpen(false);
        setAiOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const cycleDeck = (dir) => {
    setDeckIdx((prev) => (prev + dir + journeyDeck.length) % journeyDeck.length);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const filteredCredentials =
    credFilter === 'ALL'
      ? credentials
      : credentials.filter((c) => c.type === credFilter);

  const sendAiPrompt = (text) => {
    const t = text.trim();
    if (!t) return;
    setAiMessages((prev) => [
      ...prev,
      { role: 'user', text: t },
      { role: 'assistant', text: answerAssistantQuestion(t) },
    ]);
    setAiInput('');
  };

  const prevIdx = (deckIdx - 1 + journeyDeck.length) % journeyDeck.length;
  const nextIdx = (deckIdx + 1) % journeyDeck.length;

  return (
    <div className="xm-site">
      {/* Top Orange-Red Scroll Progress Line */}
      <motion.div
        className="xm-progress"
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
      />

      {/* Sticky Top Header (Kunal Patel. + Centered Nav + Download Resume) */}
      <header className="xm-header">
        <div className="xm-wrap xm-header-inner">
          <a href="#top" className="kp-brand" aria-label="Kunal Patel Home">
            Kunal <span>Patel.</span>
          </a>

          <nav className="kp-nav-center" aria-label="Primary navigation">
            <a href="#top" className="is-active">
              Home
            </a>
            <a href="#about">About</a>
            <a href="#expertise">Skills</a>
            <a href="#work">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#experience">Education</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="xm-header-actions">
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="kp-resume-btn"
            >
              <span>Download Resume</span>
              <Download size={14} />
            </button>
            <button
              type="button"
              onClick={() => setMailOpen(true)}
              className="xm-email-pill kp-mail-icon"
              aria-label={`Email ${profile.email}`}
            >
              <Mail size={15} />
            </button>
            <button
              type="button"
              className="xm-menu-btn kp-mobile-menu"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation drawer"
              aria-expanded={drawerOpen}
            >
              <Menu size={17} />
            </button>
          </div>
        </div>
      </header>

      {/* Right Slide-Over Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="xm-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              className="xm-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Site navigation"
            >
              <div className="xm-drawer-top">
                <button
                  type="button"
                  className="xm-drawer-close"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation drawer"
                >
                  <X size={18} />
                </button>
              </div>
              <nav className="xm-drawer-links">
                {[
                  ['HOME', '#top'],
                  ['ABOUT', '#about'],
                  ['WORK', '#work'],
                  ['EXPERTISE', '#expertise'],
                  ['EXPERIENCE', '#experience'],
                  ['CREDENTIALS', '#credentials'],
                  ['CONTACT', '#contact'],
                ].map(([label, href], i) => (
                  <motion.a
                    key={label}
                    href={href}
                    onClick={() => setDrawerOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                  >
                    {label}
                  </motion.a>
                ))}
              </nav>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main">
        {/* 1. HERO: INDIGO AI PORTFOLIO + ANIMATED & MOVEABLE BACKGROUND */}
        <section
          id="top"
          className="xm-hero"
          onMouseMove={handleHeroPointerMove}
          onMouseLeave={handleHeroPointerLeave}
        >
          {/* Ambient Animated Indigo Glow & Floating Particles */}
          <div className="kp-nebula-wrap" aria-hidden="true">
            <motion.div
              className="kp-nebula-bg"
              style={{ x: auraParallaxX, y: auraParallaxY }}
            />
          </div>
          <div className="kp-particles" aria-hidden="true">
            {ambientParticles.map((pt) => (
              <motion.span
                key={pt.id}
                className="kp-particle"
                style={{ left: pt.x, top: pt.y, width: pt.size, height: pt.size }}
                animate={{
                  y: [-14, 14, -14],
                  x: [-8, 8, -8],
                  opacity: [0.25, 0.85, 0.25],
                }}
                transition={{
                  duration: pt.dur,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          {/* Animated + Draggable/Moveable Curved 3D Ribbon Cards */}
          <motion.div
            className="xm-ribbon-stage"
            style={{ x: bgParallaxX, y: bgParallaxY }}
          >
            <motion.div
              className="xm-ribbon-track"
              drag="x"
              dragConstraints={{ left: -450, right: 200 }}
              whileDrag={{ cursor: 'grabbing' }}
            >
              {[...heroRibbonCards, ...heroRibbonCards].map((card, idx) => (
                <motion.a
                  key={`${card.id}-${idx}`}
                  href={card.href}
                  className={`kp-bg-card visual-${card.visual}`}
                  style={{ rotateZ: card.tilt }}
                  whileHover={{ y: -8, scale: 1.04 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                >
                  <div className="kp-bg-visual">
                    {card.visual === 'python' && (
                      <svg viewBox="0 0 64 64" width="56" height="56">
                        <path
                          d="M31.6 10c-9.8 0-9.2 4.2-9.2 4.2l.1 4.4h9.4v1.3H18.8S12 19.1 12 29.5s5.9 9.9 5.9 9.9h3.5v-4.8s-.2-5.9 5.8-5.9h9.2s5.5.1 5.5-5.3V15.4S42.8 10 31.6 10zm-5.1 3.1a1.7 1.7 0 110 3.4 1.7 1.7 0 010-3.4z"
                          fill="#387eb8"
                        />
                        <path
                          d="M32.4 54c9.8 0 9.2-4.2 9.2-4.2l-.1-4.4h-9.4v-1.3h13.1S52 44.9 52 34.5s-5.9-9.9-5.9-9.9h-3.5v4.8s.2 5.9-5.8 5.9h-9.2s-5.5-.1-5.5 5.3v8.1S21.2 54 32.4 54zm5.1-3.1a1.7 1.7 0 110-3.4 1.7 1.7 0 010 3.4z"
                          fill="#ffd343"
                        />
                      </svg>
                    )}
                    {card.visual === 'bars' && (
                      <div className="kp-mini-bars">
                        <span style={{ height: '42%' }} />
                        <span style={{ height: '86%' }} />
                        <span style={{ height: '60%' }} />
                      </div>
                    )}
                    {card.visual === 'brain' && (
                      <BrainCircuit size={54} strokeWidth={1.3} className="kp-glow-icon" />
                    )}
                    {card.visual === 'code' && (
                      <div className="kp-mini-code">
                        <span />
                        <span className="short" />
                        <span className="med" />
                        <span />
                      </div>
                    )}
                    {card.visual === 'network' && (
                      <div className="kp-mini-cubes">
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>
                    )}
                    {card.visual === 'ring' && <div className="kp-neon-ring" />}
                  </div>
                  <div className="kp-bg-label">
                    <strong>{card.title}</strong>
                    <span>
                      {card.sub} <ArrowDownRight size={12} />
                    </span>
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Center Foreground Cutout Portrait */}
          <div className="xm-hero-portrait-wrap">
            <motion.div
              className="xm-hero-portrait-inner"
              style={{ x: portraitParallaxX }}
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src="/my-photo-cutout.png"
                alt="Kunal Patel"
                className="xm-hero-portrait"
              />
            </motion.div>
          </div>

          {/* Bottom Split Foreground Copy & CTAs */}
          <div className="xm-wrap xm-hero-overlay">
            <motion.div
              className="xm-hero-left"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
            >
              <span className="xm-eyebrow-mono xm-eyebrow-lined">
                <i /> HELLO, I&apos;M KUNAL PATEL
              </span>
              <h1>
                Curious thinking.
                <br />
                <span className="kp-indigo-text">Meaningful</span> impact.
              </h1>
              <p className="kp-hero-sub">
                AI Engineer &amp; Data Professional, building intelligent solutions with Python, Data, and AI.
              </p>
              <div className="xm-hero-cta-row">
                <a href="#expertise" className="xm-circle-x" aria-label="Explore skills">
                  <Sparkles size={15} />
                </a>
                <a href="#work" className="xm-book-btn kp-explore-btn">
                  <span className="xm-orange-badge kp-purple-badge">
                    <ArrowRight size={14} />
                  </span>
                  <span>Explore My Work</span>
                </a>
                <a href="#about" className="xm-work-pill">
                  About Me
                </a>
              </div>

              <div className="kp-hero-socials">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github size={16} />
                </a>
                <span className="kp-sep" />
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin size={16} />
                </a>
                <span className="kp-sep" />
                <button
                  type="button"
                  onClick={() => setMailOpen(true)}
                  aria-label="Open Email"
                >
                  <Mail size={16} />
                </button>
              </div>
            </motion.div>

            <div className="xm-hero-portrait-spacer" aria-hidden="true" />

            <motion.div
              className="xm-hero-right"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
            >
              <div className="xm-hero-rule" />
              <p>
                I turn complex data into intelligent AI apps, ML models, and interactive dashboards—built around real users and measurable impact.
              </p>
              <div className="kp-right-actions">
                <a href="#work" className="xm-inline-link kp-purple-link">
                  <span>Explore my projects</span>
                  <ArrowDownRight size={15} />
                </a>

                <a href="#about" className="kp-scroll-hint">
                  <span className="kp-scroll-oval">
                    <ArrowDown size={13} />
                  </span>
                  <span>Scroll to explore</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. WHO I AM + TECH MARQUEE */}
        <section id="about" className="xm-about xm-section">
          <div className="xm-wrap xm-about-grid">
            <motion.div
              className="xm-about-main"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
            >
              <span className="xm-section-tag">
                <i className="xm-sq" /> WHO I AM
              </span>
              <h2>
                I turn complex ideas into <span>clear, intelligent</span> data &amp; software
                products.
              </h2>
            </motion.div>

            <motion.div
              className="xm-about-aside"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.12 }}
            >
              <div className="xm-aside-node">
                <span className="xm-orange-ring" />
                <p>
                  One connected approach.
                  <br />
                  Every detail considered.
                </p>
              </div>
              <div className="xm-about-meta-card">
                <span className="xm-meta-kicker">{profile.college}</span>
                <strong>{profile.degree}</strong>
                <span>{profile.location}</span>
              </div>
            </motion.div>
          </div>

          <div className="xm-wrap xm-marquee-header">
            <span>ENGINEERING IN DIFFERENT FORMS</span>
            <span>CORE TECHNOLOGIES &amp; FRAMEWORKS</span>
          </div>

          <div className="xm-logo-marquee" aria-label="Core technologies">
            <div className="xm-logo-track">
              {[...techMarquee, ...techMarquee].map((item, i) => (
                <div className="xm-logo-tile" key={`${item.name}-${i}`}>
                  <span className="xm-logo-dot" />
                  <strong>{item.name}</strong>
                  <small>{item.tag}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. CASE + STUDIES SHOWCASE */}
        <section id="work" className="xm-work xm-section">
          <div className="xm-wrap">
            <motion.div
              className="xm-case-banner"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
            >
              <span>CASE</span>
              <motion.span
                className="xm-star-divider"
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              >
                ✦
              </motion.span>
              <span>STUDIES</span>
            </motion.div>

            <div className="xm-case-list">
              {caseStudies.map((cs, idx) => (
                <motion.article
                  className="xm-case-row"
                  key={cs.id}
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                >
                  {/* Visual Mockup Card */}
                  <div className="xm-case-visual-col">
                    <motion.div
                      className={`xm-case-card ${cs.backdrop}`}
                      whileHover={{ y: -8, scale: 1.02, rotateX: 2, rotateY: -2 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      onClick={() => setActiveCase(cs)}
                    >
                      <motion.div
                        className={`xm-device-frame ${cs.deviceType}`}
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 4.6 + idx * 0.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        <div className="xm-device-top">
                          <span>{cs.mockupBadge}</span>
                          <span>{cs.year}</span>
                        </div>
                        <div className="xm-device-body">
                          <strong>{cs.mockupHeadline}</strong>
                          <div className="xm-device-metrics">
                            {cs.metrics.map((m) => (
                              <div key={m.label}>
                                <span>{m.label}</span>
                                <b>{m.value}</b>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                    <div className="xm-case-foot">
                      <span>SELECTED PROJECTS</span>
                      <span>
                        {cs.num} / {cs.total}
                      </span>
                    </div>
                  </div>

                  {/* Case Details */}
                  <div className="xm-case-info-col">
                    <div className="xm-case-title-row">
                      <span className="xm-case-num">{cs.num}</span>
                      <div>
                        <h3>{cs.title}</h3>
                        <p>{cs.summary}</p>
                      </div>
                    </div>

                    <div className="xm-case-specs">
                      <ul>
                        {cs.tags.map((t) => (
                          <li key={t}>• {t}</li>
                        ))}
                      </ul>
                      <span className="xm-case-year">Year: {cs.year}</span>
                    </div>

                    <button
                      type="button"
                      className="xm-read-btn"
                      onClick={() => setActiveCase(cs)}
                    >
                      <span>READ FULL CASE STUDY</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. MY EXPERTISE (KINETIC SCROLL-STACK LIST WITH 3D BADGES) */}
        <section id="expertise" className="xm-services xm-section">
          <div className="xm-wrap xm-services-shell">
            <div className="xm-services-side left">
              <span>MY EXPERTISE</span>
            </div>

            <div className="xm-services-stack">
              {expertiseList.map((srv, idx) => {
                const Icon = srv.icon;
                return (
                  <motion.div
                    key={srv.id}
                    className={`xm-service-row ${srv.accent ? 'is-orange' : ''}`}
                    initial={{ opacity: 0, y: 24, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    whileHover={{ scale: 1.04, x: 8 }}
                  >
                    <span className="xm-service-badge" style={{ background: srv.grad }}>
                      <Icon size={28} strokeWidth={1.8} />
                    </span>
                    <div className="xm-service-copy">
                      <strong>{srv.label}</strong>
                      <small>{srv.detail}</small>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="xm-services-side right">
              <span>
                AI, DATA &amp;
                <br />
                DIGITAL SYSTEMS
              </span>
            </div>
          </div>

          {/* Animated Skills Matrix */}
          <div className="xm-wrap xm-skills-matrix">
            {skillMatrix.map((group, gIdx) => (
              <motion.article
                key={group.title}
                className="xm-skill-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: gIdx * 0.08 }}
                whileHover={{ y: -5 }}
              >
                <span className="xm-skill-idx">0{gIdx + 1}</span>
                <h4>{group.title}</h4>
                <div className="xm-skill-pills">
                  {group.items.map((skill, sIdx) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: gIdx * 0.05 + sIdx * 0.02 }}
                      whileHover={{ y: -2, scale: 1.05 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 5. 3D PERSPECTIVE TILTED CARD CAROUSEL (EXPERIENCE & EDUCATION) */}
        <section id="experience" className="xm-carousel-section xm-section">
          <div className="xm-wrap">
            <div className="xm-section-header-row">
              <div>
                <span className="xm-section-tag">
                  <i className="xm-sq" /> EXPERIENCE &amp; EDUCATION
                </span>
                <h2>How my journey connects.</h2>
              </div>
              <span className="xm-mono-muted">INTERNSHIPS · DEGREE · MILESTONES</span>
            </div>

            <div className="xm-3d-deck">
              {[
                { item: journeyDeck[prevIdx], pos: 'left', key: `prev-${prevIdx}` },
                { item: journeyDeck[deckIdx], pos: 'center', key: `center-${deckIdx}` },
                { item: journeyDeck[nextIdx], pos: 'right', key: `next-${nextIdx}` },
              ].map(({ item, pos, key }) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={key}
                    className={`xm-deck-card pos-${pos}`}
                    onClick={() => {
                      if (pos === 'left') cycleDeck(-1);
                      if (pos === 'right') cycleDeck(1);
                    }}
                    initial={{ opacity: 0.6, scale: 0.92 }}
                    animate={{
                      opacity: pos === 'center' ? 1 : 0.72,
                      scale: pos === 'center' ? 1 : 0.92,
                      rotate: pos === 'left' ? -4.5 : pos === 'right' ? 4.5 : 0,
                      y: pos === 'center' ? 0 : 20,
                    }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="xm-step-pill">
                      <span>Stage</span>
                      <b>{item.step}</b>
                    </div>
                    <div className="xm-deck-icon">
                      <Icon size={28} strokeWidth={1.6} />
                    </div>
                    <span className="xm-deck-kicker">{item.kicker}</span>
                    <h3>{item.title}</h3>
                    <p className="xm-deck-sub">{item.subtitle}</p>
                    <p className="xm-deck-desc">{item.desc}</p>
                    <a href={item.href} className="xm-deck-cta">
                      <span>{item.cta}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </motion.article>
                );
              })}
            </div>

            <div className="xm-deck-controls">
              <button
                type="button"
                className="xm-deck-nav"
                onClick={() => cycleDeck(-1)}
                aria-label="Previous milestone"
              >
                <ArrowLeft size={16} />
              </button>
              <span className="xm-deck-counter">
                0{deckIdx + 1} / 0{journeyDeck.length}
              </span>
              <button
                type="button"
                className="xm-deck-nav is-active"
                onClick={() => cycleDeck(1)}
                aria-label="Next milestone"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* 6. CREDENTIALS & ACHIEVEMENTS */}
        <section id="credentials" className="xm-credentials xm-section">
          <div className="xm-wrap">
            <div className="xm-cred-top">
              <div>
                <span className="xm-section-tag">
                  <i className="xm-sq" /> VERIFIED CREDENTIALS
                </span>
                <h2>Certifications &amp; Achievements</h2>
              </div>
              <div className="xm-filter-group">
                {['ALL', 'CERTIFICATION', 'ACHIEVEMENT'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={`xm-filter-btn ${credFilter === tab ? 'active' : ''}`}
                    onClick={() => setCredFilter(tab)}
                  >
                    {tab === 'ALL'
                      ? 'All'
                      : tab === 'CERTIFICATION'
                        ? 'Certifications'
                        : 'Achievements'}
                  </button>
                ))}
              </div>
            </div>

            <motion.div layout className="xm-cred-list">
              <AnimatePresence mode="popLayout">
                {filteredCredentials.map((c) => (
                  <motion.div
                    layout
                    key={c.title}
                    className="xm-cred-row"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    whileHover={{ x: 6 }}
                  >
                    <div className="xm-cred-left">
                      <span className="xm-cred-badge">
                        {c.type === 'CERTIFICATION' ? (
                          <GraduationCap size={13} />
                        ) : (
                          <Award size={13} />
                        )}
                        {c.type}
                      </span>
                      <h4>{c.title}</h4>
                    </div>
                    <span className="xm-cred-issuer">{c.issuer}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* 7. LET'S WORK TOGETHER KINETIC CONTACT & FOOTER */}
        <section id="contact" className="xm-footer-cta">
          <div className="xm-bg-repeat" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, row) => (
              <div key={row} className={`xm-bg-repeat-row ${row % 2 === 1 ? 'rev' : ''}`}>
                <span>LET&apos;S CREATE &nbsp; LET&apos;S CREATE &nbsp; LET&apos;S CREATE &nbsp; LET&apos;S CREATE &nbsp; LET&apos;S CREATE</span>
                <span>LET&apos;S CREATE &nbsp; LET&apos;S CREATE &nbsp; LET&apos;S CREATE &nbsp; LET&apos;S CREATE &nbsp; LET&apos;S CREATE</span>
              </div>
            ))}
          </div>

          <div className="xm-wrap xm-cta-inner">
            <motion.div
              className="xm-cta-headline"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
            >
              <h2>LET&apos;S WORK TOGETHER</h2>
              <div className="xm-red-bar" />
            </motion.div>

            <motion.div
              className="xm-talk-card-wrap"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
            >
              <motion.div
                className="xm-red-sticker"
                animate={{ rotate: [-6, -3, -6], y: [0, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                Hi!
                <br />
                Let&apos;s build
                <br />
                something great.
              </motion.div>

              <button
                type="button"
                onClick={() => setMailOpen(true)}
                className="xm-talk-card"
              >
                <span className="xm-hand-badge">
                  <Hand size={24} />
                </span>
                <div>
                  <strong>Let&apos;s talk</strong>
                  <span>{profile.email}</span>
                </div>
                <ArrowUpRight size={18} />
              </button>
            </motion.div>

            <div className="xm-contact-bar">
              <div className="xm-contact-links">
                <a
                  href={`mailto:${profile.email}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setMailOpen(true);
                  }}
                >
                  <Mail size={14} /> {profile.email}
                </a>
                <button type="button" onClick={handleCopyEmail} className="xm-copy-btn">
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy email'}</span>
                </button>
                <a href={profile.phoneHref}>
                  <Phone size={14} /> {profile.phone}
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github size={14} /> GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={14} /> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="xm-footer">
        <div className="xm-wrap xm-footer-main">
          <div className="xm-brand">
            <span className="xm-brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            <span className="xm-brand-name">
              KUNAL
              <br />
              PATEL
            </span>
          </div>
          <p className="xm-footer-tag">
            Thoughtful systems.
            <br />
            Meaningful connections.
          </p>
          <button
            type="button"
            onClick={() => setMailOpen(true)}
            className="xm-read-btn small"
          >
            <span>LET&apos;S TALK</span>
            <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="xm-wrap xm-footer-bottom">
          <small>© {new Date().getFullYear()} Kunal Patel</small>
          <nav aria-label="Footer links">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#expertise">Expertise</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </footer>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeCase && (
          <motion.div
            className="xm-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCase(null)}
          >
            <motion.div
              className="xm-modal"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={activeCase.title}
            >
              <div className="xm-modal-head">
                <div>
                  <span className="xm-eyebrow-mono">
                    CASE STUDY {activeCase.num} · {activeCase.year}
                  </span>
                  <h3>{activeCase.title}</h3>
                </div>
                <button
                  type="button"
                  className="xm-menu-btn"
                  onClick={() => setActiveCase(null)}
                  aria-label="Close case study"
                >
                  <X size={17} />
                </button>
              </div>

              <div className="xm-modal-body">
                <div className="xm-modal-section">
                  <h4>The Challenge</h4>
                  <p>{activeCase.challenge}</p>
                </div>
                <div className="xm-modal-section">
                  <h4>Engineering &amp; Delivery</h4>
                  <ol>
                    {activeCase.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ol>
                </div>
                <dl className="xm-modal-metrics">
                  {activeCase.metrics.map((m) => (
                    <div key={m.label}>
                      <dt>{m.label}</dt>
                      <dd>{m.value}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={activeCase.link}
                  target="_blank"
                  rel="noreferrer"
                  className="xm-read-btn"
                >
                  <span>VIEW ON GITHUB</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Resume / CV Summary Modal (Print / Save as PDF + Email) */}
      <AnimatePresence>
        {cvOpen && (
          <motion.div
            className="xm-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCvOpen(false)}
          >
            <motion.div
              className="xm-modal"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Kunal Patel Resume Summary"
            >
              <div className="xm-modal-head">
                <div>
                  <span className="xm-eyebrow-mono">CURRICULUM VITAE · 2026</span>
                  <h3>Kunal Patel — AI &amp; Data Engineer</h3>
                </div>
                <button
                  type="button"
                  className="xm-menu-btn"
                  onClick={() => setCvOpen(false)}
                  aria-label="Close resume dialog"
                >
                  <X size={17} />
                </button>
              </div>
              <div className="xm-modal-body">
                <div className="xm-modal-section">
                  <h4>Education</h4>
                  <p>
                    SVKM’s NMIMS – Mukesh Patel School of Technology Management &amp; Engineering,
                    Mumbai · B.Tech in Information Technology (Aug 2022 – May 2026)
                  </p>
                </div>
                <div className="xm-modal-section">
                  <h4>Experience</h4>
                  <ol>
                    <li>
                      <strong>WeIntern Development</strong> — Web Development Intern (Jan 2026 – Mar 2026): FoundIT web interface in HTML, CSS, JS &amp; Firebase.
                    </li>
                    <li>
                      <strong>Zidio Development</strong> — Data Science Intern (Jun 2025 – Aug 2025): Stock forecasting with ARIMA, SARIMA, LSTM &amp; Prophet.
                    </li>
                  </ol>
                </div>
                <div className="xm-mail-actions">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="xm-read-btn xm-mail-primary"
                  >
                    <Download size={15} />
                    <span>PRINT / SAVE AS PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCvOpen(false);
                      setMailOpen(true);
                    }}
                    className="xm-read-btn"
                  >
                    <Mail size={15} />
                    <span>REQUEST FULL PDF VIA EMAIL</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Email Action Modal (opens Mail ID + Gmail / Mail App / Copy) */}
      <AnimatePresence>
        {mailOpen && (
          <motion.div
            className="xm-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMailOpen(false)}
          >
            <motion.div
              className="xm-modal xm-mail-modal"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Email Kunal Patel"
            >
              <div className="xm-modal-head">
                <div>
                  <span className="xm-eyebrow-mono">DIRECT EMAIL</span>
                  <h3>{profile.email}</h3>
                </div>
                <button
                  type="button"
                  className="xm-menu-btn"
                  onClick={() => setMailOpen(false)}
                  aria-label="Close email dialog"
                >
                  <X size={17} />
                </button>
              </div>
              <div className="xm-mail-actions">
                <a
                  href={`mailto:${profile.email}?subject=Hello%20Kunal`}
                  className="xm-read-btn xm-mail-primary"
                >
                  <Mail size={15} />
                  <span>OPEN MAIL APP</span>
                </a>
                <a
                  href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="xm-read-btn"
                >
                  <span>COMPOSE IN GMAIL</span>
                  <ArrowUpRight size={15} />
                </a>
                <button type="button" onClick={handleCopyEmail} className="xm-read-btn">
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY EMAIL ID'}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Left Ask AI & Bottom-Right Orange Back-to-Top */}
      <button
        type="button"
        className="xm-ask-ai"
        onClick={() => setAiOpen((v) => !v)}
        aria-expanded={aiOpen}
      >
        <MessageSquare size={15} />
        <span>Ask AI</span>
      </button>

      <AnimatePresence>
        {aiOpen && (
          <motion.aside
            className="xm-ai-panel"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            aria-label="Ask AI about Kunal Patel"
          >
            <div className="xm-ai-head">
              <div>
                <strong>Ask AI about Kunal</strong>
                <span>CV-grounded portfolio assistant</span>
              </div>
              <button
                type="button"
                className="xm-menu-btn"
                onClick={() => setAiOpen(false)}
                aria-label="Close Ask AI"
              >
                <X size={15} />
              </button>
            </div>
            <div className="xm-ai-msgs">
              {aiMessages.map((m, i) => (
                <div key={i} className={`xm-ai-msg ${m.role}`}>
                  <p>{m.text}</p>
                </div>
              ))}
              <div className="xm-ai-chips">
                {quickPrompts.map((qp) => (
                  <button key={qp} type="button" onClick={() => sendAiPrompt(qp)}>
                    {qp}
                  </button>
                ))}
              </div>
            </div>
            <form
              className="xm-ai-form"
              onSubmit={(e) => {
                e.preventDefault();
                sendAiPrompt(aiInput);
              }}
            >
              <input
                type="text"
                placeholder="Ask about projects, skills, internships..."
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
              />
              <button type="submit" aria-label="Send">
                <Send size={14} />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      <a href="#top" className="xm-top-fab" aria-label="Back to top">
        <ArrowUp size={17} />
      </a>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
