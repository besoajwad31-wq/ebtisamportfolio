import { useI18n } from "@/lib/i18n/I18nProvider";

/**
 * Drawn line illustrations used for projects that have no photos yet.
 * They are decorative and clearly schematic, never presented as project output.
 */
export function ProjectVisual({ kind }: { kind: "hackathon" | "quality" | "rules" | "energy" | "statistics" | "doe" }) {
  return (
    <div className="bg-blueprint relative flex h-full w-full items-center justify-center overflow-hidden bg-card">
      <div className="bg-veil absolute inset-0" aria-hidden="true" />
      {kind === "hackathon" ? (
        <Hackathon />
      ) : kind === "rules" ? (
        <Rules />
      ) : kind === "energy" ? (
        <Energy />
      ) : kind === "statistics" ? (
        <Statistics />
      ) : kind === "doe" ? (
        <FactorialDesign />
      ) : (
        <Quality />
      )}
    </div>
  );
}

function Hackathon() {
  const { t } = useI18n();
  // A stopwatch dial with radial ticks — "challenges under time constraints".
  const ticks = Array.from({ length: 60 }, (_, i) => i);
  return (
    <svg viewBox="0 0 400 300" className="relative h-full w-full text-primary" aria-hidden="true">
      <g transform="translate(200 160)" fill="none" stroke="currentColor">
        <circle r="96" strokeOpacity="0.5" strokeWidth="1" />
        <circle r="78" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="2 6" />
        {ticks.map((i) => (
          <line
            key={i}
            y1={-96}
            y2={i % 5 === 0 ? -84 : -90}
            strokeOpacity={i % 5 === 0 ? 0.9 : 0.35}
            strokeWidth="1"
            transform={`rotate(${i * 6})`}
          />
        ))}
        <path d="M0 0 L0 -70" strokeWidth="1.5" />
        <path d="M0 0 L46 26" strokeWidth="1" strokeOpacity="0.7" />
        <circle r="3" fill="currentColor" />
        <rect x="-10" y="-122" width="20" height="14" strokeOpacity="0.7" />
        <path d="M-80 -86 l-12 -12 M80 -86 l12 -12" strokeOpacity="0.7" />
        <path
          d="M0 -96 A96 96 0 0 1 83 48"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
      <g className="fill-muted-foreground" fontFamily="var(--app-font-mono)" fontSize="9" letterSpacing="2">
        <text x="24" y="32">T — 00:00</text>
        <text x="376" y="282" textAnchor="end">{t.visuals.hackathon}</text>
      </g>
    </svg>
  );
}

function Quality() {
  const { t } = useI18n();
  // A control chart: centre line, upper/lower limits and a process trace.
  const pts = [150, 132, 160, 141, 128, 155, 147, 138, 162, 144, 133, 150, 141, 156, 146];
  const step = 320 / (pts.length - 1);
  const d = pts.map((y, i) => `${i === 0 ? "M" : "L"}${40 + i * step} ${y}`).join(" ");
  return (
    <svg viewBox="0 0 400 300" className="relative h-full w-full text-primary" aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <line x1="40" x2="360" y1="95" y2="95" strokeOpacity="0.45" strokeDasharray="6 5" />
        <line x1="40" x2="360" y1="145" y2="145" strokeOpacity="0.35" />
        <line x1="40" x2="360" y1="195" y2="195" strokeOpacity="0.45" strokeDasharray="6 5" />
        <line x1="40" x2="40" y1="60" y2="230" strokeOpacity="0.3" />
        <line x1="40" x2="360" y1="230" y2="230" strokeOpacity="0.3" />
        <path d={d} strokeWidth="1.6" strokeLinejoin="round" />
        {pts.map((y, i) => (
          <circle key={i} cx={40 + i * step} cy={y} r="2.6" fill="currentColor" stroke="none" />
        ))}
      </g>
      <g className="fill-muted-foreground" fontFamily="var(--app-font-mono)" fontSize="9" letterSpacing="2">
        <text x="300" y="88">UCL</text>
        <text x="300" y="138">CL</text>
        <text x="300" y="212">LCL</text>
        <text x="40" y="262">{t.visuals.quality}</text>
      </g>
    </svg>
  );
}

