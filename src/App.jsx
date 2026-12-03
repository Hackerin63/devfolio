import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useInView } from "framer-motion";
import {
  Code2, Globe, Smartphone, Receipt, ChevronDown, Github,
  Linkedin, Twitter, Mail, Phone, MapPin, Star, ArrowRight,
  Download, ExternalLink, ChevronUp, MessageCircle, Monitor,
  Database, Users, Award, ShoppingCart, GraduationCap,
  Utensils, Shield, Check, Instagram, Briefcase, Wrench, Palette,
  TrendingUp, Menu, X,
} from "lucide-react";

/* ╔══════════════════════════════════════════════════════════════════╗
   ║           ✏️  PERSONAL DETAILS — EDIT EVERYTHING HERE           ║
   ║  Change your name, email, phone, city, bio, resume & links      ║
   ╚══════════════════════════════════════════════════════════════════╝ */

const ME = {
  // ── Basic Info ──────────────────────────────────────────────────
  name:       "Arun Selvan D",                 // ← Your full name
  title:      "Full-Stack Developer & Software Engineer",
  city:       "Dindigul, Tamil Nadu, India", // ← Your city / location
  email:      "arunselvand07@gmail.com",          // ← Your email address
  phone:      "+91 9150256090",            // ← Your phone number (displayed)
  whatsapp:   "919150256090",               // ← WhatsApp number (no + or spaces)
  resumeUrl:  "https://drive.google.com/file/d/1qQG8qpx-ksqDrBEBnfWmRgVthEC9WsHJ/view?usp=sharing",               // ← Path or URL to your resume PDF
  brandName:  "DevFolio",                  // ← Logo / brand text in navbar

  // ── Short bio shown in About section ───────────────────────────
  bio1: "I'm a passionate full-stack developer with experience in building web apps, billing software, mobile apps, and custom business solutions. I create products that are not just functional — but truly delightful.",
  bio2: "From small business sites to complex enterprise software, I bring technical excellence and creative thinking to every project.",

  // ── Hero tagline ────────────────────────────────────────────────
  heroTagline: "I craft premium websites, software & mobile apps that help businesses grow. 5+ years turning ideas into powerful digital products.",
};

/* ╔══════════════════════════════════════════════════════════════════╗
   ║          🔗  SOCIAL MEDIA LINKS — EDIT YOUR URLS HERE           ║
   ╚══════════════════════════════════════════════════════════════════╝ */

const LINKS = {
  github:    "https://github.com/Hackerin63",         // ← Your GitHub profile URL
  linkedin:  "https://www.linkedin.com/in/arunselvand2003",    // ← Your LinkedIn profile URL
  twitter:   "https://twitter.com/your-username",        // ← Your Twitter/X URL
  instagram: "https://www.instagram.com/mystic_arun_2003/",      // ← Your Instagram URL
};

/* ╔══════════════════════════════════════════════════════════════════╗
   ║     📊  HERO STATS — Change your counter numbers here           ║
   ╚══════════════════════════════════════════════════════════════════╝ */

const COUNTERS = [
  { value: 10,  suffix: "+", label: "Projects Completed" }, // ← edit value
  { value: 5,  suffix: "+", label: "Happy Clients"      },
  { value: 2,   suffix: "+", label: "Years Experience"   },
  { value: 100, suffix: "%", label: "Satisfaction Rate"  },
];

/* ╔══════════════════════════════════════════════════════════════════╗
   ║   💼  SKILLS — Edit skill names and percentage (0-100)          ║
   ╚══════════════════════════════════════════════════════════════════╝ */

const SKILLS = [
  { name: "React / Next.js",   pct: 95 }, // ← change pct (0-100)
  { name: "Node.js / Express", pct: 90 },
  { name: "TypeScript",        pct: 85 },
  { name: "Desktop Apps",      pct: 70 },
  { name: "Database Design",   pct: 88 },
  { name: "UI/UX Design",      pct: 82 },
  { name: "Spring Boot",       pct: 80 },
  { name: "Python ",           pct: 78 },
];

/* ╔══════════════════════════════════════════════════════════════════╗
   ║   🛠️  TECH TAGS — shown in About section                        ║
   ╚══════════════════════════════════════════════════════════════════╝ */

const TECH_TAGS = [
  "React", "Next.js", "Node.js", "TypeScript", "Python","Spring Boot", "Electron",
  "React Native", "MongoDB", "PostgreSQL", "Redis", "Docker", "AWS", "Tailwind CSS",
];

/* ╔══════════════════════════════════════════════════════════════════╗
   ║   🚀  PROJECTS — Edit your project cards here                   ║
   ║   live:   URL to live demo  (use "#" if none)                   ║
   ║   github: URL to GitHub repo (use "#" if private)               ║
   ╚══════════════════════════════════════════════════════════════════╝ */

const PROJECTS = [
  {
    title:  "Restaurant Management",
    desc:   "Full-stack site with online ordering, table reservations & kitchen management.",
    tags:   ["React", "Node.js", "MongoDB", "Stripe"],
    icon:   Utensils,
    color:  "#f87171",
    live:   "https://royalspicehub.netlify.app/",   // ← replace with real URL
    // ← replace with real repo
  },
  {
    title:  "Luxe-Store",
    desc:   "Advanced UI/UX with seamless shopping experience.",
    tags:   ["Electron", "React", "SQLite", "PDF"],
    icon:   Receipt,
    color:  "#9b79f8",
    live:   "https://luxe-store.pages.dev/",
    github: "https://github.com/you/billing",
  },
  // {
  //   title:  "Dental Lab System",
  //   desc:   "Complete dental lab management with patient records, work orders & billing.",
  //   tags:   ["React", "Express", "MySQL", "Tailwind"],
  //   icon:   Briefcase,
  //   color:  "#22d3ee",
  //   live:   "https://your-live-demo-url.com",
  //   github: "https://github.com/you/dental-lab",
  // },
  // {
  //   title:  "Developer Portfolio",
  //   desc:   "Cinematic animated portfolio with custom cursor & boot sequence.",
  //   tags:   ["React", "Framer Motion", "Vite", "Tailwind"],
  //   icon:   Code2,
  //   color:  "#4f8ef7",
  //   live:   "#",
  //   github: "https://github.com/you/portfolio",
  // },
  {
    title:  "E-Commerce Platform",
    desc:   "Full-featured store with product management, cart, payments & tracking.",
    tags:   ["Next.js", "Prisma", "Stripe", "PostgreSQL"],
    icon:   ShoppingCart,
    color:  "#34d399",
    live:   "https://cartato.pages.dev/",
    github: "https://github.com/you/ecommerce",
  },
  // {
  //   title:  "DSA Learning Platform",
  //   desc:   "Interactive DSA platform with visual animations and coding challenges.",
  //   tags:   ["React", "TypeScript", "D3.js", "Firebase"],
  //   icon:   GraduationCap,
  //   color:  "#fbbf24",
  //   live:   "https://your-dsa-url.com",
  //   github: "https://github.com/you/dsa-platform",
  // },
];

/* ╔══════════════════════════════════════════════════════════════════╗
   ║   💰  PRODUCTS / PRICING — Edit software product pricing        ║
   ╚══════════════════════════════════════════════════════════════════╝ */

const PRODUCTS = [
  {
    name:     "Starter Billing/Website Suite",
    price:    "₹2,999",            // ← change price
    period:   "one-time",
    desc:     "Perfect for small businesses",
    color:    "#4f8ef7",
    popular:  false,
    features: [
      "Up to 500 invoices/month",
      "GST billing support",
      "PDF export",
      "Basic reports",
      "1-user licence",
      "6 months support",
    ],
  },
  {
    name:     "Pro Billing Suite/Premium Website",
    price:    "₹7,999",
    period:   "one-time",
    desc:     "Best for growing businesses",
    color:    "#9b79f8",
    popular:  true,                // ← set true to show "MOST POPULAR" badge
    features: [
      "Unlimited invoices",
      "5-user licences",
      "Inventory management",
      "Advanced analytics",
      "Custom branding",
      "1-year support",
      "Free updates",
    ],
  },
  {
    name:     "Enterprise Suite/Custom Software",
    price:    "₹19,999",
    period:   "one-time",
    desc:     "For large organisations",
    color:    "#22d3ee",
    popular:  false,
    features: [
      "Everything in Pro",
      "Unlimited users",
      "Multi-branch support",
      "API access",
      "Custom modules",
      "Priority support",
      "Lifetime updates",
    ],
  },
];

