"use client"

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'

// Supported locales
export type Locale = 'en' | 'ar' | 'zh' | 'hi'

// Language metadata for display
export const LANGUAGES: Record<Locale, { name: string; nativeName: string; flag: string; dir: 'ltr' | 'rtl' }> = {
    en: { name: 'English', nativeName: 'English', flag: '🇺🇸', dir: 'ltr' },
    ar: { name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', dir: 'rtl' },
    zh: { name: 'Chinese', nativeName: '中文', flag: '🇨🇳', dir: 'ltr' },
    hi: { name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', dir: 'ltr' },
}

// Country code to locale mapping
const COUNTRY_TO_LOCALE: Record<string, Locale> = {
    // Arabic-speaking countries
    EG: 'ar', SA: 'ar', AE: 'ar', KW: 'ar', QA: 'ar', BH: 'ar', OM: 'ar',
    JO: 'ar', LB: 'ar', SY: 'ar', IQ: 'ar', YE: 'ar', LY: 'ar', TN: 'ar',
    DZ: 'ar', MA: 'ar', SD: 'ar', PS: 'ar',
    // Chinese-speaking regions
    CN: 'zh', TW: 'zh', HK: 'zh', MO: 'zh', SG: 'zh',
    // Hindi-speaking country
    IN: 'hi',
    // Default to English for everything else
}

const STORAGE_KEY = 'esportgate_locale'

// Translation type
type TranslationDict = Record<string, string | Record<string, string>>

// I18n Context interface
interface I18nContextType {
    locale: Locale
    setLocale: (locale: Locale) => void
    t: (key: string, params?: Record<string, string | number>) => string
    dir: 'ltr' | 'rtl'
    isLoading: boolean
}

const I18nContext = createContext<I18nContextType | null>(null)

// Cache for loaded translations
const translationsCache: Partial<Record<Locale, TranslationDict>> = {}

// Load translations for a locale
async function loadTranslations(locale: Locale): Promise<TranslationDict> {
    if (translationsCache[locale]) {
        return translationsCache[locale]!
    }

    try {
        const translations = await import(`@/locales/${locale}.json`)
        translationsCache[locale] = translations.default || translations
        return translationsCache[locale]!
    } catch (error) {
        console.error(`Failed to load translations for ${locale}:`, error)
        // Fallback to English
        if (locale !== 'en') {
            return loadTranslations('en')
        }
        return {}
    }
}

// Detect user's locale based on IP geolocation
async function detectLocale(): Promise<Locale> {
    try {
        // Check localStorage first
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored && LANGUAGES[stored as Locale]) {
            return stored as Locale
        }

        // Try to detect from IP geolocation
        const response = await fetch('https://ipapi.co/json/', {
            signal: AbortSignal.timeout(3000) // 3 second timeout
        })

        if (response.ok) {
            const data = await response.json()
            const countryCode = data.country_code?.toUpperCase()
            if (countryCode && COUNTRY_TO_LOCALE[countryCode]) {
                return COUNTRY_TO_LOCALE[countryCode]
            }
        }
    } catch (error) {
        console.log('Could not detect locale from IP, using default')
    }

    // Check browser language as fallback
    try {
        const browserLang = navigator.language?.substring(0, 2).toLowerCase()
        if (browserLang === 'ar') return 'ar'
        if (browserLang === 'zh') return 'zh'
        if (browserLang === 'hi') return 'hi'
    } catch { }

    return 'en'
}

// Get nested value from object using dot notation
function getNestedValue(obj: TranslationDict, path: string): string | undefined {
    const keys = path.split('.')
    let current: unknown = obj

    for (const key of keys) {
        if (current && typeof current === 'object' && key in current) {
            current = (current as Record<string, unknown>)[key]
        } else {
            return undefined
        }
    }

    return typeof current === 'string' ? current : undefined
}

// I18n Provider component
export function I18nProvider({ children }: { children: ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>('en')
    const [translations, setTranslations] = useState<TranslationDict>({})
    const [isLoading, setIsLoading] = useState(true)

    // Initialize locale on mount
    useEffect(() => {
        let mounted = true

        async function init() {
            const detectedLocale = await detectLocale()
            if (mounted) {
                setLocaleState(detectedLocale)
                const trans = await loadTranslations(detectedLocale)
                if (mounted) {
                    setTranslations(trans)
                    setIsLoading(false)
                    // Update document direction
                    document.documentElement.lang = detectedLocale
                    document.documentElement.dir = LANGUAGES[detectedLocale].dir
                }
            }
        }

        init()
        return () => { mounted = false }
    }, [])

    // Handle locale change
    const setLocale = useCallback(async (newLocale: Locale) => {
        setLocaleState(newLocale)
        localStorage.setItem(STORAGE_KEY, newLocale)

        const trans = await loadTranslations(newLocale)
        setTranslations(trans)

        // Update document direction for RTL support
        document.documentElement.lang = newLocale
        document.documentElement.dir = LANGUAGES[newLocale].dir
    }, [])

    // Translation function
    const t = useCallback((key: string, params?: Record<string, string | number>): string => {
        let text = getNestedValue(translations, key)

        if (!text) {
            // Return key as fallback (useful for development)
            console.warn(`Missing translation: ${key}`)
            return key
        }

        // Replace parameters like {{name}} with actual values
        if (params) {
            Object.entries(params).forEach(([param, value]) => {
                text = text!.replace(new RegExp(`{{${param}}}`, 'g'), String(value))
            })
        }

        return text
    }, [translations])

    const value: I18nContextType = {
        locale,
        setLocale,
        t,
        dir: LANGUAGES[locale].dir,
        isLoading,
    }

    return (
        <I18nContext.Provider value={value}>
            {children}
        </I18nContext.Provider>
    )
}

// Hook to use translations
export function useTranslation() {
    const context = useContext(I18nContext)
    if (!context) {
        throw new Error('useTranslation must be used within an I18nProvider')
    }
    return context
}

// Hook to get current locale
export function useLocale() {
    const context = useContext(I18nContext)
    if (!context) {
        throw new Error('useLocale must be used within an I18nProvider')
    }
    return context.locale
}
