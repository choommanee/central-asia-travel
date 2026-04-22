import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <div className="footer-brand">🕌 SilkRoute.ai</div>
          <p className="footer-desc">
            The first AI-native travel platform for Central Asia. We find deals that
            don't exist anywhere else.
          </p>
        </div>
        <div className="footer-col">
          <h4>Destinations</h4>
          <Link to="/search?destination=Uzbekistan">Uzbekistan</Link>
          <Link to="/search?destination=Kazakhstan">Kazakhstan</Link>
          <Link to="/search?destination=Kyrgyzstan">Kyrgyzstan</Link>
        </div>
        <div className="footer-col">
          <h4>Platform</h4>
          <Link to="/search?type=tour">Tours</Link>
          <Link to="/search?type=hotel">Hotels</Link>
          <Link to="/admin">AI Dashboard</Link>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <a href="#">About</a>
          <a href="#">Investors</a>
          <a href="#">Blog</a>
        </div>
      </div>
      <div className="footer-bottom">
        © 2025 SilkRoute.ai — AI-Powered Travel Discovery
      </div>
    </footer>
  )
}
