window.BANCO = window.BANCO || { topicos: [], questoes: [] };

BANCO.topicos.push(
  {
    id: "acesso",
    lista: "L2",
    ordem: 5,
    titulo: "Enlace e acesso ao meio",
    resumo: "Funções da camada de enlace, controle de fluxo, ALOHA, slotted ALOHA, CSMA e a leitura dos gráficos de eficiência da Ethernet.",
    aula: [
      {
        titulo: "Mapa: o que a camada de enlace faz",
        html: `<p>A camada de enlace leva <b>quadros</b> de uma máquina até a <b>vizinha</b>, pelo mesmo enlace. Ela tem cinco tarefas:</p><ul><li><b>serviço à camada de rede</b> (com ou sem conexão, com ou sem confirmação);</li><li><b>enquadramento</b>;</li><li><b>controle de erros</b>;</li><li><b>controle de fluxo</b>;</li><li><b>controle de acesso ao meio</b> (subcamada MAC), quando o canal é compartilhado.</li></ul><p>Neste tópico: as tarefas, os protocolos de acesso (ALOHA e CSMA) e a leitura dos gráficos de eficiência da Ethernet (Figuras 5 e 6).</p>`
      },
      {
        titulo: "Quadros, erros e fluxo",
        html: `<p><b>Enquadramento</b>: a camada física entrega só bits; o enlace marca onde cada quadro começa e termina (contagem de caracteres, bytes de flag com inserção de bytes, flags de bits com inserção de bits).</p><p><b>Erros</b>: o CRC detecta; códigos como Hamming corrigem. Confirmação, temporizador e número de sequência garantem a retransmissão sem duplicar quadros.</p><p><b>Fluxo</b>: pense num copo embaixo da torneira. Se a torneira (transmissor) for mais rápida que o copo esvazia (receptor), transborda. O receptor avisa quando pode receber mais: stop-and-wait ou janela deslizante.</p>`
      },
      {
        titulo: "ALOHA puro × slotted ALOHA",
        html: `<p>Canal de difusão é uma sala onde só uma pessoa pode falar por vez. Se duas falam juntas, ninguém entende: <b>colisão</b>.</p><table><thead><tr><th></th><th>ALOHA puro</th><th>Slotted ALOHA</th></tr></thead><tbody><tr><td>Quando transmite</td><td>a qualquer momento</td><td>só no início do slot</td></tr><tr><td>Período vulnerável</td><td>2 tempos de quadro</td><td>1 tempo de quadro</td></tr><tr><td>Vazão</td><td>S = G·e^(−2G)</td><td>S = G·e^(−G)</td></tr><tr><td>Máximo</td><td>1/2e ≈ 18,4% (G = 0,5)</td><td>1/e ≈ 36,8% (G = 1)</td></tr><tr><td>Exige</td><td>nada</td><td>relógios sincronizados</td></tr></tbody></table><p><small>G = tentativas por tempo de quadro; S = quadros com sucesso por tempo de quadro.</small></p>`
      },
      {
        titulo: "CSMA: escutar antes de falar",
        html: `<p>É a regra da conversa educada: ouvir se alguém está falando antes de abrir a boca. As variantes mudam o que fazer com o canal <b>ocupado</b>:</p><table><thead><tr><th>Variante</th><th>Comportamento</th></tr></thead><tbody><tr><td>1-persistente</td><td>fica escutando e transmite assim que o canal libera</td></tr><tr><td>Não persistente</td><td>espera um tempo aleatório e escuta de novo</td></tr><tr><td>p-persistente</td><td>canal com slots: slot livre → transmite com prob. p, adia com q = 1 − p</td></tr></tbody></table><p><b>CSMA/CD</b> acrescenta a detecção de colisão: a estação para de transmitir ao perceber a colisão e espera um backoff exponencial binário. É o da Ethernet, em versão 1-persistente.</p>`
      },
      {
        titulo: "Lendo os gráficos de eficiência",
        html: `<p>Duas regras explicam as Figuras 5 e 6:</p><ul><li><b>Mais estações</b> → mais disputa e colisões → eficiência <b>cai</b>. Mas não vai a zero: a disputa custa em média ≈ e slots por quadro.</li><li><b>Quadro maior</b> → a disputa gasta o mesmo tempo, mas fica diluída → eficiência <b>sobe</b>.</li></ul><p>Fórmula da lista: <b>eficiência = vazão real / vazão ideal × 100%</b>. Exemplo na Figura 6: 20 hosts com quadros de 64 B dão ≈ 8,99 Mbps em 10 Mbps, logo ≈ 90%.</p><p>Analogia: a parada no pedágio custa o mesmo para um ônibus lotado e para um carro com uma pessoa; o ônibus leva mais gente por parada.</p>`
      }
    ],
    revisao: [
      "Enlace: <b>enquadramento</b>, <b>controle de erros</b>, <b>controle de fluxo</b>, <b>serviço à camada de rede</b> e <b>acesso ao meio (MAC)</b>.",
      "Controle de fluxo protege o <b>receptor lento</b>; controle de congestionamento protege a <b>rede</b>.",
      "ALOHA puro: vulnerável <b>2 quadros</b>, máximo <b>18,4%</b>. Slotted: vulnerável <b>1 quadro</b>, máximo <b>36,8%</b>, exige sincronização.",
      "p-persistente: slot livre → transmite com <b>p</b>, adia com <b>q = 1 − p</b>.",
      "Mais estações → eficiência cai; <b>quadro maior → eficiência maior</b>. Eficiência = vazão real / vazão ideal × 100%."
    ]
  },
  {
    id: "ethernet",
    lista: "L2",
    ordem: 6,
    titulo: "Ethernet, hub, switch e bridge",
    resumo: "Endereço MAC, bridge e switch (aprendizado, vantagens e limites), formas de gerência dos equipamentos e o quadro Ethernet v2.",
    aula: [
      {
        titulo: "Mapa: hub, bridge, switch e roteador",
        html: `<table><thead><tr><th>Equipamento</th><th>Camada</th><th>Domínio de colisão</th><th>Domínio de broadcast</th></tr></thead><tbody><tr><td>Hub</td><td>1 (física)</td><td>um só para todas as portas</td><td>um só</td></tr><tr><td>Bridge</td><td>2 (enlace)</td><td>um por segmento</td><td>um só</td></tr><tr><td>Switch</td><td>2 (enlace)</td><td>um por porta</td><td>um só (sem VLAN)</td></tr><tr><td>Roteador</td><td>3 (rede)</td><td>um por interface</td><td>um por interface</td></tr></tbody></table><p>Neste tópico: endereço MAC, como bridge e switch aprendem, vantagens e limites do switch, gerência dos equipamentos e o quadro Ethernet v2.</p>`
      },
      {
        titulo: "Endereço MAC: o chassi da placa",
        html: `<p>O <b>MAC</b> tem <b>48 bits</b> (12 dígitos hexadecimais) e identifica a placa de rede, não a rede. Analogia: o número do chassi de um carro diz quem o fabricou, mas não onde ele está; o IP é o endereço da rua.</p><ul><li>24 bits iniciais: <b>OUI</b>, dado pelo IEEE ao fabricante.</li><li>24 bits finais: numerados pelo fabricante.</li><li>FF:FF:FF:FF:FF:FF: broadcast.</li></ul><p>Por ser <b>plano</b>, o MAC serve para entregar dentro da LAN (nível 2); entre redes, quem guia é o IP (nível 3).</p>`
      },
      {
        titulo: "Como bridge e switch aprendem",
        html: `<p>A tabela começa vazia. Para cada quadro recebido:</p><ol><li>anota <b>MAC de origem → porta</b> (aprendizado reverso);</li><li>procura o MAC de destino na tabela;</li><li>destino na mesma porta de entrada: <b>descarta</b> (filtra);</li><li>destino em outra porta: <b>encaminha</b> só para ela;</li><li>destino desconhecido ou broadcast: <b>inunda</b> as outras portas.</li></ol><p>É um porteiro novo que aprende em que bloco mora cada um observando de onde as pessoas saem. O <b>switch</b> faz o mesmo em hardware, com muitas portas e, em geral, uma máquina por porta.</p>`
      },
      {
        titulo: "Switch: o que ganha e o que perde",
        html: `<p><b>Ganha</b>: domínio de colisão por porta, full-duplex sem colisão, banda dedicada por porta e encaminhamento seletivo (as outras máquinas não recebem o quadro).</p><p><b>Perde</b>: custa mais; broadcast continua indo para todos; cada quadro sofre atraso de processamento; o tráfego alheio fica invisível ao analisador, o que exige <b>espelhamento de porta</b> para monitorar.</p><p>Na Figura 6, o hub põe os 20 hosts numa única disputa. O switch transforma cada porta numa rede de dois (host e switch), a região de vazão máxima da curva.</p>`
      },
      {
        titulo: "Gerência: dentro e fora da banda",
        html: `<p>Só equipamentos <b>gerenciáveis</b> aceitam configuração. Há duas famílias de acesso:</p><table><thead><tr><th>Fora da banda</th><th>Dentro da banda (precisa de IP)</th></tr></thead><tbody><tr><td>Porta console, com cabo serial e programa de terminal</td><td>Telnet (TCP 23, texto aberto), SSH (TCP 22, criptografado), web (HTTP/HTTPS), SNMP (UDP 161)</td></tr></tbody></table><p>Analogia: a console é a chave da porta dos fundos, que funciona mesmo com a rede fora do ar. Os acessos pela rede são o interfone: práticos, mas dependem da rede funcionando.</p>`
      },
      {
        titulo: "Quadro Ethernet v2 por dentro",
        html: `<div class="diagrama"><pre>
   8 B        6 B       6 B     2 B   46-1500 B   4 B
[Preâmbulo][Destino ][Origem  ][Tipo][  Dados   ][CRC]
</pre></div><p>O destino vem <b>antes</b> da origem: a placa sabe cedo se o quadro é para ela. O <b>mínimo de 64 bytes</b> (512 bits = 51,2 µs a 10 Mbps) garante que a estação ainda esteja transmitindo quando a notícia de uma colisão no ponto mais distante voltar; dados curtos recebem preenchimento. No DIX o campo de 2 bytes é <b>Tipo</b>; no 802.3 original, <b>Comprimento</b>. Valores ≥ 0x0600 indicam tipo.</p>`
      }
    ],
    revisao: [
      "Hub = camada 1, um domínio de colisão. <b>Bridge e switch = camada 2</b>, um domínio de colisão por porta, mas <b>um só domínio de broadcast</b>.",
      "MAC: <b>48 bits</b>, OUI de 24 bits do fabricante, endereço <b>plano de nível 2</b>.",
      "Bridge aprende pelo <b>MAC de origem</b>; filtra, encaminha ou inunda pelo MAC de destino.",
      "Gerência: <b>console</b> (fora de banda), Telnet, SSH, web HTTP/HTTPS e <b>SNMP</b>.",
      "Quadro v2: preâmbulo 8, destino 6, origem 6, <b>tipo 2</b>, dados 46–1500, CRC 4; <b>64 a 1518 bytes</b> sem preâmbulo."
    ]
  }
);

