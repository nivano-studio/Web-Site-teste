export interface MonetizeCardData {
  id: string;
  nodeId: string;
  title: string;
  description: string[];
  x: number;
  y: number;
  width: number;
  height: number;
  wide?: boolean;
  titleLineHeight?: number;
}

export interface ModuleItem {
  id: string;
  nodeId: string;
  title: string;
  description: string;
  defaultOpen?: boolean;
  altArrow?: boolean;
}

export interface FaqItem {
  id: string;
  nodeId: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface StackRow {
  id: string;
  nodeId: string;
  text: string;
  valueLabel: string;
  kind: 'check' | 'gift';
}

export const CHECKLIST_ITEMS = [
  {
    nodeId: '1:396',
    text: 'Has intentado crear contenido, pero te frustras porque no creces.',
  },
  {
    nodeId: '1:401',
    text: 'Te da miedo la cámara, sientes que no sabes qué decir o no te animas a empezar.',
  },
  {
    nodeId: '1:406',
    text: 'Quieres hacer de las redes sociales más que un hobby y convertirlas en un negocio.',
  },
  {
    nodeId: '1:411',
    text: 'No tienes idea de cómo estructurar contenido, editarlo o hacer que realmente conecte con tu audiencia.',
  },
  {
    nodeId: '1:416',
    text: 'Quieres aprender a monetizar tu contenido y tener una estrategia real para que funcione.',
  },
  {
    nodeId: '1:421',
    text: 'Te llama la atención los Podcasts, Youtube, colaborar con marcas y más',
  },
];

export const MONETIZE_CARDS: MonetizeCardData[] = [
  {
    id: 'ugc',
    nodeId: '1:427',
    title: 'Creador UGC',
    description: ['Trabaja con marcas creando contenido sin necesidad de ser influencer.'],
    x: 382,
    y: 2510.045,
    width: 376,
    height: 230,
    titleLineHeight: 1.2,
  },
  {
    id: 'infoproductos',
    nodeId: '1:448',
    title: 'Infoproductos',
    description: ['Crea y vende cursos, ebooks o programas digitales.'],
    x: 769,
    y: 2510.045,
    width: 378,
    height: 230,
    titleLineHeight: 1.2,
  },
  {
    id: 'productos-digitales',
    nodeId: '1:462',
    title: 'Productos digitales',
    description: ['Diseña templates, recursos o packs que otros puedan comprar.'],
    x: 1158,
    y: 2510.045,
    width: 376,
    height: 230,
    titleLineHeight: 1.05,
  },
  {
    id: 'membresias',
    nodeId: '1:434',
    title: 'Membresías y suscripciones',
    description: ['Genera ingresos recurrentes con una comunidad exclusiva.'],
    x: 382,
    y: 2752.045,
    width: 376,
    height: 230,
    titleLineHeight: 1.05,
  },
  {
    id: 'asesorias',
    nodeId: '1:455',
    title: 'Asesorías 1 a 1',
    description: ['Cobra por ayudar a otros a lograr lo que tú ya dominas.'],
    x: 769,
    y: 2752.045,
    width: 378,
    height: 230,
    titleLineHeight: 1.2,
  },
  {
    id: 'strategist',
    nodeId: '1:441',
    title: 'Content Strategist',
    description: ['Ayuda a marcas y negocios a estructurar su contenido de forma efectiva.'],
    x: 1161,
    y: 2752.045,
    width: 376,
    height: 230,
    titleLineHeight: 1.05,
  },
  {
    id: 'youtube-tiktok',
    nodeId: '1:469',
    title: 'Monetización en YouTube y TikTok shop',
    description: ['Gana dinero con visualizaciones ', 'y contenido evergreen.'],
    x: 382,
    y: 2994,
    width: 765,
    height: 230,
    wide: true,
    titleLineHeight: 1.2,
  },
];

export const SUMMARY_FEATURES = [
  { nodeId: '1:480', text: '+16 Módulos', lineHeight: 1.2 },
  { nodeId: '1:484', text: '+80 Lecciones', lineHeight: 1.2 },
  { nodeId: '1:488', text: 'Acceso inmediato a todo el contenido', lineHeight: 1.05 },
  { nodeId: '1:492', text: 'Clases grabadas + sesiones en vivo', lineHeight: 1.05 },
  { nodeId: '1:496', text: 'Acompañamiento exclusivo en WhatsApp', lineHeight: 1.05 },
];

export const PROGRAM_MODULES: ModuleItem[] = [
  {
    id: 'mod-1',
    nodeId: '1:532',
    title: 'MENTALIDAD GANADORA',
    description:
      'Aprende a romper creencias limitantes, reprogramar tu mentalidad y visualizar tu éxito en la creación de contenido.',
    defaultOpen: true,
  },
  {
    id: 'mod-2',
    nodeId: '1:540',
    title: 'BASES DE CREACIÓN DE CONTENIDO',
    description:
      'Domina los pilares fundamentales de la creación orgánica para conectar con tu audiencia ideal desde cero.',
  },
  {
    id: 'mod-3',
    nodeId: '1:546',
    title: 'MARCA PERSONAL',
    description:
      'Construye una identidad auténtica, diferenciada y memorable en Instagram, TikTok y YouTube.',
  },
  {
    id: 'mod-4',
    nodeId: '1:552',
    title: 'HERRAMIENTAS Y APPS ESENCIALES',
    description:
      'Descubre las herramientas y aplicaciones que facilitan la ideación, grabación y gestión diaria de tu contenido.',
  },
  {
    id: 'mod-5',
    nodeId: '1:558',
    title: 'CONVIÉRTETE EN CREADOR UGC',
    description:
      'Aprende cómo crear contenido para marcas, armar tu portafolio y cerrar tus primeras colaboraciones pagadas.',
  },
  {
    id: 'mod-6',
    nodeId: '1:564',
    title: 'HAZTE VIRAL',
    description:
      'Entiende cómo funcionan los algoritmos y qué estructura de retención impulsa el alcance orgánico.',
  },
  {
    id: 'mod-7',
    nodeId: '1:570',
    title: 'HOOKS VIRALES',
    description:
      'Aprende fórmulas probadas de ganchos visuales y verbales para captar la atención en los primeros 3 segundos.',
  },
  {
    id: 'mod-8',
    nodeId: '1:576',
    title: 'PLANIFICACIÓN DE CONTENIDO',
    description:
      'Organiza tu calendario editorial semanal y mensual sin bloqueos creativos ni estrés.',
  },
  {
    id: 'mod-9',
    nodeId: '1:582',
    title: 'MONETIZA TUS REDES',
    description:
      'Explora múltiples fuentes de ingreso digital: infoproductos, asesorías, membresías, marcas y afiliados.',
  },
  {
    id: 'mod-10',
    nodeId: '1:588',
    title: 'EDICIÓN COMO UN PRO',
    description:
      'Edita videos dinámicos con ritmo, subtítulos, transiciones y audio limpio que retienen al espectador.',
  },
  {
    id: 'mod-11',
    nodeId: '1:594',
    title: 'MONETIZA YOUTUBE',
    description:
      'Estrategias para crear videos largos y Shorts con tráfico evergreen y monetización sostenible.',
  },
  {
    id: 'mod-12',
    nodeId: '1:600',
    title: 'COMO GRABAR Y ORGANIZAR TU CONTENIDO',
    description:
      'Configura iluminación, encuadre y grabación por lotes para producir una semana de contenido en horas.',
  },
  {
    id: 'mod-13',
    nodeId: '1:606',
    title: 'CREA TU NEGOCIO DIGITAL',
    description:
      'Transforma tu comunidad en un ecosistema de ventas recurrentes con ofertas claras y embudos simples.',
  },
  {
    id: 'mod-14',
    nodeId: '1:612',
    title: 'TU PLAN DE ACCIÓN',
    description:
      'Hoja de ruta paso a paso durante 30 días para publicar con consistencia y medir tus resultados.',
    altArrow: true,
  },
  {
    id: 'mod-15',
    nodeId: '1:618',
    title: 'IMPULSA TU CONTENIDO CON PUBLICIDAD',
    description:
      'Amplifica tus mejores piezas orgánicas con pauta estratégica para escalar alcance y ventas.',
  },
];

export const STACK_ROWS: StackRow[] = [
  {
    id: 'stack-1',
    nodeId: '1:75',
    text: 'Acceso inmediato al curso "Creador de Contenido en 30 Días"',
    valueLabel: 'Valorado en $997',
    kind: 'check',
  },
  {
    id: 'stack-2',
    nodeId: '1:81',
    text: 'Acceso de por vida al contenido y futuras actualizaciones',
    valueLabel: 'Valorado en $397',
    kind: 'check',
  },
  {
    id: 'stack-3',
    nodeId: '1:87',
    text: '+16 módulos con +50 lecciones grabadas y estructuradas paso a paso',
    valueLabel: 'Valorado en $597',
    kind: 'check',
  },
  {
    id: 'stack-4',
    nodeId: '1:93',
    text: 'Clases en vivo con acceso a las grabaciones',
    valueLabel: 'Valorado en $297',
    kind: 'check',
  },
  {
    id: 'stack-5',
    nodeId: '1:99',
    text: 'Acompañamiento y soporte vía WhatsApp',
    valueLabel: 'Valorado en $197',
    kind: 'check',
  },
  {
    id: 'stack-6',
    nodeId: '1:105',
    text: 'Networking exclusivo con otros creadores y comunidad privada',
    valueLabel: 'Valorado en $197',
    kind: 'check',
  },
  {
    id: 'stack-7',
    nodeId: '1:111',
    text: 'BONO #1: Clase en vivo de Creencias Limitantes con Orlando (Coach de PNL)',
    valueLabel: 'Valorado en $197',
    kind: 'gift',
  },
  {
    id: 'stack-8',
    nodeId: '1:117',
    text: 'BONO #2: Sesiones en vivo de revisión de cuentas y correcciones con Pau',
    valueLabel: 'Valorado en $197',
    kind: 'gift',
  },
  {
    id: 'stack-9',
    nodeId: '1:123',
    text: 'BONO #3: Clase de Marca Personal con invitada especial',
    valueLabel: 'Valorado en $147',
    kind: 'gift',
  },
  {
    id: 'stack-10',
    nodeId: '1:129',
    text: 'BONO #4: +18 Plantillas y recursos prácticos para cada módulo',
    valueLabel: 'Valorado en $147',
    kind: 'gift',
  },
  {
    id: 'stack-11',
    nodeId: '1:135',
    text: 'BONO #5: Acceso garantizado a actualizaciones cada 3 meses',
    valueLabel: 'Valorado en $147',
    kind: 'gift',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    nodeId: '1:625',
    question: '¿Cuáles son los métodos de pago?',
    answer:
      'Puedes pagar con tarjeta de crédito o débito para acceso inmediato al programa. También aceptamos pagos vía Paypal y transferencias bancarias en algunos países.',
    defaultOpen: true,
  },
  {
    id: 'faq-2',
    nodeId: '1:633',
    question: '¿Cuál es la inversión para ingresar a "Creador de Contenido en 30 Días"?',
    answer:
      'La inversión única solo por hoy es de $397 USD, incluyendo acceso de por vida, los 16 módulos y los 5 bonos exclusivos.',
  },
  {
    id: 'faq-3',
    nodeId: '1:639',
    question: '¿PUEDO COMPRAR CON DOS TARJETAS?',
    answer:
      'Sí, en la plataforma de pago puedes dividir el monto entre dos tarjetas o combinar métodos disponibles según tu país.',
  },
  {
    id: 'faq-4',
    nodeId: '1:645',
    question: 'NO VIVO EN PERÚ, ¿CÓMO HAGO LA COMPRA?',
    answer:
      'El programa es 100% online y acepta pagos internacionales en tu moneda local convertida automáticamente desde USD.',
  },
  {
    id: 'faq-5',
    nodeId: '1:651',
    question: '¿Qué pasa si no me gusta el curso?',
    answer:
      'Cuentas con garantía de satisfacción dentro del plazo indicado al momento de la inscripción para que pruebes el programa sin riesgos.',
  },
  {
    id: 'faq-6',
    nodeId: '1:657',
    question: '¿Cuánto tiempo tendré acceso al contenido?',
    answer:
      'Tendrás acceso de por vida al curso completo y a todas las futuras actualizaciones trimestrales.',
  },
  {
    id: 'faq-7',
    nodeId: '1:663',
    question: '¿Las clases son en vivo o grabadas?',
    answer:
      'El programa combina +80 lecciones pregrabadas paso a paso con sesiones en vivo de revisión y feedback (todas quedan grabadas).',
  },
  {
    id: 'faq-8',
    nodeId: '1:669',
    question: '¿Cómo accedo al contenido una vez que me inscriba?',
    answer:
      'Inmediatamente después de confirmar tu pago recibirás un correo electrónico con tu usuario y enlace directo a la plataforma.',
  },
  {
    id: 'faq-9',
    nodeId: '1:675',
    question: '¿Qué necesito para tomar el curso?',
    answer:
      'Solo necesitas tu teléfono celular, conexión a internet y ganas de aplicar el paso a paso aunque nunca hayas grabado un video.',
  },
  {
    id: 'faq-10',
    nodeId: '1:681',
    question: '¿Cómo me comunico con el equipo?',
    answer:
      'Puedes escribirnos directamente por el canal de soporte vía WhatsApp haciendo clic en la tarjeta de soporte a la izquierda.',
  },
];

export const TESTIMONIAL_VIDEOS = [
  { id: 't-1', nodeId: '1:166', icon: '/assets/play-1.svg', label: 'Testimonio 01' },
  { id: 't-2', nodeId: '1:174', icon: '/assets/play-2.svg', label: 'Testimonio 02' },
  { id: 't-3', nodeId: '1:182', icon: '/assets/play-3.svg', label: 'Testimonio 03' },
  { id: 't-4', nodeId: '1:190', icon: '/assets/play-4.svg', label: 'Testimonio 04' },
  { id: 't-5', nodeId: '1:198', icon: '/assets/play-5.svg', label: 'Testimonio 05' },
  { id: 't-6', nodeId: '1:206', icon: '/assets/play-6.svg', label: 'Testimonio 06' },
  { id: 't-7', nodeId: '1:214', icon: '/assets/play-7.svg', label: 'Testimonio 07' },
];
