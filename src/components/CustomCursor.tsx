import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.35 });
  const springY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.35 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button, input, select, textarea, [role="button"], .cursor-luxury');
      setActive(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY]);

  if (!visible) return null;

  return (
    <>
      {/* Ambient soft ring */}
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{
          scale: active ? 1.65 : 1,
          borderColor: active ? 'rgba(243, 220, 164, 0.85)' : 'rgba(212, 175, 106, 0.45)',
          backgroundColor: active ? 'rgba(212, 175, 106, 0.08)' : 'rgba(212, 175, 106, 0)',
        }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none fixed top-0 left-0 z-[90] -ml-5 -mt-5 w-10 h-10 rounded-full border hidden lg:block"
        aria-hidden="true"
      />
      {/* Precise champagne dot */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{ scale: active ? 0.5 : 1 }}
        className="pointer-events-none fixed top-0 left-0 z-[91] -ml-1 -mt-1 w-2 h-2 rounded-full bg-[#F3DCA4] shadow-[0_0_12px_rgba(243,220,164,0.8)] hidden lg:block"
        aria-hidden="true"
      />
    </>
  );
}
