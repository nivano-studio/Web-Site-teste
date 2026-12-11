import React, { useEffect, useRef, useState } from 'react';
import {
  CHECKLIST_ITEMS,
  FAQ_ITEMS,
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

interface LandingPageMobileProps {
  openModules: Record<string, boolean>;
  onToggleModule: (id: string) => void;
  openFaqs: Record<string, boolean>;
  onToggleFaq: (id: string) => void;
  onCtaClick: () => void;
  onWhatsappClick: () => void;
  onVideoClick: (label: string) => void;
}

const DEFAULT_MOBILE_MODULES_HEIGHT = 1429.608;
const DEFAULT_MOBILE_FAQ_HEIGHT = 1172;

const MOBILE_CHECKLIST_IDS = ['1:847', '1:852', '1:857', '1:862', '1:867', '1:872'];

const MOBILE_MONETIZE_CARDS = [
  {
    id: 'ugc',
    nodeId: '1:887',
    width: 376,
    height: 230,
    title: 'Criador UGC',
    titleLineHeight: 1.2,
    contentGap: 20,
    innerWidth: 316,
    headerHeight: 48,
    iconTop: 0,
    lines: ['Trabalhe com marcas criando conteúdo sem precisar ser influenciador.'],
  },
  {
    id: 'infoproductos',
    nodeId: '1:894',
    width: 378,
    height: 230,
    title: 'Infoprodutos',
    titleLineHeight: 1.2,
    contentGap: 20,
    innerWidth: 318,
    headerHeight: 48,
    iconTop: 0,
    lines: ['Crie e venda cursos, e-books ou programas digitais.'],
  },
  {
    id: 'productos-digitales',
    nodeId: '1:901',
    width: 376,
    height: 230,
    title: 'Produtos digitais',
    titleLineHeight: 1.05,
    contentGap: 20,
    innerWidth: 316,
    headerHeight: 48,
    iconTop: 0,
    lines: ['Crie templates, recursos ou packs que outras pessoas possam comprar.'],
  },
  {
    id: 'membresias',
    nodeId: '1:908',
    width: 376,
    height: 230,
    title: 'Comunidades e assinaturas',
    titleLineHeight: 1.05,
    contentGap: 20,
    innerWidth: 316,
    headerHeight: 58,
    iconTop: 5,
    lines: ['Gere renda recorrente com uma comunidade exclusiva.'],
  },
  {
    id: 'asesorias',
    nodeId: '1:915',
    width: 378,
    height: 230,
    title: 'Mentorias 1 a 1',
    titleLineHeight: 1.2,
    contentGap: 20,
    innerWidth: 318,
    headerHeight: 48,
    iconTop: 0,
    lines: ['Cobre para ajudar outras pessoas a alcançar o que você já domina.'],
  },
  {
    id: 'strategist',
    nodeId: '1:922',
    width: 376,
    height: 230,
    title: 'Estrategista de Conteúdo',
    titleLineHeight: 1.05,
    contentGap: 20,
    innerWidth: 316,
    headerHeight: 48,
    iconTop: 0,
    lines: ['Ajude marcas e negócios a estruturar conteúdo de forma eficaz.'],
  },
  {
    id: 'youtube-tiktok',
    nodeId: '1:929',
    width: 376,
    height: 260,
    title: 'Monetização no YouTube e TikTok Shop',
    titleLineHeight: 1.2,
    contentGap: 20,
    innerWidth: 316,
    headerHeight: 102,
    iconTop: 27,
    lines: ['Ganhe dinheiro com visualizações ', 'e conteúdo atemporal.'],
  },
];

const MOBILE_BONUS_CARDS = [
  {
    nodeId: '1:949',
    text: 'Aula ao vivo de Mentalidade e crenças limitantes',
    bannerLeft: '50%',
    bannerTop: 239,
    bannerWidth: 352,
    hasPhonesLayer: true,
    photoSrc: '/assets/hero-1.webp',
    photoLeft: -409,
    photoTop: -1,
    photoWidth: 920.571,
    photoHeight: 410,
    gradLeft: -1,
  },
  {
    nodeId: '1:958',
    text: 'Sessões ao vivo de análise e feedback com a Pau.',
    bannerLeft: 'calc(50% - 0.17px)',
    bannerTop: 239,
    bannerWidth: 351,
    photoSrc: '/assets/hero-3.webp',
    photoLeft: -218.67,
    photoTop: -1,
    photoWidth: 920.571,
    photoHeight: 410,
    gradLeft: -0.67,
  },
  {
    nodeId: '1:966',
    text: 'Acesso garantido a futuras atualizações do programa.',
    bannerLeft: 'calc(50% - 0.33px)',
    bannerTop: 239,
    bannerWidth: 352,
    photoSrc: '/assets/hero-1.webp',
    photoLeft: -409.33,
    photoTop: -1,
    photoWidth: 920.571,
    photoHeight: 410,
    gradLeft: -1.33,
  },
  {
    nodeId: '1:975',
    text: '+18 Templates práticos para você aplicar o que aprendeu.',
    bannerLeft: '50%',
    bannerTop: 240,
    bannerWidth: 352,
    textWidth: 238,
    photoSrc: '/assets/hero-1.webp',
    photoLeft: -541,
    photoTop: -1,
    photoWidth: 1079.986,
    photoHeight: 481,
    gradLeft: -1,
  },
  {
    nodeId: '1:983',
    text: 'Aula especial de Marca Pessoal com convidada especial.',
    bannerLeft: '50%',
    bannerTop: 240,
    bannerWidth: 352,
    photoSrc: '/assets/hero-2.webp',
    photoLeft: -161,
    photoTop: -1,
    photoWidth: 1079.986,
    photoHeight: 481,
    gradLeft: -0.5,
  },
];

const MOBILE_TESTIMONIAL_ORDER = [
  { ...TESTIMONIAL_VIDEOS[0], nodeId: '1:992', hasBorder: false },
  { ...TESTIMONIAL_VIDEOS[5], nodeId: '1:1000', hasBorder: true },
  { ...TESTIMONIAL_VIDEOS[1], nodeId: '1:1008', hasBorder: true },
  { ...TESTIMONIAL_VIDEOS[2], nodeId: '1:1016', hasBorder: true },
  { ...TESTIMONIAL_VIDEOS[3], nodeId: '1:1024', hasBorder: true },
  { ...TESTIMONIAL_VIDEOS[4], nodeId: '1:1032', hasBorder: true },
  { ...TESTIMONIAL_VIDEOS[6], nodeId: '1:1040', hasBorder: true },
];

const MOBILE_MODULE_NODE_IDS = [
  '1:1116',
  '1:1124',
  '1:1130',
  '1:1136',
  '1:1142',
  '1:1148',
  '1:1154',
  '1:1160',
  '1:1166',
  '1:1172',
  '1:1178',
  '1:1184',
  '1:1190',
  '1:1196',
  '1:1202',
];

const MOBILE_SUMMARY_NODE_IDS = ['1:1212', '1:1216', '1:1220', '1:1224', '1:1228'];

const MOBILE_STACK_ROWS = STACK_ROWS.map((row, idx) => ({
  ...row,
  nodeId: [
    '1:1275',
    '1:1280',
    '1:1285',
    '1:1290',
    '1:1295',
    '1:1300',
    '1:1305',
    '1:1310',
    '1:1315',
    '1:1320',
    '1:1325',
  ][idx],
  valueSeparator: idx === 7 ? ' - Avaliado em $197' : idx === 10 ? '' : ` - ${row.valueLabel}`,
}));

const MOBILE_FAQ_NODE_IDS = [
  '1:1371',
  '1:1379',
  '1:1385',
  '1:1391',
  '1:1397',
  '1:1403',
  '1:1409',
  '1:1415',
  '1:1421',
  '1:1427',
];

export const LandingPageMobile: React.FC<LandingPageMobileProps> = ({
  openModules,
  onToggleModule,
  openFaqs,
  onToggleFaq,
  onCtaClick,
  onWhatsappClick,
  onVideoClick,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const modulesRef = useRef<HTMLDivElement | null>(null);
  const faqRef = useRef<HTMLDivElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [modDelta, setModDelta] = useState(0);
  const [faqDelta, setFaqDelta] = useState(0);

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = 310;
    }
  }, []);

  useEffect(() => {
    const updateMod = () => {
      if (!modulesRef.current) return;
      const h = modulesRef.current.offsetHeight;
      const delta =
        Math.abs(h - DEFAULT_MOBILE_MODULES_HEIGHT) < 2 ? 0 : h - DEFAULT_MOBILE_MODULES_HEIGHT;
      setModDelta(delta);
    };
    const updateFaq = () => {
      if (!faqRef.current) return;
      const h = faqRef.current.offsetHeight;
      const delta = Math.abs(h - DEFAULT_MOBILE_FAQ_HEIGHT) < 2 ? 0 : h - DEFAULT_MOBILE_FAQ_HEIGHT;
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

  const totalHeight = 18404 + modDelta + faqDelta;

  useScrollReveal(stageRef, totalHeight);

  return (
    <div
      ref={stageRef}
      data-node-id="1:792"
      data-name="MOBILE"
      style={{
        position: 'relative',
        width: '480px',
        height: `${totalHeight}px`,
        backgroundColor: '#648bb2',
        overflow: 'hidden',
      }}
    >
      {/* Layer 1 (1:793) — 123HERO 1 */}
      <div
        data-node-id="1:793"
        data-name="123HERO 1"
        data-reveal="zoom-soft"
        style={{
          position: 'absolute',
          left: '-342px',
          top: '0px',
          width: '864.438px',
          height: '385px',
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

      {/* Layer 2 (1:794) — Frame 1171275540 (Hero Headline, Subhead & Primary CTA) */}
      <div
        data-node-id="1:794"
        data-reveal="up"
        style={{
          ...revealDelay(80),
          position: 'absolute',
          left: '20px',
          top: '385px',
          width: '440px',
          height: '409px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '50px',
          zIndex: 2,
        }}
      >
        <div
          data-node-id="1:795"
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '25px',
            textAlign: 'center',
            color: '#f5f5e8',
          }}
        >
          <div
            data-node-id="1:796"
            style={{
              width: '420px',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '40px',
              lineHeight: 1.05,
              textShadow: '0px 2px 4px rgba(0, 0, 0, 0.25)',
              textTransform: 'uppercase',
            }}
          >
            <p>{'ENTRE NO "CRIADOR DE CONTEÚDO EM 30 DIAS"\u00a0'}</p>
            <p style={{ color: '#f1eabb' }}>TRANSFORME SUA PAIXÃO EM UM NEGÓCIO RENTÁVEL</p>
          </div>
          <p
            data-node-id="1:797"
            style={{
              width: '100%',
              fontFamily: 'var(--font-sans)',
              fontSize: '20px',
              lineHeight: 1.2,
              color: '#f5f5e8',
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
          nodeId="1:798"
          label="QUERO ENTRAR AGORA!"
          variant="pink-70"
          onClick={onCtaClick}
        />
      </div>

      {/* Layer 3 (1:801) — Frame 1171275538 (+1000 creadores Hero) */}
      <div
        data-node-id="1:801"
        data-reveal="up"
        style={{
          ...revealDelay(160),
          position: 'absolute',
          left: '96px',
          top: '833px',
          width: '288px',
          height: '45.802px',
          zIndex: 3,
        }}
      >
        <SocialProofBadge variant="hero" />
      </div>

      {/* Layer 4 (1:821) — Frame 1171275541 (Briefcase Highlight Row) */}
      <div
        data-node-id="1:821"
        data-reveal="up"
        style={{
          ...revealDelay(220),
          position: 'absolute',
          left: '40px',
          top: '931px',
          width: '399px',
          height: '68px',
          padding: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          zIndex: 4,
        }}
      >
        <img
          src="/assets/money-briefcase.svg"
          alt=""
          decoding="async"
          style={{ width: '46px', height: '46px', flexShrink: 0, display: 'block' }}
        />
        <p
          data-node-id="1:832"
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

      {/* Layer 5 (1:833) — Frame 13 ("ESTE PROGRAMA ES PARA TI SI…") */}
      <section
        data-node-id="1:833"
        style={{
          position: 'absolute',
          left: '20px',
          top: '1051px',
          width: '440px',
          height: '1304px',
          backgroundColor: '#f5f5e8',
          borderRadius: '35px',
          overflow: 'hidden',
          zIndex: 5,
        }}
      >
        {/* Background Curve (1:834) */}
        <div
          data-node-id="1:834"
          style={{
            position: 'absolute',
            left: '-427.17px',
            top: '19px',
            width: '1387.289px',
            height: '1418px',
            pointerEvents: 'none',
          }}
        >
          <img
            src="/assets/mobile-curve-frame13.svg"
            alt=""
            loading="lazy"
            decoding="async"
            style={{ display: 'block', width: '1387.29px', height: '1418px' }}
          />
        </div>

        {/* Bottom Text + CTA (1:836) */}
        <div
          data-node-id="1:836"
          data-reveal="up"
          style={{
            ...revealDelay(100),
            position: 'absolute',
            left: '30px',
            top: '1043px',
            width: '380px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '45px',
          }}
        >
          <p
            data-node-id="1:837"
            style={{
              width: '100%',
              fontFamily: 'var(--font-sans)',
              fontSize: '20px',
              lineHeight: 1.2,
              color: '#4f4235',
              textAlign: 'center',
            }}
          >
            <span>{'Se deu check em pelo menos uma dessas, '}</span>
            <span style={{ fontWeight: 700 }}>{'"Criador de Conteúdo em 30 Dias"'}</span>
            <span>{' é o programa que você precisa. '}</span>
          </p>
          <CtaButton
            nodeId="1:838"
            label="QUERO ENTRAR AGORA!"
            variant="pink-70"
            onClick={onCtaClick}
          />
        </div>

        {/* Yellow Sunburst (1:841) */}
        <div
          data-node-id="1:841"
          data-reveal="accent"
          style={{
            position: 'absolute',
            left: '320px',
            top: '-94px',
            width: '292px',
            height: '292px',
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

        {/* Heading (1:843) */}
        <p
          data-node-id="1:843"
          data-reveal="left"
          style={{
            ...revealDelay(60),
            position: 'absolute',
            left: '44px',
            top: '67px',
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

        {/* Pink Squiggle Flipped (1:844) */}
        <div
          data-node-id="1:844"
          data-reveal="fade"
          style={{
            ...revealDelay(140),
            position: 'absolute',
            left: '266px',
            top: '1263px',
            width: '120px',
            height: '19.676px',
            transform: 'scaleY(-1)',
            pointerEvents: 'none',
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
      </section>

      {/* Layer 6 (1:846) — Frame 12 (Checklist Yellow Card) */}
      <div
        data-node-id="1:846"
        data-reveal="pop"
        style={{
          position: 'absolute',
          left: '45px',
          top: '1252px',
          width: '390px',
          backgroundColor: '#f4ebb4',
          border: '2px solid rgba(127, 124, 104, 0.15)',
          borderRadius: '35px',
          padding: '45px 30px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '25px',
          zIndex: 6,
        }}
      >
        {CHECKLIST_ITEMS.map((item, idx) => (
          <div
            key={MOBILE_CHECKLIST_IDS[idx]}
            data-node-id={MOBILE_CHECKLIST_IDS[idx]}
            data-reveal="up"
            style={{
              ...revealDelay(80 + idx * 60),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              width: '100%',
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                backgroundColor: '#de9aa5',
                borderRadius: '10.909px',
                padding: '13.091px 18.182px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <img
                src="/assets/tick-white-36.svg"
                alt=""
                loading="lazy"
                decoding="async"
                style={{ width: '36px', height: '36px', flexShrink: 0, display: 'block' }}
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

      {/* Layer 7 (1:877) — Frame 1171275551 ("CREAR CONTENIDO VA MUCHO MÁS ALLÁ") */}
      <div
        data-node-id="1:877"
        style={{
          position: 'absolute',
          left: '20px',
          top: '2420px',
          width: '440px',
          height: '460px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '35px',
          zIndex: 7,
        }}
      >
        <p
          data-node-id="1:878"
          data-reveal="left"
          style={{
            width: '408px',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '45px',
            lineHeight: 1.05,
            color: '#f5f5e8',
            textShadow: '0px 2px 4px rgba(0, 0, 0, 0.25)',
            textTransform: 'uppercase',
          }}
        >
          <span>{'CRIAR CONTEÚDO VAI MUITO ALÉM '}</span>
          <span style={{ color: '#f1eabb' }}>DE APENAS GRAVAR VÍDEOS</span>
        </p>

        <div
          data-node-id="1:879"
          data-reveal="up"
          style={{
            ...revealDelay(100),
            width: '440px',
            fontFamily: 'var(--font-sans)',
            color: '#f5f5e8',
          }}
        >
          <p style={{ fontSize: '20px', lineHeight: 1.2 }}>
            Se você já pensou que criar conteúdo é só dançar no TikTok ou fazer trends, deixe-me
            dizer que você estava vendo apenas a ponta do iceberg.
          </p>
          <p style={{ fontSize: '20px', lineHeight: 1.2, height: '24px' }}>{'\u200b'}</p>
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '28px',
              lineHeight: 1.2,
              color: '#f1eabb',
              textTransform: 'uppercase',
            }}
          >
            O conteúdo é o novo negócio digital.
          </p>
          <p style={{ fontSize: '20px', lineHeight: 1.2, height: '24px' }}>{'\u200b'}</p>
          <p style={{ fontWeight: 700, fontSize: '20px', lineHeight: 1.2 }}>
            E aprender essa habilidade pode abrir portas para oportunidades que você talvez nem
            imaginava:
          </p>
        </div>
      </div>

      {/* Layer 8 (1:880) — 1.HERO3 1 */}
      <div
        data-node-id="1:880"
        data-name="1.HERO3 1"
        data-reveal="zoom-soft"
        style={{
          position: 'absolute',
          left: '-280px',
          top: '2900px',
          width: '1176.534px',
          height: '524px',
          zIndex: 8,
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

      {/* Layer 9 (1:881) — Yellow Heart Left */}
      <div
        data-node-id="1:881"
        data-name="Camada 5 1"
        data-reveal="fade"
        style={{
          ...revealDelay(120),
          position: 'absolute',
          left: '39.21px',
          top: '2974px',
          width: '73.971px',
          height: '66.208px',
          pointerEvents: 'none',
          zIndex: 9,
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

      {/* Layer 10 (1:882) — Yellow Heart Right */}
      <div
        data-node-id="1:882"
        data-name="Camada 5 2"
        data-reveal="fade"
        style={{
          ...revealDelay(200),
          position: 'absolute',
          left: '439.546px',
          top: '3214px',
          width: '51.756px',
          height: '46.325px',
          pointerEvents: 'none',
          zIndex: 10,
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

      {/* Layer 11 (1:883) — Frame 1171275552 ("7 Formas de monetizar") */}
      <section
        data-node-id="1:883"
        style={{
          position: 'absolute',
          left: '20px',
          top: '3331px',
          width: '440px',
          height: '2235px',
          backgroundColor: '#f5f5e8',
          borderRadius: '35px',
          overflow: 'hidden',
          zIndex: 11,
        }}
      >
        {/* Inner Container (1:884) containing Curve (1:885) + 7 Cards (1:886) */}
        <div
          data-node-id="1:884"
          style={{
            position: 'absolute',
            left: '-427.17px',
            top: '19px',
            width: '1387.289px',
            height: '1418px',
          }}
        >
          {/* Curve Vector (1:885) */}
          <div
            data-node-id="1:885"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <img
              src="/assets/mobile-curve-monetize.svg"
              alt=""
              loading="lazy"
              decoding="async"
              style={{
                width: '1100.18px',
                height: '1146.43px',
                transform: 'rotate(163deg)',
                display: 'block',
                flexShrink: 0,
              }}
            />
          </div>

          {/* Stacked 7 Monetize Cards (1:886) */}
          <div
            data-node-id="1:886"
            style={{
              position: 'absolute',
              left: '458.17px',
              top: '249px',
              width: '378px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '10px',
            }}
          >
            {MOBILE_MONETIZE_CARDS.map((card, idx) => (
              <div
                key={card.id}
                data-node-id={card.nodeId}
                data-reveal="pop"
                style={{
                  ...revealDelay(Math.min(idx * 55, 220)),
                  width: `${card.width}px`,
                  height: `${card.height}px`,
                  backgroundColor: '#4f4235',
                  borderRadius: '25px',
                  padding: '45px 30px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    width: `${card.innerWidth}px`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: `${card.contentGap}px`,
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: `${card.headerHeight}px`,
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
                      style={{
                        width: '48px',
                        height: '48px',
                        flexShrink: 0,
                        display: 'block',
                      }}
                    />
                    <p
                      style={{
                        flex: '1 0 0',
                        minWidth: 0,
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: '28px',
                        lineHeight: card.titleLineHeight,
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
                    {card.lines.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copy + CTA (1:936) */}
        <div
          data-node-id="1:936"
          data-reveal="up"
          style={{
            ...revealDelay(80),
            position: 'absolute',
            left: '30px',
            top: '2008px',
            width: '380px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '45px',
          }}
        >
          <p
            data-node-id="1:937"
            style={{
              width: '100%',
              fontFamily: 'var(--font-sans)',
              fontSize: '22px',
              lineHeight: 1.2,
              color: '#4f4235',
              textAlign: 'center',
            }}
          >
            <span>{'Transforme sua criatividade e paixão '}</span>
            <span style={{ fontWeight: 700 }}>na sua principal fonte de renda.</span>
          </p>
          <CtaButton
            nodeId="1:938"
            label="QUERO ENTRAR AGORA!"
            variant="pink-70"
            onClick={onCtaClick}
          />
        </div>

        {/* Yellow Sunburst (1:941) */}
        <div
          data-node-id="1:941"
          data-reveal="accent"
          style={{
            position: 'absolute',
            left: '320px',
            top: '-94px',
            width: '292px',
            height: '292px',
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

        {/* Title (1:943) */}
        <p
          data-node-id="1:943"
          data-reveal="left"
          style={{
            ...revealDelay(60),
            position: 'absolute',
            left: '44px',
            top: '67px',
            width: '352px',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '40px',
            lineHeight: 1.05,
            color: '#4f4235',
            textTransform: 'uppercase',
          }}
        >
          <span>{'7 Formas de '}</span>
          <span style={{ color: '#de9aa5' }}>{'monetizar como criador '}</span>
          <span>de conteúdo</span>
        </p>
      </section>

      {/* Layer 12 (1:945) — Frame 1171275553 (Bonos + Testimonios + Crossed Ribbons) */}
      <section
        data-node-id="1:945"
        style={{
          position: 'absolute',
          left: '20px',
          top: `${9547 + modDelta}px`,
          width: '440px',
          height: '3292px',
          backgroundColor: '#f5f5e8',
          borderRadius: '35px',
          overflow: 'hidden',
          zIndex: 12,
        }}
      >
        {/* BONOS Heading (1:946) */}
        <div
          data-node-id="1:946"
          data-reveal="up"
          style={{
            position: 'absolute',
            left: '221px',
            top: '73px',
            transform: 'translateX(-50%)',
            width: '380px',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '40px',
            lineHeight: 1.05,
            color: '#4f4235',
            textAlign: 'center',
            textTransform: 'uppercase',
          }}
        >
          <p>
            <span style={{ color: '#de9aa5' }}>BÔNUS EXCLUSIVOS</span>{' '}
          </p>
          <p>(APENAS POR TEMPO LIMITADO)</p>
        </div>

        {/* 5 Stacked Bonus Cards (1:947) */}
        <div
          data-node-id="1:947"
          style={{
            position: 'absolute',
            left: '30px',
            top: '247px',
            width: '380px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '16px',
          }}
        >
          {MOBILE_BONUS_CARDS.map((card) => (
            <div
              key={card.nodeId}
              data-node-id={card.nodeId}
              data-name="BONUS"
              data-reveal="pop"
              style={{
                width: '380px',
                height: '410px',
                backgroundColor: '#f4ebb4',
                border: '1px solid rgba(127, 124, 104, 0.15)',
                borderRadius: '35px',
                overflow: 'hidden',
                position: 'relative',
                flexShrink: 0,
              }}
            >
              {card.hasPhonesLayer && (
                <div
                  data-node-id="1:950"
                  style={{
                    position: 'absolute',
                    left: '-1px',
                    top: '18px',
                    width: '432.2px',
                    height: '350.168px',
                  }}
                >
                  <img
                    src="/assets/phones-mockup.webp"
                    alt=""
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
              )}

              <div
                style={{
                  position: 'absolute',
                  left: `${card.photoLeft}px`,
                  top: `${card.photoTop}px`,
                  width: `${card.photoWidth}px`,
                  height: `${card.photoHeight}px`,
                }}
              >
                <img
                  src={card.photoSrc}
                  alt={card.text}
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

              <div
                style={{
                  position: 'absolute',
                  left: `${card.gradLeft}px`,
                  top: '190px',
                  width: '632px',
                  height: '282px',
                  background:
                    'linear-gradient(to bottom, rgba(79, 66, 53, 0), rgba(79, 66, 53, 0.65))',
                  mixBlendMode: 'multiply',
                }}
              />

              <div
                style={{
                  position: 'absolute',
                  left: card.bannerLeft,
                  transform: 'translateX(-50%)',
                  top: `${card.bannerTop}px`,
                  width: `${card.bannerWidth}px`,
                  backgroundColor: '#9a9e6a',
                  borderRadius: '25px',
                  padding: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '10.909px',
                    backgroundColor: '#f1eabb',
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
                  style={{
                    ...(card.textWidth ? { width: `${card.textWidth}px`, flexShrink: 0 } : { flex: '1 0 0', minWidth: 0 }),
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '22px',
                    lineHeight: 1.2,
                    color: '#f5f5e8',
                    textTransform: 'uppercase',
                  }}
                >
                  {card.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 7 Testimonial Video Cards (1:991) */}
        <div
          ref={carouselRef}
          data-node-id="1:991"
          data-reveal="up"
          className="lp-no-scrollbar"
          style={{
            ...revealDelay(80),
            position: 'absolute',
            left: '0px',
            top: '2614px',
            width: '440px',
            height: '305px',
            overflowX: 'auto',
            overflowY: 'hidden',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8.09px',
              width: 'max-content',
            }}
          >
            {MOBILE_TESTIMONIAL_ORDER.map((item) => (
              <div
                key={item.id}
                data-node-id={item.nodeId}
                role="button"
                tabIndex={0}
                className="lp-testimonial-card"
                onClick={() => onVideoClick(item.label)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onVideoClick(item.label);
                  }
                }}
                style={{
                  width: '169.313px',
                  height: '301px',
                  backgroundColor: '#e3e3c8',
                  border: item.hasBorder ? '0.157px solid rgba(127, 124, 104, 0.15)' : undefined,
                  borderRadius: '9.406px',
                  overflow: 'hidden',
                  position: 'relative',
                  flexShrink: 0,
                }}
              >
                <img
                  src={item.icon}
                  alt={`Reproduzir ${item.label}`}
                  loading="lazy"
                  decoding="async"
                  className="lp-play-icon"
                  style={{
                    position: 'absolute',
                    left: '48.38px',
                    top: '113.68px',
                    width: '72.232px',
                    height: '72.232px',
                    display: 'block',
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button inside 1:945 (1:1048) */}
        <CtaButton
          nodeId="1:1048"
          label="QUERO ACESSAR AGORA!"
          variant="pink-75"
          onClick={onCtaClick}
          style={{
            position: 'absolute',
            left: '50px',
            top: '2984px',
          }}
        />

        {/* Crossed Ribbons (1:1051) */}
        <CrossedRibbons nodeId="1:1051" left={-1604} top={3037} />
      </section>

      {/* Layer 13 (1:1105) — Frame 1171275536 (123HERO 2 Overlay Text + CTA) */}
      <div
        data-node-id="1:1105"
        data-reveal="up"
        style={{
          ...revealDelay(90),
          position: 'absolute',
          left: '20px',
          top: '6080px',
          width: '440px',
          height: '531px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '55px',
          zIndex: 13,
        }}
      >
        <div
          data-node-id="1:1106"
          style={{
            width: '440px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '35px',
            textAlign: 'center',
            color: '#f5f5e8',
          }}
        >
          <p
            data-node-id="1:1107"
            style={{
              width: '440px',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '40px',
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
            data-node-id="1:1108"
            style={{
              width: '440px',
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
          nodeId="1:1109"
          label="ENTRE E COMECE SUA TRANSFORMAÇÃO!"
          variant="pink-75"
          onClick={onCtaClick}
          fullWidthMobile
          style={{
            padding: '18px 18px',
          }}
        />
      </div>

      {/* Layer 14 (1:1112) — Testimonials Heading layered over 1:945 */}
      <p
        data-node-id="1:1112"
        data-reveal="up"
        style={{
          position: 'absolute',
          left: '50px',
          top: `${11971 + modDelta}px`,
          width: '380px',
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '40px',
          lineHeight: 1.05,
          color: '#4f4235',
          textAlign: 'center',
          textTransform: 'uppercase',
          zIndex: 14,
          pointerEvents: 'none',
        }}
      >
        <span>{'Veja o que dizem alguns '}</span>
        <span style={{ color: '#de9aa5' }}>alunos da minha comunidade</span>
      </p>

      {/* Layer 15 (1:1113) — Yellow Squiggle above Hero3 */}
      <div
        data-node-id="1:1113"
        data-name="Camada 4 copiar 2 4"
        data-reveal="fade"
        style={{
          position: 'absolute',
          left: '320px',
          top: '2886px',
          width: '110.6px',
          height: '18.135px',
          pointerEvents: 'none',
          zIndex: 15,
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

      {/* Layer 16 (1:1114) */}
      <div
        data-node-id="1:1114"
        data-name="123HERO 2"
        data-reveal="zoom-soft"
        style={{
          position: 'absolute',
          left: '-103px',
          top: '5579px',
          width: '1032.835px',
          height: '460px',
          zIndex: 16,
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

      {/* Layer 17 (1:1115) — Frame 28 (15 Program Modules Accordion) */}
      <div
        ref={modulesRef}
        data-node-id="1:1115"
        style={{
          position: 'absolute',
          left: '26px',
          top: '6849px',
          width: '440px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '8px',
          zIndex: 17,
        }}
      >
        {PROGRAM_MODULES.map((mod, idx) => {
          const isOpen = !!openModules[mod.id];
          return (
            <div
              key={mod.id}
              data-node-id={MOBILE_MODULE_NODE_IDS[idx]}
              data-reveal="up"
              style={{
                ...revealDelay(Math.min(idx * 35, 240)),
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

      {/* Layer 18 (1:1208) — Frame 1171275535 (5 Summary Features Card + CTA + Social Proof) */}
      <div
        data-node-id="1:1208"
        data-reveal="pop"
        style={{
          position: 'absolute',
          left: '20px',
          top: `${8313 + modDelta}px`,
          width: '440px',
          height: '581px',
          borderRadius: '35px',
          overflow: 'hidden',
          zIndex: 18,
        }}
      >
        <div
          data-node-id="1:1209"
          style={{
            position: 'absolute',
            left: '0px',
            top: '0px',
            width: '440px',
            height: '581px',
            backgroundColor: '#f5f5e8',
            borderRadius: '25px',
          }}
        />
        <div
          data-node-id="1:1210"
          style={{
            position: 'absolute',
            left: '0px',
            top: '0px',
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
            data-node-id="1:1211"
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
                key={MOBILE_SUMMARY_NODE_IDS[idx]}
                data-node-id={MOBILE_SUMMARY_NODE_IDS[idx]}
                data-reveal="up"
                style={{
                  ...revealDelay(80 + idx * 55),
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
            data-node-id="1:1232"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '25px',
            }}
          >
            <CtaButton
              nodeId="1:1233"
              label="QUERO ENTRAR AGORA!"
              variant="pink-70"
              onClick={onCtaClick}
              style={{ width: '380px' }}
            />
            <SocialProofBadge variant="card" nodeId="1:1236" />
          </div>
        </div>
      </div>

      {/* Layer 19 (1:1256) — Frame 1171275544 (Gallery Row 1) */}
      <div
        data-node-id="1:1256"
        data-reveal="left"
        style={{
          ...revealDelay(50),
          position: 'absolute',
          left: '-460.158px',
          top: `${8977 + modDelta}px`,
          width: '1243.604px',
          height: '249.307px',
          display: 'flex',
          alignItems: 'center',
          gap: '9.386px',
          zIndex: 19,
        }}
      >
        {['1:1257', '1:1258', '1:1259', '1:1260', '1:1261', '1:1262'].map((id) => (
          <div
            key={id}
            data-node-id={id}
            style={{
              width: '199.446px',
              height: '249.307px',
              backgroundColor: '#3a5c7c',
              borderRadius: '16.943px',
              flexShrink: 0,
            }}
          />
        ))}
      </div>

      {/* Layer 20 (1:1263) — Frame 1171275545 (Gallery Row 2) */}
      <div
        data-node-id="1:1263"
        data-reveal="right"
        style={{
          ...revealDelay(110),
          position: 'absolute',
          left: '-526.445px',
          top: `${9235.692 + modDelta}px`,
          width: '1243.604px',
          height: '249.307px',
          display: 'flex',
          alignItems: 'center',
          gap: '9.386px',
          zIndex: 20,
        }}
      >
        {['1:1264', '1:1265', '1:1266', '1:1267', '1:1268', '1:1269'].map((id) => (
          <div
            key={id}
            data-node-id={id}
            style={{
              width: '199.446px',
              height: '249.307px',
              backgroundColor: '#3a5c7c',
              borderRadius: '16.943px',
              flexShrink: 0,
            }}
          />
        ))}
      </div>

      {/* Layer 21 (1:1270) — Frame 43 (Value Stack + Offer) */}
      <section
        data-node-id="1:1270"
        style={{
          position: 'absolute',
          left: '-316px',
          top: `${12947 + modDelta}px`,
          width: '1116px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '33px',
          zIndex: 21,
        }}
      >
        <p
          data-node-id="1:1271"
          data-reveal="up"
          style={{
            width: '440px',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '40px',
            lineHeight: 1.05,
            color: '#f5f5e8',
            textAlign: 'center',
            textShadow: '0px 2px 4px rgba(0, 0, 0, 0.25)',
            textTransform: 'uppercase',
          }}
        >
          <span style={{ color: '#f1eabb' }}>
            ISSO É TUDO O QUE VOCÊ LEVA SE ENTRAR HOJE MESMO
          </span>
          <span>{' NO "CRIADOR DE CONTEÚDO EM 30 DIAS"'}</span>
        </p>

        {/* Cream Value Stack Card (1:1272) */}
        <div
          id="oferta-mobile"
          data-node-id="1:1272"
          style={{
            width: '440px',
            height: '1586px',
            backgroundColor: '#f5f5e8',
            borderRadius: '35px',
            overflow: 'hidden',
            position: 'relative',
            flexShrink: 0,
          }}
        >
          {/* Stack List + Total Pill (1:1273) */}
          <div
            data-node-id="1:1273"
            style={{
              position: 'absolute',
              left: '28px',
              top: '60px',
              width: '380px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '55px',
            }}
          >
            <div
              data-node-id="1:1274"
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '15px',
              }}
            >
              {MOBILE_STACK_ROWS.map((row, idx) => (
                <div
                  key={row.id}
                  data-node-id={row.nodeId}
                  data-reveal="up"
                  style={{
                    ...revealDelay(Math.min(idx * 40, 320)),
                    width: '100%',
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
                        backgroundColor: '#f1eabb',
                        borderRadius: '8.727px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        fontSize: '18.522px',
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
                      fontSize: '18px',
                      lineHeight: 1.2,
                      color: '#4f4235',
                    }}
                  >
                    <span style={{ fontWeight: 700 }}>{row.text}</span>
                    {row.valueSeparator && (
                      <span style={{ fontWeight: 400 }}>{row.valueSeparator}</span>
                    )}
                  </p>
                </div>
              ))}
            </div>

            {/* Dark Brown Total Pill (1:1333) */}
            <div
              data-node-id="1:1333"
              data-reveal="pop"
              style={{
                ...revealDelay(120),
                width: '380px',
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
                data-node-id="1:1334"
                style={{
                  position: 'relative',
                  width: '233px',
                  height: '31px',
                }}
              >
                <p
                  data-node-id="1:1335"
                  style={{
                    position: 'absolute',
                    left: '0px',
                    top: '0px',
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
                  data-node-id="1:1336"
                  style={{
                    position: 'absolute',
                    left: '96px',
                    top: '4.5px',
                    width: '134.5px',
                    height: '20px',
                    pointerEvents: 'none',
                  }}
                >
                  <img
                    src="/assets/strike-pink.svg"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{
                      position: 'absolute',
                      inset: '-7.42% -0.16%',
                      width: '100.32%',
                      height: '114.84%',
                      display: 'block',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Price Offer Block (1:1337) */}
          <div
            data-node-id="1:1337"
            style={{
              position: 'absolute',
              left: '30px',
              top: '1057px',
              width: '380px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '30px',
            }}
          >
            <p
              data-node-id="1:1338"
              data-reveal="up"
              style={{
                width: '380px',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '35px',
                lineHeight: 1.05,
                color: '#4f4235',
                textAlign: 'center',
                textTransform: 'uppercase',
              }}
            >
              Seu investimento no Criador de Conteúdo em 30 Dias SOMENTE HOJE
            </p>
            <p
              data-node-id="1:1339"
              data-reveal="price"
              style={{
                ...revealDelay(140),
                width: '100%',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '90px',
                lineHeight: 1.05,
                color: '#9a9e6a',
                textAlign: 'center',
                textTransform: 'uppercase',
              }}
            >
              $397 USD
            </p>
            <CtaButton
              nodeId="1:1340"
              label="QUERO ACESSAR AGORA!"
              variant="pink-75"
              onClick={onCtaClick}
            />
          </div>

          {/* Bottom Warning Strip (1:1343) */}
          <div
            data-node-id="1:1343"
            data-reveal="fade"
            style={{
              ...revealDelay(160),
              position: 'absolute',
              left: '0px',
              top: '1470px',
              width: '440px',
              height: '77px',
              backgroundColor: '#f1eabb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              data-node-id="1:1344"
              style={{
                flex: '1 0 0',
                minWidth: 0,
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
                data-node-id="1:1347"
                style={{
                  width: '349px',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: '18px',
                  lineHeight: 1.2,
                  color: '#4f4235',
                }}
              >
                {'IMPORTANTE:\u00a0As aulas gravadas serão liberadas de forma progressiva'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Layer 22 (1:1348) — FAQ Container (FAQ Accordion, WhatsApp Card, Footer, Ribbons) */}
      <section
        data-node-id="1:1348"
        data-name="FAQ"
        style={{
          position: 'absolute',
          left: '22px',
          top: `${16159 + modDelta}px`,
          width: '440px',
          height: `${2195 + faqDelta}px`,
          backgroundColor: '#f5f5e8',
          borderRadius: '35px',
          overflow: 'hidden',
          zIndex: 22,
        }}
      >
        {/* Background Curve (1:1349) */}
        <div
          data-node-id="1:1349"
          data-name="DETALHE"
          style={{
            position: 'absolute',
            left: '-524px',
            top: '114px',
            width: '1817.325px',
            height: '1838.916px',
            pointerEvents: 'none',
          }}
        >
          <img
            src="/assets/mobile-faq-bg-curve.svg"
            alt=""
            loading="lazy"
            decoding="async"
            style={{ display: 'block', width: '1817.33px', height: '1838.92px' }}
          />
        </div>

        {/* Bottom-Left Yellow Sunburst (1:1351) */}
        <div
          data-node-id="1:1351"
          data-name="STAR"
          data-reveal="accent"
          style={{
            ...revealDelay(160),
            position: 'absolute',
            left: '-102px',
            top: `${1720 + faqDelta}px`,
            width: '320px',
            height: '320px',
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

        {/* WhatsApp Support Card (1:1353) */}
        <div
          data-node-id="1:1353"
          data-name="WHATSAPP"
          data-reveal="pop"
          style={{
            ...revealDelay(80),
            position: 'absolute',
            left: '28px',
            top: `${1531 + faqDelta}px`,
            width: '380px',
            height: '378px',
          }}
        >
          <div
            data-node-id="1:1354"
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#9a9e6a',
              border: '1px solid rgba(127, 124, 104, 0.15)',
              borderRadius: '35px',
              overflow: 'hidden',
            }}
          >
            <div
              data-node-id="1:1356"
              style={{
                position: 'absolute',
                left: '12px',
                top: '21px',
                width: '354px',
                padding: '35px 30px',
                borderRadius: '25px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '50px',
              }}
            >
              <div
                data-node-id="1:1357"
                style={{
                  width: '318px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: '15px',
                }}
              >
                <div
                  data-node-id="1:1358"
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
                    data-node-id="1:1362"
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
                  data-node-id="1:1363"
                  style={{
                    width: '318px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '20px',
                    lineHeight: 1.2,
                    color: '#f5f5e8',
                  }}
                >
                  {
                    'Vamos conversar por aqui. Minha equipe de suporte está pronta\u00a0para ajudar você a não perder nenhum detalhe.'
                  }
                </p>
              </div>
              <CtaButton
                nodeId="1:1364"
                label="QUERO ENTRAR AGORA!"
                variant="cream-70"
                onClick={onWhatsappClick}
              />
            </div>
          </div>
        </div>

        {/* PREGUNTAS Y RESPUESTAS Heading (1:1367) */}
        <div
          data-node-id="1:1367"
          data-reveal="up"
          style={{
            ...revealDelay(60),
            position: 'absolute',
            left: 'calc(50% - 2.5px)',
            transform: 'translateX(-50%)',
            top: '219px',
            width: '359px',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '40px',
            lineHeight: 1.05,
            color: '#4f4235',
            textAlign: 'center',
            textTransform: 'uppercase',
          }}
        >
          <p>{'PERGUNTAS '}</p>
          <p style={{ color: '#de9aa5' }}>E RESPOSTAS</p>
        </div>

        {/* Pink Squiggle ONDINHAS (1:1368) */}
        <div
          data-node-id="1:1368"
          data-name="ONDINHAS"
          data-reveal="fade"
          style={{
            position: 'absolute',
            left: '178px',
            top: '175px',
            width: '83px',
            height: '13.609px',
            pointerEvents: 'none',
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

        {/* 10 FAQ Accordions CAIXA DE TEXTO (1:1370) */}
        <div
          ref={faqRef}
          data-node-id="1:1370"
          data-name="CAIXA DE TEXTO"
          style={{
            position: 'absolute',
            left: '28px',
            top: '334px',
            width: '380px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '10px',
          }}
        >
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = !!openFaqs[item.id];
            return (
              <div
                key={item.id}
                data-node-id={MOBILE_FAQ_NODE_IDS[idx]}
                data-reveal="up"
                style={{
                  ...revealDelay(Math.min(idx * 40, 260)),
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
                        width: '100%',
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

        {/* Footer (1:1433) */}
        <footer
          data-node-id="1:1433"
          data-reveal="up"
          style={{
            ...revealDelay(80),
            position: 'absolute',
            left: '28px',
            top: `${1987 + faqDelta}px`,
            width: '380px',
            height: '170px',
            backgroundColor: '#f5f5e8',
            border: '1px solid rgba(127, 124, 104, 0.15)',
            borderRadius: '25px',
            padding: '30px 25px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '35px',
          }}
        >
          <div
            data-node-id="1:1434"
            style={{
              width: '100%',
              fontFamily: 'var(--font-sans)',
              fontSize: '16px',
              lineHeight: 1.2,
              color: '#4f4235',
              textAlign: 'center',
            }}
          >
            <p>{'Copyright © 2025 pauufukuda. '}</p>
            <p style={{ fontWeight: 700 }}>Todos os direitos reservados.</p>
          </div>
          <div
            data-node-id="1:1435"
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
              data-node-id="1:1438"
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
            <img
              src="/assets/broud-logo.svg"
              alt="BROUD"
              loading="lazy"
              decoding="async"
              style={{ width: '83.785px', height: '12.374px', flexShrink: 0, display: 'block' }}
            />
          </div>
        </footer>

        {/* Top Crossed Ribbons inside FAQ (1:1447) */}
        <CrossedRibbons nodeId="1:1447" left={-1695} top={-57} />
      </section>

      {/* Layer 23 (1:1501) — Frame 1171275772 (Mentor Paula Card) */}
      <section
        data-node-id="1:1501"
        style={{
          position: 'absolute',
          left: '22px',
          top: `${14803 + modDelta}px`,
          width: '440px',
          height: '1330px',
          backgroundColor: '#f1eabb',
          borderRadius: '35px',
          overflow: 'hidden',
          zIndex: 23,
        }}
      >
        {/* Artwork & Photo Group (1:1502) */}
        <div
          data-node-id="1:1502"
          style={{
            position: 'absolute',
            left: '-137px',
            top: '-213px',
            width: '813.988px',
            height: '824.952px',
          }}
        >
          <div
            data-node-id="1:1503"
            style={{
              position: 'absolute',
              left: '0px',
              top: '0px',
              width: '813.988px',
              height: '824.952px',
            }}
          >
            {/* Outer Cream Swirl (1:1504) */}
            <div
              data-node-id="1:1504"
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
              }}
            >
              <img
                src="/assets/mobile-mentor-curve-1.svg"
                alt=""
                loading="lazy"
                decoding="async"
                style={{
                  width: '596.728px',
                  height: '621.817px',
                  transform: 'rotate(27deg) scaleX(-1)',
                  display: 'block',
                  flexShrink: 0,
                }}
              />
            </div>

            {/* Inner Pink Swirl (1:1505) */}
            <div
              data-node-id="1:1505"
              style={{
                position: 'absolute',
                inset: '18.81% 15.61% 22.78% 24.2%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
              }}
            >
              <img
                src="/assets/mobile-mentor-curve-2.svg"
                alt=""
                loading="lazy"
                decoding="async"
                style={{
                  width: '362.955px',
                  height: '378.215px',
                  transform: 'rotate(-113deg) scaleX(-1)',
                  display: 'block',
                  flexShrink: 0,
                }}
              />
            </div>

            {/* Shadow (1:1506) */}
            <div
              data-node-id="1:1506"
              style={{
                position: 'absolute',
                left: '124.57px',
                top: '281.89px',
                width: '437.888px',
                height: '493.956px',
                mixBlendMode: 'multiply',
                pointerEvents: 'none',
              }}
            >
              <img
                src="/assets/mentor-shadow.webp"
                alt=""
                loading="lazy"
                decoding="async"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>

            {/* Phones Mockup behind Pau (1:1507) */}
            <div
              data-node-id="1:1507"
              data-reveal="up"
              style={{
                ...revealDelay(60),
                position: 'absolute',
                left: '149.2px',
                top: '269.54px',
                width: '403.972px',
                height: '327.297px',
                pointerEvents: 'none',
              }}
            >
              <img
                src="/assets/phones-mockup.webp"
                alt=""
                loading="lazy"
                decoding="async"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>

            {/* Paula Photo Cutout (1:1508) */}
            <div
              data-node-id="1:1508"
              data-reveal="up"
              style={{
                ...revealDelay(140),
                position: 'absolute',
                left: '153.95px',
                top: '275.15px',
                width: '369.025px',
                height: '416.275px',
                pointerEvents: 'none',
              }}
            >
              <img
                src="/assets/mentor-pau.webp"
                alt="Paula Fukuda"
                loading="lazy"
                decoding="async"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            </div>
          </div>

          {/* Glass Badge @pauufukuda (1:1509) */}
          <div
            data-node-id="1:1509"
            data-reveal="pop"
            style={{
              ...revealDelay(220),
              position: 'absolute',
              left: '311.43px',
              top: '578.82px',
              width: '193.835px',
              backgroundColor: '#5a84af',
              backdropFilter: 'blur(5.966px)',
              borderRadius: '13.424px',
              padding: '5.937px 14.842px',
              display: 'flex',
              alignItems: 'center',
              gap: '5.937px',
            }}
          >
            <div
              data-node-id="1:1510"
              style={{
                flex: '1 0 0',
                minWidth: 0,
                height: '39.132px',
                backdropFilter: 'blur(3.175px)',
                borderRadius: '477.283px',
                display: 'flex',
                alignItems: 'center',
                gap: '11.873px',
              }}
            >
              <div
                data-node-id="1:1511"
                style={{
                  width: '27.486px',
                  height: '27.486px',
                  borderRadius: '710.463px',
                  border: '3.692px solid #f1eabb',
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
                    left: '0px',
                    top: '0.11px',
                    width: '27.534px',
                    height: '27.534px',
                    display: 'block',
                  }}
                />
              </div>
              <div
                data-node-id="1:1513"
                style={{
                  padding: '2.8px 0px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  lineHeight: 1.2,
                  flexShrink: 0,
                  whiteSpace: 'nowrap',
                }}
              >
                <p
                  data-node-id="1:1514"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '12.887px',
                    letterSpacing: '-0.3222px',
                    color: '#f5f5e8',
                    textTransform: 'uppercase',
                  }}
                >
                  Paula Fukuda
                </p>
                <p
                  data-node-id="1:1515"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '9.665px',
                    letterSpacing: '-0.2416px',
                    color: '#f1eabb',
                  }}
                >
                  @pauufukuda
                </p>
              </div>
            </div>

            <div
              data-node-id="1:1516"
              style={{
                width: '30.277px',
                height: '30.277px',
                backgroundColor: '#f1eabb',
                borderRadius: '8.415px',
                padding: '4.947px 9.893px',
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
                style={{ width: '19.153px', height: '19.153px', flexShrink: 0, display: 'block' }}
              />
            </div>
          </div>
        </div>

        {/* Bio Column + CTA (1:1519) */}
        <div
          data-node-id="1:1519"
          style={{
            position: 'absolute',
            left: '30px',
            top: '513px',
            width: '380px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '35px',
          }}
        >
          <div
            data-node-id="1:1520"
            data-reveal="left"
            style={{
              ...revealDelay(60),
              width: '389px',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '50px',
              lineHeight: 1.05,
              color: '#4f4235',
              textTransform: 'uppercase',
            }}
          >
            <p>{'SUA MENTORA '}</p>
            <p>NESTA JORNADA</p>
          </div>

          <div
            data-node-id="1:1521"
            data-reveal="up"
            style={{
              ...revealDelay(140),
              width: '100%',
              fontFamily: 'var(--font-sans)',
              color: '#4f4235',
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
            <p style={{ fontSize: '20px' }}>
              <span style={{ lineHeight: 1.8 }}>
                {'Sou especialista em estratégias orgânicas de redes sociais e '}
              </span>
              <span style={{ lineHeight: 1.2 }}>
                criação de conteúdo. Já faturei mais de 1 milhão de dólares usando apenas o poder
                do conteúdo autêntico em plataformas como Instagram e TikTok.
              </span>
            </p>
            <p style={{ fontSize: '20px', lineHeight: 1.2, height: '24px' }}>{'\u200b'}</p>
            <p style={{ fontSize: '20px', lineHeight: 1.2 }}>
              Vou compartilhar com você todos os meus segredos das redes sociais que me permitem
              viver disso há quase 5 anos, seja para se destacar com sua marca pessoal, trabalhar
              como estrategista de conteúdo ou viver criando conteúdo UGC em parceria com marcas.
            </p>
            <p style={{ fontSize: '20px', lineHeight: 1.2, height: '24px' }}>{'\u200b'}</p>
            <p style={{ fontWeight: 700, fontSize: '20px', lineHeight: 1.2 }}>
              É hora de criar seu negócio digital!
            </p>
          </div>

          <CtaButton
            nodeId="1:1522"
            label="QUERO ACESSAR AGORA!"
            variant="pink-70"
            onClick={onCtaClick}
            style={{ width: '379px' }}
          />
        </div>

        {/* Bottom IG Stories UI Icons Bar (1:1525) */}
        <img
          data-node-id="1:1525"
          data-reveal="fade"
          src="/assets/ig-ui-bar.svg"
          alt=""
          loading="lazy"
          decoding="async"
          style={{
            ...revealDelay(160),
            position: 'absolute',
            left: '51px',
            top: '1259px',
            width: '334px',
            height: '22.972px',
            display: 'block',
            pointerEvents: 'none',
          }}
        />
      </section>

      {/* Layer 24 (1:1538) — Pink Flower above Offer */}
      <div
        data-node-id="1:1538"
        data-name="123Camada 2 4"
        data-reveal="accent"
        style={{
          ...revealDelay(100),
          position: 'absolute',
          left: '302px',
          top: `${12830.227 + modDelta}px`,
          width: '158.103px',
          height: '158.459px',
          pointerEvents: 'none',
          zIndex: 24,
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

      {/* Layer 25 (1:1539) — Pink Flower Left of Modules */}
      <div
        data-node-id="1:1539"
        data-name="123Camada 2 5"
        data-reveal="accent"
        style={{
          ...revealDelay(100),
          position: 'absolute',
          left: '-68px',
          top: '6691.227px',
          width: '158.103px',
          height: '158.459px',
          pointerEvents: 'none',
          zIndex: 25,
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

      {/* Layer 26 (1:1540) — Group 12 ("CONTENIDO DEL PROGRAMA" + Yellow Squiggle) */}
      <div
        data-node-id="1:1540"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 26,
        }}
      >
        <div
          data-node-id="1:1541"
          data-name="Camada 4 copiar 2 3"
          data-reveal="fade"
          style={{
            position: 'absolute',
            left: '177px',
            top: '6671px',
            width: '125px',
            height: '20.496px',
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
        <div
          data-node-id="1:1543"
          data-reveal="up"
          style={{
            ...revealDelay(70),
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            top: '6731px',
            width: '308px',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '40px',
            lineHeight: 1.05,
            color: '#f5f5e8',
            textAlign: 'center',
            textShadow: '0px 2px 4px rgba(0, 0, 0, 0.25)',
            textTransform: 'uppercase',
          }}
        >
          <p>{'CONTEÚDO '}</p>
          <p style={{ color: '#f1eabb' }}>DO PROGRAMA</p>
        </div>
      </div>

      {/* Layer 27 (1:1544) — Frame 1171275773 (Floating Yellow Hero Bar) */}
      <div
        data-node-id="1:1544"
        data-reveal="pop"
        style={{
          ...revealDelay(260),
          position: 'absolute',
          left: '10px',
          top: '716px',
          width: '460px',
          height: '76px',
          backgroundColor: '#f1eabb',
          backdropFilter: 'blur(6.195px)',
          borderRadius: '20.622px',
          padding: '22.803px 19.003px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 27,
        }}
      >
        <div
          data-node-id="1:1545"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '11.402px',
            flexShrink: 0,
          }}
        >
          <img
            src="/assets/flower-icon.webp"
            alt=""
            decoding="async"
            style={{
              width: '29.997px',
              height: '30.233px',
              objectFit: 'cover',
              display: 'block',
              flexShrink: 0,
            }}
          />
          <p
            data-node-id="1:1548"
            style={{
              width: '175px',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '16px',
              lineHeight: 1.05,
              color: '#4f4235',
              textTransform: 'uppercase',
            }}
          >
            transforme sua paixão em um negócio rentável
          </p>
        </div>

        <CtaButton
          nodeId="1:1551"
          label="QUERO ENTRAR AGORA!"
          variant="pink-compact"
          onClick={onCtaClick}
        />
      </div>
    </div>
  );
};
