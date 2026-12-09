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

export type Imagem = { src: string; srcSet?: string; alt: string; w: number; h: number; posicao?: string }

// Os serviços, com as palavras das legendas dela. A lista "inclui" só tem o que ela mesma escreveu.
export const SERVICOS: { id: string; nome: string; frase: string; inclui: string[]; imagem: Imagem; link?: [string, string] }[] = [
  {
    id: 'clareamento',
    nome: 'Clareamento de consultório',
    frase: 'Cada etapa é planejada para dar segurança, conforto e um resultado natural, respeitando a individualidade de cada paciente.',
    inclui: ['Profilaxia antes de clarear', 'Barreira gengival: conforto e proteção', 'Moldeira e materiais escolhidos para o seu caso'],
    imagem: {
      src: foto('clareamento-materiais-800'), srcSet: `${foto('clareamento-materiais-800')} 800w, ${foto('clareamento-materiais-1080')} 1080w`,
      alt: 'Estojo da moldeira com o logo dela, gel e barreira gengival preparados para o clareamento', w: 800, h: 741, posicao: '50% 45%',
    },
  },
  {
    id: 'limpeza',
    nome: 'Limpeza com kit de saúde bucal',
    frase: 'Quem faz a limpeza comigo leva um kit de higiene montado de acordo com as necessidades de cada paciente.',
    inclui: ['Limpeza dental', 'Remoção dos resíduos de cola dos bráquetes, depois do aparelho', 'Kit para cuidado diário, sensibilidade e saúde gengival'],
    imagem: {
      src: foto('chique-fio-800'), srcSet: `${foto('chique-fio-800')} 800w, ${foto('chique-fio-1080')} 1080w`,
      alt: 'Chaveiros de fio dental com o monograma JG, do kit que ela entrega', w: 800, h: 519, posicao: '50% 40%',
    },
  },
  {
    id: 'protese',
    nome: 'Prótese adesiva',
    frase: 'Para a falta de um dente enquanto o implante não chega: devolve a naturalidade e a confiança para sorrir sem receio nessa fase.',
    inclui: ['Indicada na ausência de um dente, como na agenesia do canino', 'Solução temporária até o implante definitivo'],
    imagem: { src: foto('protese-depois-548'), alt: 'Perfil do sorriso da paciente já com a prótese adesiva no lugar do canino', w: 548, h: 720, posicao: '50% 40%' },
  },
  {
    id: 'gems',
    nome: 'Tooth gems',
    frase: 'Um pequeno brilho aplicado no dente. Os trabalhos estão no destaque do Instagram dela.',
    inclui: [],
    imagem: {
      src: foto('gem-800'), srcSet: `${foto('gem-800')} 800w, ${foto('gem-1080')} 1080w`,
      alt: 'Sorriso de perto com um pequeno brilho colado em um dente', w: 800, h: 474, posicao: '60% 50%',
    },
    link: ['Ver no destaque do Instagram', 'https://www.instagram.com/stories/highlights/18088230182650451/'],
  },
]

// "Por trás do clareamento" (post DeRfZ2UkZEF): os slides dela, na ordem dela
// as etapas do post "Por trás do clareamento", com as palavras dos slides dela
export const ETAPAS_CLAREAMENTO = [
  { id: 'clareamento-2', nome: 'Profilaxia', texto: 'A limpeza bem feita que vem antes de clarear.', alt: 'Contra-ângulo com a escova de profilaxia' },
  { id: 'clareamento-3', nome: 'Barreira gengival', texto: 'Conforto e proteção para a gengiva.', alt: 'Barreira gengival aplicada antes do gel' },
  { id: 'clareamento-4', nome: 'Protocolo individual', texto: 'Moldeira e materiais escolhidos para cada sorriso.', alt: 'Moldeira e materiais do clareamento' },
  { id: 'clareamento-5', nome: 'Resultado', texto: 'Uma nova forma de sorrir com confiança.', alt: 'Sorriso da paciente depois do clareamento' },
] as const

// "Por trás do jaleco" (post DZVR7awFDFE): os capítulos como ela contou; o jaleco fecha a história
export const CAPITULOS: { quando: string; texto: string; foto?: string; alt?: string; w?: number; h?: number }[] = [
  { quando: 'Ensino médio', texto: 'Eu já sabia: queria ser dentista. Na sala, era a única.' },
  { quando: 'Depois da escola', texto: 'O curso de Auxiliar em Saúde Bucal foi minha porta de entrada na Odontologia.' },
  { quando: 'Primeiro emprego', texto: 'Atendente na Pizza Hut, depois gerente de turno: foi assim que a faculdade coube no bolso.', foto: 'historia-pizzaria-371', alt: 'Ela de uniforme, numa selfie no espelho', w: 371, h: 552 },
  { quando: 'No meio do curso', texto: 'Trabalhar como auxiliar me ensinou a rotina do atendimento.', foto: 'historia-auxiliar-603', alt: 'Ela sorrindo, de jaleco de auxiliar', w: 603, h: 500 },
  { quando: '2022', texto: 'Anos que passaram rápido, e cada etapa aproveitada.', foto: 'historia-2022-422', alt: 'Ela de jaleco e máscara, estudando num manequim', w: 422, h: 569 },
  { quando: '2026', texto: 'A formatura, com o mesmo entusiasmo da estudante que descobriu a profissão.', foto: 'historia-2026-414', alt: 'Ela de beca e capelo no dia da formatura', w: 414, h: 598 },
  { quando: 'Hoje', texto: 'Agora, oficialmente cirurgiã-dentista, preparada para cuidar de cada sorriso que for confiado a mim.', foto: 'historia-jaleco-889', alt: 'Ela sorrindo de jaleco preto com o nome bordado', w: 889, h: 1100 },
]

// "Coisas que eu acho chique sendo dentista" (post DfmY2WCoJe4), nas palavras dela, com a foto de cada slide
export const CHIQUE: { frase: string; nota?: string; foto?: string; alt?: string }[] = [
  { frase: 'Dente bem cuidado, sem precisar de filtros.', foto: 'chique-sorriso-800', alt: 'Sorriso de perto, dentes claros e gengiva saudável' },
  { frase: 'Paciente que usa fio dental todos os dias.' },
  { frase: 'Uma boa higiene bucal sem precisar ser lembrado.' },
  { frase: 'Clareamento com resultado natural, sem exageros.', foto: 'chique-natural-800', alt: 'Paciente sorrindo de perfil depois do clareamento' },
  { frase: 'Dentista que tem um fotopolimerizador Valo Grand.', nota: 'Rsrs', foto: 'chique-valo-800', alt: 'Fotopolimerizador Valo Grand na caixa' },
]

export const SECOES = [
  ['Tratamentos', 'tratamentos'],
  ['Resultados', 'resultados'],
  ['História', 'historia'],
  ['Contato', 'contato'],
] as const
