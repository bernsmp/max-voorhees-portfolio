import React from 'react';
import AuroraBackground from './components/AuroraBackground';
import './index.css';

// ─── DATA ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'AI Tools', href: '#tools' },
  { label: 'Testimonials', href: '#testimonials' },
];

const STATS = [
  { value: '$3M+', label: 'Revenue Generated' },
  { value: '50%', label: 'Avg Email Open Rate' },
  { value: '9', label: '8 & 9-Figure Clients' },
  { value: '11', label: 'Live AI Bots Built' },
];

const CASE_STUDIES = [
  {
    client: 'Erik Rock',
    subtitle: '150K+ on IG · 8-Figure Brand',
    headline: 'Sold Out Summit w/ Tim Tebow & Ed Mylett',
    revenue: '$1.6M',
    revenueLabel: 'Total Revenue',
    description:
      '$900K in event ticket sales + $700K in mastermind enrollments — all from one email campaign strategy.',
    tags: ['Email Copy', 'Launch Strategy', 'VSL', 'Mastermind Upsell'],
  },
  {
    client: 'Chris & Lori Harder',
    subtitle: '500K+ on IG · 9-Figure Brand',
    headline: 'The Mentor Collective Mastermind',
    revenue: '$800K',
    revenueLabel: 'Across 2 Launches',
    description:
      'Full email engine across back-to-back launches — primers, hard sells, cart closes, SMS. $6K–$9K offer. 70+ enrolled.',
    tags: ['Email Sequences', 'SMS Campaigns', 'VSL', 'Sales Page'],
  },
  {
    client: 'Quazi Johir',
    subtitle: '800K+ YouTube · 8-Figure Brand',
    headline: 'From Spam Folder to Primary Inbox',
    revenue: '$1M+',
    revenueLabel: 'In 7 Months',
    description:
      'Pulled out of promo/spam and into primary. $45K+ from a single one-week campaign. Still counting.',
    tags: ['Email Deliverability', 'Copy', 'Campaign Strategy'],
  },
  {
    client: 'Gary Kadi',
    subtitle: '9-Figure Entrepreneur · Business Exit Expert',
    headline: '1% Couples Experience — Sold Out Week 1',
    revenue: 'Sold Out',
    revenueLabel: '12 spots · $7.5K–$12K each',
    description:
      'Full-stack from zero: stripped a dead 40K list to 3K warm leads, migrated to GHL, wrote all email + SMS, launched the offer.',
    tags: ['List Reactivation', 'GoHighLevel', 'SMS', 'Offer Launch'],
  },
  {
    client: 'Brian Jung',
    subtitle: '2M+ YouTube · 8-Figure Brand',
    headline: 'YouTube → Email Funnel Overhaul',
    revenue: '48.64%',
    revenueLabel: 'Click-Through Rate',
    description:
      'CTR jumped from 28% to 48.64%. Unsubscribes fell from 25% to 2.78%. Lead magnet now pulls 5K fresh leads/month.',
    tags: ['Funnel Strategy', 'Lead Magnet', 'Email Automation'],
  },
];

const BOTS: { category: string; color: string; bots: { name: string; description: string; url: string }[] }[] = [
  {
    category: 'YouTube',
    color: '#ef4444',
    bots: [
      {
        name: 'YouTube Script Bot',
        description: 'Creates 5–15 minute YouTube scripts on demand',
        url: 'https://poe.com/Y0utube_Script_B0tV1?invite_code=4d5206ba-693e-4489-9d47-4a35cb4380eb',
      },
      {
        name: 'YouTube Idea Bot',
        description: 'Generates a ton of fresh YouTube video ideas',
        url: 'https://poe.com/YouTube_Idea_B0t?invite_code=fc6b1ca1-0588-4d00-adfc-063a6191d388',
      },
      {
        name: 'YouTube Deep Research Bot',
        description: 'Builds a comprehensive research prompt from your idea',
        url: 'https://poe.com/YouTube_Research_Bot?invite_code=a53a6efb-6396-441e-b3d3-81131197fc6b',
      },
    ],
  },
  {
    category: 'Ad Bots',
    color: '#3b82f6',
    bots: [
      {
        name: 'Segment Surgeon',
        description: 'Audience segments for ads based on deep market research',
        url: 'https://poe.com/Segment-Surgeon?invite_code=53bc6dad-72df-4980-852d-b886bf65b87b',
      },
      {
        name: 'Belief Alchemist',
        description: 'Which beliefs to shift in your avatar to get them to buy',
        url: 'https://poe.com/Belief-Alchemist?invite_code=7160b71f-ab3a-434d-831d-7dc72ab68f5e',
      },
      {
        name: 'Belief Analyzer',
        description: 'Deep beliefs your audience holds — from real market research',
        url: 'https://poe.com/Belief-Analyst?invite_code=6e486327-2a63-4f5f-be30-d7b6ca629944',
      },
      {
        name: 'Ad Lottery',
        description: 'Generates 1–100 wild, unpredictable ad ideas (you choose)',
        url: 'https://poe.com/Ad-Lottery?invite_code=2a081ef1-d274-470a-8a05-d458da3eea18',
      },
      {
        name: 'The Tagginator',
        description: 'Tags ads by hook, concept, style, and more',
        url: 'https://poe.com/The-Tagginator?invite_code=62c8d545-1a87-4ac1-bd17-062d6441f87f',
      },
      {
        name: 'Ads Out the Ass Bot',
        description: '190+ ad concepts generated from deep market research',
        url: 'https://poe.com/Ads-out-the-ass-bot2?invite_code=7f9eb531-6b58-4579-a4c6-a97e48540fa5',
      },
    ],
  },
  {
    category: 'Strategy',
    color: '#8b5cf6',
    bots: [
      {
        name: 'Offer Optimizer',
        description: 'Ideas and optimization for new or existing offers',
        url: 'https://poe.com/0ffer_0ptimizer?invite_code=2bc0aa38-a0ef-4a67-aef0-41e9f18b9f74',
      },
      {
        name: 'German Manifestation Bot',
        description: "Generates manifestation scripts in German (yes, really — I don't speak German)",
        url: 'https://poe.com/Manifestation-Botv2?invite_code=7a04a611-c742-4b4b-ab28-41c3ef9275e2',
      },
    ],
  },
];