/* ╔══════════════════════════════════════════════════════════════════╗
   ║   ⭐  TESTIMONIALS — Edit client reviews here                   ║
   ╚══════════════════════════════════════════════════════════════════╝ */

const TESTIMONIALS = [
  {
    name:   "Ravi Kumar",
    role:   "Restaurant Owner",
    rating: 5,
    text:   "My restaurant website is beautiful and online ordering works perfectly. Got 3× more orders within the first month!",
  },
  {
    name:   "Priya Sharma",
    role:   "Clinic Owner",
    rating: 5,
    text:   "The billing software saves us hours every day. Clean UI, easy to use, and the GST reports are exactly what our accountant needed.",
  },
  {
    name:   "Mohammed Ali",
    role:   "E-Commerce Owner",
    rating: 5,
    text:   "My online store looks amazing and loads super fast. Customers love the experience. Sales have jumped 60% since launch!",
  },
  {
    name:   "Deepa Nair",
    role:   "Dental Lab Owner",
    rating: 5,
    text:   "The dental lab system tracks work orders, billing and patient history flawlessly. Exactly what we needed.",
  },
  {
    name:   "Arjun Patel",
    role:   "Startup Founder",
    rating: 5,
    text:   "Built our entire SaaS product from scratch. Professional, responsive and delivered ahead of schedule. Highly recommended!",
  },
];

/* ╔══════════════════════════════════════════════════════════════════╗
   ║   🔧  SERVICES — Edit service card titles & descriptions        ║
   ╚══════════════════════════════════════════════════════════════════╝ */

const SERVICES = [
  { icon: Globe,      color: "#9b79f8", title: "Website Development",   desc: "Stunning, fast, SEO-optimised websites that convert visitors into paying customers." },
  { icon: Code2,      color: "#4f8ef7", title: "Software Development",  desc: "Custom software solutions engineered precisely to your unique business workflow." },
  { icon: Receipt,    color: "#22d3ee", title: "Billing Systems",       desc: "Complete billing, invoicing & GST management software built for Indian businesses." },
  { icon: Smartphone, color: "#34d399", title: "Mobile Applications",   desc: "Cross-platform React Native apps for iOS & Android that users love to return to." },
  { icon: Palette,    color: "#fbbf24", title: "UI/UX Design",          desc: "Beautiful, intuitive interfaces crafted for the smoothest possible user experience." },
  { icon: Monitor,    color: "#f87171", title: "Admin Dashboards",      desc: "Powerful admin panels with real-time analytics, charts and full management controls." },
  { icon: Wrench,     color: "#9b79f8", title: "Maintenance & Support", desc: "Ongoing support, security patches and performance tuning to keep systems healthy." },
];

/* ╔══════════════════════════════════════════════════════════════════╗
   ║   🎭  TYPING ROLES — Words shown in the hero typing animation   ║
   ╚══════════════════════════════════════════════════════════════════╝ */

const ROLES = [
  "Full-Stack Developer",   // ← edit or add more roles
  "Software Engineer",
  "Mobile App Developer",
  "UI/UX Designer",
  "Your Tech Partner",
];

/* ════════════════════════════════════════════════════════════════════
   DESIGN TOKENS  (colour palette — change purple/blue to re-theme)
════════════════════════════════════════════════════════════════════ */
const C = {
  bg:     "#06060e",
  purple: "#9b79f8",   // ← primary accent (change to re-theme the whole site)
  blue:   "#4f8ef7",   // ← secondary accent
  cyan:   "#22d3ee",
  green:  "#34d399",
  amber:  "#fbbf24",
  red:    "#f87171",
  text:   "#f1f5f9",
  muted:  "#8b9cb5",
  border: "rgba(255,255,255,0.07)",
};

/* Gradient text style — applies to headings */
const GT = {
  background: "linear-gradient(130deg,#d8b4fe 0%,#818cf8 45%,#67e8f9 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor:  "transparent",
  backgroundClip:       "text",
};

/* Glassmorphism helper — call glass() or glass({ extra styles }) */
const glass = (extra = {}) => ({
  background:             "rgba(255,255,255,0.04)",
  backdropFilter:         "blur(18px)",
  WebkitBackdropFilter:   "blur(18px)",
  border:                 `1px solid ${C.border}`,
  ...extra,
});

/* Social icon list — order matches LINKS object */
const SOCIAL_DEFS = [
  { Icon: Github,    url: LINKS.github,    label: "GitHub"    },
  { Icon: Linkedin,  url: LINKS.linkedin,  label: "LinkedIn"  },
  { Icon: Twitter,   url: LINKS.twitter,   label: "Twitter"   },
  { Icon: Instagram, url: LINKS.instagram, label: "Instagram" },
];

/* ════════════════════════════════════════════════════════════════════
   HELPERS
════════════════════════════════════════════════════════════════════ */
const navTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

/* ════════════════════════════════════════════════════════════════════
   GLOBAL CSS  — injected once into <head>
   Fonts are loaded from index.html (no duplicate @import here)
════════════════════════════════════════════════════════════════════ */
function GlobalCSS() {
  useEffect(() => {
    const id = "__devfolio_global__";
    if (document.getElementById(id)) return;
    const s = document.createElement("style");
    s.id = id;
    s.textContent = `
      /* Reset */
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }
      body {
        background: #06060e;
        color: #f1f5f9;
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
        cursor: none;
        overflow-x: hidden;
      }
      /* Restore normal cursor on touch devices */
      @media (max-width: 768px) { body { cursor: auto !important; } }

      /* Scrollbar */
      ::-webkit-scrollbar { width: 5px; }
      ::-webkit-scrollbar-track  { background: #06060e; }
      ::-webkit-scrollbar-thumb  { background: linear-gradient(180deg,#9b79f8,#4f8ef7); border-radius: 3px; }

      /* Text selection */
      ::selection { background: rgba(155,121,248,.35); color: #fff; }

      /* Font helpers */
      .sg   { font-family: 'Space Grotesk', system-ui, sans-serif !important; }
      .mono { font-family: 'JetBrains Mono', ui-monospace, monospace !important; }

      /* Form inputs — global style so all inputs look identical */
      input, textarea, select {
        font-family: 'Inter', system-ui, sans-serif;
        font-size: 14px;
        box-sizing: border-box;
        width: 100%;
        padding: 12px 16px;
        background: rgba(255,255,255,0.04);
        border: 1px solid rgba(255,255,255,0.09);
        border-radius: 10px;
        color: #f1f5f9;
        outline: none;
        transition: border-color .2s, box-shadow .2s;
        display: block;
      }
      input::placeholder, textarea::placeholder { color: #4a5568; }
      input:focus, textarea:focus {
        border-color: rgba(155,121,248,.55);
        box-shadow: 0 0 0 3px rgba(155,121,248,.12);
      }

      /* Keyframe animations */
      @keyframes blob-move {
        0%,100% { transform: translate(0,0) scale(1); }
        33%      { transform: translate(28px,-18px) scale(1.04); }
        66%      { transform: translate(-18px,22px) scale(0.96); }
      }
      @keyframes ring-cw  { to { transform: rotate(360deg);  } }
      @keyframes ring-ccw { to { transform: rotate(-360deg); } }
      @keyframes pulse-glow {
        0%,100% { opacity:.12; transform:scale(1);    }
        50%     { opacity:.30; transform:scale(1.06); }
      }
      @keyframes dot-pulse {
        0%,100% { opacity:1; transform:scale(1);    }
        50%     { opacity:.4; transform:scale(0.85); }
      }

      /* ── NAVBAR RESPONSIVE ──
         .nav-links    → visible on desktop, hidden on mobile
         .nav-burger   → hidden on desktop, visible on mobile        */
      .nav-links  { display: flex !important; gap: 2px; align-items: center; }
      .nav-burger { display: none !important; }
      @media (max-width: 840px) {
        .nav-links  { display: none !important; }
        .nav-burger { display: flex !important; align-items: center; }
      }

      /* Hide hero floating icons on small screens */
      .hero-float { display: flex !important; }
      @media (max-width: 640px) { .hero-float { display: none !important; } }

      /* Section vertical padding */
      .sec { padding: 96px 20px; }
      @media (max-width: 640px) { .sec { padding: 64px 16px; } }
    `;
    document.head.appendChild(s);
  }, []);
  return null;
}

