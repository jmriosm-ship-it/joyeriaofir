import Spark from './Spark.jsx'

export default function Necklace() {
  return (
    <svg viewBox="0 0 400 500" role="img" aria-label="Collar de oro con perla">
      <path
        d="M64 70 C 78 270, 322 270, 336 70"
        fill="none"
        stroke="url(#gold)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="0.1 7"
      />
      <path d="M64 70 C 78 270, 322 270, 336 70" fill="none" stroke="url(#gold)" strokeWidth="1" opacity=".55" />
      <line x1="200" y1="212" x2="200" y2="244" stroke="url(#gold)" strokeWidth="2" />
      <circle cx="200" cy="248" r="8" fill="url(#goldSoft)" stroke="url(#gold)" strokeWidth="2" />
      <circle cx="200" cy="296" r="38" fill="url(#pearl)" stroke="#d6c8ab" strokeWidth="1" />
      <ellipse cx="188" cy="283" rx="10" ry="6" fill="#fff" opacity=".85" transform="rotate(-30 188 283)" />
      <Spark x={288} y={250} s={0.9} d={0.8} />
      <Spark x={112} y={236} s={0.6} d={1.8} />
    </svg>
  )
}
