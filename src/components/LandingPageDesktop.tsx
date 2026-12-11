import React, { useEffect, useRef, useState } from 'react';
import {
  CHECKLIST_ITEMS,
  FAQ_ITEMS,
  MONETIZE_CARDS,
  PROGRAM_MODULES,
  STACK_ROWS,
  SUMMARY_FEATURES,
  TESTIMONIAL_VIDEOS,
} from '../data/landingData';
import { CrossedRibbons } from './CrossedRibbons';
import { CtaButton } from './CtaButton';
import { SocialProofBadge } from './SocialProofBadge';
import { useScrollReveal } from '../hooks/useScrollReveal';

const revealDelay = (ms: number): React.CSSProperties =>
  ms > 0 ? ({ '--reveal-delay': `${ms}ms` } as React.CSSProperties) : {};

interface LandingPageDesktopProps {
  openModules: Record<string, boolean>;
  onToggleModule: (id: string) => void;
  openFaqs: Record<string, boolean>;
  onToggleFaq: (id: string) => void;
  onCtaClick: () => void;
  onWhatsappClick: () => void;
  onVideoClick: (label: string) => void;
  stageScale?: number;
}

const DEFAULT_MODULES_HEIGHT = 1288.193;
const DEFAULT_FAQ_HEIGHT = 967.316;

