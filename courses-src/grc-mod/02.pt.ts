import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('O artigo e os três gêneros'),
  subtitle: T('ο λόγος, η αγάπη, το φως'),
  section: T('O nome e o artigo'),
  bibleRef: ['1JN.4.8'],
  body: C(`Todo nome grego tem gênero: masculino, feminino ou neutro. O artigo «o, a» muda com ele: {ο} (o), {η} (i), {το} (to).

## Masculino: ο

{ο λόγος} (o lóghos) «a palavra», {ο πατέρας} (o patéras) «o pai», {ο μαθητής} (o mathitís) «o discípulo». O nome costuma terminar em {-ος}, {-ας} ou {-ης}.

## Feminino: η

{η γυναίκα} (i yinéka) «a mulher», {η αγάπη} (i aghápi) «o amor». Costuma terminar em {-α} ou {-η}.

## Neutro: το

{το βιβλίο} (to vivlío) «o livro», {το παιδί} (to pedhí) «a criança», {το όνομα} (to ónoma) «o nome». Costuma terminar em {-ο}, {-ι} ou {-μα}.

O gênero é da palavra, não da coisa: «criança» é neutro, e «amor», masculino em português, é feminino em grego.

## Nomes de pessoas

O grego põe artigo antes do nome próprio: {ο Πέτρος} (o pétros) «Pedro», {η Μαρία} (i maría) «Maria», {ο Θεός} (o theós) «Deus».

## Uma frase inteira

{είναι} (íne) quer dizer «é»: {Ο Πέτρος είναι μαθητής} «Pedro é discípulo».`),
  vocab: [
    V('πατέρας', 'πατέρας', 'pai (patéras)'),
    V('μητέρα', 'μητέρα', 'mãe (mitéra)'),
    V('γυναίκα', 'γυναίκα', 'mulher (yinéka)'),
    V('άνθρωπος', 'άνθρωπος', 'ser humano, homem (ánthropos)'),
    V('μαθητής', 'μαθητής', 'discípulo, aluno (mathitís)'),
    V('αγάπη', 'αγάπη', 'amor (aghápi)'),
    V('παιδί', 'παιδί', 'criança (pedhí)'),
    V('όνομα', 'όνομα', 'nome (ónoma)'),
    V('ζωή', 'ζωή', 'vida (zoí)'),
    V('είναι', 'είμαι', 'é (íne)'),
  ],
  rules: [
    { n: '1', text: T('Masculino {ο}, feminino {η}, neutro {το}.') },
    { n: '2', text: T('O final do nome dá uma boa pista do gênero: {-ος}, {-ας}, {-ης}; {-α}, {-η}; {-ο}, {-ι}, {-μα}.') },
    { n: '3', text: T('Nome próprio leva artigo: {ο Πέτρος}, {η Μαρία}.') },
  ],
  notes: [
    { label: T('Pistas que enganam'), text: T('{το φως} é neutro, embora termine em {-ς}. {η οδός} (i odhós) «a rua» é feminino, embora termine em {-ος}. Por isso convém guardar o nome junto com o artigo.') },
  ],
  examples: [
    { text: 'Ο Θεός είναι αγάπη.', translit: 'o theós íne aghápi', gloss: T('Deus é amor.') },
    { text: 'ὁ θεὸς ἀγάπη ἐστίν', translit: 'o theós aghápi estín', gloss: T('Grego antigo: Deus é amor.') },
    { text: 'Η Μαρία είναι η μητέρα.', translit: 'i maría íne i mitéra', gloss: T('Maria é a mãe.') },
  ],
  tables: [
    { caption: T('Artigo e final do nome'), head: [T('Gênero'), T('Artigo'), T('Exemplos')], rows: [[T('masculino'), 'ο', 'λόγος, πατέρας, μαθητής'], [T('feminino'), 'η', 'γυναίκα, αγάπη'], [T('neutro'), 'το', 'βιβλίο, παιδί, όνομα']] },
  ],
  exercise: { kind: 'choose', prompt: T('Que artigo vai com {παιδί}?'), options: [T('ο'), T('η'), T('το')], answer: 2, explanation: T('Nome em {-ι} é neutro: {το παιδί}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha o artigo: «___ γυναίκα» («a mulher»).'), answer: 'η', hint: T('Nome feminino em {-α}.'), explanation: T('O artigo feminino é {η}, lido i.') },
    { kind: 'choose', prompt: T('Como se diz «Pedro é discípulo»?'), options: [T('Πέτρος είναι ο μαθητής.'), T('Η Πέτρος είναι μαθητής.'), T('Ο Πέτρος είναι μαθητής.')], answer: 2, explanation: T('O nome de homem leva {ο}, e «discípulo» fica sem artigo porque só diz o que ele é.') },
    { kind: 'match', prompt: T('Ligue o nome ao gênero.'), pairs: [{ a: 'πατέρας', b: T('masculino') }, { a: 'αγάπη', b: T('feminino') }, { a: 'βιβλίο', b: T('neutro') }], answer: [0, 1, 2], explanation: T('{-ας} é final masculino, {-η} feminino e {-ο} neutro.') },
  ],
};
