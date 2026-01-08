"use client"

import { useEffect, useState, useRef } from "react"

interface ScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("down")
  const elementRef = useRef<HTMLElement>(null)
  const lastScrollY = useRef(0)
  const throttleRef = useRef(false)

  useEffect(() => {
    if (typeof window === "undefined") return

    const handleScroll = () => {
      if (throttleRef.current) return
      throttleRef.current = true

      const currentScrollY = window.scrollY
      setScrollDirection(currentScrollY > lastScrollY.current ? "down" : "up")
      lastScrollY.current = currentScrollY

      setTimeout(() => {
        throttleRef.current = false
      }, 16) // ~60fps throttle
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (typeof window === "undefined" || !window.IntersectionObserver) return

    const element = elementRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        } else if (!options.triggerOnce) {
          setIsVisible(false)
        }
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || "0px 0px -50px 0px",
      },
    )

    observer.observe(element)
    return () => observer.unobserve(element)
  }, [options.threshold, options.rootMargin, options.triggerOnce])

  return { elementRef, isVisible, scrollDirection }
}

export function useStaggeredAnimation(itemCount: number, delay = 150) {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const containerRef = useRef<HTMLElement>(null)
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    if (typeof window === "undefined" || !window.IntersectionObserver) return

    const container = containerRef.current
    if (!container) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timeoutsRef.current.forEach(clearTimeout)
          timeoutsRef.current = []

          for (let i = 0; i < itemCount; i++) {
            const timeout = setTimeout(() => {
              setVisibleItems((prev) => [...prev, i])
            }, i * 100)
            timeoutsRef.current.push(timeout)
          }
        } else {
          timeoutsRef.current.forEach(clearTimeout)
          timeoutsRef.current = []
          setVisibleItems([])
        }
      },
      { threshold: 0.1 },
    )

    observer.observe(container)
    return () => {
      observer.unobserve(container)
      timeoutsRef.current.forEach(clearTimeout)
    }
  }, [itemCount])

  return { containerRef, visibleItems }
}
