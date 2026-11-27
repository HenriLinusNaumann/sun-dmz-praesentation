import { Step, Steps, useSlidePageNumber } from '@open-slide/core';
import type { DesignSystem, Page, SlideMeta, SlideTransition } from '@open-slide/core';
import dashboardShot from './assets/soc-dashboard.png';

// ─────────────────────────────────────────────────────────────────────────────
// Design-Tokens (im Design-Panel live tweakbar) — Look wie das Deck sun-dmz
// ─────────────────────────────────────────────────────────────────────────────

export const design: DesignSystem = {
  palette: { bg: '#0b0d12', text: '#eef1f7', accent: '#ffb224' },
  fonts: {
    display: 'system-ui, -apple-system, "Segoe UI", sans-serif',
    body: 'system-ui, -apple-system, "Segoe UI", sans-serif',
  },
  typeScale: { hero: 112, body: 34 },
  radius: 14,
};

const MUTED = '#8b93a7';
const LINE = '#28304a';
const PANEL = '#12162080';
const RED = '#f87171';
const AMBER = '#ffb224';
const ORANGE = '#fb923c';
const BLUE = '#60a5fa';
const GREEN = '#34d399';
const CYAN = '#22d3ee';
const VIOLET = '#c084fc';
const TERM_BG = '#07090d';

const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

const fill = {
  width: '100%',
  height: '100%',
  fontFamily: 'var(--osd-font-body)',
} as const;

const page = {
  ...fill,
  background: 'var(--osd-bg)',
  color: 'var(--osd-text)',
  padding: 120,
  position: 'relative',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// Keyframes (Klassen mit sdd- Prefix, damit nichts mit sun-dmz kollidiert)
// ─────────────────────────────────────────────────────────────────────────────

const GlobalFx = () => (
  <style>{`
    @keyframes sdd-dash { to { stroke-dashoffset: -56; } }
    .sdd-flow { stroke-dasharray: 9 19; animation: sdd-dash 1.1s linear infinite; }
    @keyframes sdd-orbit { to { transform: rotate(360deg); } }
    .sdd-orbit { animation: sdd-orbit 16s linear infinite; }
    .sdd-orbit-r { animation: sdd-orbit 26s linear infinite reverse; }
    @keyframes sdd-sun {
      0%,100% { box-shadow: 0 0 70px 18px rgba(255,178,36,.30), 0 0 170px 60px rgba(255,178,36,.12); }
      50%      { box-shadow: 0 0 110px 36px rgba(255,178,36,.48), 0 0 230px 90px rgba(255,178,36,.20); }
    }
    .sdd-sun { animation: sdd-sun 5.5s ease-in-out infinite; }
    @keyframes sdd-radar {
      0%   { transform: scale(.55); opacity: .75; }
      100% { transform: scale(1.45); opacity: 0; }
    }
    .sdd-radar { animation: sdd-radar 3.4s cubic-bezier(0,0,.2,1) infinite; }
    .sdd-radar-2 { animation: sdd-radar 3.4s cubic-bezier(0,0,.2,1) 1.7s infinite; }
    @keyframes sdd-blink { 0%,55% { opacity: 1; } 56%,100% { opacity: 0; } }
    .sdd-blink { animation: sdd-blink 1.1s steps(1) infinite; }
    @keyframes sdd-glow { 0%,100% { opacity: .35; } 50% { opacity: 1; } }
    .sdd-glow { animation: sdd-glow 2.2s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .sdd-flow, .sdd-orbit, .sdd-orbit-r, .sdd-sun, .sdd-radar, .sdd-radar-2, .sdd-blink, .sdd-glow { animation: none; }
    }
  `}</style>
);

// ─────────────────────────────────────────────────────────────────────────────
// Bausteine
// ─────────────────────────────────────────────────────────────────────────────

const Foot = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: 120,
        right: 120,
        bottom: 52,
        display: 'flex',
        justifyContent: 'space-between',
        fontFamily: MONO,
        fontSize: 20,
        color: MUTED,
        letterSpacing: '0.08em',
      }}
    >
      <span>SUN · DMZ-PROGRAMMENTWURF · TIS24</span>
      <span>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  );
};

const Eyebrow = ({ children, c = AMBER }: { children: React.ReactNode; c?: string }) => (
  <div style={{ fontFamily: MONO, fontSize: 24, color: c, letterSpacing: '0.3em', fontWeight: 600 }}>
    {children}
  </div>
);

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2
    style={{
      fontFamily: 'var(--osd-font-display)',
      fontSize: 64,
      fontWeight: 800,
      letterSpacing: '-0.02em',
      lineHeight: 1.1,
      margin: 0,
      color: 'var(--osd-text)',
    }}
  >
    {children}
  </h2>
);

