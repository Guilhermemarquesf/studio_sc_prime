// ---------- Tipos ----------
export type Plan = {
  id: string
  name: string
  tagline: string
  price: string | null // null = "Sob consulta"
  priceNote: string
  featured?: boolean
  badge?: string
  cta: string
}
export type Addon = { id: string; title: string; text: string; price: string | null; icon: string; interest: string }
export type TeamMember = { role: string; name?: string; text: string; focus: string; initials: string }
export type ClassItem = { id: string; name: string; text: string }
export type Article = { id: string; tag: string; title: string; summary: string; body: string[] }

// ---------- Negócio ----------
export const business = {
  name: 'Studio SC Prime',
  owner: 'Samuel Costa',
  instagram: '@studio_sc_prime',
  slogan: 'FORÇA • DISCIPLINA • RESULTADOS',
  city: 'Esmeraldas',
  state: 'MG',
  neighborhood: 'Centro',
  address: 'Rua Padre Burgos nº 111',
  addressFull: 'Rua Padre Burgos nº 111 — Centro, Esmeraldas-MG',
  whatsappNumber: '5531975953213',
  whatsappDisplay: '(31) 97595-3213',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Padre+Burgos+111+Centro+Esmeraldas+MG',
  mapsEmbed: 'https://www.google.com/maps?q=Rua+Padre+Burgos+111+Centro+Esmeraldas+MG&output=embed',
  promo: { label: 'Ambiente Prime a partir de', value: 'R$74,00', seal: 'Consulte as condições vigentes pelo WhatsApp' },
}

export const socialStats = [
]

/** Monta o link do WhatsApp oficial com mensagem contextual já codificada. */
export const wa = (message: string) => `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`

export const messages = {
  trial: 'Olá! Quero agendar uma aula experimental no Studio SC Prime.',
  general: 'Olá! Quero saber mais sobre o Studio SC Prime.',
  tour: 'Olá! Quero agendar uma visita guiada ao Studio SC Prime.',
  plan: (name: string) => `Olá! Quero saber mais sobre o plano ${name} do Studio SC Prime.`,
  addon: (name: string) => `Olá! Tenho interesse em ${name} no Studio SC Prime. Pode me explicar como funciona?`,
  service: (name: string) => `Olá! Quero saber mais sobre ${name} no Studio SC Prime.`,
  classTime: (name: string) => `Olá! Quero saber os horários de ${name} no Studio SC Prime.`,
  article: (title: string) => `Olá! Li o guia "${title}" e quero conversar sobre meu treino no Studio SC Prime.`,
}

// ---------- Horários ----------
export const hours = [
  { label: 'Segunda a sexta', value: '6h às 21h', days: [0, 1, 2, 3, 4] },
  { label: 'Sábado', value: '8h às 12h', days: [5] },
  { label: 'Domingo', value: 'Consultar horário', days: [6] },
]

export const tour = {
  title: 'Visita guiada',
  text: 'Conheça o estúdio, veja os aparelhos e converse com a equipe antes de decidir. Sem compromisso.',
  cta: 'Agendar visita guiada',
}

// ---------- Serviços do Wix Bookings ----------
export const services: { id: string; name: string; meta: string; price: string | null; tagline: string; text: string }[] = [
  { id: 's1', name: 'Musculação', meta: 'Modalidade', price: null, tagline: 'FORÇA • DISCIPLINA • RESULTADOS', text: 'Consulte a equipe sobre as opções de treino e atendimento.' },
  { id: 's2', name: 'Zumba', meta: 'Modalidade', price: null, tagline: 'Vem para o Studio SC!', text: 'Consulte dias, horários e condições diretamente com a equipe.' },
  { id: 's3', name: 'Forró', meta: 'Modalidade', price: null, tagline: 'Vem para o Studio SC!', text: 'Consulte dias, horários e condições diretamente com a equipe.' },
]

// ---------- Planos ----------
export const plans: Plan[] = [
  {
    id: 'essencial', name: 'Prime Essencial', tagline: 'Conheça as opções do Studio SC Prime para começar.',
    price: 'A partir de R$74,00', priceNote: 'Oferta promocional; confirme as condições vigentes pelo WhatsApp.',
    cta: 'Consultar Prime Essencial',
  },
  {
    id: 'performance', name: 'SC Performance / Clube + SC', tagline: 'Converse com a equipe sobre o Clube + SC.',
    price: null, priceNote: 'Consulte valores, benefícios e condições vigentes.',
    featured: true, badge: 'Clube + SC',
    cta: 'Consultar Clube + SC',
  },
  {
    id: 'flex', name: 'Prime Flex / Personal', tagline: 'Consulte as opções de atendimento personalizado.',
    price: null, priceNote: 'Consulte disponibilidade, valores e condições.',
    cta: 'Consultar Prime Flex',
  },
]
export const plansNote = 'A promoção Ambiente Prime a partir de R$74,00 está sujeita às condições vigentes. Consulte os valores e detalhes diretamente com a equipe.'

