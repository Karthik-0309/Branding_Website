import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#F8F5F3] pt-24 pb-16 px-6 relative overflow-hidden"
    >
      {/* Dot Grid Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(31,31,31,0.1) 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
        }}
      />

      {/* Pink Radial Blob - Top Right */}
      <div 
        className="absolute z-0"
        style={{
          width: '500px',
          height: '500px',
          top: '-100px',
          right: '-120px',
          background: 'radial-gradient(circle, #E8CFCF, transparent)',
          opacity: 0.45,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-[1]">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-[60px] items-center min-h-[calc(100vh-8rem)]">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#1F1F1F] text-[#E8CFCF] px-4 py-2 rounded-full">
              <span className="w-2 h-2 bg-[#E8CFCF] rounded-full" />
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-sm">
                Production AI Systems Engineer
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-[family-name:var(--font-poppins)] font-extrabold text-5xl md:text-6xl lg:text-7xl text-[#1F1F1F] text-balance">
              Karthik Kashyap
            </h1>

            <h2 className="font-[family-name:var(--font-poppins)] font-medium text-2xl md:text-3xl text-[#1F1F1F]">
              Production AI Systems Engineer
            </h2>

            <p className="font-[family-name:var(--font-inter)] text-lg text-[#4A4A4A] max-w-xl leading-relaxed">
              I design and build production-ready AI systems by combining machine learning, 
              backend engineering, and data infrastructure — transforming complex ideas into 
              scalable, reliable solutions that work in real-world environments.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 bg-[#1F1F1F] text-[#F8F5F3] font-[family-name:var(--font-poppins)] font-semibold px-6 py-3 rounded-lg hover:bg-[#1F1F1F]/90 transition-colors"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 border-2 border-[#1F1F1F] text-[#1F1F1F] font-[family-name:var(--font-poppins)] font-semibold px-6 py-3 rounded-lg hover:bg-[#1F1F1F] hover:text-[#F8F5F3] transition-colors"
              >
                Contact Me
              </Link>
            </div>
          </div>

          {/* Right Column - Featured Project Card */}
          <div className="relative">
            <div className="relative bg-white rounded-2xl border border-[#D9D9D9] overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              {/* Dark gradient image area with grid pattern */}
              <div 
                className="relative h-40 flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #1F1F1F 0%, #4A4A4A 100%)',
                }}
              >
                {/* Grid pattern overlay */}
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px',
                  }}
                />
                {/* Brain emoji icon */}
                <span className="text-5xl relative z-10" role="img" aria-label="Brain">🧠</span>
              </div>

              <div className="p-6">
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-sm text-[#4A4A4A] uppercase tracking-wide">
                  Featured Project
                </span>
                
                <h3 className="font-[family-name:var(--font-poppins)] font-bold text-xl text-[#1F1F1F] mt-3">
                  Clinical NLP & ML Pipeline
                </h3>

                <div className="flex flex-wrap gap-2 mt-4">
                  {["MLOps", "Snowflake", "PyTorch"].map((tag) => (
                    <span
                      key={tag}
                      className="font-[family-name:var(--font-jetbrains-mono)] text-xs bg-[#F8F5F3] text-[#4A4A4A] px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="font-[family-name:var(--font-inter)] text-[#4A4A4A] mt-4 leading-relaxed">
                  End-to-end ML pipeline for healthcare analytics with real-time 
                  inference and production-grade monitoring.
                </p>

                <Link
                  href="#projects"
                  className="inline-flex items-center gap-2 text-[#FF8A00] font-[family-name:var(--font-inter)] font-medium mt-4 hover:gap-3 transition-all"
                >
                  View Case Study
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
