"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"
import {
  AUTO_THEME_ATTRIBUTE,
  THEME_CHOICE_STORAGE_KEY,
  buildTimeOfDayThemeScript,
  clearThemeChoice,
  resolveAutoTheme,
  type TimeOfDayTheme,
} from "@/lib/time-of-day-theme"

export type ThemeMode = "automatic" | TimeOfDayTheme | "system"

interface ThemeModeContextValue {
  mode: ThemeMode | undefined
  chooseMode(mode: ThemeMode): void
}

const timeOfDayThemeScript = buildTimeOfDayThemeScript()

const ThemeModeContext = React.createContext<ThemeModeContextValue>({
  mode: undefined,
  chooseMode: () => {},
})

function readAutoTheme(): TimeOfDayTheme | undefined {
  if (typeof document === "undefined") return undefined
  const applied = document.documentElement.getAttribute(AUTO_THEME_ATTRIBUTE)
  return applied === "light" || applied === "dark" ? applied : undefined
}

function modeOfStoredChoice(choice: string | undefined): ThemeMode {
  return choice === "light" || choice === "dark" ? choice : "system"
}

function subscribeToNothing() {
  return () => {}
}

function ThemeModeProvider({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme()
  const [latestMode, setLatestMode] = React.useState<ThemeMode>()

  const hydrated = React.useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  )

  React.useEffect(() => {
    function followOtherTab(event: StorageEvent) {
      if (event.key !== THEME_CHOICE_STORAGE_KEY) return
      if (event.newValue === null) {
        event.stopImmediatePropagation()
        setLatestMode("automatic")
      } else {
        setLatestMode(modeOfStoredChoice(event.newValue))
      }
    }

    window.addEventListener("storage", followOtherTab, { capture: true })
    return () => window.removeEventListener("storage", followOtherTab, { capture: true })
  }, [])

  function returnToAutomatic() {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    setTheme(resolveAutoTheme(new Date().getHours(), prefersDark))
    try {
      clearThemeChoice(window.localStorage)
    } catch {}
    setLatestMode("automatic")
  }

  function chooseMode(mode: ThemeMode) {
    if (mode === "automatic") {
      returnToAutomatic()
      return
    }
    setTheme(mode)
    setLatestMode(mode)
  }

  const firstMode = readAutoTheme() ? "automatic" : modeOfStoredChoice(theme)
  const mode = hydrated ? (latestMode ?? firstMode) : undefined

  return (
    <ThemeModeContext.Provider value={{ mode, chooseMode }}>
      {children}
    </ThemeModeContext.Provider>
  )
}

export function useThemeMode(): ThemeModeContextValue {
  return React.useContext(ThemeModeContext)
}

export function ThemeProvider({ children, ...props }: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      {...props}
      storageKey={THEME_CHOICE_STORAGE_KEY}
      defaultTheme={readAutoTheme() ?? props.defaultTheme}
    >
      <script
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: timeOfDayThemeScript }}
      />
      <ThemeModeProvider>{children}</ThemeModeProvider>
    </NextThemesProvider>
  )
}
