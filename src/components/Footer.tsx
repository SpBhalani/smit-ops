import { Link } from "react-router-dom";
import { Linkedin, Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-3">Smit Bhalani</h3>
            <p className="text-sm opacity-90 mb-4">
              Digital Operations Architect helping growing businesses eliminate operational chaos through custom unified platforms.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4" />
                <a
                  href="mailto:sbhalani132@gmail.com"
                  className="text-sm hover:text-secondary transition-colors"
                  aria-label="Email"
                >
                  sbhalani132@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4" />
                <a
                  href="tel:+918488828541"
                  className="text-sm hover:text-secondary transition-colors"
                  aria-label="Phone"
                >
                  +91 84888 28541
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Surat, Gujarat, India</span>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.linkedin.com/in/bhalani-smit/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/case-studies" className="hover:text-secondary transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/ops-framework" className="hover:text-secondary transition-colors">
                  OPS Framework
                </Link>
              </li>
              <li>
                <Link to="/newsletter" className="hover:text-secondary transition-colors">
                  Newsletter
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-secondary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-3">Stay Updated</h4>
            <p className="text-sm opacity-90 mb-4">
              Get insights on operations and systems optimization
            </p>
            <a 
              className="libutton-nav inline-block"
              href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7378852187457703937" 
              target="_blank"
              rel="noopener noreferrer"
            >
              Subscribe on LinkedIn
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/20 pt-6 flex flex-col md:flex-row justify-between items-center text-sm opacity-80">
          <p>&copy; {new Date().getFullYear()} Smit Bhalani. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-secondary transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-secondary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
