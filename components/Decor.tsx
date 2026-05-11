import React from "react";

export function LeafSprig({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 60 160"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${flip ? "-scale-x-100" : ""} ${className}`}
      aria-hidden
    >
      <g stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round">
        <path d="M30 5 Q 28 80, 30 155" />
      </g>
      <g fill="currentColor">
        {[
          [15, 22, -55],
          [45, 32, 55],
          [12, 50, -65],
          [48, 60, 65],
          [14, 80, -55],
          [46, 90, 55],
          [16, 110, -50],
          [44, 120, 50],
          [22, 140, -30],
          [38, 145, 30],
        ].map(([cx, cy, rot], i) => (
          <path
            key={i}
            transform={`translate(${cx} ${cy}) rotate(${rot})`}
            d="M0 0 Q -3 -7, 0 -14 Q 3 -7, 0 0 Z"
          />
        ))}
      </g>
    </svg>
  );
}

export function LeafBranch({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 240 80"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${flip ? "-scale-x-100" : ""} ${className}`}
      aria-hidden
    >
      <g stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round">
        <path d="M5 40 Q 100 25, 235 40" />
      </g>
      <g fill="currentColor">
        {[
          [30, 28, -30],
          [55, 22, -22],
          [80, 20, -18],
          [110, 22, -10],
          [140, 26, -2],
          [170, 32, 6],
          [200, 40, 14],
          [40, 54, 25],
          [70, 58, 18],
          [100, 60, 10],
          [130, 60, 2],
          [160, 56, -8],
          [190, 50, -16],
          [220, 44, -22],
        ].map(([cx, cy, rot], i) => (
          <path
            key={i}
            transform={`translate(${cx} ${cy}) rotate(${rot})`}
            d="M0 0 Q -8 -4, -16 0 Q -8 4, 0 0 Z"
          />
        ))}
      </g>
    </svg>
  );
}

export function BigLeaf({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 200" xmlns="http://www.w3.org/2000/svg" className={`pointer-events-none ${className}`} aria-hidden>
      <path
        fill="currentColor"
        d="M60 5 C 100 30, 115 90, 95 150 C 80 185, 65 195, 60 195 C 55 195, 40 185, 25 150 C 5 90, 20 30, 60 5 Z"
      />
      <g stroke="var(--bg-cream)" strokeWidth="1" fill="none" opacity="0.4">
        <path d="M60 10 L 60 190" />
        <path d="M60 40 Q 78 50, 90 70" />
        <path d="M60 40 Q 42 50, 30 70" />
        <path d="M60 70 Q 80 80, 92 100" />
        <path d="M60 70 Q 40 80, 28 100" />
        <path d="M60 100 Q 78 110, 88 130" />
        <path d="M60 100 Q 42 110, 32 130" />
        <path d="M60 130 Q 74 140, 82 155" />
        <path d="M60 130 Q 46 140, 38 155" />
      </g>
    </svg>
  );
}

export function FernSprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 200" xmlns="http://www.w3.org/2000/svg" className={`pointer-events-none ${className}`} aria-hidden>
      <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round">
        <path d="M40 10 Q 38 100, 40 195" />
        {Array.from({ length: 14 }).map((_, i) => {
          const y = 25 + i * 12;
          const len = 30 - i * 1.5;
          return (
            <g key={i}>
              <path d={`M40 ${y} Q ${40 - len * 0.6} ${y - 4}, ${40 - len} ${y + 2}`} />
              <path d={`M40 ${y + 6} Q ${40 + len * 0.6} ${y + 2}, ${40 + len} ${y + 8}`} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function CurveDivider({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={`w-full ${flip ? "rotate-180" : ""} ${className}`}
      aria-hidden
    >
      <path d="M0,80 L0,30 Q360,-15 720,30 T1440,30 L1440,80 Z" fill="currentColor" />
    </svg>
  );
}

export function Sun({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" className={`pointer-events-none ${className}`} aria-hidden>
      <circle cx="80" cy="80" r="26" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        {Array.from({ length: 18 }).map((_, i) => {
          const a = (i * 20 * Math.PI) / 180;
          return <line key={i} x1={80 + Math.cos(a) * 40} y1={80 + Math.sin(a) * 40} x2={80 + Math.cos(a) * 64} y2={80 + Math.sin(a) * 64} />;
        })}
      </g>
    </svg>
  );
}

export function CircularText({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`pointer-events-none ${className}`} aria-hidden>
      <defs>
        <path id="garden-circle" d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0" />
      </defs>
      <text fill="currentColor" fontSize="12" letterSpacing="6" style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}>
        <textPath href="#garden-circle" startOffset="0">
          · ZELEXTO GARDEN CAFE · BOTANICAL BRUNCH · EST. 2015 ·
        </textPath>
      </text>
    </svg>
  );
}

export function OrganicBlob({ className = "", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" className={`pointer-events-none ${className}`} aria-hidden>
      <path
        fill={fill}
        d="M450,320 C 410,420 320,470 220,440 C 120,410 60,320 70,220 C 80,130 170,60 280,70 C 380,80 470,150 490,240 C 500,290 490,250 450,320 Z"
      />
    </svg>
  );
}
