import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { FAQ_ITEMS, PROGRAM_MODULES } from './data/landingData';

const LandingPageDesktop = lazy(() =>
  import('./components/LandingPageDesktop').then((m) => ({ default: m.LandingPageDesktop })),
);
const LandingPageMobile = lazy(() =>
  import('./components/LandingPageMobile').then((m) => ({ default: m.LandingPageMobile })),
);

const DESKTOP_DESIGN_WIDTH = 1920;
const MOBILE_DESIGN_WIDTH = 480;
const MIN_DESKTOP_ZOOM = 1.0;
const MAX_DESKTOP_ZOOM = 2.0;

export function App() {
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? document.documentElement.clientWidth : DESKTOP_DESIGN_WIDTH,
  );
  const baseDprRef = useRef<number>(
    typeof window !== 'undefined' ? Math.max(1, window.devicePixelRatio || 1) : 1,
  );
  const [dpr, setDpr] = useState<number>(() =>
    typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1,
  );
  const [desktopZoom, setDesktopZoom] = useState<number>(MIN_DESKTOP_ZOOM);
  const [stageHeight, setStageHeight] = useState<number>(13044);
  const stageWrapperRef = useRef<HTMLDivElement | null>(null);

  const [openModules, setOpenModules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    PROGRAM_MODULES.forEach((m) => {
      if (m.defaultOpen) initial[m.id] = true;
    });
    return initial;
  });

  const [openFaqs, setOpenFaqs] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    FAQ_ITEMS.forEach((f) => {
      if (f.defaultOpen) initial[f.id] = true;
    });
    return initial;
  });

  const [activeVideoModal, setActiveVideoModal] = useState<string | null>(null);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  useEffect(() => {
    const onResize = () => {
      setViewportWidth(document.documentElement.clientWidth);
      setDpr(window.devicePixelRatio || 1);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const chromeZoomFactor = dpr / baseDprRef.current;
  const logicalDesktopWidth = viewportWidth * chromeZoomFactor;
  const isMobile = logicalDesktopWidth < 768;
  const activeDesignWidth = isMobile ? MOBILE_DESIGN_WIDTH : DESKTOP_DESIGN_WIDTH;
  const defaultStageHeight = isMobile ? 18404 : 13044;
  const baseScale = isMobile
    ? viewportWidth < activeDesignWidth
      ? viewportWidth / activeDesignWidth
      : 1
    : logicalDesktopWidth < activeDesignWidth
      ? logicalDesktopWidth / activeDesignWidth
      : 1;
  const scale = isMobile
    ? baseScale
    : Math.max(baseScale * desktopZoom, (baseScale * MIN_DESKTOP_ZOOM) / chromeZoomFactor);
  const needsHorizontalScroll = !isMobile && activeDesignWidth * scale > viewportWidth + 1;

  useEffect(() => {
    if (isMobile) return;

    const handleWheelZoom = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      setDesktopZoom((prev) => {
        const next = e.deltaY < 0 ? prev + 0.05 : prev - 0.05;
        return Math.min(MAX_DESKTOP_ZOOM, Math.max(MIN_DESKTOP_ZOOM, Math.round(next * 100) / 100));
      });
    };

    const handleKeyZoom = (e: KeyboardEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      if (e.key === '+' || e.key === '=' || e.code === 'NumpadAdd') {
        e.preventDefault();
        setDesktopZoom((prev) =>
          Math.min(MAX_DESKTOP_ZOOM, Math.round((prev + 0.05) * 100) / 100),
        );
      } else if (e.key === '-' || e.key === '_' || e.code === 'NumpadSubtract') {
        e.preventDefault();
        setDesktopZoom((prev) =>
          Math.max(MIN_DESKTOP_ZOOM, Math.round((prev - 0.05) * 100) / 100),
        );
      } else if (e.key === '0' || e.code === 'Numpad0') {
        e.preventDefault();
        setDesktopZoom(MIN_DESKTOP_ZOOM);
      }
    };

    window.addEventListener('wheel', handleWheelZoom, { passive: false });
    window.addEventListener('keydown', handleKeyZoom);
    return () => {
      window.removeEventListener('wheel', handleWheelZoom);
      window.removeEventListener('keydown', handleKeyZoom);
    };
  }, [isMobile]);

  useEffect(() => {
    if (!stageWrapperRef.current) return;
    const node = stageWrapperRef.current.firstElementChild as HTMLElement | null;
    if (!node) return;
    const updateH = () => setStageHeight(node.offsetHeight || defaultStageHeight);
    updateH();
    const ro = new ResizeObserver(updateH);
    ro.observe(node);
    return () => ro.disconnect();
  }, [isMobile, defaultStageHeight, openModules, openFaqs]);

  const handleToggleModule = (id: string) => {
    setOpenModules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToOffer = () => {
    const target = document.getElementById(isMobile ? 'oferta-mobile' : 'oferta');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: needsHorizontalScroll ? 'flex-start' : 'center',
          backgroundColor: '#648bb2',
          overflowX: needsHorizontalScroll ? 'auto' : 'hidden',
        }}
      >
        <div
          style={{
            width: `${activeDesignWidth * scale}px`,
            height: `${stageHeight * scale}px`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            ref={stageWrapperRef}
            style={{
              width: `${activeDesignWidth}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <Suspense
              fallback={
                <div
                  style={{
                    width: `${activeDesignWidth}px`,
                    height: `${defaultStageHeight}px`,
                    backgroundColor: '#648bb2',
                  }}
                />
              }
            >
              {isMobile ? (
                <LandingPageMobile
                  openModules={openModules}
                  onToggleModule={handleToggleModule}
                  openFaqs={openFaqs}
                  onToggleFaq={handleToggleFaq}
                  onCtaClick={scrollToOffer}
                  onWhatsappClick={() => setWhatsappNotice(true)}
                  onVideoClick={(label) => setActiveVideoModal(label)}
                />
              ) : (
                <LandingPageDesktop
                  openModules={openModules}
                  onToggleModule={handleToggleModule}
                  openFaqs={openFaqs}
                  onToggleFaq={handleToggleFaq}
                  onCtaClick={scrollToOffer}
                  onWhatsappClick={() => setWhatsappNotice(true)}
                  onVideoClick={(label) => setActiveVideoModal(label)}
                  stageScale={scale}
                />
              )}
            </Suspense>
          </div>
        </div>
      </div>

      {activeVideoModal && (
        <div className="lp-modal-backdrop" onClick={() => setActiveVideoModal(null)}>
          <div className="lp-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '30px',
                textTransform: 'uppercase',
                marginBottom: '12px',
              }}
            >
              {activeVideoModal}
            </h3>
            <p style={{ fontSize: '16px', lineHeight: 1.4, marginBottom: '20px' }}>
              Espaço reservado no layout para o vídeo de depoimento dos alunos da comunidade de{' '}
              <strong>Criador de Conteúdo em 30 Dias</strong>.
            </p>
            <button
              type="button"
              onClick={() => setActiveVideoModal(null)}
              style={{
                backgroundColor: '#de9aa5',
                color: '#f5f5e8',
                border: 'none',
                borderRadius: '12px',
                padding: '12px 20px',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '18px',
                cursor: 'pointer',
              }}
            >
              FECHAR
            </button>
          </div>
        </div>
      )}

      {whatsappNotice && (
        <div className="lp-modal-backdrop" onClick={() => setWhatsappNotice(false)}>
          <div className="lp-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '30px',
                textTransform: 'uppercase',
                marginBottom: '12px',
              }}
            >
              SUPORTE WHATSAPP
            </h3>
            <p style={{ fontSize: '16px', lineHeight: 1.4, marginBottom: '20px' }}>
              Conecte este botão ao link oficial do WhatsApp da sua equipe ou checkout para tirar
              dúvidas em tempo real.
            </p>
            <button
              type="button"
              onClick={() => setWhatsappNotice(false)}
              style={{
                backgroundColor: '#9a9e6a',
                color: '#f5f5e8',
                border: 'none',
                borderRadius: '12px',
                padding: '12px 20px',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '18px',
                cursor: 'pointer',
              }}
            >
              ENTENDIDO
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
