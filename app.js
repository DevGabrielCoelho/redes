(() => {
  "use strict";

  const B = window.BANCO || { topicos: [], questoes: [] };
  const KEY = "redes1dia-v1";
  const KSESS = KEY + "-sessao";
  const MIN = 60000;
  const INT = [0, 30, 90, 180, 300];
  const RODADA = 10;
  const RESERVA = 60;
  const LISTA_ORD = ["L1", "L2", "L3", "L4"];
  const LISTAS = {
    L1: { nome: "Lista 1 · Introdução e camada física", pdf: "listas/Lista1_Introducao_Camada_Fisica_1oSem2025.pdf" },
    L2: { nome: "Lista 2 · Camada de enlace", pdf: "listas/Lista2_Camada_Enlace_1oSem2025.pdf" },
    L3: { nome: "Lista de redes · Camada de rede", pdf: "listas/Lista2_CamadaRedes_Transporte_2024a.pdf" },
    L4: { nome: "Lista de redes · Camada de transporte", pdf: "listas/Lista2_CamadaRedes_Transporte_2024a.pdf" }
  };
  const TIPO = { mc: "Múltipla escolha", vf: "Verdadeiro ou falso", lacuna: "Complete", assoc: "Associe", ordem: "Ordene" };
  const NIVEL = { vf: 0, mc: 0, assoc: 1, ordem: 1, lacuna: 2 };

  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const app = $("#app");
  const now = () => Date.now();
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rich = s => esc(s).replace(/&lt;(\/?)(b|i|em|strong|code|sub|sup|br|small)\s*\/?&gt;/gi, "<$1$2>");
  const plain = s => String(s == null ? "" : s).replace(/<[^>]+>/g, "");
  const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  const plural = (n, s, p) => n + " " + (n === 1 ? s : p);
  const shuffle = a => {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  };
  const fmtMin = m => {
    m = Math.max(0, Math.round(m));
    return m < 60 ? m + " min" : Math.floor(m / 60) + "h" + String(m % 60).padStart(2, "0");
  };
  const mmss = ms => {
    const s = Math.max(0, Math.round(ms / 1000));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  };

  const valido = it => {
    if (!it || !it.t || !it.q) return false;
    if (it.t === "mc") return Array.isArray(it.op) && it.op.length > 1 && it.c >= 0 && it.c < it.op.length;
    if (it.t === "vf") return typeof it.c === "boolean";
    if (it.t === "lacuna") return Array.isArray(it.c) && it.c.length > 0;
    if (it.t === "assoc") return Array.isArray(it.pares) && it.pares.length > 1;
    if (it.t === "ordem") return Array.isArray(it.seq) && it.seq.length > 1;
    return false;
  };

  const topicos = B.topicos.slice().sort((a, b) => a.ordem - b.ordem);
  const T = {};
  topicos.forEach(t => (T[t.id] = t));
  const questoes = B.questoes.filter(q => T[q.topico]).sort((a, b) => LISTA_ORD.indexOf(a.lista) - LISTA_ORD.indexOf(b.lista) || a.num - b.num);
  const Q = {};
  questoes.forEach(q => (Q[q.id] = q));
  const itens = [];
  questoes.forEach(q => (q.itens || []).forEach((it, i) => {
    if (valido(it)) itens.push(Object.assign({}, it, { id: q.id + "-" + (i + 1), qid: q.id, topico: q.topico }));
  }));
  const I = {};
  itens.forEach(i => (I[i.id] = i));
  const itensDe = tid => itens.filter(i => i.topico === tid).map(i => i.id);
  const questoesDe = tid => questoes.filter(q => q.topico === tid);
  const itensDaQ = qid => itens.filter(i => i.qid === qid).map(i => i.id);

  const base = () => ({ v: 1, it: {}, qd: {}, aula: {}, diag: null, prova: "", ativo: 0, pomo: null, tema: null, cal: { cc: 0, ce: 0, ac: 0, ae: 0, xc: 0, xe: 0, ns: 0 }, sim: null, simd: null, misto: 0, fin: 0, ini: now() });
  let S = base();
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "null");
    if (raw && raw.v === 1) S = Object.assign(base(), raw, { cal: Object.assign(base().cal, raw.cal || {}) });
  } catch (e) {}
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  };
  const st = id => S.it[id];
  const lvl = id => (S.it[id] ? S.it[id].b : 0);
  const visto = id => !!(S.it[id] && S.it[id].n);
  const mi = id => S.it[id] || (S.it[id] = { b: 0, d: 0, n: 0, ok: 0, e: 0, c: 0, sq: 0, p: 0, w: "", nota: "", t: 0 });

  let sess = null;
  try {
    const r = JSON.parse(localStorage.getItem(KSESS) || "null");
    if (r && now() - r.ini < 10 * 3600000 && Array.isArray(r.fila)) {
      r.fila = r.fila.filter(id => I[id]);
      if (r.cur && !I[r.cur.id]) r.cur = null;
      sess = r;
    }
  } catch (e) {}
  const saveSess = () => {
    try { sess ? localStorage.setItem(KSESS, JSON.stringify(sess)) : localStorage.removeItem(KSESS); } catch (e) {}
  };

  function norm(s) {
    return String(s == null ? "" : s)
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[Ωω]/g, " ohm ")
      .replace(/\bohms\b/g, "ohm")
      .replace(/[“”"'`´]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/[.;:!?]+$/, "");
  }
  const chave = s => norm(s).replace(/(\d)[.,](\d)/g, "$1$2").replace(/%/g, "").replace(/\s+/g, "");
  function lev(a, b) {
    const m = a.length, n = b.length;
    if (Math.abs(m - n) > 2) return 9;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function confere(txt, aceitas) {
    const k = chave(txt);
    if (!k) return { ok: false };
    for (const a of aceitas) if (chave(a) === k) return { ok: true };
    const um = k.match(/^(\d+)(bytes?|bits?|b|kb|kbytes?|mb|mbps|kbps|gbps|ms|s|seg|segundos?|ohm|nm|um|m|km|mhz|ghz|hz|x|vezes|pinos?|camadas?|rtts?|segmentos?|palavras?)$/);
    if (um && aceitas.some(a => chave(a) === um[1])) return { ok: true };
    if (/^\d+$/.test(k)) {
      for (const a of aceitas) {
        const m = chave(a).match(/^(\d+)/);
        if (m && m[1] === k && /^\d+[a-z]+$/.test(chave(a))) return { ok: true };
      }
      return { ok: false };
    }
    for (const a of aceitas) {
      const ka = chave(a);
      if (/\d/.test(ka)) continue;
      const lim = ka.length >= 9 ? 2 : ka.length >= 5 ? 1 : 0;
      if (lim && lev(k, ka) <= lim) return { ok: true, typo: a };
    }
    return { ok: false };
  }

  function registrar(id, certo, conf, hint, resp, naoSei) {
    const s = mi(id), t = now();
    s.n++;
    s.t = t;
    const cal = S.cal;
    if (naoSei) cal.ns++;
    else if (conf === 2) certo ? cal.cc++ : cal.ce++;
    else if (conf === 1) certo ? cal.ac++ : cal.ae++;
    else certo ? cal.xc++ : cal.xe++;
    if (!certo) {
      s.e++;
      s.sq = 0;
      s.p = 1;
      s.b = 0;
      s.d = t;
      s.w = resp || "";
      if (conf === 2 && !naoSei) s.c++;
    } else if (conf === 2 && !hint) {
      s.ok++;
      s.sq++;
      if (s.b === 0 || t >= s.d) {
        s.b = Math.min(s.b + 1, INT.length - 1);
        s.d = t + INT[s.b] * MIN;
      }
    } else if (conf === 1 || hint) {
      s.ok++;
      s.sq++;
      s.b = Math.max(1, s.b - 1);
      s.d = t + INT[s.b] * MIN;
    } else {
      s.d = Math.min(s.d || t, t + 5 * MIN);
    }
    if (s.p && s.sq >= 2) s.p = 0;
    save();
  }

  const mastery = ids => {
    if (!ids.length) return 0;
    let s = 0;
    ids.forEach(id => (s += Math.min(lvl(id), 3)));
    return s / (3 * ids.length);
  };
  const dist = ids => {
    const d = [0, 0, 0, 0];
    ids.forEach(id => d[Math.min(lvl(id), 3)]++);
    return d;
  };
  const vencidos = () => itens.filter(i => { const s = st(i.id); return s && s.b >= 1 && s.d <= now(); }).sort((a, b) => st(a.id).d - st(b.id).d).map(i => i.id);
  const pendentes = () => itens.filter(i => st(i.id) && st(i.id).p).sort((a, b) => st(b.id).c - st(a.id).c || st(b.id).e - st(a.id).e).map(i => i.id);
  const jaAcertou = id => !!(st(id) && st(id).ok);
  const topicoFeito = tid => {
    const ids = itensDe(tid);
    return ids.length > 0 && ids.filter(jaAcertou).length / ids.length >= 0.9;
  };
  const topicoComecado = tid => !!S.aula[tid] || !!(S.tc && S.tc[tid]);
  const forteNoDiag = tid => !!(S.diag && S.diag.r && S.diag.r[tid] === "c");

  function minutosRestantes() {
    if (!S.prova) return null;
    const [h, m] = S.prova.split(":").map(Number);
    if (isNaN(h)) return null;
    const d = new Date();
    d.setHours(h, m || 0, 0, 0);
    let L = (d - now()) / MIN;
    if (L < -90) L += 24 * 60;
    return L;
  }
  function ritmo() {
    const L = minutosRestantes();
    if (L === null) return null;
    const rest = topicos.filter(t => !topicoFeito(t.id)).length;
    const por = rest ? (L - RESERVA) / rest : Infinity;
    return { L, rest, por };
  }
  const acelerado = () => { const r = ritmo(); return !!(r && r.rest && r.por < 25); };
  const emergencia = () => { const r = ritmo(); return !!(r && r.rest && r.por < 10 && r.L > 25); };

  function barHTML(ids, thin) {
    const d = dist(ids), n = ids.length || 1;
    return `<div class="bar${thin ? " thin" : ""}" role="img" aria-label="${d[3]} dominados, ${d[2]} firmes, ${d[1]} acertados uma vez, ${d[0]} novos ou errando"><i class="b3" style="width:${(100 * d[3]) / n}%"></i><i class="b2" style="width:${(100 * d[2]) / n}%"></i><i class="b1" style="width:${(100 * d[1]) / n}%"></i></div>`;
  }
  function legendHTML(d) {
    return `<div class="legend"><span>Novo ou errando ${d[0]}</span><span class="l1">Acertou 1x ${d[1]}</span><span class="l2">Firme ${d[2]}</span><span class="l3">Dominado ${d[3]}</span></div>`;
  }
  const enunItem = it => (it.t === "lacuna" ? String(it.q).replace(/_{3,}/g, "___") : it.q);
  function certaTxt(it) {
    if (it.t === "mc") return it.op[it.c];
    if (it.t === "vf") return it.c ? "Verdadeiro" : "Falso";
    if (it.t === "lacuna") return it.c[0];
    if (it.t === "assoc") return it.pares.map(p => p[0] + " → " + p[1]).join(" · ");
    if (it.t === "ordem") return it.seq.join(" → ");
    return "";
  }
  const expTxt = it => (it.t === "mc" ? (it.exp && it.exp[it.c]) || "" : it.exp || "");

  function toast(msg, ms) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove("on"), ms || 2600);
  }
  function abrirModal(titulo, html) {
    $("#modalTitle").textContent = titulo;
    $("#modalBody").innerHTML = html;
    $("#modal").hidden = false;
    $("#modalClose").focus();
  }
  function fecharModal() {
    $("#modal").hidden = true;
  }
  function aulaHTML(tid) {
    const t = T[tid];
    if (!t) return "";
    return (t.aula || []).map(c => `<h3>${esc(c.titulo)}</h3><div class="lesson-body rich">${c.html}</div>`).join('<hr class="sep">');
  }

  function ordenar(ids) {
    const grupos = [[], [], []];
    shuffle(ids).forEach(id => grupos[NIVEL[I[id].t] != null ? NIVEL[I[id].t] : 1].push(id));
    return espalhar(grupos.flat());
  }
  function espalhar(ids) {
    const out = [], rest = ids.slice();
    while (rest.length) {
      const last = out.length ? I[out[out.length - 1]].qid : null;
      let k = rest.findIndex(id => I[id].qid !== last);
      if (k < 0) k = 0;
      out.push(rest.splice(k, 1)[0]);
    }
    return out;
  }
  function intercalar(ids) {
    const porT = {};
    shuffle(ids).forEach(id => (porT[I[id].topico] = porT[I[id].topico] || []).push(id));
    const filas = Object.values(porT);
    const out = [];
    let last = null;
    while (filas.some(f => f.length)) {
      const cand = shuffle(filas.filter(f => f.length));
      const f = cand.find(x => I[x[0]].topico !== last) || cand[0];
      const id = f.shift();
      last = I[id].topico;
      out.push(id);
    }
    return out;
  }

  function iniciar(cfg) {
    const ids = (cfg.ids || []).filter(id => I[id]);
    if (!ids.length) {
      toast("Nada para treinar aqui agora.");
      return;
    }
    if (cfg.tid && (cfg.modo === "pre" || cfg.modo === "topico")) {
      S.tc = S.tc || {};
      S.tc[cfg.tid] = S.tc[cfg.tid] || now();
      save();
    }
    sess = {
      titulo: cfg.titulo, modo: cfg.modo, tid: cfg.tid || null, fila: ids.slice(), total: ids.length,
      ok: {}, need: {}, redo: {}, vistos: {}, prim: 0, erros: [], log: [], semFb: !!cfg.semFb, umaVez: !!cfg.umaVez,
      depois: cfg.depois || null, ini: now(), cur: null, desde: 0, rodada: 1, rodErr: [], rodOk: 0, fimRodada: false, acabou: false
    };
    saveSess();
    ir("#/sessao");
  }
  function ir(h) {
    if (location.hash === h) render(true);
    else location.hash = h;
  }

  function diag() {
    const ids = [];
    topicos.forEach(t => {
      const cand = shuffle(itensDe(t.id).filter(id => I[id].t === "mc"));
      if (cand.length) ids.push(cand[0]);
    });
    iniciar({ modo: "diag", titulo: "Diagnóstico", umaVez: true, ids: intercalar(ids), depois: { label: "Ver meu plano", hash: "#/" } });
  }
  function aquecimento(tid) {
    const out = [];
    shuffle(questoesDe(tid)).forEach(q => {
      if (out.length >= 2) return;
      const id = itensDaQ(q.id).find(x => (I[x].t === "mc" || I[x].t === "vf") && !visto(x));
      if (id) out.push(id);
    });
    return out;
  }
  function estudar(tid) {
    const t = T[tid];
    if (!t) return;
    const forte = forteNoDiag(tid), acel = acelerado();
    if (!topicoComecado(tid) && !forte && !acel) {
      const pre = aquecimento(tid);
      if (pre.length) return iniciar({ modo: "pre", tid, titulo: "Aquecimento · " + t.titulo, umaVez: true, ids: pre, depois: { label: "Ir para a micro-aula", hash: "#/aula/" + tid } });
    }
    if (!S.aula[tid] && !forte && !acel) return ir("#/aula/" + tid);
    treinar(tid);
  }
  function treinar(tid) {
    const ids = itensDe(tid);
    let alvo = ids.filter(id => lvl(id) < 2);
    if (alvo.length < 5) alvo = ids;
    iniciar({ modo: "topico", tid, titulo: "Treino · " + T[tid].titulo, ids: ordenar(alvo), depois: { label: "Escrever as discursivas deste tópico", hash: "#/disc/" + tid } });
  }
  function revisar() {
    iniciar({ modo: "rev", titulo: "Revisão espaçada", ids: intercalar(vencidos().slice(0, 20)) });
  }
  function refazerErros() {
    iniciar({ modo: "erros", titulo: "Caderno de erros", ids: pendentes().slice(0, 25) });
  }
  function misto() {
    const vistos = topicos.filter(t => topicoComecado(t.id)).map(t => t.id);
    const pool = vistos.length && !emergencia() ? vistos : topicos.map(t => t.id);
    let ids = [];
    pool.forEach(tid => {
      const cand = shuffle(itensDe(tid)).sort((a, b) => lvl(a) - lvl(b));
      ids = ids.concat(cand.slice(0, Math.max(2, Math.ceil(24 / pool.length))));
    });
    S.misto = (S.misto || 0) + 1;
    save();
    iniciar({ modo: "misto", titulo: emergencia() ? "Treino de emergência · todos os tópicos" : "Treino intercalado", ids: intercalar(ids).slice(0, 24) });
  }
  function simObj() {
    let ids = [];
    topicos.forEach(t => {
      const cand = shuffle(itensDe(t.id)).sort((a, b) => Math.min(lvl(a), 2) - Math.min(lvl(b), 2));
      ids = ids.concat(cand.slice(0, 2));
    });
    iniciar({ modo: "sim", titulo: "Simulado objetivo", ids: intercalar(ids), semFb: true });
  }
  function passadaFinal() {
    const ids = itens.map(i => i.id).filter(id => lvl(id) < 3 || (st(id) && st(id).e)).sort((a, b) => lvl(a) - lvl(b) || ((st(b) || {}).e || 0) - ((st(a) || {}).e || 0));
    const sel = ids.length ? ids : itens.map(i => i.id);
    const porT = {};
    const out = [];
    sel.forEach(id => {
      const t = I[id].topico;
      porT[t] = (porT[t] || 0) + 1;
      if (porT[t] <= 4) out.push(id);
    });
    S.fin = (S.fin || 0) + 1;
    S.finT = now();
    save();
    iniciar({ modo: "final", titulo: "Passada final", ids: intercalar(out) });
  }

  function passos() {
    const p = [];
    p.push({ nome: "Diagnóstico rápido", meta: "12 perguntas, uma por tópico · ~6 min", feito: !!S.diag, run: diag });
    topicos.forEach((t, k) => {
      const ids = itensDe(t.id);
      p.push({ nome: k + 1 + ". " + t.titulo, meta: Math.round(100 * mastery(ids)) + "% dominado · " + ids.length + " exercícios" + (forteNoDiag(t.id) ? " · foi bem no diagnóstico" : ""), feito: topicoFeito(t.id), run: () => estudar(t.id), tid: t.id });
    });
    p.push({ nome: "Treino intercalado (2ª passada)", meta: "tópicos misturados, como na prova", feito: (S.misto || 0) > 0, run: misto });
    p.push({ nome: "Caderno de erros", meta: plural(pendentes().length, "erro em aberto", "erros em aberto"), feito: itens.some(i => visto(i.id)) && !pendentes().length && topicos.every(t => topicoFeito(t.id)), run: () => ir("#/erros") });
    p.push({ nome: "Simulado", meta: "objetivo + discursivo, sem feedback até o fim", feito: !!S.sim || !!S.simd, run: () => ir("#/simulado") });
    p.push({ nome: "Última hora: passada final e revisão de 2 minutos", meta: "nada de conteúdo novo nos últimos 20 min", feito: !!S.fin, run: () => ir("#/final") });
    return p;
  }

  function proximo() {
    if (sess && !sess.acabou && (sess.fila.length || sess.cur)) {
      return { titulo: "Continuar: " + sess.titulo, porque: "Você parou no meio de uma sessão. Faltam " + plural(sess.fila.length, "item", "itens") + ".", label: "Continuar sessão", run: () => ir("#/sessao") };
    }
    if (!S.diag) {
      return { titulo: "Diagnóstico rápido (6 min)", porque: "Uma pergunta de cada tópico para saber de onde você parte. Pode errar: tentar antes de estudar faz a explicação grudar mais, e o app usa o resultado para pular o que você já sabe.", label: "Começar diagnóstico", run: diag };
    }
    const L = minutosRestantes();
    if (L !== null && L > 0 && L <= 25) {
      return { titulo: "Reta final: revisão de 2 minutos", porque: "Faltam " + fmtMin(L) + ". Agora nada de conteúdo novo: leia as frases-chave e respire.", label: "Abrir revisão final", run: () => ir("#/final") };
    }
    if (L !== null && L > 0 && L <= 75) {
      if (!(S.finT && now() - S.finT < 75 * MIN)) return { titulo: "Última hora: passada final", porque: "Faltam " + fmtMin(L) + ". Uma passada ampla por todos os tópicos rende mais agora do que aprofundar um só.", label: "Começar passada final", run: passadaFinal };
      if (pendentes().length) return { titulo: "Caderno de erros", porque: "Passada final feita. Use o tempo que sobra nos seus erros em aberto e depois leia a revisão de 2 minutos.", label: "Refazer meus erros", run: refazerErros };
      return { titulo: "Revisão de 2 minutos", porque: "Passada final feita. Leia as frases-chave e chegue descansado.", label: "Abrir revisão final", run: () => ir("#/final") };
    }
    const v = vencidos();
    if (v.length >= 12) {
      return { titulo: "Revisão espaçada · " + plural(v.length, "item", "itens"), porque: "Itens que você acertou há um tempo chegaram no ponto de revisão. Lembrar de novo depois de um intervalo é o que segura até a prova.", label: "Revisar agora", run: revisar };
    }
    const pend = pendentes();
    if (pend.length >= 15) {
      return { titulo: "Caderno de erros · " + pend.length + " em aberto", porque: "Seus erros acumularam. Refazer os próprios erros é o treino que mais rende por minuto.", label: "Refazer meus erros", run: refazerErros };
    }
    if (emergencia()) {
      return { titulo: "Modo emergência: treino de todos os tópicos", porque: "O tempo não dá para ver cada tópico com calma. Um treino misto cobre tudo com explicação a cada erro; a aula fica no botão de dica.", label: "Treino de emergência", run: misto };
    }
    const t = topicos.find(x => !topicoFeito(x.id));
    if (t) {
      const forte = forteNoDiag(t.id);
      const comecado = topicoComecado(t.id);
      const porque = forte
        ? "Você acertou este tópico no diagnóstico. Vá direto ao treino; a micro-aula fica no botão de dica."
        : acelerado()
          ? "Ritmo acelerado: direto ao treino, com explicação a cada erro. A micro-aula fica no botão de dica."
          : comecado
            ? "Continue de onde parou: o tópico termina quando você acertar pelo menos 90% dos exercícios."
            : "Duas perguntas de aquecimento, micro-aula de 3 minutos e treino até acertar tudo. Os erros voltam até você acertar duas vezes seguidas.";
      return { titulo: t.titulo, porque, label: comecado ? "Continuar tópico" : "Estudar este tópico", run: () => estudar(t.id) };
    }
    if (!S.misto) return { titulo: "Treino intercalado (2ª passada)", porque: "Todos os tópicos vistos. Misturar os assuntos treina o que a prova exige: reconhecer qual conceito cada pergunta pede.", label: "Treino intercalado", run: misto };
    if (pend.length) return { titulo: "Caderno de erros · " + pend.length + " em aberto", porque: "Cada erro só sai do caderno depois de duas respostas certas seguidas.", label: "Refazer meus erros", run: refazerErros };
    if (!S.sim && !S.simd) return { titulo: "Simulado", porque: "Hora de testar como na prova: tópicos misturados, sem feedback até o fim, e uma parte escrita.", label: "Abrir simulado", run: () => ir("#/simulado") };
    if (v.length) return { titulo: "Revisão espaçada · " + plural(v.length, "item", "itens"), porque: "Revisar com intervalo mantém o que você já aprendeu.", label: "Revisar agora", run: revisar };
    const qd = questoes.find(q => !S.qd[q.id] || S.qd[q.id].s < 0.8);
    if (qd) return { titulo: "Discursivas: " + qd.lista + " · Q" + qd.num, porque: "Escrever a resposta e corrigir com a resposta-modelo prepara para a parte escrita da prova.", label: "Escrever resposta", run: () => ir("#/q/" + qd.id + "/" + qd.topico) };
    return { titulo: "Treino intercalado", porque: "Tudo em dia. Mais uma rodada mista mantém tudo fresco.", label: "Treino intercalado", run: misto };
  }

  function pacingHTML() {
    const r = ritmo();
    if (!r) return `<p class="small muted">Informe o horário da prova: o app calcula o ritmo e avisa a hora da passada final.</p>`;
    if (r.L <= 0) return `<div class="pace bad">Hora da prova. Boa prova!</div>`;
    if (r.L <= 25) return `<div class="pace warn">Faltam ${fmtMin(r.L)}. Nada de conteúdo novo: leia a revisão de 2 minutos e respire.</div>`;
    if (r.L <= 75) return `<div class="pace warn">Faltam ${fmtMin(r.L)}. Última hora: passada final ampla por todos os tópicos, depois as frases-chave.</div>`;
    if (!r.rest) return `<div class="pace ok">Faltam ${fmtMin(r.L)}. Todos os tópicos vistos: use o tempo em erros, simulado e revisão espaçada.</div>`;
    const por = Math.floor(r.por);
    if (r.por >= 25) return `<div class="pace ok">Faltam ${fmtMin(r.L)} e ${plural(r.rest, "tópico", "tópicos")}: ~${por} min por tópico, guardando 1h para simulado e passada final.</div>`;
    if (r.por >= 10) return `<div class="pace warn">Faltam ${fmtMin(r.L)} e ${plural(r.rest, "tópico", "tópicos")}: ~${por} min por tópico. Ritmo acelerado ligado: sem aquecimento, direto ao treino (aula no botão de dica).</div>`;
    return `<div class="pace bad">Faltam ${fmtMin(r.L)} para ${plural(r.rest, "tópico", "tópicos")}. Modo emergência: treino misto de tudo, com explicação a cada erro.</div>`;
  }

  function viewHome() {
    const nx = proximo();
    const todos = itens.map(i => i.id);
    const dom = Math.round(100 * mastery(todos));
    const nDom = todos.filter(id => lvl(id) >= 3).length;
    const cal = S.cal;
    const nCert = cal.cc + cal.ce;
    const calTxt = nCert >= 5 ? pct(cal.cc, nCert) + "%" : "—";
    const pend = pendentes().length;
    const ps = passos();
    const curIdx = ps.findIndex(x => !x.feito);
    const novo = !itens.some(i => visto(i.id));
    app.innerHTML = `
      <section class="hero">
        <div>
          <div class="eyebrow">Redes de Computadores · Prof. Paulo César de Carvalho Dias</div>
          <h1>Prova hoje. Erre aqui, não na prova.</h1>
          <p class="muted">As ${questoes.length} questões das 3 listas viraram ${itens.length} exercícios com explicação de cada erro, micro-aulas e respostas-modelo. Siga o próximo passo: o app decide a ordem, repete o que você erra e avisa quando revisar.</p>
          <div class="exam-set"><label for="hora">A prova é às</label><input type="time" id="hora" value="${esc(S.prova)}"><button class="btn" data-a="salvarHora" type="button">Salvar</button></div>
          <div style="margin-top:10px">${pacingHTML()}</div>
        </div>
        <div class="card next">
          <div class="eyebrow">Próximo passo</div>
          <h2>${esc(nx.titulo)}</h2>
          <p class="why">${esc(nx.porque)}</p>
          <button class="btn primary big" data-a="proximo" type="button">${esc(nx.label)}</button>
        </div>
      </section>
      <div class="stats" style="margin:16px 0">
        <div class="stat"><b>${dom}%</b><span>domínio geral</span></div>
        <div class="stat"><b>${nDom}/${todos.length}</b><span>exercícios dominados</span></div>
        <div class="stat"><b>${pend}</b><span>erros em aberto</span></div>
        <div class="stat"><b>${calTxt}</b><span>acerto quando diz "certeza"</span></div>
      </div>
      ${novo ? `<div class="card flat"><h3>Como funciona</h3><ol class="revlist">
        <li><b>Diagnóstico</b>: uma pergunta por tópico para saber de onde você parte.</li>
        <li><b>Cada tópico</b>: 2 perguntas de aquecimento, micro-aula curta e treino. Todo erro mostra o porquê e volta alguns exercícios depois, até você acertar duas vezes seguidas.</li>
        <li><b>Antes de responder, diga se tem certeza.</b> Erro com certeza recebe destaque; acerto no chute não conta como aprendido.</li>
        <li><b>Revisões espaçadas</b> aparecem sozinhas quando um item está no ponto de ser revisado (30 min, 1h30 e 3h depois do acerto).</li>
        <li><b>Discursivas</b>: escreva a resposta da lista, compare com a resposta-modelo e marque o que você cobriu.</li>
        <li><b>Fim do dia</b>: treino intercalado, caderno de erros, simulado e passada final.</li>
      </ol><p class="small muted">Use o botão <b>Foco</b> no topo: 25 min estudando, 5 de pausa. O progresso fica salvo neste navegador.</p></div>` : ""}
      <div class="card">
        <div class="row between"><h2 style="margin:0">Plano do dia</h2><span class="small muted">${ps.filter(x => x.feito).length}/${ps.length} etapas</span></div>
        <ol class="plan" style="margin-top:8px">
          ${ps.map((x, i) => `<li class="${x.feito ? "done" : i === curIdx ? "cur" : ""}">
            <span class="dot">${x.feito ? "✓" : i + 1}</span>
            <div><div>${esc(x.nome)}</div><div class="meta">${esc(x.meta)}</div>${x.tid ? `<div style="margin-top:6px">${barHTML(itensDe(x.tid), true)}</div>` : ""}</div>
            <button class="btn ghost" data-a="passo" data-i="${i}" type="button">${x.feito ? "Rever" : "Abrir"}</button>
          </li>`).join("")}
        </ol>
        <div style="margin-top:10px">${legendHTML(dist(todos))}</div>
      </div>
      <div class="card flat">
        <h3>Pausas contam</h3>
        <p class="small muted">A cada ~2h, faça 15 min sem tela (andar ajuda a memória). Um cochilo de 10–20 min é opcional, desde que termine pelo menos 1h antes da prova. Virar a noite prejudica mais do que ajuda.</p>
      </div>
      <p class="row small muted">Tempo estudado aqui: ${fmtMin(S.ativo / 60)} · <button class="btn ghost" data-a="zerar" type="button">Zerar meu progresso</button></p>`;
  }

  function viewTopicos() {
    app.innerHTML = `<h1>Tópicos</h1><p class="muted">${topicos.length} tópicos, na ordem das listas. Cada um tem micro-aula, treino e as questões da lista correspondentes.</p>
      <div class="grid">${topicos.map((t, k) => {
        const ids = itensDe(t.id);
        const qs = questoesDe(t.id);
        const feitas = qs.filter(q => S.qd[q.id]).length;
        return `<a class="card tcard" href="#/t/${t.id}">
          <span class="tnum">TÓPICO ${k + 1} · ${esc(t.lista)}</span>
          <h3>${esc(t.titulo)}</h3>
          <span class="small muted">${esc(t.resumo)}</span>
          ${barHTML(ids)}
          <div class="row"><span>${Math.round(100 * mastery(ids))}% dominado</span><span>${S.aula[t.id] ? "aula lida" : "aula não lida"}</span><span>discursivas ${feitas}/${qs.length}</span></div>
        </a>`;
      }).join("")}</div>`;
  }

  function qlistHTML(qs) {
    return `<ul class="qlist">${qs.map(q => {
      const r = S.qd[q.id];
      const chip = !r ? `<span class="chip">não escrita</span>` : r.s >= 0.8 ? `<span class="chip ok">ok ${Math.round(r.s * 100)}%</span>` : `<span class="chip warn">rever ${Math.round(r.s * 100)}%</span>`;
      return `<li><a href="#/q/${q.id}"><span class="qn">${esc(q.lista)} · Q${q.num}</span><span class="qt">${esc(String(q.enunciado).replace(/\s*\n\s*/g, " "))}</span><span class="qs">${chip}${barHTML(itensDaQ(q.id), true)}</span></a></li>`;
    }).join("")}</ul>`;
  }

  function viewTopico(tid) {
    const t = T[tid];
    if (!t) return viewNada();
    const ids = itensDe(tid);
    const qs = questoesDe(tid);
    const d = dist(ids);
    const k = topicos.indexOf(t);
    const comecado = topicoComecado(tid);
    app.innerHTML = `
      <div class="eyebrow">Tópico ${k + 1} de ${topicos.length} · ${esc((LISTAS[t.lista] || {}).nome || t.lista)}</div>
      <h1>${esc(t.titulo)}</h1>
      <p class="muted">${esc(t.resumo)}</p>
      <div class="card">
        <div class="row between"><b>${Math.round(100 * mastery(ids))}% dominado</b><span class="small muted">${ids.length} exercícios · ${qs.length} questões da lista</span></div>
        <div style="margin:10px 0">${barHTML(ids)}</div>
        ${legendHTML(d)}
        <div class="actions">
          <button class="btn primary" data-a="estudar" data-t="${tid}" type="button">${comecado ? "Treinar" : "Começar: aquecimento → aula → treino"}</button>
          <a class="btn" href="#/aula/${tid}">Micro-aula (${(t.aula || []).length} cartões)</a>
          <a class="btn" href="#/disc/${tid}">Discursivas</a>
        </div>
      </div>
      <div class="card"><h2>O que não pode esquecer</h2><ul class="revlist">${(t.revisao || []).map(r => `<li>${r}</li>`).join("")}</ul></div>
      <div class="card"><h2>Questões da lista</h2>${qlistHTML(qs)}</div>`;
  }

  const aulaIdx = {};
  function viewAula(tid) {
    const t = T[tid];
    if (!t || !(t.aula || []).length) return viewNada();
    const cards = t.aula;
    const i = Math.max(0, Math.min(aulaIdx[tid] || 0, cards.length - 1));
    const c = cards[i];
    app.innerHTML = `
      <div class="session-title"><a href="#/t/${tid}">${esc(t.titulo)}</a><span>· Micro-aula</span></div>
      <div class="session-head"><div class="bar"><i style="width:${pct(i + 1, cards.length)}%"></i></div><span class="small muted">${i + 1}/${cards.length}</span></div>
      <article class="card lesson"><h2 class="ltitle">${esc(c.titulo)}</h2><div class="lesson-body rich">${c.html}</div></article>
      <div class="actions">
        ${i > 0 ? `<button class="btn" data-a="aulaPrev" data-t="${tid}" type="button">← Anterior</button>` : ""}
        <span class="spacer"></span>
        ${i < cards.length - 1 ? `<button class="btn primary" data-a="aulaNext" data-t="${tid}" type="button">Próximo →</button>` : `<button class="btn primary" data-a="aulaFim" data-t="${tid}" type="button">Treinar agora</button>`}
      </div>
      <p class="small muted" style="margin-top:14px">Leia rápido: a aula é curta de propósito. Reler dá a sensação de que sabe; o que fixa é tentar lembrar no treino.</p>`;
  }

  function apresentar() {
    const id = sess.fila[0];
    const it = I[id];
    const c = { id, fase: "resp", sel: null, hint: false, jaErrou: !!(st(id) && st(id).e) };
    if (it.t === "mc") c.ord = shuffle(it.op.map((_, i) => i));
    if (it.t === "assoc") {
      c.dir = shuffle(it.pares.map(p => p[1]));
      c.ans = it.pares.map(() => "");
    }
    if (it.t === "ordem") {
      let pool = shuffle(it.seq.map((_, i) => i));
      for (let k = 0; k < 5 && pool.every((v, i) => v === i); k++) pool = shuffle(pool);
      c.pool = pool;
      c.ans = [];
    }
    if (it.t === "lacuna") c.txt = "";
    return c;
  }
  function pronto(c) {
    const it = I[c.id];
    if (it.t === "mc" || it.t === "vf") return c.sel !== null && c.sel !== undefined;
    if (it.t === "lacuna") return !!String(c.txt || "").trim();
    if (it.t === "assoc") return c.ans.every(Boolean);
    if (it.t === "ordem") return c.ans.length === it.seq.length;
    return false;
  }

  function itemHTML(c) {
    const it = I[c.id], q = Q[it.qid], fb = c.fase === "fb";
    const img = it.img || (q.img && /figura|gr[aá]fico/i.test(it.q) ? q.img : "");
    let txt = rich(it.q);
    if (it.t === "lacuna") txt = txt.replace(/_{3,}/g, '<span class="blank"></span>');
    let body = "";
    if (it.t === "mc") {
      body = `<div class="opts" role="group" aria-label="Alternativas">${c.ord.map((oi, k) => {
        let cls = "opt";
        if (fb) { if (oi === it.c) cls += " right"; else if (oi === c.sel) cls += " wrong"; }
        else if (oi === c.sel) cls += " sel";
        const ex = fb && it.exp && it.exp[oi] ? `<span class="oexp">${rich(it.exp[oi])}</span>` : "";
        return `<button class="${cls}" data-a="sel" data-v="${oi}" type="button" ${fb ? "disabled" : ""} aria-pressed="${oi === c.sel}"><span class="k">${k + 1}</span><span>${rich(it.op[oi])}${ex}</span></button>`;
      }).join("")}</div>`;
    } else if (it.t === "vf") {
      body = `<div class="opts vf" role="group" aria-label="Verdadeiro ou falso">${[true, false].map((v, k) => {
        let cls = "opt";
        if (fb) { if (v === it.c) cls += " right"; else if (v === c.sel) cls += " wrong"; }
        else if (v === c.sel) cls += " sel";
        return `<button class="${cls}" data-a="sel" data-v="${v ? 1 : 0}" type="button" ${fb ? "disabled" : ""} aria-pressed="${v === c.sel}"><span class="k">${k + 1}</span><span>${v ? "Verdadeiro" : "Falso"} <span class="kbd">${k + 1}</span></span></button>`;
      }).join("")}</div>`;
    } else if (it.t === "lacuna") {
      body = `<input class="answer-in${fb ? (c.certo ? " right" : " wrong") : ""}" id="lac" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Digite a resposta e aperte Enter" aria-label="Sua resposta" value="${esc(c.txt)}" ${fb ? "readonly" : ""}>`;
    } else if (it.t === "assoc") {
      body = `<div class="assoc">${it.pares.map((p, i) => {
        let cls = "assoc-row";
        if (fb) cls += c.marks[i] ? " right" : " wrong";
        const opts = c.dir.map((d, k) => `<option value="${k}" ${c.ans[i] === d ? "selected" : ""}>${esc(plain(d))}</option>`).join("");
        return `<div class="${cls}"><span>${rich(p[0])}</span><select data-i="${i}" aria-label="Associar: ${esc(plain(p[0]))}" ${fb ? "disabled" : ""}><option value="">Escolha…</option>${opts}</select>${fb && !c.marks[i] ? `<div class="fix">Correto: ${rich(p[1])}</div>` : ""}</div>`;
      }).join("")}</div>`;
    } else if (it.t === "ordem") {
      const area = c.ans.map((oi, k) => `<button class="ochip${fb ? (c.marks[k] ? " right" : " wrong") : ""}" data-a="ordRem" data-v="${oi}" type="button" ${fb ? "disabled" : ""}><span class="n">${k + 1}.</span><span>${rich(it.seq[oi])}</span></button>`).join("");
      const pool = fb ? "" : `<div class="order-pool">${c.pool.filter(oi => c.ans.indexOf(oi) < 0).map(oi => `<button class="ochip" data-a="ordAdd" data-v="${oi}" type="button">${rich(it.seq[oi])}</button>`).join("")}</div>`;
      body = `<div class="order-area" id="oa">${area}</div>${pool}`;
    }
    const head = `<div class="qtype"><span class="chip info">${TIPO[it.t]}</span><a class="chip" href="#/q/${q.id}" title="Abrir a questão da lista">${esc(q.lista)} · Q${q.num}</a>${c.jaErrou && !fb ? `<span class="chip bad">você já errou este</span>` : ""}</div>`;
    let acoes = "";
    if (!fb) {
      const ok = pronto(c);
      acoes = `<div class="confbox"><div class="eyebrow">Responder · quanta certeza você tem?</div>
        <div class="actions" style="margin-top:0">
          <button class="btn primary" data-a="resp" data-conf="2" type="button" ${ok ? "" : "disabled"}>Tenho certeza <span class="kbd">Enter</span></button>
          <button class="btn" data-a="resp" data-conf="1" type="button" ${ok ? "" : "disabled"}>Acho que sim</button>
          <button class="btn" data-a="resp" data-conf="0" type="button" ${ok ? "" : "disabled"}>Chutei</button>
          <span class="spacer"></span>
          ${sess.semFb ? "" : `<button class="hint-link" data-a="dica" type="button">Ver a aula (dica)</button>`}
          <button class="btn ghost" data-a="naosei" type="button">Não sei</button>
        </div></div>`;
    }
    return `<article class="card qcard">${head}<div class="qtext">${txt}</div>${img ? `<img class="qimg" src="${esc(img)}" alt="Figura da questão">` : ""}${body}${acoes}${fb ? fbHTML(c) : ""}</article>`;
  }

  function fbHTML(c) {
    const it = I[c.id], q = Q[it.qid];
    let cls, titulo, msg = "";
    if (c.certo && c.conf === 2 && !c.hint) {
      cls = "ok";
      titulo = c.jaErrou ? "Certo. Agora foi." : "Certo";
    } else if (c.certo && c.conf === 0) {
      cls = "warn";
      titulo = "Acertou no chute";
      msg = "Acerto no chute não conta como aprendido. Leia o porquê: o item volta em seguida.";
    } else if (c.certo) {
      cls = "warn";
      titulo = c.hint ? "Certo, com ajuda da aula" : "Certo, mas sem certeza";
      msg = "Vai voltar daqui a pouco para firmar.";
    } else if (c.naoSei) {
      cls = "bad";
      titulo = "Tudo bem não saber";
      msg = "Tentar antes de saber já prepara a memória para a explicação. Leia abaixo; o item volta em alguns exercícios.";
    } else if (c.conf === 2) {
      cls = "bad";
      titulo = "Errado, e você tinha certeza";
      msg = "Atenção neste: erro cometido com certeza, quando corrigido, é dos que mais se fixam, mas tende a voltar. Ele vai reaparecer mais cedo e mais vezes.";
    } else {
      cls = "bad";
      titulo = "Errado";
      msg = "O item volta daqui a alguns exercícios.";
    }
    if (sess.umaVez) msg = msg.replace(/O item volta[^.]*\.|o item volta[^.]*\.|Ele vai reaparecer[^.]*\.|Vai voltar[^.]*\./, "Ele volta no treino do tópico.");
    let corpo = "";
    if (it.t === "mc") corpo = c.certo ? "" : `<p class="line"><b>Correta:</b> ${rich(it.op[it.c])}</p>`;
    if (it.t === "vf") corpo = `<p class="line"><b>${it.c ? "Verdadeiro" : "Falso"}.</b> ${rich(it.exp)}</p>`;
    if (it.t === "lacuna") {
      corpo = `<p class="line"><b>Resposta:</b> ${esc(it.c[0])}${it.c.length > 1 ? ` <span class="small muted">(também vale: ${it.c.slice(1).map(esc).join(", ")})</span>` : ""}</p>${c.typo ? `<p class="line small">Aceito com erro de digitação. Grafia certa: <b>${esc(c.typo)}</b>.</p>` : ""}<p class="line">${rich(it.exp)}</p>`;
    }
    if (it.t === "assoc") corpo = (c.certo ? "" : `<ul>${it.pares.map(p => `<li>${rich(p[0])} → <b>${rich(p[1])}</b></li>`).join("")}</ul>`) + `<p class="line">${rich(it.exp)}</p>`;
    if (it.t === "ordem") corpo = (c.certo ? "" : `<p class="line"><b>Ordem certa:</b></p><ol>${it.seq.map(s => `<li>${rich(s)}</li>`).join("")}</ol>`) + `<p class="line">${rich(it.exp)}</p>`;
    const retype = c.retype ? `<div class="retype"><label class="small" for="retype"><b>Digite a resposta certa para fixar:</b></label><input class="answer-in" id="retype" autocomplete="off" autocapitalize="off" spellcheck="false"></div>` : "";
    const nota = !c.certo ? `<details><summary>Anotar o que eu confundi (vai para o caderno de erros)</summary><input class="note-in" id="nota" maxlength="160" placeholder="Ex.: confundi hub com switch" value="${esc((st(c.id) || {}).nota || "")}"></details>` : "";
    const mac = q.macete ? `<div class="mac"><b>Para lembrar:</b> ${rich(q.macete)}</div>` : "";
    const lista = `<details><summary>Ver a questão ${esc(q.lista)} · Q${q.num} da lista e a resposta-modelo</summary><p class="enun" style="margin-top:8px">${esc(q.enunciado)}</p><div class="model rich">${q.resposta}</div></details>`;
    return `<div class="fb ${cls}" id="fb" tabindex="-1" role="status"><h3>${titulo}</h3>${msg ? `<p class="line">${msg}</p>` : ""}${corpo}${mac}${retype}${nota}${lista}</div>
      <div class="actions"><button class="btn primary" data-a="cont" type="button">Continuar <span class="kbd">Enter</span></button></div>`;
  }

  function responder(conf, naoSei) {
    const c = sess && sess.cur;
    if (!c || c.fase !== "resp") return;
    const it = I[c.id];
    if (!naoSei && !pronto(c)) return;
    let certo = false, resp = "";
    if (naoSei) resp = "Não sei";
    else if (it.t === "mc") { certo = c.sel === it.c; resp = it.op[c.sel]; }
    else if (it.t === "vf") { certo = c.sel === it.c; resp = c.sel ? "Verdadeiro" : "Falso"; }
    else if (it.t === "lacuna") { const r = confere(c.txt, it.c); certo = r.ok; c.typo = r.typo || ""; resp = c.txt; }
    else if (it.t === "assoc") { c.marks = it.pares.map((p, i) => c.ans[i] === p[1]); certo = c.marks.every(Boolean); resp = it.pares.map((p, i) => plain(p[0]) + " → " + plain(c.ans[i] || "—")).join("; "); }
    else if (it.t === "ordem") { c.marks = c.ans.map((v, i) => v === i); certo = c.marks.every(Boolean); resp = c.ans.map(i => plain(it.seq[i])).join(" → "); }
    if (naoSei) conf = 0;
    c.certo = certo;
    c.conf = conf;
    c.naoSei = !!naoSei;
    c.retype = it.t === "lacuna" && !certo;
    registrar(c.id, certo, conf, c.hint, resp, naoSei);
    filaApos(c.id, certo, conf, c.hint, resp, naoSei);
    if (sess.semFb) {
      sess.cur = null;
      sess.desde++;
      saveSess();
      render(true);
      return;
    }
    c.fase = "fb";
    saveSess();
    render(false);
    const fb = $("#fb");
    if (fb) fb.scrollIntoView({ block: "nearest", behavior: "smooth" });
    const rt = $("#retype");
    if (rt) rt.focus({ preventScroll: true });
  }

  function filaApos(id, certo, conf, hint, resp, naoSei) {
    const f = sess.fila;
    f.shift();
    const ins = k => f.splice(Math.min(k, f.length), 0, id);
    const firme = certo && conf === 2 && !hint;
    sess.log.push({ id, r: !certo ? "e" : firme ? "c" : conf === 0 ? "x" : "d" });
    if (!sess.vistos[id]) {
      sess.vistos[id] = 1;
      if (firme) sess.prim++;
    }
    if (sess.semFb || sess.umaVez) {
      if (certo) sess.ok[id] = 1;
      else sess.erros.push({ id, resp, conf: conf === 2 && !naoSei });
      return;
    }
    if (!certo) {
      const confErr = conf === 2 && !naoSei;
      sess.need[id] = confErr ? 3 : 2;
      ins(confErr ? 2 : 3);
      sess.erros.push({ id, resp, conf: conf === 2 && !naoSei });
      sess.rodErr.push(id);
      return;
    }
    sess.rodOk++;
    if (conf === 0) {
      const k = "x" + id;
      sess.redo[k] = (sess.redo[k] || 0) + 1;
      if (sess.redo[k] >= 2) sess.ok[id] = 1;
      else ins(3);
      return;
    }
    let need = (sess.need[id] || 1) - 1;
    if (need <= 0 && !firme && !sess.redo[id]) {
      sess.redo[id] = 1;
      need = 1;
    }
    sess.need[id] = need;
    if (need > 0) ins(firme ? 7 : 5);
    else sess.ok[id] = 1;
  }

  function continuar() {
    const c = sess && sess.cur;
    if (!c || c.fase !== "fb") return;
    if (c.retype) {
      const el = $("#retype");
      if (!el || !confere(el.value, I[c.id].c).ok) {
        toast("Digite a resposta certa (está logo acima) para continuar.");
        if (el) el.focus();
        return;
      }
    }
    const n = $("#nota");
    if (n && n.value.trim() !== ((st(c.id) || {}).nota || "")) {
      mi(c.id).nota = n.value.trim();
      save();
    }
    sess.cur = null;
    sess.desde++;
    if (sess.desde >= RODADA && sess.fila.length && !sess.umaVez) sess.fimRodada = true;
    saveSess();
    render(true);
  }

  function viewSessao() {
    if (!sess) return ir("#/");
    if (sess.fimRodada) return viewRodada();
    if (!sess.cur) {
      if (!sess.fila.length) return viewFimSessao();
      sess.cur = apresentar();
      saveSess();
    }
    const c = sess.cur, it = I[c.id], t = T[it.topico];
    const feitos = Object.keys(sess.semFb || sess.umaVez ? sess.vistos : sess.ok).length;
    app.innerHTML = `
      <div class="session-title"><b>${esc(sess.titulo)}</b>${sess.tid ? "" : `<span class="chip">${esc(t.titulo)}</span>`}${sess.semFb ? `<span class="chip timer" id="simTimer">${mmss(now() - sess.ini)}</span>` : ""}</div>
      <div class="session-head"><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${sess.total}" aria-valuenow="${feitos}"><i style="width:${pct(feitos, sess.total)}%"></i></div><span class="small muted">${feitos}/${sess.total}</span><button class="btn ghost" data-a="sair" type="button">Encerrar</button></div>
      ${itemHTML(c)}
      ${sess.semFb ? `<p class="small muted">Simulado: sem correção até o fim. Responda como na prova.</p>` : sess.log.length === 0 ? `<p class="small muted">Diga sua confiança antes de ver a resposta. Isso mostra o que você sabe de verdade e separa acerto de chute.</p>` : ""}`;
    if (c.fase === "resp" && it.t === "lacuna") {
      const el = $("#lac");
      if (el) el.focus({ preventScroll: true });
    }
  }

  function viewRodada() {
    const errs = Array.from(new Set(sess.rodErr));
    app.innerHTML = `
      <article class="card round">
        <div class="eyebrow">Rodada ${sess.rodada} concluída</div>
        <div class="big">${sess.rodOk}/${sess.desde}</div>
        <p class="muted">respostas certas nesta rodada · faltam ${plural(sess.fila.length, "item", "itens")} na sessão</p>
        ${errs.length ? `<h3 style="margin-top:16px">Erros desta rodada (eles vão voltar)</h3><ul class="errlist">${errs.map(id => `<li><div class="q">${rich(enunItem(I[id]))}</div><div class="a">Certo: ${rich(certaTxt(I[id]))}</div></li>`).join("")}</ul>` : `<p>Nenhum erro nesta rodada.</p>`}
        <div class="actions" style="justify-content:center"><button class="btn primary big" data-a="contRodada" type="button">Próxima rodada <span class="kbd">Enter</span></button><button class="btn ghost" data-a="sair" type="button">Encerrar sessão</button></div>
      </article>`;
  }

  function viewFimSessao() {
    const s = sess;
    if (!s.acabou) {
      s.acabou = true;
      if (s.modo === "diag" && !S.diag) {
        const r = {};
        s.log.forEach(l => { const t = I[l.id].topico; if (!r[t]) r[t] = l.r; });
        S.diag = { t: now(), r };
        save();
      }
      if (s.modo === "sim") {
        const porT = {};
        s.log.forEach(l => {
          const t = I[l.id].topico;
          porT[t] = porT[t] || [0, 0];
          porT[t][1]++;
          if (l.r !== "e") porT[t][0]++;
        });
        S.sim = { t: now(), ok: s.log.filter(l => l.r !== "e").length, total: s.log.length, porT, min: Math.round((now() - s.ini) / MIN) };
        save();
      }
      saveSess();
    }
    const errIds = Array.from(new Set(s.erros.map(e => e.id)));
    const confN = Array.from(new Set(s.erros.filter(e => e.conf).map(e => e.id))).length;
    const unicos = Object.keys(s.vistos).length;
    const minutos = Math.max(1, Math.round((now() - s.ini) / MIN));
    let extra = "";
    if (s.modo === "diag") {
      const r = (S.diag && S.diag.r) || {};
      extra = `<h3>Resultado por tópico</h3><ul class="errlist">${topicos.map(t => {
        const x = r[t.id];
        const chip = x === "c" ? `<span class="chip ok">sabe</span>` : x === "e" ? `<span class="chip bad">errou</span>` : x ? `<span class="chip warn">inseguro</span>` : `<span class="chip">sem pergunta</span>`;
        return `<li class="row between"><span>${esc(t.titulo)}</span>${chip}</li>`;
      }).join("")}</ul><p class="small muted">Tópicos em que você acertou com certeza vão direto ao treino. Os outros começam com aquecimento e micro-aula.</p>`;
    }
    if (s.modo === "sim") {
      extra = `<h3>Por tópico</h3><div class="tablewrap rich"><table><thead><tr><th>Tópico</th><th>Acertos</th></tr></thead><tbody>${topicos.filter(t => S.sim.porT[t.id]).map(t => `<tr><td>${esc(t.titulo)}</td><td>${S.sim.porT[t.id][0]}/${S.sim.porT[t.id][1]}</td></tr>`).join("")}</tbody></table></div>
      <h3>Correção completa</h3><ul class="errlist">${s.log.map(l => {
        const it = I[l.id];
        const e = s.erros.find(x => x.id === l.id);
        return `<li><div class="q">${l.r === "e" ? "✗" : "✓"} ${rich(enunItem(it))}</div>${e ? `<div class="y">Você: ${esc(e.resp)}</div>` : ""}<div class="a">Certo: ${rich(certaTxt(it))}</div><div class="small muted">${rich(expTxt(it))}</div></li>`;
      }).join("")}</ul>`;
    }
    const titulo = s.modo === "sim" ? `Simulado: ${S.sim.ok}/${S.sim.total} (${pct(S.sim.ok, S.sim.total)}%)` : s.modo === "diag" ? "Diagnóstico concluído" : s.encerrada ? "Sessão encerrada" : "Sessão concluída";
    app.innerHTML = `
      <article class="card">
        <div class="eyebrow">${esc(s.titulo)}</div>
        <h1>${titulo}</h1>
        <div class="stats" style="margin:12px 0">
          <div class="stat"><b>${unicos}</b><span>exercícios vistos</span></div>
          <div class="stat"><b>${pct(s.prim, unicos)}%</b><span>certos de primeira, com certeza</span></div>
          <div class="stat"><b>${errIds.length}</b><span>errados nesta sessão</span></div>
          <div class="stat"><b>${minutos} min</b><span>duração</span></div>
        </div>
        ${confN ? `<div class="warnbox">${plural(confN, "erro foi cometido", "erros foram cometidos")} com certeza. São os mais valiosos para revisar: estão no topo do caderno de erros.</div>` : ""}
        ${extra}
        ${errIds.length && s.modo !== "sim" ? `<h3 style="margin-top:16px">O que você errou</h3><ul class="errlist">${errIds.map(id => `<li><div class="q">${rich(enunItem(I[id]))}</div><div class="a">Certo: ${rich(certaTxt(I[id]))}</div><div class="small muted">${rich(expTxt(I[id]))}</div></li>`).join("")}</ul>` : ""}
        <div class="actions">
          ${s.depois ? `<button class="btn primary" data-a="depois" type="button">${esc(s.depois.label)}</button>` : `<button class="btn primary" data-a="fimProximo" type="button">Próximo passo do plano</button>`}
          ${errIds.length ? `<button class="btn" data-a="refazerSess" type="button">Refazer os erros desta sessão (${errIds.length})</button>` : ""}
          ${s.depois ? `<button class="btn ghost" data-a="fimProximo" type="button">Ir para o plano</button>` : ""}
        </div>
      </article>`;
  }

  let disc = null;
  function scoreDisc(q, marks) {
    const n = (q.checklist || []).length;
    const k = marks.filter(Boolean).length;
    return n ? k / n : 0;
  }
  function chavesHTML(q, txt) {
    const grupos = q.chaves || [];
    if (!grupos.length || !String(txt).trim()) return "";
    const t = norm(txt);
    const achou = grupos.map(g => g.some(v => t.indexOf(norm(v)) >= 0));
    const n = achou.filter(Boolean).length;
    return `<div class="eyebrow">Palavras-chave na sua resposta: ${n}/${grupos.length}</div><div class="kw">${grupos.map((g, i) => `<span class="chip ${achou[i] ? "ok" : ""}">${achou[i] ? "✓" : "✗"} ${esc(g[0])}</span>`).join("")}</div><p class="tiny faint">É só uma pista automática. A nota vem da sua autocorreção abaixo.</p>`;
  }
  function viewQuestao(qid, seq) {
    const q = Q[qid];
    if (!q) return viewNada();
    if (!disc || disc.qid !== qid) disc = { qid, fase: "escrever", txt: "", marks: (q.checklist || []).map(() => false), seq: seq || null };
    if (seq) disc.seq = seq;
    const t = T[q.topico];
    const r = S.qd[qid];
    const chip = !r ? "" : r.s >= 0.8 ? `<span class="chip ok">última: ${Math.round(r.s * 100)}%</span>` : `<span class="chip warn">última: ${Math.round(r.s * 100)}%</span>`;
    let h = `<div class="session-title"><a href="#/t/${t.id}">${esc(t.titulo)}</a><span class="chip">${esc(q.lista)} · Questão ${q.num}</span>${chip}</div>
      <article class="card disc"><div class="eyebrow">Questão da lista · discursiva</div><p class="enun">${esc(q.enunciado)}</p>${q.img ? `<img class="qimg" src="${esc(q.img)}" alt="Figura da questão">` : ""}`;
    if (disc.fase === "escrever") {
      h += `<label class="eyebrow" for="txt">Sua resposta</label>
        <textarea id="txt" placeholder="Escreva como na prova: frases curtas, termos técnicos, exemplos. Não sabe? Escreva o que lembrar: tentar antes de ver a resposta ajuda a fixar.">${esc(disc.txt)}</textarea>
        <div class="actions"><button class="btn primary" data-a="corrigir" type="button">Corrigir minha resposta</button><button class="btn" data-a="pensei" type="button">Só pensei: mostrar a resposta</button><span class="spacer"></span><button class="hint-link" data-a="dicaQ" data-t="${t.id}" type="button">Ver a aula do tópico</button></div></article>`;
    } else {
      const sc = scoreDisc(q, disc.marks);
      h += `${disc.txt.trim() ? `<div class="eyebrow">Você escreveu</div><div class="yours">${esc(disc.txt)}</div>${chavesHTML(q, disc.txt)}` : ""}
        <div class="eyebrow">Resposta-modelo</div><div class="model rich">${q.resposta}</div>
        ${q.macete ? `<div class="mac" style="margin-bottom:12px"><b>Para lembrar:</b> ${rich(q.macete)}</div>` : ""}
        <div class="eyebrow">Autocorreção: marque só o que você ${disc.txt.trim() ? "escreveu" : "lembrou"} de verdade</div>
        <p class="small muted">Seja rigoroso. Quem se corrige costuma se dar crédito demais; marque só se a ideia estava lá com clareza.</p>
        <div class="check">${(q.checklist || []).map((c, i) => `<label class="${disc.marks[i] ? "on" : ""}"><input type="checkbox" data-a="mark" data-i="${i}" ${disc.marks[i] ? "checked" : ""}><span>${rich(c)}</span></label>`).join("")}</div>
        <p class="score" id="score">${Math.round(sc * 100)}% dos pontos-chave</p>
        <div class="actions"><button class="btn primary" data-a="salvarDisc" type="button">${disc.seq ? "Salvar e próxima" : "Salvar"}</button><button class="btn" data-a="treinarQ" type="button">Treinar as objetivas desta questão</button><button class="btn ghost" data-a="reescrever" type="button">Escrever de novo</button></div></article>`;
    }
    app.innerHTML = h;
  }
  function proxDisc(tid, exceto) {
    const qs = questoesDe(tid).filter(q => q.id !== exceto);
    return qs.find(q => !S.qd[q.id]) || qs.filter(q => S.qd[q.id].s < 0.8).sort((a, b) => S.qd[a.id].s - S.qd[b.id].s)[0] || null;
  }
  function viewDisc(tid) {
    if (!T[tid]) return viewNada();
    const q = proxDisc(tid, null) || questoesDe(tid).slice().sort((a, b) => (S.qd[a.id] || { s: 0 }).s - (S.qd[b.id] || { s: 0 }).s)[0];
    if (!q) return viewNada();
    disc = null;
    location.replace("#/q/" + q.id + "/" + tid);
  }

  function viewListas() {
    app.innerHTML = `<h1>Listas do professor</h1><p class="muted">As ${questoes.length} questões, na ordem das listas. Toque numa questão para responder por escrito e comparar com a resposta-modelo. A barrinha mostra o domínio dos exercícios objetivos de cada questão.</p>` +
      LISTA_ORD.filter(l => questoes.some(q => q.lista === l)).map(l => `<div class="card"><div class="row between"><h2 style="margin:0">${esc(LISTAS[l].nome)}</h2><a class="small" href="${LISTAS[l].pdf}" target="_blank" rel="noopener">PDF original</a></div>${qlistHTML(questoes.filter(q => q.lista === l))}</div>`).join("");
  }

  function errListHTML(ids) {
    return `<ul class="errlist">${ids.map(id => {
      const it = I[id], s = st(id) || {};
      return `<li><div class="q">${rich(enunItem(it))}</div>${s.w ? `<div class="y">Você respondeu: ${esc(s.w)}</div>` : ""}<div class="a">Certo: ${rich(certaTxt(it))}</div>${s.nota ? `<div class="n">Sua nota: ${esc(s.nota)}</div>` : ""}<details><summary class="small">Por quê</summary><div class="small">${rich(expTxt(it))}</div></details><div class="tiny faint">${esc(T[it.topico].titulo)} · ${esc(Q[it.qid].lista)} Q${Q[it.qid].num} · errou ${s.e}x${s.c ? " · " + s.c + " com certeza" : ""}</div></li>`;
    }).join("")}</ul>`;
  }
  function viewErros() {
    const pend = pendentes();
    const teimosos = pend.filter(id => st(id).e >= 3);
    const resto = pend.filter(id => st(id).e < 3);
    const conf = pend.filter(id => st(id).c > 0).length;
    const corrigidos = itens.filter(i => st(i.id) && st(i.id).e > 0 && !st(i.id).p).length;
    const discRever = questoes.filter(q => S.qd[q.id] && S.qd[q.id].s < 0.8);
    app.innerHTML = `<h1>Caderno de erros</h1><p class="muted">Todo erro vem para cá e só sai depois de duas respostas certas seguidas. Os errados com certeza ficam no topo.</p>
      ${pend.length ? `<div class="card next"><h2>${plural(pend.length, "erro em aberto", "erros em aberto")}</h2><p class="why">${conf ? plural(conf, "deles foi errado", "deles foram errados") + " com certeza: são prioridade. " : ""}${corrigidos ? "Você já corrigiu " + corrigidos + "." : ""}</p><button class="btn primary big" data-a="erros" type="button">Refazer meus erros</button></div>` : `<div class="card empty">${corrigidos ? "Nenhum erro em aberto. Você já corrigiu " + plural(corrigidos, "erro", "erros") + "." : "Ainda não há erros. Eles aparecem aqui conforme você treina."}</div>`}
      ${teimosos.length ? `<div class="card leech"><h2>Teimosos: errou 3 vezes ou mais</h2><p class="small muted">Leia o porquê e a resposta-modelo da questão. Quase sempre é confusão entre dois conceitos parecidos: escreva na nota qual é a diferença.</p>${errListHTML(teimosos)}</div>` : ""}
      ${resto.length ? `<div class="card"><h2>Em aberto</h2>${errListHTML(resto)}</div>` : ""}
      ${discRever.length ? `<div class="card"><h2>Discursivas para reescrever</h2>${qlistHTML(discRever)}</div>` : ""}`;
  }

  let simd = null;
  function novoSimd() {
    const qids = LISTA_ORD.map(l => {
      const qs = shuffle(questoes.filter(q => q.lista === l)).sort((a, b) => (S.qd[a.id] ? S.qd[a.id].s : -1) - (S.qd[b.id] ? S.qd[b.id].s : -1));
      return qs[0];
    }).filter(Boolean).map(q => q.id);
    simd = { qids, txt: {}, marks: {}, fase: "escrever", ini: now() };
    qids.forEach(id => (simd.marks[id] = (Q[id].checklist || []).map(() => false)));
  }
  function viewSimulado() {
    const s = S.sim, d = S.simd;
    app.innerHTML = `<h1>Simulado</h1><p class="muted">Faça depois de passar pelos tópicos. Sem correção durante, assuntos misturados, como na prova. Os erros vão para o caderno.</p>
      <div class="split">
        <div class="card"><h2>Parte objetiva</h2><p>${topicos.length * 2} exercícios, 2 por tópico, priorizando o que você ainda não domina. ~15 min.</p>${s ? `<p class="small">Último: <b>${s.ok}/${s.total}</b> (${pct(s.ok, s.total)}%) em ${s.min} min</p>` : ""}<button class="btn primary" data-a="simObj" type="button">Começar parte objetiva</button></div>
        <div class="card"><h2>Parte discursiva</h2><p>4 questões das listas, uma de cada. Escreva como na prova, depois corrija com a resposta-modelo. ~20 min.</p>${d ? `<p class="small">Último: <b>${Math.round(d.nota * 100)}%</b> dos pontos-chave</p>` : ""}<button class="btn primary" data-a="simDisc" type="button">Começar parte discursiva</button></div>
      </div>`;
  }
  function viewSimDisc() {
    if (!simd) novoSimd();
    const corr = simd.fase === "corrigir";
    let h = `<div class="session-title"><b>Simulado discursivo</b><span class="chip timer" id="simdTimer">${mmss(now() - simd.ini)}</span></div><h1>${corr ? "Corrija com a resposta-modelo" : "Responda como na prova"}</h1>`;
    simd.qids.forEach((id, k) => {
      const q = Q[id];
      h += `<article class="card disc"><div class="eyebrow">Questão ${k + 1} · ${esc(q.lista)} Q${q.num}</div><p class="enun">${esc(q.enunciado)}</p>${q.img ? `<img class="qimg" src="${esc(q.img)}" alt="Figura da questão">` : ""}`;
      if (!corr) {
        h += `<textarea data-simq="${id}" aria-label="Resposta da questão ${k + 1}" placeholder="Sua resposta">${esc(simd.txt[id] || "")}</textarea>`;
      } else {
        const sc = scoreDisc(q, simd.marks[id]);
        h += `${(simd.txt[id] || "").trim() ? `<div class="yours">${esc(simd.txt[id])}</div>${chavesHTML(q, simd.txt[id])}` : `<p class="small muted">Em branco.</p>`}
          <div class="model rich">${q.resposta}</div>
          <div class="check">${(q.checklist || []).map((c, i) => `<label class="${simd.marks[id][i] ? "on" : ""}"><input type="checkbox" data-a="markS" data-q="${id}" data-i="${i}" ${simd.marks[id][i] ? "checked" : ""}><span>${rich(c)}</span></label>`).join("")}</div>
          <p class="score" data-score="${id}">${Math.round(sc * 100)}% dos pontos-chave</p>`;
      }
      h += `</article>`;
    });
    h += corr
      ? `<div class="actions"><button class="btn primary big" data-a="salvarSimd" type="button">Salvar notas</button></div>`
      : `<div class="actions"><button class="btn primary big" data-a="entregar" type="button">Entregar e corrigir</button><button class="btn ghost" data-a="novoSimd" type="button">Sortear outras questões</button></div>`;
    app.innerHTML = h;
  }

  function viewFinal() {
    const piores = itens.filter(i => st(i.id) && st(i.id).e > 0).sort((a, b) => st(b.id).e - st(a.id).e || st(b.id).c - st(a.id).c).slice(0, 12).map(i => i.id);
    const naoDom = itens.filter(i => lvl(i.id) < 3).length;
    app.innerHTML = `<h1>Última hora</h1><p class="muted">Primeiro a passada final, depois as frases-chave. Nos últimos 20 minutos, nada de conteúdo novo.</p>
      <div class="card next"><h2>Passada final</h2><p class="why">Até 4 exercícios por tópico, do mais arriscado para o menos, misturados. Uma passada ampla por tudo segura mais do que aprofundar um tópico só. (${naoDom} exercícios ainda não dominados.)</p><button class="btn primary big" data-a="passada" type="button">Começar passada final</button></div>
      ${piores.length ? `<div class="card"><h2>Os erros que mais se repetiram</h2><ul class="errlist">${piores.map(id => `<li><div class="q">${rich(enunItem(I[id]))}</div><div class="a">Certo: ${rich(certaTxt(I[id]))}</div>${st(id).nota ? `<div class="n">${esc(st(id).nota)}</div>` : ""}</li>`).join("")}</ul></div>` : ""}
      <h2 style="margin-top:24px">Revisão de 2 minutos</h2>
      ${topicos.map(t => `<div class="card"><h3>${esc(t.titulo)}</h3><ul class="revlist">${(t.revisao || []).map(r => `<li>${r}</li>`).join("")}</ul></div>`).join("")}
      <div class="card"><h2>Na hora da prova</h2><ol class="revlist">
        <li>Leia a prova inteira e comece pelas questões que você sabe.</li>
        <li>Responda <b>todas as partes</b> do enunciado: definição, exemplo, "por quê", "qual tipo".</li>
        <li>Use os <b>termos técnicos</b> do professor (os que estão em negrito nas respostas-modelo).</li>
        <li>Desenho pedido (OSI × TCP/IP, OSI × IEEE 802, roteamento direto/indireto, handshake): faça e <b>rotule tudo</b>.</li>
        <li>Não deixe em branco: definição + um exemplo costuma valer ponto parcial.</li>
        <li>Coração acelerado é ativação, não sinal de que vai dar errado: ela ajuda a render. Respire devagar algumas vezes e comece.</li>
      </ol></div>`;
  }

  function viewMetodo() {
    app.innerHTML = `<h1>Por que este app funciona</h1><p class="muted">As regras abaixo vêm da pesquisa em ciência da aprendizagem e do que as plataformas de estudo mais usadas fazem. Quase toda essa pesquisa mede retenção de dias; para uma prova no mesmo dia, as regras foram adaptadas para intervalos de minutos e horas.</p>
      <div class="card method">
        <h3>1. Testar em vez de reler</h3>
        <p>Tentar lembrar a resposta fixa mais do que reler, e o efeito depende de receber a correção. Com feedback o ganho é bem maior; sem feedback e com acerto baixo, quase some. Por isso todo exercício mostra a resposta e o porquê.</p>
        <p class="src">Roediger &amp; Karpicke (2006); Rowland (2014), meta-análise: g = 0,73 com feedback e 0,39 sem; com retenção menor que 1 dia, g = 0,41.</p>
        <h3>2. Explicação de cada alternativa, inclusive quando acerta</h3>
        <p>Feedback elaborado (por que está certo e por que cada distrator engana) rende muito mais do que só "certo/errado". Ele também evita que a alternativa errada fique na memória.</p>
        <p class="src">Van der Kleij et al. (2015): elaborado 0,49 × só certo/errado 0,05; Butler &amp; Roediger (2008); UWorld e AMBOSS explicam cada alternativa.</p>
        <h3>3. O erro volta até ser acertado duas vezes</h3>
        <p>Item errado reaparece 3 exercícios depois e de novo mais adiante; sai da sessão só com dois acertos seguidos. Entre sessões, revisões 30 min, 1h30 e 3h depois do acerto. O item nunca é aposentado: a passada final traz tudo de novo.</p>
        <p class="src">Rawson &amp; Dunlosky (2011), reaprendizagem sucessiva; Karpicke &amp; Roediger (2008): retirar o item depois do 1º acerto derruba a retenção; passos de aprendizagem do Anki; Learn do Quizlet.</p>
        <h3>4. Espaçar dentro do dia</h3>
        <p>O intervalo ideal entre revisões é uma fração do tempo até a prova (cerca de 10–30%). Com a prova a 4–10 horas, isso dá revisões de 1 a 2 horas de distância, que é o que a "revisão espaçada" do app agenda.</p>
        <p class="src">Cepeda et al. (2006, 2008).</p>
        <h3>5. Dizer a confiança antes de ver a resposta</h3>
        <p>Erros cometidos com certeza, quando corrigidos, são dos que mais se fixam, mas tendem a voltar; por isso reaparecem mais cedo. Acerto no chute não conta como aprendido. O painel mostra sua calibração: quanto você acerta quando diz "certeza".</p>
        <p class="src">Butterfield &amp; Metcalfe (2001), efeito de hipercorreção; Butler, Fazio &amp; Marsh (2011); Brainscape (repetição por confiança).</p>
        <h3>6. Tentar antes de estudar</h3>
        <p>Cada tópico começa com duas perguntas antes da aula. Errar nelas melhora o aprendizado da explicação que vem depois.</p>
        <p class="src">Kornell, Hays &amp; Bjork (2009); Richland, Kornell &amp; Kao (2009).</p>
        <h3>7. Misturar tópicos depois da 1ª passada</h3>
        <p>Intercalar assuntos parecidos (TCP × UDP, hub × switch, ALOHA × CSMA) treina reconhecer o que cada pergunta pede. Parece mais difícil, mas rende mais.</p>
        <p class="src">Kornell &amp; Bjork (2008); Brunmair &amp; Richter (2019), meta-análise: g = 0,42.</p>
        <h3>8. Discursivas corrigidas por pontos-chave</h3>
        <p>Quem se corrige sozinho tende a se dar crédito demais. Comparar com a resposta-modelo e marcar cada ideia-chave reduz esse excesso de confiança.</p>
        <p class="src">Dunlosky &amp; Rawson (2012); Lipko et al. (2009).</p>
        <h3>9. Blocos curtos e pausas de verdade</h3>
        <p>Ciclos de 25 min com 5 min de pausa reduzem a fadiga sem perder produção. A cada ~2h, 15 min sem tela. Virar a noite prejudica a memória.</p>
        <p class="src">Biwer et al. (2023); Dewar et al. (2012); Yoo et al. (2007).</p>
        <h3>10. Última hora ampla</h3>
        <p>Na reta final, uma passada por todos os tópicos (e não só um) evita que o treino de uma parte apague as vizinhas, e as frases-chave fecham o dia.</p>
        <p class="src">Chan (2009); RemNote "final review"; recomendação de Kaplan e Magoosh para a véspera.</p>
      </div>`;
  }

  function viewNada() {
    app.innerHTML = `<div class="card empty"><p>Página não encontrada.</p><a class="btn" href="#/">Voltar ao início</a></div>`;
  }

  function rota() {
    return location.hash.replace(/^#\/?/, "").split("/").map(x => decodeURIComponent(x || ""));
  }
  function render(top) {
    const [r, a, b] = rota();
    const navR = r === "t" || r === "aula" ? "topicos" : r === "q" || r === "disc" ? "listas" : r === "simdisc" ? "simulado" : r === "sessao" ? "" : r;
    $$("#nav a").forEach(x => x.classList.toggle("on", x.dataset.r === navR && !(r === "sessao")));
    switch (r) {
      case "": viewHome(); break;
      case "topicos": viewTopicos(); break;
      case "t": viewTopico(a); break;
      case "aula": viewAula(a); break;
      case "sessao": viewSessao(); break;
      case "q": viewQuestao(a, b); break;
      case "disc": viewDisc(a); break;
      case "listas": viewListas(); break;
      case "erros": viewErros(); break;
      case "simulado": viewSimulado(); break;
      case "simdisc": viewSimDisc(); break;
      case "final": viewFinal(); break;
      case "metodo": viewMetodo(); break;
      default: viewNada();
    }
    topo();
    if (top) window.scrollTo(0, 0);
  }

  function topo() {
    const n = pendentes().length;
    const b = $("#nErros");
    b.hidden = !n;
    b.textContent = n;
    const cd = $("#countdown");
    const L = minutosRestantes();
    if (L === null) cd.hidden = true;
    else {
      cd.hidden = false;
      cd.innerHTML = L > 0 ? `Prova em <b>${fmtMin(L)}</b>` : "<b>Hora da prova</b>";
    }
    pomoTick();
  }

  const A = {
    proximo: () => proximo().run(),
    fimProximo: () => { sess = null; saveSess(); ir("#/"); },
    passo: el => { const p = passos()[+el.dataset.i]; if (p) p.run(); },
    salvarHora: () => { S.prova = $("#hora").value || ""; save(); toast(S.prova ? "Horário salvo." : "Horário removido."); render(); },
    estudar: el => estudar(el.dataset.t),
    sel: el => {
      const c = sess && sess.cur;
      if (!c || c.fase !== "resp") return;
      const it = I[c.id];
      c.sel = it.t === "vf" ? el.dataset.v === "1" : +el.dataset.v;
      saveSess();
      render();
    },
    resp: el => responder(+el.dataset.conf, false),
    naosei: () => responder(0, true),
    dica: () => {
      const c = sess && sess.cur;
      if (!c) return;
      c.hint = true;
      saveSess();
      abrirModal("Micro-aula · " + T[I[c.id].topico].titulo, aulaHTML(I[c.id].topico) + `<p class="small muted" style="margin-top:12px">Usar a dica é ótimo para aprender; o acerto deste item conta como "com ajuda" e ele volta para você confirmar sem dica.</p>`);
    },
    dicaQ: el => abrirModal("Micro-aula · " + T[el.dataset.t].titulo, aulaHTML(el.dataset.t)),
    cont: () => continuar(),
    contRodada: () => {
      sess.fimRodada = false;
      sess.desde = 0;
      sess.rodOk = 0;
      sess.rodErr = [];
      sess.rodada++;
      saveSess();
      render(true);
    },
    ordAdd: el => {
      const c = sess.cur;
      if (c.fase !== "resp") return;
      c.ans.push(+el.dataset.v);
      saveSess();
      render();
    },
    ordRem: el => {
      const c = sess.cur;
      if (c.fase !== "resp") return;
      c.ans = c.ans.filter(v => v !== +el.dataset.v);
      saveSess();
      render();
    },
    sair: () => {
      if (!sess) return ir("#/");
      if (sess.fila.length) sess.encerrada = true;
      sess.fila = [];
      sess.fimRodada = false;
      sess.cur = null;
      saveSess();
      render(true);
    },
    depois: () => { const h = sess.depois.hash; sess = null; saveSess(); ir(h); },
    refazerSess: () => {
      const ids = Array.from(new Set(sess.erros.map(e => e.id)));
      iniciar({ modo: "refazer", titulo: "Refazendo os erros", ids: espalhar(shuffle(ids)), depois: sess.depois });
    },
    aulaPrev: el => { aulaIdx[el.dataset.t] = Math.max(0, (aulaIdx[el.dataset.t] || 0) - 1); render(true); },
    aulaNext: el => { aulaIdx[el.dataset.t] = (aulaIdx[el.dataset.t] || 0) + 1; render(true); },
    aulaFim: el => { const tid = el.dataset.t; S.aula[tid] = now(); aulaIdx[tid] = 0; save(); treinar(tid); },
    corrigir: () => {
      const v = ($("#txt") || {}).value || "";
      if (!v.trim()) { toast("Escreva algo antes, ou use \"Só pensei\"."); return; }
      disc.txt = v;
      disc.fase = "corrigir";
      render(true);
    },
    pensei: () => { disc.txt = ""; disc.fase = "corrigir"; render(true); },
    reescrever: () => { disc.fase = "escrever"; disc.marks = disc.marks.map(() => false); render(true); },
    mark: el => {
      const i = +el.dataset.i;
      disc.marks[i] = el.checked;
      el.closest("label").classList.toggle("on", el.checked);
      $("#score").textContent = Math.round(scoreDisc(Q[disc.qid], disc.marks) * 100) + "% dos pontos-chave";
    },
    salvarDisc: () => {
      const q = Q[disc.qid];
      const sc = scoreDisc(q, disc.marks);
      const prev = S.qd[q.id] || { n: 0, best: 0 };
      S.qd[q.id] = { n: prev.n + 1, s: sc, best: Math.max(prev.best || 0, sc), t: now(), txt: disc.txt };
      save();
      toast(sc >= 0.8 ? "Salvo. Questão dominada." : "Salvo. Ela fica marcada para reescrever.");
      const seq = disc.seq;
      disc = null;
      if (seq) {
        const nx = proxDisc(seq, q.id);
        if (nx) return ir("#/q/" + nx.id + "/" + seq);
        toast("Discursivas deste tópico concluídas.");
        return ir("#/t/" + seq);
      }
      render(true);
    },
    treinarQ: () => {
      const q = Q[disc.qid];
      iniciar({ modo: "q", titulo: "Objetivas da " + q.lista + " · Q" + q.num, ids: ordenar(itensDaQ(q.id)), depois: { label: "Voltar à questão", hash: "#/q/" + q.id } });
    },
    erros: refazerErros,
    simObj: simObj,
    simDisc: () => { if (!simd || simd.fase === "salvo") novoSimd(); ir("#/simdisc"); },
    novoSimd: () => { novoSimd(); render(true); },
    entregar: () => {
      $$("textarea[data-simq]").forEach(t => (simd.txt[t.dataset.simq] = t.value));
      simd.fase = "corrigir";
      render(true);
    },
    markS: el => {
      const id = el.dataset.q, i = +el.dataset.i;
      simd.marks[id][i] = el.checked;
      el.closest("label").classList.toggle("on", el.checked);
      $(`[data-score="${id}"]`).textContent = Math.round(scoreDisc(Q[id], simd.marks[id]) * 100) + "% dos pontos-chave";
    },
    salvarSimd: () => {
      let soma = 0;
      simd.qids.forEach(id => {
        const sc = scoreDisc(Q[id], simd.marks[id]);
        soma += sc;
        const prev = S.qd[id] || { n: 0, best: 0 };
        S.qd[id] = { n: prev.n + 1, s: sc, best: Math.max(prev.best || 0, sc), t: now(), txt: simd.txt[id] || "" };
      });
      S.simd = { t: now(), nota: soma / simd.qids.length };
      save();
      simd.fase = "salvo";
      simd = null;
      toast("Notas salvas. Questões abaixo de 80% ficam no caderno para reescrever.");
      ir("#/simulado");
    },
    passada: passadaFinal,
    zerar: () => {
      if (!confirm("Apagar todo o progresso deste navegador?")) return;
      try { localStorage.removeItem(KEY); localStorage.removeItem(KSESS); } catch (e) {}
      const tema = S.tema;
      S = base();
      S.tema = tema;
      save();
      sess = null;
      disc = null;
      simd = null;
      ir("#/");
    }
  };

  document.addEventListener("click", e => {
    const el = e.target.closest("[data-a]");
    if (!el || el.disabled) return;
    const fn = A[el.dataset.a];
    if (fn) fn(el, e);
  });
  document.addEventListener("input", e => {
    const t = e.target;
    if (t.id === "lac" && sess && sess.cur && sess.cur.fase === "resp") {
      sess.cur.txt = t.value;
      const ok = pronto(sess.cur);
      $$('[data-a="resp"]').forEach(b => (b.disabled = !ok));
    } else if (t.id === "txt" && disc) {
      disc.txt = t.value;
    } else if (t.dataset && t.dataset.simq && simd) {
      simd.txt[t.dataset.simq] = t.value;
    }
  });
  document.addEventListener("change", e => {
    const t = e.target;
    if (t.matches("select[data-i]") && sess && sess.cur && sess.cur.fase === "resp") {
      const c = sess.cur;
      c.ans[+t.dataset.i] = t.value === "" ? "" : c.dir[+t.value];
      saveSess();
      const ok = pronto(c);
      $$('[data-a="resp"]').forEach(b => (b.disabled = !ok));
    }
  });
  document.addEventListener("keydown", e => {
    if (!$("#modal").hidden) {
      if (e.key === "Escape") fecharModal();
      return;
    }
    const tag = (e.target.tagName || "").toUpperCase();
    const digitando = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
    const [r, a] = rota();
    if (r === "sessao" && sess) {
      if (sess.fimRodada) {
        if (e.key === "Enter") { e.preventDefault(); A.contRodada(); }
        return;
      }
      const c = sess.cur;
      if (!c) return;
      if (c.fase === "resp") {
        if (!digitando && !e.ctrlKey && !e.metaKey && !e.altKey && /^[1-9]$/.test(e.key)) {
          const it = I[c.id], k = +e.key - 1;
          if (it.t === "mc" && k < c.ord.length) { c.sel = c.ord[k]; saveSess(); render(); }
          if (it.t === "vf" && k < 2) { c.sel = k === 0; saveSess(); render(); }
          return;
        }
        if (e.key === "Enter" && tag !== "TEXTAREA" && tag !== "BUTTON" && tag !== "SELECT" && tag !== "A") {
          e.preventDefault();
          if (pronto(c)) responder(2, false);
        }
      } else if (c.fase === "fb" && e.key === "Enter" && tag !== "TEXTAREA" && tag !== "BUTTON" && tag !== "A" && tag !== "SUMMARY") {
        e.preventDefault();
        continuar();
      }
      return;
    }
    if (r === "aula" && !digitando) {
      const t = T[a];
      if (!t) return;
      if (e.key === "ArrowRight") {
        if ((aulaIdx[a] || 0) < t.aula.length - 1) { aulaIdx[a] = (aulaIdx[a] || 0) + 1; render(true); }
      } else if (e.key === "ArrowLeft") {
        if ((aulaIdx[a] || 0) > 0) { aulaIdx[a]--; render(true); }
      }
    }
  });
  $("#modalClose").addEventListener("click", fecharModal);
  $("#modal").addEventListener("click", e => { if (e.target.id === "modal") fecharModal(); });
  window.addEventListener("hashchange", () => render(true));

  function aplicarTema() {
    const escuro = S.tema ? S.tema === "dark" : window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = escuro ? "dark" : "light";
  }
  $("#tema").addEventListener("click", () => {
    S.tema = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    save();
    aplicarTema();
  });
  if (window.matchMedia) window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", aplicarTema);

  function bip() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.25].forEach(d => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = 880;
        g.gain.setValueAtTime(0.0001, ctx.currentTime + d);
        g.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + d + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + d + 0.2);
        o.connect(g).connect(ctx.destination);
        o.start(ctx.currentTime + d);
        o.stop(ctx.currentTime + d + 0.22);
      });
    } catch (e) {}
  }
  function pomoTick() {
    const el = $("#pomo"), rs = $("#pomoReset");
    const p = S.pomo;
    if (!p) {
      el.textContent = "Foco 25:00";
      el.className = "pomo";
      rs.hidden = true;
      return;
    }
    rs.hidden = false;
    let rest = p.pausado != null ? p.pausado : p.fim - now();
    if (rest <= 0 && p.pausado == null) {
      bip();
      if (p.fase === "foco") {
        const ciclos = (p.ciclos || 0) + 1;
        const longa = ciclos % 4 === 0;
        S.pomo = { fase: "pausa", fim: now() + (longa ? 15 : 5) * MIN, pausado: null, ciclos };
        abrirModal(longa ? "Pausa longa: 15 minutos" : "Pausa: 5 minutos", `<p>${longa ? "Quatro ciclos feitos. Levante, ande, beba água, fique longe de telas. Andar um pouco ajuda a consolidar o que você estudou." : "Levante, alongue, beba água. Evite o celular: a pausa sem estímulo novo ajuda a fixar."}</p><p class="small muted">O cronômetro da pausa já está correndo no topo.</p>`);
      } else {
        S.pomo = { fase: "foco", fim: now() + 25 * MIN, pausado: null, ciclos: p.ciclos || 0 };
        toast("Pausa encerrada. De volta ao foco: 25 minutos.", 4000);
      }
      save();
      rest = S.pomo.fim - now();
    }
    const q = S.pomo;
    el.textContent = (q.fase === "foco" ? "Foco " : "Pausa ") + mmss(rest) + (q.pausado != null ? " ❚❚" : "");
    el.className = "pomo " + (q.fase === "foco" ? "on" : "pausa");
  }
  $("#pomo").addEventListener("click", () => {
    const p = S.pomo;
    if (!p) S.pomo = { fase: "foco", fim: now() + 25 * MIN, pausado: null, ciclos: 0 };
    else if (p.pausado == null) p.pausado = Math.max(0, p.fim - now());
    else { p.fim = now() + p.pausado; p.pausado = null; }
    save();
    pomoTick();
  });
  $("#pomoReset").addEventListener("click", () => { S.pomo = null; save(); pomoTick(); });

  let ultimaAcao = now();
  ["click", "keydown", "input", "scroll", "touchstart"].forEach(ev => document.addEventListener(ev, () => (ultimaAcao = now()), { passive: true }));
  let tick = 0;
  setInterval(() => {
    tick++;
    pomoTick();
    const sT = $("#simTimer");
    if (sT && sess) sT.textContent = mmss(now() - sess.ini);
    const dT = $("#simdTimer");
    if (dT && simd) dT.textContent = mmss(now() - simd.ini);
    if (tick % 15 === 0) {
      if (!document.hidden && now() - ultimaAcao < 120000) {
        S.ativo += 15;
        save();
      }
      const cd = $("#countdown");
      const L = minutosRestantes();
      if (cd && L !== null) cd.innerHTML = L > 0 ? `Prova em <b>${fmtMin(L)}</b>` : "<b>Hora da prova</b>";
    }
  }, 1000);

  aplicarTema();
  if (!topicos.length) {
    app.innerHTML = `<div class="card empty">Não consegui carregar o conteúdo (pasta data/).</div>`;
    return;
  }
  render(false);
})();
