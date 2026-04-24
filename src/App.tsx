import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Industries from './components/Industries'
import Benefits from './components/Benefits'
import HowItWorks from './components/HowItWorks'
import Demo from './components/Demo'
import Testimonials from './components/Testimonials'
import WhyUs from './components/WhyUs'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app-container">
       <div className="bg-glow-container">
        <div className="bg-glow bg-glow-1"></div>
        <div className="bg-glow bg-glow-2"></div>
      </div>
      
      <Navbar />
      
      <main>
        <Hero />
        <Services />
        <Industries />
        <Benefits />
        <HowItWorks />
        <Demo />
        <Testimonials />
        <WhyUs />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  )
}

export default App
