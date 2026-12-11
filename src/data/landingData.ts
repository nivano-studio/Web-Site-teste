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
    text: 'Você já tentou criar conteúdo, mas se frustra porque não cresce.',
  },
  {
    nodeId: '1:401',
    text: 'Tem medo da câmera, sente que não sabe o que dizer ou não tem coragem de começar.',
  },
  {
    nodeId: '1:406',
    text: 'Quer fazer das redes sociais mais que um hobby e transformá-las em um negócio.',
  },
  {
    nodeId: '1:411',
    text: 'Não faz ideia de como estruturar conteúdo, editar ou fazer com que conecte de verdade com sua audiência.',
  },
  {
    nodeId: '1:416',
    text: 'Quer aprender a monetizar seu conteúdo e ter uma estratégia real para que funcione.',
  },
  {
    nodeId: '1:421',
    text: 'Tem interesse em Podcasts, YouTube, parcerias com marcas e muito mais.',
  },
];

export const MONETIZE_CARDS: MonetizeCardData[] = [
  {
    id: 'ugc',
    nodeId: '1:427',
    title: 'Criador UGC',
    description: ['Trabalhe com marcas criando conteúdo sem precisar ser influenciador.'],
    x: 382,
    y: 2510.045,
    width: 376,
    height: 230,
    titleLineHeight: 1.2,
  },
  {
    id: 'infoproductos',
    nodeId: '1:448',
    title: 'Infoprodutos',
    description: ['Crie e venda cursos, e-books ou programas digitais.'],
    x: 769,
    y: 2510.045,
    width: 378,
    height: 230,
    titleLineHeight: 1.2,
  },
  {
    id: 'productos-digitales',
    nodeId: '1:462',
    title: 'Produtos digitais',
    description: ['Crie templates, recursos ou packs que outros possam comprar.'],
    x: 1158,
    y: 2510.045,
    width: 376,
    height: 230,
    titleLineHeight: 1.05,
  },
  {
    id: 'membresias',
    nodeId: '1:434',
    title: 'Comunidades e assinaturas',
    description: ['Gere renda recorrente com uma comunidade exclusiva.'],
    x: 382,
    y: 2752.045,
    width: 376,
    height: 230,
    titleLineHeight: 1.05,
  },
  {
    id: 'asesorias',
    nodeId: '1:455',
    title: 'Mentorias 1 a 1',
    description: ['Cobre para ajudar outras pessoas a alcançar o que você já domina.'],
    x: 769,
    y: 2752.045,
    width: 378,
    height: 230,
    titleLineHeight: 1.2,
  },
  {
    id: 'strategist',
    nodeId: '1:441',
    title: 'Estrategista de Conteúdo',
    description: ['Ajude marcas e negócios a estruturar conteúdo de forma eficaz.'],
    x: 1161,
    y: 2752.045,
    width: 376,
    height: 230,
    titleLineHeight: 1.05,
  },
  {
    id: 'youtube-tiktok',
    nodeId: '1:469',
    title: 'Monetização no YouTube e TikTok Shop',
    description: ['Ganhe dinheiro com visualizações ', 'e conteúdo atemporal.'],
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
  { nodeId: '1:484', text: '+80 Aulas', lineHeight: 1.2 },
  { nodeId: '1:488', text: 'Acesso imediato a todo o conteúdo', lineHeight: 1.05 },
  { nodeId: '1:492', text: 'Aulas gravadas + sessões ao vivo', lineHeight: 1.05 },
  { nodeId: '1:496', text: 'Acompanhamento exclusivo no WhatsApp', lineHeight: 1.05 },
];

export const PROGRAM_MODULES: ModuleItem[] = [
  {
    id: 'mod-1',
    nodeId: '1:532',
    title: 'MENTALIDADE VENCEDORA',
    description:
      'Aprenda a quebrar crenças limitantes, reprogramar sua mentalidade e visualizar seu sucesso na criação de conteúdo.',
    defaultOpen: true,
  },
  {
    id: 'mod-2',
    nodeId: '1:540',
    title: 'BASES DA CRIAÇÃO DE CONTEÚDO',
    description:
      'Domine os pilares fundamentais da criação orgânica para se conectar com sua audiência ideal do zero.',
  },
  {
    id: 'mod-3',
    nodeId: '1:546',
    title: 'MARCA PESSOAL',
    description:
      'Construa uma identidade autêntica, diferenciada e memorável no Instagram, TikTok e YouTube.',
  },
  {
    id: 'mod-4',
    nodeId: '1:552',
    title: 'FERRAMENTAS E APPS ESSENCIAIS',
    description:
      'Descubra as ferramentas e aplicativos que facilitam a criação de ideias, gravação e gestão diária do seu conteúdo.',
  },
  {
    id: 'mod-5',
    nodeId: '1:558',
    title: 'TORNE-SE UM CRIADOR UGC',
    description:
      'Aprenda como criar conteúdo para marcas, montar seu portfólio e fechar suas primeiras parcerias pagas.',
  },
  {
    id: 'mod-6',
    nodeId: '1:564',
    title: 'TORNE-SE VIRAL',
    description:
      'Entenda como os algoritmos funcionam e qual estrutura de retenção impulsiona o alcance orgânico.',
  },
  {
    id: 'mod-7',
    nodeId: '1:570',
    title: 'GANCHOS VIRAIS',
    description:
      'Aprenda fórmulas validadas de ganchos visuais e verbais para prender a atenção nos primeiros 3 segundos.',
  },
  {
    id: 'mod-8',
    nodeId: '1:576',
    title: 'PLANEJAMENTO DE CONTEÚDO',
    description:
      'Organize seu calendário editorial semanal e mensal sem bloqueios criativos nem estresse.',
  },
  {
    id: 'mod-9',
    nodeId: '1:582',
    title: 'MONETIZE SUAS REDES',
    description:
      'Explore múltiplas fontes de renda digital: infoprodutos, mentorias, assinaturas, marcas e afiliados.',
  },
  {
    id: 'mod-10',
    nodeId: '1:588',
    title: 'EDIÇÃO COMO UM PRO',
    description:
      'Edite vídeos dinâmicos com ritmo, legendas, transições e áudio limpo que prendem quem assiste.',
  },
  {
    id: 'mod-11',
    nodeId: '1:594',
    title: 'MONETIZE O YOUTUBE',
    description:
      'Estratégias para criar vídeos longos e Shorts com tráfego contínuo e monetização sustentável.',
  },
  {
    id: 'mod-12',
    nodeId: '1:600',
    title: 'COMO GRAVAR E ORGANIZAR SEU CONTEÚDO',
    description:
      'Configure iluminação, enquadramento e gravação em lote para produzir uma semana de conteúdo em poucas horas.',
  },
  {
    id: 'mod-13',
    nodeId: '1:606',
    title: 'CRIE SEU NEGÓCIO DIGITAL',
    description:
      'Transforme sua comunidade em um ecossistema de vendas recorrentes com ofertas claras e funis simples.',
  },
  {
    id: 'mod-14',
    nodeId: '1:612',
    title: 'SEU PLANO DE AÇÃO',
    description:
      'Roteiro passo a passo durante 30 dias para publicar com consistência e medir seus resultados.',
    altArrow: true,
  },
  {
    id: 'mod-15',
    nodeId: '1:618',
    title: 'IMPULSIONE SEU CONTEÚDO COM ANÚNCIOS',
    description:
      'Amplifique suas melhores peças orgânicas com anúncios estratégicos para escalar alcance e vendas.',
  },
];

export const STACK_ROWS: StackRow[] = [
  {
    id: 'stack-1',
    nodeId: '1:75',
    text: 'Acesso imediato ao curso "Criador de Conteúdo em 30 Dias"',
    valueLabel: 'Avaliado em $997',
    kind: 'check',
  },
  {
    id: 'stack-2',
    nodeId: '1:81',
    text: 'Acesso vitalício ao conteúdo e futuras atualizações',
    valueLabel: 'Avaliado em $397',
    kind: 'check',
  },
  {
    id: 'stack-3',
    nodeId: '1:87',
    text: '+16 módulos com +50 aulas gravadas e estruturadas passo a passo',
    valueLabel: 'Avaliado em $597',
    kind: 'check',
  },
  {
    id: 'stack-4',
    nodeId: '1:93',
    text: 'Aulas ao vivo com acesso às gravações',
    valueLabel: 'Avaliado em $297',
    kind: 'check',
  },
  {
    id: 'stack-5',
    nodeId: '1:99',
    text: 'Acompanhamento e suporte via WhatsApp',
    valueLabel: 'Avaliado em $197',
    kind: 'check',
  },
  {
    id: 'stack-6',
    nodeId: '1:105',
    text: 'Networking exclusivo com outros criadores e comunidade privada',
    valueLabel: 'Avaliado em $197',
    kind: 'check',
  },
  {
    id: 'stack-7',
    nodeId: '1:111',
    text: 'BÔNUS #1: Aula ao vivo de Crenças Limitantes com Orlando (Coach de PNL)',
    valueLabel: 'Avaliado em $197',
    kind: 'gift',
  },
  {
    id: 'stack-8',
    nodeId: '1:117',
    text: 'BÔNUS #2: Sessões ao vivo de análise de perfis e correções com a Pau',
    valueLabel: 'Avaliado em $197',
    kind: 'gift',
  },
  {
    id: 'stack-9',
    nodeId: '1:123',
    text: 'BÔNUS #3: Aula de Marca Pessoal com convidada especial',
    valueLabel: 'Avaliado em $147',
    kind: 'gift',
  },
  {
    id: 'stack-10',
    nodeId: '1:129',
    text: 'BÔNUS #4: +18 Templates e recursos práticos para cada módulo',
    valueLabel: 'Avaliado em $147',
    kind: 'gift',
  },
  {
    id: 'stack-11',
    nodeId: '1:135',
    text: 'BÔNUS #5: Acesso garantido a atualizações a cada 3 meses',
    valueLabel: 'Avaliado em $147',
    kind: 'gift',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    nodeId: '1:625',
    question: 'Quais são as formas de pagamento?',
    answer:
      'Você pode pagar com cartão de crédito ou débito para acesso imediato ao programa. Também aceitamos pagamentos via PayPal e transferências bancárias em alguns países.',
    defaultOpen: true,
  },
  {
    id: 'faq-2',
    nodeId: '1:633',
    question: 'Qual é o investimento para entrar no "Criador de Conteúdo em 30 Dias"?',
    answer:
      'O investimento único somente hoje é de $397 USD, incluindo acesso vitalício, os 16 módulos e os 5 bônus exclusivos.',
  },
  {
    id: 'faq-3',
    nodeId: '1:639',
    question: 'POSSO COMPRAR COM DOIS CARTÕES?',
    answer:
      'Sim, na plataforma de pagamento você pode dividir o valor entre dois cartões ou combinar os métodos disponíveis conforme o seu país.',
  },
  {
    id: 'faq-4',
    nodeId: '1:645',
    question: 'NÃO MORO NO PERU, COMO FAÇO A COMPRA?',
    answer:
      'O programa é 100% online e aceita pagamentos internacionais na sua moeda local convertida automaticamente a partir de USD.',
  },
  {
    id: 'faq-5',
    nodeId: '1:651',
    question: 'E se eu não gostar do curso?',
    answer:
      'Você conta com garantia de satisfação dentro do prazo indicado no momento da inscrição para experimentar o programa sem riscos.',
  },
  {
    id: 'faq-6',
    nodeId: '1:657',
    question: 'Por quanto tempo terei acesso ao conteúdo?',
    answer:
      'Você terá acesso vitalício ao curso completo e a todas as futuras atualizações trimestrais.',
  },
  {
    id: 'faq-7',
    nodeId: '1:663',
    question: 'As aulas são ao vivo ou gravadas?',
    answer:
      'O programa combina +80 aulas gravadas passo a passo com encontros ao vivo de análise e feedback (todos ficam gravados).',
  },
  {
    id: 'faq-8',
    nodeId: '1:669',
    question: 'Como acesso o conteúdo assim que me inscrever?',
    answer:
      'Logo após confirmar seu pagamento, você receberá um e-mail com seu acesso e link direto para a plataforma.',
  },
  {
    id: 'faq-9',
    nodeId: '1:675',
    question: 'O que eu preciso para fazer o curso?',
    answer:
      'Você só precisa do seu celular, conexão à internet e vontade de aplicar o passo a passo, mesmo que nunca tenha gravado um vídeo.',
  },
  {
    id: 'faq-10',
    nodeId: '1:681',
    question: 'Como entro em contato com a equipe?',
    answer:
      'Você pode falar diretamente com a gente pelo canal de suporte via WhatsApp clicando no card de suporte.',
  },
];

export const TESTIMONIAL_VIDEOS = [
  { id: 't-1', nodeId: '1:166', icon: '/assets/play-1.svg', label: 'Depoimento 01' },
  { id: 't-2', nodeId: '1:174', icon: '/assets/play-2.svg', label: 'Depoimento 02' },
  { id: 't-3', nodeId: '1:182', icon: '/assets/play-3.svg', label: 'Depoimento 03' },
  { id: 't-4', nodeId: '1:190', icon: '/assets/play-4.svg', label: 'Depoimento 04' },
  { id: 't-5', nodeId: '1:198', icon: '/assets/play-5.svg', label: 'Depoimento 05' },
  { id: 't-6', nodeId: '1:206', icon: '/assets/play-6.svg', label: 'Depoimento 06' },
  { id: 't-7', nodeId: '1:214', icon: '/assets/play-7.svg', label: 'Depoimento 07' },
];
