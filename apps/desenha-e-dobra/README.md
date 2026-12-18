# Desenha & Dobra 🎨📄

PWA para crianças aprenderem, passo a passo, a desenhar e a fazer origamis fáceis.

- **Pokémon**: Pikachu, Charmander, Bulbasaur, Squirtle, Jigglypuff e Pokébola.
- **Desenhos fáceis**: gatinho, cachorrinho, coruja e sorvete.
- **Origami**: carinha de cachorro, carinha de gato, copinho e aviãozinho.

## Recursos

- Cada passo mostra em **laranja** o traço novo (com animação) e em cinza o que já foi feito.
- Botão 🔊 lê a instrução em voz alta (bom para quem ainda não lê).
- **Treinar na tela**: o desenho fica clarinho ao fundo para a criança cobrir com o dedo.
- Estrelinhas ⭐ ao terminar cada tutorial (ficam salvas no aparelho).
- Funciona **offline** e pode ser **instalado** na tela inicial do celular ou tablet.
- Sem dependências nem build: HTML, CSS e JavaScript puros.

## Rodar no computador

```bash
cd apps/desenha-e-dobra
python3 -m http.server 8080
```

Abra http://localhost:8080. (O service worker precisa de `localhost` ou HTTPS.)

## Publicar

Qualquer hospedagem estática com HTTPS serve (GitHub Pages, Netlify, Vercel, Cloudflare Pages).
Basta publicar o conteúdo desta pasta. Depois, no celular:

- **Android (Chrome)**: botão "📲 Instalar" no topo, ou menu ⋮ → "Instalar app".
- **iPhone/iPad (Safari)**: Compartilhar → "Adicionar à Tela de Início".

## Imagens geradas com a OpenAI

Os tutoriais de Pokémon, desenhos e origamis são gerados pela API de imagens da OpenAI **uma única vez**,
com o script `scripts/gerar-imagens.mjs`. As imagens ficam salvas em `images/`, e o script monta o `data.js`.
A chave **nunca** vai para o site, só é usada pelo script.

```bash
cd apps/desenha-e-dobra
node scripts/gerar-imagens.mjs --dry                       # mostra os prompts, sem gastar nada
OPENAI_API_KEY=sk-... node scripts/gerar-imagens.mjs --only=pikachu   # testa com um tutorial
OPENAI_API_KEY=sk-... node scripts/gerar-imagens.mjs       # gera o resto (pula o que já existe)
```

- Os roteiros (texto em português e prompt de cada passo) estão em `scripts/roteiros.mjs`.
- Cada passo é uma **edição da imagem anterior**, para o personagem não mudar entre os passos.
- Não gostou de um tutorial? `--force --only=<id>` refaz só ele.
- São 76 imagens no total. Em qualidade `medium` custa poucos dólares; `OPENAI_IMAGE_QUALITY=low` sai mais barato.
- A OpenAI pode recusar personagens com direitos autorais (como Pokémon). Nesse caso, o script avisa,
  pula aquele tutorial e continua com os outros.
- Pokémon é marca da Nintendo/Game Freak/The Pokémon Company: mantenha o app para uso da família, sem publicar abertamente.

## Adicionar um tutorial

Edite `data.js`:

- **Desenho** (`type: 'draw'`): cada passo tem `text` e `add` (elementos SVG novos num `viewBox` 0 0 200 200).
  A camada `color` é a sugestão de cores mostrada no passo final.
- **Origami** (`type: 'origami'`): cada passo tem `text` e `svg` (o diagrama completo), usando as classes
  `pf`/`pb`/`pd` (papel), `fold` (linha de dobra), `arrow` (seta) e `face`/`line` (detalhes).

Ao mudar arquivos, troque a versão de `CACHE` em `sw.js` para os aparelhos baixarem a atualização.
