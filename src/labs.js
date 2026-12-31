/* ══ Textos de los laboratorios: el «JSON del profesorado».
   Todo el texto docente de los 6 laboratorios vive aquí, en español, inglés y portugués. El profesorado puede descargarlo desde el panel
   («labs.json»), corregirlo y volver a cargarlo sin tocar el código: la app lo valida y lo guarda en este navegador.
   Huecos {0}, {1}…: los rellena el código con los datos de cada reto.
   Todo lo que no es literal de la guía UMH es una PROPUESTA pendiente de revisión por el profesorado (meta.aviso). Los casos son FICTICIOS.
   Las escalas ayudan a decidir, no deciden: mandan el protocolo del servicio y el juicio clínico. ══ */
const _ = (es, en, pt) => ({es, en, pt});
const LABS = {
  meta: {
    version: 1,
    aviso: _('Contenido docente propuesto por el equipo de desarrollo, pendiente de revisión por el profesorado. Los casos son ficticios.', 'Teaching content proposed by the development team, pending review by the teaching staff. Cases are fictional.', 'Conteúdo didático proposto pela equipa de desenvolvimento, pendente de revisão pelos docentes. Os casos são fictícios.'),
    modelo: _('Para aprender, no para atender: las escalas ayudan a decidir, pero mandan el protocolo de tu servicio y el juicio clínico.', 'For learning, not for patient care: scores help to decide, but your service’s protocol and clinical judgement come first.', 'Para aprender, não para atender: as escalas ajudam a decidir, mas mandam o protocolo do seu serviço e o juízo clínico.'),
    vf: {v: _('Verdadero', 'True', 'Verdadeiro'), f: _('Falso', 'False', 'Falso')}
  },

  /* ── 1 · Dolor torácico: escala HEART ── */
  heart: {
    ciclo: {
      experimenta: _('Sube un componente cada vez y mira cuándo cambia de categoría. Compara a un paciente joven con troponina alta y a uno mayor con troponina normal.', 'Raise one component at a time and see when the category changes. Compare a young patient with high troponin and an older one with normal troponin.', 'Suba um componente de cada vez e veja quando muda de categoria. Compare um doente jovem com troponina alta e um mais velho com troponina normal.'),
      explica: _('Explica qué cinco elementos suma la escala HEART, cómo puntúan la edad y la troponina, y qué se hace en cada categoría de riesgo.', 'Explain which five elements the HEART score adds up, how age and troponin score, and what is done in each risk category.', 'Explique que cinco elementos soma a escala HEART, como pontuam a idade e a troponina, e o que se faz em cada categoria de risco.'),
      conceptos: [
        {id: 'cinco', txt: _('historia, ECG, edad, riesgo, troponina', 'history, ECG, age, risk, troponin', 'história, ECG, idade, risco, troponina'), sin: _(['historia', 'ecg', 'edad', 'factores', 'troponina'], ['history', 'ecg', 'age', 'risk factor', 'troponin'], ['história', 'ecg', 'idade', 'fatores', 'troponina'])},
        {id: 'trop', txt: _('troponina en múltiplos del límite', 'troponin in multiples of the limit', 'troponina em múltiplos do limite'), sin: _(['troponina', 'veces', 'límite', 'limite'], ['troponin', 'times', 'limit'], ['troponina', 'vezes', 'limite'])},
        {id: 'bajo', txt: _('0 a 3: riesgo bajo', '0 to 3: low risk', '0 a 3: risco baixo'), sin: _(['bajo', '0 a 3', 'alta'], ['low', '0 to 3', 'discharge'], ['baixo', '0 a 3', 'alta'])},
        {id: 'alto', txt: _('7 o más: riesgo alto', '7 or more: high risk', '7 ou mais: risco alto'), sin: _(['alto', 'invasiv', '7'], ['high', 'invasive', '7'], ['alto', 'invasiv', '7'])}
      ]
    },
    historia: [_('Poco sospechosa', 'Slightly suspicious', 'Pouco suspeita'), _('Moderadamente sospechosa', 'Moderately suspicious', 'Moderadamente suspeita'), _('Muy sospechosa', 'Highly suspicious', 'Muito suspeita')],
    ecg: [_('Normal', 'Normal', 'Normal'), _('Alteraciones inespecíficas de la repolarización', 'Non-specific repolarisation disturbance', 'Alterações inespecíficas da repolarização'), _('Desviación significativa del ST', 'Significant ST deviation', 'Desvio significativo do ST')],
    categorias: {
      bajo: _('Riesgo bajo (0 a 3): valorar el alta precoz', 'Low risk (0 to 3): consider early discharge', 'Risco baixo (0 a 3): considerar a alta precoce'),
      intermedio: _('Riesgo intermedio (4 a 6): observación y pruebas', 'Intermediate risk (4 to 6): observation and tests', 'Risco intermédio (4 a 6): observação e exames'),
      alto: _('Riesgo alto (7 a 10): estrategia invasiva precoz', 'High risk (7 to 10): early invasive strategy', 'Risco alto (7 a 10): estratégia invasiva precoce')
    },
    caso: _('Dolor torácico. Historia {0}; ECG: {1}; {2} años; {3} factores de riesgo{4}; troponina {5} veces el límite superior normal.', 'Chest pain. History {0}; ECG: {1}; aged {2}; {3} risk factors{4}; troponin {5} times the upper reference limit.', 'Dor torácica. História {0}; ECG: {1}; {2} anos; {3} fatores de risco{4}; troponina {5} vezes o limite superior normal.'),
    ater: _(', con enfermedad aterosclerótica conocida', ', with known atherosclerotic disease', ', com doença aterosclerótica conhecida'),
    sinAter: _(', sin enfermedad aterosclerótica conocida', ', with no known atherosclerotic disease', ', sem doença aterosclerótica conhecida'),
    catTxt: _('Paciente con dolor torácico y {0} puntos en la escala HEART. ¿En qué categoría está?', 'A patient with chest pain and a HEART score of {0}. Which category is it?', 'Doente com dor torácica e {0} pontos na escala HEART. Em que categoria está?'),
    afirma: [
      {v: true, txt: _('En la escala HEART, tener 65 años o más suma 2 puntos.', 'In the HEART score, being 65 or older adds 2 points.', 'Na escala HEART, ter 65 anos ou mais soma 2 pontos.'), por: _('De 45 a 64 suma 1 y por debajo de 45, 0.', 'From 45 to 64 it adds 1 and below 45, 0.', 'Dos 45 aos 64 soma 1 e abaixo de 45, 0.')},
      {v: true, txt: _('La enfermedad aterosclerótica conocida puntúa 2 en factores de riesgo, aunque no haya otros.', 'Known atherosclerotic disease scores 2 for risk factors, even with no others.', 'A doença aterosclerótica conhecida pontua 2 em fatores de risco, mesmo sem outros.'), por: _('Equivale a tener 3 o más factores de riesgo.', 'It is equivalent to having 3 or more risk factors.', 'Equivale a ter 3 ou mais fatores de risco.')},
      {v: false, txt: _('Una escala HEART de 2 descarta un síndrome coronario agudo.', 'A HEART score of 2 rules out acute coronary syndrome.', 'Uma escala HEART de 2 exclui uma síndrome coronária aguda.'), por: _('Indica riesgo bajo, no riesgo cero.', 'It indicates low risk, not zero risk.', 'Indica risco baixo, não risco zero.')},
      {v: false, txt: _('En la escala HEART, una troponina dos veces por encima del límite suma 2 puntos.', 'In the HEART score, a troponin twice the upper limit adds 2 points.', 'Na escala HEART, uma troponina duas vezes acima do limite soma 2 pontos.'), por: _('Entre 1 y 3 veces suma 1; más de 3 veces, 2.', 'Between 1 and 3 times adds 1; more than 3 times, 2.', 'Entre 1 e 3 vezes soma 1; mais de 3 vezes, 2.')},
      {v: true, txt: _('Una desviación significativa del ST puntúa 2 en el apartado del ECG.', 'Significant ST deviation scores 2 on the ECG item.', 'Um desvio significativo do ST pontua 2 no item do ECG.'), por: _('Es la máxima puntuación de ese apartado.', 'It is the maximum score for that item.', 'É a pontuação máxima desse item.')}
    ],
    preOps: [_('Bajo: 3 puntos', 'Low: 3 points', 'Baixo: 3 pontos'), _('Intermedio: 4 puntos', 'Intermediate: 4 points', 'Intermédio: 4 pontos'), _('Alto: 7 puntos', 'High: 7 points', 'Alto: 7 pontos')],
    retos: {
      pre: {enun: _('Hombre de 58 años, historia moderadamente sospechosa, ECG normal, hipertenso y fumador, troponina normal. ¿Qué riesgo da la escala HEART?', 'Man aged 58, moderately suspicious history, normal ECG, hypertensive and a smoker, normal troponin. What risk does the HEART score give?', 'Homem de 58 anos, história moderadamente suspeita, ECG normal, hipertenso e fumador, troponina normal. Que risco dá a escala HEART?'),
        pistas: [_('Historia 1, ECG 0, edad 1, factores de riesgo 1, troponina 0.', 'History 1, ECG 0, age 1, risk factors 1, troponin 0.', 'História 1, ECG 0, idade 1, fatores de risco 1, troponina 0.')],
        sol: _('{0}: 1 + 0 + 1 + 1 + 0.', '{0}: 1 + 0 + 1 + 1 + 0.', '{0}: 1 + 0 + 1 + 1 + 0.')},
      heart: {enun: _('{0} ¿Cuánto suma la escala HEART?', '{0} What is the HEART score?', '{0} Quanto soma a escala HEART?'),
        pistas: [_('Edad: menos de 45 = 0, 45 a 64 = 1, 65 o más = 2. Troponina: hasta el límite = 0, de 1 a 3 veces = 1, más de 3 veces = 2.', 'Age: under 45 = 0, 45 to 64 = 1, 65 or over = 2. Troponin: up to the limit = 0, 1 to 3 times = 1, over 3 times = 2.', 'Idade: menos de 45 = 0, 45 a 64 = 1, 65 ou mais = 2. Troponina: até ao limite = 0, de 1 a 3 vezes = 1, mais de 3 vezes = 2.')],
        sol: _('{0} + {1} + {2} + {3} + {4} = {5}.', '{0} + {1} + {2} + {3} + {4} = {5}.', '{0} + {1} + {2} + {3} + {4} = {5}.')},
      heartOM: {enun: _('{0} ¿Cuánto suma la escala HEART?', '{0} What is the HEART score?', '{0} Quanto soma a escala HEART?'),
        pistas: [_('Suma los cinco apartados, de 0 a 2 cada uno.', 'Add the five items, 0 to 2 each.', 'Some os cinco itens, de 0 a 2 cada um.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      cat: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Tramos: 0 a 3, 4 a 6 y 7 a 10.', 'Bands: 0 to 3, 4 to 6 and 7 to 10.', 'Faixas: 0 a 3, 4 a 6 e 7 a 10.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa cómo puntúa cada apartado.', 'Go over how each item scores.', 'Reveja como pontua cada item.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 2 · ECG: QT corregido ── */
  ecg: {
    ciclo: {
      experimenta: _('Deja el QT fijo y sube la frecuencia: mira cómo se separan Bazett y Fridericia. Después cambia de hombre a mujer.', 'Keep the QT fixed and raise the heart rate: see how Bazett and Fridericia diverge. Then switch from man to woman.', 'Deixe o QT fixo e suba a frequência: veja como Bazett e Fridericia se afastam. Depois mude de homem para mulher.'),
      explica: _('Explica por qué hay que corregir el QT por la frecuencia, cómo se hace con la fórmula de Bazett y por qué sobrecorrige con frecuencias altas.', 'Explain why the QT must be corrected for heart rate, how the Bazett formula does it and why it overcorrects at high rates.', 'Explique porque é preciso corrigir o QT pela frequência, como se faz com a fórmula de Bazett e porque sobrecorrige com frequências altas.'),
      conceptos: [
        {id: 'rr', txt: _('el RR en segundos', 'the RR in seconds', 'o RR em segundos'), sin: _(['rr', 'segundo', '60'], ['rr', 'second', '60'], ['rr', 'segundo', '60'])},
        {id: 'raiz', txt: _('raíz cuadrada en Bazett', 'square root in Bazett', 'raiz quadrada em Bazett'), sin: _(['raiz', 'raíz', 'bazett', 'cuadrada'], ['root', 'bazett', 'square'], ['raiz', 'bazett', 'quadrada'])},
        {id: 'sobre', txt: _('Bazett sobrecorrige con taquicardia', 'Bazett overcorrects in tachycardia', 'Bazett sobrecorrige com taquicardia'), sin: _(['sobrecorr', 'taquicard', 'fridericia', 'frecuencia alta'], ['overcorrect', 'tachycard', 'fridericia', 'high rate'], ['sobrecorr', 'taquicard', 'fridericia', 'frequência alta'])},
        {id: 'torsade', txt: _('más de 500 ms: riesgo de torsade', 'over 500 ms: torsade risk', 'mais de 500 ms: risco de torsade'), sin: _(['500', 'torsade', 'arritmia'], ['500', 'torsade', 'arrhythm'], ['500', 'torsade', 'arritmia'])}
      ]
    },
    categorias: {
      normal: _('QT corregido normal', 'Normal corrected QT', 'QT corrigido normal'),
      prolongado: _('QT corregido prolongado', 'Prolonged corrected QT', 'QT corrigido prolongado'),
      riesgo: _('QT corregido por encima de 500 ms: riesgo de torsade de pointes', 'Corrected QT above 500 ms: risk of torsade de pointes', 'QT corrigido acima de 500 ms: risco de torsade de pointes')
    },
    sexos: {h: _('Hombre', 'Man', 'Homem'), m: _('Mujer', 'Woman', 'Mulher')},
    qtcTxt: _('ECG con QT de {0} ms y frecuencia cardiaca de {1} lpm. ¿Cuál es el QT corregido con la fórmula de Bazett, en ms?', 'ECG with a QT of {0} ms and a heart rate of {1} bpm. What is the corrected QT with the Bazett formula, in ms?', 'ECG com QT de {0} ms e frequência cardíaca de {1} bpm. Qual é o QT corrigido com a fórmula de Bazett, em ms?'),
    rrTxt: _('Frecuencia cardiaca de {0} lpm. ¿Cuánto dura el intervalo RR, en segundos?', 'Heart rate of {0} bpm. How long is the RR interval, in seconds?', 'Frequência cardíaca de {0} bpm. Quanto dura o intervalo RR, em segundos?'),
    prolTxt: _('{0} con un QT corregido de {1} ms. ¿Está prolongado según las recomendaciones de la AHA (450 ms en hombres y 460 ms en mujeres)?', '{0} with a corrected QT of {1} ms. Is it prolonged according to the AHA recommendations (450 ms in men and 460 ms in women)?', '{0} com um QT corrigido de {1} ms. Está prolongado segundo as recomendações da AHA (450 ms em homens e 460 ms em mulheres)?'),
    afirma: [
      {v: true, txt: _('Con la fórmula de Bazett, a 60 lpm el QT corregido es igual al QT medido.', 'With the Bazett formula, at 60 bpm the corrected QT equals the measured QT.', 'Com a fórmula de Bazett, a 60 bpm o QT corrigido é igual ao QT medido.'), por: _('El RR es 1 s y su raíz cuadrada, 1.', 'The RR is 1 s and its square root is 1.', 'O RR é 1 s e a sua raiz quadrada, 1.')},
      {v: true, txt: _('La fórmula de Bazett tiende a sobrecorregir el QT con frecuencias altas.', 'The Bazett formula tends to overcorrect the QT at high heart rates.', 'A fórmula de Bazett tende a sobrecorrigir o QT com frequências altas.'), por: _('Por eso se usa también la de Fridericia, con raíz cúbica.', 'That is why Fridericia’s, with a cube root, is also used.', 'Por isso usa-se também a de Fridericia, com raiz cúbica.')},
      {v: false, txt: _('El QT se mide desde el inicio de la onda P hasta el final de la onda T.', 'The QT is measured from the start of the P wave to the end of the T wave.', 'O QT mede-se desde o início da onda P até ao fim da onda T.'), por: _('Se mide desde el inicio del QRS.', 'It is measured from the start of the QRS.', 'Mede-se desde o início do QRS.')},
      {v: true, txt: _('Un QT corregido por encima de 500 ms se asocia a un riesgo alto de torsade de pointes.', 'A corrected QT above 500 ms is associated with a high risk of torsade de pointes.', 'Um QT corrigido acima de 500 ms associa-se a um risco alto de torsade de pointes.'), por: _('Es el umbral que usa la declaración de la AHA y la ACCF (Drew et al., 2010).', 'It is the threshold used by the AHA/ACCF statement (Drew et al., 2010).', 'É o limiar usado pela declaração da AHA e da ACCF (Drew et al., 2010).')},
      {v: false, txt: _('El límite del QT corregido es el mismo para hombres y mujeres.', 'The corrected QT limit is the same for men and women.', 'O limite do QT corrigido é o mesmo para homens e mulheres.'), por: _('En mujeres es algo más alto: 460 ms frente a 450 ms.', 'In women it is slightly higher: 460 ms versus 450 ms.', 'Nas mulheres é um pouco mais alto: 460 ms face a 450 ms.')}
    ],
    preOps: [_('Unos 490 ms: prolongado', 'About 490 ms: prolonged', 'Cerca de 490 ms: prolongado'), _('400 ms: normal', '400 ms: normal', '400 ms: normal'), _('Unos 330 ms: corto', 'About 330 ms: short', 'Cerca de 330 ms: curto')],
    retos: {
      pre: {enun: _('Hombre con un QT medido de 400 ms y frecuencia cardiaca de 90 lpm. ¿Qué QT corregido da la fórmula de Bazett?', 'Man with a measured QT of 400 ms and a heart rate of 90 bpm. What corrected QT does the Bazett formula give?', 'Homem com QT medido de 400 ms e frequência cardíaca de 90 bpm. Que QT corrigido dá a fórmula de Bazett?'),
        pistas: [_('RR = 60 ÷ 90 = 0,67 s; su raíz cuadrada es 0,82.', 'RR = 60 ÷ 90 = 0.67 s; its square root is 0.82.', 'RR = 60 ÷ 90 = 0,67 s; a sua raiz quadrada é 0,82.')],
        sol: _('{0}: 400 ÷ 0,82 = 490 ms.', '{0}: 400 ÷ 0.82 = 490 ms.', '{0}: 400 ÷ 0,82 = 490 ms.')},
      qtc: {enun: _('{0}', '{0}', '{0}'), pistas: [_('QTc = QT ÷ √RR, con RR = 60 ÷ frecuencia.', 'QTc = QT ÷ √RR, with RR = 60 ÷ rate.', 'QTc = QT ÷ √RR, com RR = 60 ÷ frequência.')], sol: _('RR = {0} s; {1} ÷ √{0} = {2} ms.', 'RR = {0} s; {1} ÷ √{0} = {2} ms.', 'RR = {0} s; {1} ÷ √{0} = {2} ms.')},
      qtcOM: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Tres opciones salen de errores típicos: dividir por el RR sin raíz, multiplicar en vez de dividir o usar la raíz cúbica (Fridericia).', 'Three options come from typical mistakes: dividing by the RR without the root, multiplying instead of dividing, or using the cube root (Fridericia).', 'Três opções resultam de erros típicos: dividir pelo RR sem raiz, multiplicar em vez de dividir ou usar a raiz cúbica (Fridericia).')], sol: _('{0} ms.', '{0} ms.', '{0} ms.')},
      rr: {enun: _('{0}', '{0}', '{0}'), pistas: [_('RR = 60 ÷ frecuencia.', 'RR = 60 ÷ rate.', 'RR = 60 ÷ frequência.')], sol: _('60 ÷ {0} = {1} s.', '60 ÷ {0} = {1} s.', '60 ÷ {0} = {1} s.')},
      prol: {enun: _('{0}', '{0}', '{0}'), pistas: [_('El límite cambia con el sexo.', 'The limit depends on sex.', 'O limite muda com o sexo.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa cómo se mide y se corrige el QT.', 'Go over how the QT is measured and corrected.', 'Reveja como se mede e corrige o QT.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 3 · Neumonía: CURB-65 ── */
  neumonia: {
    ciclo: {
      experimenta: _('Sube la urea por encima de 7 mmol/L, baja la presión diastólica hasta 60 y cambia la edad. Mira cómo cambia el destino con cada punto.', 'Raise urea above 7 mmol/L, lower the diastolic pressure to 60 and change the age. See how the disposition changes with each point.', 'Suba a ureia acima de 7 mmol/L, baixe a pressão diastólica até 60 e mude a idade. Veja como muda o destino com cada ponto.'),
      explica: _('Explica qué significan las letras de CURB-65, qué cortes tiene cada criterio y qué destino corresponde a cada puntuación.', 'Explain what the letters of CURB-65 stand for, what cut-offs each criterion has and what disposition goes with each score.', 'Explique o que significam as letras de CURB-65, que cortes tem cada critério e que destino corresponde a cada pontuação.'),
      conceptos: [
        {id: 'letras', txt: _('confusión, urea, respiración, presión, 65', 'confusion, urea, respiration, pressure, 65', 'confusão, ureia, respiração, pressão, 65'), sin: _(['confus', 'urea', 'respirat', 'presion', 'presión', '65'], ['confusion', 'urea', 'respiratory', 'pressure', '65'], ['confus', 'ureia', 'respirat', 'pressão', '65'])},
        {id: 'cortes', txt: _('urea > 7 y FR ≥ 30', 'urea > 7 and RR ≥ 30', 'ureia > 7 e FR ≥ 30'), sin: _(['7', '30', 'mmol'], ['7', '30', 'mmol'], ['7', '30', 'mmol'])},
        {id: 'domicilio', txt: _('0 o 1: domicilio', '0 or 1: home', '0 ou 1: domicílio'), sin: _(['domicil', 'casa', 'ambulator'], ['home', 'outpatient', 'ambulatory'], ['domicíl', 'casa', 'ambulator'])},
        {id: 'uci', txt: _('4 o 5: valorar UCI', '4 or 5: consider ICU', '4 ou 5: considerar UCI'), sin: _(['uci', 'intensiv', 'grave'], ['icu', 'intensive', 'severe'], ['uci', 'intensiv', 'grave'])}
      ]
    },
    destinos: {
      domicilio: _('0 o 1: tratamiento en domicilio', '0 or 1: treatment at home', '0 ou 1: tratamento no domicílio'),
      breve: _('2: ingreso breve o supervisión hospitalaria', '2: short admission or hospital-supervised care', '2: internamento breve ou supervisão hospitalar'),
      grave: _('3: ingreso como neumonía grave', '3: admit as severe pneumonia', '3: internamento como pneumonia grave'),
      uci: _('4 o 5: neumonía grave, valorar UCI', '4 or 5: severe pneumonia, consider ICU', '4 ou 5: pneumonia grave, considerar UCI')
    },
    caso: _('Neumonía en un paciente de {0} años; {1}; urea {2} mmol/L; frecuencia respiratoria {3}/min; presión {4}/{5} mmHg.', 'Pneumonia in a patient aged {0}; {1}; urea {2} mmol/L; respiratory rate {3}/min; blood pressure {4}/{5} mmHg.', 'Pneumonia num doente de {0} anos; {1}; ureia {2} mmol/L; frequência respiratória {3}/min; pressão {4}/{5} mmHg.'),
    conf: {si: _('confuso', 'confused', 'confuso'), no: _('orientado', 'oriented', 'orientado')},
    afirma: [
      {v: true, txt: _('En CURB-65, una presión diastólica de 60 mmHg o menos suma un punto aunque la sistólica sea normal.', 'In CURB-65, a diastolic pressure of 60 mmHg or less scores a point even if the systolic is normal.', 'Na CURB-65, uma pressão diastólica de 60 mmHg ou menos soma um ponto mesmo que a sistólica seja normal.'), por: _('El criterio es sistólica menor de 90 o diastólica de 60 o menos.', 'The criterion is systolic below 90 or diastolic 60 or less.', 'O critério é sistólica inferior a 90 ou diastólica de 60 ou menos.')},
      {v: true, txt: _('La urea de CURB-65 se mide en mmol/L y el corte es 7.', 'CURB-65 urea is measured in mmol/L and the cut-off is 7.', 'A ureia da CURB-65 mede-se em mmol/L e o corte é 7.'), por: _('Equivale a unos 42 mg/dL de urea.', 'It is about 42 mg/dL of urea.', 'Equivale a cerca de 42 mg/dL de ureia.')},
      {v: false, txt: _('Con CURB-65 de 1, todo paciente con neumonía debe ingresar.', 'With a CURB-65 of 1, every pneumonia patient must be admitted.', 'Com CURB-65 de 1, todo o doente com pneumonia deve ser internado.'), por: _('Suele poder tratarse en domicilio si no hay otros motivos de ingreso.', 'They can usually be treated at home if there are no other reasons to admit.', 'Costuma poder tratar-se no domicílio se não houver outros motivos de internamento.')},
      {v: false, txt: _('En CURB-65 cuenta una frecuencia respiratoria de 25 por minuto.', 'In CURB-65 a respiratory rate of 25 per minute counts.', 'Na CURB-65 conta uma frequência respiratória de 25 por minuto.'), por: _('El corte es 30 o más.', 'The cut-off is 30 or more.', 'O corte é 30 ou mais.')},
      {v: true, txt: _('CURB-65 es una ayuda: la hipoxemia o la situación social pueden justificar el ingreso con puntuación baja.', 'CURB-65 is an aid: hypoxaemia or the social situation may justify admission with a low score.', 'A CURB-65 é uma ajuda: a hipoxemia ou a situação social podem justificar o internamento com pontuação baixa.'), por: _('La escala no recoge la saturación ni el contexto.', 'The score does not include saturation or context.', 'A escala não inclui a saturação nem o contexto.')}
    ],
    preOps: [_('2: ingreso breve o supervisión hospitalaria', '2: short admission or hospital supervision', '2: internamento breve ou supervisão hospitalar'), _('1: domicilio', '1: home', '1: domicílio'), _('4: valorar UCI', '4: consider ICU', '4: considerar UCI')],
    retos: {
      pre: {enun: _('Neumonía en una mujer de 78 años, orientada, urea 9 mmol/L, frecuencia respiratoria 24, presión 130/75. ¿Qué CURB-65 tiene y qué se hace?', 'Pneumonia in a woman aged 78, oriented, urea 9 mmol/L, respiratory rate 24, blood pressure 130/75. What is her CURB-65 and what is done?', 'Pneumonia numa mulher de 78 anos, orientada, ureia 9 mmol/L, frequência respiratória 24, pressão 130/75. Que CURB-65 tem e o que se faz?'),
        pistas: [_('Urea por encima de 7 y edad de 65 o más.', 'Urea above 7 and age 65 or over.', 'Ureia acima de 7 e idade de 65 ou mais.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      curb: {enun: _('{0} ¿Cuánto suma CURB-65?', '{0} What is the CURB-65 score?', '{0} Quanto soma a CURB-65?'), pistas: [_('Confusión; urea > 7; FR ≥ 30; sistólica < 90 o diastólica ≤ 60; 65 años o más.', 'Confusion; urea > 7; RR ≥ 30; systolic < 90 or diastolic ≤ 60; 65 or older.', 'Confusão; ureia > 7; FR ≥ 30; sistólica < 90 ou diastólica ≤ 60; 65 anos ou mais.')], sol: _('CURB-65 = {0}.', 'CURB-65 = {0}.', 'CURB-65 = {0}.')},
      destino: {enun: _('{0} ¿Qué destino corresponde según CURB-65?', '{0} Which disposition does CURB-65 suggest?', '{0} Que destino corresponde segundo a CURB-65?'), pistas: [_('Calcula la puntuación y busca su tramo: 0-1, 2, 3, 4-5.', 'Calculate the score and find its band: 0-1, 2, 3, 4-5.', 'Calcule a pontuação e procure a sua faixa: 0-1, 2, 3, 4-5.')], sol: _('CURB-65 = {0}: {1}.', 'CURB-65 = {0}: {1}.', 'CURB-65 = {0}: {1}.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa los cortes de cada letra.', 'Go over the cut-offs for each letter.', 'Reveja os cortes de cada letra.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 4 · Hemorragia digestiva alta: Glasgow-Blatchford ── */
  hda: {
    ciclo: {
      experimenta: _('Empieza con todo normal y sube un parámetro cada vez. Busca qué cambio basta para que el paciente deje de poder irse a casa.', 'Start with everything normal and raise one parameter at a time. Find which change is enough for the patient no longer to be able to go home.', 'Comece com tudo normal e suba um parâmetro de cada vez. Procure que mudança basta para que o doente deixe de poder ir para casa.'),
      explica: _('Explica qué mide la escala de Glasgow-Blatchford, por qué no necesita endoscopia y qué puntuación permite el tratamiento ambulatorio.', 'Explain what the Glasgow-Blatchford score measures, why it does not need endoscopy and which score allows outpatient management.', 'Explique o que mede a escala de Glasgow-Blatchford, porque não precisa de endoscopia e que pontuação permite o tratamento ambulatório.'),
      conceptos: [
        {id: 'sin', txt: _('sin endoscopia, antes de ella', 'without endoscopy, before it', 'sem endoscopia, antes dela'), sin: _(['endoscop', 'antes', 'clinic', 'analit'], ['endoscop', 'before', 'clinical', 'laborat'], ['endoscop', 'antes', 'clínic', 'análise'])},
        {id: 'urea', txt: _('la urea sube con la sangre digerida', 'urea rises with digested blood', 'a ureia sobe com o sangue digerido'), sin: _(['urea', 'bun', 'digerid'], ['urea', 'bun', 'digested'], ['ureia', 'bun', 'digerid'])},
        {id: 'hb', txt: _('hemoglobina distinta por sexo', 'haemoglobin differs by sex', 'hemoglobina diferente por sexo'), sin: _(['hemoglobina', 'sexo', 'mujer', 'hombre'], ['haemoglobin', 'hemoglobin', 'sex', 'women', 'men'], ['hemoglobina', 'sexo', 'mulher', 'homem'])},
        {id: 'bajo', txt: _('0 o 1: manejo ambulatorio', '0 or 1: outpatient management', '0 ou 1: tratamento ambulatório'), sin: _(['ambulator', 'alta', 'casa', '0 o 1', 'domicil'], ['outpatient', 'discharge', 'home', '0 or 1'], ['ambulatór', 'alta', 'casa', '0 ou 1', 'domicíl'])}
      ]
    },
    antecedentes: {
      melena: _('Melenas', 'Melaena', 'Melenas'), sincope: _('Síncope', 'Syncope', 'Síncope'),
      hepato: _('Hepatopatía', 'Liver disease', 'Hepatopatia'), icc: _('Insuficiencia cardiaca', 'Heart failure', 'Insuficiência cardíaca')
    },
    caso: _('Hemorragia digestiva alta en {0}. Urea {1} mmol/L; hemoglobina {2} g/dL; presión sistólica {3} mmHg; pulso {4} lpm; {5}.', 'Upper GI bleeding in {0}. Urea {1} mmol/L; haemoglobin {2} g/dL; systolic pressure {3} mmHg; pulse {4} bpm; {5}.', 'Hemorragia digestiva alta em {0}. Ureia {1} mmol/L; hemoglobina {2} g/dL; pressão sistólica {3} mmHg; pulso {4} bpm; {5}.'),
    quien: {h: _('un hombre', 'a man', 'um homem'), m: _('una mujer', 'a woman', 'uma mulher')},
    sinAnt: _('sin melenas, síncope, hepatopatía ni insuficiencia cardiaca', 'no melaena, syncope, liver disease or heart failure', 'sem melenas, síncope, hepatopatia nem insuficiência cardíaca'),
    ureaTxt: _('En la escala de Glasgow-Blatchford, ¿cuántos puntos suma una urea de {0} mmol/L?', 'In the Glasgow-Blatchford score, how many points does a urea of {0} mmol/L add?', 'Na escala de Glasgow-Blatchford, quantos pontos soma uma ureia de {0} mmol/L?'),
    bajoTxt: _('Paciente con hemorragia digestiva alta y {0} puntos de Glasgow-Blatchford. ¿Puede valorarse el manejo ambulatorio según la guía ESGE de 2021?', 'A patient with upper GI bleeding and a Glasgow-Blatchford score of {0}. Can outpatient management be considered according to the 2021 ESGE guideline?', 'Doente com hemorragia digestiva alta e {0} pontos de Glasgow-Blatchford. Pode considerar-se o tratamento ambulatório segundo a guia ESGE de 2021?'),
    afirma: [
      {v: true, txt: _('La escala de Glasgow-Blatchford se puede calcular sin endoscopia.', 'The Glasgow-Blatchford score can be calculated without endoscopy.', 'A escala de Glasgow-Blatchford pode calcular-se sem endoscopia.'), por: _('Solo usa datos clínicos y analíticos.', 'It only uses clinical and laboratory data.', 'Só usa dados clínicos e analíticos.')},
      {v: true, txt: _('La guía ESGE de 2021 permite valorar el manejo ambulatorio con una puntuación de 0 o 1.', 'The 2021 ESGE guideline allows outpatient management to be considered with a score of 0 or 1.', 'A guia ESGE de 2021 permite considerar o tratamento ambulatório com uma pontuação de 0 ou 1.'), por: _('Son pacientes con muy bajo riesgo de necesitar intervención.', 'They are patients at very low risk of needing intervention.', 'São doentes com muito baixo risco de precisar de intervenção.')},
      {v: false, txt: _('El síncope suma 1 punto en la escala de Glasgow-Blatchford.', 'Syncope adds 1 point in the Glasgow-Blatchford score.', 'A síncope soma 1 ponto na escala de Glasgow-Blatchford.'), por: _('Suma 2, igual que la hepatopatía y la insuficiencia cardiaca.', 'It adds 2, like liver disease and heart failure.', 'Soma 2, tal como a hepatopatia e a insuficiência cardíaca.')},
      {v: true, txt: _('Con la misma hemoglobina, un hombre puede puntuar más que una mujer.', 'With the same haemoglobin, a man may score more than a woman.', 'Com a mesma hemoglobina, um homem pode pontuar mais do que uma mulher.'), por: _('Los cortes de hemoglobina son distintos por sexo.', 'The haemoglobin cut-offs differ by sex.', 'Os cortes de hemoglobina são diferentes por sexo.')},
      {v: false, txt: _('Una urea normal descarta una hemorragia digestiva alta importante.', 'A normal urea rules out significant upper GI bleeding.', 'Uma ureia normal exclui uma hemorragia digestiva alta importante.'), por: _('Es un dato más de la escala; no descarta por sí solo.', 'It is one more item in the score; it does not rule out on its own.', 'É mais um dado da escala; não exclui por si só.')}
    ],
    preOps: [_('No: con 2 puntos no se puede valorar el alta', 'No: with 2 points discharge cannot be considered', 'Não: com 2 pontos não se pode considerar a alta'), _('Sí: con todo normal salvo la urea puede irse', 'Yes: with everything normal except urea he can go', 'Sim: com tudo normal exceto a ureia pode ir'), _('Sí: la urea no cuenta en la escala', 'Yes: urea does not count in the score', 'Sim: a ureia não conta na escala')],
    retos: {
      pre: {enun: _('Hombre con hemorragia digestiva alta, hemoglobina 14 g/dL, presión 125 mmHg, pulso 80, sin antecedentes ni melenas, y urea de 7 mmol/L. ¿Puede valorarse el alta?', 'Man with upper GI bleeding, haemoglobin 14 g/dL, pressure 125 mmHg, pulse 80, no history or melaena, and urea 7 mmol/L. Can discharge be considered?', 'Homem com hemorragia digestiva alta, hemoglobina 14 g/dL, pressão 125 mmHg, pulso 80, sem antecedentes nem melenas, e ureia de 7 mmol/L. Pode considerar-se a alta?'),
        pistas: [_('Una urea de 6,5 a 8 mmol/L suma 2 puntos.', 'A urea of 6.5 to 8 mmol/L adds 2 points.', 'Uma ureia de 6,5 a 8 mmol/L soma 2 pontos.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      gbs: {enun: _('{0} ¿Cuánto suma la escala de Glasgow-Blatchford?', '{0} What is the Glasgow-Blatchford score?', '{0} Quanto soma a escala de Glasgow-Blatchford?'), pistas: [_('Suma urea, hemoglobina, sistólica, pulso ≥ 100 (1), melenas (1), síncope (2), hepatopatía (2) e insuficiencia cardiaca (2).', 'Add urea, haemoglobin, systolic, pulse ≥ 100 (1), melaena (1), syncope (2), liver disease (2) and heart failure (2).', 'Some ureia, hemoglobina, sistólica, pulso ≥ 100 (1), melenas (1), síncope (2), hepatopatia (2) e insuficiência cardíaca (2).')], sol: _('Glasgow-Blatchford = {0}.', 'Glasgow-Blatchford = {0}.', 'Glasgow-Blatchford = {0}.')},
      urea: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Cortes: 6,5, 8, 10 y 25 mmol/L.', 'Cut-offs: 6.5, 8, 10 and 25 mmol/L.', 'Cortes: 6,5, 8, 10 e 25 mmol/L.')], sol: _('{0} puntos.', '{0} points.', '{0} pontos.')},
      bajo: {enun: _('{0}', '{0}', '{0}'), pistas: [_('El corte de la ESGE es 0 o 1.', 'The ESGE cut-off is 0 or 1.', 'O corte da ESGE é 0 ou 1.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa los apartados de la escala.', 'Go over the items of the score.', 'Reveja os itens da escala.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 5 · Código ictus: escala RACE y ventanas ── */
  ictus: {
    ciclo: {
      experimenta: _('Puntúa una hemiparesia derecha con afasia hasta pasar de 5. Después mueve las horas desde que se le vio bien y mira cuándo se cierra cada ventana.', 'Score a right hemiparesis with aphasia until you pass 5. Then move the hours since last seen well and see when each window closes.', 'Pontue uma hemiparesia direita com afasia até passar de 5. Depois mova as horas desde que foi visto bem e veja quando se fecha cada janela.'),
      explica: _('Explica qué sugiere una escala RACE de 5 o más, por qué se cuenta desde la última vez que se le vio bien y qué ventana tiene cada tratamiento.', 'Explain what a RACE score of 5 or more suggests, why time is counted from when last seen well and which window each treatment has.', 'Explique o que sugere uma escala RACE de 5 ou mais, porque se conta desde a última vez que foi visto bem e que janela tem cada tratamento.'),
      conceptos: [
        {id: 'gv', txt: _('5 o más: oclusión de gran vaso', '5 or more: large vessel occlusion', '5 ou mais: oclusão de grande vaso'), sin: _(['gran vaso', 'oclusi', '5'], ['large vessel', 'occlusion', '5'], ['grande vaso', 'oclus', '5'])},
        {id: 'ultima', txt: _('última vez que se le vio bien', 'last seen well', 'última vez que foi visto bem'), sin: _(['ultima vez', 'última vez', 'visto bien', 'despert'], ['last seen', 'last known', 'woke'], ['última vez', 'visto bem', 'acord'])},
        {id: 'fib', txt: _('fibrinólisis hasta 4,5 horas', 'thrombolysis up to 4.5 hours', 'fibrinólise até 4,5 horas'), sin: _(['4,5', '4.5', 'fibrinol', 'trombol'], ['4.5', 'thrombolys', 'alteplase', 'tenecteplase'], ['4,5', 'fibrinól', 'tromból'])},
        {id: 'tev', txt: _('trombectomía hasta 24 horas con imagen', 'thrombectomy up to 24 hours with imaging', 'trombectomia até 24 horas com imagem'), sin: _(['trombectom', '24', 'imagen'], ['thrombectomy', '24', 'imaging'], ['trombectom', '24', 'imagem'])}
      ]
    },
    items: {
      facial: {max: 2, t: _('Paresia facial', 'Facial palsy', 'Parésia facial')},
      brazo: {max: 2, t: _('Debilidad del brazo', 'Arm weakness', 'Fraqueza do braço')},
      pierna: {max: 2, t: _('Debilidad de la pierna', 'Leg weakness', 'Fraqueza da perna')},
      mirada: {max: 1, t: _('Desviación de la mirada', 'Gaze deviation', 'Desvio do olhar')},
      cortical: {max: 2, t: _('Afasia (paresia derecha) o agnosia (paresia izquierda)', 'Aphasia (right paresis) or agnosia (left paresis)', 'Afasia (parésia direita) ou agnosia (parésia esquerda)')}
    },
    decisiones: {
      ambos: _('Fibrinólisis si no hay contraindicaciones y traslado para valorar trombectomía', 'Thrombolysis if no contraindications and transfer to consider thrombectomy', 'Fibrinólise se não houver contraindicações e transporte para considerar trombectomia'),
      fib: _('Valorar fibrinólisis; sin sospecha de oclusión de gran vaso', 'Consider thrombolysis; no suspected large vessel occlusion', 'Considerar fibrinólise; sem suspeita de oclusão de grande vaso'),
      tev: _('Fuera de ventana de fibrinólisis: valorar trombectomía con selección por imagen', 'Outside the thrombolysis window: consider thrombectomy with imaging selection', 'Fora da janela de fibrinólise: considerar trombectomia com seleção por imagem'),
      ninguno: _('Fuera de ventana para ambos tratamientos de reperfusión', 'Outside the window for both reperfusion treatments', 'Fora da janela para ambos os tratamentos de reperfusão')
    },
    raceTxt: _('Ictus con paresia facial {0}, brazo {1}, pierna {2}, desviación de la mirada {3} y afasia o agnosia {4} (puntos de cada apartado de la escala RACE). ¿Cuánto suma?', 'Stroke with facial palsy {0}, arm {1}, leg {2}, gaze deviation {3} and aphasia or agnosia {4} (points for each RACE item). What is the total?', 'AVC com parésia facial {0}, braço {1}, perna {2}, desvio do olhar {3} e afasia ou agnosia {4} (pontos de cada item da escala RACE). Quanto soma?'),
    lvoTxt: _('Paciente con sospecha de ictus y escala RACE de {0}. ¿Sugiere una oclusión de gran vaso?', 'A patient with suspected stroke and a RACE score of {0}. Does it suggest large vessel occlusion?', 'Doente com suspeita de AVC e escala RACE de {0}. Sugere uma oclusão de grande vaso?'),
    ventanaTxt: _('Ictus isquémico con escala RACE de {0}; se le vio bien por última vez hace {1} horas. ¿Qué tratamiento de reperfusión cabe valorar?', 'Ischaemic stroke with a RACE score of {0}; last seen well {1} hours ago. Which reperfusion treatment should be considered?', 'AVC isquémico com escala RACE de {0}; foi visto bem pela última vez há {1} horas. Que tratamento de reperfusão cabe considerar?'),
    afirma: [
      {v: true, txt: _('Una escala RACE de 5 o más sugiere una oclusión de gran vaso.', 'A RACE score of 5 or more suggests large vessel occlusion.', 'Uma escala RACE de 5 ou mais sugere uma oclusão de grande vaso.'), por: _('Es el corte del estudio de validación (Pérez de la Ossa et al., 2014).', 'It is the cut-off from the validation study (Pérez de la Ossa et al., 2014).', 'É o corte do estudo de validação (Pérez de la Ossa et al., 2014).')},
      {v: true, txt: _('Si el paciente se despierta con el ictus, el tiempo se cuenta desde que se acostó bien.', 'If the patient wakes up with the stroke, time is counted from when they went to bed well.', 'Se o doente acorda com o AVC, o tempo conta-se desde que se deitou bem.'), por: _('Es la última vez que se le vio bien.', 'That is when they were last seen well.', 'É a última vez que foi visto bem.')},
      {v: false, txt: _('La trombectomía solo puede hacerse en las primeras 4,5 horas.', 'Thrombectomy can only be done within the first 4.5 hours.', 'A trombectomia só pode fazer-se nas primeiras 4,5 horas.'), por: _('Con selección por imagen puede hacerse hasta 24 horas.', 'With imaging selection it can be done up to 24 hours.', 'Com seleção por imagem pode fazer-se até 24 horas.')},
      {v: false, txt: _('La escala RACE sustituye a la prueba de imagen para indicar la fibrinólisis.', 'The RACE scale replaces imaging to indicate thrombolysis.', 'A escala RACE substitui o exame de imagem para indicar a fibrinólise.'), por: _('Antes de tratar hace falta descartar la hemorragia con imagen.', 'Haemorrhage must be ruled out with imaging before treatment.', 'Antes de tratar é preciso excluir a hemorragia com imagem.')},
      {v: true, txt: _('En el ictus, cada minuto sin reperfusión cuenta: es una enfermedad tiempo-dependiente.', 'In stroke, every minute without reperfusion counts: it is a time-dependent disease.', 'No AVC, cada minuto sem reperfusão conta: é uma doença tempo-dependente.'), por: _('Por eso existe el código ictus.', 'That is why the stroke code exists.', 'Por isso existe a via verde AVC.')}
    ],
    preOps: [_('Fibrinólisis y valorar trombectomía', 'Thrombolysis and consider thrombectomy', 'Fibrinólise e considerar trombectomia'), _('Solo fibrinólisis', 'Thrombolysis only', 'Só fibrinólise'), _('Ninguno: ya pasaron 3 horas', 'Neither: 3 hours have already passed', 'Nenhum: já passaram 3 horas')],
    retos: {
      pre: {enun: _('Hemiparesia derecha intensa con afasia y desviación de la mirada (RACE 8); se le vio bien hace 3 horas. ¿Qué cabe valorar?', 'Severe right hemiparesis with aphasia and gaze deviation (RACE 8); last seen well 3 hours ago. What should be considered?', 'Hemiparesia direita intensa com afasia e desvio do olhar (RACE 8); foi visto bem há 3 horas. O que cabe considerar?'),
        pistas: [_('Está dentro de las 4,5 horas y la escala sugiere oclusión de gran vaso.', 'It is within 4.5 hours and the score suggests large vessel occlusion.', 'Está dentro das 4,5 horas e a escala sugere oclusão de grande vaso.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      race: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Suma los cinco apartados (máximo 9).', 'Add the five items (maximum 9).', 'Some os cinco itens (máximo 9).')], sol: _('RACE = {0}.', 'RACE = {0}.', 'RACE = {0}.')},
      lvo: {enun: _('{0}', '{0}', '{0}'), pistas: [_('El corte es 5.', 'The cut-off is 5.', 'O corte é 5.')], sol: _('{0}.', '{0}.', '{0}.')},
      ventana: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Fibrinólisis hasta 4,5 h; trombectomía si RACE ≥ 5 hasta 24 h con selección por imagen.', 'Thrombolysis up to 4.5 h; thrombectomy if RACE ≥ 5 up to 24 h with imaging selection.', 'Fibrinólise até 4,5 h; trombectomia se RACE ≥ 5 até 24 h com seleção por imagem.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa el corte de RACE y las ventanas.', 'Go over the RACE cut-off and the windows.', 'Reveja o corte da RACE e as janelas.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 6 · Sepsis-3: qSOFA y shock séptico ── */
  sepsis: {
    ciclo: {
      experimenta: _('Sube la frecuencia respiratoria a 22, baja la presión a 100 y la escala de Glasgow a 14, uno a uno. Después activa el vasopresor y mueve el lactato.', 'Raise the respiratory rate to 22, lower the pressure to 100 and the Glasgow score to 14, one by one. Then switch on the vasopressor and move the lactate.', 'Suba a frequência respiratória a 22, baixe a pressão a 100 e a escala de Glasgow a 14, um a um. Depois ative o vasopressor e mova o lactato.'),
      explica: _('Explica qué tres criterios tiene qSOFA, qué significa que sea positivo y qué dos condiciones definen el shock séptico.', 'Explain the three qSOFA criteria, what a positive result means and which two conditions define septic shock.', 'Explique que três critérios tem o qSOFA, o que significa ser positivo e que duas condições definem o choque sético.'),
      conceptos: [
        {id: 'tres', txt: _('FR ≥ 22, conciencia, sistólica ≤ 100', 'RR ≥ 22, mentation, systolic ≤ 100', 'FR ≥ 22, consciência, sistólica ≤ 100'), sin: _(['22', '100', 'conciencia', 'glasgow'], ['22', '100', 'mentation', 'glasgow'], ['22', '100', 'consciência', 'glasgow'])},
        {id: 'dos', txt: _('dos o más: alto riesgo', 'two or more: high risk', 'dois ou mais: risco alto'), sin: _(['dos', '2 o', 'riesgo', 'mortalidad'], ['two', '2 or', 'risk', 'mortality'], ['dois', '2 ou', 'risco', 'mortalidade'])},
        {id: 'vaso', txt: _('vasopresor para PAM ≥ 65', 'vasopressor for MAP ≥ 65', 'vasopressor para PAM ≥ 65'), sin: _(['vasopres', '65', 'noradren'], ['vasopress', '65', 'noradren', 'norepin'], ['vasopress', '65', 'noradren'])},
        {id: 'lactato', txt: _('lactato > 2 mmol/L', 'lactate > 2 mmol/L', 'lactato > 2 mmol/L'), sin: _(['lactato', '2 mmol'], ['lactate', '2 mmol'], ['lactato', '2 mmol'])}
      ]
    },
    shockTxt: _('Paciente con sepsis tras reposición adecuada de volumen: {0}, lactato {1} mmol/L. ¿Cumple la definición de shock séptico de Sepsis-3?', 'A patient with sepsis after adequate fluid resuscitation: {0}, lactate {1} mmol/L. Does it meet the Sepsis-3 definition of septic shock?', 'Doente com sépsis após reposição adequada de volume: {0}, lactato {1} mmol/L. Cumpre a definição de choque sético da Sepsis-3?'),
    vaso: {si: _('necesita noradrenalina para mantener una PAM de 65 mmHg', 'needs noradrenaline to keep a MAP of 65 mmHg', 'precisa de noradrenalina para manter uma PAM de 65 mmHg'), no: _('mantiene una PAM de 65 mmHg sin vasopresores', 'keeps a MAP of 65 mmHg without vasopressors', 'mantém uma PAM de 65 mmHg sem vasopressores')},
    qTxt: _('Infección con frecuencia respiratoria de {0}/min, Glasgow {1} y presión sistólica de {2} mmHg. ¿Cuánto suma qSOFA?', 'Infection with a respiratory rate of {0}/min, Glasgow {1} and systolic pressure of {2} mmHg. What is the qSOFA score?', 'Infeção com frequência respiratória de {0}/min, Glasgow {1} e pressão sistólica de {2} mmHg. Quanto soma o qSOFA?'),
    afirma: [
      {v: true, txt: _('qSOFA es positivo con dos o más de sus tres criterios.', 'qSOFA is positive with two or more of its three criteria.', 'O qSOFA é positivo com dois ou mais dos seus três critérios.'), por: _('Identifica a pacientes con infección y peor pronóstico.', 'It identifies patients with infection and a worse prognosis.', 'Identifica doentes com infeção e pior prognóstico.')},
      {v: false, txt: _('Un qSOFA negativo descarta la sepsis.', 'A negative qSOFA rules out sepsis.', 'Um qSOFA negativo exclui a sépsis.'), por: _('Es poco sensible: no sirve para descartar.', 'It has low sensitivity: it cannot rule out.', 'É pouco sensível: não serve para excluir.')},
      {v: true, txt: _('El shock séptico exige vasopresor para una PAM de 65 mmHg y lactato por encima de 2 mmol/L pese a volumen adecuado.', 'Septic shock requires a vasopressor for a MAP of 65 mmHg and lactate above 2 mmol/L despite adequate fluids.', 'O choque sético exige vasopressor para uma PAM de 65 mmHg e lactato acima de 2 mmol/L apesar de volume adequado.'), por: _('Es la definición de Sepsis-3.', 'It is the Sepsis-3 definition.', 'É a definição da Sepsis-3.')},
      {v: false, txt: _('En qSOFA cuenta una frecuencia respiratoria de 20 por minuto.', 'In qSOFA a respiratory rate of 20 per minute counts.', 'No qSOFA conta uma frequência respiratória de 20 por minuto.'), por: _('El corte es 22 o más.', 'The cut-off is 22 or more.', 'O corte é 22 ou mais.')},
      {v: true, txt: _('En Sepsis-3, sepsis es una disfunción orgánica potencialmente mortal causada por una respuesta desregulada a la infección.', 'In Sepsis-3, sepsis is life-threatening organ dysfunction caused by a dysregulated host response to infection.', 'Na Sepsis-3, sépsis é uma disfunção orgânica potencialmente fatal causada por uma resposta desregulada à infeção.'), por: _('La disfunción se mide con un aumento del SOFA de 2 o más.', 'Dysfunction is measured as a SOFA increase of 2 or more.', 'A disfunção mede-se com um aumento do SOFA de 2 ou mais.')}
    ],
    preOps: [_('2: qSOFA positivo', '2: positive qSOFA', '2: qSOFA positivo'), _('1: qSOFA negativo', '1: negative qSOFA', '1: qSOFA negativo'), _('3: qSOFA positivo', '3: positive qSOFA', '3: qSOFA positivo')],
    retos: {
      pre: {enun: _('Neumonía con frecuencia respiratoria de 24, Glasgow 15 y presión sistólica de 95 mmHg. ¿Cuánto suma qSOFA?', 'Pneumonia with a respiratory rate of 24, Glasgow 15 and systolic pressure of 95 mmHg. What is the qSOFA?', 'Pneumonia com frequência respiratória de 24, Glasgow 15 e pressão sistólica de 95 mmHg. Quanto soma o qSOFA?'),
        pistas: [_('FR ≥ 22 y sistólica ≤ 100 suman; Glasgow 15 no.', 'RR ≥ 22 and systolic ≤ 100 count; Glasgow 15 does not.', 'FR ≥ 22 e sistólica ≤ 100 somam; Glasgow 15 não.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      qsofa: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Un punto por FR ≥ 22, Glasgow < 15 y sistólica ≤ 100.', 'One point each for RR ≥ 22, Glasgow < 15 and systolic ≤ 100.', 'Um ponto por FR ≥ 22, Glasgow < 15 e sistólica ≤ 100.')], sol: _('qSOFA = {0}.', 'qSOFA = {0}.', 'qSOFA = {0}.')},
      qOM: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Un punto por FR ≥ 22, Glasgow < 15 y sistólica ≤ 100.', 'One point each for RR ≥ 22, Glasgow < 15 and systolic ≤ 100.', 'Um ponto por FR ≥ 22, Glasgow < 15 e sistólica ≤ 100.')], sol: _('qSOFA = {0}.', 'qSOFA = {0}.', 'qSOFA = {0}.')},
      shock: {enun: _('{0}', '{0}', '{0}'), pistas: [_('Hacen falta las dos condiciones.', 'Both conditions are needed.', 'São precisas as duas condições.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa los criterios de qSOFA y de shock séptico.', 'Go over the qSOFA and septic shock criteria.', 'Reveja os critérios de qSOFA e de choque sético.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  }
};