export const LandingPageDesktop: React.FC<LandingPageDesktopProps> = ({
  openModules,
  onToggleModule,
  openFaqs,
  onToggleFaq,
  onCtaClick,
  onWhatsappClick,
  onVideoClick,
  stageScale = 1,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const floatingBarRef = useRef<HTMLDivElement | null>(null);
  const modulesRef = useRef<HTMLDivElement | null>(null);
  const faqRef = useRef<HTMLDivElement | null>(null);
  const [modDelta, setModDelta] = useState(0);
  const [faqDelta, setFaqDelta] = useState(0);

  useEffect(() => {
    const updateMod = () => {
      if (!modulesRef.current) return;
      const h = modulesRef.current.offsetHeight;
      const delta = Math.abs(h - DEFAULT_MODULES_HEIGHT) < 2 ? 0 : h - DEFAULT_MODULES_HEIGHT;
      setModDelta(delta);
    };
    const updateFaq = () => {
      if (!faqRef.current) return;
      const h = faqRef.current.offsetHeight;
      const delta = Math.abs(h - DEFAULT_FAQ_HEIGHT) < 2 ? 0 : h - DEFAULT_FAQ_HEIGHT;
      setFaqDelta(delta);
    };
    updateMod();
    updateFaq();
    const ro = new ResizeObserver(() => {
      updateMod();
      updateFaq();
    });
    if (modulesRef.current) ro.observe(modulesRef.current);
    if (faqRef.current) ro.observe(faqRef.current);
    return () => ro.disconnect();
  }, [openModules, openFaqs]);

  const totalHeight = 13044 + modDelta + faqDelta;
  const totalHeightRef = useRef(totalHeight);
  totalHeightRef.current = totalHeight;
  const floatingOffsetRef = useRef(0);
  const floatingSyncRef = useRef<(() => void) | null>(null);

  useScrollReveal(stageRef, totalHeight);

  useEffect(() => {
    const BASE_TOP = 752;
    const BAR_HEIGHT = 76.202;
    const VIEWPORT_BOTTOM_PAD = 24;

    let targetOffsetY = 0;
    let rafId: number | null = null;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const computeTargetOffset = () => {
      if (window.scrollY <= 2) return 0;
      const stageEl = stageRef.current;
      if (!stageEl) return 0;
      const stageRect = stageEl.getBoundingClientRect();
      const actualScale = stageRect.width > 0 ? stageRect.width / 1920 : 1;
      const maxViewportTop = Math.max(
        24,
        window.innerHeight - BAR_HEIGHT * actualScale - VIEWPORT_BOTTOM_PAD,
      );
      const desiredViewportTop = Math.min(BASE_TOP * actualScale, maxViewportTop);
      const desiredStageY = (desiredViewportTop - stageRect.top) / actualScale;
      const maxStageOffset = Math.max(0, totalHeightRef.current - BASE_TOP - BAR_HEIGHT - 24);
      return Math.max(0, Math.min(desiredStageY - BASE_TOP, maxStageOffset));
    };

    const applyBarStyle = (offsetY: number) => {
      const barEl = floatingBarRef.current;
      if (!barEl) return;
      barEl.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
      if (offsetY > 4) {
        barEl.style.boxShadow =
          'inset 0 0 0 1px rgba(79, 66, 53, 0.14), 0px 14px 34px rgba(79, 66, 53, 0.28), 0px 4px 12px rgba(0, 0, 0, 0.14)';
      } else {
        barEl.style.boxShadow = 'none';
      }
    };

    const step = () => {
      const diff = targetOffsetY - floatingOffsetRef.current;
      if (reducedMotion || Math.abs(diff) < 0.08) {
        floatingOffsetRef.current = targetOffsetY;
        applyBarStyle(floatingOffsetRef.current);
        rafId = null;
        return;
      }
      floatingOffsetRef.current += diff * 0.14;
      applyBarStyle(floatingOffsetRef.current);
      rafId = window.requestAnimationFrame(step);
    };

    const scheduleUpdate = () => {
      targetOffsetY = computeTargetOffset();
      if (rafId === null) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    floatingSyncRef.current = scheduleUpdate;
    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      floatingSyncRef.current = null;
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    floatingSyncRef.current?.();
  }, [totalHeight, stageScale]);

  return (
    <div
      ref={stageRef}
      data-node-id="1:2"
      data-name="LP -Paula"
      style={{
        position: 'relative',
        width: '1920px',
        height: `${totalHeight}px`,
        backgroundColor: '#648bb2',
        overflow: 'hidden',
      }}
    >
      {/* Layer 1 (1:3) — 123HERO 1 */}
      <div
        data-node-id="1:3"
        data-name="123HERO 1"
        data-reveal="zoom-soft"
        style={{
          position: 'absolute',
          left: '0px',
          top: '2.55px',
          width: '1919.5px',
          height: '854.899px',
          zIndex: 1,
        }}
      >
        <img
          src="/assets/hero-1.webp"
          alt="Paula Fukuda"
          fetchPriority="high"
          decoding="async"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            pointerEvents: 'none',
            display: 'block',
          }}
        />
      </div>

      {/* Layer 2 (1:4) — Frame 1171275773 (FAQ section container + bg curve + crossed ribbons) */}
      <div
        data-node-id="1:4"
        style={{
          position: 'absolute',
          left: '35px',
          top: `${11537.512 + modDelta}px`,
          width: '1850px',
          height: `${1456 + Math.max(0, faqDelta)}px`,
          backgroundColor: '#f5f5e8',
          borderRadius: '55px',
          overflow: 'hidden',
          zIndex: 2,
        }}
      >
        {/* 1:5 — FAQ Background Wave */}
        <div
          data-node-id="1:5"
          style={{
            position: 'absolute',
            left: '-476.953px',
            top: '137px',
            width: '2769.677px',
            height: '2802.583px',
            pointerEvents: 'none',
          }}
        >
          <img
            src="/assets/faq-bg-curve.svg"
            alt=""
            loading="lazy"
            decoding="async"
            style={{ display: 'block', width: '2769.677px', height: '2802.583px' }}
          />
        </div>

        {/* 1:7 — Crossed Marquee Ribbons */}
        <CrossedRibbons nodeId="1:7" left={-1210} top={-28.829} />
      </div>

      {/* Layer 3 (1:61) — 1.HERO3 1 */}
      <div
        data-node-id="1:61"
        data-name="1.HERO3 1"
        data-reveal="zoom-soft"
        style={{
          position: 'absolute',
          left: '34px',
          top: '1619px',
          width: '1916px',
          height: '853.34px',
          zIndex: 3,
        }}
      >
        <img
          src="/assets/hero-3.webp"
          alt="Paula Fukuda com microfone"
          loading="lazy"
          decoding="async"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            pointerEvents: 'none',
            display: 'block',
          }}
        />
      </div>

      {/* Layer 4 (1:62) — Bottom Background Curve Vector */}
      <div
        data-node-id="1:62"
        data-name="Vector"
        style={{
          position: 'absolute',
          left: '982.321px',
          top: `${11253.982 + modDelta}px`,
          width: '2010.02px',
          height: '2089.69px',
          transformOrigin: '0 0',
          transform: 'rotate(127.2deg) scaleX(-1)',
          pointerEvents: 'none',
          zIndex: 4,
        }}
      >
        <img
          src="/assets/bg-curve-mid.svg"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ display: 'block', width: '2010.02px', height: '2089.69px' }}
        />
      </div>

      {/* Layer 5 (1:63) — Mid Background Curve Vector */}
      <div
        data-node-id="1:63"
        data-name="Vector"
        style={{
          position: 'absolute',
          left: '982.321px',
          top: '4008.03px',
          width: '2010.02px',
          height: '2089.69px',
          transformOrigin: '0 0',
          transform: 'rotate(52.8deg)',
          pointerEvents: 'none',
          zIndex: 5,
        }}
      >
        <img
          src="/assets/bg-curve-mid.svg"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ display: 'block', width: '2010.02px', height: '2089.69px' }}
        />
      </div>

      {/* Layer 6 (1:64) — Top Background Curve Vector */}
      <div
        data-node-id="1:64"
        style={{
          position: 'absolute',
          left: '-431px',
          top: '-1076px',
          width: '1695px',
          height: '2836px',
          pointerEvents: 'none',
          zIndex: 6,
        }}
      >
        <div
          data-node-id="1:65"
          style={{
            position: 'absolute',
            left: '0px',
            top: '0px',
            width: '2874.476px',
            height: '2836.431px',
          }}
        >
          <img
            src="/assets/bg-curve-top.svg"
            alt=""
            decoding="async"
            style={{ display: 'block', width: '2874.476px', height: '2836.431px' }}
          />
        </div>
      </div>

      {/* Layer 7 (1:67) — 123HERO 2 */}
      <div
        data-node-id="1:67"
        data-name="123HERO 2"
        data-reveal="zoom-soft"
        style={{
          position: 'absolute',
          left: '0px',
          top: '3358px',
          width: '1919.5px',
          height: '854.899px',
          zIndex: 7,
        }}
      >
        <img
          src="/assets/hero-2.webp"
          alt="Paula Fukuda"
          loading="lazy"
          decoding="async"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            pointerEvents: 'none',
            display: 'block',
          }}
        />
      </div>

      {/* Layer 8 (1:68) — PREGUNTAS Y RESPUESTAS Heading */}
      <div
        data-node-id="1:68"
        data-reveal="left"
        style={{
          ...revealDelay(60),
          position: 'absolute',
          left: '321px',
          top: `${11826.412 + modDelta}px`,
          width: '359px',
          height: '104px',
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '50px',
          lineHeight: 1.05,
          color: '#4f4235',
          textTransform: 'uppercase',
          zIndex: 8,
        }}
      >
        <p style={{ lineHeight: 1.05 }}>PERGUNTAS </p>
        <p style={{ lineHeight: 1.05, color: '#de9aa5' }}>E RESPOSTAS</p>
      </div>

      {/* Layer 9 (1:69) — Frame 43 (Offer Stack & Pricing) */}
      <div
        id="oferta"
        data-node-id="1:69"
        style={{
          position: 'absolute',
          left: '402px',
          top: `${9052.512 + modDelta}px`,
          width: '1116px',
          height: '1514px',
          display: 'flex',
          flexDirection: 'column',
          gap: '60px',
          alignItems: 'center',
          zIndex: 9,
        }}
      >
        <p
          data-node-id="1:70"
          data-reveal="up"
          style={{
            width: '818px',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '50px',
            lineHeight: 1.05,
            textAlign: 'center',
            color: '#f5f5e8',
            textShadow: '0px 2px 4px rgba(0, 0, 0, 0.25)',
            textTransform: 'uppercase',
          }}
        >
          <span style={{ color: '#f1eabb' }}>
            ISSO É TUDO O QUE VOCÊ LEVA SE ENTRAR HOJE MESMO
          </span>
          {' NO "CRIADOR DE CONTEÚDO EM 30 DIAS"'}
        </p>

        <div
          data-node-id="1:71"
          data-reveal="pop"
          style={{
            ...revealDelay(80),
            position: 'relative',
            width: '908px',
            height: '1298px',
            borderRadius: '35px',
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          <div
            data-node-id="1:72"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: '908px',
              height: '1298px',
              backgroundColor: '#f5f5e8',
              borderRadius: '35px',
              padding: '60px 45px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '44px',
            }}
          >
            {/* Stack List + Total Bar */}
            <div
              data-node-id="1:73"
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '30px',
                alignItems: 'flex-start',
              }}
            >
              <div
                data-node-id="1:74"
                style={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '15px',
                  alignItems: 'flex-start',
                }}
              >
                {STACK_ROWS.map((row, idx) => (
                  <div
                    key={row.id}
                    data-node-id={row.nodeId}
                    data-reveal="up"
                    style={{
                      ...revealDelay(Math.min(idx * 40, 360)),
                      width: '818px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '65px',
                    }}
                  >
                    <div
                      style={{
                        flex: '1 0 0',
                        minWidth: 0,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '15px',
                      }}
                    >
                      {row.kind === 'check' ? (
                        <img
                          src="/assets/arrow-olive-sm.svg"
                          alt=""
                          loading="lazy"
                          decoding="async"
                          style={{ width: '38px', height: '38px', flexShrink: 0, display: 'block' }}
                        />
                      ) : (
                        <div
                          style={{
                            width: '38px',
                            height: '38px',
                            borderRadius: '8.727px',
                            backgroundColor: '#f1eabb',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            fontSize: '18.522px',
                            lineHeight: 1.05,
                          }}
                        >
                          🎁
                        </div>
                      )}
                      <p
                        style={{
                          flex: '1 0 0',
                          minWidth: 0,
                          fontFamily: 'var(--font-sans)',
                          fontWeight: 700,
                          fontSize: '18px',
                          lineHeight: 1.2,
                          color: '#4f4235',
                        }}
                      >
                        {row.text}
                      </p>
                    </div>
                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 700,
                        fontStyle: 'italic',
                        fontSize: '16px',
                        lineHeight: 1.2,
                        color: '#4f4235',
                        textTransform: 'uppercase',
                        whiteSpace: 'nowrap',
                        flexShrink: 0,
                      }}
                    >
                      {row.valueLabel}
                    </p>
                  </div>
                ))}
              </div>

              {/* TOTAL: $1592 USD with pink strike */}
              <div
                data-node-id="1:144"
                data-reveal="pop"
                style={{
                  ...revealDelay(160),
                  width: '818px',
                  backgroundColor: '#4f4235',
                  borderRadius: '15px',
                  padding: '20px 30px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  data-node-id="1:146"
                  style={{ position: 'relative', width: '233px', height: '31px' }}
                >
                  <p
                    data-node-id="1:147"
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 700,
                      fontSize: '26px',
                      lineHeight: 1.2,
                      color: '#f5f5e8',
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    TOTAL: $1592 USD
                  </p>
                  <div
                    data-node-id="1:148"
                    style={{
                      position: 'absolute',
                      left: '96px',
                      top: '4.5px',
                      width: '134.5px',
                      height: '20px',
                    }}
                  >
                    <img
                      src="/assets/strike-pink.svg"
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{
                        position: 'absolute',
                        left: '-0.16%',
                        top: '-7.42%',
                        width: '100.32%',
                        height: '114.84%',
                        display: 'block',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Price CTA Block */}
            <div
              data-node-id="1:149"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '30px',
              }}
            >
              <p
                data-node-id="1:150"
                data-reveal="up"
                style={{
                  ...revealDelay(90),
                  width: '546px',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '35px',
                  lineHeight: 1.05,
                  textAlign: 'center',
                  color: '#4f4235',
                  textTransform: 'uppercase',
                }}
              >
                Seu investimento no Criador de Conteúdo em 30 Dias SOMENTE HOJE
              </p>
              <p
                data-node-id="1:151"
                data-reveal="price"
                style={{
                  ...revealDelay(200),
                  width: '818px',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '120px',
                  lineHeight: 1.05,
                  textAlign: 'center',
                  color: '#9a9e6a',
                  textTransform: 'uppercase',
                }}
              >
                $397 USD
              </p>
              <CtaButton
                nodeId="1:152"
                label="QUERO ACESSAR AGORA!"
                variant="pink-75"
                onClick={onCtaClick}
              />
            </div>
          </div>

          {/* Bottom Warning Strip */}
          <div
            data-node-id="1:155"
            data-reveal="fade"
            style={{
              ...revealDelay(220),
              position: 'absolute',
              left: 0,
              top: '1191px',
              width: '908px',
              height: '50px',
              backgroundColor: '#f1eabb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              data-node-id="1:156"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '5px',
              }}
            >
              <img
                src="/assets/danger-triangle.svg"
                alt=""
                loading="lazy"
                decoding="async"
                style={{ width: '21px', height: '21px', flexShrink: 0, display: 'block' }}
              />
              <p
                data-node-id="1:159"
                style={{
                  width: '682px',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: '18px',
                  lineHeight: 1.2,
                  color: '#4f4235',
                }}
              >
                IMPORTANTE: As aulas gravadas serão liberadas de forma progressiva
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Layer 10 (1:160) — Frame 40 (Bonuses + Testimonials + Ribbons) */}
      <div
        data-node-id="1:160"
        style={{
          position: 'absolute',
          left: '35px',
          top: `${6746 + modDelta}px`,
          width: '1850px',
          height: '2149px',
          backgroundColor: '#f5f5e8',
          borderRadius: '55px',
          overflow: 'hidden',
          zIndex: 10,
        }}
      >
        {/* 1:161 — Testimonials Heading */}
        <p
          data-node-id="1:161"
          data-reveal="up"
          style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            top: '1212px',
            width: '740px',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '50px',
            lineHeight: 1.05,
            textAlign: 'center',
            color: '#4f4235',
            textTransform: 'uppercase',
            zIndex: 2,
          }}
        >
          <span>Veja o que dizem alguns </span>
          <span style={{ color: '#de9aa5' }}>alunos da minha comunidade</span>
        </p>

        {/* 1:162 — CTA */}
        <div
          data-reveal="pop"
          style={{
            ...revealDelay(180),
            position: 'absolute',
            left: '755px',
            top: '1844px',
            zIndex: 2,
          }}
        >
          <CtaButton
            nodeId="1:162"
            label="QUERO ACESSAR AGORA!"
            variant="pink-75"
            onClick={onCtaClick}
          />
        </div>

        {/* 1:165 — 7 Video Testimonial Cards */}
        <div
          data-node-id="1:165"
          style={{
            position: 'absolute',
            left: 'calc(50% + 0.5px)',
            transform: 'translateX(-50%)',
            top: '1371px',
            display: 'flex',
            alignItems: 'center',
            gap: '11.235px',
            zIndex: 2,
          }}
        >
          {TESTIMONIAL_VIDEOS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              data-node-id={item.nodeId}
              data-reveal="pop"
              className="lp-testimonial-card"
              aria-label={item.label}
              onClick={() => onVideoClick(item.label)}
              style={{
                ...revealDelay(idx * 65),
                position: 'relative',
                width: '235.125px',
                height: '418px',
                backgroundColor: '#e3e3c8',
                borderRadius: '13.063px',
                border: idx > 0 ? '0.218px solid rgba(127, 124, 104, 0.15)' : 'none',
                overflow: 'hidden',
                padding: 0,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: idx === 0 ? '67.41px' : '67.19px',
                  top: idx === 0 ? '158.09px' : '157.87px',
                  width: '100.309px',
                  height: '100.309px',
                }}
              >
                <img
                  src={item.icon}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="lp-play-icon"
                  style={{
                    position: 'absolute',
                    left: '4.18px',
                    top: '4.18px',
                    width: '91.95px',
                    height: '91.95px',
                    display: 'block',
                  }}
                />
              </div>
            </button>
          ))}
        </div>

        {/* 1:222 — DETALHE Background Curve */}
        <div
          data-node-id="1:222"
          data-name="DETALHE"
          style={{
            position: 'absolute',
            left: '827px',
            top: '-704px',
            width: '1216px',
            height: '1407px',
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          <div
            data-node-id="1:223"
            style={{
              position: 'absolute',
              left: '-604px',
              top: 0,
              width: '1861.719px',
              height: '1407.352px',
            }}
          >
            <img
              src="/assets/detalhe-curve.svg"
              alt=""
              loading="lazy"
              decoding="async"
              style={{ display: 'block', width: '1861.719px', height: '1407.352px' }}
            />
          </div>
        </div>

        {/* 1:225 — 5 Bonus Cards Grid */}
        <div
          data-node-id="1:225"
          style={{
            position: 'absolute',
            left: '286px',
            top: '280px',
            width: '1279px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            zIndex: 2,
          }}
        >
          {/* Row 1: 3 Cards */}
          <div
            data-node-id="1:226"
            style={{ display: 'flex', gap: '16px', alignItems: 'center', width: '100%' }}
          >
            {/* Bonus 1 */}
            <div
              data-node-id="1:227"
              data-reveal="pop"
              style={{
                flex: '1 0 0',
                minWidth: 0,
                height: '410px',
                backgroundColor: '#f4ebb4',
                border: '1px solid rgba(127, 124, 104, 0.15)',
                borderRadius: '35px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <div
                data-node-id="1:228"
                style={{
                  position: 'absolute',
                  left: '-1px',
                  top: '-3px',
                  width: '416px',
                  height: '416px',
                }}
              >
                <img
                  src="/assets/bonus-bg-1.webp"
                  alt="Sessões ao vivo com a Pau"
                  loading="lazy"
                  decoding="async"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    pointerEvents: 'none',
                  }}
                />
              </div>
              <div
                data-node-id="1:229"
                style={{
                  position: 'absolute',
                  left: '-0.67px',
                  top: '190px',
                  width: '632px',
                  height: '282px',
                  background:
                    'linear-gradient(to bottom, rgba(79, 66, 53, 0), rgba(79, 66, 53, 0.65))',
                  mixBlendMode: 'multiply',
                }}
              />
              <div
                data-node-id="1:230"
                style={{
                  position: 'absolute',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  top: '267px',
                  width: '351px',
                  backgroundColor: '#9a9e6a',
                  borderRadius: '25px',
                  padding: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                }}
              >
                <div
                  data-node-id="1:232"
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '10.909px',
                    backgroundColor: '#dcdfaf',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: '18.522px',
                  }}
                >
                  🎁
                </div>
                <p
                  data-node-id="1:234"
                  style={{
                    flex: '1 0 0',
                    minWidth: 0,
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '22px',
                    lineHeight: 1.2,
                    color: '#f5f5e8',
                    textTransform: 'uppercase',
                  }}
                >
                  Sessões ao vivo de análise e feedback com a Pau.
                </p>
              </div>
            </div>

            {/* Bonus 2 */}
            <div
              data-node-id="1:235"
              data-reveal="pop"
              style={{
                ...revealDelay(110),
                flex: '1 0 0',
                minWidth: 0,
                height: '410px',
                backgroundColor: '#f4ebb4',
                border: '1px solid rgba(127, 124, 104, 0.15)',
                borderRadius: '35px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <div
                data-node-id="1:239"
                style={{
                  position: 'absolute',
                  left: '-28.83px',
                  top: '-19px',
                  width: '473px',
                  height: '473px',
                }}
              >
                <img
                  src="/assets/bonus-1-pau.webp"
                  alt="Aula especial de Marca Pessoal"
                  loading="lazy"
                  decoding="async"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    pointerEvents: 'none',
                  }}
                />
              </div>
              <div
                data-node-id="1:240"
                style={{
                  position: 'absolute',
                  left: '-1px',
                  top: '190px',
                  width: '632px',
                  height: '282px',
                  background:
                    'linear-gradient(to bottom, rgba(79, 66, 53, 0), rgba(79, 66, 53, 0.65))',
                  mixBlendMode: 'multiply',
                }}
              />
              <div
                data-node-id="1:241"
                style={{
                  position: 'absolute',
                  left: 'calc(50% + 0.17px)',
                  transform: 'translateX(-50%)',
                  top: '267px',
                  width: '352px',
                  backgroundColor: '#f4ebb4',
                  borderRadius: '25px',
                  padding: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                }}
              >
                <div
                  data-node-id="1:243"
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '10.909px',
                    backgroundColor: '#fffbe3',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: '18.522px',
                  }}
                >
                  🎁
                </div>
                <p
                  data-node-id="1:245"
                  style={{
                    flex: '1 0 0',
                    minWidth: 0,
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '22px',
                    lineHeight: 1.2,
                    color: '#4f4235',
                    textTransform: 'uppercase',
                  }}
                >
                  Aula especial de Marca Pessoal com convidada especial.
                </p>
              </div>
            </div>

            {/* Bonus 3 */}
            <div
              data-node-id="1:246"
              data-reveal="pop"
              style={{
                ...revealDelay(220),
                flex: '1 0 0',
                minWidth: 0,
                height: '410px',
                backgroundColor: '#f4ebb4',
                border: '1px solid rgba(127, 124, 104, 0.15)',
                borderRadius: '35px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <div
                data-node-id="1:247"
                style={{
                  position: 'absolute',
                  left: '-0.33px',
                  top: '-1px',
                  width: '416px',
                  height: '416px',
                }}
              >
                <img
                  src="/assets/bonus-3-pau.webp"
                  alt="Acesso garantido a futuras atualizações"
                  loading="lazy"
                  decoding="async"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    pointerEvents: 'none',
                  }}
                />
              </div>
              <div
                data-node-id="1:248"
                style={{
                  position: 'absolute',
                  left: '274.67px',
                  top: '47px',
                  width: '79px',
                  height: '79px',
                  borderRadius: '87.229px',
                  backgroundColor: '#de9aa5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src="/assets/tick-white-59.svg"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ width: '59.25px', height: '59.25px', display: 'block' }}
                />
              </div>
              <div
                data-node-id="1:251"
                style={{
                  position: 'absolute',
                  left: '-1.33px',
                  top: '190px',
                  width: '632px',
                  height: '282px',
                  background:
                    'linear-gradient(to bottom, rgba(79, 66, 53, 0), rgba(79, 66, 53, 0.65))',
                  mixBlendMode: 'multiply',
                }}
              />
              <div
                data-node-id="1:252"
                style={{
                  position: 'absolute',
                  left: 'calc(50% - 0.17px)',
                  transform: 'translateX(-50%)',
                  top: '267px',
                  width: '352px',
                  backgroundColor: '#de9aa5',
                  borderRadius: '25px',
                  padding: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                }}
              >
                <div
                  data-node-id="1:254"
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '10.909px',
                    backgroundColor: '#ffcfd7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: '18.522px',
                  }}
                >
                  🎁
                </div>
                <p
                  data-node-id="1:256"
                  style={{
                    flex: '1 0 0',
                    minWidth: 0,
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '22px',
                    lineHeight: 1.2,
                    color: '#f5f5e8',
                    textTransform: 'uppercase',
                  }}
                >
                  Acesso garantido a futuras atualizações do programa.
                </p>
              </div>
            </div>
          </div>

          {/* Row 2: 2 Cards */}
          <div
            data-node-id="1:257"
            style={{ display: 'flex', gap: '16px', alignItems: 'center', width: '100%' }}
          >
            {/* Bonus 4 */}
            <div
              data-node-id="1:258"
              data-reveal="pop"
              style={{
                ...revealDelay(60),
                flex: '1 0 0',
                minWidth: 0,
                height: '410px',
                backgroundColor: '#f4ebb4',
                border: '1px solid rgba(127, 124, 104, 0.15)',
                borderRadius: '35px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <div
                data-node-id="1:259"
                style={{
                  position: 'absolute',
                  left: '-1px',
                  top: '-24px',
                  width: '631px',
                  height: '631px',
                }}
              >
                <img
                  src="/assets/bonus-4-templates.webp"
                  alt="+18 Templates práticos"
                  loading="lazy"
                  decoding="async"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    pointerEvents: 'none',
                  }}
                />
              </div>
              <div
                data-node-id="1:260"
                style={{
                  position: 'absolute',
                  left: '-1px',
                  top: '190px',
                  width: '632px',
                  height: '282px',
                  background:
                    'linear-gradient(to bottom, rgba(79, 66, 53, 0), rgba(79, 66, 53, 0.65))',
                  mixBlendMode: 'multiply',
                }}
              />
              <div
                data-node-id="1:261"
                style={{
                  position: 'absolute',
                  left: 'calc(50% - 0.25px)',
                  transform: 'translateX(-50%)',
                  top: '285px',
                  width: '553px',
                  backgroundColor: '#d9e3e0',
                  borderRadius: '25px',
                  padding: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                }}
              >
                <div
                  data-node-id="1:263"
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '10.909px',
                    backgroundColor: '#a4c3e2',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: '18.522px',
                  }}
                >
                  🎁
                </div>
                <div
                  data-node-id="1:265"
                  style={{
                    width: '396px',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '22px',
                    lineHeight: 1.2,
                    color: '#4f4235',
                    textTransform: 'uppercase',
                  }}
                >
                  <p>+18 Templates práticos para </p>
                  <p>você aplicar o que aprendeu.</p>
                </div>
              </div>
            </div>

            {/* Bonus 5 */}
            <div
              data-node-id="1:266"
              data-reveal="pop"
              style={{
                ...revealDelay(170),
                flex: '1 0 0',
                minWidth: 0,
                height: '410px',
                backgroundColor: '#f4ebb4',
                border: '1px solid rgba(127, 124, 104, 0.15)',
                borderRadius: '35px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <div
                data-node-id="1:268"
                style={{
                  position: 'absolute',
                  left: '-0.5px',
                  top: '-14px',
                  width: '631px',
                  height: '631px',
                }}
              >
                <img
                  src="/assets/bonus-5-pau.webp"
                  alt="Aula ao vivo de Mentalidade e crenças limitantes"
                  loading="lazy"
                  decoding="async"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    pointerEvents: 'none',
                  }}
                />
              </div>
              <div
                data-node-id="1:269"
                style={{
                  position: 'absolute',
                  left: '366.5px',
                  top: '1px',
                  width: '69px',
                  height: '69px',
                }}
              >
                <img
                  src="/assets/rec-icon.svg"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ width: '69px', height: '69px', display: 'block' }}
                />
              </div>
              <div
                data-node-id="1:271"
                style={{
                  position: 'absolute',
                  left: '-0.5px',
                  top: '190px',
                  width: '632px',
                  height: '282px',
                  background:
                    'linear-gradient(to bottom, rgba(79, 66, 53, 0), rgba(79, 66, 53, 0.65))',
                  mixBlendMode: 'multiply',
                }}
              />
              <div
                data-node-id="1:272"
                style={{
                  position: 'absolute',
                  left: 'calc(50% + 0.25px)',
                  transform: 'translateX(-50%)',
                  top: '285px',
                  width: '553px',
                  backgroundColor: '#4f4235',
                  borderRadius: '25px',
                  padding: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                }}
              >
                <div
                  data-node-id="1:274"
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '10.909px',
                    backgroundColor: '#d7c3af',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: '18.522px',
                  }}
                >
                  🎁
                </div>
                <p
                  data-node-id="1:276"
                  style={{
                    flex: '1 0 0',
                    minWidth: 0,
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '22px',
                    lineHeight: 1.2,
                    color: '#f5f5e8',
                    textTransform: 'uppercase',
                  }}
                >
                  Aula ao vivo de Mentalidade e crenças limitantes
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 1:277 — Crossed Ribbons inside Frame 40 */}
        <CrossedRibbons nodeId="1:277" left={-1193.004} top={1899} />
      </div>

      {/* Layer 11 (1:330) — Pink Flower Decoration below Bonuses/Ribbons */}
      <div
        data-node-id="1:330"
        data-name="123Camada 2 4"
        data-reveal="accent"
        style={{
          ...revealDelay(100),
          position: 'absolute',
          left: '1349.331px',
          top: `${8915.813 + modDelta}px`,
          width: '266.607px',
          height: '267.206px',
          pointerEvents: 'none',
          zIndex: 11,
        }}
      >
        <img
          src="/assets/flower-pink-lg.webp"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>

      {/* Layer 12 (1:331) — Yellow Sunburst behind WhatsApp card */}
      <div
        data-node-id="1:331"
        data-name="123Camada 6 copiar 1"
        data-reveal="accent"
        style={{
          ...revealDelay(180),
          position: 'absolute',
          left: '192px',
          top: `${12204.412 + modDelta}px`,
          width: '320px',
          height: '320px',
          pointerEvents: 'none',
          zIndex: 12,
        }}
      >
        <img
          src="/assets/sunburst-yellow.webp"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>

      {/* Layer 13 (1:332) — Pink Squiggle above FAQ */}
      <div
        data-node-id="1:332"
        data-name="Camada 4 copiar 2 1"
        data-reveal="fade"
        style={{
          position: 'absolute',
          left: '885px',
          top: `${11772.512 + modDelta}px`,
          width: '111px',
          height: '18.2px',
          pointerEvents: 'none',
          zIndex: 13,
        }}
      >
        <img
          src="/assets/squiggle-pink.png"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>

      {/* Layer 14 (1:333) — Yellow Squiggle above Mentor card */}
      <div
        data-node-id="1:333"
        data-name="AssetCurves01"
        data-reveal="fade"
        style={{
          position: 'absolute',
          left: '379px',
          top: `${10637.512 + modDelta}px`,
          width: '197.6px',
          height: '32.4px',
          pointerEvents: 'none',
          zIndex: 14,
        }}
      >
        <img
          src="/assets/squiggle-yellow.png"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>

      {/* Layer 15 (1:334) — Frame 51 (Tu Mentora en Este Camino) */}
      <div
        data-node-id="1:334"
        data-reveal="pop"
        style={{
          position: 'absolute',
          left: '321px',
          top: `${10704.512 + modDelta}px`,
          width: '1279px',
          height: '857px',
          backgroundColor: '#f1eabb',
          border: '1px solid rgba(127, 124, 104, 0.15)',
          borderRadius: '55px',
          overflow: 'hidden',
          zIndex: 15,
        }}
      >
        {/* Right Photo & Phones & Badge */}
        <div
          data-node-id="1:335"
          data-name="FOTO"
          style={{
            position: 'absolute',
            left: '546.09px',
            top: '40px',
            width: '780.525px',
            height: '892.464px',
          }}
        >
          <div
            data-node-id="1:336"
            style={{
              position: 'absolute',
              left: '-262.09px',
              top: '-506px',
              width: '1515.975px',
              height: '1536.395px',
            }}
          >
            <div
              data-node-id="1:337"
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: '1515.975px',
                height: '1536.395px',
              }}
            >
              {/* Mentor BG Curve 1 */}
              <div
                data-node-id="1:338"
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none',
                }}
              >
                <div
                  style={{
                    width: '1111.35px',
                    height: '1158.08px',
                    transform: 'scaleX(-1) rotate(27deg)',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src="/assets/mentor-bg-curve-1.svg"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{ display: 'block', width: '1111.35px', height: '1158.08px' }}
                  />
                </div>
              </div>

              {/* Mentor BG Curve 2 */}
              <div
                data-node-id="1:339"
                style={{
                  position: 'absolute',
                  inset: '18.81% 15.61% 22.78% 24.2%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none',
                }}
              >
                <div
                  style={{
                    width: '675.969px',
                    height: '704.39px',
                    transform: 'rotate(-113deg) scaleX(-1)',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src="/assets/mentor-bg-curve-2.svg"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{ display: 'block', width: '675.969px', height: '704.39px' }}
                  />
                </div>
              </div>

              {/* Mentor shadow */}
              <div
                data-node-id="1:340"
                style={{
                  position: 'absolute',
                  left: '232px',
                  top: '524.99px',
                  width: '815.525px',
                  height: '919.945px',
                  mixBlendMode: 'multiply',
                  pointerEvents: 'none',
                }}
              >
                <img
                  src="/assets/mentor-shadow.webp"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              {/* Phones Mockup */}
              <div
                data-node-id="1:341"
                data-reveal="up"
                style={{
                  ...revealDelay(80),
                  position: 'absolute',
                  left: '277.88px',
                  top: '502px',
                  width: '752.359px',
                  height: '609.56px',
                  pointerEvents: 'none',
                }}
              >
                <img
                  src="/assets/phones-mockup.webp"
                  alt="Mockups de redes sociais"
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              {/* Mentor Portrait */}
              <div
                data-node-id="1:342"
                data-reveal="up"
                style={{
                  ...revealDelay(160),
                  position: 'absolute',
                  left: '286.72px',
                  top: '512.45px',
                  width: '687.274px',
                  height: '775.272px',
                  pointerEvents: 'none',
                }}
              >
                <img
                  src="/assets/mentor-pau.webp"
                  alt="Paula Fukuda"
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                />
              </div>
            </div>

            {/* Instagram Badge (1:343) */}
            <a
              href="https://instagram.com/pauufukuda"
              target="_blank"
              rel="noreferrer"
              data-node-id="1:343"
              data-reveal="pop"
              style={{
                ...revealDelay(260),
                position: 'absolute',
                left: '580px',
                top: '1078px',
                width: '361px',
                height: '94.992px',
                backgroundColor: '#5a84af',
                backdropFilter: 'blur(11.112px)',
                borderRadius: '25px',
                padding: '11.056px 27.641px',
                display: 'flex',
                alignItems: 'center',
                gap: '11.056px',
                textDecoration: 'none',
              }}
            >
              <div
                data-node-id="1:344"
                style={{
                  flex: '1 0 0',
                  minWidth: 0,
                  height: '72.879px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '22.113px',
                  borderRadius: '888.894px',
                }}
              >
                <div
                  data-node-id="1:345"
                  style={{
                    width: '51.189px',
                    height: '51.189px',
                    borderRadius: '1323.169px',
                    border: '6.875px solid #f1eabb',
                    overflow: 'hidden',
                    position: 'relative',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src="/assets/mentor-avatar.png"
                    alt="Paula Fukuda"
                    loading="lazy"
                    decoding="async"
                    style={{
                      position: 'absolute',
                      left: '-6.875px',
                      top: '-6.66px',
                      width: '51.28px',
                      height: '51.28px',
                      display: 'block',
                    }}
                  />
                </div>
                <div
                  data-node-id="1:347"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    paddingTop: '5.214px',
                    paddingBottom: '5.214px',
                    lineHeight: 1.2,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <p
                    data-node-id="1:348"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '24px',
                      letterSpacing: '-0.6px',
                      color: '#f5f5e8',
                      textTransform: 'uppercase',
                    }}
                  >
                    Paula Fukuda
                  </p>
                  <p
                    data-node-id="1:349"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '18px',
                      letterSpacing: '-0.45px',
                      color: '#f1eabb',
                    }}
                  >
                    @pauufukuda
                  </p>
                </div>
              </div>
              <div
                data-node-id="1:350"
                style={{
                  width: '56.388px',
                  height: '56.388px',
                  borderRadius: '15.673px',
                  backgroundColor: '#f1eabb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <img
                  src="/assets/instagram-icon.svg"
                  alt="Instagram"
                  loading="lazy"
                  decoding="async"
                  style={{ width: '35.671px', height: '35.671px', display: 'block' }}
                />
              </div>
            </a>
          </div>
        </div>

        {/* Left Bio Column */}
        <div
          data-node-id="1:353"
          style={{
            position: 'absolute',
            left: '96px',
            top: '92px',
            width: '508px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '48px',
          }}
        >
          <div
            data-node-id="1:354"
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '35px',
            }}
          >
            <div
              data-node-id="1:355"
              data-reveal="left"
              style={{
                ...revealDelay(80),
                width: '389px',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '50px',
                lineHeight: 1.05,
                color: '#4f4235',
                textTransform: 'uppercase',
              }}
            >
              <p>SUA MENTORA </p>
              <p>NESTA JORNADA</p>
            </div>

            <div
              data-node-id="1:356"
              data-reveal="up"
              style={{
                ...revealDelay(160),
                width: '460px',
                fontFamily: 'var(--font-sans)',
                color: '#4f4235',
                fontSize: '20px',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '30px',
                  lineHeight: 1.2,
                  textTransform: 'uppercase',
                }}
              >
                Olá! Eu sou a Pau!
              </p>
              <p style={{ marginBottom: 0 }}>
                <span style={{ lineHeight: 1.8 }}>
                  {'Sou especialista em estratégias orgânicas de redes sociais e '}
                </span>
                <span style={{ lineHeight: 1.2 }}>
                  criação de conteúdo. Já faturei mais de 1 milhão de dólares usando apenas o poder
                  do conteúdo autêntico em plataformas como Instagram e TikTok.
                </span>
              </p>
              <p style={{ lineHeight: 1.2, marginTop: '24px' }}>
                Vou compartilhar com você todos os meus segredos das redes sociais que me permitem
                viver disso há quase 5 anos, seja para se destacar com sua marca pessoal, trabalhar
                como estrategista de conteúdo ou viver criando conteúdo UGC em parceria com marcas.
              </p>
              <p
                style={{
                  fontWeight: 700,
                  lineHeight: 1.2,
                  marginTop: '24px',
                }}
              >
                É hora de criar seu negócio digital!
              </p>
            </div>

            <CtaButton
              nodeId="1:357"
              label="QUERO ACESSAR AGORA!"
              variant="pink-70"
              onClick={onCtaClick}
            />
          </div>

          <div
            data-node-id="1:360"
            data-reveal="fade"
            style={{ ...revealDelay(260), width: '334px', height: '22.972px', flexShrink: 0 }}
          >
            <img
              src="/assets/ig-ui-bar.svg"
              alt=""
              loading="lazy"
              decoding="async"
              style={{ display: 'block', width: '334px', height: '22.973px' }}
            />
          </div>
        </div>
      </div>

      {/* Layer 16 (1:373) — CONTENIDO DEL PROGRAMA Heading */}
      <div
        data-node-id="1:373"
        data-reveal="left"
        style={{
          position: 'absolute',
          left: '321px',
          top: '4391.808px',
          width: '308px',
          height: '104px',
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '50px',
          lineHeight: 1.05,
          color: '#f5f5e8',
          textShadow: '0px 2px 4px rgba(0, 0, 0, 0.25)',
          textTransform: 'uppercase',
          zIndex: 16,
        }}
      >
        <p>{'CONTEÚDO '}</p>
        <p style={{ color: '#f1eabb' }}>DO PROGRAMA</p>
      </div>

      {/* Layer 17 (1:374) — Frame 23 (7 Formas Background Card) */}
      <div
        data-node-id="1:374"
        style={{
          position: 'absolute',
          left: '321px',
          top: '2286px',
          width: '1280px',
          height: '1021px',
          backgroundColor: '#f5f5e8',
          borderRadius: '35px',
          overflow: 'hidden',
          zIndex: 17,
        }}
      >
        <div
          data-node-id="1:375"
          style={{
            position: 'absolute',
            inset: '1.47% 34.73% -46.4% -50.42%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: '1025.34px',
              height: '1068.45px',
              transform: 'rotate(-46deg) scaleX(-1)',
              flexShrink: 0,
            }}
          >
            <img
              src="/assets/curve-frame23.svg"
              alt=""
              loading="lazy"
              decoding="async"
              style={{ display: 'block', width: '1025.34px', height: '1068.45px' }}
            />
          </div>
        </div>
        <div
          data-node-id="1:376"
          data-name="123Camada 6 copiar 2"
          data-reveal="accent"
          style={{
            position: 'absolute',
            left: '66.48%',
            right: '-6.17%',
            top: '-30px',
            aspectRatio: '842 / 842',
            pointerEvents: 'none',
          }}
        >
          <img
            src="/assets/sunburst-yellow.webp"
            alt=""
            loading="lazy"
            decoding="async"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
      </div>

      {/* Layer 18 (1:377) — 7 Formas de monetizar Heading */}
      <p
        data-node-id="1:377"
        data-reveal="up"
        style={{
          ...revealDelay(60),
          position: 'absolute',
          left: '654px',
          top: '2355px',
          width: '610px',
          height: '104px',
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '50px',
          lineHeight: 1.05,
          textAlign: 'center',
          color: '#4f4235',
          textTransform: 'uppercase',
          zIndex: 18,
        }}
      >
        <span>7 Formas de </span>
        <span style={{ color: '#de9aa5' }}>monetizar como criador </span>
        <span>de conteúdo</span>
      </p>

      {/* Layer 19 (1:378) — Frame 1171275551 */}
      <div
        data-node-id="1:378"
        style={{
          position: 'absolute',
          left: '321px',
          top: '1750px',
          width: '1280px',
          height: '284px',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          color: '#f5f5e8',
          zIndex: 19,
        }}
      >
        <p
          data-node-id="1:379"
          data-reveal="left"
          style={{
            width: '408px',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '50px',
            lineHeight: 1.05,
            textShadow: '0px 2px 4px rgba(0, 0, 0, 0.25)',
            textTransform: 'uppercase',
          }}
        >
          <span>{'CRIAR CONTEÚDO VAI MUITO ALÉM '}</span>
          <span style={{ color: '#f1eabb' }}>DE APENAS GRAVAR VÍDEOS</span>
        </p>

        <div
          data-node-id="1:380"
          data-reveal="right"
          style={{
            ...revealDelay(100),
            width: '440px',
            fontFamily: 'var(--font-sans)',
            fontSize: '20px',
            lineHeight: 1.2,
          }}
        >
          <p style={{ lineHeight: 1.2 }}>
            Se você já pensou que criar conteúdo é só dançar no TikTok ou fazer trends, deixe-me
            dizer que você estava vendo apenas a ponta do iceberg.
          </p>
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '28px',
              lineHeight: 1.2,
              color: '#f1eabb',
              textTransform: 'uppercase',
              marginTop: '24px',
              marginBottom: '24px',
            }}
          >
            O conteúdo é o novo negócio digital.
          </p>
          <p style={{ fontWeight: 700, lineHeight: 1.2 }}>
            E aprender essa habilidade pode abrir portas para oportunidades que você talvez nem
            imaginava:
          </p>
        </div>
      </div>

      {/* Layer 20 (1:381) — Frame 22 */}
      <div
        data-node-id="1:381"
        data-reveal="up"
        style={{
          ...revealDelay(160),
          position: 'absolute',
          left: '1191px',
          top: '3022px',
          width: '316px',
          height: '183px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '35px',
          zIndex: 20,
        }}
      >
        <p
          data-node-id="1:382"
          style={{
            width: '100%',
            fontFamily: 'var(--font-sans)',
            fontSize: '22px',
            lineHeight: 1.2,
            color: '#4f4235',
          }}
        >
          <span>Transforme sua criatividade e paixão </span>
          <span style={{ fontWeight: 700 }}>na sua principal fonte de renda.</span>
        </p>
        <CtaButton
          nodeId="1:383"
          label="QUERO ENTRAR AGORA!"
          variant="pink-70"
          onClick={onCtaClick}
        />
      </div>

      {/* Layer 21 (1:386) — Frame 13 (Este Programa Es Para Ti Si...) */}
      <div
        data-node-id="1:386"
        style={{
          position: 'absolute',
          left: '321px',
          top: '850px',
          width: '1280px',
          height: '748px',
          backgroundColor: '#f5f5e8',
          borderRadius: '35px',
          overflow: 'hidden',
          zIndex: 21,
        }}
      >
        {/* Curve Vector (1:387) */}
        <div
          data-node-id="1:387"
          style={{
            position: 'absolute',
            inset: '-21.93% -8.51% -58.03% 5.63%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: '1044.39px',
              height: '1088.3px',
              transform: 'rotate(163deg)',
              flexShrink: 0,
            }}
          >
            <img
              src="/assets/curve-frame13.svg"
              alt=""
              decoding="async"
              style={{ display: 'block', width: '1044.39px', height: '1088.3px' }}
            />
          </div>
        </div>

        {/* Left Bottom Copy + CTA */}
        <div
          data-node-id="1:388"
          data-reveal="up"
          style={{
            ...revealDelay(140),
            position: 'absolute',
            left: '66px',
            top: '473px',
            width: '372px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '45px',
          }}
        >
          <p
            data-node-id="1:389"
            style={{
              width: '100%',
              fontFamily: 'var(--font-sans)',
              fontSize: '20px',
              lineHeight: 1.2,
              color: '#4f4235',
            }}
          >
            <span>{'Se deu check em pelo menos uma dessas, '}</span>
            <span style={{ fontWeight: 700 }}>{'"Criador de Conteúdo em 30 Dias"'}</span>
            <span>{' é o programa que você precisa. '}</span>
          </p>
          <CtaButton
            nodeId="1:390"
            label="QUERO ENTRAR AGORA!"
            variant="pink-70"
            onClick={onCtaClick}
          />
        </div>

        {/* Sunburst Left Clip (1:393) */}
        <div
          data-node-id="1:393"
          data-name="123Camada 6 copiar 2"
          data-reveal="accent"
          style={{
            position: 'absolute',
            left: '-139px',
            top: '181px',
            width: '281px',
            height: '281px',
            pointerEvents: 'none',
          }}
        >
          <img
            src="/assets/sunburst-yellow.webp"
            alt=""
            decoding="async"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>

        {/* Heading (1:394) */}
        <p
          data-node-id="1:394"
          data-reveal="left"
          style={{
            ...revealDelay(60),
            position: 'absolute',
            left: '66px',
            top: '86px',
            width: '351px',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '50px',
            lineHeight: 1.05,
            color: '#4f4235',
            textTransform: 'uppercase',
          }}
        >
          <span>{'ESTE PROGRAMA '}</span>
          <span style={{ color: '#de9aa5' }}>É PARA VOCÊ SE…</span>
        </p>

        {/* Checklist Yellow Box (1:395) */}
        <div
          data-node-id="1:395"
          data-reveal="pop"
          style={{
            ...revealDelay(90),
            position: 'absolute',
            left: '573px',
            top: '64px',
            width: '640px',
            height: '596px',
            backgroundColor: '#f4ebb4',
            border: '2px solid rgba(127, 124, 104, 0.15)',
            borderRadius: '35px',
            padding: '45px 30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}
        >
          {CHECKLIST_ITEMS.map((item, idx) => (
            <div
              key={item.nodeId}
              data-node-id={item.nodeId}
              data-reveal="up"
              style={{
                ...revealDelay(140 + idx * 65),
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '10.909px',
                  backgroundColor: '#de9aa5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <img
                  src="/assets/tick-white-36.svg"
                  alt=""
                  decoding="async"
                  style={{ width: '36px', height: '36px', display: 'block' }}
                />
              </div>
              <p
                style={{
                  flex: '1 0 0',
                  minWidth: 0,
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: '20px',
                  lineHeight: 1.2,
                  color: '#4f4235',
                }}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Pink Squiggle Bottom Right (1:426) */}
        <div
          data-node-id="1:426"
          data-reveal="fade"
          style={{
            ...revealDelay(260),
            position: 'absolute',
            left: '1064px',
            top: '680px',
            width: '149px',
            height: '24.431px',
            transform: 'scaleY(-1)',
            pointerEvents: 'none',
          }}
        >
          <img
            src="/assets/squiggle-pink.png"
            alt=""
            decoding="async"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
      </div>

      {/* Layers 22–28 — 7 Monetization Cards in exact XML order */}
      {MONETIZE_CARDS.map((card, idx) => (
        <div
          key={card.id}
          data-node-id={card.nodeId}
          data-reveal="pop"
          style={{
            ...revealDelay(idx * 75),
            position: 'absolute',
            left: `${card.x}px`,
            top: `${card.y}px`,
            width: `${card.width}px`,
            height: `${card.height}px`,
            backgroundColor: '#4f4235',
            borderRadius: '25px',
            padding: '45px 30px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: card.wide ? 'center' : 'flex-start',
            zIndex: 22 + idx,
          }}
        >
          {card.wide ? (
            <div
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '55px',
              }}
            >
              <div
                style={{
                  width: '334px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  flexShrink: 0,
                }}
              >
                <img
                  src="/assets/check-box-monetize.svg"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ width: '48px', height: '48px', flexShrink: 0, display: 'block' }}
                />
                <p
                  style={{
                    width: '266px',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '28px',
                    lineHeight: card.titleLineHeight ?? 1.2,
                    color: '#f5f5e8',
                    textTransform: 'uppercase',
                  }}
                >
                  {card.title}
                </p>
              </div>
              <div
                style={{
                  flex: '1 0 0',
                  minWidth: 0,
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  fontSize: '20px',
                  lineHeight: 1.2,
                  color: '#f5f5e8',
                }}
              >
                {card.description.map((line, lIdx) => (
                  <p key={lIdx}>{line}</p>
                ))}
              </div>
            </div>
          ) : (
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '20px',
              }}
            >
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                }}
              >
                <img
                  src="/assets/check-box-monetize.svg"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ width: '48px', height: '48px', flexShrink: 0, display: 'block' }}
                />
                <p
                  style={{
                    flex: '1 0 0',
                    minWidth: 0,
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '28px',
                    lineHeight: card.titleLineHeight ?? 1.2,
                    color: '#f5f5e8',
                    textTransform: 'uppercase',
                  }}
                >
                  {card.title}
                </p>
              </div>
              <div
                style={{
                  width: '100%',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  fontSize: '20px',
                  lineHeight: 1.2,
                  color: '#f5f5e8',
                }}
              >
                {card.description.map((line, lIdx) => (
                  <p key={lIdx}>{line}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Layer 29 (1:476) — Frame 1171275535 (Program Summary Card) */}
      <div
        data-node-id="1:476"
        data-reveal="pop"
        style={{
          ...revealDelay(90),
          position: 'absolute',
          left: '321px',
          top: '4552px',
          width: '407px',
          height: '581px',
          borderRadius: '35px',
          overflow: 'hidden',
          zIndex: 29,
        }}
      >
        <div
          data-node-id="1:477"
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '407px',
            height: '581px',
            backgroundColor: '#f5f5e8',
            borderRadius: '25px',
          }}
        />
        <div
          data-node-id="1:478"
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '407px',
            padding: '35px 30px',
            borderRadius: '25px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '50px',
          }}
        >
          <div
            data-node-id="1:479"
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '15px',
            }}
          >
            {SUMMARY_FEATURES.map((feat, idx) => (
              <div
                key={feat.nodeId}
                data-node-id={feat.nodeId}
                data-reveal="up"
                style={{
                  ...revealDelay(120 + idx * 65),
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px',
                }}
              >
                <img
                  src="/assets/arrow-olive-box.svg"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ width: '48px', height: '48px', flexShrink: 0, display: 'block' }}
                />
                <p
                  style={{
                    flex: '1 0 0',
                    minWidth: 0,
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '28px',
                    lineHeight: feat.lineHeight,
                    color: '#4f4235',
                    textTransform: 'uppercase',
                  }}
                >
                  {feat.text}
                </p>
              </div>
            ))}
          </div>

          <div
            data-node-id="1:500"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '25px',
            }}
          >
            <CtaButton
              nodeId="1:501"
              label="QUERO ENTRAR AGORA!"
              variant="pink-70"
              onClick={onCtaClick}
            />
            <SocialProofBadge variant="card" nodeId="1:504" />
          </div>
        </div>
      </div>

      {/* Layer 30 (1:524) — Frame 1171275536 (123HERO 2 Overlay Text + CTA) */}
      <div
        data-node-id="1:524"
        data-reveal="up"
        style={{
          ...revealDelay(120),
          position: 'absolute',
          left: '1038px',
          top: '3511px',
          width: '537px',
          height: '601px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '55px',
          zIndex: 30,
        }}
      >
        <div
          data-node-id="1:525"
          style={{
            width: '537px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '35px',
            color: '#f5f5e8',
          }}
        >
          <p
            data-node-id="1:526"
            style={{
              width: '547px',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '50px',
              lineHeight: 1.05,
              textShadow: '0px 2px 4px rgba(0, 0, 0, 0.25)',
              textTransform: 'uppercase',
            }}
          >
            <span>
              {'"Criador de Conteúdo em 30 Dias" não é só um curso, é o primeiro passo para '}
            </span>
            <span style={{ color: '#f1eabb' }}>
              você transformar sua criatividade e paixão na sua principal fonte de renda.
            </span>
          </p>
          <p
            data-node-id="1:527"
            style={{
              width: '473px',
              fontFamily: 'var(--font-sans)',
              fontSize: '20px',
              lineHeight: 1.2,
            }}
          >
            <span>Este programa intensivo foi criado para que</span>
            <span style={{ fontWeight: 700 }}>
              {' em 5 semanas você consiga estruturar, criar e monetizar conteúdo de forma estratégica.'}
            </span>
          </p>
        </div>

        <CtaButton
          nodeId="1:528"
          label="ENTRE E COMECE SUA TRANSFORMAÇÃO!"
          variant="pink-75"
          onClick={onCtaClick}
        />
      </div>

      {/* Layer 31 (1:531) — Frame 28 (15 Program Modules Accordion) */}
      <div
        ref={modulesRef}
        data-node-id="1:531"
        style={{
          position: 'absolute',
          left: '865px',
          top: '4378.808px',
          width: '735px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '8px',
          zIndex: 31,
        }}
      >
        {PROGRAM_MODULES.map((mod, idx) => {
          const isOpen = !!openModules[mod.id];
          return (
            <div
              key={mod.id}
              data-node-id={mod.nodeId}
              data-reveal="up"
              style={{
                ...revealDelay(Math.min(idx * 40, 320)),
                width: '100%',
                backgroundColor: '#3a5c7c',
                borderRadius: '25px',
                padding: '18px 20px',
              }}
            >
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: isOpen ? '20px' : '0px',
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  className="lp-accordion-trigger"
                  onClick={() => onToggleModule(mod.id)}
                >
                  <span
                    style={{
                      flex: '1 0 0',
                      minWidth: 0,
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: idx === 0 && isOpen ? '26px' : '28px',
                      lineHeight: 1.2,
                      color: '#f5f5e8',
                      textTransform: 'uppercase',
                      textAlign: 'left',
                    }}
                  >
                    {mod.title}
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transform: 'scaleY(-1)',
                    }}
                  >
                    <img
                      src={
                        isOpen
                          ? '/assets/module-arrow-open.svg'
                          : mod.altArrow
                            ? '/assets/module-arrow-closed-alt.svg'
                            : '/assets/module-arrow-closed.svg'
                      }
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: '38.4px',
                        height: '38.146px',
                        display: 'block',
                      }}
                    />
                  </span>
                </button>
                {isOpen && (
                  <p
                    style={{
                      width: '100%',
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 500,
                      fontSize: '18px',
                      lineHeight: 1.2,
                      color: '#f5f5e8',
                    }}
                  >
                    {mod.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Layer 32 (1:624) — Frame 50 (10 FAQ Accordion) */}
      <div
        ref={faqRef}
        data-node-id="1:624"
        style={{
          position: 'absolute',
          left: '883px',
          top: `${11827.412 + modDelta}px`,
          width: '717px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '10px',
          zIndex: 32,
        }}
      >
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = !!openFaqs[item.id];
          return (
            <div
              key={item.id}
              data-node-id={item.nodeId}
              data-reveal="up"
              style={{
                ...revealDelay(Math.min(idx * 45, 360)),
                width: '100%',
                backgroundColor: '#f4ebb4',
                border: '1px solid rgba(127, 124, 104, 0.15)',
                borderRadius: '20px',
                padding: '20px 30px',
              }}
            >
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: isOpen ? '20px' : '0px',
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  className="lp-accordion-trigger"
                  onClick={() => onToggleFaq(item.id)}
                >
                  <span
                    style={{
                      flex: '1 0 0',
                      minWidth: 0,
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 700,
                      fontSize: '20px',
                      lineHeight: 1.2,
                      letterSpacing: '-0.6px',
                      color: '#4f4235',
                      textTransform: 'uppercase',
                      textAlign: 'left',
                    }}
                  >
                    {item.question}
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transform: 'scaleY(-1)',
                    }}
                  >
                    <img
                      src={isOpen ? '/assets/faq-arrow-open.svg' : '/assets/faq-arrow-closed.svg'}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: '38.4px',
                        height: '38.146px',
                        display: 'block',
                      }}
                    />
                  </span>
                </button>
                {isOpen && (
                  <p
                    style={{
                      width: '586px',
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 500,
                      fontSize: '18px',
                      lineHeight: 1.2,
                      color: '#4f4235',
                    }}
                  >
                    {item.answer}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Layer 33 (1:687) — Frame 47 (BONOS EXCLUSIVOS Heading) */}
      <div
        data-node-id="1:687"
        data-reveal="up"
        style={{
          position: 'absolute',
          left: '320px',
          top: `${6878 + modDelta}px`,
          width: '1279px',
          height: '110px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          zIndex: 33,
        }}
      >
        <div
          data-node-id="1:688"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '50px',
            lineHeight: 1.05,
            color: '#4f4235',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          <p>
            <span style={{ color: '#de9aa5' }}>BÔNUS EXCLUSIVOS</span>{' '}
          </p>
          <p>(APENAS POR TEMPO LIMITADO)</p>
        </div>
      </div>

      {/* Layer 34 (1:689) — Frame 1171275540 (Hero Headline, Subtitle, CTA) */}
      <div
        data-node-id="1:689"
        data-reveal="up"
        style={{
          ...revealDelay(110),
          position: 'absolute',
          left: '321px',
          top: '183px',
          width: '613px',
          height: '415px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          zIndex: 34,
        }}
      >
        <div
          data-node-id="1:690"
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '40px',
          }}
        >
          <div
            data-node-id="1:691"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '25px',
              color: '#f5f5e8',
            }}
          >
            <div
              data-node-id="1:692"
              style={{
                width: '544px',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '50px',
                lineHeight: 1.05,
                textShadow: '0px 2px 4px rgba(0, 0, 0, 0.25)',
                textTransform: 'uppercase',
              }}
            >
              <p>{'ENTRE NO "CRIADOR DE CONTEÚDO EM 30 DIAS"\u00A0'}</p>
              <p style={{ color: '#f1eabb' }}>
                TRANSFORME SUA PAIXÃO EM UM NEGÓCIO RENTÁVEL
              </p>
            </div>
            <p
              data-node-id="1:693"
              style={{
                width: '555px',
                fontFamily: 'var(--font-sans)',
                fontSize: '20px',
                lineHeight: 1.2,
              }}
            >
              <span>
                Aprenda a criar conteúdo estratégico, fazer sua audiência crescer e gerar um
                ecossistema digital sustentável
              </span>
              <span style={{ fontWeight: 700 }}>
                , mesmo que nunca tenha gravado um único vídeo na vida.
              </span>
              <span>{' 🎥✨'}</span>
            </p>
          </div>
          <CtaButton
            nodeId="1:694"
            label="QUERO ENTRAR AGORA!"
            variant="pink-70"
            onClick={onCtaClick}
          />
        </div>
      </div>

      {/* Layer 35 (1:697) — Frame 1171275541 (Hero Bottom-Left Pill) */}
      <div
        data-node-id="1:697"
        data-reveal="up"
        style={{
          ...revealDelay(280),
          position: 'absolute',
          left: '311px',
          top: '758px',
          width: '399px',
          height: '68px',
          padding: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          zIndex: 35,
        }}
      >
        <img
          src="/assets/money-briefcase.svg"
          alt=""
          decoding="async"
          style={{ width: '46px', height: '46px', flexShrink: 0, display: 'block' }}
        />
        <p
          data-node-id="1:708"
          style={{
            width: '323px',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '20px',
            lineHeight: 1.2,
            color: '#f1eabb',
            textShadow: '0px 2px 4px rgba(0, 0, 0, 0.12)',
            textTransform: 'uppercase',
          }}
        >
          <span style={{ color: '#f5f5e8' }}>Transforme sua criatividade e paixão</span>{' '}
          <span>na sua principal fonte de renda.</span>
        </p>
      </div>

      {/* Layer 36 (1:709) — Frame 1171275538 (+1000 creadores Hero) */}
      <div
        data-node-id="1:709"
        data-reveal="up"
        style={{
          ...revealDelay(210),
          position: 'absolute',
          left: '321px',
          top: '637px',
          width: '288px',
          height: '45.802px',
          zIndex: 36,
        }}
      >
        <SocialProofBadge variant="hero" />
      </div>

      {/* Layer 37 (1:729) — Frame 1171275533 (Hero Top Announcement) */}
      <div
        data-node-id="1:729"
        data-reveal="up"
        style={{
          ...revealDelay(50),
          position: 'absolute',
          left: '321px',
          top: '54px',
          width: '634px',
          height: '54.425px',
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          zIndex: 37,
        }}
      >
        <img
          src="/assets/flower-icon.webp"
          alt=""
          decoding="async"
          style={{
            width: '54px',
            height: '54.425px',
            objectFit: 'cover',
            filter: 'drop-shadow(0px 1.77px 3.541px rgba(0, 0, 0, 0.25))',
            flexShrink: 0,
            display: 'block',
          }}
        />
        <div
          data-node-id="1:732"
          style={{
            width: '565px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '5px',
            color: '#f5f5e8',
          }}
        >
          <p
            data-node-id="1:733"
            style={{
              width: '639px',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '24px',
              lineHeight: 1.05,
              textShadow: '0px 2px 4px rgba(0, 0, 0, 0.25)',
              textTransform: 'uppercase',
            }}
          >
            Inscrições abertas de 27 a 01 de Setembro
          </p>
          <p
            data-node-id="1:734"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '18px',
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
            }}
          >
            Comece HOJE e faça parte desta 4ª geração de criadores.
          </p>
        </div>
      </div>

      {/* Layer 38 (1:735) — Frame 1171275544 (Gallery Row 1) */}
      <div
        data-node-id="1:735"
        data-reveal="left"
        style={{
          ...revealDelay(60),
          position: 'absolute',
          left: '-100px',
          top: `${5783.808 + modDelta}px`,
          width: '2120px',
          height: '425px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          zIndex: 38,
        }}
      >
        {['1:736', '1:737', '1:738', '1:739', '1:740', '1:741'].map((id) => (
          <div
            key={id}
            data-node-id={id}
            style={{
              width: '340px',
              height: '425px',
              backgroundColor: '#3a5c7c',
              borderRadius: '28.883px',
              flexShrink: 0,
            }}
          />
        ))}
      </div>

      {/* Layer 39 (1:742) — Frame 1171275545 (Gallery Row 2) */}
      <div
        data-node-id="1:742"
        data-reveal="right"
        style={{
          ...revealDelay(140),
          position: 'absolute',
          left: '-213px',
          top: `${6224.808 + modDelta}px`,
          width: '2120px',
          height: '425px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          zIndex: 39,
        }}
      >
        {['1:743', '1:744', '1:745', '1:746', '1:747', '1:748'].map((id) => (
          <div
            key={id}
            data-node-id={id}
            style={{
              width: '340px',
              height: '425px',
              backgroundColor: '#3a5c7c',
              borderRadius: '28.883px',
              flexShrink: 0,
            }}
          />
        ))}
      </div>

      {/* Layer 40 (1:749) — Frame 1171275549 (WhatsApp Support Card) */}
      <div
        data-node-id="1:749"
        data-reveal="pop"
        style={{
          ...revealDelay(120),
          position: 'absolute',
          left: '321px',
          top: `${11990.412 + modDelta}px`,
          width: '407px',
          height: '393px',
          border: '1px solid rgba(127, 124, 104, 0.15)',
          borderRadius: '35px',
          overflow: 'hidden',
          zIndex: 40,
        }}
      >
        <div
          data-node-id="1:750"
          style={{
            position: 'absolute',
            left: '-1px',
            top: '-1px',
            width: '407px',
            height: '560px',
            backgroundColor: '#9a9e6a',
            borderRadius: '25px',
          }}
        />
        <div
          data-node-id="1:752"
          style={{
            position: 'absolute',
            left: '8px',
            top: '21px',
            width: '398px',
            padding: '35px 30px',
            borderRadius: '25px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '50px',
          }}
        >
          <div
            data-node-id="1:753"
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '15px',
            }}
          >
            <div
              data-node-id="1:754"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
              }}
            >
              <img
                src="/assets/whatsapp-icon.svg"
                alt="WhatsApp"
                loading="lazy"
                decoding="async"
                style={{ width: '48px', height: '48px', flexShrink: 0, display: 'block' }}
              />
              <p
                data-node-id="1:757"
                style={{
                  flex: '1 0 0',
                  minWidth: 0,
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '28px',
                  lineHeight: 1.2,
                  color: '#f5f5e8',
                  textTransform: 'uppercase',
                }}
              >
                suporte whatsapp
              </p>
            </div>
            <p
              data-node-id="1:758"
              style={{
                width: '318px',
                fontFamily: 'var(--font-sans)',
                fontSize: '20px',
                lineHeight: 1.2,
                color: '#f5f5e8',
              }}
            >
              Vamos conversar por aqui. Minha equipe de suporte está pronta para ajudar você a não
              perder nenhum detalhe.
            </p>
          </div>
          <CtaButton
            nodeId="1:759"
            label="QUERO ENTRAR AGORA!"
            variant="cream-70"
            onClick={onWhatsappClick}
          />
        </div>
      </div>

      {/* Layer 41 (1:762) — Frame 1171275552 (Footer) */}
      <footer
        data-node-id="1:762"
        data-reveal="up"
        style={{
          ...revealDelay(90),
          position: 'absolute',
          left: '321px',
          top: `${12888.512 + modDelta + Math.max(0, faqDelta)}px`,
          width: '1279px',
          height: '72px',
          backgroundColor: '#f5f5e8',
          border: '1px solid rgba(127, 124, 104, 0.15)',
          borderRadius: '25px',
          padding: '30px 25px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 41,
        }}
      >
        <p
          data-node-id="1:763"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '16px',
            lineHeight: 1.2,
            color: '#4f4235',
            whiteSpace: 'nowrap',
          }}
        >
          <span>{'Copyright © 2025 pauufukuda. '}</span>
          <span style={{ fontWeight: 700 }}>Todos os direitos reservados.</span>
        </p>

        <div
          data-node-id="1:764"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8.517px',
            flexShrink: 0,
          }}
        >
          <img
            src="/assets/link-icon.svg"
            alt=""
            loading="lazy"
            decoding="async"
            style={{ width: '22.997px', height: '22.997px', flexShrink: 0, display: 'block' }}
          />
          <p
            data-node-id="1:767"
            style={{
              fontFamily: 'var(--font-inter)',
              fontWeight: 400,
              fontSize: '14px',
              lineHeight: '20.441px',
              color: '#4f4235',
              whiteSpace: 'nowrap',
            }}
          >
            Landing Page por
          </p>
          <div
            data-node-id="1:768"
            style={{
              position: 'relative',
              width: '83.894px',
              height: '13.084px',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <img
              src="/assets/broud-logo.svg"
              alt="BROUD"
              loading="lazy"
              decoding="async"
              style={{
                position: 'absolute',
                left: 0,
                top: '0.71px',
                width: '83.785px',
                height: '12.374px',
                display: 'block',
              }}
            />
          </div>
        </div>
      </footer>

      {/* Layer 42 (1:776) — Pink Flower beside Program Summary */}
      <div
        data-node-id="1:776"
        data-name="123Camada 2 3"
        data-reveal="accent"
        style={{
          ...revealDelay(120),
          position: 'absolute',
          left: '248px',
          top: '5174px',
          width: '225px',
          height: '226.769px',
          pointerEvents: 'none',
          zIndex: 42,
        }}
      >
        <img
          src="/assets/flower-pink-lg.webp"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>

      {/* Layer 43 (1:777) — Yellow Heart Left */}
      <div
        data-node-id="1:777"
        data-name="Camada 5 1"
        data-reveal="fade"
        style={{
          ...revealDelay(140),
          position: 'absolute',
          left: '453.286px',
          top: '2010px',
          width: '97.775px',
          height: '87.514px',
          transform: 'scaleX(-1)',
          pointerEvents: 'none',
          zIndex: 43,
        }}
      >
        <img
          src="/assets/heart-yellow.png"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>

      {/* Layer 44 (1:778) — Yellow Heart Right */}
      <div
        data-node-id="1:778"
        data-name="Camada 5 2"
        data-reveal="fade"
        style={{
          ...revealDelay(220),
          position: 'absolute',
          left: '1236.49px',
          top: '2119px',
          width: '97.775px',
          height: '87.514px',
          pointerEvents: 'none',
          zIndex: 44,
        }}
      >
        <img
          src="/assets/heart-yellow.png"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>

      {/* Layer 45 (1:779) — Yellow Squiggle above Gallery */}
      <div
        data-node-id="1:779"
        data-name="Camada 4 copiar 2 3"
        data-reveal="fade"
        style={{
          ...revealDelay(80),
          position: 'absolute',
          left: '320px',
          top: `${5693 + modDelta}px`,
          width: '197.6px',
          height: '32.4px',
          pointerEvents: 'none',
          zIndex: 45,
        }}
      >
        <img
          src="/assets/squiggle-yellow.png"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>

      {/* Layer 46 (1:780) — Yellow Squiggle above Hero3 text */}
      <div
        data-node-id="1:780"
        data-name="Camada 4 copiar 2 4"
        data-reveal="fade"
        style={{
          ...revealDelay(100),
          position: 'absolute',
          left: '1489px',
          top: '1682px',
          width: '110.6px',
          height: '18.135px',
          pointerEvents: 'none',
          zIndex: 46,
        }}
      >
        <img
          src="/assets/squiggle-yellow.png"
          alt=""
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>

      {/* Layer 47 (1:781) — Frame 1171275552 (Hero Bottom-Right Yellow Floating Bar) */}
      <div
        ref={floatingBarRef}
        data-node-id="1:781"
        style={{
          position: 'absolute',
          left: '1351px',
          top: '752px',
          width: '564px',
          height: '76.202px',
          backgroundColor: '#f1eabb',
          backdropFilter: 'blur(6.195px)',
          borderRadius: '20.622px',
          padding: '22.803px 19.003px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 90,
          willChange: 'transform',
          transition: 'box-shadow 0.25s ease',
        }}
      >
        <div
          data-node-id="1:782"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '11.402px',
            marginRight: '-131.66px',
            flexShrink: 0,
          }}
        >
          <img
            src="/assets/flower-icon.webp"
            alt=""
            decoding="async"
            style={{
              width: '41.046px',
              height: '41.369px',
              objectFit: 'cover',
              flexShrink: 0,
              display: 'block',
            }}
          />
          <div
            data-node-id="1:785"
            style={{
              width: '429.461px',
              borderRadius: '11.402px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            <p
              data-node-id="1:786"
              style={{
                width: '283.52px',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '18.243px',
                lineHeight: 1.05,
                color: '#4f4235',
                textTransform: 'uppercase',
              }}
            >
              Transforme sua criatividade e paixão na sua principal fonte de renda.
            </p>
          </div>
        </div>
        <CtaButton
          nodeId="1:788"
          label="QUERO ENTRAR AGORA!"
          variant="pink-compact"
          onClick={onCtaClick}
        />
      </div>
    </div>
  );
};
