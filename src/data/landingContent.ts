export interface PainPoint {
  id: string;
  title: string;
  detail: string;
  iconName: 'compass' | 'briefcase' | 'file-text';
}

export interface ModuleItem {
  number: string;
  title: string;
  summary: string;
}

export interface BonusMaterial {
  id: string;
  title: string;
  summary: string;
  iconName: 'file-spreadsheet' | 'message-circle' | 'check-square' | 'calendar';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_IMAGE_PATH = '/src/assets/images/hero_excavator_site_1797272798064.jpg';
export const PAIN_IMAGE_PATH = '/src/assets/images/pain_operator_helmet_1797272800080.jpg';
export const FLEET_IMAGE_PATH = '/src/assets/images/machines_fleet_earthwork_1797272799883.jpg';

export const PAIN_POINTS: PainPoint[] = [
  {
    id: 'pain-1',
    title: 'Não sabe onde procurar',
    detail: 'Falta direção para encontrar obras e empresas que contratam.',
    iconName: 'compass',
  },
  {
    id: 'pain-2',
    title: 'Exigem experiência',
    detail: 'Dificuldade para mostrar preparo mesmo sem registro anterior.',
    iconName: 'briefcase',
  },
  {
    id: 'pain-3',
    title: 'Currículo e abordagem',
    detail: 'Insegurança para montar o currículo e falar com recrutadores.',
    iconName: 'file-text',
  },
];

export const MODULES: ModuleItem[] = [
  {
    number: '01',
    title: 'Onde estão as vagas',
    summary: 'Setores e empresas que contratam operadores iniciantes.',
  },
  {
    number: '02',
    title: 'Entrada sem experiência',
    summary: 'Como valorizar sua formação e buscar a primeira chance.',
  },
  {
    number: '03',
    title: 'Currículo profissional',
    summary: 'Estrutura simples e direta para quem está começando.',
  },
  {
    number: '04',
    title: 'Pesquisa de empresas',
    summary: 'Como mapear obras e organizar seus envios.',
  },
  {
    number: '05',
    title: 'Abordagem a recrutadores',
    summary: 'Como se apresentar de forma profissional pelo WhatsApp e pessoalmente.',
  },
  {
    number: '06',
    title: 'Entrevista de emprego',
    summary: 'Postura, respostas objetivas e segurança na conversa.',
  },
  {
    number: '07',
    title: 'Plano prático de busca',
    summary: 'Rotina organizada para agir todos os dias.',
  },
];

export const BONUS_MATERIALS: BonusMaterial[] = [
  {
    id: 'mat-cv',
    title: 'Modelo de Currículo',
    summary: 'Arquivo editável pronto para preencher.',
    iconName: 'file-spreadsheet',
  },
  {
    id: 'mat-msg',
    title: 'Mensagens Prontas',
    summary: 'Textos para abordar empresas no WhatsApp.',
    iconName: 'message-circle',
  },
  {
    id: 'mat-entrevista',
    title: 'Guia de Entrevista',
    summary: 'Pontos-chave para conversar com recrutadores.',
    iconName: 'check-square',
  },
  {
    id: 'mat-plano',
    title: 'Plano de 30 Dias',
    summary: 'Checklist para organizar sua rotina de vagas.',
    iconName: 'calendar',
  },
];

export const OFFER_INCLUDED: string[] = [
  '7 módulos práticos passo a passo',
  'Modelo de currículo editável',
  'Mensagens prontas para WhatsApp',
  'Guia de entrevista e Plano de 30 dias',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Como funciona o treinamento?',
    answer:
      'É um guia prático 100% digital, dividido em 7 módulos de leitura rápida e direta para você acessar pelo celular ou computador.',
  },
  {
    id: 'faq-2',
    question: 'Serve para quem não tem experiência?',
    answer:
      'Sim. O treinamento foi criado para operadores de máquinas pesadas que concluíram o curso e buscam a primeira oportunidade.',
  },
  {
    id: 'faq-3',
    question: 'Existe garantia de emprego?',
    answer:
      'Não. O material oferece orientação prática, roteiros e ferramentas de preparação profissional, sem promessa de contratação.',
  },
  {
    id: 'faq-4',
    question: 'Como recebo o acesso?',
    answer:
      'O acesso é liberado imediatamente na área de membros logo após a confirmação do pagamento.',
  },
];