BANCO.questoes.push(
  {
    id: "L2Q01",
    lista: "L2",
    num: 1,
    topico: "acesso",
    enunciado: "Quais as funções da camada de enlace?",
    resposta: `<p>A camada de enlace recebe pacotes da camada de rede e os entrega à máquina <b>adjacente</b> pelo enlace físico. Funções:</p><ul><li><b>Serviço à camada de rede</b>: interface bem definida; sem conexão sem confirmação, sem conexão com confirmação ou orientado a conexão com confirmação.</li><li><b>Enquadramento</b>: divide o fluxo de bits em <b>quadros</b> (contagem de caracteres, flags com inserção de bytes ou de bits).</li><li><b>Controle de erros</b>: detecta ou corrige erros (CRC, Hamming), com confirmações, temporizadores e retransmissão.</li><li><b>Controle de fluxo</b>: impede que um transmissor rápido afogue um receptor lento.</li><li><b>Controle de acesso ao meio (MAC)</b>: em canais de difusão, decide quem transmite (ALOHA, CSMA/CD) e usa o endereço físico (MAC).</li></ul>`,
    checklist: [
      "Enquadramento: dividir os bits em quadros",
      "Controle de erros: detecção/correção e retransmissão",
      "Controle de fluxo entre transmissor e receptor",
      "Controle de acesso ao meio (subcamada MAC)",
      "Serviço bem definido à camada de rede"
    ],
    chaves: [
      ["enquadramento", "quadro", "quadros", "framing"],
      ["controle de erros", "erro", "erros", "crc"],
      ["controle de fluxo", "fluxo"],
      ["acesso ao meio", "mac", "controle de acesso"],
      ["camada de rede", "serviço", "serviços"]
    ],
    macete: "Carteiro do bairro: embala (quadro), confere o pacote (erros), não entope a caixa (fluxo), espera a vez na rua (MAC) e atende a central (camada de rede).",
    itens: [
      {
        t: "assoc",
        q: "Associe cada função da camada de enlace ao que ela faz",
        pares: [
          ["Enquadramento", "Marca o início e o fim de cada bloco de bits"],
          ["Controle de erros", "Detecta erros com CRC e provoca retransmissão"],
          ["Controle de fluxo", "Evita que o transmissor afogue o receptor"],
          ["Acesso ao meio (MAC)", "Decide quem transmite no canal compartilhado"],
          ["Serviço à camada de rede", "Entrega os pacotes à máquina vizinha"]
        ],
        exp: "São as cinco funções da camada de enlace. Repare que nenhuma delas escolhe rota entre redes: isso é da camada de rede."
      },
      {
        t: "mc",
        q: "Qual destas tarefas NÃO é da camada de enlace?",
        op: [
          "Escolher a rota entre redes diferentes",
          "Delimitar o início e o fim dos quadros",
          "Detectar erros de transmissão com CRC",
          "Regular o ritmo entre transmissor e receptor"
        ],
        c: 0,
        exp: [
          "Correto: escolher rotas entre redes é roteamento, tarefa da camada de rede (nível 3).",
          "Delimitar quadros é o enquadramento, função clássica do enlace; a camada física só entrega bits.",
          "Detectar erros com CRC é controle de erros, feito no enlace (o CRC vai no fim do quadro).",
          "Regular o ritmo entre os dois lados é controle de fluxo, também função do enlace."
        ]
      },
      {
        t: "vf",
        q: "A subcamada MAC é indispensável em qualquer enlace, inclusive num cabo ponto-a-ponto full-duplex entre dois roteadores.",
        c: false,
        exp: "O controle de acesso ao meio só é necessário quando o canal é compartilhado (difusão). Num enlace ponto-a-ponto full-duplex não há disputa pelo meio."
      },
      {
        t: "lacuna",
        q: "A unidade de dados da camada de enlace chama-se ___.",
        c: ["quadro", "quadros", "frame", "frames"],
        exp: "Na camada de enlace a unidade é o quadro (frame); na de rede, o pacote; na física, o bit."
      },
      {
        t: "mc",
        q: "Que tipo de serviço a Ethernet oferece à camada de rede?",
        op: [
          "Sem conexão e sem confirmação",
          "Sem conexão e com confirmação",
          "Orientado a conexão e com confirmação",
          "Orientado a conexão e sem confirmação"
        ],
        c: 0,
        exp: [
          "Correto: a Ethernet só envia o quadro; se ele se perder, as camadas superiores recuperam. Serve para meios com poucos erros.",
          "Esse é o serviço típico de enlaces sem fio (802.11), onde há muitos erros e vale confirmar cada quadro.",
          "Esse serviço, com conexão, numeração e confirmação, é próprio de enlaces longos e ruins, como satélite, não da Ethernet.",
          "Essa combinação praticamente não é usada no enlace; os três serviços clássicos são os outros."
        ]
      }
    ]
  },
  {
    id: "L2Q02",
    lista: "L2",
    num: 2,
    topico: "acesso",
    enunciado: "O que é controle de fluxo?",
    resposta: `<p><b>Controle de fluxo</b> é o mecanismo que impede um <b>transmissor rápido</b> de enviar quadros mais depressa do que um <b>receptor lento</b> (ou sobrecarregado) consegue processar. Sem ele, o buffer do receptor estoura e quadros são perdidos, mesmo sem erro na linha.</p><p>Na camada de enlace usa-se o controle <b>baseado em feedback</b>: o receptor devolve informação ao transmissor autorizando mais envios. Exemplos: <b>stop-and-wait</b> (envia um quadro e espera a confirmação) e <b>janela deslizante</b> (até N quadros sem confirmação). Existe também o controle <b>baseado em taxa</b>, que limita a velocidade de envio, mas ele não é usado no enlace.</p><p>Não confundir com <b>controle de congestionamento</b>, que protege a rede, não o receptor.</p>`,
    checklist: [
      "Impede transmissor rápido de afogar receptor lento",
      "Evita estouro do buffer e perda de quadros",
      "Baseado em feedback: receptor autoriza novos envios",
      "Exemplos: stop-and-wait e janela deslizante",
      "Diferente de controle de congestionamento (rede)"
    ],
    chaves: [
      ["transmissor", "emissor", "remetente"],
      ["receptor", "destinatário"],
      ["buffer", "sobrecarga", "afogar", "inundar"],
      ["feedback", "realimentação", "confirmação", "permissão"],
      ["janela deslizante", "stop-and-wait", "pare e espere", "janela"]
    ],
    macete: "Fluxo = um transmissor e um receptor; congestionamento = a rede inteira.",
    itens: [
      {
        t: "mc",
        q: "O que o controle de fluxo resolve?",
        op: [
          "Transmissor enviando mais rápido do que o receptor processa",
          "Roteadores da rede sobrecarregados por excesso de tráfego",
          "Quadros corrompidos por ruído durante a transmissão",
          "Várias estações querendo usar o mesmo meio físico ao mesmo tempo"
        ],
        c: 0,
        exp: [
          "Correto: é uma relação entre um transmissor e um receptor; o objetivo é não estourar o buffer do receptor.",
          "Isso é controle de congestionamento, que olha a rede como um todo, não um par transmissor-receptor.",
          "Isso é controle de erros (CRC, confirmação e retransmissão).",
          "Isso é controle de acesso ao meio (subcamada MAC), como ALOHA e CSMA."
        ]
      },
      {
        t: "vf",
        q: "Controle de fluxo e controle de congestionamento são sinônimos: os dois evitam que a rede fique sobrecarregada.",
        c: false,
        exp: "Controle de fluxo protege o receptor de um transmissor rápido, mesmo sem roteador nenhum no caminho. Congestionamento é sobrecarga dentro da rede (roteadores e enlaces)."
      },
      {
        t: "lacuna",
        q: "Na camada de enlace, o controle de fluxo é baseado em ___: o receptor envia informações ao transmissor autorizando o envio de mais quadros.",
        c: ["feedback", "realimentação", "retroalimentação", "retorno"],
        exp: "O controle de fluxo baseado em feedback é o usado no enlace. O baseado em taxa, que limita o ritmo de envio sem resposta do receptor, não é usado nessa camada."
      },
      {
        t: "vf",
        q: "No stop-and-wait, o transmissor envia um quadro e só envia o próximo depois de receber a confirmação do receptor.",
        c: true,
        exp: "É a forma mais simples de controle de fluxo: o receptor dita o ritmo pelas confirmações. A janela deslizante generaliza a ideia, permitindo vários quadros pendentes."
      },
      {
        t: "mc",
        q: "Sem controle de fluxo, o que acontece quando o receptor é mais lento que o transmissor?",
        op: [
          "O buffer do receptor enche e quadros bons se perdem",
          "Os quadros passam a colidir no meio físico compartilhado",
          "O CRC passa a acusar erros de bit nos quadros recebidos",
          "Os quadros começam a chegar fora de ordem ao receptor"
        ],
        c: 0,
        exp: [
          "Correto: os quadros chegam sem erro, mas não há onde guardá-los; são perdidos e terão de ser retransmitidos.",
          "Colisão é problema de acesso ao meio compartilhado, não da velocidade do receptor.",
          "O CRC acusa bits trocados por ruído; um quadro descartado por falta de buffer chegou íntegro.",
          "Num único enlace os quadros chegam na ordem em que foram enviados; o problema é a falta de espaço para guardá-los."
        ]
      }
    ]
  },
  {
    id: "L2Q03",
    lista: "L2",
    num: 3,
    topico: "acesso",
    enunciado: "Explique o funcionamento do protocolo Aloha e Slotted Aloha. Qual e por que de um ser mais eficiente que o outro.",
    resposta: `<p><b>ALOHA puro</b>: a estação transmite <b>quando quiser</b>, sem escutar o canal. Se o quadro colidir (não chega confirmação), ela espera um <b>tempo aleatório</b> e retransmite. O <b>período vulnerável</b> é de <b>2 tempos de quadro</b>: colide com qualquer quadro iniciado até um tempo de quadro antes ou depois. Vazão S = G·e^(−2G), máxima ≈ <b>18,4%</b> (G = 0,5).</p><p><b>Slotted ALOHA</b>: o tempo é dividido em <b>slots</b> do tamanho de um quadro, e a estação só pode começar no <b>início de um slot</b>, o que exige <b>sincronização</b> dos relógios. O período vulnerável cai para <b>1 tempo de quadro</b>. Vazão S = G·e^(−G), máxima ≈ <b>36,8%</b> (G = 1).</p><p>O <b>slotted é mais eficiente (o dobro)</b> porque, com as transmissões alinhadas, um quadro só colide com quem começou no mesmo slot: o período vulnerável cai pela metade.</p>`,
    checklist: [
      "ALOHA puro: transmite a qualquer momento, sem escutar",
      "Colisão: espera tempo aleatório e retransmite",
      "Slotted: só transmite no início do slot, exige sincronização",
      "Período vulnerável: 2 quadros (puro) × 1 quadro (slotted)",
      "Máximos: 18,4% (puro) e 36,8% (slotted)"
    ],
    chaves: [
      ["período vulnerável", "vulnerável", "vulnerabilidade"],
      ["slot", "slots", "intervalo", "intervalos"],
      ["sincronização", "sincronizado", "sincronismo", "relógio"],
      ["18,4", "18.4", "18%", "1/2e"],
      ["36,8", "36.8", "37%", "1/e"],
      ["aleatório", "aleatória"]
    ],
    macete: "Slotted corta a janela de perigo pela metade: 2 quadros → 1 quadro, então 18,4% → 36,8%.",
    itens: [
      {
        t: "lacuna",
        q: "A vazão máxima do ALOHA puro é ≈ ___ % do canal.",
        c: ["18,4", "18.4", "18", "18,4%", "18.4%", "18%", "18,4 %", "18 %", "1/2e", "1/(2e)"],
        exp: "S = G·e^(−2G) é máxima com G = 0,5: S = 1/(2e) ≈ 0,184, ou seja, ≈ 18,4%."
      },
      {
        t: "lacuna",
        q: "A vazão máxima do slotted ALOHA é ≈ ___ % do canal.",
        c: ["36,8", "36.8", "37", "36,8%", "36.8%", "37%", "36,8 %", "37 %", "1/e"],
        exp: "S = G·e^(−G) é máxima com G = 1: S = 1/e ≈ 0,368, ou seja, ≈ 36,8%, o dobro do ALOHA puro."
      },
      {
        t: "mc",
        q: "Por que o slotted ALOHA é mais eficiente que o ALOHA puro?",
        op: [
          "O período vulnerável cai de 2 para 1 tempo de quadro",
          "A estação escuta o canal antes de transmitir o quadro",
          "A estação detecta a colisão e aborta o quadro no meio",
          "Uma estação central distribui a vez de cada transmissor"
        ],
        c: 0,
        exp: [
          "Correto: com transmissões alinhadas aos slots, um quadro só colide com outro iniciado no mesmo slot; a janela de perigo cai pela metade.",
          "Escutar antes de transmitir é o CSMA. Nenhum ALOHA faz detecção de portadora.",
          "Detectar colisão e abortar é o CSMA/CD da Ethernet; no ALOHA o quadro é enviado inteiro mesmo colidindo.",
          "Isso é polling, um protocolo livre de colisão. No slotted ALOHA as estações continuam disputando o canal."
        ]
      },
      {
        t: "assoc",
        q: "Associe cada característica ao valor correto",
        pares: [
          ["Período vulnerável do ALOHA puro", "2 tempos de quadro"],
          ["Período vulnerável do slotted ALOHA", "1 tempo de quadro"],
          ["Vazão do ALOHA puro", "S = G·e^(−2G)"],
          ["Vazão do slotted ALOHA", "S = G·e^(−G)"]
        ],
        exp: "O expoente 2G do ALOHA puro vem do período vulnerável de 2 quadros: para dar certo, nenhum outro quadro pode começar nesse intervalo. No slotted o intervalo é de 1 quadro, daí e^(−G)."
      },
      {
        t: "vf",
        q: "No ALOHA puro, a estação escuta o canal antes de transmitir para evitar colisões.",
        c: false,
        exp: "No ALOHA puro a estação transmite assim que tem dados, sem escutar. Se não vier confirmação, supõe colisão, espera um tempo aleatório e retransmite. Escutar antes é o CSMA."
      },
      {
        t: "vf",
        q: "No slotted ALOHA, uma estação que fica pronta no meio de um slot precisa esperar o início do próximo, o que exige relógios sincronizados.",
        c: true,
        exp: "Esse é o custo do slotted: os slots precisam estar alinhados em todas as estações, por exemplo com uma estação especial emitindo um sinal no início de cada slot."
      }
    ]
  },
  {
    id: "L2Q04",
    lista: "L2",
    num: 4,
    topico: "acesso",
    enunciado: "Explique o funcionamento do CSMA? Quais as características dos CSMA –p-persistente?",
    resposta: `<p><b>CSMA</b> (acesso múltiplo com detecção de portadora): a estação <b>escuta o meio antes de transmitir</b> e só envia se ele estiver livre. Ainda há colisões, por causa do atraso de propagação ou de duas estações esperando o mesmo canal liberar. Variantes:</p><ul><li><b>1-persistente</b>: canal ocupado, continua escutando e transmite assim que libera (probabilidade 1).</li><li><b>Não persistente</b>: canal ocupado, espera um tempo aleatório e escuta de novo.</li><li><b>CSMA/CD</b>: detecta a colisão durante a transmissão, aborta e faz backoff (Ethernet).</li></ul><p><b>p-persistente</b>: usado em canais com <b>slots</b>. Com o canal livre, transmite com <b>probabilidade p</b> e, com <b>q = 1 − p</b>, adia para o próximo slot, repetindo até transmitir ou até outra estação ocupar o canal (aí age como colisão: espera aleatória). Com o canal ocupado, espera o próximo slot e reaplica a regra. p pequeno reduz colisões, mas aumenta o atraso.</p>`,
    checklist: [
      "CSMA escuta o meio antes de transmitir",
      "1-persistente: transmite assim que o canal libera",
      "Não persistente: espera tempo aleatório e escuta de novo",
      "p-persistente: transmite com probabilidade p, adia com q = 1 − p",
      "Colisões ainda ocorrem; CSMA/CD detecta e aborta"
    ],
    chaves: [
      ["escuta", "escutar", "detecção de portadora", "portadora", "sente o meio"],
      ["1-persistente", "1 persistente"],
      ["não persistente", "não-persistente"],
      ["p-persistente", "probabilidade p", "probabilidade"],
      ["slot", "slots", "próximo slot"],
      ["colisão", "colisões", "csma/cd"]
    ],
    macete: "1-persistente = ansioso que fala assim que o outro para; não persistente = volta depois; p-persistente = joga uma moeda a cada slot livre.",
    itens: [
      {
        t: "mc",
        q: "Qual é a ideia central do CSMA?",
        op: [
          "Escutar o meio e só transmitir se ele estiver livre",
          "Transmitir a qualquer momento e esperar a confirmação",
          "Transmitir só no início de slots sincronizados",
          "Esperar a chegada do token para poder transmitir"
        ],
        c: 0,
        exp: [
          "Correto: CSMA é acesso múltiplo com detecção de portadora; a estação ouve antes de falar.",
          "Isso é o ALOHA puro, que não escuta o canal antes de transmitir.",
          "Isso é o slotted ALOHA; ele sincroniza os instantes de envio, mas não escuta o meio.",
          "Isso é passagem de token (Token Ring), um protocolo livre de colisão, não o CSMA."
        ]
      },
      {
        t: "assoc",
        q: "Associe cada variante ao seu comportamento",
        pares: [
          ["1-persistente", "Canal ocupado: escuta sem parar e transmite assim que libera"],
          ["Não persistente", "Canal ocupado: espera um tempo aleatório e escuta de novo"],
          ["p-persistente", "Slot livre: transmite com probabilidade p ou adia para o próximo"],
          ["CSMA/CD", "Percebe a colisão durante o envio, aborta e faz backoff"]
        ],
        exp: "As três primeiras diferem no que fazem antes de transmitir; o CSMA/CD acrescenta o que fazer depois de começar, ao perceber uma colisão."
      },
      {
        t: "vf",
        q: "No CSMA p-persistente, quando o slot está livre a estação transmite com probabilidade p e, com probabilidade q = 1 − p, adia para o próximo slot.",
        c: true,
        exp: "É a definição. A estação repete o sorteio a cada slot livre até transmitir ou até outra estação ocupar o canal; nesse caso age como se houvesse colisão e espera um tempo aleatório."
      },
      {
        t: "vf",
        q: "O CSMA 1-persistente nunca gera colisões, porque a estação só transmite com o canal livre.",
        c: false,
        exp: "Duas estações que esperam o mesmo canal ocupado transmitem juntas assim que ele libera, e colidem. Além disso, por causa do atraso de propagação, uma estação pode ainda não ouvir um quadro que já começou."
      },
      {
        t: "lacuna",
        q: "No CSMA p-persistente, a probabilidade de a estação adiar a transmissão para o próximo slot é q = ___.",
        c: ["1 - p", "1-p", "1 − p", "1−p", "1 – p", "1–p"],
        exp: "Se transmite com probabilidade p, adia com o complemento q = 1 − p."
      },
      {
        t: "mc",
        q: "O que acontece ao usar um p pequeno no CSMA p-persistente?",
        op: [
          "Menos colisões, mas mais atraso para transmitir",
          "Mais colisões, mas menos atraso para transmitir",
          "Nenhuma colisão, pois só uma estação sorteia",
          "A estação deixa de precisar escutar o canal"
        ],
        c: 0,
        exp: [
          "Correto: com p pequeno, poucas estações arriscam no mesmo slot e colidem menos; em compensação, mesmo sozinha a estação adia várias vezes.",
          "É o contrário: p grande (no limite p = 1, o 1-persistente) é que aumenta colisões e reduz a espera.",
          "Todas as estações prontas sorteiam; com p > 0 duas ainda podem transmitir no mesmo slot. A colisão fica menos provável, não impossível.",
          "O p-persistente continua sendo CSMA: o sorteio só acontece depois de escutar o slot livre."
        ]
      }
    ]
  },
  {
    id: "L2Q05",
    lista: "L2",
    num: 5,
    topico: "acesso",
    enunciado: "Como você explicaria o resultado mostrado no gráfico da Figura 5 abaixo?",
    img: "img/fig5-eficiencia-ethernet.png",
    resposta: `<p>O gráfico mostra a <b>eficiência do canal</b> Ethernet (CSMA/CD) em função do <b>número de estações</b> que disputam o meio, para quatro tamanhos de pacote.</p><p>Com 1 estação a eficiência é 1: não há disputa. Ao aumentar o número de estações, crescem as <b>colisões</b> e o tempo gasto em <b>slots de disputa</b>, então a eficiência <b>cai rápido até cerca de 4 estações</b>. Depois ela <b>se estabiliza</b>: se cada estação tenta com probabilidade ajustada ao número de concorrentes (o que o backoff aproxima), a chance de um slot de disputa ter sucesso tende a 1/e, e a disputa custa em média ≈ e slots por quadro.</p><p>O <b>tamanho do pacote</b> pesa muito: o custo da disputa é fixo em tempo, e pacotes longos o diluem. Em 512 estações: 1024 bits ≈ 0,91; 512 ≈ 0,84; 256 ≈ 0,73; 128 ≈ 0,57. Conclusão: a Ethernet é eficiente com <b>quadros grandes</b>.</p>`,
    checklist: [
      "Mais estações → mais disputa e colisões → eficiência cai",
      "Queda forte até ~4 estações, depois estabiliza",
      "Com 1 estação a eficiência é 1 (sem disputa)",
      "Pacotes maiores diluem o tempo de disputa: maior eficiência",
      "Cita valores: ≈0,91 (1024 bits) e ≈0,57 (128 bits)"
    ],
    chaves: [
      ["colisão", "colisões", "disputa", "contenção"],
      ["número de estações", "estações", "mais estações"],
      ["estabiliza", "estável", "se mantém", "constante"],
      ["tamanho do pacote", "pacotes maiores", "pacote maior", "quadros maiores", "tamanho"],
      ["eficiência", "aproveitamento"]
    ],
    macete: "Muitas estações derrubam a eficiência só no começo; pacote grande é o que segura a curva lá em cima.",
    itens: [
      {
        t: "mc",
        q: "Na Figura 5, por que a eficiência cai quando aumenta o número de estações?",
        img: "img/fig5-eficiencia-ethernet.png",
        op: [
          "Mais estações disputam o canal e há mais colisões",
          "O cabo fica mais longo e o sinal sofre mais atenuação",
          "Cada estação recebe uma fatia fixa e menor da banda",
          "Os pacotes passam a ser fragmentados em pedaços menores"
        ],
        c: 0,
        exp: [
          "Correto: cada colisão e cada slot de disputa é tempo em que nenhum dado útil passa.",
          "O gráfico não varia o comprimento do cabo; a perda vem da disputa pelo meio, não de atenuação.",
          "Fatia fixa de banda é multiplexação (TDM/FDM). Na Ethernet não há fatia fixa: as estações disputam o canal.",
          "O tamanho do pacote é fixo em cada curva; o que muda no eixo x é só o número de estações."
        ]
      },
      {
        t: "vf",
        q: "Pela Figura 5, se o número de estações crescer sem limite, a eficiência tende a zero.",
        img: "img/fig5-eficiencia-ethernet.png",
        c: false,
        exp: "As curvas ficam quase planas depois de ~4 estações. Com retransmissão bem ajustada, a chance de um slot de disputa ter sucesso tende a 1/e, e a disputa custa em média ≈ e slots por quadro: um custo limitado."
      },
      {
        t: "assoc",
        q: "Pela Figura 5, associe cada tamanho de pacote à eficiência aproximada com 512 estações",
        img: "img/fig5-eficiencia-ethernet.png",
        pares: [
          ["1024 bits", "≈ 0,91"],
          ["512 bits", "≈ 0,84"],
          ["256 bits", "≈ 0,73"],
          ["128 bits", "≈ 0,57"]
        ],
        exp: "Quanto maior o pacote, mais alta a curva: o tempo de disputa é o mesmo e fica diluído num envio mais longo."
      },
      {
        t: "mc",
        q: "Por que pacotes maiores dão eficiência maior na Figura 5?",
        img: "img/fig5-eficiencia-ethernet.png",
        op: [
          "O tempo de disputa é fixo e fica diluído num envio mais longo",
          "Pacotes maiores ganham prioridade na disputa pelo meio compartilhado",
          "Pacotes maiores usam um CRC mais forte e erram menos",
          "Pacotes maiores dispensam o intervalo entre quadros"
        ],
        c: 0,
        exp: [
          "Correto: a disputa gasta o mesmo tempo antes de cada pacote; com pacote grande, a fração de tempo útil sobe.",
          "No CSMA/CD não existe prioridade por tamanho; todas as estações disputam do mesmo jeito.",
          "O CRC da Ethernet tem 32 bits para qualquer tamanho; o gráfico trata de disputa pelo meio, não de erros de bit.",
          "Todo quadro respeita o mesmo intervalo; a vantagem vem de diluir o custo fixo da disputa."
        ]
      },
      {
        t: "vf",
        q: "Na Figura 5, a maior parte da queda acontece entre 1 e cerca de 4 estações; depois as curvas ficam quase planas.",
        img: "img/fig5-eficiencia-ethernet.png",
        c: true,
        exp: "Com 1 estação não há disputa (eficiência 1). As primeiras estações extras já trazem colisões; a partir daí o custo médio da disputa quase não cresce."
      }
    ]
  },
  {
    id: "L2Q06",
    lista: "L2",
    num: 6,
    topico: "acesso",
    enunciado: "O gráfico da Figura 6 mostra o comportamento de uma rede Ethernet 10BaseT em função do número de máquinas e do tamanho médio dos quadros transmitidos. Baseado no gráfico, responda:\na) O que acontece com a vazão da rede quando se aumenta o número de hosts na rede? Exemplifique com uma rede de 20 hosts e tamanho médio de pacotes de 256Bytes. Neste caso, qual eficiência da rede? OBS.: Eficiência=(vazão real/vazão ideal) x 100%\nb) O que acontece com a vazão da rede quando se aumenta tamanho médio de pacotes mantendo-se o número de hosts? Exemplifique com uma rede de 20 hosts e tamanho médio de pacotes de 256Bytes versus um tamanho médio de pacotes de 1024. Neste caso, qual eficiência da rede? OBS.: Eficiência=(vazão real/vazão ideal) x 100%\nc) Com o auxílio do gráfico, explique como uma rede de 20 hosts (e tamanho médio de pacotes de 128Bytes) conectada por um Hub pode ser melhorada caso se utilize um switch para conectar todas as máquinas.",
    img: "img/fig6-vazao-10baset.png",
    resposta: `<p><b>a)</b> Com mais hosts, a vazão <b>cai</b>: mais disputa, <b>colisões</b> e retransmissões. Com 20 hosts e quadros de 256 bytes, a vazão é ≈ 9,40 Mbps: eficiência ≈ 9,40/10 × 100% ≈ <b>94%</b>.</p><p><b>b)</b> Com o mesmo número de hosts, quadros <b>maiores</b> dão vazão <b>maior</b>: o tempo perdido com disputa e colisão fica diluído num quadro mais longo. Em 20 hosts: 256 B ≈ 9,40 Mbps (≈ 94%) contra 1024 B ≈ 9,62 Mbps (≈ <b>96%</b>).</p><p><b>c)</b> No <b>hub</b>, os 20 hosts formam um só <b>domínio de colisão</b> e dividem 10 Mbps: com 128 B, ≈ 9,29 Mbps (≈ 93%) no total, em média ≈ 0,46 Mbps por host. Com <b>switch</b>, cada porta é um domínio de colisão com só duas estações (host e switch), a região de 2 hosts no gráfico, ≈ 10 Mbps; em <b>full-duplex</b> nem há colisão. Cada host ganha <b>banda dedicada</b> e várias conversas ocorrem ao mesmo tempo.</p>`,
    checklist: [
      "Mais hosts: vazão cai (mais colisões)",
      "20 hosts, 256 B: ≈9,4 Mbps, eficiência ≈94%",
      "Quadros maiores: vazão maior; 1024 B ≈9,62 Mbps, ≈96%",
      "Hub: 20 hosts num domínio de colisão, 128 B ≈93%",
      "Switch: domínio de colisão por porta, banda dedicada, full-duplex"
    ],
    chaves: [
      ["colisão", "colisões", "disputa"],
      ["94", "94%"],
      ["96", "96%"],
      ["domínio de colisão", "domínios de colisão"],
      ["switch", "comutador"],
      ["full-duplex", "full duplex", "banda dedicada", "dedicada"]
    ],
    macete: "Eficiência = vazão lida ÷ 10 Mbps: 9,40 → 94%; 9,62 → 96%; 9,29 → 93%.",
    itens: [
      {
        t: "mc",
        q: "Na Figura 6, mantendo o tamanho médio do quadro, o que acontece com a vazão quando aumenta o número de hosts (acima de 2)?",
        img: "img/fig6-vazao-10baset.png",
        op: [
          "Cai aos poucos, por causa de mais colisões",
          "Sobe, porque mais hosts geram mais tráfego útil na rede",
          "Fica em 10 Mbps, porque o CSMA/CD evita as colisões",
          "Desaba para perto de zero, como acontece no ALOHA puro"
        ],
        c: 0,
        exp: [
          "Correto: mais hosts disputam o mesmo meio; colisões e backoff consomem tempo, e a curva desce lentamente.",
          "Mais tráfego oferecido não vira mais vazão num meio compartilhado de 10 Mbps; vira mais disputa.",
          "O CSMA/CD detecta e trata colisões, não as evita; por isso nenhuma curva fica em 10 Mbps com 20 hosts.",
          "O gráfico mostra queda suave: todas as curvas seguem acima de ≈ 8,9 Mbps em 20 hosts. O CSMA/CD é bem mais eficiente que o ALOHA."
        ]
      },
      {
        t: "lacuna",
        q: "Pela Figura 6, com 20 hosts e quadros de 256 bytes, a eficiência da rede (vazão real / vazão ideal × 100%) é ≈ ___ %.",
        img: "img/fig6-vazao-10baset.png",
        c: ["94", "94%", "94 %", "93", "93%", "93 %", "95", "95%", "95 %"],
        exp: "A curva de 256 B em 20 hosts está em ≈ 9,40 Mbps. Eficiência ≈ 9,40 / 10 × 100% ≈ 94%."
      },
      {
        t: "vf",
        q: "Com 20 hosts, trocar quadros de 256 bytes por quadros de 1024 bytes reduz a vazão, porque quadros maiores colidem mais.",
        img: "img/fig6-vazao-10baset.png",
        c: false,
        exp: "É o contrário: a vazão sobe de ≈ 9,40 para ≈ 9,62 Mbps. O tempo perdido com disputa e colisão é quase o mesmo por quadro e fica diluído num quadro mais longo."
      },
      {
        t: "lacuna",
        q: "Pela Figura 6, com 20 hosts e quadros de 1024 bytes, a eficiência da rede é ≈ ___ %.",
        img: "img/fig6-vazao-10baset.png",
        c: ["96", "96%", "96 %", "95", "95%", "95 %", "97", "97%", "97 %"],
        exp: "A curva de 1024 B em 20 hosts está em ≈ 9,62 Mbps: 9,62 / 10 × 100% ≈ 96%, contra ≈ 94% com 256 B."
      },
      {
        t: "lacuna",
        q: "Pela Figura 6, 20 hosts ligados por hub com quadros de 128 bytes têm eficiência ≈ ___ %.",
        img: "img/fig6-vazao-10baset.png",
        c: ["93", "93%", "93 %", "92", "92%", "92 %", "94", "94%", "94 %"],
        exp: "A curva de 128 B em 20 hosts está em ≈ 9,29 Mbps: ≈ 93%. E esses ≈ 9,29 Mbps são divididos entre os 20 hosts, porque o hub forma um só domínio de colisão."
      },
      {
        t: "mc",
        q: "Por que trocar o hub por um switch melhora a rede de 20 hosts com quadros de 128 bytes?",
        op: [
          "Cada porta vira um domínio de colisão, com banda dedicada",
          "O switch põe cada host num domínio de broadcast próprio",
          "O switch regenera o sinal melhor que o hub e assim evita erros",
          "O switch junta os quadros de 128 B em quadros maiores"
        ],
        c: 0,
        exp: [
          "Correto: cada enlace tem só host e switch (no gráfico, a região de 2 hosts, ≈ 10 Mbps); em full-duplex nem há colisão, e várias portas transmitem ao mesmo tempo.",
          "O switch mantém um único domínio de broadcast; separar broadcast é papel do roteador ou de VLANs. O ganho vem da separação dos domínios de colisão.",
          "Regenerar o sinal o hub (repetidor) já faz, na camada 1. O problema do hub não é o sinal, é a disputa entre os 20 hosts.",
          "O switch encaminha os quadros como chegaram, sem mudar o tamanho. O ganho vem de acabar com a disputa entre os hosts."
        ]
      }
    ]
  },
  {
    id: "L2Q07",
    lista: "L2",
    num: 7,
    topico: "ethernet",
    enunciado: "Quais as principais vantagens da utilização de um Switch. Quais as principais desvantagens da utilização de um Switch?",
    resposta: `<p><b>Vantagens</b>:</p><ul><li>Cada porta é um <b>domínio de colisão</b> separado (microssegmentação): poucas ou nenhuma colisão.</li><li><b>Full-duplex</b>: transmite e recebe ao mesmo tempo, sem CSMA/CD.</li><li><b>Banda dedicada</b> por porta e várias conversas simultâneas.</li><li>Aprende os endereços MAC e <b>encaminha só para a porta do destino</b>: menos tráfego e mais privacidade.</li><li>Liga portas de velocidades diferentes; os gerenciáveis oferecem VLAN.</li></ul><p><b>Desvantagens</b>:</p><ul><li><b>Custo</b> maior que o do hub.</li><li>Continua um único <b>domínio de broadcast</b>: broadcasts vão a todas as portas (separar exige roteador ou VLAN).</li><li><b>Latência</b> de processamento (o store-and-forward lê o quadro inteiro) e descarte quando o buffer de uma porta enche.</li><li><b>Monitoração</b> mais difícil: um analisador numa porta não vê o tráfego alheio; exige <b>espelhamento de porta</b>.</li></ul>`,
    checklist: [
      "Domínio de colisão por porta (microssegmentação)",
      "Full-duplex e banda dedicada por porta",
      "Encaminha só para a porta do destino (tabela MAC)",
      "Desvantagens: custo e um único domínio de broadcast",
      "Latência; monitoração exige espelhamento de porta"
    ],
    chaves: [
      ["domínio de colisão", "colisão", "colisões", "microssegmentação"],
      ["full-duplex", "full duplex"],
      ["banda dedicada", "largura de banda", "dedicada"],
      ["custo", "caro", "preço"],
      ["broadcast", "difusão"],
      ["espelhamento", "port mirroring", "monitoração", "monitoramento", "span"]
    ],
    macete: "Switch separa colisão, não separa broadcast.",
    itens: [
      {
        t: "mc",
        q: "Qual é a principal vantagem do switch sobre o hub?",
        op: [
          "Cada porta é um domínio de colisão separado",
          "Cada porta é um domínio de broadcast separado",
          "Repete o sinal recebido para todas as portas",
          "Escolhe rotas entre redes pelo endereço IP"
        ],
        c: 0,
        exp: [
          "Correto: cada máquina fica sozinha no seu segmento (microssegmentação), o que reduz ou elimina colisões.",
          "Isso é o roteador (ou VLANs). O switch repassa broadcast a todas as portas: é um único domínio de broadcast.",
          "Isso é o hub, que trabalha na camada 1 e coloca todas as portas na mesma disputa.",
          "Isso é o roteador, de nível 3. O switch comum decide pelo endereço MAC, no nível 2."
        ]
      },
      {
        t: "vf",
        q: "O switch separa domínios de broadcast: um broadcast recebido numa porta não é repassado às outras.",
        c: false,
        exp: "O switch repassa o broadcast (FF:FF:FF:FF:FF:FF) a todas as portas. Numa rede grande só com switches, broadcasts em excesso viram problema; separá-los exige roteador ou VLAN."
      },
      {
        t: "lacuna",
        q: "Em modo ___, a porta do switch transmite e recebe ao mesmo tempo, sem colisões e sem precisar de CSMA/CD.",
        c: ["full-duplex", "full duplex", "fullduplex", "duplex completo"],
        exp: "Com uma única máquina por porta e um caminho para cada sentido, não há disputa: o CSMA/CD fica desligado. No hub o modo é half-duplex."
      },
      {
        t: "mc",
        q: "Qual destas é uma desvantagem real do switch em relação ao hub?",
        op: [
          "Um analisador numa porta não vê o tráfego das outras",
          "Gera mais colisões quando há muitos hosts ligados nas portas",
          "Envia cada quadro recebido para todas as portas",
          "Não consegue operar em modo full-duplex"
        ],
        c: 0,
        exp: [
          "Correto: o switch só entrega cada quadro à porta do destino. Para monitorar, é preciso configurar espelhamento de porta (port mirroring).",
          "É o contrário: o switch reduz colisões por ter um domínio de colisão por porta; quem acumula colisões é o hub.",
          "Isso é o hub. O switch só inunda quando o destino é desconhecido ou é broadcast.",
          "Full-duplex é justamente uma vantagem do switch; o hub é que fica limitado a half-duplex."
        ]
      },
      {
        t: "vf",
        q: "Comparado ao hub, o switch custa mais e acrescenta latência, porque precisa ler o endereço (ou o quadro inteiro, no store-and-forward) antes de encaminhar.",
        c: true,
        exp: "O hub só repete bits. O switch processa cada quadro: consulta a tabela MAC e, no store-and-forward, confere o CRC antes de encaminhar."
      }
    ]
  },
  {
    id: "L2Q08",
    lista: "L2",
    num: 8,
    topico: "ethernet",
    enunciado: "O que é endereço MAC? É um endereço de nível 2 ou 3?",
    resposta: `<p><b>Endereço MAC</b> é o endereço físico da interface de rede, usado pela subcamada MAC para entregar quadros dentro da mesma rede local. Tem <b>48 bits</b> (6 bytes), escritos em hexadecimal, ex.: 00:1A:2B:3C:4D:5E. Os <b>24 primeiros bits (OUI)</b> são atribuídos pelo IEEE ao <b>fabricante</b>; os 24 restantes o fabricante numera, então cada placa sai de fábrica com um endereço único, gravado na ROM. O endereço é <b>plano</b>: não indica a rede onde a máquina está. FF:FF:FF:FF:FF:FF é o broadcast.</p><p>É um endereço de <b>nível 2</b> (camada de <b>enlace</b>). O de nível 3 é o endereço IP, lógico e hierárquico.</p>`,
    checklist: [
      "Endereço físico da interface de rede",
      "48 bits (6 bytes), em hexadecimal",
      "24 bits iniciais (OUI) identificam o fabricante",
      "Único e gravado na placa; endereço plano",
      "Nível 2 (enlace); o IP é nível 3"
    ],
    chaves: [
      ["48 bits", "48", "6 bytes"],
      ["fabricante", "oui"],
      ["nível 2", "camada 2", "enlace"],
      ["placa de rede", "interface", "nic", "físico"],
      ["hexadecimal", "hexa"],
      ["único", "exclusivo"]
    ],
    macete: "MAC é o chassi (quem fabricou); IP é o endereço da rua (onde está).",
    itens: [
      {
        t: "lacuna",
        q: "O endereço MAC tem ___ bits.",
        c: ["48", "48 bits", "quarenta e oito"],
        exp: "São 48 bits (6 bytes), escritos como 12 dígitos hexadecimais, ex.: 00:1A:2B:3C:4D:5E. Não confunda com os 32 bits do IPv4."
      },
      {
        t: "mc",
        q: "O endereço MAC é um endereço de qual nível?",
        op: [
          "Nível 2, camada de enlace",
          "Nível 3, camada de rede",
          "Nível 1, camada física",
          "Nível 4, camada de transporte"
        ],
        c: 0,
        exp: [
          "Correto: o MAC pertence à subcamada MAC da camada de enlace e serve para entregar quadros na mesma LAN.",
          "Nível 3 é o endereço IP, lógico e hierárquico, usado para chegar a outras redes.",
          "Estar gravado na placa não o torna de nível 1: a camada física só transmite bits, não lê endereços.",
          "No nível 4 o que identifica a aplicação é a porta TCP/UDP, não o MAC."
        ]
      },
      {
        t: "vf",
        q: "Os 24 primeiros bits do MAC (OUI) são atribuídos pelo IEEE ao fabricante; os 24 restantes, o próprio fabricante numera.",
        c: true,
        exp: "Por isso cada placa sai de fábrica com endereço único: o IEEE garante que o OUI é exclusivo e o fabricante não repete o restante."
      },
      {
        t: "vf",
        q: "O MAC é hierárquico como o IP: sua parte inicial identifica a rede em que a máquina está.",
        c: false,
        exp: "O MAC é plano. A parte inicial (OUI) indica o fabricante, não a rede. Por isso ele não serve para rotear entre redes; esse papel é do IP."
      },
      {
        t: "mc",
        q: "Qual é o endereço MAC de broadcast?",
        op: [
          "FF:FF:FF:FF:FF:FF",
          "255.255.255.255",
          "00:00:00:00:00:00",
          "01:00:5E:00:00:01"
        ],
        c: 0,
        exp: [
          "Correto: todos os 48 bits em 1; o quadro é entregue a todas as estações da LAN.",
          "Esse é o broadcast IPv4, de nível 3, escrito em decimal com pontos.",
          "Todos os bits em 0 não significa broadcast; o broadcast é com todos os bits em 1.",
          "Esse é um MAC de multicast (prefixo 01:00:5E, usado pelo multicast IPv4), que atinge só um grupo."
        ]
      }
    ]
  },
  {
    id: "L2Q09",
    lista: "L2",
    num: 9,
    topico: "ethernet",
    enunciado: "Quais as formas de acesso para gerenciamento dos equipamentos Hub e Switch?",
    resposta: `<p>Hubs e switches <b>não gerenciáveis</b> não têm acesso de gerência: só são ligados e funcionam. Os <b>gerenciáveis</b> oferecem:</p><ul><li><b>Porta console</b>: cabo serial direto do PC, com programa de terminal. Acesso <b>fora de banda</b>; funciona sem IP configurado, usado na configuração inicial e na recuperação.</li><li><b>Telnet</b>: linha de comando remota pela rede (TCP 23), sem criptografia.</li><li><b>SSH</b>: igual ao Telnet, porém <b>criptografado</b> (TCP 22).</li><li><b>Interface web</b>: pelo navegador, via <b>HTTP/HTTPS</b>.</li><li><b>SNMP</b>: monitoração e configuração por software de gerência (UDP 161, traps na 162).</li></ul><p>Telnet, SSH, web e SNMP são acessos <b>dentro da banda</b> e exigem um IP de gerência no equipamento.</p>`,
    checklist: [
      "Só equipamentos gerenciáveis permitem acesso",
      "Porta console: cabo serial, fora de banda",
      "Telnet e SSH (SSH criptografado)",
      "Interface web HTTP/HTTPS",
      "SNMP para monitoração por software de gerência"
    ],
    chaves: [
      ["console", "porta console", "serial"],
      ["telnet"],
      ["ssh"],
      ["web", "http", "https", "navegador"],
      ["snmp"],
      ["gerenciável", "gerenciáveis"]
    ],
    macete: "Console é a chave dos fundos (funciona sem rede); Telnet, SSH, web e SNMP entram pela porta da frente (precisam de IP).",
    itens: [
      {
        t: "assoc",
        q: "Associe cada forma de acesso à sua característica",
        pares: [
          ["Porta console", "Cabo serial direto, funciona sem IP"],
          ["Telnet", "Linha de comando remota, texto aberto, TCP 23"],
          ["SSH", "Linha de comando remota criptografada, TCP 22"],
          ["Interface web", "Navegador via HTTP ou HTTPS"],
          ["SNMP", "Monitoração por software de gerência, UDP 161"]
        ],
        exp: "A console é fora de banda; as outras quatro passam pela própria rede e exigem um IP de gerência no equipamento."
      },
      {
        t: "vf",
        q: "Para gerenciar um switch pela rede, Telnet é tão seguro quanto SSH, já que os dois pedem usuário e senha.",
        c: false,
        exp: "O Telnet envia tudo em texto aberto, inclusive a senha; qualquer captura de tráfego a revela. O SSH criptografa a sessão."
      },
      {
        t: "mc",
        q: "O switch acabou de sair da caixa, sem IP configurado. Como acessá-lo para configurar?",
        op: [
          "Pela porta console, com cabo serial",
          "Por SSH, a partir de qualquer PC da rede",
          "Pela interface web, no navegador",
          "Por SNMP, com software de gerência"
        ],
        c: 0,
        exp: [
          "Correto: a console é acesso fora de banda; não depende de IP nem da rede funcionando.",
          "SSH roda sobre TCP/IP: sem IP de gerência configurado, não há onde conectar.",
          "A interface web também depende de o switch ter um IP alcançável pela rede.",
          "SNMP usa UDP/IP; sem IP configurado, o agente SNMP não é alcançável."
        ]
      },
      {
        t: "vf",
        q: "Hubs e switches não gerenciáveis não oferecem console, Telnet, SSH, web nem SNMP: apenas são ligados e funcionam.",
        c: true,
        exp: "Equipamentos não gerenciáveis não têm agente de gerência. As formas de acesso valem para os modelos gerenciáveis."
      },
      {
        t: "lacuna",
        q: "O protocolo padrão para monitorar equipamentos de rede por um software de gerência (contadores, alarmes e traps) é o ___.",
        c: ["SNMP", "SNMPv2", "SNMPv3"],
        exp: "SNMP (Simple Network Management Protocol): o gerente consulta o agente do equipamento na porta UDP 161 e recebe traps na 162."
      }
    ]
  },
  {
    id: "L2Q10",
    lista: "L2",
    num: 10,
    topico: "ethernet",
    enunciado: "O que é uma bridge?",
    resposta: `<p><b>Bridge</b> (ponte) é um equipamento da <b>camada 2</b> que interliga dois ou mais segmentos de LAN. Ela lê o <b>endereço MAC</b> de destino de cada quadro e decide:</p><ul><li><b>filtra</b> (descarta) se o destino está no mesmo segmento de onde o quadro veio;</li><li><b>encaminha</b> só para o segmento do destino;</li><li><b>inunda</b> (todos os segmentos, menos o de origem) se o destino é desconhecido ou é broadcast.</li></ul><p>A tabela é montada por <b>aprendizado reverso</b>: a bridge anota o MAC de <b>origem</b> e a porta de cada quadro recebido. Assim, cada segmento vira um <b>domínio de colisão</b> separado, mas todos continuam no mesmo <b>domínio de broadcast</b>. É transparente para as máquinas e pode ligar LANs de tipos diferentes. O switch é uma bridge com muitas portas.</p>`,
    checklist: [
      "Equipamento de camada 2 que liga segmentos de LAN",
      "Decide pelo endereço MAC de destino",
      "Filtra, encaminha ou inunda quadros",
      "Aprende a tabela pelo MAC de origem",
      "Separa colisão, mas mantém um domínio de broadcast"
    ],
    chaves: [
      ["camada 2", "nível 2", "enlace"],
      ["mac", "endereço físico"],
      ["segmento", "segmentos", "lan", "lans"],
      ["filtra", "filtragem", "descarta"],
      ["aprende", "aprendizado", "tabela"],
      ["domínio de colisão", "colisão"]
    ],
    macete: "Bridge = porteiro que aprende onde cada um mora vendo de onde sai (MAC de origem).",
    itens: [
      {
        t: "mc",
        q: "O que é uma bridge?",
        op: [
          "Equipamento de camada 2 que liga segmentos de LAN pelo MAC",
          "Equipamento de camada 1 que regenera o sinal e o repete a todos",
          "Equipamento de camada 3 que encaminha pacotes pelo endereço IP",
          "Software que converte protocolos diferentes na camada de aplicação"
        ],
        c: 0,
        exp: [
          "Correto: a bridge lê o MAC de destino e só repassa o quadro ao segmento onde ele precisa chegar.",
          "Isso é o repetidor ou hub: não lê endereços e espalha tudo, inclusive colisões.",
          "Isso é o roteador. A bridge não olha o IP; é transparente para a camada de rede.",
          "Isso é o gateway de aplicação. A bridge atua no nível 2, sobre quadros."
        ]
      },
      {
        t: "vf",
        q: "A bridge repassa todos os quadros de um segmento para o outro, como um repetidor.",
        c: false,
        exp: "A bridge filtra: se o destino está no mesmo segmento de onde o quadro veio, descarta; só repassa o que precisa atravessar. É isso que separa os domínios de colisão."
      },
      {
        t: "lacuna",
        q: "A bridge aprende em que porta está cada máquina observando o endereço MAC de ___ dos quadros que recebe.",
        c: ["origem", "fonte", "source"],
        exp: "É o aprendizado reverso: se um quadro com origem X chegou pela porta 1, X está do lado da porta 1. O MAC de destino é usado para decidir o encaminhamento."
      },
      {
        t: "mc",
        q: "A bridge recebe um quadro para um MAC que ainda não está em sua tabela. O que ela faz?",
        op: [
          "Inunda: repassa a todas as outras portas",
          "Descarta o quadro e avisa a origem sobre o erro",
          "Envia uma consulta ARP para descobrir a porta",
          "Devolve o quadro pela própria porta de entrada"
        ],
        c: 0,
        exp: [
          "Correto: na dúvida, ela inunda. Quando o destino responder, o MAC dele será aprendido e os próximos quadros irão só para a porta certa.",
          "Descartar quebraria a comunicação com toda máquina ainda não aprendida; a bridge não manda mensagem de erro.",
          "O ARP descobre o MAC a partir de um IP e é usado pelos hosts; a bridge não consulta IP.",
          "Devolver pela porta de entrada não alcança um destino de outro segmento; ela repassa às outras portas."
        ]
      },
      {
        t: "vf",
        q: "A bridge repassa quadros de broadcast a todos os segmentos; por isso os segmentos ligados por ela continuam no mesmo domínio de broadcast.",
        c: true,
        exp: "A bridge separa domínios de colisão, não de broadcast. Para separar broadcast é preciso um roteador (ou VLANs)."
      }
    ]
  },
  {
    id: "L2Q11",
    lista: "L2",
    num: 11,
    topico: "ethernet",
    enunciado: "Como é o quadro Ethernet v2?",
    resposta: `<p>O quadro <b>Ethernet v2 (DIX)</b>, com tamanhos em bytes:</p><div class="diagrama"><pre>
+-----------+---------+--------+------+-----------+-----+
| Preâmbulo | Destino | Origem | Tipo |   Dados   | CRC |
|     8     |    6    |   6    |  2   | 46 a 1500 |  4  |
+-----------+---------+--------+------+-----------+-----+
</pre></div><ul><li><b>Preâmbulo</b>: 10101010... terminando em 11; sincroniza o relógio do receptor.</li><li><b>Destino e origem</b>: endereços <b>MAC</b> de 48 bits.</li><li><b>Tipo</b>: protocolo carregado nos dados (0x0800 = <b>IPv4</b>, 0x0806 = ARP).</li><li><b>Dados</b>: 46 a 1500 bytes; se faltar, completa com <b>preenchimento</b>.</li><li><b>CRC</b>: detecção de erros, 32 bits.</li></ul><p>Sem o preâmbulo, o quadro tem <b>mínimo de 64</b> e <b>máximo de 1518 bytes</b>. Diferença para o 802.3: no lugar do Tipo, o 802.3 original tem <b>Comprimento</b>; valor ≤ 1500 é comprimento, ≥ 0x0600 (1536) é tipo.</p>`,
    checklist: [
      "Ordem: preâmbulo, destino, origem, tipo, dados, CRC",
      "Tamanhos: 8, 6, 6, 2, 46–1500, 4 bytes",
      "Tipo identifica o protocolo (0x0800 = IPv4)",
      "Quadro de 64 a 1518 bytes sem preâmbulo",
      "802.3 original usa Comprimento no lugar de Tipo"
    ],
    chaves: [
      ["preâmbulo"],
      ["destino"],
      ["origem"],
      ["tipo", "type", "0x0800"],
      ["crc", "checksum", "fcs"],
      ["1500", "1518", "46", "64"]
    ],
    macete: "Pré-Destino-Origem-Tipo-Dados-CRC: 8-6-6-2-(46 a 1500)-4.",
    itens: [
      {
        t: "ordem",
        q: "Coloque os campos do quadro Ethernet v2 na ordem de transmissão",
        seq: ["Preâmbulo", "Endereço de destino", "Endereço de origem", "Tipo", "Dados", "CRC"],
        exp: "O destino vem antes da origem; o Tipo fica entre os endereços e os dados; o CRC fecha o quadro porque é calculado sobre tudo o que veio antes, exceto o preâmbulo."
      },
      {
        t: "assoc",
        q: "Associe cada campo do quadro Ethernet v2 ao seu tamanho",
        pares: [
          ["Preâmbulo", "8 bytes"],
          ["Endereço de destino", "6 bytes"],
          ["Tipo", "2 bytes"],
          ["Dados", "46 a 1500 bytes"],
          ["CRC", "4 bytes"]
        ],
        exp: "A origem também tem 6 bytes. Somando sem preâmbulo: 6 + 6 + 2 + 46 + 4 = 64 bytes (mínimo) e 6 + 6 + 2 + 1500 + 4 = 1518 bytes (máximo)."
      },
      {
        t: "lacuna",
        q: "No campo Tipo do Ethernet v2, o valor 0x0800 indica que os dados carregam um pacote ___.",
        c: ["IPv4", "IP", "IP v4", "IP versão 4"],
        exp: "0x0800 = IPv4; 0x0806 = ARP; 0x86DD = IPv6. O Tipo diz ao receptor a qual protocolo entregar os dados."
      },
      {
        t: "mc",
        q: "Sem contar o preâmbulo, quais são os tamanhos mínimo e máximo do quadro Ethernet v2?",
        op: ["64 e 1518 bytes", "46 e 1500 bytes", "72 e 1526 bytes", "64 e 1500 bytes"],
        c: 0,
        exp: [
          "Correto: 6 + 6 + 2 + 4 = 18 bytes de cabeçalho e CRC, mais 46 a 1500 bytes de dados.",
          "Esses são os limites só do campo de dados, não do quadro inteiro.",
          "Esses valores incluem os 8 bytes de preâmbulo, que a pergunta mandou excluir.",
          "O 64 está certo, mas 1500 é o máximo de dados; o quadro máximo soma mais 18 bytes: 1518."
        ]
      },
      {
        t: "vf",
        q: "No Ethernet v2 (DIX), o campo de 2 bytes após o endereço de origem indica o comprimento dos dados, como no 802.3 original.",
        c: false,
        exp: "No DIX esse campo é o Tipo (protocolo carregado). O 802.3 original pôs ali o Comprimento. Hoje os dois convivem: valor ≤ 1500 é comprimento; ≥ 0x0600 (1536) é tipo."
      },
      {
        t: "vf",
        q: "O mínimo de 64 bytes garante que a estação ainda esteja transmitindo quando a notícia de uma colisão no ponto mais distante do cabo voltar até ela.",
        c: true,
        exp: "A 10 Mbps, 64 bytes = 512 bits = 51,2 µs, pouco mais que o tempo de ida e volta no pior caso. Um quadro menor poderia terminar antes de a colisão ser percebida; por isso dados curtos recebem preenchimento."
      }
    ]
  }
);
