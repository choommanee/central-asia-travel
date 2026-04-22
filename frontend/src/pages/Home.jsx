const tours = [
  { country: "UZBEKISTAN · 7 DAYS", title: "Samarkand & Bukhara Heritage", price: "$1,290", was: "$1,650", color: "linear-gradient(135deg,#d97743,#7c2d12)" },
  { country: "KAZAKHSTAN · 5 DAYS", title: "Almaty Mountain Retreat", price: "$890", color: "linear-gradient(135deg,#6ba9c4,#1e3a8a)" },
  { country: "KYRGYZSTAN · 8 DAYS", title: "Lake Issyk-Kul Adventure", price: "$1,540", color: "linear-gradient(135deg,#fbbf24,#7c2d12)" },
];

export default function Home() {
  return (
    <main style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      <header style={{ padding: "16px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #eee" }}>
        <div style={{ fontWeight: 800, fontSize: 20, color: "#d97743" }}>
          Central Asia <span style={{ color: "#0a1f44" }}>Travel</span>
        </div>
        <nav style={{ display: "flex", gap: 24, fontSize: 13 }}>
          <span>Tours</span><span>Hotels</span><span>Custom Trip</span><span>Stories</span><span>About</span>
        </nav>
        <button style={{ background: "#d97743", color: "white", border: "none", padding: "9px 18px", fontWeight: 700, fontSize: 12 }}>
          My Bookings
        </button>
      </header>

      <section style={{ background: "linear-gradient(135deg,#d97743 0%,#f4a261 50%,#6ba9c4 100%)", padding: "96px 32px 120px 32px", textAlign: "center", color: "white" }}>
        <div style={{ fontSize: 11, letterSpacing: "4px", opacity: 0.9 }}>DISCOVER THE SILK ROAD</div>
        <h1 style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.05, margin: "12px 0", letterSpacing: "-1.5px" }}>
          Where will Central Asia<br />take you?
        </h1>
        <p style={{ fontSize: 16, opacity: 0.9, fontStyle: "italic" }}>
          Curated tours · verified hotels · AI-built custom trips
        </p>
      </section>

      <section style={{ padding: "48px 32px" }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: "#1a1a1a", marginBottom: 20 }}>Featured Tours</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {tours.map((t) => (
            <div key={t.title} style={{ border: "1px solid #eee", borderRadius: 8, overflow: "hidden" }}>
              <div style={{ background: t.color, height: 180 }} />
              <div style={{ padding: 16 }}>
                <div style={{ fontSize: 11, color: "#888", fontWeight: 600 }}>{t.country}</div>
                <div style={{ fontWeight: 700, marginTop: 4, color: "#1a1a1a" }}>{t.title}</div>
                <div style={{ marginTop: 8 }}>
                  <span style={{ fontWeight: 700, color: "#d97743" }}>{t.price}</span>
                  {t.was && <span style={{ fontSize: 12, color: "#888", textDecoration: "line-through", marginLeft: 6 }}>{t.was}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ margin: "0 32px 48px 32px", background: "#1a1a1a", color: "white", padding: 32, borderRadius: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 11, color: "#f4a261", letterSpacing: "3px", fontWeight: 700 }}>AI CUSTOM TRIP BUILDER</div>
          <h3 style={{ fontSize: 28, fontWeight: 800, marginTop: 8 }}>Don't see your perfect trip? Let our AI build it.</h3>
          <p style={{ fontSize: 13, opacity: 0.7, marginTop: 6 }}>
            Tell us your dates, group size, and interests — we'll send you 3 quotes from vetted operators within 24 hours.
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <button style={{ background: "#f4a261", color: "#1a1a1a", border: "none", padding: "16px 24px", fontWeight: 700 }}>
            Build my trip →
          </button>
        </div>
      </section>
    </main>
  );
}
