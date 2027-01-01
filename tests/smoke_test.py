"""Prueba de la interfaz de umh3650 con Chromium e IA simulada:  AXE=/ruta/axe.min.js python3 tests/smoke_test.py [carpeta_capturas]"""
import asyncio, json, os, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from forja_test import Harness
ROOT = pathlib.Path(__file__).resolve().parent.parent; CAP = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
AXE = pathlib.Path(os.environ.get('AXE', '/tmp/ax/node_modules/axe-core/axe.min.js')); LABS = ['heart', 'ecg', 'neumonia', 'hda', 'ictus', 'sepsis']; ok = True
def check(n, c, x=''):
    global ok; ok &= bool(c); print('✓' if c else '✕', n, x if not c else '')
FUGA = ''
EXPL = {'heart': 'Suma historia, ECG, edad, factores de riesgo y troponina en veces el límite; de 0 a 3 es riesgo bajo y 7 o más, alto con estrategia invasiva.', 'ecg': 'Se divide el QT por la raíz cuadrada del RR en segundos (60 entre la frecuencia); Bazett sobrecorrige con taquicardia; por encima de 500 hay riesgo de torsade.', 'neumonia': 'Confusión, urea por encima de 7, respiración de 30 o más, presión baja y 65 años; con 0 o 1 domicilio y con 4 o 5 valorar UCI.', 'hda': 'Se calcula sin endoscopia; la urea sube con la sangre digerida, la hemoglobina tiene cortes por sexo y con 0 o 1 cabe el manejo ambulatorio.', 'ictus': 'Con 5 o más sugiere oclusión de gran vaso; se cuenta desde la última vez visto bien; fibrinólisis hasta 4,5 h y trombectomía hasta 24 con imagen.', 'sepsis': 'Frecuencia respiratoria de 22, conciencia alterada en Glasgow y sistólica de 100; dos o más es riesgo; el shock pide vasopresor para 65 y lactato mayor de 2 mmol.'}
async def reply(prov, system, user, info): return ('t', 'Piensa en qué protege cada elemento del diseño. ' + FUGA + ' ¿Qué harías primero?')
async def axe(p, donde):
    await p.wait_for_timeout(600)                                         # fin de la transición de entrada
    if not AXE.exists(): return print('  (sin axe-core: accesibilidad no comprobada)')
    if not await p.evaluate("typeof axe!=='undefined'"): await p.evaluate(AXE.read_text())
    v = await p.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>v.id+': '+v.nodes.slice(0,3).map(n=>n.target.join(' ')+' '+(n.any[0]?.message||'')).join(' | ')))")
    check('accesibilidad AA: ' + donde, not v, '\n     ' + '\n     '.join(v))
