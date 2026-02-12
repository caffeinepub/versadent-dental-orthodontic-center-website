import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { buildWhatsAppLink, getDefaultWhatsAppMessage } from '@/lib/clinicInfo';

export default function FloatingWhatsAppButton() {
  const handleClick = () => {
    window.open(buildWhatsAppLink(getDefaultWhatsAppMessage()), '_blank', 'noopener,noreferrer');
  };

  return (
    <Button
      onClick={handleClick}
      size="lg"
      className="fixed bottom-6 right-6 z-40 rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={24} />
    </Button>
  );
}
