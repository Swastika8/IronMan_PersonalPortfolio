import { useRef, useState, type CSSProperties } from 'react';
import { characterAssets } from '../data/assets';
import { useEffects } from '../hooks/useEffects';
export function WorkshopBot({ className = '' }: { className?: string }) {
  const asset = characterAssets['iron-man'];
  const [failed, setFailed] = useState(false);
  return (
    <span
      className={`workshop-bot ${className}`}
      role="img"
      aria-label={
        asset.approved && !failed ? asset.alt : 'Original red-and-gold workshop robot companion'
      }
    >
      {asset.approved && !failed ? (
        <img src={asset.src} alt="" onError={() => setFailed(true)} />
      ) : (
        <svg viewBox="0 0 150 190" aria-hidden="true">
          <defs>
            <linearGradient id="armor" x2="1" y2="1">
              <stop stopColor="#c95c4e" />
              <stop offset="1" stopColor="#723831" />
            </linearGradient>
            <linearGradient id="plate" y2="1">
              <stop stopColor="#f2d194" />
              <stop offset="1" stopColor="#b78a4d" />
            </linearGradient>
          </defs>
          <ellipse cx="75" cy="176" rx="29" ry="4" fill="#e9bb7419" />
          <path
            d="m48 149 7 23 9-23M86 149l7 23 9-23"
            fill="#83d9da"
            opacity=".7"
            className="bot-thrusters"
          />
          <g stroke="#3d2927" strokeWidth="2">
            <path
              d="m46 98-16 11-6 28 13 4 14-26M102 98l17 12 6 28-13 4-14-27"
              fill="url(#armor)"
            />
            <path d="m51 133-4 21 19 2 8-19m9-4 3 23 19-2-4-22" fill="#a65042" />
            <path d="m48 102 10-13h34l12 13-6 36H53z" fill="url(#armor)" />
            <path d="m57 105 8 21h20l9-21" fill="url(#plate)" />
            <rect x="36" y="32" width="78" height="68" rx="26" fill="url(#armor)" />
            <path d="M48 44q27-14 54 0v31q-27 22-54 0z" fill="url(#plate)" />
            <path d="M48 57q27-16 54 0v15q-27 16-54 0z" fill="#26383b" />
            <circle cx="65" cy="64" r="4" fill="#a0e8e5" />
            <circle cx="85" cy="64" r="4" fill="#a0e8e5" />
            <path d="M69 85h12" stroke="#855e39" />
            <circle cx="75" cy="114" r="7" fill="#82d9d7" stroke="#e3f8eb" strokeWidth="1" />
            <path d="M114 58h6v13h-6M30 58h6v13h-6" fill="#b78a4d" />
          </g>
          <path
            d="m51 11 5-8m53 17 7-4M22 87l-10 2"
            stroke="#bda57a"
            strokeWidth="1"
            opacity=".5"
          />
        </svg>
      )}
    </span>
  );
}
export function HeroCompanion() {
  const ref = useRef<HTMLDivElement>(null);
  const { effects } = useEffects();
  const [message, setMessage] = useState(false);
  return (
    <div
      ref={ref}
      className="hero-companion"
      onPointerMove={(e) => {
        if (!effects || e.pointerType !== 'mouse') return;
        const rect = e.currentTarget.getBoundingClientRect();
        ref.current?.style.setProperty(
          '--bot-x',
          `${((e.clientX - rect.left) / rect.width - 0.5) * 28}px`,
        );
        ref.current?.style.setProperty(
          '--bot-y',
          `${((e.clientY - rect.top) / rect.height - 0.5) * 20}px`,
        );
      }}
      onPointerLeave={() => {
        ref.current?.style.setProperty('--bot-x', '0px');
        ref.current?.style.setProperty('--bot-y', '0px');
      }}
    >
      <button
        className="bot-button"
        aria-label="Say hello to the workshop companion"
        aria-expanded={message}
        onClick={() => setMessage(!message)}
      >
        <WorkshopBot />
      </button>
      <span className="companion-orbit" aria-hidden="true" />
      {message ? (
        <span className="bot-speech" role="status">
          Curiosity levels: unreasonable.
          <br />
          Back to building.
        </span>
      ) : (
        <span className="companion-label">
          WORKSHOP COMPANION
          <br />
          <small>ORIGINAL MOTIF / SAY HELLO</small>
        </span>
      )}
    </div>
  );
}
export function WebCompanion() {
  const [wave, setWave] = useState(false);
  const [failed, setFailed] = useState(false);
  const asset = characterAssets['spider-man'];
  return (
    <button
      className={`web-companion ${wave ? 'web-wave' : ''}`}
      title="A friendly neighborhood detour"
      aria-label="Reveal a friendly neighborhood message"
      aria-expanded={wave}
      onClick={() => setWave(!wave)}
    >
      <span className="web-thread" />
      {asset.approved && !failed ? (
        <img src={asset.src} alt={asset.alt} onError={() => setFailed(true)} />
      ) : (
        <svg viewBox="0 0 46 80" aria-hidden="true">
          <path d="M23 1v20" stroke="#d4c8b0" strokeWidth="1" />
          <g fill="none" stroke="#aa675e" strokeWidth="5" strokeLinecap="round">
            <path d="m23 18-10 8 2 11m8-19 10 8-2 11M18 35l-8 9m18-9 8 9" />
          </g>
          <rect x="14" y="24" width="18" height="24" rx="7" fill="#3a414a" />
          <rect x="7" y="43" width="32" height="28" rx="13" fill="#aa675e" />
          <path d="M14 55h18" stroke="#e6c59a" strokeWidth="3" strokeLinecap="round" />
          <circle cx="18" cy="55" r="2" fill="#faf0d5" />
          <circle cx="28" cy="55" r="2" fill="#faf0d5" />
          <path d="M19 64h8" stroke="#713f3b" strokeWidth="1" />
        </svg>
      )}
      {wave && (
        <span className="web-speech" role="status">
          With great curiosity comes
          <br />
          another side project.
        </span>
      )}
    </button>
  );
}
export function InfluenceSymbol({
  symbol,
  accent = '#e7b66e',
}: {
  symbol: string;
  accent?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="influence-symbol"
      style={{ '--symbol-accent': accent } as CSSProperties}
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="47" fill="none" stroke="currentColor" strokeOpacity=".2" />
      {symbol === 'core' ? (
        <g fill="none" stroke="currentColor">
          <circle cx="60" cy="60" r="31" />
          <circle cx="60" cy="60" r="22" strokeDasharray="2 6" />
          <path d="m60 40 18 32H42z" />
        </g>
      ) : symbol === 'infinity' ? (
        <path
          d="M60 60C25 14 9 100 43 72L77 48c34-28 18 58-17 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ) : symbol === 'web' ? (
        <g stroke="currentColor" fill="none">
          <path d="M60 19v82M19 60h82M31 31l58 58M31 89l58-58" />
          <path d="m60 29 22 9 9 22-9 22-22 9-22-9-9-22 9-22zM60 45l11 4 4 11-4 11-11 4-11-4-4-11 4-11z" />
        </g>
      ) : symbol === 'leaf' ? (
        <g stroke="currentColor" fill="none">
          <path d="M35 85q-15-51 50-50Q88 93 35 85Zm0 0 39-39M49 71l-5-20m5 20 23 1" />
        </g>
      ) : symbol === 'sun' ? (
        <g stroke="currentColor" fill="none">
          <circle cx="60" cy="60" r="19" />
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M60 24v11" transform={`rotate(${i * 45} 60 60)`} />
          ))}
        </g>
      ) : (
        <path
          d="m60 22 8 25 24-9-15 22 18 14-28-3-7 27-9-27-26 3 17-17-13-20 23 10z"
          fill="none"
          stroke="currentColor"
        />
      )}
    </svg>
  );
}

export function InfluenceArt({
  id,
  symbol,
  accent,
}: {
  id: string;
  symbol: string;
  accent?: string;
}) {
  const [failed, setFailed] = useState(false);
  const asset = characterAssets[id];
  if (asset?.approved && !failed) {
    return (
      <img
        className="influence-approved-art"
        src={asset.src}
        alt={asset.alt}
        width="160"
        height="160"
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    );
  }
  return <InfluenceSymbol symbol={symbol} accent={accent} />;
}