/* ════════════════════════════════════════════════════════════════════
   BOOT / LOADING ANIMATION
════════════════════════════════════════════════════════════════════ */
function BootAnimation({ onComplete }) {
  const [lines,    setLines]    = useState([]);
  const [progress, setProgress] = useState(0);

  const bootLines = [
    `▶  Initialising ${ME.brandName}...`,
    "▶  Loading Projects...",
    "▶  Connecting Services...",
    "▶  Starting Client Experience...",
    "✔  All Systems Ready.",
  ];

  useEffect(() => {
    const timers = [];
    bootLines.forEach((line, i) => {
      timers.push(
        setTimeout(() => {
          setLines((p) => [...p, line]);
          setProgress(Math.round(((i + 1) / bootLines.length) * 100));
        }, 350 + i * 570)
      );
    });
    timers.push(setTimeout(onComplete, 350 + bootLines.length * 570 + 700));
    return () => timers.forEach(clearTimeout);
  }, []); // eslint-disable-line

  /* Three concentric spinning rings */
  const rings = [
    { rgb: "155,121,248", size: 580 },
    { rgb: "79,142,247",  size: 420 },
    { rgb: "34,211,238",  size: 270 },
  ];

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.75, ease: "easeInOut" }}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "#000",
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Subtle grid background */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage:
          "linear-gradient(rgba(155,121,248,.07) 1px,transparent 1px)," +
          "linear-gradient(90deg,rgba(155,121,248,.07) 1px,transparent 1px)",
        backgroundSize: "55px 55px",
      }} />

      {/* Ambient glow blobs */}
      <div style={{ position:"absolute", width:480, height:480, borderRadius:"50%", background:"radial-gradient(circle,rgba(155,121,248,.2) 0%,transparent 70%)", top:"-8%", left:"-8%", filter:"blur(40px)", animation:"blob-move 7s ease-in-out infinite" }} />
      <div style={{ position:"absolute", width:360, height:360, borderRadius:"50%", background:"radial-gradient(circle,rgba(79,142,247,.18) 0%,transparent 70%)", bottom:"-8%", right:"-6%", filter:"blur(40px)", animation:"blob-move 9s ease-in-out infinite 2s" }} />

      {/* Spinning rings */}
      {rings.map(({ rgb, size }, i) => (
        <div key={size} style={{
          position: "absolute", width: size, height: size,
          borderRadius: "50%",
          border:    `1px solid rgba(${rgb},.1)`,
          borderTop: `1.5px solid rgba(${rgb},.75)`,
          animation: `${i % 2 === 0 ? "ring-cw" : "ring-ccw"} ${10 + i * 4}s linear infinite`,
        }} />
      ))}

      {/* Card content */}
      <div style={{ position:"relative", zIndex:10, textAlign:"center", padding:"0 24px", maxWidth:500, width:"100%" }}>

        {/* Logo bounce-in */}
        <motion.div
          initial={{ scale: 0.2, opacity: 0 }}
          animate={{ scale: 1,   opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          style={{ marginBottom: 36 }}
        >
          <div style={{
            width:80, height:80,
            background: "linear-gradient(135deg,#9b79f8,#4f8ef7)",
            borderRadius: 22,
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 14px",
            boxShadow: "0 0 55px rgba(155,121,248,.65)",
          }}>
            <Code2 size={40} color="#fff" />
          </div>
          <div className="sg" style={{ fontSize:26, fontWeight:800, letterSpacing:7, textTransform:"uppercase", ...GT }}>
            {ME.brandName}
          </div>
        </motion.div>

        {/* Terminal box */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ background:"rgba(255,255,255,.025)", border:"1px solid rgba(155,121,248,.28)", borderRadius:14, padding:"16px 20px", textAlign:"left", minHeight:132, marginBottom:22 }}
        >
          <div className="mono" style={{ fontSize:10, color:"#4b5563", marginBottom:9, letterSpacing:1.2 }}>// BOOT SEQUENCE</div>
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }}
              className="mono"
              style={{ fontSize:12.5, color: i === lines.length - 1 ? "#67e8f9" : "#4b5563", marginBottom:4, lineHeight:1.65 }}
            >
              {line}
              {i === lines.length - 1 && progress < 100 && (
                <motion.span animate={{ opacity:[1,0,1] }} transition={{ duration:.65, repeat:Infinity }} style={{ color:C.purple, marginLeft:2 }}>▋</motion.span>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Progress bar */}
        <div style={{ background:"rgba(255,255,255,.08)", borderRadius:5, height:5, overflow:"hidden", marginBottom:6 }}>
          <motion.div
            animate={{ width:`${progress}%` }} transition={{ duration:.4, ease:"easeOut" }}
            style={{ height:"100%", background:"linear-gradient(90deg,#9b79f8,#4f8ef7,#22d3ee)", borderRadius:5 }}
          />
        </div>
        <div className="mono" style={{ fontSize:10, color:"#4b5563", textAlign:"right" }}>{progress}%</div>
      </div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   PARTICLE CANVAS  — animated background mesh
════════════════════════════════════════════════════════════════════ */
function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const pts = Array.from({ length: 60 }, () => ({
      x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight,
      vx: (Math.random() - .5) * .36, vy: (Math.random() - .5) * .36,
      r: Math.random() * 1.4 + .4, a: Math.random() * .35 + .07,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;  if (p.x > canvas.width)  p.x = 0;
        if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(155,121,248,${p.a})`; ctx.fill();
      });
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d = Math.sqrt(dx*dx + dy*dy);
        if (d < 100) {
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(155,121,248,${.1*(1-d/100)})`; ctx.lineWidth = .6; ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none", opacity:.45 }} />;
}

/* ════════════════════════════════════════════════════════════════════
   CUSTOM CURSOR  (desktop only — CSS hides it on mobile)
════════════════════════════════════════════════════════════════════ */
function Cursor() {
  const ringRef = useRef(null);
  const dotRef  = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (ringRef.current) { ringRef.current.style.left = `${e.clientX-18}px`; ringRef.current.style.top = `${e.clientY-18}px`; }
      if (dotRef.current)  { dotRef.current.style.left  = `${e.clientX-4}px`;  dotRef.current.style.top  = `${e.clientY-4}px`;  }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <>
      <div ref={ringRef} style={{ position:"fixed", zIndex:9998, pointerEvents:"none", width:36, height:36, border:"1.5px solid rgba(155,121,248,.5)", borderRadius:"50%", transition:"left .1s ease-out,top .1s ease-out", mixBlendMode:"difference" }} />
      <div ref={dotRef}  style={{ position:"fixed", zIndex:9998, pointerEvents:"none", width:8, height:8, background:C.purple, borderRadius:"50%", transition:"left .04s linear,top .04s linear" }} />
    </>
  );
}

/* ════════════════════════════════════════════════════════════════════
   SCROLL PROGRESS BAR  — thin bar at top of viewport
════════════════════════════════════════════════════════════════════ */
function ScrollBar() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{
        scaleX: scrollYProgress, transformOrigin: "left",
        position: "fixed", top: 0, left: 0, right: 0, height: 2,
        background: "linear-gradient(90deg,#9b79f8,#4f8ef7,#22d3ee)",
        zIndex: 1001,
      }}
    />
  );
}

/* ════════════════════════════════════════════════════════════════════
   SECTION TITLE — reused by every section
════════════════════════════════════════════════════════════════════ */
function SectionTitle({ label, title, subtitle }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity:0, y:30 }} animate={inView ? { opacity:1, y:0 } : {}} transition={{ duration:.6 }}
      style={{ textAlign:"center", marginBottom:60 }}
    >
      <div style={{ display:"inline-block", padding:"5px 18px", background:"rgba(155,121,248,.12)", border:"1px solid rgba(155,121,248,.28)", borderRadius:20, fontSize:11, fontWeight:700, color:"#c4b5fd", letterSpacing:2.5, textTransform:"uppercase", marginBottom:14, fontFamily:"'Space Grotesk',sans-serif" }}>
        {label}
      </div>
      <h2 className="sg" style={{ fontSize:"clamp(28px,4.8vw,48px)", fontWeight:800, lineHeight:1.12, marginBottom:14, ...GT }}>
        {title}
      </h2>
      {subtitle && <p style={{ color:C.muted, maxWidth:560, margin:"0 auto", lineHeight:1.78, fontSize:15.5 }}>{subtitle}</p>}
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   NAVBAR
   ─────────────────────────────────────────────────────────────────
   FIX: Framer Motion's `animate` prop overrides the full CSS
   `transform` property — so translateX(-50%) gets dropped when
   Framer animates y.  Solution: outer <div> handles position/width
   centering; inner <motion.div> handles only the slide animation.
