import { site } from '../data/portfolio'
import Logo from './Logo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo size={28} className="footer__logo" />
          <p>
            © {year} {site.name}. Built with React & Vite.
          </p>
        </div>
        <p className="footer__mono">pipelines → insights</p>
      </div>
    </footer>
  )
}
