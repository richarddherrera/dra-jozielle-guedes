// Todo o conteúdo do site: tudo daqui veio do Instagram e do link da bio dela (cliente/conteudo.md).
// Para trocar um link, texto ou foto, mude só este arquivo.

export const CONTATO = {
  cro: 'CRO‑SP 181.629',
  email: 'joziguedes7@gmail.com',
  instagram: 'dra.jozielleguedes',
  cidade: 'São Paulo, SP',
}

export const LINKS = {
  // link de mensagem do WhatsApp Business dela (bio.site): não aceita texto pronto
  agendar: 'https://wa.me/message/NA7Q7O3NNKJDO1',
  instagram: `https://www.instagram.com/${CONTATO.instagram}`,
  direct: `https://ig.me/m/${CONTATO.instagram}`,
  email: `mailto:${CONTATO.email}`,
  toothGems: 'https://www.instagram.com/stories/highlights/18088230182650451/',
}

export const foto = (nome: string) => `/jozielle/${nome}.webp`

// "Por trás do clareamento" (post DeRfZ2UkZEF): os slides dela, na ordem dela
export const ETAPAS_CLAREAMENTO = [
  ['clareamento-1', 'Por trás do clareamento: paciente sorrindo depois das sessões'],
  ['clareamento-2', 'Profilaxia: a limpeza que vem antes do clareamento'],
  ['clareamento-3', 'Barreira gengival: conforto e proteção da gengiva'],
  ['clareamento-4', 'Moldeira e materiais: cada sorriso pede um protocolo individual'],
  ['clareamento-5', 'O resultado: uma nova forma de sorrir com confiança'],
] as const

export const TRATAMENTOS = [
  {
    id: 'clareamento',
    nome: 'Clareamento de consultório',
    frase: '',
  },
  {
    id: 'limpeza',
    nome: 'Limpeza',
    frase: 'Quem faz a limpeza comigo leva um kit de saúde bucal montado para o seu caso.',
    foto: 'chique-fio-800',
    alt: 'Chaveiros de fio dental com o monograma JG, do kit que ela entrega',
    largura: 800, altura: 415,
  },
  {
    id: 'protese',
    nome: 'Prótese adesiva',
    frase: 'Para a falta de um dente enquanto o implante não chega: naturalidade para sorrir sem receio.',
    foto: 'protese-518',
    alt: 'Paciente de perfil antes, à esquerda, sem o canino, e depois, à direita, com a prótese adesiva',
    largura: 518, altura: 336,
  },
] as const

// "Por trás do jaleco" (post DZVR7awFDFE): os capítulos como ela contou
export const CAPITULOS: { quando: string; texto: string; foto?: string; alt?: string; w?: number; h?: number }[] = [
  { quando: 'Ensino médio', texto: 'Eu já sabia: queria ser dentista. Na sala, era a única.' },
  { quando: 'Depois da escola', texto: 'O curso de Auxiliar em Saúde Bucal foi minha porta de entrada na Odontologia.' },
  { quando: 'Primeiro emprego', texto: 'Atendente na Pizza Hut, depois gerente de turno: foi assim que a faculdade coube no bolso.', foto: 'historia-pizzaria-371', alt: 'Ela de uniforme, numa selfie no espelho', w: 371, h: 552 },
  { quando: 'No meio do curso', texto: 'Trabalhar como auxiliar me ensinou a rotina do atendimento.', foto: 'historia-auxiliar-603', alt: 'Ela sorrindo, de jaleco de auxiliar', w: 603, h: 500 },
  { quando: '2022', texto: 'Anos que passaram rápido, e cada etapa aproveitada.', foto: 'historia-2022-422', alt: 'Ela de jaleco e máscara, estudando num manequim', w: 422, h: 569 },
  { quando: '2026', texto: 'Formada, com o mesmo entusiasmo da estudante que descobriu a profissão.', foto: 'historia-2026-414', alt: 'Ela de beca e capelo no dia da formatura', w: 414, h: 598 },
]

// "Coisas que eu acho chique sendo dentista" (post DfmY2WCoJe4), nas palavras dela
export const CHIQUE: { frase: string; nota?: string; foto?: string; alt?: string }[] = [
  { frase: 'Dente bem cuidado, sem precisar de filtros.', foto: 'chique-sorriso-800', alt: 'Sorriso de perto, dentes claros e gengiva saudável' },
  { frase: 'Paciente que usa fio dental todos os dias.' },
  { frase: 'Uma boa higiene bucal sem precisar ser lembrado.' },
  { frase: 'Clareamento com resultado natural, sem exageros.' },
  { frase: 'Dentista que tem um fotopolimerizador Valo Grand.', nota: 'Rsrs' },
]

export const SECOES = [
  ['Resultado', 'resultado'],
  ['Tratamentos', 'tratamentos'],
  ['História', 'historia'],
  ['Contato', 'contato'],
] as const
