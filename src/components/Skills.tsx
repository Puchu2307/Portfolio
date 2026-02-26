import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Database, Globe, Wrench, Brain } from "lucide-react";

const skillCategories = [
  {
    title: "Programming & Frameworks",
    icon: Code,
    skills: [
      { name: "C#", level: 85 },
      { name: ".NET", level: 80 },
      { name: "Web Application Dev", level: 75 },
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: [
      { name: "Microsoft SQL Server", level: 85 },
      { name: "SQL Query Optimization", level: 80 },
    ],
  },
  {
    title: "Frontend",
    icon: Globe,
    skills: [
      { name: "jQuery", level: 70 },
      { name: "JavaScript", level: 75 },
      { name: "HTML & CSS", level: 80 },
    ],
  },
  {
    title: "AI & Emerging Tech",
    icon: Brain,
    skills: [
      { name: "Prompt Engineering", level: 70 },
      { name: "AI Tools & Integration", level: 65 },
      { name: "Machine Learning Basics", level: 55 },
    ],
  },
  {
    title: "Tools & Concepts",
    icon: Wrench,
    skills: [
      { name: "SDLC", level: 80 },
      { name: "Debugging & Problem Solving", level: 85 },
      { name: "Database Design", level: 75 },
    ],
  },
];

const SkillBar = ({ name, level, delay }: { name: string; level: number; delay: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-foreground font-medium">{name}</span>
        <span className="text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-secondary overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: delay * 0.1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

const Skills = () => (
  <section id="skills" className="py-20 relative">
    <div className="absolute w-80 h-80 bg-neon-cyan/10 rounded-full blur-3xl bottom-0 left-0" />
    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="flex items-center gap-3 mb-12 justify-center">
          <h2 className="text-3xl md:text-4xl font-bold font-poppins gradient-text">Skills</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-6 hover:glow-purple transition-all duration-500 group"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <cat.icon className="h-5 w-5" />
                </div>
                <h3 className="font-poppins font-semibold text-foreground">{cat.title}</h3>
              </div>
              {cat.skills.map((skill, j) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 3 + j} />
              ))}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default Skills;
