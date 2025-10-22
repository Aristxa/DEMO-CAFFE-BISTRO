import { motion } from 'motion/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { EventsSection } from './components/EventsSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { FloatingElements } from './components/FloatingElements';

export default function App() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50/30 to-yellow-50/20">
      {/* Animated gradient background */}
      <div className="fixed inset-0 bg-gradient-to-br from-background via-amber-50/10 to-orange-100/20" />
      
      {/* Animated geometric background patterns */}
      <div className="fixed inset-0">
        <motion.div 
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            rotate: { duration: 200, repeat: Infinity, ease: "linear" },
            scale: { duration: 20, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-amber-200/10 via-orange-200/5 to-transparent rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ 
            rotate: -360,
            scale: [1, 1.2, 1],
          }}
          transition={{ 
            rotate: { duration: 150, repeat: Infinity, ease: "linear" },
            scale: { duration: 15, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute -bottom-1/4 -right-1/4 w-[700px] h-[700px] bg-gradient-to-tl from-yellow-200/10 via-amber-200/5 to-transparent rounded-full blur-3xl"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-amber-100/5 to-transparent rounded-full blur-2xl" />
      </div>

      {/* Decorative dots pattern */}
      <div className="fixed inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `radial-gradient(circle, #8B5A3C 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Diagonal stripes pattern */}
      <div className="fixed inset-0 opacity-[0.01]"
        style={{
          background: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(139, 90, 60, 0.03) 10px,
            rgba(139, 90, 60, 0.03) 20px
          )`
        }}
      />

      {/* Subtle grain texture */}
      <div className="fixed inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.5'/%3E%3C/svg%3E")`
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        <FloatingElements />
        <Header />
        <main>
          <HeroSection />
          <MenuSection />
          <AboutSection />
          <EventsSection />
          <LocationSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}