const Chip = ({ children, c = MUTED }: { children: React.ReactNode; c?: string }) => (
  <span
    style={{
      display: 'inline-block',
      fontFamily: MONO,
      fontSize: 22,
      color: c,
      border: `1.5px solid ${c}55`,
      background: `${c}12`,
      borderRadius: 10,
      padding: '8px 18px',
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

type IconT =
  | 'globe' | 'laptop' | 'wall' | 'switch' | 'server' | 'eye' | 'router'
  | 'monitor' | 'lock' | 'shield' | 'term' | 'mesh' | 'mountain' | 'wave' | 'funnel' | 'key' | 'bolt';

const Ico = ({ t, x = 0, y = 0, s = 1, c = 'currentColor' }: { t: IconT; x?: number; y?: number; s?: number; c?: string }) => {
  const g: Record<IconT, React.ReactNode> = {
    globe: (<><circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="4.5" ry="10" /><path d="M2 12h20" /></>),
    laptop: (<><path d="M4.5 5.5h15v10h-15z" /><path d="M2.5 18.5h19" /></>),
    wall: (<><rect x="3" y="4" width="18" height="16" /><path d="M3 9.3h18M3 14.6h18M9 4v5.3M15 4v5.3M6 9.3v5.3M12 9.3v5.3M18 9.3v5.3M9 14.6V20M15 14.6V20" /></>),
    switch: (<><rect x="3" y="9" width="18" height="6" rx="1" /><path d="M6.5 5 4.5 7l2 2.2M17.5 5l2 2-2 2.2" /></>),
    server: (<><rect x="4" y="4" width="16" height="7" rx="1" /><rect x="4" y="13" width="16" height="7" rx="1" /><circle cx="7.5" cy="7.5" r="1" /><circle cx="7.5" cy="16.5" r="1" /></>),
    eye: (<><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z" /><circle cx="12" cy="12" r="2.8" /></>),
    router: (<><circle cx="12" cy="12" r="3" /><path d="M12 3v4M12 17v4M3 12h4M17 12h4M10.7 4.3 12 3l1.3 1.3M10.7 19.7 12 21l1.3-1.3M4.3 10.7 3 12l1.3 1.3M19.7 10.7 21 12l-1.3 1.3" /></>),
    monitor: (<><rect x="3" y="4.5" width="18" height="12" rx="1.5" /><path d="M9 20.5h6M12 16.5v4" /></>),
    lock: (<><rect x="5.5" y="10.5" width="13" height="9" rx="1.5" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" /></>),
    shield: (<path d="M12 2.5 20 6v6c0 4.8-3.4 8.2-8 9.5C7.4 20.2 4 16.8 4 12V6z" />),
    term: (<><rect x="2.5" y="4" width="19" height="16" rx="2" /><path d="M6.5 9l3.5 3-3.5 3M12.5 15.5H18" /></>),
    mesh: (<><path d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.8V7.2z" /><circle cx="12" cy="12" r="2.6" /></>),
    mountain: <path d="M2.5 19.5 9 7.5l4 6.5 3-4.5 5.5 10z" />,
    wave: <path d="M2 12c2.5 0 2.5-6 5-6s2.5 12 5 12 2.5-12 5-12 2.5 6 5 6" />,
    funnel: <path d="M3.5 4.5h17L14 12v7.5l-4-2V12z" />,
    key: (<><circle cx="8" cy="12" r="4" /><path d="M12 12h9M18 12v3M21 12v2" /></>),
    bolt: <path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z" />,
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} fill="none" stroke={c} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {g[t]}
    </g>
  );
};

const NodeBox = ({
  x, y, w, h, t, sub, icon, c,
}: { x: number; y: number; w: number; h: number; t: string; sub: string; icon: IconT; c: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={12} fill={`${c}14`} stroke={`${c}88`} strokeWidth={2} />
    <g transform={`translate(${x + w / 2 - 17},${y + 12})`}>
      <Ico t={icon} s={1.4} c={c} />
    </g>
    <text x={x + w / 2} y={y + 70} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={700} fill="#eef1f7">
      {t}
    </text>
    <text x={x + w / 2} y={y + 94} textAnchor="middle" fontFamily={MONO} fontSize={16} fill={MUTED}>
      {sub}
    </text>
  </g>
);

const BlockX = ({ x, y }: { x: number; y: number }) => (
  <g className="sdd-glow" stroke={RED} strokeWidth={5} strokeLinecap="round">
    <path d={`M${x - 8},${y - 8} l16,16 M${x + 8},${y - 8} l-16,16`} />
  </g>
);

// ─────────────────────────────────────────────────────────────────────────────
// 01 — Cover
// ─────────────────────────────────────────────────────────────────────────────

const Cover: Page = () => (
  <section style={{ ...fill, background: 'var(--osd-bg)', color: 'var(--osd-text)', position: 'relative', overflow: 'hidden' }}>
    <GlobalFx />

    <div style={{ position: 'absolute', right: 230, top: 470, width: 0, height: 0 }}>
      <div style={{ position: 'absolute', left: -190, top: -190, width: 380, height: 380 }}>
        <div className="sdd-radar" style={{ position: 'absolute', inset: 0, border: `2px solid ${AMBER}55`, borderRadius: '50%' }} />
        <div className="sdd-radar-2" style={{ position: 'absolute', inset: 0, border: `2px solid ${AMBER}33`, borderRadius: '50%' }} />
      </div>
      <div className="sdd-orbit" style={{ position: 'absolute', left: -280, top: -280, width: 560, height: 560, borderRadius: '50%', border: `1.5px dashed ${AMBER}30` }}>
        <div style={{ position: 'absolute', left: '50%', top: -7, width: 14, height: 14, marginLeft: -7, borderRadius: '50%', background: AMBER }} />
      </div>
      <div className="sdd-orbit-r" style={{ position: 'absolute', left: -350, top: -350, width: 700, height: 700, borderRadius: '50%', border: `1.5px dashed ${LINE}` }}>
        <div style={{ position: 'absolute', left: '50%', top: -6, width: 12, height: 12, marginLeft: -6, borderRadius: '50%', background: BLUE }} />
      </div>
      <div className="sdd-sun" style={{ position: 'absolute', left: -100, top: -100, width: 200, height: 200, borderRadius: '50%', background: `radial-gradient(circle at 38% 34%, #ffd57a, ${AMBER} 58%, #d98a10)` }} />
    </div>

    <div style={{ position: 'absolute', left: 120, top: 140, maxWidth: 1160 }}>
      <Eyebrow>DHBW · TIS24 · SICHERE UNTERNEHMENSNETZWERKE</Eyebrow>
      <h1
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 'var(--osd-size-hero)',
          fontWeight: 900,
          letterSpacing: '-0.035em',
          lineHeight: 1.04,
          margin: '36px 0 36px',
        }}
      >
        Aufbau und<br />
        Sicherheitsprüfung<br />
        einer <span style={{ color: AMBER }}>DMZ</span>
      </h1>
      <p style={{ fontSize: 34, lineHeight: 1.5, color: MUTED, maxWidth: 1040, margin: 0 }}>
        Containerbasierte Sicherheitsarchitektur mit ModSecurity-WAF,
        Snort Inline-NIPS, WireGuard-VPN und Grafana/Loki-SIEM.
      </p>
      <div style={{ display: 'flex', gap: 18, marginTop: 48 }}>
        <Chip c={AMBER}>10 Container</Chip>
        <Chip c={BLUE}>1 Debian-VM</Chip>
        <Chip c={GREEN}>Docker + Containerlab</Chip>
      </div>
      <div style={{ fontFamily: MONO, fontSize: 24, color: MUTED, marginTop: 48, lineHeight: 1.6 }}>
        <span style={{ color: 'var(--osd-text)' }}>Henri Naumann · Patrick Straub · Jonas Probst</span>
        <br />
        Prüfer: Prof. Dr. J. Schneider
      </div>
    </div>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// 02 — Das Dilemma
// ─────────────────────────────────────────────────────────────────────────────

const SideCard = ({ t, d, icon, c }: { t: string; d: string; icon: IconT; c: string }) => (
  <div style={{ flex: 1, border: `1.5px solid ${c}44`, background: `${c}0c`, borderRadius: 'var(--osd-radius)', padding: '40px 44px' }}>
    <svg width={56} height={56} viewBox="0 0 24 24"><Ico t={icon} s={1} c={c} /></svg>
    <div style={{ fontSize: 38, fontWeight: 800, marginTop: 22 }}>{t}</div>
    <div style={{ fontSize: 28, lineHeight: 1.5, color: MUTED, marginTop: 14 }}>{d}</div>
  </div>
);

const Dilemma: Page = () => (
  <section style={page}>
    <GlobalFx />
    <Eyebrow>AUSGANGSLAGE</Eyebrow>
    <div style={{ height: 26 }} />
    <H2>Das Dilemma jedes Unternehmens.</H2>

    <div style={{ display: 'flex', gap: 28, marginTop: 60, alignItems: 'stretch' }}>
      <SideCard t="Erreichbar sein" d="Die Webanwendung muss rund um die Uhr für Kunden und Partner aus dem Internet erreichbar sein." icon="globe" c={BLUE} />
      <div style={{ display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 40, color: MUTED }}>⇄</div>
      <SideCard t="Geschützt bleiben" d="Jede Öffnung nach außen ist ein mögliches Einfallstor ins interne Firmennetz." icon="lock" c={RED} />
    </div>

    <Steps>
      <Step duration={280}>
        <div style={{ marginTop: 44, display: 'flex', alignItems: 'center', gap: 32, border: `1.5px solid ${AMBER}55`, background: `${AMBER}0e`, borderRadius: 'var(--osd-radius)', padding: '30px 44px' }}>
          <svg width={52} height={52} viewBox="0 0 24 24"><Ico t="shield" s={1} c={AMBER} /></svg>
          <div style={{ fontSize: 30, lineHeight: 1.45 }}>
            <span style={{ fontWeight: 800, color: AMBER }}>Lösung: die DMZ</span>{' '}
            — eine Sicherheitsschleuse. Besucher dürfen in den Empfang, aber nie in die Büros oder den Serverraum.
          </div>
        </div>
      </Step>
    </Steps>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// 03 — Zielsetzung
// ─────────────────────────────────────────────────────────────────────────────

const GoalCard = ({ n, t, d, ex, c }: { n: string; t: string; d: string; ex: string; c: string }) => (
  <div style={{ flex: 1, border: `1.5px solid ${c}44`, background: `${c}0a`, borderRadius: 'var(--osd-radius)', padding: '36px 40px' }}>
    <div style={{ fontFamily: MONO, fontSize: 22, color: c, letterSpacing: '0.2em' }}>{n}</div>
    <div style={{ fontSize: 40, fontWeight: 800, marginTop: 14, color: c }}>{t}</div>
    <div style={{ fontSize: 27, lineHeight: 1.5, color: 'var(--osd-text)', marginTop: 16 }}>{d}</div>
    <div style={{ fontFamily: MONO, fontSize: 21, lineHeight: 1.5, color: MUTED, marginTop: 18 }}>{ex}</div>
  </div>
);

const Ziele: Page = () => (
  <section style={page}>
    <GlobalFx />
    <Eyebrow>ZIELSETZUNG</Eyebrow>
    <div style={{ height: 26 }} />
    <H2>Nicht nur blocken — eine ganzheitliche Strategie.</H2>

    <div style={{ display: 'flex', gap: 28, marginTop: 60 }}>
      <Steps>
        <Step duration={260}>
          <GoalCard n="01" t="Präventiv" d="Angriffsflächen minimieren, unbefugte Zugriffe unterbinden." ex="Segmentierung · TLS · VPN · Härtung" c={BLUE} />
        </Step>
        <Step duration={260}>
          <GoalCard n="02" t="Detektierend" d="Datenverkehr überwachen und Angriffe sofort bemerken." ex="Snort · ModSecurity · tcpdump" c={AMBER} />
        </Step>
        <Step duration={260}>
          <GoalCard n="03" t="Reaktiv" d="Angriffe aktiv blockieren und das SOC in Echtzeit alarmieren." ex="drop-Regeln · HTTP 403 · SIEM" c={GREEN} />
        </Step>
      </Steps>
    </div>

    <div style={{ marginTop: 48, display: 'flex', alignItems: 'center', gap: 24, fontSize: 30 }}>
      <Chip c={AMBER}>Erfolgskriterium</Chip>
      <span>Jeder Angriff wird abgewehrt <span style={{ color: MUTED }}>und</span> erscheint in <span style={{ color: AMBER, fontWeight: 800 }}>&lt; 1 s</span> im SOC-Dashboard.</span>
    </div>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// 04 — Defense in Depth
// ─────────────────────────────────────────────────────────────────────────────

const LayerRow = ({ c, t, d }: { c: string; t: string; d: string }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24 }}>
    <div style={{ width: 18, height: 18, marginTop: 10, borderRadius: '50%', background: c, boxShadow: `0 0 18px ${c}`, flexShrink: 0 }} />
    <div>
      <div style={{ fontFamily: MONO, fontSize: 27, fontWeight: 700, color: c, letterSpacing: '0.06em' }}>{t}</div>
      <div style={{ fontSize: 26, color: MUTED, marginTop: 4 }}>{d}</div>
    </div>
  </div>
);

const Layers: Page = () => (
  <section style={page}>
    <GlobalFx />
    <div style={{ display: 'flex', gap: 60, height: '100%' }}>
      <div style={{ width: 800 }}>
        <Eyebrow>DESIGN-PRINZIP</Eyebrow>
        <div style={{ height: 26 }} />
        <H2>Defense in Depth</H2>
        <p style={{ fontSize: 30, lineHeight: 1.5, color: MUTED, margin: '26px 0 0' }}>
          Versagt eine Barriere, fängt die <span style={{ color: 'var(--osd-text)' }}>nächste Schicht</span> den Angriff ab.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginTop: 44 }}>
          <Steps>
            <Step duration={240}><LayerRow c={AMBER} t="EDGE-FIREWALL" d="Layer 3/4 · Default Deny · VPN-Endpunkt" /></Step>
            <Step duration={240}><LayerRow c={CYAN} t="SNORT INLINE-NIPS" d="verwirft Scans, bevor sie die DMZ erreichen" /></Step>
            <Step duration={240}><LayerRow c={ORANGE} t="MODSECURITY-WAF" d="Layer 7 · prüft entschlüsselte HTTPS-Requests" /></Step>
            <Step duration={240}><LayerRow c={BLUE} t="SEGMENTIERUNG" d="int_router + eigene Backend-Firewall" /></Step>
            <Step duration={240}><LayerRow c={GREEN} t="SIEM" d="zentrale Korrelation aller Alarme" /></Step>
          </Steps>
        </div>
      </div>

      <svg width={760} height={800} viewBox="0 0 780 780" style={{ flex: 1 }}>
        <circle cx={390} cy={400} r={350} fill="none" stroke={RED} strokeWidth={2.5} opacity={0.55} />
        <circle cx={390} cy={400} r={290} fill="none" stroke={AMBER} strokeWidth={2.5} opacity={0.55} />
        <circle cx={390} cy={400} r={230} fill="none" stroke={CYAN} strokeWidth={2.5} opacity={0.55} />
        <circle cx={390} cy={400} r={170} fill="none" stroke={ORANGE} strokeWidth={2.5} opacity={0.55} />
        <circle cx={390} cy={400} r={110} fill="none" stroke={BLUE} strokeWidth={2.5} opacity={0.55} />
        <circle cx={390} cy={400} r={58} fill={`${GREEN}18`} stroke={GREEN} strokeWidth={2.5} />

        <text x={390} y={80} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={RED} letterSpacing="3">INTERNET</text>
        <text x={390} y={140} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={AMBER} letterSpacing="3">EDGE-FW</text>
        <text x={390} y={200} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={CYAN} letterSpacing="3">NIPS</text>
        <text x={390} y={260} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={ORANGE} letterSpacing="3">WAF</text>
        <text x={390} y={318} textAnchor="middle" fontFamily={MONO} fontSize={18} fill={BLUE} letterSpacing="3">SEGMENT</text>
        <g transform="translate(378,370)"><Ico t="lock" s={1} c={GREEN} /></g>
        <text x={390} y={422} textAnchor="middle" fontFamily={MONO} fontSize={19} fill={GREEN} letterSpacing="3">SIEM</text>

        <g className="sdd-glow">
          <path d="M24,661 L103,616" stroke={RED} strokeWidth={5} strokeLinecap="round" fill="none" />
          <path d="M111,611 L87,612 L98,631 Z" fill={RED} />
        </g>
        <text x={20} y={700} fontFamily={MONO} fontSize={19} fill={RED}>Angriff</text>
        <text x={390} y={770} textAnchor="middle" fontFamily={MONO} fontSize={18} fill={MUTED}>Schutzziele: C · I · A · A</text>
      </svg>
    </div>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// 05 — Least Privilege · Default Deny · Isolation
// ─────────────────────────────────────────────────────────────────────────────

const PrincipleCard = ({ t, d, chip, icon, c }: { t: string; d: string; chip: string; icon: IconT; c: string }) => (
  <div style={{ flex: 1, border: `1.5px solid ${LINE}`, background: PANEL, borderRadius: 'var(--osd-radius)', padding: '36px 38px', display: 'flex', flexDirection: 'column' }}>
    <svg width={52} height={52} viewBox="0 0 24 24"><Ico t={icon} s={1} c={c} /></svg>
    <div style={{ fontSize: 34, fontWeight: 800, marginTop: 22, color: c }}>{t}</div>
    <div style={{ fontSize: 26, lineHeight: 1.5, color: 'var(--osd-text)', marginTop: 16, flex: 1 }}>{d}</div>
    <div style={{ marginTop: 24, fontFamily: MONO, fontSize: 20, color: MUTED, borderTop: `1px solid ${LINE}`, paddingTop: 18 }}>{chip}</div>
  </div>
);

const Prinzipien: Page = () => (
  <section style={page}>
    <GlobalFx />
    <Eyebrow>DESIGN-PRINZIPIEN</Eyebrow>
    <div style={{ height: 26 }} />
    <H2>Lateral Movement wird von Anfang an verhindert.</H2>

    <div style={{ display: 'flex', gap: 28, marginTop: 60 }}>
      <PrincipleCard
        t="Least Privilege"
        d="Jedes System darf nur, was es braucht. VPN-Nutzer erreichen DMZ und Client-Netz — nie das Backend. Nur WAF und IDS dürfen ins SIEM loggen."
        chip="kein Log-Recht für dmz_host"
        icon="key"
        c={AMBER}
      />
      <PrincipleCard
        t="Default Deny"
        d="Alles ist verboten, was nicht explizit erlaubt ist. Jedes Paket wird beim Zonenübergang geprüft (Complete Mediation)."
        chip="iptables -P FORWARD DROP"
        icon="wall"
        c={RED}
      />
      <PrincipleCard
        t="Isolation"
        d="Eigene Subnetze über Punkt-zu-Punkt-veth-Links statt VLANs, jeder Dienst im eigenen Container, minimale Alpine-Images."
        chip="kein VLAN-Hopping möglich"
        icon="mesh"
        c={BLUE}
      />
    </div>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// 06 — Topologie
// ─────────────────────────────────────────────────────────────────────────────

const ZoneLabel = ({ x, y, t, sub, c }: { x: number; y: number; t: string; sub: string; c: string }) => (
  <g>
    <text x={x} y={y} fontFamily={MONO} fontSize={21} fontWeight={700} fill={c} letterSpacing="3">{t}</text>
    <text x={x} y={y + 26} fontFamily={MONO} fontSize={16} fill={MUTED}>{sub}</text>
  </g>
);

const Topologie: Page = () => (
  <section style={{ ...fill, background: 'var(--osd-bg)', color: 'var(--osd-text)', padding: '88px 100px 100px', position: 'relative' }}>
    <GlobalFx />
    <Eyebrow>NETZWERKTOPOLOGIE · 5 ZONEN</Eyebrow>
    <div style={{ height: 20 }} />

    <svg width={1720} height={720} viewBox="0 0 1720 720" style={{ display: 'block' }}>
      {/* Zonen */}
      <rect x={0} y={60} width={270} height={290} rx={18} fill={`${RED}0a`} stroke={`${RED}30`} strokeDasharray="3 7" />
      <rect x={0} y={400} width={270} height={300} rx={18} fill={`${CYAN}0a`} stroke={`${CYAN}30`} strokeDasharray="3 7" />
      <rect x={560} y={80} width={520} height={540} rx={18} fill={`${AMBER}0a`} stroke={`${AMBER}30`} strokeDasharray="3 7" />
      <rect x={1340} y={60} width={380} height={260} rx={18} fill={`${BLUE}0a`} stroke={`${BLUE}30`} strokeDasharray="3 7" />
      <rect x={1340} y={380} width={380} height={320} rx={18} fill={`${GREEN}0a`} stroke={`${GREEN}30`} strokeDasharray="3 7" />

      <ZoneLabel x={20} y={96} t="INTERNET" sub="10.0.0.0/24" c={RED} />
      <ZoneLabel x={20} y={436} t="REMOTE" sub="10.0.100.0/24" c={CYAN} />
      <ZoneLabel x={582} y={116} t="DMZ" sub="10.0.10.0/24" c={AMBER} />
      <ZoneLabel x={1362} y={96} t="INTERN" sub="10.0.30.0/24" c={BLUE} />
      <ZoneLabel x={1362} y={416} t="BACKEND" sub="10.0.50.0/24" c={GREEN} />

      {/* Links */}
      <g stroke={LINE} strokeWidth={3} fill="none">
        <path d="M250,196 H290 V325 H330" />
        <path d="M510,325 H590" />
        <path d="M790,328 H840" />
        <path d="M940,300 V222" />
        <path d="M940,356 V470" />
        <path d="M420,250 V40 H1210 V150" />
        <path d="M1290,205 H1380" />
        <path d="M1210,260 V470" />
        <path d="M1290,526 H1380" />
      </g>
      <text x={640} y={30} fontFamily={MONO} fontSize={17} fill={MUTED}>Transfernetz 10.0.20.0/24</text>
      <text x={1222} y={380} fontFamily={MONO} fontSize={16} fill={MUTED}>10.0.40.0/24</text>
      <text x={516} y={312} fontFamily={MONO} fontSize={15} fill={CYAN}>inline</text>

      {/* WireGuard */}
      <path className="sdd-flow" d="M250,536 C340,536 420,480 420,400" stroke={CYAN} strokeWidth={3.5} fill="none" opacity={0.9} />
      <text x={292} y={632} fontFamily={MONO} fontSize={18} fill={CYAN}>WireGuard</text>
      <text x={292} y={656} fontFamily={MONO} fontSize={16} fill={MUTED}>10.8.0.0/24</text>

      {/* Syslog */}
      <path className="sdd-flow" d="M690,382 V660 H1210 V582" stroke={AMBER} strokeWidth={2.5} fill="none" opacity={0.75} />
      <text x={712} y={648} fontFamily={MONO} fontSize={18} fill={AMBER}>Alarme · syslog UDP 514 → SIEM</text>

      {/* Nodes */}
      <NodeBox x={20} y={140} w={230} h={112} t="internet_client" sub="10.0.0.10" icon="globe" c={RED} />
      <NodeBox x={20} y={480} w={230} h={112} t="remote_client" sub="VPN 10.8.0.2" icon="laptop" c={CYAN} />

      <g>
        <rect x={330} y={250} width={180} height={150} rx={12} fill={`${AMBER}16`} stroke={AMBER} strokeWidth={2.5} />
        <g transform="translate(397,274)"><Ico t="wall" s={1.9} c={AMBER} /></g>
        <text x={420} y={352} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill="#eef1f7">edge_fw</text>
        <text x={420} y={378} textAnchor="middle" fontFamily={MONO} fontSize={16} fill={MUTED}>wg0 · 10.8.0.1</text>
      </g>

      <NodeBox x={590} y={270} w={200} h={112} t="ids" sub="Snort · eth1⇄eth2" icon="eye" c={CYAN} />

      <g>
        <rect x={840} y={300} width={200} height={56} rx={12} fill={`${MUTED}14`} stroke={`${MUTED}66`} strokeWidth={2} />
        <text x={940} y={326} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={700} fill="#eef1f7">dmz_switch</text>
        <text x={940} y={346} textAnchor="middle" fontFamily={MONO} fontSize={14} fill={MUTED}>Linux-Bridge</text>
      </g>

      <NodeBox x={830} y={110} w={220} h={112} t="rev_proxy" sub="10.0.10.20 · WAF/TLS" icon="shield" c={ORANGE} />
      <NodeBox x={830} y={470} w={220} h={112} t="dmz_host" sub="10.0.10.10 · nginx" icon="server" c={ORANGE} />

      <NodeBox x={1130} y={150} w={160} h={110} t="int_router" sub="Transfer" icon="router" c={BLUE} />
      <NodeBox x={1380} y={150} w={240} h={112} t="int_client" sub="10.0.30.10" icon="laptop" c={BLUE} />
      <NodeBox x={1130} y={470} w={160} h={112} t="backend_fw" sub="iptables" icon="wall" c={GREEN} />
      <NodeBox x={1380} y={470} w={260} h={112} t="backend_siem" sub="10.0.50.10 · Grafana" icon="monitor" c={GREEN} />

      {/* Erlaubter HTTPS-Traffic */}
      <circle r={7} fill={GREEN}>
        <animateMotion dur="4.5s" repeatCount="indefinite" path="M250,196 H290 V325 H940 V222" />
      </circle>
      <circle r={13} fill={GREEN} opacity={0.22}>
        <animateMotion dur="4.5s" repeatCount="indefinite" path="M250,196 H290 V325 H940 V222" />
      </circle>
      {/* VPN-Paket */}
      <circle r={7} fill={CYAN}>
        <animateMotion dur="3.4s" repeatCount="indefinite" path="M250,536 C340,536 420,480 420,400" />
      </circle>
      {/* Syslog-Paket */}
      <circle r={7} fill={AMBER}>
        <animateMotion dur="6s" repeatCount="indefinite" path="M690,382 V660 H1210 V582" />
      </circle>
    </svg>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// 07 — Technologie & Ressourcen
// ─────────────────────────────────────────────────────────────────────────────

const ToolCard = ({ t, d, icon, c }: { t: string; d: string; icon: IconT; c: string }) => (
  <div style={{ border: `1.5px solid ${LINE}`, background: PANEL, borderRadius: 'var(--osd-radius)', padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 12 }}>
    <svg width={38} height={38} viewBox="0 0 24 24"><Ico t={icon} s={1} c={c} /></svg>
    <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 700 }}>{t}</div>
    <div style={{ fontSize: 22, color: MUTED }}>{d}</div>
  </div>
);

const MemSeg = ({ w, c, label }: { w: number; c: string; label: string }) => (
  <div style={{ width: w, height: 52, background: `${c}33`, borderRight: `2px solid ${TERM_BG}`, display: 'flex', alignItems: 'center', paddingLeft: 16, fontFamily: MONO, fontSize: 19, color: c, whiteSpace: 'nowrap', overflow: 'hidden' }}>
    {label}
  </div>
);

const Stack: Page = () => (
  <section style={page}>
    <GlobalFx />
    <Eyebrow>TECHNOLOGIE-AUSWAHL</Eyebrow>
    <div style={{ height: 26 }} />
    <H2>Industriestandard — aber leichtgewichtig.</H2>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22, marginTop: 50 }}>
      <ToolCard t="Containerlab" d="Topologie als YAML, 10 Knoten" icon="mesh" c={AMBER} />
      <ToolCard t="Alpine Linux" d="Minimale Basis, kleine Angriffsfläche" icon="mountain" c={BLUE} />
      <ToolCard t="iptables" d="Default Deny + Stateful Inspection" icon="wall" c={RED} />
      <ToolCard t="WireGuard" d="Curve25519 · ChaCha20 · Poly1305" icon="lock" c={CYAN} />
      <ToolCard t="ModSecurity v3" d="WAF + OWASP CRS, TLS auf :443" icon="shield" c={ORANGE} />
      <ToolCard t="Snort 2.9" d="Inline-NIPS über AF_PACKET" icon="eye" c={CYAN} />
      <ToolCard t="Grafana + Loki" d="SIEM-Stack statt ELK / Splunk" icon="monitor" c={GREEN} />
      <ToolCard t="syslog_to_loki.py" d="Eigene Bridge statt Promtail" icon="funnel" c={AMBER} />
    </div>

    <div style={{ marginTop: 50 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 26 }}>
        <span>RAM-Verbrauch aller 10 Container <span style={{ color: MUTED, fontFamily: MONO, fontSize: 21 }}>(docker stats)</span></span>
        <span style={{ fontFamily: MONO, fontWeight: 700, color: GREEN }}>≈ 684 MiB &lt; 700 MiB</span>
      </div>
      <div style={{ display: 'flex', marginTop: 16, borderRadius: 10, overflow: 'hidden', border: `1.5px solid ${LINE}`, background: TERM_BG }}>
        <MemSeg w={1452} c={GREEN} label="backend_siem · 585 MiB" />
        <MemSeg w={113} c={ORANGE} label="WAF 46" />
        <MemSeg w={94} c={CYAN} label="ids" />
        <MemSeg w={21} c={MUTED} label="" />
      </div>
      <div style={{ fontFamily: MONO, fontSize: 19, color: MUTED, marginTop: 12 }}>
        rev_proxy 46 MiB · ids 38 MiB · restliche 7 Container zusammen ≈ 15 MiB
      </div>
    </div>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// 08 — Edge- & Backend-Firewall
// ─────────────────────────────────────────────────────────────────────────────

const RuleCard = ({ t, d, chip, c }: { t: string; d: string; chip?: string; c: string }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 28 }}>
    <div style={{ width: 16, height: 16, marginTop: 12, borderRadius: '50%', background: c, boxShadow: `0 0 16px ${c}`, flexShrink: 0 }} />
    <div style={{ flex: 1 }}>
      <span style={{ fontFamily: MONO, fontSize: 28, fontWeight: 700, color: 'var(--osd-text)' }}>{t}</span>
      <span style={{ fontSize: 26, color: MUTED, marginLeft: 20 }}>{d}</span>
      {chip ? (
        <div style={{ marginTop: 10 }}>
          <span style={{ fontFamily: MONO, fontSize: 20, color: c, background: `${c}12`, border: `1.5px solid ${c}44`, borderRadius: 8, padding: '5px 14px' }}>
            {chip}
          </span>
        </div>
      ) : null}
    </div>
  </div>
);

const Firewalls: Page = () => (
  <section style={page}>
    <GlobalFx />
    <div style={{ display: 'flex', gap: 70, height: '100%' }}>
      <div style={{ width: 400, flexShrink: 0 }}>
        <Eyebrow>SCHICHT 1 · L3/L4</Eyebrow>
        <div style={{ height: 24 }} />
        <H2>Edge- &amp;<br />Backend-<br />Firewall</H2>
        <svg width={400} height={420} viewBox="0 0 420 440" style={{ marginTop: 30 }}>
          <ellipse cx={210} cy={230} rx={190} ry={200} fill={`${AMBER}0c`} className="sdd-glow" />
          <g stroke={RED} strokeWidth={4} strokeLinecap="round" className="sdd-glow">
            <path d="M14 96 h44 m0 0 l-14 -12 m14 12 l-14 12" fill="none" />
            <path d="M406 300 h-44 m0 0 l14 -12 m-14 12 l14 12" fill="none" />
          </g>
          <g stroke={AMBER} strokeWidth={3}>
            <rect x={90} y={40} width={240} height={380} rx={10} fill={`${AMBER}12`} />
            <path d="M90 116 h240 M90 192 h240 M90 268 h240 M90 344 h240" />
            <path d="M170 40 v76 M250 40 v76 M130 116 v76 M210 116 v76 M290 116 v76 M170 192 v76 M250 192 v76 M130 268 v76 M210 268 v76 M290 268 v76 M170 344 v76 M250 344 v76" opacity={0.55} />
          </g>
        </svg>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 38 }}>
        <Steps>
          <Step duration={260}>
            <RuleCard c={RED} t="Default Deny" d="alles verboten, was nicht erlaubt ist" chip="iptables -P FORWARD DROP" />
          </Step>
          <Step duration={260}>
            <RuleCard c={BLUE} t="Stateful" d="nur Antworten auf erlaubte Verbindungen" chip="-m state --state ESTABLISHED,RELATED -j ACCEPT" />
          </Step>
          <Step duration={260}>
            <RuleCard c={AMBER} t="Internet" d="nur 10.0.10.20 auf TCP 80/443 · kein ICMP" />
          </Step>
          <Step duration={260}>
            <RuleCard c={CYAN} t="VPN" d="DMZ + Client-Netz ✓ · Backend ✗" chip="tcpdump -i wg0 'dst net 10.0.50.0/24' → FW_ALERT" />
          </Step>
          <Step duration={260}>
            <RuleCard c={GREEN} t="backend_fw" d="nur UDP 514 von Sensoren + Dashboard aus Client-Netz" />
          </Step>
        </Steps>
      </div>
    </div>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// 09 — Reverse-Proxy, TLS & ModSecurity-WAF
