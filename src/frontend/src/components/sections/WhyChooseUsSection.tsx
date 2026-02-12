import { InView } from '@/components/common/InView';
import { Award, Microscope, Shield, DollarSign, ClipboardList, Clock } from 'lucide-react';

export default function WhyChooseUsSection() {
  const reasons = [
    {
      icon: Award,
      title: 'Experienced Doctors',
      description: 'Highly qualified dental professionals with years of expertise in advanced treatments'
    },
    {
      icon: Microscope,
      title: 'Advanced Technology',
      description: 'State-of-the-art equipment and modern techniques for precise, effective care'
    },
    {
      icon: Shield,
      title: 'Sterilized Equipment',
      description: 'Strict hygiene protocols and sterilization standards for your safety'
    },
    {
      icon: DollarSign,
      title: 'Affordable Pricing',
      description: 'Competitive pricing with flexible payment options for quality dental care'
    },
    {
      icon: ClipboardList,
      title: 'Personalized Treatment Plans',
      description: 'Customized care plans designed specifically for your unique dental needs'
    },
    {
      icon: Clock,
      title: 'Emergency Dental Care',
      description: 'Prompt attention and care for urgent dental issues when you need it most'
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <InView>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Versadent?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the difference with our commitment to excellence in dental care
            </p>
          </div>
        </InView>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <InView key={index}>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="text-primary" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{reason.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              </InView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
