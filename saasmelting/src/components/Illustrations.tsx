// ReportAId PLTV Whitepaper Illustrations

const cyan = '#19C6EB'
const cyanDark = '#0EA5C9'
const cyanLight = '#97EEFA'
const cyanBg = '#E0F7FC'
const navy = '#2D3749'
const slate = '#6B7280'
const gray = '#F3F4F6'

export function PatientGapIllustration() {
  return (
    <svg viewBox="0 0 600 200" className="illustration">
      {/* Left side: New Business (bright) */}
      <g>
        <rect x="20" y="40" width="160" height="120" rx="12" fill={cyan} />
        <text x="100" y="85" textAnchor="middle" fill="white" fontSize="14" fontWeight="600">New Business</text>
        <text x="100" y="110" textAnchor="middle" fill="white" fontSize="32" fontWeight="700">100%</text>
        <text x="100" y="135" textAnchor="middle" fill="white" fontSize="11" opacity="0.9">pazienti acquisiti</text>
      </g>

      {/* Arrow with leak */}
      <g>
        <path d="M200 100 L280 100" stroke={slate} strokeWidth="3" strokeDasharray="8 4" />
        <polygon points="280,100 270,94 270,106" fill={slate} />

        {/* Leak drops */}
        <circle cx="220" cy="130" r="6" fill="#EF4444" opacity="0.6" />
        <circle cx="240" cy="145" r="8" fill="#EF4444" opacity="0.5" />
        <circle cx="260" cy="135" r="5" fill="#EF4444" opacity="0.7" />
        <text x="240" y="175" textAnchor="middle" fill="#EF4444" fontSize="10" fontWeight="600">70% persi</text>
      </g>

      {/* Middle: The Void */}
      <g>
        <rect x="300" y="50" width="100" height="100" rx="8" fill={gray} stroke={slate} strokeWidth="2" strokeDasharray="4 4" />
        <text x="350" y="95" textAnchor="middle" fill={slate} fontSize="11" fontWeight="600">Operational</text>
        <text x="350" y="112" textAnchor="middle" fill={slate} fontSize="11" fontWeight="600">Void</text>
        <text x="350" y="135" textAnchor="middle" fill={slate} fontSize="9">?</text>
      </g>

      {/* Arrow to recurring */}
      <g>
        <path d="M420 100 L480 100" stroke={slate} strokeWidth="2" strokeDasharray="8 4" />
        <polygon points="480,100 470,94 470,106" fill={slate} />
      </g>

      {/* Right side: Recurring Business (dim) */}
      <g>
        <rect x="500" y="60" width="80" height="80" rx="8" fill={gray} stroke={slate} strokeWidth="1" />
        <text x="540" y="95" textAnchor="middle" fill={slate} fontSize="11" fontWeight="500">Recurring</text>
        <text x="540" y="115" textAnchor="middle" fill={slate} fontSize="18" fontWeight="600">30%</text>
      </g>
    </svg>
  )
}

