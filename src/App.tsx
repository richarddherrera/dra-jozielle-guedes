import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { CAPITULOS, CHIQUE, CONTATO, ETAPAS_CLAREAMENTO, LINKS, SECOES, SERVICOS, foto } from './conteudo'
import { LOGO_ARCOS, LOGO_JG, LOGO_MASCARA, LOGO_VIEWBOX } from './logo'

const reduzido = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const externo = { target: '_blank', rel: 'noopener noreferrer' } as const

// a estrela de quatro pontas dos posts dela
const ESTRELA = 'M0 -6C.9-1 1-.9 6 0 1 .9.9 1 0 6-.9 1-1 .9-6 0-1-.9-.9-1 0-6Z'
const Estrela = (p: { className?: string }) => (
  <svg viewBox="-6 -6 12 12" aria-hidden="true" className={p.className}><path d={ESTRELA} /></svg>
)

function useNaTela<T extends Element>(margem = '0px', limiar = 0, inicial = false) {
  const ref = useRef<T>(null)
  const [visivel, setVisivel] = useState(inicial)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { rootMargin: margem, threshold: limiar })
    io.observe(el)
    return () => io.disconnect()
  }, [margem, limiar])
  return [ref, visivel] as const
}

// liga uma vez quando o elemento aparece (para animações que contam algo e não precisam repetir)
function useVisto<T extends Element>(limiar = 0.4) {
  const ref = useRef<T>(null)
  const [visto, setVisto] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || visto) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisto(true), { threshold: limiar })
    io.observe(el)
    return () => io.disconnect()
  }, [limiar, visto])
  return [ref, visto] as const
}

// título que sobe palavra por palavra quando entra na tela: conduz a leitura da frase dela
function Titulo({ id, texto, className = '' }: { id: string; texto: string; className?: string }) {
  const [ref, visto] = useVisto<HTMLHeadingElement>(0.5)
  return (
    <h2 ref={ref} id={id} className={`titulo ${visto ? 'visto' : ''} ${className}`}>
      {texto.split(' ').map((p, k) => (
        <Fragment key={k}><span className="palavra"><span style={{ '--k': k } as CSSProperties}>{p}</span></span>{' '}</Fragment>
      ))}
    </h2>
  )
}

// Monograma JG: o arco fino que sobe pela esquerda e contorna as letras, o ponto e o J e o G sobrepostos (como no logo dela)
// a logo dela, vetorizada do Instagram (src/logo.ts). Com "anima", os arcos se desenham por uma máscara
// que corre pela linha central de cada um e o JG aparece em seguida.
function Monograma({ className = '', anima = false }: { className?: string; anima?: boolean }) {
  return (
    <svg className={`monograma ${className}`} viewBox={LOGO_VIEWBOX} role="img" aria-label="Monograma JG">
      {anima && (
        <mask id="logo-mascara" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="2400">
          {LOGO_MASCARA.map((d) => <path key={d} className="desenha" pathLength={1} d={d} />)}
        </mask>
      )}
      <path d={LOGO_ARCOS} fillRule="evenodd" mask={anima ? 'url(#logo-mascara)' : undefined} />
      <path d={LOGO_JG} fillRule="evenodd" className={anima ? 'logo-jg' : undefined} />
    </svg>
  )
}

function Foto({ src, alt, largura, altura, className = '', sizes }: { src: string; alt: string; largura: number; altura: number; className?: string; sizes?: string }) {
  const janela = useRef<HTMLDialogElement>(null)
  const abrir = () => janela.current?.showModal()
  return (
    <>
      <button type="button" className={`foto ${className}`} onClick={abrir} aria-label={`Ampliar: ${alt}`}>
        <img src={src} alt={alt} width={largura} height={altura} loading="lazy" decoding="async" sizes={sizes} />
      </button>
      <dialog ref={janela} className="janela" aria-label={alt} onClick={(e) => e.target === janela.current && janela.current.close()}>
        <button type="button" onClick={() => janela.current?.close()}>Fechar</button>
        <img src={src} alt={alt} width={largura} height={altura} />
      </dialog>
    </>
  )
}

