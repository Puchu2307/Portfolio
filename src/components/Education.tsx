import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    degree: "Master of Computer Application",
    institution: "GIET, Bhubaneswar",
    period: "2021 – 2023",
    grade: "A",
  },
  {
    degree: "Bachelor of Science (Computer Science)",
    institution: "North Orissa University",
    period: "2018 – 2021",
    grade: "A",
  },
];

const Education = () => (
  <section id="education" className="py-20 relative overflow-hidden">
    <div className="absolute w-72 h-72 bg-neon-blue/10 rounded-full blur-3xl -bottom-10 left-10" />
    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="flex items-center gap-3 mb-12 justify-center">
          <h2 className="text-3xl md:text-4xl font-bold font-poppins gradient-text">Education</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-6 hover:glow-purple transition-all duration-500"
            >
              <GraduationCap className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-poppins font-semibold text-foreground text-lg">{edu.degree}</h3>
              <p className="text-muted-foreground text-sm mt-1">{edu.institution}</p>
              <p className="text-muted-foreground text-xs mt-1">{edu.period}</p>
              <div className="flex items-center gap-1 mt-3 text-sm">
                <Award className="h-4 w-4 text-neon-cyan" />
                <span className="text-foreground font-medium">Grade: {edu.grade}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default Education;
