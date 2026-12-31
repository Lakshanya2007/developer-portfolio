import { C, MONO } from './palette';

export function BankVisual() {
  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label="Illustrative architecture diagram: a client sends transaction records over a socket to a server, which evaluates them with SymPy and a finite-state workflow ending in ANALYZED or REJECTED"
    >
      <defs>
        <marker id="bk-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L8 4L0 8Z" fill={C.ivory} fillOpacity="0.7" />
        </marker>
        <marker id="bk-arrow-v" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L8 4L0 8Z" fill={C.violetText} />
        </marker>
        <marker id="bk-arrow-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L8 4L0 8Z" fill={C.burgundyText} />
        </marker>
      </defs>
      <rect width="640" height="400" fill={C.panel} />
      <rect width="640" height="32" fill={C.panel2} />
      <rect x="14" y="12" width="8" height="8" fill={C.violet} />
      <rect x="26" y="12" width="8" height="8" fill={C.burgundy} />
      <text x="42" y="21" fill={C.ivory} fillOpacity="0.75" fontFamily={MONO} fontSize="10.5">
        client-server-architecture // illustrative
      </text>

      {/* client */}
      <rect x="20" y="70" width="140" height="270" fill={C.bg} stroke={C.ivory} strokeOpacity="0.2" />
      <text x="34" y="92" fill={C.ivory} fontFamily={MONO} fontSize="11">
        CLIENT
      </text>
      <text x="34" y="108" fill={C.ivory} fillOpacity="0.5" fontFamily={MONO} fontSize="8.5">
        structured records
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="34" y={128 + i * 38} width="112" height="28" fill={C.panel2} stroke={C.ivory} strokeOpacity="0.14" />
          <rect x="42" y={137 + i * 38} width={60 - i * 6} height="4" fill={C.ivory} fillOpacity="0.45" />
          <rect x="42" y={146 + i * 38} width={84 - i * 8} height="3" fill={C.ivory} fillOpacity="0.2" />
        </g>
      ))}

      {/* socket links */}
      <line x1="162" y1="150" x2="262" y2="150" stroke={C.violetText} strokeWidth="1.5" markerEnd="url(#bk-arrow-v)" />
      <text x="212" y="140" textAnchor="middle" fill={C.violetText} fontFamily={MONO} fontSize="9">
        SOCKET
      </text>
      <line x1="262" y1="290" x2="162" y2="290" stroke={C.ivory} strokeOpacity="0.6" strokeDasharray="4 4" markerEnd="url(#bk-arrow)" />
      <text x="212" y="280" textAnchor="middle" fill={C.ivory} fillOpacity="0.7" fontFamily={MONO} fontSize="9">
        OUTCOME
      </text>

      {/* server */}
      <rect x="264" y="70" width="356" height="270" fill={C.bg} stroke={C.ivory} strokeOpacity="0.2" />
      <text x="278" y="92" fill={C.ivory} fontFamily={MONO} fontSize="11">
        SERVER
      </text>

      <rect x="278" y="120" width="136" height="44" fill={C.panel2} stroke={C.ivory} strokeOpacity="0.28" />
      <text x="346" y="146" textAnchor="middle" fill={C.ivory} fontFamily={MONO} fontSize="10.5">
        RECEIVE
      </text>
      <line x1="346" y1="166" x2="346" y2="196" stroke={C.ivory} strokeOpacity="0.65" markerEnd="url(#bk-arrow)" />

      <rect x="278" y="198" width="136" height="76" fill={C.violet} fillOpacity="0.2" stroke={C.violet} />
      <text x="346" y="222" textAnchor="middle" fill={C.ivory} fontFamily={MONO} fontSize="11">
        SymPy
      </text>
      <text x="346" y="240" textAnchor="middle" fill={C.ivory} fillOpacity="0.7" fontFamily={MONO} fontSize="8.5">
        symbolic / rule
      </text>
      <text x="346" y="253" textAnchor="middle" fill={C.ivory} fillOpacity="0.7" fontFamily={MONO} fontSize="8.5">
        evaluation
      </text>

      {/* FSM outcomes */}
      <rect x="470" y="120" width="136" height="44" fill={C.violet} fillOpacity="0.3" stroke={C.violet} />
      <text x="538" y="146" textAnchor="middle" fill={C.ivory} fontFamily={MONO} fontSize="10.5">
        ANALYZED
      </text>
      <rect x="470" y="236" width="136" height="44" fill={C.burgundy} fillOpacity="0.45" stroke={C.burgundyText} />
      <text x="538" y="262" textAnchor="middle" fill={C.ivory} fontFamily={MONO} fontSize="10.5">
        REJECTED
      </text>
      <path d="M416 236 L440 236 L440 142 L468 142" fill="none" stroke={C.violetText} markerEnd="url(#bk-arrow-v)" />
      <path d="M416 244 L440 244 L440 258 L468 258" fill="none" stroke={C.burgundyText} markerEnd="url(#bk-arrow-b)" />
      <text x="538" y="196" textAnchor="middle" fill={C.ivory} fillOpacity="0.5" fontFamily={MONO} fontSize="8.5">
        FINITE-STATE
      </text>
      <text x="538" y="208" textAnchor="middle" fill={C.ivory} fillOpacity="0.5" fontFamily={MONO} fontSize="8.5">
        WORKFLOW
      </text>

      <text x="278" y="316" fill={C.ivory} fillOpacity="0.5" fontFamily={MONO} fontSize="9">
        every record ends in exactly one outcome
      </text>
      <rect x="20" y="356" width="600" height="28" fill="none" stroke={C.ivory} strokeOpacity="0.12" />
      <text x="320" y="374" textAnchor="middle" fill={C.ivory} fillOpacity="0.55" fontFamily={MONO} fontSize="9.5">
        PYTHON · SOCKET PROGRAMMING · SYMPY
      </text>
    </svg>
  );
}
