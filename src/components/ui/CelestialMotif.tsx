interface CelestialMotifProps {
  variant?: 'star-divider' | 'crescent-constellation' | 'peach-clouds' | 'landscape-horizon';
  className?: string;
}

export function CelestialMotif({
  variant = 'star-divider',
  className = '',
}: CelestialMotifProps) {
  if (variant === 'star-divider') {
    return (
      <svg
        viewBox="0 0 180 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M8 12H68M112 12H172"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
        <circle cx="76" cy="12" r="1.4" fill="currentColor" fillOpacity="0.7" />
        <circle cx="104" cy="12" r="1.4" fill="currentColor" fillOpacity="0.7" />
        <path
          d="M90 4C91.5 8.1 93.9 10.5 98 12C93.9 13.5 91.5 15.9 90 20C88.5 15.9 86.1 13.5 82 12C86.1 10.5 88.5 8.1 90 4Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="90" cy="12" r="1.5" fill="currentColor" />
      </svg>
    );
  }

  if (variant === 'peach-clouds') {
    return (
      <svg
        viewBox="0 0 140 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        {/* Warm peach clouds silhouette */}
        <path
          d="M22 44H106C112.6 44 118 39 118 32.8C118 27.1 113.4 22.4 107.6 22.1C105.2 14.5 98.1 9 89.6 9C83.1 9 77.3 12.2 73.9 17.2C71.3 15.6 68.2 14.7 64.9 14.7C56.4 14.7 49.4 21 48.2 29.2C46.5 28.4 44.6 28 42.5 28C35.6 28 30 33.4 29.7 40.1C25.3 40.4 22 42 22 44Z"
          fill="#F3B98F"
          fillOpacity="0.28"
          stroke="#F3B98F"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        {/* Small glowing golden stars */}
        <path
          d="M24 14C24.8 16.5 26.5 18.2 29 19C26.5 19.8 24.8 21.5 24 24C23.2 21.5 21.5 19.8 19 19C21.5 18.2 23.2 16.5 24 14Z"
          fill="#F4C66D"
        />
        <circle cx="122" cy="14" r="1.8" fill="#F4C66D" />
        <circle cx="129" cy="24" r="1.2" fill="#FFE2C0" fillOpacity="0.85" />
      </svg>
    );
  }

  if (variant === 'landscape-horizon') {
    return (
      <svg
        viewBox="0 0 180 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        {/* Rolling olive-green evening hills */}
        <path
          d="M6 64C34 45 64 43 96 56C124 44 150 46 174 64H6Z"
          fill="#78805B"
          fillOpacity="0.32"
          stroke="#78805B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M42 64C72 48 106 49 144 64"
          stroke="#F4C66D"
          strokeWidth="0.9"
          strokeOpacity="0.5"
          strokeLinecap="round"
        />
        {/* Crescent moon & starlight above the ridge */}
        <path
          d="M126 16C120.8 17.5 117 22.3 117 28C117 34.9 122.6 40.5 129.5 40.5C133.7 40.5 137.4 38.4 139.6 35.2C133.9 35.7 128.8 31.3 128.8 25.5C128.8 21.8 130.7 18.6 133.5 16.8C131.1 15.8 128.5 15.4 126 16Z"
          fill="#F4C66D"
          fillOpacity="0.85"
        />
        <path
          d="M52 14C52.9 17.2 54.8 19.1 58 20C54.8 20.9 52.9 22.8 52 26C51.1 22.8 49.2 20.9 46 20C49.2 19.1 51.1 17.2 52 14Z"
          fill="#F4C66D"
        />
        <circle cx="84" cy="24" r="1.5" fill="#F3B98F" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Crescent moon */}
      <path
        d="M52 18C38.7 19.8 28.5 31.2 28.5 45C28.5 60 40.7 72.2 55.7 72.2C64.6 72.2 72.5 67.9 77.5 61.2C67.4 62.6 58 54.8 58 44.3C58 36.1 63.1 29.1 70.3 26.2C65.1 20.8 58.9 17.4 52 18Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.14"
        strokeLinejoin="round"
      />
      {/* Delicate constellation arc */}
      <path
        d="M22 28L38 20M68 18L80 28L76 42"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="2.5 3.5"
        strokeOpacity="0.55"
      />
      {/* Four-point star */}
      <path
        d="M72 34C73.1 38 75.5 40.4 79.5 41.5C75.5 42.6 73.1 45 72 49C70.9 45 68.5 42.6 64.5 41.5C68.5 40.4 70.9 38 72 34Z"
        fill="currentColor"
      />
      <circle cx="22" cy="28" r="1.6" fill="currentColor" fillOpacity="0.8" />
      <circle cx="68" cy="18" r="1.5" fill="currentColor" fillOpacity="0.75" />
    </svg>
  );
}
