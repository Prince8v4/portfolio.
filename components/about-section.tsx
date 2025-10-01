import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import Image from "next/image"

export default function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-black via-zinc-950 to-zinc-900"
    >
      <div className="container max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Profile Picture */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-64 h-64 md:w-80 md:h-80 animate-float">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full blur-2xl opacity-20 animate-pulse" />
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-purple-500/30 shadow-2xl shadow-purple-500/20">
                <Image
                  src="/professional-portrait.png"
                  alt="Prince Kumar Gupta"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right side - Info */}
          <div className="space-y-6 text-center md:text-left">
            <div className="space-y-2">
              <h1 className="text-5xl md:text-6xl font-bold text-balance bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
                Prince Kumar Gupta
              </h1>
              <p className="text-xl text-gray-400 font-mono">Full Stack Developer</p>
            </div>

            <p className="text-lg text-gray-400 leading-relaxed text-pretty max-w-xl">
              {
                "I'm a passionate developer specializing in web development and AI prompting. I create modern, responsive websites and applications that deliver exceptional user experiences. With expertise in cutting-edge technologies, I bring ideas to life through clean code and innovative solutions."
              }
            </p>

            <Button
              size="lg"
              className="rounded-full px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white border-0"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
