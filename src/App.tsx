import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { CAPITULOS, CHIQUE, CONTATO, ETAPAS_CLAREAMENTO, LINKS, SECOES, TRATAMENTOS, foto } from './conteudo'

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

// Monograma JG: o arco fino que sobe pela esquerda e contorna as letras, o ponto e o J e o G sobrepostos (como no logo dela)
function Monograma({ className = '', anima = false }: { className?: string; anima?: boolean }) {
  return (
    <svg className={`monograma ${className}`} viewBox="0 0 60 76" role="img" aria-label="Monograma JG">
      <path className={`arco ${anima ? 'desenha' : ''}`} pathLength={1} d="M9 74V31a21 21 0 0 1 42 0v15" />
      <circle cx="17.5" cy="36" r="1.6" fill="currentColor" />
      <text x="19" y="52" fontSize="33">J</text>
      <text x="26.5" y="50" fontSize="31">G</text>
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
          <a className={`chamada ${mostrarChamada ? 'visivel' : ''}`} href={LINKS.agendar} {...externo} tabIndex={mostrarChamada ? 0 : -1}>
            Agendar avaliação
          </a>
        </nav>
      </div>
    </header>
  )
}

const IconeZap = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
  </svg>
)

function Abertura() {
  const anima = !reduzido()
  return (
    <section id="inicio" className="abertura" aria-labelledby="titulo">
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
          {/* o arco do logo dela, em tamanho grande, em volta do retrato */}
          <svg className="arco-grande" viewBox="0 0 120 161" preserveAspectRatio="none" aria-hidden="true">
            <path className="desenha" pathLength={1} d="M4 158V60a56 56 0 0 1 112 0v44" style={{ animationDuration: '1.8s', animationDelay: '.5s' }} />
            <circle cx="4" cy="158" r="1.3" />
            {anima && (
              <g className="brilho" opacity="0">
                <path d={ESTRELA} transform="scale(.55)" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="2.2s" begin="2.1s" fill="freeze" />
                <animateMotion dur="2.2s" begin="2.1s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".65 0 .35 1" path="M4 158V60a56 56 0 0 1 112 0v44" />
              </g>
            )}
          </svg>
        </div>
        <div className="abertura-texto">
          <h1 id="titulo" className="sobe" style={{ '--i': 0 } as CSSProperties}>Seu sorriso em boas mãos.</h1>
          <p className="sobe" style={{ '--i': 1 } as CSSProperties}>
            <strong>Dra. Jozielle Guedes</strong>, cirurgiã-dentista em São Paulo ({CONTATO.cro}). Clareamento de consultório, limpeza e prótese adesiva.
          </p>
          <a className="chamada sobe" style={{ '--i': 2 } as CSSProperties} href={LINKS.agendar} {...externo}>
            <IconeZap /> Agendar avaliação
          </a>
        </div>
      </div>
    </section>
  )
}

// antes e depois do clareamento: a pessoa arrasta a luz por cima do sorriso
function Luz() {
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
    <section id="resultado" className="secao luz" aria-labelledby="titulo-luz">
      <div className="caixa">
        <div className="luz-cabeca revela">
          <h2 id="titulo-luz">Só precisava de um pouco mais de luz.</h2>
        </div>
        <div ref={ref} className="comparador revela" style={{ '--pos': pos } as CSSProperties}>
          <img src={foto('caso-antes-950')} alt="Sorriso no tom inicial, antes do clareamento" width={950} height={372} loading="lazy" />
          <img className="depois" src={foto('caso-depois-950')} alt="O mesmo sorriso no tom final, depois do clareamento" width={950} height={372} loading="lazy" />
          <span className="etiqueta final">Tom final</span>
          <span className="etiqueta inicial">Tom inicial</span>
          <span className="feixe" style={{ '--pos': pos } as CSSProperties}>
            <span className="puxador"><Estrela /></span>
          </span>
          <input
            type="range" min={0} max={100} step={1} value={Math.round(pos)}
            aria-label="Comparar tom inicial e tom final"
            aria-valuetext={`${Math.round(pos)}% do tom final à mostra`}
            onChange={(e) => { mexeu.current = true; setPos(+e.target.value) }}
          />
        </div>
        <div className="luz-legenda revela">
          <p className="topico">Clareamento de consultório</p>
          <p className="apoio">Antes: limpeza e remoção dos resíduos de cola dos bráquetes.</p>
        </div>
      </div>
    </section>
  )
}