// ---------- Add-ons ----------
export const addons: Addon[] = [
  { id: 'a1', title: 'Treino Personalizado', text: 'Atendimento personalizado para conversar sobre seu objetivo e as opções de treino.', price: null, icon: 'user', interest: 'Treino Personalizado' },
  { id: 'a2', title: 'Zumba', text: 'Consulte a equipe sobre dias, horários e disponibilidade das aulas.', price: null, icon: 'music', interest: 'Zumba' },
  { id: 'a3', title: 'Forró', text: 'Consulte a equipe sobre dias, horários e disponibilidade das aulas.', price: null, icon: 'music', interest: 'Forró' },
]

// ---------- Áreas e estrutura ----------
export const areas = [
  { title: 'Musculação', text: 'Treino de musculação no Studio SC Prime.', icon: 'dumbbell' },
  { title: 'Peso livre', text: 'Área de peso livre.', icon: 'weight' },
  { title: 'Sala de ginástica', text: 'Espaço para as atividades da unidade.', icon: 'grid' },
  { title: 'Zumba e Forró', text: 'Consulte dias e horários com a equipe.', icon: 'music' },
]
export const structure = [
  { title: 'Atendimento personalizado', text: 'Fale com a equipe sobre as opções para seu objetivo.', icon: 'heart' },
]

// ---------- Grade semanal ----------
export const weekDays = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM']
export const weekDaysLong = ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado', 'Domingo']
export const dayWindows = ['6h às 21h', '6h às 21h', '6h às 21h', '6h às 21h', '6h às 21h', '8h às 12h', 'Consultar horário']

export const classes: ClassItem[] = [
  { id: 'c1', name: 'Zumba', text: 'Consulte dias, horários e disponibilidade com a equipe.' },
  { id: 'c2', name: 'Forró', text: 'Consulte dias, horários e disponibilidade com a equipe.' },
  { id: 'c3', name: 'Treino Personalizado', text: 'Consulte disponibilidade e opções de atendimento.' },
]
export const scheduleNote = 'Os horários de funcionamento acima foram informados pela unidade. Horários e disponibilidade das modalidades devem ser confirmados pelo WhatsApp.'

// ---------- Equipe ----------
export const team: TeamMember[] = [
  { role: 'Studio SC Prime', name: 'Samuel Costa', text: 'Entre em contato para conhecer o Studio SC Prime, os planos e as modalidades.', focus: 'Atendimento', initials: 'SC' },
]
// ---------- Ecossistema ----------
export const routine = {
  title: 'Quer resultado de verdade?',
  text: 'Treine em um ambiente tranquilo, com atendimento personalizado. Vem para o Studio SC!',
  steps: [
    { n: '01', title: 'Qual o seu objetivo?', text: 'Hipertrofia ou emagrecimento?' },
    { n: '02', title: 'Treino de adaptação', text: 'Converse com a equipe sobre como começar.' },
    { n: '03', title: 'Treino de reposição', text: 'Consulte a equipe sobre as opções disponíveis.' },
    { n: '04', title: 'Retomar o ritmo não precisa ser sofrido', text: 'Fale com o Studio SC Prime sobre seu objetivo.' },
  ],
}

// ---------- Conteúdo ----------
export const articles: Article[] = [
  {
    id: 'descanso', tag: 'Treino', title: 'Quanto devo descansar entre as séries?',
    summary: 'O intervalo depende do objetivo e do exercício.',
    body: [
      'O descanso entre as séries varia conforme o exercício, a intensidade e o objetivo do treino.',
      'Converse com a equipe para receber orientação adequada ao seu treino.',
    ],
  },
  {
    id: 'objetivo', tag: 'Objetivo', title: 'Qual o seu objetivo?',
    summary: 'Hipertrofia ou emagrecimento?',
    body: [
      'Hipertrofia e emagrecimento são objetivos diferentes. Converse com a equipe para conhecer as opções disponíveis no Studio SC Prime.',
    ],
  },
  {
    id: 'readaptacao', tag: 'Retomada', title: 'Retomar o ritmo não precisa ser sofrido',
    summary: 'Treino de adaptação e treino de reposição.',
    body: [
      'O mês dos pais chegou. Treino de adaptação, treino de reposição.',
      'Inda dá tempo e fazer julho.',
      'Consulte disponibilidade e condições pelo WhatsApp.',
    ],
  },
  {
    id: 'campanha', tag: 'Campanha', title: 'O mês dos pais chegou',
    summary: 'Hoje · CONTRE 3 OTIVOS PARA TOMAR OS MENOS AINDA EM JULHO',
    body: [
      'Benefícios de treinar em nosso Studio.',
      'Aqui você treina com estrutura de verdade.',
      'Consulte a equipe para saber mais sobre a campanha.',
    ],
  },
]

export const ui = {
  breadcrumb: ['Home', 'Studios', 'MG', 'Esmeraldas', 'Studio SC Prime'],
  ctaTrial: 'Agendar aula experimental',
  disclaimer: 'Valores, planos e horários são informativos e sujeitos à validação comercial no atendimento. Fale com a equipe pelo WhatsApp para confirmar condições.',
  footerLinks: [
    { label: 'Planos', href: '#planos' },
    { label: 'Complementos', href: '#complementos' },
    { label: 'Estrutura', href: '#estrutura' },
    { label: 'Grade de aulas', href: '#grade' },
    { label: 'Equipe', href: '#equipe' },
    { label: 'Guias', href: '#guias' },
    { label: 'Localização', href: '#local' },
  ],
}
