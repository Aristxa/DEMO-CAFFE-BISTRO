import { motion } from 'motion/react';
import { PawPrint, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';
import { aboutStats, aboutContent } from './data/about-data';
import { containerVariants, itemVariants, floatingVariants } from './utils/animation-variants';
import leDistrictInterior from 'figma:asset/075112e9583477ab8cfbecb315d14e66d402e541.png';

export function AboutSection() {
  return (
    <section id="about" className="py-20 overflow-hidden relative">
      {/* LeDistrict interior background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${leDistrictInterior})`,
        }}
      />
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/95" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-transparent to-background/90" />
      
      {/* Additional design elements */}
      <div className="absolute top-1/4 left-0 w-1/2 h-96 bg-gradient-to-r from-primary/8 via-transparent to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-1/3 h-80 bg-gradient-to-l from-accent/12 via-transparent to-transparent rounded-full blur-2xl" />
      <div className="container mx-auto px-6 max-w-8xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Section - Responsive Grid */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
              {/* First Image (was second) */}
              <motion.div
                variants={floatingVariants}
                animate="animate"
                className="relative"
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border-2 border-primary/20">
                  <img
                    src={leDistrictInterior}
                    alt="LeDistrict Bakery, Caffe & Bistro interior"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </motion.div>

              {/* Second Image (was first) */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="relative"
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border-2 border-primary/20">
                  <img
                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80"
                    alt="LeDistrict modern bakery counter"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </motion.div>
            </div>

            {/* Floating Elements - Responsive positioning */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="absolute -top-3 -right-3 sm:-top-6 sm:-right-6 bg-card/95 backdrop-blur-sm p-3 sm:p-6 rounded-2xl shadow-xl border border-primary/20 z-10"
            >
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-primary">2020</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Est.</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
              className="absolute -bottom-3 -left-3 sm:-bottom-6 sm:-left-6 bg-primary/95 backdrop-blur-sm text-primary-foreground p-3 sm:p-6 rounded-2xl shadow-xl z-10"
            >
              <div className="text-center">
                <Heart className="h-5 w-5 sm:h-6 sm:w-6 mx-auto mb-1 sm:mb-2 fill-current" />
                <div className="text-xs sm:text-sm font-medium">Made with Love</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9, type: "spring", stiffness: 200 }}
              className="absolute top-1/2 -right-2 sm:-right-4 bg-accent/95 backdrop-blur-sm text-accent-foreground p-3 sm:p-4 rounded-2xl shadow-xl border border-primary/30 z-10 hidden sm:block"
            >
              <div className="text-center">
                <PawPrint className="h-4 w-4 sm:h-5 sm:w-5 mx-auto mb-1 fill-current text-primary" />
                <div className="text-xs font-medium">Pets Welcome</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.div variants={itemVariants}>
              <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20">
                {aboutContent.badge}
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                {aboutContent.title}
              </h2>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-lg text-muted-foreground leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* Stats Grid - Responsive */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 gap-4 sm:gap-6 mt-8 sm:mt-12"
            >
              {aboutStats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-3 sm:p-4 rounded-xl bg-secondary/50 border border-border hover:shadow-lg transition-all duration-300"
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full mb-2 sm:mb-3">
                    <stat.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-primary mb-1">{stat.number}</div>
                  <div className="text-sm sm:text-base font-medium text-foreground mb-1">{stat.label}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">{stat.description}</div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="pt-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Learn More About Us
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}