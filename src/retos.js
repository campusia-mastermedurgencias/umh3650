/* ══ Retos de los 6 laboratorios de umh3650: se GENERAN y se CORRIGEN por código (lógica pura, sin DOM; se prueba en Node: tests/retos_test.cjs).
   Un reto guarda DATOS, no frases: el enunciado es una referencia a LABS[lab].retos[plantilla] y sus huecos ({0}, {1}…) son números,
   textos {es,en,pt} o plantillas anidadas {t, a}. La interfaz lo traduce al pintar, en el idioma del momento.
   Misma semilla → mismo reto (el profesorado puede reproducir cualquier variante). ══ */

/* semilla a partir de un texto (FNV-1a de 32 bits) */
function hashStr(s) { let h = 0x811c9dc5; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
const elige = (r, a) => a[Math.floor(r() * a.length)];
function mezcla(a, r) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
/* opción múltiple: la correcta y los distractores, mezclados; devuelve {opc, ok} */
function om(r, buena, malas) { const o = mezcla([buena, ...malas], r); return {opc: o, ok: o.indexOf(buena)}; }
const entre = (r, a, b, paso = 1) => a + Math.floor(r() * (Math.floor((b - a) / paso) + 1)) * paso;

/* formato de números dentro de los retos: cadenas ya con la coma o el punto de cada idioma, para que la interfaz no redondee */
const fx = (x, d = 1) => { const s = Number(x).toFixed(d); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };
const nfr = (x, d = 1) => Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : fx(x, d);
const num2 = x => { const s = String(+Number(x).toPrecision(6)); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };

/* plantillas de post-test de cada laboratorio (la «pre» es el reto de predicción, siempre el primero) */
const PLANTILLAS = {heart: ['heart', 'heartOM', 'cat', 'afirma'], ecg: ['qtc', 'qtcOM', 'rr', 'prol', 'afirma'], neumonia: ['curb', 'destino', 'afirma'],
  hda: ['gbs', 'urea', 'bajo', 'afirma'], ictus: ['race', 'lvo', 'ventana', 'afirma'], sepsis: ['qsofa', 'qOM', 'shock', 'afirma']};
/* tema del programa que trabaja cada plantilla */
const _T = (lab, tema) => Object.fromEntries(['pre', ...PLANTILLAS[lab]].map(p => [p, tema]));
const TEMA_PL = {heart: _T('heart', 'C1'), ecg: _T('ecg', 'C2'), neumonia: _T('neumonia', 'R1'), hda: _T('hda', 'D1'), ictus: _T('ictus', 'N1'), sepsis: _T('sepsis', 'I1')};

const tpl = (t, ...a) => ({t, a});                        // plantilla anidada: se rellena al pintar
const VF = v => v ? LABS.meta.vf.v : LABS.meta.vf.f;
const lista = (txts, vacio) => txts.length ? {j: txts} : vacio;  // lista de textos {es,en,pt} unida con «; » al pintar (y en minúscula)
const minus1 = x => ({j: [x]});                           // un texto que va en mitad de una frase
const deAfirma = (r, lista) => { const x = elige(r, lista); return {tipo: 'vf', ok: x.v, a: [x.txt], solA: [x.txt, VF(x.v), x.por], clave: [], data: {i: lista.indexOf(x)}}; };
const dePre = (r, ops) => ({tipo: 'om', ...om(r, ops[0], ops.slice(1)), solA: [ops[0]], clave: [ops[0]]});
const deCats = (r, cats, k) => ({tipo: 'om', ...om(r, cats[k], Object.keys(cats).filter(x => x !== k).map(x => cats[x]).slice(0, 3)), solA: [cats[k]], clave: [cats[k]]});
/* opción múltiple numérica: la correcta y las tres más cercanas dentro del rango */
function omNum(r, v, lo, hi) { const c = []; for (let d = 1; c.length < 3 && d < 20; d++) [v - d, v + d].forEach(x => { if (x >= lo && x <= hi && c.length < 3) c.push(x); }); return om(r, v, c); }

function casoHeart(r) {
  const h = entre(r, 0, 2), e = entre(r, 0, 2), edad = entre(r, 30, 89), nfr = entre(r, 0, 4), ater = r() < 0.15, trop = elige(r, [0.5, 0.8, 1, 1.5, 2, 3, 3.5, 5, 8]), H = LABS.heart;
  const pts = [h, e, heartEdad(edad), heartFR(nfr, ater), heartTrop(trop)];
  return {pts, total: heart(h, e, edad, nfr, ater, trop), txt: tpl(H.caso, minus1(H.historia[h]), minus1(H.ecg[e]), edad, nfr, ater ? H.ater : H.sinAter, num2(trop)), data: {h, e, edad, nfr, ater, trop}};
}
function casoCurb(r) {
  const c = {conf: r() < 0.3, urea: entre(r, 6, 28) / 2, fr: entre(r, 14, 36), pas: entre(r, 16, 30) * 5, pad: entre(r, 9, 19) * 5, edad: entre(r, 30, 92)};
  return {c, s: curb65(c), txt: tpl(LABS.neumonia.caso, c.edad, c.conf ? LABS.neumonia.conf.si : LABS.neumonia.conf.no, num2(c.urea), c.fr, c.pas, c.pad)};
}

/* generadores: cada uno recibe el PRNG de su semilla y devuelve el reto como datos. Las reglas salen de src/nucleo.js.
   «clave» y «numeros» son lo que el tutor no puede decir. */
const GEN = {
  heart: {
    pre: r => dePre(r, LABS.heart.preOps),
    heart: r => { const c = casoHeart(r); return {tipo: 'num', ok: c.total, tolAbs: 0, unidad: '', a: [c.txt], solA: [...c.pts, c.total], numeros: [c.total], data: c.data}; },
    heartOM: r => { const c = casoHeart(r); return {tipo: 'om', ...omNum(r, c.total, 0, 10), a: [c.txt], solA: [c.total], clave: [], numeros: [c.total], data: c.data}; },
    cat: r => { const v = entre(r, 0, 10), k = heartCat(v); return {...deCats(r, LABS.heart.categorias, k), a: [tpl(LABS.heart.catTxt, v)], data: {v, k}}; },
    afirma: r => deAfirma(r, LABS.heart.afirma)
  },
  ecg: {
    pre: r => dePre(r, LABS.ecg.preOps),
    qtc: r => { const qt = entre(r, 34, 52) * 10, fc = elige(r, [50, 55, 65, 70, 75, 80, 85, 90, 95, 100, 110, 120]), v = Math.round(bazett(qt, fc));
      return {tipo: 'num', ok: v, tolAbs: 3, unidad: 'ms', a: [tpl(LABS.ecg.qtcTxt, qt, fc)], solA: [num2(redondea(rrSeg(fc), 3)), qt, v], numeros: [v], data: {qt, fc}}; },
    qtcOM: r => { const qt = entre(r, 34, 50) * 10, fc = elige(r, [50, 70, 75, 80, 90, 100, 110, 120]), rr = rrSeg(fc), xs = [bazett(qt, fc), qt / rr, qt * Math.sqrt(rr), fridericia(qt, fc)].map(x => Math.round(x)), U = {es: '{0} ms', en: '{0} ms', pt: '{0} ms'}, f = x => tpl(U, x);
      return {tipo: 'om', ...om(r, f(xs[0]), xs.slice(1).map(f)), a: [tpl(LABS.ecg.qtcTxt, qt, fc)], solA: [xs[0]], clave: [], numeros: [xs[0]], data: {qt, fc}}; },
    rr: r => { const fc = entre(r, 8, 30) * 5, v = redondea(rrSeg(fc), 2); return {tipo: 'num', ok: v, tolAbs: 0.01, unidad: 's', a: [tpl(LABS.ecg.rrTxt, fc)], solA: [fc, num2(v)], numeros: [v], data: {fc}}; },
    prol: r => { const m = r() < 0.5, qtc = entre(r, 84, 100) * 5, ok = qtCat(qtc, m) !== 'normal'; return {tipo: 'vf', ok, a: [tpl(LABS.ecg.prolTxt, LABS.ecg.sexos[m ? 'm' : 'h'], qtc)], solA: [VF(ok)], clave: [], data: {m, qtc}}; },
    afirma: r => deAfirma(r, LABS.ecg.afirma)
  },
  neumonia: {
    pre: r => dePre(r, LABS.neumonia.preOps),
    curb: r => { const c = casoCurb(r); return {tipo: 'num', ok: c.s, tolAbs: 0, unidad: '', a: [c.txt], solA: [c.s], numeros: [c.s], data: c.c}; },
    destino: r => { const c = casoCurb(r), D = LABS.neumonia.destinos, k = curbCat(c.s); return {...deCats(r, D, k), a: [c.txt], solA: [c.s, D[k]], data: {...c.c, k}}; },
    afirma: r => deAfirma(r, LABS.neumonia.afirma)
  },
  hda: {
    pre: r => dePre(r, LABS.hda.preOps),
    gbs: r => { const A = LABS.hda, mujer = r() < 0.5, c = {mujer, urea: entre(r, 30, 300) / 10, hb: entre(r, 70, 160) / 10, pas: entre(r, 16, 30) * 5, fc: entre(r, 12, 26) * 5};
      Object.keys(A.antecedentes).forEach(k => { c[k] = r() < 0.15; }); const v = gbs(c), ant = Object.keys(A.antecedentes).filter(k => c[k]).map(k => A.antecedentes[k]);
      return {tipo: 'num', ok: v, tolAbs: 0, unidad: '', a: [tpl(A.caso, A.quien[mujer ? 'm' : 'h'], num2(c.urea), num2(c.hb), c.pas, c.fc, lista(ant, A.sinAnt))], solA: [v], numeros: [v], data: c}; },
    urea: r => { const u = elige(r, [4, 5.5, 6.5, 7, 7.5, 8, 9, 9.5, 10, 12, 15, 20, 25, 30]), v = gbsUrea(u), otras = mezcla([0, 2, 3, 4, 6].filter(x => x !== v), r).slice(0, 3);
      return {tipo: 'om', ...om(r, v, otras), a: [tpl(LABS.hda.ureaTxt, num2(u))], solA: [v], clave: [], numeros: [v], data: {u}}; },
    bajo: r => { const s = entre(r, 0, 6), ok = gbsBajo(s); return {tipo: 'vf', ok, a: [tpl(LABS.hda.bajoTxt, s)], solA: [VF(ok)], clave: [], data: {s}}; },
    afirma: r => deAfirma(r, LABS.hda.afirma)
  },
  ictus: {
    pre: r => dePre(r, LABS.ictus.preOps),
    race: r => { const x = [entre(r, 0, 2), entre(r, 0, 2), entre(r, 0, 2), entre(r, 0, 1), entre(r, 0, 2)], v = suma(x); return {tipo: 'num', ok: v, tolAbs: 0, unidad: '', a: [tpl(LABS.ictus.raceTxt, ...x)], solA: [v], numeros: [v], data: {x}}; },
    lvo: r => { const s = entre(r, 0, 9), ok = raceLVO(s); return {tipo: 'vf', ok, a: [tpl(LABS.ictus.lvoTxt, s)], solA: [VF(ok)], clave: [], data: {s}}; },
    ventana: r => { const s = entre(r, 0, 9), h = elige(r, [1, 2, 3, 4, 5, 6, 8, 10, 16, 20, 26, 30]), k = decisionIctus(h, s); return {...deCats(r, LABS.ictus.decisiones, k), a: [tpl(LABS.ictus.ventanaTxt, s, h)], data: {s, h, k}}; },
    afirma: r => deAfirma(r, LABS.ictus.afirma)
  },
  sepsis: {
    pre: r => dePre(r, LABS.sepsis.preOps),
    qsofa: r => { const fr = entre(r, 14, 34), g = entre(r, 11, 15), pas = entre(r, 16, 28) * 5, v = qsofa(fr, g, pas); return {tipo: 'num', ok: v, tolAbs: 0, unidad: '', a: [tpl(LABS.sepsis.qTxt, fr, g, pas)], solA: [v], numeros: [v], data: {fr, g, pas}}; },
    qOM: r => { const fr = entre(r, 14, 34), g = entre(r, 11, 15), pas = entre(r, 16, 28) * 5, v = qsofa(fr, g, pas); return {tipo: 'om', ...om(r, v, [0, 1, 2, 3].filter(x => x !== v)), a: [tpl(LABS.sepsis.qTxt, fr, g, pas)], solA: [v], clave: [], numeros: [v], data: {fr, g, pas}}; },
    shock: r => { const vaso = r() < 0.5, lac = entre(r, 8, 60) / 10, ok = shockSeptico(vaso, lac), S = LABS.sepsis; return {tipo: 'vf', ok, a: [tpl(S.shockTxt, vaso ? S.vaso.si : S.vaso.no, num2(lac))], solA: [VF(ok)], clave: [], data: {vaso, lac}}; },
    afirma: r => deAfirma(r, LABS.sepsis.afirma)
  }
};

/* ── Simulacro con el formato de la guía: n preguntas de 4 opciones, todas distintas y repartidas entre los temas ── */
const PL_EXAMEN = () => Object.keys(PLANTILLAS).flatMap(l => PLANTILLAS[l].map(p => [l, p])).filter(([l, p]) => { const g = nuevoReto(l, p, 1); return g.tipo === 'om' && g.opc.length === 4; });
function generaExamen(seed, n = 40) {
  const r = prng(seed), pls = PL_EXAMEN(), labs = [...new Set(pls.map(x => x[0]))], vistos = new Set(), out = []; let i = 0, fallos = 0;
  while (out.length < n && fallos < 4000) {
    const l = labs[i % labs.length], mias = pls.filter(x => x[0] === l), [, p] = elige(r, mias), q = nuevoReto(l, p, Math.floor(r() * 4294967295)), k = l + p + JSON.stringify(q.a) + (q.a.length ? '' : JSON.stringify(q.opc[q.ok]));
    if (vistos.has(k)) { fallos++; if (fallos % 25 === 0) i++; continue; } vistos.add(k); out.push({lab: l, pl: p, seed: q.seed}); i++;
  }
  return mezcla(out, r);
}

/* reto completo a partir de laboratorio, plantilla y semilla */
function nuevoReto(lab, pl, seed) {
  const s = seed >>> 0, g = GEN[lab][pl](prng(s), s);
  return {id: `${lab}.${pl}#${s}`, lab, pl, seed: s, pre: pl === 'pre', tema: g.tema || TEMA_PL[lab][pl], tipo: g.tipo, a: g.a || [], opc: g.opc, ok: g.ok,
    tolAbs: g.tolAbs, tolRel: g.tolRel, unidad: g.unidad || '', pares: g.pares, orden: g.orden, pistaA: g.pistaA || g.a || [], solA: g.solA || g.a || [],
    clave: g.clave || [], numeros: g.numeros || [], data: g.data || {}};
}
/* corrección: el código decide; devuelve si es correcta y la puntuación con la penalización del programa (para el simulacro) */
function corrige(reto, resp) { const p = puntuaItem(reto, resp); return {ok: p === 1, p}; }

/* siguiente plantilla dentro de un laboratorio: primero las que tocan repaso (Leitner), luego la caja más baja y la más antigua;
   nunca la misma dos veces seguidas (práctica intercalada). Devuelve también el motivo, para enseñarlo. */
function eligePlantilla(lab, cajas, ultima, ahora = Date.now()) {
  const pls = PLANTILLAS[lab], est = pls.map((pl, i) => { const c = cajas[lab + '.' + pl]; return {pl, i, nueva: !c, toca: tocaRepasar(c, ahora), caja: c ? c.caja : 0, ts: c ? c.ts : 0}; });
  const cand = est.filter(e => e.pl !== ultima || pls.length === 1);
  cand.sort((a, b) => (b.toca - a.toca) || (a.caja - b.caja) || (a.ts - b.ts) || (a.i - b.i));
  const e = cand[0]; return {pl: e.pl, motivo: e.nueva ? 'nueva' : e.toca ? 'toca_repaso' : 'menor_caja'};
}
/* repasos pendientes en todos los laboratorios (plantillas ya vistas a las que les toca según su caja) */
const pendientesRepaso = (cajas, ahora = Date.now()) => Object.keys(cajas).filter(k => tocaRepasar(cajas[k], ahora)).sort((a, b) => cajas[a].caja - cajas[b].caja || cajas[a].ts - cajas[b].ts);

/* pre/post por laboratorio: pre = reto de predicción; post = primeros 3 retos de práctica. Solo cuentan los laboratorios con los dos. */
function prePost(labs) {
  const pares = Object.keys(labs || {}).map(k => labs[k]).filter(l => l && l.pre && l.post && l.post.length).map(l => ({pre: l.pre.ok ? 1 : 0, post: media(l.post.slice(0, 3).map(x => x.ok ? 1 : 0))}));
  if (!pares.length) return {n: 0, pre: null, post: null, g: null};
  const pre = media(pares.map(x => x.pre)), post = media(pares.map(x => x.post));
  return {n: pares.length, pre: redondea(pre * 100, 0), post: redondea(post * 100, 0), g: gananciaNorm(pre * 100, post * 100, 100)};
}

/* ── registro exportado y panel del profesorado ── */
const ESQUEMA = 'umh3650-registro';
const DICCIONARIO = [
  ['esquema', 'texto', 'Siempre «umh3650-registro»'], ['version', 'entero', 'Versión del formato'], ['app', 'texto', 'Identificador de la app (umh3650)'],
  ['pid', 'texto', 'Seudónimo aleatorio creado en el navegador; no identifica a la persona'], ['dia', 'fecha', 'Día de la exportación (AAAA-MM-DD), sin hora'], ['idioma', 'texto', 'Idioma de la interfaz (es, en, pt)'],
  ['eventos[].t', 'entero', 'Segundos desde el primer evento registrado'], ['eventos[].v', 'texto', 'Tipo: respuesta, pista, solucion, tutor, explicacion, experimento, examen'],
  ['eventos[].lab', 'texto', 'Laboratorio (heart, ecg, neumonia, hda, ictus, sepsis)'], ['eventos[].pl', 'texto', 'Plantilla del reto (pre = predicción)'],
  ['eventos[].tema', 'texto', 'Tema del programa (C1, C2, R1, D1, N1, I1)'], ['eventos[].ok', 'lógico', 'Respuesta correcta (solo en «respuesta»)'], ['eventos[].pre', 'lógico', 'Es el reto de predicción (pre-test)'],
  ['eventos[].ms', 'entero', 'Milisegundos desde que se mostró el reto hasta la respuesta'], ['eventos[].pistas', 'entero', 'Pistas vistas antes de responder'],
  ['eventos[].conf', 'entero', 'Confianza declarada en la predicción (1 = poca, 3 = mucha)'], ['eventos[].conceptos', 'entero', 'Conceptos clave detectados en la explicación (no se exporta el texto salvo que la persona lo marque)'],
  ['eventos[].texto', 'texto', 'Solo si la persona lo autoriza: texto de su explicación'], ['eventos[].nota', 'número', 'Nota del simulacro sobre 10 (solo en «examen»)'], ['eventos[].n', 'entero', 'Preguntas del simulacro'], ['resumen.pre', 'número', '% de acierto en las predicciones (laboratorios con pre y post)'],
  ['resumen.post', 'número', '% de acierto en los 3 primeros retos de práctica de esos laboratorios'], ['resumen.g', 'número', 'Ganancia normalizada de Hake: (post − pre) / (100 − pre)'],
  ['resumen.dominio', 'objeto', 'Probabilidad de dominio (BKT con olvido) por tema al exportar']
];
function validaRegistro(j) { return !!(j && j.esquema === ESQUEMA && Array.isArray(j.eventos) && typeof j.pid === 'string'); }
const pearson = (x, y) => { const n = x.length; if (n < 3) return null; const mx = media(x), my = media(y); let sxy = 0, sx = 0, sy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; } return sx && sy ? redondea(sxy / Math.sqrt(sx * sy), 2) : null; };
/* agrega los registros de varios estudiantes: dificultad (p) y discriminación (correlación ítem-resto) por plantilla, dominio por tema y propuestas */
function agrega(regs) {
  const ok = regs.filter(validaRegistro), por = {}, est = [];
  ok.forEach(j => { const resp = j.eventos.filter(e => e.v === 'respuesta'), m = {}; resp.forEach(e => { const k = e.lab + '.' + e.pl; (m[k] = m[k] || []).push(e.ok ? 1 : 0); }); est.push({m, todos: resp.map(e => e.ok ? 1 : 0)}); });
  const claves = [...new Set(est.flatMap(e => Object.keys(e.m)))].sort();
  claves.forEach(k => {
    const con = est.filter(e => e.m[k]), it = con.map(e => media(e.m[k])), resto = con.map(e => { const o = Object.keys(e.m).filter(x => x !== k).flatMap(x => e.m[x]); return o.length ? media(o) : null; });
    const v = it.map((x, i) => [x, resto[i]]).filter(x => x[1] !== null);
    por[k] = {n: con.length, intentos: con.reduce((s, e) => s + e.m[k].length, 0), p: con.length ? redondea(media(it), 2) : null, disc: pearson(v.map(x => x[0]), v.map(x => x[1]))};
  });
  const res = ok.map(j => j.resumen || {}), num = a => a.filter(x => typeof x === 'number');
  const dom = {}; ok.forEach(j => Object.entries((j.resumen || {}).dominio || {}).forEach(([t, p]) => (dom[t] = dom[t] || []).push(p)));
  const domM = {}; Object.keys(dom).sort().forEach(t => domM[t] = redondea(media(dom[t]), 2));
  const propuestas = [];
  Object.entries(por).forEach(([k, x]) => {
    if (x.n >= 3 && x.p !== null && x.p < 0.3) propuestas.push({tipo: 'dificil', k, v: x.p});
    if (x.n >= 5 && x.p !== null && x.p > 0.95) propuestas.push({tipo: 'facil', k, v: x.p});
    if (x.n >= 5 && x.disc !== null && x.disc < 0.1) propuestas.push({tipo: 'discrimina', k, v: x.disc});
  });
  Object.entries(domM).forEach(([t, p]) => { if (dom[t].length >= 3 && p < 0.4) propuestas.push({tipo: 'tema', k: t, v: p}); });
  const pre = num(res.map(x => x.pre)), post = num(res.map(x => x.post)), g = num(res.map(x => x.g));
  return {n: ok.length, descartados: regs.length - ok.length, pre: pre.length ? redondea(media(pre), 1) : null, post: post.length ? redondea(media(post), 1) : null,
    g: g.length ? redondea(media(g), 2) : null, nG: g.length, items: por, dominio: domM, propuestas};
}

