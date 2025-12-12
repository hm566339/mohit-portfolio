"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { ContactForm } from "@/components/contact-form"
import { Mail, Phone, Github, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hm566339@gmail.com",
    href: "mailto:hm566339@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91-9504400880",
    href: "tel:+919504400880",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/hm566339",
    href: "https://github.com/hm566339",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://linkedin.com",
  },
]

export function ContactSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="contact" className="py-20 px-4" ref={ref}>
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">{"Get In Touch"}</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold mb-6">{"Contact Information"}</h3>
              <div className="space-y-4">
                {contactInfo.map((info) => {
                  const Icon = info.icon
                  return (
                    <motion.div
                      key={info.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                        <Button variant="link" className="p-0 h-auto text-foreground" asChild>
                          <a
                            href={info.href}
                            target={info.label === "GitHub" || info.label === "LinkedIn" ? "_blank" : undefined}
                            rel={
                              info.label === "GitHub" || info.label === "LinkedIn" ? "noopener noreferrer" : undefined
                            }
                          >
                            {info.value}
                          </a>
                        </Button>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-6">{"Send a Message"}</h3>
              <ContactForm />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
