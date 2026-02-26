import { motion } from "framer-motion";

const About = () => (
  <section id="about" className="py-20 relative overflow-hidden">
    <div className="absolute w-72 h-72 bg-neon-purple/10 rounded-full blur-3xl -top-20 right-0" />
    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="flex items-center gap-3 mb-8 justify-center">
          <h2 className="text-3xl md:text-4xl font-bold font-poppins gradient-text">About Me</h2>
        </div>
        <div className="max-w-3xl mx-auto glass rounded-2xl p-8 md:p-10 hover:glow-blue transition-all duration-500">
          <p className="text-muted-foreground leading-relaxed mb-4">
            I am a Software Consultant currently working at ITPlusPoint, specializing in Microsoft SQL Server, C#, .NET development, and web technologies. I focus on building reliable, scalable, and efficient software solutions that solve real-world business problems.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            I completed my Master's degree in Computer Application from GIET, Bhubaneswar, and hold a Bachelor's degree in Computer Science from North Orissa University. My academic foundation combined with real-world development experience helps me deliver high-quality software solutions.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            I am passionate about problem solving, clean code practices, and continuous learning in modern software technologies.
          </p>
        </div>
      </motion.div>
    </div>
  </section>
);

export default About;
