import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Calendar } from "lucide-react"

const certifications = [
  {
    title: "Computer Networks",
    provider: "NPTEL",
    year: "2023",
    description:
      "Comprehensive certification covering network protocols, TCP/IP, network security, and modern networking architectures.",
    skills: ["Network Protocols", "TCP/IP", "Network Security", "OSI Model", "Routing"],
    credentialId: "NPTEL23CS42S4470xxxx",
    verified: true,
  },
]

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Certifications</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional certifications that validate my technical expertise and commitment to continuous learning
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  {cert.verified && (
                    <Badge variant="secondary" className="text-xs">
                      Verified
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-xl font-bold text-foreground">{cert.title}</CardTitle>
                <div className="flex items-center justify-between">
                  <p className="text-primary font-semibold">{cert.provider}</p>
                  <div className="flex items-center text-muted-foreground text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    {cert.year}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">{cert.description}</p>

                  <div>
                    <h4 className="font-semibold text-foreground mb-2 text-sm">Skills Covered:</h4>
                    <div className="flex flex-wrap gap-1">
                      {cert.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {cert.credentialId && (
                    <div className="pt-4 border-t border-border">
                      <p className="text-xs text-muted-foreground">
                        <strong>Credential ID:</strong> {cert.credentialId}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Upcoming Certifications Card */}
          <Card className="border-dashed border-2 border-muted-foreground/30 hover:border-primary/50 transition-colors duration-300">
            <CardContent className="flex flex-col items-center justify-center h-full min-h-[300px] text-center">
              <div className="p-4 bg-muted rounded-full mb-4">
                <Award className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">More Certifications Coming</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Currently pursuing certifications in cloud technologies, cybersecurity, and advanced web development.
              </p>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p>• AWS Cloud Practitioner</p>
                <p>• Cybersecurity Fundamentals</p>
                <p>• Advanced React Development</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
