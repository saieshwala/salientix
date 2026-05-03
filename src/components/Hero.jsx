import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: 'easeOut' },
  }),
}

function RobotMascot() {
  return (
    <motion.div
      animate={{ y: [0, -18, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-full max-w-xs md:max-w-sm lg:max-w-md mx-auto"
    >
      {/* Glow behind robot */}
      <div className="absolute inset-0 rounded-full bg-brand-cyan/20 blur-3xl scale-75 animate-pulse-glow" />

      {/* Robot SVG */}
      <svg viewBox="0 0 300 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10 drop-shadow-2xl">
        {/* Antenna */}
        <line x1="150" y1="30" x2="150" y2="10" stroke="#00d4ff" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="150" cy="7" r="7" fill="#00d4ff">
          <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/>
        </circle>

        {/* Head */}
        <rect x="80" y="30" width="140" height="110" rx="20" fill="url(#headGrad)" stroke="#00d4ff" strokeWidth="2"/>

        {/* Eyes */}
        <rect x="105" y="58" width="35" height="28" rx="8" fill="#0d2d3a"/>
        <rect x="160" y="58" width="35" height="28" rx="8" fill="#0d2d3a"/>
        <rect x="112" y="63" width="21" height="18" rx="5" fill="#00d4ff">
          <animate attributeName="opacity" values="1;0.5;1" dur="3s" repeatCount="indefinite"/>
        </rect>
        <rect x="167" y="63" width="21" height="18" rx="5" fill="#00d4ff">
          <animate attributeName="opacity" values="1;0.5;1" dur="3s" repeatCount="indefinite"/>
        </rect>
        {/* Eye shine */}
        <circle cx="120" cy="68" r="3" fill="white" opacity="0.8"/>
        <circle cx="175" cy="68" r="3" fill="white" opacity="0.8"/>

        {/* Mouth */}
        <rect x="105" y="105" width="90" height="16" rx="8" fill="#0d2d3a" stroke="#00d4ff" strokeWidth="1.5"/>
        <rect x="112" y="109" width="14" height="8" rx="2" fill="#00d4ff"/>
        <rect x="130" y="109" width="14" height="8" rx="2" fill="#4a9eff"/>
        <rect x="148" y="109" width="14" height="8" rx="2" fill="#00d4ff"/>
        <rect x="166" y="109" width="14" height="8" rx="2" fill="#4a9eff"/>

        {/* Neck */}
        <rect x="135" y="140" width="30" height="20" rx="4" fill="#1a4a5c" stroke="#00d4ff" strokeWidth="1.5"/>

        {/* Body */}
        <rect x="60" y="160" width="180" height="130" rx="24" fill="url(#bodyGrad)" stroke="#4a9eff" strokeWidth="2"/>

        {/* Chest panel */}
        <rect x="85" y="178" width="130" height="80" rx="12" fill="#0d2d3a" stroke="#00d4ff" strokeWidth="1.5"/>

        {/* Chest details - circuit lines */}
        <line x1="100" y1="200" x2="165" y2="200" stroke="#00d4ff" strokeWidth="1" opacity="0.5"/>
        <line x1="100" y1="215" x2="145" y2="215" stroke="#4a9eff" strokeWidth="1" opacity="0.5"/>
        <line x1="100" y1="230" x2="155" y2="230" stroke="#a78bfa" strokeWidth="1" opacity="0.5"/>
        <circle cx="175" cy="200" r="5" fill="#00d4ff" opacity="0.8">
          <animate attributeName="opacity" values="0.8;0.2;0.8" dur="1.5s" repeatCount="indefinite"/>
        </circle>
        <circle cx="160" cy="215" r="4" fill="#4a9eff" opacity="0.7">
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="170" cy="230" r="4" fill="#a78bfa" opacity="0.7">
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2.5s" repeatCount="indefinite"/>
        </circle>

        {/* Arms */}
        <rect x="15" y="165" width="45" height="100" rx="18" fill="url(#armGrad)" stroke="#4a9eff" strokeWidth="1.5"/>
        <rect x="240" y="165" width="45" height="100" rx="18" fill="url(#armGrad)" stroke="#4a9eff" strokeWidth="1.5"/>

        {/* Hands */}
        <circle cx="37" cy="276" r="16" fill="url(#handGrad)" stroke="#00d4ff" strokeWidth="1.5"/>
        <circle cx="263" cy="276" r="16" fill="url(#handGrad)" stroke="#00d4ff" strokeWidth="1.5"/>

        {/* Legs */}
        <rect x="95" y="290" width="45" height="65" rx="14" fill="url(#legGrad)" stroke="#4a9eff" strokeWidth="1.5"/>
        <rect x="160" y="290" width="45" height="65" rx="14" fill="url(#legGrad)" stroke="#4a9eff" strokeWidth="1.5"/>

        {/* Feet */}
        <rect x="82" y="345" width="62" height="20" rx="10" fill="url(#footGrad)" stroke="#00d4ff" strokeWidth="1.5"/>
        <rect x="156" y="345" width="62" height="20" rx="10" fill="url(#footGrad)" stroke="#00d4ff" strokeWidth="1.5"/>

        {/* Gradients */}
        <defs>
          <linearGradient id="headGrad" x1="80" y1="30" x2="220" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1a4a5c"/>
            <stop offset="100%" stopColor="#0d2d3a"/>
          </linearGradient>
          <linearGradient id="bodyGrad" x1="60" y1="160" x2="240" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1a4a5c"/>
            <stop offset="100%" stopColor="#0d2d3a"/>
          </linearGradient>
          <linearGradient id="armGrad" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
            <stop offset="0%" stopColor="#1a4a5c"/>
            <stop offset="100%" stopColor="#0f3547"/>
          </linearGradient>
          <linearGradient id="legGrad" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
            <stop offset="0%" stopColor="#1a4a5c"/>
            <stop offset="100%" stopColor="#0d2d3a"/>
          </linearGradient>
          <linearGradient id="handGrad" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
            <stop offset="0%" stopColor="#1a4a5c"/>
            <stop offset="100%" stopColor="#0d2d3a"/>
          </linearGradient>
          <linearGradient id="footGrad" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
            <stop offset="0%" stopColor="#1a4a5c"/>
            <stop offset="100%" stopColor="#0d2d3a"/>
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a1f2b 0%, #0d2d3a 40%, #1a4a5c 70%, #0d2d3a 100%)',
      }}
    >
      {/* Dot Grid */}
      <div className="absolute inset-0 dot-grid opacity-40" />

      {/* Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-brand-cyan/10 blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-brand-blue/10 blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/3 right-1/3 w-48 h-48 rounded-full bg-brand-purple/10 blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />

      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-20 fill-[#0d2d3a]">
          <path d="M0,60 C360,80 1080,20 1440,60 L1440,80 L0,80 Z"/>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        {/* Left: Text */}
        <div className="text-center lg:text-left">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/5 text-brand-cyan text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
            Engineering Intelligent Systems for Scalable Growth
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.08] mb-6"
          >
            We Build Systems{' '}
            <span className="text-gradient">That Work</span>{' '}
            While You Sleep
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="text-slate-300 text-lg md:text-xl leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0"
          >
            AI automation, digital ordering, chatbots, and custom tech — built for businesses
            that want to grow without the chaos.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <a href="#portfolio" className="btn-cyan text-base font-bold text-center">
              See Our Work
            </a>
            <a href="#contact" className="btn-outline text-base font-bold text-center">
              Talk to Us
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="mt-12 flex items-center gap-6 justify-center lg:justify-start"
          >
            <div className="text-center">
              <div className="text-2xl font-black text-brand-cyan">5000+</div>
              <div className="text-xs text-slate-400 mt-0.5">Daily Orders Capacity</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <div className="text-2xl font-black text-brand-cyan">24/7</div>
              <div className="text-xs text-slate-400 mt-0.5">AI Always On</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <div className="text-2xl font-black text-brand-cyan">2-4wk</div>
              <div className="text-xs text-slate-400 mt-0.5">Avg Delivery Time</div>
            </div>
          </motion.div>
        </div>

        {/* Right: Robot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="flex justify-center lg:justify-end"
        >
          <RobotMascot />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={20} className="text-brand-cyan" />
        </motion.div>
      </motion.div>
    </section>
  )
}
