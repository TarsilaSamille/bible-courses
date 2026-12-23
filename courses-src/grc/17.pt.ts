import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Comparar, e uma leitura: Marcos 1:7-8'),
  subtitle: T('ἰσχυρός, ἰσχυρότερος; μέγας, μείζων'),
  section: T('O verbo'),
  bibleRef: ['MRK.1.7-8', 'JHN.14.28', 'MAT.11.11'],
  body: C(`O comparativo diz «mais forte», «maior».

## A forma

A regular é {-τερος}: {ἰσχυρός} «forte», {ἰσχυρότερος} «mais forte». {μέγας} «grande» tem {μείζων} «maior», {πολύς} «muito» tem {πλείων} «mais», {ἀγαθός} tem {κρείττων} «melhor».

## «Do que»

O segundo termo vai no genitivo: {μείζων μου} «maior do que eu». Também se usa {ἤ} «do que», com o mesmo caso nos dois termos.

## A leitura

João Batista fala em Marcos 1:7: {ἔρχεται ὁ ἰσχυρότερός μου ὀπίσω μου}. O verbo {ἔρχεται} vem primeiro. O sujeito é o comparativo com artigo, «o mais forte». O primeiro {μου} é o termo da comparação, «do que eu»; o segundo depende de {ὀπίσω} «depois de».

No versículo 8 há dois contrastes. {ἐγώ} se opõe a {αὐτός}, e {ἐβάπτισα}, aoristo, se opõe a {βαπτίσει}, futuro: o radical {βαπτι-}, um {σ} e os finais do presente. O meio também muda: {ὕδατι} «com água», dativo sem preposição, e {ἐν πνεύματι ἁγίῳ} «em Espírito Santo».`),
  vocab: [
    V('ἰσχυρός', 'ἰσχυρός', 'forte'),
    V('μέγας', 'μέγας', 'grande'),
    V('μείζων', 'μέγας', 'maior'),
    V('πολύς', 'πολύς', 'muito'),
    V('μικρός', 'μικρός', 'pequeno'),
    V('ὀπίσω', 'ὀπίσω', 'atrás de, depois de'),
    V('ἱκανός', 'ἱκανός', 'digno, capaz'),
    V('ἱμάς', 'ἱμάς', 'correia'),
    V('ὑπόδημα', 'ὑπόδημα', 'sandália'),
    V('ἤ', 'ἤ', 'ou; do que'),
  ],
  rules: [
    { n: '1', text: T('Comparativo regular: {-τερος}, {-τέρα}, {-τερον}.') },
    { n: '2', text: T('«Do que»: genitivo, ou {ἤ} com o mesmo caso.') },
    { n: '3', text: T('O dativo sem preposição pode indicar o meio: {ὕδατι} «com água».') },
  ],
  notes: [
    { label: T('Comparativo com sentido de superlativo'), text: T('No Novo Testamento o comparativo às vezes vale por «o mais… de todos». Em Marcos 9:34 os discípulos discutem {τίς μείζων}, «quem era o maior».') },
  ],
  examples: [
    { text: 'ἔρχεται ὁ ἰσχυρότερός μου ὀπίσω μου', translit: 'erchetai ho ischyroteros mou opisō mou', gloss: T('Depois de mim vem aquele que é mais forte do que eu.') },
    { text: 'οὗ οὐκ εἰμὶ ἱκανὸς κύψας λῦσαι τὸν ἱμάντα τῶν ὑποδημάτων αὐτοῦ', translit: 'hou ouk eimi hikanos kypsas lysai ton himanta tōn hypodēmatōn autou', gloss: T('de quem não sou digno de, abaixando-me, desatar a correia das sandálias') },
    { text: 'ἐγὼ ἐβάπτισα ὑμᾶς ὕδατι, αὐτὸς δὲ βαπτίσει ὑμᾶς ἐν πνεύματι ἁγίῳ', translit: 'egō ebaptisa hymas hydati, autos de baptisei hymas en pneumati hagiō', gloss: T('Eu vos batizei com água, mas ele vos batizará em Espírito Santo.') },
    { text: 'ὁ πατὴρ μείζων μού ἐστιν', translit: 'ho patēr meizōn mou estin', gloss: T('O Pai é maior do que eu.') },
  ],
  tables: [
    { caption: T('Comparativos'), head: [T('Adjetivo'), T('Comparativo'), T('Sentido')], rows: [['ἰσχυρός', 'ἰσχυρότερος', T('mais forte')], ['μικρός', 'μικρότερος', T('menor')], ['μέγας', 'μείζων', T('maior')], ['πολύς', 'πλείων', T('mais')], ['ἀγαθός', 'κρείττων', T('melhor')], ['κακός', 'χείρων', T('pior')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {ὁ πατὴρ μείζων μού ἐστιν}, por que {μου} está no genitivo?'), options: [T('É posse: «meu».'), T('É o objeto do verbo.'), T('É o termo da comparação: «do que eu».')], answer: 2, explanation: T('Depois de comparativo, o genitivo sozinho equivale a «do que».') },
  exercises: [
    { kind: 'fill', prompt: T('Forme o comparativo de {μικρός}, no nominativo masculino: ___'), answer: 'μικρότερος', hint: T('É regular, como o de {ἰσχυρός}.'), explanation: T('Radical {μικρο-} + {-τερος}: «menor».') },
    { kind: 'choose', prompt: T('Em Marcos 1:8, {βαπτίσει} é:'), options: [T('aoristo, «ele batizou»'), T('presente, «ele batiza»'), T('futuro, «ele batizará»')], answer: 2, explanation: T('Tem {σ} e final {-ει}, sem aumento. O presente seria {βαπτίζει}.') },
    { kind: 'match', prompt: T('Ligue o adjetivo ao comparativo.'), pairs: [{ a: 'μέγας', b: 'μείζων' }, { a: 'πολύς', b: 'πλείων' }, { a: 'ἀγαθός', b: 'κρείττων' }, { a: 'ἰσχυρός', b: 'ἰσχυρότερος' }], answer: [0, 1, 2, 3], explanation: T('Os três primeiros são irregulares, como «maior» e «melhor»; o último segue a regra.') },
  ],
};
