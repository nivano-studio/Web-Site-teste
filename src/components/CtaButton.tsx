import React from 'react';

interface CtaButtonProps {
  label: string;
  variant?: 'pink-70' | 'pink-75' | 'pink-compact' | 'cream-70';
  nodeId?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
  fullWidthMobile?: boolean;
}

export const CtaButton: React.FC<CtaButtonProps> = ({
  label,
  variant = 'pink-70',
  nodeId,
  onClick,
  style,
  fullWidthMobile = false,
}) => {
  const isCompact = variant === 'pink-compact';
  const isCream = variant === 'cream-70';
  const height = isCompact ? 37.829 : variant === 'pink-75' ? 75 : 70;

  return (
    <button
      type="button"
      data-node-id={nodeId}
      onClick={onClick}
      className="lp-cta-btn"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: isCompact ? '8.106px' : '15px',
        height: `${height}px`,
        padding: isCompact ? '9.727px 13.51px' : '18px 25px',
        borderRadius: isCompact ? '8.106px' : '15px',
        backgroundColor: isCream ? '#f5f5e8' : '#de9aa5',
        border: isCompact
          ? '5.404px solid rgba(222, 154, 165, 0.5)'
          : isCream
            ? '10px solid rgba(245, 245, 232, 0.5)'
            : '10px solid rgba(222, 154, 165, 0.5)',
        boxSizing: 'border-box',
        flexShrink: 0,
        width: fullWidthMobile ? '100%' : undefined,
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          lineHeight: 1.2,
          fontSize: isCompact ? '13.51px' : '25px',
          color: isCream ? '#4f4235' : '#f5f5e8',
          whiteSpace: 'nowrap',
          wordBreak: 'break-word',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: isCompact ? '11.619px' : '21.501px',
          height: isCompact ? '10.018px' : '18.537px',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            transform: 'rotate(-90deg) scaleY(-1)',
            width: isCompact ? '10.018px' : '18.537px',
            height: isCompact ? '11.619px' : '21.501px',
          }}
        >
          <img
            src={
              isCompact
                ? '/assets/arrow-white-sm.svg'
                : isCream
                  ? '/assets/arrow-brown.svg'
                  : '/assets/arrow-white.svg'
            }
            alt=""
            decoding="async"
            style={{
              display: 'block',
              width: isCompact ? '10.018px' : '18.537px',
              height: isCompact ? '11.619px' : '21.501px',
            }}
          />
        </span>
      </span>
    </button>
  );
};
