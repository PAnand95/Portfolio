"use client"

import { useEffect, useState } from "react"

export function ScrollRobot() {
  const [scrollY, setScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrollY(currentScrollY)
      setIsVisible(currentScrollY > 100)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const robotY = Math.min(scrollY * 0.5, window.innerHeight - 200)

  return (
    <div
      className={`fixed right-8 z-50 transition-all duration-500 ${
        isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
      }`}
      style={{ top: `${100 + robotY * 0.1}px` }}
    >
      <div className="relative">
        {/* Robot Body */}
        <div className="w-16 h-20 bg-gradient-to-b from-blue-400 to-blue-600 rounded-lg shadow-lg animate-bounce-slow">
          {/* Robot Head */}
          <div className="w-12 h-12 bg-gradient-to-b from-gray-300 to-gray-400 rounded-full mx-auto -mt-2 border-2 border-white shadow-md">
            {/* Eyes */}
            <div className="flex justify-center items-center pt-3 space-x-2">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            </div>
            {/* Mouth */}
            <div className="w-4 h-1 bg-gray-600 rounded-full mx-auto mt-1"></div>
          </div>

          {/* Robot Arms */}
          <div className="absolute -left-3 top-4 w-6 h-2 bg-blue-500 rounded-full animate-wave"></div>
          <div className="absolute -right-3 top-4 w-6 h-2 bg-blue-500 rounded-full animate-wave-reverse"></div>

          {/* Robot Legs */}
          <div className="absolute -bottom-2 left-2 w-3 h-6 bg-blue-600 rounded-b-lg"></div>
          <div className="absolute -bottom-2 right-2 w-3 h-6 bg-blue-600 rounded-b-lg"></div>

          {/* Robot Details */}
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-cyan-300 rounded-full"></div>
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-cyan-300 rounded-full"></div>
        </div>

        {/* Speech Bubble */}
        <div className="absolute -left-20 -top-2 bg-white rounded-lg px-3 py-2 shadow-lg border-2 border-blue-200 opacity-0 hover:opacity-100 transition-opacity duration-300">
          <div className="text-xs text-gray-700 whitespace-nowrap">Keep scrolling! 🚀</div>
          <div className="absolute right-0 top-1/2 transform translate-x-1 -translate-y-1/2 w-0 h-0 border-l-4 border-l-white border-t-2 border-b-2 border-t-transparent border-b-transparent"></div>
        </div>
      </div>
    </div>
  )
}
