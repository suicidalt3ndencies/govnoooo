import { motion } from 'motion/react';
import { Star, MapPin, Wifi, Car, Coffee, Waves } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

const featuredHotels = [
  {
    id: 1,
    name: "Quantum Skyline Resort",
    location: "Neo Tokyo, Japan",
    rating: 4.9,
    price: "$450",
    image: "https://images.unsplash.com/photo-1731336478850-6bce7235e320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwbHV4dXJ5JTIwaG90ZWx8ZW58MXx8fHwxNzU5NTc4Njk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    amenities: [
      { icon: Wifi, name: "Quantum WiFi" },
      { icon: Car, name: "Hover Parking" },
      { icon: Coffee, name: "AI Concierge" },
      { icon: Waves, name: "Infinity Pool" }
    ],
    tag: "Most Popular"
  },
  {
    id: 2,
    name: "Holographic Heights",
    location: "New Singapore",
    rating: 4.8,
    price: "$380",
    image: "https://images.unsplash.com/photo-1509647924673-bbb53e22eeb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3RlbCUyMHJvb20lMjBsdXh1cnl8ZW58MXx8fHwxNzU5NDg1MzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    amenities: [
      { icon: Wifi, name: "5G Network" },
      { icon: Car, name: "Valet Service" },
      { icon: Coffee, name: "Smart Room" },
      { icon: Waves, name: "Spa & Wellness" }
    ],
    tag: "Luxury"
  },
  {
    id: 3,
    name: "Neon Paradise",
    location: "Cyber City, Korea",
    rating: 4.7,
    price: "$320",
    image: "https://images.unsplash.com/photo-1735494630929-d82e8f7d1977?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHBvb2wlMjBuaWdodHxlbnwxfHx8fDE3NTk1NjExNDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    amenities: [
      { icon: Wifi, name: "Ultra WiFi" },
      { icon: Car, name: "EV Charging" },
      { icon: Coffee, name: "24/7 Service" },
      { icon: Waves, name: "Rooftop Pool" }
    ],
    tag: "Best Value"
  }
];

export function FeaturedHotels() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-10 right-10 w-40 h-40 bg-accent/5 rounded-full blur-2xl"
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-32 h-32 bg-primary/5 rounded-full blur-xl"
          animate={{ x: [0, -40, 0], y: [0, 40, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="holographic">Destinations</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Discover our handpicked selection of futuristic hotels that redefine luxury and innovation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredHotels.map((hotel, index) => (
            <motion.div
              key={hotel.id}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10, 
                rotateX: 5,
                transition: { duration: 0.3 }
              }}
              className="group"
            >
              <Card className="glass overflow-hidden border-primary/20 hover:border-primary/40 transition-all duration-300 neon-blue hover:neon-blue">
                <div className="relative">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  
                  {/* Floating tag */}
                  <motion.div
                    className="absolute top-4 left-4"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Badge className="bg-gradient-to-r from-accent to-primary text-white border-0 neon-pink">
                      {hotel.tag}
                    </Badge>
                  </motion.div>

                  {/* Rating */}
                  <div className="absolute top-4 right-4 glass-strong rounded-full px-3 py-1 flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{hotel.rating}</span>
                  </div>

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>

                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                      {hotel.name}
                    </h3>
                    <div className="flex items-center text-foreground/70">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="text-sm">{hotel.location}</span>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="grid grid-cols-2 gap-2">
                    {hotel.amenities.map((amenity, i) => (
                      <motion.div
                        key={i}
                        className="flex items-center space-x-2 text-sm text-foreground/70"
                        whileHover={{ x: 5, color: "rgb(0, 212, 255)" }}
                        transition={{ duration: 0.2 }}
                      >
                        <amenity.icon className="w-4 h-4" />
                        <span>{amenity.name}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-primary/20">
                    <div>
                      <span className="text-2xl font-bold text-primary">{hotel.price}</span>
                      <span className="text-foreground/70">/night</span>
                    </div>
                    <Button 
                      size="sm" 
                      className="bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80"
                    >
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button 
            size="lg" 
            variant="outline" 
            className="border-primary text-primary hover:bg-primary/10 hover:border-primary/80"
          >
            View All Hotels
          </Button>
        </motion.div>
      </div>
    </section>
  );
}