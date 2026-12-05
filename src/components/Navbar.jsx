import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useLanguage } from '../context/useLanguage.js'
import LanguageSwitcher from './LanguageSwitcher.jsx'

const links = [
  ['/', 'home'],
  ['/about', 'about'],
  ['/services', 'services'],
  ['/gallery', 'gallery'],
  ['/contact', 'contact'],
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { t } = useLanguage()

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink className="brand" to="/" onClick={closeMenu} aria-label={t('brandHome')}>
          <span className="brand-mark" aria-hidden="true">SU</span>
          <span className="brand-copy">
            <span>{t('brandName')}</span>
            <small>{t('brandType')}</small>
          </span>
        </NavLink>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? t('closeMenu') : t('menu')}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <nav id="primary-navigation" className={`primary-navigation${menuOpen ? ' is-open' : ''}`} aria-label={t('mainNavigation')}>
          <div className="nav-links">
            {links.map(([to, key]) => (
              <NavLink
                key={key}
                to={to}
                end={to === '/'}
                onClick={closeMenu}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {t(key)}
              </NavLink>
            ))}
          </div>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  )
}

export default Navbar
