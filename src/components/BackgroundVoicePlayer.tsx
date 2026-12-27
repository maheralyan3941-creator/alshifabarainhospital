import React, { useEffect } from 'react';

export const BackgroundVoicePlayer: React.FC = () => {
  useEffect(() => {
    const audio = document.getElementById('global-welcome-audio') as HTMLAudioElement | null;
    if (!audio) return;

    audio.volume = 1.0;

    const tryPlay = () => {
      // @ts-expect-error global flag
      if (window.__welcomeAudioStarted) return;

      const p = audio.play();
      if (p !== undefined) {
        p.then(() => {
          // @ts-expect-error global flag
          window.__welcomeAudioStarted = true;
          removeListeners();
        }).catch(() => {});
      }
    };

    const onAnyInteraction = () => {
      tryPlay();
    };

    const events = [
      'touchstart',
      'touchend',
      'touchmove',
      'pointerdown',
      'pointermove',
      'mousedown',
      'mouseup',
      'click',
      'scroll',
      'wheel',
      'keydown',
      'visibilitychange',
      'focus'
    ];

    const removeListeners = () => {
      events.forEach((evt) => {
        window.removeEventListener(evt, onAnyInteraction, true);
        document.removeEventListener(evt, onAnyInteraction, true);
      });
    };

    // Staggered attempts within 1 second
    tryPlay();
    const timers = [50, 150, 300, 600, 1000].map((delay) => setTimeout(tryPlay, delay));

    events.forEach((evt) => {
      window.addEventListener(evt, onAnyInteraction, { capture: true, passive: true });
      document.addEventListener(evt, onAnyInteraction, { capture: true, passive: true });
    });

    return () => {
      timers.forEach(clearTimeout);
      removeListeners();
    };
  }, []);

  // Zero screen options, 100% background playback
  return null;
};
