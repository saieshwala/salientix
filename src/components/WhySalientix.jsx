import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const reasons = [
  {
    icon: '⚡',
    title: 'Fast Delivery',
    description: 'Most systems delivered in 2–4 weeks. No endless back-and-forth, no scope creep.',
    color: 'from-yellow-400/20 to-orange-400/10',
    border: 'border-yellow-400/20',
    iconBg: 'bg-yellow-400/10',
  },
  {
    icon: '🔒',
    title: 'Secure & Reliable',
    description: 'Built on Firebase and cloud-native infrastructure. Always on, always fast.',
    color: 'from-green-400/20 to-emerald-400/10',
    border: 'border-green-400/20',
    iconBg: 'bg-green-400/10',
  },
  {
    icon: '🛠️',
    title: 'Fully Custom',
    description: 'No templates. No off-the-shelf. Built specifically for your business — your way.',
    color: 'from-brand-blue/20 to-brand-cyan/10',
    border: 'border-brand-blue/20',
    iconBg: 'bg-brand-blue/10',
  },
  {
    icon: '🤝',
    title: 'Ongoing Support',
    description: "We don't disappear after launch. We stay with you, fix issues, and keep things running.",
    color: 'from-brand-purple/20 to-pink-400/10',
    border: 'border-brand-purple/20',
    iconBg: 'bg-brand-purple/10',
  },
]

export default function WhySalientix() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="why-us" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/30 to-transparent" />
      <div className="absolute top-1/2 -translate-y-1/2 -left-40 w-96 h-96 rounded-full bg-brand-purple/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-purple/30 bg-brand-purple/5 text-brand-purple text-sm font-medium mb-4">
            Why Salientix
          </div>
          <h2 className="section-heading text-white mb-4">
            Built Different.{' '}
            <span className="text-gradient">Built for You.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            We're not a generic agency. We obsess over your outcome.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className={`relative rounded-2xl p-7 border ${reason.border} bg-gradient-to-br ${reason.color} backdrop-blur-sm overflow-hidden group hover:-translate-y-1 transition-transform duration-300`}
            >
              {/* Background shine effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className={`w-14 h-14 rounded-xl ${reason.iconBg} flex items-center justify-center text-3xl mb-5 border ${reason.border}`}>
                {reason.icon}
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{reason.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
