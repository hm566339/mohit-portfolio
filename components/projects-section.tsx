"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { ProjectCard } from "@/components/project-card"

const projects = [
  {
    title: "Fitness Tracking App",
    subtitle: "Spring Boot + Microservices + AI",
    summary: "A fitness tracking app that uses real-time event streaming + AI insights.",
    features: [
      "Activity logs with real-time updates",
      "AI-powered recommendations",
      "Performance suggestions and analytics",
      "Safety insights and alerts",
    ],
    techStack: ["Spring Boot", "Kafka", "Keycloak", "MySQL", "MongoDB", "Microservices"],
    learned: "Event-driven systems, real-time processing, microservice security",
    github: "https://github.com/hm566339/fitness_microservice",
  },
  {
    title: "Quiz Application",
    subtitle: "Microservices Based Web App",
    summary: "A distributed quiz platform using Spring Cloud + OpenFeign for seamless service communication.",
    features: [
      "Dynamic quiz creation and management",
      "Secure access with JWT authentication",
      "Multiple microservices architecture",
      "Service discovery with Eureka",
    ],
    techStack: ["Spring Boot", "Eureka Server", "OpenFeign", "MySQL", "Spring Security", "JWT"],
    learned: "Service discovery, inter-service communication, distributed architecture",
    github: "https://github.com/hm566339/microService",
  },
  {
    title: "PDF Similarity Detection",
    subtitle: "ProClassRoom",
    summary: "Detects plagiarism between student assignments using ML + OCR technology.",
    features: [
      "PDF text extraction using OCR",
      "Similarity algorithm implementation",
      "Plagiarism detection and reporting",
      "Multi-document comparison",
    ],
    techStack: ["Java", "Tesseract OCR", "Machine Learning"],
    learned: "OCR processing, similarity algorithms, document analysis",
    github: "#",
  },
]

export function ProjectsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="projects" className="py-20 px-4" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">{"Projects"}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
