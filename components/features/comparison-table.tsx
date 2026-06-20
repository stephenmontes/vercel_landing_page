"use client"

import { motion } from "framer-motion"
import { Check, X } from "lucide-react"

const comparisons = [
  {
    task: "Write SEO-optimized title",
    manual: "10-15 min",
    withApp: "5 seconds",
  },
  {
    task: "Research & add all 13 tags",
    manual: "20-30 min",
    withApp: "Instant",
  },
  {
    task: "Write product description",
    manual: "15-20 min",
    withApp: "10 seconds",
  },
  {
    task: "Edit & enhance photos",
    manual: "30+ min",
    withApp: "1 tap",
  },
  {
    task: "Check policy compliance",
    manual: "Manual review",
    withApp: "Automatic",
  },
  {
    task: "Create 10 new listings",
    manual: "3-4 hours",
    withApp: "15 minutes",
  },
]

export function ComparisonTable() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="mb-4 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Doing it manually vs. with{" "}
            <span className="text-primary">ListSmarter</span>
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-lg text-muted-foreground">
            See how much time you can save on every listing
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
        >
          {/* Header */}
          <div className="grid grid-cols-3 gap-4 border-b border-border bg-muted/50 p-4 sm:p-6">
            <div className="text-sm font-medium text-muted-foreground sm:text-base">
              Task
            </div>
            <div className="flex items-center justify-center gap-2 text-center text-sm font-medium text-muted-foreground sm:text-base">
              <X className="h-4 w-4 text-destructive" />
              <span>Manual</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-center text-sm font-medium sm:text-base">
              <Check className="h-4 w-4 text-secondary" />
              <span className="text-primary">ListSmarter</span>
            </div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-border">
            {comparisons.map((row, i) => (
              <motion.div
                key={row.task}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="grid grid-cols-3 gap-4 p-4 sm:p-6"
              >
                <div className="text-sm font-medium sm:text-base">{row.task}</div>
                <div className="text-center text-sm text-muted-foreground sm:text-base">
                  {row.manual}
                </div>
                <div className="text-center text-sm font-medium text-secondary sm:text-base">
                  {row.withApp}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 rounded-2xl bg-primary/5 p-6 text-center sm:p-8"
        >
          <p className="text-lg font-medium">
            Save up to{" "}
            <span className="text-2xl font-bold text-primary sm:text-3xl">
              3+ hours
            </span>{" "}
            per day on listing tasks
          </p>
        </motion.div>
      </div>
    </section>
  )
}
