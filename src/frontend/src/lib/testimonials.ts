export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  rating: number;
  text: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Priya S.',
    initials: 'PS',
    rating: 5,
    text: 'Excellent service and very professional staff. The clinic is clean and modern. I felt comfortable throughout my treatment and the results exceeded my expectations.'
  },
  {
    id: '2',
    name: 'Rajesh K.',
    initials: 'RK',
    rating: 5,
    text: 'Dr. and team are amazing! They explained everything clearly and made sure I was comfortable. The orthodontic treatment was painless and the results are fantastic.'
  },
  {
    id: '3',
    name: 'Anitha M.',
    initials: 'AM',
    rating: 5,
    text: 'Best dental clinic in Hyderabad! Very caring doctors and friendly staff. They use the latest technology and maintain high standards of hygiene. Highly recommended!'
  },
  {
    id: '4',
    name: 'Vikram R.',
    initials: 'VR',
    rating: 5,
    text: 'I was nervous about my dental implant procedure, but the team made me feel at ease. The treatment was smooth and the follow-up care was excellent. Very satisfied!'
  },
  {
    id: '5',
    name: 'Lakshmi D.',
    initials: 'LD',
    rating: 5,
    text: 'Great experience with my child\'s first dental visit. The staff is patient and gentle with kids. The clinic environment is welcoming and child-friendly. Thank you!'
  }
];
