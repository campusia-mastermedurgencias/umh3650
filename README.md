# umh3650 · Urgencias médicas en el área de urgencia hospitalaria I

Seis laboratorios interactivos y un simulacro de examen para la asignatura 3650 del Máster Universitario en Medicina de Urgencias-Emergencias (UMH). Un solo fichero (`index.html`) que funciona en el navegador, sin cuenta y sin clave de IA. En español, inglés y portugués.

**Usar la app:** https://campusia-mastermedurgencias.github.io/umh3650/

> **Para aprender, no para atender.** Los casos son ficticios y las escalas, ayudas para decidir. No sirve para decidir sobre pacientes reales ni debe contener datos de pacientes. Es una iniciativa de innovación docente, no una web oficial del máster.

## Qué hace

Cada laboratorio sigue el mismo ciclo: **predice**, **experimenta**, **explica** y **practica** con retos que genera y corrige el código. Hay uno por unidad de la guía (dos en la cardiovascular); el taller UpToDate no tiene laboratorio.

| Laboratorio | Simulador | Fuente |
|---|---|---|
| Dolor torácico | Escala HEART: historia, ECG, edad, factores de riesgo y troponina; riesgo y destino | Six et al. (2008) |
| QT corregido | Bazett frente a Fridericia según la frecuencia; límites por sexo y 500 ms | Rautaharju et al. (2009); Drew et al. (2010) |
| Neumonía | CURB-65 y destino: domicilio, ingreso breve, neumonía grave o UCI | Lim et al. (2003) |
| Hemorragia digestiva alta | Glasgow-Blatchford y manejo ambulatorio con 0 o 1 | Blatchford et al. (2000); Gralnek et al. (2021) |
| Código ictus | Escala RACE y ventanas de fibrinólisis y trombectomía | Pérez de la Ossa et al. (2014); Powers et al. (2019) |
| Sepsis | qSOFA y definición de shock séptico | Singer et al. (2016); Seymour et al. (2016) |

El **simulacro** sigue las reglas de la guía: preguntas de cuatro opciones con una sola válida, −0,25 por fallo y 0 en blanco. La guía no fija el número de preguntas; la app usa 30. El examen pesa el 60 % de la nota y la evaluación continua (foros y seminarios), el 40 %; hay que aprobar las dos partes. No es el examen oficial ni usa sus preguntas.

## Contenido y revisión

La guía de la UMH (curso 2026-27) no publica resultados de aprendizaje. La app usa como tales, copiados literalmente, sus tres objetivos y la competencia 6158. **Temas, casos, retos, pistas y textos son propuestas pendientes de revisión por el profesorado.** El panel del profesorado permite descargar `labs.json`, corregirlo y volver a cargarlo.

## IA y privacidad

La IA es opcional. Con la clave del estudiante se activa un tutor socrático inspirado en Kestin et al. (2025, doi:10.1038/s41598-025-97652-6); el código elimina las frases que revelan la respuesta. Todo se guarda en el navegador. Solo con el tutor sale hacia el proveedor el reto y lo que se escribe, con los datos personales enmascarados y tras un aviso.

## Límites

- Las escalas ayudan a decidir; la decisión depende también de la saturación, las comorbilidades, la imagen y el protocolo del servicio.
- La decisión del ictus es un esquema de ventanas: no revisa contraindicaciones ni sustituye a la imagen.
- La categoría del QT se aplica al QT corregido con Bazett.
- No se ha probado con estudiantes ni con claves de IA reales.

## Desarrollo

```bash
python3 build.py
node tests/nucleo_test.cjs && node tests/retos_test.cjs
python3 tests/smoke_test.py      # necesita Playwright; axe-core opcional
```

## Autoría

- Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)), Universidad Miguel Hernández de Elche
- José Manuel Ramos Rincón ([0000-0002-6501-9867](https://orcid.org/0000-0002-6501-9867)), Universidad Miguel Hernández de Elche
- María Matilde González Tejera (ORCID pendiente), Universidad Miguel Hernández de Elche
- María Ángeles Carbonell Torregrosa ([0000-0002-4418-8442](https://orcid.org/0000-0002-4418-8442)), Universidad Miguel Hernández de Elche
- Adriana Gil Rodrigo (ORCID pendiente), Universidad Miguel Hernández de Elche
- María Elena Díaz Fernández (ORCID pendiente), Universidad Miguel Hernández de Elche
- Pedro Llorens Soriano ([0000-0002-9291-7179](https://orcid.org/0000-0002-9291-7179)), Universidad Miguel Hernández de Elche (profesorado externo)

## Investigación

La app no produce por sí sola evidencia publicable. Para publicar resultados hacen falta la aprobación del OEP de la UMH, consentimiento informado y, idealmente, un prerregistro en OSF.

## Licencia

MIT. Véase `LICENSE`.
