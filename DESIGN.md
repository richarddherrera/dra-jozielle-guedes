# Design system: Dra. Jozielle Guedes

Fonte da verdade dos tokens: `src/index.css`. Este arquivo explica o porquê de cada um.

## De onde veio

- **Quem lê:** gente de São Paulo que chega pelo Instagram, no celular, e decide se manda mensagem para marcar avaliação.
- **Quem ela é:** cirurgiã-dentista formada em 2026, que conta a própria história ("Por trás do jaleco, existe uma história") e escreve com leveza ("Coisas que eu acho chique sendo dentista"). Lema da bio: "Seu sorriso em boas mãos."
- **A identidade real:** monograma JG em serifa de alto contraste com um arco fino que sobe pela esquerda; posts escuros (cacau) com órbitas e estrelas douradas; bio.site em creme e areia; terninho vinho no consultório; etiqueta rosé nos chaveiros de fio dental que ela entrega.

## Cor (OKLCH)

| Token | Valor | Papel |
| --- | --- | --- |
| `--porcelana` | `oklch(0.975 0.011 68)` | Fundo da página (o creme do bio.site) e texto sobre escuro. |
| `--areia` | `oklch(0.935 0.026 62)` | Fundo do contato (o botão do bio.site). |
| `--cacau` | `oklch(0.235 0.017 45)` | Texto e fundo das seções escuras (como os posts dela). |
| `--vinho` | `oklch(0.4 0.115 14)` | Ação principal (Agendar), caminho da história. É o terninho dela. |
| `--rose` | `oklch(0.66 0.05 22)` | Só traços: o arco do monograma e da abertura. Nunca texto (2,96:1). |
| `--rose-texto` | `oklch(0.47 0.075 18)` | O rosé que serve para texto pequeno sobre claro. |
| `--champanhe` | `oklch(0.83 0.06 80)` | Órbitas, estrelas e destaque sobre escuro, como o dourado dos posts. |
| `--apoio` / `--apoio-escuro` | | Texto secundário sobre claro / sobre escuro. |

Contraste medido no navegador: cacau sobre porcelana 15,6:1 e sobre areia 13,7:1; apoio 7,9:1 e 7:1; rose-texto 6,6:1 e 5,8:1; porcelana sobre vinho 9,1:1; sobre cacau, porcelana 15,6:1, apoio-escuro 8,9:1, champanhe 9,9:1.

Seções escuras usam a classe `.escura`, que troca os papéis (`--texto`, `--destaque`, `--foco`, `--traco`, `--linha`).

Cor perto de dente: o antes e depois fica sobre fundo neutro, sem filete colorido encostado, e as fotos não recebem filtro nenhum.

## Tipografia

Títulos escolhidos comparando três pares no texto real a 375 px. No texto, a Albert Sans foi recusada pela cliente ("muito feia"); a Jost venceu a Mulish no mesmo parágrafo a 375 px.

- **Gilda Display** (`@fontsource/gilda-display`): títulos. É uma serifa de alto contraste como a do monograma e dos posts dela, mas com traço firme o bastante para ler no celular (a Bodoni fina foi recusada em outro projeto por isso). Um peso só, sem itálico decorativo.
- **Jost** (`@fontsource-variable/jost`): texto, tópicos e botões. Geométrica clássica, o par tradicional de uma didone; pesos 400 (texto), 450–500 (rótulos e botões) e 550 (ênfase).

| Token | Tamanho | Uso |
| --- | --- | --- |
| `--text-h1` | `clamp(2.6rem, …, 5.25rem)` | Um por página. |
| `--text-h2` | `clamp(2rem, …, 3.4rem)` | Título de seção. |
| `--text-h3` | `clamp(1.5rem, …, 2.1rem)` | Serviço, caso, capítulo da história. |
| `--text-topico` | `clamp(1.125rem, …, 1.3rem)` | Jost 450: dados do contato. |
| `--text-corpo` | `1.09rem` | Texto (a Jost tem o olho menor: um pouco maior que o habitual). |

## Hierarquia: o caminho do olho

Uma ação principal: **Agendar avaliação** (WhatsApp). Na abertura e no contato como botão; no computador ela aparece no menu só depois da abertura; no celular, flutuando embaixo, depois da abertura e fora do contato. Nunca duas na mesma tela.

1. **Abertura.** Ela de terninho vinho numa moldura em arco, com a linha do monograma concêntrica; o lema dela como título, quem é e o botão.
2. **Faixa** (clara, areia). Os tratamentos correndo devagar, com a estrela dela.
3. **Tratamentos.** Um cartão grande por serviço (o que é e o que inclui, nas palavras das legendas dela), que se empilham na rolagem.
4. **Resultados** (clara). Casos em sequência, sem abas: clareamento para arrastar, prótese antes e depois e, por fim, "Por trás do clareamento" em zigue-zague.
5. **Coisas que eu acho chique** (areia). As frases dela, cada uma com a foto do slide, num baralho que se arrasta com o dedo.
6. **Por trás do jaleco.** A história em capítulos num caminho curvo; termina nela de jaleco.
7. **Contato.** Foto dela no consultório em arco, título, botão, Instagram, e-mail e cidade.
8. **Rodapé.** O lema em letreiro, monograma, atalhos e registro.

## Movimento

Tokens: `--dur-toque: 100ms`, `--dur-hover: 180ms`, `--dur-entrada: 500ms`, `--dur-cena: 900ms`; curvas `--ease-saida` e `--ease-ida-volta`. Só `transform`, `opacity` e `clip-path`. As entradas ligadas à rolagem são CSS puro (`animation-timeline`); sem suporte, tudo aparece pronto.

