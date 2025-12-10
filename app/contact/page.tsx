"use client"

import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Linkedin, MapPin } from "lucide-react"

// WhatsApp SVG Icon Component
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    viewBox="0 0 32 32"
    className={className}
    fill="currentColor"
  >
    <path
      d="M25.873,6.069c-2.619-2.623-6.103-4.067-9.814-4.069C8.411,2,2.186,8.224,2.184,15.874c-.001,2.446,.638,4.833,1.852,6.936l-1.969,7.19,7.355-1.929c2.026,1.106,4.308,1.688,6.63,1.689h.006c7.647,0,13.872-6.224,13.874-13.874,.001-3.708-1.44-7.193-4.06-9.815h0Zm-9.814,21.347h-.005c-2.069,0-4.099-.557-5.87-1.607l-.421-.25-4.365,1.145,1.165-4.256-.274-.436c-1.154-1.836-1.764-3.958-1.763-6.137,.003-6.358,5.176-11.531,11.537-11.531,3.08,.001,5.975,1.202,8.153,3.382,2.177,2.179,3.376,5.077,3.374,8.158-.003,6.359-5.176,11.532-11.532,11.532h0Zm6.325-8.636c-.347-.174-2.051-1.012-2.369-1.128-.318-.116-.549-.174-.78,.174-.231,.347-.895,1.128-1.098,1.359-.202,.232-.405,.26-.751,.086-.347-.174-1.464-.54-2.788-1.72-1.03-.919-1.726-2.054-1.929-2.402-.202-.347-.021-.535,.152-.707,.156-.156,.347-.405,.52-.607,.174-.202,.231-.347,.347-.578,.116-.232,.058-.434-.029-.607-.087-.174-.78-1.88-1.069-2.574-.281-.676-.567-.584-.78-.595-.202-.01-.433-.012-.665-.012s-.607,.086-.925,.434c-.318,.347-1.213,1.186-1.213,2.892s1.242,3.355,1.416,3.587c.174,.232,2.445,3.733,5.922,5.235,.827,.357,1.473,.571,1.977,.73,.83,.264,1.586,.227,2.183,.138,.666-.1,2.051-.839,2.34-1.649,.289-.81,.289-1.504,.202-1.649s-.318-.232-.665-.405h0Z"
      fillRule="evenodd"
    />
  </svg>
)

// Facebook SVG Icon Component
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

type ContactInfo = {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  href: string | null
  isCustom?: boolean
}

export default function ContactPage() {
  const whatsappNumber = "60187641741"
  const whatsappMessage = "Hi SAFRPLUS!"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const contactInfo: ContactInfo[] = [
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: "+60 18 764 1741",
      href: whatsappUrl,
      isCustom: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: "hello@safrplus.dev",
      href: "mailto:hello@safrplus.dev",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Remote & On-site",
      href: null,
    },
  ]

  const socialLinks = [
    {
      icon: FacebookIcon,
      label: "Facebook",
      href: "https://www.facebook.com/safrplus/",
      username: "SAFR+",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/safr-plus/",
      username: "SAFR+",
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:hello@safrplus.dev",
      username: "hello@safrplus.dev",
    },
  ]

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-muted/20">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Ready to start your next project? We'd love to hear from you. Contact us via WhatsApp for instant communication.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Contact Info & Social Links */}
          <div className="space-y-6">
            {/* Enhanced Contact Information */}
            <Card className="border-0 bg-gradient-to-br from-background to-muted/30">
              <CardHeader>
                <CardTitle className="text-xl">Contact Information</CardTitle>
                <CardDescription className="text-base leading-relaxed">Get in touch through any of these channels.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${info.isCustom ? 'bg-[#25D366]/10' : 'bg-primary/10'} rounded-full flex items-center justify-center flex-shrink-0`}>
                      {info.isCustom ? (
                        <info.icon className="h-5 w-5 text-[#25D366]" />
                      ) : (
                        <info.icon className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{info.label}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.isCustom ? "_blank" : undefined}
                          rel={info.isCustom ? "noopener noreferrer" : undefined}
                          className={`text-base ${info.isCustom ? 'text-[#25D366] hover:text-[#128C7E]' : 'text-muted-foreground hover:text-primary'} transition-colors leading-relaxed`}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-base text-muted-foreground leading-relaxed">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Enhanced Social Links */}
            <Card className="border-0 bg-gradient-to-br from-background to-muted/30">
              <CardHeader>
                <CardTitle className="text-xl">Follow Us</CardTitle>
                <CardDescription className="text-base leading-relaxed">Connect with us on social media and stay updated.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <social.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{social.label}</p>
                      <p className="text-base text-muted-foreground leading-relaxed">{social.username}</p>
                    </div>
                  </a>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Center Column - WhatsApp Contact */}
          <div className="lg:col-span-2">
            <Card className="border-0 bg-gradient-to-br from-background to-muted/30">
              <CardHeader>
                <CardTitle className="text-xl">Fast Contact via WhatsApp</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Get in touch instantly! Click the button below to start a conversation on WhatsApp.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center py-12 space-y-6">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center justify-center gap-4 px-8 py-6 bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#128C7E] hover:to-[#25D366] text-white font-semibold text-xl rounded-2xl shadow-2xl shadow-[#25D366]/40 hover:shadow-[#25D366]/60 transition-all duration-300 hover:scale-105 transform"
                  >
                    <WhatsAppIcon className="w-8 h-8 text-white" />
                    <span>Chat on WhatsApp</span>
                    <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </a>
                  <p className="text-sm text-muted-foreground text-center max-w-md">
                    Clicking the button will open WhatsApp with a pre-filled message. You can add your phone number and continue the conversation.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Enhanced Bottom Section - Quick Response Guarantee */}
        <div className="mt-12">
          <Card className="bg-gradient-to-br from-[#25D366]/10 to-[#128C7E]/10 dark:from-[#25D366]/20 dark:to-[#128C7E]/20 border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-3 flex items-center justify-center gap-2">
                  <WhatsAppIcon className="w-6 h-6 text-[#25D366]" />
                  Instant Response via WhatsApp
                </h3>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Get instant responses through WhatsApp! We're available to chat and help you with your project needs.
                  For other inquiries, feel free to reach out via email.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