function Stories() {
  const [i, setI] = useState(0)
  const [pausado, setPausado] = useState(false)
  const [ref, visivel] = useNaTela<HTMLDivElement>('0px', 0.5)
  const n = ETAPAS_CLAREAMENTO.length
  const ir = (d: number) => setI((v) => (v + d + n) % n)
  return (
    <div>
      <div
        ref={ref}
        className={`stories ${pausado ? 'pausado' : ''} ${visivel ? '' : 'fora'}`}
        onPointerDown={() => setPausado(true)}
        onPointerUp={() => setPausado(false)}
        onPointerLeave={() => setPausado(false)}
        onContextMenu={(e) => e.preventDefault()}
        aria-roledescription="carrossel"
        aria-label="Por trás do clareamento, em cinco etapas"
      >
        <div className="barras" aria-hidden="true">
          {ETAPAS_CLAREAMENTO.map(([id], k) => (
            <span key={id} className={k < i ? 'visto' : k === i ? 'agora' : ''}>
              <i key={k === i ? `a${i}` : id} onAnimationEnd={k === i ? () => ir(1) : undefined} />
            </span>
          ))}
        </div>
        {ETAPAS_CLAREAMENTO.map(([id, alt], k) => (
          <img
            key={id} className={k === i ? 'atual' : ''} aria-hidden={k !== i}
            src={foto(`${id}-540`)} srcSet={`${foto(`${id}-540`)} 540w, ${foto(`${id}-1080`)} 1080w`} sizes="(max-width: 440px) 92vw, 25rem"
            width={540} height={675} alt={alt} loading="lazy" decoding="async"
          />
        ))}
        <button type="button" className="lado ant" aria-label="Etapa anterior" onClick={() => ir(-1)} />
        <button type="button" className="lado prox" aria-label={`Próxima etapa (${i + 1} de ${n})`} onClick={() => ir(1)} />
      </div>
      <p className="so-leitor" aria-live="polite">Etapa {i + 1} de {n}</p>
    </div>
  )
}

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

