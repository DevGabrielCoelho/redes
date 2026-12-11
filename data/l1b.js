window.BANCO = window.BANCO || { topicos: [], questoes: [] };
BANCO.topicos.push(
{
  id: "cobre",
  lista: "L1",
  ordem: 3,
  titulo: "Transmissão e meios de cobre",
  resumo: "Modos de transmissão (simplex, half-duplex, full-duplex), cabo coaxial e Ethernet 10Base5/10Base2, terminadores, par trançado, RJ-45, pinagens T568A/T568B e tipos de cabo.",
  aula: [
    { titulo: "Mapa do tópico", html: `<p>A <b>camada física</b> transforma bits em sinais e os leva por um meio. Aqui o meio é o <b>cobre</b>.</p><ul><li><b>Sentido do fluxo</b>: simplex, half-duplex e full-duplex.</li><li><b>Cabo coaxial</b>: impedância, balanceamento, 10Base5, 10Base2 e terminadores.</li><li><b>Par trançado</b>: UTP, STP, FTP e categorias.</li><li><b>Conector RJ-45</b> e as pinagens T568A e T568B.</li><li><b>Tipos de cabo</b>: direto, cruzado e console.</li></ul>` },
    { titulo: "Quem fala, em que sentido e quando", html: `<table><thead><tr><th>Modo</th><th>Sentido</th><th>Analogia</th></tr></thead><tbody><tr><td>Simplex</td><td>Só um, sempre o mesmo</td><td>Rua de mão única; TV aberta</td></tr><tr><td>Half-duplex</td><td>Os dois, um de cada vez</td><td>Ponte estreita de uma pista; walkie-talkie</td></tr><tr><td>Full-duplex</td><td>Os dois ao mesmo tempo</td><td>Avenida de mão dupla; telefone</td></tr></tbody></table><p>No walkie-talkie você aperta o botão para falar e solta para ouvir. O canal serve aos dois lados, mas nunca ao mesmo tempo: por isso se diz "câmbio" ao terminar.</p>` },
    { titulo: "Cabo coaxial por dentro", html: `<div class="diagrama"><pre>capa | malha | isolante | NÚCLEO | isolante | malha | capa
             sinal no núcleo, malha no terra</pre></div><p>A <b>malha</b> metálica envolve o núcleo e funciona como blindagem contra ruído. Há dois tipos de impedância: <b>50 Ω</b> para transmissão digital (Ethernet) e <b>75 Ω</b> para analógica (TV a cabo).</p><p>Os dois condutores não são simétricos: um leva o sinal, o outro é a referência de terra. Por isso o coaxial é <b>desbalanceado</b>. O par trançado, com dois fios iguais e sinais opostos, é <b>balanceado</b>.</p>` },
    { titulo: "Ethernet sobre coaxial", html: `<p>Leia o nome: <b>10</b> Mbps, <b>Base</b>band, e o número final lembra o segmento (5 = 500 m; 2 ≈ 200 m, na prática 185 m).</p><table><thead><tr><th></th><th>10Base5</th><th>10Base2</th></tr></thead><tbody><tr><td>Apelido</td><td>Ethernet grosso</td><td>Ethernet fino</td></tr><tr><td>Segmento</td><td>500 m</td><td>185 m</td></tr><tr><td>Nós</td><td>100</td><td>30</td></tr><tr><td>Ligação</td><td>Vampiro + transceptor + AUI</td><td>BNC em T</td></tr></tbody></table><p>Os dois são <b>barramento</b>: um cabo único com estações penduradas. As pontas precisam de <b>terminadores</b>, como uma esponja no fim da piscina que impede a onda de voltar.</p>` },
    { titulo: "Par trançado e RJ-45", html: `<p>Trançar os fios faz o ruído induzido aparecer igual nos dois condutores do par e se cancelar, reduzindo a <b>diafonia</b> (crosstalk).</p><ul><li><b>UTP</b>: sem blindagem, barato, padrão das LANs.</li><li><b>STP</b>: cada par com sua blindagem.</li><li><b>FTP/ScTP</b>: uma folha metálica em volta de todos os pares.</li></ul><p>Categorias sobem com a frequência: Cat 3 (16 MHz), Cat 5 e 5e (100 MHz), Cat 6 (250 MHz), Cat 6a (500 MHz), Cat 7 (600 MHz). Nas pontas vai o <b>RJ-45</b>, de 8 pinos: 4 pares × 2 fios.</p>` },
    { titulo: "T568A, T568B e os três cabos", html: `<p>A norma TIA/EIA-568 define duas ordens de cores no RJ-45. <b>T568A</b> e <b>T568B</b> só trocam de lugar os pares <b>laranja</b> e <b>verde</b>.</p><ul><li>Mesmo padrão nas duas pontas: cabo <b>direto</b>.</li><li>Um padrão em cada ponta: cabo <b>cruzado</b>.</li><li>Ordem toda invertida (1↔8): cabo <b>console</b>, para configurar equipamento.</li></ul><p>Analogia: dois telefones encostados boca com boca não se ouvem. O cruzado liga a boca (transmissão) de um ao ouvido (recepção) do outro.</p>` }
  ],
  revisao: [
    "Walkie-talkie (push-to-talk) é <b>half-duplex</b>: os dois falam, mas um de cada vez.",
    "Coaxial: <b>50 Ω</b> na Ethernet (digital), <b>75 Ω</b> na TV a cabo (analógica); é <b>desbalanceado</b>, blindado pela malha.",
    "<b>10Base5</b>: coaxial grosso, 500 m, 100 nós, conector vampiro + transceptor + AUI. <b>10Base2</b>: RG-58, 185 m, 30 nós, BNC em T.",
    "Sem o <b>terminador de 50 Ω</b>, o sinal <b>reflete</b> na ponta e derruba o barramento inteiro.",
    "T568A × T568B trocam <b>laranja e verde</b>. Mesmo padrão = <b>direto</b> (dispositivos diferentes); padrões trocados = <b>cruzado</b> (iguais); <b>console</b> = configuração."
  ]
},
{
  id: "fibra",
  lista: "L1",
  ordem: 4,
  titulo: "Fibra óptica e wireless",
  resumo: "Princípio da fibra (reflexão interna total), janelas de comprimento de onda, fontes de luz, monomodo × multimodo, dispersão, DWDM e faixas de frequência do wireless.",
  aula: [
    { titulo: "Mapa do tópico", html: `<p>Dois meios sem fio de cobre:</p><ul><li><b>Fibra óptica</b>: o bit vira pulso de luz. Veja como a luz fica presa no vidro, quais comprimentos de onda e fontes se usam, monomodo × multimodo, dispersão e DWDM.</li><li><b>Wireless</b>: o bit vira onda eletromagnética no ar. Veja as faixas do espectro e as bandas ISM.</li></ul><p>Todo enlace óptico tem três peças: <b>fonte de luz</b>, <b>fibra</b> e <b>detector</b>.</p>` },
    { titulo: "Por que a luz não escapa", html: `<p>Luz indo de um meio de índice de refração maior para um menor se desvia. Acima do <b>ângulo crítico</b>, ela não sai: é <b>totalmente refletida</b>.</p><div class="diagrama"><pre>casca    (índice menor)
=====================================
 \\      /\\      /\\      /\\      /
  \\    /  \\    /  \\    /  \\    /    núcleo (índice maior)
   \\  /    \\  /    \\  /    \\  /     luz --->
    \\/      \\/      \\/      \\/
=====================================
casca    (índice menor)</pre></div><p>Analogia: de dentro da piscina, olhando de lado, a superfície da água vira espelho.</p>` },
    { titulo: "Janelas e fontes de luz", html: `<p>As fibras usam três janelas de baixa atenuação: <b>850</b>, <b>1300</b> e <b>1550 nm</b>. O olho enxerga de ≈400 a 700 nm, então todas estão no <b>infravermelho</b>.</p><p>Fontes: o <b>LED</b> é uma lanterna, com luz espalhada em vários ângulos e cores próximas, barato e lento. O <b>laser</b> é um ponteiro, com feixe estreito e cor quase pura, rápido e caro. Por isso o LED combina com fibra multimodo e distância curta, e o laser com monomodo e distância longa. Na chegada, um <b>fotodiodo</b> transforma luz em corrente.</p>` },
    { titulo: "Monomodo, multimodo e dispersão", html: `<table><thead><tr><th></th><th>Multimodo</th><th>Monomodo</th></tr></thead><tbody><tr><td>Núcleo</td><td>50 ou 62,5 µm</td><td>8 a 10 µm</td></tr><tr><td>Caminhos da luz</td><td>Vários (modos)</td><td>Um só</td></tr><tr><td>Fonte</td><td>LED</td><td>Laser</td></tr><tr><td>Alcance</td><td>Curto</td><td>Dezenas de km</td></tr></tbody></table><p>A <b>dispersão</b> alarga o pulso. Na multimodo, raios por caminhos diferentes chegam em tempos diferentes; em qualquer fibra, cores diferentes viajam a velocidades diferentes. Como corredores que largam juntos e chegam espalhados.</p>` },
    { titulo: "DWDM: um arco-íris na fibra", html: `<p><b>WDM</b> é a FDM feita com luz: cada canal usa um <b>comprimento de onda (λ)</b> diferente, e todos dividem a mesma fibra.</p><p>Na entrada, um multiplexador óptico junta as cores, como um prisma ao contrário. Na saída, outro prisma as separa. O <b>D</b> de <b>DWDM</b> é "denso": canais bem colados (≈0,8 nm), dezenas por fibra, na janela de 1550 nm. O primo de canais espaçados (20 nm) é o <b>CWDM</b>.</p><p>Analogia: várias lanternas coloridas no mesmo túnel, cada uma piscando sua própria mensagem.</p>` },
    { titulo: "Wireless: o espectro", html: `<p>Em ordem crescente de frequência:</p><ul><li><b>Rádio</b>: omnidirecional, atravessa paredes, vai longe.</li><li><b>Micro-ondas</b>: acima de ~100 MHz anda em linha reta; antenas alinhadas.</li><li><b>Infravermelho</b>: curto alcance, para na parede (controle remoto).</li><li><b>Luz visível</b>: laser entre prédios.</li></ul><p>As bandas <b>ISM</b> (industrial, científica e médica) dispensam licença: <b>900 MHz</b>, <b>2,4 GHz</b> e <b>5,8 GHz</b>. Por isso Wi-Fi, Bluetooth e telefone sem fio moram ali.</p>` }
  ],
  revisao: [
    "Fibra funciona por <b>reflexão interna total</b>: núcleo com índice de refração <b>maior</b> que o da casca.",
    "Janelas: <b>850, 1300 (1310) e 1550 nm</b>, todas no <b>infravermelho</b>, invisíveis (visível ≈ 400–700 nm).",
    "<b>Monomodo</b>: núcleo 8–10 µm, laser, menos perda e dispersão, longa distância. <b>Multimodo</b>: 50/62,5 µm, LED. Fontes: <b>LED</b> e <b>laser semicondutor</b>.",
    "<b>Dispersão</b> alarga o pulso, os pulsos se sobrepõem, e isso limita o produto <b>taxa × distância</b>.",
    "<b>DWDM</b> = vários λ densamente espaçados na mesma fibra. Wireless: rádio, micro-ondas, infravermelho, luz visível; ISM em <b>900 MHz, 2,4 GHz e 5,8 GHz</b>."
  ]
}
);
BANCO.questoes.push(
{
  id: "L1Q10",
  lista: "L1",
  num: 10,
  topico: "cobre",
  enunciado: "O que é uma transmissão simplex, half-duplex e full-duplex? Um rádio push-to-talk (tipo walktalk) tem qual tipo de comunicação?",
  resposta: `<p><b>Simplex</b>: transmissão em um <b>só sentido</b>, sempre o mesmo; um lado só transmite e o outro só recebe. Ex.: TV e rádio de difusão.</p><p><b>Half-duplex</b>: transmissão nos <b>dois sentidos</b>, mas <b>não simultaneamente</b>; os lados se alternam no uso do canal. Ex.: walkie-talkie, Ethernet com hub.</p><p><b>Full-duplex</b>: transmissão nos <b>dois sentidos ao mesmo tempo</b>. Ex.: telefone, Ethernet comutada.</p><p>O rádio <b>push-to-talk</b> é <b>half-duplex</b>: quem aperta o botão fala e o outro só escuta; para responder, o outro espera o canal ficar livre.</p>`,
  checklist: [
    "Simplex: um só sentido, sempre o mesmo",
    "Half-duplex: dois sentidos, um de cada vez",
    "Full-duplex: dois sentidos simultaneamente",
    "Um exemplo para cada modo",
    "Push-to-talk (walkie-talkie) é half-duplex"
  ],
  chaves: [["simplex"], ["half-duplex", "half duplex", "semi-duplex"], ["full-duplex", "full duplex", "duplex completo"], ["um sentido", "único sentido", "uma direção", "uma só direção"], ["ao mesmo tempo", "simultânea", "simultaneamente"], ["um de cada vez", "alternada", "alternadamente", "não simultânea"]],
  macete: "Simplex = rua de mão única; half = ponte de uma pista; full = avenida de mão dupla. Quem diz \"câmbio\" está em half-duplex.",
  itens: [
    { t: "mc", q: "Um rádio push-to-talk (walkie-talkie) usa qual tipo de comunicação?", op: ["Half-duplex", "Simplex", "Full-duplex"], c: 0, exp: ["Certo: os dois lados transmitem pelo mesmo canal, mas um de cada vez; quem aperta o botão fala e o outro escuta.", "Simplex seria um lado só falar e o outro só ouvir, sempre. No walkie-talkie os dois falam, apenas se alternam.", "Full-duplex exigiria falar e ouvir ao mesmo tempo, como no telefone. Com o botão apertado você não ouve o outro lado."] },
    { t: "vf", q: "Na transmissão simplex, os dois lados podem transmitir, desde que um de cada vez.", c: false, exp: "Isso é half-duplex. No simplex o sentido é fixo: um lado só transmite e o outro só recebe, como na TV aberta." },
    { t: "vf", q: "Uma ligação telefônica comum é full-duplex: os dois podem falar e ouvir ao mesmo tempo.", c: true, exp: "Correto. No telefone os dois sentidos funcionam simultaneamente, por isso dá para interromper quem está falando." },
    { t: "assoc", q: "Associe cada exemplo ao seu modo de transmissão", pares: [["Transmissão de TV aberta", "Simplex"], ["Walkie-talkie", "Half-duplex"], ["Ligação telefônica", "Full-duplex"]], exp: "TV: só a emissora transmite (simplex). Walkie-talkie: os dois falam, alternando (half-duplex). Telefone: os dois ao mesmo tempo (full-duplex)." },
    { t: "mc", q: "Qual a diferença essencial entre half-duplex e full-duplex?", op: ["No full os dois sentidos ocorrem ao mesmo tempo; no half, alternadamente", "No half-duplex só existe um sentido; no full-duplex existem os dois", "O full-duplex tem o dobro de velocidade porque sempre usa dois cabos", "No half-duplex os dois transmitem juntos, cada um com metade da banda"], c: 0, exp: ["Certo: os dois modos são bidirecionais; o que muda é a simultaneidade.", "Isso confunde half-duplex com simplex. O half-duplex é bidirecional, só que alternado.", "A diferença não é velocidade nem número de cabos: o full-duplex pode usar pares ou frequências separados no mesmo cabo. O que o define é transmitir nos dois sentidos ao mesmo tempo.", "Se os dois transmitem ao mesmo tempo, já é full-duplex. No half-duplex um espera o outro terminar."] }
  ]
},
{
  id: "L1Q11",
  lista: "L1",
  num: 11,
  topico: "cobre",
  enunciado: "Qual a impedância de um cabo coaxial? Ele é um meio de transmissão balanceado ou desbalanceado? Quais as vantagens de se utilizar o cabo coaxial?",
  resposta: `<p>Há dois valores padronizados de <b>impedância característica</b>: <b>50 Ω</b>, usado em transmissão <b>digital/banda base</b> (Ethernet 10Base5 e 10Base2), e <b>75 Ω</b>, usado em transmissão <b>analógica/banda larga</b> (TV a cabo).</p><p>O coaxial é um meio <b>desbalanceado</b>: o sinal trafega no condutor central e a malha externa fica no potencial de terra, servindo de referência. Os condutores não são simétricos, ao contrário do par trançado, que é balanceado.</p><p><b>Vantagens</b>: a <b>malha</b> dá boa <b>blindagem</b> e <b>imunidade a ruído</b>; tem <b>maior largura de banda</b> e alcança <b>distâncias maiores</b>, em taxas mais altas, que o par trançado sem blindagem.</p>`,
  checklist: [
    "50 Ω: Ethernet, digital, banda base",
    "75 Ω: TV a cabo, analógico, banda larga",
    "Coaxial é desbalanceado (malha no terra)",
    "Vantagem: blindagem e imunidade a ruído",
    "Vantagem: maior largura de banda e distância"
  ],
  chaves: [["50 ω", "50ω", "50 ohms", "50 ohm"], ["75 ω", "75ω", "75 ohms", "75 ohm"], ["desbalanceado", "não balanceado"], ["blindagem", "malha", "blindado"], ["ruído", "interferência", "imunidade"], ["largura de banda", "banda", "distância"]],
  macete: "50 é o número da rede, 75 é o da TV. Malha no terra = desbalanceado.",
  itens: [
    { t: "mc", q: "Qual impedância de coaxial era usada nas redes Ethernet 10Base5 e 10Base2?", op: ["50 Ω", "75 Ω", "100 Ω", "150 Ω"], c: 0, exp: ["Certo: o coaxial de 50 Ω é o de transmissão digital em banda base, usado na Ethernet.", "75 Ω é o coaxial de TV a cabo (analógico, banda larga), não o da Ethernet.", "100 Ω é a impedância do par trançado UTP, não do coaxial.", "150 Ω é do par trançado blindado antigo da IBM (Token Ring), não do coaxial."] },
    { t: "lacuna", q: "O coaxial usado em TV a cabo (transmissão analógica, banda larga) tem impedância de ___ Ω.", c: ["75", "75 ω", "75ω", "75 ohms", "75 ohm"], exp: "75 Ω é o coaxial de banda larga (TV a cabo). O de 50 Ω é o da Ethernet." },
    { t: "vf", q: "O cabo coaxial é um meio balanceado, assim como o par trançado.", c: false, exp: "É desbalanceado: o sinal vai no condutor central e a malha fica no terra, sem simetria. O par trançado é que é balanceado, com sinais iguais e opostos nos dois fios." },
    { t: "mc", q: "Por que o coaxial é classificado como desbalanceado?", op: ["O sinal vai no núcleo e a malha serve de referência de terra", "Seus dois condutores levam sinais iguais e opostos", "Sua impedância varia ao longo do comprimento do cabo", "Ele só consegue transmitir em um sentido por vez"], c: 0, exp: ["Certo: condutores assimétricos, um com o sinal e o outro aterrado, caracterizam o meio desbalanceado.", "Sinais iguais e opostos em condutores simétricos definem o meio balanceado, que é o par trançado.", "A impedância característica é constante (50 ou 75 Ω). Balanceamento é sobre a simetria dos condutores em relação ao terra.", "Isso confunde balanceamento com modo de transmissão (half-duplex); são conceitos independentes."] },
    { t: "vf", q: "Uma vantagem do coaxial sobre o par trançado sem blindagem é a melhor imunidade a ruído, graças à malha externa.", c: true, exp: "Correto. A malha blinda o núcleo, o que dá ao coaxial boa imunidade a ruído, maior largura de banda e maior alcance." }
  ]
},
{
  id: "L1Q12",
  lista: "L1",
  num: 12,
  topico: "cobre",
  enunciado: "Descreva o cabo coaxial utilizado nos padrões 10Base5 e 10Base2.",
  resposta: `<p>Ambos são Ethernet de <b>10 Mbps</b>, <b>banda base</b>, em <b>barramento</b>, com coaxial de <b>50 Ω</b> e terminadores nas pontas.</p><table><thead><tr><th></th><th>10Base5</th><th>10Base2</th></tr></thead><tbody><tr><td>Cabo</td><td>Coaxial <b>grosso</b> (thick Ethernet), rígido, ~10 mm, amarelo</td><td>Coaxial <b>fino</b> (thin Ethernet) <b>RG-58</b>, flexível e barato</td></tr><tr><td>Segmento máximo</td><td><b>500 m</b></td><td><b>185 m</b></td></tr><tr><td>Nós por segmento</td><td><b>100</b></td><td><b>30</b></td></tr><tr><td>Conexão</td><td><b>Conector vampiro</b> que perfura o cabo até o núcleo (marcas a cada 2,5 m), ligado a um <b>transceptor</b>, que vai à placa pelo <b>cabo AUI</b></td><td><b>Conector BNC em T</b> direto na placa de rede (transceptor embutido)</td></tr></tbody></table>`,
  checklist: [
    "10 Mbps, banda base, barramento, 50 Ω",
    "10Base5: coaxial grosso, 500 m, 100 nós",
    "10Base5: conector vampiro, transceptor e cabo AUI",
    "10Base2: coaxial fino RG-58, 185 m, 30 nós",
    "10Base2: conector BNC em T"
  ],
  chaves: [["coaxial grosso", "thick", "thicknet", "ethernet grosso"], ["coaxial fino", "thin", "thinnet", "rg-58", "rg58", "ethernet fino"], ["500 m", "500m", "500 metros"], ["185 m", "185m", "185 metros"], ["vampiro", "vampire"], ["bnc"]],
  macete: "O nome diz tudo: 10 Mbps, Base(band), 5 = 500 m, 2 ≈ 200 m (185 m). O grosso morde com vampiro; o fino encaixa com BNC em T.",
  itens: [
    { t: "assoc", q: "Associe cada parâmetro do 10Base5 ao seu valor", pares: [["Comprimento máximo do segmento", "500 m"], ["Nós por segmento", "100"], ["Forma de conexão ao cabo", "Conector vampiro"], ["Ligação entre transceptor e placa", "Cabo AUI"]], exp: "10Base5 (Ethernet grosso): segmentos de até 500 m, até 100 nós, conector vampiro perfurando o cabo, transceptor externo ligado à placa pelo cabo AUI." },
    { t: "assoc", q: "Associe cada parâmetro do 10Base2 ao seu valor", pares: [["Tipo de cabo", "RG-58 (coaxial fino)"], ["Comprimento máximo do segmento", "185 m"], ["Nós por segmento", "30"], ["Conector", "BNC em T"]], exp: "10Base2 (Ethernet fino): coaxial RG-58, segmentos de até 185 m, até 30 nós, conector BNC em T direto na placa." },
    { t: "mc", q: "Qual o comprimento máximo de um segmento 10Base2?", op: ["185 m", "200 m", "500 m", "100 m"], c: 0, exp: ["Certo: o 10Base2 aceita segmentos de até 185 m.", "O \"2\" do nome arredonda 185 m para cima; o limite real é 185 m.", "500 m é o segmento do 10Base5 (coaxial grosso).", "100 m é o limite do par trançado (10Base-T), não do coaxial fino."] },
    { t: "vf", q: "No 10Base5, o computador é ligado ao cabo por um conector BNC em T encaixado na placa de rede.", c: false, exp: "Isso é o 10Base2. No 10Base5 um conector vampiro perfura o cabo grosso e se liga a um transceptor, que vai à placa pelo cabo AUI." },
    { t: "lacuna", q: "No 10Base5, o conector que perfura o cabo grosso até o núcleo é chamado de conector ___.", c: ["vampiro", "vampire", "vampire tap"], exp: "Conector vampiro (vampire tap): um pino perfura a capa e a malha até tocar o núcleo, sem cortar o cabo." },
    { t: "vf", q: "10Base5 e 10Base2 usam coaxial de 50 Ω, sinalização em banda base e topologia em barramento.", c: true, exp: "Correto. Os dois diferem na espessura do cabo, no alcance, no número de nós e no tipo de conexão, mas ambos são barramentos de 50 Ω em banda base a 10 Mbps." }
  ]
},
{
  id: "L1Q13",
  lista: "L1",
  num: 13,
  topico: "cobre",
  enunciado: "Para que servem os terminadores nas redes com cabo coaxial? Qual o problema que ocorre se eles forem retirados das terminações dos cabos?",
  resposta: `<p>O <b>terminador</b> é um resistor com o mesmo valor da <b>impedância característica</b> do cabo (<b>50 Ω</b> na Ethernet coaxial), colocado nas <b>duas pontas</b> do barramento. Ele <b>absorve</b> o sinal que chega ao fim do cabo, como se o cabo continuasse indefinidamente (casamento de impedância).</p><p>Sem o terminador, a ponta fica aberta e o sinal <b>reflete</b>, voltando pelo barramento. O eco se soma aos novos sinais, causa <b>interferência</b> e é detectado como <b>colisão</b> contínua. Os quadros são corrompidos e <b>todo o segmento para de funcionar</b>, não só a máquina da ponta.</p>`,
  checklist: [
    "Resistor de 50 Ω, igual à impedância do cabo",
    "Fica nas duas pontas do barramento",
    "Absorve o sinal no fim do cabo",
    "Sem ele, o sinal reflete e interfere",
    "Reflexões viram colisões e derrubam o segmento inteiro"
  ],
  chaves: [["terminador", "terminadores"], ["50 ω", "50ω", "50 ohms", "50 ohm", "impedância"], ["absorve", "absorver", "absorção"], ["reflexão", "reflete", "refletido", "eco"], ["colisão", "colisões", "interferência"], ["todo o segmento", "segmento inteiro", "rede inteira", "toda a rede", "para de funcionar"]],
  macete: "Terminador é a esponja no fim da piscina: sem ela, a onda bate na borda e volta.",
  itens: [
    { t: "mc", q: "Qual a função do terminador em um barramento coaxial?", op: ["Absorver o sinal no fim do cabo, evitando reflexão", "Amplificar o sinal para alcançar o próximo segmento", "Aterrar o cabo para protegê-lo de descargas elétricas", "Marcar o fim da rede para o endereçamento MAC"], c: 0, exp: ["Certo: com impedância igual à do cabo, o terminador dissipa o sinal e nada volta.", "Quem regenera o sinal entre segmentos é o repetidor; o terminador só dissipa.", "O aterramento da malha é um cuidado separado; o terminador existe para absorver o sinal e impedir a reflexão.", "O endereço MAC está gravado na placa e não depende do cabo; o terminador é um componente puramente elétrico."] },
    { t: "lacuna", q: "Na Ethernet coaxial, o terminador tem resistência de ___ Ω, igual à impedância do cabo.", c: ["50", "50 ω", "50ω", "50 ohms", "50 ohm"], exp: "50 Ω, o mesmo valor da impedância característica do coaxial da Ethernet: é o casamento de impedância que evita a reflexão." },
    { t: "vf", q: "Se um terminador for retirado, apenas o computador mais próximo daquela ponta perde a conexão.", c: false, exp: "O sinal refletido percorre todo o barramento e interfere nos quadros de todas as estações; o segmento inteiro para." },
    { t: "ordem", q: "Coloque na ordem o que acontece quando o terminador é retirado", seq: ["O sinal chega à ponta aberta do cabo", "O sinal é refletido e volta pelo barramento", "O eco se sobrepõe aos novos sinais", "As estações detectam colisões e erros contínuos", "O segmento inteiro deixa de funcionar"], exp: "Ponta aberta provoca reflexão; a reflexão vira interferência; a interferência é vista como colisão em todo o barramento." },
    { t: "vf", q: "O terminador precisa ter a mesma impedância característica do cabo para não haver reflexão.", c: true, exp: "Correto. Com impedâncias casadas, o sinal se comporta como se o cabo continuasse e é totalmente absorvido." }
  ]
},
{
  id: "L1Q14",
  lista: "L1",
  num: 14,
  topico: "cobre",
  enunciado: "Quais os tipos de cabos de pares trançados?",
  resposta: `<p>Quanto à <b>blindagem</b>:</p><ul><li><b>UTP</b> (Unshielded Twisted Pair): sem blindagem; barato e flexível; o mais usado em LANs.</li><li><b>STP</b> (Shielded Twisted Pair): cada par tem sua própria blindagem metálica; mais imune a ruído, porém mais caro e rígido.</li><li><b>FTP/ScTP</b> (Foiled/Screened Twisted Pair): uma <b>folha metálica</b> envolve todos os pares juntos.</li></ul><p>Quanto à <b>categoria</b> (normas TIA/EIA-568 e ISO/IEC 11801): <b>Cat 3</b> (16 MHz, 10 Mbps, telefonia), <b>Cat 5</b> (100 MHz, 100 Mbps), <b>Cat 5e</b> (100 MHz, 1 Gbps), <b>Cat 6</b> (250 MHz), <b>Cat 6a</b> (500 MHz, 10 Gbps) e <b>Cat 7</b> (600 MHz, blindado). O trançado cancela interferências e reduz a <b>diafonia</b>.</p>`,
  checklist: [
    "UTP: sem blindagem, o mais comum",
    "STP: blindagem em cada par",
    "FTP/ScTP: folha metálica envolvendo todos os pares",
    "Categorias: Cat 3, 5, 5e, 6, 6a, 7",
    "Trançado reduz interferência e diafonia"
  ],
  chaves: [["utp", "não blindado", "sem blindagem"], ["stp", "blindado"], ["ftp", "sctp", "folha"], ["categoria", "cat 5", "cat5", "cat 5e", "cat 6", "cat6"], ["diafonia", "crosstalk", "interferência"]],
  macete: "U = Unshielded (sem casaco); S = Shielded (cada par com seu casaco); F = Foiled (um cobertor de alumínio para todos).",
  itens: [
    { t: "assoc", q: "Associe cada tipo de par trançado à sua blindagem", pares: [["UTP", "Nenhuma blindagem"], ["STP", "Blindagem individual em cada par"], ["FTP (ScTP)", "Uma folha metálica envolvendo todos os pares"]], exp: "UTP não tem blindagem; STP blinda cada par; FTP/ScTP usa uma única folha em volta do conjunto." },
    { t: "mc", q: "Qual a principal razão de os fios do par serem trançados?", op: ["Cancelar interferências e reduzir a diafonia entre pares", "Aumentar a resistência mecânica do cabo à tração", "Tornar o cabo desbalanceado, como o coaxial", "Diminuir a quantidade de cobre por metro de cabo"], c: 0, exp: ["Certo: o ruído induzido aparece igual nos dois fios de cada volta e se cancela.", "O trançado não tem função mecânica; o objetivo é elétrico, cancelar o ruído.", "É o contrário: o par trançado é balanceado; o coaxial é que é desbalanceado.", "Trançar até gasta um pouco mais de fio; o ganho é na imunidade a ruído."] },
    { t: "vf", q: "No cabo STP, uma única folha metálica envolve todos os pares juntos.", c: false, exp: "Isso descreve o FTP/ScTP. No STP cada par tem sua própria blindagem." },
    { t: "assoc", q: "Associe cada categoria de par trançado à sua característica", pares: [["Cat 3", "16 MHz, 10 Mbps e telefonia"], ["Cat 5", "100 MHz, 100 Mbps"], ["Cat 6", "250 MHz"], ["Cat 6a", "500 MHz, 10 Gbps"]], exp: "Quanto maior a categoria, maior a frequência suportada e, portanto, a taxa: Cat 3 (16 MHz), Cat 5 (100 MHz), Cat 6 (250 MHz), Cat 6a (500 MHz)." },
    { t: "vf", q: "O UTP não tem blindagem metálica; sua proteção contra ruído vem apenas do trançado dos pares.", c: true, exp: "Correto. Sem malha nem folha, o UTP depende do trançado para cancelar interferências, por isso é barato e flexível." }
  ]
},
{
  id: "L1Q15",
  lista: "L1",
  num: 15,
  topico: "cobre",
  enunciado: "Para que serve o RJ-45? Quantos pinos ele tem?",
  resposta: `<p>O <b>RJ-45</b> é o <b>conector modular</b> usado nas pontas dos cabos de <b>par trançado</b> (UTP/STP) para ligá-los a placas de rede, switches, roteadores, patch panels e tomadas de rede. O conector macho é crimpado no cabo e encaixa em um jack fêmea.</p><p>Tem <b>8 pinos</b> (8 posições e 8 contatos, nome técnico <b>8P8C</b>), um para cada fio dos 4 pares. Em 10/100 Mbps só os pinos <b>1, 2, 3 e 6</b> transportam dados; em Gigabit Ethernet os <b>4 pares</b> são usados. A ordem das cores segue o padrão <b>T568A</b> ou <b>T568B</b>.</p>`,
  checklist: [
    "Conector do cabo de par trançado",
    "Liga placas de rede, switches e roteadores",
    "Tem 8 pinos (8P8C)",
    "10/100 Mbps usa pinos 1, 2, 3 e 6"
  ],
  chaves: [["conector"], ["par trançado", "utp"], ["8 pinos", "oito pinos", "8 vias", "8 contatos", "8p8c"], ["placa de rede", "switch", "roteador"], ["t568a", "t568b", "568"]],
  macete: "RJ-45 tem 8 pinos = 4 pares × 2 fios. O RJ-11 do telefone é o irmão menor.",
  itens: [
    { t: "lacuna", q: "O conector RJ-45 tem ___ pinos.", c: ["8", "oito"], exp: "8 pinos, um para cada fio dos 4 pares do cabo." },
    { t: "mc", q: "Para que serve o RJ-45?", op: ["Conectar cabos de par trançado a placas de rede e switches", "Conectar o coaxial fino (10Base2) à placa de rede", "Conectar a linha telefônica comum ao aparelho", "Conectar fibras ópticas multimodo ao switch"], c: 0, exp: ["Certo: é o conector padrão do par trançado nas redes locais.", "O coaxial fino usa conector BNC em T, não RJ-45.", "A linha telefônica comum usa o RJ-11, menor, de 6 posições.", "Fibra usa conectores ópticos (SC, LC, ST); o RJ-45 é elétrico."] },
    { t: "vf", q: "Em Fast Ethernet (100Base-TX), os 8 pinos do RJ-45 transportam dados.", c: false, exp: "Em 10/100 Mbps só os pinos 1 e 2 (transmissão) e 3 e 6 (recepção) são usados. O Gigabit Ethernet é que usa os 4 pares." },
    { t: "lacuna", q: "O nome técnico do conector chamado de RJ-45, que indica 8 posições e 8 contatos, é ___.", c: ["8P8C"], exp: "8P8C: 8 posições, 8 contatos. RJ-45 é o nome popular." },
    { t: "mc", q: "Quantos pares de fios tem um cabo UTP com RJ-45 nas pontas?", op: ["4 pares", "2 pares", "8 pares", "3 pares"], c: 0, exp: ["Certo: 4 pares (azul, laranja, verde e marrom), 8 fios, 8 pinos.", "2 pares são os que transportam dados em 10/100 Mbps, mas o cabo tem 4 pares.", "8 é o número de fios e de pinos, não de pares.", "Não existe cabo de rede padrão com 3 pares; são 4 pares, um por cor."] }
  ]
},
{
  id: "L1Q16",
  lista: "L1",
  num: 16,
  topico: "cobre",
  enunciado: "O que mostra a Figura 3? Qual o significado de T568A e T568B?",
  img: "img/fig3-t568.png",
  resposta: `<p>A Figura 3 mostra a <b>pinagem do conector RJ-45</b> (pinos 1 a 8) de um cabo de par trançado nos dois padrões da norma <b>TIA/EIA-568</b>: a ordem das cores dos fios. Pares: 1 = azul, 2 = laranja, 3 = verde, 4 = marrom.</p><table><thead><tr><th>Pino</th><th>T568A</th><th>T568B</th></tr></thead><tbody><tr><td>1</td><td>branco-verde</td><td>branco-laranja</td></tr><tr><td>2</td><td>verde</td><td>laranja</td></tr><tr><td>3</td><td>branco-laranja</td><td>branco-verde</td></tr><tr><td>4</td><td>azul</td><td>azul</td></tr><tr><td>5</td><td>branco-azul</td><td>branco-azul</td></tr><tr><td>6</td><td>laranja</td><td>verde</td></tr><tr><td>7</td><td>branco-marrom</td><td>branco-marrom</td></tr><tr><td>8</td><td>marrom</td><td>marrom</td></tr></tbody></table><p>T568A e T568B têm o mesmo desempenho; só <b>trocam o par verde com o laranja</b>. Mesmo padrão nas duas pontas forma o cabo <b>direto</b>; um de cada, o cabo <b>cruzado</b>.</p>`,
  checklist: [
    "Pinagem das cores no RJ-45, pinos 1 a 8",
    "Dois padrões da norma TIA/EIA-568",
    "Diferença: pares laranja e verde trocados",
    "Azul (4-5) e marrom (7-8) iguais nos dois",
    "Mesmo padrão = direto; padrões diferentes = cruzado"
  ],
  chaves: [["pinagem", "sequência de cores", "ordem das cores", "cores"], ["568", "tia", "eia"], ["laranja"], ["verde"], ["direto", "straight"], ["cruzado", "crossover"]],
  macete: "T568A começa no verde, T568B começa no laranja. Azul no meio (4-5) e marrom no fim (7-8) nunca mudam.",
  itens: [
    { t: "mc", q: "O que a Figura 3 mostra?", img: "img/fig3-t568.png", op: ["A ordem das cores dos fios nos pinos do RJ-45, nos padrões T568A e T568B", "Os dois gêneros do conector RJ-45: o macho (T568A) e o fêmea (T568B)", "A pinagem de um cabo console (rollover) vista pelas duas pontas", "A diferença entre um cabo UTP (T568A) e um cabo STP (T568B)"], c: 0, exp: ["Certo: são as duas sequências de cores, pino a pino, definidas pela TIA/EIA-568.", "T568A e T568B não são gêneros de conector; são duas ordens de cores para o mesmo conector.", "No rollover a ordem é totalmente invertida (1↔8); a figura mostra os dois padrões normatizados de pinagem.", "Blindagem não tem relação com T568A/B; os dois padrões servem tanto para UTP quanto para STP."] },
    { t: "ordem", q: "Coloque na ordem, do pino 1 ao pino 6, as cores do padrão T568B (os pinos 7 e 8 são branco-marrom e marrom nos dois padrões)", seq: ["branco-laranja", "laranja", "branco-verde", "azul", "branco-azul", "verde"], exp: "T568B: 1 branco-laranja, 2 laranja, 3 branco-verde, 4 azul, 5 branco-azul, 6 verde, 7 branco-marrom, 8 marrom. O par laranja ocupa 1-2 e o verde, 3-6." },
    { t: "assoc", q: "No padrão T568A, associe cada pino à cor do fio", pares: [["Pino 1", "branco-verde"], ["Pino 2", "verde"], ["Pino 3", "branco-laranja"], ["Pino 4", "azul"], ["Pino 6", "laranja"]], exp: "T568A: 1 branco-verde, 2 verde, 3 branco-laranja, 4 azul, 5 branco-azul, 6 laranja, 7 branco-marrom, 8 marrom. É o T568B com laranja e verde trocados." },
    { t: "vf", q: "T568A e T568B diferem nas posições dos pares azul e marrom.", c: false, exp: "Azul (pinos 4-5) e marrom (7-8) são iguais nos dois. Só os pares laranja e verde trocam de posição (pinos 1-2 e 3-6)." },
    { t: "mc", q: "Um cabo com T568A em uma ponta e T568B na outra é um cabo:", op: ["Cruzado (crossover)", "Direto (straight-through)", "Console (rollover)", "Defeituoso, por misturar padrões"], c: 0, exp: ["Certo: trocar os pares laranja e verde leva a transmissão (1-2) de um lado à recepção (3-6) do outro.", "Cabo direto usa o mesmo padrão nas duas pontas (A-A ou B-B).", "O console inverte a ordem inteira (1↔8, 2↔7...), não só troca dois pares.", "Misturar os padrões é proposital: é exatamente assim que se monta o cabo cruzado."] },
    { t: "lacuna", q: "Nos dois padrões, os pinos 7 e 8 levam o par de cor ___.", c: ["marrom"], exp: "Pino 7 branco-marrom e pino 8 marrom, tanto no T568A quanto no T568B." }
  ]
},
{
  id: "L1Q17",
  lista: "L1",
  num: 17,
  topico: "cobre",
  enunciado: "Quando utilizar um cabo Straight Through, Cross Connect ou Console?",
  resposta: `<ul><li><b>Straight-through</b> (cabo direto): mesmo padrão nas duas pontas (T568A–T568A ou T568B–T568B). Liga <b>dispositivos diferentes</b>: PC–switch, PC–hub, roteador–switch.</li><li><b>Cross Connect</b> (crossover, cabo cruzado): T568A numa ponta e T568B na outra, levando a transmissão de um lado à recepção do outro. Liga <b>dispositivos iguais</b>: PC–PC, switch–switch, hub–hub, roteador–roteador (e PC–roteador, cujas portas têm a mesma pinagem).</li><li><b>Console</b> (rollover): ordem dos fios totalmente invertida (1↔8, 2↔7...). Liga a porta serial/USB do PC à <b>porta console</b> do switch ou roteador para <b>configuração</b> por terminal.</li></ul><p>Obs.: portas com <b>Auto-MDIX</b> detectam e invertem os pares sozinhas; nelas o cabo direto funciona em qualquer caso.</p>`,
  checklist: [
    "Direto: mesmo padrão nas pontas, dispositivos diferentes",
    "Exemplos do direto: PC–switch, roteador–switch",
    "Cruzado: T568A × T568B, dispositivos iguais",
    "Console (rollover): configurar switch/roteador pela porta console",
    "Auto-MDIX dispensa o cabo cruzado"
  ],
  chaves: [["direto", "straight"], ["cruzado", "crossover", "cross"], ["console", "rollover"], ["diferentes", "distintos"], ["iguais", "mesmo tipo", "semelhantes"], ["configuração", "configurar", "terminal"]],
  macete: "Iguais cruzam, diferentes vão direto; console é a porta dos fundos para configurar.",
  itens: [
    { t: "mc", q: "Um PC ligado a um switch usa qual cabo?", op: ["Direto (straight-through)", "Cruzado (crossover)", "Console (rollover)"], c: 0, exp: ["Certo: PC e switch são dispositivos diferentes; a porta do switch já faz a inversão de transmissão e recepção.", "O cruzado é para dispositivos iguais. Entre PC e switch ele colocaria transmissão com transmissão.", "O cabo console serve para configurar o switch pela porta console, não para tráfego de dados da rede."] },
    { t: "assoc", q: "Associe cada cenário ao cabo correto (equipamentos sem Auto-MDIX)", pares: [["PC ligado a um switch", "Direto (straight-through)"], ["Switch ligado a outro switch", "Cruzado (crossover)"], ["Notebook configurando um roteador novo pela porta console", "Console (rollover)"]], exp: "Diferentes: direto. Iguais: cruzado. Configuração pela porta console: rollover." },
    { t: "mc", q: "Dois PCs ligados placa a placa, sem switch e sem Auto-MDIX, usam qual cabo?", op: ["Cruzado (crossover)", "Direto (straight-through)", "Console (rollover)"], c: 0, exp: ["Certo: dois dispositivos iguais transmitem nos mesmos pinos; o cruzado leva a transmissão de um à recepção do outro.", "Com cabo direto, a transmissão de um PC cairia na transmissão do outro e nada seria recebido.", "Console é para configurar switch ou roteador, não para ligar dois PCs em rede."] },
    { t: "vf", q: "Para ligar um PC diretamente à porta Ethernet de um roteador (sem Auto-MDIX), usa-se cabo direto, pois são dispositivos diferentes.", c: false, exp: "Pegadinha: PC e roteador usam a mesma pinagem de porta, então se comportam como iguais e pedem cabo cruzado. O cabo direto vale para PC ou roteador de um lado e switch ou hub do outro." },
    { t: "vf", q: "Portas com Auto-MDIX detectam o cabo e invertem os pares sozinhas, então um cabo direto funciona até entre dois switches.", c: true, exp: "Correto. Por isso, em equipamentos modernos, o cabo cruzado quase não é mais necessário." },
    { t: "lacuna", q: "O cabo console, com a ordem dos fios totalmente invertida (pino 1 ligado ao 8), também é chamado de cabo ___.", c: ["rollover", "roll-over", "roll over"], exp: "Rollover: 1↔8, 2↔7, 3↔6, 4↔5. Liga o PC à porta console para configurar o equipamento." }
  ]
},
{
  id: "L1Q18",
  lista: "L1",
  num: 18,
  topico: "fibra",
  enunciado: "Explique o princípio de funcionamento das fibras ópticas?",
  resposta: `<p>Um sistema óptico tem três partes: <b>fonte de luz</b> (LED ou laser), o <b>meio</b> (a fibra) e o <b>detector</b> (fotodiodo). O bit vira luz: <b>pulso de luz = 1</b>, <b>ausência de luz = 0</b>.</p><p>A fibra tem um <b>núcleo</b> de vidro envolto por uma <b>casca</b>, também de vidro, com <b>índice de refração menor</b> que o do núcleo. Quando a luz atinge a fronteira núcleo/casca com ângulo maior que o <b>ângulo crítico</b>, ela não sai: sofre <b>reflexão interna total</b> e volta ao núcleo. Assim fica presa e se propaga por quilômetros com pouca perda. Por usar luz, a fibra é <b>imune a interferência eletromagnética</b>.</p>`,
  checklist: [
    "Fonte de luz, fibra e detector",
    "Pulso de luz = 1, ausência = 0",
    "Núcleo com índice de refração maior que a casca",
    "Reflexão interna total acima do ângulo crítico",
    "Luz fica confinada no núcleo"
  ],
  chaves: [["reflexão interna total", "reflexão total"], ["núcleo"], ["casca", "revestimento"], ["índice de refração", "refração"], ["ângulo crítico", "ângulo limite"], ["pulso de luz", "luz"]],
  macete: "Núcleo com índice maior que a casca: a luz bate na parede e volta, como num tubo espelhado.",
  itens: [
    { t: "mc", q: "Qual fenômeno mantém a luz confinada no núcleo da fibra?", op: ["Reflexão interna total", "Difração", "Dispersão", "Absorção"], c: 0, exp: ["Certo: acima do ângulo crítico, a luz que tenta passar do núcleo para a casca é totalmente refletida.", "Difração é a luz contornando obstáculos e aberturas; não é o que guia a luz na fibra.", "Dispersão é o alargamento do pulso, um problema da fibra, não o mecanismo que prende a luz.", "Absorção é perda de energia (atenuação); se a casca absorvesse a luz, ela não chegaria ao destino."] },
    { t: "vf", q: "Na fibra óptica, a casca tem índice de refração maior que o núcleo, para refletir a luz de volta.", c: false, exp: "É o contrário: o núcleo tem índice maior. A reflexão interna total só ocorre quando a luz vai do meio de índice maior para o de índice menor." },
    { t: "lacuna", q: "A reflexão interna total acontece quando a luz atinge a fronteira núcleo/casca com ângulo maior que o ângulo ___.", c: ["crítico", "limite"], exp: "Ângulo crítico: abaixo dele parte da luz sai para a casca; acima dele, toda a luz é refletida." },
    { t: "ordem", q: "Coloque na ordem o caminho de um bit em uma transmissão óptica", seq: ["O transmissor gera o bit como pulso elétrico", "A fonte (LED ou laser) emite o pulso de luz", "A luz percorre o núcleo por reflexão interna total", "O fotodetector converte a luz de volta em sinal elétrico"], exp: "Elétrico, óptico, propagação no núcleo, elétrico de novo: fonte, fibra e detector." },
    { t: "vf", q: "Por transmitir luz e não corrente elétrica, a fibra é imune a interferência eletromagnética.", c: true, exp: "Correto. Motores, raios e cabos de energia não induzem ruído na fibra, ao contrário do cobre." }
  ]
},
{
  id: "L1Q19",
  lista: "L1",
  num: 19,
  topico: "fibra",
  enunciado: "Quais os comprimentos de onda utilizados em fibras-ópticas? Estes comprimentos de luz são visíveis?",
  resposta: `<p>Usam-se três janelas (bandas) de baixa atenuação: <b>850 nm</b> (0,85 µm), <b>1300 nm</b> (ou 1310 nm, 1,3 µm) e <b>1550 nm</b> (1,55 µm).</p><ul><li><b>850 nm</b>: atenuação maior, mas componentes mais baratos; curtas distâncias, fibra multimodo.</li><li><b>1300 nm</b>: atenuação baixa e dispersão quase nula na fibra monomodo padrão.</li><li><b>1550 nm</b>: a menor atenuação; longa distância e DWDM, com amplificadores ópticos.</li></ul><p><b>Não são visíveis.</b> A luz visível vai de cerca de <b>400 a 700 nm</b>; as três janelas estão acima disso, no <b>infravermelho</b>. Por isso nunca se deve olhar para a ponta de uma fibra ativa.</p>`,
  checklist: [
    "850 nm",
    "1300 (1310) nm",
    "1550 nm, a de menor atenuação",
    "São infravermelho, logo invisíveis",
    "Visível vai de ≈ 400 a 700 nm"
  ],
  chaves: [["850"], ["1300", "1310"], ["1550"], ["infravermelho", "infravermelha"], ["não são visíveis", "não visível", "invisível", "invisíveis"], ["400", "700"]],
  macete: "Oito-cinquenta, treze, quinze-cinquenta: tudo acima de 700 nm, tudo infravermelho, tudo invisível.",
  itens: [
    { t: "mc", q: "Quais são as três janelas de comprimento de onda usadas em fibra óptica?", op: ["850, 1300 e 1550 nm", "400, 550 e 700 nm", "650, 850 e 1300 nm", "1300, 1550 e 2400 nm"], c: 0, exp: ["Certo: são as três bandas de baixa atenuação, todas no infravermelho.", "400 a 700 nm é a faixa da luz visível; as janelas da fibra estão acima de 700 nm.", "650 nm é luz vermelha visível, usada em localizadores de falha, não janela de transmissão.", "2400 lembra os 2,4 GHz do Wi-Fi; não é janela óptica. A terceira janela é 1550 nm."] },
    { t: "vf", q: "Os comprimentos de onda usados em fibra óptica estão dentro da faixa da luz visível.", c: false, exp: "O visível vai de ≈400 a 700 nm. As janelas de 850, 1300 e 1550 nm estão no infravermelho, invisíveis ao olho humano." },
    { t: "lacuna", q: "A janela de ___ nm é a de menor atenuação, usada em longa distância e em DWDM.", c: ["1550", "1.550"], exp: "1550 nm tem a menor atenuação e é a janela dos amplificadores ópticos e do DWDM." },
    { t: "mc", q: "Em que região do espectro estão as janelas de 850, 1300 e 1550 nm?", op: ["Infravermelho", "Ultravioleta", "Luz visível", "Micro-ondas"], c: 0, exp: ["Certo: comprimentos de onda maiores que os do vermelho (≈700 nm) são infravermelho.", "Ultravioleta tem comprimento menor que 400 nm; as janelas da fibra estão do outro lado do visível.", "O visível vai de ≈400 a 700 nm; 850 nm já passou do vermelho.", "Micro-ondas têm comprimentos de milímetros a centímetros, muito maiores que nanômetros."] },
    { t: "vf", q: "A janela de 850 nm tem atenuação maior que as de 1300 e 1550 nm, mas usa componentes mais baratos.", c: true, exp: "Correto. Por isso 850 nm é usada em enlaces curtos com multimodo, e 1300/1550 nm em enlaces longos." }
  ]
},
{
  id: "L1Q20",
  lista: "L1",
  num: 20,
  topico: "fibra",
  enunciado: "Quais os tipos de fonte de luz utilizadas com fibras ópticas?",
  resposta: `<p>Dois tipos de fonte, ambos semicondutores que convertem pulso elétrico em pulso de luz: o <b>LED</b> (diodo emissor de luz) e o <b>laser semicondutor</b> (diodo laser).</p><table><thead><tr><th></th><th>LED</th><th>Laser semicondutor</th></tr></thead><tbody><tr><td>Taxa de dados</td><td>Baixa</td><td>Alta</td></tr><tr><td>Tipo de fibra</td><td>Multimodo</td><td>Multimodo ou monomodo</td></tr><tr><td>Distância</td><td>Curta</td><td>Longa</td></tr><tr><td>Vida útil</td><td>Longa</td><td>Curta</td></tr><tr><td>Sensibilidade à temperatura</td><td>Pequena</td><td>Grande</td></tr><tr><td>Custo</td><td>Baixo</td><td>Alto</td></tr></tbody></table><p>Na recepção, um <b>fotodiodo</b> converte a luz de volta em sinal elétrico.</p>`,
  checklist: [
    "LED (diodo emissor de luz)",
    "Laser semicondutor (diodo laser)",
    "LED: barato, baixa taxa, multimodo, curta distância",
    "Laser: caro, alta taxa, monomodo, longa distância"
  ],
  chaves: [["led", "diodo emissor de luz"], ["laser"], ["multimodo", "multi-modo"], ["monomodo", "mono-modo"], ["semicondutor", "diodo"]],
  macete: "LED = lanterna (espalha, barata, perto); laser = ponteiro (fino, caro, longe).",
  itens: [
    { t: "mc", q: "Quais as duas fontes de luz usadas com fibras ópticas?", op: ["LED e laser semicondutor", "Lâmpada incandescente e LED", "Laser e fotodiodo", "Lâmpada fluorescente e laser"], c: 0, exp: ["Certo: os dois são semicondutores que podem ser ligados e desligados rápido o bastante para representar bits.", "A lâmpada incandescente é lenta demais para ser modulada na taxa de bits; a segunda fonte é o laser.", "O fotodiodo é o detector, na recepção; ele não emite luz.", "A lâmpada fluorescente não pode ser chaveada na velocidade necessária; a segunda fonte é o LED."] },
    { t: "assoc", q: "Associe cada característica ao componente óptico", pares: [["Baixo custo e vida útil longa", "LED"], ["Alta taxa e longa distância", "Laser semicondutor"], ["Converte luz em sinal elétrico na recepção", "Fotodiodo"]], exp: "LED e laser são fontes (transmissão); o fotodiodo é o detector (recepção)." },
    { t: "vf", q: "O LED é a fonte mais indicada para fibra monomodo em longas distâncias.", c: false, exp: "Para monomodo e longa distância usa-se laser, com feixe estreito e espectro fino. O LED, de luz espalhada, é usado com multimodo em curta distância." },
    { t: "vf", q: "O laser semicondutor é mais sensível à temperatura e tem vida útil menor que o LED.", c: true, exp: "Correto. É o preço do desempenho: o laser é mais rápido e vai mais longe, mas é mais caro, mais sensível e dura menos." },
    { t: "mc", q: "Por que o laser alcança distâncias maiores que o LED?", op: ["Emite feixe estreito e quase monocromático, com menos dispersão", "Emite luz visível, que sofre menos atenuação na fibra", "Funciona com fibra multimodo, que tem menos perdas", "Tem vida útil maior, então suporta cabos mais longos"], c: 0, exp: ["Certo: luz concentrada e de cor quase única entra bem na monomodo e alarga pouco o pulso.", "Os dois emitem normalmente no infravermelho; a cor visível não tem a ver com alcance.", "É o contrário: o laser é o que permite usar a monomodo, a fibra de menos perdas.", "Vida útil não tem relação com alcance; e o laser dura menos que o LED."] }
  ]
},
{
  id: "L1Q21",
  lista: "L1",
  num: 21,
  topico: "fibra",
  enunciado: "Qual a diferença entre fibras mono-modo e multi-modo? Qual tem menos perdas de transmissão?",
  resposta: `<p>Na <b>multimodo</b>, o núcleo é largo (<b>50 ou 62,5 µm</b>): a luz entra em vários ângulos e cada raio (<b>modo</b>) percorre um caminho diferente, chegando em tempo diferente (<b>dispersão modal</b>). Usa <b>LED</b>, é mais barata e serve para curtas distâncias (até cerca de 2 km).</p><p>Na <b>monomodo</b>, o núcleo é tão fino (<b>8 a 10 µm</b>, poucos comprimentos de onda) que a luz segue praticamente em <b>linha reta</b>, num único modo. Exige <b>laser</b>, tem equipamentos mais caros e alcança <b>dezenas de km</b> sem repetidor.</p><p>A <b>monomodo tem menos perdas</b>: menor atenuação e menor dispersão, logo maior taxa e maior distância.</p>`,
  checklist: [
    "Multimodo: núcleo 50/62,5 µm, vários caminhos",
    "Monomodo: núcleo 8–10 µm, um caminho",
    "Multimodo usa LED; monomodo usa laser",
    "Multimodo tem dispersão modal, curta distância",
    "Monomodo tem menos perdas"
  ],
  chaves: [["monomodo", "mono-modo", "single mode", "single-mode"], ["multimodo", "multi-modo", "multimode"], ["núcleo"], ["laser"], ["led"], ["menos perdas", "menor perda", "menor atenuação", "menos atenuação"]],
  macete: "Mono = uma estrada reta (laser, longe); multi = várias trilhas tortas (LED, perto).",
  itens: [
    { t: "mc", q: "Qual fibra tem menos perdas de transmissão?", op: ["Monomodo", "Multimodo", "As duas têm a mesma perda; só o custo muda", "Multimodo de 62,5 µm, por ter núcleo maior"], c: 0, exp: ["Certo: sem dispersão modal e com atenuação menor, a monomodo vai mais longe e mais rápido.", "A multimodo tem dispersão modal e atenuação maiores; por isso fica restrita a distâncias curtas.", "As perdas diferem: a monomodo elimina a dispersão modal e tem atenuação menor.", "Núcleo maior capta mais luz, mas cria mais modos e mais dispersão; não reduz as perdas."] },
    { t: "assoc", q: "Associe cada característica ao seu valor típico", pares: [["Diâmetro do núcleo da monomodo", "8 a 10 µm"], ["Diâmetro do núcleo da multimodo", "50 ou 62,5 µm"], ["Fonte típica da monomodo", "Laser"], ["Fonte típica da multimodo", "LED"]], exp: "Monomodo: núcleo fino (8 a 10 µm) e laser. Multimodo: núcleo largo (50 ou 62,5 µm) e LED." },
    { t: "vf", q: "Na fibra multimodo, a luz se propaga em linha reta por um único caminho.", c: false, exp: "Isso descreve a monomodo. Na multimodo, vários raios (modos) entram em ângulos diferentes e percorrem caminhos de comprimentos diferentes." },
    { t: "mc", q: "Por que a fibra multimodo fica limitada a distâncias curtas?", op: ["Os vários modos chegam em tempos diferentes e alargam o pulso", "A luz visível que ela transmite é muito atenuada no vidro", "O núcleo largo deixa a luz escapar através da casca", "O LED não consegue gerar pulsos de luz com rapidez"], c: 0, exp: ["Certo: é a dispersão modal; pulsos alargados se sobrepõem e limitam taxa e distância.", "A multimodo usa infravermelho (850 e 1300 nm), não luz visível.", "A luz continua presa por reflexão interna total; o problema é a diferença de caminhos.", "O LED gera pulsos normalmente; ele só é mais lento e mais espalhado que o laser, e isso não é o fator principal."] },
    { t: "lacuna", q: "A fibra de núcleo fino, que exige laser e alcança dezenas de km, é a ___.", c: ["monomodo", "mono-modo", "monomodal", "single mode", "single-mode"], exp: "Monomodo: um único caminho para a luz, menos perdas e menos dispersão." }
  ]
},
{
  id: "L1Q22",
  lista: "L1",
  num: 22,
  topico: "fibra",
  enunciado: "O que é dispersão de sinal em uma fibra óptica? Qual a consequência da dispersão para a velocidade de transmissão máxima possível?",
  resposta: `<p><b>Dispersão</b> é o <b>alargamento do pulso de luz</b> no tempo à medida que ele percorre a fibra. Tipos principais:</p><ul><li><b>Modal</b> (multimodo): cada modo percorre um caminho de comprimento diferente e chega em instante diferente.</li><li><b>Cromática</b>: a fonte emite vários comprimentos de onda, e cada um viaja com velocidade ligeiramente diferente no vidro.</li></ul><p><b>Consequência</b>: pulsos alargados <b>se sobrepõem</b> aos vizinhos (interferência entre símbolos) e o receptor não distingue mais os bits. Para evitar, é preciso espaçar mais os pulsos, ou seja, <b>reduzir a taxa de transmissão</b>. Quanto maior a distância, maior o alargamento: a dispersão <b>limita o produto taxa × distância</b>.</p>`,
  checklist: [
    "Dispersão é o alargamento do pulso na fibra",
    "Modal: caminhos diferentes (multimodo)",
    "Cromática: comprimentos de onda com velocidades diferentes",
    "Pulsos se sobrepõem e os bits se confundem",
    "Limita a taxa máxima (taxa × distância)"
  ],
  chaves: [["alargamento", "alarga", "espalhamento", "espalha"], ["sobrepõem", "sobreposição", "sobrepor", "interferência entre símbolos", "intersimbólica"], ["modal", "modos"], ["cromática"], ["taxa", "velocidade"], ["distância"]],
  macete: "Corredores que largam juntos chegam espalhados; se cada grupo largar muito perto do anterior, os grupos se misturam.",
  itens: [
    { t: "mc", q: "O que é dispersão em uma fibra óptica?", op: ["O alargamento do pulso de luz ao longo da fibra", "A perda de potência da luz ao longo da fibra", "O vazamento de luz do núcleo para a casca", "A separação dos comprimentos de onda no DWDM"], c: 0, exp: ["Certo: o pulso sai estreito e chega mais largo no tempo.", "Perda de potência é atenuação; a dispersão é a deformação do pulso no tempo.", "A luz fica presa por reflexão interna total; dispersão não é vazamento, é o pulso ficar mais largo.", "Separar comprimentos de onda é a demultiplexação do DWDM; a dispersão é um efeito indesejado sobre cada pulso."] },
    { t: "vf", q: "A dispersão reduz a potência do sinal, mas não afeta a taxa máxima de transmissão.", c: false, exp: "Quem reduz potência é a atenuação. A dispersão alarga os pulsos, que se sobrepõem; para separá-los é preciso diminuir a taxa, então ela limita a velocidade máxima." },
    { t: "ordem", q: "Coloque na ordem a cadeia de causa e efeito da dispersão", seq: ["O pulso de luz entra estreito na fibra", "O pulso se alarga ao longo do percurso", "Pulsos vizinhos se sobrepõem", "O receptor passa a confundir os bits", "É preciso espaçar os pulsos e reduzir a taxa"], exp: "Alargamento leva a sobreposição, que leva a erro; a saída é transmitir mais devagar ou por distância menor." },
    { t: "assoc", q: "Associe cada fenômeno à sua causa", pares: [["Dispersão modal", "Raios percorrem caminhos de comprimentos diferentes"], ["Dispersão cromática", "Comprimentos de onda diferentes viajam a velocidades diferentes"], ["Atenuação", "Perda de potência ao longo da fibra"]], exp: "Modal e cromática são dispersões (alargam o pulso). Atenuação é outro fenômeno: enfraquece o pulso." },
    { t: "vf", q: "A dispersão modal praticamente não existe na fibra monomodo, pois a luz segue um único caminho.", c: true, exp: "Correto. Na monomodo sobra principalmente a dispersão cromática, bem menor, por isso ela suporta taxas e distâncias maiores." }
  ]
},
{
  id: "L1Q23",
  lista: "L1",
  num: 23,
  topico: "fibra",
  enunciado: "Defina DWDM.",
  resposta: `<p><b>DWDM</b> (<i>Dense Wavelength Division Multiplexing</i>) é a <b>multiplexação densa por divisão de comprimento de onda</b>. É a <b>FDM aplicada à luz</b>: vários sinais, cada um em um <b>comprimento de onda (λ)</b> diferente, trafegam <b>ao mesmo tempo na mesma fibra</b>.</p><p>No transmissor, um <b>multiplexador óptico</b> combina os vários λ; no receptor, um <b>demultiplexador</b> (prisma ou grade de difração) os separa. É "densa" porque os canais ficam muito próximos (cerca de 0,8 nm, ou 100 GHz), o que permite <b>dezenas de canais</b> por fibra, em geral na janela de <b>1550 nm</b>, com amplificadores ópticos. Assim se multiplica a capacidade da fibra sem lançar cabos novos.</p>`,
  checklist: [
    "Multiplexação por divisão de comprimento de onda",
    "Cada canal em um comprimento de onda próprio",
    "Vários canais simultâneos na mesma fibra",
    "Densa: canais muito próximos, dezenas por fibra",
    "É a FDM no domínio óptico"
  ],
  chaves: [["multiplexação", "multiplexar", "multiplexa"], ["comprimento de onda", "comprimentos de onda", "lambda", "λ"], ["mesma fibra", "uma fibra", "única fibra"], ["denso", "densa", "dense"], ["fdm", "frequência"]],
  macete: "DWDM = arco-íris na fibra: cada cor é um canal, e \"denso\" porque as cores ficam coladinhas.",
  itens: [
    { t: "lacuna", q: "DWDM é a sigla de Dense ___ Division Multiplexing.", c: ["Wavelength", "wave length"], exp: "Dense Wavelength Division Multiplexing: multiplexação densa por divisão de comprimento de onda." },
    { t: "mc", q: "O DWDM é equivalente a qual técnica clássica de multiplexação?", op: ["FDM, aplicada a comprimentos de onda de luz", "TDM, com um intervalo de tempo para cada canal", "CDMA, com um código diferente por canal", "Comutação de pacotes feita no domínio óptico"], c: 0, exp: ["Certo: comprimento de onda é só outro jeito de falar de frequência; cada canal tem sua faixa.", "No TDM os canais se revezam no tempo; no DWDM todos transmitem ao mesmo tempo, em λ diferentes.", "O CDMA separa os canais por código na mesma frequência; o DWDM separa por comprimento de onda.", "Comutação de pacotes é sobre encaminhamento; o DWDM é uma forma de dividir o meio físico."] },
    { t: "vf", q: "O \"D\" (dense) do DWDM indica que os canais ocupam comprimentos de onda muito próximos, permitindo dezenas de canais na mesma fibra.", c: true, exp: "Correto. Canais a cerca de 0,8 nm de distância; o CWDM, de canais espaçados (20 nm), comporta bem menos." },
    { t: "vf", q: "No DWDM, cada comprimento de onda precisa de uma fibra separada.", c: false, exp: "O objetivo é o oposto: todos os λ compartilham a mesma fibra, combinados por um multiplexador óptico e separados no destino." },
    { t: "ordem", q: "Coloque na ordem o caminho dos canais em um enlace DWDM", seq: ["Cada canal modula um laser em um comprimento de onda próprio", "O multiplexador óptico combina os comprimentos de onda", "Todos trafegam juntos na mesma fibra", "O demultiplexador separa cada comprimento de onda", "Cada fotodetector recupera o seu canal"], exp: "Combinar, transmitir junto, separar: é a lógica de qualquer FDM, aqui feita com luz." }
  ]
},
{
  id: "L1Q24",
  lista: "L1",
  num: 24,
  topico: "fibra",
  enunciado: "Quais as faixas de frequências utilizadas para comunicações wireless?",
  resposta: `<p>Partes do espectro eletromagnético usadas, em ordem crescente de frequência:</p><ul><li><b>Rádio</b>: ondas omnidirecionais; em baixa frequência atravessam paredes e vão longe (AM, FM).</li><li><b>Micro-ondas</b>: acima de ~100 MHz viajam em linha reta, com antenas alinhadas (enlaces ponto a ponto, satélite, celular, Wi-Fi).</li><li><b>Infravermelho</b>: curto alcance, não atravessa paredes (controle remoto).</li><li><b>Luz visível</b>: laser entre prédios, com visada direta.</li></ul><p>Ultravioleta, raios X e gama não são usados: difíceis de modular, não atravessam prédios e são perigosos.</p><p>Bandas <b>ISM</b>, sem licença: <b>900 MHz</b>, <b>2,4 GHz</b> e <b>5,8 GHz</b>. O <b>Wi-Fi</b> usa <b>2,4 e 5 GHz</b>; o Bluetooth, 2,4 GHz.</p>`,
  checklist: [
    "Rádio, micro-ondas, infravermelho e luz visível",
    "Micro-ondas: linha reta, antenas alinhadas",
    "Bandas ISM dispensam licença",
    "ISM: 900 MHz, 2,4 GHz e 5,8 GHz",
    "Wi-Fi em 2,4 e 5 GHz"
  ],
  chaves: [["rádio", "radiofrequência"], ["micro-ondas", "microondas"], ["infravermelho"], ["ism", "não licenciada", "não licenciadas", "sem licença"], ["2,4 ghz", "2.4 ghz", "2,4ghz", "2.4ghz"], ["5,8 ghz", "5.8 ghz", "5 ghz", "900 mhz"]],
  macete: "Rádio atravessa, micro-onda mira, infravermelho fica na sala. ISM: 900 MHz, 2,4 e 5,8 GHz, sem licença.",
  itens: [
    { t: "ordem", q: "Coloque as faixas usadas em comunicação sem fio em ordem crescente de frequência", seq: ["Rádio", "Micro-ondas", "Infravermelho", "Luz visível"], exp: "Rádio (kHz a centenas de MHz), micro-ondas (GHz), infravermelho (THz) e luz visível (centenas de THz)." },
    { t: "mc", q: "Quais são as bandas ISM (não licenciadas) usadas em comunicação sem fio?", op: ["900 MHz, 2,4 GHz e 5,8 GHz", "88 a 108 MHz (rádio FM)", "850, 1300 e 1550 nm", "700 MHz, 1,8 GHz e 2,6 GHz"], c: 0, exp: ["Certo: industrial, científica e médica, de uso livre, onde moram Wi-Fi, Bluetooth e telefone sem fio.", "88 a 108 MHz é a faixa de radiodifusão FM, que exige licença.", "850, 1300 e 1550 nm são as janelas da fibra óptica, não bandas de rádio.", "Essas são faixas de telefonia celular, licenciadas para as operadoras."] },
    { t: "vf", q: "O Wi-Fi opera nas faixas de 2,4 GHz e 5 GHz.", c: true, exp: "Correto. A faixa de 2,4 GHz é ISM; a de 5 GHz inclui a banda ISM de 5,8 GHz e faixas vizinhas também liberadas sem licença." },
    { t: "vf", q: "O infravermelho é usado em redes de longo alcance porque atravessa paredes com facilidade.", c: false, exp: "O infravermelho não atravessa objetos sólidos; serve para curto alcance, como o controle remoto. Quem atravessa paredes e vai longe é o rádio de baixa frequência." },
    { t: "assoc", q: "Associe cada faixa ao seu comportamento ou uso típico", pares: [["Rádio", "Omnidirecional, atravessa paredes"], ["Micro-ondas", "Linha reta, antenas alinhadas"], ["Infravermelho", "Curto alcance, controle remoto"], ["Luz visível", "Laser entre prédios"]], exp: "Quanto maior a frequência, mais direcional e menos capaz de atravessar obstáculos." },
    { t: "lacuna", q: "As bandas ___ (industrial, científica e médica) podem ser usadas sem licença.", c: ["ISM"], exp: "ISM: Industrial, Scientific and Medical. Incluem 900 MHz, 2,4 GHz e 5,8 GHz." }
  ]
}
);
