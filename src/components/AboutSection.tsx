import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-3">About Me</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-8">
            Building with purpose.
          </h2>
          <p className="text-muted-foreground font-body text-lg leading-relaxed max-w-2xl">
            I'm a Computer Science undergraduate at Vignan's Institute of Engineering for Women,
            seeking a Software Development Internship. I have hands-on experience in web development,
            basic AI applications, and database-driven projects. With strong programming fundamentals
            and problem-solving skills, I'm driven by a curiosity for cybersecurity and building
            applications that make a real-world impact.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
