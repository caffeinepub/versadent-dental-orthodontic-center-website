export const CLINIC_INFO = {
  name: 'Versadent',
  fullName: 'Versadent – Dental and Orthodontic Center',
  phone: '+91 93468 21731',
  phoneFormatted: '+91 93468 21731',
  phoneLink: 'tel:+919346821731',
  whatsappNumber: '919346821731',
  address: {
    full: 'Srimukhi Complex, 8-7-5/6, Nagarjuna Sagar Rd, Hastinapuram Central Colony, Hasthinapuram Central, Laxmi Narashima Puram Colony, Nagarajuna, Hyderabad, Telangana 500079, India',
    short: 'Hastinapuram, Hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500079'
  },
  workingHours: {
    weekdays: 'Mon - Sat: 9:00 AM - 8:00 PM',
    sunday: 'Sun: 10:00 AM - 2:00 PM'
  }
};

export function buildWhatsAppLink(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodedMessage}`;
}

export function getDefaultWhatsAppMessage(): string {
  return `Hi! I would like to book an appointment at ${CLINIC_INFO.name}.`;
}

export function getAppointmentWhatsAppMessage(data: {
  name: string;
  phone: string;
  treatmentRequired: string;
  preferredDate: string;
}): string {
  return `Hi! I've submitted an appointment request:\n\nName: ${data.name}\nPhone: ${data.phone}\nTreatment: ${data.treatmentRequired}\nPreferred Date: ${data.preferredDate}\n\nLooking forward to confirmation.`;
}
