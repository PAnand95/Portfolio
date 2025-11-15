"use client"

import type { ReactNode } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface ScrollRevealProps {
  children: ReactNode
  direction?: "up" | "down" | "left" | "right" | "fade" | "scale"
  delay?: number
  duration?: number
  className?: string
}

export function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 800,
  className = "",
}: ScrollRevealProps) {
  const { elementRef, isVisible, scrollDirection } = useScrollAnimation()

  const getTransform = () => {
    if (!isVisible) {
      switch (direction) {
        case "up":
          return "translateY(60px)"
        case "down":
          return "translateY(-60px)"
        case "left":
          return "translateX(60px)"
        case "right":
          return "translateX(-60px)"
        case "scale":
          return "scale(0.8)"
        default:
          return "translateY(60px)"
      }
    }
    return "translateY(0) translateX(0) scale(1)"
  }

  const getOpacity = () => {
    return isVisible ? 1 : 0
  }

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        transform: getTransform(),
        opacity: getOpacity(),
        transition: `all ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}ms`,
        willChange: "transform, opacity",
      }}
    >
      {children}
    </div>
  )
}
