import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  ExternalLink,
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Orbit,
  Phone,
  Radio,
  Rocket,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  BRIAN_PROFILE,
  CHAPTERS,
  HIGHLIGHT_DROPS,
  HUMAN_CHAPTERS,
  HUMAN_DROPS,
  HUMAN_PROFILE,
} from './data/brian';
import { Starfield } from './components/Starfield';
import { StoryRoom } from './components/StoryRoom';

type EraMode = 'brian-universe' | 'editorial-dossier';

export function App() {
  const [era, setEra] = useState<EraMode>('brian-universe');
  const [activeChapterSlug, setActiveChapterSlug] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<string>('about');

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'ok' | 'error';
    text: string;
    mailtoHref?: string;
  } | null>(null);

  useEffect(() => {
    document.body.dataset.era = era;
  }, [era]);

  useEffect(() => {
    if (activeChapterSlug) return;
    const ids = ['about', 'universe', 'highlights', 'connect'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [activeChapterSlug]);

  const isHumanMode = era === 'editorial-dossier';
  const currentChapters = isHumanMode ? HUMAN_CHAPTERS : CHAPTERS;
  const currentDrops = isHumanMode ? HUMAN_DROPS : HIGHLIGHT_DROPS;
  const currentProfile = isHumanMode ? HUMAN_PROFILE : BRIAN_PROFILE;
  const currentEditionLabel = isHumanMode ? 'The Human Side' : "Brian's Universe";

  const activeChapter = activeChapterSlug
    ? currentChapters.find((c) => c.slug === activeChapterSlug) ?? null
    : null;

  const openChapter = (slug: string) => {
    setActiveChapterSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavJump = (sectionId: string) => {
    if (activeChapterSlug) {
      setActiveChapterSlug(null);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setFeedback({ type: 'error', text: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (trimmedMessage.length < 2) {
      setFeedback({
        type: 'error',
        text: 'Please write a short message.',
      });
      return;
    }

    const mailtoHref = `mailto:${BRIAN_PROFILE.email}?subject=${encodeURIComponent(
      `[Brian's Universe] Signal from ${trimmedName}`
    )}&body=${encodeURIComponent(
      `From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`
    )}`;

    setIsSending(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/signal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        needsActivation?: boolean;
        message?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setFeedback({
          type: 'error',
          text:
            data?.message ||
            `Direct delivery couldn't connect right now. Click below to open your mail app and send directly to ${BRIAN_PROFILE.email}.`,
          mailtoHref: data?.needsActivation ? undefined : mailtoHref,
        });
        return;
      }

      setFeedback({
        type: 'ok',
        text: `Signal delivered straight to ${BRIAN_PROFILE.email}! Thank you, ${trimmedName} — Brian will reply to ${trimmedEmail} soon.`,
      });
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setFeedback({
        type: 'error',
        text: `Direct delivery couldn't connect right now. Click below to open your mail app and send directly to ${BRIAN_PROFILE.email}.`,
        mailtoHref,
      });
    } finally {
      setIsSending(false);
    }
  };

  const renderFeatureIcon = (kind: 'sparkles' | 'orbit' | 'rocket') => {
    if (kind === 'sparkles') return <Sparkles size={22} className="feature-icon" />;
    if (kind === 'orbit') return <Orbit size={22} className="feature-icon" />;
    return <Rocket size={22} className="feature-icon" />;
  };

  return (
    <>
      <Starfield />
      <div className="page-shell">
        {/* STICKY PILL HEADER */}
        <header className="nav-wrap">
          <a
            href="#top"
            className="brand"
            onClick={(e) => {
              if (activeChapterSlug) {
                e.preventDefault();
                setActiveChapterSlug(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <span className="brand-mark">
              <Sparkles size={17} />
            </span>
            <span>{BRIAN_PROFILE.displayName}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a
              href="#about"
              className={!activeChapterSlug && activeNav === 'about' ? 'active' : ''}
              onClick={() => handleNavJump('about')}
            >
              {isHumanMode ? 'The story' : 'About'}
            </a>
            <a
              href="#universe"
              className={!activeChapterSlug && activeNav === 'universe' ? 'active' : ''}
              onClick={() => handleNavJump('universe')}
            >
              {isHumanMode ? 'Reflections' : 'Universe'}
            </a>
            <a
              href="#highlights"
              className={!activeChapterSlug && activeNav === 'highlights' ? 'active' : ''}
              onClick={() => handleNavJump('highlights')}
            >
              {isHumanMode ? 'Visual diary' : 'Highlights'}
            </a>
            <a
              href="#connect"
              className={!activeChapterSlug && activeNav === 'connect' ? 'active' : ''}
              onClick={() => handleNavJump('connect')}
            >
              Connect
            </a>
          </nav>

          <a
            href={BRIAN_PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="listen-pill"
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>
        </header>

        {/* ERA / CHAPTER SWITCHER */}
        <nav className="album-nav" aria-label="Visual themes">
          <span className="album-nav-label">Editions</span>
          <button
            type="button"
            className="album-pill"
            aria-current={era === 'brian-universe' ? 'page' : undefined}
            onClick={() => {
              setEra('brian-universe');
              setActiveChapterSlug(null);
            }}
          >
            Brian's Universe
          </button>
          <button
            type="button"
            className="album-pill"
            aria-current={era === 'editorial-dossier' ? 'page' : undefined}
            onClick={() => {
              setEra('editorial-dossier');
              setActiveChapterSlug(null);
            }}
          >
            The Human Side
          </button>
        </nav>

        {activeChapter ? (
          <StoryRoom
            chapter={activeChapter}
            chapters={currentChapters}
            editionLabel={currentEditionLabel}
            onBack={() => {
              setActiveChapterSlug(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectChapter={openChapter}
          />
        ) : (
          <main>
            {/* HERO SECTION */}
            <section id="top" className="hero-section">
              <div className="hero-copy">
                <div className="eyebrow">
                  <Radio size={14} />
                  <span>{currentProfile.eyebrow}</span>
                </div>

                <h1>
                  {currentProfile.heroLine1}
                  <span>{currentProfile.heroLine2}</span>
                </h1>

                <p className="hero-lead">{currentProfile.heroLead}</p>

                <div className="hero-actions">
                  <a href="#universe" className="primary-cta">
                    <Sparkles size={17} />
                    <span>
                      {isHumanMode ? 'Đọc lát cắt con người' : 'Explore Constellation'}
                    </span>
                  </a>
                  <a
                    href={BRIAN_PROFILE.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ghost-cta"
                  >
                    <Facebook size={17} />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={BRIAN_PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ghost-cta"
                  >
                    <Github size={17} />
                    <span>GitHub</span>
                  </a>
                </div>

                <div className="hero-metrics">
                  {currentProfile.heroMetrics.map((m) => (
                    <div key={m.label} className="metric-box">
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="hero-card">
                <img
                  src={isHumanMode ? '/images/brian-human-hero.jpg' : '/images/brian-hero.jpg'}
                  alt="Trương Thế Bách (Brian)"
                  className="hero-card-img"
                />
                <div className="floating-note" aria-hidden="true">
                  <Compass size={20} />
                </div>
                <div className="vinyl-orbit" aria-hidden="true">
                  <span className="vinyl-core" />
                </div>

                <div className="hero-card-content">
                  <span className="album-badge">
                    <Sparkles size={13} />
                    <span>{currentProfile.heroCardBadge}</span>
                  </span>
                  <h2>{currentProfile.heroCardTitle}</h2>
                  <p>{currentProfile.heroCardSummary}</p>
                  <a href="#universe" className="hero-card-link">
                    <span>
                      {isHumanMode ? 'Mở nhật ký con người' : 'Explore milestone universe'}
                    </span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </aside>
            </section>

            {/* ABOUT / MISSION LOG */}
            <section id="about" className="section about-grid">
              <div className="section-kicker">{currentProfile.aboutKicker}</div>

              <div className="about-copy">
                <h2>{currentProfile.aboutHeading}</h2>
                <p>{currentProfile.aboutBio}</p>
              </div>

              <div className="feature-grid">
                {currentProfile.features.map((f) => (
                  <article key={f.title} className="feature-card">
                    {renderFeatureIcon(f.icon)}
                    <h3>{f.title}</h3>
                    <p>{f.description}</p>
                  </article>
                ))}
              </div>

              <div className="quote-panel">
                <blockquote>{currentProfile.quote}</blockquote>
                <span>{currentProfile.quoteAttribution}</span>
              </div>

              {isHumanMode ? (
                <div className="credentials-strip">
                  <div className="credential-box">
                    <h4>Những điều Bách tò mò &amp; yêu thích</h4>
                    <div className="pill-cloud">
                      {HUMAN_PROFILE.curiosities.map((item) => (
                        <span key={item} className="mini-pill">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="credential-box">
                    <h4>Những mảnh ghép đời thường</h4>
                    <div className="pill-cloud">
                      {HUMAN_PROFILE.everydayPieces.map((item) => (
                        <span key={item} className="mini-pill">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="credentials-strip">
                  <div className="credential-box">
                    <h4>Certifications &amp; Credentials</h4>
                    <div className="pill-cloud">
                      {BRIAN_PROFILE.certifications.map((cert) => (
                        <span key={cert} className="mini-pill">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="credential-box">
                    <h4>Operations, Data &amp; Engineering Stack</h4>
                    <div className="pill-cloud">
                      {[...BRIAN_PROFILE.skills.operations, ...BRIAN_PROFILE.skills.data].map(
                        (skill) => (
                          <span key={skill} className="mini-pill">
                            {skill}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* MILESTONE CONSTELLATION / HUMAN REFLECTIONS */}
            <section id="universe" className="section album-section">
              <div className="section-heading">
                <div>
                  <div className="section-kicker">
                    {isHumanMode ? 'HUMAN REFLECTIONS' : 'MILESTONE CONSTELLATION'}
                  </div>
                  <h2>{isHumanMode ? 'Những lát cắt con người' : "Brian's Universe"}</h2>
                  <p>
                    {isHumanMode
                      ? '6 lát cắt rất thật về cách Bách lớn lên, suy nghĩ, tự học lại từ đầu, đồng cảm với thế hệ mình và giữ trọn một nguyên tắc sống giản dị — không phải bản CV, mà là một cuốn nhật ký mở.'
                      : '13 defining chapters across AI & cloud digital success, corporate supply chain, technology leadership, banking analytics, public policy, peer-reviewed research, and ventures.'}
                  </p>
                </div>
                <span className="track-count">
                  {currentChapters.length} {isHumanMode ? 'reflections' : 'chapters'}
                </span>
              </div>

              <div className="track-grid">
                {currentChapters.map((ch) => (
                  <article key={ch.slug} className="track-card">
                    <div className="track-number">{ch.number}</div>
                    <div className="track-body">
                      <div className="track-mood">
                        <Sparkles size={12} />
                        <span>{ch.kicker}</span>
                      </div>
                      <h3>
                        <button type="button" onClick={() => openChapter(ch.slug)}>
                          {ch.title}
                        </button>
                      </h3>
                      <p className="track-meta">
                        {ch.org} · {ch.period}
                      </p>
                      <div className="track-actions">
                        <button
                          type="button"
                          className="track-lyrics-link"
                          onClick={() => openChapter(ch.slug)}
                        >
                          <BookOpen size={14} />
                          <span>{isHumanMode ? 'Đọc tâm sự' : 'Story & impact'}</span>
                          <ArrowUpRight size={14} />
                        </button>
                        {ch.externalUrl ? (
                          <a
                            href={ch.externalUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="track-ghost-pill"
                          >
                            <ExternalLink size={13} />
                            <span>{ch.externalLabel ?? ch.secondaryTag}</span>
                          </a>
                        ) : (
                          <span className="track-ghost-pill">{ch.secondaryTag}</span>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* VISUAL ORBIT / VISUAL DIARY */}
            <section id="highlights" className="section videos-section">
              <div className="section-heading">
                <div>
                  <div className="section-kicker">
                    {isHumanMode ? 'VISUAL DIARY' : 'VISUAL ORBIT'}
                  </div>
                  <h2>
                    {isHumanMode
                      ? 'Nhật ký hình ảnh đời thường'
                      : 'Moments, publications + featured drops'}
                  </h2>
                </div>
                <a
                  href={isHumanMode ? BRIAN_PROFILE.facebookUrl : BRIAN_PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ghost-cta"
                >
                  {isHumanMode ? <Facebook size={16} /> : <Github size={16} />}
                  <span>
                    {isHumanMode ? 'Open Facebook' : `Open ${BRIAN_PROFILE.githubHandle}`}
                  </span>
                </a>
              </div>

              <div className="video-grid">
                {currentDrops.map((drop) => (
                  <button
                    key={drop.chapterSlug}
                    type="button"
                    className="video-tile"
                    onClick={() => openChapter(drop.chapterSlug)}
                  >
                    <div className="video-thumb">
                      <img
                        src={drop.image}
                        alt={drop.title}
                        style={{ objectPosition: drop.objectPosition ?? '50% 25%' }}
                      />
                    </div>
                    <div className="video-tile-body">
                      <span className="video-tile-kicker">{drop.kicker}</span>
                      <h3>{drop.title}</h3>
                      <span className="video-tile-cta">
                        <span>{isHumanMode ? 'Đọc câu chuyện' : 'Read story & impact'}</span>
                        <ArrowUpRight size={15} />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* CONNECT / TRANSMIT SIGNAL */}
            <section id="connect" className="section contact-section">
              <div className="contact-card">
                <div className="contact-copy">
                  <div className="section-kicker" style={{ marginBottom: 12 }}>
                    TRANSMIT SIGNAL
                  </div>
                  <h2>Connect with {BRIAN_PROFILE.fullName}</h2>
                  <p>
                    Supply chain, data analytics, Management Trainee opportunities, research
                    collaboration, hoặc chỉ đơn giản là gửi một tín hiệu từ hành tinh của bạn.
                  </p>
                  <div className="contact-links">
                    <a href={`mailto:${BRIAN_PROFILE.email}`} className="contact-email">
                      <Mail size={16} />
                      <span>{BRIAN_PROFILE.email}</span>
                    </a>
                    <a
                      href={BRIAN_PROFILE.facebookUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-email"
                    >
                      <Facebook size={16} />
                      <span>{BRIAN_PROFILE.facebookLabel}</span>
                    </a>
                    <a
                      href={BRIAN_PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-email"
                    >
                      <Linkedin size={16} />
                      <span>{BRIAN_PROFILE.linkedinLabel}</span>
                    </a>
                    <span className="contact-sub">
                      <Phone size={15} />
                      <span>{BRIAN_PROFILE.phone}</span>
                    </span>
                    <span className="contact-sub">
                      <MapPin size={15} />
                      <span>
                        {BRIAN_PROFILE.location} · {BRIAN_PROFILE.hometown}
                      </span>
                    </span>
                  </div>
                </div>

                <form className="signal-form" onSubmit={handleSubmit} noValidate>
                  <div className="field-group">
                    <label htmlFor="signal-name">Name</label>
                    <input
                      id="signal-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                      minLength={2}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="signal-email">Email</label>
                    <input
                      id="signal-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="signal-message">Message</label>
                    <textarea
                      id="signal-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share a note, opportunity, or research idea..."
                      required
                      minLength={2}
                    />
                  </div>
                  <button type="submit" className="submit-signal" disabled={isSending}>
                    <Send size={16} />
                    <span>{isSending ? 'Transmitting...' : 'Send Signal'}</span>
                  </button>
                  {feedback && (
                    <div
                      className={`form-feedback ${feedback.type === 'error' ? 'error' : ''}`}
                      role="status"
                    >
                      <div>{feedback.text}</div>
                      {feedback.mailtoHref && (
                        <a
                          href={feedback.mailtoHref}
                          style={{
                            display: 'inline-block',
                            marginTop: 8,
                            textDecoration: 'underline',
                            fontWeight: 800,
                          }}
                        >
                          Open Email App →
                        </a>
                      )}
                    </div>
                  )}
                </form>
              </div>
            </section>
          </main>
        )}

        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-left">
            <strong>
              {BRIAN_PROFILE.fullName} ({BRIAN_PROFILE.englishName})
            </strong>
            <span>Brian's Universe · FTU × DAV · {BRIAN_PROFILE.location}</span>
          </div>
          <div className="footer-links">
            <a
              href={BRIAN_PROFILE.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-pill"
            >
              <Facebook size={15} />
              <span>Facebook</span>
            </a>
            <a
              href={BRIAN_PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-pill"
            >
              <Linkedin size={15} />
              <span>LinkedIn</span>
            </a>
            <a
              href={BRIAN_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-pill"
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>
            <a href={`mailto:${BRIAN_PROFILE.email}`} className="footer-pill">
              <Mail size={15} />
              <span>Email</span>
            </a>
            <a
              href="https://doi.org/10.35912/aiml.v2.n1.p35-58.2026"
              target="_blank"
              rel="noreferrer"
              className="footer-pill"
            >
              <BookOpen size={15} />
              <span>Published DOI</span>
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
