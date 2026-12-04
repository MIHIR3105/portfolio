import { techLogos, type TechLogoId } from '../../data/techLogos.generated';

/**
 * Hand-built vector diagrams used where a screenshot would be dishonest (these are backend systems).
 * Each one shows the real architecture from the project description. Dashed flow lines animate
 * only while the project is on screen (see projects.css).
 */

const W = 640;
const H = 400;

function Logo({ id, x, y, size = 22 }: { id: TechLogoId; x: number; y: number; size?: number }) {
  const l = techLogos[id];
  const color = 'color' in l ? l.color : 'var(--ink)';
  return (
    <svg x={x} y={y} width={size} height={size} viewBox={l.viewBox} aria-hidden="true">
      {l.paths.map((d, i) => (
        <path key={i} d={d} fill={color} />
      ))}
    </svg>
  );
}

interface NodeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  logo?: TechLogoId;
  accent?: boolean;
}
function Node({ x, y, w, h, label, sub, logo, accent }: NodeProps) {
  const pad = 14;
  const textX = logo ? x + pad + 30 : x + w / 2;
  return (
    <g className="diagram-node">
      <rect x={x} y={y} width={w} height={h} rx="12" className={accent ? 'diagram-box diagram-box--accent' : 'diagram-box'} />
      {logo && <Logo id={logo} x={x + pad} y={y + h / 2 - 11} />}
      <text x={textX} y={sub ? y + h / 2 - 3 : y + h / 2 + 5} textAnchor={logo ? 'start' : 'middle'} className="diagram-label">
        {label}
      </text>
      {sub && (
        <text x={textX} y={y + h / 2 + 14} textAnchor={logo ? 'start' : 'middle'} className="diagram-sub">
          {sub}
        </text>
      )}
    </g>
  );
}

function Flow({ d, dim }: { d: string; dim?: boolean }) {
  return <path d={d} className={dim ? 'diagram-flow diagram-flow--dim' : 'diagram-flow'} markerEnd="url(#diagram-arrow)" />;
}

function Defs() {
  return (
    <defs>
      <marker id="diagram-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M1 1.5L8 5L1 8.5" fill="none" stroke="var(--plum)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
    </defs>
  );
}

function Badge({ x, y, text }: { x: number; y: number; text: string }) {
  const w = text.length * 7.4 + 22;
  return (
    <g>
      <rect x={x - w / 2} y={y - 13} width={w} height="26" rx="13" className="diagram-badge" />
      <text x={x} y={y + 4} textAnchor="middle" className="diagram-badge-text">
        {text}
      </text>
    </g>
  );
}

export function EventsDiagram() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Order producers publish to Apache Kafka topics; Spring Boot consumers process them with Redis caching and rate limiting in front of PostgreSQL.">
      <Defs />
      <text x="72" y="46" textAnchor="middle" className="diagram-cap">PRODUCERS</text>
      {[0, 1, 2].map((i) => (
        <Node key={i} x={24} y={70 + i * 90} w={96} h={50} label={`Orders ${String.fromCharCode(65 + i)}`} />
      ))}

      <rect x="164" y="58" width="120" height="282" rx="16" className="diagram-lane" />
      <text x="224" y="46" textAnchor="middle" className="diagram-cap">KAFKA TOPIC</text>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="178" y={86 + i * 72} width="92" height="46" rx="10" className="diagram-box" />
          <text x="224" y={114 + i * 72} textAnchor="middle" className="diagram-sub">partition {i}</text>
        </g>
      ))}
      <g transform="translate(190 304)">
        <Logo id="kafka" x={0} y={0} size={22} />
        <text x="32" y="16" className="diagram-label">Kafka</text>
      </g>

      {[0, 1, 2].map((i) => (
        <Flow key={i} d={`M120 ${95 + i * 90}C146 ${95 + i * 90} 152 ${109 + i * 72} 178 ${109 + i * 72}`} />
      ))}

      <text x="392" y="46" textAnchor="middle" className="diagram-cap">MICROSERVICES</text>
      <Node x={322} y={84} w={140} h={62} label="Spring Boot" sub="consumers" logo="springboot" accent />
      <Node x={322} y={254} w={140} h={62} label="Spring Boot" sub="consumers" logo="springboot" accent />
      <Flow d="M270 109C296 109 300 115 322 115" />
      <Flow d="M270 253C296 253 300 285 322 285" />
      <Badge x={392} y={350} text="< 50 ms" />

      <text x="563" y="40" textAnchor="middle" className="diagram-cap">DATA</text>
      <Node x={494} y={52} w={138} h={68} label="Redis" sub="cache, limits" logo="redis" />
      <Node x={494} y={254} w={138} h={68} label="Postgres" sub="orders" logo="postgresql" />
      <Flow d="M462 112C478 112 480 88 494 88" />
      <Flow d="M462 285C478 285 480 288 494 288" />
      <Flow d="M563 120V254" dim />
      <Badge x={563} y={190} text="−40% reads" />
    </svg>
  );
}

