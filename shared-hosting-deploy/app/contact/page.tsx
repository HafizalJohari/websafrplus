"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Github, Linkedin, MapPin, Phone, Send } from "lucide-react"
import { ParallaxSection, ParallaxText, FadeInSection } from "@/components/parallax-section"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Format message for WhatsApp
    const whatsappMessage = `Hello! I'm interested in your services.

Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}`
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage)
    
    // Redirect to WhatsApp
    const whatsappUrl = `https://wa.me/60187641741?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
    
    // Reset form
    setFormData({ name: "", email: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "hello@safrplus.dev",
      href: "mailto:hello@safrplus.dev",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+6 (018) 7641-741",
      href: "https://wa.me/60187641741",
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
      icon: Github,
      label: "GitHub",
      href: "https://github.com/safrplus",
      username: "@safrplus",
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
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header with Parallax */}
        <ParallaxText speed={0.3} fadeIntensity={0.3}>
          <FadeInSection delay={0.1} duration={0.8}>
            <div className="text-center mb-16">
              <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Ready to start your next project? We'd love to hear from you. Send us a message and we'll respond as soon as
                possible.
              </p>
            </div>
          </FadeInSection>
        </ParallaxText>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Contact Info & Social Links */}
          <ParallaxSection speed={0.2}>
            <FadeInSection delay={0.2} duration={0.8}>
              <div className="space-y-6">
                {/* Contact Information */}
                <ParallaxSection speed={0.15}>
                  <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>Get in touch through any of these channels.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <info.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{info.label}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-sm text-muted-foreground">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
                  </Card>
                </ParallaxSection>

                {/* Social Links */}
                <ParallaxSection speed={0.15}>
                  <Card>
              <CardHeader>
                <CardTitle>Follow Us</CardTitle>
                <CardDescription>Connect with us on social media and stay updated.</CardDescription>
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
                      <p className="text-sm text-muted-foreground">{social.username}</p>
                    </div>
                  </a>
                ))}
              </CardContent>
                  </Card>
                </ParallaxSection>
              </div>
            </FadeInSection>
          </ParallaxSection>

          {/* Center Column - Contact Form */}
          <ParallaxSection speed={0.25}>
            <FadeInSection delay={0.3} duration={0.8}>
              <div className="lg:col-span-2">
                <ParallaxSection speed={0.1}>
                  <Card>
              <CardHeader>
                <CardTitle>Send us a message</CardTitle>
                <CardDescription>Fill out the form below and we'll open WhatsApp with your message ready to send.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project, timeline, and any specific requirements..."
                      rows={6}
                      required
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full">
                    <Send className="mr-2 h-4 w-4" />
                      Send via WhatsApp
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Section - Quick Response Guarantee */}
        <div className="mt-12">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="pt-6">
              <div className="text-center">
                <h3 className="font-semibold text-lg mb-3">Quick Response Guarantee</h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  We typically respond to all inquiries within 24 hours during business days. For urgent matters, please
                  call us directly at through our email.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
