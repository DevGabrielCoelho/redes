window.BANCO = window.BANCO || { topicos: [], questoes: [] };

BANCO.topicos.push(
  {
    id: "fundamentos",
    lista: "L1",
    ordem: 1,
    titulo: "Fundamentos de redes",
    resumo: "Como classificar redes (tecnologia de transmissão e escala), tipos de serviço, comutação e multiplexação.",
    aula: [
      {
        titulo: "Mapa do tópico",
        html: "<p>Cinco perguntas organizam a primeira parte da lista:</p><ul><li><b>Como o pacote chega?</b> Difusão (todos ouvem) ou ponto-a-ponto (de par em par).</li><li><b>Qual o tamanho da rede?</b> LAN, MAN ou WAN.</li><li><b>É preciso combinar antes?</b> Serviço orientado ou não orientado a conexão.</li><li><b>Como o caminho é usado?</b> Comutação por circuitos, mensagens ou pacotes.</li><li><b>Como vários dividem um meio?</b> Multiplexação FDM, TDM e WDM.</li></ul>"
      },
      {
        titulo: "Difusão × ponto-a-ponto",
        html: "<p><b>Difusão</b> é o alto-falante do aeroporto: um <b>único canal</b>, todo mundo escuta, e só reage quem teve o nome chamado. No pacote, um <b>campo de endereço</b> indica o destino; as outras máquinas descartam. Permite <b>broadcast</b> (todos) e <b>multicast</b> (um grupo).</p><p><b>Ponto-a-ponto</b> é o bilhete passado de carteira em carteira até o destinatário: várias ligações entre <b>pares</b> de máquinas, o pacote visita nós intermediários e escolher a rota (<b>roteamento</b>) importa. Um transmissor e um receptor: <b>unicast</b>.</p><p><small>Tendência: redes pequenas usam difusão; grandes, ponto-a-ponto. Não confunda com P2P (peer-to-peer) de aplicações.</small></p>"
      },
      {
        titulo: "LAN, MAN e WAN",
        html: "<p>O critério é a <b>escala</b>, isto é, a distância coberta.</p><table><thead><tr><th>Tipo</th><th>Alcance</th><th>Exemplo</th></tr></thead><tbody><tr><td>LAN</td><td>sala, prédio, campus (até ~1 km)</td><td>Ethernet 802.3, Wi-Fi 802.11</td></tr><tr><td>MAN</td><td>cidade (~10 km)</td><td>TV a cabo, WiMAX 802.16</td></tr><tr><td>WAN</td><td>país ou continente</td><td>rede de operadora ligando filiais</td></tr></tbody></table><p>LAN: privada, rápida, pouco atraso, poucos erros. WAN: hosts ligados por uma <b>sub-rede</b> de linhas de transmissão e roteadores. A Internet é uma rede de redes.</p>"
      },
      {
        titulo: "Orientado × não orientado a conexão",
        html: "<p><b>Orientado a conexão</b> segue o modelo do <b>telefone</b>: estabelecer, usar, liberar. A conexão age como um <b>tubo</b>: o que entra primeiro sai primeiro, e parâmetros podem ser negociados na abertura.</p><p><b>Não orientado</b> segue o modelo do <b>correio</b>: cada carta leva o endereço completo e viaja sozinha. Duas cartas para o mesmo destino podem chegar invertidas. Cada mensagem independente é um <b>datagrama</b>.</p><p>Pegadinha: conexão não é sinônimo de confiabilidade. Voz digitalizada pode usar conexão sem confirmação; carta registrada é datagrama com confirmação.</p>"
      },
      {
        titulo: "Comutação: circuitos, mensagens, pacotes",
        html: "<table><thead><tr><th>Comutação</th><th>Como funciona</th><th>Onde</th></tr></thead><tbody><tr><td>Circuitos</td><td>reserva um caminho fim a fim antes de falar; fica dedicado até desligar</td><td>telefonia convencional</td></tr><tr><td>Mensagens</td><td>bloco inteiro, sem limite de tamanho, guardado e repassado nó a nó (<i>store-and-forward</i>)</td><td>telegramas antigos</td></tr><tr><td>Pacotes</td><td>dados quebrados em pacotes de tamanho máximo; também <i>store-and-forward</i>, mas em pipeline</td><td>Internet</td></tr></tbody></table><p>Circuito: banda garantida, mas desperdiçada no silêncio. Pacotes: banda compartilhada, eficiente para tráfego em rajadas, porém com fila e atraso variável.</p>"
      },
      {
        titulo: "Multiplexação",
        html: "<p>Multiplexar é fazer vários canais dividirem <b>um único meio</b>: o <b>mux</b> junta na origem, o <b>demux</b> separa no destino.</p><ul><li><b>FDM</b> (frequência): cada canal tem sua faixa o tempo todo, com <b>bandas de guarda</b> entre elas. Como as faixas de uma rodovia. Ex.: rádio FM.</li><li><b>TDM</b> (tempo): cada canal usa a banda toda durante seu <b>slot</b>, em rodízio. Como um semáforo. Ex.: portadora T1 (24 canais, 1,544 Mbps).</li><li><b>WDM</b> (comprimento de onda): FDM com luz na fibra, uma cor por canal.</li><li>Extra: <b>CDM</b> (código): todos ao mesmo tempo na mesma faixa, separados por códigos ortogonais (CDMA do celular 3G).</li></ul>"
      }
    ],
    revisao: [
      "Difusão: <b>um canal compartilhado</b>, todos recebem e o <b>endereço</b> decide quem processa. Ponto-a-ponto: <b>pares de máquinas</b> e <b>roteamento</b>.",
      "LAN, MAN e WAN se classificam pela <b>escala</b>: prédio/campus, cidade, país/continente.",
      "Orientado a conexão = <b>telefone</b> (estabelece, usa, libera; chega em ordem). Não orientado = <b>correio</b> (cada carta com endereço completo).",
      "<b>Internet = comutação por pacotes</b>; <b>telefonia convencional = comutação por circuitos</b>; mensagens = <b>store-and-forward</b> do bloco inteiro.",
      "Multiplexação: <b>FDM</b> divide frequência, <b>TDM</b> divide tempo, <b>WDM</b> divide comprimento de onda na fibra."
    ]
  },
  {
    id: "modelos",
    lista: "L1",
    ordem: 2,
    titulo: "Modelo OSI, TCP/IP e IEEE 802",
    resumo: "O modelo OSI da ISO, suas sete camadas e como ele se relaciona com o TCP/IP e com o IEEE 802.",
    aula: [
      {
        titulo: "Mapa do tópico",
        html: "<p>Rede é complexa demais para um protocolo só. A solução é dividir em <b>camadas</b>: cada uma oferece um <b>serviço</b> à de cima e conversa com a camada par do outro lado por um <b>protocolo</b>.</p><ul><li><b>OSI</b>: modelo de referência da ISO, 7 camadas. Vale pelo vocabulário.</li><li><b>TCP/IP</b>: a pilha que a Internet usa, 4 camadas.</li><li><b>IEEE 802</b>: padrões de LAN e MAN, só camadas 1 e 2.</li></ul><p>Analogia: correspondência entre empresas. O diretor dita, a secretária formata, o malote leva; cada nível só fala com o de baixo e com seu par na outra empresa.</p>"
      },
      {
        titulo: "ISO e o modelo OSI",
        html: "<p>A <b>ISO</b> (International Organization for Standardization) propôs o <b>OSI</b> (Open Systems Interconnection): interconexão de <b>sistemas abertos</b>, isto é, de fabricantes diferentes.</p><p>O OSI <b>não é uma arquitetura</b>: diz <i>o que</i> cada camada faz, não <i>qual</i> protocolo usar. Seus protocolos não vingaram; o TCP/IP venceu. O modelo sobreviveu como linguagem: “switch é camada 2”, “roteador é camada 3”.</p><p>Maior contribuição: separar <b>serviço</b> (o que a camada oferece), <b>interface</b> (como acessá-la) e <b>protocolo</b> (regras entre pares).</p>"
      },
      {
        titulo: "As sete camadas",
        html: "<table><thead><tr><th>#</th><th>Camada</th><th>Pergunta que resolve</th></tr></thead><tbody><tr><td>7</td><td>Aplicação</td><td>Qual serviço o usuário quer?</td></tr><tr><td>6</td><td>Apresentação</td><td>Em que formato vão os dados?</td></tr><tr><td>5</td><td>Sessão</td><td>Quem fala agora? De onde retomo?</td></tr><tr><td>4</td><td>Transporte</td><td>Chegou tudo, em ordem, de processo a processo?</td></tr><tr><td>3</td><td>Rede</td><td>Qual caminho entre as redes?</td></tr><tr><td>2</td><td>Enlace</td><td>O quadro chegou sem erro ao vizinho?</td></tr><tr><td>1</td><td>Física</td><td>Como o bit vira sinal no meio?</td></tr></tbody></table><p>Unidades: bit (1), <b>quadro</b> (2), <b>pacote</b> (3), <b>segmento</b> (4). Camadas 1 a 3: salto a salto. Da 4 para cima: <b>fim a fim</b>.</p>"
      },
      {
        titulo: "OSI × TCP/IP",
        html: "<p>O TCP/IP nasceu dos protocolos e só depois virou modelo. No Tanenbaum ele tem 4 camadas:</p><table><thead><tr><th>OSI</th><th>TCP/IP</th></tr></thead><tbody><tr><td>5, 6, 7</td><td>Aplicação (HTTP, SMTP, DNS)</td></tr><tr><td>4</td><td>Transporte (TCP, UDP)</td></tr><tr><td>3</td><td>Inter-redes (IP)</td></tr><tr><td>1, 2</td><td>Host/rede</td></tr></tbody></table><p>Sessão e apresentação somem: a aplicação que precisar de formatação ou criptografia faz isso sozinha. A camada host/rede é quase vazia no modelo: só exige que o host consiga enviar pacotes IP pelo meio.</p>"
      },
      {
        titulo: "IEEE 802: LLC e MAC",
        html: "<p>O projeto <b>IEEE 802</b> padroniza LANs e MANs e só mexe nas camadas <b>1 e 2</b>. Ele parte o enlace em duas subcamadas:</p><ul><li><b>LLC</b> (Logical Link Control, 802.2): parte de cima, igual para todas as redes 802; esconde as diferenças e dá interface única à camada de rede.</li><li><b>MAC</b> (Medium Access Control): parte de baixo, decide quem usa o meio; muda por tecnologia: 802.3 Ethernet (CSMA/CD), 802.5 Token Ring, 802.11 Wi-Fi (CSMA/CA).</li></ul><p>Cada padrão MAC traz sua <b>física</b>. Analogia: LLC é o balcão único de atendimento; MAC é a transportadora de cada tecnologia.</p>"
      }
    ],
    revisao: [
      "O OSI foi concebido pela <b>ISO</b>; vale como <b>modelo de referência</b>, não como pilha de protocolos usada.",
      "Camadas de baixo para cima: <b>Física, Enlace, Rede, Transporte, Sessão, Apresentação, Aplicação</b>.",
      "TCP/IP: <b>aplicação</b> (= OSI 5+6+7), <b>transporte</b>, <b>inter-redes</b> (IP), <b>host/rede</b> (= OSI 1+2).",
      "IEEE 802 cobre só <b>física e enlace</b>; enlace = <b>LLC</b> (802.2, em cima) + <b>MAC</b> (802.3, 802.11, embaixo).",
      "Transporte é a primeira camada <b>fim a fim</b>; rede <b>roteia</b>; enlace entrega <b>quadros</b> ao vizinho."
    ]
  }
);

