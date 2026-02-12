import { InView } from '@/components/common/InView';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SERVICES } from '@/lib/services';

interface ServicesSectionProps {
  onBookService: (serviceName: string) => void;
}

export default function ServicesSection({ onBookService }: ServicesSectionProps) {
  return (
    <section id="services" className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container mx-auto px-4">
        <InView>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive dental and orthodontic treatments tailored to your needs
            </p>
          </div>
        </InView>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <InView key={service.id}>
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="text-primary" size={24} />
                    </div>
                    <CardTitle className="text-lg">{service.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-sm leading-relaxed">{service.description}</CardDescription>
                    <Button
                      onClick={() => onBookService(service.name)}
                      variant="outline"
                      size="sm"
                      className="w-full font-semibold"
                    >
                      Book Now
                    </Button>
                  </CardContent>
                </Card>
              </InView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
