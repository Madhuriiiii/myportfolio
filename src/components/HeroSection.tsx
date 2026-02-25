import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-hero/80 via-hero/60 to-hero" />

      <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-accent font-body text-sm tracking-[0.3em] uppercase mb-6"
        >
          Software Development · Web Developer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-hero-foreground mb-6 leading-tight"
        >
          Pujari{" "}
          <span className="text-gradient italic">Madhuri</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-hero-muted font-body text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Computer Science undergraduate passionate about building real-world applications,
          web development, and cybersecurity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-4 text-hero-muted font-body text-sm"
        >
          <a href="mailto:madhuripjr@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors">
            <Mail size={16} /> madhuripjr@gmail.com
          </a>
          <span className="hidden md:inline text-hero-muted/40">|</span>
          <a href="tel:+919553405015" className="flex items-center gap-2 hover:text-accent transition-colors">
            <Phone size={16} /> +91 95534 05015
          </a>
          <span className="hidden md:inline text-hero-muted/40">|</span>
          <span className="flex items-center gap-2">
            <MapPin size={16} /> Andhra Pradesh, India
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex items-center justify-center gap-5 mt-8"
        >
          <a
            href="https://github.com/Madhuriiiii"
            target="_blank"
            rel="noopener noreferrer"
            className="text-hero-muted hover:text-accent transition-colors"
          >
            <Github size={22} />
          </a>
          <a
            href="https://linkedin.com/in/madhuri-pujari-941b3a339"
            target="_blank"
            rel="noopener noreferrer"
            className="text-hero-muted hover:text-accent transition-colors"
          >
            <Linkedin size={22} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-5 h-8 rounded-full border-2 border-hero-muted/40 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-2 rounded-full bg-accent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
