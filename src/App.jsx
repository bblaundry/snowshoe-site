const CONTACT_EMAIL = 'hello@example.com' // TODO: replace with real address

function Mountains() {
  return (
    <svg
      className="mountains"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        className="ridge-far"
        d="M0 220 L160 140 L300 200 L470 90 L620 180 L780 110 L950 190 L1120 100 L1290 170 L1440 130 L1440 320 L0 320 Z"
      />
      <path
        className="ridge-near"
        d="M0 260 L120 210 L260 250 L420 180 L560 240 L720 190 L880 250 L1040 200 L1200 255 L1340 215 L1440 240 L1440 320 L0 320 Z"
      />
    </svg>
  )
}

export default function App() {
  return (
    <div className="page">
      <main className="hero">
        <p className="eyebrow">Coming soon</p>
        <h1>Snowshoe Partners</h1>
        <p className="llc">LLC</p>
        <p className="tagline">
          Technology and program management consulting — steady guidance for
          complex initiatives, from first trail to summit.
        </p>
        <a className="contact" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
      </main>
      <Mountains />
      <footer className="footer">
        © {new Date().getFullYear()} Snowshoe Partners LLC
      </footer>
    </div>
  )
}
