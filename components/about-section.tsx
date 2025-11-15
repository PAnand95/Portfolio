"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Code2, Database, Brain, Link2 as Linux, GitBranch, Zap, Sparkles, Target, Globe } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { useStaggeredAnimation } from "@/hooks/use-scroll-animation"

const highlights = [
  {
    icon: Code2,
    title: "Frontend Development",
    description: "Building responsive, interactive web applications with modern frameworks",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Database,
    title: "Backend Explorer",
    description: "Diving deep into server-side technologies and API development",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Brain,
    title: "AI/ML Enthusiast",
    description: "Exploring artificial intelligence and machine learning applications",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Linux,
    title: "Linux Advocate",
    description: "Passionate about open-source technologies and Linux systems",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: GitBranch,
    title: "Open Source",
    description: "Aspiring contributor to open-source projects and communities",
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    icon: Zap,
    title: "Clean Code",
    description: "Focused on writing maintainable, efficient, and scalable code",
    gradient: "from-yellow-500 to-orange-500",
  },
]

export function AboutSection() {
  const { containerRef, visibleItems } = useStaggeredAnimation(highlights.length, 150)

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950/50 to-purple-950/30">
        <div className="absolute top-20 left-10 w-40 h-40 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-gradient-to-r from-emerald-500/15 to-teal-500/15 rounded-full blur-2xl animate-pulse delay-500"></div>
        <div className="absolute bottom-1/3 left-1/4 w-36 h-36 bg-gradient-to-r from-orange-500/15 to-red-500/15 rounded-full blur-2xl animate-pulse delay-700"></div>

        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-blue-400/60 rounded-full animate-bounce delay-300"></div>
        <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-purple-400/60 rounded-full animate-bounce delay-700"></div>
        <div className="absolute top-1/2 left-1/5 w-1.5 h-1.5 bg-cyan-400/60 rounded-full animate-bounce delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal direction="fade" delay={100} duration={800}>
          <div className="text-center mb-20">
            <div className="inline-flex items-center justify-center mb-6">
              <Sparkles className="w-8 h-8 text-blue-400 mr-3 animate-pulse" />
              <h2 className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                About Me
              </h2>
              <Sparkles className="w-8 h-8 text-pink-400 ml-3 animate-pulse delay-500" />
            </div>
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
              <div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-4 animate-pulse"></div>
              <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
            </div>
            <p className="text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              A passionate developer crafting{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-semibold">
                meaningful digital experiences
              </span>{" "}
              with modern technologies
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal direction="left" delay={200} duration={1000}>
            <div className="space-y-8">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                <div className="relative bg-gradient-to-br from-slate-900/95 to-slate-800/95 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4 pb-4 border-b border-slate-700/50">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                        <Target className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                          Pratyush Anand
                        </h3>
                        <p className="text-slate-400">Full-Stack Developer & Tech Enthusiast</p>
                      </div>
                    </div>

                    <div className="grid gap-4">
                      <div className="flex items-start space-x-4 p-4 bg-slate-800/50 rounded-xl hover:bg-slate-800/70 transition-colors duration-300">
                        <span className="text-3xl">🎓</span>
                        <div>
                          <h4 className="font-semibold text-slate-200 mb-1">Education</h4>
                          <p className="text-slate-400">Final Year B.Tech @ Parul University, Vadodara</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4 p-4 bg-slate-800/50 rounded-xl hover:bg-slate-800/70 transition-colors duration-300">
                        <span className="text-3xl">🚀</span>
                        <div>
                          <h4 className="font-semibold text-slate-200 mb-1">Current Focus</h4>
                          <p className="text-slate-400 font-bold">Backend Development, Three.js & Ethical Hacking</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4 p-4 bg-slate-800/50 rounded-xl hover:bg-slate-800/70 transition-colors duration-300">
                        <span className="text-3xl">🛠️</span>
                        <div>
                          <h4 className="font-semibold text-slate-200 mb-1">Tech Stack</h4>
                          <p className="text-slate-400 font-bold">React, Node.js, Python, MongoDB, Express & more</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4 p-4 bg-slate-800/50 rounded-xl hover:bg-slate-800/70 transition-colors duration-300">
                        <span className="text-3xl">🌟</span>
                        <div>
                          <h4 className="font-semibold text-slate-200 mb-1">Passion</h4>
                          <p className="text-slate-400 font-bold">
                            Open Source, Linux Systems & Clean Code Architecture
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-700/50">
                      <div className="flex items-center space-x-3">
                        <Globe className="w-5 h-5 text-blue-400" />
                        <span className="text-slate-300 font-bold">
                          Open to collaboration on innovative projects and open-source contributions
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div ref={containerRef} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                suppressHydrationWarning
                style={{
                  opacity: visibleItems.includes(index) ? 1 : 0,
                  transform: visibleItems.includes(index) ? "translateY(0) scale(1)" : "translateY(40px) scale(0.9)",
                  transition: "all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                <Card className="group hover:scale-105 hover:-translate-y-2 transition-all duration-500 bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border-slate-700/50 hover:border-slate-600/70 shadow-xl hover:shadow-2xl relative overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${highlight.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  ></div>
                  <CardContent className="p-6 relative z-10">
                    <div className="flex items-center mb-4">
                      <div
                        className={`p-3 bg-gradient-to-r ${highlight.gradient} bg-opacity-20 rounded-xl mr-4 group-hover:scale-110 transition-transform duration-300`}
                      >
                        <highlight.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-bold text-slate-100 group-hover:text-white transition-colors duration-300 text-lg">
                        {highlight.title}
                      </h3>
                    </div>
                    <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300 leading-relaxed">
                      {highlight.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