// ─────────────────────────────────────────────────────────────────────────────

const Waf: Page = () => (
  <section style={page}>
    <GlobalFx />
    <Eyebrow c={ORANGE}>SCHICHT 2 · L7 · DMZ</Eyebrow>
    <div style={{ height: 24 }} />
    <H2>Die WAF sieht, was der Paketfilter nicht sieht.</H2>

    <svg width={1680} height={420} viewBox="0 0 1680 420" style={{ display: 'block', marginTop: 40 }}>
      <rect x={40} y={110} width={220} height={180} rx={12} fill={`${RED}14`} stroke={`${RED}88`} strokeWidth={2} />
      <g transform="translate(127,132)"><Ico t="globe" s={1.9} c={RED} /></g>
      <text x={150} y={214} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={700} fill="#eef1f7">internet_</text>
      <text x={150} y={242} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={700} fill="#eef1f7">client</text>
      <text x={150} y={272} textAnchor="middle" fontFamily={MONO} fontSize={17} fill={MUTED}>10.0.0.10</text>

      {/* Spur 1: legitimer Request */}
      <path d="M260,160 H1360" stroke={GREEN} strokeWidth={3} opacity={0.35} />
      <circle r={7} fill={GREEN}>
        <animateMotion dur="3.2s" repeatCount="indefinite" path="M260,160 H1360" />
      </circle>
      <text x={290} y={140} fontFamily={MONO} fontSize={20} fill={GREEN}>HTTPS GET / → 200 ✓</text>
      <text x={990} y={140} fontFamily={MONO} fontSize={18} fill={MUTED}>http://10.0.10.10:80</text>

      {/* Spur 2: SQL-Injection */}
      <path d="M260,250 H600" stroke={RED} strokeWidth={3} opacity={0.35} />
      <circle r={7} fill={RED}>
        <animateMotion dur="2.4s" repeatCount="indefinite" path="M260,250 H592" />
        <animate attributeName="opacity" values="1;1;1;0" keyTimes="0;0.7;0.88;1" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <text x={290} y={230} fontFamily={MONO} fontSize={20} fill={RED}>/?id=1'or'1=1 → 403 ✗</text>

      <rect x={620} y={96} width={330} height={220} rx={14} fill={`${ORANGE}16`} stroke={ORANGE} strokeWidth={2.5} />
      <circle cx={785} cy={152} r={38} fill="#0b0d12" stroke={`${ORANGE}88`} strokeWidth={2} />
      <g transform="translate(767,134)"><Ico t="shield" s={1.5} c={ORANGE} /></g>
      <text x={785} y={222} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill="#eef1f7">rev_proxy</text>
      <text x={785} y={252} textAnchor="middle" fontFamily={MONO} fontSize={18} fill={ORANGE}>TLS-Terminierung :443</text>
      <text x={785} y={280} textAnchor="middle" fontFamily={MONO} fontSize={18} fill={ORANGE}>ModSecurity + OWASP CRS</text>
      <text x={785} y={304} textAnchor="middle" fontFamily={MONO} fontSize={15} fill={MUTED}>10.0.10.20</text>
      <BlockX x={600} y={250} />

      <rect x={1360} y={110} width={240} height={170} rx={12} fill={`${ORANGE}0e`} stroke={`${ORANGE}55`} strokeWidth={2} strokeDasharray="6 6" />
      <circle cx={1480} cy={152} r={36} fill="#0b0d12" stroke={`${ORANGE}55`} strokeWidth={2} />
      <g transform="translate(1462,134)"><Ico t="server" s={1.5} c={MUTED} /></g>
      <text x={1480} y={222} textAnchor="middle" fontFamily={MONO} fontSize={25} fontWeight={700} fill="#eef1f7">dmz_host</text>
      <text x={1480} y={252} textAnchor="middle" fontFamily={MONO} fontSize={17} fill={MUTED}>nginx · nur intern</text>

      <path className="sdd-flow" d="M785,316 V370 H1480" stroke={AMBER} strokeWidth={2.5} fill="none" opacity={0.75} />
      <circle r={6} fill={AMBER}>
        <animateMotion dur="3s" repeatCount="indefinite" path="M785,316 V370 H1480" />
      </circle>
      <text x={812} y={404} fontFamily={MONO} fontSize={19} fill={AMBER}>WAF_ALERT → SIEM · nur bei "is_interrupted":true</text>
    </svg>

    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 34 }}>
      <Chip c={ORANGE}>ModSecurity v3.0.17</Chip>
      <Chip c={ORANGE}>OWASP CRS 4.30.0</Chip>
      <Chip c={RED}>Regel 942100 · libinjection</Chip>
      <Chip c={RED}>Anomaly-Score → 949110 → 403</Chip>
      <Chip c={MUTED}>JSON-Audit-Log</Chip>
    </div>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// 10 — Snort Inline-NIPS
