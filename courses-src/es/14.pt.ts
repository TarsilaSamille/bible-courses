import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('O passado: o pretérito'),
  subtitle: T('creó, dijo, vino, fue'),
  section: T('Os verbos'),
  bibleRef: ['GEN.1.1', 'GEN.1.3', 'JHN.11.35'],
  body: C(`O pretérito conta um fato terminado: {Jesús lloró} «Jesus chorou». É o tempo principal das narrativas.

## Os regulares

{-ar}: {hablé}, {hablaste}, {habló}. {-er} e {-ir} são iguais entre si: {comí}, {comiste}, {comió}. O acento importa: {hablo} é «falo», {habló} é «falou».

## Os fortes

Um grupo muda a raiz e não leva acento: {tuve} «tive», {estuve} «estive», {pude} «pude», {hice} «fiz», {vine} «vim», {quise} «quis», {dije} «disse». Todos usam os mesmos finais: {-e}, {-iste}, {-o}, {-imos}, {-isteis}, {-ieron}. «Fez» se escreve {hizo}. {decir} e {traer} fazem {dijeron} e {trajeron}, sem {i}.

## ser e ir

São idênticos: {fui}, {fuiste}, {fue}, {fuimos}, {fuisteis}, {fueron}. {fue rey} é «foi rei»; {fue al templo} é «foi ao templo».

## A vogal muda de novo

Nos verbos em {-ir} que mudam no presente, só «ele» e «eles» mudam aqui: {pedí}, mas {pidió}, {pidieron}; {dormí}, mas {durmió}, {durmieron}.`),
  vocab: [
    V('crear', 'crear', 'criar'),
    V('principio', 'principio', 'princípio'),
    V('tierra', 'tierra', 'terra'),
    V('ver', 'ver', 'ver'),
    V('salir', 'salir', 'sair'),
    V('traer', 'traer', 'trazer'),
    V('poner', 'poner', 'pôr'),
    V('llegar', 'llegar', 'chegar'),
    V('oír', 'oír', 'ouvir'),
    V('entonces', 'entonces', 'então'),
  ],
  rules: [
    { n: '1', text: T('{-ar}: {-é}, {-aste}, {-ó}, {-amos}, {-asteis}, {-aron}.') },
    { n: '2', text: T('{-er}, {-ir}: {-í}, {-iste}, {-ió}, {-imos}, {-isteis}, {-ieron}.') },
    { n: '3', text: T('Os fortes não levam acento: {dije}, {dijo}; {hice}, {hizo}.') },
  ],
  notes: [
    { label: T('A letra se ajusta ao som'), text: T('Para manter o som, «eu» muda a escrita: {llegar}, {llegué}; {buscar}, {busqué}. Entre vogais, o {i} vira {y}: {creer}, {creyó}; {oír}, {oyó}.') },
  ],
  examples: [
    { text: 'En el principio creó Dios los cielos y la tierra.', gloss: T('No princípio, criou Deus os céus e a terra.') },
    { text: 'Jesús lloró.', gloss: T('Jesus chorou.') },
    { text: 'Y dijo Dios: Sea la luz; y fue la luz.', gloss: T('E disse Deus: Haja luz; e houve luz.') },
  ],
  tables: [
    { caption: T('O pretérito'), head: [T('Pessoa'), 'hablar', 'comer', 'decir', 'ser, ir'], rows: [['yo', 'hablé', 'comí', 'dije', 'fui'], ['tú', 'hablaste', 'comiste', 'dijiste', 'fuiste'], ['él, ella, usted', 'habló', 'comió', 'dijo', 'fue'], ['nosotros', 'hablamos', 'comimos', 'dijimos', 'fuimos'], ['vosotros', 'hablasteis', 'comisteis', 'dijisteis', 'fuisteis'], ['ellos, ustedes', 'hablaron', 'comieron', 'dijeron', 'fueron']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Eles disseram» é:'), options: [T('dijieron'), T('deciron'), T('dijeron')], answer: 2, explanation: T('{decir} tem a raiz {dij-} e o final {-eron}, sem {i}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «María ___ con el ángel» ({hablar}, pretérito).'), answer: 'habló', hint: T('Terceira pessoa: a força vai para o final.'), explanation: T('Nos verbos em {-ar}, «ele, ela» termina em {-ó} com acento.') },
    { kind: 'choose', prompt: T('Em qual frase {fue} vem de {ir}?'), options: [T('Fue un buen rey'), T('Fue pescador'), T('Fue al templo')], answer: 2, explanation: T('{al templo} indica direção. Nas outras duas, {fue} diz o que alguém era.') },
    { kind: 'match', prompt: T('Ligue o presente ao pretérito.'), pairs: [{ a: 'hago', b: 'hice' }, { a: 'vengo', b: 'vine' }, { a: 'tengo', b: 'tuve' }, { a: 'pido', b: 'pedí' }], answer: [0, 1, 2, 3], explanation: T('Os três primeiros mudam a raiz. {pedir} é regular em «eu».') },
  ],
};
