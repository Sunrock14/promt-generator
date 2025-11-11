import { useTranslation } from '../i18n/TranslationProvider'
import './LanguageSwitcher.css'

const LanguageSwitcher = () => {
  const { locale, setLocale, t } = useTranslation()
  const languages = [
    { value: 'tr', label: t('common.languages.tr') },
    { value: 'en', label: t('common.languages.en') }
  ]

  return (
    <div className="language-switcher">
      <label htmlFor="language-select">{t('common.languageLabel')}</label>
      <select
        id="language-select"
        value={locale}
        onChange={(e) => setLocale(e.target.value)}
      >
        {languages.map(lang => (
          <option key={lang.value} value={lang.value}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default LanguageSwitcher
