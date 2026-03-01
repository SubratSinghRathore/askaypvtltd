import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ClipboardList, Settings, Rocket, Eye, MessageSquare, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  { icon: ClipboardList, title: "Requirement Assessment", desc: "We understand your facility, scale, and specific needs through detailed consultation." },
  { icon: Settings, title: "Customized Workforce Planning", desc: "Our team designs a tailored plan — right people, right skills, right numbers." },
  { icon: Rocket, title: "Deployment", desc: "Trained and verified personnel are deployed to your site with proper onboarding." },
  { icon: Eye, title: "Supervision & Quality Checks", desc: "Regular inspections and quality audits ensure consistent service standards." },
  { icon: MessageSquare, title: "Client Feedback & Optimization", desc: "We iterate based on your feedback to continuously improve performance." },
];

const HowWeWorkPage = () => {
  return (
    <main>
      {/* Hero */}
      <section className="hero-bg pt-32 pb-16 sm:pt-36 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-teal-light text-sm font-semibold uppercase tracking-widest">Our Process</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-primary-foreground mt-3">How We Work</h1>
            <p className="text-primary-foreground/70 mt-4 max-w-2xl text-lg">
              A structured, transparent process that ensures quality delivery every time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container-narrow max-w-3xl">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border hidden sm:block" />

            <div className="space-y-10">
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex gap-6 items-start"
                >
                  <div className="relative z-10 w-12 h-12 rounded-full teal-gradient flex items-center justify-center flex-shrink-0">
                    <step.icon className="w-5 h-5 text-accent-foreground" />
                  </div>
                  <div className="pt-1">
                    <div className="text-xs font-semibold text-accent uppercase tracking-wider mb-1">Step {i + 1}</div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-alt section-padding">
        <div className="container-narrow text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            Let us design a customized solution for your business.
          </p>
          <Link to="/contact">
            <Button size="lg" className="teal-gradient border-0 text-accent-foreground hover:opacity-90 px-10">
              Contact Us Now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default HowWeWorkPage;
