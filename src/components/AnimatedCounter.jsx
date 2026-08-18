import React, { useState, useEffect, useRef } from 'react';

export default function AnimatedCounter({ targetValue, duration = 1500 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  // Extract numeric part and optional suffix like '+' or '%'
  const numericMatch = String(targetValue).match(/^(\d+)(.*)$/);
  const finalNum = numericMatch ? parseInt(numericMatch[1], 10) : 0;
  const suffix = numericMatch ? numericMatch[2] : '';

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime = null;

          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const currentVal = Math.floor(progress * finalNum);
            setCount(currentVal);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(finalNum);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.2 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [finalNum, duration]);

  // Format with leading zero if original had 2 digits (e.g., "03")
  const formattedCount = String(targetValue).startsWith('0') && count < 10
    ? `0${count}`
    : count;

  return (
    <span ref={elementRef} className="tabular-nums font-semibold">
      {formattedCount}{suffix}
    </span>
  );
}
