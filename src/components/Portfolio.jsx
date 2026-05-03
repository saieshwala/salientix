import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink } from 'lucide-react'

const projects = [
  {
    title: 'CafeQ',
    emoji: '🍽️',
    description:
      'Built a full digital ordering system for a live cafe. QR ordering, real-time kitchen updates, combo pricing, and live tracking. Built to handle 5000+ orders per day.',
    tags: ['React', 'Firebase', 'Real-time', 'Web Push'],
    highlight: '5000+ orders/day',
    color: 'from-orange-500/20 to-red-500/10',
    border: 'border-orange-400/20',
    tagColor: 'bg-orange-400/10 text-orange-300 border-orange-400/20',
  },
  {
    title: 'Chat With Seller',
    emoji: '💬',
    description:
      'AI chatbot deployed on e-commerce stores to answer product queries and boost conversions. Available 24/7 without any human intervention.',
    tags: ['AI', 'Chatbot', 'E-commerce'],
    highlight: '24/7 automated',
    color: 'from-brand-cyan/20 to-brand-blue/10',
    border: 'border-brand-cyan/20',
    tagColor: 'bg-brand-cyan/10 text-brand-cyan border-brand-cyan/20',
  },
  {
    title: 'AI Website Assistant',
    emoji: '🧠',
    description:
      'Smart assistant deployed for a business website that answers visitor queries, reduces bounce rate, and captures leads automatically.',
    tags: ['AI', 'Automation', 'Lead Generation'],
    highlight: 'Reduced bounce rate',
    color: 'from-brand-purple/20 to-pink-500/10',
    border: 'border-brand-purple/20',
    tagColor: 'bg-brand-purple/10 text-brand-purple border-brand-purple/20',
  },
]

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`relative rounded-2xl border ${project.border} bg-gradient-to-br ${project.color} backdrop-blur-sm p-7 group hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]`}
    >
      {/* Top */}
      <div className="flex items-start justify-between mb-5">
        <div className="text-4xl">{project.emoji}</div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 px-3 py-1 rounded-full bg-white/5 border border-white/10">
          ✓ {project.highlight}
        </div>
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-5">{project.description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className={`text-xs font-semibold px-3 py-1 rounded-full border ${project.tagColor}`}
          >
            {tag}
          </span>
        ))}
      </div>

      <a
        href="#contact"
        className="inline-flex items-center gap-2 text-sm font-bold text-white border border-white/20 px-4 py-2 rounded-full hover:border-brand-cyan hover:text-brand-cyan transition-all duration-200 group/link"
      >
        Get Something Similar
        <ExternalLink size={13} className="group-hover/link:translate-x-0.5 transition-transform" />
      </a>
    </motion.div>
  )
}

export default function Portfolio() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="portfolio"
      className="py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0d2d3a 0%, #0f3547 50%, #0d2d3a 100%)',
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/30 to-transparent" />
      <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-brand-cyan/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/5 text-brand-cyan text-sm font-medium mb-4">
            Portfolio
          </div>
          <h2 className="section-heading text-white mb-4">
            Real Work.{' '}
            <span className="text-gradient">Real Impact.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Here's what we've shipped for real businesses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
