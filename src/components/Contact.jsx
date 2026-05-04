import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, MessageCircle, MapPin, Send } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    email: '',
    whatsapp: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Build WhatsApp message
    const text = encodeURIComponent(
      `Hi Salientix! I'm interested in your services.\n\nName: ${formData.name}\nBusiness: ${formData.business}\nEmail: ${formData.email}\nWhat I need: ${formData.message}`
    )
    window.open(`https://wa.me/918007071019?text=${text}`, '_blank')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0d2d3a 0%, #0f3547 60%, #0d2d3a 100%)',
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/30 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-cyan/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-purple/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/5 text-brand-cyan text-sm font-medium mb-4">
            Contact Us
          </div>
          <h2 className="section-heading text-white mb-4">
            Let's Build Something{' '}
            <span className="text-gradient">Together</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Got a project in mind? Drop us a message and we'll get back within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="glass-card rounded-2xl p-8 border border-white/10">
              {submitted ? (
                <div className="text-center py-10">
                  <div className="text-5xl mb-4">🎉</div>
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-slate-400">Opening WhatsApp for you. We'll be in touch shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-slate-300">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-cyan/50 transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-slate-300">Business Name *</label>
                      <input
                        type="text"
                        name="business"
                        value={formData.business}
                        onChange={handleChange}
                        required
                        placeholder="Your Business"
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-cyan/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-slate-300">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-cyan/50 transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-slate-300">WhatsApp Number</label>
                      <input
                        type="tel"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-cyan/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-300">What do you need? *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Tell us about your project — what's the problem you're trying to solve?"
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-cyan/50 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-cyan text-base font-bold flex items-center justify-center gap-2 w-full mt-2"
                  >
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="glass-card rounded-2xl p-6 border border-white/10 flex flex-col gap-4">
              <h3 className="text-lg font-bold text-white">Reach Us Directly</h3>

              <a
                href="mailto:contact@salientix.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan group-hover:bg-brand-cyan/20 transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Email</div>
                  <div className="text-white text-sm font-semibold group-hover:text-brand-cyan transition-colors">
                    contact@salientix.com
                  </div>
                </div>
              </a>

              <a
                href="https://wa.me/918007071019"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 group-hover:bg-green-500/20 transition-colors">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">WhatsApp</div>
                  <div className="text-white text-sm font-semibold group-hover:text-green-400 transition-colors">
                    Chat with us directly
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Location</div>
                  <div className="text-white text-sm font-semibold">
                    Phaltan, Maharashtra, India
                  </div>
                </div>
              </div>
            </div>

            {/* Response time */}
            <div className="glass-card rounded-2xl p-6 border border-brand-cyan/20">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 mt-1.5 animate-pulse flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold text-white mb-1">Typically replies in &lt; 4 hours</div>
                  <div className="text-xs text-slate-400">We're active Mon–Sat, 9am–7pm IST</div>
                </div>
              </div>
            </div>

            {/* Website */}
            <div className="glass-card rounded-2xl p-6 border border-white/10 text-center">
              <div className="text-slate-400 text-sm mb-1">Website</div>
              <a href="https://salientix.com" target="_blank" rel="noopener noreferrer" className="text-brand-cyan font-bold hover:underline">
                salientix.com
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
