import { motion } from "framer-motion";
import { Rocket, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const highlights = [
  "Developed and enhanced modules for SocietyLife, Appliance Management System, EduTech, CodeZenX, and UC360 Solutions.",
  "Built and integrated REST APIs for workflow automation and secure data exchange.",
  "Improved database performance through query optimization and stored procedure enhancements.",
  "Implemented responsive UI using ASP.NET MVC, JavaScript, jQuery, and Bootstrap.",
  "Contributed to platforms like Mycrop.Capital, Blocks.Investments, and Idea2Scale.Online to improve scalability and user engagement.",
];

const techStack = [
  ".NET", "ASP.NET MVC", "C#", "SQL Server",
  "JavaScript", "jQuery", "Bootstrap", "REST APIs",
  "AI Tools", "Prompt Engineering", "Machine Learning",
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="absolute w-64 h-64 bg-neon-purple/10 rounded-full blur-3xl bottom-10 right-10" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="flex items-center gap-3 mb-12 justify-center">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins gradient-text">Projects & Contributions</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="neon-border glass rounded-2xl p-8"
            >
              <h3 className="font-poppins font-bold text-lg text-foreground mb-4">Key Contributions</h3>
              <ul className="space-y-3">
                {highlights.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    viewport={{ once: true }}
                    className="text-sm text-muted-foreground flex items-start gap-3"
                  >
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-neon-cyan flex-shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="neon-border glass rounded-2xl p-8"
            >
              <h3 className="font-poppins font-bold text-lg text-foreground mb-4">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map((t) => (
                  <Badge key={t} variant="secondary" className="bg-primary/10 text-primary border-primary/20 text-xs">
                    {t}
                  </Badge>
                ))}
              </div>
            </motion.div>

            {/* Award */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="neon-border glass rounded-2xl p-6 flex items-center gap-4"
            >
              <div className="p-3 rounded-full bg-accent/10">
                <Award className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h4 className="font-poppins font-semibold text-foreground text-sm">Best Supportive Employee</h4>
                <p className="text-xs text-muted-foreground">Awarded for proactive teamwork and solution-oriented contributions.</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