// ─────────────────────────────────────────────────────────────────────────────

const SidRow = ({ sid, t, d }: { sid: string; t: string; d: string }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 22, border: `1.5px solid ${LINE}`, background: PANEL, borderRadius: 12, padding: '20px 26px' }}>
    <span style={{ fontFamily: MONO, fontSize: 20, color: CYAN, border: `1.5px solid ${CYAN}55`, borderRadius: 8, padding: '4px 12px', whiteSpace: 'nowrap' }}>{sid}</span>
    <div>
      <div style={{ fontSize: 27, fontWeight: 700 }}>{t}</div>
      <div style={{ fontSize: 22, color: MUTED, marginTop: 4 }}>{d}</div>
    </div>
  </div>
);

const Nips: Page = () => (
  <section style={page}>
    <GlobalFx />
    <Eyebrow c={CYAN}>SCHICHT 3 · INLINE-PRÄVENTION</Eyebrow>
    <div style={{ height: 24 }} />
    <H2>Snort als Bump-in-the-Wire.</H2>

    <svg width={1680} height={290} viewBox="0 0 1680 290" style={{ display: 'block', marginTop: 34 }}>
      <rect x={40} y={80} width={220} height={120} rx={12} fill={`${AMBER}14`} stroke={`${AMBER}88`} strokeWidth={2} />
      <g transform="translate(132,96)"><Ico t="wall" s={1.5} c={AMBER} /></g>
      <text x={150} y={160} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={700} fill="#eef1f7">edge_fw</text>
      <text x={150} y={186} textAnchor="middle" fontFamily={MONO} fontSize={16} fill={MUTED}>eth3</text>

      <path d="M260,140 H540" stroke={LINE} strokeWidth={3} />
      <path d="M840,140 H1100" stroke={LINE} strokeWidth={3} />

      <rect x={540} y={60} width={300} height={160} rx={14} fill={`${CYAN}14`} stroke={CYAN} strokeWidth={2.5} />
      <g transform="translate(672,76)"><Ico t="eye" s={1.5} c={CYAN} /></g>
      <text x={690} y={142} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill="#eef1f7">ids · Snort 2.9</text>
      <text x={690} y={170} textAnchor="middle" fontFamily={MONO} fontSize={17} fill={CYAN}>eth1 ⇄ eth2 · ohne IP</text>
      <text x={690} y={196} textAnchor="middle" fontFamily={MONO} fontSize={15} fill={MUTED}>AF_PACKET · policy_mode inline</text>

      <rect x={1100} y={108} width={230} height={64} rx={12} fill={`${MUTED}14`} stroke={`${MUTED}66`} strokeWidth={2} />
      <text x={1215} y={148} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={700} fill="#eef1f7">dmz_switch</text>
      <text x={1360} y={134} fontFamily={MONO} fontSize={18} fill={MUTED}>→ rev_proxy</text>
      <text x={1360} y={160} fontFamily={MONO} fontSize={18} fill={MUTED}>→ dmz_host</text>

      {/* legitimer Verkehr läuft durch */}
      <circle r={7} fill={GREEN}>
        <animateMotion dur="3s" repeatCount="indefinite" path="M260,128 H1100" />
      </circle>
      {/* Scan wird verworfen */}
      <circle r={7} fill={RED}>
        <animateMotion dur="2.4s" repeatCount="indefinite" path="M260,152 H522" />
        <animate attributeName="opacity" values="1;1;1;0" keyTimes="0;0.7;0.88;1" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <BlockX x={526} y={152} />
      <text x={290} y={112} fontFamily={MONO} fontSize={18} fill={GREEN}>HTTPS ✓</text>
      <text x={290} y={186} fontFamily={MONO} fontSize={18} fill={RED}>SYN → :22 · drop</text>

      <path className="sdd-flow" d="M690,220 V266 H1500" stroke={AMBER} strokeWidth={2.5} fill="none" opacity={0.75} />
      <circle r={6} fill={AMBER}>
        <animateMotion dur="2.6s" repeatCount="indefinite" path="M690,220 V266 H1500" />
      </circle>
      <text x={720} y={256} fontFamily={MONO} fontSize={18} fill={AMBER}>eth3 · 10.0.10.30 → IDS_ALERT → SIEM (UDP 514)</text>
    </svg>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 30 }}>
      <SidRow sid="SID 1000001" t="SSH-Scan blockieren" d="TCP-SYN auf Port 22 in die DMZ" />
      <SidRow sid="SID 1000002" t="ICMP-Flood stoppen" d="ab 5 Pings in 3 Sekunden" />
      <SidRow sid="SID 1000003" t="Admin-/DB-Ports" d="21 · 23 · 3306 · 8080" />
      <SidRow sid="SID 1000004" t="SQLi-Fallback" d="direkt vor 10.0.10.10:80" />
    </div>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// 11 — SIEM-Pipeline
