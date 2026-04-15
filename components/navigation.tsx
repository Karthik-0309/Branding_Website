"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { X, Menu } from "lucide-react"

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
]

export function Navigation() {
  const [activeSection, setActiveSection] = useState("home")
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)

      // Determine active section based on scroll position
      const sections = navLinks.map((link) => link.href.slice(1))
      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLinkClick = (href: string) => {
    setIsOpen(false)
    setActiveSection(href.slice(1))
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-[#F8F5F3]/90 backdrop-blur-md shadow-sm" : "bg-[#F8F5F3]"
        } border-b border-[#D9D9D9]`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1F1F1F] rounded-lg flex items-center justify-center">
              <span className="text-[#F8F5F3] font-[family-name:var(--font-poppins)] font-bold text-lg">KK</span>
            </div>
            <span className="text-[#1F1F1F] font-[family-name:var(--font-poppins)] font-semibold text-lg hidden sm:block">
              Karthik Kashyap
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`relative font-[family-name:var(--font-inter)] text-sm transition-colors ${
                  activeSection === link.href.slice(1)
                    ? "text-[#1F1F1F]"
                    : "text-[#4A4A4A] hover:text-[#1F1F1F]"
                }`}
              >
                {link.label}
                {activeSection === link.href.slice(1) && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#FF8A00]" />
                )}
              </Link>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <Link
            href="#contact"
            className="hidden md:block bg-[#FF8A00] text-white font-[family-name:var(--font-poppins)] font-semibold px-5 py-2.5 rounded-lg hover:bg-[#FF8A00]/90 transition-colors"
          >
            Hire Me
          </Link>

          {/* Hamburger Menu - Mobile */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden p-2 text-[#1F1F1F]"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] bg-[#F8F5F3] md:hidden">
          <div className="flex flex-col h-full">
            {/* Close Button */}
            <div className="flex justify-end p-6">
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-[#1F1F1F]"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile Links */}
            <div className="flex-1 flex flex-col items-center justify-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`font-[family-name:var(--font-poppins)] font-bold text-xl transition-colors ${
                    activeSection === link.href.slice(1)
                      ? "text-[#FF8A00]"
                      : "text-[#1F1F1F] hover:text-[#FF8A00]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-4 bg-[#FF8A00] text-white font-[family-name:var(--font-poppins)] font-semibold px-8 py-3 rounded-lg hover:bg-[#FF8A00]/90 transition-colors"
              >
                Hire Me
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
