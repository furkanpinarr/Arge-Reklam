import React, { useEffect, useRef, useState } from 'react';

interface ScrollAnimationProps {
  children: React.ReactNode;
  animation?: 'fadeIn' | 'slideUp' | 'slideDown' | 'slideLeft' | 'slideRight' | 'scaleIn';
  delay?: number;
  className?: string;
}

const ScrollAnimation: React.FC<ScrollAnimationProps> = ({
  children,
  animation = 'fadeIn',
  delay = 0,
  className = ''
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay * 1000);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [delay]);

  const getAnimationClasses = () => {
    const baseClasses = 'transition-all duration-600 ease-out';
    
    if (!isVisible) {
      switch (animation) {
        case 'fadeIn': return `${baseClasses} opacity-0`;
        case 'slideUp': return `${baseClasses} opacity-0 translate-y-8`;
        case 'slideDown': return `${baseClasses} opacity-0 -translate-y-8`;
        case 'slideLeft': return `${baseClasses} opacity-0 translate-x-8`;
        case 'slideRight': return `${baseClasses} opacity-0 -translate-x-8`;
        case 'scaleIn': return `${baseClasses} opacity-0 scale-95`;
        default: return `${baseClasses} opacity-0`;
      }
    }
    return `${baseClasses} opacity-100 translate-y-0 translate-x-0 scale-100`;
  };

  return (
    <div ref={elementRef} className={`${getAnimationClasses()} ${className}`}>
      {children}
    </div>
  );
};

export default ScrollAnimation;