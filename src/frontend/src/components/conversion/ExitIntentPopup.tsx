import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { MessageCircle, Calendar } from 'lucide-react';
import { useExitIntentPrompt } from '@/hooks/useExitIntentPrompt';
import { buildWhatsAppLink, getDefaultWhatsAppMessage } from '@/lib/clinicInfo';

interface ExitIntentPopupProps {
  onBookAppointment: () => void;
}

export default function ExitIntentPopup({ onBookAppointment }: ExitIntentPopupProps) {
  const { showPrompt, dismissPrompt } = useExitIntentPrompt();

  const handleBookAppointment = () => {
    dismissPrompt();
    onBookAppointment();
  };

  const handleWhatsApp = () => {
    dismissPrompt();
    window.open(buildWhatsAppLink(getDefaultWhatsAppMessage()), '_blank', 'noopener,noreferrer');
  };

  return (
    <Dialog open={showPrompt} onOpenChange={dismissPrompt}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Wait! Don't Leave Yet</DialogTitle>
          <DialogDescription className="text-base pt-2">
            Schedule your appointment now and take the first step towards a healthier, brighter smile. Our experienced
            team is ready to help you!
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 pt-4">
          <Button onClick={handleBookAppointment} size="lg" className="w-full font-semibold">
            <Calendar className="mr-2" size={20} />
            Book Appointment Now
          </Button>
          <Button onClick={handleWhatsApp} size="lg" variant="outline" className="w-full font-semibold">
            <MessageCircle className="mr-2" size={20} />
            Chat on WhatsApp
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
