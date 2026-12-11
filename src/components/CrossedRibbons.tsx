import React from 'react';

interface CrossedRibbonsProps {
  nodeId?: string;
  left?: number;
  top?: number;
}

const REPEATED_COUNT = 8;

const RibbonTrack: React.FC<{ bgColor: string }> = ({ bgColor }) => (
  <div
    style={{
      backgroundColor: bgColor,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '6.118px',
      padding: '18.353px 6.118px',
      width: '4235px',
      boxSizing: 'border-box',
    }}
  >
    <span
      style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: '30.588px',
        lineHeight: 1.05,
        color: '#f5f5e8',
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}
    >
      CRIADOR DE CONTEÚDO EM 30 DIAS
    </span>
    {Array.from({ length: REPEATED_COUNT }).map((_, idx) => (
      <div
        key={idx}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6.118px',
          flexShrink: 0,
        }}
      >
        <img
          src="/assets/flower-icon.webp"
          alt=""
          loading="lazy"
          decoding="async"
          style={{
            width: '33.035px',
            height: '33.295px',
            objectFit: 'cover',
            filter: 'drop-shadow(0px 1.083px 2.166px rgba(0, 0, 0, 0.25))',
            flexShrink: 0,
            pointerEvents: 'none',
          }}
        />
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '30.588px',
            lineHeight: 1.05,
            color: '#f5f5e8',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          CRIADOR DE CONTEÚDO EM 30 DIAS
        </span>
      </div>
    ))}
  </div>
);

export const CrossedRibbons: React.FC<CrossedRibbonsProps> = ({
  nodeId,
  left = -1193.004,
  top = 1899,
}) => {
  return (
    <div
      data-node-id={nodeId}
      style={{
        position: 'absolute',
        left: `${left}px`,
        top: `${top}px`,
        width: '4235.257px',
        height: '291.567px',
        pointerEvents: 'none',
      }}
    >
      {/* Pink ribbon behind (-3deg) */}
      <div
        style={{
          position: 'absolute',
          left: '0px',
          top: '50%',
          transform: 'translateY(-50%) rotate(-3deg)',
          transformOrigin: 'center center',
        }}
      >
        <RibbonTrack bgColor="#de9aa5" />
      </div>

      {/* Olive ribbon in front (+2deg) */}
      <div
        style={{
          position: 'absolute',
          left: '0px',
          top: '50%',
          transform: 'translateY(-50%) rotate(2deg)',
          transformOrigin: 'center center',
        }}
      >
        <RibbonTrack bgColor="#9a9e6a" />
      </div>
    </div>
  );
};
