"use client"

import { Globe } from "lucide-react"
import { useTranslation, LANGUAGES, type Locale } from "@/lib/i18n"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface LanguageSwitcherProps {
    variant?: 'desktop' | 'mobile'
    className?: string
}

export function LanguageSwitcher({ variant = 'desktop', className }: LanguageSwitcherProps) {
    const { locale, setLocale, t } = useTranslation()
    const currentLang = LANGUAGES[locale]

    const localeEntries = Object.entries(LANGUAGES) as [Locale, typeof LANGUAGES[Locale]][]

    if (variant === 'mobile') {
        return (
            <div className={cn("space-y-2", className)}>
                <p className="text-xs text-white/60 px-4 uppercase tracking-wider font-semibold">
                    {t('language.selectLanguage')}
                </p>
                <div className="flex flex-wrap gap-2 px-4">
                    {localeEntries.map(([code, lang]) => (
                        <button
                            key={code}
                            onClick={() => setLocale(code)}
                            className={cn(
                                "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                                locale === code
                                    ? "bg-gradient-to-r from-[#8A2BE2]/30 to-[#F72585]/30 text-[#F0C14B] border border-[#8A2BE2]/50"
                                    : "text-white/80 hover:text-white hover:bg-gradient-to-r hover:from-[#8A2BE2]/10 hover:to-[#F72585]/10"
                            )}
                        >
                            <span className="text-lg">{lang.flag}</span>
                            <span>{lang.nativeName}</span>
                        </button>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                        "relative w-10 h-10 rounded-xl transition-all duration-300",
                        "hover:bg-gradient-to-r hover:from-[#8A2BE2]/20 hover:to-[#F72585]/20",
                        "text-white/80 hover:text-white hover:scale-105",
                        "border border-transparent hover:border-[#8A2BE2]/30",
                        className
                    )}
                    title={t('language.changeLanguage')}
                >
                    <Globe className="h-5 w-5" />
                    <span className="sr-only">{t('language.changeLanguage')}</span>
                    {/* Current language indicator */}
                    <span className="absolute -bottom-0.5 -right-0.5 text-xs">
                        {currentLang.flag}
                    </span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="w-48 bg-gradient-to-br from-[#1A0F2B] to-[#0B0A11] border border-[#8A2BE2]/30 shadow-2xl shadow-[#8A2BE2]/20 backdrop-blur-xl"
                style={{ position: "fixed" }}
            >
                <DropdownMenuLabel className="text-[#F0C14B] font-semibold flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    {t('language.selectLanguage')}
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gradient-to-r from-transparent via-[#8A2BE2]/50 to-transparent" />
                {localeEntries.map(([code, lang]) => (
                    <DropdownMenuItem
                        key={code}
                        onClick={() => setLocale(code)}
                        className={cn(
                            "flex cursor-pointer items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                            locale === code
                                ? "bg-gradient-to-r from-[#8A2BE2]/20 to-[#F72585]/20 text-[#F0C14B]"
                                : "text-white/90 hover:text-white hover:bg-gradient-to-r hover:from-[#8A2BE2]/10 hover:to-[#F72585]/10"
                        )}
                    >
                        <span className="text-xl">{lang.flag}</span>
                        <div className="flex flex-col">
                            <span className="font-medium">{lang.nativeName}</span>
                            {code !== locale && (
                                <span className="text-xs text-white/50">{lang.name}</span>
                            )}
                        </div>
                        {locale === code && (
                            <span className="ml-auto text-[#F0C14B]">✓</span>
                        )}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
