import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('O artigo definido'),
  subtitle: T('der Vater, die Mutter, das Kind'),
  section: T('Os artigos'),
  bibleRef: ['JHN.14.6', 'JHN.10.9', 'GEN.1.4'],
  body: C(`O alemão tem três gêneros: masculino, feminino e neutro. O artigo mostra qual: {der Vater} «o pai», {die Mutter} «a mãe», {das Kind} «a criança».

## O gênero é da palavra

Nem sempre ele combina com o português: {die Sonne} «o sol» é feminino e {der Mond} «a lua» é masculino. Aprenda cada nome junto com o artigo.

## No plural, die

No plural os três gêneros usam o mesmo artigo: {die Väter}, {die Mütter}, {die Kinder}.

## O artigo muda com o papel na frase

Quem age é o sujeito: {Der Vater kommt} «o pai vem». Quem recebe a ação é o objeto direto: {Ich sehe den Vater} «vejo o pai». Só o masculino mudou, de {der} para {den}. O feminino, o neutro e o plural ficam iguais: {Ich sehe die Mutter}, {Ich sehe das Kind}.

Esses papéis se chamam casos. São quatro, e cada um terá sua lição. A tabela abaixo é um mapa para consultar; por agora bastam as duas primeiras linhas.`),
  vocab: [
    V('die Mutter', 'Mutter', 'mãe'),
    V('das Kind', 'Kind', 'criança, filho'),
    V('die Sonne', 'Sonne', 'sol'),
    V('der Mond', 'Mond', 'lua'),
    V('der Weg', 'Weg', 'caminho'),
    V('die Wahrheit', 'Wahrheit', 'verdade'),
    V('das Leben', 'Leben', 'vida'),
    V('die Finsternis', 'Finsternis', 'trevas'),
    V('der Anfang', 'Anfang', 'princípio'),
    V('sehen', 'sehen', 'ver'),
    V('kommen', 'kommen', 'vir'),
  ],
  rules: [
    { n: '1', text: T('Masculino {der}, feminino {die}, neutro {das}; plural {die} para todos.') },
    { n: '2', text: T('No objeto direto, só o masculino muda: {der} vira {den}.') },
    { n: '3', text: T('Aprenda o nome sempre com o artigo: {die Sonne}, e não só {Sonne}.') },
  ],
  notes: [
    { label: T('Artigo colado na preposição'), text: T('{im} é {in dem} «no», {am} é {an dem}, {zum} é {zu dem}, {zur} é {zu der}, {vom} é {von dem}. É como «no» e «do» em português.') },
  ],
  examples: [
    { text: 'Ich bin der Weg und die Wahrheit und das Leben', gloss: T('Eu sou o caminho e a verdade e a vida.') },
    { text: 'Ich bin die Tür', gloss: T('Eu sou a porta.') },
    { text: 'Da schied Gott das Licht von der Finsternis', gloss: T('Então Deus separou a luz das trevas.') },
    { text: 'Die Mutter sieht den Mond.', gloss: T('A mãe vê a lua.') },
  ],
  tables: [
    { caption: T('O artigo definido nos quatro casos'), head: [T('Papel'), 'Masc.', 'Fem.', T('Neutro'), 'Plural'], rows: [[T('sujeito (nominativo)'), 'der', 'die', 'das', 'die'], [T('objeto direto (acusativo)'), 'den', 'die', 'das', 'die'], [T('a quem (dativo)'), 'dem', 'der', 'dem', 'den'], [T('de quem (genitivo)'), 'des', 'der', 'des', 'der']] },
  ],
  exercise: { kind: 'choose', prompt: T('Que artigo leva {Kind}?'), options: [T('das'), T('der'), T('die')], answer: 0, explanation: T('{Kind} é neutro, qualquer que seja o sexo da criança.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha o artigo definido: «Hier ist ___ Mutter» («Aqui está a mãe»).'), answer: 'die', hint: T('Feminino, sujeito.'), explanation: T('O artigo feminino do sujeito é {die}.') },
    { kind: 'choose', prompt: T('Complete: «Ich sehe ___ Vater» («Vejo o pai»).'), options: [T('den'), T('der'), T('die')], answer: 0, explanation: T('O pai recebe a ação de ver: é objeto direto, e o masculino passa de {der} a {den}.') },
    { kind: 'match', prompt: T('Ligue a forma curta às duas palavras.'), pairs: [{ a: 'im', b: 'in dem' }, { a: 'zum', b: 'zu dem' }, { a: 'zur', b: 'zu der' }, { a: 'vom', b: 'von dem' }], answer: [0, 1, 2, 3], explanation: T('A última letra mostra o artigo: {m} de {dem}, {r} de {der}.') },
  ],
};
