"use client"

import { Button } from "@/components/ui/button"
import { Github, Mail, FileText, Linkedin } from "lucide-react"
import { motion } from "framer-motion"

export function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">{"Mohit Kumar"}</h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-3">
            {"Java Backend Developer | Spring Boot | Microservices"}
          </p>
          <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            {"Designing scalable microservices and building enterprise backend systems."}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Button size="lg" asChild>
            <a href="https://github.com/hm566339" target="_blank" rel="noopener noreferrer">
              <FileText className="mr-2 h-5 w-5" />
              {"View Resume"}
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="https://github.com/hm566339" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-5 w-5" />
              {"GitHub"}
            </a>
          </Button>
          <Button size="lg" variant="outline" onClick={() => scrollToSection("#contact")}>
            <Mail className="mr-2 h-5 w-5" />
            {"Contact Me"}
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="https://www.linkedin.com/in/mohit-kumar-17567132b/" target="_blank" rel="noopener noreferrer">
              <Linkedin className="mr-2 h-5 w-5" />
              {"Linkedin"}
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
