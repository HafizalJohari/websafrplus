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
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info */}
            <div className="lg:col-span-1 space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">S+</span>
                </div>
                <span className="font-bold text-xl">SAFR+</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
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
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 p-2 rounded-md hover:bg-muted/50"
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="sr-only">{item.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Company Links */}
            <div className="space-y-6">
              <h3 className="font-semibold text-base">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((item) => (
                  <li key={item.name}>
                    <Link 
                      href={item.href} 
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 block"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div className="space-y-6">
              <h3 className="font-semibold text-base">Services</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((item) => (
                  <li key={item.name}>
                    <Link 
                      href={item.href} 
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 block"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h3 className="font-semibold text-base">Contact</h3>
              <ul className="space-y-3">
                {footerLinks.contact.map((item) => (
                  <li key={item.name} className="flex items-start space-x-3">
                    <item.icon className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                    {item.href ? (
                      <a 
                        href={item.href} 
                        className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 block"
                      >
                        {item.name}
                      </a>
                    ) : (
                      <span className="text-sm text-muted-foreground block">{item.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border/50 py-6 lg:py-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center">
              <p className="text-sm text-muted-foreground">
                © {currentYear} SAFR+. All rights reserved.
              </p>
              <p className="text-sm text-muted-foreground">
                SSM Reg. No. : 202403196481 (CA0388524-M)
              </p>
            </div>
            <div className="flex space-x-6">
              <Link 
                href="/privacy" 
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link 
                href="/terms" 
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
