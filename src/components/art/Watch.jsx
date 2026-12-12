import Spark from './Spark.jsx'

const TICKS = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2 - Math.PI / 2
  const major = i % 3 === 0
  const r1 = major ? 50 : 54
  return {
    x1: 200 + Math.cos(a) * r1,
    y1: 250 + Math.sin(a) * r1,
    x2: 200 + Math.cos(a) * 60,
    y2: 250 + Math.sin(a) * 60,
    major,
  }
})

export default function Watch() {
  return (
    <svg viewBox="0 0 400 500" role="img" aria-label="Reloj de pulsera dorado">
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M166 178 L172 44 Q200 34 228 44 L234 178Z" fill="url(#goldSoft)" stroke="url(#gold)" strokeWidth="2.5" />
        <path d="M166 322 L172 456 Q200 466 228 456 L234 322Z" fill="url(#goldSoft)" stroke="url(#gold)" strokeWidth="2.5" />
        <g fill="url(#gold)">
          {[372, 392, 412, 432].map((y) => (
            <circle key={y} cx="200" cy={y} r="3" />
          ))}
        </g>
        <circle cx="200" cy="250" r="82" fill="#fff" stroke="url(#gold)" strokeWidth="9" />
        <circle cx="200" cy="250" r="68" fill="none" stroke="url(#gold)" strokeWidth="1.5" />
        <rect x="280" y="244" width="12" height="12" rx="2" fill="url(#goldSoft)" stroke="url(#gold)" strokeWidth="2" />
        <g stroke="url(#gold)">
          {TICKS.map((t, i) => (
            <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} strokeWidth={t.major ? 3 : 1.5} />
          ))}
        </g>
        <g stroke="#1f1b14">
          <line x1="200" y1="250" x2="200" y2="206" strokeWidth="3.5" />
          <line x1="200" y1="250" x2="228" y2="264" strokeWidth="3.5" />
        </g>
        <line x1="200" y1="262" x2="200" y2="196" stroke="url(#gold)" strokeWidth="1.5" />
        <circle cx="200" cy="250" r="5" fill="url(#gold)" />
      </g>
      <Spark x={318} y={150} s={0.9} d={0.5} />
      <Spark x={86} y={340} s={0.6} d={1.7} />
    </svg>
  )
}
