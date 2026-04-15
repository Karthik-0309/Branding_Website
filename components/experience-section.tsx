"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const experiences = [
  {
    role: "MLOps Engineer",
    company: "Northeastern University EDGE",
    period: "Jun 2025 – Jan 2026",
    location: "Boston, MA",
    bullets: [
      "Architected cloud data platform: Python, SQL, Snowflake, Parquet, dbt",
      "Built ETL pipelines with Apache Airflow for near real-time analytics",
      "Trained ML models (PyTorch, TensorFlow, scikit-learn) for student engagement and academic risk prediction",
      "Productionized with Docker + Kubernetes; CI/CD via GitHub Actions; MLflow for versioning",
      "Monitoring with Prometheus, Grafana, custom drift detection",
      "Tableau dashboards powered by Snowflake",
    ],
  },
  {
    role: "Graduate Teaching Assistant",
    company: "Northeastern University CPS",
    period: "Jan 2026 – Present",
    location: "Boston, MA",
    bullets: [
      "Supporting students across AI, analytics, project management",
      "1:1 mentoring via Teams/Outlook and Penji platform",
      "Drop-in sessions across multiple time zones",
    ],
  },
  {
    role: "Senior Software Development Engineer",
    company: "Accenture",
    period: "Aug 2022 – Aug 2024",
    location: "Bengaluru, India",
    bullets: [
      "Led full-stack telemedicine platform (React.js, Redux, Flutter, Node.js, Express)",
      "Real-time comms via WebSocket/Socket.IO",
      "MongoDB + Redis + RabbitMQ/Kafka event-driven architecture",
      "AWS + Azure deployments; ArgoCD; Prometheus + Grafana + ELK",
      "OAuth2/JWT auth; Jest, Cypress, JUnit automated testing",
    ],
  },
  {
    role: "Software Developer",
    company: "Accenture (Maersk)",
    period: "Oct 2021 – Aug 2022",
    location: "Bengaluru, India",
    bullets: [
      "Full-stack features for Maersk digital freight platform",
      "RabbitMQ async messaging; Redis caching",
      "AWS RDS, DynamoDB, PostgreSQL; Jenkins + GitHub Actions CI/CD",
      "ELK Stack + Prometheus + Grafana monitoring",
    ],
  },
  {
    role: "Mobile Dev Intern",
    company: "DHS Informatics",
    period: "Jan 2021 – Jun 2021",
    location: "Bangalore, India",
    bullets: [
      "React Native, Flutter, Kotlin (MVVM architecture)",
      "Firebase, Firestore, Google Maps SDK, OAuth 2.0",
      "Gradle + Google Play Console CI/CD",
    ],
  },
]

const skillCategories = [
  { label: "ML/AI", skills: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "MLflow"] },
  { label: "Data", skills: ["Snowflake", "dbt", "Airflow", "Spark/PySpark", "SQL"] },
  { label: "Backend", skills: ["Node.js", "FastAPI", "Express", "REST APIs", "Kafka"] },
  { label: "Frontend", skills: ["React.js", "Redux", "Flutter", "Tailwind"] },
  { label: "Cloud/DevOps", skills: ["AWS", "Azure", "Docker", "Kubernetes", "GitHub Actions"] },
  { label: "Monitoring", skills: ["Prometheus", "Grafana", "ELK Stack"] },
  { label: "Databases", skills: ["PostgreSQL", "MongoDB", "Redis", "DynamoDB"] },
]

export function ExperienceSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="experience" className="py-24 px-6 bg-[#F8F5F3]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-12">
          <div>
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[#FF8A00] text-sm">
              {"// Experience"}
            </span>
            <h2 className="font-[family-name:var(--font-poppins)] font-extrabold text-4xl md:text-5xl text-[#1F1F1F] mt-2">
              My Professional Journey So Far
            </h2>
          </div>
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[#4A4A4A] text-sm">
            Skills
          </span>
        </div>

        <div className="grid lg:grid-cols-[1fr,320px] gap-12">
          {/* Timeline */}
          <div ref={ref} className="relative">
            {/* Continuous left border line */}
            <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-[#FF8A00]" />

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div 
                  key={index} 
                  className={`relative pl-10 transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {/* Dot marker */}
                  <div className="absolute left-0 top-1.5 w-[15px] h-[15px] bg-[#FF8A00] rounded-full border-4 border-[#F8F5F3]" />

                  {/* Content */}
                  <div className="bg-white border border-[#D9D9D9] rounded-lg p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-[family-name:var(--font-poppins)] font-bold text-lg text-[#1F1F1F]">
                          {exp.role}
                        </h3>
                        <p className="font-[family-name:var(--font-poppins)] font-semibold text-[#FF8A00]">
                          {exp.company}
                        </p>
                      </div>
                      <div className="text-right sm:text-right">
                        <p className="font-[family-name:var(--font-jetbrains-mono)] text-sm text-[#4A4A4A]">
                          {exp.period}
                        </p>
                        <p className="font-[family-name:var(--font-jetbrains-mono)] text-sm text-[#4A4A4A]">
                          {exp.location}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2 mt-4">
                      {exp.bullets.map((bullet, bulletIndex) => (
                        <li
                          key={bulletIndex}
                          className="font-[family-name:var(--font-inter)] text-[#4A4A4A] text-sm leading-relaxed flex items-start gap-2"
                        >
                          <span className="text-[#FF8A00] mt-0.5 flex-shrink-0">&#9656;</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Sidebar */}
          <div className="space-y-6">
            {skillCategories.map((category) => (
              <div key={category.label}>
                <h4 className="font-[family-name:var(--font-jetbrains-mono)] text-sm text-[#1F1F1F] mb-3">
                  {category.label}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-[family-name:var(--font-jetbrains-mono)] text-xs bg-white border border-[#D9D9D9] text-[#4A4A4A] px-3 py-1.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