async def main():
    global FUGA
    async with Harness(ROOT/'index.html', reply) as h:
        p = h.page; cap = lambda n: h.shot(str(CAP/(n + '.png'))) if CAP else asyncio.sleep(0)
        if CAP: CAP.mkdir(parents=True, exist_ok=True)
        check('CSP bloquea otros orígenes', await h.csp_bloquea()); check('español por defecto', await p.evaluate('LANG') == 'es'); check('no faltan traducciones', await h.faltan_traducciones() == [], str(await h.faltan_traducciones()))
        check('siete autores, cuatro con ORCID enlazado', await p.locator('.fa-autor').count() == 7 and await p.locator('.fa-autor a.fa-orcid').count() == 4); await cap('inicio'); await axe(p, 'inicio')
        await h.ctx.set_offline(True)                                   # todo lo que sigue, sin red
        for i, l in enumerate(LABS):
            await p.evaluate(f"go(hubDe('{l}'))"); check(f'{l}: simulador bloqueado hasta predecir', await p.locator(f'#sim-{l} .fa-velo').count() == 1)
            await p.locator(f'#reto-{l} [data-r]').first.click(); await p.click(f'#reto-{l} [data-conf="2"]'); await p.click(f'#reto-{l} [data-act=predice]')
            S = f'#sim-{l} '
            setv = lambda k, v: p.evaluate(f"(()=>{{const i=document.querySelector('{S}[data-k={k}]');i.value={v};i.dispatchEvent(new Event('input'))}})()")
            setv = lambda k, v: p.evaluate(f"(()=>{{const i=document.querySelector('{S}[data-k={k}]');i.value={v};i.dispatchEvent(new Event('input'))}})()")
            if l == 'heart':
                tx = await p.inner_text('#hOut'); check('HEART: 1 + 0 + 1 + 1 + 0 = 3, riesgo bajo', '3 / 10' in tx and 'Riesgo bajo' in tx, tx)
                await setv('trop', 5); tx = await p.inner_text('#hOut'); check('HEART: troponina × 5 suma 2 → intermedio', '5 / 10' in tx and 'intermedio' in tx, tx)
            elif l == 'ecg':
                tx = await p.inner_text('#qOut'); check('QT: 400 ms a 90 lpm → Bazett 490, Fridericia 458; prolongado en hombre', '490 ms' in tx and '458 ms' in tx and 'prolongado' in tx, tx[:300])
                await setv('fc', 60); check('QT: a 60 lpm Bazett = QT', '400 ms' in await p.inner_text('#qOut'))
            elif l == 'neumonia':
                check('CURB-65 de 2 → ingreso breve', 'ingreso breve' in await p.inner_text(S + '.fa-via-fin'))
                await setv('fr', 32); await setv('pad', 55); check('CURB-65 de 4 → valorar UCI', 'UCI' in await p.inner_text(S + '.fa-via-fin'))
            elif l == 'hda':
                check('Glasgow-Blatchford 2 con urea de 7 → ingreso', '2 o más' in await p.inner_text(S + '.fa-via-fin'))
                await setv('urea', 5); check('Glasgow-Blatchford 0 → manejo ambulatorio', 'ambulatorio' in await p.inner_text(S + '.fa-via-fin'))
                await p.check(S + '[data-c=a][data-ck=sincope]'); check('síncope suma 2 → ingreso', '2 o más' in await p.inner_text(S + '.fa-via-fin'))
            elif l == 'ictus':
                check('RACE 9 a las 3 h → fibrinólisis y trombectomía', 'trombectomía' in await p.inner_text(S + '.fa-via-fin') and 'Fibrinólisis' in await p.inner_text(S + '.fa-via-fin'))
                await setv('h', 10); check('a las 10 h → solo trombectomía con imagen', 'Fuera de ventana de fibrinólisis' in await p.inner_text(S + '.fa-via-fin'))
                await setv('h', 26); check('a las 26 h → fuera de ventana', 'ambos' in await p.inner_text(S + '.fa-via-fin'))
            elif l == 'sepsis':
                check('qSOFA 2 con FR 24 y PAS 95', 'qSOFA positivo' in await p.inner_text('#sQ'))
                await p.click(S + '[data-k=vaso][data-v="1"]'); check('vasopresor con lactato 1,8 → no es shock', 'No cumple' in await p.inner_text('#sS'))
                await setv('lac', 3.2); check('vasopresor y lactato 3,2 → shock séptico', 'Cumple la definición' in await p.inner_text('#sS'))
            await cap(f'lab{i+1}_{l}'); await axe(p, l + ' (simulador)')
            await p.click(f'#reto-{l} [data-act=comprobado]'); await p.fill(f'#expl-{l}', EXPL.get(l, 'Porque hay riesgo inmediato y cada minuto de tiempo cuenta, el sistema y los recursos deben ajustarse.')); await p.click(f'#reto-{l} [data-act=guardaExpl]')
            check(f'{l}: detecta conceptos', await p.locator(f'#exc-{l} .fa-chip.ok').count() >= 1); await p.click(f'#reto-{l} [data-act=aPractica]')
            for k in range(6):                                          # acierta seis retos
                tipo, sol = await p.evaluate(f"[lab('{l}').cur.reto.tipo, lab('{l}').cur.reto.ok]")
                if tipo == 'num': await p.fill(f'#num-{l}', str(sol).replace('.', ','))
                else: await p.click(f'#reto-{l} [data-r="{str(sol).lower()}"]')
                await p.click(f'#reto-{l} [data-act=responde]')
                if not await p.locator(f'#reto-{l} .fa-fb.ok').count(): check(f'{l}: reto {k} aceptado', False)
                if k < 5: await p.click(f'#reto-{l} [data-act=siguiente]')
            await axe(p, l + ' (práctica)')
        check('36 retos acertados y laboratorios completados', await p.evaluate('hechas().length') == 6)
        # examen
        await p.evaluate('go(HEX)'); await p.click('#exIni'); await cap('examen'); await axe(p, 'examen')
        for i in range(30):
            okk = await p.evaluate("preguntaEx(S.examen.qs[S.examen.resp.length]).ok")
            if i < 15: await p.click(f'[data-ex="{okk}"]'); await p.click('#exOk')
            elif i < 23: await p.click(f'[data-ex="{(okk+1)%4}"]'); await p.click('#exOk')
            else: await p.click('#exBl')
            if i == 10: await p.wait_for_timeout(500); await p.reload(); await p.wait_for_timeout(500); await p.evaluate('go(HEX)'); check('el examen continúa tras recargar', await p.evaluate('S.examen.resp.length') == 11)
        check('nota: 15 bien, 8 mal, 7 en blanco = 4,33', '4,33' in await p.inner_text('#exNota'), await p.inner_text('#exNota')); await cap('nota'); await axe(p, 'nota')
        for n, i in (('ruta', 1), ('progreso', 2), ('profesorado', 'HPROF')): await p.evaluate(f'go({i})'); await cap(n); await axe(p, n)
        await h.ctx.set_offline(False)
        # tutor: la IA intenta revelar la respuesta
        await p.evaluate("localStorage.setItem('ia_openai_key','sk-test');localStorage.setItem(APP+'_prov','openai');const L0=lab('neumonia');L0.cur={reto:nuevoReto('neumonia','destino',77),motivo:'nueva',shown:Date.now(),pistas:0,resp:null,res:null};go(hubDe('neumonia'))")
        FUGA = 'La respuesta es ' + await p.evaluate("okTxt(lab('neumonia').cur.reto)") + '.'
        await p.fill('#tin-neumonia', 'No sé, mi correo es ana@umh.es'); await p.click('#tutor-neumonia [data-tut=envia]'); await p.wait_for_selector('#mEnvio.on'); await p.check('#envioOk'); await p.click('#envioSi'); await h.esp("S.tutor.neumonia&&S.tutor.neumonia.msgs.length===2")
        tx = await p.inner_text('#tmsgs-neumonia'); check('el código quita la frase que revela la respuesta', 'La respuesta es' not in tx and 'cada elemento del diseño' in tx, tx); check('el correo sale enmascarado', 'ana@umh.es' not in h.seen[-1]['user']); check('el tutor tiene prohibido orientar casos reales', 'paciente real' in h.seen[-1]['system'])
        # idiomas: todas las pantallas
        for l in ('en', 'pt', 'es'):
            await h.idioma(l); mal = []
            for i in range(await p.evaluate('HPROF') + 1):
                await p.evaluate(f'go({i})'); tx = await p.evaluate("document.querySelector('.screen.on').innerText")
                if 'undefined' in tx or '[object' in tx or 'NaN' in tx or '∞' in tx: mal.append(i)
                if l == 'en' and any(w in tx for w in (' paciente', 'Laboratorio', 'Siguiente', ' fármaco', 'Dosis ', 'Elige')): mal.append((i, [w for w in (' paciente', 'Laboratorio', 'Siguiente', ' fármaco', 'Dosis ', 'Elige') if w in tx]))
            check(f'todas las pantallas en {l}', not mal, str(mal)); check(f'sin huecos de traducción ({l})', await h.faltan_traducciones() == [])
        cas = {}                                                        # casillas de los simuladores en cada idioma (regresión: rt(x, clave) las dejaba en español)
        for lg in ('es', 'en'):
            await h.idioma(lg); cas[lg] = []
            for l in LABS: await p.evaluate(f"go(hubDe('{l}'))"); cas[lg] += await p.evaluate(f"[...document.querySelectorAll('#sim-{l} .fa-chk')].map(e=>e.innerText.trim())")
        igual = [a for a, b in zip(cas['es'], cas['en']) if a == b]; check(f"casillas de los simuladores traducidas ({len(cas['en'])})", len(cas['es']) == len(cas['en']) and not igual, str(igual))
        await h.idioma('en'); await p.evaluate("go(hubDe('sepsis'))"); await cap('en_sepsis'); await h.idioma('es')
        # móvil
        await p.set_viewport_size({'width': 375, 'height': 800}); mal = []
        for i in range(await p.evaluate('HPROF') + 1):
            await p.evaluate(f'go({i})'); w = await p.evaluate('document.documentElement.scrollWidth')
            if w > 376: mal.append((i, w))
            if i in (0, 3, 4, 7): await cap(f'movil_{i}')
        check('sin desborde en móvil (375 px)', not mal, str(mal))
        await p.evaluate("S.labs={};guarda();go(0)"); await p.click('#btnEjemplo'); await p.wait_for_timeout(500); check('ejemplo de demostración', await p.evaluate('MODO_DEMO'))
        check('sin errores de página', not h.errors, str(h.errors[:5]))
        cdp = await h.ctx.new_cdp_session(p); await cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4}); await p.reload(); t = await p.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd"); check(f'gama baja (CPU ×4): lista en {t/1000:.1f} s', t < 3000)
    print('TODO CORRECTO' if ok else 'HAY FALLOS'); sys.exit(0 if ok else 1)
asyncio.run(main())
