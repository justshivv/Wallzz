"use client"

import { useCallback, useRef } from "react"
import { Moon, Sun } from "lucide-react"
import { flushSync } from "react-dom"

import { cn } from "@/lib/utils"
import { useTheme } from "@/context/ThemeContext"

interface AnimatedThemeTogglerProps extends React.ComponentPropsWithoutRef<"button"> {
  duration?: number
}

export const AnimatedThemeToggler = ({
  className,
  duration = 600,
  ...props
}: AnimatedThemeTogglerProps) => {
  const { theme, toggle } = useTheme()
  const isDark = theme === "dark"
  const buttonRef = useRef<HTMLButtonElement>(null)

  const toggleTheme = useCallback(() => {
    const button = buttonRef.current
    if (!button) return

    const { top, left, width, height } = button.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const vw = window.visualViewport?.width  ?? window.innerWidth
    const vh = window.visualViewport?.height ?? window.innerHeight
    const maxRadius = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y))

    // Fallback — no View Transition support
    if (typeof document.startViewTransition !== "function") {
      toggle()
      return
    }

    // ── KEY FIX: freeze all CSS transitions before capturing snapshots ──
    // Without this, body/navbar/card background-color transitions fire
    // simultaneously with the clip-path animation → jitter.
    document.documentElement.classList.add("vt-active")

    const vt = document.startViewTransition(() => {
      flushSync(toggle)
    })

    // Once both snapshots exist, play our clip-path animation
    vt.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration,
          // Smooth custom cubic-bezier: fast start, gentle ease-out
          easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          pseudoElement: "::view-transition-new(root)",
          fill: "forwards",
        }
      )
    })

    // Re-enable CSS transitions only after the wipe finishes
    vt.finished.finally(() => {
      document.documentElement.classList.remove("vt-active")
    })
  }, [toggle, duration])

  return (
    <button
      type="button"
      ref={buttonRef}
      onClick={toggleTheme}
      className={cn(
        "relative flex items-center justify-center rounded-full",
        "w-9 h-9 border cursor-pointer select-none",
        isDark
          ? "border-white/10 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white"
          : "border-black/10 bg-black/5 hover:bg-black/8 text-black/50 hover:text-black",
        className
      )}
      style={{ transition: "background 0.2s ease, border-color 0.2s ease, color 0.2s ease" }}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      {...props}
    >
      <span
        key={theme}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          animation: "icon-spin-in 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        }}
      >
        {isDark
          ? <Sun  size={15} strokeWidth={2} />
          : <Moon size={15} strokeWidth={2} />
        }
      </span>
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}
