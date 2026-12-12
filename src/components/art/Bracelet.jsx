import Spark from './Spark.jsx'

const N = 30
const DOTS = Array.from({ length: N }, (_, i) => {
  const a = (i / N) * Math.PI * 2
  return { x: 200 + Math.cos(a) * 140, y: 262 + Math.sin(a) * 64, back: Math.sin(a) < 0 }
})

export default function Bracelet() {
  return (
    <svg viewBox="0 0 400 500" role="img" aria-label="Pulsera de oro con piedras pequeñas">
      <ellipse cx="200" cy="262" rx="140" ry="64" fill="none" stroke="url(#gold)" strokeWidth="2" />
      <ellipse cx="200" cy="262" rx="124" ry="52" fill="none" stroke="url(#gold)" strokeWidth="1" opacity=".5" />
      {DOTS.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r={d.back ? 4 : 6}
          fill="url(#gem)"
          stroke="url(#gold)"
          strokeWidth={d.back ? 1.2 : 2}
          opacity={d.back ? 0.55 : 1}
        />
      ))}
      <Spark x={330} y={190} s={0.9} d={0.3} />
      <Spark x={86} y={330} s={0.6} d={1.5} />
    </svg>
  )
}
