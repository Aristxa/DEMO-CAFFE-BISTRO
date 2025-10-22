import { motion, useScroll, useTransform } from 'motion/react';
import { Coffee, Croissant, Heart, Sparkles } from 'lucide-react';

export function FloatingElements() {
  const { scrollYProgress } = useScroll();

  // Different floating elements with unique behaviors
  const elements = [
    {
      id: 1,
      Icon: Coffee,
      startPosition: { top: '20%', left: '85%' },
      scrollRange: [0.1, 0.3],
      animation: {
        y: useTransform(scrollYProgress, [0.1, 0.3], [100, -100]),
        rotate: useTransform(scrollYProgress, [0.1, 0.3], [0, 360]),
        opacity: useTransform(scrollYProgress, [0.1, 0.15, 0.25, 0.3], [0, 1, 1, 0]),
      }
    },
    {
      id: 2,
      Icon: Croissant,
      startPosition: { top: '60%', left: '90%' },
      scrollRange: [0.3, 0.5],
      animation: {
        y: useTransform(scrollYProgress, [0.3, 0.5], [50, -150]),
        rotate: useTransform(scrollYProgress, [0.3, 0.5], [0, -270]),
        opacity: useTransform(scrollYProgress, [0.3, 0.35, 0.45, 0.5], [0, 1, 1, 0]),
      }
    },
    {
      id: 3,
      Icon: Heart,
      startPosition: { top: '40%', left: '88%' },
      scrollRange: [0.5, 0.7],
      animation: {
        y: useTransform(scrollYProgress, [0.5, 0.7], [80, -120]),
        scale: useTransform(scrollYProgress, [0.5, 0.6, 0.7], [0.5, 1.2, 0.5]),
        rotate: useTransform(scrollYProgress, [0.5, 0.7], [0, 180]),
        opacity: useTransform(scrollYProgress, [0.5, 0.55, 0.65, 0.7], [0, 1, 1, 0]),
      }
    },
    {
      id: 4,
      Icon: Coffee,
      startPosition: { top: '25%', left: '87%' },
      scrollRange: [0.7, 0.9],
      animation: {
        y: useTransform(scrollYProgress, [0.7, 0.9], [60, -180]),
        rotate: useTransform(scrollYProgress, [0.7, 0.9], [0, 450]),
        opacity: useTransform(scrollYProgress, [0.7, 0.75, 0.85, 0.9], [0, 1, 1, 0]),
      }
    }
  ];

  return (
    <div className="pointer-events-none">
      {elements.map((element) => (
        <motion.div
          key={element.id}
          className="fixed z-30"
          style={{
            top: element.startPosition.top,
            left: element.startPosition.left,
            ...element.animation,
          }}
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2 + element.id * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: element.id * 0.3,
            }}
            className="w-12 h-12 bg-primary/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-primary/20"
          >
            <element.Icon className="w-6 h-6 text-primary" />
          </motion.div>
        </motion.div>
      ))}

      {/* Modern geometric shapes */}
      <motion.div
        className="fixed top-1/4 right-1/4 z-20 pointer-events-none"
        style={{
          x: useTransform(scrollYProgress, [0, 1], [0, -100]),
          y: useTransform(scrollYProgress, [0, 1], [0, 150]),
          rotate: useTransform(scrollYProgress, [0, 1], [0, 180]),
          opacity: useTransform(scrollYProgress, [0.1, 0.2, 0.8, 0.9], [0, 0.4, 0.4, 0]),
        }}
      >
        <div className="w-20 h-20 bg-gradient-to-br from-primary/10 to-accent/20 rounded-2xl backdrop-blur-sm border border-primary/10" />
      </motion.div>

      <motion.div
        className="fixed top-2/3 left-1/6 z-20 pointer-events-none"
        style={{
          x: useTransform(scrollYProgress, [0, 1], [0, 80]),
          y: useTransform(scrollYProgress, [0, 1], [0, -120]),
          rotate: useTransform(scrollYProgress, [0, 1], [0, -270]),
          opacity: useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 0.3, 0.3, 0]),
        }}
      >
        <div className="w-16 h-16 bg-gradient-to-tr from-accent/20 to-primary/10 rounded-full backdrop-blur-sm" />
      </motion.div>

      {/* Floating sparkle elements */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="fixed z-10 pointer-events-none"
          style={{
            top: `${20 + i * 15}%`,
            left: `${10 + (i % 2) * 80}%`,
            x: useTransform(scrollYProgress, [0, 1], [0, (i % 2 ? -1 : 1) * 50]),
            y: useTransform(scrollYProgress, [0, 1], [0, -30 - i * 10]),
            opacity: useTransform(
              scrollYProgress, 
              [i * 0.1, i * 0.1 + 0.1, i * 0.1 + 0.4, i * 0.1 + 0.5], 
              [0, 0.6, 0.6, 0]
            ),
          }}
        >
          <motion.div
            animate={{
              scale: [0.8, 1.2, 0.8],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
          >
            <Sparkles className="w-3 h-3 text-primary/30" />
          </motion.div>
        </motion.div>
      ))}

      {/* Large background circles */}
      <motion.div
        className="fixed top-1/2 left-1/2 z-5 pointer-events-none"
        style={{
          x: useTransform(scrollYProgress, [0, 1], [-200, 200]),
          y: useTransform(scrollYProgress, [0, 1], [0, -300]),
          rotate: useTransform(scrollYProgress, [0, 1], [0, 180]),
          opacity: useTransform(scrollYProgress, [0.2, 0.3, 0.7, 0.8], [0, 0.15, 0.15, 0]),
        }}
      >
        <div className="w-80 h-80 border border-primary/5 rounded-full" />
      </motion.div>

      <motion.div
        className="fixed top-1/3 left-1/4 z-5 pointer-events-none"
        style={{
          x: useTransform(scrollYProgress, [0, 1], [0, 150]),
          y: useTransform(scrollYProgress, [0, 1], [0, -100]),
          rotate: useTransform(scrollYProgress, [0, 1], [0, -120]),
          opacity: useTransform(scrollYProgress, [0.4, 0.5, 0.6, 0.7], [0, 0.1, 0.1, 0]),
        }}
      >
        <div className="w-60 h-60 border border-primary/8 rounded-full" />
      </motion.div>
    </div>
  );
}