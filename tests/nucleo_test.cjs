/* Pruebas del núcleo contra valores conocidos:  node tests/nucleo_test.cjs */
const N = require('../src/nucleo.js'); let f = 0; const ok = (c, m) => { if (!c) f++; console.log(c ? '✓' : '✕', m); };
const cerca = (a, b, t = 1e-6) => Math.abs(a - b) <= t;
/* HEART */
ok(N.heartEdad(44) === 0 && N.heartEdad(45) === 1 && N.heartEdad(65) === 2 && N.heartFR(0, false) === 0 && N.heartFR(2, false) === 1 && N.heartFR(0, true) === 2 && N.heartTrop(1) === 0 && N.heartTrop(3) === 1 && N.heartTrop(3.1) === 2, 'HEART: cortes de edad, factores de riesgo y troponina');
ok(N.heart(1, 0, 58, 2, false, 0.5) === 3 && N.heartCat(3) === 'bajo' && N.heartCat(4) === 'intermedio' && N.heartCat(7) === 'alto', 'HEART: ejemplo de 3 puntos y tramos');
/* QT */
ok(cerca(N.bazett(400, 60), 400) && Math.round(N.bazett(400, 90)) === 490 && Math.round(N.fridericia(400, 90)) === 458, 'QT: Bazett 490 ms y Fridericia 458 ms a 90 lpm');
ok(N.qtCat(449, false) === 'normal' && N.qtCat(450, false) === 'prolongado' && N.qtCat(459, true) === 'normal' && N.qtCat(510, false) === 'riesgo', 'QT: límites 450/460 y 500 ms');
/* CURB-65 */
const C = (o = {}) => ({conf: false, urea: 5, fr: 20, pas: 120, pad: 70, edad: 50, ...o});
ok(N.curb65(C()) === 0 && N.curb65(C({urea: 7})) === 0 && N.curb65(C({urea: 7.5})) === 1 && N.curb65(C({pad: 60})) === 1 && N.curb65(C({fr: 30, edad: 65, conf: true})) === 3, 'CURB-65: cortes de urea, diastólica, FR, edad y confusión');
ok(['domicilio', 'domicilio', 'breve', 'grave', 'uci', 'uci'].every((k, i) => N.curbCat(i) === k), 'CURB-65: destinos por puntuación');
/* Glasgow-Blatchford */
ok(N.gbsUrea(6.4) === 0 && N.gbsUrea(6.5) === 2 && N.gbsUrea(8) === 3 && N.gbsUrea(10) === 4 && N.gbsUrea(25) === 6, 'Glasgow-Blatchford: urea');
ok(N.gbsHb(12.5, false) === 1 && N.gbsHb(11, false) === 3 && N.gbsHb(11, true) === 1 && N.gbsHb(9, true) === 6 && N.gbsPas(105) === 1 && N.gbsPas(95) === 2 && N.gbsPas(85) === 3, 'Glasgow-Blatchford: hemoglobina por sexo y presión');
ok(N.gbs({mujer: false, urea: 7, hb: 14, pas: 125, fc: 80}) === 2 && N.gbs({mujer: true, urea: 5, hb: 13, pas: 130, fc: 105, melena: true, sincope: true}) === 4 && N.gbsBajo(1) && !N.gbsBajo(2), 'Glasgow-Blatchford: ejemplos y corte de la ESGE');
/* ictus */
ok(N.decisionIctus(3, 8) === 'ambos' && N.decisionIctus(3, 2) === 'fib' && N.decisionIctus(10, 6) === 'tev' && N.decisionIctus(10, 3) === 'ninguno' && N.decisionIctus(26, 7) === 'ninguno' && N.decisionIctus(4.5, 0) === 'fib', 'ictus: ventanas de 4,5 y 24 horas');
/* sepsis */
ok(N.qsofa(22, 15, 101) === 1 && N.qsofa(21, 14, 100) === 2 && N.qsofa(30, 10, 80) === 3 && N.shockSeptico(true, 3) && !N.shockSeptico(true, 1.8), 'qSOFA y shock séptico');
/* comunes */
ok(Math.abs(N.notaExamen([true, true, false, null]).nota - 10 * 1.75 / 4) < 1e-9, 'nota del simulacro: +1, −0,25 y 0');
const ev = N.bkt(0.2, true, 0.25); ok(ev > 0.2 && N.bkt(0.2, false, 0.25) < ev && N.conOlvido(0.9, 14) < 0.9, 'dominio: sube al acertar y baja con el tiempo');
const fi = N.filtraChivatazo('Piensa en la fórmula. La respuesta es 490 ms. ¿Qué harías tú?', [], [490]); ok(fi.quitadas === 1 && !/490/.test(fi.texto), 'el filtro quita la frase que revela la respuesta');
console.log(f ? f + ' FALLOS' : 'Todo correcto'); process.exit(f ? 1 : 0);
