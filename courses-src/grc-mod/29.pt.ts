import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('A ordem da frase e as conjunções'),
  subtitle: T('και, αλλά, ότι, γιατί, αν'),
  section: T('A frase'),
  bibleRef: ['JHN.21.16'],
  body: C(`Os finais mostram quem age e quem recebe, e por isso a ordem da frase é bastante livre. Ela serve para dar destaque.

## A ordem comum

Sujeito, verbo, objeto: {Ο Ιωάννης έγραψε το βιβλίο}. O verbo pode vir na frente, sobretudo ao contar um fato: {Ήρθε ο Κύριος} «veio o Senhor».

## O objeto na frente

Quando se começa pelo objeto já conhecido, um pronome curto o repete: {Το βιβλίο το έγραψε ο Ιωάννης} «o livro, quem escreveu foi João».

## Juntar

{και} «e», {αλλά} «mas», {όμως} «porém», {ή} «ou».

## Explicar

{γιατί} e {επειδή} «porque», {για να} «para», {αν} «se», {όταν} «quando», {ενώ} «enquanto, embora».

{Ήρθε για να μας σώσει} «veio para nos salvar». {Αν θέλεις, έλα} «se queres, vem».

## Dizer que

Depois de «saber, dizer, crer», um fato vem com {ότι} ou {πως}: {Πιστεύω ότι ζει} «creio que ele vive». Um desejo vem com {να}: {Θέλω να ζήσει} «quero que ele viva».`),
  vocab: [
    V('αλλά', 'αλλά', 'mas'),
    V('όμως', 'όμως', 'porém'),
    V('ή', 'ή', 'ou'),
    V('επειδή', 'επειδή', 'porque'),
    V('αν', 'αν', 'se'),
    V('ενώ', 'ενώ', 'enquanto, embora'),
    V('ότι', 'ότι', 'que, depois de «saber»'),
    V('πως', 'πως', 'que, depois de «dizer»'),
    V('λοιπόν', 'λοιπόν', 'então, pois'),
    V('αλήθεια', 'αλήθεια', 'verdade'),
  ],
  rules: [
    { n: '1', text: T('Fato: {ότι} ou {πως}. Desejo ou possibilidade: {να}.') },
    { n: '2', text: T('Objeto conhecido na frente: um pronome o repete.') },
    { n: '3', text: T('Finalidade: {για να} + verbo.') },
  ],
  notes: [
    { label: T('Uma palavra para pergunta e resposta'), text: T('{γιατί} é «por quê?» e «porque»: {Γιατί κλαις; Γιατί φοβάμαι} «Por que choras? Porque tenho medo». {επειδή} serve só para a resposta.') },
  ],
  examples: [
    { text: 'σὺ οἶδας ὅτι φιλῶ σε', translit: 'si ídhas óti filó se', gloss: T('Grego antigo, com o mesmo ὅτι: Tu sabes que te amo.') },
    { text: 'Το γράμμα το διάβασαν οι αδελφοί.', translit: 'to ghráma to dhyávasan i adhelfí', gloss: T('A carta, quem leu foram os irmãos.') },
    { text: 'Χαίρομαι γιατί είστε εδώ.', translit: 'khérome yatí íste edhó', gloss: T('Alegro-me porque estais aqui.') },
  ],
  tables: [
    { caption: T('Conjunções'), head: [T('Palavra'), T('Sentido'), T('Exemplo')], rows: [['αλλά', T('mas'), 'θέλω, αλλά δεν μπορώ'], ['επειδή', T('porque'), 'έφυγε επειδή φοβόταν'], ['για να', T('para'), 'ήρθε για να δει'], ['αν', T('se'), 'αν θέλεις, έλα'], ['ότι', T('que'), 'ξέρω ότι ζει']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Sei que Deus me ama» é:'), options: [T('Ξέρω να ο Θεός με αγαπάει.'), T('Ξέρω αν ο Θεός με αγαπάει.'), T('Ξέρω ότι ο Θεός με αγαπάει.')], answer: 2, explanation: T('Depois de «saber», o fato vem com {ότι}; {αν} seria «se».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «___ θέλεις, μπορείς να έρθεις» («se queres, podes vir»).'), answer: ['αν', 'εάν'], hint: T('Condição, palavra de duas letras.'), explanation: T('{αν} introduz a condição; há também a forma {εάν}.') },
    { kind: 'choose', prompt: T('Em {Το ψωμί το έφαγε ο Πέτρος}, o segundo {το} é:'), options: [T('o artigo de Pedro'), T('o sujeito da frase'), T('um pronome que repete «pão»')], answer: 2, explanation: T('O objeto na frente é retomado por um pronome curto antes do verbo.') },
    { kind: 'match', prompt: T('Ligue as partes da frase.'), pairs: [{ a: 'Κλαίει', b: 'επειδή φοβάται' }, { a: 'Πάω στην πόλη', b: 'για να βρω ψωμί' }, { a: 'Ξέρω', b: 'ότι είσαι εδώ' }, { a: 'Αν θέλεις,', b: 'έλα μαζί μας' }], answer: [0, 1, 2, 3], explanation: T('Cada conjunção pede um sentido: causa, finalidade, fato; depois da condição vem o convite.') },
  ],
};
