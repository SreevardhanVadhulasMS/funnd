import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../ThemeContext";
import "./Home.css";

/* ─── SVG ICONS ─────────────────────────────────────── */
const IconUpload = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
);
const IconBrain = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/>
    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>
    <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>
    <path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/>
    <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/>
    <path d="M3.477 10.896a4 4 0 0 1 .585-.396"/>
    <path d="M19.938 10.5a4 4 0 0 1 .585.396"/>
    <path d="M6 18a4 4 0 0 1-1.967-.516"/>
    <path d="M19.967 17.484A4 4 0 0 1 18 18"/>
  </svg>
);
const IconTarget = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
  </svg>
);
const IconTrendUp = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
    <polyline points="16 7 22 7 22 13"/>
  </svg>
);
const IconFilter = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
  </svg>
);
const IconBolt = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const IconPlay = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3"/>
  </svg>
);
const IconArrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);
const IconBarChart = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6"  y1="20" x2="6"  y2="14"/>
  </svg>
);
const IconUsers = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const IconDollar = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);
const IconPercent = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="5" x2="5" y2="19"/>
    <circle cx="6.5" cy="6.5" r="2.5"/>
    <circle cx="17.5" cy="17.5" r="2.5"/>
  </svg>
);

/* ─── DATA ───────────────────────────────────────────── */
const NAV_LINKS = ["Platform", "For Founders", "For Investors", "Pricing", "Blog"];

const STATS = [
  { num: "12K+",   label: "Startups Analyzed",  Icon: IconBarChart },
  { num: "94%",    label: "Match Accuracy",      Icon: IconPercent  },
  { num: "3,800+", label: "Active Investors",    Icon: IconUsers    },
  { num: "$2.4B",  label: "Capital Facilitated", Icon: IconDollar   },
];

const STEPS = [
  { n:"01", Icon: IconUpload, title:"Upload Your Pitch",  desc:"Submit your deck, financials, and traction data. FundIQ's AI parses every signal — from market size to team composition." },
  { n:"02", Icon: IconBrain,  title:"AI Viability Score", desc:"Receive an investor acceptance probability score with detailed reasoning. Understand your fundability before your first meeting." },
  { n:"03", Icon: IconTarget, title:"Precision Matches",  desc:"Get ranked investor matches with compatibility scores and clear rationale aligned to stage, sector, check size, and thesis." },
];

const MATCHES = [
  { Icon: IconBolt,    name:"Sequoia Capital",     stage:"Series A–C",      pct:"94%" },
  { Icon: IconTrendUp, name:"Y Combinator",        stage:"Pre-seed / Seed", pct:"87%" },
  { Icon: IconFilter,  name:"Andreessen Horowitz", stage:"Growth / Late",   pct:"81%" },
];

const FEATURES = [
  { title:"Startup Viability Predictor",   desc:"Evaluate fundability using traction signals, market timing, and live industry trends. Get strategic adjustments before your first outreach." },
  { title:"Investor Thesis Matching",      desc:"Every investor is mapped by sector, stage, check size, and risk profile. Your match is never random — it's reasoned." },
  { title:"Real-Time Market Intelligence", desc:"Live industry signals feed the model continuously. Your viability score updates as the market moves." },
];

const TICKER = [
  "AI-Powered Matching", "Viability Score", "Sure Shot Mode",
  "Deal Flow Intelligence", "Investor Thesis Filter", "Pitch Analytics",
  "Real-Time Trends", "Precision Connections",
];

const FOOTER_LINKS = ["Platform", "Founders", "Investors", "Pricing", "Blog", "Privacy"];

