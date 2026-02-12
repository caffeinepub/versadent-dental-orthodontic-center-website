import { useState, useEffect } from 'react';
import { InView } from '@/components/common/InView';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCreateAppointmentRequest } from '@/hooks/useQueries';
import { SERVICES } from '@/lib/services';
import { buildWhatsAppLink, getAppointmentWhatsAppMessage } from '@/lib/clinicInfo';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import TrustBadges from '@/components/conversion/TrustBadges';

interface AppointmentBookingSectionProps {
  selectedTreatment?: string;
}

export default function AppointmentBookingSection({ selectedTreatment }: AppointmentBookingSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    treatmentRequired: '',
    preferredDate: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const createAppointment = useCreateAppointmentRequest();

  useEffect(() => {
    if (selectedTreatment) {
      setFormData((prev) => ({ ...prev, treatmentRequired: selectedTreatment }));
    }
  }, [selectedTreatment]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createAppointment.mutateAsync(formData);
      setShowSuccess(true);
    } catch (error) {
      console.error('Failed to create appointment:', error);
    }
  };

  const handleWhatsAppRedirect = () => {
    const message = getAppointmentWhatsAppMessage(formData);
    window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      treatmentRequired: '',
      preferredDate: '',
      message: ''
    });
    setShowSuccess(false);
  };

  if (showSuccess) {
    return (
      <section id="booking" className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="text-center">
              <CardContent className="pt-12 pb-8 space-y-6">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="text-green-600" size={40} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Appointment Request Submitted!</h3>
                  <p className="text-muted-foreground">
                    Thank you for choosing Versadent. We've received your appointment request and will contact you
                    shortly to confirm.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button onClick={handleWhatsAppRedirect} size="lg" className="font-semibold">
                    <MessageCircle className="mr-2" size={20} />
                    Continue on WhatsApp
                  </Button>
                  <Button onClick={handleReset} size="lg" variant="outline" className="font-semibold">
                    Book Another Appointment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container mx-auto px-4">
        <InView>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Book Your Appointment</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Schedule your visit today and take the first step towards a healthier, brighter smile
            </p>
          </div>
        </InView>

        <div className="max-w-3xl mx-auto">
          <InView>
            <Card>
              <CardHeader>
                <CardTitle>Appointment Request Form</CardTitle>
                <CardDescription>Fill in your details and we'll get back to you shortly</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="treatment">Treatment Required *</Label>
                      <Select
                        required
                        value={formData.treatmentRequired}
                        onValueChange={(value) => setFormData({ ...formData, treatmentRequired: value })}
                      >
                        <SelectTrigger id="treatment">
                          <SelectValue placeholder="Select a treatment" />
                        </SelectTrigger>
                        <SelectContent>
                          {SERVICES.map((service) => (
                            <SelectItem key={service.id} value={service.name}>
                              {service.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="date">Preferred Date *</Label>
                      <Input
                        id="date"
                        type="date"
                        required
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Additional Message (Optional)</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Any specific concerns or questions?"
                      rows={4}
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full font-semibold"
                    disabled={createAppointment.isPending}
                  >
                    {createAppointment.isPending ? 'Submitting...' : 'Confirm Appointment'}
                  </Button>

                  {createAppointment.isError && (
                    <p className="text-sm text-destructive text-center">
                      Failed to submit appointment. Please try again or contact us directly.
                    </p>
                  )}
                </form>

                <div className="mt-8 pt-8 border-t">
                  <TrustBadges compact />
                  <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                    <Button asChild variant="outline" size="lg">
                      <a href="tel:+919346821731">
                        <Phone className="mr-2" size={18} />
                        Call +91 93468 21731
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      onClick={() =>
                        window.open(
                          buildWhatsAppLink('Hi! I would like to book an appointment.'),
                          '_blank',
                          'noopener,noreferrer'
                        )
                      }
                    >
                      <a href={buildWhatsAppLink('Hi! I would like to book an appointment.')}>
                        <MessageCircle className="mr-2" size={18} />
                        WhatsApp Us
                      </a>
                    </Button>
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
