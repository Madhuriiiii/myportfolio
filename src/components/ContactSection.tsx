import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-hero text-hero-foreground">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-3">Get in Touch</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            Let's Work Together
          </h2>
          <p className="text-hero-muted font-body text-lg mb-12 max-w-lg mx-auto">
            I'm actively looking for internship opportunities. Feel free to reach out!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12"
        >
          <a href="mailto:madhuripjr@gmail.com" className="flex items-center gap-3 text-hero-muted hover:text-accent transition-colors font-body">
            <Mail size={20} />
            madhuripjr@gmail.com
          </a>
          <a href="tel:+919553405015" className="flex items-center gap-3 text-hero-muted hover:text-accent transition-colors font-body">
            <Phone size={20} />
            +91 95534 05015
          </a>
          <span className="flex items-center gap-3 text-hero-muted font-body">
            <MapPin size={20} />
            Andhra Pradesh, India
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center justify-center gap-6"
        >
          <a
            href="https://github.com/Madhuriiiii"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full border border-hero-muted/30 flex items-center justify-center text-hero-muted hover:text-accent hover:border-accent transition-all"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com/in/madhuri-pujari-941b3a339"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full border border-hero-muted/30 flex items-center justify-center text-hero-muted hover:text-accent hover:border-accent transition-all"
          >
            <Linkedin size={20} />
          </a>
        </motion.div>

        <div className="mt-20 pt-8 border-t border-hero-muted/20">
          <p className="text-hero-muted/60 font-body text-sm">
            © 2026 Pujari Madhuri. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
