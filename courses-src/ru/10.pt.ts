import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Seres vivos e coisas'),
  subtitle: T('люблю Бога, вижу свет'),
  section: T('Os casos'),
  bibleRef: ['MAT.22.37', 'MAT.5.44', 'GEN.1.4'],
  body: C(`No acusativo, o russo separa quem é vivo do que não é. O português faz algo parecido quando diz «amar a Deus», com «a».

## Masculino singular

Coisa: o acusativo é igual ao nominativo. {я вижу свет} (ya vizhu svet) «vejo a luz». Pessoa ou animal: é igual ao genitivo. {я люблю Бога} (ya lyublyu Boga) «amo a Deus», {я вижу отца} (ya vizhu ottsa) «vejo o pai».

## Plural

No plural a regra vale para os três gêneros: {я вижу книги} (ya vizhu knigi) «vejo os livros», mas {я вижу учеников} (ya vizhu uchenikov) «vejo os discípulos» e {я вижу сестёр} (ya vizhu sestyor) «vejo as irmãs».

Feminino singular em {-а} não entra nessa divisão: {сестру} (sestru) «irmã» e {воду} (vodu) «água» têm o mesmo final {-у}.

## O genitivo plural

É o mais variado. Masculinos duros têm {-ов}: {законов} (zakonov) «das leis». Muitas palavras moles, e as em {ж}, {ш}, {щ}, {ч}, têm {-ей}: {царей} (tsarey) «dos reis». Femininos em {-а} e neutros em {-о} perdem a vogal: {книг} (knig) «dos livros», {слов} (slov) «das palavras».

## Os outros casos

São iguais para os três gêneros: dativo {-ам}, instrumental {-ами}, prepositivo {-ах}.`),
  vocab: [
    V('видеть', 'видеть', 'ver'),
    V('сестра', 'сестра', 'irmã'),
    V('возлюби', 'возлюбить', 'ama! (solene)'),
    V('всякий', 'всякий', 'todo, qualquer'),
    V('увидел', 'увидеть', 'viu'),
    V('хороший', 'хороший', 'bom'),
    V('твой', 'твой', 'teu'),
    V('ваш', 'ваш', 'vosso'),
    V('любите', 'любить', 'amai!'),
  ],
  rules: [
    { n: '1', text: T('Masculino singular vivo: acusativo igual ao genitivo. Coisa: igual ao nominativo.') },
    { n: '2', text: T('No plural, a mesma divisão vale para os três gêneros.') },
    { n: '3', text: T('Dativo, instrumental e prepositivo plural: {-ам}, {-ами}, {-ах}.') },
  ],
  notes: [
    { label: T('Gente e povo'), text: T('{люди} (lyudi) «pessoas» conta como vivo: {я вижу людей} (ya vizhu lyudey). {народ} (narod) «povo» designa um grupo e conta como coisa: {я вижу народ} (ya vizhu narod).') },
  ],
  examples: [
    { text: 'возлюби Господа Бога твоего', translit: 'vozlyubi Gospoda Boga tvoyego', gloss: T('Ama o Senhor teu Deus.') },
    { text: 'любите врагов ваших', translit: 'lyubite vragov vashikh', gloss: T('Amai os vossos inimigos.') },
    { text: 'И увидел Бог свет, что он хорош', translit: 'I uvidel Bog svet, chto on khorosh', gloss: T('E Deus viu a luz, que ela era boa.') },
  ],
  tables: [
    { caption: T('O plural nos seis casos'), head: [T('Caso'), T('Coisa'), T('Pessoa'), T('Feminino'), T('Neutro')], rows: [[T('nominativo'), 'законы', 'ученики', 'книги', 'слова'], [T('genitivo'), 'законов', 'учеников', 'книг', 'слов'], [T('dativo'), 'законам', 'ученикам', 'книгам', 'словам'], [T('acusativo'), 'законы', 'учеников', 'книги', 'слова'], ['instrumental', 'законами', 'учениками', 'книгами', 'словами'], [T('prepositivo'), 'законах', 'учениках', 'книгах', 'словах']] },
  ],
  exercise: { kind: 'choose', prompt: T('Escolha o acusativo de {ученики} em «Я вижу ___».'), options: [T('ученики'), T('учеников'), T('ученикам')], answer: 1, explanation: T('Os discípulos são pessoas: o acusativo plural é igual ao genitivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {брат} no singular: «Он любит ___» («Ele ama o irmão»).'), answer: 'брата', hint: T('Um irmão é um ser vivo.'), explanation: T('O acusativo masculino de um ser vivo é igual ao genitivo: {-а}.') },
    { kind: 'choose', prompt: T('Em qual frase o objeto é igual ao nominativo?'), options: [T('Я вижу сына.'), T('Я вижу дом.'), T('Я вижу воду.')], answer: 1, explanation: T('{дом} é coisa e masculino: não muda no acusativo.') },
    { kind: 'match', prompt: T('Ligue o nome ao genitivo plural.'), pairs: [{ a: 'закон', b: 'законов' }, { a: 'царь', b: 'царей' }, { a: 'книга', b: 'книг' }, { a: 'человек', b: 'людей' }], answer: [0, 1, 2, 3], explanation: T('Dura: {-ов}; mole: {-ей}; feminino em {-а}: sem vogal. {человек} usa o plural {люди}.') },
  ],
};
