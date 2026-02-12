import { Activity, Smile, Sparkles, Anchor, Heart, Star, Baby, Scissors } from 'lucide-react';

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: typeof Activity;
}

export const SERVICES: Service[] = [
  {
    id: 'general-dentistry',
    name: 'General Dentistry',
    description: 'Comprehensive dental care including check-ups, cleanings, and preventive treatments to maintain optimal oral health.',
    icon: Activity
  },
  {
    id: 'orthodontics',
    name: 'Orthodontics (Braces & Aligners)',
    description: 'Advanced orthodontic solutions including traditional braces and clear aligners to straighten teeth and improve your smile.',
    icon: Smile
  },
  {
    id: 'teeth-whitening',
    name: 'Teeth Whitening',
    description: 'Professional teeth whitening treatments to brighten your smile and boost your confidence with safe, effective results.',
    icon: Sparkles
  },
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    description: 'Permanent tooth replacement solutions using state-of-the-art implant technology for a natural look and feel.',
    icon: Anchor
  },
  {
    id: 'root-canal',
    name: 'Root Canal Treatment',
    description: 'Painless root canal procedures using modern techniques to save infected teeth and relieve dental pain.',
    icon: Heart
  },
  {
    id: 'smile-makeover',
    name: 'Smile Makeover',
    description: 'Complete smile transformation combining multiple cosmetic procedures for a stunning, confident new smile.',
    icon: Star
  },
  {
    id: 'pediatric-dentistry',
    name: 'Pediatric Dentistry',
    description: 'Gentle, child-friendly dental care in a comfortable environment to ensure healthy smiles from an early age.',
    icon: Baby
  },
  {
    id: 'tooth-extraction',
    name: 'Tooth Extraction',
    description: 'Safe and comfortable tooth removal procedures including wisdom teeth extraction with minimal discomfort.',
    icon: Scissors
  }
];