/* ─── COMPONENT ──────────────────────────────────────── */
export default function Home() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const tickerLoop = [...TICKER, ...TICKER];

  return (
    <>
      <div className="grid-bg" aria-hidden="true" />
      <span className="cross cross-tl" aria-hidden="true">+</span>
      <span className="cross cross-tr" aria-hidden="true">+</span>

      {/* ══ NAVBAR ══════════════════════════════════════ */}
      <nav className="nav" style={{ borderBottomColor: scrolled ? "var(--border-hi)" : "var(--border)" }}>
        <a href="/" className="nav-logo">
          <div className="logo-tri" aria-hidden="true" />
          FundIQ
        </a>

        <ul className="nav-links">
          {NAV_LINKS.map(l => <li key={l}>{l}</li>)}
        </ul>

        <div className="nav-right">
          <button
            className="theme-toggle"
            onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark"
              ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
              : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            }
          </button>
          {/* Investor Sign In → /investor-login */}
          <button className="btn-outline" onClick={() => navigate("/investor-login")}>
            Investor Sign In
          </button>
          {/* Startup Sign In → /startup-login */}
          <button className="btn-fill" onClick={() => navigate("/startup-login")}>
            Startup Sign In
          </button>
        </div>
      </nav>

      {/* ══ HERO ════════════════════════════════════════ */}
      <section className="hero">
        <div className="hero-rainbow" aria-hidden="true" />
        <div className="hero-content">
          <h1 className="hero-title">
            Raise Smarter.<br />Invest Sharper.
          </h1>
          <p className="hero-sub">
            FundIQ provides the AI intelligence and data infrastructure
            to find, match, and close the right funding — faster.
          </p>
          <div className="hero-ctas">
            {/* Startup CTA */}
            <button className="cta-white" onClick={() => navigate("/startup-login")}>
              <IconPlay />
              Start Raising
            </button>
            {/* Investor CTA */}
            <button className="cta-dark" onClick={() => navigate("/investor-login")}>
              I'm an Investor
            </button>
          </div>
        </div>
      </section>

      {/* ══ TICKER ══════════════════════════════════════ */}
      <div className="ticker-wrap" aria-hidden="true">
        <div className="ticker-track">
          {tickerLoop.map((item, i) => (
            <span className="tick-item" key={i}>
              <span className="tick-dot" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ══ STATS ═══════════════════════════════════════ */}
      <div className="stats-row">
        {STATS.map(({ num, label }) => (
          <div className="stat-cell" key={label}>
            <div className="stat-num">{num}</div>
            <div className="stat-lbl">{label}</div>
          </div>
        ))}
      </div>

      {/* ══ HOW IT WORKS ════════════════════════════════ */}
      <div className="section">
        <div className="eyebrow">How It Works</div>
        <h2 className="section-h">Intelligence in three steps.</h2>
        <p className="section-p">
          From pitch upload to investor match — FundIQ handles the analysis
          so you can focus on building.
        </p>
        <div className="steps-grid">
          {STEPS.map(({ n, Icon, title, desc }) => (
            <div className="step-card" key={n}>
              <div className="step-n">STEP {n}</div>
              <div className="step-icon"><Icon /></div>
              <div className="step-title">{title}</div>
              <p className="step-desc">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ══ FEATURES ════════════════════════════════════ */}
      <div className="section" style={{ paddingTop: 0 }}>
        <div className="features-layout">
          <div className="ui-card">
            <div className="score-row">
              <div className="score-ring">
                <div className="score-center">
                  <span className="score-n">82</span>
                  <span className="score-lbl2">SCORE</span>
                </div>
              </div>
              <div>
                <div className="score-name">NovaSynth AI</div>
                <div className="score-sub">Series A · Deep Tech</div>
                <span className="pill">High Fundability</span>
              </div>
            </div>
            <div className="match-list">
              {MATCHES.map(({ Icon, name, stage, pct }, i) => (
                <div className="match-row" key={i}>
                  <div className="match-left">
                    <div className="match-ava"><Icon /></div>
                    <div>
                      <div className="match-name">{name}</div>
                      <div className="match-stage">{stage}</div>
                    </div>
                  </div>
                  <div className="match-pct">{pct}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="feat-list">
            <div className="eyebrow">Platform Features</div>
            <h2 className="section-h" style={{ marginBottom: 32 }}>
              Built for both sides<br />of the table.
            </h2>
            {FEATURES.map(f => (
              <div className="feat-item" key={f.title}>
                <div className="feat-bar" />
                <div>
                  <div className="feat-title">{f.title}</div>
                  <div className="feat-desc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ MODES ═══════════════════════════════════════ */}
      <div className="modes-section">
        <div className="modes-inner">
          <div className="eyebrow">Discovery Modes</div>
          <h2 className="section-h">Two ways to find your match.</h2>
          <p className="section-p">
            Browse the full ecosystem or let the AI cut straight to
            your top three — FundIQ has a mode for every workflow.
          </p>
          <div className="modes-grid">
            <div className="mode-card" onClick={() => navigate("/startup-login")}>
              <div className="mode-badge"><IconFilter /> EXPLORE MODE</div>
              <div className="mode-title">Browse the Ecosystem</div>
              <p className="mode-desc">A professional directory of investors and startups. Filter by sector, stage, geography, check size, and thesis alignment. Build a curated list on your terms.</p>
              <div className="mode-tags">
                {["Smart Filters","Directory View","Save Lists","Thesis Scan"].map(t => (
                  <span className="mode-tag" key={t}>{t}</span>
                ))}
              </div>
              <div className="mode-arrow"><IconArrow /></div>
            </div>
            <div className="mode-card" onClick={() => navigate("/startup-login")}>
              <div className="mode-badge"><IconBolt /> SURE SHOT MODE</div>
              <div className="mode-title">Your Top 3 Matches</div>
              <p className="mode-desc">Skip the noise. FundIQ's compatibility engine surfaces your 3 highest-confidence matches with clear reasoning for every pairing — built for founders and investors who trust data.</p>
              <div className="mode-tags">
                {["AI-Ranked","Confidence Scores","Clear Rationale","Instant Action"].map(t => (
                  <span className="mode-tag" key={t}>{t}</span>
                ))}
              </div>
              <div className="mode-arrow"><IconArrow /></div>
            </div>
          </div>
        </div>
      </div>

      {/* ══ CTA ═════════════════════════════════════════ */}
      <div className="cta-section">
        <h2 className="cta-title">Stop guessing.<br />Start funding.</h2>
        <p className="cta-sub">
          Join the intelligence layer reshaping how startups and capital find each other.
        </p>
        <div className="cta-row">
          <button className="cta-white" onClick={() => navigate("/startup-login")}>
            <IconPlay />Start Raising
          </button>
          <button className="cta-dark" onClick={() => navigate("/investor-login")}>
            I'm an Investor
          </button>
        </div>
      </div>

      {/* ══ FOOTER ══════════════════════════════════════ */}
      <footer className="footer-wrap">
        <div className="footer">
          <div>
            <div className="footer-brand">FundIQ</div>
            <div className="footer-tagline">Raise Smarter. Invest Sharper.</div>
          </div>
          <nav className="footer-links">
            {FOOTER_LINKS.map(l => <a href="#" key={l}>{l}</a>)}
          </nav>
          <div className="footer-copy">© 2025 FundIQ · MERN · AI/ML</div>
        </div>
      </footer>
    </>
  );
}