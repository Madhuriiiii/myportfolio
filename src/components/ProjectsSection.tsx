import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "HydroGreen",
    subtitle: "Website for Clean Earth",
    description: "Environmental awareness website promoting sustainability and clean energy solutions.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "AI Career Guidance",
    subtitle: "Career Recommendation System",
    description: "An AI-powered system that helps users discover career paths based on their skills and interests.",
    tags: ["Python", "AI"],
  },
  {
    title: "Restaurant Management",
    subtitle: "Restaurant Information Website",
    description: "A comprehensive website for restaurant management with menu display and information.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Portfolio Website",
    subtitle: "Personal Project Portfolio",
    description: "A personal portfolio showcasing projects and skills with a modern design approach.",
    tags: ["Web Development"],
  },
  {
    title: "Password Strength Checker",
    subtitle: "Security Tool",
    description: "A tool to evaluate and improve password security with real-time strength analysis.",
    tags: ["Python", "Security"],
  },
  {
    title: "Network Vulnerability Scanner",
    subtitle: "Security Basics",
    description: "A basic network vulnerability scanner for identifying potential security weaknesses.",
    tags: ["Python", "Cyber Security"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent font-body text-sm tracking-[0.2em] uppercase mb-3">Work</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12">
            Featured Projects
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-card border border-border rounded-lg p-6 hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <ExternalLink size={16} className="text-muted-foreground group-hover:text-accent transition-colors mt-1 shrink-0" />
              </div>
              <p className="text-accent/80 font-body text-xs tracking-wider uppercase mb-2">
                {project.subtitle}
              </p>
              <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-body px-2 py-1 rounded bg-secondary text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
