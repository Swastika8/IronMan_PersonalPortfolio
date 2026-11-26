import { useState, type CSSProperties } from 'react';
import { CodeXml, Palette, BookOpen, Compass, Sparkles, Braces } from 'lucide-react';
const facets = [
  {
    name: 'Engineer',
    label: 'SYSTEMS & SOFTWARE',
    description: 'Building things that work. Understanding why they do.',
    icon: CodeXml,
    color: '#e8b976',
    x: 50,
    y: 5,
  },
  {
    name: 'Designer',
    label: 'DESIGN & EXPRESSION',
    description: 'Finding the shape, hierarchy, and feeling of an idea.',
    icon: Palette,
    color: '#c79e98',
    x: 92,
    y: 29,
  },
  {
    name: 'Storyteller',
    label: 'WORDS & WORLDS',
    description: 'Making room for writing and the stories that shaped me.',
    icon: BookOpen,
    color: '#a9b8d1',
    x: 90,
    y: 75,
  },
  {
    name: 'Explorer',
    label: 'CURIOSITY & POSSIBILITY',
    description: 'Japanese, new places, and questions outside the syllabus.',
    icon: Compass,
    color: '#b3c3a3',
    x: 50,
    y: 97,
  },
  {
    name: 'Marvel kid',
    label: 'THE ORIGINAL SPARK',
    description: 'Tony Stark made engineering feel possible and exciting.',
    icon: Sparkles,
    color: '#d58a73',
    x: 9,
    y: 75,
  },
  {
    name: 'Learner',
    label: 'WORK IN PROGRESS',
    description: 'Not finished. Not supposed to be. Back to the next question.',
    icon: Braces,
    color: '#91bfc0',
    x: 7,
    y: 29,
  },
];
export function IdentityOrbit() {
  const [selected, setSelected] = useState(0);
  const facet = facets[selected];
  return (
    <div className="identity-orbit" style={{ '--orbit-accent': facet.color } as CSSProperties}>
      <svg viewBox="0 0 600 560" className="orbit-geometry" aria-hidden="true">
        <defs>
          <radialGradient id="identity-glow">
            <stop stopColor="#d8b884" stopOpacity=".1" />
            <stop offset="1" stopColor="#d8b884" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="275" r="227" fill="url(#identity-glow)" />
        <g fill="none" stroke="currentColor">
          <circle cx="300" cy="275" r="214" strokeOpacity=".17" />
          <circle cx="300" cy="275" r="162" strokeOpacity=".2" strokeDasharray="1 7" />
          <ellipse
            cx="300"
            cy="275"
            rx="242"
            ry="85"
            transform="rotate(-34 300 275)"
            strokeOpacity=".4"
          />
          <ellipse
            cx="300"
            cy="275"
            rx="232"
            ry="104"
            transform="rotate(41 300 275)"
            strokeOpacity=".18"
          />
          <ellipse
            cx="300"
            cy="275"
            rx="138"
            ry="190"
            transform="rotate(21 300 275)"
            strokeOpacity=".13"
          />
        </g>
        <g className="orbit-revolve">
          <circle cx="300" cy="61" r="3" fill="currentColor" />
          <circle cx="300" cy="61" r="10" fill="none" stroke="currentColor" strokeOpacity=".25" />
          <circle cx="490" cy="375" r="2" fill="#8fc1c6" />
        </g>
        <path d="M284 275h32M300 259v32" stroke="currentColor" strokeOpacity=".15" />
      </svg>
      <div className="orbit-center" aria-live="polite">
        <span>SWASTIKA / 0{selected + 1}</span>
        <strong>{facet.name}</strong>
        <p>{facet.description}</p>
        <small>{facet.label}</small>
      </div>
      {facets.map((f, i) => (
        <button
          key={f.name}
          className={`orbit-facet ${selected === i ? 'is-selected' : ''}`}
          style={{ left: `${f.x}%`, top: `${f.y}%` } as CSSProperties}
          aria-pressed={selected === i}
          onClick={() => setSelected(i)}
        >
          <span>
            <f.icon size={16} strokeWidth={1.4} />
          </span>
          <strong>{f.name}</strong>
        </button>
      ))}
      <span className="orbit-coordinate">IDENTITY IS NOT A SINGLE COORDINATE.</span>
    </div>
  );
}
