// Destello de cuatro puntas que titila.
export default function Spark({ x, y, s = 1, d = 0 }) {
  return (
    <path
      className="spark"
      style={{ animationDelay: `${d}s`, transformOrigin: `${x}px ${y}px` }}
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -14 Q0 0 14 0 Q0 0 0 14 Q0 0 -14 0 Q0 0 0 -14Z"
      fill="url(#gold)"
    />
  )
}
