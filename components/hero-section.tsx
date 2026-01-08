"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Code, Sparkles } from "lucide-react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei"
import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { ScrollReveal } from "@/components/scroll-reveal"

function AnimatedSphere() {
  const meshRef = useRef<any>()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Sphere ref={meshRef} args={[1, 100, 200]} scale={2}>
      <MeshDistortMaterial color="#7c3aed" attach="material" distort={0.3} speed={1.5} roughness={0} />
    </Sphere>
  )
}

export function HeroSection() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <AnimatedSphere />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Canvas>
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-background/90 -z-5"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Profile Image */}
          <ScrollReveal direction="scale" delay={200} duration={1000}>
            <div className="flex justify-center lg:justify-end">
              <div className="relative animate-float">
                <div className="gradient-border animate-glow">
                  <div className="w-64 sm:w-80 h-64 sm:h-80 rounded-full overflow-hidden bg-background">
                    <Image
                      src="/images/profile.jpg"
                      alt="Pratyush Anand"
                      width={320}
                      height={320}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      priority
                    />
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 gradient-bg text-white p-2 sm:p-3 rounded-full shadow-lg animate-bounce-slow">
                  <Sparkles className="w-4 sm:w-6 h-4 sm:h-6" />
                </div>
                <div className="absolute -top-4 -left-4 bg-secondary text-secondary-foreground p-2 rounded-full shadow-lg animate-pulse-slow">
                  <Code className="w-4 h-4" />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Hero Content */}
          <div className="text-center lg:text-left">
            <ScrollReveal direction="left" delay={300} duration={800}>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 animate-fade-in">
                Hi, I'm <span className="gradient-text">Pratyush Anand</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={500} duration={800}>
              <p className="text-base sm:text-xl lg:text-2xl text-muted-foreground mb-6 sm:mb-8 leading-relaxed animate-fade-in-delay-1">
                Frontend Developer | Backend Explorer | AI/ML Enthusiast
              </p>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={700} duration={800}>
              <p className="text-sm sm:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-2xl animate-fade-in-delay-2">
                Final Year B.Tech Student @ Parul University | Passionate Linux User | Open Source Contributor
                (aspiring) | Focused on building full-stack apps with clean code & great UI
              </p>
            </ScrollReveal>

            {/* Social Links */}
            <ScrollReveal direction="up" delay={900} duration={600}>
              <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-4 mb-6 sm:mb-8 animate-fade-in-delay-3">
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105 bg-transparent text-xs sm:text-sm"
                >
                  <a href="https://github.com/PAnand95" target="_blank" rel="noopener noreferrer">
                    <Github className="w-3 sm:w-4 h-3 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">GitHub</span>
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 hover:scale-105 bg-transparent text-xs sm:text-sm"
                >
                  <a href="https://linkedin.com/in/pratyush-anand-a879a327b" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-3 sm:w-4 h-3 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">LinkedIn</span>
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="hover:bg-accent hover:text-accent-foreground transition-all duration-300 hover:scale-105 bg-transparent text-xs sm:text-sm"
                >
                  <a href="https://leetcode.com/u/PAnand95" target="_blank" rel="noopener noreferrer">
                    <Code className="w-3 sm:w-4 h-3 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">LeetCode</span>
                  </a>
                </Button>
              </div>
            </ScrollReveal>

            {/* CTA Buttons */}
            <ScrollReveal direction="up" delay={1100} duration={600}>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start animate-fade-in-delay-4">
                <Button
                  size="lg"
                  onClick={scrollToContact}
                  className="gradient-bg hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Get In Touch
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 hover:scale-105 bg-transparent text-sm sm:text-base"
                >
                  <a href="#projects">View My Work</a>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
