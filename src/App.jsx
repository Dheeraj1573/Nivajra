import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import './App.css'
import { EnquiryModal } from './components/EnquiryModal'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { HomePage } from './pages/HomePage'

function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const lenisRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const lenis = new Lenis({
      anchors: true,
    })
    lenisRef.current = lenis

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!lenisRef.current) return
    if (enquiryOpen) {
      lenisRef.current.stop()
    } else {
      lenisRef.current.start()
    }
  }, [enquiryOpen])

  return (
    <>
      <Navbar onOpenEnquiry={() => setEnquiryOpen(true)} />
      <HomePage onOpenEnquiry={() => setEnquiryOpen(true)} />
      <Footer />
      <FloatingWhatsApp />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </>
  )
}

export default App
