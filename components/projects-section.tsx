"use client"

import { ArrowRight } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const projects = [
  {
    title: "ML Data Platform & Academic Risk Prediction",
    tags: ["MLOps", "Snowflake", "PyTorch", "Airflow", "Kubernetes"],
    description:
      "End-to-end ML platform for Northeastern EDGE. Unified academic, enrollment, and engagement data in Snowflake. Built Airflow ETL pipelines, trained PyTorch/scikit-learn models for student risk prediction. Productionized with Docker, Kubernetes, MLflow. Monitoring via Prometheus + Grafana.",
    gradient: "from-[#1F1F1F] to-[#4A4A4A]",
    emoji: "🧠",
    featured: true,
  },
  {
    title: "Government Telemedicine Platform",
    tags: ["Full Stack", "React.js", "Node.js", "WebSocket", "AWS"],
    description:
      "Led development of real-time telemedicine platform at Accenture. Live video/chat via WebSocket, scalable Node.js backend, MongoDB + Redis, deployed on AWS/Azure with Docker + Kubernetes. Blue-green deployment, Prometheus observability.",
    gradient: "from-[#E8CFCF] to-[#F8F5F3]",
    emoji: "🏥",
  },
  {
    title: "Maersk Digital Freight & Logistics Platform",
    tags: ["Backend", "Microservices", "AWS", "RabbitMQ", "PostgreSQL"],
    description:
      "Contributed to large-scale freight platform for Maersk at Accenture. Microservices with async RabbitMQ messaging, Redis caching, data solutions on AWS RDS/DynamoDB/PostgreSQL. Full CI/CD with Jenkins + GitHub Actions.",
    gradient: "from-[#FF8A00] to-[#FF8A00]/70",
    emoji: "🚢",
  },
]

export function ProjectsSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="projects" className="py-24 px-6 bg-[#F8F5F3]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[#FF8A00] text-sm">
              {"// Projects"}
            </span>
            <h2 className="font-[family-name:var(--font-poppins)] font-extrabold text-4xl md:text-5xl text-[#1F1F1F] mt-2">
              Featured Projects
            </h2>
          </div>
          <p className="font-[family-name:var(--font-inter)] text-[#4A4A4A]">
            Some of my featured work
          </p>
        </div>

        {/* Project Cards Grid */}
        <div ref={ref} className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group bg-white border border-[#D9D9D9] rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-lg hover:-translate-y-1 ${
                project.featured ? "md:col-span-2" : ""
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image Area with gradient, dot grid, and emoji */}
              <div
                className={`relative h-48 md:h-56 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
              >
                {/* Dot grid pattern overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 20px), repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 20px)`,
                  }}
                />
                {/* Centered emoji icon */}
                <span className="text-5xl relative z-[1]" role="img" aria-label={project.title}>
                  {project.emoji}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-[family-name:var(--font-poppins)] font-bold text-xl text-[#1F1F1F] mb-4">
                  {project.title}
                </h3>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-[family-name:var(--font-jetbrains-mono)] text-xs bg-[#F8F5F3] text-[#4A4A4A] px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="font-[family-name:var(--font-inter)] text-[#4A4A4A] leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-end pt-4 border-t border-[#D9D9D9]">
                  <button className="w-10 h-10 bg-[#FF8A00] rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
