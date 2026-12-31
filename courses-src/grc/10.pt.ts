import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('O imperativo'),
  subtitle: T('πίστευε, πίστευσον'),
  section: T('O verbo'),
  bibleRef: ['MRK.1.15', 'MRK.5.36', 'LUK.8.50', 'JHN.2.19', 'MRK.4.9'],
  body: C(`O imperativo dá ordens, conselhos e faz pedidos, também a Deus.

## Para «tu» e para «vós»

No presente: {λῦε} (lye) «solta», {λύετε} (lyete) «soltai». No aoristo: {λῦσον} (lyson), {λύσατε} (lysate). Não há aumento.

## Presente e aoristo

O presente pede a ação como processo ou hábito; o aoristo a pede como um todo. A escolha pode ser só de ponto de vista. A mesma fala de Jesus a Jairo aparece como {πίστευε} (pisteue) em Marcos 5:36 e {πίστευσον} (pisteuson) em Lucas 8:50.

## A terceira pessoa

O grego também dá ordens na terceira pessoa: {ἀκουέτω} (akouetō) «que ele ouça», {λυσάτω} (lysatō) «que ele solte».

## Proibir

Há dois modos: {μή} + imperativo presente, {μὴ φοβοῦ} (mē phobou) «não temas»; e {μή} + subjuntivo aoristo, {μὴ νομίσητε} (mē nomisēte) «não penseis».

## «Vós» parece indicativo

{πιστεύετε} pode ser «credes» ou «crede!». O contexto decide.`),
  vocab: [
    V('μετανοέω', 'μετανοέω', 'arrepender-se'),
    V('φοβέομαι', 'φοβέομαι', 'temer'),
    V('νομίζω', 'νομίζω', 'pensar, supor'),
    V('αἰτέω', 'αἰτέω', 'pedir'),
    V('ἀκολουθέω', 'ἀκολουθέω', 'seguir'),
    V('ἑτοιμάζω', 'ἑτοιμάζω', 'preparar'),
    V('μόνον', 'μόνον', 'somente'),
    V('ναός', 'ναός', 'templo, santuário'),
    V('οὖς', 'οὖς', 'ouvido, orelha'),
  ],
  rules: [
    { n: '1', text: T('Aoristo: {-σον} para um, {-σατε} para vários.') },
    { n: '2', text: T('Proibição: {μή} + imperativo presente ou {μή} + subjuntivo aoristo.') },
    { n: '3', text: T('O final {-τω} é ordem na terceira pessoa: «que ele…».') },
  ],
  notes: [
    { label: T('Nem sempre «para de»'), text: T('{μή} com imperativo presente às vezes pede que se pare algo já começado, às vezes proíbe em geral. A forma sozinha não decide; é a cena que mostra.') },
  ],
  examples: [
    { text: 'μετανοεῖτε καὶ πιστεύετε ἐν τῷ εὐαγγελίῳ', translit: 'metanoeite kai pisteuete en tō euangeliō', gloss: T('Arrependei-vos e crede no evangelho.') },
    { text: 'μὴ φοβοῦ, μόνον πίστευε', translit: 'mē phobou, monon pisteue', gloss: T('Não temas, somente crê.') },
    { text: 'λύσατε τὸν ναὸν τοῦτον', translit: 'lysate ton naon touton', gloss: T('Destruí este templo.') },
    { text: 'ὃς ἔχει ὦτα ἀκούειν, ἀκουέτω', translit: 'hos echei ōta akouein, akouetō', gloss: T('Quem tem ouvidos para ouvir, ouça.') },
  ],
  tables: [
    { caption: T('O imperativo de λύω'), head: [T('Pessoa'), T('Presente'), T('Aoristo')], rows: [[T('tu'), 'λῦε', 'λῦσον'], [T('ele, ela'), 'λυέτω', 'λυσάτω'], [T('vós'), 'λύετε', 'λύσατε'], [T('eles, elas'), 'λυέτωσαν', 'λυσάτωσαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ἀκουέτω} quer dizer:'), options: [T('ouvi! (vós)'), T('que ele ouça'), T('ele ouvia')], answer: 1, explanation: T('{-τω} é o final de imperativo da terceira pessoa.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {πιστεύω} no imperativo aoristo, para uma pessoa: ___'), answer: 'πίστευσον', hint: T('Compare com {λῦσον}.'), explanation: T('Radical + {-σον}, sem aumento: «crê!».') },
    { kind: 'choose', prompt: T('Qual frase é uma proibição?'), options: [T('οὐκ ἀκούετε'), T('μὴ νομίσητε'), T('λύσατε')], answer: 1, explanation: T('{μή} com subjuntivo aoristo proíbe. {οὐκ ἀκούετε} só nega um fato: «não ouvis».') },
    { kind: 'match', prompt: T('Ligue o imperativo presente ao aoristo.'), pairs: [{ a: 'λῦε', b: 'λῦσον' }, { a: 'λυέτω', b: 'λυσάτω' }, { a: 'λύετε', b: 'λύσατε' }, { a: 'πίστευε', b: 'πίστευσον' }], answer: [0, 1, 2, 3], explanation: T('O aoristo acrescenta {σ}; a pessoa continua a mesma em cada par.') },
  ],
};
