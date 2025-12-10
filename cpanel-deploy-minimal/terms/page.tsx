import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Shield, AlertTriangle, CheckCircle, XCircle, Clock, Mail, Phone, Calendar } from "lucide-react"

export default function TermsPage() {
  const lastUpdated = "December 2024"

  const keyTerms = [
    {
      term: "Services",
      definition: "Software development, AI automation, web design, and system integration services provided by SAFR+",
      icon: CheckCircle,
      color: "text-green-600"
    },
    {
      term: "Client",
      definition: "Any individual or entity that engages SAFR+ for services",
      icon: Shield,
      color: "text-blue-600"
    },
    {
      term: "Project",
      definition: "A specific scope of work agreed upon between SAFR+ and the client",
      icon: FileText,
      color: "text-purple-600"
    },
    {
      term: "Deliverables",
      definition: "All work products, code, documentation, and materials provided to the client",
      icon: CheckCircle,
      color: "text-green-600"
    }
  ]

  const serviceTerms = [
    {
      title: "Service Scope",
      description: "Services are provided according to the agreed project scope and specifications",
      icon: FileText
    },
    {
      title: "Timeline",
      description: "Project timelines are estimates and may be adjusted based on complexity and requirements",
      icon: Clock
    },
    {
      title: "Quality Standards",
      description: "We commit to delivering high-quality, tested, and documented solutions",
      icon: CheckCircle
    },
    {
      title: "Communication",
      description: "Regular updates and clear communication throughout the project lifecycle",
      icon: Mail
    }
  ]

  const clientObligations = [
    "Provide clear project requirements and specifications",
    "Respond to requests for information in a timely manner",
    "Provide necessary access to systems and data as required",
    "Review and provide feedback on deliverables within agreed timeframes",
    "Make payments according to the agreed payment schedule"
  ]

  const intellectualProperty = [
    {
      category: "Client IP",
      description: "Client retains ownership of their existing intellectual property and data",
      icon: Shield
    },
    {
      category: "SAFR+ IP",
      description: "We retain rights to our proprietary tools, frameworks, and methodologies",
      icon: FileText
    },
    {
      category: "Project Deliverables",
      description: "Client receives full rights to project deliverables upon final payment",
      icon: CheckCircle
    },
    {
      category: "Third-Party IP",
      description: "Third-party licenses and open-source components are subject to their respective terms",
      icon: AlertTriangle
    }
  ]

  const paymentTerms = [
    {
      stage: "Project Initiation",
      amount: "25%",
      description: "Due upon project commencement and contract signing"
    },
    {
      stage: "Development Milestone",
      amount: "50%",
      description: "Due upon completion of major development phases"
    },
    {
      stage: "Project Completion",
      amount: "25%",
      description: "Due upon final delivery and project acceptance"
    }
  ]

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <FileText className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            These terms govern your use of SAFR+ services and outline the rights and responsibilities of both parties.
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
              <CardTitle>Agreement to Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg leading-relaxed">
                By accessing or using SAFR+ services, you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part of these terms, you may not access our services.
              </p>
              <p className="text-lg leading-relaxed">
                These Terms apply to all visitors, users, and others who access or use our services. Your continued use of our services following the posting of any changes to these Terms constitutes acceptance of those changes.
              </p>
            </CardContent>
          </Card>

          {/* Key Definitions */}
          <Card>
            <CardHeader>
              <CardTitle>Key Definitions</CardTitle>
              <CardDescription>
                Understanding these terms is essential for our working relationship.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {keyTerms.map((term) => {
                  const IconComponent = term.icon
                  return (
                    <div key={term.term} className="space-y-3">
                      <div className="flex items-center gap-2">
                        <IconComponent className={`h-5 w-5 ${term.color}`} />
                        <h3 className="font-semibold">{term.term}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">{term.definition}</p>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Service Terms */}
          <Card>
            <CardHeader>
              <CardTitle>Service Terms</CardTitle>
              <CardDescription>
                Our commitment to delivering quality services and maintaining professional standards.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {serviceTerms.map((service) => {
                  const IconComponent = service.icon
                  return (
                    <div key={service.title} className="flex gap-3">
                      <div className="flex-shrink-0">
                        <IconComponent className="h-6 w-6 text-primary mt-1" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{service.title}</h4>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Client Obligations */}
          <Card>
            <CardHeader>
              <CardTitle>Client Obligations</CardTitle>
              <CardDescription>
                To ensure successful project delivery, clients are expected to fulfill certain responsibilities.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {clientObligations.map((obligation, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{obligation}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Intellectual Property */}
          <Card>
            <CardHeader>
              <CardTitle>Intellectual Property Rights</CardTitle>
              <CardDescription>
                Clear understanding of ownership and rights regarding project deliverables and existing IP.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {intellectualProperty.map((ip) => {
                  const IconComponent = ip.icon
                  return (
                    <div key={ip.category} className="flex gap-3">
                      <div className="flex-shrink-0">
                        <IconComponent className="h-6 w-6 text-primary mt-1" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{ip.category}</h4>
                        <p className="text-sm text-muted-foreground">{ip.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Payment Terms */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Terms</CardTitle>
              <CardDescription>
                Standard payment schedule and terms for our services.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-lg leading-relaxed">
                  Payment is due according to the following schedule:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {paymentTerms.map((payment) => (
                    <div key={payment.stage} className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary mb-2">{payment.amount}</div>
                      <h4 className="font-semibold mb-2">{payment.stage}</h4>
                      <p className="text-sm text-muted-foreground">{payment.description}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-yellow-800 dark:text-yellow-200">Late Payments</h4>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300">
                        Late payments may result in project delays and additional fees. We reserve the right to suspend services for accounts with outstanding balances.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Limitation of Liability */}
          <Card>
            <CardHeader>
              <CardTitle>Limitation of Liability</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg leading-relaxed">
                SAFR+ shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or use, arising out of or relating to our services.
              </p>
              <p className="text-lg leading-relaxed">
                Our total liability for any claims arising out of or relating to these Terms or our services shall not exceed the amount paid by you for the specific service giving rise to the claim.
              </p>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card>
            <CardHeader>
              <CardTitle>Termination</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg leading-relaxed">
                Either party may terminate this agreement with written notice under the following circumstances:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold flex items-center gap-2">
                    <XCircle className="h-5 w-5 text-red-600" />
                    Material Breach
                  </h4>
                  <p className="text-sm text-muted-foreground">Failure to fulfill obligations after reasonable notice</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Clock className="h-5 w-5 text-orange-600" />
                    Convenience
                  </h4>
                  <p className="text-sm text-muted-foreground">Either party may terminate with 30 days written notice</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dispute Resolution */}
          <Card>
            <CardHeader>
              <CardTitle>Dispute Resolution</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg leading-relaxed">
                In the event of any dispute arising out of or relating to these Terms, both parties agree to:
              </p>
              <ol className="space-y-2 list-decimal list-inside">
                <li className="text-sm">First attempt to resolve the dispute through good faith negotiations</li>
                <li className="text-sm">If negotiations fail, engage in mediation with a neutral third party</li>
                <li className="text-sm">As a last resort, pursue legal action in the appropriate jurisdiction</li>
              </ol>
            </CardContent>
          </Card>

          {/* Governing Law */}
          <Card>
            <CardHeader>
              <CardTitle>Governing Law</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of the jurisdiction where SAFR+ is incorporated, without regard to its conflict of law provisions.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg leading-relaxed">
                If you have any questions about these Terms of Service, please contact us:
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