// ─────────────────────────────────────────────────────────────────────────────

const SrcBox = ({ y, t, sub, c }: { y: number; t: string; sub: string; c: string }) => (
  <g>
    <rect x={20} y={y} width={240} height={72} rx={12} fill={`${c}14`} stroke={`${c}88`} strokeWidth={2} />
    <text x={44} y={y + 32} fontFamily={MONO} fontSize={22} fontWeight={700} fill="#eef1f7">{t}</text>
    <text x={44} y={y + 56} fontFamily={MONO} fontSize={15} fill={MUTED}>{sub}</text>
  </g>
);

const StageBox = ({ x, w, t, sub1, sub2, c, icon }: { x: number; w: number; t: string; sub1: string; sub2: string; c: string; icon: IconT }) => (
  <g>
    <rect x={x} y={70} width={w} height={160} rx={14} fill={`${c}14`} stroke={c} strokeWidth={2.5} />
    <g transform={`translate(${x + w / 2 - 20},86)`}><Ico t={icon} s={1.7} c={c} /></g>
    <text x={x + w / 2} y={160} textAnchor="middle" fontFamily={MONO} fontSize={23} fontWeight={700} fill="#eef1f7">{t}</text>
    <text x={x + w / 2} y={188} textAnchor="middle" fontFamily={MONO} fontSize={16} fill={c}>{sub1}</text>
    <text x={x + w / 2} y={212} textAnchor="middle" fontFamily={MONO} fontSize={15} fill={MUTED}>{sub2}</text>
  </g>
);

