"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Badge } from "@/components/ui/badge"

const skillsData = [
  {
    category: "Languages",
    skills: ["Java", "MySQL", "HTML", "CSS", "JavaScript", "React"],
  },
  {
    category: "Frameworks",
    skills: ["Spring Boot", "Spring MVC", "Spring Cloud", "JPA", "Spring Security"],
  },
  {
    category: "Tools & Technologies",
    skills: ["Eclipse", "Visual Studio Code", "Kafka", "JWT", "MongoDB"],
  },
  {
    category: "Architecture",
    skills: ["Monolithic", "Microservices", "Event-Driven", "REST APIs"],
  },
]

export function SkillsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="skills" className="py-20 px-4 bg-muted/30" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">{"Technical Skills"}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {skillsData.map((category, index) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card border border-border rounded-lg p-6"
              >
                <h3 className="text-xl font-semibold mb-4">{category.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
