import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-narrow section-padding pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg teal-gradient flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-lg">A</span>
              </div>
              <div className="leading-tight">
                <span className="font-bold text-lg">Askay Hygiene</span>
                <span className="block text-[10px] tracking-widest uppercase opacity-70">Care India Pvt. Ltd.</span>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Professional cleaning solutions and skilled manpower supply for modern businesses across India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              {[
                { label: "Home", path: "/" },
                { label: "Cleaning Services", path: "/services" },
                { label: "Manpower Supply", path: "/manpower" },
                { label: "How We Work", path: "/how-we-work" },
                { label: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:opacity-100 hover:text-teal transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Our Services</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Corporate Cleaning</li>
              <li>Industrial Cleaning</li>
              <li>Hospital Cleaning</li>
              <li>Manpower Supply</li>
              <li>Housekeeping Staff</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 text-teal flex-shrink-0" />
                <a href="tel:+918416886573" className="hover:opacity-100">+91 84168 86573</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 text-teal flex-shrink-0" />
                <a href="mailto:hygienecareindia@yahoo.com" className="hover:opacity-100">hygienecareindia@yahoo.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-teal flex-shrink-0" />
                <span>116/117, Naubasta, Yogendra Vihar, Kanpur, UP – 208021</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Registrations */}
        <div className="border-t border-primary-foreground/10 pt-6 mb-6">
          <div className="flex flex-wrap gap-4 justify-center text-xs opacity-60">
            <span>CIN: U96908UP2023PTC179441</span>
            <span>•</span>
            <span>GSTIN: 09AAYCA4586E1Z1</span>
            <span>•</span>
            <span>ESI Registered</span>
            <span>•</span>
            <span>PF Registered</span>
          </div>
        </div>

        <div className="text-center text-xs opacity-50">
          © {new Date().getFullYear()} Askay Hygiene Care (India) Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
