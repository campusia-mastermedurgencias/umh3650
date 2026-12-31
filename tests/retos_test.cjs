/* Pruebas de los retos, del simulacro y del panel:  node tests/retos_test.cjs */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = ['curriculum.js', 'labs.js', 'nucleo.js', 'retos.js'].map(f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8')).join('\n;\n');
const ctx = vm.createContext({module: {exports: {}}, Math, Number, String, JSON, Object, Array, Set, Date, isFinite, Infinity, NaN, parseFloat, Error, console});
vm.runInContext(src + '\n;globalThis.X = {LABS, MISIONES, TEMAS, RA, CURSO, REFS, PLANTILLAS, TEMA_PL, nuevoReto, corrige, generaExamen, PL_EXAMEN, notaExamen, casoHeart, casoCurb, heart, heartCat, bazett, qtCat, curb65, curbCat, gbs, gbsUrea, decisionIctus, qsofa, shockSeptico, suma, prng, validaLabs, agrega, prePost, ESQUEMA};', ctx);
const X = ctx.X; let fallos = 0; const ok = (c, m) => { if (!c) fallos++; console.log(c ? '✓' : '✕', m); };
const rt = (x, l) => x === null || x === undefined ? '' : typeof x === 'number' ? String(x) : typeof x === 'string' ? x : Array.isArray(x) ? x.map(y => rt(y, l)).join(' · ') : x.j ? x.j.map(y => rt(y, l)).join('; ') : x.t ? fill(x.t[l], x.a, l) : x[l] !== undefined ? x[l] : JSON.stringify(x);
const fill = (s, a, l) => String(s).replace(/\{(\d+)\}/g, (m, i) => a && a[+i] !== undefined ? rt(a[+i], l) : m);
const labs = Object.keys(X.PLANTILLAS), temas = new Set(X.TEMAS.map(t => t.id)), P = [], N = 300; let total = 0;
ok(labs.length === 6 && labs.every(l => X.MISIONES.some(m => m.id === l)), 'seis laboratorios, uno por misión');
for (const lab of labs) {
  ok(JSON.stringify(Object.keys(X.LABS[lab].retos).sort()) === JSON.stringify(['pre', ...X.PLANTILLAS[lab]].sort()), lab + ': cada plantilla tiene textos y viceversa');
  for (const pl of ['pre', ...X.PLANTILLAS[lab]]) for (let s = 1; s <= N; s++) {
    total++; const r = X.nuevoReto(lab, pl, s * 7919), T = X.LABS[lab].retos[pl], q = m => P.push(`${lab}.${pl}#${s} ${m}`);
    if (JSON.stringify(r) !== JSON.stringify(X.nuevoReto(lab, pl, s * 7919))) q('no determinista');
    if (!temas.has(r.tema) || !X.MISIONES.find(m => m.id === lab).temas.includes(r.tema)) q('tema ' + r.tema);
    for (const l of ['es', 'en', 'pt']) for (const tx of [fill(T.enun[l], r.a, l), fill(T.sol[l], r.solA, l), ...T.pistas.map(p => fill(p[l], r.pistaA, l)), ...(r.opc || []).map(o => rt(o, l))]) if (!tx || /\{\d\}|undefined|NaN|\[object/.test(tx)) q(l + ' hueco: ' + tx);
    if (r.tipo === 'om') { if (new Set(r.opc.map(o => rt(o, 'es'))).size !== r.opc.length) q('opciones repetidas'); if (r.opc.length < 3) q('pocas opciones'); if (!X.corrige(r, r.ok).ok) q('correcta no pasa'); r.opc.forEach((_o, i) => { if (i !== r.ok && X.corrige(r, i).ok) q('mala pasa'); }); }
    else if (r.tipo === 'vf') { if (!X.corrige(r, r.ok).ok || X.corrige(r, !r.ok).ok) q('vf'); }
    else if (!isFinite(r.ok) || !X.corrige(r, String(r.ok).replace('.', ',')).ok || X.corrige(r, r.ok * 1.2 + 3).ok) q('num ' + r.ok);
  }
}
ok(!P.length, `${total} retos generados: deterministas, sin huecos en 3 idiomas, la correcta pasa y las demás no`); P.slice(0, 12).forEach(x => console.log('   ', x));
/* la posición de la correcta no delata la respuesta */
const pos = [0, 0, 0, 0]; for (let s = 1; s < 800; s++) pos[X.nuevoReto('neumonia', 'destino', s * 31).ok]++; ok(Math.min(...pos) > 140, 'la correcta se reparte entre las cuatro posiciones: ' + pos);
/* reglas de dominio frente a los retos generados */
let malH = 0; const cats = {}; for (let s = 1; s < 2000; s++) { const c = X.casoHeart(X.prng(s)), d = c.data; cats[X.heartCat(c.total)] = (cats[X.heartCat(c.total)] || 0) + 1; if (c.total !== X.heart(d.h, d.e, d.edad, d.nfr, d.ater, d.trop) || c.total !== X.suma(c.pts)) malH++; }
ok(!malH && Object.keys(cats).length === 3, 'HEART: casos coherentes en las tres categorías ' + JSON.stringify(cats));
let malC = 0; const dest = {}; for (let s = 1; s < 3000; s++) { const r = X.nuevoReto('neumonia', 'destino', s), d = r.data; dest[d.k] = (dest[d.k] || 0) + 1; if (X.curbCat(X.curb65(d)) !== d.k) malC++; }
ok(!malC && Object.values(dest).every(n => n > 100), 'CURB-65: los cuatro destinos aparecen y coinciden con la regla ' + JSON.stringify(dest));
let malG = 0; for (let s = 1; s < 2000; s++) { const r = X.nuevoReto('hda', 'gbs', s); if (X.gbs(r.data) !== r.ok) malG++; const u = X.nuevoReto('hda', 'urea', s); if (X.gbsUrea(u.data.u) !== u.opc[u.ok]) malG++; } ok(!malG, 'Glasgow-Blatchford: retos coherentes con la regla');
let malI = 0; const dec = {}; for (let s = 1; s < 2000; s++) { const d = X.nuevoReto('ictus', 'ventana', s).data; dec[d.k] = (dec[d.k] || 0) + 1; if (X.decisionIctus(d.h, d.s) !== d.k) malI++; } ok(!malI && Object.keys(dec).length === 4, 'ictus: las cuatro decisiones aparecen ' + JSON.stringify(dec));
let malQ = 0; for (let s = 1; s < 2000; s++) { const r = X.nuevoReto('sepsis', 'qOM', s), d = r.data; if (X.qsofa(d.fr, d.g, d.pas) !== r.opc[r.ok]) malQ++; const q = X.nuevoReto('ecg', 'qtcOM', s); if (new Set(q.opc.map(o => o.a[0])).size !== 4) malQ++; } ok(!malQ, 'qSOFA y QT corregido: la correcta coincide y las opciones son distintas');
ok(X.qtCat(455, true) === 'normal' && X.qtCat(455, false) === 'prolongado' && X.qtCat(501, true) === 'riesgo' && Math.round(X.bazett(400, 60)) === 400, 'QT: límites por sexo, 500 ms y Bazett a 60 lpm');
ok(X.shockSeptico(true, 2.1) && !X.shockSeptico(true, 2) && !X.shockSeptico(false, 6), 'shock séptico: vasopresor y lactato > 2');
/* examen */
let malEx = 0; for (let s = 1; s <= 40; s++) { const e = X.generaExamen(s * 101, 30), q = e.map(x => X.nuevoReto(x.lab, x.pl, x.seed)), k = new Set(q.map(x => x.lab + x.pl + JSON.stringify(x.a) + (x.a.length ? '' : rt(x.opc[x.ok], 'es')))); if (e.length !== 30 || k.size !== 30 || q.some(x => x.opc.length !== 4) || new Set(q.map(x => x.lab)).size !== 6) malEx++; }
ok(!malEx, '40 simulacros: 30 preguntas distintas, de 4 opciones y de los 6 laboratorios'); 
ok(X.notaExamen(Array(30).fill(true)).nota === 10 && X.notaExamen([...Array(15).fill(true), ...Array(15).fill(false)]).nota === 3.75 && X.notaExamen(Array(30).fill(false)).nota === 0, 'nota con −0,25 por fallo');
/* panel */
ok(X.validaLabs(JSON.parse(JSON.stringify(X.LABS))).length === 0, 'labs.json original válido'); const roto = JSON.parse(JSON.stringify(X.LABS)); roto.sepsis.retos.qOM.enun.en = 'x'; ok(X.validaLabs(roto).length > 0, 'labs.json sin huecos se rechaza');
const reg = {esquema: X.ESQUEMA, pid: 'a', eventos: [{v: 'respuesta', lab: 'heart', pl: 'pre', ok: true}], resumen: {pre: 50, post: 80, g: 0.6, dominio: {C1: 0.5}}}; const A = X.agrega([reg, reg, {x: 1}]); ok(A.n === 2 && A.descartados === 1 && A.post === 80, 'agregación de registros');
ok(X.RA.length === 4 && X.TEMAS.every(t => t.ra.every(x => X.RA.some(r => r.id === x))), 'temas enlazados a los RA de la guía');
console.log(fallos ? fallos + ' FALLOS' : 'Todo correcto'); process.exit(fallos ? 1 : 0);
