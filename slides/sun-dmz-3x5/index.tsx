import { useSlidePageNumber } from '@open-slide/core';
import type { DesignSystem, Page, SlideMeta, SlideTransition } from '@open-slide/core';
import type { ReactNode } from 'react';
import dashboardShot from './assets/soc-dashboard.png';

export const design: DesignSystem = {
  palette: { bg: '#030405', text: '#eef1f7', accent: '#facc15' },
  fonts: {
    display: 'system-ui, -apple-system, "Segoe UI", sans-serif',
    body: 'system-ui, -apple-system, "Segoe UI", sans-serif',
  },
  typeScale: { hero: 108, body: 32 },
  radius: 14,
};

// Wiedererkennungsfarben: ein Service, eine Farbe, auf allen Folien
const EDGE = '#60a5fa'; // Edge-Firewall
const VPN = '#22d3ee'; // WireGuard
const SNORT = '#a78bfa'; // Snort NIPS
const WAF = '#f472b6'; // Reverse-Proxy mit ModSecurity
const WEB = '#d6b48c'; // Webserver
const BACK = '#fb923c'; // Backend-Firewall
const SIEM = '#facc15'; // SIEM (Bridge, Loki, Grafana) und Alarme

// Bedeutungsfarben
const RED = '#ef4444'; // Angriff, gesperrt
const GREEN = '#34d399'; // erlaubt

const TEXT = 'var(--osd-text)';
const MUTED = '#98a0b3';
const LINE = '#39435f';
// Schleier der Boxen: dimmt Pakete, die darunter durchlaufen (mehr Prozent = dunkler)
const BOX_VEIL = 'color-mix(in srgb, var(--osd-bg) 65%, transparent)';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

// Reihenfolge der Vortragenden (Fußzeile und Cover)
const S1 = 'Jonas Probst';
const S2 = 'Patrick Straub';
const S3 = 'Henri Naumann';

// ── Bausteine ───────────────────────────────────────────────────────────────

// Fortschritt innerhalb eines Teils: pos = Folie innerhalb des Teils, per = Folien pro Teil
const Progress = ({ name, pos, per }: { name: string; pos: number; per: number }) => {
  const pct = Math.max(0, Math.min(1, pos / per)) * 100;
  const now = pos > 0 && pos <= per;
  return (
    <div style={{ flex: 1 }}>
      <div style={{ height: 8, borderRadius: 4, background: LINE }}>
        <div style={{ height: 8, borderRadius: 4, width: `${pct}%`, background: now ? TEXT : MUTED }} />
      </div>
      <div style={{ marginTop: 10, fontSize: 22, color: now ? TEXT : MUTED, fontWeight: now ? 700 : 400 }}>{name}</div>
    </div>
  );
};

const Foot = () => {
  const { current, total } = useSlidePageNumber();
  const per = total / 3;
  return (
    <div style={{ position: 'absolute', left: 120, right: 120, bottom: 44, display: 'flex', gap: 20 }}>
      <Progress name={S1} pos={current} per={per} />
      <Progress name={S2} pos={current - per} per={per} />
      <Progress name={S3} pos={current - 2 * per} per={per} />
      <div style={{ width: 120, paddingTop: 18, textAlign: 'right', fontFamily: MONO, fontSize: 22, color: MUTED }}>
        {current} / {total}
      </div>
    </div>
  );
};

const Frame = ({ title, children }: { title: ReactNode; children: ReactNode }) => (
  <section
    style={{
      width: '100%',
      height: '100%',
      boxSizing: 'border-box',
      position: 'relative',
      background: 'var(--osd-bg)',
      color: TEXT,
      fontFamily: 'var(--osd-font-body)',
      padding: '96px 120px 130px',
      display: 'flex',
      flexDirection: 'column',
    }}
  >
    <h2
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 60,
        fontWeight: 800,
        letterSpacing: '-0.02em',
        lineHeight: 1.12,
        margin: 0,
      }}
    >
      {title}
    </h2>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 60, minHeight: 0 }}>
      {children}
    </div>
    <Foot />
  </section>
);

const C = ({ c, children }: { c: string; children: ReactNode }) => <span style={{ color: c, fontWeight: 700 }}>{children}</span>;

const Box = ({ t, s, c = LINE, dim = false, strong = false }: { t: ReactNode; s?: ReactNode; c?: string; dim?: boolean; strong?: boolean }) => (
  <div
    style={{
      flex: 1,
      boxSizing: 'border-box',
      border: `${strong ? 5 : 2}px solid ${c}`,
      borderRadius: 'var(--osd-radius)',
      padding: '30px 8px',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      background: BOX_VEIL,
      position: 'relative',
      zIndex: 1,
      opacity: dim ? 0.45 : 1,
    }}
  >
    <div style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.25, color: c === LINE ? TEXT : c }}>{t}</div>
    {s ? <div style={{ fontSize: 26, lineHeight: 1.4, color: MUTED, marginTop: 8 }}>{s}</div> : null}
  </div>
);