════════════════════════════════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  const NAV = ["Home", "About", "Services", "Projects", "Products", "Contact"];

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id) => { navTo(id.toLowerCase()); setOpen(false); };

  return (
    <>
      {/* ── Outer wrapper: handles POSITION & WIDTH (no Framer) ── */}
      <div style={{
        position: "fixed",
        top: 10,
        left: "50%",
        transform: "translateX(-50%)",   /* centering — safe here, no FM conflict */
        width: "min(94%, 1120px)",
        zIndex: 1000,
      }}>
        {/* ── Inner: handles SLIDE-IN animation only ── */}
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0,   opacity: 1 }}
          transition={{ delay:.1, type:"spring", stiffness:140, damping:18 }}
          style={{
            width: "100%",
            padding: "12px 24px",
            borderRadius: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transition: "background .3s, border .3s, box-shadow .3s",
            ...(scrolled ? {
              background: "rgba(6,6,14,.92)",
              backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,.07)",
              boxShadow: "0 8px 32px rgba(0,0,0,.55)",
            } : {}),
          }}
        >
          {/* Logo */}
          <button
            onClick={() => go("home")}
            style={{ display:"flex", alignItems:"center", gap:10, background:"none", border:"none", cursor:"pointer", flexShrink:0 }}
          >
            <div style={{ width:36, height:36, background:"linear-gradient(135deg,#9b79f8,#4f8ef7)", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 0 18px rgba(155,121,248,.4)" }}>
              <Code2 size={19} color="#fff" />
            </div>
            <span className="sg" style={{ fontSize:20, fontWeight:800, ...GT }}>{ME.brandName}</span>
          </button>

          {/* Desktop nav links — hidden on mobile via .nav-links CSS class */}
          <div className="nav-links">
            {NAV.map((l) => (
              <button key={l} onClick={() => go(l)}
                style={{ background:"none", border:"none", cursor:"pointer", color:C.muted, fontSize:14, fontWeight:500, padding:"7px 13px", borderRadius:8, transition:"all .2s", fontFamily:"'Inter',sans-serif", whiteSpace:"nowrap" }}
                onMouseEnter={(e) => { e.currentTarget.style.color=C.text; e.currentTarget.style.background="rgba(255,255,255,.06)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color=C.muted; e.currentTarget.style.background="none"; }}>
                {l}
              </button>
            ))}
            {/* Hire Me CTA */}
            <button onClick={() => go("contact")} style={{ background:"linear-gradient(135deg,#9b79f8,#4f8ef7)", border:"none", borderRadius:10, padding:"9px 22px", color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", boxShadow:"0 0 22px rgba(155,121,248,.35)", marginLeft:8, fontFamily:"'Space Grotesk',sans-serif", whiteSpace:"nowrap" }}>
              Hire Me
            </button>
          </div>

          {/* Mobile hamburger — shown via .nav-burger CSS class */}
          <button
            className="nav-burger"
            onClick={() => setOpen(!open)}
            style={{ background:"none", border:"1px solid rgba(255,255,255,.12)", borderRadius:8, padding:"7px 8px", cursor:"pointer", color:C.text }}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </motion.nav>
      </div>

      {/* Mobile dropdown drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity:0, y:-12 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-12 }}
            transition={{ duration:.2 }}
            style={{
              position:"fixed", top:72, left:"50%", transform:"translateX(-50%)",
              zIndex:999, width:"min(94%,420px)",
              background:"rgba(6,6,14,.97)",
              border:"1px solid rgba(155,121,248,.18)",
              borderRadius:16, padding:"10px 8px",
              backdropFilter:"blur(24px)", WebkitBackdropFilter:"blur(24px)",
              boxShadow:"0 20px 60px rgba(0,0,0,.6)",
            }}
          >
            {NAV.map((l) => (
              <button key={l} onClick={() => go(l)}
                style={{ display:"block", width:"100%", background:"none", border:"none", cursor:"pointer", color:C.text, fontSize:16, fontWeight:500, padding:"13px 18px", textAlign:"left", borderRadius:10, transition:"background .15s", fontFamily:"'Inter',sans-serif" }}
                onMouseEnter={(e) => { e.currentTarget.style.background="rgba(155,121,248,.1)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background="none"; }}>
                {l}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ════════════════════════════════════════════════════════════════════
   HERO SECTION
════════════════════════════════════════════════════════════════════ */
function Hero() {
  const [typed,    setTyped]    = useState("");
  const [roleIdx,  setRoleIdx]  = useState(0);
  const [deleting, setDeleting] = useState(false);

  /* Typing animation effect */
  useEffect(() => {
    const cur = ROLES[roleIdx];
    let t;
    if (!deleting) {
      t = typed.length < cur.length
        ? setTimeout(() => setTyped(cur.slice(0, typed.length + 1)), 80)
        : setTimeout(() => setDeleting(true), 2000);
    } else {
      t = typed.length > 0
        ? setTimeout(() => setTyped(typed.slice(0, -1)), 32)
        : setTimeout(() => { setDeleting(false); setRoleIdx((roleIdx + 1) % ROLES.length); }, 100);
    }
    return () => clearTimeout(t);
  }, [typed, deleting, roleIdx]);

  /* Floating tech icons (hidden on mobile via .hero-float class) */
  const floats = [
    { Icon: Code2,      color: C.purple, pos: { left:"5%",  top:"22%" } },
    { Icon: Globe,      color: C.blue,   pos: { right:"5%", top:"20%" } },
    { Icon: Smartphone, color: C.cyan,   pos: { left:"4%",  bottom:"24%" } },
    { Icon: Database,   color: C.green,  pos: { right:"4%", bottom:"22%" } },
  ];

  return (
    <div id="home" style={{ position:"relative", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden", padding:"110px 20px 70px" }}>

      {/* Background glow blobs */}
      <div style={{ position:"absolute", width:720, height:720, borderRadius:"50%", background:"radial-gradient(circle,rgba(155,121,248,.1) 0%,transparent 70%)", top:"-20%", left:"-20%", filter:"blur(60px)", animation:"pulse-glow 6s ease-in-out infinite" }} />
      <div style={{ position:"absolute", width:560, height:560, borderRadius:"50%", background:"radial-gradient(circle,rgba(79,142,247,.09) 0%,transparent 70%)", bottom:"-20%", right:"-14%", filter:"blur(60px)", animation:"pulse-glow 8s ease-in-out infinite 3s" }} />

      {/* Floating tech icon badges — className controls show/hide on mobile */}
      {floats.map(({ Icon, color, pos }, i) => (
        <motion.div key={i} className="hero-float"
          animate={{ y:[0,-13,0] }} transition={{ duration:3.5+i*.6, repeat:Infinity, delay:i*.5 }}
          style={{
            position:"absolute", ...pos,
            width:52, height:52,
            background:`${color}18`,
            border:`1px solid ${color}30`,
            borderRadius:15,
            display:"flex",           /* FIX: was missing — caused icons to not show */
            alignItems:"center", justifyContent:"center",
            backdropFilter:"blur(8px)",
          }}>
          <Icon size={24} color={color} />
        </motion.div>
      ))}

      {/* Main content */}
      <div style={{ textAlign:"center", zIndex:1, maxWidth:860, width:"100%" }}>

        {/* Available badge */}
       

        {/* Main heading — uses ME.name */}
        <motion.h1 initial={{ opacity:0, y:28 }} animate={{ opacity:1, y:0 }} transition={{ delay:.18 }}
          className="sg"
          style={{ fontSize:"clamp(38px,7.5vw,80px)", fontWeight:800, lineHeight:1.08, marginBottom:18, letterSpacing:"-0.02em" }}>
          <span style={{ color:C.text }}>Hi, I'm </span>
          <span style={GT}>{ME.name}</span>
          <br />
          <span style={{ color:C.text }}>I Build </span>
          <span style={{ background:"linear-gradient(130deg,#9b79f8,#4f8ef7)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
            Digital Solutions
          </span>
        </motion.h1>

        {/* Typing animation */}
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.35 }}
          style={{ height:44, display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginBottom:22 }}>
          <span style={{ color:C.muted, fontSize:18 }}>I'm a</span>
          <span className="sg" style={{ fontSize:18, fontWeight:700, color:"#93c5fd" }}>
            {typed}
            <motion.span animate={{ opacity:[1,0,1] }} transition={{ duration:.72, repeat:Infinity }} style={{ color:C.purple }}>|</motion.span>
          </span>
        </motion.div>

        {/* Tagline from ME object */}
        <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.45 }}
          style={{ color:C.muted, fontSize:16, maxWidth:580, margin:"0 auto 38px", lineHeight:1.8 }}>
          {ME.heroTagline}
        </motion.p>

        {/* CTA buttons */}
        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:.55 }}
          style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap", marginBottom:52 }}>
          <button onClick={() => navTo("contact")} style={{ background:"linear-gradient(135deg,#9b79f8,#4f8ef7)", border:"none", borderRadius:13, padding:"14px 36px", color:"#fff", fontSize:15, fontWeight:700, cursor:"pointer", boxShadow:"0 8px 32px rgba(155,121,248,.45)", display:"flex", alignItems:"center", gap:8, fontFamily:"'Space Grotesk',sans-serif" }}>
            <MessageCircle size={18} /> Hire Me
          </button>
          <button onClick={() => navTo("projects")} style={{ background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.13)", borderRadius:13, padding:"14px 36px", color:C.text, fontSize:15, fontWeight:600, cursor:"pointer", backdropFilter:"blur(10px)", display:"flex", alignItems:"center", gap:8, fontFamily:"'Space Grotesk',sans-serif" }}>
            View Projects <ArrowRight size={18} />
          </button>
        </motion.div>

        {/* Stats counters */}
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.68 }}
          style={{ display:"flex", gap:"clamp(20px,5vw,48px)", justifyContent:"center", flexWrap:"wrap", marginBottom:40 }}>
          {COUNTERS.map(({ value, suffix, label }) => (
            <div key={label} style={{ textAlign:"center", minWidth:70 }}>
              <div className="sg" style={{ fontSize:"clamp(26px,4vw,34px)", fontWeight:800, ...GT, lineHeight:1 }}>{value}{suffix}</div>
              <div style={{ color:C.muted, fontSize:11.5, marginTop:5, fontWeight:500 }}>{label}</div>
            </div>
          ))}
        </motion.div>

        {/* Social media icons — links from LINKS object */}
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.82 }}
          style={{ display:"flex", gap:9, justifyContent:"center" }}>
          {SOCIAL_DEFS.map(({ Icon, url, label }) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}
              style={{ ...glass({ width:44, height:44, borderRadius:11, display:"flex", alignItems:"center", justifyContent:"center", color:C.muted, textDecoration:"none", transition:"all .2s" }) }}
              onMouseEnter={(e) => { e.currentTarget.style.color="#c4b5fd"; e.currentTarget.style.borderColor="rgba(155,121,248,.4)"; e.currentTarget.style.background="rgba(155,121,248,.12)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color=C.muted; e.currentTarget.style.borderColor=C.border; e.currentTarget.style.background="rgba(255,255,255,.04)"; }}>
              <Icon size={17} />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div animate={{ y:[0,10,0] }} transition={{ duration:2, repeat:Infinity }}
        style={{ position:"absolute", bottom:30, left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:5, color:C.muted, fontSize:10 }}>
        <span style={{ letterSpacing:2 }}>SCROLL</span>
        <ChevronDown size={16} />
      </motion.div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   SKILL BAR — animated progress bar (used in About)
════════════════════════════════════════════════════════════════════ */
function SkillBar({ name, pct, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} style={{ marginBottom:18 }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:7 }}>
        <span style={{ fontSize:14, color:C.text, fontWeight:500 }}>{name}</span>
        <span style={{ fontSize:12.5, color:"#c4b5fd", fontWeight:700 }}>{pct}%</span>
      </div>
      <div style={{ background:"rgba(255,255,255,.07)", borderRadius:5, height:6, overflow:"hidden" }}>
        <motion.div
          initial={{ width:0 }} animate={inView ? { width:`${pct}%` } : {}} transition={{ duration:1.1, delay:index*.1, ease:"easeOut" }}
          style={{ height:"100%", background:"linear-gradient(90deg,#9b79f8,#4f8ef7,#22d3ee)", borderRadius:5 }}
        />
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   ABOUT SECTION
════════════════════════════════════════════════════════════════════ */
function About() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once:true, margin:"0px 0px -80px 0px" });

  const highlights = [
    { icon: Award,      text: "5+ Years Experience" },
    { icon: Users,      text: "30+ Happy Clients"   },
    { icon: TrendingUp, text: "50+ Projects Done"   },
    { icon: Shield,     text: "100% Satisfaction"   },
  ];

  return (
    <section id="about" className="sec" style={{ position:"relative", zIndex:1 }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <SectionTitle label="About Me" title="Crafting Digital Excellence" subtitle="Passionate developer building robust web and software solutions for businesses worldwide." />

        <div ref={ref} style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(310px,1fr))", gap:48, alignItems:"start" }}>

          {/* Left column — profile card + highlights */}
          <motion.div initial={{ opacity:0, x:-36 }} animate={inView?{opacity:1,x:0}:{}} transition={{ duration:.65 }}>
            <div style={{ ...glass({ borderRadius:22, padding:28, marginBottom:20 }) }}>
              <div style={{ display:"flex", gap:18, alignItems:"flex-start", marginBottom:18, flexWrap:"wrap" }}>
                <div style={{ width:76, height:76, borderRadius:20, background:"linear-gradient(135deg,#9b79f8,#4f8ef7)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, flexShrink:0, boxShadow:"0 8px 28px rgba(155,121,248,.35)" }}>👨‍💻</div>
                <div style={{ flex:1, minWidth:0 }}>
                  {/* Name and title pulled from ME object */}
                  <h3 className="sg" style={{ fontSize:22, fontWeight:800, color:C.text, marginBottom:4 }}>{ME.name}</h3>
                  <p style={{ color:"#c4b5fd", fontWeight:600, fontSize:13, marginBottom:6 }}>{ME.title}</p>
                  <div style={{ display:"flex", alignItems:"center", gap:5, color:C.muted, fontSize:12 }}>
                    <MapPin size={13} /><span>{ME.city}</span>
                  </div>
                </div>
              </div>
              {/* Bio paragraphs from ME object */}
              <p style={{ color:C.muted, lineHeight:1.82, fontSize:14, marginBottom:12 }}>{ME.bio1}</p>
              <p style={{ color:C.muted, lineHeight:1.82, fontSize:14 }}>{ME.bio2}</p>
            </div>

            {/* Stat highlights grid */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:11 }}>
              {highlights.map(({ icon:Icon, text }, i) => (
                <motion.div key={text} initial={{ opacity:0, y:14 }} animate={inView?{opacity:1,y:0}:{}} transition={{ delay:.22+i*.1 }}
                  style={{ ...glass({ borderRadius:13, padding:"14px 16px", display:"flex", alignItems:"center", gap:11 }) }}>
                  <div style={{ width:36, height:36, borderRadius:10, background:"rgba(155,121,248,.14)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <Icon size={17} color="#c4b5fd" />
                  </div>
                  <span style={{ fontSize:12.5, fontWeight:600, color:C.text }}>{text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right column — skills + tags + resume button */}
          <motion.div initial={{ opacity:0, x:36 }} animate={inView?{opacity:1,x:0}:{}} transition={{ duration:.65, delay:.15 }}>
            <h3 className="sg" style={{ fontSize:20, fontWeight:700, color:C.text, marginBottom:22 }}>Technical Skills</h3>

            {/* Skill bars from SKILLS array */}
            {SKILLS.map((s, i) => <SkillBar key={s.name} {...s} index={i} />)}

            {/* Tech tag pills from TECH_TAGS array */}
            <div style={{ ...glass({ borderRadius:16, padding:22, margin:"24px 0" }) }}>
              <h4 style={{ color:C.text, fontWeight:600, marginBottom:14, fontSize:14 }}>Technologies I Use</h4>
              <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
                {TECH_TAGS.map((t) => (
                  <span key={t} style={{ padding:"4px 12px", background:"rgba(155,121,248,.1)", border:"1px solid rgba(155,121,248,.22)", borderRadius:20, fontSize:11.5, fontWeight:600, color:"#c4b5fd" }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Resume download — URL from ME.resumeUrl */}
            <a href={ME.resumeUrl} download target="_blank" rel="noopener noreferrer"
              style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:9, padding:"14px", background:"linear-gradient(135deg,#9b79f8,#4f8ef7)", border:"none", borderRadius:12, color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", textDecoration:"none", boxShadow:"0 4px 22px rgba(155,121,248,.3)", fontFamily:"'Space Grotesk',sans-serif" }}>
              <Download size={17} /> Download Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════
   SERVICES SECTION
════════════════════════════════════════════════════════════════════ */
function ServiceCard({ icon:Icon, title, desc, color, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once:true, margin:"0px 0px -50px 0px" });
  const [hov, setHov] = useState(false);
  return (
    <motion.div ref={ref}
      initial={{ opacity:0, y:32 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:.5, delay:index*.07 }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ ...glass({ borderRadius:20, padding:"28px 26px", cursor:"default" }), transition:"all .3s ease",
        ...(hov ? { transform:"translateY(-8px)", borderColor:`${color}45`, boxShadow:`0 20px 52px ${color}18` } : {}) }}>
      <div style={{ width:54, height:54, background:`${color}15`, border:`1px solid ${color}30`, borderRadius:15, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:18, transition:"all .3s",
        ...(hov ? { background:`${color}28`, transform:"scale(1.1) rotate(-5deg)" } : {}) }}>
        <Icon size={26} color={color} />
      </div>
      <h3 className="sg" style={{ fontSize:16.5, fontWeight:700, color:C.text, marginBottom:9 }}>{title}</h3>
      <p style={{ color:C.muted, fontSize:13.5, lineHeight:1.74 }}>{desc}</p>
      {hov && <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} style={{ marginTop:14, display:"flex", alignItems:"center", gap:5, color, fontSize:12, fontWeight:700 }}>Get Started <ArrowRight size={13} /></motion.div>}
    </motion.div>
  );
}

function Services() {
  return (
    <section id="services" className="sec" style={{ position:"relative", zIndex:1, background:"rgba(155,121,248,.022)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <SectionTitle label="Services" title="What I Offer" subtitle="End-to-end digital solutions to help your business thrive online." />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:18 }}>
          {SERVICES.map((s, i) => <ServiceCard key={s.title} {...s} index={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════
   PROJECTS SECTION
════════════════════════════════════════════════════════════════════ */
function ProjectCard({ title, desc, tags, icon:Icon, color, live, github, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once:true, margin:"0px 0px -50px 0px" });
  const [hov, setHov] = useState(false);
  return (
    <motion.div ref={ref}
      initial={{ opacity:0, y:32 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:.5, delay:index*.09 }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ ...glass({ borderRadius:20, overflow:"hidden", cursor:"default" }), transition:"all .3s ease",
        ...(hov ? { transform:"translateY(-8px)", borderColor:`${color}40`, boxShadow:`0 20px 52px ${color}14` } : {}) }}>
      {/* Preview area */}
      <div style={{ height:172, background:`linear-gradient(135deg,${color}18 0%,rgba(6,6,14,.9) 100%)`, position:"relative", display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:`linear-gradient(${color}12 1px,transparent 1px),linear-gradient(90deg,${color}12 1px,transparent 1px)`, backgroundSize:"28px 28px" }} />
        <div style={{ width:72, height:72, background:`${color}1e`, borderRadius:18, display:"flex", alignItems:"center", justifyContent:"center", border:`1px solid ${color}38`, position:"relative" }}>
          <Icon size={34} color={color} />
        </div>
        {/* Hover overlay with Live Demo + GitHub buttons */}
        {hov && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}
            style={{ position:"absolute", inset:0, background:"rgba(0,0,0,.72)", display:"flex", alignItems:"center", justifyContent:"center", gap:10, backdropFilter:"blur(4px)" }}>
            <a href={live} target="_blank" rel="noopener noreferrer"
              style={{ padding:"9px 18px", background:color, borderRadius:9, color:"#fff", fontSize:12, fontWeight:700, textDecoration:"none", display:"flex", alignItems:"center", gap:5 }}>
              <ExternalLink size={13}/> Live Demo
            </a>
           
          </motion.div>
        )}
      </div>
      {/* Card body */}
      <div style={{ padding:"20px 22px" }}>
        <h3 className="sg" style={{ fontSize:16.5, fontWeight:700, color:C.text, marginBottom:7 }}>{title}</h3>
        <p style={{ color:C.muted, fontSize:13.5, lineHeight:1.72, marginBottom:13 }}>{desc}</p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
          {tags.map((t) => <span key={t} style={{ padding:"3px 10px", background:`${color}12`, border:`1px solid ${color}22`, borderRadius:6, fontSize:11, fontWeight:600, color }}>{t}</span>)}
        </div>
      </div>
    </motion.div>
  );
}

function Projects() {
  return (
    <section id="projects" className="sec" style={{ position:"relative", zIndex:1 }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <SectionTitle label="Portfolio" title="Recent Projects" subtitle="A selection of my best work across web, software, and mobile development." />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))", gap:20 }}>
          {PROJECTS.map((p, i) => <ProjectCard key={p.title} {...p} index={i} />)}
        </div>
        <div style={{ textAlign:"center", marginTop:44 }}>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer"
            style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"12px 28px", ...glass({ borderRadius:11, color:C.text, fontSize:14, fontWeight:600, textDecoration:"none", transition:"all .2s" }) }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor="rgba(155,121,248,.35)"; e.currentTarget.style.background="rgba(155,121,248,.08)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor=C.border; e.currentTarget.style.background="rgba(255,255,255,.04)"; }}>
            View All on GitHub <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════
   PRODUCTS / PRICING SECTION
════════════════════════════════════════════════════════════════════ */
function ProductCard({ name, price, period, desc, color, popular, features, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once:true, margin:"0px 0px -50px 0px" });
  const [hov, setHov] = useState(false);
  return (
    <motion.div ref={ref}
      initial={{ opacity:0, y:32 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:.5, delay:index*.13 }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ ...glass({ borderRadius:22, position:"relative" }),
        paddingTop: popular ? 44 : 28, paddingLeft:28, paddingRight:28, paddingBottom:28,
        transition:"all .3s ease",
        ...(popular ? { border:`1px solid ${color}40`, boxShadow:`0 0 40px ${color}12` } : {}),
        ...(hov ? { transform:"translateY(-8px)", borderColor:`${color}55`, boxShadow:`0 24px 58px ${color}20` } : {}) }}>
      {/* Popular badge — shown as top banner strip */}
      {popular && (
        <div style={{ position:"absolute", top:0, left:0, right:0, background:`linear-gradient(135deg,${color},#4f8ef7)`, borderRadius:"22px 22px 0 0", padding:"9px 0", textAlign:"center", fontSize:11, fontWeight:800, color:"#fff", letterSpacing:1.5, fontFamily:"'Space Grotesk',sans-serif" }}>
          ⭐ MOST POPULAR
        </div>
      )}
      <h3 className="sg" style={{ fontSize:22, fontWeight:800, color:C.text, marginBottom:3 }}>{name}</h3>
      <p style={{ color:C.muted, fontSize:13, marginBottom:18 }}>{desc}</p>
      <div style={{ marginBottom:22 }}>
        <span className="sg" style={{ fontSize:38, fontWeight:800, color }}>{price}</span>
        <span style={{ color:C.muted, fontSize:12.5, marginLeft:5 }}>/ {period}</span>
      </div>
      <ul style={{ listStyle:"none", padding:0, marginBottom:26 }}>
        {features.map((f) => (
          <li key={f} style={{ display:"flex", alignItems:"center", gap:9, padding:"7px 0", borderBottom:"1px solid rgba(255,255,255,.04)", color:C.muted, fontSize:13.5 }}>
            <Check size={15} color={color} strokeWidth={2.5} style={{ flexShrink:0 }} />{f}
          </li>
        ))}
      </ul>
      <button onClick={() => navTo("contact")}
        style={{ width:"100%", padding:"13px", background:popular?`linear-gradient(135deg,${color},#4f8ef7)`:"rgba(255,255,255,.06)", border:popular?"none":`1px solid ${color}30`, borderRadius:11, color:popular?"#fff":color, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif", transition:"opacity .2s" }}
        onMouseEnter={(e) => { e.currentTarget.style.opacity=".85"; }}
        onMouseLeave={(e) => { e.currentTarget.style.opacity="1"; }}>
        Get Started
      </button>
    </motion.div>
  );
}

function Products() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once:true });
  return (
    <section id="products" className="sec" style={{ position:"relative", zIndex:1, background:"rgba(79,142,247,.02)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <SectionTitle label="Software Products" title="Ready-Made Solutions" subtitle="Premium software products for businesses. Buy once, use forever — no subscriptions." />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))", gap:22 }}>
          {PRODUCTS.map((p, i) => <ProductCard key={p.name} {...p} index={i} />)}
        </div>
        <motion.div ref={ref} initial={{ opacity:0, y:22 }} animate={inView?{opacity:1,y:0}:{}}
          style={{ ...glass({ borderRadius:20, padding:"28px 32px", marginTop:38, display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", gap:18 }), background:"linear-gradient(135deg,rgba(155,121,248,.1),rgba(79,142,247,.1))" }}>
          <div>
            <h4 className="sg" style={{ fontSize:20, fontWeight:700, color:C.text, marginBottom:5 }}>Need a custom solution?</h4>
            <p style={{ color:C.muted, fontSize:14 }}>I build custom software tailored to your exact requirements.</p>
          </div>
          <button onClick={() => navTo("contact")} style={{ background:"linear-gradient(135deg,#9b79f8,#4f8ef7)", border:"none", borderRadius:12, padding:"13px 26px", color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", flexShrink:0, fontFamily:"'Space Grotesk',sans-serif" }}>
            Get Custom Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════
   TESTIMONIALS SECTION
════════════════════════════════════════════════════════════════════ */
function Testimonials() {
  const [active, setActive] = useState(0);
  const ref    = useRef(null);
  const inView = useInView(ref, { once:true });
  useEffect(() => {
    const iv = setInterval(() => setActive((p) => (p+1) % TESTIMONIALS.length), 4500);
    return () => clearInterval(iv);
  }, []);
  return (
    <section id="testimonials" className="sec" style={{ position:"relative", zIndex:1 }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <SectionTitle label="Testimonials" title="What Clients Say" subtitle="Don't just take my word for it — here's what my clients have to say." />

        {/* Animated featured review card */}
        <div style={{ maxWidth:760, margin:"0 auto 36px" }}>
          <AnimatePresence mode="wait">
            <motion.div key={active}
              initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }} transition={{ duration:.34 }}
              style={{ ...glass({ borderRadius:22, padding:"38px 36px", textAlign:"center" }) }}>
              <div style={{ display:"flex", justifyContent:"center", gap:3, marginBottom:18 }}>
                {Array.from({ length: TESTIMONIALS[active].rating }).map((_, i) => <Star key={i} size={18} fill="#fbbf24" color="#fbbf24" />)}
              </div>
              <p style={{ fontSize:16.5, color:C.text, lineHeight:1.85, marginBottom:26, fontStyle:"italic" }}>"{TESTIMONIALS[active].text}"</p>
              <div className="sg" style={{ fontWeight:700, color:C.text, fontSize:15 }}>{TESTIMONIALS[active].name}</div>
              <div style={{ color:"#c4b5fd", fontSize:12.5, marginTop:3 }}>{TESTIMONIALS[active].role}</div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot navigation */}
        <div style={{ display:"flex", justifyContent:"center", gap:7, marginBottom:32 }}>
          {TESTIMONIALS.map((_, i) => (
            <button key={i} onClick={() => setActive(i)}
              style={{ width:i===active?22:7, height:7, borderRadius:4, background:i===active?C.purple:"rgba(255,255,255,.2)", border:"none", cursor:"pointer", padding:0, transition:"all .3s" }} />
          ))}
        </div>

        {/* Client card row */}
        <div ref={ref} style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(175px,1fr))", gap:12 }}>
          {TESTIMONIALS.map(({ name, role, rating }, i) => (
            <motion.button key={name} onClick={() => setActive(i)}
              initial={{ opacity:0 }} animate={inView?{opacity:1}:{}} transition={{ delay:i*.08 }}
              style={{ ...glass({ padding:"15px 17px", borderRadius:13, cursor:"pointer", textAlign:"left", transition:"all .2s" }),
                border: i===active ? "1px solid rgba(155,121,248,.4)" : `1px solid ${C.border}`,
                background: i===active ? "rgba(155,121,248,.1)" : "rgba(255,255,255,.03)" }}>
              <div style={{ fontWeight:600, fontSize:13, color:C.text, marginBottom:2 }}>{name}</div>
              <div style={{ color:C.muted, fontSize:11.5, marginBottom:7 }}>{role}</div>
              <div style={{ display:"flex", gap:2 }}>
                {Array.from({ length: rating }).map((_, j) => <Star key={j} size={9} fill="#fbbf24" color="#fbbf24" />)}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════
   CONTACT SECTION
════════════════════════════════════════════════════════════════════ */
function Contact() {
  const [form, setForm] = useState({ name:"", email:"", project:"", message:"" });
  const [sent, setSent] = useState(false);
  const ref    = useRef(null);
  const inView = useInView(ref, { once:true });

  const handleSubmit = (e) => {
    e.preventDefault();
    /* ── To connect a real backend, replace this block ──
       e.g. fetch('/api/contact', { method:'POST', body: JSON.stringify(form) })
       For now it just shows a success state for 3.5 s                     */
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ name:"", email:"", project:"", message:"" }); }, 3500);
  };

  /* Contact info pulled from ME object */
  const INFO = [
    { Icon:Mail,   label:"Email",            val:ME.email, href:`mailto:${ME.email}` },
    { Icon:Phone,  label:"Phone / WhatsApp", val:ME.phone, href:`tel:${ME.whatsapp}` },
    { Icon:MapPin, label:"Location",         val:ME.city,  href:"#" },
  ];

  return (
    <section id="contact" className="sec" style={{ position:"relative", zIndex:1, background:"rgba(155,121,248,.02)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <SectionTitle label="Contact" title="Let's Work Together" subtitle="Have a project in mind? I respond within 24 hours." />

        {/* CTA banner */}
        <motion.div ref={ref} initial={{ opacity:0, y:24 }} animate={inView?{opacity:1,y:0}:{}}
          style={{ borderRadius:20, padding:"34px 40px", background:"linear-gradient(135deg,rgba(155,121,248,.15),rgba(79,142,247,.15))", border:"1px solid rgba(155,121,248,.25)", textAlign:"center", marginBottom:52 }}>
          <h3 className="sg" style={{ fontSize:25, fontWeight:800, color:C.text, marginBottom:9 }}>Ready to Start Your Project?</h3>
          <p style={{ color:C.muted, marginBottom:26, fontSize:15 }}>Available for freelance projects. Let's discuss your requirements.</p>
          <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            {/* WhatsApp button — number from ME.whatsapp */}
            <a href={`https://wa.me/${ME.whatsapp}?text=Hi%20${encodeURIComponent(ME.name)}%2C%20I%20need%20a%20website`}
              target="_blank" rel="noopener noreferrer"
              style={{ display:"flex", alignItems:"center", gap:7, padding:"12px 26px", background:"#22c55e", borderRadius:10, color:"#fff", fontSize:14, fontWeight:700, textDecoration:"none", fontFamily:"'Space Grotesk',sans-serif" }}>
              <MessageCircle size={16} /> WhatsApp Me
            </a>
            {/* Email button — address from ME.email */}
            <a href={`mailto:${ME.email}`}
              style={{ display:"flex", alignItems:"center", gap:7, padding:"12px 26px", background:"rgba(255,255,255,.07)", border:"1px solid rgba(255,255,255,.13)", borderRadius:10, color:C.text, fontSize:14, fontWeight:700, textDecoration:"none", fontFamily:"'Space Grotesk',sans-serif" }}>
              <Mail size={16} /> Send Email
            </a>
          </div>
        </motion.div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:36 }}>

          {/* Contact info column */}
          <div>
            <h3 className="sg" style={{ fontSize:20, fontWeight:700, color:C.text, marginBottom:20 }}>Get In Touch</h3>
            {INFO.map(({ Icon, label, val, href }, i) => (
              <motion.a key={label} href={href}
                initial={{ opacity:0, x:-16 }} animate={inView?{opacity:1,x:0}:{}} transition={{ delay:i*.1 }}
                style={{ display:"flex", alignItems:"center", gap:13, padding:17, marginBottom:10, ...glass({ borderRadius:13, textDecoration:"none", transition:"all .2s" }) }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor="rgba(155,121,248,.35)"; e.currentTarget.style.background="rgba(155,121,248,.08)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor=C.border; e.currentTarget.style.background="rgba(255,255,255,.04)"; }}>
                <div style={{ width:42, height:42, borderRadius:11, background:"rgba(155,121,248,.13)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <Icon size={18} color="#c4b5fd" />
                </div>
                <div>
                  <div style={{ fontSize:11, color:C.muted, marginBottom:2, fontWeight:500 }}>{label}</div>
                  <div style={{ color:C.text, fontWeight:600, fontSize:13.5 }}>{val}</div>
                </div>
              </motion.a>
            ))}

            {/* Social icons — linked from SOCIAL_DEFS */}
            <div style={{ marginTop:22 }}>
              <div className="sg" style={{ color:C.muted, fontSize:11, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:11 }}>Follow Me</div>
              <div style={{ display:"flex", gap:9 }}>
                {SOCIAL_DEFS.map(({ Icon, url, label }) => (
                  <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}
                    style={{ width:42, height:42, ...glass({ borderRadius:11, display:"flex", alignItems:"center", justifyContent:"center", color:C.muted, textDecoration:"none", transition:"all .2s" }) }}
                    onMouseEnter={(e) => { e.currentTarget.style.color="#c4b5fd"; e.currentTarget.style.borderColor="rgba(155,121,248,.35)"; e.currentTarget.style.background="rgba(155,121,248,.1)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color=C.muted; e.currentTarget.style.borderColor=C.border; e.currentTarget.style.background="rgba(255,255,255,.04)"; }}>
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div style={{ ...glass({ borderRadius:20, padding:30 }) }}>
            <h3 className="sg" style={{ fontSize:19, fontWeight:700, color:C.text, marginBottom:22 }}>Send a Message</h3>

            {sent ? (
              <motion.div initial={{ opacity:0, scale:.9 }} animate={{ opacity:1, scale:1 }}
                style={{ textAlign:"center", padding:"40px 20px" }}>
                <div style={{ fontSize:52, marginBottom:14 }}>✅</div>
                <h4 className="sg" style={{ color:"#34d399", fontSize:19, fontWeight:700, marginBottom:7 }}>Message Sent!</h4>
                <p style={{ color:C.muted, fontSize:14 }}>I'll get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:14 }}>
                <div>
                  <label style={{ display:"block", fontSize:12, color:C.muted, marginBottom:6, fontWeight:600 }}>Your Name</label>
                  <input type="text" placeholder="John Doe" value={form.name} required onChange={(e) => setForm({...form, name:e.target.value})} />
                </div>
                <div>
                  <label style={{ display:"block", fontSize:12, color:C.muted, marginBottom:6, fontWeight:600 }}>Email Address</label>
                  <input type="email" placeholder="john@example.com" value={form.email} required onChange={(e) => setForm({...form, email:e.target.value})} />
                </div>
                <div>
                  <label style={{ display:"block", fontSize:12, color:C.muted, marginBottom:6, fontWeight:600 }}>Project Type</label>
                  <input type="text" placeholder="e.g. Website, Billing Software…" value={form.project} onChange={(e) => setForm({...form, project:e.target.value})} />
                </div>
                <div>
                  <label style={{ display:"block", fontSize:12, color:C.muted, marginBottom:6, fontWeight:600 }}>Message</label>
                  <textarea placeholder="Tell me about your project…" value={form.message} required rows={4} style={{ resize:"vertical" }} onChange={(e) => setForm({...form, message:e.target.value})} />
                </div>
                <button type="submit"
                  style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8, padding:"13px", background:"linear-gradient(135deg,#9b79f8,#4f8ef7)", border:"none", borderRadius:11, color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif", width:"100%", boxSizing:"border-box" }}>
                  <Mail size={16} /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════
   FOOTER
════════════════════════════════════════════════════════════════════ */
function Footer() {
  const year = new Date().getFullYear();
  const cols = {
    Services:      ["Web Development","Software Dev","Billing Systems","Mobile Apps","UI/UX Design"],
    "Quick Links": ["Home","About","Projects","Products","Contact"],
  };
  return (
    <footer style={{ position:"relative", zIndex:1, borderTop:"1px solid rgba(255,255,255,.06)", background:"rgba(0,0,0,.28)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"56px 20px 26px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:32, marginBottom:44 }}>

          {/* Brand column */}
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:13 }}>
              <div style={{ width:34, height:34, background:"linear-gradient(135deg,#9b79f8,#4f8ef7)", borderRadius:9, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Code2 size={18} color="#fff" />
              </div>
              <span className="sg" style={{ fontSize:18, fontWeight:800, ...GT }}>{ME.brandName}</span>
            </div>
            <p style={{ color:C.muted, fontSize:13.5, lineHeight:1.74, marginBottom:18 }}>
              Premium web & software development. Building digital solutions that drive real business growth.
            </p>
            {/* Social icons in footer */}
            <div style={{ display:"flex", gap:7 }}>
              {SOCIAL_DEFS.map(({ Icon, url, label }) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}
                  style={{ width:34, height:34, ...glass({ borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", color:C.muted, textDecoration:"none", transition:"all .2s" }) }}
                  onMouseEnter={(e) => { e.currentTarget.style.color="#c4b5fd"; e.currentTarget.style.borderColor="rgba(155,121,248,.35)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color=C.muted; e.currentTarget.style.borderColor=C.border; }}>
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(cols).map(([title, links]) => (
            <div key={title}>
              <h4 className="sg" style={{ fontSize:13.5, fontWeight:700, color:C.text, marginBottom:14 }}>{title}</h4>
              <ul style={{ listStyle:"none", padding:0 }}>
                {links.map((l) => (
                  <li key={l} style={{ marginBottom:9 }}>
                    <a href="#" onClick={(e) => { e.preventDefault(); navTo(l.toLowerCase().replace(/ /g,"")); }}
                      style={{ color:C.muted, textDecoration:"none", fontSize:13.5, transition:"color .2s" }}
                      onMouseEnter={(e) => { e.currentTarget.style.color="#c4b5fd"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color=C.muted; }}>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div>
            <h4 className="sg" style={{ fontSize:13.5, fontWeight:700, color:C.text, marginBottom:14 }}>Contact</h4>
            <a href={`mailto:${ME.email}`} style={{ display:"block", color:C.muted, textDecoration:"none", fontSize:13.5, marginBottom:8, transition:"color .2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.color="#c4b5fd"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color=C.muted; }}>
              {ME.email}
            </a>
            <a href={`tel:${ME.whatsapp}`} style={{ display:"block", color:C.muted, textDecoration:"none", fontSize:13.5, marginBottom:8, transition:"color .2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.color="#c4b5fd"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color=C.muted; }}>
              {ME.phone}
            </a>
            <span style={{ color:C.muted, fontSize:13.5 }}>{ME.city}</span>
          </div>
        </div>

        <div style={{ borderTop:"1px solid rgba(255,255,255,.06)", paddingTop:22, display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", gap:10 }}>
          <p style={{ color:C.muted, fontSize:13 }}>© {year} {ME.brandName}. All rights reserved. Made with ❤️ in India</p>
          <p style={{ color:C.muted, fontSize:13 }}>Designed & Built by <span style={{ color:"#c4b5fd", fontWeight:600 }}>{ME.name}</span></p>
        </div>
      </div>
    </footer>
  );
}

/* ════════════════════════════════════════════════════════════════════
   BACK TO TOP BUTTON
════════════════════════════════════════════════════════════════════ */
function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity:0, scale:.5 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0, scale:.5 }}
          onClick={() => window.scrollTo({ top:0, behavior:"smooth" })}
          style={{ position:"fixed", bottom:28, right:28, zIndex:100, width:48, height:48, background:"linear-gradient(135deg,#9b79f8,#4f8ef7)", border:"none", borderRadius:13, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", boxShadow:"0 4px 24px rgba(155,121,248,.45)" }}>
          <ChevronUp size={22} color="#fff" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ════════════════════════════════════════════════════════════════════
   APP ROOT
════════════════════════════════════════════════════════════════════ */
export default function App() {
  const [booted, setBooted] = useState(false);
  return (
    <div style={{ background:C.bg, color:C.text, minHeight:"100vh", position:"relative", overflowX:"hidden" }}>
      <GlobalCSS />
      <AnimatePresence>
        {!booted && <BootAnimation key="boot" onComplete={() => setBooted(true)} />}
      </AnimatePresence>
      {booted && (
        <>
          <ScrollBar />
          <Cursor />
          <Particles />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Services />
            <Projects />
            <Products />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
        </>
      )}
    </div>
  );
}
