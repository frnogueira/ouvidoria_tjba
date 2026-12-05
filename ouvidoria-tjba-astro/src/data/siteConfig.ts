export const SITE = {
  name: 'Ouvidoria Judicial — TJBA',
  shortName: 'Ouvidoria TJBA',
  institution: 'Tribunal de Justiça do Estado da Bahia',
  url: 'https://ouvidoria-tjba.pages.dev',
  locale: 'pt_BR',
  defaultTitle: 'Ouvidoria Judicial do TJBA | Canal Oficial de Atendimento ao Cidadão',
  defaultDescription:
    'Portal da Ouvidoria Judicial do Tribunal de Justiça do Estado da Bahia (TJBA). Registre reclamações, denúncias, solicitações de informação (LAI), sugestões e elogios com transparência e sigilo.',
  ogImage: 'https://placehold.co/1200x630/0f2942/c59d5f?text=Ouvidoria+Judicial+TJBA',
  contact: {
    phone: '0800 000 0000',
    phoneLocal: '(71) 3372-0000',
    email: 'ouvidoria.demo@tjba.jus.br',
    address: '5ª Avenida do CAB, nº 560, Sala da Ouvidoria, Centro Administrativo da Bahia',
    city: 'Salvador',
    state: 'BA',
    postalCode: '41745-971',
    hours: 'Segunda a sexta-feira, das 08h às 18h',
  },
};

export interface BreadcrumbItem {
  name: string;
  url: string;
}
