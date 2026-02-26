import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Mail as MailIcon, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message sent!", description: "Thank you for reaching out. I'll get back to you soon." });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="absolute w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl -top-20 -right-20" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="flex items-center gap-3 mb-4 justify-center">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins gradient-text">Contact</h2>
          </div>
          <p className="text-center text-muted-foreground mb-12">
            Let's build something amazing together.
          </p>

          <div className="max-w-2xl mx-auto grid md:grid-cols-5 gap-8">
            {/* Info */}
            <div className="md:col-span-2 space-y-4">
              <div className="glass rounded-xl p-4 flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="font-medium text-foreground text-sm">Phone</p>
                  <a
                    href="tel:+916371420139"
                    className="text-muted-foreground text-sm hover:text-primary transition-colors cursor-pointer"
                  >
                    +91 6371 420 139
                  </a>
                </div>
              </div>
              <div className="glass rounded-xl p-4 flex items-start gap-3">
                <MailIcon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="font-medium text-foreground text-sm">Email</p>
                  <a
                    href="mailto:debasishsahoo2307@gmail.com"
                    className="text-muted-foreground text-sm hover:text-primary transition-colors break-all cursor-pointer"
                  >
                    debasishsahoo2307@gmail.com
                  </a>
                </div>
              </div>
              <div className="glass rounded-xl p-4 flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground text-sm">Location</p>
                  <p className="text-muted-foreground text-sm">Bhubaneswar, Odisha, India</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="md:col-span-3 space-y-4">
              <Input
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="glass border-border/50 focus:glow-blue"
              />
              <Input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="glass border-border/50 focus:glow-blue"
              />
              <Textarea
                placeholder="Your Message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                className="glass border-border/50 focus:glow-blue"
              />
              <Button
                type="submit"
                size="lg"
                className="w-full glow-blue hover:scale-[1.02] transition-transform bg-primary text-primary-foreground"
              >
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </Button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-20 text-center text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Debasish Sahoo. All rights reserved.</p>
      </div>
    </section>
  );
};

export default Contact;
