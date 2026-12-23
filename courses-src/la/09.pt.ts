import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Pronomes pessoais e reflexivos'),
  subtitle: T('ego, tu, nos, vos; is, ea, id; se'),
  section: T('Pronomes e frases ligadas'),
  bibleRef: ['JHN.10.30', 'PSA.22.4', 'JHN.1.11'],
  body: C(`Como o verbo já mostra a pessoa, o pronome sujeito aparece para dar destaque ou contraste: {venio} «venho», {ego venio} «eu é que venho».

## Eu e tu

{ego} «eu» e {tu} «tu» têm formas próprias para cada caso: {me} «me», {mihi} «a mim», {te} «te», {tibi} «a ti». {nos} e {vos} servem de sujeito e de objeto; {nobis} e {vobis} são «a nós» e «a vós».

## Ele, ela, isso

{is}, {ea}, {id} têm três gêneros. {eum} é «o», {eam} é «a». O genitivo {ejus} «dele, dela» e o dativo {ei} «a ele, a ela» valem para os três gêneros no singular.

## Com cum

A preposição {cum} se cola atrás destes pronomes: {mecum} «comigo», {tecum} «contigo», {nobiscum}, {vobiscum}.

## O reflexivo se

{se} volta ao sujeito: {Petrus se videt} «Pedro vê a si mesmo». Em {Petrus eum videt}, ele vê outra pessoa. O mesmo vale para {suus} e {ejus}: {filium suum videt} é «vê o próprio filho», e {filium ejus videt} é «vê o filho de outro».`),
  vocab: [
    V('ego', 'ego', 'eu'),
    V('tu', 'tu', 'tu'),
    V('nos', 'nos', 'nós, nos'),
    V('vos', 'vos', 'vós, vos'),
    V('is', 'is', 'ele, aquele'),
    V('mihi', 'ego', 'a mim'),
    V('tibi', 'tu', 'a ti'),
    V('ejus', 'is', 'dele, dela'),
    V('suus', 'suus', 'seu (do próprio sujeito)'),
    V('mecum', 'ego', 'comigo'),
    V('tecum', 'tu', 'contigo'),
  ],
  rules: [
    { n: '1', text: T('{cum} se cola ao pronome: {mecum}, {tecum}, {nobiscum}.') },
    { n: '2', text: T('{se} volta ao sujeito; {eum} e {eam} são outra pessoa.') },
    { n: '3', text: T('{suus} é do sujeito; {ejus} é de outro.') },
  ],
  notes: [
    { label: T('Se no singular e no plural'), text: T('{se} e {sibi} servem para «ele», «ela» e «eles»: {Judæi se vident} pode ser «os judeus veem a si mesmos». Não existe nominativo, porque o reflexivo não é sujeito.') },
  ],
  examples: [
    { text: 'Ego et Pater unum sumus.', gloss: T('Eu e o Pai somos um.') },
    { text: 'quoniam tu mecum es', gloss: T('Porque tu estás comigo.') },
    { text: 'et sui eum non receperunt', gloss: T('E os seus não o receberam.') },
  ],
  tables: [
    { caption: T('Os pronomes pessoais'), head: [T('Caso'), T('eu'), T('tu'), T('nós'), T('vós'), T('reflexivo')], rows: [[T('Nominativo'), 'ego', 'tu', 'nos', 'vos', T('(não há)')], [T('Genitivo'), 'mei', 'tui', 'nostri, nostrum', 'vestri, vestrum', 'sui'], [T('Dativo'), 'mihi', 'tibi', 'nobis', 'vobis', 'sibi'], [T('Acusativo'), 'me', 'te', 'nos', 'vos', 'se'], [T('Ablativo'), 'me', 'te', 'nobis', 'vobis', 'se']] },
    { caption: T('O pronome is, ea, id'), head: [T('Caso'), 'm.', 'f.', 'n.', 'm. pl.', 'f. pl.', 'n. pl.'], rows: [[T('Nominativo'), 'is', 'ea', 'id', 'ei, ii', 'eæ', 'ea'], [T('Genitivo'), 'ejus', 'ejus', 'ejus', 'eorum', 'earum', 'eorum'], [T('Dativo'), 'ei', 'ei', 'ei', 'eis, iis', 'eis, iis', 'eis, iis'], [T('Acusativo'), 'eum', 'eam', 'id', 'eos', 'eas', 'ea'], [T('Ablativo'), 'eo', 'ea', 'eo', 'eis, iis', 'eis, iis', 'eis, iis']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Petrus filium suum amat}. De quem é o filho?'), options: [T('de Pedro'), T('de outro homem'), T('de quem fala')], answer: 0, explanation: T('{suus} volta ao sujeito. Para o filho de outro, seria {filium ejus}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Dominus ___ est» («o Senhor está contigo»).'), answer: 'tecum', hint: T('Preposição e pronome formam uma palavra só.'), explanation: T('O ablativo de {tu} é {te}, e {cum} se cola atrás dele.') },
    { kind: 'choose', prompt: T('{Maria eam videt} é:'), options: [T('Maria vê outra mulher'), T('Maria vê a si mesma'), T('Maria vê um homem')], answer: 0, explanation: T('{eam} é feminino e não volta ao sujeito. «A si mesma» seria {se}.') },
    { kind: 'match', prompt: T('Ligue o dativo ao sentido.'), pairs: [{ a: 'mihi', b: T('a mim') }, { a: 'nobis', b: T('a nós') }, { a: 'vobis', b: T('a vós') }, { a: 'ei', b: T('a ele') }], answer: [0, 1, 2, 3], explanation: T('O dativo mostra a quem se dá ou se diz algo.') },
  ],
};
