import { Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CLINIC_INFO, buildWhatsAppLink, getDefaultWhatsAppMessage } from '@/lib/clinicInfo';
import TrustBadges from '@/components/conversion/TrustBadges';

interface HeroSectionProps {
  onBookAppointment: () => void;
}

export default function HeroSection({ onBookAppointment }: HeroSectionProps) {
  const handleWhatsApp = () => {
    window.open(buildWhatsAppLink(getDefaultWhatsAppMessage()), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background"
          style={{
            backgroundImage: 'url(/assets/generated/versadent-pattern.dim_1600x900.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.4
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Premium Dental & Orthodontic Care in Hyderabad
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground">
                Advanced, Painless & Affordable Dental Treatments
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={onBookAppointment} size="lg" className="text-lg px-8 py-6 font-semibold">
                Book Appointment
              </Button>
              <Button
                onClick={handleWhatsApp}
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 font-semibold border-2"
              >
                <MessageCircle className="mr-2" size={20} />
                WhatsApp Now
              </Button>
              <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-6 font-semibold">
                <a href={CLINIC_INFO.phoneLink}>
                  <Phone className="mr-2" size={20} />
                  Call Now
                </a>
              </Button>
            </div>

            {/* Trust Badges */}
            <TrustBadges />
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/assets/generated/versadent-hero.dim_1920x900.jpg"
                alt="Modern dental clinic interior"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