const TEXT_TESTIMONIALS = [
  {
    quote:
      "Max, you are amazing brother, and I'm really grateful to know you and have you on our team.",
    name: 'Erik Rock',
    title: '150K+ on IG · 8-Figure Brand',
    result: '$1.6M Campaign',
  },
  {
    quote:
      "My goodness, what a thrill to read this. I'm so blown away, Max, by your insane attention to detail and ability to match voice.",
    name: 'Gary Kadi',
    title: '9-Figure Entrepreneur',
    result: 'Sold Out in Week 1',
  },
  {
    quote: "I would NOT have survived that client without you. AT ALL.",
    name: 'Melissa Dlugolecki',
    title: 'The Brand Lab · 90-Person DFY Agency',
    result: 'Head Copywriter',
  },
];

const VIDEO_TESTIMONIALS = [
  {
    name: 'Rita Chinese',
    title: '95K+ Followers · Language Coach',
    url: 'https://drive.google.com/file/d/1YA0B3AoVubyxmSRvNDmLrV1O3tYQGyQN/view?usp=drive_link',
  },
  {
    name: 'Henry — Super Simple Guitar',
    title: 'Guitar Instructor',
    url: 'https://drive.google.com/file/d/1-N0EYej82sllNhIinz1U7OATBHev2H4v/view?usp=drive_link',
  },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

const S: Record<string, React.CSSProperties> = {
  section: { padding: '2rem 1.5rem 5rem' },
  inner: { maxWidth: '1152px', margin: '0 auto' },
  sectionHead: { textAlign: 'center', marginBottom: '3rem' },
  h2: {
    fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
    fontWeight: 300,
    color: 'var(--foreground)',
    letterSpacing: '-0.03em',
    marginBottom: '0.75rem',
  },
  sub: { color: 'var(--muted-foreground)', fontSize: '0.875rem' },
};

// ─── APP ─────────────────────────────────────────────────────────────────────

function App() {
  return (
    <div style={{ background: 'var(--background)', color: 'var(--foreground)', minHeight: '100vh' }}>
      <AuroraBackground />

      <div style={{ position: 'relative', zIndex: 1 }}>

        {/* ── NAV ── */}
        <nav style={{ padding: '1rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ ...S.inner, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              <div
                className="glass-card"
                style={{ width: '2rem', height: '2rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <span className="geist-font" style={{ fontSize: '0.7rem', fontWeight: 700 }}>MV</span>
              </div>
              <span className="geist-font" style={{ fontSize: '1.05rem', fontWeight: 500 }}>Max Voorhees</span>
            </div>

            {/* Links */}
            <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
              {NAV_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="inter-font"
                  style={{ color: 'var(--muted-foreground)', fontSize: '0.85rem', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--foreground)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted-foreground)')}
                >
                  {l.label}
                </a>
              ))}
            </div>

            {/* CTA */}
            <a
              href="https://www.linkedin.com/in/max-voorhees-2b1a911a9/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-button inter-font"
              style={{ padding: '0.45rem 1rem', borderRadius: '0.5rem', fontSize: '0.825rem', fontWeight: 500, color: 'var(--foreground)' }}
            >
              LinkedIn
            </a>
          </div>
        </nav>

        {/* ── HERO ── */}
        <section
          id="about"
          style={{ minHeight: '88vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem 1.5rem' }}
        >
          <div style={{ maxWidth: '54rem', textAlign: 'center' }} className="float-animation">
            <div style={{ marginBottom: '1.5rem' }}>
              <span
                className="inter-font category-pill"
                style={{ padding: '0.35rem 1rem', borderRadius: '9999px', fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}
              >
                Louisville, USA &nbsp;·&nbsp; Available for work
              </span>
            </div>

            <h1
              className="geist-font"
              style={{ fontSize: 'clamp(2.4rem, 7vw, 5rem)', fontWeight: 300, lineHeight: 1.08, letterSpacing: '-0.03em', marginBottom: '1.5rem' }}
            >
              AI Creative Strategist &
              <span className="gradient-text" style={{ display: 'block' }}>Direct Response Whisperer</span>
            </h1>

            <p
              className="inter-font"
              style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', fontWeight: 300, lineHeight: 1.75, color: 'var(--muted-foreground)', maxWidth: '42rem', margin: '0 auto 2.5rem' }}
            >
              I write copy that converts and build AI tools that scale. Trusted by 8 and 9-figure brands
              for email campaigns, full launches, VSLs, and funnel builds.
            </p>

            <div style={{ display: 'flex', gap: '0.875rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a
                href="#work"
                className="primary-button inter-font"
                style={{ padding: '0.75rem 1.75rem', borderRadius: '0.5rem', fontSize: '0.875rem', fontWeight: 500, color: '#fff' }}
              >
                See My Work
              </a>
              <a
                href="mailto:info@maxvoorheescopywriter.com"
                className="glass-button inter-font"
                style={{ padding: '0.75rem 1.75rem', borderRadius: '0.5rem', fontSize: '0.875rem', fontWeight: 500, color: 'var(--foreground)' }}
              >
                Get In Touch
              </a>
            </div>
          </div>
        </section>

        {/* ── STATS ── */}
        <div style={{ padding: '0 1.5rem 4.5rem' }}>
          <div className="divider" style={{ marginBottom: '3rem' }} />
          <div style={{ ...S.inner, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2.5rem', flexWrap: 'wrap' }}>
            {STATS.map((stat, i) => (
              <React.Fragment key={stat.label}>
                <div style={{ textAlign: 'center' }}>
                  <div
                    className="geist-font revenue-display"
                    style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', color: 'var(--foreground)', marginBottom: '0.3rem' }}
                  >
                    {stat.value}
                  </div>
                  <div className="inter-font" style={{ fontSize: '0.78rem', color: 'var(--muted-foreground)' }}>
                    {stat.label}
                  </div>
                </div>
                {i < STATS.length - 1 && (
                  <div style={{ width: '1px', height: '2.75rem', background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.12), transparent)', flexShrink: 0 }} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* ── CASE STUDIES ── */}
        <section id="work" style={S.section}>
          <div style={S.inner}>
            <div className="divider" style={{ marginBottom: '3rem' }} />
            <div style={S.sectionHead}>
              <h2 className="geist-font" style={S.h2}>Case Studies</h2>
              <p className="inter-font" style={S.sub}>Real campaigns. Real numbers. No fluff.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '1.125rem' }}>
              {CASE_STUDIES.map((cs) => (
                <div key={cs.client} className="glass-card" style={{ borderRadius: '1rem', padding: '1.5rem' }}>
                  {/* Revenue display */}
                  <div
                    className="project-image"
                    style={{ borderRadius: '0.75rem', height: '6.5rem', marginBottom: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <div style={{ textAlign: 'center' }}>
                      <div className="gradient-text revenue-display" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)' }}>
                        {cs.revenue}
                      </div>
                      <div className="inter-font" style={{ fontSize: '0.68rem', color: 'var(--muted-foreground)', marginTop: '0.2rem' }}>
                        {cs.revenueLabel}
                      </div>
                    </div>
                  </div>

                  <div style={{ marginBottom: '0.35rem' }}>
                    <span className="inter-font" style={{ fontSize: '0.68rem', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      {cs.subtitle}
                    </span>
                  </div>
                  <h3 className="geist-font" style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--card-foreground)', marginBottom: '0.2rem' }}>
                    {cs.client}
                  </h3>
                  <p className="inter-font" style={{ fontSize: '0.78rem', color: 'var(--muted-foreground)', fontStyle: 'italic', marginBottom: '0.75rem' }}>
                    {cs.headline}
                  </p>
                  <p className="inter-font" style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)', lineHeight: 1.65, marginBottom: '1rem' }}>
                    {cs.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {cs.tags.map((tag) => (
                      <span key={tag} className="skill-badge inter-font" style={{ padding: '0.18rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.68rem', color: 'var(--muted-foreground)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AI TOOLS ── */}
        <section id="tools" style={S.section}>
          <div style={S.inner}>
            <div className="divider" style={{ marginBottom: '3rem' }} />
            <div style={S.sectionHead}>
              <h2 className="geist-font" style={S.h2}>AI Bot Builds</h2>
              <p className="inter-font" style={S.sub}>
                11 live bots. All free to test. Most copywriters can't say this.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              {BOTS.map((group) => (
                <div key={group.category}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.875rem' }}>
                    <div style={{ width: '0.4rem', height: '0.4rem', borderRadius: '50%', background: group.color, flexShrink: 0 }} />
                    <span
                      className="inter-font"
                      style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                    >
                      {group.category}
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '0.625rem' }}>
                    {group.bots.map((bot) => (
                      <a
                        key={bot.name}
                        href={bot.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bot-card"
                        style={{ borderRadius: '0.75rem', padding: '1rem 1.125rem', display: 'block' }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.3rem' }}>
                          <span className="geist-font" style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--foreground)' }}>
                            {bot.name}
                          </span>
                          <span style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem', marginLeft: '0.5rem', flexShrink: 0 }}>→</span>
                        </div>
                        <p className="inter-font" style={{ fontSize: '0.76rem', color: 'var(--muted-foreground)', lineHeight: 1.5 }}>
                          {bot.description}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section id="testimonials" style={S.section}>
          <div style={S.inner}>
            <div className="divider" style={{ marginBottom: '3rem' }} />
            <div style={S.sectionHead}>
              <h2 className="geist-font" style={S.h2}>What Clients Say</h2>
            </div>

            {/* Written */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              {TEXT_TESTIMONIALS.map((t) => (
                <div key={t.name} className="testimonial-card" style={{ borderRadius: '1rem', padding: '1.5rem' }}>
                  <p
                    className="inter-font"
                    style={{ fontSize: '0.875rem', color: 'var(--foreground)', lineHeight: 1.75, marginBottom: '1.25rem', fontStyle: 'italic', fontWeight: 300 }}
                  >
                    "{t.quote}"
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div>
                      <div className="geist-font" style={{ fontSize: '0.84rem', fontWeight: 500, marginBottom: '0.15rem' }}>{t.name}</div>
                      <div className="inter-font" style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>{t.title}</div>
                    </div>
                    <span className="inter-font" style={{ fontSize: '0.68rem', color: '#22d3ee', fontWeight: 500, whiteSpace: 'nowrap', marginLeft: '0.75rem' }}>
                      {t.result}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Video */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '0.75rem' }}>
              {VIDEO_TESTIMONIALS.map((vt) => (
                <a
                  key={vt.name}
                  href={vt.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-card"
                  style={{ borderRadius: '0.75rem', padding: '1.125rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
                >
                  <div style={{ width: '2.25rem', height: '2.25rem', borderRadius: '50%', background: 'rgba(59,130,246,0.18)', border: '1px solid rgba(59,130,246,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: '0.7rem', color: '#60a5fa', marginLeft: '0.1rem' }}>▶</span>
                  </div>
                  <div>
                    <div className="geist-font" style={{ fontSize: '0.84rem', fontWeight: 500, marginBottom: '0.15rem' }}>{vt.name}</div>
                    <div className="inter-font" style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>{vt.title}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer style={{ padding: '4rem 1.5rem 3rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ ...S.inner, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.75rem', textAlign: 'center' }}>
            <div>
              <h3 className="geist-font" style={{ fontSize: 'clamp(1.2rem, 3vw, 1.6rem)', fontWeight: 300, letterSpacing: '-0.03em', marginBottom: '0.625rem' }}>
                Ready to work together?
              </h3>
              <a
                href="mailto:info@maxvoorheescopywriter.com"
                className="inter-font"
                style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--foreground)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted-foreground)')}
              >
                info@maxvoorheescopywriter.com
              </a>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
              {[
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/max-voorhees-2b1a911a9/' },
                { label: 'Instagram', href: 'https://www.instagram.com/themaxvoorhees_/' },
                { label: 'X / Twitter', href: 'https://x.com/Max_V00rhees' },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inter-font"
                  style={{ color: 'var(--muted-foreground)', fontSize: '0.8rem', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--foreground)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted-foreground)')}
                >
                  {l.label}
                </a>
              ))}
            </div>

            <p className="inter-font" style={{ color: 'rgba(148,163,184,0.35)', fontSize: '0.7rem' }}>
              © 2026 Max Voorhees
            </p>
          </div>
        </footer>

      </div>
    </div>
  );
}

export default App;
