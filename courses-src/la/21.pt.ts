import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Para que o subjuntivo serve'),
  subtitle: T('ut videat, ne videat, cum esset, eamus'),
  section: T('Particípios, gerúndio e condição'),
  bibleRef: ['JHN.10.10', 'MAT.7.1', 'GEN.1.26', '1CO.13.11'],
  body: C(`Você já viu o subjuntivo em desejos e em condições irreais. Ele aparece também em frases que dependem de outra.

## Finalidade

{ut} com subjuntivo é «para que»: {venio ut te videam} «venho para te ver». Para negar usa-se {ne}: {ne videat} «para que não veja». A Vulgata também diz {ut non}.

## Resultado

Depois de {ita}, {tam} ou {sic}, {ut} mostra a consequência: {ita clamavit ut omnes audirent} «gritou tanto que todos ouviram». Aqui a negação é {ut non}.

## Cum

{cum} com subjuntivo é «quando» ou «como, já que»: {cum esset servus} «quando era servo». Não o confunda com a preposição, que vem com ablativo.

## Convite

Na primeira pessoa do plural, o subjuntivo convida: {eamus} «vamos», {oremus} «oremos».

## Presente ou imperfeito

Se o verbo principal está no presente ou no futuro, usa-se em geral o presente: {venio ut videam}. Se está no passado, o imperfeito: {veni ut viderem} «vim para ver». Quando {veni} quer dizer «vim e estou aqui», o presente também é possível: {veni ut habeant}.`),
  vocab: [
    V('ut', 'ut', 'para que; de modo que; como'),
    V('ne', 'ne', 'para que não'),
    V('ita', 'ita', 'assim, de tal modo'),
    V('tam', 'tam', 'tão'),
    V('oro', 'oro', 'orar (inf. orare)'),
    V('clamo', 'clamo', 'gritar, clamar (inf. clamare)'),
    V('imago', 'imago', 'imagem (f., gen. imaginis)'),
    V('similitudo', 'similitudo', 'semelhança (f., gen. similitudinis)'),
    V('parvulus', 'parvulus', 'criança pequena (m.)'),
  ],
  rules: [
    { n: '1', text: T('{ut} + subjuntivo: finalidade ou resultado.') },
    { n: '2', text: T('{cum} + subjuntivo: quando, já que. {cum} + ablativo: com.') },
    { n: '3', text: T('Em geral, principal no presente: subjuntivo presente; no passado: imperfeito.') },
  ],
  notes: [
    { label: T('Ut com indicativo'), text: T('Com indicativo, ou sem verbo, {ut} é «como» ou «assim que»: {ut parvulus} «como criança», {ut audivit} «assim que ouviu». O modo do verbo resolve a dúvida.') },
  ],
  examples: [
    { text: 'Ego veni ut vitam habeant', gloss: T('Eu vim para que tenham vida.') },
    { text: 'Nolite judicare, ut non judicemini.', gloss: T('Não julgueis, para que não sejais julgados.') },
    { text: 'Faciamus hominem ad imaginem et similitudinem nostram', gloss: T('Façamos o homem à nossa imagem e semelhança.') },
    { text: 'Cum essem parvulus, loquebar ut parvulus', gloss: T('Quando eu era criança, falava como criança.') },
  ],
  tables: [
    { caption: T('Usos do subjuntivo'), head: [T('Uso'), T('Latim'), T('Sentido')], rows: [[T('finalidade'), 'ut veniat', T('para que venha')], [T('finalidade negativa'), 'ne veniat', T('para que não venha')], [T('resultado'), 'ita ut veniat', T('de modo que vem')], [T('tempo ou causa'), 'cum veniret', T('quando vinha')], [T('convite'), 'veniamus', T('venhamos')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {loquebar ut parvulus}, {ut} quer dizer:'), options: [T('como'), T('para que'), T('quando')], answer: 0, explanation: T('Sem subjuntivo depois dele, {ut} compara: «como uma criança».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Venio ut te ___» («venho para te ver»; use {video}).'), answer: 'videam', hint: T('Subjuntivo presente, primeira pessoa do singular.'), explanation: T('A finalidade pede {ut} com subjuntivo. Como {venio} é presente, usa-se o presente.') },
    { kind: 'choose', prompt: T('{Cum esset in terra} é:'), options: [T('quando estava na terra'), T('com ele na terra'), T('para que estivesse na terra')], answer: 0, explanation: T('{cum} seguido de verbo no subjuntivo é «quando». Como preposição, viria com um ablativo.') },
    { kind: 'match', prompt: T('Ligue o latim ao sentido.'), pairs: [{ a: 'ut videat', b: T('para que veja') }, { a: 'ne videat', b: T('para que não veja') }, { a: 'videamus', b: T('vejamos') }, { a: 'cum videret', b: T('quando via') }], answer: [0, 1, 2, 3], explanation: T('{ut} afirma a finalidade, {ne} a nega, {-mus} no subjuntivo convida, e {cum} marca o tempo.') },
  ],
};
