import { useEffect, useState } from 'react';
import { useIsMobile } from '../hooks/use-mobile';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isLinkHovered, setIsLinkHovered] = useState(false);
  const [isOverSkills, setIsOverSkills] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile) return;

    const updateCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target instanceof Element ? e.target : null;
      setIsOverSkills(Boolean(target?.closest("#skills")));
      setIsLinkHovered(Boolean(target?.closest('a, button, .btn-minimal, .btn-outline-minimal, [role="button"]')));
    };

    document.addEventListener('mousemove', updateCursor);

    return () => {
      document.removeEventListener('mousemove', updateCursor);
    };
  }, [isMobile]);

  if (isMobile || isOverSkills) return null;

  return (
    <div 
      className={`custom-cursor ${isLinkHovered ? 'active' : ''}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    />
  );
}
