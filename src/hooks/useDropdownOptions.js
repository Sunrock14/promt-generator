import { useEffect, useMemo, useState } from 'react'
import { dropdownSeedOptions } from '../datas'
import { defaultLocale } from '../i18n/translations'

const STORAGE_KEY = 'promptDropdownCustomOptions'

const mergeOptions = (base = [], custom = [], localeCode = 'en') => {
  return [...base, ...custom].reduce((list, option) => {
    const trimmed = option.trim()
    if (!trimmed) return list
    const exists = list.some(item => item.toLocaleLowerCase(localeCode) === trimmed.toLocaleLowerCase(localeCode))
    if (!exists) list.push(trimmed)
    return list
  }, [])
}

const normalizeStoredShape = (data) => {
  if (!data || typeof data !== 'object') return {}

  const values = Object.values(data)
  const looksLikeLegacyShape = values.some(value => Array.isArray(value))

  if (looksLikeLegacyShape) {
    return { [defaultLocale]: data }
  }

  return data
}

const readStoredOptions = () => {
  if (typeof window === 'undefined') {
    return {}
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return normalizeStoredShape(parsed)
  } catch (error) {
    console.warn('Failed to parse stored dropdown options:', error)
    return {}
  }
}

const getSeedOptions = (locale) => dropdownSeedOptions[locale] ?? dropdownSeedOptions[defaultLocale] ?? {}

export const useDropdownOptions = (locale = defaultLocale) => {
  const [customOptions, setCustomOptions] = useState(() => readStoredOptions())

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customOptions))
  }, [customOptions])

  const dropdownOptions = useMemo(() => {
    const fallbackBase = getSeedOptions(defaultLocale)
    const activeBase = getSeedOptions(locale)
    const keys = new Set([...Object.keys(fallbackBase), ...Object.keys(activeBase)])

    const result = {}

    keys.forEach(key => {
      const baseList = activeBase[key] ?? fallbackBase[key] ?? []
      const customList = customOptions[locale]?.[key] ?? []
      result[key] = mergeOptions(baseList, customList, locale)
    })

    return result
  }, [locale, customOptions])

  const addCustomOption = (field, option) => {
    const sanitized = option.trim()
    if (!sanitized) return

    const normalizedValue = sanitized.toLocaleLowerCase(locale)

    setCustomOptions(prev => {
      const prevForLocale = prev[locale] ?? {}
      const customList = prevForLocale[field] ?? []
      const activeBase = getSeedOptions(locale)[field] ?? []
      const fallbackBase = getSeedOptions(defaultLocale)[field] ?? []

      const optionExists =
        customList.some(item => item.toLocaleLowerCase(locale) === normalizedValue) ||
        activeBase.some(item => item.toLocaleLowerCase(locale) === normalizedValue) ||
        fallbackBase.some(item => item.toLocaleLowerCase(locale) === normalizedValue)

      if (optionExists) {
        return prev
      }

      return {
        ...prev,
        [locale]: {
          ...prevForLocale,
          [field]: [...customList, sanitized]
        }
      }
    })
  }

  return { dropdownOptions, addCustomOption }
}
