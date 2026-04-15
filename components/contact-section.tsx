"use client"

import { useState } from "react"
import { Mail, Linkedin, Globe, Phone } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const contactLinks = [
  {
    icon: Mail,
    label: "ramasamudraphanees.k@northeastern.edu",
    href: "mailto:ramasamudraphanees.k@northeastern.edu",
  },
  {
    icon: Linkedin,
    label: "linkedin.com/in/karthikashyaprp",
    href: "https://linkedin.com/in/karthikashyaprp",
  },
  {
    icon: Globe,
    label: "karthikkashyaprp.com",
    href: "https://karthikkashyaprp.com",
  },
  {
    icon: Phone,
    label: "+1 (862) 777-4812",
    href: "tel:+18627774812",
  },
]

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const { ref, isVisible } = useScrollAnimation()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contact" className="py-24 px-6 bg-[#1F1F1F]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column */}
          <div className="space-y-8">
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[#E8CFCF] text-sm">
              {"// Contact"}
            </span>

            <h2 className="font-[family-name:var(--font-poppins)] font-extrabold text-4xl md:text-5xl text-[#F8F5F3]">
              Let&apos;s Connect
            </h2>

            <p className="font-[family-name:var(--font-inter)] text-[#F8F5F3]/70 leading-relaxed">
              Open to roles in backend engineering, AI systems, ML infrastructure, 
              and data-intensive platforms. Also open to collaborations and networking.
            </p>

            {/* Contact Links */}
            <div className="space-y-4">
              <h3 className="font-[family-name:var(--font-poppins)] font-semibold text-[#F8F5F3]">
                Find Me On
              </h3>
              <div className="space-y-3">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg border border-white/15 text-[#F8F5F3]/80 hover:text-[#FF8A00] hover:border-[#FF8A00]/50 transition-colors"
                  >
                    <link.icon className="w-5 h-5" />
                    <span className="font-[family-name:var(--font-inter)] text-sm">
                      {link.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div 
            ref={ref}
            className={`bg-white/[0.06] rounded-2xl p-6 md:p-8 border border-white/10 transition-all duration-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase text-[#F8F5F3]/60 mb-2 block">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/[0.06] border border-white/20 rounded-lg px-4 py-3 text-[#F8F5F3] font-[family-name:var(--font-inter)] placeholder:text-white/40 focus:outline-none focus:border-[#FF8A00] transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase text-[#F8F5F3]/60 mb-2 block">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/[0.06] border border-white/20 rounded-lg px-4 py-3 text-[#F8F5F3] font-[family-name:var(--font-inter)] placeholder:text-white/40 focus:outline-none focus:border-[#FF8A00] transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase text-[#F8F5F3]/60 mb-2 block">
                  Your Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full bg-white/[0.06] border border-white/20 rounded-lg px-4 py-3 text-[#F8F5F3] font-[family-name:var(--font-inter)] placeholder:text-white/40 focus:outline-none focus:border-[#FF8A00] transition-colors resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#FF8A00] text-white font-[family-name:var(--font-poppins)] font-bold py-3 rounded-lg hover:bg-[#FF8A00]/90 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
