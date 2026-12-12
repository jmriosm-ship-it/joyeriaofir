// Degradados dorados compartidos por todas las ilustraciones (se montan una sola vez).
export default function GoldDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="500">
          <stop offset="0" stopColor="#8f6a2a" />
          <stop offset=".3" stopColor="#d9b866" />
          <stop offset=".5" stopColor="#f6e7b2" />
          <stop offset=".75" stopColor="#c19c4f" />
          <stop offset="1" stopColor="#8f6a2a" />
        </linearGradient>
        <linearGradient id="goldSoft" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="500">
          <stop offset="0" stopColor="#d9b866" />
          <stop offset=".5" stopColor="#f8edc6" />
          <stop offset="1" stopColor="#c9a456" />
        </linearGradient>
        <linearGradient id="silver" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="500">
          <stop offset="0" stopColor="#7d8087" />
          <stop offset=".35" stopColor="#d9dce0" />
          <stop offset=".55" stopColor="#ffffff" />
          <stop offset=".8" stopColor="#aeb2b9" />
          <stop offset="1" stopColor="#7d8087" />
        </linearGradient>
        <linearGradient id="gem"gradientUnits="userSpaceOnUse" x1="140" y1="148" x2="260" y2="240">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#f3ead2" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <radialGradient id="pearl" cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#f4ede0" />
          <stop offset="1" stopColor="#d6c8ab" />
        </radialGradient>
      </defs>
    </svg>
  )
}
