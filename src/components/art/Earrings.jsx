import Spark from './Spark.jsx'

function Drop({ x }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <circle cx={x} cy="120" r="11" fill="url(#goldSoft)" stroke="url(#gold)" strokeWidth="2.5" />
      <line x1={x} y1="131" x2={x} y2="184" stroke="url(#gold)" strokeWidth="2" strokeDasharray="1 6" />
      <path
        d={`M${x} 186 C${x - 34} 236 ${x - 36} 300 ${x} 334 C${x + 36} 300 ${x + 34} 236 ${x} 186Z`}
        fill="url(#goldSoft)"
        stroke="url(#gold)"
        strokeWidth="3"
      />
      <path
        d={`M${x - 12} 250 C${x - 14} 276 ${x - 8} 298 ${x} 312`}
        fill="none"
        stroke="#fff"
        strokeOpacity=".8"
        strokeWidth="3"
      />
    </g>
  )
}

export default function Earrings() {
  return (
    <svg viewBox="0 0 400 500" role="img" aria-label="Aretes largos de oro en forma de gota">
      <Drop x={130} />
      <Drop x={270} />
      <Spark x={200} y={170} s={0.8} d={0.4} />
      <Spark x={336} y={280} s={0.6} d={1.6} />
    </svg>
  )
}