const IconeZap = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
  </svg>
)

const Seta = ({ esq }: { esq?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={esq ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
  </svg>
)

// o botão de agendar: vinho limpo, com o ícone num círculo porcelana que se expande e enche o botão no hover
// (técnica do "Expanding Arrow Button" do 21st.dev); o reflexo atravessa a cada 7 s
function Chamada({ className = '', style, ...resto }: { className?: string; style?: CSSProperties; tabIndex?: number; 'aria-hidden'?: boolean }) {
  return (
    <a className={`chamada ${className}`} style={style} href={LINKS.agendar} {...externo} {...resto}>
      <span className="chamada-icone"><IconeZap /></span>
      <span className="chamada-texto">Agendar avaliação</span>
    </a>
  )
}

function Cabecalho({ mostrarChamada, atual }: { mostrarChamada: boolean; atual: string }) {
  const [rolou, setRolou] = useState(false)
  useEffect(() => {
    const f = () => setRolou(scrollY > 8)
    f()
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`cabecalho ${rolou ? 'rolou' : ''}`}>
      <div className="caixa">
        <a className="marca" href="#inicio" aria-label="Dra. Jozielle Guedes, início">
          <Monograma anima />
          <span>
            Dra. Jozielle Guedes
            <small>Cirurgiã-dentista</small>
          </span>
        </a>
        <nav className="menu" aria-label="Seções">
          {SECOES.map(([nome, id]) => (
            <a key={id} href={`#${id}`} aria-current={atual === id ? 'true' : undefined}>{nome}</a>
          ))}
          <Chamada className={`curta ${mostrarChamada ? 'visivel' : ''}`} tabIndex={mostrarChamada ? 0 : -1} />
        </nav>
      </div>
    </header>
  )
}

// o arco do logo dela, grande, concêntrico ao topo em arco da foto (mesma proporção 100 × 140 da moldura)
const ARCO = 'M-6 150V50a56 56 0 0 1 112 0v56'

function Abertura() {
  const anima = !reduzido()
  return (
    <section id="inicio" className="abertura" aria-labelledby="titulo">
      <Flutuantes cena="abertura" />
      <div className="caixa">
        <div className="retrato">
          <div className="moldura">
            <img
              src={foto('retrato-800')}
              srcSet={`${foto('retrato-800')} 800w, ${foto('retrato-1200')} 1200w`}
              sizes="(max-width: 895px) 74vw, 27rem"
              width={800} height={1225}
              alt="Dra. Jozielle Guedes de terninho vinho no consultório"
              fetchPriority="high"
            />
          </div>
          <svg className="arco-grande" viewBox="0 0 100 140" aria-hidden="true">
            <path className="desenha" pathLength={1} d={ARCO} />
            <circle cx="-6" cy="150" r="1.1" />
            {anima && (
              <g className="brilho" opacity="0">
                <path d={ESTRELA} transform="scale(.5)" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="2.2s" begin="2.1s" fill="freeze" />
                <animateMotion dur="2.2s" begin="2.1s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".65 0 .35 1" path={ARCO} />
              </g>
            )}
          </svg>
        </div>
        <div className="abertura-texto">
          <h1 id="titulo" className="sobe" style={{ '--i': 0 } as CSSProperties}>Seu sorriso em boas mãos.</h1>
          <p className="sobe" style={{ '--i': 1 } as CSSProperties}>
            <strong>Dra. Jozielle Guedes</strong>, cirurgiã-dentista em São Paulo ({CONTATO.cro}).
          </p>
          <Chamada className="sobe" style={{ '--i': 2 } as CSSProperties} />
        </div>
      </div>
    </section>
  )
}

// faixa que corre devagar entre a abertura e os serviços: o nome de cada tratamento, com a estrela dela
function Faixa() {
  const itens = [...SERVICOS.map((s) => s.nome), 'Seu sorriso em boas mãos']
  const linha = (copia: number) => (
    <span className="faixa-linha" key={copia}>
      {itens.map((t) => <span key={t}>{t}<Estrela /></span>)}
    </span>
  )
  return <div className="faixa" aria-hidden="true"><div className="faixa-trilho">{linha(0)}{linha(1)}</div></div>
}

// serviços como cartões que se empilham na rolagem (técnica do "Stacking Cards" do 21st.dev, em CSS de rolagem)
function Servicos() {
  const n = SERVICOS.length
  return (
    <section id="tratamentos" className="secao servicos" aria-labelledby="titulo-trat">
      <Flutuantes cena="servicos" />
      <div className="caixa">
        <div className="servicos-cabeca">
          <Titulo id="titulo-trat" texto="Cada sorriso pede um protocolo individual." />
        </div>
        <ol className="pilha" style={{ '--n': n } as CSSProperties}>
          {SERVICOS.map((s, i) => (
            <li key={s.id} id={`servico-${s.id}`} className="servico" style={{ '--i': i } as CSSProperties}>
              <article
                className={`servico-cartao tom-${i} ${i % 2 ? '' : 'escura'}`}
                style={{ animationRange: `contain ${(i / n) * 100}% contain 100%` }}
                aria-labelledby={`t-${s.id}`}
              >
                <div className="servico-foto">
                  <img
                    src={s.imagem.src} srcSet={s.imagem.srcSet} sizes="(max-width: 895px) 92vw, 38rem"
                    width={s.imagem.w} height={s.imagem.h} alt={s.imagem.alt} loading="lazy" decoding="async"
                    style={{ objectPosition: s.imagem.posicao }}
                  />
                  <span className="servico-num" aria-hidden="true">0{i + 1}</span>
                </div>
                <div className="servico-texto">
                  <h3 id={`t-${s.id}`}>{s.nome}</h3>
                  <p className="servico-frase">{s.frase}</p>
                  {s.inclui.length > 0 && (
                    <ul className="inclui" aria-label="O que inclui">
                      {s.inclui.map((x) => <li key={x}><Estrela />{x}</li>)}
                    </ul>
                  )}
                  {s.link ? (
                    <a className="servico-link" href={s.link[1]} {...externo}>{s.link[0]}<Seta /></a>
                  ) : (
                    <a className="servico-link" href={LINKS.agendar} {...externo}>Agendar pelo WhatsApp<Seta /></a>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// antes e depois do clareamento: a pessoa arrasta a luz por cima do sorriso
function Comparador() {
  const [pos, setPos] = useState(50)
  const [ref, visivel] = useNaTela<HTMLDivElement>('0px', 0.6)
  const mexeu = useRef(false)
  useEffect(() => {
    if (!visivel || mexeu.current || reduzido()) return
    mexeu.current = true // passeia uma vez só, para mostrar que dá para arrastar
    const t0 = performance.now(), dur = 2600
    const pontos = [50, 80, 22, 50]
    let id = 0
    const passo = (t: number) => {
      const k = Math.min((t - t0) / dur, 1) * (pontos.length - 1)
      const i = Math.min(Math.floor(k), pontos.length - 2), f = k - i
      const s = f * f * (3 - 2 * f)
      setPos(pontos[i] + (pontos[i + 1] - pontos[i]) * s)
      if (k < pontos.length - 1) id = requestAnimationFrame(passo)
    }
    id = requestAnimationFrame(passo)
    const parar = () => cancelAnimationFrame(id)
    const el = ref.current
    el?.addEventListener('pointerdown', parar, { once: true })
    return () => { cancelAnimationFrame(id); el?.removeEventListener('pointerdown', parar) }
  }, [visivel, ref])

  return (
    <div ref={ref} className="comparador" style={{ '--pos': pos } as CSSProperties}>
      <img src={foto('caso-antes-950')} alt="Sorriso no tom inicial, antes do clareamento" width={950} height={372} loading="lazy" />
      <img className="depois" src={foto('caso-depois-950')} alt="O mesmo sorriso no tom final, depois do clareamento" width={950} height={372} loading="lazy" />
      <span className="etiqueta final">Tom final</span>
      <span className="etiqueta inicial">Tom inicial</span>
      <span className="feixe">
        <span className="puxador"><Estrela /></span>
      </span>
      <input
        type="range" min={0} max={100} step={1} value={Math.round(pos)}
        aria-label="Comparar tom inicial e tom final"
        aria-valuetext={`${Math.round(pos)}% do tom final à mostra`}
        onChange={(e) => { mexeu.current = true; setPos(+e.target.value) }}
      />
    </div>
  )
}

// o passo a passo do clareamento: cartões que se alternam dos dois lados de uma linha central; em cada etapa
// a estrela da linha salta e solta faíscas quando o cartão chega (tudo pela rolagem, em CSS)
const FAISCAS = [[-20, -16], [18, -20], [16, 16], [-14, 18]]
function PassoAPasso() {
  return (
    <ol className="etapas">
      {ETAPAS_CLAREAMENTO.map((e, k) => (
        <li key={e.id} className={k % 2 ? 'dir' : 'esq'} style={{ '--k': k } as CSSProperties}>
          <article className="etapa-cartao">
            <div className="etapa-foto">
              <img src={foto(`${e.id}-540`)} width={540} height={675} alt={e.alt} loading="lazy" decoding="async" />
            </div>
            <h4>{e.nome}</h4>
            <p>{e.texto}</p>
          </article>
          <span className="etapa-no" aria-hidden="true">
            <Estrela className="etapa-estrela" />
            {FAISCAS.map(([x, y], f) => (
              <i key={f} className="faisca" style={{ '--dx': `${x}px`, '--dy': `${y}px`, '--f': f } as CSSProperties}><Estrela /></i>
            ))}
          </span>
        </li>
      ))}
    </ol>
  )
}

// antes e depois da prótese: as duas fotos lado a lado, e o "depois" se descobre quando o caso aparece
function CasoProtese() {
  const [ref, visto] = useVisto<HTMLDivElement>(0.5)
  return (
    <div ref={ref} className={`lado-a-lado ${visto ? 'visto' : ''}`}>
      <img
        src={foto('protese-760')} srcSet={`${foto('protese-760')} 760w, ${foto('protese-1088')} 1088w`} sizes="(max-width: 895px) 92vw, 46rem"
        width={760} height={503} loading="lazy" decoding="async"
        alt="Perfil da paciente: à esquerda sem o canino, à direita com a prótese adesiva"
      />
      <span className="veu" aria-hidden="true" />
      <span className="etiqueta inicial-esq">Antes</span>
      <span className="etiqueta final-dir">Depois</span>
    </div>
  )
}

const CASOS = [
  {
    titulo: 'Clareamento depois do aparelho',
    passos: ['Limpeza dental e remoção dos resíduos de cola dos bráquetes', 'Sessões de clareamento em consultório'],
    midia: <Comparador />,
    dica: 'Arraste para comparar o tom inicial e o final.',
  },
  {
    titulo: 'Prótese adesiva até o implante',
    passos: ['Paciente jovem sem o canino (agenesia)', 'Prótese adesiva para sorrir sem receio até o implante definitivo, no ano que vem'],
    midia: <CasoProtese />,
  },
]

const CEU: [string, string, string, string][] = [
  ['8%', '12%', '10px', '0s'], ['86%', '8%', '14px', '1.2s'], ['72%', '38%', '8px', '2.4s'], ['12%', '58%', '12px', '.6s'],
  ['92%', '66%', '10px', '3s'], ['40%', '86%', '9px', '1.8s'], ['60%', '18%', '7px', '3.6s'],
]
const Ceu = () => (
  <div className="ceu" aria-hidden="true">
    {CEU.map(([x, y, t, a]) => (
      <span key={x + y} style={{ left: x, top: y, '--t': t, '--a': a, '--d': `${4 + parseFloat(a)}s` } as CSSProperties}>
        <svg viewBox="-6 -6 12 12"><path className="brilho" d={ESTRELA} /></svg>
      </span>
    ))}
  </div>
)

// ícones de traço fino, quase transparentes, que andam em velocidades diferentes na rolagem (paralaxe em CSS)
const ICONES = {
  dente: 'M7.5 3C5 3 3.5 5 3.5 7.6c0 2 .9 3.4 1.4 5.9.6 3.1 1 7.5 2.9 7.5 1.7 0 1.8-4.3 2.8-5.9.5-.8 2.3-.8 2.8 0 1 1.6 1.1 5.9 2.8 5.9 1.9 0 2.3-4.4 2.9-7.5.5-2.5 1.4-3.9 1.4-5.9C20.5 5 19 3 16.5 3 14.6 3 13.6 4 12 4S9.4 3 7.5 3Z',
  gema: 'M7 4h10l4 5-9 11L3 9Z M3 9h18 M9.5 4 12 9l2.5-5 M12 9v11',
  estrela: 'M12 2c.7 6.3 3.7 9.3 10 10-6.3.7-9.3 3.7-10 10-.7-6.3-3.7-9.3-10-10 6.3-.7 9.3-3.7 10-10Z',
  fio: 'M2 14c2.5-5 5-5 7 0s4.5 5 7 0 4.5-5 6 0',
  arco: 'M5 22V11a7 7 0 0 1 14 0v11',
} as const
type Icone = [keyof typeof ICONES, string, string, number, number, number] // nome, x, y, tamanho (px), paralaxe (px), giro (graus)
const FLUTUANTES: Record<string, Icone[]> = {
  abertura: [['dente', '6%', '18%', 46, 90, 12], ['estrela', '88%', '10%', 26, 140, -30], ['gema', '4%', '78%', 34, 60, -14], ['fio', '84%', '97%', 54, 120, 8]],
  servicos: [['estrela', '90%', '4%', 30, 200, 40], ['dente', '-2%', '22%', 64, 160, -10], ['gema', '92%', '46%', 40, 240, 18], ['arco', '2%', '70%', 48, 180, 0], ['estrela', '86%', '88%', 22, 120, -25]],
  chique: [['gema', '6%', '10%', 38, 140, 20], ['estrela', '90%', '30%', 24, 180, -35], ['dente', '88%', '80%', 52, 120, 10]],
  resultados: [['gema', '92%', '3%', 34, 160, 15], ['estrela', '3%', '30%', 22, 200, -20], ['dente', '90%', '55%', 48, 140, -8], ['estrela', '6%', '82%', 26, 180, 30]],
  historia: [['arco', '90%', '6%', 44, 160, 0], ['estrela', '4%', '34%', 22, 200, 30], ['dente', '92%', '58%', 50, 140, -12], ['fio', '2%', '86%', 56, 110, -6]],
  contato: [['estrela', '8%', '12%', 26, 120, 25], ['dente', '88%', '40%', 48, 90, -10], ['gema', '6%', '82%', 34, 140, 16]],
}
const Flutuantes = ({ cena }: { cena: keyof typeof FLUTUANTES }) => (
  <div className="flutuantes" aria-hidden="true">
    {FLUTUANTES[cena].map(([nome, x, y, t, v, r], k) => (
      <svg key={k} viewBox="0 0 24 24" style={{ left: x, top: y, width: t, '--v': `${v}px`, '--r': `${r}deg` } as CSSProperties}>
        <path d={ICONES[nome]} />
      </svg>
    ))}
  </div>
)

// casos reais em sequência: clareamento, prótese adesiva e, depois, o passo a passo do clareamento
function Resultados() {
  return (
    <section id="resultados" className="secao resultados" aria-labelledby="titulo-res">
      <Ceu />
      <Flutuantes cena="resultados" />
      <div className="caixa">
        <Titulo id="titulo-res" texto="Cada sorriso tem suas particularidades, e cada resultado é único." />
        {CASOS.map((c, k) => (
          <article key={c.titulo} className={`caso revela ${k % 2 ? 'invertido' : ''}`} aria-labelledby={`caso-${k}`}>
            <div className="caso-midia">{c.midia}</div>
            <div className="caso-texto">
              <h3 id={`caso-${k}`}>{c.titulo}</h3>
              <ol className="passos">
                {c.passos.map((p) => <li key={p}>{p}</li>)}
              </ol>
              {c.dica && <p className="dica">{c.dica}</p>}
            </div>
          </article>
        ))}
        <div className="bastidores" aria-labelledby="titulo-bast">
          <div className="bastidores-cabeca">
            <h3 id="titulo-bast">Por trás do clareamento</h3>
            <p>Cada etapa é planejada para dar segurança, conforto e um resultado natural.</p>
          </div>
          <PassoAPasso />
        </div>
      </div>
    </section>
  )
}

// coisas que eu acho chique: baralho que a pessoa arrasta com o dedo (como o "Swipe Deck" do 21st.dev)
function Chique() {
  const n = CHIQUE.length
  const [ordem, setOrdem] = useState(() => CHIQUE.map((_, k) => k))
  const [dx, setDx] = useState(0)
  const [arrastando, setArrastando] = useState(false)
  const [saindo, setSaindo] = useState<0 | 1 | -1>(0)
  const [chegou, setChegou] = useState<{ carta: number; como: 'volta' | 'chega' } | null>(null)
  const inicio = useRef<number | null>(null)
  const [ref, visivel] = useNaTela<HTMLDivElement>('0px', 0.4)
  const [parado, setParado] = useState(false) // dedo ou mouse em cima: não passa sozinho
  const [toque, setToque] = useState(0) // cada gesto reinicia a contagem

  const proxima = (lado: 1 | -1) => {
    if (saindo) return
    const topo = ordem[0]
    if (reduzido()) { setOrdem((o) => [...o.slice(1), o[0]]); return }
    setSaindo(lado)
    setTimeout(() => {
      setOrdem((o) => [...o.slice(1), o[0]])
      setChegou({ carta: topo, como: 'volta' })
      setSaindo(0); setDx(0)
      setTimeout(() => setChegou(null), 600)
    }, 360)
  }
  const anterior = () => {
    if (saindo) return
    const ultima = ordem[n - 1]
    setOrdem((o) => [o[n - 1], ...o.slice(0, -1)])
    if (!reduzido()) { setChegou({ carta: ultima, como: 'chega' }); setTimeout(() => setChegou(null), 700) }
  }
  // passa sozinho a cada 3,2 s enquanto está na tela
  const avancar = useRef(proxima)
  avancar.current = proxima
  useEffect(() => {
    if (!visivel || parado || reduzido()) return
    const id = setInterval(() => avancar.current(1), 3200)
    return () => clearInterval(id)
  }, [visivel, parado, toque])
  const gesto = (f: () => void) => () => { setToque((t) => t + 1); f() }

  return (
    <section className="secao chique" aria-labelledby="titulo-chique">
      <Flutuantes cena="chique" />
      <div className="caixa">
        <div className="chique-cabeca">
          <svg className="orbita" viewBox="0 0 400 160" aria-hidden="true">
            <ellipse cx="200" cy="80" rx="196" ry="62" transform="rotate(-8 200 80)" />
            <path className="brilho" d={ESTRELA} transform="translate(22 108) scale(1.3)" />
            <path className="brilho" d={ESTRELA} transform="translate(372 46) scale(1)" />
          </svg>
          <Titulo id="titulo-chique" texto="Coisas que eu acho chique sendo dentista." />
        </div>
        <div ref={ref} onPointerEnter={() => setParado(true)} onPointerLeave={() => setParado(false)} onFocus={(e) => e.target.matches(':focus-visible') && setParado(true)} onBlur={() => setParado(false)}>
          <div
            className="baralho"
            onPointerDown={(e) => { if (saindo) return; inicio.current = e.clientX; setArrastando(true); e.currentTarget.setPointerCapture(e.pointerId) }}
            onPointerMove={(e) => { if (inicio.current !== null) setDx(e.clientX - inicio.current) }}
            onPointerUp={() => {
              if (inicio.current === null) return
              inicio.current = null; setArrastando(false)
              setToque((t) => t + 1)
              if (Math.abs(dx) > 70) proxima(dx > 0 ? 1 : -1)
              else setDx(0)
            }}
            onPointerCancel={() => { inicio.current = null; setArrastando(false); setDx(0) }}
            aria-roledescription="baralho"
            aria-label="Coisas que eu acho chique"
          >
            {CHIQUE.map((c, k) => {
              const p = ordem.indexOf(k)
              const topo = p === 0
              const estilo = { '--p': p, '--giro': k % 2 ? '-1.6deg' : '1.8deg', margin: 0 } as CSSProperties
              if (topo && (arrastando || dx)) Object.assign(estilo, { transform: `translateX(${dx}px) rotate(${dx * 0.05}deg)`, transition: arrastando ? 'none' : undefined })
              const classe = [
                'carta', c.foto ? 'com-foto' : 'so-frase',
                topo && saindo ? (saindo > 0 ? 'sai-dir' : 'sai-esq') : '',
                chegou?.carta === k ? chegou.como : '',
              ].join(' ')
              return (
                <figure key={c.frase} className={classe} style={estilo} aria-hidden={!topo}>
                  {c.foto ? <img src={foto(c.foto)} alt={c.alt} width={800} height={500} loading="lazy" draggable={false} /> : (
                    <svg className="carta-orbita" viewBox="0 0 400 160" aria-hidden="true">
                      <ellipse cx="200" cy="80" rx="190" ry="58" transform="rotate(-10 200 80)" />
                      <path className="brilho" d={ESTRELA} transform="translate(30 112) scale(1.2)" />
                      <path className="brilho" d={ESTRELA} transform="translate(368 44) scale(.9)" />
                    </svg>
                  )}
                  <figcaption className="carta-texto">
                    <p>{c.frase}</p>
                    {c.nota && <small>{c.nota}</small>}
                  </figcaption>
                </figure>
              )
            })}
          </div>
          <div className="baralho-controle">
            <button type="button" onClick={gesto(anterior)} aria-label="Anterior"><Seta esq /></button>
            <span className="pontos" aria-hidden="true">
              {CHIQUE.map((c, k) => <i key={c.frase} className={ordem[0] === k ? 'agora' : ''} />)}
            </span>
            <button type="button" onClick={gesto(() => proxima(1))} aria-label="Próxima"><Seta /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

// caminho curvo da história: no celular corre pela esquerda; no computador serpenteia entre os capítulos
const ONDA_ESTREITA = 'M20 0C34 60 6 120 20 180S34 300 20 360 6 480 20 540 34 660 20 720 6 840 20 900 34 1000 20 1000'
const ONDA_LARGA = 'M500 0C500 60 860 90 860 170S140 260 140 340 860 430 860 510 140 600 140 680 860 770 860 850 500 940 500 1000'
const Caminho = ({ d, largo }: { d: string; largo?: boolean }) => (
  <>
    {['', 'feito'].map((c) => (
      <svg key={c} className={`caminho ${c} ${largo ? 'largo' : 'estreito'}`} viewBox={largo ? '0 0 1000 1000' : '0 0 40 1000'} preserveAspectRatio="none" aria-hidden="true">
        <path d={d} />
      </svg>
    ))}
  </>
)

function Historia() {
  return (
    <section id="historia" className="secao historia" aria-labelledby="titulo-hist">
      <Flutuantes cena="historia" />
      <div className="caixa">
        <div className="historia-cabeca">
          <Titulo id="titulo-hist" texto="Por trás do jaleco, existe uma história." />
          <figure className="prazer revela">
            <img src={foto('historia-prazer-774')} width={774} height={980} loading="lazy" decoding="async" alt="Dra. Jozielle Guedes sentada, sorrindo, em preto e branco" />
          </figure>
        </div>
        <ol className="trilha" style={{ listStyle: 'none', margin: 0 }}>
          <Caminho d={ONDA_ESTREITA} />
          <Caminho d={ONDA_LARGA} largo />
          {CAPITULOS.map((c, k) => (
            <li key={c.quando} className={`cap revela ${k % 2 ? 'revela-dir' : 'revela-esq'} ${k === CAPITULOS.length - 1 ? 'cap-final' : ''}`}>
              <span className="cap-marca" aria-hidden="true"><Estrela /></span>
              <h3>{c.quando}</h3>
              {c.foto && <Foto src={foto(c.foto)} alt={c.alt!} largura={c.w!} altura={c.h!} />}
              <p>{c.texto}</p>
            </li>
          ))}
        </ol>
        <blockquote className="historia-fecho revela" style={{ margin: 0 }}>
          “Mais do que cuidar de dentes, quero proporcionar uma experiência diferente: leve, acolhedora e baseada em confiança.”
          <cite>Dra. Jozielle Guedes</cite>
        </blockquote>
      </div>
    </section>
  )
}

function Contato({ refContato }: { refContato: React.Ref<HTMLElement> }) {
  const itens: [string, ReactNode][] = [
    ['Instagram', <a className="sublinhado" href={LINKS.direct} {...externo}>@{CONTATO.instagram}</a>],
    ['E-mail', <a className="sublinhado" href={LINKS.email}>{CONTATO.email}</a>],
    ['Onde', <strong>{CONTATO.cidade}</strong>],
  ]
  return (
    <section id="contato" ref={refContato} className="secao contato" aria-labelledby="titulo-contato">
      <Flutuantes cena="contato" />
      <div className="caixa">
        <figure className="contato-foto revela">
          <img src={foto('consultorio-720')} width={720} height={1007} loading="lazy" decoding="async" alt="Ela sorrindo no consultório, de camiseta branca" />
        </figure>
        <div className="contato-corpo">
          <div className="contato-cabeca">
            <Titulo id="titulo-contato" texto="Não precisa esperar sentir dor para procurar um dentista." />
            <Chamada />
          </div>
          <ul className="dados">
            {itens.map(([rotulo, valor], k) => (
              <li key={rotulo} className="revela" style={{ animationRangeStart: `entry ${5 + k * 6}%` }}>
                <span>{rotulo}</span>
                {valor}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Rodape() {
  return (
    <footer className="rodape escura">
      <div className="caixa">
        <p className="lema revela" aria-hidden="true">Seu sorriso <span>em boas mãos.</span></p>
        <div className="rodape-topo">
          <Monograma />
          <nav aria-label="Atalhos">
            {SECOES.map(([nome, id]) => <a key={id} href={`#${id}`}>{nome}</a>)}
            <a href={LINKS.instagram} {...externo}>Instagram</a>
          </nav>
        </div>
        <div className="rodape-base">
          <p>Dra. Jozielle Guedes · Cirurgiã-dentista · {CONTATO.cro}</p>
          <p>Fotos e textos: Instagram @{CONTATO.instagram}</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [refAbertura, abertura] = useNaTela<HTMLDivElement>('-64px 0px 0px', 0, true)
  // a chamada flutuante some do contato até o fim da página (no rodapé ela cobriria o registro)
  const refContato = useRef<HTMLElement>(null)
  const [noFim, setNoFim] = useState(false)
  useEffect(() => {
    const el = refContato.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setNoFim(e.isIntersecting || e.boundingClientRect.top < 0), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const [atual, setAtual] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setAtual(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECOES.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  const depoisDaAbertura = !abertura
  const flutuante = depoisDaAbertura && !noFim
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Cabecalho mostrarChamada={depoisDaAbertura} atual={depoisDaAbertura ? atual : ''} />
      <main id="conteudo">
        <div ref={refAbertura}><Abertura /></div>
        <Faixa />
        <Servicos />
        <Resultados />
        <Chique />
        <Historia />
        <Contato refContato={refContato} />
      </main>
      <Rodape />
      <Chamada className={`flutuante ${flutuante ? 'visivel' : ''}`} aria-hidden={!flutuante} tabIndex={flutuante ? 0 : -1} />
    </>
  )
}
