import { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { type ChapterItem } from '../data/brian';

interface StoryRoomProps {
  chapter: ChapterItem;
  chapters: ChapterItem[];
  editionLabel: string;
  onBack: () => void;
  onSelectChapter: (slug: string) => void;
}

export function StoryRoom({
  chapter,
  chapters,
  editionLabel,
  onBack,
  onSelectChapter,
}: StoryRoomProps) {
  const [scale, setScale] = useState(1);

  const currentIdx = chapters.findIndex((c) => c.slug === chapter.slug);
  const prevChapter = currentIdx > 0 ? chapters[currentIdx - 1] : null;
  const nextChapter =
    currentIdx >= 0 && currentIdx < chapters.length - 1
      ? chapters[currentIdx + 1]
      : null;

  const decreaseFont = () => setScale((s) => Math.max(0.85, Number((s - 0.1).toFixed(2))));
  const increaseFont = () => setScale((s) => Math.min(1.4, Number((s + 0.1).toFixed(2))));

  return (
    <div className="room-page" style={{ ['--lyric-scale' as string]: scale }}>
      <button type="button" className="room-breadcrumb" onClick={onBack}>
        <ArrowLeft size={16} />
        <span>{editionLabel}</span>
        <span style={{ opacity: 0.5 }}>/</span>
        <span>Chapter {chapter.number}</span>
      </button>

      <header className="room-header">
        <div>
          <div className="eyebrow">
            <Sparkles size={14} />
            <span>A LITTLE CLOSER TO THE JOURNEY</span>
          </div>
          <h1>{chapter.title}</h1>
          <p className="room-subtitle">
            Trương Thế Bách (Brian) · {chapter.org} · {chapter.period}
          </p>
        </div>

        <a href="#story-body" className="room-jump">
          <ArrowDown size={16} />
          <span>Into the story</span>
        </a>
      </header>

      <div className="room-grid">
        <aside className="room-sidebar">
          <div className="room-cover-card">
            <div className="room-cover-media">
              <img src={chapter.image} alt={chapter.title} />
              <div className="room-badge">
                <BookOpen size={13} />
                <span>THE STORY ROOM</span>
              </div>
              <div className="room-cover-footer">
                <strong>{editionLabel}</strong>
                <div className="room-counter">
                  {chapter.number}
                  <span>/{chapters.length}</span>
                </div>
              </div>
            </div>

            <div className="room-metrics-panel">
              {chapter.metrics.map((m) => (
                <div key={m.label} className="room-metric-row">
                  <span>{m.label}</span>
                  <strong>{m.value}</strong>
                </div>
              ))}
              {chapter.externalUrl && (
                <a
                  href={chapter.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="track-lyrics-link"
                  style={{ justifyContent: 'center', marginTop: 4 }}
                >
                  <ExternalLink size={14} />
                  <span>{chapter.externalLabel ?? 'Open Source'}</span>
                </a>
              )}
            </div>
          </div>

          <div className="room-transport">
            <button
              type="button"
              disabled={!prevChapter}
              onClick={() => prevChapter && onSelectChapter(prevChapter.slug)}
            >
              <ArrowLeft size={15} />
              <span>Prev</span>
            </button>
            <button
              type="button"
              disabled={!nextChapter}
              onClick={() => nextChapter && onSelectChapter(nextChapter.slug)}
            >
              <span>Next</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <details className="room-tracklist">
            <summary>
              All {chapters.length} chapters in {editionLabel}
            </summary>
            <div className="room-tracklist-items">
              {chapters.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  className={`room-tracklist-btn ${c.slug === chapter.slug ? 'active' : ''}`}
                  onClick={() => onSelectChapter(c.slug)}
                >
                  <span style={{ opacity: 0.55, fontWeight: 800 }}>{c.number}</span>
                  <span>{c.title}</span>
                </button>
              ))}
            </div>
          </details>
        </aside>

        <article id="story-body">
          <div className="room-reader-top">
            <div>
              <div className="eyebrow" style={{ color: 'var(--gold)' }}>
                <span>THE STORY BEHIND THE WORK</span>
              </div>
              <h2>
                Dossier <span>/{chapter.number}</span>
              </h2>
            </div>

            <div className="aa-control" aria-label="Reading font size">
              <button type="button" onClick={decreaseFont} aria-label="Decrease text size">
                −
              </button>
              <span>Aa</span>
              <button type="button" onClick={increaseFont} aria-label="Increase text size">
                +
              </button>
            </div>
          </div>

          <div className="room-pills">
            {chapter.sections.map((sec) => (
              <a key={sec.id} href={`#sec-${sec.id}`} className="room-pill">
                {sec.label}
              </a>
            ))}
          </div>

          {chapter.sections.map((sec, idx) => (
            <section
              key={sec.id}
              id={`sec-${sec.id}`}
              className={`story-block ${sec.highlight ? 'highlight' : ''}`}
            >
              <div className="story-block-kicker">
                {String(idx + 1).padStart(2, '0')} &nbsp; {sec.label}
              </div>
              <h3>{sec.heading}</h3>
              {sec.body.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
