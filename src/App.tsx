import ScrollProgress from './components/ui/ScrollProgress'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HeroSection from './components/sections/HeroSection'
import BurgersGrid from './components/sections/FeaturesSection'
import TestimonialsSection from './components/sections/TestimonialsSection'
import MenuList from './components/sections/CategoriesSection'
import QuickBitesBanner from './components/sections/WhyChooseUs'
import FreeFriesBanner from './components/sections/CTABanner'
import SaucesSection from './components/sections/MenuSection'

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <BurgersGrid />
        <TestimonialsSection />
        <MenuList />
        <QuickBitesBanner />
        <FreeFriesBanner />
        <SaucesSection />
      </main>
      <Footer />
    </div>
  )
}
