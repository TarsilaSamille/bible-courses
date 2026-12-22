import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Pronúncia e pronomes'),
  subtitle: T('saya, aku, kamu, Anda, dia'),
  section: T('Sons e pronomes'),
  bibleRef: ['JHN.14.6'],
  body: C(`O indonésio se escreve com o alfabeto latino e quase sempre como se fala. Não há acentos gráficos. A sílaba forte costuma ser a penúltima: {membaca} soa mem-BA-tcha.

## Letras que mudam de som

O {c} é sempre «tch», como em {cinta} «amor». O {j} é «dj», como em {jalan} «caminho». O {g} é sempre duro, como em «gato». O par {ng} é um som só, o do inglês «sing»: {dengan} «com». O par {ny} é o nosso «nh»: {nyanyi} «cantar». O {h} se pronuncia, e o {r} é vibrado.

## Os pronomes

O verbo não muda de pessoa para pessoa, então o pronome é que diz quem age. Para «eu», {saya} é neutro e educado, {aku} é íntimo e é o único «eu» da Bíblia, até quando alguém fala com Deus. Para «você», {kamu} é informal e {Anda} é formal. {dia} serve para «ele» e «ela».

Há dois «nós»: {kita} inclui a pessoa com quem se fala, {kami} a deixa de fora. Quem ora a Deus diz {kami}.`),
  vocab: [
    V('saya', 'saya', 'eu (neutro, educado)'),
    V('aku', 'aku', 'eu (íntimo)'),
    V('kamu', 'kamu', 'você (informal)'),
    V('Anda', 'anda', 'você (formal)'),
    V('dia', 'dia', 'ele, ela'),
    V('kami', 'kami', 'nós (sem você)'),
    V('kita', 'kita', 'nós (com você)'),
    V('mereka', 'mereka', 'eles, elas'),
    V('cinta', 'cinta', 'amor'),
    V('jalan', 'jalan', 'caminho'),
    V('dengan', 'dengan', 'com'),
    V('membaca', 'baca', 'ler'),
  ],
  rules: [
    { n: '1', text: T('{saya} não muda de forma: é «eu», «me» e, depois do nome, «meu».') },
    { n: '2', text: T('{kita} inclui quem ouve; {kami} exclui quem ouve.') },
    { n: '3', text: T('{dia} não distingue homem de mulher.') },
  ],
  notes: [
    { label: T('Ia e dia'), text: T('{ia} é uma variante de {dia} usada como sujeito. Na Bíblia, {Ia} e {Dia} com maiúscula se referem a Deus ou a Jesus.') },
  ],
  examples: [
    { text: 'Akulah jalan dan kebenaran dan hidup.', gloss: T('Eu sou o caminho, a verdade e a vida.') },
    { text: 'Saya membaca Alkitab.', gloss: T('Eu leio a Bíblia.') },
    { text: 'Kita bernyanyi bersama.', gloss: T('Nós cantamos juntos (você também).') },
  ],
  tables: [
    { caption: T('Pronomes pessoais'), head: [T('Pessoa'), T('Forma'), T('Uso')], rows: [[T('eu'), 'saya, aku', T('neutro, íntimo')], [T('você'), 'kamu, Anda', 'informal, formal'], [T('ele, ela'), 'dia, ia', T('sem gênero')], [T('nós'), 'kita, kami', T('com você, sem você')], [T('eles'), 'mereka', T('só pessoas')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Numa oração dirigida a Deus, qual é o «nós» certo?'), options: [T('kita'), T('kami'), T('mereka')], answer: 1, explanation: T('Deus é quem ouve, e {kami} deixa de fora quem ouve. {kita} incluiria Deus no grupo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o «eu» neutro e educado: «___ membaca Alkitab».'), answer: 'Saya', hint: T('Não é o pronome íntimo.'), explanation: T('{saya} serve em qualquer situação; {aku} é para intimidade.') },
    { kind: 'choose', prompt: T('Como soa o c de {cinta}?'), options: [T('«k»'), T('«tch»'), T('«s»')], answer: 1, explanation: T('Em indonésio a letra c tem um som só, em qualquer posição.') },
    { kind: 'match', prompt: T('Ligue o pronome ao sentido.'), pairs: [{ a: 'dia', b: T('ele, ela') }, { a: 'mereka', b: T('eles, elas') }, { a: 'Anda', b: T('você (formal)') }, { a: 'aku', b: T('eu (íntimo)') }], answer: [0, 1, 2, 3], explanation: T('O verbo fica igual com qualquer um deles.') },
  ],
};
