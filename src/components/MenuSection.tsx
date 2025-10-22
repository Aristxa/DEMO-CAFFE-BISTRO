import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { menuItems } from './data/menu-data';
import { containerVariants, menuItemVariants } from './utils/animation-variants';

export function MenuSection() {
  return (
    <section id="menu" className="py-20 relative overflow-hidden">
      {/* Modern section background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-background to-accent/10" />
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute bottom-0 right-0 w-2/3 h-64 bg-gradient-to-tl from-primary/3 via-transparent to-transparent rounded-full blur-3xl" />
      <div className="container mx-auto px-6 max-w-8xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20">
            Nos Spécialités
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Featured Menu
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully crafted selection of French pastries, artisan breads, 
            and premium coffee blends, made with the finest ingredients.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              variants={menuItemVariants}
              whileHover={{ 
                y: -8, 
                rotateY: 5,
                transition: { duration: 0.3 } 
              }}
              whileInView={{
                scale: [0.9, 1.05, 1],
                transition: { 
                  duration: 0.8,
                  ease: "easeOut",
                  delay: index * 0.1
                }
              }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-card">
                <div className="relative">
                  <div className="aspect-[4/3] overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </div>
                  
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="absolute top-4 left-4"
                  >
                    <Badge className="bg-primary text-primary-foreground shadow-lg">
                      {item.badge}
                    </Badge>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="absolute top-4 right-4"
                  >
                    <div className="bg-card/95 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-sm text-muted-foreground">{item.category}</span>
                    </div>
                  </motion.div>
                </div>

                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-lg font-bold text-primary">{item.price}</span>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-4 w-full bg-primary/5 hover:bg-primary text-primary hover:text-primary-foreground py-3 rounded-lg font-medium transition-all duration-300 border border-primary/20 hover:border-primary"
                  >
                    Add to Order
                  </motion.button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            View Full Menu
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}