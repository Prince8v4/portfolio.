"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const skills = [
  {
    name: "HTML",
    percentage: 90,
    color: "from-orange-500 to-red-500",
    logo: "/skills/html.jpg",
  },
  {
    name: "JavaScript",
    percentage: 85,
    color: "from-yellow-400 to-yellow-600",
    logo: "/skills/javascript.jpg",
  },
  {
    name: "C",
    percentage: 75,
    color: "from-blue-500 to-blue-700",
    logo: "/skills/c.jpg",
  },
  {
    name: "Python",
    percentage: 80,
    color: "from-green-500 to-emerald-600",
    logo: "/skills/python.jpg",
  },
  {
    name: "Prompt Writing",
    percentage: 95,
    color: "from-purple-500 to-pink-600",
    logo: "/skills/prompt.jpg",
  },
]

function CircularProgress({
  percentage,
  name,
  color,
  logo,
  isVisible,
}: {
  percentage: number
  name: string
  color: string
  logo: string
  isVisible: boolean
}) {
  const [progress, setProgress] = useState(0)
  const circumference = 2 * Math.PI * 70

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setProgress(percentage)
      }, 200)
      return () => clearTimeout(timer)
    }
  }, [isVisible, percentage])

  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <div className="flex flex-col items-center group">
      <div className="relative w-40 h-40 sm:w-44 sm:h-44 md:w-52 md:h-52 lg:w-56 lg:h-56 mb-4">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r="70"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-zinc-800"
          />
          <circle
            cx="50%"
            cy="50%"
            r="70"
            stroke="url(#gradient)"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="100%" stopColor="#764ba2" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
          <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 relative rounded-lg overflow-hidden">
            <Image src={logo || "/placeholder.svg"} alt={`${name} logo`} fill className="object-contain" />
          </div>
          <span className="text-base sm:text-lg md:text-xl font-bold bg-gradient-to-br from-purple-400 to-blue-400 bg-clip-text text-transparent">
            {progress}%
          </span>
        </div>
      </div>
      <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-300 group-hover:text-purple-400 transition-colors text-center">
        {name}
      </h3>
    </div>
  )
}

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="min-h-screen flex items-center justify-center px-4 py-20 bg-black">
      <div className="container max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
            My Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10 md:gap-12">
          {skills.map((skill, index) => (
            <CircularProgress
              key={index}
              percentage={skill.percentage}
              name={skill.name}
              color={skill.color}
              logo={skill.logo}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
