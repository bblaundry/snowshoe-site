const CONTACT_EMAIL = 'support@snowshoepartners.com'

export default function App() {
  return (
    <div className="page">
      <main className="hero">
        <p className="eyebrow">Coming soon</p>
        <h1>Snowshoe Partners</h1>
        <p className="llc">LLC</p>
        <p className="tagline">
          Technology and management consulting — steady guidance for
          complex initiatives, from first trail to summit.
        </p>
        <a className="contact" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} Snowshoe Partners LLC
      </footer>
    </div>
  )
}
