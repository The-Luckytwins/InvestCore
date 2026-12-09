import Link from "next/link";
import { ArrowDownRight, ArrowRight, BarChart3, BookOpen, Check, ChevronRight, Compass, Globe2, Layers3, Menu, ShieldCheck, TrendingUp } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

const themes = [
  { name: "Global equities", detail: "Businesses shaping the next decade", tag: "Equities", icon: Globe2, change: "Long-term growth" },
  { name: "Fixed income", detail: "Understand income and interest-rate risk", tag: "Bonds", icon: Layers3, change: "Income & stability" },
  { name: "Real assets", detail: "Explore infrastructure and tangible value", tag: "Alternatives", icon: Compass, change: "Portfolio balance" }
];

const insights = [
  { category: "Market perspective", date: "6 min read", title: "A more useful way to think about market volatility", excerpt: "Separate short-term noise from the factors that can shape long-term outcomes." },
  { category: "Investing basics", date: "8 min read", title: "Diversification is more than owning more assets", excerpt: "Understand how different exposures can behave across changing market conditions." },
  { category: "Long-term thinking", date: "5 min read", title: "Why time horizon belongs in every investment conversation", excerpt: "A practical framework for connecting goals, risk and the time available to you." }
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label">{children}</p>;
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> A considered approach to investing</div>
              <h1>Build wealth with <em>clarity.</em></h1>
              <p className="hero-description">A clearer view of the markets, thoughtful research and practical insight to help you make more informed investment decisions.</p>
              <div className="hero-actions">
                <Link className="button button-primary" href="#approach">Explore our approach <ArrowRight size={16} /></Link>
                <Link className="text-link" href="#insights">Read market insights <ChevronRight size={16} /></Link>
              </div>
              <div className="hero-note"><ShieldCheck size={16} /> Independent thinking. Long-term perspective.</div>
            </div>
            <div className="market-panel" aria-label="Illustrative market overview">
              <div className="panel-top">
                <div><span className="panel-kicker">Market perspective</span><h2>Staying focused on the long term</h2></div>
                <span className="live-indicator"><span /> Overview</span>
              </div>
              <div className="chart-heading"><span>Illustrative portfolio trend</span><span className="chart-period">5Y view</span></div>
              <div className="chart-wrap">
                <div className="chart-y-labels"><span>140</span><span>120</span><span>100</span><span>80</span></div>
                <svg viewBox="0 0 520 210" role="img" aria-label="Illustrative upward-trending line chart" className="chart">
                  <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#477b69" stopOpacity=".18"/><stop offset="100%" stopColor="#477b69" stopOpacity="0"/></linearGradient></defs>
                  {[20, 70, 120, 170].map(y => <line key={y} x1="0" x2="520" y1={y} y2={y} stroke="#e7ebe6" strokeDasharray="3 5" />)}
                  <path d="M0 165 C28 150 35 158 62 143 S105 150 130 126 S172 134 198 112 S235 125 260 95 S300 111 326 82 S360 91 389 65 S430 77 455 47 S490 51 520 24 L520 190 L0 190Z" fill="url(#chartFill)"/>
                  <path d="M0 165 C28 150 35 158 62 143 S105 150 130 126 S172 134 198 112 S235 125 260 95 S300 111 326 82 S360 91 389 65 S430 77 455 47 S490 51 520 24" fill="none" stroke="#477b69" strokeWidth="3" strokeLinecap="round"/>
                  <circle cx="520" cy="24" r="5" fill="#477b69" stroke="#fff" strokeWidth="3"/>
                </svg>
              </div>
              <div className="chart-x-labels"><span>2021</span><span>2022</span><span>2023</span><span>2024</span><span>2025</span><span>2026</span></div>
              <div className="panel-foot"><span><i className="legend-dot" /> Illustrative data for visual purposes</span><span>Not a forecast</span></div>
            </div>
          </div>
          <div className="hero-bottom container">
            <span>Think clearly. Invest deliberately.</span>
            <span className="hero-bottom-line" />
            <span>Perspective for every market cycle</span>
          </div>
        </section>

        <section className="principles section-space" id="approach">
          <div className="container">
            <div className="section-heading split-heading">
              <div><SectionLabel>Our perspective</SectionLabel><h2>Good investing starts<br/>with better questions.</h2></div>
              <p>Markets are complex. Your approach does not have to be. We make investment concepts easier to understand, so you can focus on what matters.</p>
            </div>
            <div className="principle-grid">
              <article className="principle-card"><span className="principle-number">01</span><BarChart3 size={22}/><h3>See the bigger picture</h3><p>Put market movements into context with clear explanations and research-led perspectives.</p></article>
              <article className="principle-card"><span className="principle-number">02</span><Compass size={22}/><h3>Understand your options</h3><p>Explore asset classes, investment themes and the trade-offs behind different approaches.</p></article>
              <article className="principle-card"><span className="principle-number">03</span><TrendingUp size={22}/><h3>Think beyond today</h3><p>Build a stronger foundation for decisions with a disciplined, long-term mindset.</p></article>
            </div>
          </div>
        </section>

        <section className="themes-section section-space" id="opportunities">
          <div className="container">
            <div className="section-heading split-heading">
              <div><SectionLabel>Explore the landscape</SectionLabel><h2>Understand what<br/>moves your portfolio.</h2></div>
              <p>Every investment comes with its own characteristics and risks. Start with the fundamentals before deciding what belongs in your plan.</p>
            </div>
            <div className="theme-grid">
              {themes.map(({ name, detail, tag, icon: Icon, change }) => <article className="theme-card" key={name}><div className="theme-card-top"><span className="theme-icon"><Icon size={20}/></span><span className="theme-tag">{tag}</span></div><h3>{name}</h3><p>{detail}</p><div className="theme-card-bottom"><span>{change}</span><ArrowDownRight size={17}/></div></article>)}
            </div>
            <p className="section-footnote">Investment values can rise and fall. Different asset classes carry different risks and may not be suitable for every investor.</p>
          </div>
        </section>

        <section className="insights-section section-space" id="insights">
          <div className="container">
            <div className="insights-header"><div><SectionLabel>Ideas worth your time</SectionLabel><h2>Perspective, not noise.</h2></div><Link href="#contact" className="text-link">Explore all insights <ArrowRight size={16}/></Link></div>
            <div className="insight-grid">
              {insights.map((item, index) => <article className="insight-card" key={item.title}><div className="insight-art"><span className="insight-index">0{index + 1}</span><BookOpen size={24}/><span className="insight-art-caption">INVESTCORE / JOURNAL</span></div><div className="insight-meta"><span>{item.category}</span><span>{item.date}</span></div><h3>{item.title}</h3><p>{item.excerpt}</p><Link href="#contact" aria-label={`Read more: ${item.title}`} className="insight-link">Read perspective <ArrowRight size={15}/></Link></article>)}
            </div>
          </div>
        </section>

        <section className="closing-section" id="contact">
          <div className="container closing-inner"><div><SectionLabel>A more considered next step</SectionLabel><h2>Make your next decision<br/>an informed one.</h2><p>Start with knowledge. Build your perspective. Keep your long-term goals in view.</p></div><Link href="mailto:hello@investcore.example" className="button button-light">Get in touch <ArrowRight size={16}/></Link></div>
        </section>
      </main>
      <footer className="site-footer"><div className="container"><div className="footer-main"><Link className="brand footer-brand" href="#home"><span className="brand-mark"><span/></span><span>invest<span>core</span></span></Link><p>Clear thinking for a changing financial world.</p><div className="footer-links"><Link href="#approach">Our approach</Link><Link href="#opportunities">Explore</Link><Link href="#insights">Insights</Link><Link href="mailto:hello@investcore.example">Contact</Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} InvestCore. All rights reserved.</span><span>Investing involves risk, including the possible loss of principal.</span></div><p className="disclaimer">The information on this website is for general educational and informational purposes only. It does not constitute investment advice, a recommendation, or an offer to buy or sell any financial product. Figures and charts are illustrative, not live market data. Consider your objectives and risk tolerance and seek independent professional advice where appropriate.</p></div></footer>
      <div className="mobile-menu-placeholder" aria-hidden="true"><Menu size={16}/></div>
    </>
  );
}
