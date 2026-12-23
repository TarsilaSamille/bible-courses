import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Lectura: Juan 3:16'),
  subtitle: T('この世を愛して下さった (kono yo o aishite kudasatta)'),
  section: T('Lecturas'),
  bibleRef: ['JHN.3.16'],
  body: C(`En esta traducción el versículo tiene dos frases. Vamos por partes.

## Primera parte

{神はそのひとり子を賜わったほどに} (Kami wa sono hitoriko o tamawatta hodo ni). {神は} da el tema. {ひとり子} (hitoriko) es «hijo único», con {を} (o). {賜わった} (tamawatta) es «dio», palabra de honra. {ほどに} (hodo ni) mide el grado: «hasta el punto de dar».

## Segunda parte

{この世を愛して下さった} (kono yo o aishite kudasatta). {この世} (kono yo) es «este mundo». {愛する} (aisuru) «amar» está en la forma en {て} (te), con {下さった} (kudasatta), que dice: nos hizo ese favor.

## Tercera parte

{それは} (sore wa) «eso» retoma todo lo anterior. Después viene quien recibe: {御子を信じる者が} (miko o shinjiru mono ga) «el que cree en el Hijo».

## El final

{ひとりも滅びないで} (hitori mo horobinaide) «sin que perezca ni uno solo». {永遠の命を得るためである} (eien no inochi o eru tame de aru) «es para que tenga la vida eterna». {ため} (tame) dice la finalidad.`),
  vocab: [
    V('ひとり子', 'ひとり子', 'hitoriko, hijo único'),
    V('賜わる', '賜わる', 'tamawaru, dar (con honra)'),
    V('ほど', 'ほど', 'hodo, hasta el punto, grado'),
    V('この世', 'この世', 'kono yo, este mundo'),
    V('滅びる', '滅びる', 'horobiru, perecer'),
    V('永遠', '永遠', 'eien, eternidad'),
    V('得る', '得る', 'eru, obtener, tener'),
    V('ため', 'ため', 'tame, finalidad'),
  ],
  rules: [
    { n: '1', text: T('{ほどに} (hodo ni): «hasta el punto de».') },
    { n: '2', text: T('Verbo + {ため} (tame): finalidad.') },
    { n: '3', text: T('{ひとりも} (hitori mo) + negativa: «ni uno solo».') },
  ],
  notes: [
    { label: T('La lectura de {ひとり子}'), text: T('Esta edición anota {こ} (ko) para el kanji: hitoriko. Hoy también es común oír {ひとりご} (hitorigo). El sentido es el mismo.') },
  ],
  examples: [
    { text: '神はそのひとり子を賜わったほどに、この世を愛して下さった', translit: 'Kami wa sono hitoriko o tamawatta hodo ni, kono yo o aishite kudasatta.', gloss: T('Dios amó a este mundo hasta el punto de dar a su Hijo único.') },
    { text: 'それは御子を信じる者がひとりも滅びないで', translit: 'Sore wa miko o shinjiru mono ga hitori mo horobinaide.', gloss: T('Eso es para que, de los que creen en el Hijo, no perezca ni uno solo.') },
    { text: '永遠の命を得るためである', translit: 'Eien no inochi o eru tame de aru.', gloss: T('Es para que tengan la vida eterna.') },
  ],
  tables: [
    { caption: T('Pieza por pieza'), head: [T('Japonés'), T('Lectura'), T('Papel')], rows: [['神は', 'Kami wa', T('tema')], ['ひとり子を', 'hitoriko o', T('lo que se da')], ['この世を', 'kono yo o', T('lo que es amado')], ['信じる者が', 'shinjiru mono ga', T('quien no perece')], ['命を', 'inochi o', T('lo que se recibe')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué muestra {ためである} (tame de aru) al final del versículo?'), options: [T('la finalidad'), T('el lugar'), T('una pregunta')], answer: 0, explanation: T('{ため} (tame) después del verbo {得る} (eru) dice para qué hizo Dios esto.') },
  exercises: [
    { kind: 'fill', prompt: T('«El que cree en el Hijo»: {御子} (miko) ___ {信じる者} (shinjiru mono). Una letra de hiragana.'), answer: 'を', hint: T('En japonés el Hijo es el objeto directo de «creer».'), explanation: T('En español decimos «creer en»; aquí {信じる} (shinjiru) lleva {を} (o).') },
    { kind: 'choose', prompt: T('¿Quién no perece, según el versículo?'), options: [T('御子を信じる者 (miko o shinjiru mono)'), T('ひとり子 (hitoriko)'), T('この世 (kono yo)')], answer: 0, explanation: T('Es el nombre con {が} (ga) antes de {滅びないで} (horobinaide).') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: 'ひとり子 (hitoriko)', b: T('hijo único') }, { a: 'この世 (kono yo)', b: T('este mundo') }, { a: '永遠の命 (eien no inochi)', b: T('vida eterna') }, { a: 'ひとりも…ない (hitori mo … nai)', b: T('ni uno solo') }], answer: [0, 1, 2, 3], explanation: T('Con estas cuatro piezas ya tienes el esqueleto del versículo.') },
  ],
};
