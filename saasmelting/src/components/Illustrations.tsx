export function FlowDiagram() {
  return (
    <svg viewBox="0 0 700 180" className="illustration flow-diagram">
      {/* Phase 1 */}
      <g>
        <rect x="20" y="40" width="280" height="100" rx="12" fill="#E9F3FC" stroke="#4A5C77" strokeWidth="2" />
        <text x="160" y="75" textAnchor="middle" fill="#25313B" fontSize="14" fontWeight="600">Fase 1</text>
        <text x="160" y="100" textAnchor="middle" fill="#25313B" fontSize="18" fontWeight="700">Assessment</text>
        <text x="160" y="125" textAnchor="middle" fill="#4A5C77" fontSize="13">Business Case & ROI</text>
      </g>

      {/* Arrow */}
      <g>
        <path d="M320 90 L380 90" stroke="#4A5C77" strokeWidth="2" strokeDasharray="6 4" />
        <polygon points="380,90 370,85 370,95" fill="#4A5C77" />
        <text x="350" y="75" textAnchor="middle" fill="#4A5C77" fontSize="11">se conviene</text>
      </g>

      {/* Phase 2 */}
      <g>
        <rect x="400" y="40" width="280" height="100" rx="12" fill="#25313B" stroke="#25313B" strokeWidth="2" />
        <text x="540" y="75" textAnchor="middle" fill="#E9F3FC" fontSize="14" fontWeight="600">Fase 2</text>
        <text x="540" y="100" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="700">Build AI-Driven</text>
        <text x="540" y="125" textAnchor="middle" fill="#B8C4D1" fontSize="13">Sviluppo & Migrazione</text>
      </g>

      {/* Decision diamond */}
      <g transform="translate(350, 150)">
        <polygon points="0,-15 20,0 0,15 -20,0" fill="#4A5C77" />
      </g>
    </svg>
  )
}

export function AICodeIllustration() {
  return (
    <svg viewBox="0 0 400 240" className="illustration ai-code">
      {/* Code window */}
      <g>
        <rect x="40" y="20" width="200" height="160" rx="8" fill="#25313B" />
        {/* Window dots */}
        <circle cx="58" cy="38" r="5" fill="#E9F3FC" opacity="0.4" />
        <circle cx="75" cy="38" r="5" fill="#E9F3FC" opacity="0.4" />
        <circle cx="92" cy="38" r="5" fill="#E9F3FC" opacity="0.4" />

        {/* Code lines */}
        <rect x="55" y="60" width="80" height="8" rx="2" fill="#4A5C77" />
        <rect x="55" y="76" width="120" height="8" rx="2" fill="#2563eb" opacity="0.7" />
        <rect x="55" y="92" width="100" height="8" rx="2" fill="#4A5C77" />
        <rect x="70" y="108" width="90" height="8" rx="2" fill="#4A5C77" opacity="0.6" />
        <rect x="70" y="124" width="70" height="8" rx="2" fill="#2563eb" opacity="0.5" />
        <rect x="55" y="140" width="60" height="8" rx="2" fill="#4A5C77" />
        <rect x="55" y="156" width="110" height="8" rx="2" fill="#4A5C77" opacity="0.4" />
      </g>

      {/* AI Brain / Chip */}
      <g transform="translate(300, 100)">
        {/* Central chip */}
        <rect x="-40" y="-40" width="80" height="80" rx="8" fill="#E9F3FC" stroke="#4A5C77" strokeWidth="2" />

        {/* Inner circuit pattern */}
        <circle cx="0" cy="0" r="20" fill="none" stroke="#2563eb" strokeWidth="2" />
        <circle cx="0" cy="0" r="8" fill="#2563eb" />

        {/* Connection lines */}
        <line x1="-40" y1="0" x2="-55" y2="0" stroke="#4A5C77" strokeWidth="2" />
        <line x1="40" y1="0" x2="55" y2="0" stroke="#4A5C77" strokeWidth="2" />
        <line x1="0" y1="-40" x2="0" y2="-55" stroke="#4A5C77" strokeWidth="2" />
        <line x1="0" y1="40" x2="0" y2="55" stroke="#4A5C77" strokeWidth="2" />

        {/* Corner connections */}
        <line x1="-28" y1="-40" x2="-28" y2="-50" stroke="#4A5C77" strokeWidth="1.5" />
        <line x1="28" y1="-40" x2="28" y2="-50" stroke="#4A5C77" strokeWidth="1.5" />
        <line x1="-28" y1="40" x2="-28" y2="50" stroke="#4A5C77" strokeWidth="1.5" />
        <line x1="28" y1="40" x2="28" y2="50" stroke="#4A5C77" strokeWidth="1.5" />

        {/* Dots at ends */}
        <circle cx="-55" cy="0" r="4" fill="#4A5C77" />
        <circle cx="55" cy="0" r="4" fill="#4A5C77" />
        <circle cx="0" cy="-55" r="4" fill="#4A5C77" />
        <circle cx="0" cy="55" r="4" fill="#4A5C77" />
      </g>

      {/* Connecting flow */}
      <g>
        <path
          d="M240 100 Q260 100 270 100"
          stroke="#2563eb"
          strokeWidth="2"
          fill="none"
          strokeDasharray="4 3"
        />
        <animateMotion dur="2s" repeatCount="indefinite">
          <mpath href="#flowPath" />
        </animateMotion>
      </g>

      {/* Sparkles */}
      <g fill="#2563eb">
        <circle cx="270" cy="60" r="3" opacity="0.6" />
        <circle cx="285" cy="140" r="2" opacity="0.4" />
        <circle cx="255" cy="150" r="2.5" opacity="0.5" />
      </g>
    </svg>
  )
}

