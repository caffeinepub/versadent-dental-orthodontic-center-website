import { InView } from '@/components/common/InView';
import { Award, Users, Heart, Microscope } from 'lucide-react';

export default function AboutSection() {
  const highlights = [
    { icon: Users, label: 'Experienced Professionals' },
    { icon: Microscope, label: 'Advanced Technology' },
    { icon: Heart, label: 'Patient-Centered Care' },
    { icon: Award, label: 'Modern Equipment' }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <InView>
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">About Versadent</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At Versadent, we are committed to providing exceptional dental and orthodontic care to patients across
              Hyderabad. Our team of experienced dental professionals combines advanced orthodontic treatments with a
              patient-centered approach, ensuring every visit is comfortable and effective. With state-of-the-art modern
              equipment and a focus on personalized care, we help you achieve and maintain a healthy, beautiful smile.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="text-primary" size={28} />
                    </div>
                    <p className="text-sm font-medium text-center">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </InView>
      </div>
    </section>
  );
}