const Siem: Page = () => (
  <section style={page}>
    <GlobalFx />
    <Eyebrow c={GREEN}>SCHICHT 4 · SEHEN</Eyebrow>
    <div style={{ height: 24 }} />
    <H2>Alle Alarme laufen in einem SOC zusammen.</H2>

    <svg width={1680} height={300} viewBox="0 0 1680 300" style={{ display: 'block', marginTop: 40 }}>
      <SrcBox y={20} t="ModSecurity" sub="WAF_ALERT" c={ORANGE} />
      <SrcBox y={114} t="Snort NIPS" sub="IDS_ALERT" c={CYAN} />
      <SrcBox y={208} t="Edge-FW" sub="FW_ALERT" c={VIOLET} />

      <g stroke={AMBER} strokeWidth={3} fill="none" opacity={0.4}>
        <path d="M260,56 H360 V150" />
        <path d="M260,150 H360" />
        <path d="M260,244 H360 V150" />
      </g>
      <path className="sdd-flow" d="M360,150 H480" stroke={AMBER} strokeWidth={3} />
      <text x={290} y={290} fontFamily={MONO} fontSize={17} fill={AMBER}>syslog · UDP 514</text>

      <StageBox x={480} w={360} t="syslog_to_loki.py" sub1="parst JSON / Snort / FW" sub2="Labels: sensor·severity·mitre" c={AMBER} icon="funnel" />
      <path className="sdd-flow" d="M840,150 H940" stroke={GREEN} strokeWidth={3} />
      <StageBox x={940} w={300} t="Loki" sub1="Push-API :3100" sub2="Label-Index · LogQL" c={GREEN} icon="server" />
      <path className="sdd-flow" d="M1240,150 H1340" stroke={GREEN} strokeWidth={3} />
      <StageBox x={1340} w={320} t="Grafana SOC" sub1="Refresh 1 s" sub2="3 Kacheln + Event-Stream" c={GREEN} icon="monitor" />

      <circle r={7} fill={ORANGE}><animateMotion dur="3.2s" repeatCount="indefinite" path="M260,56 H360 V150 H1340" /></circle>
      <circle r={7} fill={CYAN}><animateMotion dur="3.2s" begin="1.06s" repeatCount="indefinite" path="M260,150 H1340" /></circle>
      <circle r={7} fill={VIOLET}><animateMotion dur="3.2s" begin="2.13s" repeatCount="indefinite" path="M260,244 H360 V150 H1340" /></circle>
    </svg>

    <div style={{ marginTop: 40, background: TERM_BG, border: `1.5px solid ${GREEN}44`, borderRadius: 'var(--osd-radius)', padding: '24px 34px', fontFamily: MONO }}>
      <div style={{ fontSize: 20, color: MUTED, letterSpacing: '0.1em' }}>NORMALISIERTES EVENT</div>
      <div style={{ fontSize: 23, marginTop: 14, lineHeight: 1.6 }}>
        <span style={{ color: MUTED }}>18:46:18.037 </span>
        <span style={{ color: ORANGE }}>[WAF | HIGH | TA0001]</span>
        <span> 10.0.0.10 → 10.0.10.20:443 | HTTP 403 | Rule 942100</span>
        <span className="sdd-blink" style={{ color: GREEN }}> ▊</span>
      </div>
    </div>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// 12 — Angriffskette
// ─────────────────────────────────────────────────────────────────────────────

const ChainCard = ({ n, tactic, id, t, who, guard, c }: { n: string; tactic: string; id: string; t: string; who: string; guard: string; c: string }) => (
  <div style={{ flex: 1, border: `1.5px solid ${c}55`, background: `${c}0c`, borderRadius: 'var(--osd-radius)', padding: '32px 34px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 700, color: c, border: `1.5px solid ${c}66`, borderRadius: 8, padding: '2px 12px' }}>PHASE {n}</span>
      <span style={{ fontFamily: MONO, fontSize: 20, color: MUTED }}>{id}</span>
    </div>
    <div style={{ fontFamily: MONO, fontSize: 21, color: c, letterSpacing: '0.12em', marginTop: 24 }}>{tactic}</div>
    <div style={{ fontSize: 34, fontWeight: 800, marginTop: 10, lineHeight: 1.2 }}>{t}</div>
    <div style={{ fontSize: 24, color: MUTED, marginTop: 16 }}>{who}</div>
    <div style={{ marginTop: 26, paddingTop: 18, borderTop: `1px solid ${LINE}`, fontSize: 24 }}>
      <span style={{ color: MUTED }}>Abwehr: </span><span style={{ fontWeight: 700 }}>{guard}</span>
    </div>
  </div>
);

const Kette: Page = () => (
  <section style={page}>
    <GlobalFx />
    <Eyebrow c={RED}>FUNKTIONSNACHWEIS · MITRE ATT&amp;CK</Eyebrow>
    <div style={{ height: 24 }} />
    <H2>Eine dreistufige Angriffskette.</H2>

    <div style={{ display: 'flex', gap: 24, marginTop: 56, alignItems: 'stretch' }}>
      <Steps>
        <Step duration={280}>
          <ChainCard n="1" id="TA0043" tactic="RECONNAISSANCE" t="Interner SSH-Port-Scan" who="int_client → rev_proxy:22" guard="Snort Inline-NIPS" c={CYAN} />
        </Step>
        <Step duration={280}>
          <ChainCard n="2" id="TA0001" tactic="INITIAL ACCESS" t="SQL-Injection über HTTPS" who="internet_client → :443" guard="ModSecurity-WAF" c={ORANGE} />
        </Step>
        <Step duration={280}>
          <ChainCard n="3" id="TA0008" tactic="LATERAL MOVEMENT" t="Aus dem VPN ins Backend" who="remote_client → 10.0.50.10" guard="Edge-Firewall" c={VIOLET} />
        </Step>
      </Steps>
    </div>

    <div style={{ marginTop: 44, display: 'flex', gap: 20, alignItems: 'center', fontSize: 28 }}>
      <Chip c={GREEN}>Ziel</Chip>
      <span>blockiert <span style={{ color: MUTED }}>+</span> Alarm im SOC-Dashboard in <span style={{ color: GREEN, fontWeight: 800 }}>&lt; 1 s</span></span>
    </div>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// 13–15 — Phasen
// ─────────────────────────────────────────────────────────────────────────────

const Terminal = ({ host, cmd, out, c }: { host: string; cmd: string; out: string; c: string }) => (
  <div style={{ background: TERM_BG, border: `1.5px solid ${LINE}`, borderRadius: 'var(--osd-radius)', overflow: 'hidden' }}>
    <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '14px 20px', borderBottom: `1px solid ${LINE}` }}>
      <span style={{ width: 13, height: 13, borderRadius: '50%', background: '#f8717188' }} />
      <span style={{ width: 13, height: 13, borderRadius: '50%', background: '#ffb22488' }} />
      <span style={{ width: 13, height: 13, borderRadius: '50%', background: '#34d39988' }} />
      <span style={{ fontFamily: MONO, fontSize: 18, color: MUTED, marginLeft: 12 }}>{host}</span>
    </div>
    <div style={{ padding: '22px 26px', fontFamily: MONO, fontSize: 22, lineHeight: 1.55, wordBreak: 'break-all' }}>
      <span style={{ color: GREEN }}>$ </span>{cmd}
      <div style={{ color: c, marginTop: 16 }}>{out}</div>
    </div>
  </div>
);

const ChainStep = ({ n, children, c }: { n: string; children: React.ReactNode; c: string }) => (
  <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
    <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 700, color: c, border: `1.5px solid ${c}66`, borderRadius: 8, padding: '2px 10px', marginTop: 2 }}>{n}</span>
    <div style={{ fontSize: 25, lineHeight: 1.45 }}>{children}</div>
  </div>
);

const LogBox = ({ children, c }: { children: React.ReactNode; c: string }) => (
  <div style={{ background: TERM_BG, border: `1.5px solid ${c}44`, borderRadius: 'var(--osd-radius)', padding: '20px 30px', fontFamily: MONO, fontSize: 20, lineHeight: 1.6 }}>
    <div style={{ fontSize: 18, color: MUTED, letterSpacing: '0.12em', marginBottom: 8 }}>GRAFANA · LIVE SECURITY EVENT STREAM</div>
    {children}
  </div>
);

const LogLine = ({ ts, tag, rest, c }: { ts: string; tag: string; rest: string; c: string }) => (
  <div>
    <span style={{ color: MUTED }}>{ts} </span>
    <span style={{ color: c }}>{tag}</span>
    <span> {rest}</span>
  </div>
);

const PhaseLayout = ({ eyebrow, title, c, left, right, log }: { eyebrow: string; title: string; c: string; left: React.ReactNode; right: React.ReactNode; log: React.ReactNode }) => (
  <section style={page}>
    <GlobalFx />
    <Eyebrow c={c}>{eyebrow}</Eyebrow>
    <div style={{ height: 24 }} />
    <H2>{title}</H2>
    <div style={{ display: 'flex', gap: 56, marginTop: 44 }}>
      <div style={{ width: 800, flexShrink: 0 }}>{left}</div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20 }}>{right}</div>
    </div>
    <div style={{ marginTop: 40 }}>{log}</div>
    <Foot />
  </section>
);