export function BuildProcessDiagram() {
  return (
    <svg viewBox="0 0 700 260" className="illustration build-process">
      {/* Three pillars */}

      {/* Pillar 1: AI-First Development */}
      <g>
        <rect x="20" y="20" width="200" height="120" rx="8" fill="#25313B" />
        {/* AI icon */}
        <circle cx="120" cy="55" r="18" fill="none" stroke="#2563eb" strokeWidth="2" />
        <circle cx="120" cy="55" r="6" fill="#2563eb" />
        <line x1="102" y1="55" x2="93" y2="55" stroke="#2563eb" strokeWidth="2" />
        <line x1="138" y1="55" x2="147" y2="55" stroke="#2563eb" strokeWidth="2" />
        <line x1="120" y1="37" x2="120" y2="28" stroke="#2563eb" strokeWidth="2" />
        <line x1="120" y1="73" x2="120" y2="82" stroke="#2563eb" strokeWidth="2" />
        <text x="120" y="105" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">AI-First</text>
        <text x="120" y="120" textAnchor="middle" fill="#B8C4D1" fontSize="10">Development</text>
      </g>

      {/* Pillar 2: Architettura Moderna */}
      <g>
        <rect x="250" y="20" width="200" height="120" rx="8" fill="#25313B" />
        {/* Cloud/Architecture icon */}
        <path d="M320 45 L320 70 M300 55 L340 55 M290 70 L350 70 L350 75 L290 75 Z"
              stroke="#2563eb" strokeWidth="2" fill="none" />
        <rect x="295" y="75" width="15" height="8" fill="#2563eb" opacity="0.6" />
        <rect x="315" y="75" width="15" height="8" fill="#2563eb" opacity="0.8" />
        <rect x="335" y="75" width="15" height="8" fill="#2563eb" opacity="0.6" />
        <text x="350" y="105" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">Architettura</text>
        <text x="350" y="120" textAnchor="middle" fill="#B8C4D1" fontSize="10">Moderna</text>
      </g>

      {/* Pillar 3: Migrazione Gestita */}
      <g>
        <rect x="480" y="20" width="200" height="120" rx="8" fill="#25313B" />
        {/* Migration arrow icon */}
        <rect x="530" y="45" width="40" height="25" rx="4" fill="none" stroke="#4A5C77" strokeWidth="2" />
        <path d="M585 57 L610 57 M600 47 L610 57 L600 67" stroke="#2563eb" strokeWidth="2" fill="none" />
        <rect x="615" y="45" width="40" height="25" rx="4" fill="none" stroke="#2563eb" strokeWidth="2" />
        <text x="580" y="105" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">Migrazione</text>
        <text x="580" y="120" textAnchor="middle" fill="#B8C4D1" fontSize="10">Gestita</text>
      </g>

      {/* Connecting line */}
      <line x1="350" y1="140" x2="350" y2="160" stroke="#4A5C77" strokeWidth="2" />

      {/* Go-live label */}
      <text x="350" y="175" textAnchor="middle" fill="#4A5C77" fontSize="10" fontWeight="600">GO-LIVE</text>

      {/* Fork to two options */}
      <path d="M350 180 L350 190 M350 190 L200 190 L200 200 M350 190 L500 190 L500 200"
            stroke="#4A5C77" strokeWidth="2" fill="none" />

      {/* Option 1: Handoff */}
      <g>
        <rect x="100" y="200" width="200" height="45" rx="6" fill="#E9F3FC" stroke="#4A5C77" strokeWidth="1" />
        <text x="200" y="225" textAnchor="middle" fill="#25313B" fontSize="11" fontWeight="600">Handoff completo</text>
        <text x="200" y="238" textAnchor="middle" fill="#4A5C77" fontSize="9">Ownership al cliente</text>
      </g>

      {/* Option 2: Manutenzione */}
      <g>
        <rect x="400" y="200" width="200" height="45" rx="6" fill="#E9F3FC" stroke="#4A5C77" strokeWidth="1" />
        <text x="500" y="225" textAnchor="middle" fill="#25313B" fontSize="11" fontWeight="600">Manutenzione gestita</text>
        <text x="500" y="238" textAnchor="middle" fill="#4A5C77" fontSize="9">Continuità con Buildo</text>
      </g>

      {/* OR label */}
      <circle cx="350" cy="222" r="12" fill="#ffffff" stroke="#4A5C77" strokeWidth="1" />
      <text x="350" y="226" textAnchor="middle" fill="#4A5C77" fontSize="9" fontWeight="600">o</text>
    </svg>
  )
}

