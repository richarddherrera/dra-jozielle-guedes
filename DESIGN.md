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

Escolhida comparando três pares no texto real a 375 px (Gilda Display, Familjen Grotesk e Wix Madefor Display, todas com Albert Sans).

- **Gilda Display** (`@fontsource/gilda-display`): títulos. É uma serifa de alto contraste como a do monograma e dos posts dela, mas com traço firme o bastante para ler no celular (a Bodoni fina foi recusada em outro projeto por isso). Um peso só, sem itálico decorativo.
- **Albert Sans** (variável): texto, tópicos e botões.

| Token | Tamanho | Uso |
| --- | --- | --- |
| `--text-h1` | `clamp(2.6rem, …, 5.25rem)` | Um por página. |
| `--text-h2` | `clamp(2rem, …, 3.4rem)` | Título de seção. |
| `--text-h3` | `clamp(1.45rem, …, 2rem)` | Tratamento, capítulo da história. |
| `--text-topico` | `clamp(1.125rem, …, 1.3rem)` | Albert Sans 600: legenda do caso, dados do contato. |
| `--text-corpo` | `1.0625rem` | Texto. |

## Hierarquia: o caminho do olho

Uma ação principal: **Agendar avaliação** (WhatsApp). Na abertura e no contato como botão; no computador ela aparece no menu só depois da abertura; no celular, flutuando embaixo, depois da abertura e fora do contato. Nunca duas na mesma tela.

1. **Abertura.** Ela de terninho vinho, com o arco do monograma desenhado em volta; o lema dela como título, uma frase (quem, CRO, onde, o que faz) e o botão.
2. **Um pouco mais de luz.** A prova antes da explicação: o antes e depois do clareamento, que a pessoa arrasta.
3. **Tratamentos** (escura, como os posts). Clareamento em formato de stories (os slides dela), limpeza com o kit, prótese adesiva, tooth gems.
4. **Por trás do jaleco.** A história dela em capítulos, num caminho curvo que se desenha conforme a rolagem.
5. **Coisas que eu acho chique** (escura). As frases dela num baralho que se passa com o dedo.
6. **Contato.** Título, botão, Instagram, e-mail e cidade.
7. **Rodapé.** O lema em letreiro, monograma, atalhos e registro.

## Movimento

Tokens: `--dur-toque: 100ms`, `--dur-hover: 180ms`, `--dur-entrada: 500ms`, `--dur-cena: 900ms`; curvas `--ease-saida` e `--ease-ida-volta`. Só `transform`, `opacity` e `clip-path`. As entradas ligadas à rolagem são CSS puro (`animation-timeline`); sem suporte, tudo aparece pronto.

| Movimento | Onde | Para quê | Princípio da Disney |
| --- | --- | --- | --- |
| O arco do monograma se desenha (1,4 s, ida e volta) | Cabeçalho | A marca dela se apresenta | Encenação |
| Retrato se descobre de baixo para cima e assenta; o arco grande se desenha e uma estrela percorre o arco | Abertura | Ligar o retrato à marca | Ação secundária; continuidade |
| Título, frase e botão sobem 14 px, 80 ms entre eles | Abertura | Ler em meio segundo | Tempo; entrada e saída suaves |
| A luz passeia uma vez pelo sorriso e para; depois a pessoa arrasta | Antes e depois | Mostrar que dá para arrastar sem escrever instrução | Antecipação |
| Barras que enchem em 4,5 s, toque avança, segurar pausa | Stories do clareamento | O formato que o público do Instagram já conhece | Tempo |
| Texto chega do lado dele; foto anda mais devagar que a moldura | Tratamentos | Profundidade e relação texto-foto | Sobreposição de ações |
| Estrelas de quatro pontas piscam devagar | Fundo das seções escuras | Elemento dos posts dela, nunca linha solta | Ação secundária |
| Caminho curvo se revela com a rolagem; a estrela de cada capítulo acende ao entrar | História | Contar a trajetória na ordem | Continuidade; arcos |
| Carta sai para o lado do gesto e volta para o fundo do baralho | Coisas que eu acho chique | Passar como num app | Comprimir e esticar; arcos |
| Reflexo atravessa o botão a cada 7 s; botão afunda 2% ao toque | Chamada | Retorno do toque | Comprimir e esticar |

Movimento reduzido: nada entra animado, o arco já aparece desenhado, os stories não avançam sozinhos e o baralho troca sem deslizar.

## Componentes

- **Monograma** (`Monograma` em `src/App.tsx`): SVG com o arco, o ponto e o J e o G em Gilda Display, sobrepostos como no logo dela. Quando ela mandar o vetor original, troque o SVG.
- **Comparador** (`Luz`): `<input type="range">` invisível por cima das fotos, então funciona com dedo, mouse e setas do teclado.
- **Stories** (`Stories`): as cinco fotos do post "Por trás do clareamento", com as barras do Instagram.
- **Baralho** (`Chique`): arrastar para o lado ou usar os botões; contador `1 / 5`.
- **Foto que amplia** (`Foto`): `<dialog>` com Fechar, Esc e toque fora; devolve o foco.
- **Chamada**: retangular, raio 4 px, vinho com texto porcelana, 52 px de altura (44 no menu). Nada de pílula.

## Não fazer

Rótulo pequeno acima de título; frase de instrução sob o título; dois botões para o mesmo destino na mesma tela; filete entre blocos; texto em degradê; itálico decorativo; rosé em texto pequeno; filtro nas fotos de dente; depoimento, número ou promessa que não esteja em `cliente/conteudo.md`.
