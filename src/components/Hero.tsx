import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Briefcase, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const roles = [
  "Software Consultant",
  ".NET Developer",
  "SQL Server Specialist",
  "Web Application Developer",
];

const FloatingBlob = ({ className }: { className?: string }) => (
  <div
    className={`absolute rounded-full blur-3xl opacity-20 animate-float-slow ${className}`}
  />
);

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(current.slice(0, text.length + 1));
          if (text.length === current.length) {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 40 : 80
    );
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Background blobs */}
      <FloatingBlob className="w-96 h-96 bg-neon-blue -top-20 -left-20" />
      <FloatingBlob className="w-80 h-80 bg-neon-purple top-1/2 -right-20" />
      <FloatingBlob className="w-64 h-64 bg-neon-cyan bottom-10 left-1/3" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 lg:gap-4 w-full">
          {/* Text — Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center md:text-left flex-1 max-w-2xl"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-muted-foreground text-sm md:text-base mb-2"
            >
              Hello, I'm
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold font-poppins mb-3"
            >
              <span className="gradient-text">Debasish Sahoo</span>
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="h-10 md:h-12 flex items-center justify-center md:justify-start"
            >
              <span className="text-xl md:text-2xl font-medium text-primary">
                {text}
                <span className="animate-pulse">|</span>
              </span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="text-muted-foreground mt-4 text-sm md:text-base leading-relaxed max-w-lg"
            >
              Building Scalable Software Solutions with .NET and Modern Web Technologies
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start"
            >
              <Button
                className="bg-gradient-to-r from-[hsl(var(--neon-blue))] via-[hsl(var(--neon-purple))] to-[hsl(var(--neon-cyan))] text-primary-foreground hover:opacity-90 hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--neon-blue)/0.4)] transition-all duration-300"
                size="lg"
                onClick={() => {
                  const link = document.createElement("a");
                  link.href = "/Debasish_Sahoo_Resume (1).pdf";
                  link.download = "Debasish_Sahoo_Resume.pdf";
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="glass border-primary/30 hover:border-primary hover:glow-purple hover:scale-105 transition-all duration-300"
                onClick={() =>
                  document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <Briefcase className="mr-2 h-4 w-4" />
                View Experience
              </Button>
            </motion.div>
          </motion.div>

          {/* Photo — Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative flex-shrink-0 flex items-center justify-center md:min-h-[400px]"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden glow-blue border border-primary/30"
              style={{ borderRadius: '50%' }}
            >
              <img
                src="/DSahoo.png"
                alt="Debasish Sahoo - Software Consultant"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </motion.div>
            {/* Decorative ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 rounded-full border border-dashed border-primary/20 pointer-events-none"
            />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="h-6 w-6 text-muted-foreground" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
