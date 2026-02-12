import { Shield, Award, Users } from 'lucide-react';

interface TrustBadgesProps {
  compact?: boolean;
}

export default function TrustBadges({ compact = false }: TrustBadgesProps) {
  const badges = [
    { icon: Shield, label: 'Sterilized Equipment' },
    { icon: Award, label: 'Experienced Doctors' },
    { icon: Users, label: 'Patient-Centered Care' }
  ];

  if (compact) {
    return (
      <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
        {badges.map((badge, index) => {
          const Icon = badge.icon;
          return (
            <div key={index} className="flex items-center gap-2">
              <Icon size={14} className="text-primary" />
              <span>{badge.label}</span>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-6">
      {badges.map((badge, index) => {
        const Icon = badge.icon;
        return (
          <div key={index} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Icon className="text-primary" size={20} />
            </div>
            <span className="text-sm font-medium text-foreground">{badge.label}</span>
          </div>
        );
      })}
    </div>
  );
}
