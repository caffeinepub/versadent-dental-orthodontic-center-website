import { MapPin, Phone, Mail } from 'lucide-react';
import { SiFacebook, SiInstagram, SiX } from 'react-icons/si';
import { CLINIC_INFO, buildWhatsAppLink, getDefaultWhatsAppMessage } from '@/lib/clinicInfo';
import { SERVICES } from '@/lib/services';
import { useState } from 'react';
import PrivacyPolicyDialog from '@/components/legal/PrivacyPolicyDialog';

export default function Footer() {
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const quickLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'About Us', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <>
      <footer className="bg-gradient-to-br from-primary/5 to-accent/5 border-t">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/assets/generated/versadent-logo-transparent.dim_512x512.png"
                  alt={CLINIC_INFO.name}
                  className="h-12 w-12"
                />
                <div>
                  <div className="text-lg font-bold text-primary">{CLINIC_INFO.name}</div>
                  <div className="text-xs text-muted-foreground">Dental & Orthodontic Center</div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Premium dental and orthodontic care in Hyderabad with advanced technology and experienced professionals.
              </p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <SiFacebook size={16} />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <SiInstagram size={16} />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                  aria-label="X (Twitter)"
                >
                  <SiX size={16} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Our Services</h3>
              <ul className="space-y-2">
                {SERVICES.slice(0, 6).map((service) => (
                  <li key={service.id}>
                    <button
                      onClick={() => scrollToSection('services')}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {service.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
              <ul className="space-y-3">
                <li className="flex gap-3 text-sm text-muted-foreground">
                  <MapPin size={18} className="text-primary flex-shrink-0 mt-0.5" />
                  <span>{CLINIC_INFO.address.full}</span>
                </li>
                <li className="flex gap-3 text-sm">
                  <Phone size={18} className="text-primary flex-shrink-0" />
                  <a href={CLINIC_INFO.phoneLink} className="text-muted-foreground hover:text-primary transition-colors">
                    {CLINIC_INFO.phoneFormatted}
                  </a>
                </li>
                <li className="flex gap-3 text-sm text-muted-foreground">
                  <Mail size={18} className="text-primary flex-shrink-0" />
                  <span>info@versadent.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm">
              <button
                onClick={() => setShowPrivacyPolicy(true)}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Privacy Policy
              </button>
              <span className="text-muted-foreground">•</span>
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  window.location.hostname || 'versadent'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
              >
                Built with <span className="text-red-500">♥</span> using caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>

      <PrivacyPolicyDialog open={showPrivacyPolicy} onOpenChange={setShowPrivacyPolicy} />
    </>
  );
}