const Phase1: Page = () => (
  <PhaseLayout
    eyebrow="PHASE 1 · RECONNAISSANCE · TA0043"
    title="Port-Scan von innen → Snort verwirft."
    c={CYAN}
    left={
      <Terminal
        host="int_client · 10.0.30.10"
        cmd="docker exec clab-sun-dmz-int_client nc -zv -w 2 10.0.10.20 22"
        out="nc: 10.0.10.20:22: Operation timed out"
        c={RED}
      />
    }
    right={
      <Steps>
        <Step duration={240}><ChainStep n="1" c={CYAN}>Edge-FW lässt SSH aus dem Client-Netz für Wartung durch.</ChainStep></Step>
        <Step duration={240}><ChainStep n="2" c={CYAN}>Paket trifft auf Snort zwischen Edge-FW und DMZ-Switch.</ChainStep></Step>
        <Step duration={240}><ChainStep n="3" c={CYAN}><b>SID 1000001</b> verwirft das SYN, bevor es die DMZ erreicht.</ChainStep></Step>
        <Step duration={240}><ChainStep n="4" c={CYAN}>Alarm über eth3 an das SIEM → Kachel springt auf <b style={{ color: ORANGE }}>2</b>.</ChainStep></Step>
      </Steps>
    }
    log={
      <LogBox c={CYAN}>
        <LogLine ts="18:46:08.639" tag="[SNORT IDS | MEDIUM | TA0043]" rest="10.0.30.10:45397 → 10.0.10.20:22 | SID 1:1000001:1 SSH Port-Scan auf DMZ erkannt" c={CYAN} />
        <LogLine ts="18:46:09.638" tag="[SNORT IDS | MEDIUM | TA0043]" rest="10.0.30.10:45397 → 10.0.10.20:22 | SID 1:1000001:1 SSH Port-Scan auf DMZ erkannt" c={CYAN} />
      </LogBox>
    }
  />
);

const Phase2: Page = () => (
  <PhaseLayout
    eyebrow="PHASE 2 · INITIAL ACCESS · TA0001"
    title="SQL-Injection über HTTPS → WAF blockt."
    c={ORANGE}
    left={
      <Terminal
        host="internet_client · 10.0.0.10"
        cmd={`docker exec clab-sun-dmz-internet_client wget -qO- --no-check-certificate "https://10.0.10.20/?id=1'or'1=1"`}
        out="wget: server returned error: HTTP/1.1 403 Forbidden"
        c={RED}
      />
    }
    right={
      <Steps>
        <Step duration={240}><ChainStep n="1" c={ORANGE}>Edge-FW leitet Port 443 regelkonform an den Reverse-Proxy.</ChainStep></Step>
        <Step duration={240}><ChainStep n="2" c={ORANGE}>Nginx terminiert TLS und übergibt an ModSecurity.</ChainStep></Step>
        <Step duration={240}><ChainStep n="3" c={ORANGE}>libinjection → Regel <b>942100</b>, Score über Schwelle (949110).</ChainStep></Step>
        <Step duration={240}><ChainStep n="4" c={ORANGE}><b>403 Forbidden</b> — dmz_host sieht nichts. Alarm via UDP 514.</ChainStep></Step>
      </Steps>
    }
    log={
      <LogBox c={ORANGE}>
        <LogLine ts="18:46:18.037" tag="[WAF | HIGH | TA0001]" rest="10.0.0.10 → 10.0.10.20:443 | HTTP 403 | Rule 942100: SQL Injection Attack Detected via libinjection" c={ORANGE} />
      </LogBox>
    }
  />
);

const Phase3: Page = () => (
  <PhaseLayout
    eyebrow="PHASE 3 · LATERAL MOVEMENT · TA0008"
    title="Ausbruch aus dem VPN → Firewall verwirft."
    c={VIOLET}
    left={
      <Terminal
        host="remote_client · VPN 10.8.0.2"
        cmd="docker exec clab-sun-dmz-remote_client wget -qO- --timeout=3 http://10.0.50.10"
        out="wget: download timed out"
        c={RED}
      />
    }
    right={
      <Steps>
        <Step duration={240}><ChainStep n="1" c={VIOLET}>Pakete kommen verschlüsselt über WireGuard (wg0).</ChainStep></Step>
        <Step duration={240}><ChainStep n="2" c={VIOLET}>Nach Entschlüsselung: keine Freigabe VPN → Backend — <b>DROP</b>.</ChainStep></Step>
        <Step duration={240}><ChainStep n="3" c={VIOLET}>tcpdump auf wg0 erkennt Ziel 10.0.50.0/24 → FW_ALERT.</ChainStep></Step>
        <Step duration={240}><ChainStep n="4" c={VIOLET}>SYN + 2 Retransmissions → Kachel zeigt <b style={{ color: VIOLET }}>3</b>.</ChainStep></Step>
      </Steps>
    }
    log={
      <LogBox c={VIOLET}>
        <LogLine ts="18:46:25.435" tag="[EDGE-FW | HIGH | TA0008]" rest="10.8.0.2.60400 → 10.0.50.10.80 | VPN-Backend Zugriff verworfen (DROP)" c={VIOLET} />
        <LogLine ts="18:46:26.480" tag="[EDGE-FW | HIGH | TA0008]" rest="10.8.0.2.60400 → 10.0.50.10.80 | VPN-Backend Zugriff verworfen (DROP)" c={VIOLET} />
        <LogLine ts="18:46:27.527" tag="[EDGE-FW | HIGH | TA0008]" rest="10.8.0.2.60400 → 10.0.50.10.80 | VPN-Backend Zugriff verworfen (DROP)" c={VIOLET} />
      </LogBox>
    }
  />
);

// ─────────────────────────────────────────────────────────────────────────────
// 16 — Ergebnis (Dashboard-Screenshot)
// ─────────────────────────────────────────────────────────────────────────────

const Ergebnis: Page = () => (
  <section style={page}>
    <GlobalFx />
    <Eyebrow c={GREEN}>ERGEBNIS</Eyebrow>
    <div style={{ height: 24 }} />
    <H2>Drei Angriffe. Drei Blocks. Alles in Echtzeit.</H2>

    <div style={{ marginTop: 44, border: `1.5px solid ${GREEN}44`, borderRadius: 'var(--osd-radius)', overflow: 'hidden', background: '#111217' }}>
      <img src={dashboardShot} alt="Grafana-SOC-Dashboard nach der Angriffskette" style={{ display: 'block', width: '100%', height: 'auto' }} />
    </div>

    <div style={{ display: 'flex', gap: 18, marginTop: 34 }}>
      <Chip c={RED}>1 × WAF-Block (L7)</Chip>
      <Chip c={ORANGE}>2 × Snort-Drop (Inline)</Chip>
      <Chip c={VIOLET}>3 × Edge-FW-Drop (L3/L4)</Chip>
      <Chip c={GREEN}>Latenz &lt; 1 s</Chip>
    </div>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// 17 — Restrisiken & Ausblick
// ─────────────────────────────────────────────────────────────────────────────

const ListItem = ({ t, d, c }: { t: string; d: string; c: string }) => (
  <div style={{ borderLeft: `4px solid ${c}`, paddingLeft: 24 }}>
    <div style={{ fontSize: 28, fontWeight: 800 }}>{t}</div>
    <div style={{ fontSize: 23, lineHeight: 1.45, color: MUTED, marginTop: 6 }}>{d}</div>
  </div>
);

const Risiken: Page = () => (
  <section style={page}>
    <GlobalFx />
    <Eyebrow>KRITISCHE REFLEXION</Eyebrow>
    <div style={{ height: 24 }} />
    <H2>Grenzen des Labors — und der Weg weiter.</H2>

    <div style={{ display: 'flex', gap: 72, marginTop: 52 }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 26 }}>
        <div style={{ fontFamily: MONO, fontSize: 22, color: RED, letterSpacing: '0.2em' }}>RESTRISIKEN</div>
        <ListItem c={RED} t="Single Point of Failure" d="Alle 10 Systeme in einer VM, ohne Redundanz." />
        <ListItem c={RED} t="Selbstsigniert & UDP-Syslog" d="Keine PKI, Logs unverschlüsselt, Grafana anonym." />
        <ListItem c={RED} t="Nur Signaturen" d="Kein SOAR, kein Fail-Open-Bypass für das NIPS." />
        <ListItem c={RED} t="Geteilter Kernel" d="Ein Container Escape bricht die Isolation." />
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 26 }}>
        <div style={{ fontFamily: MONO, fontSize: 22, color: GREEN, letterSpacing: '0.2em' }}>ROADMAP · BSI / NIS-2</div>
        <ListItem c={GREEN} t="PKI & Syslog-over-TLS" d="TLS 1.3-Zertifikate, Syslog auf TCP 6514, RBAC im SIEM." />
        <ListItem c={GREEN} t="Out-of-Band-Management" d="Eigenes Mgmt-Netz, AAA via TACACS+/RADIUS, NTS." />
        <ListItem c={GREEN} t="Hochverfügbarkeit & SOAR" d="HA-Firewall-Cluster, IPS-Bypass, automatische Sperren." />
      </div>
    </div>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// 18 — Fazit
// ─────────────────────────────────────────────────────────────────────────────

const FazitCard = ({ t, d, icon, c }: { t: string; d: string; icon: IconT; c: string }) => (
  <div style={{ flex: 1, border: `1.5px solid ${c}44`, background: `${c}0a`, borderRadius: 'var(--osd-radius)', padding: '36px 40px' }}>
    <svg width={52} height={52} viewBox="0 0 24 24"><Ico t={icon} s={1} c={c} /></svg>
    <div style={{ fontSize: 32, fontWeight: 800, marginTop: 22 }}>{t}</div>
    <div style={{ fontSize: 26, lineHeight: 1.5, color: MUTED, marginTop: 12 }}>{d}</div>
  </div>
);

const Fazit: Page = () => (
  <section style={page}>
    <GlobalFx />
    <Eyebrow>FAZIT</Eyebrow>
    <div style={{ height: 26 }} />
    <H2>Die Schichten greifen ineinander.</H2>

    <div style={{ display: 'flex', gap: 28, marginTop: 64 }}>
      <FazitCard t="Mehrstufig wirksam" d="WAF stoppt L7 trotz TLS, NIPS verwirft im Datenpfad, Firewalls trennen die Zonen." icon="shield" c={RED} />
      <FazitCard t="Leichtgewichtig genügt" d="10 Container mit Industriestandard-Tools in unter 700 MiB RAM." icon="mountain" c={AMBER} />
      <FazitCard t="Sichtbar in Echtzeit" d="Jeder Angriff erscheint in unter einer Sekunde im SOC-Dashboard." icon="eye" c={GREEN} />
    </div>

    <div style={{ position: 'absolute', right: 140, bottom: 140, width: 120, height: 120 }}>
      <div className="sdd-sun" style={{ position: 'absolute', inset: 18, borderRadius: '50%', background: `radial-gradient(circle at 38% 34%, #ffd57a, ${AMBER} 60%, #d98a10)` }} />
      <div className="sdd-orbit" style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `1.5px dashed ${AMBER}40` }}>
        <div style={{ position: 'absolute', left: '50%', top: -4, width: 9, height: 9, marginLeft: -4.5, borderRadius: '50%', background: AMBER }} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: 120, bottom: 150, fontSize: 52, fontWeight: 800 }}>
      Danke — <span style={{ color: AMBER }}>Fragen?</span><span className="sdd-blink" style={{ color: AMBER }}> ▊</span>
    </div>

    <Foot />
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// Exporte
// ─────────────────────────────────────────────────────────────────────────────

