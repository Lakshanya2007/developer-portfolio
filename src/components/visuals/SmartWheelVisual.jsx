import { C, MONO } from './palette';

const rows = [
  { chip: 'REPORTED', tone: 'burgundy', w1: 120, w2: 84 },
  { chip: 'VERIFIED', tone: 'violet', w1: 98, w2: 110 },
  { chip: 'UPDATED', tone: 'outline', w1: 130, w2: 70 },
  { chip: 'REPORTED', tone: 'burgundy', w1: 86, w2: 96 },
];

const pins = [
  [70, 110, 'violet'],
  [132, 168, 'burgundy'],
  [196, 96, 'violet'],
  [236, 214, 'burgundy'],
  [98, 236, 'violet'],
];

export function SmartWheelVisual() {
  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label="Illustrative diagram of an accessibility dashboard with a barrier map, an incident list and a report, verify, update, monitor flow"
    >
      <defs>
        <marker id="sw-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L8 4L0 8Z" fill={C.ivory} fillOpacity="0.6" />
        </marker>
      </defs>
      <rect width="640" height="400" fill={C.panel} />
      {/* title bar */}
      <rect width="640" height="32" fill={C.panel2} />
      <rect x="14" y="12" width="8" height="8" fill={C.violet} />
      <text x="30" y="21" fill={C.ivory} fillOpacity="0.75" fontFamily={MONO} fontSize="10.5">
        accessibility-dashboard // illustrative
      </text>
      <text x="626" y="21" textAnchor="end" fill={C.burgundyText} fontFamily={MONO} fontSize="10">
        SAMPLE DATA
      </text>

      {/* map panel */}
      <rect x="16" y="48" width="286" height="244" fill={C.bg} stroke={C.ivory} strokeOpacity="0.14" />
      <text x="28" y="68" fill={C.ivory} fillOpacity="0.6" fontFamily={MONO} fontSize="9.5">
        BARRIER MAP
      </text>
      <g stroke={C.ivory} strokeOpacity="0.1">
        {[100, 150, 200, 250].map((x) => (
          <line key={`v${x}`} x1={x} y1="78" x2={x} y2="284" />
        ))}
        {[110, 160, 210, 260].map((y) => (
          <line key={`h${y}`} x1="24" y1={y} x2="294" y2={y} />
        ))}
      </g>
      <path d="M24 250 L96 196 L170 196 L222 130 L294 112" fill="none" stroke={C.ivory} strokeOpacity="0.32" strokeWidth="1.5" />
      <path d="M60 84 L112 160 L112 284" fill="none" stroke={C.ivory} strokeOpacity="0.22" strokeWidth="1.5" />
      {pins.map(([x, y, tone]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="11" fill="none" stroke={tone === 'violet' ? C.violet : C.burgundy} strokeOpacity="0.5" />
          <rect x={x - 4} y={y - 4} width="8" height="8" fill={tone === 'violet' ? C.violet : C.burgundy} />
        </g>
      ))}

      {/* incident list */}
      <rect x="318" y="48" width="306" height="244" fill={C.bg} stroke={C.ivory} strokeOpacity="0.14" />
      <text x="330" y="68" fill={C.ivory} fillOpacity="0.6" fontFamily={MONO} fontSize="9.5">
        INCIDENT REPORTS
      </text>
      {rows.map((r, i) => {
        const y = 80 + i * 52;
        const stroke = r.tone === 'burgundy' ? C.burgundy : C.violet;
        return (
          <g key={i}>
            <rect x="330" y={y} width="282" height="44" fill={C.panel2} stroke={C.ivory} strokeOpacity="0.1" />
            <rect x="330" y={y} width="3" height="44" fill={stroke} />
            <rect x="344" y={y + 12} width={r.w1} height="6" fill={C.ivory} fillOpacity="0.5" />
            <rect x="344" y={y + 26} width={r.w2} height="5" fill={C.ivory} fillOpacity="0.2" />
            <rect
              x="528"
              y={y + 13}
              width="72"
              height="18"
              fill={r.tone === 'outline' ? 'none' : stroke}
              fillOpacity={r.tone === 'outline' ? 0 : 0.28}
              stroke={stroke}
            />
            <text x="564" y={y + 25.5} textAnchor="middle" fill={C.ivory} fontFamily={MONO} fontSize="9">
              {r.chip}
            </text>
          </g>
        );
      })}

      {/* flow */}
      <text x="16" y="318" fill={C.ivory} fillOpacity="0.55" fontFamily={MONO} fontSize="9.5">
        REPORTING WORKFLOW
      </text>
      {['REPORT', 'VERIFY', 'UPDATE', 'MONITOR'].map((label, i) => {
        const x = 16 + i * 158;
        return (
          <g key={label}>
            <rect x={x} y="328" width="118" height="44" fill={i === 1 ? C.violet : C.panel2} fillOpacity={i === 1 ? 0.3 : 1} stroke={i === 1 ? C.violet : C.ivory} strokeOpacity={i === 1 ? 1 : 0.2} />
            <text x={x + 59} y="354" textAnchor="middle" fill={C.ivory} fontFamily={MONO} fontSize="11">
              {`0${i + 1} ${label}`}
            </text>
            {i < 3 && (
              <line x1={x + 120} y1="350" x2={x + 156} y2="350" stroke={C.ivory} strokeOpacity="0.5" markerEnd="url(#sw-arrow)" />
            )}
          </g>
        );
      })}
    </svg>
  );
}
