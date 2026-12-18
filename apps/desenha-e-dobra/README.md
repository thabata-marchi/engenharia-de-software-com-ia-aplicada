# Desenha & Dobra 🎨📄

PWA para crianças aprenderem, passo a passo, a desenhar e a fazer origamis fáceis.

- **Monstrinhos**: criaturinhas originais (Bolhudo, Brasinha, Folhinha e Nuvi).
- **Desenhos fáceis**: gatinho, peixinho, coruja e sorvete.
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

## Adicionar um tutorial

Edite `data.js`:

- **Desenho** (`type: 'draw'`): cada passo tem `text` e `add` (elementos SVG novos num `viewBox` 0 0 200 200).
  A camada `color` é a sugestão de cores mostrada no passo final.
- **Origami** (`type: 'origami'`): cada passo tem `text` e `svg` (o diagrama completo), usando as classes
  `pf`/`pb`/`pd` (papel), `fold` (linha de dobra), `arrow` (seta) e `face`/`line` (detalhes).

Ao mudar arquivos, troque a versão de `CACHE` em `sw.js` para os aparelhos baixarem a atualização.
