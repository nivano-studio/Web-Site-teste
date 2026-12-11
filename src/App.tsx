import { useEffect, useRef, useState } from 'react';
import { LandingPageDesktop } from './components/LandingPageDesktop';
import { LandingPageMobile } from './components/LandingPageMobile';
import { FAQ_ITEMS, PROGRAM_MODULES } from './data/landingData';

const DESKTOP_DESIGN_WIDTH = 1920;
const MOBILE_DESIGN_WIDTH = 480;

export function App() {
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? document.documentElement.clientWidth : DESKTOP_DESIGN_WIDTH,
  );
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
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isMobile = viewportWidth < 768;
  const activeDesignWidth = isMobile ? MOBILE_DESIGN_WIDTH : DESKTOP_DESIGN_WIDTH;
  const defaultStageHeight = isMobile ? 18404 : 13044;
  const scale = viewportWidth < activeDesignWidth ? viewportWidth / activeDesignWidth : 1;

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
          justifyContent: 'center',
          backgroundColor: '#648bb2',
          overflowX: 'hidden',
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
              />
            )}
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
              Espacio reservado en el diseño para el video testimonial de alumnos de la comunidad de{' '}
              <strong>Creador de Contenido en 30 Días</strong>.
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
              CERRAR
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
              Conecta este botón con el enlace oficial de WhatsApp de tu equipo o checkout para
              atender dudas en tiempo real.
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
