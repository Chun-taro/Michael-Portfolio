import React from 'react';
import './StarfieldBackground.css';

const TWINKLE_STARS = [
  { top: '8%', left: '12%', size: 2, delay: '0s', duration: '4s' },
  { top: '14%', left: '28%', size: 1.5, delay: '1.2s', duration: '5s' },
  { top: '10%', left: '54%', size: 2, delay: '0.6s', duration: '4.5s' },
  { top: '18%', left: '72%', size: 1.5, delay: '2.1s', duration: '6s' },
  { top: '6%', left: '88%', size: 2, delay: '0.4s', duration: '4.2s' },
  { top: '26%', left: '18%', size: 1.5, delay: '1.8s', duration: '5.5s' },
  { top: '30%', left: '42%', size: 2, delay: '2.7s', duration: '4.8s' },
  { top: '24%', left: '64%', size: 1.5, delay: '0.9s', duration: '5.2s' },
  { top: '34%', left: '84%', size: 2, delay: '1.5s', duration: '4.6s' },
  { top: '42%', left: '9%', size: 1.5, delay: '2.4s', duration: '5.8s' },
  { top: '48%', left: '33%', size: 2, delay: '0.3s', duration: '4.4s' },
  { top: '44%', left: '58%', size: 1.5, delay: '1.9s', duration: '5.1s' },
  { top: '52%', left: '78%', size: 2, delay: '2.9s', duration: '4.9s' },
  { top: '58%', left: '22%', size: 1.5, delay: '1.1s', duration: '5.6s' },
  { top: '64%', left: '47%', size: 2, delay: '0.7s', duration: '4.3s' },
  { top: '60%', left: '91%', size: 1.5, delay: '2.2s', duration: '5.4s' },
  { top: '72%', left: '14%', size: 2, delay: '1.6s', duration: '4.7s' },
  { top: '76%', left: '39%', size: 1.5, delay: '0.5s', duration: '5.9s' },
  { top: '70%', left: '68%', size: 2, delay: '2.5s', duration: '4.1s' },
  { top: '82%', left: '82%', size: 1.5, delay: '1.3s', duration: '5.3s' },
  { top: '88%', left: '26%', size: 2, delay: '2.8s', duration: '4.6s' },
  { top: '90%', left: '55%', size: 1.5, delay: '0.8s', duration: '5.7s' },
  { top: '86%', left: '94%', size: 2, delay: '1.7s', duration: '4.4s' },
  { top: '38%', left: '95%', size: 1.5, delay: '3.1s', duration: '5.2s' },
];

const SHOOTING_STARS = [
  { top: '-5%', left: '75%', delay: '0s', duration: '6.5s', length: '140px' },
  { top: '8%', left: '95%', delay: '2.4s', duration: '7.5s', length: '170px' },
  { top: '-8%', left: '45%', delay: '4.8s', duration: '8.2s', length: '125px' },
  { top: '22%', left: '102%', delay: '6.5s', duration: '7.0s', length: '155px' },
  { top: '-4%', left: '62%', delay: '9.0s', duration: '8.8s', length: '135px' },
  { top: '35%', left: '98%', delay: '11.2s', duration: '7.8s', length: '160px' },
  { top: '12%', left: '30%', delay: '13.5s', duration: '9.2s', length: '120px' },
];

const StarfieldBackground = () => {
  return (
    <div className="starfield-bg" aria-hidden="true">
      {/* Subtle twinkling ambient stars */}
      {TWINKLE_STARS.map((star, idx) => (
        <span
          key={`twinkle-${idx}`}
          className="twinkle-star"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}

      {/* Falling / shooting stars */}
      {SHOOTING_STARS.map((meteor, idx) => (
        <span
          key={`meteor-${idx}`}
          className="shooting-star"
          style={{
            top: meteor.top,
            left: meteor.left,
            width: meteor.length,
            animationDelay: meteor.delay,
            animationDuration: meteor.duration,
          }}
        />
      ))}
    </div>
  );
};

export default StarfieldBackground;
