import React from 'react';

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  spinDeg: string;
  color: string;
}

const AMBIENT_PETALS: PetalSpec[] = [
  { id: 1, left: '6%', size: 16, duration: '15s', delay: '0s', driftX: '48px', spinDeg: '220deg', color: '#F4C430' },
  { id: 2, left: '16%', size: 13, duration: '19s', delay: '-4s', driftX: '-36px', spinDeg: '-260deg', color: '#FDE068' },
  { id: 3, left: '28%', size: 18, duration: '17s', delay: '-8s', driftX: '54px', spinDeg: '310deg', color: '#F4C430' },
  { id: 4, left: '42%', size: 14, duration: '21s', delay: '-2s', driftX: '-42px', spinDeg: '190deg', color: '#EAB308' },
  { id: 5, left: '56%', size: 16, duration: '16s', delay: '-11s', driftX: '38px', spinDeg: '-240deg', color: '#F7D254' },
  { id: 6, left: '68%', size: 15, duration: '20s', delay: '-6s', driftX: '-52px', spinDeg: '280deg', color: '#F4C430' },
  { id: 7, left: '81%', size: 17, duration: '18s', delay: '-9s', driftX: '44px', spinDeg: '-210deg', color: '#FDE068' },
  { id: 8, left: '92%', size: 13, duration: '14s', delay: '-3s', driftX: '-34px', spinDeg: '250deg', color: '#EAB308' },
  { id: 9, left: '35%', size: 12, duration: '22s', delay: '-14s', driftX: '30px', spinDeg: '-180deg', color: '#F7D254' },
  { id: 10, left: '74%', size: 14, duration: '16.5s', delay: '-12s', driftX: '-40px', spinDeg: '295deg', color: '#F4C430' },
];

export const FloatingPetals: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {AMBIENT_PETALS.map((petal) => (
        <span
          key={petal.id}
          className="animate-petal-drift absolute -top-8 block"
          style={
            {
              left: petal.left,
              width: `${petal.size}px`,
              height: `${Math.round(petal.size * 1.45)}px`,
              animationDuration: petal.duration,
              animationDelay: petal.delay,
              '--drift-x': petal.driftX,
              '--spin-deg': petal.spinDeg,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 24 34" fill="none" className="w-full h-full drop-shadow-[0_2px_4px_rgba(234,179,8,0.18)]">
            <path
              d="M12 1 C4 8, 1 20, 12 33 C23 20, 20 8, 12 1 Z"
              fill={petal.color}
              fillOpacity="0.82"
            />
            <path
              d="M12 4 C9.5 13, 9.5 22, 12 30"
              stroke="#FFFDF0"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>
        </span>
      ))}
    </div>
  );
};

interface BurstPetal {
  id: number;
  x: string;
  y: string;
  rot: string;
  delay: string;
  size: number;
  color: string;
}

const BURST_PETALS: BurstPetal[] = Array.from({ length: 24 }, (_, idx) => {
  const angle = (idx / 24) * Math.PI * 2;
  const dist = 120 + (idx % 4) * 65;
  const x = `${Math.round(Math.cos(angle) * dist)}px`;
  const y = `${Math.round(Math.sin(angle) * dist - 40)}px`;
  const rot = `${Math.round((idx % 2 === 0 ? 1 : -1) * (160 + idx * 14))}deg`;
  const colors = ['#F4C430', '#FDE068', '#EAB308', '#F9D968'];
  return {
    id: idx,
    x,
    y,
    rot,
    delay: `${(idx % 5) * 0.05}s`,
    size: 14 + (idx % 4) * 4,
    color: colors[idx % colors.length],
  };
});

export const PetalBurst: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) {
    return null;
  }
  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {BURST_PETALS.map((petal) => (
        <span
          key={petal.id}
          className="animate-petal-burst absolute block"
          style={
            {
              width: `${petal.size}px`,
              height: `${Math.round(petal.size * 1.45)}px`,
              animationDelay: petal.delay,
              '--burst-x': petal.x,
              '--burst-y': petal.y,
              '--burst-rot': petal.rot,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 24 34" fill="none" className="w-full h-full">
            <path d="M12 1 C4 8, 1 20, 12 33 C23 20, 20 8, 12 1 Z" fill={petal.color} />
          </svg>
        </span>
      ))}
    </div>
  );
};
