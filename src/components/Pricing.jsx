import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Pricing() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/30 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full bg-brand-purple/5 blur-3xl" />

      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-purple/30 bg-brand-purple/5 text-brand-purple text-sm font-medium mb-6">
            Pricing
          </div>

          <div className="glass-card rounded-3xl p-10 md:p-16 border border-white/10 relative overflow-hidden">
            {/* Corner glow */}
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-brand-cyan/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-brand-purple/10 blur-3xl" />

            <div className="relative z-10">
              {/* Quote mark */}
              <div className="text-6xl text-brand-cyan/30 font-serif leading-none mb-4">&ldquo;</div>

              <p className="text-2xl md:text-3xl font-bold text-white leading-relaxed mb-6">
                Every business is different. We don't sell packages — we build exactly what
                you need at a price that{' '}
                <span className="text-gradient">makes sense.</span>
              </p>

              <p className="text-slate-400 text-base md:text-lg mb-10 max-w-xl mx-auto">
                Tell us what you're trying to solve. We'll figure out the best way to build it —
                and give you a clear, honest quote. No hidden fees, no surprises.
              </p>

              <a href="#contact" className="btn-cyan text-base font-bold inline-flex">
                Get a Free Quote
              </a>

              {/* Trust indicators */}
              <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-8">
                {[
                  { icon: '✓', text: 'Free initial consultation' },
                  { icon: '✓', text: 'Transparent pricing upfront' },
                  { icon: '✓', text: 'No lock-in contracts' },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-2 text-sm text-slate-400">
                    <span className="text-brand-cyan font-bold">{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
