import { useEffect, useState } from 'react';
import { useIsMobile } from '../hooks/use-mobile';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isLinkHovered, setIsLinkHovered] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile) return;

    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleLinkHover = (e) => {
      if (e.target.matches('a, button, .btn-minimal, .btn-outline-minimal, [role="button"]')) {
        setIsLinkHovered(true);
      } else {
        setIsLinkHovered(false);
      }
    };

    document.addEventListener('mousemove', updatePosition);
    document.addEventListener('mouseover', handleLinkHover);

    return () => {
      document.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mouseover', handleLinkHover);
    };
  }, [isMobile]);

  if (isMobile) return null;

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
