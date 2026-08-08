import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Nav } from './components/site/Nav'
import { Footer } from './components/site/Footer'
import { CustomCursor } from './components/site/CustomCursor'
import { SmoothScroll } from './components/site/SmoothScroll'
import { FixedContactButtons } from './components/site/FixedContactButtons'
import { ConsultationDialog } from './components/site/ConsultationDialog'
import Index from './routes/index'
import About from './routes/about'
import Contact from './routes/contact'
import Services from './routes/services'
import Portfolio from './routes/portfolio'
import WhyUs from './routes/why-us'
import FAQ from './routes/faq'
import Terms from './routes/terms'
import Privacy from './routes/privacy'

function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <CustomCursor />
      <div className="relative min-h-screen bg-background text-foreground">
        <Nav />
        <main className="relative">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/why-us" element={<WhyUs />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
          </Routes>
        </main>
        <Footer />
        <FixedContactButtons />
        <ConsultationDialog />
      </div>
    </BrowserRouter>
  )
}

export default App
