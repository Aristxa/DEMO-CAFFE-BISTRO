import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Clock, Heart, Star, PawPrint } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import heroVideo from '../assets/hero-video.mp4';

export function HeroSection() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.7]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 6,
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
  };

  return (
    <section id="home" className="min-h-screen pt-20 overflow-hidden relative">
      {/* Hero section background enhancements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-secondary/20" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-primary/5 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 w-1/3 h-2/3 bg-gradient-to-tr from-accent/10 via-transparent to-transparent" />
      <motion.div 
        className="container mx-auto px-6 py-12 max-w-8xl relative z-10"
        style={{ y, opacity }}
      >
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full"
                >
                  <Star className="h-4 w-4 text-primary fill-current" />
                  <span className="text-sm text-primary">Premium Quality Since 2020</span>
                </motion.div>
                
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                  className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full"
                >
                  <PawPrint className="h-4 w-4 text-primary fill-current" />
                  <span className="text-sm text-primary">Pet Friendly Bistro</span>
                </motion.div>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-foreground">
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  Welcome to
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="text-primary block"
                >
                  LeDistrict
                </motion.span>
              </h1>
              
              <motion.p
                variants={itemVariants}
                className="text-xl text-muted-foreground max-w-md"
              >
                Authentic French Bakery, Caffé & Bistro
              </motion.p>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground max-w-lg leading-relaxed"
            >
              Our freshest menu, driven by seasonal flavors and classic bistro inspiration. Offering a warm escape for pastry lovers and coffee enthusiasts. Visit us daily for breakfast, lunch, dinner and unforgettable culinary experiences.
            </motion.p>

            {/* Hours & Location */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-6"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Daily Hours</p>
                  <p className="text-sm text-muted-foreground">07:00 - 23:50</p>
                  <p className="text-sm text-primary">Happy Hours: 18:00 - 20:00</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Heart className="h-5 w-5 text-primary fill-current" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Pet Friendly</p>
                  <p className="text-sm text-muted-foreground">Bring your furry friends</p>
                  <p className="text-sm text-primary">Dogs & cats welcome</p>
                </div>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button 
                onClick={() => {
                  const element = document.querySelector('#menu');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="group bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium flex items-center space-x-2 hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 100 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <motion.div
              variants={floatingVariants}
              animate="animate"
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <video
                  src={heroVideo}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                  aria-label="LeDistrict bakery and bistro ambiance"
                >
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1729517516315-b3bf3469bf42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwYmFrZXJ5JTIwaW50ZXJpb3IlMjB3YXJtJTIwbGlnaHRpbmd8ZW58MXx8fHwxNzU2NjM0ODk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Cozy bakery interior with warm lighting"
                    className="w-full h-full object-cover"
                  />
                </video>
              </div>
              
              {/* Floating Elements */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
                className="absolute -top-4 -right-4 bg-card p-4 rounded-2xl shadow-xl"
              >
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-1">
                    {[1, 2, 3].map((i) => (
                      <Star key={i} className="h-4 w-4 text-primary fill-current" />
                    ))}
                  </div>
                  <span className="text-sm font-medium">5.0</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">3,731 Reviews</p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2, type: "spring", stiffness: 200 }}
                className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground p-4 rounded-2xl shadow-xl"
              >
                <div className="flex items-center space-x-2 mb-1">
                  <PawPrint className="h-4 w-4 fill-current" />
                  <p className="text-sm font-medium">Pet Friendly</p>
                </div>
                <p className="text-xs opacity-90">Water bowls available</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.3, type: "spring", stiffness: 200 }}
                className="absolute -bottom-12 right-6 bg-card p-3 rounded-2xl shadow-xl"
              >
                <p className="text-sm font-medium text-foreground">Fresh Daily</p>
                <p className="text-xs text-muted-foreground">108+ Items</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}