export function DataProblemIllustration() {
  return (
    <svg viewBox="0 0 600 180" className="illustration">
      {/* Unstructured data pile */}
      <g>
        {/* PDF icons scattered */}
        <rect x="40" y="60" width="50" height="65" rx="4" fill={gray} stroke={slate} strokeWidth="1" transform="rotate(-5 65 92)" />
        <rect x="70" y="50" width="50" height="65" rx="4" fill={gray} stroke={slate} strokeWidth="1" transform="rotate(8 95 82)" />
        <rect x="55" y="70" width="50" height="65" rx="4" fill={gray} stroke={slate} strokeWidth="1" transform="rotate(-2 80 102)" />
        <rect x="90" y="65" width="50" height="65" rx="4" fill={gray} stroke={slate} strokeWidth="1" transform="rotate(3 115 97)" />

        <text x="80" y="160" textAnchor="middle" fill={navy} fontSize="12" fontWeight="600">80% dati</text>
        <text x="80" y="175" textAnchor="middle" fill={slate} fontSize="10">non strutturati</text>
      </g>

      {/* Barrier */}
      <g>
        <rect x="180" y="30" width="8" height="130" fill="#EF4444" rx="2" />
        <text x="184" y="20" textAnchor="middle" fill="#EF4444" fontSize="10" fontWeight="600">BLOCCO</text>
      </g>

      {/* Traditional systems */}
      <g>
        <rect x="230" y="50" width="120" height="90" rx="8" fill={gray} stroke={slate} strokeWidth="1" />
        <text x="290" y="80" textAnchor="middle" fill={slate} fontSize="10" fontWeight="500">RIS / PACS / CUP</text>
        <text x="290" y="100" textAnchor="middle" fill={slate} fontSize="9">Sistemi Gestionali</text>

        {/* X marks */}
        <g stroke="#EF4444" strokeWidth="2">
          <line x1="260" y1="115" x2="275" y2="130" />
          <line x1="275" y1="115" x2="260" y2="130" />
          <line x1="305" y1="115" x2="320" y2="130" />
          <line x1="320" y1="115" x2="305" y2="130" />
        </g>
      </g>

      {/* Arrow blocked */}
      <g>
        <path d="M370 95 L420 95" stroke={slate} strokeWidth="2" strokeDasharray="4 4" />
      </g>

      {/* Automation (grayed out) */}
      <g opacity="0.4">
        <rect x="440" y="60" width="130" height="70" rx="8" fill={gray} stroke={slate} strokeWidth="1" />
        <text x="505" y="90" textAnchor="middle" fill={slate} fontSize="11">Automazione</text>
        <text x="505" y="108" textAnchor="middle" fill={slate} fontSize="10">impossibile</text>
      </g>
    </svg>
  )
}

export function AIExtractionIllustration() {
  return (
    <svg viewBox="0 0 600 200" className="illustration">
      {/* Medical Report */}
      <g>
        <rect x="30" y="30" width="140" height="140" rx="8" fill="white" stroke={slate} strokeWidth="2" />
        {/* Report lines */}
        <rect x="45" y="50" width="80" height="6" rx="2" fill={slate} opacity="0.3" />
        <rect x="45" y="65" width="110" height="6" rx="2" fill={slate} opacity="0.3" />
        <rect x="45" y="80" width="90" height="6" rx="2" fill={cyan} opacity="0.6" />
        <rect x="45" y="95" width="100" height="6" rx="2" fill={slate} opacity="0.3" />
        <rect x="45" y="110" width="70" height="6" rx="2" fill={cyan} opacity="0.6" />
        <rect x="45" y="125" width="95" height="6" rx="2" fill={slate} opacity="0.3" />
        <rect x="45" y="140" width="85" height="6" rx="2" fill={cyan} opacity="0.6" />
        <text x="100" y="165" textAnchor="middle" fill={navy} fontSize="10" fontWeight="500">Referto PDF</text>
      </g>

      {/* AI Processing */}
      <g>
        <circle cx="300" cy="100" r="50" fill={cyan} />
        <circle cx="300" cy="100" r="35" fill="white" />
        <circle cx="300" cy="100" r="20" fill={cyan} />
        {/* AI brain pattern */}
        <path d="M285 100 Q300 85 315 100 Q300 115 285 100" fill="none" stroke={cyanDark} strokeWidth="2" />

        {/* Connecting lines */}
        <line x1="170" y1="100" x2="250" y2="100" stroke={cyan} strokeWidth="2" />
        <line x1="350" y1="100" x2="420" y2="60" stroke={cyan} strokeWidth="2" />
        <line x1="350" y1="100" x2="420" y2="100" stroke={cyan} strokeWidth="2" />
        <line x1="350" y1="100" x2="420" y2="140" stroke={cyan} strokeWidth="2" />

        <text x="300" y="170" textAnchor="middle" fill={navy} fontSize="11" fontWeight="600">ReportAId AI</text>
      </g>

      {/* Extracted data */}
      <g>
        <rect x="430" y="35" width="140" height="35" rx="6" fill={cyanBg} stroke={cyan} strokeWidth="2" />
        <text x="500" y="57" textAnchor="middle" fill={navy} fontSize="10" fontWeight="600">Diagnosi</text>

        <rect x="430" y="80" width="140" height="35" rx="6" fill={cyanBg} stroke={cyan} strokeWidth="2" />
        <text x="500" y="102" textAnchor="middle" fill={navy} fontSize="10" fontWeight="600">Prescrizioni</text>

        <rect x="430" y="125" width="140" height="35" rx="6" fill={cyanBg} stroke={cyan} strokeWidth="2" />
        <text x="500" y="147" textAnchor="middle" fill={navy} fontSize="10" fontWeight="600">Follow-up: 12 mesi</text>
      </g>
    </svg>
  )
}

