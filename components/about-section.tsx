"use client"

import { Factory, Link2, Square, Rocket } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const coreValues = [
  { icon: Factory, title: "Production-First", description: "Building for scale from day one" },
  { icon: Link2, title: "End-to-End Systems", description: "From data to deployment" },
  { icon: Square, title: "Structured Clarity", description: "Clean architecture, clear code" },
  { icon: Rocket, title: "Real-World Impact", description: "Solutions that matter" },
]

const education = [
  {
    school: "Northeastern University",
    degree: "MSCS Computer Software Engineering",
    period: "Sep 2024 – Aug 2026",
  },
  {
    school: "SJB Institute of Technology",
    degree: "BE Information Technology",
    period: "Aug 2017 – Oct 2021",
  },
]

export function AboutSection() {
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollAnimation()
  const { ref: eduRef, isVisible: eduVisible } = useScrollAnimation()

  return (
    <section id="about" className="py-24 px-6 bg-[#F8F5F3]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Section Label */}
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[#FF8A00] text-sm">
              {"// About Me"}
            </span>

            <h2 className="font-[family-name:var(--font-poppins)] font-extrabold text-4xl md:text-5xl text-[#1F1F1F]">
              What Sets Me Apart
            </h2>

            <div className="space-y-4">
              <p className="font-[family-name:var(--font-inter)] text-[#1F1F1F] leading-relaxed">
                I&apos;m a Software Engineer and MLOps practitioner with experience spanning 
                enterprise logistics, healthcare, and higher education. At Accenture, I built 
                production systems for Maersk and a government-backed telemedicine platform. 
                At Northeastern EDGE, I architected a complete ML data platform — from 
                Snowflake pipelines to Kubernetes-deployed inference services.
              </p>
              <p className="font-[family-name:var(--font-inter)] text-[#1F1F1F] leading-relaxed">
                My focus is the gap between experimentation and deployment: turning ML models 
                into reliable, observable, production-grade systems that teams can trust.
              </p>
            </div>

            {/* Core Values */}
            <div className="space-y-4">
              <h3 className="font-[family-name:var(--font-poppins)] font-semibold text-xl text-[#1F1F1F]">
                My Core Values
              </h3>
              <div ref={valuesRef} className="grid grid-cols-2 gap-4">
                {coreValues.map((value, index) => (
                  <div
                    key={value.title}
                    className={`bg-white border border-[#D9D9D9] border-l-4 border-l-[#E8CFCF] rounded-lg p-4 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${
                      valuesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <value.icon className="w-6 h-6 text-[#FF8A00] mb-2" />
                    <h4 className="font-[family-name:var(--font-poppins)] font-semibold text-[#1F1F1F]">
                      {value.title}
                    </h4>
                    <p className="font-[family-name:var(--font-inter)] text-sm text-[#4A4A4A]">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Photo Placeholder */}
            <div className="aspect-[4/3] max-w-sm mx-auto lg:mx-0 bg-[#E8CFCF] rounded-[20px] flex items-center justify-center">
              <span className="text-6xl text-[#4A4A4A]/60" role="img" aria-label="User placeholder">👤</span>
            </div>

            {/* Education Cards */}
            <div ref={eduRef} className="space-y-4">
              {education.map((edu, index) => (
                <div
                  key={edu.school}
                  className={`bg-white border border-[#D9D9D9] rounded-lg p-4 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${
                    eduVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <h4 className="font-[family-name:var(--font-poppins)] font-semibold text-[#1F1F1F]">
                    {edu.school}
                  </h4>
                  <p className="font-[family-name:var(--font-inter)] text-[#4A4A4A]">
                    {edu.degree}
                  </p>
                  <p className="font-[family-name:var(--font-jetbrains-mono)] text-sm text-[#4A4A4A] mt-1">
                    {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
