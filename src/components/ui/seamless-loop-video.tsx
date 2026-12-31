import React, { useEffect, useRef } from 'react';

export const COSMIC_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261218_054309_b09a4384-16cb-4fdf-86fe-cf74feff578e.mp4';

interface SeamlessLoopVideoProps {
  src?: string;
  /** Flip vertically (used for mirrored footer background). */
  flipY?: boolean;
  /** Crossfade overlap duration in seconds (hides EOF seek stall & jump cut). */
  crossfadeSeconds?: number;
  /** Defer loading until container is within this margin of viewport (e.g. '500px' for footer). */
  rootMargin?: string;
  className?: string;
}

/**
 * Dual-video seamless crossfade loop for remote MP4 backgrounds.
 * Prevents the visible freeze/hard-reset caused by native HTML5 <video loop>
 * by starting a pre-buffered standby copy before the active clip reaches EOF
 * and smoothly crossfading between them. Only downloads in dark mode.
 */
export const SeamlessLoopVideo: React.FC<SeamlessLoopVideoProps> = ({
  src = COSMIC_VIDEO_URL,
  flipY = false,
  crossfadeSeconds = 1.4,
  rootMargin = '0px',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);
  const activeSlotRef = useRef<0 | 1>(0);
  const isCrossfadingRef = useRef(false);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firstFrameShownRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    const v0 = videoARef.current;
    const v1 = videoBRef.current;
    if (!container || !v0 || !v1) return;

    const fadeMs = Math.round(crossfadeSeconds * 1000);
    let isNear = rootMargin === '0px';
    let isVisible = rootMargin === '0px';
    let initialized = false;
    let rafId = 0;

    // Initial layering: v0 on top (fades in once first frame is ready), v1 hidden underneath
    v0.style.zIndex = '2';
    v0.style.opacity = '0';
    v0.style.transition = 'opacity 700ms ease-out';
    v1.style.zIndex = '1';
    v1.style.opacity = '0';
    v1.style.transition = 'none';

    const isDarkTheme = () => document.documentElement.dataset.theme !== 'light';

    const revealFirstFrame = (target: HTMLVideoElement) => {
      if (firstFrameShownRef.current || target !== getActiveVideo()) return;
      firstFrameShownRef.current = true;
      target.style.transition = 'opacity 700ms ease-out';
      target.style.opacity = '1';
    };

    const ensureLoaded = () => {
      if (initialized || !isDarkTheme() || !isNear) return;
      initialized = true;
      v0.src = src;
      v0.load();
      // Standby video loads from the same cached URL once v0 has buffered initial data
      v0.addEventListener(
        'loadeddata',
        () => {
          if (!v1.src) {
            v1.src = src;
            v1.load();
          }
        },
        { once: true },
      );
    };

    const getActiveVideo = () => (activeSlotRef.current === 0 ? v0 : v1);
    const getStandbyVideo = () => (activeSlotRef.current === 0 ? v1 : v0);

    const triggerCrossfade = () => {
      if (isCrossfadingRef.current) return;
      const current = getActiveVideo();
      const next = getStandbyVideo();
      if (!next.src || next.readyState < 2) return;

      isCrossfadingRef.current = true;
      const nextSlot: 0 | 1 = activeSlotRef.current === 0 ? 1 : 0;

      // Reset standby cleanly to frame 0 and prepare it directly ABOVE current at opacity 0
      try {
        next.currentTime = 0;
      } catch {
        // Ignore seek errors before ready
      }

      next.style.transition = 'none';
      next.style.opacity = '0';
      next.style.zIndex = '3';
      current.style.transition = 'none';
      current.style.opacity = '1';
      current.style.zIndex = '1';

      const startFade = () => {
        activeSlotRef.current = nextSlot;
        firstFrameShownRef.current = true;
        // Double rAF guarantees the browser paints opacity:0 before starting the smooth fade-in
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            next.style.transition = `opacity ${fadeMs}ms ease-in-out`;
            next.style.opacity = '1';
          });
        });

        if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = setTimeout(() => {
          next.style.zIndex = '2';
          current.style.transition = 'none';
          current.style.zIndex = '1';
          current.style.opacity = '0';
          current.pause();
          try {
            current.currentTime = 0;
          } catch {
            // Ignore seek errors
          }
          isCrossfadingRef.current = false;
        }, fadeMs + 140);
      };

      const playPromise = next.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(startFade).catch(() => {
          isCrossfadingRef.current = false;
        });
      } else {
        startFade();
      }
    };

    const monitorLoop = () => {
      rafId = 0;
      if (!isDarkTheme() || !isVisible || document.hidden) return;

      const current = getActiveVideo();
      const dur = current.duration;
      if (Number.isFinite(dur) && dur > crossfadeSeconds * 2 + 1) {
        const remaining = dur - current.currentTime;
        if (remaining <= crossfadeSeconds && !isCrossfadingRef.current) {
          triggerCrossfade();
        }
      }

      rafId = requestAnimationFrame(monitorLoop);
    };

    const startMonitor = () => {
      if (!rafId && isDarkTheme() && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(monitorLoop);
      }
    };

    const stopMonitor = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const syncPlayback = () => {
      if (!isDarkTheme()) {
        stopMonitor();
        v0.pause();
        v1.pause();
        return;
      }
      if (isNear) ensureLoaded();

      const current = getActiveVideo();
      if (current.readyState >= 2) {
        revealFirstFrame(current);
      }

      if (isVisible && !document.hidden && initialized) {
        current.play().catch(() => {});
        startMonitor();
      } else {
        stopMonitor();
        v0.pause();
        v1.pause();
      }
    };

    const handleEnded = (ev: Event) => {
      const target = ev.currentTarget as HTMLVideoElement;
      if (target !== getActiveVideo()) return;
      const next = getStandbyVideo();
      if (next.src && next.readyState >= 2 && !isCrossfadingRef.current) {
        triggerCrossfade();
      } else {
        try {
          target.currentTime = 0;
        } catch {
          // Ignore seek errors
        }
        target.play().catch(() => {});
      }
    };

    const handleReady = (ev: Event) => {
      revealFirstFrame(ev.currentTarget as HTMLVideoElement);
    };

    v0.addEventListener('ended', handleEnded);
    v1.addEventListener('ended', handleEnded);
    v0.addEventListener('canplay', handleReady);
    v1.addEventListener('canplay', handleReady);
    v0.addEventListener('playing', handleReady);
    v1.addEventListener('playing', handleReady);

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          isNear = true;
          ensureLoaded();
          syncPlayback();
        }
      },
      { rootMargin },
    );
    loadObserver.observe(container);

    const playObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? false;
      syncPlayback();
    });
    playObserver.observe(container);

    const themeObserver = new MutationObserver(syncPlayback);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();

    return () => {
      stopMonitor();
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      v0.removeEventListener('ended', handleEnded);
      v1.removeEventListener('ended', handleEnded);
      v0.removeEventListener('canplay', handleReady);
      v1.removeEventListener('canplay', handleReady);
      v0.removeEventListener('playing', handleReady);
      v1.removeEventListener('playing', handleReady);
      loadObserver.disconnect();
      playObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, [src, crossfadeSeconds, rootMargin]);

  const videoTransform = flipY ? '-translate-x-1/2 -translate-y-1/2 scale-y-[-1]' : '-translate-x-1/2 -translate-y-1/2';
  const sharedVideoClass = `hero-cosmic-video absolute left-1/2 top-1/2 min-h-full min-w-full object-cover ${videoTransform} will-change-[opacity]`;

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      <video
        ref={videoARef}
        autoPlay
        muted
        playsInline
        preload="auto"
        className={sharedVideoClass}
      />
      <video
        ref={videoBRef}
        muted
        playsInline
        preload="auto"
        className={sharedVideoClass}
      />
    </div>
  );
};
