// One original diagram per service. All are illustrative, not live data.
const ink = '#334155'
const Label = ({ x, y, children }) => <text x={x} y={y} textAnchor="middle" fontSize="13" fontWeight="600" fill={ink}>{children}</text>
const Drum = ({ x, y, fill, w = 46 }) => (
  <g stroke="#FFFDF8" strokeWidth="3" fill={fill}>
    <path d={`M${x - w} ${y}v52a${w} 15 0 0 0 ${w * 2} 0v-52`} />
    <ellipse cx={x} cy={y} rx={w} ry="15" />
  </g>
)
const Svg = ({ label, children }) => <svg viewBox="0 0 400 320" role="img" aria-label={label} className="h-auto w-full">{children}</svg>
const Flow = ({ d }) => <path d={d} fill="none" stroke="#0f9f8f" strokeWidth="3" className="flow" />
const Box = ({ x, y, w = 90, h = 50, fill, children }) => (
  <g><rect x={x} y={y} width={w} height={h} rx="14" fill={fill} /><Label x={x + w / 2} y={y + h / 2 + 5}>{children}</Label></g>
)

export const Topology = () => (
  <Svg label="A primary database replicating to two read replicas">
    <Flow d="M200 110C200 180 80 150 80 210" /><Flow d="M200 110C200 180 320 150 320 210" />
    <Drum x={200} y={50} fill="#2DD4BF" w={62} /><Drum x={80} y={215} fill="#E9D5FF" /><Drum x={320} y={215} fill="#FFDAB9" />
    <Label x={200} y={24}>Primary</Label><Label x={80} y={305}>Replica</Label><Label x={320} y={305}>Replica</Label>
  </Svg>
)

export const Pipeline = () => (
  <Svg label="Data flowing from sources through extract, transform and load stages">
    <Flow d="M55 60V160H345V250" />
    <Box x={10} y={35} fill="#A7F3D0">Sources</Box><Box x={20} y={135} fill="#FFDAB9">Extract</Box>
    <Box x={155} y={135} fill="#E9D5FF">Transform</Box><Box x={295} y={135} fill="#D9F99D">Load</Box>
    <Box x={280} y={245} w={110} fill="#2DD4BF">Warehouse</Box>
  </Svg>
)

export const StorageLayers = () => (
  <Svg label="Storage tiers: active data, backups and archive">
    {[['Active data', '#2DD4BF', 40], ['Backups', '#E9D5FF', 130], ['Archive', '#FFDAB9', 220]].map(([t, c, y], i) => (
      <g key={t}><path d={`M${70 - i * 20} ${y + 30}L200 ${y - 12}L${330 + i * 20} ${y + 30}L200 ${y + 72}Z`} fill={c} stroke="#FFFDF8" strokeWidth="4" /><Label x={200} y={y + 35}>{t}</Label></g>
    ))}
  </Svg>
)

export const Charts = () => (
  <Svg label="Illustrative dashboard with a bar chart and trend line">
    <rect x="15" y="20" width="370" height="280" rx="28" fill="#fff" />
    {[70, 105, 90, 140, 125, 180].map((h, i) => <rect key={i} x={48 + i * 54} y={260 - h} width="32" height={h} rx="10" fill={['#A7F3D0', '#D9F99D', '#FFDAB9', '#E9D5FF'][i % 4]} />)}
    <path d="M64 170L118 135L172 148L226 95L280 110L334 55" fill="none" stroke="#FF8A75" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <Label x={200} y={288}>Illustrative data</Label>
  </Svg>
)

export const Rack = () => (
  <Svg label="A server rack with monitored database hosts">
    <rect x="90" y="20" width="220" height="280" rx="28" fill="#fff" stroke="#FF8A75" strokeWidth="4" />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}><rect x="112" y={42 + i * 49} width="176" height="38" rx="10" fill={['#FFDAB9', '#FFDAB9', '#E9D5FF', '#A7F3D0', '#A7F3D0'][i]} />
        <circle cx="134" cy={61 + i * 49} r="6" fill="#2DD4BF" /><circle cx="154" cy={61 + i * 49} r="6" fill="#FFFDF8" />
        <path d={`M190 ${61 + i * 49}h76`} stroke={ink} strokeOpacity=".3" strokeWidth="5" strokeDasharray="10 8" /></g>
    ))}
  </Svg>
)

export const Migration = () => (
  <Svg label="Data moving from a source system to a target system and being reconciled">
    <Flow d="M110 120H290" /><Flow d="M110 150H290" /><Flow d="M110 180H290" />
    <Drum x={65} y={120} fill="#FFDAB9" /><Drum x={335} y={120} fill="#2DD4BF" />
    <Label x={65} y={220}>Source</Label><Label x={335} y={220}>Target</Label>
    <Box x={130} y={245} w={140} fill="#D9F99D">Reconcile</Box>
  </Svg>
)

export const AccessRings = () => (
  <Svg label="Layers of protection around data: network, identity and encryption">
    {[[150, '#E9D5FF', 'Network'], [110, '#FFDAB9', 'Identity'], [70, '#A7F3D0', 'Encryption']].map(([r, c, t]) => (
      <g key={t}><circle cx="200" cy="160" r={r} fill={c} stroke="#FFFDF8" strokeWidth="4" /><Label x={200} y={160 - r + 24}>{t}</Label></g>
    ))}
    <Drum x={200} y={145} fill="#2DD4BF" w={28} />
  </Svg>
)