/** Schematic of a plan passing through a set of checks — illustrative only. */
export function Rules({ className = "text-primary" }: { className?: string }) {
  const rows = Array.from({ length: 8 }, (_, i) => i);
  return (
    <svg viewBox="0 0 400 300" className={`relative h-full w-full ${className}`} aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <rect x="36" y="90" width="80" height="110" strokeOpacity="0.6" />
        <path d="M48 110h56M48 126h40M48 142h56M48 158h30" strokeOpacity="0.35" />
        <path className="animate-draw" style={{ ["--dash" as string]: 120 }} d="M116 145 H170" strokeWidth="1.4" />
        {rows.map((i) => (
          <g key={i}>
            <rect x="176" y={42 + i * 28} width="130" height="18" strokeOpacity="0.45" />
            <circle cx="292" cy={51 + i * 28} r="4" fill="currentColor" fillOpacity={0.25 + (i % 3) * 0.25} stroke="none" />
            <path d={`M170 145 C172 145 172 ${51 + i * 28} 176 ${51 + i * 28}`} strokeOpacity="0.25" />
          </g>
        ))}
        <path className="animate-draw" style={{ ["--dash" as string]: 120 }} d="M306 145 H360" strokeWidth="1.4" />
        <circle cx="364" cy="145" r="6" />
      </g>
      <g className="fill-muted-foreground" fontFamily="var(--font-mono)" fontSize="9" letterSpacing="2">
        <text x="36" y="80">PLAN</text>
        <text x="176" y="32">RULE CHECKS · R1–R8</text>
        <text x="330" y="170">REPORT</text>
      </g>
    </svg>
  );
}

/** Abstract energy-flow schematic — illustrative only. */
function Energy() {
  return (
    <svg viewBox="0 0 400 300" className="relative h-full w-full text-primary" aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <circle cx="110" cy="150" r="46" strokeOpacity="0.5" />
        <path d="M114 118 L96 154 H116 L104 184" strokeWidth="1.6" strokeLinejoin="round" />
        <path className="animate-draw" style={{ ["--dash" as string]: 400 }} d="M156 150 C200 90 240 210 290 150" strokeWidth="1.4" />
        <rect x="290" y="120" width="70" height="60" strokeOpacity="0.6" />
        <path d="M300 165 v-10 M314 165 v-20 M328 165 v-30 M342 165 v-16" strokeOpacity="0.7" />
      </g>
      <g className="fill-muted-foreground" fontFamily="var(--font-mono)" fontSize="9" letterSpacing="2">
        <text x="376" y="282" textAnchor="end">ENERGY · SCHEMATIC</text>
      </g>
    </svg>
  );
}

/** Abstract statistical-method schematic; the marks are not project data. */
function Statistics() {
  const points: [number, number][] = [
    [72, 205], [101, 180], [126, 194], [153, 151], [181, 166], [207, 124], [236, 139], [267, 102], [300, 113], [328, 76],
  ];
  return (
    <svg viewBox="0 0 400 300" className="relative h-full w-full text-primary" aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <path d="M48 42V230H356" strokeOpacity="0.35" />
        <path d="M48 188H356M48 146H356M48 104H356M48 62H356" strokeOpacity="0.12" strokeDasharray="3 7" />
        <path className="animate-draw" style={{ ["--dash" as string]: 400 }} d="M62 215L338 65" strokeWidth="1.6" />
        {points.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="currentColor" fillOpacity="0.6" stroke="none" />
        ))}
        <path d="M68 92C92 92 94 54 119 54C144 54 146 92 170 92" strokeOpacity="0.55" />
      </g>
      <g className="fill-muted-foreground" fontFamily="var(--font-mono)" fontSize="9" letterSpacing="2">
        <text x="48" y="264">METHODS · MINITAB</text>
        <text x="376" y="282" textAnchor="end">SCHEMATIC · NOT PROJECT DATA</text>
      </g>
    </svg>
  );
}

/** Eight factorial vertices and a center point, drawn as a design schematic. */
function FactorialDesign() {
  const front: [number, number][] = [[112, 101], [232, 101], [232, 205], [112, 205]];
  const back: [number, number][] = [[168, 57], [288, 57], [288, 161], [168, 161]];
  return (
    <svg viewBox="0 0 400 300" className="relative h-full w-full text-primary" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeOpacity="0.55">
        <path d="M112 101H232V205H112ZM168 57H288V161H168ZM112 101L168 57M232 101L288 57M232 205L288 161M112 205L168 161" />
        <path d="M112 101L288 161M232 101L112 205M168 57L232 205M288 57L168 161" strokeOpacity="0.14" strokeDasharray="3 6" />
        {[...front, ...back].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 5} y={y - 5} width="10" height="10" fill="currentColor" fillOpacity="0.65" stroke="none" />
        ))}
        <circle cx="200" cy="131" r="7" fill="currentColor" fillOpacity="0.22" />
        <circle cx="200" cy="131" r="2.5" fill="currentColor" stroke="none" />
      </g>
      <g className="fill-muted-foreground" fontFamily="var(--font-mono)" fontSize="9" letterSpacing="2">
        <text x="36" y="40">2³ FULL FACTORIAL</text>
        <text x="200" y="258" textAnchor="middle">8 COMBINATIONS + CENTER POINTS</text>
        <text x="376" y="282" textAnchor="end">DESIGN SCHEMATIC</text>
      </g>
    </svg>
  );
}