export function RagDiagram() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Documents are ingested by a Java Spring Boot service, embedded with LangChain and stored in Pinecone; queries retrieve context from Pinecone and the OpenAI API composes the answer.">
      <Defs />
      <text x="24" y="40" className="diagram-cap">INGEST</text>
      <Node x={24} y={56} w={136} h={56} label="Documents" sub="unstructured" />
      <Node x={212} y={48} w={168} h={72} label="Spring Boot" sub="ingestion service" logo="springboot" accent />
      <Node x={212} y={168} w={168} h={72} label="LangChain" sub="Python embeddings" logo="langchain" />
      <Node x={436} y={168} w={172} h={72} label="Vector store" sub="Pinecone" accent />
      <Flow d="M160 84H212" />
      <Flow d="M296 120V168" />
      <Flow d="M380 204H436" />

      <text x="24" y="296" className="diagram-cap">QUERY</text>
      <Node x={24} y={312} w={136} h={56} label="Question" />
      <Node x={212} y={312} w={168} h={56} label="Retrieve" sub="top-k context" />
      <Node x={436} y={312} w={172} h={56} label="OpenAI API" sub="grounded answer" logo="openai" />
      <Flow d="M160 340H212" />
      <Flow d="M380 340H436" />
      <Flow d="M522 240V312" dim />
      <Badge x={522} y={276} text="92% accuracy" />
    </svg>
  );
}

export function CnnDiagram() {
  const blocks = [
    { x: 168, h: 130, w: 38 },
    { x: 238, h: 104, w: 34 },
    { x: 304, h: 78, w: 30 },
    { x: 366, h: 56, w: 26 },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="A leaf image passes through stacked convolution and pooling layers in a PyTorch CNN; a Flask API returns the predicted disease and stores it in MySQL.">
      <Defs />
      <text x="24" y="52" className="diagram-cap">INPUT</text>
      <g transform="translate(24 66)">
        {Array.from({ length: 25 }, (_, i) => (
          <rect key={i} x={(i % 5) * 22} y={Math.floor(i / 5) * 22} width="19" height="19" rx="3" className="diagram-px" style={{ opacity: 0.25 + ((i * 7) % 10) / 14 }} />
        ))}
      </g>
      <text x="24" y="200" className="diagram-sub">leaf image</text>
      <text x="168" y="52" className="diagram-cap">CONV + POOL</text>
      {blocks.map((b, i) => (
        <rect key={i} x={b.x} y={200 - b.h / 2 - 20} width={b.w} height={b.h} rx="6" className="diagram-box diagram-box--accent" style={{ opacity: 1 - i * 0.12 }} />
      ))}
      <Flow d="M138 130H164" />
      <Node x={430} y={90} w={92} h={54} label="Dense" sub="classifier" />
      <Flow d="M396 130H430" />
      <Node x={540} y={90} w={84} h={54} label="Label" sub="disease" accent />
      <Flow d="M522 117H540" />
      <g transform="translate(24 270)">
        <Node x={0} y={0} w={148} h={56} label="PyTorch" sub="train + export" logo="pytorch" />
      </g>
      <Node x={222} y={270} w={196} h={56} label="Flask API" sub="real-time inference" logo="flask" accent />
      <Node x={466} y={270} w={158} h={56} label="MySQL" sub="predictions" logo="mysql" />
      <Flow d="M172 298H222" />
      <Flow d="M418 298H466" />
      <Flow d="M582 144C582 204 500 232 330 270" dim />
    </svg>
  );
}

export function ChatDiagram() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="React clients exchange messages over WebSockets with a Node.js server, which authenticates with Firebase and stores messages in MongoDB; presence updates fan out to every client.">
      <Defs />
      <text x="24" y="44" className="diagram-cap">CLIENTS</text>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(24 ${64 + i * 96})`}>
          <rect width="132" height="76" rx="14" className="diagram-box" />
          <rect x="14" y="14" width={i === 1 ? 72 : 58} height="16" rx="8" className="diagram-bubble" />
          <rect x={132 - 14 - (i === 2 ? 50 : 80)} y="38" width={i === 2 ? 50 : 80} height="16" rx="8" className="diagram-bubble diagram-bubble--me" />
          <circle cx="112" cy="22" r="5" className="diagram-live" />
        </g>
      ))}
      <Node x={228} y={130} w={190} h={140} label="Node.js" sub="WebSocket server" logo="nodejs" accent />
      <text x="323" y="106" textAnchor="middle" className="diagram-cap">REAL-TIME</text>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M156 ${102 + i * 96}C200 ${102 + i * 96} 206 200 228 ${150 + i * 25}`} className="diagram-flow" markerEnd="url(#diagram-arrow)" />
      ))}
      <Node x={474} y={64} w={150} h={64} label="Firebase" sub="authentication" logo="firebase" />
      <Node x={474} y={272} w={150} h={64} label="MongoDB" sub="message history" logo="mongodb" />
      <Flow d="M418 160C444 160 448 96 474 96" />
      <Flow d="M418 240C444 240 448 304 474 304" />
      <Badge x={549} y={200} text="live presence" />
    </svg>
  );
}

export const diagrams = {
  events: EventsDiagram,
  rag: RagDiagram,
  cnn: CnnDiagram,
  chat: ChatDiagram,
} as const;
