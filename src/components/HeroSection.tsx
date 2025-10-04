import { motion } from 'motion/react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';

export function HeroSection() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Floating background elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl float"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        />
        <motion.div
          className="absolute top-40 right-20 w-24 h-24 bg-accent/10 rounded-full blur-lg float-delayed"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        />
        <motion.div
          className="absolute bottom-32 left-1/3 w-20 h-20 bg-primary/5 rounded-full blur-md float"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, duration: 1 }}
        />
      </div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Column - Hero Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <motion.h1
              className="text-5xl lg:text-7xl font-bold leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Experience
              <br />
              <span className="holographic">Tomorrow's</span>
              <br />
              Luxury Today
            </motion.h1>
            <motion.p
              className="text-xl text-foreground/70 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Step into the future of hospitality with our revolutionary booking platform featuring holographic previews and AI-powered recommendations.
            </motion.p>
          </div>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 neon-blue">
              Explore Hotels
            </Button>
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10">
              Watch Demo
            </Button>
          </motion.div>
        </motion.div>

        {/* Right Column - Floating Search Card */}
        <motion.div
          initial={{ opacity: 0, x: 50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="relative"
        >
          <Card className="glass-strong p-8 space-y-6 float neon-blue">
            <div className="text-center">
              <h3 className="text-2xl font-semibold mb-2">Find Your Perfect Stay</h3>
              <p className="text-foreground/70">Search across 10,000+ futuristic hotels</p>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary w-5 h-5" />
                <Input
                  placeholder="Where to?"
                  className="glass pl-12 border-primary/30 focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary w-4 h-4" />
                  <Input
                    type="date"
                    placeholder="Check-in"
                    className="glass pl-10 border-primary/30 focus:border-primary"
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary w-4 h-4" />
                  <Input
                    type="date"
                    placeholder="Check-out"
                    className="glass pl-10 border-primary/30 focus:border-primary"
                  />
                </div>
              </div>

              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary w-5 h-5" />
                <Input
                  placeholder="Guests"
                  className="glass pl-12 border-primary/30 focus:border-primary"
                />
              </div>

              <Button className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 pulse-glow">
                <Search className="w-5 h-5 mr-2" />
                Search Hotels
              </Button>
            </div>
          </Card>

          {/* Floating decorative elements around the card */}
          <motion.div
            className="absolute -top-4 -right-4 w-8 h-8 bg-accent/30 rounded-full blur-sm"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute -bottom-6 -left-6 w-12 h-12 bg-primary/20 rounded-full blur-md"
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </div>

      {/* Gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background/50 to-transparent pointer-events-none" />
    </div>
  );
}