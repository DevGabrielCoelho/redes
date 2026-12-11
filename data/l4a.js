window.BANCO = window.BANCO || { topicos: [], questoes: [] };

BANCO.topicos.push(
  {
    id: "udp",
    lista: "L4",
    ordem: 9,
    titulo: "UDP e portas",
    resumo: "Características do UDP, função das portas de origem e destino, faixas de portas da IANA e o checksum (o “CRC” da lista) com pseudo-cabeçalho.",
    aula: [
      {
        titulo: "Mapa: de processo a processo",
        html: `<p>O IP entrega pacotes de <b>host a host</b>. A camada de transporte entrega de <b>processo a processo</b>, usando <b>portas</b>. O UDP é o transporte mínimo: IP + portas + checksum, nada mais.</p>
<div class="diagrama"><pre>
+-----------------+-----------------+
|  Porta origem   |  Porta destino  |
+-----------------+-----------------+
|   Comprimento   |    Checksum     |
+-----------------+-----------------+
|         Dados (variável)          |
+-----------------------------------+
</pre></div>
<p>Cada campo tem 16 bits: cabeçalho de <b>8 bytes</b>. Neste tópico: características, portas, faixas da IANA e checksum.</p>`
      },
      {
        titulo: "UDP é cartão-postal",
        html: `<p>Você escreve o cartão, joga na caixa e não sabe se chegou. Assim é o UDP: <b>sem conexão</b>, <b>sem ACK</b>, <b>sem retransmissão</b>, <b>sem ordem</b>, <b>sem controle de fluxo nem de congestionamento</b>. Em troca é rápido e leve, e cada datagrama chega <b>inteiro ou não chega</b> (preserva os limites da mensagem).</p>
<table><thead><tr><th>UDP combina</th><th>UDP não combina</th></tr></thead><tbody>
<tr><td>DNS, DHCP, VoIP, jogos online</td><td>Arquivos, e-mail, transação bancária</td></tr>
</tbody></table>
<p>Regra: se atraso dói mais que perda, ou a troca é uma pergunta curta, use UDP.</p>`
      },
      {
        titulo: "Portas: o apartamento dentro do prédio",
        html: `<p>O IP é o endereço do prédio; a <b>porta</b> (16 bits, 0 a 65535) é o apartamento. Vários processos dividem o mesmo IP. Na saída, o transporte junta os dados de todos (<b>multiplexação</b>); na chegada, separa pela <b>porta de destino</b> (<b>demultiplexação</b>).</p>
<p>A <b>porta de origem</b> é o remetente do envelope: diz para onde mandar a resposta. No UDP ela é opcional (0 quando não se espera resposta). O par IP + porta forma o <b>socket</b>.</p>`
      },
      {
        titulo: "Faixas de portas da IANA",
        html: `<table><thead><tr><th>Faixa</th><th>Nome</th><th>Uso</th></tr></thead><tbody>
<tr><td>0–1023</td><td>Bem conhecidas (well-known)</td><td>Serviços padrão; em Unix exigem privilégio</td></tr>
<tr><td>1024–49151</td><td>Registradas</td><td>Aplicações registradas na IANA (ex.: 3306 MySQL)</td></tr>
<tr><td>49152–65535</td><td>Dinâmicas/privadas</td><td>Portas efêmeras dos clientes</td></tr>
</tbody></table>
<p>O servidor fica numa porta conhecida; o cliente usa uma porta alta qualquer. Decore: 21 FTP, 22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 443 HTTPS.</p>`
      },
      {
        titulo: "O “CRC” que é checksum",
        html: `<p>A lista diz CRC, mas o UDP usa <b>checksum</b>: soma em <b>complemento de 1</b> de palavras de 16 bits, depois complementada. CRC (divisão polinomial) é do enlace, como o FCS do Ethernet.</p>
<div class="diagrama"><pre>
+-----------------------------------+
|     Endereço IP de origem (32)    |
+-----------------------------------+
|    Endereço IP de destino (32)    |
+--------+--------+-----------------+
| zero(8)|prot.(8)| Comprimento UDP |
|        |  = 17  |      (16)       |
+--------+--------+-----------------+
</pre></div>
<p>Esse <b>pseudo-cabeçalho</b> não viaja: só entra na soma, junto com cabeçalho e dados. Checksum 0 no IPv4 = não calculado; no IPv6 é obrigatório.</p>`
      }
    ],
    revisao: [
      "UDP: <b>sem conexão</b>, <b>não confiável</b>, sem ordem, sem controle de fluxo e de congestionamento, cabeçalho de <b>8 bytes</b>.",
      "UDP serve para <b>DNS, VoIP, jogos, DHCP</b>; não serve para <b>arquivos, e-mail, transação bancária</b>.",
      "Porta de <b>destino</b> escolhe o processo (demultiplexação); porta de <b>origem</b> permite a resposta e é opcional no UDP (0).",
      "IANA: <b>0–1023</b> bem conhecidas, <b>1024–49151</b> registradas, <b>49152–65535</b> dinâmicas.",
      "“CRC” do UDP = <b>checksum</b> sobre <b>pseudo-cabeçalho</b> (IPs, zero, protocolo 17, comprimento) + cabeçalho + dados."
    ]
  },
  {
    id: "tcp",
    lista: "L4",
    ordem: 10,
    titulo: "TCP: características e cabeçalho",
    resumo: "Características do TCP, quando usá-lo, portas TCP × UDP e os campos do cabeçalho: sequência, Offset, flags, Window e checksum.",
    aula: [
      {
        titulo: "Mapa: TCP é um telefonema",
        html: `<p>Antes de falar, você liga e o outro atende: <b>conexão</b> (three-way handshake). Na ligação, os dois falam ao mesmo tempo (<b>full-duplex</b>), só entre vocês (<b>ponto a ponto</b>). O que não foi ouvido é repetido (<b>confiável</b>: ACK + retransmissão), na ordem certa (<b>número de sequência</b>). No fim, cada um desliga (FIN).</p>
<p>Neste tópico: características, quando usar, portas TCP × UDP e os campos do cabeçalho: sequência, Offset, flags, Window e checksum.</p>`
      },
      {
        titulo: "TCP × UDP lado a lado",
        html: `<table><thead><tr><th></th><th>TCP</th><th>UDP</th></tr></thead><tbody>
<tr><td>Conexão</td><td>Sim (handshake)</td><td>Não</td></tr>
<tr><td>Confiável / em ordem</td><td>Sim</td><td>Não</td></tr>
<tr><td>Fluxo e congestionamento</td><td>Controla</td><td>Não controla</td></tr>
<tr><td>Unidade</td><td>Fluxo de bytes</td><td>Datagrama (mensagem)</td></tr>
<tr><td>Destinos</td><td>Só ponto a ponto</td><td>Também broadcast/multicast</td></tr>
<tr><td>Cabeçalho</td><td>20 a 60 bytes</td><td>8 bytes</td></tr>
<tr><td>Checksum</td><td>Obrigatório (protocolo 6)</td><td>Opcional no IPv4 (protocolo 17)</td></tr>
</tbody></table>
<p>Mesmo número de porta nos dois? Pode: o campo <b>Protocol</b> do IP separa.</p>`
      },
      {
        titulo: "Cabeçalho TCP",
        html: `<div class="diagrama"><pre>
+-------------------+-------------------+
|  Porta de origem  | Porta de destino  |
+-------------------+-------------------+
|          Número de sequência          |
+---------------------------------------+
|         Número de confirmação         |
+------+------+-----+-------------------+
|Offset| Res. |Flags|      Window       |
+------+------+-----+-------------------+
|     Checksum      | Ponteiro urgente  |
+-------------------+-------------------+
|         Opções (0 a 40 bytes)         |
+---------------------------------------+
|                 Dados                 |
+---------------------------------------+
</pre></div>
<p>Cada linha tem 32 bits. As cinco primeiras são fixas: <b>20 bytes</b>. As opções fazem o cabeçalho variar até <b>60 bytes</b>. Compare com o UDP: as portas são iguais, mas o TCP acrescenta sequência e confirmação (confiabilidade), Offset (tamanho do cabeçalho), flags (controle da conexão), Window (controle de fluxo) e ponteiro urgente.</p>`
      },
      {
        titulo: "Sequência e Offset: numerando bytes",
        html: `<p>O TCP numera <b>bytes</b>, não segmentos. Pense num livro: o número de sequência é a página onde o trecho começa; o ACK é “quero a próxima página”. Cada lado escolhe seu número inicial (<b>ISN</b>) e o anuncia no SYN.</p>
<p>Exemplo: seq = 5000 com 200 bytes leva os bytes 5000 a 5199; o ACK de volta é 5200.</p>
<p>O <b>Offset</b> conta o cabeçalho em palavras de 4 bytes, porque as opções variam. Offset = 6 → cabeçalho de 24 bytes; os dados começam logo depois.</p>`
      },
      {
        titulo: "As seis flags",
        html: `<ul>
<li><b>SYN</b>: abre a conexão e sincroniza a sequência.</li>
<li><b>ACK</b>: o número de confirmação vale.</li>
<li><b>FIN</b>: acabaram os dados deste lado.</li>
<li><b>RST</b>: derruba a conexão na hora.</li>
<li><b>URG</b>: há dado urgente (ponteiro urgente vale).</li>
<li><b>PSH</b>: entregue já à aplicação.</li>
</ul>
<div class="diagrama"><pre>
Cliente                      Servidor
   |---- SYN (seq=x) -------------->|
   |&lt;--- SYN+ACK (seq=y, ack=x+1) --|
   |---- ACK (ack=y+1) ------------>|
</pre></div>`
      },
      {
        titulo: "Window: quanto ainda cabe",
        html: `<p>O receptor é um copo; o campo <b>Window</b> diz quanto ainda cabe. Cada ACK leva a janela: “recebi até aqui e aceito mais N bytes”. O transmissor nunca passa disso: é o <b>controle de fluxo</b>.</p>
<p>Copo cheio: <b>Window = 0</b>. O transmissor para (só pode mandar dado urgente ou uma sonda de 1 byte) e espera uma <b>atualização de janela</b>. Se essa atualização se perder, o <b>temporizador de persistência</b> evita que os dois lados fiquem esperando para sempre.</p>`
      }
    ],
    revisao: [
      "TCP: <b>orientado a conexão</b>, <b>confiável</b>, <b>em ordem</b>, <b>full-duplex</b>, <b>ponto a ponto</b>, <b>fluxo de bytes</b>, controle de fluxo e de congestionamento.",
      "Porta TCP e UDP podem ter o mesmo número: o campo <b>Protocol</b> do IP (<b>6</b> TCP, <b>17</b> UDP) separa.",
      "<b>Número de sequência</b> = número do <b>primeiro byte</b> de dados do segmento; <b>Offset</b> = tamanho do cabeçalho em <b>palavras de 32 bits</b> (5 a 15 → 20 a 60 bytes).",
      "Flags: <b>SYN</b> abre, <b>FIN</b> fecha, <b>RST</b> aborta, <b>ACK</b> confirma, <b>URG</b> urgente, <b>PSH</b> entrega já.",
      "<b>Window</b> = bytes que o receptor aceita após o byte confirmado; <b>0</b> = buffer cheio, transmissor para. Checksum TCP = pseudo-cabeçalho (protocolo 6) + cabeçalho + dados, <b>obrigatório</b>."
    ]
  }
);

