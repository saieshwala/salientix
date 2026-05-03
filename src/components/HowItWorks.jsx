import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  {
    icon: '🗣️',
    number: '01',
    title: 'Discovery Call',
    description:
      'We understand your business, pain points, and goals in a free 30-minute call. No jargon, just clarity.',
  },
  {
    icon: '🔨',
    number: '02',
    title: 'We Build',
    description:
      'Our team designs and develops your custom system with regular updates. You see progress — not silence.',
  },
  {
    icon: '🚀',
    number: '03',
    title: 'You Scale',
    description:
      'Your system goes live. We handle maintenance so you can focus on growth. Your problem, solved for good.',
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="how-it-works"
      className="py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0d2d3a 0%, #0f3547 50%, #0d2d3a 100%)',
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-blue/30 to-transparent" />
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-brand-blue/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-blue/30 bg-brand-blue/5 text-brand-blue text-sm font-medium mb-4">
            How It Works
          </div>
          <h2 className="section-heading text-white mb-4">
            Simple Process,{' '}
            <span className="text-gradient">Real Results</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            From first call to live system — here's how we get it done.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line — desktop only */}
          <div className="hidden lg:block absolute top-16 left-1/2 -translate-x-1/2 w-2/3 h-0.5 bg-gradient-to-r from-brand-cyan/20 via-brand-blue/40 to-brand-purple/20" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Step circle */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full glass-card flex items-center justify-center text-4xl border border-brand-cyan/20 group-hover:border-brand-cyan/50 group-hover:shadow-[0_0_30px_rgba(0,212,255,0.2)] transition-all duration-300">
                    {step.icon}
                  </div>
                  {/* Step number badge */}
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-br from-brand-cyan to-brand-blue flex items-center justify-center text-[#0d2d3a] text-xs font-black">
                    {i + 1}
                  </div>
                </div>

                <div className="text-xs font-bold text-brand-cyan tracking-widest uppercase mb-2">
                  Step {step.number}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                  {step.description}
                </p>

                {/* Arrow between steps (mobile) */}
                {i < steps.length - 1 && (
                  <div className="md:hidden mt-6 text-brand-cyan/50 text-2xl">↓</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-14"
        >
          <a href="#contact" className="btn-cyan text-base font-bold">
            Start with a Free Call
          </a>
        </motion.div>
      </div>
    </section>
  )
}
