import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    icon: '🍽️',
    title: 'CafeQ System',
    description:
      'A complete digital cafe ordering system. QR-based table ordering, live kitchen tracking, admin panel, combo pricing, and real-time order management.',
    tag: 'Food Tech',
  },
  {
    icon: '💬',
    title: 'Chat With Seller',
    description:
      'An AI-powered chatbot for e-commerce websites. Answers customer questions, recommends products, and converts visitors into buyers — 24/7.',
    tag: 'AI Chatbot',
  },
  {
    icon: '🤖',
    title: 'AI Automation',
    description:
      'Automate your repetitive business tasks with AI. From data entry to customer follow-ups — let the machines handle it.',
    tag: 'Automation',
  },
  {
    icon: '⚙️',
    title: 'Custom Web Systems',
    description:
      'End-to-end custom web applications built to your exact needs. Dashboards, portals, booking systems, admin panels — we build it all.',
    tag: 'Development',
  },
  {
    icon: '🧠',
    title: 'AI Website Assistant',
    description:
      'Give your website a brain. A smart assistant that guides visitors, answers queries, and helps them take action instantly.',
    tag: 'AI Assistant',
  },
  {
    icon: '📊',
    title: 'Business Automation Consulting',
    description:
      "Not sure where to start with automation? We analyse your business and build a roadmap to replace manual work with smart systems.",
    tag: 'Consulting',
  },
]

function ServiceCard({ service, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col gap-4 group cursor-pointer"
    >
      <div className="flex items-start justify-between">
        <div className="text-4xl">{service.icon}</div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20">
          {service.tag}
        </span>
      </div>

      <div>
        <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
      </div>

      <a
        href="#contact"
        className="inline-flex items-center gap-1.5 text-brand-cyan text-sm font-semibold mt-auto group-hover:gap-3 transition-all duration-300"
      >
        Learn More
        <ArrowRight size={14} />
      </a>
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/30 to-transparent" />
      <div className="absolute -top-40 right-0 w-96 h-96 rounded-full bg-brand-purple/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/5 text-brand-cyan text-sm font-medium mb-4">
            What We Build
          </div>
          <h2 className="section-heading text-white mb-4">
            Products &{' '}
            <span className="text-gradient">Services</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Every system we build solves a real business problem. Here's what we specialize in.
          </p>
        </motion.div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        {/* Mobile Horizontal Scroll */}
        <div className="md:hidden flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-6 px-6">
          {services.map((service, i) => (
            <div key={service.title} className="min-w-[280px]">
              <ServiceCard service={service} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
