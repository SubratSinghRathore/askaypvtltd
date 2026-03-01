import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, HardHat, Briefcase, ClipboardCheck, ShieldCheck, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const offerings = [
  { icon: Users, title: "Skilled Workforce Supply", desc: "Trained professionals for specialized roles across industries." },
  { icon: HardHat, title: "Unskilled Labor Supply", desc: "Reliable manual workforce for construction, logistics & more." },
  { icon: Briefcase, title: "Housekeeping Staff", desc: "Dedicated housekeeping teams for offices, hotels & hospitals." },
  { icon: HardHat, title: "Industrial Workers", desc: "Factory-ready workers with safety training and compliance." },
  { icon: Briefcase, title: "Office Support Staff", desc: "Administrative, reception & facility management personnel." },
  { icon: ClipboardCheck, title: "Customized Deployment", desc: "Tailored workforce plans based on your specific needs." },
];

const compliance = [
  { icon: ShieldCheck, label: "ESI Registered", desc: "Full compliance with Employee State Insurance regulations" },
  { icon: ShieldCheck, label: "PF Registered", desc: "Provident Fund coverage for all deployed staff" },
  { icon: ShieldCheck, label: "GST Registered", desc: "GSTIN: 09AAYCA4586E1Z1" },
  { icon: ShieldCheck, label: "CIN Registered", desc: "CIN: U96908UP2023PTC179441" },
];

const ManpowerPage = () => {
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
            <span className="text-teal-light text-sm font-semibold uppercase tracking-widest">Core Strength</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-primary-foreground mt-3">
              Manpower Supply Solutions
            </h1>
            <p className="text-primary-foreground/70 mt-4 max-w-2xl text-lg">
              Your trusted HR outsourcing partner — fully compliant, reliable, and scalable workforce deployment across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Offerings */}
      <section className="section-padding">
        <div className="container-narrow">
          <SectionHeading
            label="Our Offerings"
            title="End-to-End Workforce Solutions"
            description="We provide skilled and unskilled manpower across all industries with full regulatory compliance."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {offerings.map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-card rounded-xl p-6 card-shadow hover-lift border border-border"
              >
                <div className="w-12 h-12 rounded-lg teal-gradient flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="hero-bg section-padding">
        <div className="container-narrow">
          <SectionHeading
            label="Compliance & Trust"
            title="Fully Registered & Compliant Partner"
            description="We operate with complete transparency, ensuring all legal and regulatory compliance."
            light
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {compliance.map((item, i) => (
              <motion.div
                key={item.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="rounded-xl p-6 text-center bg-primary-foreground/5 border border-primary-foreground/10"
              >
                <item.icon className="w-8 h-8 text-teal mx-auto mb-3" />
                <div className="text-sm font-semibold text-primary-foreground">{item.label}</div>
                <div className="text-xs text-primary-foreground/60 mt-1">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-secondary rounded-2xl p-10 sm:p-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Need Workforce Support?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Let us handle your staffing needs so you can focus on your core business.
            </p>
            <Link to="/contact">
              <Button size="lg" className="teal-gradient border-0 text-accent-foreground hover:opacity-90 px-10">
                Get in Touch
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default ManpowerPage;
