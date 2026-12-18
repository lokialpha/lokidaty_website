import { useEffect, useState, type ReactNode } from 'react'
import { LanguageContext, type Language } from './language'

const storageKey = 'loki-daty-language'

function readLanguage(): Language {
  try {
    return localStorage.getItem(storageKey) === 'my' ? 'my' : 'en'
  } catch {
    return 'en'
  }
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(readLanguage)

  useEffect(() => {
    document.documentElement.lang = language
    try {
      localStorage.setItem(storageKey, language)
    } catch {
      // The current selection still works when browser storage is unavailable.
    }
  }, [language])

  return <LanguageContext value={{ language, setLanguage }}>{children}</LanguageContext>
}