| Movimento | Onde | Para quê | Princípio da Disney |
| --- | --- | --- | --- |
| O arco do monograma se desenha (1,4 s, ida e volta) | Cabeçalho | A marca dela se apresenta | Encenação |
| Retrato em arco se descobre de baixo para cima e assenta; a linha concêntrica se desenha e uma estrela percorre o arco | Abertura | Ligar o retrato à marca | Ação secundária; continuidade |
| Títulos de seção sobem palavra por palavra, uma vez | Seções | Conduzir a leitura da frase dela | Tempo; encenação |
| Ícones de traço fino sobem em velocidades diferentes e giram de leve | Bordas das seções claras | Profundidade e o tema dela sem competir com o texto | Ação secundária |
| Faixa dos tratamentos corre a 38 s por volta e para no hover | Depois da abertura | Mostrar tudo o que ela faz antes da rolagem | Ação secundária |
| Cartão de serviço fica preso no topo e encolhe 3,5% enquanto o próximo sobe; a foto se aproxima ao entrar | Tratamentos | Um serviço por vez, com o anterior ainda à vista | Sobreposição de ações; profundidade |
| Cartões chegam dos lados com balanço; a estrela da linha salta e solta faíscas; brilho atravessa as fotos | Passo a passo | Ler as etapas na ordem, com o brilho que combina com ela | Exagero; ação secundária |
| O véu sai da metade "Depois" da prótese | Resultados | Ler o antes primeiro, depois a mudança | Antecipação |
| Título, frase e botão sobem 14 px, 80 ms entre eles | Abertura | Ler em meio segundo | Tempo; entrada e saída suaves |
| A luz passeia uma vez pelo sorriso e para; depois a pessoa arrasta | Antes e depois | Mostrar que dá para arrastar sem escrever instrução | Antecipação |
| A linha central se desenha com a rolagem | Passo a passo do clareamento | Ligar as etapas | Continuidade |
| Estrelas de quatro pontas piscam devagar | Fundo das seções escuras | Elemento dos posts dela, nunca linha solta | Ação secundária |
| Caminho curvo se revela com a rolagem; a estrela de cada capítulo acende ao entrar | História | Contar a trajetória na ordem | Continuidade; arcos |
| Carta segue o dedo e gira levemente; passa de 70 px e voa opaca para o lado do gesto; reaparece no fundo do monte só com um fade | Coisas que eu acho chique | Passar como num app, sem uma carta transparecer na outra | Arcos; continuidade |
| Reflexo atravessa o botão a cada 7 s; botão afunda 2% ao toque | Chamada | Retorno do toque | Comprimir e esticar |

Movimento reduzido: nada entra animado, o arco já aparece desenhado, o baralho não passa sozinho e troca sem deslizar, e o passo a passo aparece pronto, sem faíscas.

## Componentes

- **Monograma** (`Monograma`, contornos em `src/logo.ts`): a logo dela vetorizada do post de boas-vindas do Instagram, de uma cor só. No cabeçalho os dois arcos se desenham por uma máscara e o JG aparece em seguida. Se ela mandar o vetor original, troque os contornos.
- **Cartão de serviço**: título e frase juntos; "o que inclui" num bloco de fundo levemente diferente, itens separados por linha fina; a ação por último. O número do serviço fica num selo no canto da foto, nunca como rótulo acima do título.
- **Chamada flutuante** (celular): curta e centralizada, aparece depois da abertura e some no contato.
- **Pilha de serviços** (`Servicos`): técnica do "Stacking Cards" do 21st.dev (fancycomponents) feita em CSS de rolagem (`view-timeline: --pilha`), sem Motion. O cartão preso precisa caber na tela: em tela baixa a foto achata e abaixo de 620 px de altura vira lista.
- **Comparador** (`Comparador`): `<input type="range">` invisível por cima das fotos, então funciona com dedo, mouse e setas do teclado.
- **Passo a passo** (`PassoAPasso`): quatro cartões do post "Por trás do clareamento" alternando dos dois lados de uma linha central; a linha se desenha na rolagem, o cartão chega do seu lado com balanço, a estrela salta e solta faíscas, e um brilho atravessa cada foto de tempos em tempos.
- **Baralho** (`Chique`): como o "Swipe Deck" do 21st.dev; arrastar para o lado ou usar os botões; passa sozinho a cada 3,2 s na tela (pausa com mouse em cima ou foco do teclado); setas sem caixa e pontos, sem números. As cartas de trás escurecem por uma camada, nunca por transparência.
- **Foto que amplia** (`Foto`): `<dialog>` com Fechar, Esc e toque fora; devolve o foco.
- **Chamada** (`Chamada`): vinho sólido, cantos de 14 px, 56 px de altura, sombra difusa tingida. O ícone do WhatsApp fica num círculo porcelana (o branco do dente); com mouse, o círculo se expande e enche o botão e o texto passa a vinho (como o "Expanding Arrow Button" do 21st.dev). O reflexo atravessa a cada 7 s. Nada de pílula, bisel ou filete dourado (recusado como "cassino").
- **Ícones flutuantes** (`Flutuantes`): dente, gema, estrela, fio dental e arco, em traço fino e opacidade 0,13, nas bordas das seções claras; cada um sobe numa velocidade e gira de leve com a rolagem (`animation-timeline: view()`).

## Não fazer

Rótulo pequeno acima de título; frase de instrução sob o título; dois botões para o mesmo destino na mesma tela; filete entre blocos; texto em degradê; itálico decorativo; rosé em texto pequeno; filtro nas fotos de dente; depoimento, número ou promessa que não esteja em `cliente/conteudo.md`.
