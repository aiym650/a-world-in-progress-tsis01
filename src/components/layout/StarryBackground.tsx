interface StarSpec {
  id: number;
  top: string;
  left: string;
  size: number;
  delay: string;
  duration: string;
  tint: 'gold' | 'cream' | 'peach';
}

const TINY_STARS: ReadonlyArray<StarSpec> = [
  { id: 1, top: '4%', left: '7%', size: 2, delay: '0.2s', duration: '5.2s', tint: 'gold' },
  { id: 2, top: '7%', left: '19%', size: 1.5, delay: '1.8s', duration: '6.4s', tint: 'cream' },
  { id: 3, top: '3%', left: '34%', size: 2, delay: '0.9s', duration: '4.8s', tint: 'gold' },
  { id: 4, top: '9%', left: '48%', size: 1.5, delay: '2.5s', duration: '7.1s', tint: 'cream' },
  { id: 5, top: '5%', left: '63%', size: 2.5, delay: '1.1s', duration: '5.6s', tint: 'gold' },
  { id: 6, top: '11%', left: '78%', size: 1.5, delay: '3.0s', duration: '6.2s', tint: 'peach' },
  { id: 7, top: '6%', left: '91%', size: 2, delay: '0.4s', duration: '5.9s', tint: 'gold' },
  { id: 8, top: '15%', left: '12%', size: 1.5, delay: '2.1s', duration: '6.8s', tint: 'cream' },
  { id: 9, top: '18%', left: '27%', size: 2, delay: '0.6s', duration: '5.1s', tint: 'gold' },
  { id: 10, top: '14%', left: '43%', size: 1.5, delay: '1.5s', duration: '7.4s', tint: 'gold' },
  { id: 11, top: '20%', left: '57%', size: 2, delay: '2.8s', duration: '5.4s', tint: 'cream' },
  { id: 12, top: '17%', left: '71%', size: 2.5, delay: '0.7s', duration: '6.1s', tint: 'gold' },
  { id: 13, top: '22%', left: '86%', size: 1.5, delay: '1.9s', duration: '4.9s', tint: 'peach' },
  { id: 14, top: '26%', left: '5%', size: 2, delay: '3.2s', duration: '6.5s', tint: 'gold' },
  { id: 15, top: '29%', left: '22%', size: 1.5, delay: '1.2s', duration: '5.7s', tint: 'cream' },
  { id: 16, top: '28%', left: '38%', size: 2, delay: '2.4s', duration: '7.2s', tint: 'gold' },
  { id: 17, top: '31%', left: '53%', size: 1.5, delay: '0.5s', duration: '5.0s', tint: 'gold' },
  { id: 18, top: '27%', left: '66%', size: 2, delay: '1.7s', duration: '6.3s', tint: 'cream' },
  { id: 19, top: '33%', left: '81%', size: 2, delay: '2.9s', duration: '5.5s', tint: 'gold' },
  { id: 20, top: '30%', left: '94%', size: 1.5, delay: '0.8s', duration: '6.9s', tint: 'cream' },
  { id: 21, top: '38%', left: '10%', size: 2.5, delay: '1.4s', duration: '5.8s', tint: 'gold' },
  { id: 22, top: '42%', left: '29%', size: 1.5, delay: '2.6s', duration: '6.6s', tint: 'peach' },
  { id: 23, top: '40%', left: '46%', size: 2, delay: '0.3s', duration: '4.7s', tint: 'gold' },
  { id: 24, top: '44%', left: '61%', size: 1.5, delay: '1.9s', duration: '7.0s', tint: 'cream' },
  { id: 25, top: '39%', left: '75%', size: 2, delay: '3.1s', duration: '5.3s', tint: 'gold' },
  { id: 26, top: '45%', left: '89%', size: 2, delay: '1.0s', duration: '6.0s', tint: 'gold' },
  { id: 27, top: '51%', left: '4%', size: 1.5, delay: '2.2s', duration: '6.4s', tint: 'cream' },
  { id: 28, top: '54%', left: '17%', size: 2, delay: '0.7s', duration: '5.1s', tint: 'gold' },
  { id: 29, top: '52%', left: '36%', size: 2, delay: '1.6s', duration: '7.3s', tint: 'gold' },
  { id: 30, top: '56%', left: '51%', size: 1.5, delay: '2.7s', duration: '5.6s', tint: 'peach' },
  { id: 31, top: '53%', left: '69%', size: 2.5, delay: '0.4s', duration: '6.2s', tint: 'gold' },
  { id: 32, top: '58%', left: '84%', size: 1.5, delay: '1.8s', duration: '4.9s', tint: 'cream' },
  { id: 33, top: '63%', left: '8%', size: 2, delay: '2.5s', duration: '6.7s', tint: 'gold' },
  { id: 34, top: '67%', left: '24%', size: 1.5, delay: '0.9s', duration: '5.4s', tint: 'cream' },
  { id: 35, top: '65%', left: '41%', size: 2, delay: '2.0s', duration: '6.1s', tint: 'gold' },
  { id: 36, top: '69%', left: '58%', size: 1.5, delay: '1.3s', duration: '7.5s', tint: 'gold' },
  { id: 37, top: '64%', left: '73%', size: 2, delay: '3.0s', duration: '5.2s', tint: 'peach' },
  { id: 38, top: '68%', left: '92%', size: 2, delay: '0.6s', duration: '6.0s', tint: 'gold' },
  { id: 39, top: '74%', left: '14%', size: 2, delay: '1.7s', duration: '5.8s', tint: 'gold' },
  { id: 40, top: '78%', left: '31%', size: 1.5, delay: '2.9s', duration: '6.5s', tint: 'cream' },
  { id: 41, top: '76%', left: '49%', size: 2.5, delay: '0.5s', duration: '5.0s', tint: 'gold' },
  { id: 42, top: '80%', left: '64%', size: 1.5, delay: '2.1s', duration: '6.9s', tint: 'cream' },
  { id: 43, top: '75%', left: '80%', size: 2, delay: '1.1s', duration: '5.5s', tint: 'gold' },
  { id: 44, top: '83%', left: '95%', size: 1.5, delay: '2.4s', duration: '6.3s', tint: 'peach' },
  { id: 45, top: '87%', left: '6%', size: 2, delay: '0.8s', duration: '5.7s', tint: 'gold' },
  { id: 46, top: '91%', left: '21%', size: 1.5, delay: '1.5s', duration: '7.1s', tint: 'cream' },
  { id: 47, top: '89%', left: '37%', size: 2, delay: '2.8s', duration: '5.3s', tint: 'gold' },
  { id: 48, top: '93%', left: '55%', size: 1.5, delay: '0.3s', duration: '6.6s', tint: 'gold' },
  { id: 49, top: '90%', left: '72%', size: 2, delay: '1.9s', duration: '4.8s', tint: 'cream' },
  { id: 50, top: '94%', left: '87%', size: 2.5, delay: '2.6s', duration: '6.0s', tint: 'gold' },
];

