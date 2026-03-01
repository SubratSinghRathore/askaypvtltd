import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Factory, Hospital, Users, ShieldCheck, Star, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";

const stats = [
  { value: "500+", label: "Deployed Workers" },
  { value: "50+", label: "Corporate Clients" },
  { value: "10+", label: "Cities Served" },
  { value: "2023", label: "Established" },
];

const clients = [
  { name: "ICICI Bank", logo: "/ICICI_Bank_Logo.svg" },
  { name: "HDFC Bank", logo: "/HDFC_Bank_Logo.svg" },
  { name: "Axis Bank", logo: "/Axis_Bank_logo.svg" },
  { name: "IndusInd Bank", logo: "/indusland_logo.jpg" },
  { name: "Tata Motors", logo: "/Tata_logo.svg" },
  { name: "Kia Motors", logo: "/Kia-logo.png" },
  { name: "Toyota Motors", logo: "/toyota.webp" },
  { name: "Adani Group", logo: "/adani.jpg" },
  { name: "RSPL Ltd.", logo: "/rspl-limited.webp" },
  { name: "Gail India Ltd.", logo: "/gail_logo.webp" },
];

const services = [
  { icon: Building2, title: "Corporate Cleaning", desc: "Office housekeeping, daily maintenance & sanitization" },
  { icon: Factory, title: "Industrial Cleaning", desc: "Factory floors, machinery areas & deep cleaning" },
  { icon: Hospital, title: "Hospital Cleaning", desc: "Hygiene compliance, sanitization & infection control" },
  { icon: Users, title: "Manpower Supply", desc: "Skilled & unskilled workforce deployment" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const Index = () => {
  return (
    <main>
      {/* Hero */}
      <section className="hero-bg relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(175_83%_32%/0.15),transparent_60%)]" />
        <div className="container-narrow relative z-10 section-padding pt-32 sm:pt-36">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-teal/20 text-teal-light mb-6">
                Trusted Since 2023
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight"
            >
              Reliable Cleaning &{" "}
              <span className="text-gradient">Manpower Solutions</span>{" "}
              for Modern Businesses
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-primary-foreground/70 max-w-xl leading-relaxed"
            >
              Professional Hygiene. Skilled Workforce. Trusted Partnership.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link to="/contact">
                <Button size="lg" className="teal-gradient border-0 text-accent-foreground hover:opacity-90 px-8">
                  Request a Quote
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground bg-primary-foreground/10">
                  Contact Us
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative -mt-16 z-20 px-4 sm:px-6 lg:px-8">
        <div className="container-narrow">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-card rounded-xl p-6 text-center card-elevated"
              >
                <div className="text-3xl sm:text-4xl font-bold text-accent">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                label="About Us"
                title="Your Trusted Hygiene & Workforce Partner"
                center={false}
              />
              <p className="text-muted-foreground leading-relaxed mb-6">
                Askay Hygiene Care (India) Pvt. Ltd. was established in April 2023 and has rapidly grown to become a trusted name in professional cleaning services and manpower supply across India.
              </p>
              <ul className="space-y-3">
                {["Professional cleaning services", "Corporate housekeeping", "Industrial hygiene solutions", "Skilled & unskilled manpower supply", "Committed to excellence & reliability"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/services" className="inline-block mt-8">
                <Button className="teal-gradient border-0 text-accent-foreground hover:opacity-90">
                  Explore Services
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-secondary rounded-2xl p-8 sm:p-10"
            >
              <div className="space-y-8">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-5 h-5 text-accent" />
                    <h3 className="font-semibold text-lg">Our Mission</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    To deliver reliable, hygienic environments and dependable manpower solutions with professionalism and integrity.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-5 h-5 text-accent" />
                    <h3 className="font-semibold text-lg">Our Vision</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    To become India's most trusted cleaning and manpower outsourcing company.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-alt section-padding">
        <div className="container-narrow">
          <SectionHeading
            label="What We Do"
            title="Comprehensive Facility Solutions"
            description="From corporate offices to industrial plants, we deliver end-to-end cleaning and workforce solutions."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-card rounded-xl p-6 hover-lift card-shadow"
              >
                <div className="w-12 h-12 rounded-lg teal-gradient flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services">
              <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                View All Services
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Clients - Infinite Scroll */}
      <section className="section-padding overflow-hidden">
        <div className="container-narrow">
          <SectionHeading
            label="Our Clients"
            title="Trusted by Leading Organizations"
            description="We are proud to serve some of India's most respected companies."
          />
        </div>
        <div className="relative w-full">
          {/* <div className="absolute left- top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" /> */}
          <div className="flex animate-marquee gap-12 w-max">
            {[...clients, ...clients].map((client, i) => (
              <div
                key={`${client.name}-${i}`}
                className="flex items-center justify-center bg-card rounded-xl px-8 py-5 card-shadow min-w-[180px] h-24"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className="max-h-12 max-w-[140px] object-contain transition-all duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registrations / Trust */}
      <section className="hero-bg section-padding">
        <div className="container-narrow">
          <SectionHeading
            label="Compliance"
            title="Fully Registered & Compliant"
            description="We operate with complete transparency and regulatory compliance."
            light
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "CIN", value: "U96908UP2023PTC179441" },
              { label: "GSTIN", value: "09AAYCA4586E1Z1" },
              { label: "ESI", value: "Registered" },
              { label: "PF", value: "Registered" },
            ].map((reg, i) => (
              <motion.div
                key={reg.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="rounded-xl p-6 text-center bg-primary-foreground/5 border border-primary-foreground/10"
              >
                <ShieldCheck className="w-8 h-8 text-teal mx-auto mb-3" />
                <div className="text-sm font-semibold text-primary-foreground">{reg.label}</div>
                <div className="text-xs text-primary-foreground/60 mt-1 break-all">{reg.value}</div>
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
            transition={{ duration: 0.5 }}
            className="bg-secondary rounded-2xl p-10 sm:p-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Ready to Partner with Us?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Get a customized cleaning or manpower solution tailored to your business needs.
            </p>
            <Link to="/contact">
              <Button size="lg" className="teal-gradient border-0 text-accent-foreground hover:opacity-90 px-10">
                Get Started Today
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Index;
