import Image from "next/image"
import { ExternalLink } from "lucide-react"
import Link from "next/link"

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-secondary/20 via-background to-background"
    >
      <div className="container max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">My Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-primary mx-auto rounded-full" />
        </div>

        <div className="flex justify-center">
          <Link
            href="https://princeinfrapvtltd.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group"
          >
            <div className="relative">
              {/* Rotating circular project image */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-accent to-primary rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-accent/30 shadow-2xl group-hover:border-accent/60 transition-all duration-500 animate-rotate group-hover:pause">
                  <Image
                    src="/modern-infrastructure-construction-website.jpg"
                    alt="Prince Infra Pvt Ltd Project"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary/80 rounded-full backdrop-blur-sm">
                  <div className="text-center text-primary-foreground">
                    <ExternalLink className="w-12 h-12 mx-auto mb-2" />
                    <p className="text-lg font-semibold">View Project</p>
                  </div>
                </div>
              </div>

              {/* Project info */}
              <div className="text-center mt-8 space-y-2">
                <h3 className="text-2xl font-bold">Prince Infra Pvt Ltd</h3>
                <p className="text-muted-foreground max-w-md mx-auto text-pretty">
                  A modern infrastructure company website showcasing services and projects with responsive design and
                  smooth animations.
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
