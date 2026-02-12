import { ReactNode } from 'react';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';

interface InViewProps {
  children: ReactNode;
  className?: string;
}

export function InView({ children, className = '' }: InViewProps) {
  const { ref, isInView } = useInViewAnimation();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
}
