import { buildWhatsAppLink } from './clinicInfo';

export function openWhatsApp(message: string): void {
  const link = buildWhatsAppLink(message);
  window.open(link, '_blank', 'noopener,noreferrer');
}