const Arrow = ({ label, c = MUTED, stop = false, w = 130 }: { label?: string; c?: string; stop?: boolean; w?: number }) => (
  <div style={{ width: w, flexShrink: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
    <div style={{ fontFamily: MONO, fontSize: 22, color: c, height: 34, whiteSpace: 'nowrap' }}>{label}</div>
    <svg width={w} height={36} viewBox={`0 0 ${w} 36`}>
      {stop ? (
        <g stroke={c} strokeWidth={5} strokeLinecap="round" fill="none">
          <path d={`M12,18 H${w / 2 - 22}`} strokeWidth={3} />
          <path d={`M${w / 2 - 12},6 l24,24 M${w / 2 + 12},6 l-24,24`} />
        </g>
      ) : (
        <g stroke={c} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d={`M12,18 H${w - 14}`} />
          <path d={`M${w - 26},7 L${w - 13},18 L${w - 26},29`} />
        </g>
      )}
    </svg>
    <div style={{ height: 34 }} />
  </div>
);

// Ein Paket läuft den Pfad entlang, verlischt am Ende und startet neu.
// Negatives begin versetzt den Start, ohne dass ein Punkt sichtbar wartet.
// Mit "to" wechselt die Farbe bei switchAt (0 bis 1, Anteil der Gesamtdauer).
const Packet = ({ d, c, to, switchAt = 0.5, dur = 4, begin = 0 }: { d: string; c: string; to?: string; switchAt?: number; dur?: number; begin?: number }) => {
  const t = { dur: `${dur}s`, begin: `${-begin}s`, repeatCount: 'indefinite' };
  const recolor = to ? (
    <animate {...t} attributeName="fill" values={`${c};${c};${to};${to}`} keyTimes={`0;${switchAt - 0.04};${switchAt + 0.04};1`} />
  ) : null;
  return (
    <g>
      <circle r={15} fill={c} opacity={0.22}>{recolor}</circle>
      <circle r={8} fill={c}>{recolor}</circle>
      <animateMotion {...t} path={d} calcMode="linear" keyPoints="0;1;1" keyTimes="0;0.82;1" />
      <animate {...t} attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.06;0.78;0.88;1" />
    </g>
  );
};

// Pakete laufen auf der Mittellinie der Reihe (y = 0) gedimmt unter den Boxen und ihrem Text durch
const Row = ({ children, gap = 0, packets }: { children: ReactNode; gap?: number; packets?: ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'stretch', gap, position: 'relative' }}>
    {children}
    {packets ? (
      <svg width={1680} height={2} style={{ position: 'absolute', left: 0, top: '50%', overflow: 'visible', pointerEvents: 'none' }}>
        {packets}
      </svg>
    ) : null}
  </div>
);

const Fact = ({ t, d, c = TEXT }: { t: string; d: ReactNode; c?: string }) => (
  <div style={{ flex: 1 }}>
    <div style={{ fontSize: 36, fontWeight: 800, color: c }}>{t}</div>
    <div style={{ fontSize: 30, lineHeight: 1.45, color: MUTED, marginTop: 10 }}>{d}</div>
  </div>
);

const Node = ({ x, y, t, s, c = LINE, w = 230, h = 100 }: { x: number; y: number; t: string; s: string; c?: string; w?: number; h?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={12} style={{ fill: BOX_VEIL }} stroke={c} strokeWidth={2.5} />
    <text x={x + w / 2} y={y + h / 2 - 5} textAnchor="middle" fontSize={27} fontWeight={700} fill={c === LINE ? TEXT : c}>
      {t}
    </text>
    <text x={x + w / 2} y={y + h / 2 + 28} textAnchor="middle" fontSize={22} fontFamily={MONO} fill={MUTED}>
      {s}
    </text>
  </g>
);

const Zone = ({ x, y, w, h, t, ip }: { x: number; y: number; w: number; h: number; t: string; ip: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={18} fill="none" stroke={MUTED} strokeWidth={2} strokeDasharray="4 8" />
    <text x={x + 24} y={y + 34} fontSize={24} fontWeight={700} fill={TEXT}>{t}</text>
    <text x={x + 24} y={y + 62} fontSize={22} fontFamily={MONO} fill={MUTED}>{ip}</text>
  </g>
);

// ── Teil 1 ──────────────────────────────────────────────────────────────────

const Cover: Page = () => (
  <section
    style={{
      width: '100%',
      height: '100%',
      boxSizing: 'border-box',
      position: 'relative',
      background: 'var(--osd-bg)',
      color: TEXT,
      fontFamily: 'var(--osd-font-body)',
      padding: '130px 120px',
    }}
  >
    <svg width={800} height={800} viewBox="0 0 800 800" style={{ position: 'absolute', right: -270, top: 90 }} fill="none" strokeWidth={3}>
      <circle cx={400} cy={400} r={380} stroke={EDGE} />
      <circle cx={400} cy={400} r={300} stroke={SNORT} />
      <circle cx={400} cy={400} r={220} stroke={WAF} />
      <circle cx={400} cy={400} r={140} stroke={BACK} />
      <circle cx={400} cy={400} r={56} fill={SIEM} />
    </svg>
    <div style={{ position: 'relative' }}>
      <div style={{ fontSize: 28, color: MUTED }}>Programmentwurf Sichere Unternehmensnetzwerke, TIS24, DHBW</div>
      <h1
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 'var(--osd-size-hero)',
          fontWeight: 900,
          letterSpacing: '-0.035em',
          lineHeight: 1.04,
          margin: '60px 0 48px',
        }}
      >
        Aufbau und
        <br />
        Sicherheitsüberprüfung
        <br />
        einer DMZ
      </h1>
      <p style={{ fontSize: 36, lineHeight: 1.5, color: MUTED, margin: 0, maxWidth: 1080 }}>
        Containerbasierte Sicherheitsarchitektur mit ModSecurity WAF, Snort Inline-NIPS, WireGuard-VPN und SIEM
      </p>
    </div>
    <div style={{ position: 'absolute', left: 120, bottom: 110, fontSize: 30, lineHeight: 1.5 }}>
      {S1}, {S2}, {S3}
      <div style={{ color: MUTED, fontSize: 26 }}>Prüfer: Prof. Dr. J. Schneider</div>
    </div>
  </section>
);

const Ziel: Page = () => (
  <Frame title="Ausgangslage und Zielsetzung">
    <Row packets={<><Packet d="M200,1 H840" c={GREEN} dur={3} /><Packet d="M840,1 H1150" c={RED} dur={3} begin={1.5} /></>}>
      <Box t="Internet" s="externe Clients" />
      <Arrow label="HTTP(S)" c={GREEN} w={180} />
      <Box t="DMZ" s="Reverse-Proxy, Webserver" />
      <Arrow label="gesperrt" c={RED} stop w={180} />
      <Box t="Internes Netz" s="Client-Netz, Backend" />
    </Row>
    <Row gap={56}>
      <Fact t="Präventiv" d="Segmentierung, TLS, VPN, Härtung" />
      <Fact t="Detektierend" d="Überwachung des Datenverkehrs" />
      <Fact t="Reaktiv" d="Blockierung und Alarmierung" />
    </Row>
    <div style={{ fontSize: 34, lineHeight: 1.4 }}>
      <span style={{ fontWeight: 800 }}>Erfolgskriterium:</span> Jeder Angriff wird blockiert und im <C c={SIEM}>SIEM</C> nachvollziehbar erfasst.
    </div>
  </Frame>
);

const Layer = ({ n, t, d, c }: { n: number; t: string; d: string; c: string }) => (
  <g>
    <rect x={n * 70} y={n * 148} width={1200 - n * 70} height={120} rx={14} style={{ fill: BOX_VEIL }} stroke={c} strokeWidth={3} />
    <text x={n * 70 + 36} y={n * 148 + 72} fontSize={34} fontWeight={800} fill={c}>{t}</text>
    <text x={n * 70 + 400} y={n * 148 + 71} fontSize={28} fill={TEXT}>{d}</text>
  </g>
);

const Tiefe: Page = () => (
  <Frame title="Defense in Depth: Schichtenmodell">
    <svg width={1680} height={600} viewBox="0 -8 1680 600" style={{ overflow: 'visible', fontFamily: 'var(--osd-font-body)' }}>
      <g stroke={SIEM} strokeWidth={3} fill="none">
        <path d="M1200,60 H1380" />
        <path d="M1200,208 H1380" />
        <path d="M1200,356 H1380" />
      </g>
      <path d="M1200,504 H1380" stroke={BACK} strokeWidth={3} strokeDasharray="10 8" />
      <text x={1290} y={44} textAnchor="middle" fontSize={22} fill={SIEM}>Alarme</text>
      <text x={1290} y={192} textAnchor="middle" fontSize={22} fill={SIEM}>Alarme</text>
      <text x={1290} y={340} textAnchor="middle" fontSize={22} fill={SIEM}>Alarme</text>
      <text x={1290} y={488} textAnchor="middle" fontSize={22} fill={BACK}>schützt</text>
      <Packet d="M1100,60 H1480" c={SIEM} dur={3} />
      <Packet d="M1100,208 H1480" c={SIEM} dur={3} begin={1} />
      <Packet d="M1100,356 H1480" c={SIEM} dur={3} begin={2} />
      <Layer n={0} t="Edge-Firewall" d="Paketfilterung nach IP-Adresse und Port" c={EDGE} />
      <Layer n={1} t="Snort NIPS" d="Signaturprüfung vor der DMZ" c={SNORT} />
      <Layer n={2} t="ModSecurity WAF" d="Inhaltsprüfung auf Layer 7" c={WAF} />
      <Layer n={3} t="Backend-Firewall" d="Abschottung des Backends" c={BACK} />
      <rect x={1380} y={0} width={298} height={564} rx={14} style={{ fill: BOX_VEIL }} stroke={SIEM} strokeWidth={3} />
      <text x={1529} y={270} textAnchor="middle" fontSize={44} fontWeight={800} fill={SIEM}>SIEM</text>
      <text x={1529} y={318} textAnchor="middle" fontSize={28} fill={TEXT}>zentrale Korrelation</text>
    </svg>
  </Frame>
);

const Cell = ({ children, c = MUTED, head = false }: { children?: ReactNode; c?: string; head?: boolean }) => (
  <div
    style={{
      padding: '24px 20px',
      borderBottom: `2px solid ${LINE}`,
      fontSize: head ? 30 : 32,
      fontWeight: head ? 400 : 600,
      color: c,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

const Rechte: Page = () => (
  <Frame title="Zugriffsmatrix: Default Deny und Least Privilege">
    <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr 1fr 1fr' }}>
      <Cell head>von / nach</Cell>
      <Cell head>DMZ</Cell>
      <Cell head>Client-Netz</Cell>
      <Cell head>Backend</Cell>

      <Cell c={TEXT}>Internet</Cell>
      <Cell c={GREEN}>Proxy, Port 80 und 443</Cell>
      <Cell c={RED}>gesperrt</Cell>
      <Cell c={RED}>gesperrt</Cell>

      <Cell c={VPN}>VPN (Remote-Office)</Cell>
      <Cell c={GREEN}>Proxy, Port 80 und 443</Cell>
      <Cell c={GREEN}>erlaubt</Cell>
      <Cell c={RED}>gesperrt</Cell>

      <Cell c={TEXT}>Client-Netz</Cell>
      <Cell c={GREEN}>Proxy, Port 80, 443 und 22</Cell>
      <Cell>eigene Zone</Cell>
      <Cell c={GREEN}>SIEM-Dashboard</Cell>

      <Cell c={TEXT}><C c={WAF}>WAF</C> und <C c={SNORT}>NIPS</C></Cell>
      <Cell>eigene Zone</Cell>
      <Cell c={RED}>gesperrt</Cell>
      <Cell c={GREEN}>Syslog, UDP 514</Cell>

      <Cell c={WEB}>Webserver</Cell>
      <Cell>eigene Zone</Cell>
      <Cell c={RED}>gesperrt</Cell>
      <Cell c={RED}>gesperrt</Cell>
    </div>
  </Frame>
);

const Topologie: Page = () => (
  <Frame title="Netzwerktopologie und Zonenmodell">
    <svg width={1680} height={720} viewBox="0 0 1680 720" style={{ overflow: 'visible', fontFamily: 'var(--osd-font-body)' }}>
      <Zone x={1} y={2} w={289} h={196} t="Internet" ip="10.0.0.0/24" />
      <Zone x={1} y={218} w={289} h={196} t="Remote-Office" ip="10.0.100.0/24" />
      <Zone x={1} y={486} w={289} h={204} t="Client-Netz" ip="10.0.30.0/24" />
      <Zone x={720} y={2} w={958} h={412} t="DMZ" ip="10.0.10.0/24" />
      <Zone x={1160} y={486} w={518} h={204} t="Backend" ip="10.0.50.0/24" />

      <g stroke={MUTED} strokeWidth={3} fill="none">
        <path d="M260,130 H345 V190 H420" />
        <path d="M260,346 H345 V240 H420" stroke={VPN} strokeDasharray="10 8" />
        <path d="M650,215 H760" />
        <path d="M990,215 H1060" />
        <path d="M1260,215 H1330 V130 H1400" />
        <path d="M1260,215 H1330 V310 H1400" />
        <path d="M535,265 V565" />
        <path d="M410,615 H260" />
        <path d="M660,615 H780" />
        <path d="M1050,615 H1200" />
      </g>
      <text x={304} y={404} fontSize={22} fill={VPN}>WireGuard</text>
      <text x={304} y={432} fontSize={20} fontFamily={MONO} fill={MUTED}>10.8.0.0/24</text>
      <text x={553} y={410} fontSize={20} fontFamily={MONO} fill={MUTED}>10.0.20.0/24</text>
      <text x={720} y={700} textAnchor="middle" fontSize={20} fontFamily={MONO} fill={MUTED}>10.0.40.0/24</text>

      <g fontSize={22} fill={MUTED}>
        <circle cx={752} cy={455} r={8} fill={GREEN} />
        <text x={770} y={463}>HTTPS</text>
        <circle cx={882} cy={455} r={8} fill={VPN} />
        <text x={900} y={463}>VPN</text>
        <circle cx={986} cy={455} r={8} fill={SIEM} />
        <text x={1004} y={463}>Alarm an das SIEM</text>
      </g>
      <Packet d="M145,130 H345 V190 H535 V215 H1330 V130 H1525 H1330 V310 H1525" c={GREEN} dur={7} />
      <Packet d="M145,346 H345 V240 H535 V215 H1330 V130 H1525" c={VPN} dur={6} begin={2} />
      <Packet d="M1525,130 H1330 V215 H535 V615 H1418" c={SIEM} dur={7} begin={3.5} />

      <Node x={30} y={80} t="Client" s="10.0.0.10" />
      <Node x={30} y={296} t="Client" s="10.8.0.2" c={VPN} />
      <Node x={420} y={165} t="Edge-Firewall" s="iptables, wg0" c={EDGE} />
      <Node x={760} y={165} t="Snort NIPS" s="10.0.10.30" c={SNORT} />
      <Node x={1060} y={165} w={200} t="Switch" s="Bridge" />
      <Node x={1400} y={80} w={250} t="Proxy + WAF" s="10.0.10.20" c={WAF} />
      <Node x={1400} y={260} w={250} t="Webserver" s="10.0.10.10" c={WEB} />
      <Node x={410} y={565} w={250} t="Interner Router" s="int_router" />
      <Node x={30} y={565} t="Client" s="10.0.30.10" />
      <Node x={780} y={565} w={270} t="Backend-Firewall" s="iptables" c={BACK} />
      <Node x={1200} y={565} w={436} t="SIEM: Grafana + Loki" s="10.0.50.10" c={SIEM} />
    </svg>
  </Frame>
);

// ── Teil 2 ──────────────────────────────────────────────────────────────────

const Bullet = ({ children }: { children: ReactNode }) => (
  <div style={{ fontSize: 'var(--osd-size-body)', lineHeight: 1.4, marginTop: 18 }}>{children}</div>
);

const Card = ({ t, c, children }: { t: string; c: string; children: ReactNode }) => (
  <div style={{ flex: 1, border: `2px solid ${c}`, borderRadius: 'var(--osd-radius)', padding: '36px 44px' }}>
    <div style={{ fontSize: 40, fontWeight: 800, color: c }}>{t}</div>
    {children}
  </div>
);

const Firewalls: Page = () => (
  <Frame title="Perimeter- und Zonensicherheit mit iptables">
    <div style={{ fontFamily: MONO, fontSize: 32, lineHeight: 1.7 }}>
      <div>iptables -P FORWARD <span style={{ color: RED }}>DROP</span></div>
      <div>iptables -A FORWARD -m state --state ESTABLISHED,RELATED -j <span style={{ color: GREEN }}>ACCEPT</span></div>
    </div>
    <Row gap={40}>
      <Card t="Edge-Firewall" c={EDGE}>
        <Bullet>Internet: Zugriff nur auf den <C c={WAF}>Reverse-Proxy</C></Bullet>
        <Bullet><C c={VPN}>WireGuard</C>-Tunnel terminiert an wg0</Bullet>
        <Bullet>tcpdump meldet Zugriffe auf das Backend</Bullet>
      </Card>
      <Card t="Backend-Firewall" c={BACK}>
        <Bullet>Sensoren: Syslog über UDP 514</Bullet>
        <Bullet>Client-Netz: Zugriff auf das <C c={SIEM}>SIEM</C>-Dashboard</Bullet>
        <Bullet>Übriger Verkehr wird verworfen</Bullet>
      </Card>
    </Row>
  </Frame>
);

const Waf: Page = () => (
  <Frame title="Applikationsschutz: Reverse-Proxy und ModSecurity">
    <Row packets={<><Packet d="M160,1 H1520" c={GREEN} dur={5} /><Packet d="M160,1 H1066" c={RED} dur={5} begin={2.5} /></>}>
      <Box t="Client" s="HTTPS" />
      <Arrow label="443" />
      <Box t="Reverse-Proxy" s="TLS-Terminierung" c={WAF} />
      <Arrow label="HTTP" />
      <Box t="ModSecurity" s="OWASP Core Rule Set" c={WAF} />
      <Arrow label="80" />
      <Box t="Webserver" s="geprüfte Anfragen" c={WEB} />
    </Row>
    <Row gap={56}>
      <Fact t="Regel 942100" d="SQL-Injection via libinjection" />
      <Fact t="Regel 949110" d="Schwellenwert des Anomaly-Scores" />
      <Fact t="HTTP 403" d="Abweisung am Reverse-Proxy" c={RED} />
    </Row>
  </Frame>
);

const Rule = ({ sid, t, d }: { sid: string; t: string; d: string }) => (
  <div style={{ display: 'flex', gap: 40, padding: '15px 0', borderBottom: `2px solid ${LINE}`, fontSize: 30, alignItems: 'baseline' }}>
    <span style={{ fontFamily: MONO, fontSize: 28, color: SNORT, width: 160 }}>{sid}</span>
    <span style={{ fontWeight: 700, width: 480 }}>{t}</span>
    <span style={{ color: MUTED }}>{d}</span>
  </div>
);

const Nips: Page = () => (
  <Frame title="Netzwerkprävention: Snort als Inline-NIPS">
    <Row packets={<><Packet d="M220,1 H1460" c={GREEN} dur={4} /><Packet d="M220,1 H840" c={RED} dur={4} begin={2} /></>}>
      <Box t="Edge-Firewall" s="eth3" c={EDGE} />
      <Arrow label="eth1" w={180} />
      <Box t="Snort 2.9" s="transparente Layer-2-Brücke" c={SNORT} />
      <Arrow label="eth2" w={180} />
      <Box t="DMZ-Switch" s="Reverse-Proxy, Webserver" />
    </Row>
    <div>
      <Rule sid="1000001" t="SSH-Scan" d="SYN-Paket auf Port 22" />
      <Rule sid="1000002" t="ICMP-Flood" d="ab 5 Pings in 3 Sekunden" />
      <Rule sid="1000003" t="Admin- und DB-Ports" d="21, 23, 3306, 8080" />
      <Rule sid="1000004" t="SQL-Injection ohne TLS" d="HTTP auf Port 80" />
    </div>
    <div style={{ fontSize: 30, color: MUTED }}>
      Alarmübermittlung an das <C c={SIEM}>SIEM</C> über das separate Interface <span style={{ fontFamily: MONO, color: SNORT }}>eth3</span>
    </div>
  </Frame>
);

const Huerde: Page = () => (
  <Frame title="Technische Herausforderung: TLS über das Inline-NIPS">
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 90 }}>
      <div>
        <div style={{ fontSize: 150, fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1 }}>1595</div>
        <div style={{ fontSize: 32, color: MUTED, marginTop: 14 }}>Byte TLS-ClientHello</div>
      </div>
      <div style={{ fontSize: 110, color: MUTED, lineHeight: 1.1, paddingBottom: 52 }}>&gt;</div>
      <div>
        <div style={{ fontSize: 150, fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1, color: SNORT }}>1518</div>
        <div style={{ fontSize: 32, color: MUTED, marginTop: 14 }}>Byte Standard-Snaplen von Snort</div>
      </div>
    </div>
    <Row gap={56}>
      <Fact t="snaplen: 10000" d="deckt die MTU von 9500 Byte ab" c={SNORT} />
      <Fact t="snort -k none" d="keine Prüfsummenkontrolle" c={SNORT} />
      <Fact t="ethtool tx off" d="Checksum-Offloading deaktiviert" />
    </Row>
  </Frame>
);

const EventRow = ({ c, sensor, sev, tactic }: { c: string; sensor: string; sev: string; tactic: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr 1.6fr', padding: '9px 0', borderBottom: `2px solid ${LINE}`, fontSize: 30, color: c, fontWeight: 700 }}>
    <span>{sensor}</span>
    <span>{sev}</span>
    <span>{tactic}</span>
  </div>
);

const Siem: Page = () => (
  <Frame title="Zentrale Korrelation und Visualisierung im SIEM">
    <svg width={1680} height={350} viewBox="0 0 1680 350" style={{ overflow: 'visible', fontFamily: 'var(--osd-font-body)', flexShrink: 0 }}>
      <g strokeWidth={3} fill="none">
        <path d="M290,50 H420 L560,175" stroke={WAF} />
        <path d="M290,175 H560" stroke={SNORT} />
        <path d="M290,300 H420 L560,175" stroke={EDGE} />
        <path d="M890,175 H1010" stroke={SIEM} />
        <path d="M1250,175 H1390" stroke={SIEM} />
      </g>
      <text x={300} y={160} fontFamily={MONO} fontSize={22} fill={MUTED}>UDP 514</text>
      <text x={950} y={158} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={MUTED}>Push</text>
      <text x={1320} y={158} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={MUTED}>LogQL</text>
      <Packet d="M145,50 H420 L560,175 H1530" c={WAF} to={SIEM} switchAt={0.33} dur={5} />
      <Packet d="M145,175 H1530" c={SNORT} to={SIEM} switchAt={0.34} dur={5} begin={1.67} />
      <Packet d="M145,300 H420 L560,175 H1530" c={EDGE} to={SIEM} switchAt={0.33} dur={5} begin={3.33} />
      <Node x={2} y={0} w={288} t="ModSecurity" s="JSON" c={WAF} />
      <Node x={2} y={125} w={288} t="Snort" s="Alert-Log" c={SNORT} />
      <Node x={2} y={250} w={288} t="Edge-Firewall" s="tcpdump" c={EDGE} />
      <Node x={560} y={105} w={330} h={140} t="Python-Bridge" s="Normalisierung" c={SIEM} />
      <Node x={1010} y={105} w={240} h={140} t="Loki" s="Speicherung" c={SIEM} />
      <Node x={1390} y={105} w={288} h={140} t="Grafana" s="Dashboard" c={SIEM} />
    </svg>
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr 1.6fr', paddingBottom: 10, fontFamily: MONO, fontSize: 26, color: SIEM, borderBottom: `2px solid ${SIEM}` }}>
        <span>sensor</span>
        <span>severity</span>
        <span>mitre</span>
      </div>
      <EventRow c={WAF} sensor="WAF" sev="HIGH" tactic="TA0001 Initial Access" />
      <EventRow c={SNORT} sensor="SNORT IDS" sev="MEDIUM" tactic="TA0043 Reconnaissance" />
      <EventRow c={EDGE} sensor="EDGE-FW" sev="HIGH" tactic="TA0008 Lateral Movement" />
    </div>
  </Frame>
);

// ── Teil 3 ──────────────────────────────────────────────────────────────────

const Panel = ({ t, c, children }: { t: string; c: string; children: ReactNode }) => (
  <div style={{ border: `2px solid ${c}`, borderRadius: 'var(--osd-radius)', padding: '24px 36px', marginBottom: 26 }}>
    <div style={{ fontSize: 28, color: c, marginBottom: 10, fontWeight: 700 }}>{t}</div>
    <div style={{ fontFamily: MONO, fontSize: 28, lineHeight: 1.5, whiteSpace: 'nowrap' }}>{children}</div>
  </div>
);

const Phase1: Page = () => (
  <Frame title="Phase 1: Reconnaissance (TA0043)">
    <Row packets={<Packet d="M160,1 H1066" c={RED} dur={4} />}>
      <Box t="Interner Client" s="10.0.30.10" c={RED} />
      <Arrow label="SSH 22" c={GREEN} />
      <Box t="Edge-Firewall" s="SSH zulässig" c={EDGE} />
      <Arrow c={GREEN} />
      <Box t="Snort NIPS" s="SID 1000001: drop" c={SNORT} strong />
      <Arrow c={RED} stop />
      <Box t="Reverse-Proxy" s="nicht erreicht" c={WAF} dim />
    </Row>
    <div>
      <Panel t="Angreifer: SSH-Port-Scan" c={RED}>
        <div>$ nc -zv -w 2 10.0.10.20 22</div>
        <div style={{ color: MUTED }}>nc: 10.0.10.20 (10.0.10.20:22): Operation timed out</div>
      </Panel>
      <Panel t="SIEM: 2 Einträge (SYN und 1 Retransmission)" c={SIEM}>
        <div>[<C c={SNORT}>SNORT IDS</C> | MEDIUM | TA0043] SSH Port-Scan auf DMZ erkannt</div>
      </Panel>
    </div>
  </Frame>
);

const Phase2: Page = () => (
  <Frame title="Phase 2: Initial Access (TA0001)">
    <Row packets={<Packet d="M130,1 H1193" c={RED} dur={4.5} />}>
      <Box t="Internet" s="10.0.0.10" c={RED} />
      <Arrow label="443" c={GREEN} w={84} />
      <Box t="Edge-Firewall" s="443 zulässig" c={EDGE} />
      <Arrow c={GREEN} w={84} />
      <Box t="Snort NIPS" s="TLS verschlüsselt" c={SNORT} />
      <Arrow c={GREEN} w={84} />
      <Box t="Proxy + WAF" s="Regel 942100" c={WAF} strong />
      <Arrow c={RED} stop w={84} />
      <Box t="Webserver" s="nicht erreicht" c={WEB} dim />
    </Row>
    <div>
      <Panel t="Angreifer: SQL-Injection über HTTPS" c={RED}>
        <div>$ wget "https://10.0.10.20/?id=1'or'1=1"</div>
        <div style={{ color: MUTED }}>wget: server returned error: HTTP/1.1 403 Forbidden</div>
      </Panel>
      <Panel t="SIEM: 1 Eintrag" c={SIEM}>
        <div>[<C c={WAF}>WAF</C> | HIGH | TA0001] HTTP 403 | Rule 942100: SQL Injection Attack</div>
      </Panel>
    </div>
  </Frame>
);

const Phase3: Page = () => (
  <Frame title="Phase 3: Lateral Movement (TA0008)">
    <Row packets={<Packet d="M160,1 H647" c={RED} dur={3.5} />}>
      <Box t="Remote-Client" s="10.8.0.2" c={RED} />
      <Arrow label="WireGuard" c={VPN} w={160} />
      <Box t="Edge-Firewall" s="Default Deny: DROP" c={EDGE} strong />
      <Arrow c={RED} stop />
      <Box t="Backend-Firewall" s="nicht erreicht" c={BACK} dim />
      <Arrow w={90} c={LINE} />
      <Box t="SIEM" s="nicht erreicht" c={SIEM} dim />
    </Row>
    <div>
      <Panel t="Angreifer: Zugriff aus dem VPN auf das Backend" c={RED}>
        <div>$ wget --timeout=4 http://10.0.50.10</div>
        <div style={{ color: MUTED }}>wget: download timed out</div>
      </Panel>
      <Panel t="SIEM: 3 Einträge (SYN und 2 Retransmissions)" c={SIEM}>
        <div>[<C c={EDGE}>EDGE-FW</C> | HIGH | TA0008] VPN-Backend Zugriff verworfen (DROP)</div>
      </Panel>
    </div>
  </Frame>
);

const Ergebnis: Page = () => (
  <Frame title="Evaluationsergebnis im SOC-Dashboard">
    <img
      src={dashboardShot}
      alt="Grafana-SOC-Dashboard mit 1 WAF-Block, 2 Snort-Blocks, 3 Firewall-Blocks und dem Event-Stream"
      style={{ width: 1680, height: 523, objectFit: 'contain', borderRadius: 'var(--osd-radius)' }}
    />
    <div style={{ fontSize: 34, lineHeight: 1.4 }}>
      Alle Angriffe blockiert und erfasst: 1 × <C c={WAF}>WAF</C>, 2 × <C c={SNORT}>Snort</C>, 3 × <C c={EDGE}>Edge-Firewall</C>
    </div>
  </Frame>
);

const Gap = ({ a, b }: { a: string; b: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', borderBottom: `2px solid ${LINE}`, height: 104, fontSize: 32 }}>
    <span style={{ flex: 1 }}>{a}</span>
    <Arrow c={MUTED} w={110} />
    <span style={{ flex: 1 }}>{b}</span>
  </div>
);

const Fazit: Page = () => (
  <Frame title="Restrisiken und Ausblick">
    <div>
      <div style={{ display: 'flex', fontSize: 28, color: MUTED }}>
        <span style={{ flex: 1 }}>Restrisiko im Labor</span>
        <span style={{ width: 110 }} />
        <span style={{ flex: 1 }}>Maßnahme für den Produktivbetrieb</span>
      </div>
      <Gap a="Einzelne VM mit geteiltem Kernel" b="Hochverfügbarkeit, getrennte Systeme" />
      <Gap a="Selbstsignierte Zertifikate, Klartext-Syslog" b="Unternehmens-PKI, Syslog über TLS" />
      <Gap a="Rein signaturbasierte Erkennung" b="Anomalieerkennung, SOAR-Anbindung" />
      <Gap a="Anonymer Dashboard-Zugriff" b="HTTPS, rollenbasierte Zugriffskontrolle" />
    </div>
    <div style={{ fontSize: 36, fontWeight: 700 }}>Vielen Dank für Ihre Aufmerksamkeit.</div>
  </Frame>
);

// ── Export ──────────────────────────────────────────────────────────────────

export const transition: SlideTransition = {
  duration: 240,
  exit: { duration: 240, easing: 'cubic-bezier(0.4, 0, 1, 1)', keyframes: [{ opacity: 1 }, { opacity: 1 }] },
  enter: { duration: 240, easing: 'cubic-bezier(0, 0, 0.2, 1)', keyframes: [{ opacity: 0 }, { opacity: 1 }] },
};

export const meta: SlideMeta = {
  title: 'DMZ-Programmentwurf, 3 x 5 Minuten',
  createdAt: '2026-12-01T12:02:20.523Z',
};

export const notes: (string | undefined)[] = [
  `JONAS · 0:00 bis 0:40

Guten Tag zusammen. Wir sind Jonas, Patrick und Henri, und wir stellen unseren Programmentwurf im Modul Sichere Unternehmensnetzwerke vor: Aufbau und Sicherheitsüberprüfung einer DMZ.

Wir haben ein komplettes Unternehmensnetz nachgebaut, abgesichert und danach selbst angegriffen. Ich erkläre zuerst das Ziel und die Architektur. Patrick zeigt danach die einzelnen Sicherheitsmechanismen. Und Henri führt durch die drei Angriffe und das Ergebnis.`,

  `JONAS · 0:40 bis 1:45

Ausgangspunkt ist ein Zielkonflikt. Eine geschäftskritische Webanwendung muss rund um die Uhr erreichbar sein. Aber jede Öffnung nach außen ist auch ein mögliches Einfallstor.

Die DMZ löst diesen Konflikt. Man kann sie sich wie einen Empfang vorstellen: Besucher dürfen hinein und sich anmelden. In die Büros oder in den Serverraum kommen sie von dort aus nicht.

Eine reine Abwehr am Netzrand reicht dafür nicht aus. Unser Konzept deckt drei Aspekte ab: Präventiv, also Angriffsfläche klein halten. Detektierend, also Verdächtiges bemerken. Und reaktiv, also blockieren und alarmieren.

Daraus folgt unser Erfolgskriterium: Jeder Angriff muss abgewehrt werden, und er muss im SIEM nachvollziehbar erfasst sein. Daran messen wir am Ende unser Ergebnis.`,

  `JONAS · 1:45 bis 2:50

Das wichtigste Prinzip dahinter ist Defense in Depth. Ein Angreifer braucht nur eine einzige Lücke. Wir als Verteidiger müssen alle Wege absichern. Deshalb verlassen wir uns nie auf eine einzelne Komponente.

Ganz außen steht die Edge-Firewall. Sie prüft IP-Adressen und Ports. Dahinter sitzt Snort direkt in der Leitung und verwirft bekannte Angriffsmuster, noch bevor sie die DMZ erreichen. In der DMZ prüft die Web Application Firewall den Inhalt jeder Anfrage. Denn auf Port 443 kann auch Schadcode ankommen, und den sieht ein Paketfilter nicht.

Selbst wenn die DMZ kompromittiert wird, steht vor dem Backend noch eine zweite Firewall. Sie schützt das SIEM. Rechts sieht man, dass Edge-Firewall, Snort und WAF ihre Alarme dorthin melden. Jede Komponente behält ihre Farbe übrigens in der gesamten Präsentation.

Versagt also eine Schicht, fängt die nächste den Angriff ab oder begrenzt zumindest den Schaden.`,

  `JONAS · 2:50 bis 3:55

Das zweite Prinzip ist Default Deny, zusammen mit Least Privilege. Grundsätzlich ist alles verboten. Freigegeben wird nur, was für die Aufgabe wirklich nötig ist.

In der Tabelle sieht man das gut. Aus dem Internet kommt man ausschließlich auf den Reverse-Proxy, und nur über Port 80 und 443. Wer im VPN ist, kommt ebenfalls nur über den Reverse-Proxy an die Webanwendung, nicht direkt an den Webserver, darf ins Client-Netz, aber nicht ins Backend.

Wichtig sind die letzten beiden Zeilen: Der Webserver selbst darf keine Logs ans SIEM schicken, nur WAF und NIPS dürfen das. Würde jemand den Webserver übernehmen, könnte er das SIEM sonst mit gefälschten Meldungen fluten.

Dazu kommt Isolation: Jede Zone hat ein eigenes Subnetz über Punkt-zu-Punkt-Verbindungen. Wir verwenden keine VLAN-Trunks, deshalb ist VLAN-Hopping ausgeschlossen.`,

  `JONAS · 3:55 bis 5:00 · ÜBERGABE AN PATRICK

So sieht das Ganze als Netz aus. Links sind das Internet und das Remote-Office, das über WireGuard verschlüsselt angebunden ist. Beide treffen auf die Edge-Firewall.

Die Punkte sind Pakete: grün ist HTTPS, cyan der VPN-Verkehr, gelb sind Alarme. Rechts oben ist die DMZ. Snort hängt zwischen Firewall und Switch, dahinter kommen der Reverse-Proxy mit der WAF und der Webserver. Unten führt der interne Router zum Client-Netz und, hinter der Backend-Firewall, zum SIEM.

Das sind zehn Container, gestartet mit Docker und Containerlab, alle auf einer einzigen Debian-VM. Zusammen brauchen sie unter 700 Mebibyte Arbeitsspeicher. Den größten Teil davon, rund 585, braucht allein das SIEM. Genau deshalb haben wir bei allen anderen Komponenten auf schlanke Images geachtet, meistens Alpine Linux.

Wie diese Komponenten im Detail arbeiten, zeigt Ihnen jetzt Patrick.`,

  `PATRICK · 5:00 bis 6:00

Danke, Jonas. Ich gehe die Schichten von außen nach innen durch und beginne mit den Firewalls.

Beide laufen mit iptables und folgen demselben Grundsatz. Die erste Zeile setzt die Standardregel auf DROP. Die zweite ist die Stateful Inspection: Antwortpakete kommen nur durch, wenn es vorher eine erlaubte Verbindung gab.

Auf der Edge-Firewall endet außerdem der WireGuard-Tunnel. Nach dem Entschlüsseln gelten dort sofort dieselben strengen Regeln. Zusätzlich läuft auf wg0 ein tcpdump, der jeden Versuch Richtung Backend ans SIEM meldet. Das wird bei Henri noch wichtig.

Die Backend-Firewall ist noch enger: Sensoren dürfen nur Syslog auf UDP 514 schicken, und das Client-Netz darf das Dashboard abrufen. Jeder weitere Verkehr wird verworfen.`,

  `PATRICK · 6:00 bis 7:00

Port 443 muss für Kunden offen sein. Für die Firewall sieht eine SQL-Injection dort aus wie ein normaler Besuch, denn der Inhalt ist verschlüsselt.

Deshalb endet die TLS-Verbindung am Reverse-Proxy. Er entschlüsselt die Anfrage und gibt sie an ModSecurity mit dem OWASP Core Rule Set. Erst wenn sie dort sauber ist, geht sie weiter an den Webserver. Der ist aus dem Internet nie direkt erreichbar.

Bei einer SQL-Injection schlägt zuerst Regel 942100 an, über die Bibliothek libinjection. Dadurch steigt der Anomalie-Score über den Schwellenwert, das ist Regel 949110, und der Client bekommt ein 403.

Ans SIEM melden wir bewusst nur echte Blockierungen. Sonst würde zum Beispiel schon jeder direkte Aufruf über die IP-Adresse einen Fehlalarm erzeugen.`,

  `PATRICK · 7:00 bis 8:05

Die nächste Schicht ist Snort, und zwar als Inline-NIPS. Das bedeutet, Snort bekommt keine Kopie des Verkehrs, sondern sitzt mitten in der Leitung. Jedes Paket zwischen Edge-Firewall und DMZ-Switch muss durch.

Die beiden Daten-Interfaces haben keine IP-Adresse. Snort arbeitet als transparente Brücke auf Layer 2 und ist dort nicht adressierbar. Die Alarme gehen getrennt über ein drittes Interface.

Wir haben vier eigene Regeln geschrieben. Alle benutzen drop und nicht alert: Sie melden also nicht nur, sondern blockieren.

Zwei Einschränkungen sind dabei zu nennen. Die SSH-Regel verwirft schon das allererste SYN. Das ist für den Nachweis im Labor gewollt, produktiv bräuchte man einen Schwellenwert oder ein eigenes Management-Netz. Und Regel vier greift nur bei unverschlüsseltem HTTP, weil Snort in TLS nicht hineinsehen kann. Dafür haben wir die WAF.`,

  `PATRICK · 8:05 bis 9:00

Eine technische Herausforderung bestand in folgendem Verhalten: Ping durch Snort funktionierte, aber HTTPS lief immer in einen Timeout.

Der Grund steht hier. Containerlab legt seine virtuellen Schnittstellen mit einer MTU von 9500 an. Dadurch darf das TLS-ClientHello als ein einziges Paket mit 1595 Byte ankommen. Snort liest standardmäßig aber nur 1518 Byte. Kleine Pings passen, der TLS-Handshake nicht.

Gelöst haben wir das mit drei Einstellungen. Snaplen auf 10000. Das Checksum-Offloading haben wir per ethtool abgeschaltet, weil weitergeleitete Pakete sonst ungültige Prüfsummen hatten. Und Snort selbst prüft auf diesen virtuellen Schnittstellen keine Prüfsummen mehr.

Damit läuft HTTPS sauber durch das Inline-NIPS.`,

  `PATRICK · 9:00 bis 10:00 · ÜBERGABE AN HENRI

Blocken allein reicht nicht, wir wollen es auch sehen. Würden die Logs lokal liegen, hätte niemand den Überblick. Und ein Angreifer könnte nach einer Übernahme seine Spuren löschen.

Deshalb schicken alle drei Sensoren ihre Alarme sofort per Syslog ins isolierte Backend. Dort nimmt unsere Python-Bridge sie an. Sie versteht drei verschiedene Formate und macht daraus ein einheitliches. Auf der Folie sieht man das am Farbwechsel: Vor der Bridge hat jede Meldung die Farbe ihres Sensors, danach ist sie normalisiert und gelb. Unten stehen die drei Labels: welcher Sensor, welcher Schweregrad und welche MITRE-ATT&CK-Taktik.

Loki speichert das ressourcenschonend, Grafana zeigt es im SOC-Dashboard mit einem Refresh von einer Sekunde.

Damit steht die Architektur. Wie sie sich unter realen Angriffen verhält, zeigt Ihnen jetzt Henri.`,

  `HENRI · 10:00 bis 11:05

Danke, Patrick. Wir haben unser Netz mit einer dreistufigen Angriffskette nach MITRE ATT&CK getestet: Aufklärung, Erstzugriff und Ausbreitung. Jede Phase kommt aus einem anderen Netz und trifft eine andere Schicht.

Phase 1 beginnt innen. Wir nehmen an, ein Arbeitsplatzrechner ist übernommen und scannt den SSH-Port des Reverse-Proxys. Die Edge-Firewall lässt das durch, denn SSH ist aus dem Client-Netz für die Wartung erlaubt. Hier greift also die zweite Schicht: Snort verwirft das SYN-Paket.

Der Angreifer sieht nur einen Timeout. Er erfährt nicht einmal, ob der Port existiert.

Im SIEM stehen zwei Einträge. Das ist kein Fehler: Nach einer Sekunde ohne Antwort schickt das Betriebssystem das SYN automatisch noch einmal, und auch das wird verworfen.`,

  `HENRI · 11:05 bis 12:05

Phase 2 kommt aus dem Internet. Vorher haben wir geprüft, dass ein normaler HTTPS-Aufruf ohne Fehlalarm durchgeht. Jetzt hängen wir eine SQL-Injection an die URL.

Die Edge-Firewall lässt Port 443 regelkonform durch. Snort sieht nur verschlüsselten Verkehr. Erst am Reverse-Proxy wird entschlüsselt, und dort erkennt ModSecurity die Injection.

Der Angreifer bekommt 403 Forbidden. Der Webserver selbst hat die Anfrage nie gesehen.

Und im SIEM steht genau ein Eintrag, mit Schweregrad HIGH und der Taktik Initial Access.

Man sieht hier gut, warum wir mehrere Schichten brauchen: Zwei davon konnten diesen Angriff gar nicht erkennen, die dritte hat ihn gestoppt.`,

  `HENRI · 12:05 bis 13:05

In Phase 3 ist ein Gerät im Remote-Office übernommen. Der VPN-Tunnel ist gültig, der Angreifer ist also authentifiziert im Netz. Von dort will er ins Backend, um das SIEM zu kompromittieren. Das ist klassisches Lateral Movement.

Die Pakete kommen durch den Tunnel an der Edge-Firewall an, werden entschlüsselt, und dann greift Default Deny: Das Ziel Backend ist für VPN-Clients nicht freigegeben.

Beim Angreifer bricht der Aufruf mit einem Timeout ab.

Der tcpdump auf wg0, den Patrick erwähnt hat, meldet drei Einträge: das erste SYN und zwei automatische Wiederholungen, nach einer und nach drei Sekunden, weil TCP die Wartezeit jedes Mal verdoppelt. Deshalb läuft der Test mit vier Sekunden Timeout.

Ein gültiger VPN-Zugang heißt bei uns also nicht, dass man überall hinkommt.`,

  `HENRI · 13:05 bis 13:50

Hier ist der Screenshot unseres Dashboards nach allen drei Angriffen. Oben die Zähler: ein WAF-Block, zwei Snort-Blocks, drei Firewall-Blocks. Genau die Zahlen, die wir eben gesehen haben.

Darunter der Event-Stream, von unten nach oben gelesen: zuerst der Scan, dann die SQL-Injection, dann die drei VPN-Versuche. Man kann die ganze Angriffskette an einer Stelle nachvollziehen.

Alle drei Angriffe wurden blockiert und sind vollständig erfasst, die Meldungen erschienen in Echtzeit. Damit ist das Erfolgskriterium vom Anfang erfüllt.`,

  `HENRI · 13:50 bis 15:00

Zum Schluss die Grenzen, denn hundertprozentigen Schutz gibt es nicht. Links steht, was im Labor genügt, rechts, was für den produktiven Einsatz nötig wäre.

Erstens: Alles läuft auf einer VM mit einem geteilten Kernel. Das ist ein Single Point of Failure und ein Risiko bei einem Container Escape. Zweitens: Die Zertifikate sind selbstsigniert, und die Logs gehen unverschlüsselt über UDP. Drittens: Snort kennt nur Signaturen, und das SIEM sperrt noch nichts automatisch. Viertens: Das Dashboard ist für die Demo ohne Anmeldung offen.

Unser Fazit: Die Schichten greifen nachweisbar ineinander. Es geht mit leichtgewichtigen Open-Source-Werkzeugen auf einer einzigen VM. Und jeder Angriff wird in Echtzeit sichtbar.

Vielen Dank fürs Zuhören. Wir freuen uns auf Ihre Fragen.`,
];

export default [
  Cover, Ziel, Tiefe, Rechte, Topologie,
  Firewalls, Waf, Nips, Huerde, Siem,
  Phase1, Phase2, Phase3, Ergebnis, Fazit,
] satisfies Page[];
