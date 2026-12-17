import React from 'react';

export function CoquetteBowSvg({className = 'w-12 h-8'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left tail */}
      <path
        d="M56 38C45 48 34 62 24 72L35 74L44 65C50 56 54 46 58 40Z"
        fill="#8B1E24"
      />
      {/* Right tail */}
      <path
        d="M64 38C75 48 86 62 96 72L85 74L76 65C70 56 66 46 62 40Z"
        fill="#8B1E24"
      />
      {/* Left loop */}
      <path
        d="M57 36C45 18 18 10 12 24C6 38 28 48 56 39Z"
        fill="#B42832"
        stroke="#6E141B"
        strokeWidth="2"
      />
      <path
        d="M50 35C40 24 24 20 20 27C18 33 31 39 50 36Z"
        fill="#D94D58"
        opacity="0.45"
      />
      {/* Right loop */}
      <path
        d="M63 36C75 18 102 10 108 24C114 38 92 48 64 39Z"
        fill="#B42832"
        stroke="#6E141B"
        strokeWidth="2"
      />
      <path
        d="M70 35C80 24 96 20 100 27C102 33 89 39 70 36Z"
        fill="#D94D58"
        opacity="0.45"
      />
      {/* Center knot */}
      <rect
        x="51"
        y="28"
        width="18"
        height="16"
        rx="6"
        fill="#9E1F27"
        stroke="#6E141B"
        strokeWidth="2"
      />
    </svg>
  );
}

export function StrawberrySvg({className = 'w-10 h-10'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Stem */}
      <path
        d="M32 6C32 10 32 13 32 16"
        stroke="#3E6B38"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Berry body */}
      <path
        d="M32 58C22 54 12 41 13 27C14 18 22 15 32 16C42 15 50 18 51 27C52 41 42 54 32 58Z"
        fill="#C82D37"
        stroke="#7D1820"
        strokeWidth="2"
      />
      {/* Soft highlight */}
      <ellipse
        cx="22"
        cy="28"
        rx="3.5"
        ry="7"
        transform="rotate(-14 22 28)"
        fill="#E86B73"
        opacity="0.45"
      />
      {/* Calyx leaves */}
      <path
        d="M32 17C27 12 19 13 17 18C22 19 27 19 32 17Z"
        fill="#558B4B"
        stroke="#375C30"
        strokeWidth="1.5"
      />
      <path
        d="M32 17C37 12 45 13 47 18C42 19 37 19 32 17Z"
        fill="#558B4B"
        stroke="#375C30"
        strokeWidth="1.5"
      />
      <path
        d="M32 18C30 13 27 19 25 22C29 21 31 20 32 18Z"
        fill="#6BA360"
      />
      <path
        d="M32 18C34 13 37 19 39 22C35 21 33 20 32 18Z"
        fill="#6BA360"
      />
      {/* Seeds */}
      <circle cx="24" cy="28" r="1.2" fill="#FBE6C2" />
      <circle cx="32" cy="26" r="1.2" fill="#FBE6C2" />
      <circle cx="40" cy="28" r="1.2" fill="#FBE6C2" />
      <circle cx="22" cy="36" r="1.2" fill="#FBE6C2" />
      <circle cx="30" cy="35" r="1.2" fill="#FBE6C2" />
      <circle cx="38" cy="36" r="1.2" fill="#FBE6C2" />
      <circle cx="27" cy="44" r="1.2" fill="#FBE6C2" />
      <circle cx="35" cy="44" r="1.2" fill="#FBE6C2" />
      <circle cx="32" cy="50" r="1.2" fill="#FBE6C2" />
    </svg>
  );
}

export function HeartSvg({
  className = 'w-6 h-6',
  fill = '#B42832',
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 27.5C16 27.5 4.5 20.2 4.5 11.4C4.5 7.5 7.5 4.5 11.2 4.5C13.5 4.5 15.1 5.7 16 7.3C16.9 5.7 18.5 4.5 20.8 4.5C24.5 4.5 27.5 7.5 27.5 11.4C27.5 20.2 16 27.5 16 27.5Z"
        fill={fill}
      />
    </svg>
  );
}

export function WaxSealSvg({className = 'w-16 h-16'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M40 5C45 5 49 7.5 53 7C58 6.5 63 10 65.5 14.5C68 19 73 22 74 27C75 32 72.5 36.5 73.5 41.5C74.5 46.5 72 52 68 55.5C64 59 62 65 57.5 67.5C53 70 47.5 69 43 72C38.5 75 32.5 73 28 71C23.5 69 18 68.5 14.5 64C11 59.5 11 53.5 8 49C5 44.5 6.5 38.5 7 34C7.5 29.5 6 24 9.5 19.5C13 15 18 14 22 10.5C26 7 35 5 40 5Z"
        fill="#8B1E24"
        stroke="#5E1016"
        strokeWidth="2"
      />
      <circle
        cx="40"
        cy="40"
        r="24"
        fill="#9E242C"
        stroke="#6B1319"
        strokeWidth="2"
      />
      <circle
        cx="40"
        cy="40"
        r="20"
        stroke="#C4464E"
        strokeWidth="1"
        opacity="0.55"
      />
      <path
        d="M40 51C40 51 29 44.2 29 36.2C29 32.8 31.6 30 34.8 30C37.1 30 38.8 31.3 40 33C41.2 31.3 42.9 30 45.2 30C48.4 30 51 32.8 51 36.2C51 44.2 40 51 40 51Z"
        fill="#F6DDE0"
      />
    </svg>
  );
}

const AMBIENT_HEARTS = [
  {left: '6%', size: 'w-5 h-5', dur: '14s', delay: '0s', color: '#C8323B', opacity: 'opacity-25'},
  {left: '16%', size: 'w-4 h-4', dur: '17s', delay: '3s', color: '#D87580', opacity: 'opacity-30'},
  {left: '28%', size: 'w-6 h-6', dur: '15s', delay: '6s', color: '#A8242B', opacity: 'opacity-20'},
  {left: '44%', size: 'w-4 h-4', dur: '18s', delay: '2s', color: '#C8323B', opacity: 'opacity-25'},
  {left: '58%', size: 'w-5 h-5', dur: '16s', delay: '8s', color: '#D87580', opacity: 'opacity-25'},
  {left: '73%', size: 'w-6 h-6', dur: '13s', delay: '1.5s', color: '#8B1E24', opacity: 'opacity-20'},
  {left: '86%', size: 'w-4 h-4', dur: '19s', delay: '5s', color: '#C8323B', opacity: 'opacity-30'},
  {left: '93%', size: 'w-5 h-5', dur: '15s', delay: '9s', color: '#D87580', opacity: 'opacity-20'},
];

export function FloatingHeartsBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {AMBIENT_HEARTS.map((item, idx) => (
        <div
          key={idx}
          className={`absolute -bottom-12 animate-float-heart ${item.opacity}`}
          style={
            {
              left: item.left,
              '--dur': item.dur,
              '--delay': item.delay,
            } as React.CSSProperties
          }
        >
          {idx % 3 === 0 ? (
            <StrawberrySvg className={item.size} />
          ) : (
            <HeartSvg className={item.size} fill={item.color} />
          )}
        </div>
      ))}
    </div>
  );
}
