import { MapPin, Phone, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/useLanguage.js'

const currentYear = new Date().getFullYear()
const services = [
  'copperRoofing',
  'copperPlateFixing',
  'brassWork',
  'brassPlateFixing',
  'dwajasthambhaWorks',
  'sprayPainting',
  'otherTempleWorks',
]

function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-intro">
          <Link className="footer-brand" to="/">
            <span className="brand-mark" aria-hidden="true">SU</span>
            <span className="brand-copy">
              <span>{t('brandName')}</span>
              <small>{t('brandType')}</small>
            </span>
          </Link>
          <p>{t('footerDescription')}</p>
        </div>

        <div className="footer-column">
          <h2>{t('explore')}</h2>
          <ul>
            {[
              ['/', 'home'],
              ['/about', 'about'],
              ['/services', 'services'],
              ['/gallery', 'gallery'],
              ['/contact', 'contact'],
            ].map(([to, key]) => <li key={key}><Link to={to}>{t(key)}</Link></li>)}
          </ul>
        </div>

        <div className="footer-column">
          <h2>{t('ourServices')}</h2>
          <ul>{services.map((service) => <li key={service}><Link to="/services">{t(service)}</Link></li>)}</ul>
        </div>

        <div className="footer-column footer-contact">
          <h2>{t('getInTouchFooter')}</h2>
          <p><MapPin size={16} aria-hidden="true" /> {t('kalmanjaBelthangady')}, {t('karnatakaIndia')}</p>
          <p><Phone size={16} aria-hidden="true" /> {t('phoneDetailsFooter')}</p>
          <p><Mail size={16} aria-hidden="true" /> {t('emailDetailsFooter')}</p>
          <span className="coverage-note">{t('servingTemplesIndia')}</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {currentYear} {t('brandCopyright')}</span>
        <span>{t('footerTagline')}</span>
      </div>
    </footer>
  )
}

export default Footer
