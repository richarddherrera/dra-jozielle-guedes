#!/bin/zsh
# Fotos da Dra. Jozielle Guedes tiradas do Instagram dela (@dra.jozielleguedes): só recorte, tamanhos para a web e
# WebP q 85 sem metadados. Nada de filtro, pele ou cor (o antes e depois do clareamento precisa ficar fiel).
# Uso: zsh scripts/fotos.sh   (lê cliente/fotos/instagram/*, grava public/jozielle/*)
set -euo pipefail
cd "${0:A:h}/.."
src=cliente/fotos/instagram out=public/jozielle tmp=$(mktemp -d)
mkdir -p "$out"
trap 'rm -rf "$tmp"' EXIT

# $1 original, $2 nome de saída, $3 recorte do ffmpeg ("null" = nenhum), $4... larguras (nunca amplia)
gera() {
  local f=$1 name=$2 vf=$3; shift 3
  for w in "$@"; do
    ffmpeg -loglevel error -y -i "$src/$f.jpg" -vf "$vf,scale='min($w,iw)':-2" "$tmp/$name-$w.png"
    cwebp -quiet -q "${Q:-85}" -m 6 -sharp_yuv -metadata none "$tmp/$name-$w.png" -o "$out/$name-$w.webp"
  done
  echo "ok  $name"
}

# abertura: ela de terninho vinho no consultório (capa do reel DgNwGBSv-SA), sem o teto
# q 80: é a primeira imagem da página e não é foto de dente; cada KB atrasa a abertura
Q=80 gera DgNwGBSv-SA-1 retrato "crop=1215:1860:0:300" 800 1200
# clareamento (post DgStorIIIC9): o mesmo sorriso no tom inicial (metade de cima) e no tom final (metade de baixo),
# recortados na mesma altura dos dentes e sem os textos do post
gera DgStorIIIC9-2 caso-antes "crop=950:372:45:134" 950
gera DgStorIIIC9-2 caso-depois "crop=950:372:45:767" 950
# prótese adesiva (post DfAdZMGA1oc): antes e depois de perfil, na versão de 1088 px do embed (instagram-hd)
src=cliente/fotos/instagram-hd
gera DfAdZMGA1oc-1 protese "crop=1088:720:0:624" 760 1088
gera DfAdZMGA1oc-1 protese-depois "crop=548:720:540:624" 548
src=cliente/fotos/instagram
# "Por trás do clareamento" (post DeRfZ2UkZEF): os slides dela, com o texto dela
for n in 1 2 3 4 5; do gera DeRfZ2UkZEF-$n clareamento-$n null 540 1080; done
# a história dela (post DZVR7awFDFE): só as fotos em que ela aparece sozinha
gera DZVR7awFDFE-3 historia-pizzaria "crop=371:552:590:1292" 371
gera DZVR7awFDFE-4 historia-auxiliar "crop=603:500:720:574" 603
gera DZVR7awFDFE-5 historia-2022 "crop=422:569:48:388" 422
gera DZVR7awFDFE-5 historia-2026 "crop=414:598:944:1215" 414
# "Coisas que eu acho chique" (post DfmY2WCoJe4): as fotos de cima dos slides, sem o texto
gera DfmY2WCoJe4-2 chique-sorriso "crop=1080:525:0:0" 800
gera DfmY2WCoJe4-4 chique-fio "crop=1080:700:0:0" 800 1080
gera DfmY2WCoJe4-3 chique-valo "crop=1080:700:0:0" 800
gera DfmY2WCoJe4-6 chique-natural "crop=1080:740:0:700" 800
# tooth gems: o sorriso com o brilho no dente, do slide "uma boa higiene bucal" (DfmY2WCoJe4-5)
gera DfmY2WCoJe4-5 gem "crop=1080:640:0:800" 800 1080
# clareamento: moldeira com o logo dela e os materiais (slide 4 do DeRfZ2UkZEF), sem o texto de cima
gera DeRfZ2UkZEF-4 clareamento-materiais "crop=1080:1000:0:300" 800 1080
# história: "Prazer" (ela sentada, em preto e branco) sem o nome escrito; e o jaleco com o nome bordado
gera DZVR7awFDFE-1 historia-prazer "crop=774:980:640:60" 774
gera DZVR7awFDFE-6 historia-jaleco "crop=889:1100:261:780" 889
# consultório (reel DfXDHOjgbMn)
gera DfXDHOjgbMn-1 consultorio "crop=1215:1700:0:300" 720

# prévia do link (WhatsApp, redes): 1200×630 em JPEG, o retrato à direita sobre o creme do site
ffmpeg -loglevel error -y -f lavfi -i "color=c=0xf7ede3:s=1200x630" -i $src/DgNwGBSv-SA-1.jpg \
  -filter_complex "[1]crop=1215:1500:0:300,scale=-2:630[r];[0][r]overlay=W-w-60:0,format=yuvj420p" -frames:v 1 -q:v 3 public/previa.jpg
echo "ok  previa"
