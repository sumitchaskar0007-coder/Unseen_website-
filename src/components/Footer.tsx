import { ArrowUpRight, LockKeyhole } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const nav = [['About', '/about'], ['Services', '/services'], ['Work', '/portfolio'], ['Portfolio', '/gallery'], ['Journal', '/blog'], ['Contact', '/contact']]
const resources = [['Careers', '/careers'], ['Privacy', '/privacy-policy'], ['Terms', '/terms-of-service']]
const ads = [
  { label: 'Unseen School ERP', url: 'https://jadhavaredu.com/login', logo: 'jadhavar-logo.png', width: 942, height: 342 },
  { label: 'OpsphereOne', url: 'https://opsphereone.com/', logo: 'opsphereone-mark.svg', width: 640, height: 630 },
]

export function Footer() {
  const { pathname } = useLocation()

  return (
    <footer className="site-footer">
      <div className="site-footer-shell">
        <div className="site-footer-top">
          <div className="site-footer-brand"><Link to="/" className="site-footer-logo" aria-label="Unseen Studio home"><span>UNSEEN</span><small>STUDIO</small></Link><p>An independent creative studio building films, brands and digital experiences from Pune to everywhere.</p></div>
          <div className="site-footer-column"><p>Explore</p>{nav.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</div>
          <div className="site-footer-column"><p>Resources</p>{resources.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</div>
          <div className="site-footer-contact"><p>New business</p><a href="mailto:hello.trijjamedia@gmail.com">hello.trijjamedia@gmail.com <ArrowUpRight /></a><a href="https://wa.me/917709814062" target="_blank" rel="noopener noreferrer">+91 77098 14062 <ArrowUpRight /></a><span>Pune, Maharashtra 411068</span><Link to="/admin" className="site-footer-admin"><LockKeyhole /> Admin dashboard</Link></div>
        </div>
        {pathname === '/' && (
          <section className="site-footer-ads" aria-labelledby="site-footer-ads-title">
            <h2 id="site-footer-ads-title">Ad</h2>
            <ul>
              {ads.map(({ label, url, logo, width, height }) => (
                <li key={url}>
                  <a href={url}>
                    <span className="site-footer-ad-logo">
                      <img
                        src={`${import.meta.env.BASE_URL}assets/logos/${logo}`}
                        alt=""
                        width={width}
                        height={height}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="site-footer-word" aria-label="Unseen Studios"><span>UNSEEN</span><small>STUDIOS</small></div>
        <div className="site-footer-bottom"><span>© {new Date().getFullYear()} Unseen Studios</span><div><a href="https://www.instagram.com/unseenstudios.in">Instagram</a><a href="https://www.linkedin.com/company/collage-digital-marketing-technologies/">LinkedIn</a><a href="https://www.youtube.com/@unseenstudios01">YouTube</a></div><span>Ideas to impact.</span></div>
      </div>
    </footer>
  )
}
