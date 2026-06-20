"use client"

import { motion } from "framer-motion"
import { 
  Clock, 
  Layers, 
  Camera, 
  FileText, 
  Tag, 
  Share2, 
  BarChart3, 
  ImageIcon,
  CheckCircle2,
  ArrowRight
} from "lucide-react"

const replacedTools = [
  { icon: Camera, name: "Photo editing apps" },
  { icon: FileText, name: "Copywriting tools" },
  { icon: Tag, name: "SEO keyword research" },
  { icon: ImageIcon, name: "Lifestyle mockup generators" },
  { icon: Share2, name: "Social media schedulers" },
  { icon: BarChart3, name: "Analytics dashboards" },
]

const timeComparisons = [
  { task: "Write a listing title & description", before: "25 min", after: "30 sec" },
  { task: "Generate 13 SEO tags", before: "15 min", after: "Instant" },
  { task: "Create lifestyle mockup", before: "20 min", after: "1 tap" },
  { task: "Post to social media", before: "10 min", after: "1 tap" },
]

export function TimeSavings() {
  return (
    <section className="relative overflow-hidden bg-forest py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column - Main Message */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-secondary">
              Save Hours Every Week
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-forest-foreground sm:text-4xl lg:text-5xl">
              One app replaces your entire toolkit
            </h2>
            <p className="mt-6 text-lg text-forest-foreground/80">
              Stop juggling between photo editors, AI writers, keyword tools, and social schedulers. 
              ListSmarter combines everything you need to create, optimize, and promote your listings 
              in a single mobile app.
            </p>

            {/* Time saved stat */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <div>
                <p className="text-4xl font-bold text-forest-foreground">5x</p>
                <p className="text-forest-foreground/70">Faster listing creation</p>
              </div>
            </div>

            {/* Tools replaced */}
            <div className="mt-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-forest-foreground/60">
                Tools you won&apos;t need anymore
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {replacedTools.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2 text-sm text-forest-foreground"
                  >
                    <tool.icon className="h-4 w-4" />
                    {tool.name}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Time Comparison */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="rounded-2xl bg-card p-6 shadow-2xl sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Layers className="h-6 w-6 text-primary" />
                <h3 className="font-serif text-xl font-bold">Time saved per listing</h3>
              </div>
              
              <div className="space-y-4">
                {timeComparisons.map((item, index) => (
                  <motion.div
                    key={item.task}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                    className="rounded-xl bg-muted p-4"
                  >
                    <p className="font-medium text-foreground">{item.task}</p>
                    <div className="mt-2 flex items-center gap-3 text-sm">
                      <span className="rounded-full bg-destructive/10 px-3 py-1 text-destructive line-through">
                        {item.before}
                      </span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
                        {item.after}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-xl bg-primary/5 p-4 border border-primary/20">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Average time saved:</span>{" "}
                  45+ minutes per listing
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
