// Roteiros dos tutoriais gerados com IA.
// `text`  = instrução em português que aparece no app (e é lida em voz alta).
// `prompt` = o que pedimos para a OpenAI desenhar naquele passo (em inglês, que funciona melhor).
// O passo 1 é gerado do zero; cada passo seguinte é uma edição da imagem anterior,
// para manter o mesmo personagem, a mesma posição e o mesmo estilo.

export const STYLE_DRAW =
  'Kids "how to draw" tutorial illustration. Pure white background, centered, nothing else on the page: ' +
  'no text, no numbers, no grid, no pencil, no hands. Thick clean black marker outlines, simple shapes. ' +
  'Lines added in THIS step are drawn in bright orange; everything from earlier steps stays black.';

export const STYLE_COLOR =
  'Same drawing, now fully colored with flat bright cartoon colors inside the black outlines, all outlines black. ' +
  'Pure white background, no text.';

export const STYLE_ORIGAMI =
  'Clear origami instruction diagram for children. Square sheet of paper, orange on the front and cream on the back, ' +
  'seen flat from above on a pure white background. Fold lines are blue dashed lines, movement shown with one bold red curved arrow. ' +
  'Flat vector style, thin brown outlines, no text, no numbers, no hands.';

export const CATEGORIES = [
  { id: 'pokemon', name: 'Pokémon', emoji: '⚡', desc: 'Desenhe seus Pokémon favoritos' },
  { id: 'desenhos', name: 'Desenhos fáceis', emoji: '✏️', desc: 'Bichinhos e coisas gostosas de desenhar' },
  { id: 'origami', name: 'Origami', emoji: '📄', desc: 'Dobraduras de papel bem simples' },
];

const draw = (id, cat, title, level, intro, subject, steps) => ({ id, cat, type: 'image', kind: 'draw', title, level, intro, subject, steps });
const fold = (id, title, level, intro, subject, steps) => ({ id, cat: 'origami', type: 'image', kind: 'origami', title, level, intro, subject, steps });

