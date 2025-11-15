import { Github, Linkedin, Mail, Code, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/PAnand95",
      icon: Github,
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/pratyush-anand-a879a327b",
      icon: Linkedin,
    },
    {
      name: "LeetCode",
      href: "https://leetcode.com/u/PAnand95",
      icon: Code,
    },
    {
      name: "Email",
      href: "mailto:pratyushanand2001@gmail.com",
      icon: Mail,
    },
  ]

  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-xl text-primary">Pratyush Anand</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Frontend Developer | Backend Explorer | AI/ML Enthusiast
            </p>
            <p className="text-muted-foreground text-sm">Building the future, one line of code at a time.</p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
                About
              </a>
              <a href="#skills" className="text-muted-foreground hover:text-primary transition-colors">
                Skills
              </a>
              <a href="#projects" className="text-muted-foreground hover:text-primary transition-colors">
                Projects
              </a>
              <a href="#education" className="text-muted-foreground hover:text-primary transition-colors">
                Education
              </a>
              <a href="#certifications" className="text-muted-foreground hover:text-primary transition-colors">
                Certifications
              </a>
              <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
                Contact
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Connect With Me</h4>
            <div className="flex space-x-2">
              {socialLinks.map((link) => (
                <Button
                  key={link.name}
                  variant="outline"
                  size="sm"
                  asChild
                  className="hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent"
                >
                  <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
                    <link.icon className="w-4 h-4" />
                  </a>
                </Button>
              ))}
            </div>
            <p className="text-muted-foreground text-xs">Open to collaboration and new opportunities</p>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-muted-foreground text-sm">© {currentYear} Pratyush Anand. All rights reserved.</p>
            <div className="flex items-center text-muted-foreground text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 mx-1 text-red-500 fill-current" />
              <span>and lots of coffee</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
