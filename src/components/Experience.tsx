import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    company: "ITPlusPoint",
    role: "Junior Software Consultant",
    period: "Sep 2024 – Present",
    location: "Bhubaneswar, Odisha",
    responsibilities: [
      "Develop and maintain .NET applications",
      "Work with SQL Server databases",
      "Optimize queries and improve performance",
      "Collaborate with team on software solutions",
    ],
  },
  {
    company: "ITPlusPoint",
    role: "Software Trainee",
    period: "Aug 2023 – Aug 2024",
    location: "Bhubaneswar, Odisha",
    responsibilities: [
      "Assisted in .NET application development",
      "Database development using SQL Server",
      "Bug fixing and testing",
    ],
  },
  {
    company: "AICTE NEAT Internship",
    role: "RPA Intern",
    period: "Mar 2022 – May 2022",
    location: "",
    responsibilities: [
      "Learned RPA fundamentals",
      "Worked on automation basics",
    ],
  },
];

const Experience = () => (
  <section id="experience" className="py-20 relative overflow-hidden">
    <div className="absolute w-72 h-72 bg-neon-blue/10 rounded-full blur-3xl top-20 right-10" />
    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="flex items-center gap-3 mb-12 justify-center">
          <h2 className="text-3xl md:text-4xl font-bold font-poppins gradient-text">Experience</h2>
        </div>

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-blue via-neon-purple to-neon-cyan" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
              className={`relative mb-10 md:w-[45%] ${
                i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
              } pl-12 md:pl-0`}
            >
              {/* Dot */}
              <div className="absolute left-2.5 md:left-auto md:right-[-8px] top-6 w-4 h-4 rounded-full bg-primary glow-blue border-2 border-background z-10
                ${i % 2 !== 0 ? 'md:left-[-8px] md:right-auto' : ''}" 
                style={i % 2 !== 0 ? { left: '-8px', right: 'auto' } : undefined}
              />

              <div className="glass rounded-2xl p-6 hover:glow-purple transition-all duration-500">
                <h3 className="font-poppins font-semibold text-foreground text-lg">{exp.role}</h3>
                <p className="text-primary font-medium text-sm mt-1">{exp.company}</p>
                <div className="flex flex-wrap gap-3 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {exp.period}
                  </span>
                  {exp.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </span>
                  )}
                </div>
                <ul className="mt-4 space-y-1.5">
                  {exp.responsibilities.map((r, j) => (
                    <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default Experience;
