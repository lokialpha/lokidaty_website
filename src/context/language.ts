import { createContext, useContext } from 'react'

export type Language = 'en' | 'my'

export const LanguageContext = createContext<{
  language: Language
  setLanguage: (language: Language) => void
}>({ language: 'en', setLanguage: () => {} })

export function useLanguage() {
  return useContext(LanguageContext)
}
