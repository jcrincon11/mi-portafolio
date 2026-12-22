import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Courses from './components/Courses'
import Projects from './components/Projects'
import Blog from './components/Blog'
import Footer from './components/Footer'
import ContactPopup from './components/ContactPopup'

export default function App() {
  const [contactOpen, setContactOpen] = useState(false)

  return (
    <div className="min-h-screen bg-surface">
      <Navbar onContact={() => setContactOpen(true)} />
      <main>
        <Hero onContact={() => setContactOpen(true)} />
        <About />
        <Experience />
        <Projects />
        <Courses />
        <Blog />
      </main>
      <Footer />

      {contactOpen && <ContactPopup onClose={() => setContactOpen(false)} />}
    </div>
  )
}