/* ¿un labs.json cargado por el profesorado tiene la misma forma que el original? (mismas claves y textos en los tres idiomas) */
function validaLabs(nuevo, base = LABS) {
  const errores = [];
  const recorre = (a, b, ruta) => {
    if (errores.length > 20) return;
    if (b && typeof b === 'object' && !Array.isArray(b) && 'es' in b && typeof b.es === 'string') {
      ['es', 'en', 'pt'].forEach(l => { if (!a || typeof a[l] !== 'string' || !a[l].trim()) errores.push(ruta + '.' + l); });
      const hu = s => [...new Set(String(s).match(/\{\d+\}/g) || [])].sort().join();
      if (a && ['es', 'en', 'pt'].some(l => typeof a[l] === 'string' && a[l].trim() && hu(a[l]) !== hu(b.es))) errores.push(ruta + ' {n}'); return;
    }
    if (Array.isArray(b)) { if (!Array.isArray(a) || a.length !== b.length) { errores.push(ruta + '[]'); return; } b.forEach((x, i) => recorre(a[i], x, ruta + '[' + i + ']')); return; }
    if (b && typeof b === 'object') { if (!a || typeof a !== 'object') { errores.push(ruta); return; } Object.keys(b).forEach(k => recorre(a[k], b[k], ruta ? ruta + '.' + k : k)); return; }
    if (typeof a !== typeof b) errores.push(ruta);
  };
  recorre(nuevo, base, ''); return errores;
}

if (typeof module !== 'undefined') module.exports = {hashStr, mezcla, om, casoHeart, casoCurb, generaExamen, PL_EXAMEN, PLANTILLAS, TEMA_PL, GEN, nuevoReto, corrige, eligePlantilla, pendientesRepaso, prePost, ESQUEMA, DICCIONARIO, validaRegistro, agrega, validaLabs, pearson};
