import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Sin espacios entre palabras'),
  subtitle: T('起初，神创造天地。'),
  section: T('Escritura y sonidos'),
  bibleRef: ['GEN.1.1', 'JHN.14.6'],
  body: C(`El chino no separa las palabras con espacios: {神创造天地} (Shén chuàngzào tiāndì) «Dios crea cielo y tierra». Quien lee tiene que descubrir dónde acaba cada palabra.

## Una o dos sílabas

Las palabras muy comunes suelen tener un carácter: {神} (Shén) «Dios», {爱} (ài) «amar», {道} (dào) «camino, Palabra». Muchas otras tienen dos: {生命} (shēngmìng) «vida», {创造} (chuàngzào) «crear», {门徒} (méntú) «discípulo».

## Unir sentidos

En las palabras de dos caracteres, el sentido de las partes ayuda. {天使} (tiānshǐ) «ángel» es {天} (tiān) «cielo» más {使} (shǐ) «enviado». {道路} (dàolù) «camino» une dos caracteres de sentido cercano.

## Nombres propios

En los nombres extranjeros, los caracteres valen solo por el sonido: {耶稣} (Yēsū) «Jesús», {约翰} (Yuēhàn) «Juan». No busques sentido en cada parte. El pinyin usa mayúscula; el carácter no cambia.

## La puntuación ayuda

La coma {，} separa partes de la frase. La coma de lista {、} separa cosas de la misma lista: {道路、真理、生命} (dàolù, zhēnlǐ, shēngmìng). El punto final es un círculo pequeño: {。}.`),
  vocab: [
    V('神', '神', 'Dios (Shén)'),
    V('爱', '爱', 'amar, amor (ài)'),
    V('道', '道', 'camino, Palabra (dào)'),
    V('起初', '起初', 'en el principio (qǐchū)'),
    V('创造', '创造', 'crear (chuàngzào)'),
    V('天地', '天地', 'cielo y tierra (tiāndì)'),
    V('天使', '天使', 'ángel (tiānshǐ)'),
    V('门徒', '门徒', 'discípulo (méntú)'),
    V('生命', '生命', 'vida (shēngmìng)'),
    V('真理', '真理', 'verdad (zhēnlǐ)'),
    V('耶稣', '耶稣', 'Jesús (Yēsū)'),
  ],
  rules: [
    { n: '1', text: T('No hay espacio entre las palabras; la mayoría tiene uno o dos caracteres.') },
    { n: '2', text: T('En los nombres extranjeros, los caracteres indican el sonido.') },
    { n: '3', text: T('{、} separa elementos de una lista; {，} separa partes de la frase.') },
  ],
  notes: [
    { label: T('Cómo hallar el corte'), text: T('Marca primero lo que ya conoces, como {神} (Shén) y {耶稣} (Yēsū). Lo que queda entre dos palabras conocidas suele ser una palabra de dos caracteres.') },
  ],
  examples: [
    { text: '起初，神创造天地。', translit: 'Qǐchū, Shén chuàngzào tiāndì.', gloss: T('En el principio Dios creó el cielo y la tierra.') },
    { text: '太初有道，道与神同在，道就是神。', translit: 'Tàichū yǒu Dào, Dào yǔ Shén tóng zài, Dào jiù shì Shén.', gloss: T('En el principio existía la Palabra; la Palabra estaba con Dios; la Palabra era Dios.') },
    { text: '有一个人，是从神那里差来的，名叫约翰。', translit: 'Yǒu yī gè rén, shì cóng Shén nàlǐ chāi lái de, míng jiào Yuēhàn.', gloss: T('Hubo un hombre enviado de parte de Dios, llamado Juan.') },
  ],
  tables: [
    { caption: T('Génesis 1:1, palabra por palabra'), head: [T('Palabra'), 'Pinyin', T('Sentido')], rows: [['起初', 'qǐchū', T('en el principio')], ['神', 'Shén', T('Dios')], ['创造', 'chuàngzào', T('crear')], ['天地', 'tiāndì', T('cielo y tierra')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el corte correcto de {耶稣爱门徒} (Yēsū ài méntú) «Jesús ama a los discípulos»?'), options: [T('耶 / 稣爱 / 门徒'), T('耶稣 / 爱 / 门徒'), T('耶稣 / 爱门 / 徒')], answer: 1, explanation: T('{耶稣} (Yēsū) y {门徒} (méntú) tienen dos caracteres cada uno; {爱} (ài) es una palabra sola.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Génesis 1:1 con «crear»: «起初，神___天地。»'), answer: ['创造', '創造'], hint: T('Es una palabra de dos caracteres.'), explanation: T('{创造} (chuàngzào) queda entre quien actúa, {神} (Shén), y lo que es hecho, {天地} (tiāndì).') },
    { kind: 'choose', prompt: T('¿Qué separa el signo {、} en {道路、真理、生命} (dàolù, zhēnlǐ, shēngmìng)?'), options: [T('dos frases completas'), T('elementos de una lista'), T('las sílabas de una palabra')], answer: 1, explanation: T('Son tres nombres seguidos en la misma lista.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '天使 (tiānshǐ)', b: T('ángel') }, { a: '门徒 (méntú)', b: T('discípulo') }, { a: '真理 (zhēnlǐ)', b: T('verdad') }, { a: '生命 (shēngmìng)', b: T('vida') }], answer: [0, 1, 2, 3], explanation: T('Las cuatro tienen dos caracteres y funcionan como una sola palabra.') },
  ],
};
