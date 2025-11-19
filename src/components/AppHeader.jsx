import { useState } from 'react'
import LanguageSwitcher from './LanguageSwitcher'
import './AppHeader.css'
import { useTranslation } from '../i18n/TranslationProvider'

const GITHUB_URL = 'https://github.com/Sunrock14/promt-generator.git'

const GitHubIcon = () => (
  <svg
    viewBox="0 0 24 24"
    role="img"
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="currentColor"
      d="M12 0.5C5.37 0.5 0 5.87 0 12.5c0 5.29 3.438 9.772 8.205 11.366.6.111.82-.261.82-.58 0-.287-.01-1.046-.015-2.054-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.758-1.333-1.758-1.09-.745.082-.73.082-.73 1.205.085 1.84 1.238 1.84 1.238 1.071 1.837 2.809 1.307 3.495.998.108-.776.42-1.307.763-1.608-2.665-.304-5.466-1.333-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.47 11.47 0 0 1 3.003-.404c1.02.005 2.047.138 3.003.404 2.29-1.552 3.297-1.23 3.297-1.23.655 1.652.244 2.873.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.61-2.807 5.624-5.48 5.921.431.372.815 1.102.815 2.222 0 1.604-.015 2.896-.015 3.29 0 .321.216.697.826.578C20.565 22.268 24 17.79 24 12.5 24 5.87 18.627.5 12 .5z"
    />
  </svg>
)

const AppHeader = ({ activePage, onNavigate }) => {
  const { t } = useTranslation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { key: 'generator', label: t('common.nav.generator') },
    { key: 'examples', label: t('common.nav.examples') }
  ]

  const handleNavigate = (key) => {
    onNavigate(key)
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="app-header">
      <div className="header-main">
        <div className="brand-block">
          <div className="brand-mark">PG</div>
          <div className="brand-copy">
            <span className="brand-title">{t('common.brandTitle')}</span>
            <span className="brand-subtitle">{t('common.brandSubtitle')}</span>
          </div>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      <div className={`header-content ${isMobileMenuOpen ? 'open' : ''}`}>
        <nav className="primary-nav" aria-label={t('common.nav.label')}>
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`nav-link ${activePage === item.key ? 'active' : ''}`}
              onClick={() => handleNavigate(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <a
            href={GITHUB_URL}
            className="github-link"
            target="_blank"
            rel="noreferrer"
            aria-label={t('common.nav.githubLabel')}
          >
            <GitHubIcon />
            {/* <span>{t('common.nav.githubLabel')}</span> */}
          </a>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  )
}

export default AppHeader
