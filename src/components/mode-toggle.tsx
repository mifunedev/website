"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useThemeMode, type ThemeMode } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AUTOMATIC_THEME_RULE } from "@/lib/time-of-day-theme";

const THEME_OPTIONS = [
  { value: "automatic", label: "Automatic" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

export function ModeToggle() {
  const { resolvedTheme } = useTheme();
  const { mode, chooseMode } = useThemeMode();
  const automaticLabelId = React.useId();
  const automaticRuleId = React.useId();

  const selected = THEME_OPTIONS.find((option) => option.value === mode);
  const triggerLabel = selected
    ? selected.value === "automatic" || selected.value === "system"
      ? `Theme: ${selected.label} (currently ${resolvedTheme === "dark" ? "dark" : "light"})`
      : `Theme: ${selected.label}`
    : "Toggle theme";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="h-11 w-11 focus-visible:ring-2 focus-visible:ring-oh-focus"
        >
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all motion-reduce:transition-none dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all motion-reduce:transition-none dark:rotate-0 dark:scale-100" />
          <span className="sr-only">{triggerLabel}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuRadioGroup
          value={mode}
          onValueChange={(value) => chooseMode(value as ThemeMode)}
        >
          {THEME_OPTIONS.map((option) =>
            option.value === "automatic" ? (
              <DropdownMenuRadioItem
                key={option.value}
                value={option.value}
                textValue={option.label}
                aria-labelledby={automaticLabelId}
                aria-describedby={automaticRuleId}
                className="min-h-11"
              >
                <span className="flex flex-col">
                  <span id={automaticLabelId}>{option.label}</span>
                  <span id={automaticRuleId} className="text-xs">
                    {AUTOMATIC_THEME_RULE}
                  </span>
                </span>
              </DropdownMenuRadioItem>
            ) : (
              <DropdownMenuRadioItem
                key={option.value}
                value={option.value}
                className="min-h-11"
              >
                {option.label}
              </DropdownMenuRadioItem>
            ),
          )}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