const EASE_OUT = 'cubic-bezier(0, 0, 0.2, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';

export const transition: SlideTransition = {
  duration: 260,
  exit: { duration: 260, easing: EASE_IN, keyframes: [{ opacity: 1 }, { opacity: 1 }] },
  enter: {
    duration: 260,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

export const meta: SlideMeta = {
  title: 'DMZ-Programmentwurf · SUN',
  createdAt: '2026-11-27T22:00:46.305Z',
};

export const notes: (string | undefined)[] = [
  `Begrüßung, kurz das Team vorstellen.
Thema: Wir haben eine komplette Unternehmens-DMZ aufgebaut und anschließend selbst angegriffen, um zu zeigen, dass die Schutzmechanismen wirklich greifen.
Alles läuft in zehn Containern auf einer einzigen Debian-VM.`,
  `Das Grunddilemma: Die Webanwendung muss für Kunden erreichbar sein, aber jede Öffnung ist ein potenzielles Einfallstor.
(→) Unsere Lösung ist die DMZ. Bild der Sicherheitsschleuse: Besucher dürfen in den Empfang, aber nie in den Serverraum. Und selbst wenn jemand die DMZ übernimmt, stoppen weitere Barrieren die Ausbreitung.`,
  `Reines Blocken am Rand reicht nicht. Wir decken drei Aspekte ab – nacheinander aufdecken:
Präventiv: Angriffsfläche klein halten. Detektierend: Angriffe erkennen. Reaktiv: aktiv blockieren und alarmieren.
Unser hartes Erfolgskriterium für die Tests: jeder Angriff wird abgewehrt UND ist in unter einer Sekunde im Dashboard sichtbar.`,
  `Defense in Depth: Ein Angreifer braucht nur eine Lücke, wir müssen alles absichern. Deshalb mehrere Schichten hintereinander.
Von außen nach innen: Edge-Firewall auf L3/L4, Snort inline vor der DMZ, die WAF auf Layer 7, dann interne Segmentierung mit eigener Backend-Firewall, und im Kern das SIEM.
Kurz die Schutzziele CIAA nennen: Vertraulichkeit, Integrität, Verfügbarkeit, Verbindlichkeit.`,
  `Drei Prinzipien gegen Lateral Movement.
Least Privilege: Der VPN-Nutzer kommt in DMZ und Client-Netz, aber nie ins Backend. Nur WAF und IDS dürfen ins SIEM loggen – der Webserver nicht, damit ein übernommener Webserver das SIEM nicht mit Fake-Meldungen fluten kann.
Default Deny: FORWARD DROP auf allen Firewalls, jedes Paket wird geprüft.
Isolation: veth-Punkt-zu-Punkt-Links statt VLANs – damit ist VLAN-Hopping ausgeschlossen – und minimale Alpine-Images.`,
  `Die Topologie – hier etwas verweilen.
Links Internet und Remote-Office, in der Mitte die Edge-Firewall. Rechts davon die DMZ: Snort hängt inline zwischen Firewall und DMZ-Switch, dahinter Reverse-Proxy mit WAF und der eigentliche Webserver.
Oben über das Transfernetz der interne Router mit Client-Netz und – hinter einer zweiten Firewall – das Backend mit dem SIEM.
Farben der Pakete: Grün = HTTPS zum Proxy, Cyan = WireGuard-Tunnel, Amber = Alarme Richtung SIEM.`,
  `Warum diese Tools? Industriestandard, aber leichtgewichtig, damit alles in eine VM passt.
ModSecurity mit OWASP CRS, Snort, Grafana und Loki statt ELK oder Splunk.
Der Balken unten: Alle zehn Container brauchen zusammen unter 700 MiB – und davon ist der Großteil das SIEM mit ca. 585 MiB.`,
  `Schicht 1: die Firewalls, beide mit iptables.
Default Deny, dann Stateful Inspection – nur Antworten auf erlaubte Verbindungen.
Aus dem Internet ist ausschließlich der Reverse-Proxy auf 80/443 erreichbar, kein Ping.
VPN-Clients: DMZ und Client-Netz ja, Backend nein – und ein tcpdump auf wg0 meldet jeden Versuch ans SIEM.
Die Backend-Firewall lässt nur Syslog auf UDP 514 von den Sensoren und den Dashboard-Abruf aus dem Client-Netz durch.`,
  `Schicht 2: Die Firewall muss 443 öffnen – und genau da könnte Schadcode drinstecken. Ein Paketfilter ist dafür blind.
Deshalb terminiert der Reverse-Proxy TLS und ModSecurity prüft die entschlüsselte Anfrage gegen das OWASP Core Rule Set.
Grüne Spur: normaler Request kommt durch. Rote Spur: SQL-Injection wird mit 403 geblockt.
Kniff: Wir leiten nur echte Blocks mit is_interrupted:true weiter, sonst gäbe es Fehlalarme. Außerdem haben wir im Image das Low-Port-Prüfskript entfernt, damit Nginx auf 443 binden darf.`,
  `Schicht 3: Snort als Bump-in-the-Wire, also transparent als Layer-2-Brücke zwischen Edge-Firewall und DMZ-Switch, die Daten-Interfaces haben keine IP.
Legitimer Verkehr läuft durch, ein SSH-Scan wird per drop-Regel verworfen, bevor er die DMZ erreicht. Alarme gehen über ein separates drittes Interface ans SIEM.
Zwei technische Kniffe erwähnen: snaplen auf 10000, weil Containerlab-veths MTU 9500 haben und das TLS-ClientHello mit 1595 Byte sonst zu groß ist; und Checksum-Offloading per ethtool abschalten.
Unten die vier eigenen Regeln – alle mit drop statt alert.`,
  `Schicht 4: Sehen. Würden die Logs lokal bleiben, hätte niemand den Überblick – und ein Angreifer könnte Spuren löschen.
Alle Sensoren pushen per Syslog an unsere Python-Bridge. Die parst die drei Formate und vergibt einheitliche Labels: Sensor, Schweregrad und MITRE-Taktik.
Loki speichert, Grafana zeigt das SOC-Dashboard mit 1-Sekunden-Refresh. Unten sieht man, wie ein normalisiertes Event aussieht.`,
  `Jetzt der Funktionsnachweis: eine Angriffskette nach MITRE ATT&CK in drei Phasen, jede testet eine andere Schicht und ein anderes Ursprungsnetz.
Aufklärung von innen gegen Snort, Erstzugriff aus dem Internet gegen die WAF, und Lateral Movement aus dem VPN gegen die Edge-Firewall.`,
  `Phase 1: Wir nehmen an, der interne Client ist übernommen. Der Angreifer scannt Port 22 des Reverse-Proxys.
Die Firewall lässt SSH aus dem Client-Netz durch – das ist für Wartung erlaubt. Aber Snort verwirft das SYN.
Beim Angreifer: Timeout. Im Dashboard: zwei Einträge, weil das Betriebssystem nach einer Sekunde automatisch einen Retransmit schickt.`,
  `Phase 2: Externer Angreifer, SQL-Injection über HTTPS. Vorher haben wir einen normalen Zugriff ohne Fehlalarm geprüft.
Firewall lässt 443 durch, Proxy entschlüsselt, ModSecurity erkennt die Injection über libinjection, Regel 942100.
Ergebnis 403 Forbidden – der Webserver bekommt die Anfrage nie zu sehen. Ein Event im Dashboard.`,
  `Phase 3: Ein Gerät im Remote-Office ist übernommen. Über den VPN-Tunnel versucht der Angreifer, das SIEM im Backend zu erreichen.
Nach der Entschlüsselung greift Default Deny – Drop. Der tcpdump-Wächter auf wg0 meldet den Versuch.
Drei Einträge, weil das SYN plus zwei Retransmissions verworfen werden, bis der 3-Sekunden-Timeout greift.`,
  `Das ist der echte Screenshot unseres Dashboards nach der kompletten Angriffskette.
Ein WAF-Block, zwei Snort-Drops, drei Firewall-Drops – genau wie erwartet, und jede Meldung kam in unter einer Sekunde an. Damit ist das Erfolgskriterium erfüllt.`,
  `Ehrlich bleiben: Es ist ein Labor. Links die Restrisiken – alles in einer VM, selbstsignierte Zertifikate und unverschlüsseltes Syslog, nur signaturbasierte Erkennung ohne SOAR, und der geteilte Kernel der Container.
Rechts, wie man es Richtung BSI-Grundschutz und NIS-2 weiterentwickeln würde: PKI und Syslog über TLS, Out-of-Band-Management mit AAA, und Hochverfügbarkeit mit automatischer Reaktion.`,
  `Zusammenfassung in drei Sätzen: Die Schichten greifen ineinander, es geht auch leichtgewichtig, und alles ist in Echtzeit sichtbar.
Danke – wir freuen uns auf Fragen.`,
];

export default [
  Cover,
  Dilemma,
  Ziele,
  Layers,
  Prinzipien,
  Topologie,
  Stack,
  Firewalls,
  Waf,
  Nips,
  Siem,
  Kette,
  Phase1,
  Phase2,
  Phase3,
  Ergebnis,
  Risiken,
  Fazit,
] satisfies Page[];
