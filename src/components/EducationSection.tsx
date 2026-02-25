import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "B.Tech – Computer Science Engineering",
    institution: "Vignan's Institute of Engineering for Women",
    year: "2023 – 2027",
    score: "CGPA: 8.54",
  },
  {
    degree: "Class XII (Intermediate)",
    institution: "Sri Gurukula Vidyalayam",
    year: "2021 – 2023",
    score: "97.17%",
  },
  {
    degree: "Class X",
    institution: "Sri Gurukula Vidyalayam",
    year: "2021",
    score: "97.7%",
  },
];

const certifications = [
  "NPTEL: Python for Data Science",
  "NPTEL: Software Engineering",
  "Flutter Internship – Datavalley",
  "Web Development (Online Certifications)",
];

const EducationSection = () => {
  return (
    <section id="education" className="section-padding bg-section-alt">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-3">Background</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12">
            Education & Certifications
          </h2>
        </motion.div>

        <div className="space-y-6 mb-16">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-4 items-start"
            >
              <div className="mt-1 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <GraduationCap size={18} className="text-accent" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">{edu.degree}</h3>
                <p className="text-muted-foreground font-body text-sm">{edu.institution}</p>
                <div className="flex gap-3 mt-1 text-sm font-body">
                  <span className="text-muted-foreground">{edu.year}</span>
                  <span className="text-accent font-medium">{edu.score}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="font-display text-2xl font-bold text-foreground mb-6">Certifications</h3>
          <div className="flex flex-wrap gap-3">
            {certifications.map((cert) => (
              <span
                key={cert}
                className="px-4 py-2 rounded-full text-sm font-body bg-card border border-border text-foreground"
              >
                {cert}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
