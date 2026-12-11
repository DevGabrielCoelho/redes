window.BANCO = window.BANCO || { topicos: [], questoes: [] };
BANCO.topicos.push({
  id: "tcpconexao",
  lista: "L4",
  ordem: 11,
  titulo: "TCP: conexão e janela",
  resumo: "Estados de abertura e encerramento da conexão TCP, Nagle, janela boba, ACK cumulativo, janela efetiva e temporizador de persistência.",
  aula: [
    { titulo: "Mapa: conexão e janela", html: "<p>O TCP é <b>orientado a conexão</b>: abre antes de mandar dados e fecha no fim. Cada lado é uma <b>máquina de estados</b> (CLOSED, LISTEN, ESTABLISHED...).</p><ul><li><b>Abertura</b>: handshake de 3 vias.</li><li><b>Encerramento</b>: FIN e ACK em cada sentido.</li><li><b>Segmentos minúsculos</b>: Nagle (transmissor) e Clark (receptor).</li><li><b>ACK cumulativo</b>: confirma tudo até um byte.</li><li><b>Janela efetiva</b>: o menor limite entre receptor e rede.</li><li><b>Janela 0</b>: temporizador de persistência.</li></ul>" },
    { titulo: "Abertura: handshake de 3 vias", html: `<p>O servidor faz <b>abertura passiva</b> (LISTEN/ACCEPT) e fica escutando a porta. O cliente faz <b>abertura ativa</b> (CONNECT) e manda SYN. Parece um telefonema: "Alô?" / "Alô, estou ouvindo, e você?" / "Ouvindo".</p><div class="diagrama"><pre>
Cliente                         Servidor
CLOSED                          CLOSED
                                LISTEN
SYN SENT    --- SYN seq=x ----&gt; SYN RCVD
ESTABLISHED &lt;-- SYN+ACK seq=y ack=x+1
            --- ACK ack=y+1 --&gt; ESTABLISHED
</pre></div><p>O SYN consome 1 número de sequência: por isso o ACK vale x+1.</p>` },
    { titulo: "Encerramento: um sentido de cada vez", html: `<p>A conexão é full-duplex: cada lado fecha <b>o seu sentido</b> com FIN e o outro confirma com ACK (half-close). Como desligar o telefone: "tchau" / "ok", e o outro ainda pode falar antes do próprio "tchau".</p><div class="diagrama"><pre>
A (fecha primeiro)                B
ESTABLISHED                       ESTABLISHED
FIN WAIT 1  --- FIN ----------&gt;  CLOSE WAIT
FIN WAIT 2  &lt;-- ACK -----------
            &lt;-- dados (opcional)
            &lt;-- FIN -----------  LAST ACK
TIME WAIT   --- ACK ----------&gt;  CLOSED
(espera 2 MSL)
CLOSED
</pre></div><p><small>O Tanenbaum escreve TIMED WAIT.</small></p>` },
    { titulo: "Segmentos minúsculos: Nagle × Clark", html: "<p>Mandar 1 byte num segmento custa 41 bytes (1 de dados + 20 TCP + 20 IP). O desperdício pode nascer em qualquer ponta:</p><table><thead><tr><th></th><th>Nagle</th><th>Clark (janela boba)</th></tr></thead><tbody><tr><td>Lado</td><td>Transmissor</td><td>Receptor</td></tr><tr><td>Causa</td><td>Aplicação escreve 1 byte por vez</td><td>Aplicação lê 1 byte por vez</td></tr><tr><td>Regra</td><td>Envia o 1º pedaço e junta o resto até o ACK</td><td>Só anuncia janela com espaço para 1 segmento máximo ou metade do buffer</td></tr></tbody></table><p>Os dois se completam: um não envia migalhas, o outro não pede migalhas.</p>" },
    { titulo: "ACK cumulativo e janela efetiva", html: "<p>O número de ACK é o <b>próximo byte esperado</b>: \"recebi tudo antes deste\". Como o marcador de livro na página 50: você leu da 1 à 49.</p><p>Quanto o transmissor pode ter em trânsito depende de dois limites: a <b>janela anunciada</b> pelo receptor (controle de fluxo) e a <b>janela de congestionamento</b> (capacidade da rede). Vale o <b>menor</b>. Do valor efetivo, desconte o que já foi enviado e ainda não foi confirmado.</p>" },
    { titulo: "Janela zero e persistência", html: "<p>Receptor sem buffer livre anuncia <b>janela 0</b> e o transmissor para. Quando o buffer esvazia, o receptor manda uma atualização de janela. Se ela se perde, os dois esperam um pelo outro: <b>impasse</b>.</p><p>O transmissor tem um <b>temporizador de persistência</b>: ao expirar, envia uma <b>sonda de janela</b> e a resposta traz a janela atual. É como ligar para o restaurante perguntando se já tem mesa, em vez de esperar a ligação deles.</p>" }
  ],
  revisao: [
    "Servidor: <b>CLOSED → LISTEN → SYN RCVD → ESTABLISHED</b>; handshake = <b>SYN, SYN+ACK, ACK</b>.",
    "Encerramento: <b>FIN → ACK</b> em cada sentido (4 segmentos); quem fecha primeiro passa por <b>TIME WAIT</b> (2 MSL).",
    "<b>Nagle</b>: transmissor segura pedaços pequenos até chegar o ACK. <b>Clark</b>: receptor não anuncia janela minúscula (janela boba).",
    "ACK do TCP é <b>cumulativo</b>: o número é o <b>próximo byte esperado</b>.",
    "Janela efetiva = <b>mín(janela do receptor, janela de congestionamento)</b>; janela 0 + atualização perdida → <b>temporizador de persistência</b> envia sonda."
  ]
}, {
  id: "tcpcongestao",
  lista: "L4",
  ordem: 12,
  titulo: "TCP: congestionamento e temporizadores",
  resumo: "Como o TCP usa janela de congestionamento, slow start e limiar para controlar congestionamento, e como calcula o timeout (Jacobson e Karn).",
  aula: [
    { titulo: "Mapa: fluxo × congestionamento", html: "<p>Tanenbaum usa a imagem do balde e do cano: o <b>balde</b> pequeno é o receptor (controle de <b>fluxo</b>); o <b>cano</b> estreito é a rede (controle de <b>congestionamento</b>).</p><p>O TCP não recebe aviso da rede. Ele interpreta <b>timeout</b> como congestionamento, pois em rede cabeada perda por erro de transmissão é rara. Ferramentas:</p><ul><li><b>Janela de congestionamento</b>: quanto a rede aguenta.</li><li><b>Slow start</b>: crescimento exponencial.</li><li><b>Limiar</b>: onde o crescimento vira linear.</li><li><b>Timeout</b> bem calculado: Jacobson e Karn.</li></ul>" },
    { titulo: "Janela é taxa", html: "<p>A janela é quanto o transmissor pode ter em trânsito sem ACK. Em cada RTT sai mais ou menos uma janela, então <b>taxa ≈ janela / RTT</b>. Exemplo: 16 KB a cada 200 ms ≈ 80 KB/s.</p><p>Diminuir a janela é tirar o pé do acelerador; aumentar é acelerar. Os ACKs funcionam como relógio: cada confirmação libera novos envios. Por isso o TCP controla congestionamento só mexendo no tamanho da janela.</p>" },
    { titulo: "Slow start e limiar", html: "<p>A janela de congestionamento começa em <b>1 segmento máximo</b>. Cada ACK soma 1 segmento, então a janela <b>dobra a cada RTT</b>. Ao atingir o <b>limiar</b> (inicial 64 KB), passa a crescer <b>+1 segmento por RTT</b>.</p><table><thead><tr><th>RTT</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead><tbody><tr><td>Janela (KB), limiar 16 KB</td><td>1</td><td>2</td><td>4</td><td>8</td><td>16</td><td>17</td><td>18</td></tr></tbody></table><p><small>Segmento máximo de 1 KB. O teto absoluto é sempre a janela do receptor.</small></p>" },
    { titulo: "Timeout: o dente de serra", html: `<p>No <b>timeout</b>: <b>limiar = metade da janela atual</b> e a <b>janela volta a 1 segmento</b>. Recomeça o slow start. Ex.: timeout com janela em 36 KB → limiar 18 KB, janela 1 KB.</p><div class="diagrama"><pre>
janela
  |                 x  timeout
  |              .
  |           .        linear (+1/RTT)
  |- - - - -.- - - - - limiar
  |       .
  |     .              exponencial (dobra/RTT)
  |   .
  | .                  . volta a 1
  +---------------------------&gt; tempo
</pre></div><p><small>O TCP Reno moderno também reage a 3 ACKs duplicados, cortando a janela à metade sem voltar a 1. O modelo acima é o do Tanenbaum.</small></p>` },
    { titulo: "Calculando o timeout", html: "<p>Timeout curto demais retransmite à toa; longo demais demora a reagir. Como o RTT varia muito na Internet, o timeout é <b>dinâmico</b> (Jacobson):</p><ul><li>RTT = αRTT + (1−α)M, α = 7/8</li><li>D = αD + (1−α)|RTT − M|</li><li>Timeout = RTT + 4·D</li></ul><p><b>Karn</b>: segmento retransmitido não entra na medição (o ACK pode ser de qualquer cópia) e o timeout <b>dobra</b> a cada falha. Analogia: tempo médio do ônibus mais uma folga proporcional à variação.</p>" }
  ],
  revisao: [
    "Timeout = sinal de <b>congestionamento</b>: limiar = <b>metade da janela atual</b> e janela volta a <b>1 segmento máximo</b>.",
    "<b>Slow start</b>: começa em 1 segmento e <b>dobra a cada RTT</b> (+1 segmento por ACK).",
    "Abaixo do <b>limiar</b> (inicial 64 KB): exponencial; acima: <b>linear</b> (+1 segmento por RTT).",
    "Jacobson: <b>RTT = αRTT + (1−α)M</b>, α = 7/8; <b>D = αD + (1−α)|RTT − M|</b>; <b>Timeout = RTT + 4·D</b>.",
    "Karn: <b>não mede RTT de segmento retransmitido</b> e <b>dobra o timeout</b> a cada falha."
  ]
});
BANCO.questoes.push({
  id: "L4Q13",
  lista: "L4",
  num: 13,
  topico: "tcpconexao",
  enunciado: "Quais os estados necessários para um servidor iniciar uma conexão TCP?",
  resposta: `<p>O servidor faz a <b>abertura passiva</b> e percorre os estados:</p><ol><li><b>CLOSED</b>: sem conexão.</li><li><b>LISTEN</b>: após LISTEN/ACCEPT, espera pedidos de conexão na porta.</li><li><b>SYN RCVD</b>: recebeu o <b>SYN</b> do cliente e respondeu com <b>SYN+ACK</b>.</li><li><b>ESTABLISHED</b>: recebeu o <b>ACK</b> final; os dados podem fluir nos dois sentidos.</li></ol><div class="diagrama"><pre>
Cliente                         Servidor
                                CLOSED -&gt; LISTEN
SYN SENT --- SYN seq=x -------&gt; SYN RCVD
         &lt;-- SYN+ACK seq=y ack=x+1
         --- ACK ack=y+1 -----&gt; ESTABLISHED
</pre></div><p>É o <b>handshake de 3 vias</b>.</p>`,
  checklist: [
    "Abertura passiva: CLOSED → LISTEN",
    "Recebe SYN, envia SYN+ACK: SYN RCVD",
    "Recebe ACK final: ESTABLISHED",
    "Cita o handshake de 3 vias (SYN, SYN+ACK, ACK)"
  ],
  chaves: [["listen"], ["syn rcvd", "syn_rcvd", "syn-rcvd", "syn received", "syn recebido"], ["established", "estabelecida", "estabelecido"], ["closed", "fechado"], ["3 vias", "três vias", "three-way", "3-way"], ["abertura passiva", "passiva"]],
  macete: "Servidor: fecha, escuta, recebe SYN, estabelece: CLOSED, LISTEN, SYN RCVD, ESTABLISHED.",
  itens: [
    { t: "ordem", q: "Coloque na ordem os estados do servidor ao aceitar uma conexão TCP", seq: ["CLOSED", "LISTEN", "SYN RCVD", "ESTABLISHED"], exp: "O servidor sai de CLOSED para LISTEN na abertura passiva, vai para SYN RCVD ao receber SYN e responder SYN+ACK, e chega a ESTABLISHED quando o ACK do cliente chega." },
    { t: "ordem", q: "Coloque na ordem os segmentos do handshake de 3 vias", seq: ["Cliente envia SYN (seq = x)", "Servidor envia SYN+ACK (seq = y, ack = x+1)", "Cliente envia ACK (ack = y+1)"], exp: "Quem pede a conexão (cliente) manda SYN; o servidor confirma e manda o próprio SYN no mesmo segmento; o cliente confirma o SYN do servidor." },
    { t: "mc", q: "Em que estado o servidor fica logo após responder ao SYN do cliente com SYN+ACK?", op: ["SYN RCVD", "SYN SENT", "LISTEN", "ESTABLISHED"], c: 0, exp: ["Correto: recebeu SYN e mandou SYN+ACK, agora espera o ACK do cliente em SYN RCVD.", "SYN SENT é o estado do cliente, que fez a abertura ativa e enviou o SYN. O servidor que recebeu o SYN vai para SYN RCVD.", "LISTEN é antes de o SYN chegar. Ao receber SYN e responder SYN+ACK, o servidor sai de LISTEN para SYN RCVD.", "Ainda falta o ACK do cliente. Só ao recebê-lo o servidor entra em ESTABLISHED."] },
    { t: "vf", q: "Na abertura passiva, o servidor envia um SYN para avisar os clientes de que a porta está aberta.", c: false, exp: "Na abertura passiva o servidor não envia nada: só espera em LISTEN. Quem envia o primeiro SYN é o cliente, na abertura ativa." },
    { t: "lacuna", q: "Se o cliente envia SYN com seq = 100, o número de reconhecimento no SYN+ACK do servidor vale ___.", c: ["101"], exp: "O SYN consome um número de sequência e o ACK indica o próximo byte esperado: 100 + 1 = 101." },
    { t: "vf", q: "O cliente entra em ESTABLISHED antes do servidor: ao receber o SYN+ACK, envia o ACK e já considera a conexão aberta.", c: true, exp: "O cliente passa de SYN SENT para ESTABLISHED ao receber o SYN+ACK. O servidor só chega a ESTABLISHED quando esse ACK final chega." }
  ]
}, {
  id: "L4Q14",
  lista: "L4",
  num: 14,
  topico: "tcpconexao",
  enunciado: "Quais as etapas e sinalizações necessárias para haver o encerramento de uma conexão TCP?",
  resposta: "<p>A conexão TCP é <b>full-duplex</b> e cada sentido é encerrado <b>independentemente</b> (half-close). São 4 sinalizações:</p><ol><li>A não tem mais dados e envia <b>FIN</b>: A vai para <b>FIN WAIT 1</b>.</li><li>B responde <b>ACK</b>: B fica em <b>CLOSE WAIT</b> e A em <b>FIN WAIT 2</b>. B ainda pode enviar dados.</li><li>B termina e envia seu <b>FIN</b>: B vai para <b>LAST ACK</b>.</li><li>A responde <b>ACK</b> e entra em <b>TIME WAIT</b>; B, ao receber, vai para <b>CLOSED</b>.</li></ol><p>A espera <b>2 MSL</b> (duas vezes o tempo máximo de vida do segmento) em TIME WAIT, para poder reenviar o último ACK se ele se perder e deixar segmentos atrasados expirarem; depois vai para CLOSED. O ACK e o segundo FIN podem ir no mesmo segmento (3 segmentos).</p>",
  checklist: [
    "FIN em um sentido, ACK em resposta",
    "Cada sentido fecha independente (half-close)",
    "Quatro segmentos: FIN, ACK, FIN, ACK",
    "Estados FIN WAIT 1/2, CLOSE WAIT, LAST ACK",
    "TIME WAIT espera 2 MSL antes de CLOSED"
  ],
  chaves: [["fin"], ["ack"], ["time wait", "time_wait", "timed wait", "time-wait"], ["close wait", "close_wait", "last ack", "last_ack"], ["fin wait", "fin_wait"], ["2 msl", "2msl", "tempo de vida", "tempo máximo"]],
  macete: "Desligar o telefone com educação: \"tchau\" (FIN), \"ok\" (ACK), \"tchau também\" (FIN), \"ok\" (ACK).",
  itens: [
    { t: "ordem", q: "Coloque na ordem as sinalizações do encerramento quando A fecha primeiro", seq: ["A envia FIN", "B envia ACK", "B envia FIN", "A envia ACK"], exp: "Cada sentido fecha com seu próprio par FIN/ACK: primeiro o sentido A→B, depois o sentido B→A." },
    { t: "ordem", q: "Coloque na ordem os estados de quem fecha a conexão primeiro", seq: ["ESTABLISHED", "FIN WAIT 1", "FIN WAIT 2", "TIME WAIT", "CLOSED"], exp: "Envia FIN (FIN WAIT 1), recebe ACK (FIN WAIT 2), recebe o FIN do outro e responde ACK (TIME WAIT), espera 2 MSL e fecha (CLOSED)." },
    { t: "assoc", q: "Associe cada estado ao que está acontecendo", pares: [["FIN WAIT 1", "Fechou primeiro: enviou FIN e espera o ACK"], ["CLOSE WAIT", "Recebeu FIN e espera a aplicação fechar"], ["LAST ACK", "Já recebeu o FIN do outro, enviou o seu e espera o último ACK"], ["TIME WAIT", "Espera 2 MSL antes de liberar a conexão"]], exp: "FIN WAIT 1 e TIME WAIT são de quem fecha primeiro; CLOSE WAIT e LAST ACK são de quem recebe o primeiro FIN." },
    { t: "vf", q: "Depois que A envia FIN e recebe o ACK, B não pode mais enviar dados para A.", c: false, exp: "O FIN de A fecha só o sentido A→B. B continua podendo enviar dados (half-close) até mandar o próprio FIN." },
    { t: "mc", q: "Por que quem fecha primeiro fica em TIME WAIT por 2 MSL?", op: ["Para reenviar o último ACK se ele se perder e deixar segmentos atrasados expirarem", "Para esperar o outro lado terminar de enviar os dados que ainda faltam", "Para o temporizador de persistência sondar a janela do outro lado", "Para medir o RTT final e ajustar o timeout da próxima conexão"], c: 0, exp: ["Correto: se o último ACK se perder, o outro lado reenvia o FIN e ainda há quem responda; e segmentos antigos expiram antes de o mesmo par de portas ser reutilizado.", "Esperar dados do outro lado acontece em FIN WAIT 2, antes do FIN dele. Em TIME WAIT os dois sentidos já foram fechados.", "O temporizador de persistência trata janela 0 durante a transferência, não o encerramento.", "O RTT é estimado durante a troca de dados de cada conexão. TIME WAIT não mede nada, só espera."] },
    { t: "lacuna", q: "Quando o ACK e o segundo FIN vão juntos no mesmo segmento, o encerramento usa ___ segmentos.", c: ["3", "três", "tres"], exp: "Se B não tem mais dados, confirma o FIN de A e manda o seu FIN no mesmo segmento: FIN, FIN+ACK, ACK." }
  ]
}, {
  id: "L4Q15",
  lista: "L4",
  num: 15,
  topico: "tcpconexao",
  enunciado: "O que o algoritmo de Neagle?",
  resposta: "<p>O <b>algoritmo de Nagle</b> (a lista escreve \"Neagle\") atua no <b>transmissor</b> para evitar muitos segmentos minúsculos.</p><p>Problema: uma aplicação interativa (ex.: Telnet, SSH) gera 1 byte por vez; cada byte iria num datagrama de <b>41 bytes</b> (1 de dados + 20 TCP + 20 IP), desperdiçando banda.</p><p>Regra: quando os dados chegam aos poucos, envia o <b>primeiro pedaço</b> e <b>acumula o resto</b> no buffer até chegar o <b>ACK</b>; então envia tudo que juntou num único segmento e volta a acumular. Também pode enviar antes se juntar dados para metade da janela ou um segmento máximo.</p><p>Desvantagem: atraso em aplicações que precisam de resposta imediata (jogos, movimento do mouse no X Window); nelas o Nagle é desligado.</p>",
  checklist: [
    "Atua no transmissor contra segmentos minúsculos",
    "Envia o primeiro pedaço e acumula o resto",
    "Libera o acumulado quando chega o ACK",
    "Exemplo: Telnet/SSH, 1 byte vira 41 bytes"
  ],
  chaves: [["nagle", "neagle"], ["transmissor", "emissor", "remetente"], ["acumula", "buffer", "bufferiza", "armazena", "junta"], ["ack", "confirmação", "reconhecimento"], ["41 bytes", "1 byte", "pequeno", "minúsculo"]],
  macete: "Nagle é o motoboy que leva a primeira encomenda e, até voltar, junta as próximas para levar de uma vez.",
  itens: [
    { t: "mc", q: "Qual é a regra do algoritmo de Nagle?", op: ["Envia o primeiro pedaço pequeno e acumula o resto até chegar o ACK", "O receptor só anuncia janela quando cabe um segmento máximo", "Dobra a janela de congestionamento a cada RTT até o limiar", "Atrasa o ACK para ele ir de carona num segmento de dados"], c: 0, exp: ["Correto: o transmissor manda um pedaço e segura o resto até a confirmação, juntando tudo num segmento só.", "Essa é a solução de Clark para a janela boba, aplicada no receptor. Nagle atua no transmissor.", "Isso é o slow start, que trata congestionamento, não segmentos pequenos.", "Isso é o ACK atrasado (piggyback), técnica do receptor. Nagle segura dados no transmissor."] },
    { t: "mc", q: "Que problema o algoritmo de Nagle resolve?", op: ["Desperdício de banda com muitos segmentos de 1 byte", "Perda de segmentos por congestionamento nos roteadores", "Impasse quando a janela anunciada é zero", "Ambiguidade no RTT de segmentos retransmitidos"], c: 0, exp: ["Correto: cada byte sozinho carrega 40 bytes de cabeçalho; juntar bytes economiza banda.", "Congestionamento é tratado pela janela de congestionamento e pelo slow start.", "Esse impasse é resolvido pelo temporizador de persistência.", "Essa ambiguidade é tratada pelo algoritmo de Karn."] },
    { t: "lacuna", q: "Sem Nagle, um caractere digitado no Telnet viaja num datagrama de ___ bytes (1 de dados + cabeçalhos TCP e IP).", c: ["41"], exp: "1 byte de dados + 20 do cabeçalho TCP + 20 do cabeçalho IP = 41 bytes para levar 1 byte útil." },
    { t: "vf", q: "O algoritmo de Nagle atua no lado do receptor, controlando quando anunciar a janela.", c: false, exp: "Nagle atua no transmissor, segurando dados pequenos até chegar o ACK. Quem controla o anúncio da janela no receptor é a solução de Clark." },
    { t: "vf", q: "Em aplicações como jogos ou movimento do mouse no X Window, o Nagle atrapalha e costuma ser desligado.", c: true, exp: "Acumular bytes atrasa cada envio; quando cada movimento precisa chegar na hora, desliga-se o Nagle." }
  ]
}, {
  id: "L4Q16",
  lista: "L4",
  num: 16,
  topico: "tcpconexao",
  enunciado: "O que é e como é resolvido o problemas de “janela boba”?",
  resposta: "<p>A <b>síndrome da janela boba</b> (silly window) ocorre quando o transmissor envia em blocos grandes, mas a aplicação do <b>receptor lê 1 byte por vez</b>. O buffer enche (janela 0); a aplicação lê 1 byte; o receptor anuncia <b>janela de 1 byte</b>; o transmissor envia 1 byte; o buffer enche de novo. Cada segmento leva 1 byte útil com 40 de cabeçalho.</p><p><b>Solução de Clark</b> (no receptor): não anunciar janelas minúsculas. Só enviar a atualização quando houver espaço para um <b>segmento máximo</b> ou quando <b>metade do buffer</b> estiver livre (o que for menor).</p><p>No <b>transmissor</b>, o <b>algoritmo de Nagle</b> complementa: não enviar segmentos pequenos, acumulando dados. Juntos, eliminam o problema.</p>",
  checklist: [
    "Receptor lê 1 byte e anuncia janela minúscula",
    "Transmissor envia segmentos de 1 byte: desperdício",
    "Clark: anunciar só com espaço para segmento máximo",
    "Ou quando metade do buffer estiver livre",
    "Nagle no transmissor complementa a solução"
  ],
  chaves: [["janela boba", "silly window"], ["1 byte", "um byte", "byte por vez"], ["clark"], ["segmento máximo", "mss", "tamanho máximo"], ["metade do buffer", "metade"], ["nagle", "neagle"]],
  macete: "Janela boba é o garçom que chama o próximo da fila a cada cadeira vaga; Clark só chama quando libera uma mesa inteira.",
  itens: [
    { t: "mc", q: "Qual a causa da síndrome da janela boba?", op: ["A aplicação receptora lê 1 byte por vez e o receptor anuncia janelas minúsculas", "A aplicação transmissora gera 1 byte por vez, como num terminal interativo", "Uma atualização de janela perdida deixa os dois lados esperando", "Um timeout mal calculado provoca retransmissões desnecessárias"], c: 0, exp: ["Correto: o receptor libera e anuncia espaço aos pouquinhos, e o transmissor responde com segmentos minúsculos.", "Esse é o cenário do Nagle, no transmissor. A janela boba nasce no receptor, que anuncia espaço de 1 byte.", "Isso é o impasse de janela zero, resolvido pelo temporizador de persistência.", "Isso é o problema do timeout, tratado por Jacobson e Karn."] },
    { t: "mc", q: "Pela solução de Clark, quando o receptor deve enviar a atualização de janela?", op: ["Quando couber um segmento máximo ou metade do buffer estiver livre", "A cada byte lido pela aplicação, para o transmissor não ficar ocioso", "Só quando o buffer inteiro estiver vazio", "Quando o temporizador de persistência do receptor expirar"], c: 0, exp: ["Correto: vale o menor entre um segmento máximo e metade do buffer.", "Anunciar a cada byte é exatamente o que causa a janela boba.", "Esperar o buffer esvaziar todo é exagero: Clark usa o menor entre um segmento máximo e metade do buffer.", "O temporizador de persistência fica no transmissor e serve para janela 0 com atualização perdida."] },
    { t: "lacuna", q: "A solução da janela boba aplicada no lado do receptor leva o nome de ___.", c: ["Clark", "solução de Clark", "algoritmo de Clark"], exp: "Clark propôs que o receptor não anuncie janelas minúsculas. O complemento no transmissor é o Nagle." },
    { t: "lacuna", q: "Receptor com segmento máximo de 1460 bytes e buffer de 2000 bytes: pela regra de Clark, só anuncia janela quando tiver pelo menos ___ bytes livres.", c: ["1000"], exp: "Vale o menor entre o segmento máximo e metade do buffer: mín(1460, 2000/2) = mín(1460, 1000) = 1000 bytes." },
    { t: "vf", q: "Nagle e Clark são complementares: Nagle evita enviar segmentos pequenos e Clark evita anunciar janelas pequenas.", c: true, exp: "Nagle age no transmissor e Clark no receptor; juntos impedem a troca de segmentos minúsculos." }
  ]
}, {
  id: "L4Q17",
  lista: "L4",
  num: 17,
  topico: "tcpconexao",
  enunciado: "O reconhecimento de segmento no TCP é cumulativo ou é feito para cada segmento individualmente?",
  resposta: "<p>É <b>cumulativo</b>. O número de reconhecimento (ACK) indica o <b>próximo byte esperado</b> e confirma <b>todos os bytes anteriores</b> a ele, não um segmento específico. A numeração é por <b>byte</b>, não por segmento.</p><p>Exemplo: chegaram os bytes 0–999 e 1000–1999; um único <b>ACK = 2000</b> confirma os dois segmentos.</p><p>Se o segmento 1000–1999 se perder e o 2000–2999 chegar, o receptor pode guardá-lo, mas continua enviando <b>ACK = 1000</b>: não dá para confirmar bytes depois de um buraco. Vantagem: um ACK perdido é compensado pelo seguinte, que confirma tudo de novo.</p>",
  checklist: [
    "Resposta: cumulativo",
    "ACK = número do próximo byte esperado",
    "Confirma todos os bytes anteriores",
    "Com buraco na sequência, ACK repete o próximo esperado"
  ],
  chaves: [["cumulativo", "acumulativo", "cumulativa"], ["próximo byte", "próximo esperado"], ["anteriores", "todos os bytes"], ["byte", "bytes"]],
  macete: "ACK = \"recebi tudo até aqui, manda a partir deste byte\".",
  itens: [
    { t: "mc", q: "Como é o reconhecimento no TCP?", op: ["Cumulativo: o ACK confirma todos os bytes antes do número informado", "Individual: cada segmento recebe um ACK próprio com seu número", "Negativo: o receptor só avisa quando falta algum segmento", "Por quadro: quem confirma é a camada de enlace de cada salto"], c: 0, exp: ["Correto: o número de ACK é o próximo byte esperado e cobre tudo antes dele.", "Isso é ACK seletivo, como na retransmissão seletiva. No TCP padrão, um ACK confirma tudo antes dele.", "O TCP não usa NAK: o receptor confirma positivamente o que recebeu em ordem.", "Isso confunde enlace com transporte: o ACK do TCP é fim a fim, entre os dois hosts."] },
    { t: "lacuna", q: "Chegaram os bytes 0–999 e 1000–1999 sem erro. O número de reconhecimento enviado é ___.", c: ["2000"], exp: "O próximo byte esperado é 2000, e esse ACK confirma os dois segmentos de uma vez." },
    { t: "lacuna", q: "Os bytes 0–999 chegaram, 1000–1999 se perdeu e 2000–2999 chegou. O ACK enviado continua sendo ___.", c: ["1000"], exp: "Há um buraco a partir do byte 1000. O ACK cumulativo não pode passar dele, mesmo com 2000–2999 guardado." },
    { t: "vf", q: "O número de reconhecimento do TCP indica o último byte recebido corretamente.", c: false, exp: "Indica o próximo byte esperado, ou seja, o último recebido em ordem + 1." },
    { t: "vf", q: "Com ACK cumulativo, a perda de um ACK pode ser compensada pelo ACK seguinte.", c: true, exp: "O ACK seguinte confirma tudo antes dele, incluindo os bytes que o ACK perdido confirmaria." }
  ]
}, {
  id: "L4Q18",
  lista: "L4",
  num: 18,
  topico: "tcpcongestao",
  enunciado: "Como a manipulação de janela controla o congestionamento?",
  resposta: "<p>A janela é a quantidade de bytes que o transmissor pode ter <b>em trânsito sem confirmação</b>; em cada RTT sai cerca de uma janela, então a taxa fica ≈ <b>janela / RTT</b>. Mexer na janela é mexer na <b>taxa de envio</b>.</p><p>Além da janela do receptor, o transmissor mantém uma <b>janela de congestionamento</b> e envia no máximo o <b>mínimo</b> das duas.</p><ul><li>ACKs chegando a tempo: a rede aguenta, a janela <b>cresce</b> (slow start exponencial até o <b>limiar</b>, depois linear).</li><li><b>Timeout</b>: interpretado como congestionamento (perda por erro é rara em rede cabeada); limiar = metade da janela e janela volta a <b>1 segmento</b>.</li></ul><p>Assim o TCP reduz a carga quando a rede congestiona e sonda capacidade quando ela está livre.</p>",
  checklist: [
    "Janela limita bytes em trânsito e define a taxa",
    "Janela de congestionamento além da janela do receptor",
    "Timeout indica congestionamento e reduz a janela",
    "ACKs a tempo fazem a janela crescer"
  ],
  chaves: [["janela de congestionamento", "congestionamento"], ["timeout", "perda"], ["reduz", "diminui", "volta a 1", "cai"], ["cresce", "aumenta", "dobra"], ["taxa", "vazão", "ritmo"]],
  macete: "Janela é o acelerador: ACK chegando, acelera; timeout, tira o pé.",
  itens: [
    { t: "mc", q: "Como o TCP percebe que a rede está congestionada, no modelo do Tanenbaum?", op: ["Pelo timeout de um segmento, já que perda por erro é rara em rede cabeada", "Pelo campo Window = 0 que os roteadores escrevem no cabeçalho", "Por um aviso explícito do receptor usando o flag URG", "Por um segmento RST enviado pelo roteador congestionado"], c: 0, exp: ["Correto: sem aviso da rede, o TCP trata o timeout como sinal de congestionamento.", "Window é anunciado pelo receptor (controle de fluxo); roteadores não escrevem no cabeçalho TCP.", "URG marca dados urgentes e nada tem a ver com congestionamento.", "RST aborta a conexão; não é sinal de congestionamento. Roteador congestionado simplesmente descarta pacotes."] },
    { t: "lacuna", q: "Janela de 8 KB com RTT de 100 ms dá uma taxa aproximada de ___ KB/s.", c: ["80"], exp: "Taxa ≈ janela / RTT = 8 KB / 0,1 s = 80 KB/s. Diminuir a janela reduz a taxa." },
    { t: "vf", q: "Controle de fluxo e controle de congestionamento são a mesma coisa: os dois usam só o campo Window do receptor.", c: false, exp: "Fluxo protege o receptor (janela anunciada); congestionamento protege a rede (janela de congestionamento, mantida pelo transmissor). O transmissor usa o mínimo das duas." },
    { t: "vf", q: "Ao detectar timeout, o TCP reduz a janela de congestionamento e passa a injetar menos dados na rede.", c: true, exp: "No timeout a janela volta a 1 segmento e o limiar cai à metade: menos bytes em trânsito, menos carga nos roteadores." },
    { t: "assoc", q: "Associe o evento à reação da janela de congestionamento", pares: [["Rajada confirmada abaixo do limiar", "Dobra a cada RTT"], ["Rajada confirmada acima do limiar", "Cresce 1 segmento por RTT"], ["Timeout", "Volta a 1 segmento e o limiar cai à metade"]], exp: "Abaixo do limiar o crescimento é exponencial, acima é linear, e o timeout derruba a janela." }
  ]
}, {
  id: "L4Q19",
  lista: "L4",
  num: 19,
  topico: "tcpcongestao",
  enunciado: "O que é slow start?",
  resposta: "<p><b>Slow start</b> é o algoritmo do TCP que define o crescimento inicial da <b>janela de congestionamento</b>.</p><ul><li>Ao abrir a conexão (ou após um timeout), a janela começa em <b>1 segmento máximo</b>.</li><li>Cada <b>ACK</b> recebido a tempo soma 1 segmento à janela; como toda a rajada é confirmada, a janela <b>dobra a cada RTT</b>: 1, 2, 4, 8...</li><li>O crescimento exponencial para quando ocorre <b>timeout</b>, quando a janela chega ao <b>limiar</b> (dali em diante cresce linearmente) ou quando atinge a <b>janela do receptor</b>.</li></ul><p>O nome engana: o crescimento é exponencial. É \"lento\" só em comparação com enviar a janela do receptor inteira de uma vez.</p>",
  checklist: [
    "Janela começa em 1 segmento máximo",
    "Dobra a cada RTT (+1 segmento por ACK)",
    "Para no timeout, no limiar ou na janela do receptor",
    "Crescimento é exponencial apesar do nome"
  ],
  chaves: [["slow start", "partida lenta", "início lento"], ["1 segmento", "um segmento", "segmento máximo", "mss"], ["dobra", "exponencial", "duplica"], ["limiar", "threshold", "ssthresh"], ["timeout"]],
  macete: "Slow start: 1, 2, 4, 8, 16... começa devagar, mas dobra a cada ida e volta.",
  itens: [
    { t: "lacuna", q: "Segmento máximo de 1 KB e limiar de 32 KB. Começando em 1 KB e sem perdas, a janela após 3 RTTs é ___ KB.", c: ["8"], exp: "1 → 2 → 4 → 8 KB: dobra a cada RTT, ainda abaixo do limiar." },
    { t: "lacuna", q: "Segmento máximo de 1 KB: a janela parte de 1 KB e atinge o limiar de 32 KB após ___ RTTs.", c: ["5", "cinco"], exp: "1, 2, 4, 8, 16, 32: cinco duplicações." },
    { t: "mc", q: "No slow start, quanto a janela de congestionamento cresce?", op: ["1 segmento máximo por ACK, o que dobra a janela a cada RTT", "1 segmento máximo por RTT, crescimento linear desde o início", "Metade da janela do receptor a cada RTT", "1 byte por ACK recebido"], c: 0, exp: ["Correto: cada ACK soma 1 segmento; como a rajada inteira é confirmada, a janela dobra por RTT.", "Crescer 1 segmento por RTT é a fase linear, acima do limiar.", "A janela do receptor é só um teto; o slow start não usa frações dela.", "O incremento é de 1 segmento máximo, não de 1 byte."] },
    { t: "vf", q: "O slow start tem esse nome porque a janela cresce linearmente, de forma lenta.", c: false, exp: "O crescimento é exponencial (dobra a cada RTT). Só é \"lento\" comparado a mandar a janela do receptor inteira de uma vez." },
    { t: "vf", q: "Depois de um timeout, o slow start recomeça: a janela volta a 1 segmento máximo, mesmo que antes estivesse grande.", c: true, exp: "No timeout a janela volta a 1 segmento e o slow start recomeça. O que vai para a metade da janela anterior é o limiar." }
  ]
}, {
  id: "L4Q20",
  lista: "L4",
  num: 20,
  topico: "tcpconexao",
  enunciado: "Como é definido o tamanho efetivo da janela do transmissor?",
  resposta: "<p>O transmissor considera duas janelas:</p><ul><li><b>Janela anunciada pelo receptor</b> (campo Window): quanto o buffer do receptor aceita; é o <b>controle de fluxo</b>.</li><li><b>Janela de congestionamento</b>: quanto a rede aguenta, ajustada pelo slow start e pelo limiar; é o <b>controle de congestionamento</b>.</li></ul><p>A janela efetiva é o <b>mínimo das duas</b>: efetiva = mín(janela anunciada, janela de congestionamento).</p><p>Exemplo: o receptor anuncia 20 KB e a janela de congestionamento está em 8 KB: o transmissor envia no máximo <b>8 KB</b> sem confirmação. Se o receptor anunciar 6 KB com janela de congestionamento de 16 KB, a efetiva é <b>6 KB</b>.</p>",
  checklist: [
    "Janela anunciada pelo receptor (controle de fluxo)",
    "Janela de congestionamento (capacidade da rede)",
    "Efetiva = mínimo das duas",
    "Exemplo numérico usando o menor valor"
  ],
  chaves: [["mínimo", "menor", "min"], ["receptor", "anunciada", "window"], ["congestionamento", "cwnd"], ["fluxo"]],
  macete: "Vale o funil mais apertado: receptor ou rede, o menor manda.",
  itens: [
    { t: "mc", q: "O receptor anuncia 20 KB e a janela de congestionamento está em 8 KB. Quanto o transmissor pode ter enviado sem confirmação?", op: ["8 KB", "20 KB", "28 KB", "14 KB"], c: 0, exp: ["Correto: mín(20, 8) = 8 KB.", "Usar só a janela do receptor ignora a rede: a janela de congestionamento limita a 8 KB.", "As janelas não se somam: vale o menor dos dois limites.", "Não é média: vale o mínimo, 8 KB."] },
    { t: "lacuna", q: "Receptor anuncia 6 KB e a janela de congestionamento vale 16 KB: janela efetiva = ___ KB.", c: ["6"], exp: "mín(6, 16) = 6 KB. Aqui o limite é o buffer do receptor." },
    { t: "assoc", q: "Associe cada janela ao que ela representa", pares: [["Janela anunciada pelo receptor", "Espaço no buffer do receptor (fluxo)"], ["Janela de congestionamento", "Capacidade da rede (congestionamento)"], ["Janela efetiva", "Mínimo entre as duas"]], exp: "O transmissor obedece aos dois limites ao mesmo tempo, por isso usa o menor." },
    { t: "vf", q: "A janela efetiva do transmissor é sempre igual ao campo Window anunciado pelo receptor.", c: false, exp: "O campo Window é só um dos limites. Se a janela de congestionamento for menor, é ela que vale." },
    { t: "vf", q: "Mesmo com o receptor anunciando um buffer enorme, uma janela de congestionamento pequena limita o transmissor.", c: true, exp: "A efetiva é o mínimo: com janela de congestionamento pequena, a rede é o gargalo." }
  ]
}, {
  id: "L4Q21",
  lista: "L4",
  num: 21,
  topico: "tcpcongestao",
  enunciado: "Como funciona a janela de congestionamento?",
  resposta: "<p>A <b>janela de congestionamento</b> é mantida pelo transmissor e limita quanto ele envia, junto com a janela do receptor (vale o mínimo).</p><ol><li>Começa em <b>1 segmento máximo</b> (slow start).</li><li>Cresce <b>exponencialmente</b> (dobra a cada RTT) até o <b>limiar</b>.</li><li>Acima do limiar cresce <b>linearmente</b>: +1 segmento máximo por RTT.</li><li>No <b>timeout</b>: limiar = <b>metade da janela atual</b> e a janela volta a <b>1 segmento</b>; recomeça o slow start.</li></ol><p>Exemplo (segmento de 1 KB, limiar 32 KB): 1, 2, 4, 8, 16, 32, depois 33, 34... Com timeout em 40 KB: novo limiar <b>20 KB</b> e janela <b>1 KB</b>.</p>",
  checklist: [
    "Começa em 1 segmento máximo",
    "Exponencial até o limiar",
    "Linear acima do limiar (+1 segmento por RTT)",
    "Timeout: limiar = metade, janela = 1 segmento"
  ],
  chaves: [["exponencial", "dobra", "duplica"], ["linear"], ["limiar", "threshold", "ssthresh", "parâmetro limitante"], ["timeout"], ["metade"], ["1 segmento", "um segmento", "segmento máximo"]],
  macete: "Dente de serra: sobe dobrando, depois de 1 em 1, cai para 1 no timeout e o limiar fica na metade.",
  itens: [
    { t: "ordem", q: "Coloque na ordem as fases da janela de congestionamento", seq: ["Janela começa em 1 segmento máximo", "Cresce exponencialmente até o limiar", "Cresce linearmente acima do limiar", "Ocorre um timeout", "Limiar vai à metade e janela volta a 1 segmento"], exp: "Slow start até o limiar, crescimento linear depois, e o timeout reinicia o ciclo com limiar menor." },
    { t: "lacuna", q: "Segmento de 1 KB. Timeout com a janela de congestionamento em 40 KB: o novo limiar passa a ser ___ KB.", c: ["20"], exp: "Limiar = metade da janela atual: 40 / 2 = 20 KB. É o exemplo do Tanenbaum." },
    { t: "lacuna", q: "Segmento de 1 KB. Logo após um timeout com a janela de congestionamento em 40 KB, ela passa a valer ___ KB.", c: ["1"], exp: "No timeout a janela volta a 1 segmento máximo (1 KB) e o slow start recomeça." },
    { t: "mc", q: "Segmento de 1 KB, limiar de 32 KB. A janela acabou de chegar a 32 KB. Sem perdas, quanto ela vale 2 RTTs depois?", op: ["34 KB", "128 KB", "64 KB", "33 KB"], c: 0, exp: ["Correto: acima do limiar cresce 1 KB por RTT: 33, 34.", "Continuar dobrando ignora o limiar: acima dele o crescimento é linear.", "Dobrar uma vez já ignora o limiar; acima dele é +1 KB por RTT.", "33 KB é só 1 RTT depois; em 2 RTTs são +2 KB."] },
    { t: "vf", q: "No timeout, a janela de congestionamento cai para a metade e o limiar volta a 1 segmento.", c: false, exp: "É o contrário: o limiar vai para a metade da janela atual e a janela volta a 1 segmento máximo." }
  ]
}, {
  id: "L4Q22",
  lista: "L4",
  num: 22,
  topico: "tcpcongestao",
  enunciado: "Para que serve e como atua o parâmetro limitante?",
  resposta: "<p>O \"parâmetro limitante\" é o <b>limiar</b> (threshold, ssthresh) do controle de congestionamento do TCP.</p><ul><li><b>Para que serve</b>: separar as duas fases de crescimento da janela de congestionamento e guardar a \"memória\" de onde houve congestionamento.</li><li><b>Como atua</b>: começa em <b>64 KB</b>. Abaixo dele, o slow start faz a janela crescer <b>exponencialmente</b>; ao atingi-lo, o crescimento passa a ser <b>linear</b> (+1 segmento máximo por RTT).</li><li>A cada <b>timeout</b>, o limiar passa a ser a <b>metade da janela de congestionamento atual</b>, e a janela recomeça de 1 segmento.</li></ul><p>Assim o TCP volta rápido até um ponto seguro e, dali, se aproxima devagar do ponto onde congestionou.</p>",
  checklist: [
    "Parâmetro limitante = limiar (threshold)",
    "Valor inicial de 64 KB",
    "Abaixo: exponencial; acima: linear",
    "Timeout: limiar = metade da janela atual"
  ],
  chaves: [["limiar", "threshold", "ssthresh"], ["64 kb", "64kb", "64 kbytes"], ["exponencial", "dobra"], ["linear"], ["metade"]],
  macete: "Limiar é a placa \"reduza a velocidade\": antes dela acelera dobrando, depois vai de 1 em 1.",
  itens: [
    { t: "lacuna", q: "O valor inicial do limiar do TCP, segundo o Tanenbaum, é ___ KB.", c: ["64"], exp: "O limiar começa em 64 KB e é ajustado a cada timeout." },
    { t: "mc", q: "O que acontece quando a janela de congestionamento atinge o limiar?", op: ["Passa a crescer linearmente, 1 segmento máximo por RTT", "Volta a 1 segmento máximo e recomeça o slow start", "Para de crescer até ocorrer um timeout", "Passa a ser igual à janela anunciada pelo receptor"], c: 0, exp: ["Correto: o limiar marca a troca do crescimento exponencial pelo linear.", "Voltar a 1 segmento é a reação ao timeout, não a alcançar o limiar.", "A janela continua crescendo, só que devagar (linear), sondando a rede.", "A janela do receptor é outro limite, independente do limiar."] },
    { t: "lacuna", q: "Timeout com a janela de congestionamento em 24 KB: o limiar passa a ___ KB.", c: ["12"], exp: "Limiar = metade da janela atual: 24 / 2 = 12 KB." },
    { t: "vf", q: "O limiar fica fixo em 64 KB durante toda a conexão.", c: false, exp: "64 KB é só o valor inicial. A cada timeout o limiar passa a ser a metade da janela de congestionamento atual." },
    { t: "vf", q: "O limiar não limita o envio diretamente: ele decide se a janela de congestionamento cresce de forma exponencial ou linear.", c: true, exp: "Quem limita o envio são as janelas (mínimo entre a do receptor e a de congestionamento). O limiar só marca a troca de fase do crescimento." },
    { t: "assoc", q: "Associe cada parâmetro à sua função", pares: [["Limiar", "Separa o crescimento exponencial do linear"], ["Janela de congestionamento", "Limita o envio conforme a capacidade da rede"], ["Janela anunciada", "Limita o envio conforme o buffer do receptor"]], exp: "O limiar não limita o envio diretamente: ele decide como a janela de congestionamento cresce." }
  ]
}, {
  id: "L4Q23",
  lista: "L4",
  num: 23,
  topico: "tcpcongestao",
  enunciado: "Como é calculado o timeout do TCP?",
  resposta: "<p>O timeout é <b>dinâmico</b>, pelo <b>algoritmo de Jacobson</b>. A cada ACK mede-se o tempo de ida e volta <b>M</b> e atualiza-se:</p><ul><li><b>RTT = αRTT + (1−α)M</b>, com α = 7/8 (média suavizada);</li><li><b>D = αD + (1−α)|RTT − M|</b> (desvio médio);</li><li><b>Timeout = RTT + 4·D</b>.</li></ul><p>Com variação grande, D cresce e o timeout se afasta do RTT, evitando retransmissões desnecessárias.</p><p><b>Algoritmo de Karn</b>: <b>não atualiza o RTT</b> com segmentos <b>retransmitidos</b> (não se sabe se o ACK é da primeira ou da segunda cópia) e <b>dobra o timeout</b> a cada falha consecutiva.</p><p><small>Na RFC 6298, RTT e D se chamam SRTT e RTTVAR.</small></p>",
  checklist: [
    "Timeout dinâmico, baseado no RTT medido",
    "RTT = αRTT + (1−α)M, α = 7/8",
    "D = desvio médio; Timeout = RTT + 4·D",
    "Karn: ignora RTT de segmentos retransmitidos",
    "Karn: dobra o timeout a cada falha"
  ],
  chaves: [["jacobson"], ["karn"], ["rtt", "ida e volta", "round trip"], ["desvio", "variação", "variância", "rttvar"], ["7/8", "alfa", "α"], ["4d", "4·d", "4 d", "4*d", "quatro"]],
  macete: "Timeout = média + 4 desvios; retransmitiu? não mede, só dobra (Karn).",
  itens: [
    { t: "lacuna", q: "RTT estimado de 100 ms, nova medição M = 120 ms e α = 7/8: o novo RTT vale ___ ms.", c: ["102,5", "102.5"], exp: "7/8 · 100 + 1/8 · 120 = 87,5 + 15 = 102,5 ms." },
    { t: "lacuna", q: "RTT = 100 ms e D = 10 ms: pelo Jacobson, Timeout = ___ ms.", c: ["140"], exp: "Timeout = RTT + 4·D = 100 + 40 = 140 ms." },
    { t: "lacuna", q: "Um timeout de 140 ms expira e o segmento é retransmitido; o novo timeout também expira. Pelo Karn, o próximo timeout vale ___ ms.", c: ["560"], exp: "Karn dobra o timeout a cada falha: 140 → 280 → 560 ms." },
    { t: "mc", q: "O que diz o algoritmo de Karn?", op: ["Não atualizar o RTT com segmentos retransmitidos e dobrar o timeout a cada falha", "Somar quatro desvios médios ao RTT suavizado para obter o timeout", "Fazer o timeout igual ao dobro do RTT estimado (β = 2)", "Reduzir o limiar à metade da janela de congestionamento a cada timeout"], c: 0, exp: ["Correto: evita a ambiguidade do ACK de retransmissão e recua o timeout enquanto as falhas continuam.", "Isso é a fórmula de Jacobson (Timeout = RTT + 4·D). Karn trata o caso das retransmissões.", "Essa é a regra antiga, anterior a Jacobson, que não considerava a variação do RTT.", "Isso é a reação do controle de congestionamento ao timeout, não o cálculo do timeout."] },
    { t: "vf", q: "Usar o ACK de um segmento retransmitido para medir o RTT é seguro, pois o ACK sempre se refere à última cópia enviada.", c: false, exp: "Não dá para saber se o ACK é da primeira ou da segunda cópia. Por isso Karn manda não medir RTT de segmentos retransmitidos." },
    { t: "assoc", q: "Associe cada símbolo da fórmula de Jacobson ao seu significado", pares: [["M", "Tempo de ida e volta medido agora"], ["α", "Fator de suavização, 7/8"], ["D", "Desvio médio do RTT"], ["RTT + 4·D", "Valor do timeout"]], exp: "RTT é a média suavizada, D mede a variação e o timeout soma uma folga de 4 desvios à média." }
  ]
}, {
  id: "L4Q24",
  lista: "L4",
  num: 24,
  topico: "tcpconexao",
  enunciado: "Qual a função do temporizador de persistência?",
  resposta: "<p>Evitar um <b>impasse (deadlock)</b> quando o receptor anuncia <b>janela 0</b>.</p><p>Cenário: o receptor anuncia janela 0 e o transmissor para. Depois o receptor libera espaço e envia uma <b>atualização de janela</b>, mas esse segmento se <b>perde</b>. Agora o transmissor espera a atualização e o receptor espera dados: ninguém se mexe, porque um ACK sem dados não é retransmitido.</p><p>Solução: ao receber janela 0, o transmissor liga o <b>temporizador de persistência</b>. Quando ele expira, envia uma <b>sonda de janela</b> (window probe); a resposta traz o tamanho atual da janela. Se ainda for 0, o temporizador é reiniciado e o processo se repete.</p>",
  checklist: [
    "Evita impasse com janela 0",
    "Atualização de janela perdida trava os dois lados",
    "Ao expirar, o transmissor envia sonda de janela",
    "Resposta à sonda informa a janela atual"
  ],
  chaves: [["impasse", "deadlock", "travamento", "bloqueio"], ["janela 0", "janela zero", "window 0", "window zero"], ["sonda", "probe"], ["atualização", "update"], ["perde", "perdida", "perdeu", "perda"]],
  macete: "Persistência = ligar de novo perguntando \"já tem vaga?\" em vez de esperar um retorno que pode nunca vir.",
  itens: [
    { t: "mc", q: "Qual a função do temporizador de persistência?", op: ["Evitar impasse quando a janela é 0 e a atualização se perde", "Detectar se o outro lado de uma conexão ociosa ainda está ativo", "Retransmitir segmentos de dados cujo ACK não chegou a tempo", "Manter a conexão por 2 MSL antes de liberar as portas"], c: 0, exp: ["Correto: ele garante que o transmissor volte a perguntar a janela mesmo sem receber a atualização.", "Esse é o temporizador keepalive, que verifica conexões ociosas.", "Esse é o temporizador de retransmissão (timeout).", "Esse é o temporizador de TIME WAIT, do encerramento."] },
    { t: "ordem", q: "Coloque na ordem o cenário resolvido pelo temporizador de persistência", seq: ["Receptor anuncia janela 0 e o transmissor para", "Receptor libera espaço e envia atualização de janela", "A atualização se perde e os dois lados ficam esperando", "O temporizador de persistência expira no transmissor", "Transmissor envia sonda e a resposta traz a janela atual"], exp: "Sem o temporizador, a perda da atualização deixaria os dois esperando para sempre." },
    { t: "lacuna", q: "Quando o temporizador de persistência expira, o transmissor envia uma ___ de janela.", c: ["sonda", "probe", "window probe"], exp: "A sonda de janela força o receptor a responder com o tamanho atual da janela." },
    { t: "vf", q: "O temporizador de persistência fica no receptor, que reenvia a atualização de janela periodicamente.", c: false, exp: "Fica no transmissor: é ele que, ao expirar o temporizador, sonda o receptor." },
    { t: "vf", q: "Se a resposta à sonda ainda trouxer janela 0, o temporizador é reiniciado e uma nova sonda será enviada depois.", c: true, exp: "O ciclo se repete até o receptor anunciar uma janela maior que zero." }
  ]
});
