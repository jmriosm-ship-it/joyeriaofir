import Spark from './Spark.jsx'

export default function Ring() {
  return (
    <svg viewBox="0 0 400 500" role="img" aria-label="Anillo solitario de oro con diamante">
      <circle cx="200" cy="332" r="105" fill="none" stroke="url(#gold)" strokeWidth="14" />
      <circle cx="200" cy="332" r="110" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5" />
      <circle cx="200" cy="332" r="98" fill="none" stroke="#8f6a2a" strokeOpacity=".35" strokeWidth="1" />
      <g strokeLinejoin="round" strokeLinecap="round">
        <polygon points="172,148 228,148 258,176 200,238 142,176" fill="url(#gem)" stroke="url(#gold)" strokeWidth="3" />
        <g fill="none" stroke="url(#gold)" strokeWidth="1.6">
          <line x1="142" y1="176" x2="258" y2="176" />
          <line x1="172" y1="148" x2="186" y2="176" />
          <line x1="228" y1="148" x2="214" y2="176" />
          <line x1="200" y1="148" x2="186" y2="176" />
          <line x1="200" y1="148" x2="214" y2="176" />
          <line x1="186" y1="176" x2="200" y2="238" />
          <line x1="214" y1="176" x2="200" y2="238" />
          <line x1="158" y1="176" x2="200" y2="238" />
          <line x1="242" y1="176" x2="200" y2="238" />
        </g>
      </g>
      <Spark x={284} y={128} s={1.2} d={0} />
      <Spark x={120} y={112} s={0.7} d={1.1} />
      <Spark x={300} y={206} s={0.55} d={2} />
    </svg>
  )
}
