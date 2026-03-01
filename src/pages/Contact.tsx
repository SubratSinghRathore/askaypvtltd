import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  company: z.string().trim().max(100).optional(),
  phone: z.string().trim().min(10, "Valid phone number required").max(15),
  service: z.string().trim().min(1, "Please select a service"),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

type ContactForm = z.infer<typeof contactSchema>;

const ContactPage = () => {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({});
  const [form, setForm] = useState<ContactForm>({
    name: "",
    company: "",
    phone: "",
    service: searchParams.get("service") || "",
    message: "",
  });

  useEffect(() => {
    const svc = searchParams.get("service");
    if (svc) setForm((prev) => ({ ...prev, service: svc }));
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ContactForm, string>> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof ContactForm;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("access_key", "b36d87c4-50d7-4c57-8b92-b2d4e4b0c3b6");
      formData.append("name", form.name);
      formData.append("company", form.company || "");
      formData.append("phone", form.phone);
      formData.append("service", form.service);
      formData.append("message", form.message);
      formData.append(
        "subject",
        "New Contact Form Submission - Askay Hygiene Care"
      );

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);

        setForm({ // ✅ ADDED: reset form after successful submission
          name: "",
          company: "",
          phone: "",
          service: "",
          message: "",
        });

        toast({
          title: "Message Sent!",
          description: "We'll get back to you within 24 hours.",
        });
      } else {
        toast({
          title: "Submission Failed",
          description: "Please try again later.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Network Error",
        description: "Please check your connection.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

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
            <span className="text-teal-light text-sm font-semibold uppercase tracking-widest">Get in Touch</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-primary-foreground mt-3">Contact Us</h1>
            <p className="text-primary-foreground/70 mt-4 max-w-2xl text-lg">
              We'd love to hear from you. Reach out for a quote or to learn more about our services.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-4">Contact Information</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg teal-gradient flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">Phone</div>
                      <a href="tel:+918416886573" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                        +91 84168 86573
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg teal-gradient flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">Email</div>
                      <a href="mailto:hygienecareindia@yahoo.com" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                        hygienecareindia@yahoo.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg teal-gradient flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">Address</div>
                      <p className="text-sm text-muted-foreground">
                        116/117, Naubasta, Yogendra Vihar,<br />
                        Kanpur, Uttar Pradesh – 208021
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Map */}
              <div className="rounded-xl overflow-hidden card-shadow">
                <iframe
                  title="Askay Hygiene Care Location"
                  src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3405.929969245854!2d80.30553617521807!3d26.40944437695065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjbCsDI0JzM0LjAiTiA4MMKwMTgnMjkuMiJF!5e1!3m2!1sen!2sin!4v1772350850931!5m2!1sen!2sin"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-card rounded-xl p-12 text-center card-shadow border border-border"
                >
                  <div className="w-16 h-16 rounded-full teal-gradient flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-accent-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Thank You!</h3>
                  <p className="text-muted-foreground">We've received your message and will respond within 24 hours.</p>
                  <Button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", company: "", phone: "", service: "", message: "" });
                    }}
                    variant="outline"
                    className="mt-6 border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-card rounded-xl p-8 card-shadow border border-border space-y-5">
                  <h3 className="text-xl font-bold text-foreground mb-2">Send Us a Message</h3>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Name *</label>
                    <Input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" />
                    {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Company</label>
                    <Input name="company" value={form.company} onChange={handleChange} placeholder="Company name (optional)" />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Phone *</label>
                    <Input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
                    {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Service Needed *</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="">Select a service</option>
                      <option value="corporate-cleaning">Corporate Cleaning</option>
                      <option value="industrial-cleaning">Industrial Cleaning</option>
                      <option value="hospital-cleaning">Hospital Cleaning</option>
                      <option value="residential-cleaning">Residential Cleaning</option>
                      <option value="manpower-supply">Manpower Supply</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.service && <p className="text-xs text-destructive mt-1">{errors.service}</p>}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Message *</label>
                    <Textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your requirements..." rows={4} />
                    {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={loading} // ✅ ADDED: disables button while submitting
                    className="w-full teal-gradient border-0 text-accent-foreground hover:opacity-90"
                  >
                    {loading ? ( // ✅ ADDED: show loading text while sending
                      "Sending..."
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
