import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Pinyin: las letras y los sonidos'),
  subtitle: T('qī · chī · xī · nǚ'),
  section: T('Escritura y sonidos'),
  bibleRef: ['JHN.20.19', 'JHN.14.6'],
  body: C(`El pinyin escribe el sonido del mandarín con letras latinas. Las letras son conocidas, pero varias tienen otro valor.

## El soplo

{b}, {d} y {g} suenan como «p», «t» y «c» en «pan», «tan» y «can». {p}, {t} y {k} son los mismos sonidos seguidos de un soplo de aire. {爸} (bà) «padre» no tiene soplo; {怕} (pà) «temer» sí.

## Lengua adelante

En {j}, {q} y {x} la punta de la lengua queda baja, detrás de los dientes, y el medio sube. {q} se parece a la «ch» de «chico», con soplo: {七} (qī) «siete». {j} es lo mismo sin soplo. {x} es un silbido suave, como una «ch» que no llega a cerrarse: {西} (xī) «oeste».

## Lengua atrás

En {zh}, {ch}, {sh} y {r} la punta de la lengua se levanta hacia atrás: {吃} (chī) «comer», {诗} (shī) «poema, salmo». Después de esas letras, y de {z}, {c} y {s}, la {i} no suena «i»: solo prolonga la consonante.

## La ü

Di «i» con los labios redondeados, como para «u». Ese es el sonido de {女} (nǚ). Justo después de {j}, {q}, {x} e {y} los dos puntos desaparecen, pero el sonido sigue: {去} (qù) «ir» se dice con {ü}.`),
  vocab: [
    V('爸', '爸', 'papá (bà)'),
    V('怕', '怕', 'temer (pà)'),
    V('大', '大', 'grande (dà)'),
    V('他', '他', 'él (tā)'),
    V('七', '七', 'siete (qī)'),
    V('西', '西', 'oeste (xī)'),
    V('吃', '吃', 'comer (chī)'),
    V('诗', '诗', 'poema, salmo (shī)'),
    V('去', '去', 'ir (qù)'),
    V('平安', '平安', 'paz (píng\'ān)'),
  ],
  rules: [
    { n: '1', text: T('{b}, {d}, {g}, {j}, {zh}, {z}: sin soplo. {p}, {t}, {k}, {q}, {ch}, {c}: con soplo.') },
    { n: '2', text: T('{c} suena «ts» con soplo, nunca «k».') },
    { n: '3', text: T('La letra {u} justo después de {j}, {q}, {x} o {y} se lee {ü}.') },
  ],
  notes: [
    { label: T('El apóstrofo'), text: T('En {平安} (píng\'ān) el apóstrofo separa las dos sílabas: píng + ān. Aparece cuando la segunda sílaba empieza con {a}, {e} u {o}.') },
  ],
  examples: [
    { text: '愿你们平安！', translit: 'Yuàn nǐmen píng\'ān!', gloss: T('¡Paz a vosotros!') },
    { text: '我就是道路、真理、生命', translit: 'Wǒ jiù shì dàolù, zhēnlǐ, shēngmìng', gloss: T('Yo soy el camino, la verdad, la vida.') },
    { text: '他去。', translit: 'Tā qù.', gloss: T('Él va.') },
  ],
  tables: [
    { caption: T('Pares que se confunden'), head: [T('Letra'), T('Ejemplo'), 'Pinyin', T('Cómo se hace')], rows: [['b', '爸', 'bà', T('sin soplo')], ['p', '怕', 'pà', T('con soplo')], ['x', '西', 'xī', T('lengua adelante')], ['sh', '诗', 'shī', T('lengua atrás')], ['q', '七', 'qī', T('adelante, con soplo')], ['ch', '吃', 'chī', T('atrás, con soplo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué distingue {p} de {b} en pinyin?'), options: [T('la posición de la lengua'), T('el tono de la sílaba'), T('el soplo de aire')], answer: 2, explanation: T('Los dos se hacen con los labios; {p} suelta aire después, {b} no.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el carácter chino que se lee qù y significa «ir»: ___'), answer: '去', hint: T('Es el verbo de la frase «Él va», en los ejemplos.'), explanation: T('En {去} (qù), la u se lee {ü}, porque va después de {q}.') },
    { kind: 'choose', prompt: T('¿En cuál de estas palabras se levanta la punta de la lengua hacia atrás?'), options: [T('七 (qī)'), T('西 (xī)'), T('吃 (chī)')], answer: 2, explanation: T('{zh}, {ch}, {sh} y {r} son los sonidos de lengua atrás; {q} y {x} son de lengua adelante.') },
    { kind: 'match', prompt: T('Une el carácter con su pinyin.'), pairs: [{ a: '爸', b: 'bà' }, { a: '怕', b: 'pà' }, { a: '西', b: 'xī' }, { a: '诗', b: 'shī' }], answer: [0, 1, 2, 3], explanation: T('Dos pares cercanos: con y sin soplo, y lengua adelante y atrás.') },
  ],
};