BANCO.questoes.push(
  {
    id: "L1Q01",
    lista: "L1",
    num: 1,
    topico: "fundamentos",
    enunciado: "Qual a diferença entre rede de difusão e rede ponto-a-ponto? Dê exemplos de redes que se enquadram em cada uma das duas categorias.",
    resposta: "<p><b>Rede de difusão</b>: há um <b>único canal de comunicação compartilhado</b> por todas as máquinas. O pacote enviado por uma é recebido por todas; um <b>campo de endereço</b> indica o destinatário, que o processa, e as demais o ignoram. Permite <b>broadcast</b> e <b>multicast</b>.</p><p><b>Rede ponto-a-ponto</b>: formada por <b>muitas conexões entre pares de máquinas</b>. O pacote pode passar por <b>máquinas intermediárias</b> até o destino e, como há vários caminhos possíveis, o <b>roteamento</b> é importante (unicast).</p><p><b>Exemplos de difusão</b>: Ethernet clássica em barramento coaxial ou com hub, Wi-Fi (IEEE 802.11), rede de satélite.<br><b>Exemplos ponto-a-ponto</b>: WAN com linhas dedicadas entre roteadores, enlace PPP entre dois roteadores, backbone da Internet.</p><p>Em geral, redes pequenas usam difusão e redes grandes, ponto-a-ponto.</p>",
    checklist: [
      "Difusão: um único canal compartilhado por todas as máquinas",
      "Todos recebem; o campo de endereço indica o destinatário",
      "Ponto-a-ponto: conexões entre pares de máquinas",
      "Pacote passa por nós intermediários; roteamento é importante",
      "Exemplo de cada categoria"
    ],
    chaves: [
      ["difusão", "broadcast"],
      ["compartilhado", "compartilhada", "canal único", "único canal"],
      ["ponto-a-ponto", "ponto a ponto"],
      ["roteamento", "rota", "roteador", "roteadores", "intermediárias", "intermediários"],
      ["endereço", "endereçamento"],
      ["ethernet", "wi-fi", "wifi", "802.11", "satélite", "wan"]
    ],
    macete: "Difusão é o alto-falante do aeroporto; ponto-a-ponto é o bilhete passado de carteira em carteira.",
    itens: [
      {
        t: "mc",
        q: "Em uma rede de difusão, o que acontece quando uma máquina envia um pacote?",
        op: [
          "Todas as máquinas recebem; só a indicada no campo de endereço o processa",
          "O pacote passa por máquinas intermediárias, que escolhem a rota até o destino",
          "Só o destinatário recebe, pois cada par de máquinas tem seu próprio canal",
          "Todas as máquinas recebem e todas processam o conteúdo do pacote"
        ],
        c: 0,
        exp: [
          "Correto: o canal é único e compartilhado; o endereço no pacote diz quem deve processá-lo, e as demais o ignoram.",
          "Isso descreve a rede ponto-a-ponto: lá o pacote visita nós intermediários e o roteamento importa. Na difusão, todos ouvem o mesmo canal.",
          "Canal próprio para cada par é característica da rede ponto-a-ponto. Na difusão o canal é um só, compartilhado por todos.",
          "Todos recebem, mas não processam: cada máquina confere o endereço e descarta o pacote que não é seu (salvo broadcast ou multicast do seu grupo)."
        ]
      },
      {
        t: "vf",
        q: "Em uma rede ponto-a-ponto, encontrar boas rotas é importante, porque o pacote pode passar por várias máquinas intermediárias e há mais de um caminho possível.",
        c: true,
        exp: "Verdadeiro. Rede ponto-a-ponto são muitas conexões entre pares; da origem ao destino o pacote pode atravessar vários nós, e o roteamento escolhe o caminho."
      },
      {
        t: "vf",
        q: "Rede ponto-a-ponto, nessa classificação, é o mesmo que rede peer-to-peer (P2P), como o BitTorrent.",
        c: false,
        exp: "Falso. Aqui ponto-a-ponto é tecnologia de transmissão: enlaces ligando pares de máquinas. Peer-to-peer é uma arquitetura de aplicação, em que cada computador age como cliente e servidor, e roda sobre qualquer tipo de rede."
      },
      {
        t: "mc",
        q: "Qual destes é exemplo de rede ponto-a-ponto?",
        op: [
          "Linhas dedicadas ligando os roteadores de uma WAN",
          "Rede Wi-Fi (IEEE 802.11) de um escritório",
          "Ethernet em barramento coaxial (10Base2)",
          "Rede de satélite com várias estações no solo"
        ],
        c: 0,
        exp: [
          "Correto: cada linha liga exatamente dois roteadores, e o pacote vai de roteador em roteador até o destino.",
          "No Wi-Fi todas as estações compartilham o mesmo canal de rádio e escutam o que é transmitido: é difusão.",
          "No barramento coaxial todas as estações estão no mesmo cabo e recebem todos os quadros: é o exemplo clássico de difusão.",
          "O satélite retransmite para toda a área de cobertura, e todas as estações no solo recebem: é difusão."
        ]
      },
      {
        t: "assoc",
        q: "Associe cada modo de envio ao destinatário",
        pares: [
          ["Unicast", "Uma única máquina específica"],
          ["Broadcast", "Todas as máquinas da rede"],
          ["Multicast", "Um grupo (subconjunto) de máquinas"]
        ],
        exp: "A difusão permite broadcast e multicast com um único envio. Um transmissor e um receptor (unicast) é o caso típico da rede ponto-a-ponto."
      },
      {
        t: "lacuna",
        q: "Como regra geral, redes pequenas e geograficamente localizadas tendem a usar ___, enquanto redes maiores costumam ser ponto-a-ponto.",
        c: ["difusão", "broadcast"],
        exp: "Num prédio é barato todos compartilharem um canal; num país, não dá para todos ouvirem o mesmo meio, então se usam enlaces entre pares e roteamento. Há exceções, mas essa é a tendência citada por Tanenbaum."
      }
    ]
  },
  {
    id: "L1Q02",
    lista: "L1",
    num: 2,
    topico: "fundamentos",
    enunciado: "Defina LAN, MAN e WAN ?",
    resposta: "<p>A classificação é pela <b>escala</b> (área geográfica coberta).</p><ul><li><b>LAN</b> (Local Area Network, rede local): rede privada em uma sala, prédio ou <b>campus</b> (até ~1 km). Alta taxa de transmissão, <b>baixo atraso</b> e poucos erros. Ex.: Ethernet (IEEE 802.3), Wi-Fi (IEEE 802.11).</li><li><b>MAN</b> (Metropolitan Area Network): abrange uma <b>cidade</b> (~10 km), interligando LANs. Ex.: rede de TV a cabo, WiMAX (IEEE 802.16).</li><li><b>WAN</b> (Wide Area Network): abrange um <b>país ou continente</b>. Os hosts são ligados por uma <b>sub-rede de comunicação</b> formada por linhas de transmissão e <b>roteadores</b>, em geral de uma operadora. Ex.: rede que liga as filiais de uma empresa em vários estados.</li></ul>",
    checklist: [
      "Critério: abrangência geográfica (escala)",
      "LAN: prédio ou campus, rápida, baixo atraso",
      "MAN: cidade; ex.: TV a cabo",
      "WAN: país ou continente, com roteadores e linhas",
      "Um exemplo de cada tipo"
    ],
    chaves: [
      ["lan", "local area network", "rede local"],
      ["man", "metropolitan", "metropolitana"],
      ["wan", "wide area network", "longa distância"],
      ["prédio", "campus", "edifício", "sala"],
      ["cidade", "metrópole"],
      ["país", "continente", "países"]
    ],
    macete: "Local, Metropolitana, Wide (larga): prédio, cidade, país.",
    itens: [
      {
        t: "ordem",
        q: "Ordene as redes da menor para a maior abrangência geográfica",
        seq: ["PAN", "LAN", "MAN", "WAN"],
        exp: "O critério é a escala: PAN cobre poucos metros, LAN até ~1 km (prédio, campus), MAN ~10 km (cidade), WAN de centenas a milhares de km (país, continente)."
      },
      {
        t: "mc",
        q: "Uma rede de TV a cabo que cobre uma cidade inteira é exemplo típico de:",
        op: ["MAN", "LAN", "WAN", "PAN"],
        c: 0,
        exp: [
          "Correto: MAN abrange uma cidade, e a TV a cabo é o exemplo clássico do Tanenbaum.",
          "LAN fica restrita a uma sala, prédio ou campus, até cerca de 1 km. Uma cidade inteira já é MAN.",
          "WAN cobre país ou continente. Uma única cidade é escala metropolitana (MAN).",
          "PAN é a rede pessoal, de poucos metros (ex.: Bluetooth entre celular e fone)."
        ]
      },
      {
        t: "mc",
        q: "Qual característica é típica de uma LAN?",
        op: [
          "Alta taxa de transmissão, baixo atraso e poucos erros",
          "Sub-rede de roteadores de operadora espalhada por um país",
          "Cobertura de uma cidade, interligando redes de vários bairros",
          "Alcance pessoal de poucos metros, como o Bluetooth"
        ],
        c: 0,
        exp: [
          "Correto: a distância curta permite alta velocidade, pouco atraso e poucos erros; em geral a rede é privada.",
          "Isso descreve uma WAN: hosts ligados por uma sub-rede de linhas de transmissão e roteadores, normalmente de operadora.",
          "Isso é uma MAN, de escala metropolitana. A LAN fica em uma sala, prédio ou campus.",
          "Isso é PAN (rede pessoal). A LAN vai de uma sala até um campus inteiro."
        ]
      },
      {
        t: "lacuna",
        q: "Em uma WAN, os hosts são interligados por uma ___ de comunicação, formada por linhas de transmissão e roteadores.",
        c: ["sub-rede", "subrede", "sub rede"],
        exp: "Termo do Tanenbaum: a sub-rede transporta as mensagens entre hosts, como o sistema telefônico transporta a voz. Seus componentes são as linhas de transmissão e os elementos de comutação (roteadores)."
      },
      {
        t: "vf",
        q: "A classificação em LAN, MAN e WAN usa como critério a tecnologia de transmissão (difusão ou ponto-a-ponto).",
        c: false,
        exp: "Falso. LAN, MAN e WAN se classificam pela escala (distância coberta). Difusão × ponto-a-ponto é o outro critério, o da tecnologia de transmissão."
      },
      {
        t: "assoc",
        q: "Associe cada padrão IEEE ao tipo de rede",
        pares: [
          ["IEEE 802.3 (Ethernet)", "LAN cabeada"],
          ["IEEE 802.11 (Wi-Fi)", "LAN sem fio"],
          ["IEEE 802.16 (WiMAX)", "MAN sem fio"]
        ],
        exp: "Ethernet e Wi-Fi são as LANs típicas. O 802.16 foi criado para acesso banda larga sem fio em escala metropolitana."
      }
    ]
  },
  {
    id: "L1Q03",
    lista: "L1",
    num: 3,
    topico: "modelos",
    enunciado: "O modelo OSI foi concebido por qual organização de padronização? Por que o modelo OSI é importante para ser estudado?",
    resposta: "<p>O modelo OSI foi concebido pela <b>ISO</b> (International Organization for Standardization). OSI significa <b>Open Systems Interconnection</b>: interconexão de <b>sistemas abertos</b>, ou seja, de equipamentos de fabricantes diferentes.</p><p>É importante estudá-lo porque:</p><ul><li>é o <b>modelo de referência</b>: divide a comunicação em <b>7 camadas</b> com funções bem definidas;</li><li>dá um <b>vocabulário comum</b> (“switch de camada 2”, “roteador de camada 3”) para descrever, projetar e diagnosticar redes;</li><li>torna explícita a distinção entre <b>serviço, interface e protocolo</b>;</li><li>serve de base para <b>comparar arquiteturas</b>, como o TCP/IP.</li></ul><p>Seus protocolos quase não são usados, mas o modelo continua sendo a referência no estudo de redes.</p>",
    checklist: [
      "Organização: ISO",
      "OSI = Open Systems Interconnection (sistemas abertos)",
      "Modelo de referência com 7 camadas",
      "Vocabulário comum para descrever e comparar redes",
      "Separa serviço, interface e protocolo"
    ],
    chaves: [
      ["iso", "international organization for standardization", "international standards organization"],
      ["referência"],
      ["sistemas abertos", "open systems"],
      ["camadas", "camada"],
      ["vocabulário", "comparar", "comparação"],
      ["serviço", "interface", "protocolo"]
    ],
    macete: "ISO fez o OSI: as mesmas três letras, embaralhadas.",
    itens: [
      {
        t: "mc",
        q: "Qual organização concebeu o modelo OSI?",
        op: ["ISO", "IEEE", "IETF", "EIA/TIA"],
        c: 0,
        exp: [
          "Correto: a ISO (International Organization for Standardization) propôs o modelo de referência OSI.",
          "O IEEE criou o projeto 802 (Ethernet, Wi-Fi), que cobre só as camadas física e de enlace.",
          "A IETF padroniza os protocolos TCP/IP da Internet por meio das RFCs, não o modelo OSI.",
          "A EIA/TIA padroniza cabeamento estruturado (como T568A e T568B), não modelos de camadas."
        ]
      },
      {
        t: "lacuna",
        q: "OSI é a sigla de Open Systems ___.",
        c: ["Interconnection", "Interconexão"],
        exp: "Open Systems Interconnection: interconexão de sistemas abertos, isto é, sistemas abertos à comunicação com outros, de qualquer fabricante."
      },
      {
        t: "mc",
        q: "Por que o modelo OSI é importante para ser estudado?",
        op: [
          "É o modelo de referência que dá vocabulário comum para descrever e comparar redes",
          "É a pilha de protocolos que roda nos sistemas operacionais e na Internet atual",
          "Define os cabos, conectores e pinagens usados nas redes locais",
          "Especifica exatamente qual protocolo cada camada deve usar"
        ],
        c: 0,
        exp: [
          "Correto: o OSI organiza a rede em 7 camadas e virou a linguagem comum do estudo de redes, mesmo sem seus protocolos terem sido adotados.",
          "A pilha usada na Internet é a TCP/IP. Os protocolos OSI quase não são usados; o que sobreviveu foi o modelo.",
          "Cabos e conectores são assunto de padrões como EIA/TIA e IEEE 802, na camada física. O OSI é um modelo geral, não especificação de cabeamento.",
          "O OSI diz o que cada camada faz, não quais protocolos usar. Por isso Tanenbaum diz que ele não é, por si só, uma arquitetura de rede."
        ]
      },
      {
        t: "vf",
        q: "Chamar um switch de “equipamento de camada 2” e um roteador de “camada 3” é usar o vocabulário do modelo OSI.",
        c: true,
        exp: "Verdadeiro. Mesmo em redes TCP/IP, as camadas são numeradas pelo OSI: enlace = 2, rede = 3. Esse vocabulário comum é um dos motivos para estudá-lo."
      },
      {
        t: "vf",
        q: "A distinção entre serviço, interface e protocolo foi tornada explícita pelo TCP/IP; o OSI não faz essa separação.",
        c: false,
        exp: "Falso. É o contrário: separar serviço (o que a camada oferece), interface (como a camada de cima o acessa) e protocolo (regras entre camadas pares) é a maior contribuição do OSI. O TCP/IP original não fazia essa distinção com clareza."
      }
    ]
  },
  {
    id: "L1Q04",
    lista: "L1",
    num: 4,
    topico: "modelos",
    enunciado: "Quais são e qual função de cada uma das camadas do modelo OSI? Dê 2 exemplos protocolos utilizados em cada camada.",
    resposta: "<p>De baixo para cima:</p><table><thead><tr><th>Camada</th><th>Função</th><th>Protocolos</th></tr></thead><tbody><tr><td>1 Física</td><td>Transmite <b>bits</b> pelo meio: sinais, tensões, conectores, taxa.</td><td>RS-232, 10BASE-T</td></tr><tr><td>2 Enlace</td><td>Monta <b>quadros</b>, detecta erros, controla fluxo e acesso ao meio entre vizinhos.</td><td>Ethernet (802.3), PPP</td></tr><tr><td>3 Rede</td><td><b>Endereçamento lógico</b> e <b>roteamento</b> de pacotes entre redes.</td><td>IP, ICMP</td></tr><tr><td>4 Transporte</td><td>Comunicação <b>fim a fim</b> entre processos: segmentação, confiabilidade, controle de fluxo.</td><td>TCP, UDP</td></tr><tr><td>5 Sessão</td><td>Abre e encerra sessões; <b>controle de diálogo</b> e sincronização.</td><td>RPC, NetBIOS</td></tr><tr><td>6 Apresentação</td><td><b>Formato dos dados</b>: codificação, compressão, criptografia.</td><td>XDR, MIME</td></tr><tr><td>7 Aplicação</td><td>Serviços de rede para o <b>usuário</b>.</td><td>HTTP, SMTP</td></tr></tbody></table>",
    checklist: [
      "Sete camadas na ordem correta",
      "Função de cada camada",
      "Dois protocolos por camada",
      "Transporte fim a fim; rede roteia; enlace trata quadros"
    ],
    chaves: [
      ["física"],
      ["enlace"],
      ["transporte", "tcp", "udp"],
      ["sessão"],
      ["apresentação"],
      ["aplicação", "http"]
    ],
    macete: "Fica Esperto, Redes Têm Sete Andares Altos: Física, Enlace, Rede, Transporte, Sessão, Apresentação, Aplicação.",
    itens: [
      {
        t: "ordem",
        q: "Coloque as camadas do modelo OSI de baixo (camada 1) para cima (camada 7)",
        seq: ["Física", "Enlace de dados", "Rede", "Transporte", "Sessão", "Apresentação", "Aplicação"],
        exp: "Mnemônico: Fica Esperto, Redes Têm Sete Andares Altos. As três de baixo levam os dados salto a salto; da transporte para cima a conversa é fim a fim."
      },
      {
        t: "assoc",
        q: "Associe cada protocolo à camada OSI em que ele atua",
        pares: [
          ["HTTP", "Aplicação"],
          ["TCP", "Transporte"],
          ["IP", "Rede"],
          ["PPP", "Enlace de dados"],
          ["RS-232", "Física"]
        ],
        exp: "HTTP é serviço para o usuário; TCP garante entrega fim a fim; IP endereça e roteia; PPP monta quadros num enlace ponto-a-ponto; RS-232 define sinais elétricos e pinos."
      },
      {
        t: "assoc",
        q: "Associe cada função à camada OSI responsável",
        pares: [
          ["Controle de diálogo e sincronização (pontos de retomada)", "Sessão"],
          ["Codificação, compressão e criptografia dos dados", "Apresentação"],
          ["Roteamento de pacotes entre redes", "Rede"],
          ["Entrega fim a fim entre processos, com controle de fluxo", "Transporte"],
          ["Montagem de quadros e detecção de erros entre vizinhos", "Enlace de dados"]
        ],
        exp: "Sessão organiza o diálogo; apresentação cuida do formato; rede escolhe o caminho; transporte liga processo a processo; enlace entrega o quadro ao nó vizinho sem erro."
      },
      {
        t: "mc",
        q: "Qual é a primeira camada (de baixo para cima) em que a conversa é fim a fim, entre origem e destino, sem os roteadores intermediários participarem?",
        op: ["Transporte", "Rede", "Enlace de dados", "Sessão"],
        c: 0,
        exp: [
          "Correto: a partir da transporte, a camada da origem conversa diretamente com a do destino. Nas camadas 1 a 3, cada máquina conversa com seu vizinho imediato.",
          "A camada de rede é processada em cada roteador do caminho (salto a salto); por isso não é fim a fim.",
          "O enlace atua entre nós vizinhos ligados pelo mesmo meio; é local, não fim a fim.",
          "A sessão também é fim a fim, mas não é a primeira: a transporte, abaixo dela, já é."
        ]
      },
      {
        t: "mc",
        q: "Em qual camada ficam o endereço físico (MAC) e o controle de acesso ao meio?",
        op: ["Enlace de dados", "Física", "Rede", "Transporte"],
        c: 0,
        exp: [
          "Correto: o enlace monta quadros com endereço MAC e, em meios compartilhados, a subcamada MAC decide quem transmite.",
          "A física trata de bits e sinais (tensão, pinos, taxa), sem nenhum endereço.",
          "A camada de rede usa o endereço lógico (IP), que vale entre redes. O MAC só vale dentro do enlace.",
          "A transporte identifica processos por portas (TCP/UDP), não máquinas por MAC."
        ]
      },
      {
        t: "lacuna",
        q: "A unidade de dados da camada de enlace é o ___.",
        c: ["quadro", "frame"],
        exp: "Física: bit; enlace: quadro; rede: pacote; transporte: segmento."
      }
    ]
  },
  {
    id: "L1Q05",
    lista: "L1",
    num: 5,
    topico: "modelos",
    enunciado: "Faça um desenho que relaciona o modelo OSI com o modelo TCP/IP.",
    resposta: `<div class="diagrama"><pre>        OSI                        TCP/IP
+------------------+     +-------------------------+
| 7 Aplicação      |     |                         |
+------------------+     | Aplicação               |
| 6 Apresentação   | --> | (HTTP, SMTP, DNS, FTP)  |
+------------------+     |                         |
| 5 Sessão         |     |                         |
+------------------+     +-------------------------+
| 4 Transporte     | --> | Transporte (TCP, UDP)   |
+------------------+     +-------------------------+
| 3 Rede           | --> | Inter-redes (IP, ICMP)  |
+------------------+     +-------------------------+
| 2 Enlace         |     | Host/rede               |
+------------------+ --> | (acesso à rede:         |
| 1 Física         |     |  Ethernet, Wi-Fi)       |
+------------------+     +-------------------------+</pre></div><p>O OSI tem <b>7 camadas</b> e o TCP/IP, <b>4</b>. <b>Sessão</b> e <b>apresentação</b> não existem no TCP/IP: suas funções ficam dentro da <b>aplicação</b>. A <b>transporte</b> corresponde à transporte (TCP, UDP), e a <b>rede</b> corresponde à <b>inter-redes</b> (IP). <b>Enlace</b> e <b>física</b> formam a camada <b>host/rede</b> (acesso à rede), que o TCP/IP quase não especifica: só exige que o host consiga enviar pacotes IP pelo meio.</p>`,
    checklist: [
      "OSI com 7 camadas ao lado do TCP/IP com 4",
      "Sessão, apresentação e aplicação ↔ aplicação",
      "Transporte ↔ transporte; rede ↔ inter-redes (IP)",
      "Enlace e física ↔ host/rede (acesso à rede)"
    ],
    chaves: [
      ["aplicação"],
      ["transporte"],
      ["inter-redes", "inter-rede", "internet", "camada de rede"],
      ["host/rede", "host-rede", "acesso à rede", "interface de rede"],
      ["sessão", "apresentação"]
    ],
    macete: "Sete vira quatro: as três de cima viram uma (aplicação), as duas de baixo viram uma (host/rede), o meio fica igual.",
    itens: [
      {
        t: "assoc",
        q: "Associe as camadas do OSI à camada correspondente do TCP/IP",
        pares: [
          ["Aplicação, apresentação e sessão", "Aplicação"],
          ["Transporte", "Transporte"],
          ["Rede", "Inter-redes"],
          ["Enlace de dados e física", "Host/rede"]
        ],
        exp: "O TCP/IP tem 4 camadas. As três de cima do OSI viram a aplicação; as duas de baixo viram host/rede (também chamada acesso à rede)."
      },
      {
        t: "ordem",
        q: "Ordene as camadas do modelo TCP/IP de baixo para cima",
        seq: ["Host/rede", "Inter-redes", "Transporte", "Aplicação"],
        exp: "Host/rede liga o host ao meio; inter-redes (IP) roteia; transporte (TCP, UDP) entrega fim a fim; aplicação (HTTP, SMTP, DNS) atende o usuário."
      },
      {
        t: "mc",
        q: "No modelo TCP/IP, onde ficam as funções das camadas de sessão e apresentação do OSI?",
        op: [
          "Dentro da camada de aplicação, a cargo de cada aplicação",
          "Na camada de transporte, implementadas pelo TCP",
          "Em duas camadas próprias, iguais às do OSI",
          "Na camada host/rede, junto com o enlace"
        ],
        c: 0,
        exp: [
          "Correto: o TCP/IP não tem essas camadas; a aplicação que precisar de formatação, criptografia ou controle de diálogo implementa isso ela mesma.",
          "O TCP cuida de entrega confiável e ordenada, não do formato dos dados nem do controle de diálogo.",
          "O TCP/IP tem só 4 camadas; sessão e apresentação não existem nele como camadas separadas.",
          "Host/rede corresponde a física + enlace do OSI; não tem nada de sessão ou apresentação."
        ]
      },
      {
        t: "vf",
        q: "A camada inter-redes do TCP/IP corresponde à camada de rede do OSI e tem o IP como protocolo principal.",
        c: true,
        exp: "Verdadeiro. Ela entrega pacotes IP da origem ao destino, atravessando várias redes, e faz o roteamento."
      },
      {
        t: "vf",
        q: "O modelo TCP/IP detalha as camadas física e de enlace tanto quanto o OSI.",
        c: false,
        exp: "Falso. O TCP/IP praticamente não define a camada host/rede: só exige que o host consiga se ligar à rede e enviar pacotes IP. Ethernet, Wi-Fi etc. são padronizados fora dele (ex.: IEEE 802)."
      },
      {
        t: "lacuna",
        q: "O modelo de referência TCP/IP tem ___ camadas.",
        c: ["4", "quatro"],
        exp: "Host/rede, inter-redes, transporte e aplicação. Alguns livros (o próprio Tanenbaum, para organizar os capítulos) usam um modelo híbrido de 5 camadas, separando física e enlace, mas o TCP/IP em si tem 4."
      }
    ]
  },
  {
    id: "L1Q06",
    lista: "L1",
    num: 6,
    topico: "modelos",
    enunciado: "Faça um desenho que relaciona o modelo OSI com o modelo IEEE 802.",
    resposta: `<div class="diagrama"><pre>        OSI                         IEEE 802
+------------------+
| 7 Aplicação      |
+------------------+
| 6 Apresentação   |        Camadas 3 a 7:
+------------------+        fora do escopo
| 5 Sessão         |        do IEEE 802
+------------------+
| 4 Transporte     |
+------------------+
| 3 Rede           |
+------------------+     +----------------------------+
|                  |     | LLC (IEEE 802.2)           |
|                  |     | Controle de enlace lógico  |
| 2 Enlace         | --> +----------------------------+
|                  |     | MAC (802.3, 802.11 ...)    |
|                  |     | Controle de acesso ao meio |
+------------------+     +----------------------------+
| 1 Física         | --> | Física (de cada padrão)    |
+------------------+     +----------------------------+</pre></div><p>O IEEE 802 padroniza apenas as camadas <b>física</b> e de <b>enlace</b>. O enlace é dividido em duas subcamadas: <b>LLC</b> (Logical Link Control, IEEE 802.2), superior e <b>comum a todas as redes 802</b>, que oferece interface única à camada de rede; e <b>MAC</b> (Medium Access Control), inferior, que controla o <b>acesso ao meio</b> e é específica de cada padrão: 802.3 Ethernet (CSMA/CD), 802.5 Token Ring, 802.11 Wi-Fi. Cada padrão define também sua camada física.</p>`,
    checklist: [
      "IEEE 802 cobre só física e enlace",
      "Enlace dividido em LLC (em cima) e MAC (embaixo)",
      "LLC = 802.2, comum a todas as redes 802",
      "MAC específica de cada padrão: 802.3, 802.11",
      "Camadas 3 a 7 ficam fora do 802"
    ],
    chaves: [
      ["llc", "logical link control", "controle de enlace lógico", "controle lógico de enlace"],
      ["mac", "medium access control", "controle de acesso ao meio"],
      ["física"],
      ["enlace"],
      ["802.2", "802.3", "802.11"]
    ],
    macete: "LLC é o balcão único; MAC é a transportadora de cada tecnologia; física é a estrada.",
    itens: [
      {
        t: "ordem",
        q: "Ordene, de cima para baixo, as partes definidas pelo IEEE 802",
        seq: ["LLC (controle de enlace lógico)", "MAC (controle de acesso ao meio)", "Física"],
        exp: "A LLC fica no topo e conversa com a camada de rede; abaixo dela, a MAC controla o acesso ao meio; embaixo, a física transmite os bits."
      },
      {
        t: "assoc",
        q: "Associe cada padrão IEEE 802 ao que ele define",
        pares: [
          ["802.2", "LLC (controle de enlace lógico)"],
          ["802.3", "Ethernet (CSMA/CD)"],
          ["802.5", "Token Ring"],
          ["802.11", "LAN sem fio (Wi-Fi)"]
        ],
        exp: "O 802.2 é a LLC comum a todos; 802.3, 802.5 e 802.11 são subcamadas MAC (cada uma com sua física) de tecnologias diferentes."
      },
      {
        t: "mc",
        q: "Quais camadas do modelo OSI o IEEE 802 padroniza?",
        op: [
          "Física e enlace, com o enlace dividido em LLC e MAC",
          "Enlace e rede, pois define o endereçamento das LANs",
          "Apenas a física: cabos, conectores e sinais",
          "Da física até a transporte, como pilha completa de LAN"
        ],
        c: 0,
        exp: [
          "Correto: o 802 vai só até a camada 2. Rede (IP) e acima ficam fora dele.",
          "O endereço do 802 é o MAC, de camada 2. Endereçamento lógico (IP) e roteamento são da camada 3, fora do 802.",
          "Além da física, o 802 define o enlace (LLC e MAC), incluindo formato de quadro e método de acesso ao meio.",
          "O 802 não define rede nem transporte; sobre ele roda, por exemplo, o TCP/IP."
        ]
      },
      {
        t: "mc",
        q: "Qual subcamada esconde as diferenças entre Ethernet, Token Ring e Wi-Fi e oferece interface única à camada de rede?",
        op: ["LLC", "MAC", "Física", "Inter-redes (IP)"],
        c: 0,
        exp: [
          "Correto: a LLC (802.2) é comum a todas as redes 802 e dá à camada de rede a mesma interface, seja qual for o meio.",
          "A MAC é justamente a parte que muda de uma tecnologia para outra (CSMA/CD, passagem de token, CSMA/CA).",
          "A física também é específica de cada padrão (par trançado, fibra, rádio).",
          "A inter-redes é do TCP/IP (camada 3) e fica acima do 802; ela usa a interface que a LLC oferece."
        ]
      },
      {
        t: "vf",
        q: "No IEEE 802, a subcamada MAC fica acima da LLC e é igual para todas as tecnologias de LAN.",
        c: false,
        exp: "Falso. A MAC fica embaixo, junto da física, e é específica de cada padrão (802.3, 802.11...). A LLC fica em cima e é comum a todos."
      },
      {
        t: "lacuna",
        q: "O método de acesso ao meio CSMA/CD da Ethernet é definido na subcamada ___.",
        c: ["MAC", "Medium Access Control", "Media Access Control", "controle de acesso ao meio"],
        exp: "MAC = Medium Access Control (controle de acesso ao meio). Ela decide quem transmite num meio compartilhado: CSMA/CD na Ethernet, passagem de token no Token Ring, CSMA/CA no Wi-Fi."
      }
    ]
  },
  {
    id: "L1Q07",
    lista: "L1",
    num: 7,
    topico: "fundamentos",
    enunciado: "Explique o que são serviços orientados a conexão e não orientados à conexão. Dê exemplos (analógicas) ilustrativos de cada um deles?",
    resposta: "<p><b>Serviço orientado a conexão</b>: baseado no <b>sistema telefônico</b>. O usuário <b>estabelece a conexão</b>, <b>usa</b> e depois <b>libera</b>. A conexão funciona como um <b>tubo</b>: os dados chegam <b>na ordem em que foram enviados</b>, e parâmetros podem ser negociados na abertura. Analogia: uma ligação telefônica (discar, o outro atender, conversar, desligar). Exemplo em redes: <b>TCP</b>.</p><p><b>Serviço não orientado a conexão</b>: baseado no <b>sistema postal</b>. Cada mensagem (<b>datagrama</b>) carrega o <b>endereço completo</b> do destino e é encaminhada <b>independentemente</b> das outras, sem acordo prévio. As mensagens podem chegar <b>fora de ordem</b> ou se perder. Analogia: enviar várias cartas pelo correio; a segunda pode chegar antes da primeira. Exemplo em redes: <b>UDP</b> e <b>IP</b>.</p>",
    checklist: [
      "Orientado: estabelece, usa e libera a conexão",
      "Orientado: dados chegam na ordem enviada",
      "Não orientado: cada mensagem com endereço completo, independente",
      "Não orientado: pode chegar fora de ordem",
      "Analogias: telefone e correio"
    ],
    chaves: [
      ["orientado a conexão", "orientados a conexão", "orientado à conexão"],
      ["não orientado", "não orientados", "sem conexão"],
      ["telefone", "telefônico", "ligação", "telefonema"],
      ["correio", "carta", "cartas", "postal"],
      ["ordem"],
      ["tcp", "udp", "datagrama"]
    ],
    macete: "Conexão é telefone (alô, conversa, tchau); sem conexão é carta (cada uma com endereço, chega quando chegar).",
    itens: [
      {
        t: "ordem",
        q: "Coloque na ordem as fases de um serviço orientado a conexão",
        seq: ["Estabelecer a conexão", "Transferir os dados", "Liberar a conexão"],
        exp: "É a ligação telefônica: discar e o outro atender, conversar, desligar. No TCP: handshake de três vias, troca de segmentos, encerramento."
      },
      {
        t: "mc",
        q: "Qual analogia descreve um serviço não orientado a conexão?",
        op: [
          "Mandar várias cartas pelo correio, cada uma com o endereço completo",
          "Fazer uma ligação telefônica: discar, conversar e desligar",
          "Alugar uma linha exclusiva entre duas filiais da empresa",
          "Uma esteira em que as peças saem na ordem em que entraram"
        ],
        c: 0,
        exp: [
          "Correto: cada carta viaja sozinha, sem acordo prévio, e pode chegar antes ou depois das outras.",
          "A ligação telefônica é a analogia do serviço orientado a conexão: há estabelecimento, uso e liberação.",
          "Linha exclusiva é um caminho dedicado combinado antes do uso, ou seja, conexão (e comutação por circuitos).",
          "Ordem garantida é a propriedade de tubo da conexão. No serviço não orientado as mensagens podem chegar fora de ordem."
        ]
      },
      {
        t: "vf",
        q: "Em um serviço não orientado a conexão, as mensagens sempre chegam na mesma ordem em que foram enviadas.",
        c: false,
        exp: "Falso. Cada mensagem é encaminhada independentemente; uma pode atrasar e a seguinte chegar antes. Quem preserva a ordem é o serviço orientado a conexão."
      },
      {
        t: "vf",
        q: "No serviço não orientado a conexão, cada mensagem precisa carregar o endereço completo do destino.",
        c: true,
        exp: "Verdadeiro. Como não há conexão estabelecida, nada foi combinado antes; o endereço completo vai em cada mensagem (datagrama), como em cada carta."
      },
      {
        t: "vf",
        q: "Todo serviço orientado a conexão é confiável e todo serviço não orientado a conexão é não confiável.",
        c: false,
        exp: "Falso. Conexão e confiabilidade são independentes. Voz digitalizada pode usar conexão sem confirmação; carta registrada é um datagrama com confirmação (sem conexão e confiável)."
      },
      {
        t: "lacuna",
        q: "Na Internet, o protocolo de transporte não orientado a conexão é o ___.",
        c: ["UDP"],
        exp: "O UDP envia datagramas sem estabelecer conexão. O TCP é o orientado a conexão (handshake antes, encerramento depois)."
      }
    ]
  },
  {
    id: "L1Q08",
    lista: "L1",
    num: 8,
    topico: "fundamentos",
    enunciado: "Defina comutação por circuitos, mensagem e pacotes. A Internet utiliza qual tipo de comutação? E o sistema telefônico convencional?",
    resposta: "<ul><li><b>Comutação por circuitos</b>: antes de transmitir, estabelece-se um <b>caminho dedicado fim a fim</b>, com recursos reservados durante toda a comunicação, mesmo quando ocioso. Depois de montado, não há fila e os dados chegam em ordem.</li><li><b>Comutação por mensagens</b>: não há caminho prévio. A <b>mensagem inteira</b>, sem limite de tamanho, é <b>armazenada e retransmitida</b> (store-and-forward) nó a nó até o destino. Foi usada nos antigos telegramas.</li><li><b>Comutação por pacotes</b>: a mensagem é dividida em <b>pacotes de tamanho máximo limitado</b>, também com store-and-forward. Os enlaces são compartilhados, e o primeiro pacote segue antes de o segundo chegar, reduzindo o atraso.</li></ul><p>A <b>Internet</b> usa <b>comutação por pacotes</b>. O <b>sistema telefônico convencional</b> usa <b>comutação por circuitos</b>.</p>",
    checklist: [
      "Circuitos: caminho dedicado reservado antes de transmitir",
      "Mensagens: mensagem inteira armazenada e retransmitida nó a nó",
      "Pacotes: dados divididos em pacotes de tamanho limitado",
      "Internet: comutação por pacotes",
      "Telefonia convencional: comutação por circuitos"
    ],
    chaves: [
      ["circuito", "circuitos"],
      ["mensagem", "mensagens"],
      ["pacote", "pacotes"],
      ["dedicado", "reservado", "reserva"],
      ["armazena", "armazenada", "store-and-forward", "store and forward"],
      ["telefone", "telefônico", "telefonia"]
    ],
    macete: "Circuito é estrada fechada só para você; mensagem é o caminhão inteiro parando em cada depósito; pacote é a carga dividida em carros que seguem sem esperar uns pelos outros.",
    itens: [
      {
        t: "mc",
        q: "Qual tipo de comutação reserva um caminho fim a fim antes de transmitir qualquer dado?",
        op: ["Comutação por circuitos", "Comutação por mensagens", "Comutação por pacotes"],
        c: 0,
        exp: [
          "Correto: o caminho é montado e reservado antes da transmissão e fica dedicado até o fim da chamada.",
          "Na comutação por mensagens não há caminho prévio: a mensagem inteira é armazenada e repassada nó a nó.",
          "Na comutação por pacotes não há reserva: os pacotes disputam os enlaces com outros fluxos e são encaminhados à medida que chegam."
        ]
      },
      {
        t: "assoc",
        q: "Associe cada tipo de comutação à sua característica",
        pares: [
          ["Circuitos", "Caminho dedicado durante toda a comunicação"],
          ["Mensagens", "Bloco inteiro, sem limite de tamanho, guardado em cada nó"],
          ["Pacotes", "Blocos de tamanho máximo limitado, enlaces compartilhados"]
        ],
        exp: "Circuitos reserva o caminho. Mensagens e pacotes usam store-and-forward, mas pacotes limita o tamanho do bloco e permite pipeline."
      },
      {
        t: "lacuna",
        q: "A Internet utiliza comutação por ___.",
        c: ["pacotes", "pacote"],
        exp: "A Internet é uma rede de datagramas IP: cada pacote é encaminhado pelos roteadores sem reserva de caminho."
      },
      {
        t: "vf",
        q: "O sistema telefônico convencional usa comutação por pacotes, já que a voz é digitalizada nas centrais.",
        c: false,
        exp: "Falso. A telefonia convencional usa comutação por circuitos: ao discar, um caminho é reservado até o fim da ligação. Digitalizar a voz (PCM, TDM) não muda isso."
      },
      {
        t: "vf",
        q: "Na comutação por circuitos, a capacidade reservada fica ocupada mesmo nos silêncios da conversa.",
        c: true,
        exp: "Verdadeiro. O circuito é exclusivo da chamada; a banda não usada não pode ser aproveitada por outros. É o desperdício que a comutação por pacotes evita."
      },
      {
        t: "mc",
        q: "Qual vantagem a comutação por pacotes tem sobre a comutação por mensagens?",
        op: [
          "O primeiro pacote é repassado antes de o segundo chegar, reduzindo o atraso",
          "Reserva banda de ponta a ponta, garantindo atraso constante",
          "Garante que os pacotes cheguem sempre na ordem de envio",
          "Dispensa armazenar os dados nos nós intermediários"
        ],
        c: 0,
        exp: [
          "Correto: limitar o tamanho do bloco permite pipeline entre os nós e evita que uma mensagem enorme monopolize um enlace.",
          "Reserva fim a fim e atraso constante são características da comutação por circuitos.",
          "Com datagramas, os pacotes podem seguir rotas diferentes e chegar fora de ordem; quem reordena é a camada de transporte.",
          "Pacotes também são store-and-forward: cada roteador recebe o pacote inteiro antes de repassá-lo."
        ]
      }
    ]
  },
  {
    id: "L1Q09",
    lista: "L1",
    num: 9,
    topico: "fundamentos",
    enunciado: "O que é multiplexação? Quais as três técnicas de multiplexação usualmente utilizadas?",
    resposta: "<p><b>Multiplexação</b> é a técnica que permite transmitir <b>vários sinais (canais) simultaneamente por um único meio</b> de transmissão, compartilhando sua capacidade. O <b>multiplexador</b> combina os sinais na origem e o <b>demultiplexador</b> os separa no destino.</p><p>As três técnicas usuais:</p><ul><li><b>FDM</b> (multiplexação por divisão de frequência): a banda do meio é dividida em <b>faixas de frequência</b>, uma por canal, separadas por bandas de guarda. Ex.: rádio FM, TV.</li><li><b>TDM</b> (divisão de tempo): cada canal usa toda a banda durante um <b>intervalo de tempo (slot)</b>, em revezamento. Ex.: telefonia digital T1/E1.</li><li><b>WDM</b> (divisão de comprimento de onda): FDM aplicada à <b>fibra óptica</b>; cada canal usa um <b>comprimento de onda</b> (cor de luz) diferente.</li></ul><p><small>Extra: CDM (divisão por código), base do CDMA: todos transmitem juntos na mesma faixa, separados por códigos ortogonais.</small></p>",
    checklist: [
      "Vários sinais compartilham um único meio",
      "FDM: divisão por frequência",
      "TDM: divisão por tempo (slots)",
      "WDM: comprimentos de onda em fibra óptica"
    ],
    chaves: [
      ["multiplexação", "multiplexar", "multiplexador"],
      ["fdm", "frequência"],
      ["tdm", "tempo"],
      ["wdm", "comprimento de onda", "comprimentos de onda"],
      ["único meio", "mesmo meio", "compartilhar", "compartilhamento", "compartilhando"],
      ["fibra"]
    ],
    macete: "Frequência, Tempo, Onda: FDM divide a faixa, TDM divide o relógio, WDM divide a cor da luz.",
    itens: [
      {
        t: "mc",
        q: "O que é multiplexação?",
        op: [
          "Transmitir vários sinais ao mesmo tempo por um único meio compartilhado",
          "Dividir uma mensagem em pacotes de tamanho máximo limitado",
          "Converter o sinal digital em analógico para enviar pela linha",
          "Escolher a melhor rota entre a origem e o destino"
        ],
        c: 0,
        exp: [
          "Correto: o multiplexador combina os sinais na origem e o demultiplexador os separa no destino.",
          "Isso é a comutação por pacotes, não a multiplexação.",
          "Isso é modulação, papel do modem. Pode ser usada junto com a multiplexação, mas é outra coisa.",
          "Isso é roteamento, função da camada de rede."
        ]
      },
      {
        t: "assoc",
        q: "Associe cada técnica de multiplexação ao recurso que ela divide",
        pares: [
          ["FDM", "Frequência (faixas)"],
          ["TDM", "Tempo (slots)"],
          ["WDM", "Comprimento de onda da luz"],
          ["CDM", "Código (sequências ortogonais)"]
        ],
        exp: "FDM: cada um na sua faixa o tempo todo. TDM: cada um com a banda toda na sua vez. WDM: FDM com luz na fibra. CDM: todos juntos, separados por código."
      },
      {
        t: "mc",
        q: "Várias rádios FM de uma cidade transmitem ao mesmo tempo, cada uma em sua frequência. Isso é:",
        op: ["FDM", "TDM", "WDM", "CDM"],
        c: 0,
        exp: [
          "Correto: cada estação ocupa uma faixa do espectro o tempo todo.",
          "Na TDM os canais se revezam no tempo, usando toda a banda; as rádios FM transmitem continuamente.",
          "WDM é a versão óptica da FDM, com comprimentos de onda de luz em fibra. Rádio FM é sinal de radiofrequência no ar.",
          "Na CDM todos usam a mesma faixa ao mesmo tempo, separados por códigos. As rádios FM estão em frequências diferentes."
        ]
      },
      {
        t: "lacuna",
        q: "A WDM é, na prática, uma forma de ___ aplicada à luz em fibras ópticas.",
        c: ["FDM", "multiplexação por divisão de frequência", "divisão de frequência", "multiplexação por frequência"],
        exp: "Comprimento de onda e frequência descrevem a mesma coisa (λ = c/f). Cada canal usa uma cor de luz; um prisma ou grade de difração junta e separa as cores."
      },
      {
        t: "vf",
        q: "Na TDM, cada canal transmite continuamente em sua própria faixa de frequência.",
        c: false,
        exp: "Falso. Isso é FDM. Na TDM cada canal usa toda a banda, mas só durante seu intervalo de tempo (slot), em revezamento."
      },
      {
        t: "vf",
        q: "Na FDM, deixam-se bandas de guarda entre as faixas para evitar interferência entre canais vizinhos.",
        c: true,
        exp: "Verdadeiro. A banda de guarda é uma folga de frequência sem uso entre canais; desperdiça um pouco de espectro, mas evita que um canal invada o outro."
      }
    ]
  }
);
