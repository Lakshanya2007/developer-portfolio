import { C, MONO } from './palette';

const states = [
  { cx: 168, label: 'APPLIED' },
  { cx: 286, label: 'SCREENING' },
  { cx: 404, label: 'INTERVIEW' },
  { cx: 522, label: 'OFFER' },
];
const roles = ['candidate', 'recruiter', 'recruiter', 'recruiter'];

export function RecruitmentVisual() {
  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label="Illustrative state diagram of a recruitment workflow: validation, then applied, screening, interview and offer states, with a rejected state and role permissions on each transition"
    >
      <defs>
        <marker id="rp-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L8 4L0 8Z" fill={C.ivory} fillOpacity="0.65" />
        </marker>
        <marker id="rp-arrow-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L8 4L0 8Z" fill={C.burgundyText} />
        </marker>
      </defs>
      <rect width="640" height="400" fill={C.panel} />
      <rect width="640" height="32" fill={C.panel2} />
      <rect x="14" y="12" width="8" height="8" fill={C.burgundy} />
      <text x="30" y="21" fill={C.ivory} fillOpacity="0.75" fontFamily={MONO} fontSize="10.5">
        candidate-workflow // illustrative
      </text>
      <text x="626" y="21" textAnchor="end" fill={C.burgundyText} fontFamily={MONO} fontSize="10">
        SIMULATION
      </text>

      {/* swim lane hints */}
      <rect x="16" y="60" width="608" height="150" fill={C.bg} stroke={C.ivory} strokeOpacity="0.12" />
      <text x="28" y="80" fill={C.ivory} fillOpacity="0.55" fontFamily={MONO} fontSize="9.5">
        STATUS TRANSITIONS
      </text>

      {/* validation gate */}
      <path d="M64 120 L98 150 L64 180 L30 150 Z" fill={C.violet} fillOpacity="0.22" stroke={C.violet} />
      <text x="64" y="153" textAnchor="middle" fill={C.ivory} fontFamily={MONO} fontSize="9.5">
        VALIDATE
      </text>
      <line x1="100" y1="150" x2="116" y2="150" stroke={C.ivory} strokeOpacity="0.65" markerEnd="url(#rp-arrow)" />

      {states.map((s, i) => (
        <g key={s.label}>
          <rect
            x={s.cx - 48}
            y="128"
            width="96"
            height="44"
            fill={i === 3 ? C.violet : C.panel2}
            fillOpacity={i === 3 ? 0.28 : 1}
            stroke={i === 3 ? C.violet : C.ivory}
            strokeOpacity={i === 3 ? 1 : 0.28}
          />
          <text x={s.cx} y="154" textAnchor="middle" fill={C.ivory} fontFamily={MONO} fontSize="10.5">
            {s.label}
          </text>
          {i < 3 && (
            <line x1={s.cx + 50} y1="150" x2={s.cx + 68} y2="150" stroke={C.ivory} strokeOpacity="0.65" markerEnd="url(#rp-arrow)" />
          )}
          <text
            x={i === 0 ? s.cx - 62 : s.cx - 59}
            y="116"
            textAnchor="middle"
            fill={roles[i] === 'candidate' ? C.violetText : C.burgundyText}
            fontFamily={MONO}
            fontSize="9.5"
          >
            {roles[i]}
          </text>
        </g>
      ))}

      {/* rejected branch */}
      {[286, 404].map((x) => (
        <path key={x} d={`M${x} 174 L${x} 214 L${x < 340 ? 330 : 360} 232`} fill="none" stroke={C.burgundyText} strokeOpacity="0.8" strokeDasharray="4 4" markerEnd="url(#rp-arrow-b)" />
      ))}
      <rect x="296" y="236" width="128" height="44" fill={C.burgundy} fillOpacity="0.4" stroke={C.burgundyText} />
      <text x="360" y="262" textAnchor="middle" fill={C.ivory} fontFamily={MONO} fontSize="10.5">
        REJECTED
      </text>

      {/* roles legend */}
      <rect x="16" y="304" width="608" height="80" fill={C.bg} stroke={C.ivory} strokeOpacity="0.12" />
      <text x="28" y="324" fill={C.ivory} fillOpacity="0.55" fontFamily={MONO} fontSize="9.5">
        ON EVERY TRANSITION
      </text>
      {[
        ['01', 'input is validated'],
        ['02', 'transition must be allowed'],
        ['03', 'role must have permission'],
      ].map(([n, t], i) => (
        <g key={n}>
          <rect x={28 + i * 198} y="338" width="22" height="22" fill={i === 2 ? C.burgundy : C.violet} fillOpacity="0.35" stroke={i === 2 ? C.burgundyText : C.violet} />
          <text x={39 + i * 198} y="353" textAnchor="middle" fill={C.ivory} fontFamily={MONO} fontSize="9">
            {n}
          </text>
          <text x={58 + i * 198} y="353" fill={C.ivory} fillOpacity="0.8" fontFamily={MONO} fontSize="10">
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}
