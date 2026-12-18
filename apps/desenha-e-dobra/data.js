/*
 * Conteúdo dos tutoriais.
 *
 * Desenhos: cada passo traz `add` (traços SVG novos, viewBox 0 0 200 200).
 * Os traços dos passos anteriores aparecem em cinza e os novos em destaque.
 * O passo final "Hora de colorir" usa a camada `color`, desenhada por baixo dos traços.
 * Classes: `f` = preenchido com a cor do traço, `w` = preenchido de branco.
 *
 * Origami: cada passo traz `svg` (o diagrama completo daquele passo).
 * Classes: `pf` papel (frente), `pb` papel (verso), `pd` aba dobrada,
 * `fold` linha de dobra tracejada, `arrow` seta de movimento, `face` detalhe desenhado.
 */

const CATEGORIES = [
  { id: 'monstrinhos', name: 'Monstrinhos', emoji: '👾', desc: 'Criaturinhas fofas para inventar aventuras' },
  { id: 'desenhos', name: 'Desenhos fáceis', emoji: '✏️', desc: 'Bichinhos e coisas gostosas de desenhar' },
  { id: 'origami', name: 'Origami', emoji: '📄', desc: 'Dobraduras de papel bem simples' },
];

const TUTORIALS = [
  // ---------------------------------------------------------------- Monstrinhos
  {
    id: 'bolhudo', cat: 'monstrinhos', type: 'draw', title: 'Bolhudo', level: 1,
    intro: 'O Bolhudo mora no fundo do lago e adora fazer bolhas!',
    steps: [
      { text: 'Desenhe um círculo bem grande. Esse é o corpo do Bolhudo.',
        add: '<circle cx="100" cy="115" r="60"/>' },
      { text: 'Faça duas barbatanas onduladas, uma de cada lado.',
        add: '<path d="M42 100 Q15 85 22 60 Q40 75 48 85"/><path d="M158 100 Q185 85 178 60 Q160 75 152 85"/>' },
      { text: 'Em cima da cabeça, desenhe uma anteninha com uma gotinha na ponta.',
        add: '<path d="M100 55 L100 44"/><path d="M100 18 Q90 32 92 36 A8 8 0 0 0 108 36 Q110 32 100 18Z"/>' },
      { text: 'Agora os olhos: dois ovais pintados, com um pontinho branco de brilho.',
        add: '<ellipse class="f" cx="80" cy="108" rx="8" ry="11"/><ellipse class="f" cx="120" cy="108" rx="8" ry="11"/><circle class="w" cx="83" cy="104" r="3"/><circle class="w" cx="123" cy="104" r="3"/>' },
      { text: 'Desenhe um sorriso e dois pezinhos embaixo.',
        add: '<path d="M85 135 Q100 150 115 135"/><path d="M75 172 Q80 184 92 175"/><path d="M108 175 Q120 184 125 172"/>' },
    ],
    color: '<path fill="#2E86C1" d="M42 100 Q15 85 22 60 Q40 75 48 85Z M158 100 Q185 85 178 60 Q160 75 152 85Z"/><circle fill="#5BC0EB" cx="100" cy="115" r="60"/><path fill="#A9E5FF" d="M100 18 Q90 32 92 36 A8 8 0 0 0 108 36 Q110 32 100 18Z"/>',
  },
  {
    id: 'brasinha', cat: 'monstrinhos', type: 'draw', title: 'Brasinha', level: 2,
    intro: 'A Brasinha é uma chaminha quentinha que espanta o frio.',
    steps: [
      { text: 'Desenhe uma gota de cabeça para cima, bem gordinha embaixo.',
        add: '<path d="M100 30 C80 60 55 80 55 120 A45 45 0 0 0 145 120 C145 80 120 60 100 30Z"/>' },
      { text: 'Faça duas chaminhas pequenas saindo dos lados.',
        add: '<path d="M58 95 Q40 80 48 60 Q55 78 64 82"/><path d="M142 95 Q160 80 152 60 Q145 78 136 82"/>' },
      { text: 'Desenhe os olhos redondos e pintados, com brilho.',
        add: '<circle class="f" cx="82" cy="115" r="8"/><circle class="f" cx="118" cy="115" r="8"/><circle class="w" cx="85" cy="112" r="2.5"/><circle class="w" cx="121" cy="112" r="2.5"/>' },
      { text: 'Faça uma boca aberta e sorridente.',
        add: '<path d="M88 135 Q100 152 112 135Z"/>' },
      { text: 'Por último, os bracinhos e os pezinhos.',
        add: '<path d="M58 130 Q44 136 40 124"/><path d="M142 130 Q156 136 160 124"/><path d="M82 164 L76 176 L90 176"/><path d="M118 164 L124 176 L110 176"/>' },
    ],
    color: '<path fill="#FF7B3A" d="M58 95 Q40 80 48 60 Q55 78 64 82Z M142 95 Q160 80 152 60 Q145 78 136 82Z"/><path fill="#FF7B3A" d="M100 30 C80 60 55 80 55 120 A45 45 0 0 0 145 120 C145 80 120 60 100 30Z"/><path fill="#FFC145" d="M100 75 C88 95 72 108 74 132 A26 26 0 0 0 126 132 C128 108 112 95 100 75Z"/><path fill="#C0392B" d="M88 135 Q100 152 112 135Z"/>',
  },
  {
    id: 'folhinha', cat: 'monstrinhos', type: 'draw', title: 'Folhinha', level: 1,
    intro: 'A Folhinha cresce no jardim e adora tomar sol.',
    steps: [
      { text: 'Desenhe um oval deitado, largo e gordinho.',
        add: '<ellipse cx="100" cy="125" rx="62" ry="50"/>' },
      { text: 'Em cima, faça um caulezinho com duas folhas.',
        add: '<path d="M100 75 Q98 60 102 48"/><path d="M102 48 Q75 25 60 45 Q80 60 102 48Z"/><path d="M102 48 Q130 20 145 40 Q125 58 102 48Z"/>' },
      { text: 'Os olhos são fechadinhos de alegria: duas curvas para cima.',
        add: '<path d="M72 118 Q80 108 88 118"/><path d="M112 118 Q120 108 128 118"/>' },
      { text: 'Desenhe um sorriso pequeno e as bochechas.',
        add: '<path d="M92 135 Q100 142 108 135"/><ellipse cx="66" cy="132" rx="8" ry="5"/><ellipse cx="134" cy="132" rx="8" ry="5"/>' },
      { text: 'Termine com dois pezinhos redondos.',
        add: '<ellipse cx="75" cy="174" rx="14" ry="7"/><ellipse cx="125" cy="174" rx="14" ry="7"/>' },
    ],
    color: '<ellipse fill="#5BB96B" cx="75" cy="174" rx="14" ry="7"/><ellipse fill="#5BB96B" cx="125" cy="174" rx="14" ry="7"/><ellipse fill="#7BD389" cx="100" cy="125" rx="62" ry="50"/><path fill="#2FA84F" d="M102 48 Q75 25 60 45 Q80 60 102 48Z M102 48 Q130 20 145 40 Q125 58 102 48Z"/><ellipse fill="#FF9FB2" cx="66" cy="132" rx="8" ry="5"/><ellipse fill="#FF9FB2" cx="134" cy="132" rx="8" ry="5"/>',
  },
  {
    id: 'nuvi', cat: 'monstrinhos', type: 'draw', title: 'Nuvi', level: 2,
    intro: 'O Nuvi é uma nuvenzinha que solta raios de brincadeira.',
    steps: [
      { text: 'Desenhe uma nuvem: várias bolinhas juntas, com a parte de baixo reta.',
        add: '<path d="M50 140 A28 28 0 0 1 55 85 A35 35 0 0 1 115 65 A32 32 0 0 1 160 95 A25 25 0 0 1 150 140Z"/>' },
      { text: 'Faça dois olhinhos de bolinha pintada.',
        add: '<circle class="f" cx="85" cy="108" r="6"/><circle class="f" cx="125" cy="108" r="6"/>' },
      { text: 'Desenhe um sorriso e as bochechas.',
        add: '<path d="M95 120 Q105 131 115 120"/><ellipse cx="72" cy="122" rx="7" ry="4"/><ellipse cx="138" cy="122" rx="7" ry="4"/>' },
      { text: 'Embaixo da nuvem, desenhe um raio em zigue-zague.',
        add: '<path d="M100 145 L86 168 L98 168 L88 192 L114 162 L102 162 L110 145Z"/>' },
    ],
    color: '<path fill="#FFD23F" d="M100 145 L86 168 L98 168 L88 192 L114 162 L102 162 L110 145Z"/><path fill="#E3EEFF" d="M50 140 A28 28 0 0 1 55 85 A35 35 0 0 1 115 65 A32 32 0 0 1 160 95 A25 25 0 0 1 150 140Z"/><ellipse fill="#FFB3C7" cx="72" cy="122" rx="7" ry="4"/><ellipse fill="#FFB3C7" cx="138" cy="122" rx="7" ry="4"/>',
  },

  // ---------------------------------------------------------------- Desenhos fáceis
  {
    id: 'gato', cat: 'desenhos', type: 'draw', title: 'Gatinho', level: 1,
    intro: 'Miau! Vamos desenhar um gatinho com poucas formas.',
    steps: [
      { text: 'Desenhe um círculo para a cabeça.',
        add: '<circle cx="100" cy="110" r="55"/>' },
      { text: 'Faça duas orelhas em triângulo, em cima.',
        add: '<path d="M58 76 L60 30 L92 57"/><path d="M142 76 L140 30 L108 57"/>' },
      { text: 'Desenhe os olhos: dois ovais em pé, pintados.',
        add: '<ellipse class="f" cx="80" cy="105" rx="6" ry="9"/><ellipse class="f" cx="120" cy="105" rx="6" ry="9"/>' },
      { text: 'Um narizinho de triângulo e a boca em forma de "w".',
        add: '<path class="f" d="M94 122 L106 122 L100 129Z"/><path d="M100 129 Q93 139 86 132"/><path d="M100 129 Q107 139 114 132"/>' },
      { text: 'Faça os bigodes: três risquinhos de cada lado... ou dois!',
        add: '<path d="M70 125 L38 118"/><path d="M70 132 L38 136"/><path d="M130 125 L162 118"/><path d="M130 132 L162 136"/>' },
    ],
    color: '<path fill="#FFA94D" d="M58 76 L60 30 L92 57Z M142 76 L140 30 L108 57Z"/><circle fill="#FFA94D" cx="100" cy="110" r="55"/><path fill="#FF8FA3" d="M94 122 L106 122 L100 129Z"/>',
  },
  {
    id: 'peixe', cat: 'desenhos', type: 'draw', title: 'Peixinho', level: 1,
    intro: 'Glub, glub! Um peixinho bem colorido.',
    steps: [
      { text: 'Desenhe um oval deitado: é o corpo.',
        add: '<ellipse cx="90" cy="100" rx="55" ry="35"/>' },
      { text: 'Faça o rabo como um triângulo atrás do corpo.',
        add: '<path d="M144 100 L182 68 L174 100 L182 132Z"/>' },
      { text: 'Desenhe o olho e uma boquinha.',
        add: '<circle class="f" cx="60" cy="92" r="6"/><path d="M37 106 Q44 112 50 106"/>' },
      { text: 'Faça duas curvas no corpo para as listras.',
        add: '<path d="M95 66 Q110 100 95 134"/><path d="M115 70 Q128 100 115 130"/>' },
      { text: 'Desenhe bolhinhas saindo da boca.',
        add: '<circle cx="30" cy="70" r="6"/><circle cx="22" cy="50" r="4"/><circle cx="34" cy="34" r="3"/>' },
    ],
    color: '<path fill="#FDE74C" d="M144 100 L182 68 L174 100 L182 132Z"/><ellipse fill="#5BC0EB" cx="90" cy="100" rx="55" ry="35"/><path fill="#FF9F1C" d="M95 66 Q110 100 95 134 L106 132 Q120 100 106 67Z"/><circle fill="#D7F3FF" cx="30" cy="70" r="6"/><circle fill="#D7F3FF" cx="22" cy="50" r="4"/><circle fill="#D7F3FF" cx="34" cy="34" r="3"/>',
  },
  {
    id: 'coruja', cat: 'desenhos', type: 'draw', title: 'Coruja', level: 2,
    intro: 'Uhu! A coruja fica acordada à noite.',
    steps: [
      { text: 'Desenhe um ovo grande em pé: é o corpo.',
        add: '<ellipse cx="100" cy="110" rx="55" ry="65"/>' },
      { text: 'Faça duas pontinhas em cima, como orelhas de pena.',
        add: '<path d="M58 70 L60 38 L82 52"/><path d="M142 70 L140 38 L118 52"/>' },
      { text: 'Os olhos são dois círculos grandes, com bolinhas pintadas dentro.',
        add: '<circle cx="80" cy="90" r="18"/><circle cx="120" cy="90" r="18"/><circle class="f" cx="82" cy="92" r="7"/><circle class="f" cx="118" cy="92" r="7"/>' },
      { text: 'Desenhe o bico: um triângulo pequeno de ponta para baixo.',
        add: '<path d="M94 106 L106 106 L100 118Z"/>' },
      { text: 'Faça as asas nos lados e as peninhas da barriga.',
        add: '<path d="M47 105 Q58 140 75 162"/><path d="M153 105 Q142 140 125 162"/><path d="M84 136 Q90 142 96 136"/><path d="M104 136 Q110 142 116 136"/><path d="M94 152 Q100 158 106 152"/>' },
      { text: 'Termine com os pezinhos de três dedos.',
        add: '<path d="M84 172 L80 182 M89 174 L89 184 M94 172 L98 182"/><path d="M106 172 L102 182 M111 174 L111 184 M116 172 L120 182"/>' },
    ],
    color: '<path fill="#A47148" d="M58 70 L60 38 L82 52Z M142 70 L140 38 L118 52Z"/><ellipse fill="#A47148" cx="100" cy="110" rx="55" ry="65"/><ellipse fill="#E6C9A8" cx="100" cy="145" rx="32" ry="26"/><circle fill="#FFFFFF" cx="80" cy="90" r="18"/><circle fill="#FFFFFF" cx="120" cy="90" r="18"/><path fill="#FFB627" d="M94 106 L106 106 L100 118Z"/>',
  },
  {
    id: 'sorvete', cat: 'desenhos', type: 'draw', title: 'Sorvete', level: 1,
    intro: 'Hummm! Um sorvete de casquinha com cereja.',
    steps: [
      { text: 'Desenhe a casquinha: um triângulo de ponta para baixo, sem a linha de cima.',
        add: '<path d="M70 100 L100 180 L130 100"/>' },
      { text: 'Faça a bola de sorvete por cima, com a borda ondulada.',
        add: '<path d="M66 100 Q58 50 100 48 Q142 50 134 100 Q125 110 116 100 Q108 110 100 100 Q92 110 84 100 Q75 110 66 100Z"/>' },
      { text: 'Desenhe linhas cruzadas na casquinha, como um xadrez.',
        add: '<path d="M74 110 L111 150"/><path d="M83 135 L104 170"/><path d="M126 110 L89 150"/><path d="M117 135 L96 170"/>' },
      { text: 'Coloque uma cereja em cima, com o cabinho.',
        add: '<circle cx="100" cy="40" r="9"/><path d="M100 31 Q104 20 112 16"/>' },
      { text: 'Desenhe granulados: risquinhos espalhados.',
        add: '<path d="M84 70 l6 -3"/><path d="M110 64 l5 4"/><path d="M96 84 l-4 4"/><path d="M118 82 l6 0"/><path d="M78 86 l3 5"/>' },
    ],
    color: '<path fill="#E0A458" d="M70 100 L100 180 L130 100Z"/><path fill="#FF8FB1" d="M66 100 Q58 50 100 48 Q142 50 134 100 Q125 110 116 100 Q108 110 100 100 Q92 110 84 100 Q75 110 66 100Z"/><circle fill="#E63946" cx="100" cy="40" r="9"/>',
  },

  // ---------------------------------------------------------------- Origami
  {
    id: 'cachorro', cat: 'origami', type: 'origami', title: 'Carinha de Cachorro', level: 1,
    intro: 'Você vai precisar de um papel quadrado (pode ser 15 x 15 cm) e uma canetinha.',
    steps: [
      { text: 'Vire o papel como um losango. Dobre a ponta de cima até a ponta de baixo.',
        svg: '<path class="pb" d="M100 20 L180 100 L100 180 L20 100Z"/><path class="fold" d="M20 100 L180 100"/><path class="arrow" d="M106 30 C150 60 150 140 106 168"/>' },
      { text: 'Agora você tem um triângulo. Dobre as pontas dos lados para baixo: são as orelhas!',
        svg: '<path class="pf" d="M20 70 L180 70 L100 150Z"/><path class="fold" d="M80 70 L35 85"/><path class="fold" d="M120 70 L165 85"/><path class="arrow" d="M22 64 C0 80 10 100 30 104"/><path class="arrow" d="M178 64 C200 80 190 100 170 104"/>' },
      { text: 'Dobre a pontinha de baixo um pouquinho para cima. Vai virar o focinho.',
        svg: '<path class="pf" d="M80 70 L120 70 L165 85 L100 150 L35 85Z"/><path class="pd" d="M80 70 L35 85 L32 106Z"/><path class="pd" d="M120 70 L165 85 L168 106Z"/><path class="fold" d="M85 135 L115 135"/><path class="arrow" d="M108 150 C130 145 128 125 106 121"/>' },
      { text: 'Desenhe os olhos e o nariz. Au au! Seu cachorrinho está pronto.',
        svg: '<path class="pf" d="M80 70 L120 70 L165 85 L115 135 L85 135 L35 85Z"/><path class="pd" d="M80 70 L35 85 L32 106Z"/><path class="pd" d="M120 70 L165 85 L168 106Z"/><path class="pd" d="M85 135 L115 135 L100 120Z"/><circle class="face" cx="82" cy="95" r="5"/><circle class="face" cx="118" cy="95" r="5"/><ellipse class="face" cx="100" cy="124" rx="7" ry="5"/>' },
    ],
  },
  {
    id: 'gato-origami', cat: 'origami', type: 'origami', title: 'Carinha de Gato', level: 2,
    intro: 'Pegue um papel quadrado e uma canetinha. As orelhas sobem de um jeito mágico!',
    steps: [
      { text: 'Com o papel em losango, dobre a ponta de cima até a ponta de baixo.',
        svg: '<path class="pb" d="M100 20 L180 100 L100 180 L20 100Z"/><path class="fold" d="M20 100 L180 100"/><path class="arrow" d="M106 30 C150 60 150 140 106 168"/>' },
      { text: 'Dobre as pontas dos lados para cima, seguindo as linhas tracejadas. Elas viram orelhas pontudas.',
        svg: '<path class="pf" d="M20 60 L180 60 L100 140Z"/><path class="fold" d="M100 140 L50 60"/><path class="fold" d="M100 140 L150 60"/><path class="arrow" d="M24 54 C30 25 45 20 58 30"/><path class="arrow" d="M176 54 C170 25 155 20 142 30"/>' },
      { text: 'Muito bem! Agora vire o papel do outro lado.',
        svg: '<path class="pf" d="M50 60 L150 60 L100 140Z"/><path class="pd" d="M50 60 L63 33 L100 140Z"/><path class="pd" d="M150 60 L137 33 L100 140Z"/><path class="arrow" d="M60 175 C80 190 120 190 140 175"/><path class="arrow" d="M140 160 C120 145 80 145 62 158"/>' },
      { text: 'Desenhe os olhos, o nariz e os bigodes. Miau!',
        svg: '<path class="pf" d="M100 140 L50 60 L63 33 L72 60 L128 60 L137 33 L150 60Z"/><ellipse class="face" cx="84" cy="80" rx="4" ry="6"/><ellipse class="face" cx="116" cy="80" rx="4" ry="6"/><path class="face" d="M95 96 L105 96 L100 102Z"/><path class="line" d="M88 98 L64 92 M88 103 L64 106 M112 98 L136 92 M112 103 L136 106"/>' },
    ],
  },
  {
    id: 'copo', cat: 'origami', type: 'origami', title: 'Copinho', level: 2,
    intro: 'Um copinho de papel de verdade! Use um papel quadrado.',
    steps: [
      { text: 'Com o papel em losango, dobre a ponta de baixo até a ponta de cima.',
        svg: '<path class="pb" d="M100 20 L180 100 L100 180 L20 100Z"/><path class="fold" d="M20 100 L180 100"/><path class="arrow" d="M94 170 C50 140 50 60 94 32"/>' },
      { text: 'Leve a ponta da direita até o lado esquerdo. A beirada de cima fica retinha.',
        svg: '<path class="pf" d="M20 150 L180 150 L100 70Z"/><path class="fold" d="M113.8 150 L133.1 103.1"/><path class="arrow" d="M176 156 C140 190 70 160 68 110"/>' },
      { text: 'Agora leve a ponta da esquerda até o lado direito.',
        svg: '<path class="pf" d="M20 150 L180 150 L100 70Z"/><path class="pd" d="M113.8 150 L133.1 103.1 L66.9 103.1Z"/><path class="fold" d="M86.2 150 L66.9 103.1"/><path class="arrow" d="M24 156 C60 190 130 160 132 110"/>' },
      { text: 'Dobre a pontinha de cima da frente para baixo. A de trás, dobre para trás.',
        svg: '<g transform="translate(100 112) scale(1.6) translate(-100 -110)"><path class="pf" d="M100 70 L66.9 103.1 L86.2 150 L113.8 150 L133.1 103.1Z"/><path class="pd" d="M113.8 150 L133.1 103.1 L66.9 103.1Z"/><path class="pd" d="M86.2 150 L66.9 103.1 L133.1 103.1Z"/><path class="fold" d="M66.9 103.1 L133.1 103.1"/><path class="arrow" d="M106 74 C130 85 128 115 106 128"/></g>' },
      { text: 'Abra a boquinha do copo. Pronto! Que tal guardar lápis ou balinhas nele?',
        svg: '<g transform="translate(100 112) scale(2) translate(-100 -126)"><path class="pf" d="M66.9 103.1 L133.1 103.1 L113.8 150 L86.2 150Z"/><path class="pd" d="M66.9 103.1 L133.1 103.1 L100 136.2Z"/></g>' },
    ],
  },
  {
    id: 'aviao', cat: 'origami', type: 'origami', title: 'Aviãozinho', level: 2,
    intro: 'O clássico que voa longe! Use uma folha retangular (como papel sulfite).',
    steps: [
      { text: 'Dobre a folha ao meio no comprido, marque bem e abra de novo.',
        svg: '<path class="pb" d="M60 10 L140 10 L140 190 L60 190Z"/><path class="fold" d="M100 10 L100 190"/><path class="arrow" d="M64 60 C80 40 120 40 136 60"/>' },
      { text: 'Dobre os dois cantinhos de cima até a linha do meio.',
        svg: '<path class="pb" d="M60 10 L140 10 L140 190 L60 190Z"/><path class="fold" d="M100 10 L100 190"/><path class="fold" d="M100 10 L60 50"/><path class="fold" d="M100 10 L140 50"/><path class="arrow" d="M58 14 C45 40 70 50 92 40"/><path class="arrow" d="M142 14 C155 40 130 50 108 40"/>' },
      { text: 'Dobre de novo as beiradas inclinadas até a linha do meio.',
        svg: '<path class="pb" d="M60 190 L60 50 L100 10 L140 50 L140 190Z"/><path class="pd" d="M60 50 L100 10 L100 50Z"/><path class="pd" d="M140 50 L100 10 L100 50Z"/><path class="fold" d="M100 10 L60 106.6"/><path class="fold" d="M100 10 L140 106.6"/><path class="arrow" d="M56 60 C40 100 70 110 92 90"/><path class="arrow" d="M144 60 C160 100 130 110 108 90"/>' },
      { text: 'Dobre o avião ao meio, para trás, pela linha do centro.',
        svg: '<path class="pb" d="M100 10 L60 106.6 L60 190 L140 190 L140 106.6Z"/><path class="pd" d="M100 10 L60 106.6 L100 106.6Z"/><path class="pd" d="M100 10 L140 106.6 L100 106.6Z"/><path class="fold" d="M100 10 L100 190"/><path class="arrow" d="M136 150 C170 170 170 120 140 130"/>' },
      { text: 'Dobre cada asa para baixo, até a beirada de baixo do avião.',
        svg: '<path class="pb" d="M15 110 L185 110 L185 150 L110 150Z"/><path class="fold" d="M18 112 L185 128"/><path class="arrow" d="M150 104 C175 90 190 120 170 140"/>' },
      { text: 'Abra as asas e pronto! Segure embaixo e jogue com cuidado. Vuuum!',
        svg: '<path class="pf" d="M100 12 L22 170 L100 150Z"/><path class="pd" d="M100 12 L178 170 L100 150Z"/><path class="line" d="M100 12 L100 182"/>' },
    ],
  },
];
