import { useState, type CSSProperties } from 'react';
import type { Project } from '../types/content';
export function ProjectVisual({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const media = project.media?.find((item) => item.approved);
  if (media && !failed) {
    return (
      <figure className="project-approved-media">
        <img
          src={media.src}
          alt={media.alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
        <figcaption>{media.caption}</figcaption>
      </figure>
    );
  }
  return (
    <div
      className={`project-visual visual-${project.visual} ${compact ? 'is-compact' : ''}`}
      style={{ '--project-accent': project.accent } as CSSProperties}
    >
      <div className="visual-meta">
        <span>
          {project.visual === 'orbit'
            ? 'ORBITAL OBSERVATION'
            : project.visual === 'brand'
              ? 'BRAND CONCEPT'
              : 'SYSTEM STUDY'}
        </span>
        <span>ILLUSTRATIVE SCHEMATIC</span>
      </div>
      {project.visual === 'orbit' ? (
        <svg
          viewBox="0 0 600 340"
          role="img"
          aria-label="Illustrative Earth and orbital paths; not live telemetry"
        >
          <defs>
            <radialGradient id={`sphere-${project.slug}`} cx=".35" cy=".3">
              <stop stopColor="#477c89" stopOpacity=".7" />
              <stop offset="1" stopColor="#16242c" />
            </radialGradient>
            <clipPath id={`clip-${project.slug}`}>
              <circle cx="300" cy="165" r="88" />
            </clipPath>
          </defs>
          <g fill="none" stroke="currentColor" strokeOpacity=".07">
            {[60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => (
              <path key={x} d={`M${x} 20V320`} />
            ))}
            {[60, 110, 160, 210, 260].map((y) => (
              <path key={y} d={`M20 ${y}H580`} />
            ))}
          </g>
          <circle
            cx="300"
            cy="165"
            r="88"
            fill={`url(#sphere-${project.slug})`}
            stroke="currentColor"
            strokeOpacity=".45"
          />
          <g
            clipPath={`url(#clip-${project.slug})`}
            stroke="currentColor"
            fill="none"
            strokeOpacity=".25"
          >
            {[18, 43, 66, 87].map((r) => (
              <ellipse key={r} cx="300" cy="165" rx={r} ry="88" />
            ))}
            {[100, 130, 165, 200, 230].map((y) => (
              <ellipse key={y} cx="300" cy={y} rx="88" ry="12" />
            ))}
          </g>
          <g fill="none" stroke="currentColor">
            <ellipse
              cx="300"
              cy="165"
              rx="232"
              ry="56"
              transform="rotate(-26 300 165)"
              strokeOpacity=".6"
            />
            <ellipse
              cx="300"
              cy="165"
              rx="177"
              ry="67"
              transform="rotate(38 300 165)"
              strokeOpacity=".25"
              strokeDasharray="3 6"
            />
          </g>
          <circle cx="505" cy="73" r="3" fill="currentColor" />
          <path d="M515 73h37v-20" fill="none" stroke="currentColor" strokeOpacity=".6" />
          <text x="486" y="42" fill="currentColor" fontFamily="monospace" fontSize="9">
            ORION / 01
          </text>
          <circle cx="167" cy="77" r="2" fill="#d5ac77" />
          <text x="25" y="315" fill="currentColor" opacity=".6" fontFamily="monospace" fontSize="9">
            EARTH / DEBRIS / ORBIT
          </text>
        </svg>
      ) : project.visual === 'brand' ? (
        <div className="brand-visual">
          <span>CENTAURA</span>
          <small>FRAGRANCE. REIMAGINED.</small>
          <div className="brand-ring" />
          <em>
            A little aura,
            <br />
            everywhere.
          </em>
        </div>
      ) : project.visual === 'research' ? (
        <svg
          viewBox="0 0 600 340"
          role="img"
          aria-label="Conceptual forecasting diagram; no real research results are plotted"
        >
          <g stroke="currentColor" strokeOpacity=".12">
            {[80, 130, 180, 230, 280].map((y) => (
              <path key={y} d={`M65 ${y}H535`} />
            ))}
            <path d="M65 60v220h470" fill="none" />
          </g>
          <path
            d="m65 225 42-19 43 14 42-45 43 17 42-36 43 6 42-43 43 18 42-39 43 12 43-28"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="m447 98 86-33v54z" fill="currentColor" fillOpacity=".06" />
          <path d="m447 98 86-13" fill="none" stroke="currentColor" strokeDasharray="4 5" />
          <text x="65" y="312" fill="currentColor" fontSize="9" fontFamily="monospace">
            QUESTION / MODEL / EVALUATE
          </text>
        </svg>
      ) : project.visual === 'campus' || project.visual === 'graph' ? (
        <svg viewBox="0 0 600 340" role="img" aria-label="Illustrative connected knowledge nodes">
          <g stroke="currentColor" fill="none" strokeOpacity=".32">
            <path d="m100 170 100-85 100 85 100-85 100 85-100 85-100-85-100 85-100-85M200 85v170M400 85v170M100 170h400" />
          </g>
          {[
            [100, 170],
            [200, 85],
            [300, 170],
            [400, 85],
            [500, 170],
            [200, 255],
            [400, 255],
          ].map(([x, y], i) => (
            <g key={i}>
              <rect
                x={x - 19}
                y={y - 19}
                width="38"
                height="38"
                rx="7"
                fill="#202625"
                stroke="currentColor"
                strokeOpacity=".7"
              />
              <text
                x={x}
                y={y + 4}
                fill="currentColor"
                fontSize="10"
                textAnchor="middle"
                fontFamily="monospace"
              >
                0{i + 1}
              </text>
            </g>
          ))}
        </svg>
      ) : project.visual === 'ledger' ? (
        <div className="ledger-study">
          <div className="ledger-heading">
            <span>RELATIONAL MODEL</span>
            <i>LOAN MANAGEMENT</i>
          </div>
          {['CUSTOMER', 'LOAN', 'COLLATERAL', 'PAYMENT'].map((n, i) => (
            <div className="ledger-row" key={n}>
              <span>0{i + 1}</span>
              <strong>{n}</strong>
              <span className="ledger-line" />
              <i>{i === 0 ? 'ONE' : 'MANY'}</i>
            </div>
          ))}
          <span className="ledger-foot">A MODEL OF CONNECTED WORKFLOWS</span>
        </div>
      ) : (
        <div className="pipeline-study">
          <div className="pipeline-title">
            {project.visual === 'pipeline' ? (
              <>
                XLSX <span>→</span> SQL
              </>
            ) : project.visual === 'planner' ? (
              <>
                PLAN <span>↔</span> LIFE
              </>
            ) : project.visual === 'cloud' ? (
              <>
                COMPUTE <span>·</span> CONNECT
              </>
            ) : (
              <>
                LOCAL <span>↔</span> SYNC
              </>
            )}
          </div>
          <div className="pipeline-steps">
            {project.architecture.slice(0, 4).map((s, i) => (
              <div key={s}>
                <span>0{i + 1}</span>
                <strong>{s}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
      <span className="visual-corner" aria-hidden="true">
        +
      </span>
    </div>
  );
}