interface GlowingStarSpec {
  id: number;
  top: string;
  left: string;
  size: number;
  delay: string;
  duration: string;
}

const GLOWING_STARS: ReadonlyArray<GlowingStarSpec> = [
  { id: 1, top: '11%', left: '15%', size: 16, delay: '0.4s', duration: '6.5s' },
  { id: 2, top: '19%', left: '88%', size: 20, delay: '1.9s', duration: '7.5s' },
  { id: 3, top: '36%', left: '6%', size: 14, delay: '1.1s', duration: '6.0s' },
  { id: 4, top: '48%', left: '93%', size: 18, delay: '2.4s', duration: '7.0s' },
  { id: 5, top: '68%', left: '11%', size: 15, delay: '0.8s', duration: '6.8s' },
  { id: 6, top: '84%', left: '89%', size: 18, delay: '1.6s', duration: '7.2s' },
];

export function StarryBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Subtle deep-blue twilight nebula gradients */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 50% at 78% 14%, rgba(32, 57, 87, 0.72) 0%, transparent 68%), radial-gradient(ellipse 65% 45% at 14% 48%, rgba(32, 57, 87, 0.52) 0%, transparent 70%), radial-gradient(ellipse 70% 50% at 62% 88%, rgba(32, 57, 87, 0.65) 0%, transparent 72%)',
        }}
      />

      {/* Soft distant peach-gold horizon glow */}
      <div
        className="absolute -top-32 right-[10%] w-[520px] h-[360px] rounded-full opacity-[0.07] blur-3xl"
        style={{ background: 'radial-gradient(circle, #F3B98F 0%, #F4C66D 45%, transparent 75%)' }}
      />
      <div
        className="absolute bottom-[-120px] left-[8%] w-[460px] h-[320px] rounded-full opacity-[0.06] blur-3xl"
        style={{ background: 'radial-gradient(circle, #F3B98F 0%, transparent 75%)' }}
      />

      {/* Delicate celestial constellation arcs in outer sky margins */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-25"
      >
        <path
          d="M1120 96 L1195 142 L1278 118 L1344 176"
          stroke="#F4C66D"
          strokeWidth="0.75"
          strokeDasharray="3 5"
          strokeOpacity="0.45"
        />
        <circle cx="1120" cy="96" r="2" fill="#F4C66D" fillOpacity="0.7" />
        <circle cx="1195" cy="142" r="2.2" fill="#FFE2C0" fillOpacity="0.75" />
        <circle cx="1278" cy="118" r="1.8" fill="#F4C66D" fillOpacity="0.65" />
        <circle cx="1344" cy="176" r="2.4" fill="#F4C66D" fillOpacity="0.8" />

        <path
          d="M72 465 L126 512 L94 584 L164 622"
          stroke="#F4C66D"
          strokeWidth="0.75"
          strokeDasharray="3 5"
          strokeOpacity="0.4"
        />
        <circle cx="72" cy="465" r="1.8" fill="#FFE2C0" fillOpacity="0.65" />
        <circle cx="126" cy="512" r="2.2" fill="#F4C66D" fillOpacity="0.75" />
        <circle cx="94" cy="584" r="1.8" fill="#F3B98F" fillOpacity="0.65" />
        <circle cx="164" cy="622" r="2" fill="#F4C66D" fillOpacity="0.7" />
      </svg>

      {/* Tiny delicate twinkling golden & cream stars */}
      {TINY_STARS.map((star) => {
        const bgClass =
          star.tint === 'gold'
            ? 'bg-starlight-gold'
            : star.tint === 'peach'
              ? 'bg-peach-clouds'
              : 'bg-warm-cream';

        return (
          <span
            key={star.id}
            className={`absolute rounded-full ${bgClass} animate-star-twinkle`}
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              animationDuration: star.duration,
              boxShadow:
                star.tint === 'gold' ? '0 0 6px rgba(244, 198, 109, 0.55)' : undefined,
            }}
          />
        );
      })}

      {/* Larger glowing 4-point decorative stars */}
      {GLOWING_STARS.map((star) => (
        <span
          key={star.id}
          className="absolute animate-star-halo"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        >
          <span
            className="absolute inset-0 rounded-full blur-[5px] opacity-45"
            style={{ backgroundColor: '#F4C66D' }}
          />
          <svg viewBox="0 0 24 24" fill="none" className="relative w-full h-full">
            <path
              d="M12 2C12.7 7.6 16.4 11.3 22 12C16.4 12.7 12.7 16.4 12 22C11.3 16.4 7.6 12.7 2 12C7.6 11.3 11.3 7.6 12 2Z"
              fill="#F4C66D"
            />
            <circle cx="12" cy="12" r="1.8" fill="#FFE2C0" />
          </svg>
        </span>
      ))}
    </div>
  );
}
