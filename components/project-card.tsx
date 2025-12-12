"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

interface ProjectProps {
  project: {
    title: string
    subtitle: string
    summary: string
    features: string[]
    techStack: string[]
    learned: string
    github: string
  }
  index: number
}

export function ProjectCard({ project, index }: ProjectProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow flex flex-col"
    >
      <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
      <p className="text-sm text-muted-foreground mb-4">{project.subtitle}</p>
      <p className="text-muted-foreground mb-4 leading-relaxed">{project.summary}</p>

      <div className="mb-4">
        <h4 className="text-sm font-semibold mb-2">{"Key Features:"}</h4>
        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
          {project.features.map((feature, i) => (
            <li key={i}>{feature}</li>
          ))}
        </ul>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-semibold mb-2">{"Tech Stack:"}</h4>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <Badge key={tech} variant="outline" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-semibold mb-2">{"What I Learned:"}</h4>
        <p className="text-sm text-muted-foreground">{project.learned}</p>
      </div>

      <div className="mt-auto">
        <Button variant="outline" size="sm" className="w-full bg-transparent" asChild disabled={project.github === "#"}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center"
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            {"View on GitHub"}
          </a>
        </Button>
      </div>
    </motion.div>
  )
}
