import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Eye, Lock, Database, Globe, Mail, Phone, Calendar } from "lucide-react"

export default function PrivacyPage() {
  const lastUpdated = "December 2024"

  const dataWeCollect = [
    {
      category: "Personal Information",
      items: ["Name", "Email address", "Phone number", "Company name", "Job title"],
      icon: User,
      color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
    },
    {
      category: "Technical Data",
      items: ["IP address", "Browser type", "Device information", "Usage analytics", "Cookies"],
      icon: Database,
      color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
    },
    {
      category: "Communication Data",
      items: ["Email correspondence", "Contact form submissions", "Support requests", "Feedback"],
      icon: Mail,
      color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
    }
  ]

  const howWeUseData = [
    {
      purpose: "Service Delivery",
      description: "To provide and maintain our software development and AI automation services",
      icon: Shield
    },
    {
      purpose: "Communication",
      description: "To respond to inquiries, provide support, and send important updates",
      icon: Mail
    },
    {
      purpose: "Improvement",
      description: "To analyze usage patterns and improve our services and user experience",
      icon: Eye
    },
    {
      purpose: "Legal Compliance",
      description: "To comply with legal obligations and protect our rights and safety",
      icon: Lock
    }
  ]

  const dataProtection = [
    {
      measure: "Encryption",
      description: "All data is encrypted in transit and at rest using industry-standard protocols",
      icon: Lock
    },
    {
      measure: "Access Controls",
      description: "Strict access controls and authentication mechanisms protect your data",
      icon: Shield
    },
    {
      measure: "Regular Audits",
      description: "We conduct regular security audits and vulnerability assessments",
      icon: Eye
    },
    {
      measure: "Employee Training",
      description: "Our team receives regular training on data protection and privacy",
      icon: User
    }
  ]

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <Shield className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your privacy is important to us. This policy explains how SAFR+ collects, uses, and protects your information.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Last updated: {lastUpdated}</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-12">
          {/* Introduction */}
          <Card>
            <CardHeader>
              <CardTitle>Introduction</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg leading-relaxed">
                SAFR+ ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or interact with us.
              </p>
              <p className="text-lg leading-relaxed">
                By using our services, you agree to the collection and use of information in accordance with this policy. If you have any questions about this Privacy Policy, please contact us at{" "}
                <a href="mailto:hello@safrplus.dev" className="text-primary hover:underline">
                  hello@safrplus.dev
                </a>
              </p>
            </CardContent>
          </Card>

          {/* Information We Collect */}
          <Card>
            <CardHeader>
              <CardTitle>Information We Collect</CardTitle>
              <CardDescription>
                We collect information you provide directly to us and information we obtain automatically when you use our services.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {dataWeCollect.map((category) => {
                  const IconComponent = category.icon
                  return (
                    <div key={category.category} className="space-y-3">
                      <div className="flex items-center gap-2">
                        <IconComponent className="h-5 w-5 text-primary" />
                        <h3 className="font-semibold">{category.category}</h3>
                      </div>
                      <ul className="space-y-1">
                        {category.items.map((item) => (
                          <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* How We Use Your Information */}
          <Card>
            <CardHeader>
              <CardTitle>How We Use Your Information</CardTitle>
              <CardDescription>
                We use the information we collect to provide, maintain, and improve our services.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {howWeUseData.map((use) => {
                  const IconComponent = use.icon
                  return (
                    <div key={use.purpose} className="flex gap-3">
                      <div className="flex-shrink-0">
                        <IconComponent className="h-6 w-6 text-primary mt-1" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{use.purpose}</h4>
                        <p className="text-sm text-muted-foreground">{use.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Data Protection */}
          <Card>
            <CardHeader>
              <CardTitle>How We Protect Your Data</CardTitle>
              <CardDescription>
                We implement appropriate technical and organizational measures to protect your personal information.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {dataProtection.map((protection) => {
                  const IconComponent = protection.icon
                  return (
                    <div key={protection.measure} className="flex gap-3">
                      <div className="flex-shrink-0">
                        <IconComponent className="h-6 w-6 text-primary mt-1" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{protection.measure}</h4>
                        <p className="text-sm text-muted-foreground">{protection.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Data Sharing */}
          <Card>
            <CardHeader>
              <CardTitle>Data Sharing and Disclosure</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg leading-relaxed">
                We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except in the following circumstances:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">With your explicit consent</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">To comply with legal obligations</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">To protect our rights and safety</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">With trusted service providers who assist in our operations</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card>
            <CardHeader>
              <CardTitle>Your Rights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg leading-relaxed">
                You have the following rights regarding your personal information:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold">Access</h4>
                  <p className="text-sm text-muted-foreground">Request access to your personal data</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Correction</h4>
                  <p className="text-sm text-muted-foreground">Request correction of inaccurate data</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Deletion</h4>
                  <p className="text-sm text-muted-foreground">Request deletion of your personal data</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Portability</h4>
                  <p className="text-sm text-muted-foreground">Request transfer of your data</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Cookies */}
          <Card>
            <CardHeader>
              <CardTitle>Cookies and Tracking Technologies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg leading-relaxed">
                We use cookies and similar tracking technologies to enhance your experience on our website. You can control cookie settings through your browser preferences.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-semibold mb-2">Essential</h4>
                  <p className="text-sm text-muted-foreground">Required for website functionality</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-semibold mb-2">Analytics</h4>
                  <p className="text-sm text-muted-foreground">Help us understand site usage</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-semibold mb-2">Marketing</h4>
                  <p className="text-sm text-muted-foreground">Used for targeted advertising</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg leading-relaxed">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <a href="mailto:hello@safrplus.dev" className="text-primary hover:underline">
                    hello@safrplus.dev
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <a href="tel:+15551234567" className="text-primary hover:underline">
                    +1 (555) 123-4567
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// Import User icon for the component
import { User } from "lucide-react" 