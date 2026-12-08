import type { ReactNode } from 'react';
import './Frame.css';

interface FrameProps {
  children: ReactNode;
}

export function Frame({ children }: FrameProps) {
  return (
    <div className="viewport-shell">
      <main className="frame">{children}</main>
    </div>
  );
}