function Tratamentos() {
  return (
    <section id="tratamentos" className="secao tratamentos escura" aria-labelledby="titulo-trat">
      <Ceu />
      <div className="caixa">
        <div className="tratamentos-cabeca revela">
          <h2 id="titulo-trat">Cada sorriso pede um protocolo individual.</h2>
        </div>
        {TRATAMENTOS.map((t, k) => (
          <article key={t.id} className="trat" aria-labelledby={`t-${t.id}`}>
            <div className={`trat-texto revela ${k % 2 ? 'revela-dir' : 'revela-esq'}`}>
              <p className="trat-num">0{k + 1}</p>
              <h3 id={`t-${t.id}`}>{t.nome}</h3>
              {t.frase && <p>{t.frase}</p>}
            </div>
            <div className="trat-midia revela">
              {t.id === 'clareamento' ? (
                <Stories />
              ) : (
                <Foto className="paralaxe" src={foto('foto' in t ? t.foto : '')} alt={'alt' in t ? t.alt : ''} largura={'largura' in t ? t.largura : 0} altura={'altura' in t ? t.altura : 0} />
              )}
            </div>
          </article>
        ))}
        <div className="tooth revela">
          <p className="topico">Tooth gems</p>
          <a className="sublinhado" href={LINKS.toothGems} {...externo}>Ver no destaque do Instagram</a>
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
      <div className="caixa">
        <div className="historia-cabeca revela">
          <h2 id="titulo-hist">Por trás do jaleco, existe uma história.</h2>
        </div>
        <ol className="trilha" style={{ listStyle: 'none', margin: 0 }}>
          <Caminho d={ONDA_ESTREITA} />
          <Caminho d={ONDA_LARGA} largo />
          {CAPITULOS.map((c, k) => (
            <li key={c.quando} className={`cap revela ${k % 2 ? 'revela-dir' : 'revela-esq'}`}>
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

const Seta = ({ esq }: { esq?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={esq ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
  </svg>
)

function Chique() {
  const n = CHIQUE.length
  const [topo, setTopo] = useState(0)
  const [saindo, setSaindo] = useState<'' | 'dir' | 'esq'>('')
  const inicio = useRef<number | null>(null)
  const passar = (lado: 'dir' | 'esq') => {
    if (saindo) return
    if (reduzido()) return setTopo((t) => (t + (lado === 'dir' ? 1 : n - 1)) % n)
    setSaindo(lado)
    setTimeout(() => { setTopo((t) => (t + (lado === 'dir' ? 1 : n - 1)) % n); setSaindo('') }, 340)
  }
  return (
    <section className="secao chique escura" aria-labelledby="titulo-chique">
      <Ceu />
      <div className="caixa">
        <div className="chique-cabeca revela">
          <svg className="orbita" viewBox="0 0 400 160" aria-hidden="true">
            <ellipse cx="200" cy="80" rx="196" ry="62" transform="rotate(-8 200 80)" />
            <path className="brilho" d={ESTRELA} transform="translate(22 108) scale(1.3)" />
            <path className="brilho" d={ESTRELA} transform="translate(372 46) scale(1)" />
          </svg>
          <h2 id="titulo-chique">Coisas que eu acho chique sendo dentista.</h2>
        </div>
        <div>
          <div
            className="baralho"
            onPointerDown={(e) => { inicio.current = e.clientX }}
            onPointerUp={(e) => {
              if (inicio.current === null) return
              const dx = e.clientX - inicio.current
              inicio.current = null
              if (Math.abs(dx) > 50) passar(dx < 0 ? 'esq' : 'dir')
            }}
            aria-roledescription="baralho"
            aria-label="Coisas que eu acho chique"
          >
            {CHIQUE.map((c, k) => {
              const p = (k - topo + n) % n
              return (
                <figure
                  key={c.frase} className={`carta ${p === 0 && saindo ? `sai ${saindo === 'esq' ? 'esq' : ''}` : ''}`}
                  style={{ '--p': p, '--giro': k % 2 ? '-1.2deg' : '1.4deg', margin: 0 } as CSSProperties}
                  aria-hidden={p !== 0}
                >
                  {c.foto ? <img src={foto(c.foto)} alt={c.alt} width={800} height={400} loading="lazy" draggable={false} /> : <span />}
                  <figcaption className="carta-texto">
                    <Estrela className="brilho" />
                    <p>{c.frase}</p>
                    {c.nota && <small>{c.nota}</small>}
                  </figcaption>
                </figure>
              )
            })}
          </div>
          <div className="baralho-controle">
            <button type="button" onClick={() => passar('esq')} aria-label="Anterior"><Seta esq /></button>
            <output aria-live="polite">{topo + 1} / {n}</output>
            <button type="button" onClick={() => passar('dir')} aria-label="Próxima"><Seta /></button>
          </div>
        </div>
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
      <div className="caixa">
        <div className="contato-cabeca revela">
          <h2 id="titulo-contato">Não precisa esperar sentir dor para procurar um dentista.</h2>
          <a className="chamada" href={LINKS.agendar} {...externo}><IconeZap /> Agendar avaliação</a>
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
  const [refContato, contato] = useNaTela<HTMLElement>('0px', 0.15)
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
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Cabecalho mostrarChamada={depoisDaAbertura} atual={depoisDaAbertura ? atual : ''} />
      <main id="conteudo">
        <div ref={refAbertura}><Abertura /></div>
        <Luz />
        <Tratamentos />
        <Historia />
        <Chique />
        <Contato refContato={refContato} />
      </main>
      <Rodape />
      <a className={`chamada flutuante ${depoisDaAbertura && !contato ? 'visivel' : ''}`} href={LINKS.agendar} {...externo} aria-hidden={!depoisDaAbertura || contato} tabIndex={depoisDaAbertura && !contato ? 0 : -1}>
        <IconeZap /> Agendar avaliação
      </a>
    </>
  )
}
