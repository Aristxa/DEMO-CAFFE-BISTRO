import { motion } from 'motion/react';
import { MapPin, Clock, PawPrint } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { contactInfo, hours } from './data/location-data';
import { containerVariants, itemVariants } from './utils/animation-variants';

export function LocationSection() {
  return (
    <section id="location" className="py-20 relative overflow-hidden">
      {/* Location section background */}
      <div className="absolute inset-0 bg-gradient-to-bl from-secondary/25 via-background to-muted/20" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-bl from-primary/8 via-transparent to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-gradient-to-tr from-accent/12 via-transparent to-transparent rounded-full blur-2xl" />
      <div className="container mx-auto px-6 max-w-8xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20">
            Trouvez-nous
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Visit Le District
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Located in the heart of Tirana's pedestrian area, we're easily accessible and ready to welcome you 
            for an authentic French dining experience.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2 grid md:grid-cols-3 gap-6"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-card">
                  <CardContent className="p-6 text-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                      className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4"
                    >
                      <info.icon className="h-8 w-8 text-primary" />
                    </motion.div>
                    
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {info.title}
                    </h3>
                    
                    <p className="text-foreground font-medium mb-2">
                      {info.content}
                    </p>
                    
                    <p className="text-sm text-muted-foreground mb-4">
                      {info.subtitle}
                    </p>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 font-medium transition-colors"
                    >
                      <info.actionIcon className="h-4 w-4" />
                      <span>{info.action}</span>
                    </motion.button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Hours Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-1"
          >
            <Card className="h-full border-0 shadow-lg bg-card">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Opening Hours</h3>
                </div>

                <div className="space-y-4">
                  {hours.map((schedule, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className={`flex justify-between items-center py-2 px-3 rounded-lg ${
                        schedule.special 
                          ? 'bg-primary/10 border border-primary/20' 
                          : 'bg-secondary/50'
                      }`}
                    >
                      <span className={`font-medium ${
                        schedule.special ? 'text-primary' : 'text-foreground'
                      }`}>
                        {schedule.day}
                      </span>
                      <span className={`${
                        schedule.special ? 'text-primary font-bold' : 'text-muted-foreground'
                      }`}>
                        {schedule.hours}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20"
                >
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <PawPrint className="h-4 w-4 text-primary fill-current" />
                    <p className="text-sm text-primary font-semibold">
                      Pet Friendly Bistro
                    </p>
                    <PawPrint className="h-4 w-4 text-primary fill-current" />
                  </div>
                  <p className="text-xs text-muted-foreground text-center">
                    Water bowls • Dog treats • Cozy atmosphere for all
                  </p>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Google Maps Embed */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <Card className="border-0 shadow-lg overflow-hidden">
            <div className="relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.088942517851!2d19.8201025!3d41.3268264!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x135031082af4c8a9%3A0x91080523688d0e7d!2sLe%20District%20(Pedonale)!5e0!3m2!1sen!2sal!4v1735653123456!5m2!1sen!2sal"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
                title="Le District Location on Google Maps"
              />
              <motion.a
                href="https://www.google.com/maps/place/Le+District+(Pedonale)/@41.3268264,19.8201025,17z"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="absolute bottom-6 right-6 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-all duration-300 shadow-lg flex items-center space-x-2"
              >
                <MapPin className="h-4 w-4" />
                <span>Open in Google Maps</span>
              </motion.a>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}