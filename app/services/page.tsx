import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Smartphone, Brain, Palette, Zap, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
  const services = [
    {
      icon: Smartphone,
      title: "App Development",
      description: "Custom mobile and web applications built with modern frameworks and technologies.",
      features: [
        "React Native & Flutter mobile apps",
        "Next.js & React web applications",
        "Progressive Web Apps (PWAs)",
        "API development & integration",
        "Database design & optimization",
      ],
    },
    {
      icon: Brain,
      title: "AI Automation",
      description: "Intelligent automation solutions that streamline workflows and enhance productivity.",
      features: [
        "Machine learning model development",
        "Natural language processing",
        "Computer vision solutions",
        "Chatbots & virtual assistants",
        "Predictive analytics",
      ],
    },
    {
      icon: Palette,
      title: "Web & UI/UX Design",
      description: "Beautiful, user-centered designs that create exceptional digital experiences.",
      features: [
        "User interface design",
        "User experience research",
        "Responsive web design",
        "Design system creation",
        "Prototyping & wireframing",
      ],
    },
    {
      icon: Zap,
      title: "System Integration",
      description: "Seamless integration of diverse systems to create unified, efficient workflows.",
      features: [
        "API integration & development",
        "Cloud migration services",
        "Database synchronization",
        "Third-party service integration",
        "Legacy system modernization",
      ],
    },
  ]

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We offer comprehensive software solutions tailored to your business needs. From concept to deployment, we're
            your trusted technology partner.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-muted/50 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Let's discuss how we can help bring your ideas to life with our expertise and cutting-edge technology
            solutions.
          </p>
          <Button size="lg" asChild>
            <Link href="/contact">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
