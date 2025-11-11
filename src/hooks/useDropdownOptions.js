import { useEffect, useMemo, useState } from 'react'
import { dropdownSeedOptions } from '../datas'

const STORAGE_KEY = 'promptDropdownCustomOptions'

const readStoredOptions = () => {
  if (typeof window === 'undefined') {
    return {}
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch (error) {
    console.warn('Failed to parse stored dropdown options:', error)
    return {}
  }
}

const mergeOptions = (base = [], custom = []) => {
  return [...base, ...custom].reduce((list, option) => {
    const trimmed = option.trim()
    if (!trimmed) return list
    const exists = list.some(item => item.toLowerCase() === trimmed.toLowerCase())
    if (!exists) list.push(trimmed)
    return list
  }, [])
}

export const useDropdownOptions = () => {
  const [customOptions, setCustomOptions] = useState(() => readStoredOptions())

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customOptions))
  }, [customOptions])

  const dropdownOptions = useMemo(() => {
    return Object.entries(dropdownSeedOptions).reduce((acc, [key, base]) => {
      acc[key] = mergeOptions(base, customOptions[key])
      return acc
    }, {})
  }, [customOptions])

  const addCustomOption = (field, option) => {
    const sanitized = option.trim()
    if (!sanitized) return

    setCustomOptions(prev => {
      const existing = prev[field] ?? []
      const existsInCustom = existing.some(item => item.toLowerCase() === sanitized.toLowerCase())
      const existsInSeed = (dropdownSeedOptions[field] ?? []).some(item => item.toLowerCase() === sanitized.toLowerCase())

      if (existsInCustom || existsInSeed) {
        return prev
      }

      return {
        ...prev,
        [field]: [...existing, sanitized]
      }
    })
  }

  return { dropdownOptions, addCustomOption }
}
