import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import { socialLinks, quickLinks, services } from './data/footer-data';
import logo from 'figma:asset/ef55491169fa58e085fc1219736bac9a23de2b4a.png';

const footerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const footerItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6 max-w-8xl">
        <motion.div
          variants={footerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-4 md:grid-cols-2 gap-8"
        >
          {/* Brand Section */}
          <motion.div variants={footerItemVariants} className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src={logo} 
                alt="Le District - Bakery, Caffé & Bistro" 
                className="h-12 w-auto object-contain"
              />
              <span className="text-2xl font-bold">LeDistrict</span>
            </div>
            
            <p className="text-background/70 mb-6 leading-relaxed">
              Bringing the authentic taste of Paris to Tirana. 
              Experience French culinary excellence every day.
            </p>

            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="inline-flex items-center justify-center w-10 h-10 bg-primary/20 rounded-full hover:bg-primary transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={footerItemVariants} className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-6 text-primary">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors duration-300 cursor-pointer"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={footerItemVariants} className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-6 text-primary">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                  className="text-background/70"
                >
                  {service}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={footerItemVariants} className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-6 text-primary">Get in Touch</h3>
            <div className="space-y-4">
              <motion.div
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
                className="flex items-start space-x-3"
              >
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-background/70">Rruga Pedonale</p>
                  <p className="text-background/70">Tirana, Albania</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
                className="flex items-center space-x-3"
              >
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <p className="text-background/70">+355 69 123 4567</p>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
                className="flex items-center space-x-3"
              >
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <p className="text-background/70">info@ledistrict.al</p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-6 p-4 bg-primary/10 rounded-lg"
            >
              <p className="text-sm text-primary font-medium">Daily Hours</p>
              <p className="text-sm text-background/70">07:00 - 23:50</p>
              <p className="text-sm text-primary">Happy Hours: 18:00 - 20:00</p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="border-t border-background/20 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-background/70 text-base font-medium">
              © 2024 Le District. All rights reserved.
            </p>
            
            <motion.a
              href="https://github.com/Aristxa"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 text-base text-background/70 font-medium hover:text-primary transition-colors cursor-pointer"
            >
              <span>Made with</span>
              <Heart className="h-5 w-5 text-primary fill-current" />
              <span>by A GJ</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}