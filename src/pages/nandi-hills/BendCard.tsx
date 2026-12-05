import { CSSProperties, useState } from 'react';
import { HistoricalBend } from './nandiData';

interface BendCardProps {
  bend: HistoricalBend;
  onLayoutChange?: () => void;
}

const FACT_OFFSETS_PX = [0, 28, 10];

export function BendCard({ bend, onLayoutChange }: BendCardProps) {
  const [imageStatus, setImageStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  const figureClass = `ph${imageStatus === 'loaded' ? ' has' : imageStatus === 'error' ? ' empty' : ''}`;

  return (
    <li
      className={`era${bend.isCurrent ? ' now' : ''}`}
      style={{ '--t': bend.toneColor } as CSSProperties}
    >
      <div className="ghost" aria-hidden="true">
        <div className="gname">{bend.eraLabel}</div>
        <div className="drift">
          {bend.floatingFacts.map((fact, idx) => (
            <span
              key={fact}
              style={
                {
                  '--d': `${idx * 3}s`,
                  '--x': `${FACT_OFFSETS_PX[idx] ?? 0}px`,
                } as CSSProperties
              }
            >
              {fact}
            </span>
          ))}
        </div>
      </div>

      <div className="stone" style={{ '--sc': bend.toneColor } as CSSProperties}>
        <small>Bend {bend.id}</small>
        <b>{bend.eraLabel}</b>
      </div>

      <div className="card">
        <figure className={figureClass}>
          {imageStatus !== 'error' && (
            <img
              src={bend.imageSrc}
              alt={bend.imageAlt}
              loading={bend.id === 1 ? 'eager' : 'lazy'}
              decoding="async"
              style={
                bend.imageObjectPosition
                  ? { objectPosition: bend.imageObjectPosition }
                  : undefined
              }
              onLoad={() => {
                setImageStatus('loaded');
                onLayoutChange?.();
              }}
              onError={() => {
                setImageStatus('error');
                onLayoutChange?.();
              }}
            />
          )}
          <div className="slot">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M4 7h3l2-2.5h6L17 7h3v12H4z"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinejoin="round"
              />
              <circle
                cx="12"
                cy="13"
                r="3.6"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
              />
            </svg>
            <b>Photo coming soon</b>
            <span>{bend.imagePlaceholderLabel}</span>
            <code>{bend.imageFileLabel}</code>
          </div>
        </figure>

        <h3>{bend.title}</h3>
        <p>{bend.description}</p>

        {bend.question && bend.answer ? (
          <details onToggle={() => onLayoutChange?.()}>
            <summary>{bend.question}</summary>
            <div>{bend.answer}</div>
          </details>
        ) : null}

        {bend.mythCorrection ? (
          <div className="sign">
            <div className="m">
              <b>Myth ahead</b>
              {bend.mythCorrection.myth}
            </div>
            <div className="f">
              <b>The record shows</b>
              {bend.mythCorrection.record}
            </div>
          </div>
        ) : null}
      </div>
    </li>
  );
}
