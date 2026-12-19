import React, { useState, useEffect, useRef } from 'react';

export const TypewriterEffect = ({ text, speed = 30 }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [start, setStart] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStart(true); },
      { threshold: 0.5 }
    );
    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!start) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
      } else { clearInterval(interval); }
    }, speed);
    return () => clearInterval(interval);
  }, [start, text, speed]);

  return (
    <p ref={elementRef} className="text-slate-400 text-lg font-medium leading-relaxed max-w-xl min-h-[3em]">
      {displayedText}
      {start && displayedText.length < text.length && (
        <span className="inline-block w-[2px] h-5 ml-1 bg-orange-500 animate-pulse align-middle" />
      )}
    </p>
  );
};