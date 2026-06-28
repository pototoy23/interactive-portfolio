'use client'

import { motion } from 'motion/react'
import { ExternalLink } from 'lucide-react'

interface Project {
  title: string
  description: string
  image: string
  metrics: string[]
  tech: string[]
  link?: string
}

/* ─── Update these with real screenshots and project details ─────────────────
   Replace image URLs with actual /public/screenshots/project-1.png paths.
   Replace title/description/metrics with your real project details.         */
const PROJECTS: Project[] = [
  {
    title: 'Maritime QA Automation',
    description:
      'Automated test documentation, calibration tracking, and quality records for Seamap\'s maritime electronics production line — eliminating manual bottlenecks and ensuring fully traceable FAT sign-offs.',
    image: 'https://picsum.photos/seed/maritime-electronics-factory/640/360',
    metrics: ['25+ hrs saved / week', '100% traceable', 'Zero missed defects'],
    tech: ['Python', 'SPC Analysis', 'Process Engineering'],
  },
  {
    title: 'Automotive Device Qualification Pipeline',
    description:
      'End-to-end qualification framework for UBGA, JRBGA, and PBGA automotive devices at Texas Instruments — from initial assembly trials through Bosch-standard production release.',
    image: 'https://picsum.photos/seed/semiconductor-fab-cleanroom/640/360',
    metrics: ['3 device families qualified', 'Bosch-certified', 'Cross-functional sign-off'],
    tech: ['FMEA / PFMEA', 'SPC / DOE', 'Automotive Standards'],
  },
  {
    title: 'Yield Improvement Analytics',
    description:
      'Python + JMP data pipeline for multi-level Pareto analysis of wirebond yield loss at TI Philippines — pinpointing root causes that drove targeted corrective actions and measurable productivity gains.',
    image: 'https://picsum.photos/seed/data-analytics-dashboard/640/360',
    metrics: ['Yield loss reduced', 'Pareto-driven CA', 'JMP + Python pipeline'],
    tech: ['Python', 'JMP Statistical Analysis', '8D / RCFA'],
  },
]

export function ProjectCards() {
  return (
    <motion.div
      className="w-full max-w-lg mx-auto mt-2 mb-1"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <p className="text-xs mb-3 font-medium" style={{ color: 'var(--text-2)' }}>
        Selected projects
      </p>
      <div className="flex flex-col gap-3">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.28 }}
            className="rounded-xl overflow-hidden border"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            {/* Image */}
            <div className="relative overflow-hidden h-36">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Gradient overlay */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, var(--surface) 0%, transparent 60%)' }}
              />
            </div>

            {/* Content */}
            <div className="px-4 pt-2 pb-4">
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <h3 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>
                  {project.title}
                </h3>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-none"
                    style={{ color: 'var(--accent)' }}
                  >
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>

              <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--text-2)' }}>
                {project.description}
              </p>

              {/* Metric badges */}
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {project.metrics.map((m) => (
                  <span
                    key={m}
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide"
                    style={{
                      background: 'var(--accent-dim)',
                      color:      'var(--accent)',
                      border:     '1px solid rgba(0,212,239,0.2)',
                    }}
                  >
                    {m}
                  </span>
                ))}
              </div>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] px-2 py-0.5 rounded"
                    style={{
                      background: 'var(--surface-2)',
                      color:      'var(--text-2)',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