export function BusinessImpactIllustration() {
  return (
    <svg viewBox="0 0 600 220" className="illustration">
      {/* Before: Lost patients */}
      <g>
        <text x="140" y="25" textAnchor="middle" fill={navy} fontSize="12" fontWeight="600">PRIMA</text>

        {/* Funnel losing patients */}
        <path d="M60 50 L220 50 L180 180 L100 180 Z" fill={gray} stroke={slate} strokeWidth="1" />

        {/* Patients falling out */}
        <circle cx="70" cy="100" r="8" fill="#EF4444" opacity="0.6" />
        <circle cx="50" cy="130" r="6" fill="#EF4444" opacity="0.5" />
        <circle cx="210" cy="110" r="7" fill="#EF4444" opacity="0.6" />
        <circle cx="225" cy="140" r="5" fill="#EF4444" opacity="0.5" />

        <text x="140" y="125" textAnchor="middle" fill={slate} fontSize="24" fontWeight="700">70%</text>
        <text x="140" y="145" textAnchor="middle" fill={slate} fontSize="10">persi</text>

        <text x="140" y="200" textAnchor="middle" fill="#EF4444" fontSize="10" fontWeight="500">Pazienti non tornano</text>
      </g>

      {/* Arrow */}
      <g>
        <path d="M260 115 L340 115" stroke={cyan} strokeWidth="3" />
        <polygon points="340,115 330,108 330,122" fill={cyan} />
        <text x="300" y="100" textAnchor="middle" fill={cyan} fontSize="10" fontWeight="600">ReportAId</text>
      </g>

      {/* After: Retained patients */}
      <g>
        <text x="460" y="25" textAnchor="middle" fill={navy} fontSize="12" fontWeight="600">DOPO</text>

        {/* Healthy funnel */}
        <path d="M380 50 L540 50 L500 180 L420 180 Z" fill={cyanBg} stroke={cyan} strokeWidth="2" />

        {/* Retained indicator */}
        <text x="460" y="105" textAnchor="middle" fill={navy} fontSize="11" fontWeight="600">+21%</text>
        <text x="460" y="125" textAnchor="middle" fill={navy} fontSize="22" fontWeight="700">recurring</text>

        {/* Happy indicators */}
        <circle cx="420" cy="160" r="6" fill={cyan} />
        <circle cx="440" cy="165" r="6" fill={cyan} />
        <circle cx="460" cy="163" r="6" fill={cyan} />
        <circle cx="480" cy="165" r="6" fill={cyan} />
        <circle cx="500" cy="160" r="6" fill={cyan} />

        <text x="460" y="200" textAnchor="middle" fill={cyan} fontSize="10" fontWeight="500">Pazienti fidelizzati</text>
      </g>
    </svg>
  )
}

// Keep legacy exports for compatibility
export function FlowDiagram() {
  return <PatientGapIllustration />
}

export function AICodeIllustration() {
  return <AIExtractionIllustration />
}

export function CostComparisonChart() {
  return <BusinessImpactIllustration />
}

export function BuildProcessDiagram() {
  return <DataProblemIllustration />
}
