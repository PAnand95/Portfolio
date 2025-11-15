import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Award, Calendar, MapPin } from "lucide-react"

const education = {
  degree: "B.Tech in Computer Science",
  institution: "Parul Institute of Technology",
  duration: "2022–2026",
  location: "Vadodara, Gujarat",
  status: "Final Year Student",
}

const certifications = [
  {
    title: "Computer Networks",
    provider: "NPTEL",
    year: "2023",
    description: "Comprehensive course covering network protocols, architecture, and security fundamentals",
  },
]

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-24 bg-gradient-to-br from-white via-slate-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-6">
            <GraduationCap className="w-4 h-4 mr-2 text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">Academic Journey</span>
          </div>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-indigo-800 to-purple-900 dark:from-white dark:via-indigo-200 dark:to-purple-200 bg-clip-text text-transparent">
            Education & Certifications
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Continuous learning and academic excellence in computer science and technology
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <Card className="hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-0 shadow-lg bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm group overflow-hidden">
            <CardHeader className="relative pb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 group-hover:from-indigo-500/10 group-hover:to-purple-500/10 transition-all duration-500"></div>

              <div className="flex items-start justify-between mb-6 relative z-10">
                <div className="p-4 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <Badge
                  variant="secondary"
                  className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-200 dark:border-green-700"
                >
                  {education.status}
                </Badge>
              </div>

              <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white mb-2 relative z-10">
                {education.degree}
              </CardTitle>
              <p className="text-lg font-medium text-indigo-600 dark:text-indigo-400 relative z-10">
                {education.institution}
              </p>
            </CardHeader>

            <CardContent className="relative">
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
                    <Calendar className="w-5 h-5 mr-3 text-indigo-500" />
                    <span className="font-medium">{education.duration}</span>
                  </div>
                  <div className="flex items-center text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
                    <MapPin className="w-5 h-5 mr-3 text-purple-500" />
                    <span className="font-medium">{education.location}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-3 text-sm uppercase tracking-wide">
                    Academic Focus
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Comprehensive education in computer science fundamentals, software engineering principles, and
                    emerging technologies. Actively engaged in practical projects, research, and industry-relevant
                    coursework.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-indigo-900/20 rounded-lg p-4">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2 text-sm">Key Coursework</h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Data Structures",
                      "Algorithms",
                      "Web Development",
                      "Database Systems",
                      "Software Engineering",
                    ].map((course, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="text-xs bg-white dark:bg-slate-800 border-indigo-200 dark:border-indigo-700"
                      >
                        {course}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-0 shadow-lg bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm group overflow-hidden">
            <CardHeader className="relative pb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 group-hover:from-amber-500/10 group-hover:to-orange-500/10 transition-all duration-500"></div>

              <div className="flex items-center mb-6 relative z-10">
                <div className="p-4 bg-gradient-to-br from-amber-600 to-orange-600 rounded-xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 mr-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white">
                    Professional Certifications
                  </CardTitle>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">Industry-recognized credentials</p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="relative">
              <div className="space-y-6">
                {certifications.map((cert, index) => (
                  <div key={index} className="relative">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></div>
                    <div className="pl-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{cert.title}</h3>
                        <Badge
                          variant="outline"
                          className="bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-700"
                        >
                          {cert.year}
                        </Badge>
                      </div>
                      <p className="text-base font-semibold text-amber-600 dark:text-amber-400 mb-3">{cert.provider}</p>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{cert.description}</p>
                    </div>
                  </div>
                ))}

                <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-4">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center text-sm uppercase tracking-wide">
                      <Award className="w-4 h-4 mr-2 text-blue-500" />
                      Continuous Learning
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                      Actively pursuing additional certifications in cloud technologies, cybersecurity, and modern web
                      frameworks to stay current with industry trends and best practices.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