export const TUTORIALS = [
  // ------------------------------------------------------------------ Pokémon
  draw('pikachu', 'pokemon', 'Pikachu', 1, 'Pika pika! Vamos desenhar o Pikachu sentadinho.', 'Pikachu, the Pokémon, cute chibi style, sitting and facing forward', [
    { text: 'Desenhe um oval largo para a cabeça.', prompt: 'Step 1: only the outline of a wide oval for the head, upper part of the page.' },
    { text: 'Faça as duas orelhas compridas e pontudas.', prompt: 'Step 2: add the two long pointy ears on top of the head, with the ear tips outlined.' },
    { text: 'Desenhe os olhos, o narizinho e a boca sorrindo.', prompt: 'Step 3: add the eyes (black with a white shine), tiny nose and smiling mouth.' },
    { text: 'Agora as bochechas redondas.', prompt: 'Step 4: add the round cheeks.' },
    { text: 'Embaixo da cabeça, desenhe o corpo gordinho.', prompt: 'Step 5: add the chubby body below the head.' },
    { text: 'Faça os bracinhos e os pezinhos.', prompt: 'Step 6: add the little arms and feet.' },
    { text: 'Por último, o rabo em forma de raio!', prompt: 'Step 7: add the lightning-bolt-shaped tail behind the body.' },
  ]),
  draw('charmander', 'pokemon', 'Charmander', 2, 'O Charmander tem uma chaminha na ponta do rabo.', 'Charmander, the Pokémon, cute chibi style, standing and facing forward', [
    { text: 'Desenhe a cabeça: um círculo um pouco achatado.', prompt: 'Step 1: only the outline of the round head.' },
    { text: 'Faça os olhos grandes e a boca sorrindo.', prompt: 'Step 2: add the big eyes and the smiling mouth.' },
    { text: 'Desenhe o corpo, como uma gota de cabeça para baixo.', prompt: 'Step 3: add the body below the head and the belly line.' },
    { text: 'Agora os bracinhos e as perninhas.', prompt: 'Step 4: add the little arms and legs.' },
    { text: 'Faça o rabo com a chama na ponta.', prompt: 'Step 5: add the tail with the flame on its tip.' },
  ]),
  draw('bulbasaur', 'pokemon', 'Bulbasaur', 2, 'O Bulbasaur carrega um bulbo de planta nas costas.', 'Bulbasaur, the Pokémon, cute chibi style, standing and facing forward', [
    { text: 'Desenhe a cabeça larga, com as orelhinhas.', prompt: 'Step 1: only the outline of the wide head with its small pointed ears.' },
    { text: 'Faça os olhos e a boca.', prompt: 'Step 2: add the eyes and the mouth.' },
    { text: 'Desenhe o corpo e as quatro patinhas.', prompt: 'Step 3: add the body and the four short legs.' },
    { text: 'Em cima das costas, o bulbo de planta.', prompt: 'Step 4: add the plant bulb on its back.' },
    { text: 'Faça as manchinhas no corpo.', prompt: 'Step 5: add the spots on the body.' },
  ]),
  draw('squirtle', 'pokemon', 'Squirtle', 2, 'O Squirtle é uma tartaruguinha que solta água.', 'Squirtle, the Pokémon, cute chibi style, standing and facing forward', [
    { text: 'Desenhe a cabeça redonda.', prompt: 'Step 1: only the outline of the round head.' },
    { text: 'Faça os olhos e a boca sorrindo.', prompt: 'Step 2: add the eyes and the smiling mouth.' },
    { text: 'Desenhe o corpo com a barriga do casco.', prompt: 'Step 3: add the body with the shell belly plate.' },
    { text: 'Agora os bracinhos e os pezinhos.', prompt: 'Step 4: add the arms and the feet.' },
    { text: 'Faça o rabo enroladinho.', prompt: 'Step 5: add the curly tail.' },
  ]),
  draw('jigglypuff', 'pokemon', 'Jigglypuff', 1, 'A Jigglypuff canta para todo mundo dormir!', 'Jigglypuff, the Pokémon, cute chibi style, facing forward', [
    { text: 'Desenhe um círculo bem redondo.', prompt: 'Step 1: only the outline of the big round body.' },
    { text: 'Faça as orelhas e o topetinho enrolado.', prompt: 'Step 2: add the two ears and the curly tuft of hair on the forehead.' },
    { text: 'Desenhe os olhos grandes.', prompt: 'Step 3: add the big eyes.' },
    { text: 'Faça a boquinha, os bracinhos e os pés.', prompt: 'Step 4: add the small mouth, tiny arms and feet.' },
  ]),
  draw('pokebola', 'pokemon', 'Pokébola', 1, 'Vai, Pokébola! A mais fácil de todas.', 'a Poké Ball', [
    { text: 'Desenhe um círculo grande.', prompt: 'Step 1: only a big circle.' },
    { text: 'Faça uma faixa reta no meio, de um lado ao outro.', prompt: 'Step 2: add the band across the middle.' },
    { text: 'No centro, desenhe o botão: um círculo dentro do outro.', prompt: 'Step 3: add the button in the center, a small circle inside a bigger one.' },
  ]),

  // ------------------------------------------------------------------ Desenhos fáceis
  draw('gato', 'desenhos', 'Gatinho', 1, 'Miau! Um gatinho com poucas formas.', 'a cute cartoon kitten face', [
    { text: 'Desenhe um círculo para a cabeça.', prompt: 'Step 1: only a circle for the head.' },
    { text: 'Faça as duas orelhas em triângulo.', prompt: 'Step 2: add two triangle ears.' },
    { text: 'Desenhe os olhos, o nariz e a boca.', prompt: 'Step 3: add the eyes, the little nose and the mouth.' },
    { text: 'Faça os bigodes dos dois lados.', prompt: 'Step 4: add the whiskers on both sides.' },
  ]),
  draw('cachorro', 'desenhos', 'Cachorrinho', 1, 'Au au! Um cachorrinho de orelhas caídas.', 'a cute cartoon puppy face with floppy ears', [
    { text: 'Desenhe um oval para a cabeça.', prompt: 'Step 1: only an oval for the head.' },
    { text: 'Faça as orelhas caídas dos lados.', prompt: 'Step 2: add floppy ears on both sides.' },
    { text: 'Desenhe os olhos e o focinho.', prompt: 'Step 3: add the eyes and the snout with the nose.' },
    { text: 'Faça a boca e a linguinha.', prompt: 'Step 4: add the mouth and the little tongue.' },
  ]),
  draw('coruja', 'desenhos', 'Coruja', 2, 'Uhu! A coruja fica acordada à noite.', 'a cute cartoon owl', [
    { text: 'Desenhe um ovo grande em pé.', prompt: 'Step 1: only a big egg shape for the body.' },
    { text: 'Faça os olhos grandes e o bico.', prompt: 'Step 2: add the big round eyes and the beak.' },
    { text: 'Desenhe as asas e as peninhas da barriga.', prompt: 'Step 3: add the wings and the belly feathers.' },
    { text: 'Faça os pezinhos e o galho.', prompt: 'Step 4: add the feet and a branch under them.' },
  ]),
  draw('sorvete', 'desenhos', 'Sorvete', 1, 'Hummm! Um sorvete de casquinha.', 'a cute cartoon ice cream cone', [
    { text: 'Desenhe a casquinha em triângulo.', prompt: 'Step 1: only the cone, a triangle pointing down.' },
    { text: 'Faça a bola de sorvete em cima.', prompt: 'Step 2: add the ice cream scoop on top.' },
    { text: 'Desenhe o xadrez da casquinha e a cereja.', prompt: 'Step 3: add the crisscross pattern on the cone and a cherry on top.' },
  ]),

  // ------------------------------------------------------------------ Origami
  fold('origami-cachorro', 'Carinha de Cachorro', 1, 'Você vai precisar de um papel quadrado e uma canetinha.', 'origami dog face', [
    { text: 'Vire o papel como um losango. Dobre a ponta de cima até a ponta de baixo.', prompt: 'Square paper turned like a diamond, horizontal dashed fold line, arrow from the top corner down to the bottom corner.' },
    { text: 'Dobre as pontas dos lados para baixo: são as orelhas!', prompt: 'The result: a triangle pointing down. Dashed fold lines near the left and right corners and arrows folding those corners down to become ears.' },
    { text: 'Dobre a pontinha de baixo um pouco para cima.', prompt: 'Dog head shape with ears folded down; dashed line near the bottom tip and an arrow folding the tip up.' },
    { text: 'Desenhe os olhos e o nariz. Au au!', prompt: 'Finished origami dog face with ears folded down, black eyes and nose drawn on, no arrows, no dashed lines.' },
  ]),
  fold('origami-gato', 'Carinha de Gato', 2, 'Pegue um papel quadrado e uma canetinha.', 'origami cat face', [
    { text: 'Com o papel em losango, dobre a ponta de cima até a de baixo.', prompt: 'Square paper turned like a diamond, horizontal dashed fold line, arrow from the top corner down to the bottom corner.' },
    { text: 'Dobre as pontas dos lados para cima: viram orelhas pontudas.', prompt: 'The result: a triangle pointing down. Two dashed fold lines from the bottom tip, arrows folding the left and right corners upward so they stick up as pointy ears.' },
    { text: 'Dobre a beiradinha de cima para trás.', prompt: 'Cat head shape with two pointy ears; dashed line along the top edge between the ears, arrow showing it folded backwards.' },
    { text: 'Desenhe os olhos, o nariz e os bigodes. Miau!', prompt: 'Finished origami cat face with two pointy ears, eyes, nose and whiskers drawn on, no arrows, no dashed lines.' },
  ]),
  fold('origami-copo', 'Copinho', 2, 'Um copinho de papel de verdade! Use um papel quadrado.', 'origami paper cup', [
    { text: 'Com o papel em losango, dobre a ponta de baixo até a de cima.', prompt: 'Square paper turned like a diamond, horizontal dashed fold line, arrow from the bottom corner up to the top corner.' },
    { text: 'Leve a ponta da direita até o lado esquerdo.', prompt: 'A triangle pointing up; dashed fold line and arrow taking the right corner across to touch the left edge.' },
    { text: 'Agora leve a ponta da esquerda até o lado direito.', prompt: 'The right corner already folded across; dashed fold line and arrow taking the left corner across to the right edge.' },
    { text: 'Dobre a pontinha de cima para baixo, uma para a frente e outra para trás.', prompt: 'Cup shape with a triangular flap on top; dashed line and arrow folding the front flap down.' },
    { text: 'Abra a boquinha do copo. Pronto!', prompt: 'Finished origami paper cup, slightly opened at the top, no arrows, no dashed lines.' },
  ]),
  fold('origami-aviao', 'Aviãozinho', 2, 'O clássico que voa longe! Use uma folha retangular.', 'origami paper airplane', [
    { text: 'Dobre a folha ao meio no comprido e abra de novo.', prompt: 'Rectangular paper standing upright, vertical dashed fold line in the middle, arrow folding one half over and back.' },
    { text: 'Dobre os dois cantinhos de cima até a linha do meio.', prompt: 'Rectangle with the center crease; arrows folding the two top corners down to the center line, making a point.' },
    { text: 'Dobre de novo as beiradas inclinadas até o meio.', prompt: 'Pointed top already folded; arrows folding the slanted edges again to the center line, making a sharper point.' },
    { text: 'Dobre o avião ao meio, para trás.', prompt: 'Sharp pointed shape; arrow folding it in half along the center line.' },
    { text: 'Dobre cada asa para baixo.', prompt: 'Side view of the folded airplane; dashed line and arrow folding the wing down.' },
    { text: 'Abra as asas e pronto! Vuuum!', prompt: 'Finished paper airplane with wings open, seen from slightly above, no arrows, no dashed lines.' },
  ]),
];
