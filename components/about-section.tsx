"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="about" className="py-20 px-4" ref={ref}>
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">{"About Me"}</h2>
          <div className="bg-card border border-border rounded-lg p-8">
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              {
                "I am an MCA student at CDAC Noida (2024–2026) with a strong foundation in Java, Spring Boot, Microservices, Kafka, MySQL, JWT, and Spring Security."
              }
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              {
                "My passion lies in building scalable, secure, and efficient backend systems. I have hands-on experience with event-driven architectures and distributed systems, particularly in designing microservices that communicate seamlessly."
              }
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              {
                "I specialize in creating enterprise-level applications with robust authentication mechanisms, real-time data processing, and clean architectural patterns."
              }
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {
                "Currently, I'm focused on mastering advanced backend technologies and contributing to innovative projects that solve real-world problems through technology."
              }
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
