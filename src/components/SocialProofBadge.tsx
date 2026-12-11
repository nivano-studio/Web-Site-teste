import React from 'react';

interface SocialProofBadgeProps {
  variant: 'hero' | 'card';
  nodeId?: string;
}

export const SocialProofBadge: React.FC<SocialProofBadgeProps> = ({ variant, nodeId }) => {
  const isHero = variant === 'hero';
  const avatars = isHero
    ? [
        '/assets/avatar-1.png',
        '/assets/avatar-2.png',
        '/assets/avatar-3.png',
        '/assets/avatar-4.png',
      ]
    : [
        '/assets/avatar-card-1.png',
        '/assets/avatar-card-2.png',
        '/assets/avatar-card-3.png',
        '/assets/avatar-card-4.png',
      ];
  const stars = isHero
    ? [
        '/assets/star-hero-1.svg',
        '/assets/star-hero-2.svg',
        '/assets/star-hero-3.svg',
        '/assets/star-hero-4.svg',
        '/assets/star-hero-5.svg',
      ]
    : [
        '/assets/star-card-1.svg',
        '/assets/star-card-2.svg',
        '/assets/star-card-3.svg',
        '/assets/star-card-4.svg',
        '/assets/star-card-5.svg',
      ];

  const offsets = [0, 32.5, 65.01, 98.2];

  return (
    <div
      data-node-id={nodeId}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '11.721px',
        width: '288px',
        height: '45.802px',
      }}
    >
      <div style={{ position: 'relative', width: '144px', height: '45.802px', flexShrink: 0 }}>
        {avatars.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt=""
            decoding="async"
            style={{
              position: 'absolute',
              left: `${offsets[idx]}px`,
              top: 0,
              width: '45.802px',
              height: '45.802px',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        ))}
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          width: '132.279px',
          flexShrink: 0,
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '18.419px',
            lineHeight: 1.2,
            color: isHero ? '#f5f5e8' : '#4f4235',
            whiteSpace: 'nowrap',
            textTransform: 'uppercase',
          }}
        >
          +1000 criadores
        </p>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {stars.map((src, idx) => (
            <img
              key={src}
              src={src}
              alt=""
              decoding="async"
              style={{
                width: '20.093px',
                height: '20.093px',
                marginRight: idx < 4 ? '-4.186px' : '0px',
                display: 'block',
                flexShrink: 0,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
