import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('O objeto: o acusativo'),
  subtitle: T('βλέπω τον κόσμο'),
  section: T('O nome e o artigo'),
  bibleRef: ['JHN.3.16'],
  body: C(`O nome grego muda de forma conforme o papel na frase. Cada forma se chama caso. Até aqui usamos o nominativo, o caso de quem faz a ação. Quem recebe a ação vai para o acusativo.

## O artigo

{ο} vira {τον} (ton), {η} vira {την} (tin), {το} não muda. No plural: {τους} (tus), {τις} (tis), {τα}.

## O nome masculino

No singular ele perde o {-ς}: {ο κόσμος}, {τον κόσμο} (ton kózmo) «o mundo»; {ο πατέρας}, {τον πατέρα} (ton patéra). No plural, {-οι} vira {-ους}: {τους φίλους} (tus fílus) «os amigos».

## Feminino e neutro

O nome não muda; no feminino só o artigo avisa: {βλέπω τη μητέρα} (vlépo ti mitéra) «vejo a mãe», {βλέπω τις μητέρες}.

## Quem ama quem

{Ο Πέτρος αγαπάει τον Παύλο} (o pétros aghapái ton pávlo) «Pedro ama Paulo». Os finais mostram os papéis, mesmo que a ordem mude.

## Depois de preposição

As preposições comuns pedem acusativo. {σε} (se) «em, a» se junta ao artigo: {στον κόσμο} (ston kózmo) «no mundo», {στο σπίτι} (sto spíti) «em casa».`),
  vocab: [
    V('κόσμος', 'κόσμος', 'mundo (kózmos)'),
    V('γιος', 'γιος', 'filho (yos)'),
    V('κόρη', 'κόρη', 'filha (kóri)'),
    V('νερό', 'νερό', 'água (neró)'),
    V('εκκλησία', 'εκκλησία', 'igreja (eklisía)'),
    V('καρδιά', 'καρδιά', 'coração (kardhyá)'),
    V('σε', 'σε', 'em, a (se)'),
    V('δίνω', 'δίνω', 'dar (dhíno)'),
    V('βρίσκω', 'βρίσκω', 'encontrar (vrísko)'),
    V('ψάχνω', 'ψάχνω', 'procurar (psákhno)'),
  ],
  rules: [
    { n: '1', text: T('Artigos do acusativo: {τον}, {την}, {το}; {τους}, {τις}, {τα}.') },
    { n: '2', text: T('Masculino singular perde o {-ς}: {ο φίλος}, {τον φίλο}.') },
    { n: '3', text: T('{σε} se junta ao artigo: {στον}, {στην}, {στο}, {στους}, {στις}, {στα}.') },
  ],
  notes: [
    { label: T('O ν que vai e vem'), text: T('{την} perde o {ν} antes de muitas consoantes: {τη μητέρα}, {τη ζωή}. Ele fica antes de vogal e de {κ}, {π}, {τ}, {ξ}, {ψ}: {την αγάπη}, {την καρδιά}. Em {τον} a escrita atual costuma manter o {ν}.') },
  ],
  examples: [
    { text: 'Ο Θεός αγαπάει τον κόσμο.', translit: 'o theós aghapái ton kózmo', gloss: T('Deus ama o mundo.') },
    { text: 'ἠγάπησεν ὁ θεὸς τὸν κόσμον', translit: 'ighápisen o theós ton kózmon', gloss: T('Grego antigo, com ν no fim do nome: Deus amou o mundo.') },
    { text: 'Η γυναίκα βρίσκει τους μαθητές στο σπίτι.', translit: 'i yinéka vríski tus mathités sto spíti', gloss: T('A mulher encontra os discípulos em casa.') },
  ],
  tables: [
    { caption: T('Quem age e quem recebe'), head: [T('Nome'), T('Nominativo'), T('Acusativo')], rows: [[T('amigo'), 'ο φίλος', 'τον φίλο'], [T('pai'), 'ο πατέρας', 'τον πατέρα'], [T('irmã'), 'η αδελφή', 'την αδελφή'], [T('livro'), 'το βιβλίο', 'το βιβλίο'], [T('amigos'), 'οι φίλοι', 'τους φίλους'], [T('pais'), 'οι πατέρες', 'τους πατέρες'], [T('irmãs'), 'οι αδελφές', 'τις αδελφές']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Vejo o irmão» é:'), options: [T('Βλέπω ο αδελφός.'), T('Βλέπω τον αδελφό.'), T('Βλέπω τον αδελφός.')], answer: 1, explanation: T('Quem é visto vai para o acusativo: {ο} vira {τον} e o {-ς} cai.') },
  exercises: [
    { kind: 'fill', prompt: T('Junte {σε} + {τον}: «___ ουρανό» («no céu»).'), answer: 'στον', hint: T('Uma palavra só, de quatro letras.'), explanation: T('{σε} perde o {ε} e se cola ao artigo.') },
    { kind: 'choose', prompt: T('Em {Τον Πέτρο αγαπάει ο Παύλος}, quem ama?'), options: [T('Pedro'), T('Paulo'), T('os dois')], answer: 1, explanation: T('{ο Παύλος} está no nominativo, e {τον Πέτρο} no acusativo. A ordem não muda os papéis.') },
    { kind: 'match', prompt: T('Ligue o nominativo ao acusativo.'), pairs: [{ a: 'ο γιος', b: 'τον γιο' }, { a: 'οι φίλοι', b: 'τους φίλους' }, { a: 'η κόρη', b: 'την κόρη' }, { a: 'οι μητέρες', b: 'τις μητέρες' }], answer: [0, 1, 2, 3], explanation: T('O artigo muda em todos estes, e o nome masculino muda também.') },
  ],
};
