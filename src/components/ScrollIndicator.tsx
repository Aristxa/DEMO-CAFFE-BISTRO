import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';

export function ScrollIndicator() {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  
  // Transform scroll progress to rotation (croissant rolls as you scroll)
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 1440]); // 4 full rotations
  const x = useTransform(scrollYProgress, [0, 1], [0, 100]); // Moves across screen
  const scale = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.8, 1, 1, 0.8]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      setIsVisible(scrolled > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const CroissantSVG = () => (
    <svg 
      width="48" 
      height="48" 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-lg"
    >
      {/* Croissant shape */}
      <path
        d="M8 20C8 16 12 12 18 14C20 10 26 8 32 12C36 14 40 18 38 24C40 26 38 30 34 32C30 34 26 32 24 28C22 30 18 32 14 30C10 28 8 24 8 20Z"
        fill="#D4A574"
        stroke="#A0724F"
        strokeWidth="2"
      />
      
      {/* Croissant layers/texture */}
      <path
        d="M12 18C14 16 18 15 22 17"
        stroke="#A0724F"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M16 22C18 20 22 19 26 21"
        stroke="#A0724F"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M20 26C22 24 26 23 30 25"
        stroke="#A0724F"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      
      {/* Highlights */}
      <ellipse
        cx="20"
        cy="20"
        rx="3"
        ry="2"
        fill="#F5E6D3"
        opacity="0.8"
      />
      <ellipse
        cx="28"
        cy="24"
        rx="2"
        ry="1.5"
        fill="#F5E6D3"
        opacity="0.6"
      />
    </svg>
  );

  return (
    <>
      {/* Main rolling croissant */}
      <motion.div
        className="fixed top-1/2 left-4 z-50 pointer-events-none"
        style={{
          rotate,
          x,
          scale,
        }}
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        <CroissantSVG />
      </motion.div>

      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary/20 z-40"
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="h-full bg-primary"
          style={{ scaleX: scrollYProgress }}
          transformTemplate={({ scaleX }) => `scaleX(${scaleX})`}
        />
      </motion.div>

      {/* Floating crumbs that appear randomly as you scroll */}
      <motion.div
        className="fixed top-20 right-8 z-40 pointer-events-none"
        style={{
          opacity: useTransform(scrollYProgress, [0.2, 0.3, 0.7, 0.8], [0, 1, 1, 0])
        }}
      >
        <motion.div
          animate={{
            y: [-5, 5, -5],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-3 h-3 bg-primary/60 rounded-full shadow-lg" />
        </motion.div>
      </motion.div>

      <motion.div
        className="fixed top-32 right-16 z-40 pointer-events-none"
        style={{
          opacity: useTransform(scrollYProgress, [0.1, 0.2, 0.8, 0.9], [0, 1, 1, 0])
        }}
      >
        <motion.div
          animate={{
            y: [5, -5, 5],
            rotate: [0, -15, 15, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        >
          <div className="w-2 h-2 bg-primary/40 rounded-full shadow-lg" />
        </motion.div>
      </motion.div>

      <motion.div
        className="fixed top-1/3 right-12 z-40 pointer-events-none"
        style={{
          opacity: useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0])
        }}
      >
        <motion.div
          animate={{
            y: [-3, 3, -3],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        >
          <div className="w-2.5 h-2.5 bg-primary/50 rounded-full shadow-lg" />
        </motion.div>
      </motion.div>

      {/* Coffee steam effect on the left side */}
      <motion.div
        className="fixed top-1/4 left-16 z-40 pointer-events-none"
        style={{
          opacity: useTransform(scrollYProgress, [0.4, 0.5, 0.8, 0.9], [0, 1, 1, 0])
        }}
      >
        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.7, 0.3, 0.7],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg width="20" height="30" viewBox="0 0 20 30" fill="none">
            <path
              d="M5 25C5 20 8 15 10 10C12 15 15 20 15 25"
              stroke="#8B5A3C"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.6"
            />
            <path
              d="M8 22C8 18 10 14 12 10C14 14 16 18 16 22"
              stroke="#8B5A3C"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.4"
            />
          </svg>
        </motion.div>
      </motion.div>
    </>
  );
}