import BackgroundFX from './components/layout/BackgroundFX'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Capabilities from './components/sections/Capabilities'
import Features from './components/sections/Features'
import HowItWorks from './components/sections/HowItWorks'
import Demo from './components/sections/Demo'
import UseCases from './components/sections/UseCases'
import Pricing from './components/sections/Pricing'
import Testimonials from './components/sections/Testimonials'
import FAQ from './components/sections/FAQ'
import CTA from './components/sections/CTA'

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <BackgroundFX />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Capabilities />
        <Features />
        <HowItWorks />
        <Demo />
        <UseCases />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
