import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Code2, Sparkles } from "lucide-react"

const services = [
  {
    title: "Web Development",
    description:
      "Building modern, responsive websites and web applications using the latest technologies. From landing pages to complex web platforms, I create solutions that are fast, accessible, and user-friendly.",
    icon: Code2,
  },
  {
    title: "AI Prompting",
    description:
      "Crafting effective prompts and integrating AI capabilities into applications. Leveraging the power of AI to create intelligent, automated solutions that enhance user experiences and streamline workflows.",
    icon: Sparkles,
  },
]

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-background via-background to-secondary/20"
    >
      <div className="container max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">My Services</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl transition-all duration-500 hover:scale-105 border-2 hover:border-accent/50 bg-card/50 backdrop-blur-sm"
            >
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-pretty">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
