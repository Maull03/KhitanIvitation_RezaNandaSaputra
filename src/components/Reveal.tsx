import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

export type RevealVariant = 'fade-up' | 'fade-down' | 'zoom-fade';

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

function shouldShowImmediately(): boolean {
  if (typeof window === 'undefined') return true;
  if (typeof IntersectionObserver === 'undefined') return true;
  if (document.documentElement.classList.contains('low-motion')) return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function Reveal({
  children,
  variant = 'fade-up',
  delay = 0,
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(() => shouldShowImmediately());

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -8px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const style = { '--aos-delay': `${delay}ms` } as CSSProperties;

  return (
    <div
      ref={ref}
      style={style}
      className={`aos-item aos-${variant}${visible ? ' aos-visible' : ''}${
        className ? ` ${className}` : ''
      }`}
    >
      {children}
    </div>
  );
}
