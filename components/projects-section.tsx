"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Bot, Code2, Sparkles, Zap, Brain, MessageSquare, Hospital } from "lucide-react"
import { useEffect, useRef } from "react"

const projects = [
  {
    title: "AI Medical Chatbot",
    description:
      "An intelligent medical chatbot that analyzes symptoms and provides precautionary measures and initial medicine suggestions. Built using machine learning algorithms to assist users with preliminary medical guidance.",
    technologies: [
      { name: "Machine Learning", icon: Brain },
      { name: "Python", icon: Code2 },
      { name: "Natural Language Processing", icon: MessageSquare },
      { name: "Healthcare AI", icon: Bot },
    ],
    icon: Bot,
    gradient: "from-primary to-secondary",
    features: [
      "Symptom analysis and interpretation",
      "Precautionary measures recommendations",
      "Initial medicine suggestions",
      "User-friendly chat interface",
    ],
  },
  {
    title: "Clever Care",
    description:
      "A comprehensive hospital management system with integrated chatbot functionality. Streamlines hospital operations including patient management, appointment scheduling, medical records, and provides intelligent assistance through AI-powered chat support for enhanced healthcare delivery.",
    technologies: [
      { name: "HTML", icon: Code2 },
      { name: "CSS", icon: Code2 },
      { name: "JavaScript", icon: Code2 },
      { name: "Node.js", icon: Zap },
      { name: "Express", icon: Code2 },
      { name: "MongoDB", icon: Code2 },
    ],
    icon: Hospital,
    gradient: "from-emerald-600 to-blue-700",
    features: [
      "Complete patient management system",
      "Advanced appointment scheduling",
      "Electronic medical records (EMR)",
      "Integrated AI chatbot support",
      "Hospital operations dashboard",
      "Staff and resource management",
    ],
  },
]

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".project-card")
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add("animate-fade-in-up")
              }, index * 200)
            })
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/12 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
        <div
          className="absolute bottom-1/4 right-1/12 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-indigo-500/3 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
            <Code2 className="w-4 h-4 mr-2 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Featured Work</span>
          </div>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-blue-800 to-indigo-900 dark:from-white dark:via-blue-200 dark:to-indigo-200 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Innovative solutions built with cutting-edge technologies and best practices
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="project-card opacity-0 hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 hover:scale-[1.02] border-0 shadow-lg bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm group overflow-hidden"
            >
              <CardHeader className="relative overflow-hidden pb-4">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}
                ></div>

                <div className="flex items-start justify-between mb-4 relative z-10">
                  <div
                    className={`p-4 bg-gradient-to-br ${project.gradient} rounded-xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}
                  >
                    <project.icon className="w-7 h-7 text-white" />
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                  >
                    Featured
                  </Badge>
                </div>

                <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 mb-3">
                  {project.title}
                </CardTitle>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed relative z-10 text-base">
                  {project.description}
                </p>
              </CardHeader>

              <CardContent className="relative pt-0">
                <div className="space-y-6">
                  <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center text-sm uppercase tracking-wide">
                      <Sparkles className="w-4 h-4 mr-2 text-blue-500" />
                      Key Features
                    </h4>
                    <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-start hover:text-slate-900 dark:hover:text-white transition-colors duration-200"
                        >
                          <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3 mt-1.5 flex-shrink-0"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center text-sm uppercase tracking-wide">
                      <Zap className="w-4 h-4 mr-2 text-purple-500" />
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => {
                        const TechIcon = tech.icon
                        return (
                          <Badge
                            key={techIndex}
                            variant="outline"
                            className="text-xs flex items-center gap-1.5 hover:scale-105 transition-all duration-300 cursor-pointer hover:bg-slate-100 hover:border-slate-200 dark:hover:bg-slate-700 dark:hover:border-slate-600 px-3 py-1.5"
                          >
                            <TechIcon className="w-3.5 h-3.5" />
                            {tech.name}
                          </Badge>
                        )
                      })}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-all duration-300 hover:scale-105 border-slate-200 dark:border-slate-600"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Source
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl text-white border-0"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="project-card opacity-0 border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-500 hover:scale-105 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm group">
            <CardContent className="flex flex-col items-center justify-center h-full min-h-[500px] text-center relative p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-900/10 dark:to-purple-900/10 rounded-lg group-hover:from-blue-100/50 group-hover:to-purple-100/50 dark:group-hover:from-blue-800/20 dark:group-hover:to-purple-800/20 transition-all duration-500"></div>

              <div className="p-6 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-500 relative z-10 shadow-lg">
                <Code2 className="w-10 h-10 text-slate-600 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300" />
              </div>

              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 relative z-10">
                More Projects Coming Soon
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6 relative z-10 max-w-sm leading-relaxed">
                Exciting new projects are in development. Follow my journey on GitHub for the latest updates.
              </p>

              <Button
                variant="outline"
                asChild
                className="relative z-10 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-700 dark:hover:text-blue-300 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 hover:scale-105 bg-transparent px-6 py-2"
              >
                <a href="https://github.com/PAnand95" target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  Follow Progress
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
