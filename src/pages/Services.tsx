import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Building2, Factory, Hospital, Home, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const services = [
  {
    icon: Building2,
    title: "Corporate Cleaning",
    slug: "corporate-cleaning",
    items: ["Office housekeeping", "Daily maintenance cleaning", "Sanitization services", "Washroom hygiene management", "Carpet & upholstery cleaning"],
  },
  {
    icon: Factory,
    title: "Industrial Cleaning",
    slug: "industrial-cleaning",
    items: ["Factory floor cleaning", "Machinery area cleaning", "Deep cleaning services", "Waste management", "Post-construction cleanup"],
  },
  {
    icon: Hospital,
    title: "Hospital & Institutional Cleaning",
    slug: "hospital-cleaning",
    items: ["Hygiene compliance", "Sanitization protocols", "Infection control cleaning", "OT & ward cleaning", "Bio-medical waste handling"],
  },
  {
    icon: Home,
    title: "Residential & Commercial Cleaning",
    slug: "residential-cleaning",
    items: ["Apartment cleaning", "Mall & showroom cleaning", "Event cleaning services", "Move-in/move-out cleaning", "Regular maintenance"],
  },
];

const ServicesPage = () => {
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
            <span className="text-teal-light text-sm font-semibold uppercase tracking-widest">Our Services</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-primary-foreground mt-3">
              Professional Cleaning Solutions
            </h1>
            <p className="text-primary-foreground/70 mt-4 max-w-2xl text-lg">
              Comprehensive cleaning services tailored for every industry — from corporate offices to hospitals and industrial facilities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <Link key={service.title} to={`/contact?service=${service.slug}`}>
                <motion.div
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="bg-card rounded-xl p-8 card-shadow hover-lift border border-border cursor-pointer group"
                >
                  <div className="w-14 h-14 rounded-lg teal-gradient flex items-center justify-center mb-5">
                    <service.icon className="w-7 h-7 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-accent transition-colors">{service.title}</h3>
                  <ul className="space-y-2">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center gap-2 text-sm font-medium text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                    Get a Quote <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-alt section-padding">
        <div className="container-narrow text-center">
          <SectionHeading
            title="Need a Custom Cleaning Solution?"
            description="We create tailored cleaning plans that fit your facility and budget."
          />
          <Link to="/contact">
            <Button size="lg" className="teal-gradient border-0 text-accent-foreground hover:opacity-90 px-10">
              Request a Quote
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
