window.BANCO = window.BANCO || { topicos: [], questoes: [] };
BANCO.topicos.push(
{
  id: "ip",
  lista: "L3",
  ordem: 7,
  titulo: "Camada de rede e protocolo IP",
  resumo: "O que a camada de rede faz, o cabeçalho IPv4 campo a campo, datagrama sem conexão e de melhor esforço, MTU e fragmentação, e as novidades do IPv6.",
  aula: [
    {
      titulo: "Mapa: o que a camada de rede faz",
      html: "<p>A camada de enlace leva o quadro só até o vizinho. A <b>camada de rede</b> leva o pacote da origem ao destino final, atravessando várias redes. Pense nos Correios: o CEP é o endereço lógico, e cada agência decide para qual próxima agência mandar a carta.</p><ul><li><b>Endereçamento lógico</b>, independente do hardware</li><li><b>Roteamento</b> (calcular caminhos) e <b>encaminhamento</b> (repassar cada pacote)</li><li><b>Fragmentação</b> para caber na MTU de cada rede</li><li>Interligar redes diferentes e controlar congestionamento</li></ul><p>No TCP/IP isso é a <b>camada Internet</b>: IP, com ICMP, ARP e os protocolos de roteamento.</p>"
    },
    {
      titulo: "IP: carta, não telefonema",
      html: "<p>O IP é <b>não orientado a conexão</b>: nada é combinado antes de enviar. Cada <b>datagrama</b> leva o endereço completo e é roteado sozinho, como uma carta. Dois datagramas do mesmo arquivo podem ir por caminhos diferentes e chegar fora de ordem.</p><p>Também é de <b>melhor esforço</b>: tenta entregar, mas não promete nada. Pode perder, duplicar, atrasar ou desordenar, e não confirma nem retransmite.</p><p>Quem precisa de garantia usa o <b>TCP</b>, uma camada acima. Assim o IP fica simples e rápido nos roteadores.</p>"
    },
    {
      titulo: "Cabeçalho IPv4 (20 bytes sem opções)",
      html: `<div class="diagrama"><pre>
0      4      8               16                  31
+------+------+---------------+--------------------+
|Versão| IHL  |Type of Service|    Total length    |
+------+------+---------------+-----+--------------+
|        Identification       |Flags|Fragm. offset |
+-------------+---------------+-----+--------------+
| Time to live|   Protocol    |  Header checksum   |
+-------------+---------------+--------------------+
|            Source address (32 bits)              |
+--------------------------------------------------+
|          Destination address (32 bits)           |
+--------------------------------------------------+
|        Options (0 a 40 bytes) + padding          |
+--------------------------------------------------+
</pre></div><p>Lembre por grupos: <b>tamanho</b> (IHL, Total length), <b>fragmentação</b> (Identification, Flags, Fragment offset), <b>controle</b> (TTL, Protocol, checksum) e <b>endereços</b> de 32 bits.</p><p>Sem opções, são 5 linhas de 32 bits: <b>20 bytes</b>. As opções podem levar o cabeçalho a até 60 bytes, por isso o IHL existe.</p>`
    },
    {
      titulo: "Os números que caem",
      html: "<table><thead><tr><th>Campo</th><th>Unidade / valor</th></tr></thead><tbody><tr><td>IHL</td><td>palavras de 32 bits: 5 a 15 = <b>20 a 60 bytes</b></td></tr><tr><td>Total length</td><td>bytes, 16 bits: máx. <b>65.535</b></td></tr><tr><td>Fragment offset</td><td>blocos de <b>8 bytes</b> (flags DF e MF ao lado)</td></tr><tr><td>TTL</td><td>−1 por salto; em 0: descarta e envia ICMP</td></tr><tr><td>Protocol</td><td><b>1</b> ICMP, <b>6</b> TCP, <b>17</b> UDP</td></tr><tr><td>Header checksum</td><td>só cabeçalho; refeito a cada salto</td></tr></tbody></table><p>Pegadinha: o checksum muda em todo roteador porque o TTL muda.</p>"
    },
    {
      titulo: "MTU e fragmentação",
      html: "<p><b>MTU</b> é o maior pacote que o enlace carrega num quadro (Ethernet: 1500 bytes). Imagine um caminhão alto chegando a um túnel baixo: ou divide a carga, ou não passa.</p><ul><li><b>IPv4</b>: o roteador corta em fragmentos (mesmo Identification, offset em múltiplos de 8 bytes, MF = 1 menos no último). Só o <b>destino</b> remonta. Com <b>DF = 1</b>, o roteador descarta e avisa por ICMP.</li><li><b>IPv6</b>: roteador <b>nunca</b> fragmenta; descarta e avisa por ICMPv6. A <b>origem</b> descobre a MTU do caminho e, se precisar, fragmenta com cabeçalho de extensão. Mínimo: 1280 bytes.</li></ul>"
    },
    {
      titulo: "IPv4 × IPv6",
      html: "<table><thead><tr><th></th><th>IPv4</th><th>IPv6</th></tr></thead><tbody><tr><td>Endereço</td><td>32 bits</td><td><b>128 bits</b></td></tr><tr><td>Cabeçalho</td><td>20 a 60 bytes</td><td><b>40 bytes fixos</b> + extensões</td></tr><tr><td>Checksum do cabeçalho</td><td>sim</td><td><b>não</b></td></tr><tr><td>Contador de saltos</td><td>TTL</td><td>Hop Limit</td></tr><tr><td>Fragmentação</td><td>roteador e origem</td><td>só origem</td></tr><tr><td>Broadcast</td><td>sim</td><td>não: multicast e anycast</td></tr><tr><td>Configuração</td><td>manual ou DHCP</td><td>autoconfiguração ou DHCPv6</td></tr></tbody></table><p>Extras do IPv6: <b>Flow Label</b> para fluxos e <b>IPsec</b> previsto no projeto.</p>"
    }
  ],
  revisao: [
    "Camada de rede = <b>endereçamento lógico, roteamento e encaminhamento</b>; no TCP/IP é a camada Internet (IP, ICMP, ARP, protocolos de roteamento).",
    "IP é <b>datagrama sem conexão</b> e de <b>melhor esforço</b>: pode perder, duplicar e desordenar; confiabilidade é do TCP.",
    "IHL conta <b>palavras de 32 bits</b> (5 a 15 = 20 a 60 bytes); Fragment offset conta <b>blocos de 8 bytes</b>; Total length vai até <b>65.535</b>.",
    "TTL cai 1 por salto; em zero o roteador <b>descarta e manda ICMP</b>. Protocol: <b>1 ICMP, 6 TCP, 17 UDP</b>.",
    "IPv4 fragmenta no roteador e remonta no destino; <b>IPv6 só fragmenta na origem</b> (Path MTU Discovery, MTU mínima 1280)."
  ]
},
{
  id: "roteamento",
  lista: "L3",
  ordem: 8,
  titulo: "Roteamento e padronização da Internet",
  resumo: "Entrega direta e indireta, rotas estáticas e dinâmicas, vetor distância × estado de enlace, e como a Internet é padronizada (RFCs, ISOC, IAB, IETF, IRTF, IANA).",
  aula: [
    {
      titulo: "Mapa: como o pacote acha o caminho",
      html: "<p>Para cada datagrama, host e roteador fazem a mesma pergunta: <b>o destino está numa rede ligada a mim?</b></p><ul><li>Sim → <b>roteamento direto</b>: entrega na própria rede.</li><li>Não → <b>roteamento indireto</b>: entrega a um roteador.</li></ul><p>As rotas da tabela podem ser escritas à mão (<b>estáticas</b>) ou aprendidas por protocolo (<b>dinâmicas</b>). Os protocolos dinâmicos se dividem em <b>vetor distância</b> (RIP) e <b>estado de enlace</b> (OSPF). E quem escreve as regras do jogo são as <b>RFCs</b>, produzidas pelo IETF sob o guarda-chuva da ISOC.</p>"
    },
    {
      titulo: "Direto ou indireto: a regra da máscara",
      html: `<p>A origem faz <b>AND</b> do IP de destino com a máscara e compara com a própria rede.</p><div class="diagrama"><pre>
    Rede 1                      Rede 2
  [A]     [B]                     [C]
   |       |                       |
 --+---+---+--               ------+------
       |                           |
       +-------( R: roteador )-----+

 A -> B: mesma rede -> direto   (quadro ao MAC de B)
 A -> C: outra rede -> indireto (quadro ao MAC de R)
</pre></div><p>Analogia: para falar com o colega de sala você vai direto; para outro prédio, entrega ao porteiro. O <b>IP de destino não muda</b> no caminho; só o MAC de cada trecho.</p>`
    },
    {
      titulo: "Estático × dinâmico",
      html: "<table><thead><tr><th></th><th>Estático</th><th>Dinâmico</th></tr></thead><tbody><tr><td>Quem monta a tabela</td><td>administrador, à mão</td><td>protocolo de roteamento</td></tr><tr><td>Se um enlace cai</td><td>rota fica errada até alguém mexer</td><td>recalcula sozinho</td></tr><tr><td>Custo</td><td>nenhum tráfego extra</td><td>mensagens, CPU, convergência</td></tr><tr><td>Uso típico</td><td>rede pequena, rota padrão</td><td>rede grande, caminhos redundantes</td></tr></tbody></table><p>É como mapa impresso × GPS com trânsito ao vivo. No Tanenbaum: algoritmos <b>não adaptativos</b> × <b>adaptativos</b>.</p>"
    },
    {
      titulo: "Vetor distância × estado de enlace",
      html: "<table><thead><tr><th></th><th>Vetor distância</th><th>Estado de enlace</th></tr></thead><tbody><tr><td>Envia</td><td>tabela de distâncias</td><td>estado dos seus enlaces</td></tr><tr><td>Para quem</td><td>só vizinhos, periodicamente</td><td>todos (inundação)</td></tr><tr><td>Algoritmo</td><td>Bellman-Ford distribuído</td><td>Dijkstra no mapa completo</td></tr><tr><td>Ponto fraco</td><td>contagem ao infinito</td><td>mais memória e CPU</td></tr><tr><td>Exemplos</td><td><b>RIP</b></td><td><b>OSPF</b>, IS-IS</td></tr></tbody></table><p>Vetor distância é fofoca: você só sabe o que o vizinho conta. Estado de enlace é todo mundo com o mapa da cidade.</p>"
    },
    {
      titulo: "RFCs: do rascunho ao padrão",
      html: "<p><b>RFC</b> é um documento técnico numerado e público. Nem toda RFC é padrão: há informativas e experimentais. RFC publicada não muda; correção vira RFC nova.</p><ol><li><b>Internet Draft</b>: rascunho discutido nos grupos de trabalho do IETF.</li><li><b>Proposed Standard</b>: ideia completa numa RFC, com interesse da comunidade.</li><li><b>Draft Standard</b>: implementações independentes funcionando juntas.</li><li><b>Internet Standard</b>: maduro e amplamente usado.</li></ol><p>Lema do IETF: consenso aproximado e código rodando. É como receita: só vira oficial depois que várias cozinhas a fizeram dar certo.</p>"
    },
    {
      titulo: "Quem é quem na padronização",
      html: "<table><thead><tr><th>Órgão</th><th>Papel</th></tr></thead><tbody><tr><td><b>ISOC</b></td><td>guarda-chuva sem fins lucrativos</td></tr><tr><td><b>IAB</b></td><td>arquitetura; supervisiona IETF e IRTF</td></tr><tr><td><b>IETF / IESG</b></td><td>engenharia de curto prazo; o IESG aprova os padrões</td></tr><tr><td><b>IRTF</b></td><td>pesquisa de longo prazo</td></tr><tr><td><b>IANA</b></td><td>números: blocos IP, portas, protocolos, raiz do DNS</td></tr></tbody></table><p>Mnemônico: IETF = <b>E</b>ngenharia (agora), IRTF = <b>R</b>esearch (futuro).</p>"
    }
  ],
  revisao: [
    "Destino na minha rede (AND com a máscara) → <b>direto</b>, quadro ao MAC do destino; senão → <b>indireto</b>, quadro ao MAC do roteador.",
    "No indireto o <b>IP de destino nunca muda</b>; só o quadro (MAC) é trocado a cada salto.",
    "Estático = <b>manual</b>, não se adapta; dinâmico = <b>protocolo</b> (RIP, OSPF), se adapta a falhas.",
    "<b>Vetor distância = RIP</b> (Bellman-Ford, vizinhos, contagem ao infinito); <b>estado de enlace = OSPF</b> (inundação, Dijkstra).",
    "RFC: Internet Draft → Proposed → Draft → <b>Internet Standard</b>. ISOC → IAB → IETF/IESG (padrões) e IRTF (pesquisa); <b>IANA</b> atribui números."
  ]
}
);
BANCO.questoes.push(
{
  id: "L3Q01",
  lista: "L3",
  num: 1,
  topico: "ip",
  enunciado: "Quais as funções da camada de redes? Na arquitetura TCP/ [enunciado cortado no PDF]",
  resposta: "<p>A camada de rede leva pacotes da <b>origem ao destino final</b>, atravessando várias redes. Funções:</p><ul><li><b>Endereçamento lógico</b> e hierárquico, independente do hardware.</li><li><b>Roteamento</b>: escolher o caminho e montar as tabelas de rotas.</li><li><b>Encaminhamento</b>: repassar cada pacote à interface de saída correta.</li><li><b>Interconexão de redes heterogêneas</b>, com <b>fragmentação</b> quando o pacote excede a MTU.</li><li><b>Controle de congestionamento</b> na sub-rede.</li></ul><p>Na arquitetura <b>TCP/IP</b>, essas funções ficam na <b>camada Internet</b> (inter-rede), cumpridas pelo <b>IP</b> (datagramas sem conexão, de melhor esforço), com apoio do <b>ICMP</b> (erros e controle), do <b>ARP</b> (IP → MAC) e dos <b>protocolos de roteamento</b> (RIP, OSPF, BGP), que preenchem as tabelas.</p>",
  checklist: [
    "Leva pacotes da origem ao destino por várias redes",
    "Endereçamento lógico (IP)",
    "Roteamento e encaminhamento",
    "Fragmentação, interconexão e congestionamento",
    "TCP/IP: camada Internet, IP com ICMP, ARP e roteamento"
  ],
  chaves: [
    ["endereçamento", "endereço lógico", "endereços lógicos"],
    ["roteamento", "rota", "rotas"],
    ["encaminhamento", "encaminhar", "repasse"],
    ["fragmentação", "mtu", "congestionamento"],
    ["camada internet", "camada de internet", "inter-rede"],
    ["icmp", "arp"]
  ],
  macete: "Camada de rede = Correios: CEP (endereço lógico), rota entre agências (roteamento) e o carteiro de cada trecho (enlace).",
  itens: [
    {
      t: "mc",
      q: "Na arquitetura TCP/IP, qual camada cumpre as funções da camada de rede do OSI?",
      op: ["Camada Internet, com o IP", "Camada de transporte, com o TCP", "Camada de acesso à rede, com a Ethernet", "Camada de aplicação, com o DNS"],
      c: 0,
      exp: [
        "Certo. A camada Internet (inter-rede) corresponde à camada de rede do OSI, e o IP é o protocolo central dela.",
        "Confusão de camadas: o TCP é de transporte e cuida da comunicação fim a fim entre processos. Endereçar e rotear entre redes é do IP.",
        "A Ethernet é enlace: entrega quadros só dentro da mesma rede física. Atravessar várias redes é papel da camada Internet.",
        "O DNS é aplicação: traduz nomes em endereços IP, mas não endereça nem roteia pacotes."
      ]
    },
    {
      t: "mc",
      q: "Qual destas é uma função da camada de rede?",
      op: ["Escolher o caminho do pacote através de várias redes", "Delimitar quadros e detectar erros entre nós vizinhos", "Garantir entrega confiável e ordenada entre processos", "Converter bits em sinais elétricos ou ópticos no meio"],
      c: 0,
      exp: [
        "Certo. Roteamento entre redes é a função central da camada de rede.",
        "Isso é da camada de enlace, que atua só entre nós adjacentes, salto a salto.",
        "Isso é da camada de transporte (TCP), fim a fim entre processos. A camada de rede é de melhor esforço.",
        "Isso é da camada física. A camada de rede trabalha com pacotes e endereços lógicos."
      ]
    },
    {
      t: "vf",
      q: "O ARP apoia o IP na camada Internet: ele descobre o endereço MAC correspondente a um endereço IP da rede local.",
      c: true,
      exp: "Verdadeiro. O ARP traduz IP em MAC dentro da rede local, para que o datagrama possa ser entregue num quadro. Alguns autores o chamam de protocolo da camada 2,5."
    },
    {
      t: "vf",
      q: "Na arquitetura TCP/IP, a camada Internet confirma e retransmite os datagramas perdidos.",
      c: false,
      exp: "Falso. O IP é de melhor esforço: não confirma nem retransmite. Confiabilidade é do TCP, na camada de transporte."
    },
    {
      t: "assoc",
      q: "Associe cada protocolo da camada Internet ao seu papel",
      pares: [
        ["IP", "Transportar datagramas da origem ao destino"],
        ["ICMP", "Relatar erros e enviar mensagens de controle"],
        ["ARP", "Descobrir o MAC a partir do IP"],
        ["OSPF", "Montar as tabelas de roteamento dinamicamente"]
      ],
      exp: "O IP carrega os dados; o ICMP relata erros (TTL expirado, destino inalcançável); o ARP liga IP a MAC na rede local; protocolos de roteamento como OSPF e RIP preenchem as tabelas que o IP consulta."
    },
    {
      t: "lacuna",
      q: "Escolher os caminhos é roteamento; repassar cada pacote que chega para a interface de saída certa é ___.",
      c: ["encaminhamento", "forwarding", "repasse"],
      exp: "Roteamento decide os caminhos e monta a tabela. Encaminhamento (forwarding) é o ato de, para cada pacote, consultar a tabela e mandá-lo pela interface de saída."
    }
  ]
},
{
  id: "L3Q02",
  lista: "L3",
  num: 2,
  topico: "ip",
  enunciado: "Explique a função dos seguintes campos do cabeçalho IP: a)IHL. b)Type of Service c)Total length. d)Identification e)Fragment offset f)Time to live g)Protocol h)Header Checksum i)Source Address j)Destination Address",
  resposta: "<ul><li><b>a) IHL</b>: tamanho do cabeçalho em <b>palavras de 32 bits</b> (5 a 15 = 20 a 60 bytes); existe porque há opções.</li><li><b>b) Type of Service</b>: classe de serviço desejada (prioridade, atraso, vazão, confiabilidade); hoje DSCP/ECN.</li><li><b>c) Total length</b>: tamanho do datagrama inteiro, cabeçalho + dados, máx. <b>65.535 bytes</b>.</li><li><b>d) Identification</b>: número igual em todos os fragmentos de um datagrama, para a remontagem.</li><li><b>e) Fragment offset</b>: posição do fragmento no original, em <b>unidades de 8 bytes</b>; junto das flags <b>DF</b> (não fragmentar) e <b>MF</b> (mais fragmentos).</li><li><b>f) Time to live</b>: decrementado a cada salto; em <b>zero</b> o pacote é descartado e a origem recebe <b>ICMP</b>. Evita loops.</li><li><b>g) Protocol</b>: a quem entregar os dados: <b>1 ICMP, 6 TCP, 17 UDP</b>.</li><li><b>h) Header checksum</b>: detecta erros <b>só no cabeçalho</b>; recalculado a cada salto.</li><li><b>i) Source address</b>: IP de <b>32 bits</b> da origem.</li><li><b>j) Destination address</b>: IP de 32 bits do destino final, usado no roteamento.</li></ul>",
  checklist: [
    "IHL em palavras de 32 bits (20 a 60 bytes)",
    "Identification, flags e offset servem à fragmentação",
    "TTL decrementa por salto; zero: descarte e ICMP",
    "Protocol indica TCP/UDP/ICMP; checksum só do cabeçalho",
    "Endereços de origem e destino de 32 bits"
  ],
  chaves: [
    ["32 bits", "palavras de 32"],
    ["fragmentação", "fragmento", "fragmentos"],
    ["salto", "saltos", "hop"],
    ["descarta", "descartado", "descarte"],
    ["só o cabeçalho", "apenas o cabeçalho", "somente o cabeçalho", "só no cabeçalho"],
    ["tcp", "udp", "icmp"]
  ],
  macete: "Quatro grupos: tamanho (IHL, Total length), fragmentação (Identification, flags, offset), controle (TTL, Protocol, checksum) e endereços.",
  itens: [
    {
      t: "assoc",
      q: "Associe cada campo do cabeçalho IPv4 à sua função (parte 1)",
      pares: [
        ["IHL", "Tamanho do cabeçalho, em palavras de 32 bits"],
        ["Type of Service", "Classe de serviço desejada: prioridade, atraso, vazão"],
        ["Total length", "Tamanho do datagrama inteiro, em bytes"],
        ["Identification", "Número comum a todos os fragmentos do mesmo datagrama"],
        ["Fragment offset", "Posição do fragmento no original, em blocos de 8 bytes"]
      ],
      exp: "IHL conta palavras de 32 bits e existe porque as opções tornam o cabeçalho variável. Total length conta bytes do datagrama todo. Identification, flags e Fragment offset trabalham juntos na fragmentação."
    },
    {
      t: "assoc",
      q: "Associe cada campo do cabeçalho IPv4 à sua função (parte 2)",
      pares: [
        ["Time to live", "Contador de saltos; em zero o pacote é descartado"],
        ["Protocol", "Diz a qual protocolo superior entregar os dados"],
        ["Header checksum", "Detecção de erros só no cabeçalho, refeita a cada salto"],
        ["Source address", "IP de 32 bits de quem gerou o datagrama"],
        ["Destination address", "IP de 32 bits do destino final, usado para rotear"]
      ],
      exp: "O TTL evita loops infinitos; Protocol diz a quem entregar (1 ICMP, 6 TCP, 17 UDP); o checksum cobre só o cabeçalho e é refeito em cada roteador; os endereços têm 32 bits e não mudam no caminho (salvo NAT)."
    },
    {
      t: "lacuna",
      q: "Com IHL = 15, o valor máximo, o cabeçalho IPv4 tem ___ bytes.",
      c: ["60", "60 bytes"],
      exp: "IHL conta palavras de 32 bits (4 bytes): 15 × 4 = 60 bytes. O mínimo, IHL = 5, dá 20 bytes, o cabeçalho sem opções."
    },
    {
      t: "lacuna",
      q: "Como o campo Total length tem 16 bits, o maior datagrama IPv4 tem ___ bytes.",
      c: ["65535", "65.535", "65 535"],
      exp: "2^16 − 1 = 65.535 bytes, contando cabeçalho e dados. Na prática o tamanho fica limitado pela MTU do enlace (1500 bytes na Ethernet)."
    },
    {
      t: "lacuna",
      q: "Um datagrama cujo campo Protocol vale ___ carrega um segmento TCP.",
      c: ["6", "seis"],
      exp: "Valores clássicos: 1 = ICMP, 6 = TCP, 17 = UDP. É o campo que diz ao destino a qual protocolo entregar os dados."
    },
    {
      t: "vf",
      q: "O Header checksum do IPv4 cobre cabeçalho e dados e é calculado uma única vez, na origem.",
      c: false,
      exp: "Falso nas duas partes. Ele cobre só o cabeçalho, e cada roteador o recalcula porque o TTL muda a cada salto. Os dados ficam protegidos pelo checksum do TCP/UDP."
    }
  ]
},
{
  id: "L3Q03",
  lista: "L3",
  num: 3,
  topico: "ip",
  enunciado: "O que significa dizer que o IP não é orientado à conexão?",
  resposta: "<p>Significa que o IP <b>não estabelece conexão</b> antes de transmitir: não há fase de abertura nem de encerramento, e os roteadores <b>não guardam estado</b> sobre a comunicação.</p><p>Cada <b>datagrama</b> é tratado de forma <b>independente</b>: carrega o endereço completo de origem e destino e é roteado sozinho. Por isso, datagramas de uma mesma mensagem podem seguir <b>caminhos diferentes</b> e chegar <b>fora de ordem</b>.</p><p>É como enviar cartas pelo correio, e não fazer uma ligação telefônica (circuito). Se a aplicação precisa de conexão, ela é criada pelo <b>TCP</b>, na camada de transporte, só nas pontas.</p>",
  checklist: [
    "Não há estabelecimento nem encerramento de conexão",
    "Cada datagrama é independente e leva o endereço completo",
    "Datagramas podem seguir rotas diferentes e chegar fora de ordem",
    "Roteadores não mantêm estado da comunicação",
    "Conexão, quando necessária, fica com o TCP"
  ],
  chaves: [
    ["sem conexão", "não estabelece", "não há conexão", "nenhuma conexão"],
    ["independente", "independentes", "isoladamente"],
    ["datagrama", "datagramas"],
    ["caminhos diferentes", "rotas diferentes"],
    ["fora de ordem", "desordenados"],
    ["tcp"]
  ],
  macete: "IP é carta, não telefonema: cada envelope tem o endereço completo e vai por onde der.",
  itens: [
    {
      t: "mc",
      q: "O que faz do IP um protocolo não orientado a conexão?",
      op: ["Cada datagrama é roteado sozinho, sem abertura prévia", "Os datagramas podem se perder sem que ninguém os retransmita", "Antes dos dados, a origem reserva um caminho fixo até o destino", "O destino confirma cada datagrama antes de a origem enviar outro"],
      c: 0,
      exp: [
        "Certo. Sem fase de estabelecimento e sem estado nos roteadores: cada datagrama leva o endereço completo e segue sozinho.",
        "Isso é o melhor esforço, outra característica do IP. Sem conexão fala da ausência de abertura e de estado; melhor esforço fala da falta de garantia.",
        "Isso é circuito virtual, típico de redes orientadas a conexão. O IP não reserva caminho.",
        "Isso é confirmação do tipo pare e espere, coisa de protocolo confiável. O IP não confirma nada."
      ]
    },
    {
      t: "vf",
      q: "Dois datagramas IP enviados em sequência para o mesmo destino podem chegar em ordem invertida.",
      c: true,
      exp: "Verdadeiro. Como cada um é roteado de forma independente, podem seguir caminhos diferentes, com atrasos diferentes. Quem reordena é o TCP."
    },
    {
      t: "vf",
      q: "Antes do primeiro datagrama, o IP troca mensagens com o destino para abrir a conexão, como no three-way handshake.",
      c: false,
      exp: "Falso. O three-way handshake é do TCP, na camada de transporte. O IP envia direto, sem abrir nada."
    },
    {
      t: "vf",
      q: "Em uma rede IP, cada roteador guarda uma entrada por conexão ativa para saber por onde enviar os pacotes dela.",
      c: false,
      exp: "Falso. O roteador IP só tem uma tabela de rotas por rede de destino, sem estado de conexão. Tabela por conexão existe em redes de circuito virtual."
    },
    {
      t: "lacuna",
      q: "A unidade que o IP envia de forma independente, com o endereço completo de destino, chama-se ___.",
      c: ["datagrama", "datagrama ip", "datagramas"],
      exp: "Datagrama é o nome do pacote em serviço sem conexão: autossuficiente, como uma carta com o endereço no envelope."
    }
  ]
},
{
  id: "L3Q04",
  lista: "L3",
  num: 4,
  topico: "ip",
  enunciado: "O que significa dizer que o envio do IP é baseado no princípio do melhor esforço (“best effort”)?",
  resposta: "<p>Significa que o IP <b>tenta entregar</b> cada datagrama, mas <b>não garante</b> a entrega. Ele não faz confirmação (ACK), não retransmite e não controla a ordem.</p><p>Um datagrama pode ser <b>perdido</b> (buffer cheio, erro no cabeçalho, TTL zerado), <b>duplicado</b>, <b>atrasado</b> ou entregue <b>fora de ordem</b>, e não há garantia de banda nem de atraso (QoS). O IP não descarta à toa: só quando não consegue entregar.</p><p>Quem precisa de confiabilidade usa o <b>TCP</b>, que numera, confirma e retransmite. Quem prefere rapidez usa o UDP e tolera perdas. O ICMP pode avisar alguns erros, mas não torna o IP confiável.</p>",
  checklist: [
    "IP tenta entregar, mas não garante",
    "Pode perder, duplicar, atrasar ou desordenar datagramas",
    "Sem confirmação nem retransmissão no IP",
    "Confiabilidade fica a cargo do TCP"
  ],
  chaves: [
    ["não garante", "sem garantia", "nenhuma garantia"],
    ["perder", "perdido", "perda", "descartado"],
    ["duplicado", "duplicar", "duplicados"],
    ["fora de ordem", "desordenados"],
    ["confirmação", "retransmissão", "retransmite", "ack"],
    ["tcp"]
  ],
  macete: "Melhor esforço = carta simples: o carteiro se esforça, mas não há aviso de recebimento.",
  itens: [
    {
      t: "mc",
      q: "Qual comportamento é permitido pelo serviço de melhor esforço do IP?",
      op: ["Descartar um datagrama sem retransmiti-lo", "Retransmitir um datagrama até haver confirmação", "Reservar banda para garantir um atraso máximo", "Segurar datagramas no roteador para reordená-los"],
      c: 0,
      exp: [
        "Certo. Buffer cheio, erro no cabeçalho ou TTL zerado levam ao descarte, e o IP não retransmite.",
        "Retransmissão com confirmação é do TCP. O IP envia e esquece.",
        "Reserva de banda é garantia de QoS, justamente o que o melhor esforço não oferece.",
        "Roteador IP não reordena nada; a ordem é recuperada pelo TCP no destino."
      ]
    },
    {
      t: "vf",
      q: "Melhor esforço significa que o IP tenta retransmitir algumas vezes o datagrama perdido antes de desistir.",
      c: false,
      exp: "Falso. O IP nunca retransmite. O “esforço” é só tentar encaminhar; se o datagrama se perde, cabe ao TCP ou à aplicação perceber e reenviar."
    },
    {
      t: "vf",
      q: "Um roteador com o buffer cheio pode descartar datagramas sem violar o serviço prometido pelo IP.",
      c: true,
      exp: "Verdadeiro. O IP não promete entrega; descartar em congestionamento é comportamento normal do melhor esforço."
    },
    {
      t: "lacuna",
      q: "Sobre o IP, o protocolo de transporte que acrescenta confirmação e retransmissão é o ___.",
      c: ["TCP"],
      exp: "O TCP numera os bytes, confirma (ACK) e retransmite o que se perdeu, construindo entrega confiável em cima do IP não confiável."
    },
    {
      t: "vf",
      q: "Como o ICMP avisa a origem sobre erros, o conjunto IP + ICMP garante a entrega dos datagramas.",
      c: false,
      exp: "Falso. O ICMP só informa alguns problemas (TTL expirado, destino inalcançável) e pode nem ser enviado. Ninguém retransmite; o IP continua de melhor esforço."
    }
  ]
},
{
  id: "L3Q05",
  lista: "L3",
  num: 5,
  topico: "ip",
  enunciado: "O que é MTU e como o IPv4 lida com esta questão? E o IPv6, como lida com o MTU da rede?",
  resposta: "<p><b>MTU</b> (Maximum Transmission Unit) é o maior pacote que a camada de enlace transporta em um quadro. Ethernet: <b>1500 bytes</b>.</p><p><b>IPv4</b>: o <b>roteador fragmenta</b> o datagrama maior que a MTU de saída. Cada fragmento ganha cabeçalho próprio com o mesmo <b>Identification</b>, o <b>Fragment offset</b> (em unidades de 8 bytes) e a flag <b>MF</b>. A <b>remontagem é só no destino final</b>. Se a flag <b>DF</b> estiver ligada, o roteador descarta e envia <b>ICMP</b> à origem.</p><p><b>IPv6</b>: roteadores <b>não fragmentam</b>; descartam e enviam ICMPv6 <i>Packet Too Big</i>. A <b>origem</b> descobre a menor MTU do caminho (<b>Path MTU Discovery</b>) e, se preciso, fragmenta ela mesma com o <b>cabeçalho de extensão de fragmentação</b>. Todo enlace IPv6 deve suportar MTU mínima de <b>1280 bytes</b>.</p>",
  checklist: [
    "MTU: maior pacote que o enlace carrega (Ethernet 1500)",
    "IPv4: roteador fragmenta; só o destino final remonta",
    "DF ligado: roteador descarta e envia ICMP",
    "IPv6: roteador não fragmenta; origem usa Path MTU Discovery",
    "IPv6: cabeçalho de extensão de fragmentação; MTU mínima 1280"
  ],
  chaves: [
    ["mtu", "maximum transmission unit", "unidade máxima de transmissão"],
    ["1500"],
    ["fragmenta", "fragmentação", "fragmentos"],
    ["remonta", "remontagem", "remontados"],
    ["path mtu", "pmtud", "descoberta da mtu"],
    ["1280", "cabeçalho de extensão"]
  ],
  macete: "IPv4: o roteador corta e o destino cola. IPv6: o roteador só reclama (Packet Too Big) e a origem se vira.",
  itens: [
    {
      t: "lacuna",
      q: "A MTU de um enlace Ethernet padrão é de ___ bytes.",
      c: ["1500", "1.500", "1500 bytes"],
      exp: "A Ethernet carrega até 1500 bytes de dados por quadro. Um datagrama maior precisa ser fragmentado (IPv4) ou evitado pela origem (IPv6)."
    },
    {
      t: "mc",
      q: "No IPv4, onde os fragmentos de um datagrama são remontados?",
      op: ["Só no host de destino final", "No próximo roteador do caminho", "No último roteador antes do destino", "No primeiro roteador com MTU maior"],
      c: 0,
      exp: [
        "Certo. Os fragmentos podem seguir rotas diferentes, então só o destino recebe todos; ele junta pelo Identification e pelo offset.",
        "Roteador não remonta: os fragmentos podem nem passar todos por ele. Só o destino final remonta.",
        "Mesmo erro: nenhum roteador remonta, nem o último. A remontagem é tarefa do host de destino.",
        "Encontrar MTU maior não faz o roteador juntar fragmentos; eles seguem separados até o destino."
      ]
    },
    {
      t: "mc",
      q: "Um roteador IPv4 recebe um datagrama de 4000 bytes com DF = 1, e o enlace de saída tem MTU de 1500 bytes. O que acontece?",
      op: ["Descarta e envia ICMP à origem", "Fragmenta assim mesmo, ignorando o DF", "Descarta em silêncio, sem avisar ninguém", "Encaminha inteiro e o destino fragmenta"],
      c: 0,
      exp: [
        "Certo. DF proíbe fragmentar: o roteador descarta e manda ICMP Destination Unreachable (fragmentation needed), que a origem usa para descobrir a MTU do caminho.",
        "DF não é sugestão: com DF = 1 o roteador é proibido de fragmentar.",
        "O descarte acontece, mas com aviso: o roteador envia um ICMP dizendo que era preciso fragmentar.",
        "Datagrama maior que a MTU não cabe no quadro; e o destino nunca fragmenta, só remonta."
      ]
    },
    {
      t: "vf",
      q: "No IPv6, um roteador que recebe um pacote maior que a MTU de saída o fragmenta, como no IPv4.",
      c: false,
      exp: "Falso. No IPv6 o roteador nunca fragmenta: descarta e envia ICMPv6 Packet Too Big. A origem descobre a MTU do caminho (Path MTU Discovery) e ajusta o tamanho."
    },
    {
      t: "vf",
      q: "No IPv6, quando a origem precisa fragmentar, ela usa um cabeçalho de extensão de fragmentação.",
      c: true,
      exp: "Verdadeiro. Os campos de fragmentação saíram do cabeçalho fixo e foram para um cabeçalho de extensão, usado só pela origem quando necessário."
    },
    {
      t: "lacuna",
      q: "Todo enlace que transporta IPv6 deve suportar uma MTU mínima de ___ bytes.",
      c: ["1280", "1.280", "1280 bytes"],
      exp: "1280 bytes é o mínimo exigido pelo IPv6. Quem envia pacotes desse tamanho nunca precisa fragmentar."
    }
  ]
},
{
  id: "L3Q06",
  lista: "L3",
  num: 6,
  topico: "ip",
  enunciado: "Explique as principais características do IPv6.",
  resposta: "<ul><li><b>Endereços de 128 bits</b> (contra 32 do IPv4), escritos em hexadecimal (ex.: 2001:db8::1): espaço praticamente inesgotável.</li><li><b>Cabeçalho base fixo de 40 bytes</b>, simplificado (8 campos), o que agiliza os roteadores.</li><li>Opções em <b>cabeçalhos de extensão</b>, encadeados pelo campo Next Header.</li><li><b>Sem checksum</b> de cabeçalho: enlace e transporte já verificam erros.</li><li><b>Hop Limit</b> no lugar do TTL.</li><li><b>Flow Label</b> identifica fluxos para tratamento especial (QoS); Traffic Class indica prioridade.</li><li><b>Sem broadcast</b>: usa <b>multicast</b> e <b>anycast</b>.</li><li><b>Autoconfiguração</b> de endereços, além do DHCPv6.</li><li>Fragmentação <b>só na origem</b>.</li><li>Segurança com <b>IPsec</b> (autenticação e criptografia) prevista no projeto.</li></ul>",
  checklist: [
    "Endereços de 128 bits",
    "Cabeçalho fixo de 40 bytes, simplificado",
    "Cabeçalhos de extensão; sem checksum de cabeçalho",
    "Sem broadcast: multicast e anycast",
    "Autoconfiguração, Flow Label e IPsec"
  ],
  chaves: [
    ["128 bits", "128"],
    ["40 bytes"],
    ["extensão"],
    ["sem checksum", "não tem checksum", "eliminou o checksum"],
    ["multicast", "anycast"],
    ["autoconfiguração", "slaac", "ipsec"]
  ],
  macete: "IPv6 = endereço gigante (128 bits), cabeçalho magro (40 bytes fixos), opções em vagões (extensões) e nada de broadcast.",
  itens: [
    {
      t: "lacuna",
      q: "Um endereço IPv6 tem ___ bits.",
      c: ["128", "128 bits"],
      exp: "128 bits contra 32 do IPv4: cerca de 3,4 × 10^38 endereços, escritos em 8 grupos hexadecimais (ex.: 2001:db8::1)."
    },
    {
      t: "lacuna",
      q: "O cabeçalho base do IPv6 tem tamanho fixo de ___ bytes.",
      c: ["40", "40 bytes"],
      exp: "O cabeçalho base tem 40 bytes fixos e 8 campos. Não há IHL, porque o tamanho nunca muda; opções vão em cabeçalhos de extensão."
    },
    {
      t: "vf",
      q: "O IPv6 mantém o checksum de cabeçalho do IPv4, recalculado a cada salto junto com o Hop Limit.",
      c: false,
      exp: "Falso. O IPv6 eliminou o checksum de cabeçalho: enlace e transporte já detectam erros, e o roteador fica mais rápido sem recalculá-lo."
    },
    {
      t: "mc",
      q: "Como o IPv6 substitui o broadcast do IPv4?",
      op: ["Com multicast para o grupo de todos os nós", "Com broadcast restrito ao enlace local", "Com unicast repetido para cada host da rede", "Com o Flow Label marcando todos os destinos"],
      c: 0,
      exp: [
        "Certo. O IPv6 não tem broadcast; usa grupos multicast (como todos os nós do enlace, ff02::1) e anycast.",
        "O IPv6 não tem broadcast de nenhum tipo, nem local. Isso existe no IPv4 (ex.: 255.255.255.255).",
        "Isso não é mecanismo do protocolo. O IPv6 resolve com multicast, que só atinge quem entrou no grupo.",
        "O Flow Label identifica um fluxo para tratamento especial (QoS); não endereça destinos."
      ]
    },
    {
      t: "assoc",
      q: "Associe o campo do IPv4 ao seu equivalente no IPv6",
      pares: [
        ["Time to live", "Hop Limit"],
        ["Protocol", "Next Header"],
        ["Type of Service", "Traffic Class"],
        ["Total length", "Payload length"],
        ["Options", "Cabeçalhos de extensão"]
      ],
      exp: "Hop Limit é o TTL com nome honesto (conta saltos). Next Header aponta o protocolo superior ou o próximo cabeçalho de extensão. Payload length não conta os 40 bytes do cabeçalho base."
    },
    {
      t: "vf",
      q: "No IPv6, um host pode gerar o próprio endereço a partir do prefixo anunciado pelo roteador, sem servidor DHCP.",
      c: true,
      exp: "Verdadeiro. É a autoconfiguração sem estado (SLAAC). O DHCPv6 também existe, mas não é obrigatório."
    }
  ]
},
{
  id: "L3Q07",
  lista: "L3",
  num: 7,
  topico: "roteamento",
  enunciado: "O que é roteamento direto? Desenhe um diagrama de uma rede onde um host faça roteamento direto.",
  resposta: `<p><b>Roteamento direto</b> é a entrega de um datagrama entre duas máquinas da <b>mesma rede física</b>, sem passar por roteador. A origem faz o AND do IP de destino com a máscara e vê que o <b>prefixo de rede é igual</b> ao seu.</p><p>Então usa o <b>ARP</b> para descobrir o <b>MAC do destino</b> e envia o datagrama num quadro endereçado diretamente a ele. Todo caminho termina com uma entrega direta: o último roteador entrega direto ao host.</p><div class="diagrama"><pre>
          Rede 192.168.1.0/24

 +--------------+         +--------------+
 |    Host A    |         |    Host B    |
 | 192.168.1.10 |         | 192.168.1.20 |
 +------+-------+         +-------+------+
        |                         |
        +-------[ switch ]--------+

 A -> B:  IP destino  = 192.168.1.20
          MAC destino = MAC de B (via ARP)
</pre></div>`,
  checklist: [
    "Origem e destino na mesma rede física",
    "Mesmo prefixo de rede (IP AND máscara)",
    "Sem roteador intermediário",
    "ARP obtém o MAC do destino; quadro vai direto",
    "Diagrama com dois hosts na mesma rede"
  ],
  chaves: [
    ["mesma rede", "mesma sub-rede", "mesma rede física"],
    ["máscara", "prefixo"],
    ["arp"],
    ["mac"],
    ["sem roteador", "sem passar por roteador", "sem gateway", "sem intermediário"]
  ],
  macete: "Direto = colega na mesma sala: você chama pelo nome (MAC) e fala sem intermediário.",
  itens: [
    {
      t: "mc",
      q: "O host 192.168.1.10/24 envia um datagrama para 192.168.1.20. Para qual MAC vai o quadro?",
      op: ["MAC do host 192.168.1.20", "MAC do gateway padrão", "MAC de broadcast (FF:FF:FF:FF:FF:FF)", "MAC do switch que liga os dois"],
      c: 0,
      exp: [
        "Certo. Mesmo prefixo (192.168.1.0/24): entrega direta, com o quadro endereçado ao MAC do destino, descoberto por ARP.",
        "Gateway só entra quando o destino é de outra rede (roteamento indireto). Aqui o prefixo é o mesmo.",
        "Em broadcast vai só a consulta ARP (quem tem 192.168.1.20?). O dado vai em unicast para o MAC do destino.",
        "O switch é transparente: encaminha o quadro sem ser o destino dele. O MAC de destino é o do host."
      ]
    },
    {
      t: "mc",
      q: "Que teste o host faz para concluir que a entrega é direta?",
      op: ["Compara o prefixo do destino (IP AND máscara) com o seu", "Envia um ping e espera a resposta antes de transmitir os dados", "Consulta o DNS para saber se o destino é local", "Verifica se o TTL do datagrama ainda é maior que 1"],
      c: 0,
      exp: [
        "Certo. Se o AND do IP de destino com a máscara dá a mesma rede da interface, a entrega é direta.",
        "Ping não decide rota; o host decide pela tabela de rotas e pela máscara, sem testar nada antes.",
        "DNS traduz nomes em IPs; não diz se o IP está na rede local. Isso vem da máscara.",
        "O TTL limita saltos e evita loops; não indica se o destino está na mesma rede."
      ]
    },
    {
      t: "vf",
      q: "No roteamento direto, o quadro passa pelo roteador da rede, que o devolve ao host de destino.",
      c: false,
      exp: "Falso. Na entrega direta não há roteador: o quadro vai do MAC da origem ao MAC do destino pela própria rede (switch ou meio compartilhado)."
    },
    {
      t: "lacuna",
      q: "Para descobrir o MAC do destino na mesma rede, a origem usa o protocolo ___.",
      c: ["ARP"],
      exp: "O ARP pergunta em broadcast quem tem aquele IP; o dono responde com seu MAC, que fica guardado no cache ARP."
    },
    {
      t: "vf",
      q: "Mesmo quando há vários roteadores no caminho, a última etapa da entrega é um roteamento direto.",
      c: true,
      exp: "Verdadeiro. O último roteador está na rede do destino e entrega direto ao MAC do host. Todo caminho termina em entrega direta."
    }
  ]
},
{
  id: "L3Q08",
  lista: "L3",
  num: 8,
  topico: "roteamento",
  enunciado: "O que é roteamento indireto? Desenhe um diagrama de uma rede onde um host faça roteamento indireto.",
  resposta: `<p><b>Roteamento indireto</b> ocorre quando o destino está em <b>outra rede</b> (prefixo diferente). A origem não alcança o destino diretamente: entrega o datagrama a um <b>roteador</b> (o <b>gateway padrão</b> ou o próximo salto da tabela), que o encaminha adiante.</p><p>O quadro vai ao <b>MAC do roteador</b> (obtido por ARP do IP do gateway), mas o <b>IP de destino continua sendo o do host final</b>. A cada salto troca-se o quadro (MAC); o IP não muda.</p><div class="diagrama"><pre>
 Rede 1: 192.168.1.0/24         Rede 2: 10.0.0.0/24

 +--------------+    +-----+    +-------------+
 |    Host A    |    |     |    |    Host C   |
 | 192.168.1.10 |----|  R  |----|  10.0.0.30  |
 +--------------+    +-----+    +-------------+

 R: 192.168.1.1 (gateway de A) e 10.0.0.1
 Rede 1: MAC dst = MAC de R | IP dst = 10.0.0.30
 Rede 2: MAC dst = MAC de C | IP dst = 10.0.0.30
</pre></div>`,
  checklist: [
    "Destino em outra rede (prefixo diferente)",
    "Datagrama entregue ao roteador (gateway padrão)",
    "Quadro vai ao MAC do roteador",
    "IP de destino continua o do host final",
    "Diagrama com duas redes ligadas por roteador"
  ],
  chaves: [
    ["outra rede", "rede diferente", "redes diferentes"],
    ["roteador", "gateway"],
    ["gateway padrão", "default gateway", "próximo salto"],
    ["mac do roteador", "mac do gateway", "mac de r"],
    ["ip de destino", "ip destino", "não muda"]
  ],
  macete: "Indireto = carta para outra cidade: o envelope (IP) traz o destinatário final, mas você entrega no balcão do correio (MAC do roteador).",
  itens: [
    {
      t: "mc",
      q: "O host 192.168.1.10/24, com gateway 192.168.1.1, envia para 10.0.0.30. Quais destinos vão no quadro que sai do host?",
      op: ["MAC do roteador e IP 10.0.0.30", "MAC do roteador e IP 192.168.1.1", "MAC do host 10.0.0.30 e IP 10.0.0.30", "MAC de broadcast e IP 10.0.0.30"],
      c: 0,
      exp: [
        "Certo. O quadro vai ao próximo salto (o gateway), mas o datagrama dentro dele continua endereçado ao destino final.",
        "O IP do gateway só serve para descobrir o MAC dele via ARP; não vai no campo de destino do datagrama.",
        "A origem não consegue descobrir por ARP o MAC de quem está em outra rede: o ARP não atravessa roteadores.",
        "Broadcast não sai da rede local e não é usado para dados unicast; o quadro vai ao MAC do roteador."
      ]
    },
    {
      t: "vf",
      q: "No roteamento indireto, cada roteador troca o IP de destino do datagrama pelo IP do próximo roteador.",
      c: false,
      exp: "Falso. O IP de destino é o do host final do início ao fim (sem NAT). O que muda a cada salto é o quadro: MAC de origem e de destino."
    },
    {
      t: "vf",
      q: "Para enviar a um host de outra rede, a origem usa ARP para descobrir o MAC do gateway padrão.",
      c: true,
      exp: "Verdadeiro. O ARP é feito para o IP do gateway, que está na rede local. O MAC do host remoto nunca é consultado pela origem."
    },
    {
      t: "ordem",
      q: "Coloque na ordem o envio de A (rede 1) para C (rede 2) através do roteador R",
      seq: [
        "A compara o prefixo de C com o seu e vê que é outra rede",
        "A descobre por ARP o MAC do gateway R",
        "A envia o quadro ao MAC de R, com IP de destino de C",
        "R consulta a tabela de rotas e decrementa o TTL",
        "R descobre por ARP o MAC de C e entrega direto"
      ],
      exp: "A decide pela máscara, resolve o MAC do gateway e envia. R olha só o IP de destino, consulta a tabela, decrementa o TTL e, como C está numa rede ligada a ele, faz a entrega direta."
    },
    {
      t: "lacuna",
      q: "O roteador para onde o host envia tudo que não é da sua rede é o gateway ___.",
      c: ["padrão", "default"],
      exp: "O gateway padrão (default gateway) é a rota 0.0.0.0/0 do host: vale para qualquer destino fora da rede local."
    }
  ]
},
{
  id: "L3Q09",
  lista: "L3",
  num: 9,
  topico: "roteamento",
  enunciado: "O que é roteamento estático? O que é roteamento dinâmico?",
  resposta: "<p><b>Roteamento estático</b>: as rotas são <b>configuradas manualmente</b> pelo administrador e não mudam sozinhas. É simples, previsível e não gera tráfego de controle, mas <b>não se adapta</b> a falhas ou mudanças de topologia: se um enlace cai, alguém precisa reconfigurar. Serve para redes pequenas e para a rota padrão de redes com uma só saída.</p><p><b>Roteamento dinâmico</b>: os roteadores <b>trocam informações</b> por <b>protocolos de roteamento</b> (RIP, OSPF, BGP) e montam e atualizam as tabelas <b>automaticamente</b>, adaptando-se a falhas e mudanças de topologia (algoritmos adaptativos, no Tanenbaum). Custo: mensagens de controle, processamento e tempo de convergência. Indicado para redes grandes e com caminhos redundantes.</p>",
  checklist: [
    "Estático: rotas configuradas manualmente pelo administrador",
    "Estático não se adapta sozinho a falhas",
    "Dinâmico: tabelas atualizadas por protocolos de roteamento",
    "Dinâmico se adapta a mudanças, com custo de overhead",
    "Exemplos de protocolos: RIP, OSPF"
  ],
  chaves: [
    ["manual", "manualmente", "administrador"],
    ["não se adapta", "não muda", "fixas"],
    ["automática", "automaticamente", "adaptativo", "se adapta"],
    ["protocolo de roteamento", "protocolos de roteamento", "rip", "ospf"],
    ["falha", "falhas", "topologia"]
  ],
  macete: "Estático = mapa impresso; dinâmico = GPS com trânsito ao vivo.",
  itens: [
    {
      t: "mc",
      q: "Qual é a principal desvantagem do roteamento estático?",
      op: ["Não se adapta sozinho a falhas e mudanças de topologia", "Gera muito tráfego de controle entre os roteadores", "Exige CPU para rodar Dijkstra a cada mudança", "Sofre de contagem ao infinito sempre que um enlace cai"],
      c: 0,
      exp: [
        "Certo. Rota estática só muda quando o administrador muda. Se o enlace cai, o tráfego por ali se perde até a correção.",
        "Isso é custo do roteamento dinâmico. O estático não troca mensagem nenhuma.",
        "Dijkstra é do roteamento dinâmico por estado de enlace (OSPF). O estático não calcula nada.",
        "Contagem ao infinito é problema do vetor distância (RIP), que é dinâmico."
      ]
    },
    {
      t: "vf",
      q: "No roteamento dinâmico, o administrador digita cada rota e o protocolo apenas as copia para os vizinhos.",
      c: false,
      exp: "Falso. No dinâmico os roteadores descobrem e calculam as rotas sozinhos, trocando informações por protocolos como RIP e OSPF. O administrador só configura o protocolo."
    },
    {
      t: "vf",
      q: "Uma rede pequena com uma única saída para a Internet pode funcionar bem com uma rota estática padrão.",
      c: true,
      exp: "Verdadeiro. Com um só caminho não há o que recalcular; a rota estática é simples, segura e sem overhead."
    },
    {
      t: "mc",
      q: "Qual situação é exemplo de roteamento dinâmico?",
      op: ["Roteadores trocando tabelas pelo RIP", "Rota padrão digitada no roteador da filial", "Gateway configurado à mão em cada host", "Entradas fixas na tabela ARP do host"],
      c: 0,
      exp: [
        "Certo. Rotas aprendidas e atualizadas por protocolo de roteamento são dinâmicas.",
        "Rota digitada pelo administrador é estática, mesmo sendo a rota padrão.",
        "Gateway configurado manualmente é uma rota estática no host.",
        "A tabela ARP liga IP a MAC; não é roteamento. E entrada fixa é manual."
      ]
    },
    {
      t: "lacuna",
      q: "No Tanenbaum, os algoritmos de roteamento estático são chamados de algoritmos não ___.",
      c: ["adaptativos", "adaptativo", "adaptáveis", "adaptativas"],
      exp: "Algoritmos não adaptativos (estáticos) não usam medidas do tráfego e da topologia atuais; os adaptativos (dinâmicos) mudam as rotas conforme a rede muda."
    }
  ]
},
{
  id: "L3Q10",
  lista: "L3",
  num: 10,
  topico: "roteamento",
  enunciado: "Dê um exemplo de protocolo de roteamento por vetor distância.",
  resposta: "<p>Exemplo: <b>RIP</b> (Routing Information Protocol).</p><p>No <b>vetor distância</b>, cada roteador mantém uma tabela com a <b>distância</b> (custo) e a <b>saída</b> para cada destino e a envia <b>periodicamente só aos vizinhos</b>. Com os vetores recebidos, recalcula suas rotas pelo algoritmo de <b>Bellman-Ford</b> distribuído: distância = custo até o vizinho + distância que o vizinho anuncia.</p><p>No RIP, a métrica é o <b>número de saltos</b>, com máximo de 15 (16 = infinito), e as tabelas são trocadas a cada 30 segundos. Ponto fraco: a <b>contagem ao infinito</b>, pois boas notícias se espalham rápido e más notícias devagar. Split horizon e poison reverse atenuam o problema.</p>",
  checklist: [
    "Exemplo: RIP",
    "Cada roteador envia sua tabela de distâncias aos vizinhos",
    "Algoritmo de Bellman-Ford",
    "Métrica em saltos; 16 = infinito",
    "Problema da contagem ao infinito"
  ],
  chaves: [
    ["rip", "routing information protocol"],
    ["vizinhos", "vizinho"],
    ["bellman-ford", "bellman ford", "bellman"],
    ["saltos", "hops"],
    ["contagem ao infinito", "count to infinity"]
  ],
  macete: "Vetor distância = fofoca: você só sabe o que o vizinho te conta (RIP).",
  itens: [
    {
      t: "mc",
      q: "Qual destes é um protocolo de roteamento por vetor distância?",
      op: ["RIP", "OSPF", "IS-IS", "ICMP"],
      c: 0,
      exp: [
        "Certo. RIP: vetor distância com Bellman-Ford e métrica em saltos.",
        "OSPF é estado de enlace: inunda o estado dos enlaces e usa Dijkstra.",
        "IS-IS também é estado de enlace, parente do OSPF.",
        "ICMP não é protocolo de roteamento: só relata erros e mensagens de controle (ping, TTL expirado)."
      ]
    },
    {
      t: "lacuna",
      q: "No RIP, um destino a ___ saltos é considerado inalcançável (infinito).",
      c: ["16", "dezesseis"],
      exp: "A métrica do RIP vai até 15 saltos; 16 significa infinito. Isso limita o tamanho da rede e encurta a contagem ao infinito."
    },
    {
      t: "vf",
      q: "No vetor distância, cada roteador inunda toda a rede com o estado dos seus enlaces e monta o mapa completo da topologia.",
      c: false,
      exp: "Falso. Isso é estado de enlace (OSPF). No vetor distância o roteador manda sua tabela de distâncias só aos vizinhos e não conhece a topologia inteira."
    },
    {
      t: "mc",
      q: "Qual problema é típico do roteamento por vetor distância?",
      op: ["Contagem ao infinito após a queda de um enlace", "Inundação da rede com pacotes de estado de enlace", "Memória para guardar o mapa completo da topologia", "Custo de CPU do Dijkstra a cada mudança"],
      c: 0,
      exp: [
        "Certo. Como cada um só conhece o que o vizinho anuncia, uma rota perdida fica “quicando” entre roteadores, com custo subindo até o infinito (16 no RIP).",
        "Inundação é característica do estado de enlace, não do vetor distância.",
        "Guardar o mapa completo é do estado de enlace; o vetor distância guarda só distância e próximo salto.",
        "Dijkstra é usado pelo estado de enlace; o vetor distância usa Bellman-Ford."
      ]
    },
    {
      t: "lacuna",
      q: "O algoritmo usado pelo roteamento por vetor distância é o de ___.",
      c: ["Bellman-Ford", "Bellman Ford", "Bellman"],
      exp: "Bellman-Ford distribuído: minha distância até X = menor valor de (custo até o vizinho + distância que o vizinho anuncia até X)."
    }
  ]
},
{
  id: "L3Q11",
  lista: "L3",
  num: 11,
  topico: "roteamento",
  enunciado: "Dê um exemplo de protocolo de roteamento por estado de enlace.",
  resposta: "<p>Exemplo: <b>OSPF</b> (Open Shortest Path First). Outro: <b>IS-IS</b>.</p><p>No <b>estado de enlace</b>, cada roteador: descobre seus <b>vizinhos</b>; mede o <b>custo</b> de cada enlace; monta um <b>pacote de estado de enlace</b> com essas informações; <b>inunda</b> esse pacote para <b>todos</b> os roteadores; e, com o <b>mapa completo</b> da topologia, calcula o caminho mais curto para cada destino com o algoritmo de <b>Dijkstra</b>.</p><p>Novos pacotes são enviados quando a topologia muda. Converge mais rápido que o vetor distância e não sofre contagem ao infinito, ao custo de mais memória e CPU.</p>",
  checklist: [
    "Exemplo: OSPF (ou IS-IS)",
    "Cada roteador inunda o estado dos seus enlaces",
    "Todos conhecem o mapa completo da rede",
    "Caminho mais curto pelo algoritmo de Dijkstra"
  ],
  chaves: [
    ["ospf", "open shortest path first", "is-is"],
    ["inunda", "inundação", "flooding"],
    ["mapa", "topologia completa", "topologia"],
    ["dijkstra"],
    ["custo", "vizinhos"]
  ],
  macete: "Estado de enlace = todos recebem o mapa da cidade e cada um traça a própria rota (Dijkstra).",
  itens: [
    {
      t: "mc",
      q: "Qual destes é um protocolo de roteamento por estado de enlace?",
      op: ["OSPF", "RIP", "BGP", "ICMP"],
      c: 0,
      exp: [
        "Certo. OSPF (Open Shortest Path First) é estado de enlace e usa Dijkstra.",
        "RIP é vetor distância: troca tabelas com vizinhos e usa Bellman-Ford.",
        "BGP é vetor de caminhos (path vector), usado entre sistemas autônomos; não é estado de enlace.",
        "ICMP não é protocolo de roteamento; relata erros e mensagens de controle."
      ]
    },
    {
      t: "ordem",
      q: "Coloque na ordem os passos do roteamento por estado de enlace",
      seq: [
        "Descobrir os vizinhos e seus endereços",
        "Medir o custo até cada vizinho",
        "Montar o pacote de estado de enlace",
        "Inundar o pacote para todos os roteadores",
        "Calcular os caminhos mais curtos (Dijkstra)"
      ],
      exp: "São os cinco passos do Tanenbaum. Só depois de receber os pacotes de todos os roteadores é que cada um tem o mapa completo para rodar o Dijkstra."
    },
    {
      t: "lacuna",
      q: "No estado de enlace, cada roteador calcula os caminhos mais curtos com o algoritmo de ___.",
      c: ["Dijkstra"],
      exp: "Com o mapa completo, cada roteador roda Dijkstra tendo a si mesmo como origem e obtém o caminho mais curto para cada destino."
    },
    {
      t: "vf",
      q: "No estado de enlace, cada roteador envia sua tabela de rotas só aos vizinhos diretos.",
      c: false,
      exp: "Falso. Isso é vetor distância. No estado de enlace, o pacote com o estado dos enlaces é inundado para todos os roteadores."
    },
    {
      t: "vf",
      q: "Como todos os roteadores têm o mapa completo, o estado de enlace não sofre contagem ao infinito.",
      c: true,
      exp: "Verdadeiro. Cada roteador calcula as rotas a partir da topologia real, e não do que os vizinhos dizem; por isso converge mais rápido."
    }
  ]
},
{
  id: "L3Q12",
  lista: "L3",
  num: 12,
  topico: "roteamento",
  enunciado: "O que são e como são elaboradas as Request For Coments (RFCs)?",
  resposta: "<p><b>RFCs</b> (Request for Comments) são documentos técnicos <b>numerados</b> e públicos que descrevem os protocolos e práticas da Internet (ex.: RFC 791, o IP). RFC publicada não é alterada: correção gera uma <b>nova RFC</b>. <b>Nem toda RFC é padrão</b>: há informativas, experimentais e de boas práticas.</p><p>Elaboração: a proposta é escrita como <b>Internet Draft</b> e discutida nos grupos de trabalho abertos do <b>IETF</b>, buscando <b>consenso</b>. Aprovada pelo <b>IESG</b>, vira RFC no nível <b>Proposed Standard</b>. Com <b>implementações independentes</b> funcionando e interoperando (Tanenbaum: testadas por pelo menos dois sites independentes durante quatro meses), sobe a <b>Draft Standard</b>. Com uso amplo e estável, é declarada <b>Internet Standard</b>.</p><p><small>Desde a RFC 6410 (2011) o nível Draft Standard foi extinto, mas use os quatro estágios do Tanenbaum.</small></p>",
  checklist: [
    "Documentos técnicos numerados e públicos da Internet",
    "Começam como Internet Draft discutido no IETF",
    "Proposed Standard → Draft Standard → Internet Standard",
    "Exige consenso e implementações independentes funcionando",
    "Nem toda RFC é padrão"
  ],
  chaves: [
    ["internet draft", "rascunho"],
    ["proposed standard", "padrão proposto"],
    ["draft standard"],
    ["internet standard", "padrão da internet"],
    ["ietf", "iesg"],
    ["implementações independentes", "implementação", "consenso"]
  ],
  macete: "Rascunho → proposta → rascunho de padrão → padrão, sempre com consenso e código rodando.",
  itens: [
    {
      t: "ordem",
      q: "Coloque na ordem os estágios de uma especificação até virar padrão da Internet (Tanenbaum)",
      seq: ["Internet Draft", "Proposed Standard", "Draft Standard", "Internet Standard"],
      exp: "Internet Draft é rascunho de trabalho (ainda não é RFC). Proposed Standard já é RFC; Draft Standard exige implementações independentes funcionando; Internet Standard é o padrão maduro, que ganha número STD."
    },
    {
      t: "vf",
      q: "Toda RFC publicada é um padrão oficial da Internet.",
      c: false,
      exp: "Falso. Muitas RFCs são informativas, experimentais ou de boas práticas (BCP). Só as que completam o processo viram Internet Standard."
    },
    {
      t: "mc",
      q: "O que é exigido para uma especificação passar de Proposed Standard a Draft Standard?",
      op: ["Implementações independentes testadas e funcionando", "Votação formal entre os países membros da ISO e da ITU-T", "Aprovação do IEEE como padrão da família 802", "Um ano publicada sem receber comentários"],
      c: 0,
      exp: [
        "Certo. No Tanenbaum: implementação funcionando, testada por pelo menos dois sites independentes durante quatro meses.",
        "ISO e ITU-T são outro mundo (modelo OSI, telecom). Os padrões da Internet saem do IETF, por consenso e implementação, sem voto de países.",
        "O IEEE padroniza LANs (802.3, 802.11). Os padrões da Internet são do IETF.",
        "Não basta o tempo passar: o que conta é código rodando e interoperando."
      ]
    },
    {
      t: "vf",
      q: "Se uma RFC tem um erro, o texto é corrigido e republicado com o mesmo número.",
      c: false,
      exp: "Falso. RFC publicada não muda. Correções viram errata ou uma nova RFC, com outro número, que torna a antiga obsoleta."
    },
    {
      t: "lacuna",
      q: "As propostas que viram RFC são discutidas nos grupos de trabalho do ___.",
      c: ["IETF", "Internet Engineering Task Force"],
      exp: "O IETF reúne os grupos de trabalho abertos, organizados por áreas. A aprovação dos padrões fica com o IESG, a direção do IETF."
    }
  ]
},
{
  id: "L3Q13",
  lista: "L3",
  num: 13,
  topico: "roteamento",
  enunciado: "Qual a relação entre as seguintes organizações: Internet Society, Internet Architecture Board (IAB), Internet Engineering Steering Group (IEGS), Internet Research Task Force (IRTF) e IANA.",
  resposta: `<p>Formam a estrutura de padronização da Internet:</p><ul><li><b>Internet Society (ISOC)</b>: entidade sem fins lucrativos, <b>guarda-chuva</b> legal e financeiro das demais.</li><li><b>IAB</b>: cuida da <b>arquitetura</b> da Internet, supervisiona o IETF e o IRTF e o processo das RFCs.</li><li><b>IESG</b>: direção do <b>IETF</b>, que faz a engenharia de <b>curto prazo</b>; gerencia o processo e <b>aprova os padrões</b>.</li><li><b>IRTF</b>: <b>pesquisa de longo prazo</b>.</li><li><b>IANA</b>: <b>atribui números</b> únicos: blocos de endereços IP, portas, números de protocolo, raiz do DNS.</li></ul><div class="diagrama"><pre>
              ISOC
                |
               IAB
                |
        +-------+-------+
        |               |
   IETF / IESG     IRTF / IRSG
   padrões,        pesquisa,
   curto prazo     longo prazo

 IANA: registra os números definidos nas RFCs
</pre></div>`,
  checklist: [
    "ISOC é a organização guarda-chuva",
    "IAB supervisiona a arquitetura, o IETF e o IRTF",
    "IESG dirige o IETF e aprova os padrões",
    "IRTF: pesquisa de longo prazo",
    "IANA atribui números: IPs, portas, protocolos, DNS"
  ],
  chaves: [
    ["isoc", "internet society", "guarda-chuva"],
    ["arquitetura"],
    ["curto prazo", "engenharia", "aprova"],
    ["longo prazo", "pesquisa"],
    ["números", "portas", "endereços ip", "atribui"]
  ],
  macete: "ISOC é a casa, IAB o arquiteto, IETF/IESG os engenheiros do agora, IRTF os pesquisadores do futuro e IANA o cartório dos números.",
  itens: [
    {
      t: "assoc",
      q: "Associe cada organização ao seu papel",
      pares: [
        ["ISOC", "Guarda-chuva sem fins lucrativos das demais"],
        ["IAB", "Supervisão da arquitetura da Internet"],
        ["IESG", "Direção do IETF e aprovação dos padrões"],
        ["IRTF", "Pesquisa de longo prazo"],
        ["IANA", "Atribuição de números: IPs, portas, protocolos"]
      ],
      exp: "Do mais geral ao mais específico: a ISOC abriga; o IAB cuida da arquitetura; o IESG dirige o IETF e aprova padrões; o IRTF pesquisa o longo prazo; a IANA mantém os registros de números."
    },
    {
      t: "vf",
      q: "O IRTF cuida da engenharia de curto prazo e o IETF, da pesquisa de longo prazo.",
      c: false,
      exp: "Falso, está invertido. IETF = engenharia de curto prazo (padrões); IRTF = pesquisa de longo prazo."
    },
    {
      t: "mc",
      q: "Quem atribui os números de porta bem conhecidos e os valores do campo Protocol do IP?",
      op: ["IANA", "IESG", "IRTF", "IEEE"],
      c: 0,
      exp: [
        "Certo. A IANA mantém os registros de números: portas, números de protocolo, blocos de endereços IP e a raiz do DNS.",
        "O IESG aprova os padrões que definem esses números, mas o registro e a atribuição são da IANA.",
        "O IRTF faz pesquisa de longo prazo; não atribui números.",
        "O IEEE atribui os prefixos de endereço MAC (OUI) dos fabricantes, não portas nem números de protocolo da Internet."
      ]
    },
    {
      t: "mc",
      q: "Qual é a posição do IAB na estrutura?",
      op: ["Sob a ISOC, supervisiona a arquitetura e orienta IETF e IRTF", "Acima da ISOC, como órgão de governo que regula toda a Internet", "Dentro do IRTF, como um grupo de pesquisa em arquitetura", "Ao lado da IANA, distribuindo blocos de endereços IP"],
      c: 0,
      exp: [
        "Certo. O IAB é o comitê técnico de arquitetura ligado à ISOC e supervisiona os rumos do IETF e do IRTF.",
        "Nenhuma dessas entidades é governo, e a ISOC é o guarda-chuva acima do IAB, não abaixo.",
        "É o contrário: o IAB orienta o IRTF, que é quem faz a pesquisa.",
        "Distribuir blocos de IP é papel da IANA (e dos registros regionais, como o LACNIC), não do IAB."
      ]
    },
    {
      t: "vf",
      q: "O IESG é formado pelos diretores de área do IETF e gerencia o processo de padronização.",
      c: true,
      exp: "Verdadeiro. O IESG é a direção do IETF: formado pelos diretores de área, gerencia o processo e aprova os padrões."
    }
  ]
}
);
