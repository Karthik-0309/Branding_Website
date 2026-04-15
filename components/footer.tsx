import Link from "next/link"

const footerLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/in/karthikashyaprp" },
  { label: "GitHub", href: "https://github.com/karthikashyaprp" },
  { label: "Email", href: "mailto:ramasamudraphanees.k@northeastern.edu" },
]

export function Footer() {
  return (
    <footer className="py-8 px-6 bg-[#1F1F1F] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-[family-name:var(--font-jetbrains-mono)] text-sm text-[#F8F5F3]/60">
          © 2026 Karthik Kashyap — Production AI Systems Engineer
        </p>

        <div className="flex items-center gap-6">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-[family-name:var(--font-inter)] text-sm text-[#F8F5F3]/60 hover:text-[#FF8A00] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