BANCO.questoes.push(
  {
    id: "L4Q01",
    lista: "L4",
    num: 1,
    topico: "udp",
    enunciado: "Quais as características do UDP? Cite uma aplicação na qual o emprego de UDP é adequado. Cite uma aplicação na qual o emprego de UDP não é adequado.",
    resposta: `<p>O <b>UDP</b> (User Datagram Protocol, RFC 768) é um transporte simples:</p>
<ul>
<li><b>Não orientado a conexão</b>: não há handshake; cada datagrama é independente.</li>
<li><b>Não confiável</b>: sem confirmação (ACK), sem retransmissão, sem garantia de ordem.</li>
<li><b>Sem controle de fluxo e de congestionamento</b>.</li>
<li>Preserva os <b>limites das mensagens</b> (datagramas).</li>
<li><b>Cabeçalho de 8 bytes</b>: porta de origem, porta de destino, comprimento e checksum.</li>
<li>Baixo overhead e baixa latência; aceita <b>broadcast e multicast</b>.</li>
</ul>
<p><b>Adequado</b>: <b>DNS</b> (consulta curta de pergunta e resposta), VoIP, jogos online, DHCP. <b>Não adequado</b>: <b>transferência de arquivos</b> ou e-mail, em que um byte perdido corrompe o resultado e é preciso entrega confiável e ordenada (TCP).</p>`,
    checklist: [
      "Não orientado a conexão, sem handshake",
      "Não confiável: sem ACK, retransmissão nem ordenação",
      "Sem controle de fluxo/congestionamento; cabeçalho de 8 bytes",
      "Exemplo adequado: DNS, VoIP, jogos ou streaming ao vivo",
      "Exemplo inadequado: arquivos, e-mail ou transação bancária"
    ],
    chaves: [
      ["não orientado a conexão", "não orientado à conexão", "sem conexão", "connectionless"],
      ["não confiável", "sem garantia de entrega", "sem confirmação", "sem ack"],
      ["8 bytes", "oito bytes", "baixo overhead", "cabeçalho pequeno"],
      ["dns", "voip", "jogos", "streaming", "dhcp", "videoconferência"],
      ["transferência de arquivos", "ftp", "e-mail", "email", "bancária", "banco"]
    ],
    macete: "UDP é cartão-postal: joga na caixa e torce. TCP é carta registrada com aviso de recebimento.",
    itens: [
      {
        t: "mc",
        q: "Qual característica pertence ao UDP?",
        op: [
          "Preserva os limites de cada mensagem enviada (datagrama)",
          "Entrega os dados na ordem em que foram enviados",
          "Estabelece conexão com handshake antes de enviar",
          "Reduz a taxa de envio quando detecta congestionamento"
        ],
        c: 0,
        exp: [
          "Correto. Cada datagrama UDP chega inteiro ou não chega; o receptor lê exatamente a mensagem que foi enviada.",
          "Entrega em ordem é do TCP (número de sequência). O UDP entrega fora de ordem se os datagramas chegarem assim.",
          "Handshake de três vias é do TCP. O UDP envia direto, sem conexão.",
          "Controle de congestionamento é do TCP. O UDP não tem nenhum: a aplicação envia na taxa que quiser."
        ]
      },
      {
        t: "vf",
        q: "O UDP retransmite automaticamente um datagrama perdido, só que mais rápido que o TCP.",
        c: false,
        exp: "Falso. O UDP não tem ACK nem retransmissão. Se a aplicação precisa recuperar perdas (ex.: o cliente DNS repetindo a consulta), ela mesma faz isso."
      },
      {
        t: "mc",
        q: "Em qual aplicação o UDP é a escolha adequada?",
        op: [
          "Chamada de voz sobre IP (VoIP)",
          "Download de um arquivo de instalação",
          "Envio de e-mail com anexo",
          "Transferência bancária pelo aplicativo"
        ],
        c: 0,
        exp: [
          "Correto. Na voz, um pedaço retransmitido chegaria tarde demais; atraso é pior que perda.",
          "Arquivo precisa chegar íntegro e em ordem; um byte perdido corrompe o instalador. Isso pede TCP.",
          "E-mail (SMTP) exige entrega confiável; usa TCP, porta 25.",
          "Transação bancária não tolera perda nem duplicação; usa TCP (HTTPS)."
        ]
      },
      {
        t: "lacuna",
        q: "O cabeçalho UDP tem tamanho fixo de ___ bytes.",
        c: ["8", "oito"],
        exp: "Quatro campos de 16 bits: porta de origem, porta de destino, comprimento e checksum = 8 bytes. O TCP tem no mínimo 20."
      },
      {
        t: "vf",
        q: "Por não ter conexão, o UDP pode enviar para endereços de broadcast e multicast, o que o TCP não faz.",
        c: true,
        exp: "Verdadeiro. O TCP é ponto a ponto (uma conexão entre dois sockets). O DHCP usa broadcast UDP justamente porque o cliente ainda não tem IP."
      }
    ]
  },
  {
    id: "L4Q02",
    lista: "L4",
    num: 2,
    topico: "udp",
    enunciado: "O qual a função dos campos “source port” e “destination port” no protocolo UDP?",
    resposta: `<p>O IP entrega o datagrama ao <b>host</b>; as portas identificam o <b>processo</b> (aplicação) dentro dele.</p>
<ul>
<li><b>Destination port</b> (16 bits): indica a qual processo do host de destino o datagrama deve ser entregue. É a base da <b>demultiplexação</b>: o sistema operacional entrega os dados ao socket associado àquela porta (ex.: 53 = DNS).</li>
<li><b>Source port</b> (16 bits): identifica o processo que enviou, para que a <b>resposta</b> volte a ele (na resposta, vira a porta de destino). Permite a <b>multiplexação</b> de vários processos no mesmo host. No UDP é <b>opcional</b>: se não usada, vale <b>0</b>.</li>
</ul>
<p>O par (endereço IP, porta) forma o <b>socket</b>, ponto final da comunicação.</p>`,
    checklist: [
      "Portas identificam processos/aplicações, não hosts",
      "Porta de destino: a qual processo entregar (demultiplexação)",
      "Porta de origem: para onde enviar a resposta",
      "Porta de origem é opcional no UDP (zero)",
      "Campos de 16 bits; IP + porta = socket"
    ],
    chaves: [
      ["processo", "aplicação", "aplicações"],
      ["porta de destino", "destination port", "destino"],
      ["porta de origem", "source port", "resposta"],
      ["multiplexação", "demultiplexação", "multiplexar"],
      ["socket"],
      ["16 bits", "65535", "65.535"]
    ],
    macete: "IP é o endereço do prédio; a porta é o número do apartamento.",
    itens: [
      {
        t: "mc",
        q: "O que o campo destination port identifica?",
        op: [
          "O processo do host de destino que deve receber os dados",
          "O host de destino dentro da rede local do receptor",
          "A interface de rede física da máquina receptora",
          "O roteador de saída que leva até a rede de destino"
        ],
        c: 0,
        exp: [
          "Correto. Na chegada, o sistema operacional olha a porta de destino e entrega ao socket ligado a ela (demultiplexação).",
          "Quem identifica o host é o endereço IP (camada de rede); a porta atua depois, dentro do host.",
          "A interface física é identificada pelo endereço MAC (camada de enlace), não por porta de transporte.",
          "Escolher o roteador é tarefa da camada de rede; a porta só importa nos hosts finais."
        ]
      },
      {
        t: "vf",
        q: "No UDP a porta de origem é obrigatória, pois sem ela o datagrama não pode ser entregue.",
        c: false,
        exp: "Falso. A entrega depende da porta de destino. A porta de origem é opcional no UDP: se o emissor não espera resposta, coloca 0 (RFC 768)."
      },
      {
        t: "lacuna",
        q: "Quando o emissor UDP não precisa de resposta, o campo source port pode ser preenchido com o valor ___.",
        c: ["0", "zero"],
        exp: "RFC 768: a porta de origem é opcional; quando não usada, o campo leva zero."
      },
      {
        t: "assoc",
        q: "Associe cada conceito à sua descrição",
        pares: [
          ["Porta de destino", "Escolhe o processo que recebe o datagrama"],
          ["Porta de origem", "Indica para onde a resposta deve voltar"],
          ["Endereço IP", "Identifica o host na rede"],
          ["Socket", "Par endereço IP + número de porta"]
        ],
        exp: "O IP leva até o host; a porta de destino escolhe o processo; a porta de origem permite responder; IP + porta = socket."
      },
      {
        t: "mc",
        q: "Um cliente consulta um servidor DNS usando porta de origem 51000. Quais portas aparecem no datagrama de resposta?",
        op: [
          "Origem 53 e destino 51000",
          "Origem 51000 e destino 53",
          "Origem 53 e destino 53",
          "Origem 0 e destino 51000"
        ],
        c: 0,
        exp: [
          "Correto. Na resposta os papéis se invertem: a porta de origem da consulta vira a porta de destino da resposta.",
          "Isso é a consulta (cliente para servidor), não a resposta: na volta as portas trocam de lugar.",
          "O cliente não escuta na 53; ele usa uma porta efêmera, e é para ela que a resposta precisa ir.",
          "O servidor responde a partir da 53 para o cliente reconhecer a resposta; origem 0 é para quem não espera retorno."
        ]
      }
    ]
  },
  {
    id: "L4Q03",
    lista: "L4",
    num: 3,
    topico: "udp",
    enunciado: "O que são os “IANA WELL KNOWN PORT NUMBERS?",
    resposta: `<p>São os <b>números de porta de 0 a 1023</b>, atribuídos pela <b>IANA</b> (Internet Assigned Numbers Authority) a <b>serviços padronizados</b>. Assim o cliente sabe de antemão em que porta procurar o servidor. Em sistemas Unix, só processos privilegiados (root) podem usá-las. Exemplos:</p>
<table><thead><tr><th>Porta</th><th>Serviço</th><th>Porta</th><th>Serviço</th></tr></thead><tbody>
<tr><td>20/21</td><td>FTP (dados/controle)</td><td>69</td><td>TFTP</td></tr>
<tr><td>22</td><td>SSH</td><td>80</td><td>HTTP</td></tr>
<tr><td>23</td><td>Telnet</td><td>110</td><td>POP3</td></tr>
<tr><td>25</td><td>SMTP</td><td>143</td><td>IMAP</td></tr>
<tr><td>53</td><td>DNS</td><td>161</td><td>SNMP</td></tr>
<tr><td>67/68</td><td>DHCP (servidor/cliente)</td><td>443</td><td>HTTPS</td></tr>
</tbody></table>
<p>Demais faixas da IANA: <b>1024–49151</b> registradas; <b>49152–65535</b> dinâmicas/privadas (efêmeras, usadas pelos clientes).</p>`,
    checklist: [
      "Portas 0 a 1023 reservadas pela IANA",
      "Associadas a serviços padrão conhecidos",
      "Cliente sabe a porta do servidor de antemão",
      "Exemplos: 80 HTTP, 53 DNS, 25 SMTP, 21 FTP",
      "Registradas 1024–49151; dinâmicas 49152–65535"
    ],
    chaves: [
      ["iana"],
      ["0 a 1023", "0-1023", "1023", "1024"],
      ["serviço", "serviços", "servidor"],
      ["80", "http"],
      ["53", "dns", "25", "smtp", "21", "ftp", "22", "ssh"],
      ["49152", "dinâmicas", "efêmeras", "registradas"]
    ],
    macete: "Abaixo de 1024 é o “endereço oficial” do serviço; o cliente pega uma porta alta qualquer.",
    itens: [
      {
        t: "assoc",
        q: "Associe cada porta bem conhecida ao seu serviço",
        pares: [
          ["Porta 22", "SSH"],
          ["Porta 25", "SMTP"],
          ["Porta 53", "DNS"],
          ["Porta 110", "POP3"],
          ["Porta 443", "HTTPS"]
        ],
        exp: "Decore em pares: 20/21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 67/68 DHCP, 69 TFTP, 80 HTTP, 110 POP3, 143 IMAP, 161 SNMP, 443 HTTPS."
      },
      {
        t: "lacuna",
        q: "Um servidor web HTTP escuta, por padrão, na porta ___.",
        c: ["80"],
        exp: "80 = HTTP; 443 = HTTPS (HTTP sobre TLS)."
      },
      {
        t: "lacuna",
        q: "A faixa de well-known ports definida pela IANA vai de 0 a ___.",
        c: ["1023"],
        exp: "0–1023 bem conhecidas; 1024–49151 registradas; 49152–65535 dinâmicas/privadas."
      },
      {
        t: "mc",
        q: "Um navegador abre conexão com um servidor web. Que porta de origem o navegador normalmente usa?",
        op: [
          "Uma porta efêmera alta, escolhida pelo sistema operacional",
          "A porta 80, a mesma usada pelo servidor web",
          "A porta 0, pois o cliente não precisa de porta",
          "Uma well-known port livre, abaixo de 1024"
        ],
        c: 0,
        exp: [
          "Correto. O sistema operacional escolhe uma porta alta livre (a IANA reserva 49152–65535 para isso); a porta bem conhecida é a do servidor.",
          "80 é a porta do servidor (destino). Se o cliente também usasse 80, dois navegadores no mesmo host colidiriam.",
          "Sem porta de origem a resposta não teria para onde voltar; origem 0 só existe no UDP, quando não se espera resposta.",
          "Well-known ports ficam para serviços padrão e exigem privilégio em Unix; clientes usam portas altas."
        ]
      },
      {
        t: "mc",
        q: "Qual faixa a IANA chama de portas registradas?",
        op: ["1024 a 49151", "0 a 1023", "49152 a 65535", "1 a 65535"],
        c: 0,
        exp: [
          "Correto. Portas registradas vão de 1024 a 49151 (ex.: 3306 do MySQL).",
          "0–1023 são as well-known ports, reservadas a serviços padrão.",
          "49152–65535 são as dinâmicas/privadas (efêmeras), não as registradas.",
          "1–65535 é praticamente todo o espaço de 16 bits, não uma faixa da classificação."
        ]
      },
      {
        t: "vf",
        q: "Uma porta bem conhecida como a 53 só pode ser usada com UDP.",
        c: false,
        exp: "Falso. A IANA reserva o número para o serviço em TCP e UDP. O DNS usa UDP 53 nas consultas comuns e TCP 53 em transferências de zona e respostas grandes."
      }
    ]
  },
  {
    id: "L4Q04",
    lista: "L4",
    num: 4,
    topico: "udp",
    enunciado: "Quais as informações são utilizadas no cálculo do CRC do protocolo UDP?",
    resposta: `<p>Pegadinha: o UDP não usa CRC, e sim um <b>checksum de 16 bits</b>: o <b>complemento de 1 da soma em complemento de 1</b> das palavras de 16 bits. Entram no cálculo:</p>
<ul>
<li><b>Pseudo-cabeçalho</b> tirado do IP: <b>IP de origem</b>, <b>IP de destino</b>, um byte <b>zero</b>, <b>protocolo (17)</b> e <b>comprimento UDP</b>.</li>
<li><b>Cabeçalho UDP</b> (com o campo checksum zerado durante o cálculo).</li>
<li><b>Dados</b>, completados com um byte zero se o tamanho for ímpar.</li>
</ul>
<p>O pseudo-cabeçalho não é transmitido; serve para detectar datagrama <b>entregue ao host ou ao protocolo errado</b>. No IPv4 o checksum é <b>opcional</b> (0 = não calculado); no <b>IPv6 é obrigatório</b>.</p>`,
    checklist: [
      "É checksum de 16 bits (complemento de 1), não CRC",
      "Pseudo-cabeçalho: IP origem, IP destino, zero, protocolo 17, comprimento",
      "Inclui cabeçalho UDP e dados (com enchimento)",
      "Pseudo-cabeçalho detecta entrega ao destino errado",
      "Opcional no IPv4 (zero); obrigatório no IPv6"
    ],
    chaves: [
      ["pseudo-cabeçalho", "pseudocabeçalho", "pseudo cabeçalho", "pseudoheader", "pseudo-header"],
      ["ip de origem", "endereço de origem", "ip origem", "endereço ip de origem"],
      ["ip de destino", "endereço de destino", "ip destino", "endereço ip de destino"],
      ["protocolo", "17"],
      ["comprimento", "tamanho", "length"],
      ["complemento de 1", "complemento de um", "checksum", "soma"]
    ],
    macete: "Checksum do UDP soma “de quem, para quem, qual protocolo, quanto” + cabeçalho + dados.",
    itens: [
      {
        t: "mc",
        q: "Qual destas informações NÃO entra no cálculo do checksum do UDP?",
        op: [
          "O TTL do cabeçalho IP",
          "O endereço IP de destino",
          "O número do protocolo (17)",
          "Os dados do datagrama"
        ],
        c: 0,
        exp: [
          "Correto. O TTL muda a cada roteador; se entrasse, o checksum falharia no caminho. O pseudo-cabeçalho só usa campos que não mudam fim a fim.",
          "Entra: o IP de destino faz parte do pseudo-cabeçalho, para detectar entrega ao host errado.",
          "Entra: o protocolo 17 está no pseudo-cabeçalho, para detectar entrega ao protocolo errado.",
          "Entra: o checksum cobre pseudo-cabeçalho, cabeçalho UDP e dados."
        ]
      },
      {
        t: "ordem",
        q: "Coloque os campos do pseudo-cabeçalho UDP (IPv4) na ordem em que aparecem",
        seq: [
          "Endereço IP de origem",
          "Endereço IP de destino",
          "Byte zero",
          "Protocolo (17)",
          "Comprimento UDP"
        ],
        exp: "32 + 32 bits de endereços, 8 bits zero, 8 bits de protocolo e 16 bits de comprimento: 12 bytes que só entram na soma, sem serem transmitidos."
      },
      {
        t: "vf",
        q: "O pseudo-cabeçalho é enviado junto com o datagrama UDP, logo antes do cabeçalho UDP.",
        c: false,
        exp: "Falso. Ele não é transmitido. Emissor e receptor o montam a partir das informações do IP apenas para calcular o checksum."
      },
      {
        t: "vf",
        q: "No UDP sobre IPv4, um checksum igual a 0 significa que o emissor não calculou o checksum.",
        c: true,
        exp: "Verdadeiro. O checksum é opcional no IPv4. Se a conta der zero de verdade, o emissor envia todos os bits em 1 para não confundir. No IPv6 o checksum é obrigatório."
      },
      {
        t: "mc",
        q: "Qual é o nome correto do campo de verificação de erros do UDP, que a lista chama de CRC?",
        op: [
          "Checksum de 16 bits em complemento de 1",
          "CRC-32 polinomial, como o do Ethernet",
          "Paridade simples de 1 bit por byte",
          "Código de Hamming que corrige erros"
        ],
        c: 0,
        exp: [
          "Correto. É uma soma em complemento de 1 de palavras de 16 bits, cujo resultado é complementado.",
          "CRC-32 é o FCS do quadro Ethernet (camada de enlace); o UDP usa uma soma, bem mais simples.",
          "Paridade é outra técnica, típica de enlace; o UDP soma palavras de 16 bits.",
          "O checksum só detecta erros, não corrige. Um datagrama com checksum errado é descartado."
        ]
      },
      {
        t: "lacuna",
        q: "No pseudo-cabeçalho do UDP, o campo protocolo leva o valor ___.",
        c: ["17", "dezessete"],
        exp: "17 = UDP; 6 = TCP; 1 = ICMP. É o mesmo valor do campo Protocol do cabeçalho IP."
      }
    ]
  },
  {
    id: "L4Q05",
    lista: "L4",
    num: 5,
    topico: "tcp",
    enunciado: "Cite as principais características do protocolo TCP.",
    resposta: `<ul>
<li><b>Orientado a conexão</b>: three-way handshake (SYN, SYN+ACK, ACK) antes dos dados; encerramento com FIN.</li>
<li><b>Confiável</b>: confirmações (ACK), retransmissão por timeout e checksum obrigatório.</li>
<li><b>Entrega em ordem</b> e sem duplicação, graças ao número de sequência.</li>
<li><b>Full-duplex</b>: dados nos dois sentidos ao mesmo tempo.</li>
<li><b>Ponto a ponto</b>: cada conexão liga exatamente dois sockets; não faz broadcast nem multicast.</li>
<li><b>Fluxo de bytes</b>: não preserva limites de mensagens.</li>
<li><b>Controle de fluxo</b> (janela deslizante anunciada pelo receptor) e <b>controle de congestionamento</b> (janela de congestionamento, slow start).</li>
<li>Cabeçalho de <b>20 a 60 bytes</b>.</li>
</ul>`,
    checklist: [
      "Orientado a conexão (three-way handshake)",
      "Confiável: ACK, retransmissão e entrega em ordem",
      "Full-duplex e ponto a ponto",
      "Fluxo de bytes, sem limites de mensagem",
      "Controle de fluxo e de congestionamento"
    ],
    chaves: [
      ["orientado a conexão", "orientado à conexão", "handshake"],
      ["confiável", "confiabilidade", "retransmissão", "ack"],
      ["em ordem", "ordenada", "sequência"],
      ["full-duplex", "full duplex", "bidirecional"],
      ["ponto a ponto", "ponto-a-ponto"],
      ["controle de fluxo", "controle de congestionamento", "janela"]
    ],
    macete: "TCP é um telefonema: liga, confirma que ouviu, fala nos dois sentidos e desliga.",
    itens: [
      {
        t: "mc",
        q: "Um processo faz três escritas de 100 bytes cada numa conexão TCP. O que o receptor pode obter?",
        op: [
          "Os 300 bytes numa só leitura, sem marcas entre mensagens",
          "Sempre três leituras separadas de 100 bytes cada",
          "Os três blocos em qualquer ordem, conforme a rede",
          "Só o primeiro bloco, até os outros serem confirmados"
        ],
        c: 0,
        exp: [
          "Correto. TCP é fluxo de bytes: não preserva limites de mensagem. O receptor pode ler 300, 150 + 150 etc.",
          "Isso é comportamento de datagrama (o UDP preserva limites); no TCP os limites se perdem.",
          "O TCP entrega em ordem: o número de sequência reordena antes de entregar à aplicação.",
          "Os ACKs não bloqueiam a entrega do que já chegou em ordem; a janela permite vários segmentos em trânsito."
        ]
      },
      {
        t: "vf",
        q: "O TCP pode ser usado para enviar um mesmo segmento a vários hosts por multicast.",
        c: false,
        exp: "Falso. O TCP é ponto a ponto: cada conexão tem exatamente duas extremidades. Multicast e broadcast usam UDP."
      },
      {
        t: "vf",
        q: "O TCP é full-duplex: numa mesma conexão os dois lados podem enviar dados ao mesmo tempo.",
        c: true,
        exp: "Verdadeiro. Cada sentido tem seu número de sequência e sua janela, e os ACKs podem ir de carona nos dados (piggybacking)."
      },
      {
        t: "assoc",
        q: "Associe cada característica do TCP ao mecanismo que a implementa",
        pares: [
          ["Orientado a conexão", "Three-way handshake (SYN, SYN+ACK, ACK)"],
          ["Entrega em ordem", "Número de sequência"],
          ["Confiabilidade", "ACK e retransmissão por timeout"],
          ["Controle de fluxo", "Campo Window anunciado pelo receptor"],
          ["Controle de congestionamento", "Janela de congestionamento e slow start"]
        ],
        exp: "Cada promessa do TCP tem um mecanismo: handshake abre, sequência ordena, ACK + timeout garantem entrega, Window protege o receptor e a janela de congestionamento protege a rede."
      },
      {
        t: "lacuna",
        q: "Sem opções, o cabeçalho TCP tem ___ bytes.",
        c: ["20", "vinte"],
        exp: "20 bytes sem opções; com opções chega a 60 (Offset máximo 15 × 4). O UDP tem 8."
      }
    ]
  },
  {
    id: "L4Q06",
    lista: "L4",
    num: 6,
    topico: "tcp",
    enunciado: "Quais as características do TCP? Cite uma aplicação na qual o emprego de TCP é adequado. Cite uma aplicação na qual o emprego de TCP não é adequado.",
    resposta: `<p>O <b>TCP</b> é <b>orientado a conexão</b> (three-way handshake), <b>confiável</b> (ACK, retransmissão, checksum obrigatório), entrega os bytes <b>em ordem</b> e sem duplicação, é <b>full-duplex</b> e <b>ponto a ponto</b>, trata os dados como <b>fluxo de bytes</b> e faz <b>controle de fluxo</b> e <b>de congestionamento</b>. O preço é mais overhead (cabeçalho de 20 a 60 bytes) e mais atraso.</p>
<p><b>Adequado</b>: <b>navegação web (HTTP/HTTPS)</b>, e-mail (SMTP), transferência de arquivos (FTP), SSH, em que todo byte precisa chegar íntegro e em ordem.</p>
<p><b>Não adequado</b>: <b>VoIP</b>, jogos online e transmissão ao vivo: um dado retransmitido chega tarde demais, e o atraso atrapalha mais que a perda. Também não serve para <b>multicast/broadcast</b>.</p>`,
    checklist: [
      "Orientado a conexão, confiável, entrega em ordem",
      "Full-duplex, ponto a ponto, controle de fluxo/congestionamento",
      "Adequado: web, e-mail, FTP ou SSH",
      "Inadequado: VoIP, jogos, streaming ao vivo ou multicast",
      "Justificativa: retransmissão gera atraso em tempo real"
    ],
    chaves: [
      ["orientado a conexão", "orientado à conexão", "handshake"],
      ["confiável", "retransmissão", "ack"],
      ["http", "web", "e-mail", "email", "ftp", "ssh", "smtp"],
      ["voip", "jogos", "streaming", "ao vivo", "videoconferência", "multicast"],
      ["atraso", "latência", "tempo real"]
    ],
    macete: "Precisa de TODOS os bytes? TCP. Precisa chegar AGORA? UDP.",
    itens: [
      {
        t: "mc",
        q: "Em qual aplicação o TCP é adequado?",
        op: [
          "Download de um arquivo via FTP",
          "Chamada de voz em tempo real (VoIP)",
          "Jogo de tiro online em tempo real",
          "Envio de vídeo a um grupo multicast"
        ],
        c: 0,
        exp: [
          "Correto. O arquivo tem que chegar completo e em ordem; o TCP garante isso com ACK e retransmissão.",
          "Na voz, um pacote retransmitido chega tarde e vira engasgo; perder um pedaço é melhor. VoIP usa UDP (RTP).",
          "Jogos enviam a posição várias vezes por segundo; esperar a retransmissão de uma posição velha gera lag. Usam UDP.",
          "O TCP é ponto a ponto e não tem multicast; envio para grupo usa UDP."
        ]
      },
      {
        t: "mc",
        q: "Por que o TCP é inadequado para VoIP?",
        op: [
          "A retransmissão de perdas atrasa a fala, e atraso é pior que perda",
          "O TCP descarta de vez os segmentos de áudio corrompidos",
          "O TCP não tem checksum, então o áudio chegaria com ruído",
          "O TCP preserva limites de mensagem e quebra os quadros de áudio"
        ],
        c: 0,
        exp: [
          "Correto. Esperar a retransmissão trava a conversa; na voz, um trecho atrasado já não serve.",
          "Quem descarta sem recuperar é o UDP; o TCP retransmite, e é justamente essa retransmissão que causa o atraso.",
          "O checksum do TCP é obrigatório; o problema do TCP na voz não é erro, é atraso.",
          "É o contrário: o TCP é fluxo de bytes e não preserva limites; quem preserva é o UDP."
        ]
      },
      {
        t: "vf",
        q: "O TCP é adequado quando a aplicação prefere receber tudo certo, mesmo que com algum atraso.",
        c: true,
        exp: "Verdadeiro. É o caso de web, e-mail, arquivos e transações: integridade e ordem valem mais que latência."
      },
      {
        t: "vf",
        q: "Por ser confiável, o TCP é sempre a melhor opção, inclusive para chamadas de vídeo em tempo real.",
        c: false,
        exp: "Falso. Em tempo real o dado atrasado perde o valor, e retransmitir causa travamentos. VoIP e videoconferência costumam usar UDP (RTP)."
      },
      {
        t: "assoc",
        q: "Associe cada aplicação ao transporte adequado e ao motivo",
        pares: [
          ["Download de arquivo", "TCP: um byte perdido corrompe o arquivo"],
          ["Chamada VoIP", "UDP: áudio atrasado é inútil"],
          ["Envio para grupo multicast", "UDP: o TCP é só ponto a ponto"],
          ["Acesso remoto por SSH", "TCP: cada tecla tem que chegar, em ordem"]
        ],
        exp: "Integridade e ordem indispensáveis pedem TCP; tempo real ou vários destinos pedem UDP."
      }
    ]
  },
  {
    id: "L4Q07",
    lista: "L4",
    num: 7,
    topico: "tcp",
    enunciado: "Uma porta TCP pode ter o mesmo número de uma porta UDP? Em caso afirmativo, como a aplicação destino será reconhecida se os números das portas TCP e UDP forem idênticos.",
    resposta: `<p><b>Sim.</b> TCP e UDP têm <b>espaços de portas independentes</b> (0 a 65535 cada). A porta 53/TCP e a porta 53/UDP são portas diferentes e podem pertencer a processos diferentes.</p>
<p>A distinção é feita na chegada, em duas etapas:</p>
<ol>
<li>O IP lê o campo <b>Protocol</b> do cabeçalho IP: <b>6 = TCP</b>, <b>17 = UDP</b>, e entrega o conteúdo ao módulo de transporte certo.</li>
<li>Esse módulo usa a <b>porta de destino</b> para achar o socket/processo.</li>
</ol>
<p>Logo, a aplicação é identificada pela combinação <b>protocolo + endereço IP + porta</b>. Exemplo: o DNS atende na 53 em UDP (consultas) e em TCP (transferências de zona).</p>`,
    checklist: [
      "Sim, espaços de portas TCP e UDP são independentes",
      "Campo Protocol do IP: 6 TCP, 17 UDP",
      "Depois a porta de destino escolhe o processo",
      "Identificação = protocolo + IP + porta"
    ],
    chaves: [
      ["independente", "independentes", "separados", "distintos"],
      ["campo protocol", "campo protocolo", "protocol", "protocolo"],
      ["17"],
      ["porta de destino", "destination port"],
      ["socket", "processo", "aplicação"]
    ],
    macete: "Mesmo número, prédios diferentes: o campo Protocol do IP diz se é o prédio TCP (6) ou o UDP (17).",
    itens: [
      {
        t: "vf",
        q: "Uma porta TCP e uma porta UDP não podem ter o mesmo número no mesmo host, senão haveria conflito.",
        c: false,
        exp: "Falso. Os espaços de portas são independentes. 53/TCP e 53/UDP coexistem (o DNS usa as duas)."
      },
      {
        t: "mc",
        q: "Chega ao host um datagrama IP com porta de destino 53. Qual informação decide se ele vai para o processo TCP ou UDP da porta 53?",
        op: [
          "O campo Protocol do cabeçalho IP",
          "O endereço MAC de destino do quadro",
          "O campo Offset do cabeçalho TCP",
          "A porta de origem do segmento"
        ],
        c: 0,
        exp: [
          "Correto. Protocol = 6 entrega ao TCP; 17 entrega ao UDP. Só depois a porta escolhe o processo.",
          "O MAC só leva o quadro até a placa do host; não sabe nada de transporte.",
          "O Offset só existe no TCP e indica o tamanho do cabeçalho; para lê-lo, o host já teria de saber que é TCP.",
          "A porta de origem identifica o processo remetente; ela não diz qual protocolo de transporte está em uso."
        ]
      },
      {
        t: "lacuna",
        q: "No campo Protocol do cabeçalho IP, o valor que indica TCP é ___.",
        c: ["6", "seis"],
        exp: "6 = TCP, 17 = UDP, 1 = ICMP."
      },
      {
        t: "ordem",
        q: "Coloque na ordem a entrega de um segmento ao processo certo no host de destino",
        seq: [
          "A placa de rede aceita o quadro pelo MAC de destino",
          "O IP confere o endereço IP de destino",
          "O IP lê o campo Protocol (6 ou 17)",
          "O módulo TCP ou UDP lê a porta de destino",
          "Os dados são entregues ao socket do processo"
        ],
        exp: "Cada camada demultiplexa por um campo: MAC, depois IP, depois Protocol, depois porta, até chegar ao socket."
      },
      {
        t: "mc",
        q: "O que identifica sem ambiguidade o ponto final de uma aplicação num host?",
        op: [
          "Protocolo de transporte + endereço IP + porta",
          "Apenas o número da porta de destino",
          "Endereço IP + endereço MAC do host",
          "Apenas o endereço IP de destino do host"
        ],
        c: 0,
        exp: [
          "Correto. A porta sozinha é ambígua quando TCP e UDP usam o mesmo número; o protocolo desfaz a dúvida.",
          "A porta 53 sozinha não basta: existem 53/TCP e 53/UDP.",
          "IP e MAC identificam o host e a interface, não o processo.",
          "O IP leva ao host; dentro dele há vários processos, separados por protocolo e porta."
        ]
      }
    ]
  },
  {
    id: "L4Q08",
    lista: "L4",
    num: 8,
    topico: "tcp",
    enunciado: "Qual a função do campo “número de seqüência” no protocolo TCP?",
    resposta: `<p>O TCP <b>numera cada byte</b> transmitido. O campo <b>número de sequência</b> (32 bits) informa o número do <b>primeiro byte de dados</b> contido no segmento.</p>
<p>Funções:</p>
<ul>
<li>O receptor <b>reordena</b> segmentos que chegam fora de ordem e <b>descarta duplicatas</b>.</li>
<li>Permite <b>confirmar</b> os dados: o ACK informa o próximo byte esperado.</li>
<li>Revela <b>lacunas</b> (perdas) que precisam de <b>retransmissão</b>.</li>
</ul>
<p>No estabelecimento da conexão, o segmento <b>SYN</b> leva o <b>número de sequência inicial (ISN)</b>, escolhido por cada lado; o primeiro byte de dados recebe ISN + 1. Exemplo: segmento com sequência 1000 e 500 bytes leva os bytes 1000 a 1499; o ACK esperado é 1500.</p>`,
    checklist: [
      "Cada byte é numerado, não cada segmento",
      "Indica o número do primeiro byte de dados do segmento",
      "Permite reordenar, eliminar duplicatas e detectar perdas",
      "ISN escolhido e trocado no SYN",
      "Base para o número de confirmação (ACK)"
    ],
    chaves: [
      ["primeiro byte"],
      ["cada byte", "bytes", "byte"],
      ["fora de ordem", "reordenar", "ordenação", "ordem"],
      ["duplicata", "duplicatas", "duplicado", "duplicados"],
      ["isn", "sequência inicial", "syn"],
      ["confirmação", "ack", "32 bits"]
    ],
    macete: "Número de sequência é a página do livro onde o trecho começa; o ACK diz qual página você quer a seguir.",
    itens: [
      {
        t: "mc",
        q: "O número de sequência de um segmento TCP indica:",
        op: [
          "O número do primeiro byte de dados do segmento",
          "A posição do segmento na fila de segmentos enviados",
          "O número do último byte recebido do outro lado",
          "Quantos bytes de dados o segmento transporta"
        ],
        c: 0,
        exp: [
          "Correto. O TCP numera bytes; o campo diz onde, no fluxo, começam os dados deste segmento.",
          "Erro clássico: o TCP numera bytes, não segmentos. O segundo segmento de 500 bytes não é o “número 2”, é ISN + 501.",
          "Isso lembra o número de confirmação, que indica o próximo byte esperado do outro lado, não o último recebido.",
          "A quantidade de dados sai do comprimento do datagrama IP menos os cabeçalhos; o TCP nem tem campo de comprimento."
        ]
      },
      {
        t: "lacuna",
        q: "Um segmento com número de sequência 1000 leva 500 bytes de dados. O receptor responde com número de confirmação ___.",
        c: ["1500"],
        exp: "Chegaram os bytes 1000 a 1499; o ACK informa o próximo byte esperado: 1500."
      },
      {
        t: "vf",
        q: "O número de sequência inicial (ISN) é sempre 0 em toda conexão TCP.",
        c: false,
        exp: "Falso. Cada lado escolhe seu ISN e o anuncia no SYN. Ele não começa em zero para que segmentos atrasados de uma conexão antiga não sejam confundidos com os da nova."
      },
      {
        t: "vf",
        q: "Com os números de sequência, o receptor consegue reordenar segmentos que chegam fora de ordem e descartar os duplicados.",
        c: true,
        exp: "Verdadeiro. Ele sabe exatamente quais bytes cada segmento traz: repetidos são descartados e lacunas indicam perdas."
      },
      {
        t: "lacuna",
        q: "O campo número de sequência do TCP tem ___ bits.",
        c: ["32", "trinta e dois"],
        exp: "32 bits, assim como o número de confirmação. A numeração dá a volta depois de 2^32 bytes (cerca de 4 GB)."
      }
    ]
  },
  {
    id: "L4Q09",
    lista: "L4",
    num: 9,
    topico: "tcp",
    enunciado: "Qual a função do campo “Offset” no protocolo TCP?",
    resposta: `<p>O campo <b>Offset</b> (data offset, chamado por Tanenbaum de <b>comprimento do cabeçalho TCP</b>) tem <b>4 bits</b> e informa <b>quantas palavras de 32 bits</b> (4 bytes) tem o cabeçalho TCP. Na prática, indica <b>onde começam os dados</b> dentro do segmento.</p>
<p>Ele é necessário porque o campo <b>Opções</b> tem tamanho variável, então o cabeçalho também varia:</p>
<ul>
<li>Mínimo: Offset = <b>5</b> → 5 × 4 = <b>20 bytes</b> (sem opções).</li>
<li>Máximo: Offset = <b>15</b> → 15 × 4 = <b>60 bytes</b> (40 bytes de opções).</li>
</ul>
<p>Exemplo: Offset = 8 → cabeçalho de 32 bytes; os dados começam logo depois desses 32 bytes.</p>`,
    checklist: [
      "Indica o tamanho do cabeçalho TCP",
      "Medido em palavras de 32 bits (4 bytes)",
      "Mostra onde começam os dados",
      "Necessário porque as opções têm tamanho variável",
      "Varia de 5 (20 bytes) a 15 (60 bytes)"
    ],
    chaves: [
      ["tamanho do cabeçalho", "comprimento do cabeçalho", "header length"],
      ["32 bits", "4 bytes", "palavras"],
      ["começam os dados", "início dos dados", "onde começa", "início"],
      ["opções", "options", "variável"],
      ["20 bytes", "60 bytes", "20", "60"]
    ],
    macete: "Offset × 4 = tamanho do cabeçalho em bytes.",
    itens: [
      {
        t: "mc",
        q: "O campo Offset do TCP informa:",
        op: [
          "O tamanho do cabeçalho TCP, em palavras de 32 bits",
          "A posição do segmento dentro do datagrama fragmentado",
          "O deslocamento até o fim dos dados urgentes",
          "O tamanho total do segmento, em bytes"
        ],
        c: 0,
        exp: [
          "Correto. Offset × 4 dá o tamanho do cabeçalho em bytes e, portanto, onde começam os dados.",
          "Isso é o Fragment Offset do IPv4 (camada de rede). O TCP não fragmenta; seu Offset mede o cabeçalho.",
          "Quem aponta os dados urgentes é o campo ponteiro urgente, usado com a flag URG.",
          "O TCP não tem campo de tamanho total; o Offset conta só o cabeçalho, e em palavras de 4 bytes."
        ]
      },
      {
        t: "lacuna",
        q: "Um segmento TCP com Offset = 8 tem cabeçalho de ___ bytes.",
        c: ["32", "trinta e dois"],
        exp: "8 palavras × 4 bytes = 32 bytes: 20 fixos + 12 de opções."
      },
      {
        t: "lacuna",
        q: "Com 4 bits, o Offset vale no máximo 15, o que limita o cabeçalho TCP a ___ bytes.",
        c: ["60", "sessenta"],
        exp: "15 × 4 = 60 bytes; tirando os 20 fixos, sobram 40 para opções."
      },
      {
        t: "vf",
        q: "O campo Offset existe porque o cabeçalho TCP tem tamanho fixo de 20 bytes.",
        c: false,
        exp: "Falso. Se fosse fixo, o campo seria desnecessário. Ele existe porque as opções têm tamanho variável, então o receptor precisa saber onde termina o cabeçalho e começam os dados."
      },
      {
        t: "vf",
        q: "Num segmento sem opções, o campo Offset vale 5.",
        c: true,
        exp: "Verdadeiro. 5 palavras × 4 bytes = 20 bytes, o cabeçalho mínimo."
      }
    ]
  },
  {
    id: "L4Q10",
    lista: "L4",
    num: 10,
    topico: "tcp",
    enunciado: "Qual a função dos Flags TCP: SYN, URG, FIN, ACK, PSH e RST no segmento TCP?",
    resposta: `<table><thead><tr><th>Flag</th><th>Função</th></tr></thead><tbody>
<tr><td><b>SYN</b></td><td>Pede o <b>estabelecimento da conexão</b> e sincroniza o número de sequência inicial (pedido SYN; resposta SYN+ACK).</td></tr>
<tr><td><b>URG</b></td><td>Indica <b>dados urgentes</b>: o campo <b>ponteiro urgente</b> é válido e indica a posição desses dados.</td></tr>
<tr><td><b>FIN</b></td><td><b>Encerra</b> a conexão naquele sentido: o emissor não tem mais dados a enviar.</td></tr>
<tr><td><b>ACK</b></td><td>O campo <b>número de confirmação</b> é válido. Vai ligado em todos os segmentos depois do SYN inicial.</td></tr>
<tr><td><b>PSH</b></td><td><b>Push</b>: entregar os dados à aplicação imediatamente, sem esperar encher o buffer.</td></tr>
<tr><td><b>RST</b></td><td><b>Reinicia/aborta</b> a conexão abruptamente; também recusa segmento inválido ou pedido de conexão em porta sem processo.</td></tr>
</tbody></table>`,
    checklist: [
      "SYN: estabelece conexão e sincroniza sequência",
      "FIN: encerra a conexão (sem mais dados)",
      "ACK: número de confirmação válido",
      "RST: aborta/reinicia a conexão",
      "URG: ponteiro urgente válido; PSH: entrega imediata"
    ],
    chaves: [
      ["sincroniza", "estabelece", "estabelecimento", "abertura"],
      ["encerra", "encerramento", "finaliza", "término"],
      ["confirmação", "reconhecimento"],
      ["reset", "reinicia", "aborta", "abortar"],
      ["urgente", "urgentes"],
      ["push", "imediatamente", "imediata"]
    ],
    macete: "SYN começa, FIN termina, RST derruba, ACK confirma, URG fura a fila, PSH empurra para a aplicação.",
    itens: [
      {
        t: "assoc",
        q: "Associe cada flag TCP à sua função",
        pares: [
          ["SYN", "Pede abertura da conexão e sincroniza a sequência"],
          ["FIN", "Avisa que o emissor não tem mais dados"],
          ["RST", "Aborta a conexão de forma abrupta"],
          ["PSH", "Pede entrega imediata à aplicação"],
          ["URG", "Torna válido o ponteiro urgente"]
        ],
        exp: "Falta o ACK, que torna válido o campo número de confirmação. Abertura com SYN, fim ordenado com FIN, fim abrupto com RST."
      },
      {
        t: "mc",
        q: "Qual flag indica que o campo número de confirmação é válido?",
        op: ["ACK", "SYN", "PSH", "FIN"],
        c: 0,
        exp: [
          "Correto. Com ACK = 1, o número de confirmação diz qual é o próximo byte esperado.",
          "SYN sincroniza a sequência na abertura; o primeiro SYN vai com ACK = 0, sem confirmar nada.",
          "PSH pede entrega imediata dos dados à aplicação; não tem relação com confirmação.",
          "FIN encerra um sentido da conexão; quem confirma o FIN é um segmento com ACK."
        ]
      },
      {
        t: "ordem",
        q: "Coloque na ordem os segmentos do three-way handshake",
        seq: ["Cliente envia SYN", "Servidor responde SYN+ACK", "Cliente envia ACK"],
        exp: "SYN (seq = x), SYN+ACK (seq = y, ack = x + 1), ACK (ack = y + 1). Depois disso a conexão está estabelecida."
      },
      {
        t: "mc",
        q: "Um cliente tenta conectar a uma porta TCP onde nenhum processo escuta. Qual flag o host de destino envia de volta?",
        op: ["RST", "FIN", "SYN+ACK", "URG"],
        c: 0,
        exp: [
          "Correto. RST recusa o pedido: não há processo para atender.",
          "FIN encerra de forma ordenada uma conexão já estabelecida; aqui nem houve conexão.",
          "SYN+ACK aceitaria a conexão; só é enviado se há processo escutando na porta.",
          "URG marca dados urgentes; não tem nada a ver com recusar conexão."
        ]
      },
      {
        t: "vf",
        q: "A flag PSH faz os dados furarem a fila e serem tratados antes dos dados já em buffer, como dados urgentes.",
        c: false,
        exp: "Falso. Isso é o URG (com ponteiro urgente). O PSH só pede que os dados sejam entregues à aplicação logo, sem esperar encher o buffer; a ordem do fluxo é mantida."
      },
      {
        t: "vf",
        q: "O encerramento normal usa um FIN em cada sentido, porque a conexão é full-duplex.",
        c: true,
        exp: "Verdadeiro. Cada lado envia seu FIN e recebe um ACK; normalmente são quatro segmentos (FIN, ACK, FIN, ACK). RST é o encerramento abrupto."
      }
    ]
  },
  {
    id: "L4Q11",
    lista: "L4",
    num: 11,
    topico: "tcp",
    enunciado: "Qual a função do campo “Window” no protocolo TCP? O que significa um campo Window igual a zero?",
    resposta: `<p>O campo <b>Window</b> (16 bits) faz o <b>controle de fluxo</b>: o receptor anuncia <b>quantos bytes ainda aceita receber</b>, contados <b>a partir do byte confirmado</b> no campo ACK, ou seja, o espaço livre no seu buffer. O transmissor não pode ter mais bytes sem confirmação do que esse valor (janela deslizante); assim um transmissor rápido não afoga um receptor lento.</p>
<p><b>Window = 0</b>: o receptor recebeu tudo até ACK − 1, mas o <b>buffer está cheio</b>. O transmissor <b>para de enviar</b> até receber uma <b>atualização de janela</b> (mesmo ACK, janela maior que zero). Exceções: <b>dados urgentes</b> e uma <b>sonda de 1 byte</b> (window probe), enviada por causa do <b>temporizador de persistência</b> para descobrir se a janela reabriu.</p>`,
    checklist: [
      "Controle de fluxo feito pelo receptor",
      "Quantos bytes aceita a partir do byte confirmado",
      "Window 0: buffer cheio, transmissor para",
      "Retoma com atualização de janela não nula",
      "Exceções: dados urgentes e sonda de 1 byte"
    ],
    chaves: [
      ["controle de fluxo"],
      ["receptor", "buffer"],
      ["bytes", "quantidade de bytes"],
      ["zero", "janela nula", "cheio"],
      ["para de enviar", "parar", "suspende", "interrompe"],
      ["sonda", "probe", "urgente", "persistência", "atualização"]
    ],
    macete: "Window é o “cabe mais quanto?” do receptor; zero é “para, estou cheio”.",
    itens: [
      {
        t: "mc",
        q: "O campo Window do TCP indica:",
        op: [
          "Quantos bytes o receptor aceita a partir do byte confirmado",
          "Quantos segmentos podem ser enviados sem confirmação",
          "O tamanho da janela de congestionamento do transmissor",
          "Quantos bytes faltam para terminar a transmissão"
        ],
        c: 0,
        exp: [
          "Correto. É o espaço livre no buffer do receptor, anunciado em cada segmento: controle de fluxo.",
          "A janela do TCP é medida em bytes, não em segmentos, porque o TCP numera bytes.",
          "A janela de congestionamento é variável interna do transmissor e não viaja no cabeçalho; Window é a janela do receptor.",
          "O TCP não sabe quanto falta do fluxo; Window mede o espaço livre no buffer do receptor."
        ]
      },
      {
        t: "vf",
        q: "Window = 0 indica que houve erro e que a conexão deve ser encerrada.",
        c: false,
        exp: "Falso. Os dados até ACK − 1 chegaram bem; o buffer do receptor só está cheio. A conexão continua, e o transmissor espera uma atualização de janela."
      },
      {
        t: "vf",
        q: "Com a janela em zero, o transmissor ainda pode enviar dados urgentes e uma sonda de 1 byte.",
        c: true,
        exp: "Verdadeiro (Tanenbaum). O dado urgente permite, por exemplo, matar um processo remoto; a sonda força o receptor a reanunciar o próximo byte esperado e a janela."
      },
      {
        t: "mc",
        q: "O que faz o transmissor voltar a enviar dados normais depois de receber Window = 0?",
        op: [
          "Um segmento do receptor com o mesmo ACK e janela maior que zero",
          "O fim do timeout de retransmissão do último segmento enviado",
          "Um segmento com a flag RST enviado pelo receptor",
          "Um novo three-way handshake iniciado pelo receptor"
        ],
        c: 0,
        exp: [
          "Correto. É a atualização de janela: a aplicação do receptor consumiu dados e liberou espaço.",
          "O timeout de retransmissão trata perdas; aqui não houve perda. Para janela zero existe o temporizador de persistência.",
          "RST aborta a conexão; não reabre a janela.",
          "A conexão continua estabelecida; não há novo handshake."
        ]
      },
      {
        t: "ordem",
        q: "Coloque na ordem o que acontece quando o buffer do receptor enche",
        seq: [
          "Receptor anuncia Window = 0",
          "Transmissor suspende o envio de dados normais",
          "Aplicação do receptor lê dados e libera o buffer",
          "Receptor envia atualização com janela maior que zero",
          "Transmissor retoma o envio"
        ],
        exp: "Se a atualização de janela se perder, o temporizador de persistência dispara uma sonda de 1 byte para evitar que os dois lados fiquem esperando para sempre."
      },
      {
        t: "lacuna",
        q: "O campo Window tem 16 bits; sem a opção de escala de janela, anuncia no máximo ___ bytes.",
        c: ["65535", "65.535"],
        exp: "2^16 − 1 = 65535 bytes. A opção window scale permite janelas maiores."
      }
    ]
  },
  {
    id: "L4Q12",
    lista: "L4",
    num: 12,
    topico: "tcp",
    enunciado: "Quais as informações são utilizadas no cálculo do CRC do protocolo TCP?",
    resposta: `<p>Como no UDP, o “CRC” do TCP é na verdade um <b>checksum de 16 bits em complemento de 1</b>. Ele cobre:</p>
<ul>
<li><b>Pseudo-cabeçalho</b>: <b>IP de origem</b>, <b>IP de destino</b>, byte <b>zero</b>, <b>protocolo = 6</b> (TCP) e <b>comprimento do segmento TCP</b> (cabeçalho + dados).</li>
<li><b>Cabeçalho TCP</b> completo, com opções (campo checksum zerado durante o cálculo).</li>
<li><b>Dados</b>, com um byte zero de enchimento se o tamanho for ímpar.</li>
</ul>
<p>O pseudo-cabeçalho não é transmitido; ele detecta segmentos entregues ao <b>host ou protocolo errado</b>. Diferença para o UDP: no TCP o checksum é <b>obrigatório</b>. Segmento com erro é descartado e acaba retransmitido pelo emissor, por falta de ACK.</p>`,
    checklist: [
      "Checksum de 16 bits em complemento de 1",
      "Pseudo-cabeçalho: IPs, zero, protocolo 6, comprimento TCP",
      "Cabeçalho TCP e dados",
      "Obrigatório no TCP (diferente do UDP no IPv4)"
    ],
    chaves: [
      ["pseudo-cabeçalho", "pseudocabeçalho", "pseudo cabeçalho", "pseudoheader", "pseudo-header"],
      ["ip de origem", "endereço de origem", "ip origem", "endereço ip de origem"],
      ["ip de destino", "endereço de destino", "ip destino", "endereço ip de destino"],
      ["protocolo"],
      ["comprimento", "tamanho"],
      ["obrigatório"]
    ],
    macete: "TCP e UDP usam a mesma receita de checksum; muda o protocolo (6 × 17), e no TCP ele é obrigatório.",
    itens: [
      {
        t: "lacuna",
        q: "No pseudo-cabeçalho usado no checksum do TCP, o campo protocolo vale ___.",
        c: ["6", "seis"],
        exp: "6 = TCP; no UDP o valor é 17."
      },
      {
        t: "mc",
        q: "Qual a principal diferença entre o checksum do TCP e o do UDP sobre IPv4?",
        op: [
          "No TCP é obrigatório; no UDP pode valer 0 (não calculado)",
          "O TCP usa CRC-32; o UDP usa soma de 16 bits",
          "Só o TCP inclui pseudo-cabeçalho no cálculo",
          "O TCP calcula só sobre o cabeçalho, sem os dados"
        ],
        c: 0,
        exp: [
          "Correto. A receita é a mesma; no TCP o checksum não pode ser omitido.",
          "Os dois usam a mesma soma de 16 bits em complemento de 1; CRC-32 é o do Ethernet.",
          "Os dois usam pseudo-cabeçalho; mudam só o número de protocolo e o comprimento.",
          "O checksum do TCP cobre cabeçalho e dados; quem cobre só o cabeçalho é o checksum do IPv4."
        ]
      },
      {
        t: "vf",
        q: "O checksum do TCP é calculado com o campo checksum zerado e cobre o cabeçalho e os dados, além do pseudo-cabeçalho.",
        c: true,
        exp: "Verdadeiro. O emissor zera o campo, faz a soma e grava o complemento; o receptor refaz a conta sobre o segmento inteiro, incluindo o checksum, e deve obter 0."
      },
      {
        t: "ordem",
        q: "Coloque na ordem os passos do checksum TCP",
        seq: [
          "Emissor zera o campo checksum",
          "Emissor soma em complemento de 1 pseudo-cabeçalho, cabeçalho e dados",
          "Emissor grava o complemento de 1 da soma no campo checksum",
          "Receptor refaz a conta sobre tudo, com o checksum, e confere o resultado"
        ],
        exp: "Se a conferência falhar, o receptor descarta o segmento; como não haverá ACK, o emissor retransmite."
      },
      {
        t: "mc",
        q: "Qual item faz parte do pseudo-cabeçalho do TCP?",
        op: [
          "Comprimento do segmento TCP",
          "Número de sequência do segmento",
          "TTL do datagrama IP",
          "Endereço MAC de origem"
        ],
        c: 0,
        exp: [
          "Correto. O pseudo-cabeçalho tem IP de origem, IP de destino, zero, protocolo e comprimento do segmento TCP.",
          "O número de sequência é coberto pelo checksum, mas está no próprio cabeçalho TCP, não no pseudo-cabeçalho.",
          "O TTL muda a cada salto; se entrasse, o checksum falharia no caminho.",
          "O MAC é da camada de enlace e muda a cada salto; não entra no checksum do TCP."
        ]
      }
    ]
  }
);
