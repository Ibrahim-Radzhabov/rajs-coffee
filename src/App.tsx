import Navbar from './components/Navbar'
import HeroCarousel from './components/HeroCarousel'
import RitualSection from './components/RitualSection'
import Testimonials from './components/Testimonials'
import CollectionSection from './components/CollectionSection'
import ProcessSection from './components/ProcessSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <HeroCarousel />
      <RitualSection />
      <Testimonials />
      <CollectionSection />
      <ProcessSection />
      <Footer />
    </>
  )
}
