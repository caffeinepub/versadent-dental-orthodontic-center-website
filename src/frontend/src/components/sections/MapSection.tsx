import { InView } from '@/components/common/InView';
import { CLINIC_INFO } from '@/lib/clinicInfo';

export default function MapSection() {
  return (
    <section id="map" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <InView>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Visit Our Clinic in Hastinapuram, Hyderabad
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{CLINIC_INFO.address.full}</p>
          </div>
        </InView>

        <InView>
          <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.5!2d78.5!3d17.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI0JzAwLjAiTiA3OMKwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Versadent Clinic Location"
            />
          </div>
        </InView>
      </div>
    </section>
  );
}
