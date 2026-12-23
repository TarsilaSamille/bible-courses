import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Oito verbos irregulares'),
  subtitle: T('aller, venir, faire, dire, pouvoir, vouloir, devoir, savoir'),
  section: T('Os verbos'),
  bibleRef: ['JHN.14.2', 'JHN.14.5-6', 'JHN.15.5'],
  body: C(`Estes verbos aparecem em toda página. Vale decorar o presente.

## Ir e vir

{je vais} «vou», {je viens} «venho». Com outro verbo, os dois mudam o tempo da frase:

{aller} + infinitivo fala do futuro próximo: {je vais parler} «vou falar». {venir de} + infinitivo fala do que acabou de acontecer: {je viens de parler} «acabo de falar».

## Fazer e dizer

{je fais} «faço», {je dis} «digo». Atenção a «vós»: {vous faites}, {vous dites}, sem {-ez}.

## Poder, querer, dever

{je peux} «posso», {je veux} «quero», {je dois} «devo». O infinitivo vem direto: {je veux lire} «quero ler». Com {nous} e {vous} a vogal muda: {nous pouvons}, {nous voulons}, {nous devons}. Com {ils} não: {ils peuvent}, {ils veulent}, {ils doivent}.

## Saber e conhecer

{je sais} «sei» vem de {savoir}: saber um fato ou saber fazer. {je connais} «conheço» vem de {connaître}: conhecer alguém ou um lugar. {je sais lire} «sei ler»; {je connais Marie} «conheço Maria».`),
  vocab: [
    V('aller', 'aller', 'ir'),
    V('venir', 'venir', 'vir'),
    V('faire', 'faire', 'fazer'),
    V('dire', 'dire', 'dizer'),
    V('pouvoir', 'pouvoir', 'poder'),
    V('vouloir', 'vouloir', 'querer'),
    V('devoir', 'devoir', 'dever'),
    V('savoir', 'savoir', 'saber'),
    V('connaître', 'connaître', 'conhecer'),
    V('lire', 'lire', 'ler'),
    V('place', 'place', 'lugar'),
  ],
  rules: [
    { n: '1', text: T('{aller} + infinitivo: futuro próximo. {venir de} + infinitivo: passado recente.') },
    { n: '2', text: T('{pouvoir}, {vouloir}, {devoir}, {savoir} + infinitivo, sem preposição.') },
    { n: '3', text: T('{savoir} para fatos; {connaître} para pessoas e lugares.') },
  ],
  notes: [
    { label: T('ne sozinho'), text: T('Na linguagem literária, {savoir} e {pouvoir} podem negar só com {ne}. Tomé diz {nous ne savons où tu vas} «não sabemos para onde vais», sem {pas}.') },
  ],
  examples: [
    { text: 'Je vais vous préparer une place', gloss: T('Vou preparar-vos um lugar.') },
    { text: 'Nul ne vient au Père que par moi', gloss: T('Ninguém vem ao Pai a não ser por mim.') },
    { text: 'sans moi vous ne pouvez rien faire', gloss: T('Sem mim nada podeis fazer.') },
  ],
  tables: [
    { caption: T('Presente dos irregulares'), head: [T('Verbo'), 'je', 'tu', 'il, elle', 'nous', 'vous', 'ils, elles'], rows: [['aller', 'vais', 'vas', 'va', 'allons', 'allez', 'vont'], ['venir', 'viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], ['faire', 'fais', 'fais', 'fait', 'faisons', 'faites', 'font'], ['dire', 'dis', 'dis', 'dit', 'disons', 'dites', 'disent'], ['pouvoir', 'peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], ['vouloir', 'veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], ['devoir', 'dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], ['savoir', 'sais', 'sais', 'sait', 'savons', 'savez', 'savent']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Il vient de parler} quer dizer:'), options: [T('ele vai falar'), T('ele quer falar'), T('ele acaba de falar')], answer: 2, explanation: T('{venir de} + infinitivo é um passado muito recente.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Vous ___ la vérité» (dire, presente).'), answer: 'dites', hint: T('A forma é irregular, como em {faire}.'), explanation: T('{vous dites}, {vous faites} e {vous êtes} não terminam em {-ez}.') },
    { kind: 'choose', prompt: T('«Eu conheço Pedro» é:'), options: [T('Je sais Pierre'), T('Je peux Pierre'), T('Je connais Pierre')], answer: 2, explanation: T('Para pessoas usa-se {connaître}. {savoir} é para fatos.') },
    { kind: 'match', prompt: T('Ligue a forma ao infinitivo.'), pairs: [{ a: 'vais', b: 'aller' }, { a: 'font', b: 'faire' }, { a: 'peux', b: 'pouvoir' }, { a: 'veulent', b: 'vouloir' }], answer: [0, 1, 2, 3], explanation: T('{aller}, {faire}, {pouvoir} e {vouloir} mudam a vogal ou a raiz conforme a pessoa.') },
  ],
};
