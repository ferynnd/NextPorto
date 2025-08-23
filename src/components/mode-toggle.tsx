"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

export function ModeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()

  // Use resolvedTheme to ensure correct theme detection on first render
  const isDark = (resolvedTheme || theme) === "dark"

  const toggleTheme = (e: React.MouseEvent) => {
    e.stopPropagation() // Prevent event bubbling if needed
    setTheme(isDark ? "light" : "dark")
  }

  // Prevent hydration mismatch by rendering only after mounted
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  // Make sure the button is not inside a pointer-events-none container
  // If it is, wrap it in a div with pointer-events-auto
  return (
    <div className="pointer-events-auto z-30">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Toggle theme"
        onClick={toggleTheme}
        tabIndex={0}
        className="rounded-full size-15 text-black dark:text-white dark:bg-black/80 bg-white dark:hover:bg-gray-800  hover:text-green-500 dark:hover:text-green-500"
      >
        {isDark ? (
          <Sun className="h-[1.2rem] w-[1.2rem]" />
        ) : (
          <Moon className="h-[1.2rem] w-[1.2rem]" />
        )}
      </Button>
    </div>
  )
}
