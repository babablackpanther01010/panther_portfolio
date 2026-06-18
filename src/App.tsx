import FloatingParticles from './components/FloatingParticles'
import Hero from './components/Hero'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-pastel-cream">
      <FloatingParticles />
      <main className="relative z-10">
        <Hero />
        <Projects />
        <TechStack />
        <Footer />
      </main>
    </div>
  )
}