export function CostComparisonChart() {
  return (
    <svg viewBox="0 0 600 280" className="illustration cost-chart">
      {/* Y axis */}
      <line x1="60" y1="30" x2="60" y2="220" stroke="#B8C4D1" strokeWidth="1" />

      {/* X axis */}
      <line x1="60" y1="220" x2="560" y2="220" stroke="#B8C4D1" strokeWidth="1" />

      {/* Y axis label */}
      <text x="25" y="125" textAnchor="middle" fill="#4A5C77" fontSize="12" transform="rotate(-90, 25, 125)">Costo cumulativo</text>

      {/* X axis labels */}
      <text x="100" y="245" textAnchor="middle" fill="#4A5C77" fontSize="11">Anno 1</text>
      <text x="200" y="245" textAnchor="middle" fill="#4A5C77" fontSize="11">Anno 2</text>
      <text x="300" y="245" textAnchor="middle" fill="#4A5C77" fontSize="11">Anno 3</text>
      <text x="400" y="245" textAnchor="middle" fill="#4A5C77" fontSize="11">Anno 4</text>
      <text x="500" y="245" textAnchor="middle" fill="#4A5C77" fontSize="11">Anno 5</text>

      {/* SaaS line (steeper, continuous cost) */}
      <path
        d="M60 200 L160 160 L260 120 L360 80 L460 40 L560 0"
        stroke="#ef4444"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />

      {/* Custom line (initial spike, then flatter) */}
      <path
        d="M60 200 L100 140 L160 130 L260 110 L360 90 L460 70 L560 50"
        stroke="#2563eb"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />

      {/* Break-even point */}
      <circle cx="200" cy="120" r="6" fill="#25313B" />
      <text x="200" y="105" textAnchor="middle" fill="#25313B" fontSize="11" fontWeight="600">Break-even</text>

      {/* Savings area (simplified) */}
      <path
        d="M200 120 L260 120 L260 110 L200 120"
        fill="#2563eb"
        opacity="0.1"
      />

      {/* Legend */}
      <g transform="translate(400, 260)">
        <line x1="0" y1="0" x2="30" y2="0" stroke="#ef4444" strokeWidth="3" />
        <text x="40" y="4" fill="#4A5C77" fontSize="11">SaaS</text>

        <line x1="100" y1="0" x2="130" y2="0" stroke="#2563eb" strokeWidth="3" />
        <text x="140" y="4" fill="#4A5C77" fontSize="11">Custom</text>
      </g>
    </svg>
  )
}
