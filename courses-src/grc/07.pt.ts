import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Verbos contratos'),
  subtitle: T('ἀγαπῶ, ποιῶ, πληρῶ'),
  section: T('O verbo'),
  bibleRef: ['JHN.3.35', '1JN.4.19', 'JHN.21.15-17', 'MRK.2.7'],
  body: C(`Alguns verbos têm uma vogal no fim do radical: {ἀγαπάω} (agapaō) «amar», {ποιέω} (poieō) «fazer», {πληρόω} (plēroō) «encher, cumprir». No presente, essa vogal se funde com a do final.

## O dicionário e o texto

O dicionário traz a forma aberta, {ἀγαπάω}. No texto você encontra a fundida, {ἀγαπῶ} (agapō) «amo». O circunflexo é boa pista de fusão.

## Verbos em {-άω}

{α} com som de «o» dá {ω}: {ἀγαπῶμεν}. {α} com som de «e» dá {α}: {ἀγαπᾶτε}. O iota fica embaixo: {ἀγαπᾷ} (agapa) «ama».

## Verbos em {-έω}

São os mais numerosos. {ε} + {ε} dá {ει}: {ποιεῖτε}. {ε} + {ο} dá {ου}: {ποιοῦμεν}. Antes de vogal longa ou ditongo o {ε} some: {ποιῶ}, {ποιεῖ}.

## Verbos em {-όω}

{ο} + {ε} e {ο} + {ο} dão {ου}: {πληροῦτε}, {πληροῦμεν}. Com {ει} dá {οι}: {πληροῖ} (plēroi) «cumpre».`),
  vocab: [
    V('ἀγαπάω', 'ἀγαπάω', 'amar'),
    V('ποιέω', 'ποιέω', 'fazer'),
    V('πληρόω', 'πληρόω', 'encher, cumprir'),
    V('λαλέω', 'λαλέω', 'falar'),
    V('φιλέω', 'φιλέω', 'amar, querer bem'),
    V('ζητέω', 'ζητέω', 'buscar'),
    V('καλέω', 'καλέω', 'chamar'),
    V('ζάω', 'ζάω', 'viver'),
    V('ὅτι', 'ὅτι', 'porque, que'),
    V('πατήρ', 'πατήρ', 'pai'),
  ],
  rules: [
    { n: '1', text: T('{ε} + {ε} dá {ει}; {ε} + {ο} dá {ου}.') },
    { n: '2', text: T('{α} + {ε} dá {α}; {α} + {ο} dá {ω}.') },
    { n: '3', text: T('{ο} + {ε} dá {ου}; {ο} + {ει} dá {οι}.') },
  ],
  notes: [
    { label: T('Dois verbos para amar'), text: T('Em João 21, Jesus pergunta com {ἀγαπᾷς} (agapas) e Pedro responde com {φιλῶ} (philō); na terceira vez Jesus também usa {φιλεῖς} (phileis). Os estudiosos discutem se há diferença de sentido ali. João usa os dois verbos para o amor do Pai pelo Filho.') },
  ],
  examples: [
    { text: 'ὁ πατὴρ ἀγαπᾷ τὸν υἱόν', translit: 'ho patēr agapa ton hyion', gloss: T('O Pai ama o Filho.') },
    { text: 'τί οὗτος οὕτως λαλεῖ;', translit: 'ti houtos houtōs lalei?', gloss: T('Por que este fala assim?') },
    { text: 'σὺ γινώσκεις ὅτι φιλῶ σε', translit: 'sy ginōskeis hoti philō se', gloss: T('Tu sabes que te amo.') },
  ],
  tables: [
    { caption: T('O presente dos contratos'), head: [T('Pessoa'), 'ἀγαπάω', 'ποιέω', 'πληρόω'], rows: [[T('eu'), 'ἀγαπῶ', 'ποιῶ', 'πληρῶ'], [T('tu'), 'ἀγαπᾷς', 'ποιεῖς', 'πληροῖς'], [T('ele, ela'), 'ἀγαπᾷ', 'ποιεῖ', 'πληροῖ'], [T('nós'), 'ἀγαπῶμεν', 'ποιοῦμεν', 'πληροῦμεν'], [T('vós'), 'ἀγαπᾶτε', 'ποιεῖτε', 'πληροῦτε'], [T('eles, elas'), 'ἀγαπῶσι(ν)', 'ποιοῦσι(ν)', 'πληροῦσι(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{λαλοῦμεν} vem de qual verbo do dicionário?'), options: [T('λαλάω'), T('λαλέω'), T('λάλω')], answer: 1, explanation: T('{ου} em «nós» resulta aqui de {ε} + {ο}. Um verbo em {-άω} daria {-ῶμεν}, e um sem contração, {-ομεν}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {ποιέω} na forma de «vós», presente: ___'), answer: 'ποιεῖτε', hint: T('Duas vogais iguais se encontram: {ε} + {ε}.'), explanation: T('{ποιέ} + {ετε}: {ε} + {ε} dá {ει}, com circunflexo.') },
    { kind: 'choose', prompt: T('«Tu amas» é:'), options: [T('ἀγαπῶ'), T('ἀγαπᾷς'), T('ἀγαπᾶτε')], answer: 1, explanation: T('O {ς} final marca «tu», e o iota do final {-εις} fica embaixo do {α}.') },
    { kind: 'match', prompt: T('Ligue a forma aberta à fundida.'), pairs: [{ a: 'ἀγαπάομεν', b: 'ἀγαπῶμεν' }, { a: 'ποιέομεν', b: 'ποιοῦμεν' }, { a: 'ἀγαπάετε', b: 'ἀγαπᾶτε' }, { a: 'πληρόει', b: 'πληροῖ' }], answer: [0, 1, 2, 3], explanation: T('{αο} dá {ω}, {εο} dá {ου}, {αε} dá {α}, {οει} dá {οι}.') },
  ],
};
