import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import WhySalientix from './components/WhySalientix'
import Portfolio from './components/Portfolio'
import Pricing from './components/Pricing'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-brand-dark">
      <Navbar />
      <Hero />
      <Services />
      <HowItWorks />
      <WhySalientix />
      <Portfolio />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
