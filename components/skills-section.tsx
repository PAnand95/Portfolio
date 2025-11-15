"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Code2,
  Database,
  Globe,
  Cpu,
  Terminal,
  BookOpen,
  FileCode,
  Braces,
  Coffee,
  Palette,
  Layers,
  Zap,
  GitBranch,
  Github,
  Monitor,
  BarChart3,
  Brain,
  Shield,
  Lock,
  Star,
  TrendingUp,
} from "lucide-react"
import { useEffect, useRef } from "react"

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    gradient: "from-blue-500 to-purple-600",
    bgGradient: "from-blue-500/10 to-purple-600/10",
    skills: [
      { name: "Python", icon: FileCode, level: "Advanced" },
      { name: "JavaScript", icon: Braces, level: "Advanced" },
      { name: "Java", icon: Coffee, level: "Intermediate" },
      { name: "HTML5", icon: Globe, level: "Expert" },
      { name: "CSS3", icon: Palette, level: "Expert" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    icon: Layers,
    gradient: "from-green-500 to-teal-600",
    bgGradient: "from-green-500/10 to-teal-600/10",
    skills: [
      { name: "React", icon: Zap, level: "Advanced" },
      { name: "Express.js", icon: Terminal, level: "Intermediate" },
      { name: "Node.js", icon: Cpu, level: "Intermediate" },
      { name: "Vite", icon: Zap, level: "Advanced" },
    ],
  },
  {
    title: "Tools & Technologies",
    icon: Terminal,
    gradient: "from-orange-500 to-red-600",
    bgGradient: "from-orange-500/10 to-red-600/10",
    skills: [
      { name: "Git", icon: GitBranch, level: "Advanced" },
      { name: "GitHub", icon: Github, level: "Advanced" },
      { name: "Anaconda", icon: FileCode, level: "Intermediate" },
      { name: "Linux", icon: Terminal, level: "Intermediate" },
      { name: "VS Code", icon: Monitor, level: "Expert" },
    ],
  },
  {
    title: "Data & Analytics",
    icon: BarChart3,
    gradient: "from-pink-500 to-rose-600",
    bgGradient: "from-pink-500/10 to-rose-600/10",
    skills: [
      { name: "Pandas", icon: BarChart3, level: "Intermediate" },
      { name: "Machine Learning", icon: Brain, level: "Beginner" },
      { name: "Data Analysis", icon: BarChart3, level: "Intermediate" },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    gradient: "from-indigo-500 to-blue-600",
    bgGradient: "from-indigo-500/10 to-blue-600/10",
    skills: [
      { name: "MongoDB", icon: Database, level: "Intermediate" },
      { name: "Database Design", icon: Database, level: "Intermediate" },
    ],
  },
  {
    title: "Currently Learning",
    icon: BookOpen,
    gradient: "from-violet-500 to-purple-600",
    bgGradient: "from-violet-500/10 to-purple-600/10",
    skills: [
      { name: "Three.js", icon: Cpu, level: "Learning" },
      { name: "Backend Development", icon: Terminal, level: "Learning" },
      { name: "Ethical Hacking", icon: Shield, level: "Learning" },
      { name: "Cybersecurity", icon: Lock, level: "Learning" },
    ],
  },
]

const getLevelColor = (level: string) => {
  switch (level) {
    case "Expert":
      return "bg-gradient-to-r from-emerald-500 to-green-600 text-white"
    case "Advanced":
      return "bg-gradient-to-r from-blue-500 to-indigo-600 text-white"
    case "Intermediate":
      return "bg-gradient-to-r from-yellow-500 to-orange-600 text-white"
    case "Beginner":
      return "bg-gradient-to-r from-gray-500 to-slate-600 text-white"
    case "Learning":
      return "bg-gradient-to-r from-purple-500 to-pink-600 text-white"
    default:
      return "bg-gradient-to-r from-gray-500 to-slate-600 text-white"
  }
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".skill-card")
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add("animate-fade-in-up")
              }, index * 150)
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
      id="skills"
      className="py-24 bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-30">
          <div className="absolute top-1/4 left-1/6 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-xl animate-pulse"></div>
          <div
            className="absolute top-3/4 right-1/6 w-48 h-48 bg-gradient-to-br from-green-400/20 to-teal-600/20 rounded-full blur-xl animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-pink-400/10 to-rose-600/10 rounded-full blur-2xl animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-600/10 rounded-full border border-blue-500/20 mb-6">
            <Star className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Technical Expertise</span>
          </div>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 dark:from-white dark:via-blue-100 dark:to-white bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            A comprehensive toolkit for building modern web applications and exploring emerging technologies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Card
                key={index}
                className="skill-card opacity-0 group hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] border-0 shadow-lg bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm overflow-hidden relative"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                ></div>

                <CardHeader className="pb-4 relative z-10">
                  <div className="flex items-center gap-4 mb-3">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${category.gradient} shadow-lg`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold text-slate-800 dark:text-white group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                        {category.title}
                      </CardTitle>
                      <div className="flex items-center gap-1 mt-1">
                        <TrendingUp className="w-3 h-3 text-slate-500" />
                        <span className="text-xs text-slate-500 font-medium">{category.skills.length} skills</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="relative z-10">
                  <div className="space-y-3">
                    {category.skills.map((skill, skillIndex) => {
                      const SkillIcon = skill.icon
                      return (
                        <div
                          key={skillIndex}
                          className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-200 group/skill"
                        >
                          <div className="flex items-center gap-3">
                            <SkillIcon className="w-4 h-4 text-slate-600 dark:text-slate-300 group-hover/skill:text-slate-800 dark:group-hover/skill:text-white transition-colors" />
                            <span className="font-medium text-slate-700 dark:text-slate-200 group-hover/skill:text-slate-900 dark:group-hover/skill:text-white transition-colors">
                              {skill.name}
                            </span>
                          </div>
                          <Badge
                            className={`text-xs font-semibold px-2 py-1 ${getLevelColor(skill.level)} border-0 shadow-sm`}
                          >
                            {skill.level}
                          </Badge>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
