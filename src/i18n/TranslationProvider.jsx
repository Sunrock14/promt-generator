import { createContext, useContext, useMemo, useState } from 'react'
import { defaultLocale, translations } from './translations'

const TranslationContext = createContext({
  locale: defaultLocale,
  setLocale: () => {},
  t: (key) => key
})

const getNestedValue = (object, path) => {
  return path.split('.').reduce((acc, segment) => {
    if (acc && typeof acc === 'object' && segment in acc) {
      return acc[segment]
    }
    return undefined
  }, object)
}

export const TranslationProvider = ({ children, initialLocale = defaultLocale }) => {
  const [locale, setLocale] = useState(initialLocale)

  const t = (path) => {
    const localized = getNestedValue(translations[locale], path)
    return localized !== undefined ? localized : path
  }

  const value = useMemo(() => ({
    locale,
    setLocale,
    t
  }), [locale])

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  )
}

export const useTranslation = () => {
  const context = useContext(TranslationContext)
  if (!context) {
    throw new Error('useTranslation must be used within TranslationProvider')
  }
  return context
}
