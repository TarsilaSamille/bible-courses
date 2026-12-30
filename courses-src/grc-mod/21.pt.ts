import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Os casos: de quem é e a quem se chama'),
  subtitle: T('του κόσμου, της ζωής, Κύριε!'),
  section: T('Os casos'),
  bibleRef: ['JHN.8.12'],
  body: C(`O grego de hoje tem quatro casos. Já vimos dois: o nominativo, de quem age, e o acusativo, do objeto e das preposições. Faltam dois.

## O genitivo: de quem

O artigo é {του}, {της}, {του} no singular e {των} no plural. O masculino em {-ος} e o neutro em {-ο} fazem {-ου}: {του κόσμου} «do mundo», {του βιβλίου} «do livro». O feminino ganha {-ς}: {της ζωής} «da vida», {της εκκλησίας}. Os masculinos em {-ας} e {-ης} perdem o {-ς}: {του πατέρα}, {του μαθητή}. O neutro em {-ί} faz {-ιού}: {του παιδιού}.

No plural o final é {-ων}: {των μαθητών} «dos discípulos», {των παιδιών}.

## O acento anda

Em muitos nomes com acento na antepenúltima sílaba ele avança: {ο άνθρωπος}, {του ανθρώπου}, {των ανθρώπων}.

## O vocativo: chamar

{-ος} em geral vira {-ε}: {Κύριε!} «Senhor!», {Πέτρε!}, {φίλε!}. Os outros masculinos só perdem o {-ς}: {Πατέρα!}. Femininos e neutros não mudam: {Μαρία!}

## A quem se dá

«A alguém» se diz com {σε} e acusativo: {Δίνω το ψωμί στον Πέτρο} «dou o pão a Pedro».`),
  vocab: [
    V('φωνή', 'φωνή', 'voz'),
    V('βασιλεία', 'βασιλεία', 'reino'),
    V('πόδι', 'πόδι', 'pé'),
    V('λόγια', 'λόγος', 'palavras'),
    V('αρνί', 'αρνί', 'cordeiro'),
    V('Χριστός', 'Χριστός', 'Cristo'),
    V('μέλλον', 'μέλλον', 'futuro'),
    V('δόξα', 'δόξα', 'glória'),
    V('εντάξει', 'εντάξει', 'está bem'),
    V('Κύριε', 'κύριος', 'Senhor!, ao chamar'),
  ],
  rules: [
    { n: '1', text: T('Genitivo singular: {-ου} para o masculino em {-ος} e o neutro em {-ο}; {-ς} a mais no feminino; sem {-ς} para {-ας} e {-ης}.') },
    { n: '2', text: T('Genitivo plural: {των} + {-ων}.') },
    { n: '3', text: T('Para chamar: {-ος} em geral vira {-ε}, {Κύριε!}.') },
  ],
  notes: [
    { label: T('O que restou do dativo'), text: T('O dativo antigo vive em expressões prontas: {εντάξει} «está bem», ao pé da letra «em ordem», e {δόξα τω Θεώ} «glória a Deus, graças a Deus».') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι τὸ φῶς τοῦ κόσμου', translit: 'eghó imi to fos tu kózmu', gloss: T('Grego antigo: Eu sou a luz do mundo.') },
    { text: 'Εγώ είμαι το φως του κόσμου.', translit: 'eghó íme to fos tu kózmu', gloss: T('Grego de hoje, com o mesmo genitivo: Eu sou a luz do mundo.') },
    { text: 'Κύριε, ακούμε τη φωνή σου.', translit: 'kírie, akúme ti foní su', gloss: T('Senhor, ouvimos a tua voz.') },
  ],
  tables: [
    { caption: T('Os quatro casos no singular'), head: [T('Caso'), 'φίλος', 'πατέρας', 'ζωή', 'παιδί'], rows: [[T('nominativo'), 'ο φίλος', 'ο πατέρας', 'η ζωή', 'το παιδί'], [T('genitivo'), 'του φίλου', 'του πατέρα', 'της ζωής', 'του παιδιού'], [T('acusativo'), 'τον φίλο', 'τον πατέρα', 'τη ζωή', 'το παιδί'], [T('vocativo'), 'φίλε', 'πατέρα', 'ζωή', 'παιδί']] },
  ],
  exercise: { kind: 'choose', prompt: T('«O livro do discípulo» é:'), options: [T('το βιβλίο του μαθητή'), T('το βιβλίο ο μαθητής'), T('το βιβλίο τον μαθητή')], answer: 0, explanation: T('O dono vai para o genitivo: {του}, e o nome em {-ης} perde o {-ς}.') },
  exercises: [
    { kind: 'fill', prompt: T('Genitivo de {η αγάπη}: «ο Θεός της ___» («o Deus do amor»).'), answer: 'αγάπης', hint: T('O feminino ganha uma letra.'), explanation: T('Feminino no genitivo: {της} e {-ς} no fim.') },
    { kind: 'choose', prompt: T('Para chamar {ο Παύλος}, diz-se:'), options: [T('Παύλε!'), T('Παύλος!'), T('Παύλου!')], answer: 0, explanation: T('No vocativo {-ος} vira {-ε}, e o artigo desaparece.') },
    { kind: 'match', prompt: T('Ligue o nominativo ao genitivo.'), pairs: [{ a: 'ο κόσμος', b: 'του κόσμου' }, { a: 'η εκκλησία', b: 'της εκκλησίας' }, { a: 'το παιδί', b: 'του παιδιού' }, { a: 'οι άνθρωποι', b: 'των ανθρώπων' }], answer: [0, 1, 2, 3], explanation: T('O artigo já diz o gênero e o número: {του}, {της} ou {των}.') },
  ],
};
