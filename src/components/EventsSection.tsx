import { motion } from 'motion/react';
import { Calendar, Music, Users, Sparkles } from 'lucide-react';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import eventVideo1 from '../assets/event-video-1.mov';
import eventVideo2 from '../assets/event-video-2.mp4';
import eventVideo3 from '../assets/event-video-3.mp4';

export function EventsSection() {
  const events = [
    {
      id: 1,
      title: "Live Jazz Nights",
      description: "Every Friday evening with local artists",
      time: "Fridays, 8:00 PM - 11:00 PM",
      icon: Music,
      videoSrc: eventVideo1,
    },
    {
      id: 2,
      title: "Wine Tasting Events",
      description: "Curated selection of French wines",
      time: "Saturdays, 6:00 PM - 9:00 PM",
      icon: Sparkles,
      videoSrc: eventVideo2,
    },
    {
      id: 3,
      title: "Cooking Masterclass",
      description: "Learn French pastry techniques",
      time: "Sundays, 3:00 PM - 5:00 PM",
      icon: Users,
      videoSrc: eventVideo3,
    },
  ];

  return (
    <section id="events" className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/30 via-background to-orange-50/20" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-bl from-primary/10 via-transparent to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-gradient-to-tr from-accent/15 via-transparent to-transparent rounded-full blur-2xl" />
      
      <div className="container mx-auto px-6 max-w-8xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Calendar className="w-3 h-3 mr-1" />
            Upcoming Events
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Experience Le District
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join us for exclusive events, live entertainment, and culinary experiences 
            that celebrate the art of French cuisine and culture.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group">
                <div className="h-36 relative bg-gradient-to-br from-secondary via-muted to-accent">
                  {event.videoSrc ? (
                    <video
                      src={event.videoSrc}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={{ 
                          scale: [1, 1.1, 1],
                          rotate: [0, 5, -5, 0]
                        }}
                        transition={{ 
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <event.icon className="h-16 w-16 text-primary/30" />
                      </motion.div>
                    </div>
                  )}
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <event.icon className="h-5 w-5 text-primary" />
                    </div>
                    <Badge variant="secondary" className="bg-primary/10 text-primary border-0 text-xs">
                      Weekly
                    </Badge>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {event.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-3">
                    {event.description}
                  </p>
                  
                  <div className="flex items-center text-xs text-primary mb-3">
                    <Calendar className="h-3 w-3 mr-1" />
                    <span className="font-medium">{event.time}</span>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-primary text-primary-foreground py-2 rounded-full font-medium text-sm hover:bg-primary/90 transition-all duration-300"
                  >
                    Reserve Your Spot
                  </motion.button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Want to host your private event at Le District?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-secondary text-secondary-foreground px-8 py-4 rounded-full font-medium hover:bg-secondary/90 transition-all duration-300 shadow-lg"
          >
            Inquire About Private Events
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}