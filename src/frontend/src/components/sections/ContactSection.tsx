import { InView } from '@/components/common/InView';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppLink, getDefaultWhatsAppMessage } from '@/lib/clinicInfo';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <InView>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Get In Touch</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're here to help. Reach out to us for appointments or inquiries
            </p>
          </div>
        </InView>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <InView>
            <Card className="h-full">
              <CardContent className="pt-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Address</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{CLINIC_INFO.address.full}</p>
                </div>
              </CardContent>
            </Card>
          </InView>

          <InView>
            <Card className="h-full">
              <CardContent className="pt-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Phone</h3>
                  <a
                    href={CLINIC_INFO.phoneLink}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors block mb-2"
                  >
                    {CLINIC_INFO.phoneFormatted}
                  </a>
                  <Button asChild size="sm" variant="outline" className="w-full">
                    <a href={CLINIC_INFO.phoneLink}>
                      <Phone className="mr-2" size={16} />
                      Call Now
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </InView>

          <InView>
            <Card className="h-full">
              <CardContent className="pt-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MessageCircle className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">WhatsApp</h3>
                  <p className="text-sm text-muted-foreground mb-2">Quick response via WhatsApp</p>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="w-full"
                    onClick={() =>
                      window.open(buildWhatsAppLink(getDefaultWhatsAppMessage()), '_blank', 'noopener,noreferrer')
                    }
                  >
                    <a href={buildWhatsAppLink(getDefaultWhatsAppMessage())}>
                      <MessageCircle className="mr-2" size={16} />
                      Chat Now
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </InView>

          <InView>
            <Card className="h-full">
              <CardContent className="pt-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Clock className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Working Hours</h3>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>{CLINIC_INFO.workingHours.weekdays}</p>
                    <p>{CLINIC_INFO.workingHours.sunday}</p>
                    <p className="text-xs pt-2 italic">*Please call to confirm availability</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </InView>
        </div>
      </div>
    </section>
  );
}
