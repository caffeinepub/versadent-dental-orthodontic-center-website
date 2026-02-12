import { useEffect, useState } from 'react';

const SESSION_KEY = 'versadent_exit_intent_shown';
const COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours

export function useExitIntentPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const lastShown = sessionStorage.getItem(SESSION_KEY);
    if (lastShown) {
      const timeSince = Date.now() - parseInt(lastShown, 10);
      if (timeSince < COOLDOWN_MS) {
        return;
      }
    }

    let hasScrolled = false;
    const handleScroll = () => {
      if (window.scrollY > 300) {
        hasScrolled = true;
      }
    };

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && hasScrolled) {
        setShowPrompt(true);
        sessionStorage.setItem(SESSION_KEY, Date.now().toString());
      }
    };

    // Mobile: show after 30 seconds of activity
    let mobileTimer: NodeJS.Timeout;
    if (window.innerWidth < 768) {
      mobileTimer = setTimeout(() => {
        if (hasScrolled) {
          setShowPrompt(true);
          sessionStorage.setItem(SESSION_KEY, Date.now().toString());
        }
      }, 30000);
    }

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (mobileTimer) clearTimeout(mobileTimer);
    };
  }, []);

  const dismissPrompt = () => setShowPrompt(false);

  return { showPrompt, dismissPrompt };
}
