import Link from "next/link"
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { name: "About", href: "/about" },
      { name: "Services", href: "/services" },
      { name: "Projects", href: "/projects" },
      { name: "Clients", href: "/clients" },
      { name: "Contact", href: "/contact" },
    ],
    services: [
      { name: "App Development", href: "/services#app-development" },
      { name: "AI Automation", href: "/services#ai-automation" },
      { name: "Web & UI/UX Design", href: "/services#web-design" },
      { name: "System Integration", href: "/services#system-integration" },
    ],
    contact: [
      { name: "hello@safrplus.dev", href: "mailto:hello@safrplus.dev", icon: Mail },
      { name: "+1 (555) 123-4567", href: "tel:+15551234567", icon: Phone },
      { name: "Remote & On-site", href: null, icon: MapPin },
    ],
    social: [
      { name: "GitHub", href: "https://github.com/safrplus", icon: Github },
      { name: "LinkedIn", href: "https://www.linkedin.com/company/safr-plus/", icon: Linkedin },
      { name: "Email", href: "mailto:hello@safrplus.dev", icon: Mail },
    ],
  }

  return (
    <footer className="bg-muted/50 border-t">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">S+</span>
              </div>
              <span className="font-bold text-xl">SAFR+</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Building smarter software, faster. We're your trusted partner for AI automation, app development, and
              system integration.
            </p>
            <div className="flex space-x-4">
              {footerLinks.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <item.icon className="h-5 w-5" />
                  <span className="sr-only">{item.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              {footerLinks.contact.map((item) => (
                <li key={item.name} className="flex items-center space-x-2">
                  <item.icon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  {item.href ? (
                    <a href={item.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {item.name}
                    </a>
                  ) : (
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">© {currentYear} SAFR+. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
