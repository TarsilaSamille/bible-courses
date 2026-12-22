import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('O advérbio: como se forma'),
  subtitle: T('lentamente, bene, male'),
  section: T('O advérbio'),
  bibleRef: ['JHN.8.31', 'JHN.21.15', '1CO.13.12'],
  body: C(`O advérbio diz como, quando ou quanto. Ele não muda com gênero nem número.

## -mente

Junta-se ao feminino do adjetivo: {lento} → {lentamente} «lentamente», {vero} → {veramente} «verdadeiramente». Adjetivo em {-e} recebe {-mente} direto: {dolce} → {dolcemente}. Se termina em {-le} ou {-re} depois de vogal, o {e} cai: {facile} → {facilmente}, {regolare} → {regolarmente}.

## Os que têm forma própria

{buono} «bom» → {bene} «bem». {cattivo} «mau» → {male} «mal». {migliore} «melhor» (adjetivo) → {meglio} «melhor» (advérbio). {peggiore} «pior» → {peggio}.

## bene ou buono

{buono} descreve um nome: {un buon pastore}. {bene} descreve um verbo: {canta bene}. {buono} encurta como o artigo {un}: {buon giorno}.

## Comparar

{più lentamente di} «mais devagar que», {meno} «menos», {così … come} «tão … como».`),
  vocab: [
    V('bene', 'bene', 'bem'),
    V('male', 'male', 'mal'),
    V('meglio', 'meglio', 'melhor (advérbio)'),
    V('peggio', 'peggio', 'pior (advérbio)'),
    V('veramente', 'veramente', 'verdadeiramente'),
    V('lentamente', 'lentamente', 'lentamente'),
    V('facilmente', 'facilmente', 'facilmente'),
    V('più', 'più', 'mais'),
    V('meno', 'meno', 'menos'),
    V('buono', 'buono', 'bom'),
  ],
  rules: [
    { n: '1', text: T('Feminino do adjetivo + {-mente}.') },
    { n: '2', text: T('{-le} e {-re} perdem o {e}: {facilmente}.') },
    { n: '3', text: T('{buono} com nome, {bene} com verbo.') },
  ],
  notes: [
    { label: T('Adjetivo como advérbio'), text: T('Alguns adjetivos servem de advérbio sem mudar: {parlare piano} «falar baixo», {parlare forte} «falar alto».') },
  ],
  examples: [
    { text: 'siete veramente miei discepoli', gloss: T('Sois verdadeiramente meus discípulos.') },
    { text: 'ma allora conoscerò pienamente', gloss: T('Mas então conhecerei plenamente.') },
    { text: 'Maria canta bene, ma Anna canta meglio.', gloss: T('Maria canta bem, mas Ana canta melhor.') },
  ],
  tables: [
    { caption: T('Adjetivo e advérbio'), head: [T('Adjetivo'), T('Advérbio'), T('Sentido')], rows: [['buono', 'bene', T('bem')], ['cattivo', 'male', T('mal')], ['migliore', 'meglio', T('melhor')], ['vero', 'veramente', T('verdadeiramente')], ['facile', 'facilmente', T('facilmente')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele fala bem» é:'), options: [T('Parla buono'), T('Parla bene'), T('Parla buona')], answer: 1, explanation: T('Quem descreve o verbo é o advérbio {bene}.') },
  exercises: [
    { kind: 'fill', prompt: T('Forme o advérbio de {vero}: ___'), answer: 'veramente', hint: T('Parte do feminino.'), explanation: T('{vero} → {vera} → {veramente}.') },
    { kind: 'choose', prompt: T('O advérbio de {facile} é:'), options: [T('facilemente'), T('facilmente'), T('facilamente')], answer: 1, explanation: T('Final {-le} depois de vogal perde o {e}.') },
    { kind: 'match', prompt: T('Ligue o adjetivo ao advérbio.'), pairs: [{ a: 'buono', b: 'bene' }, { a: 'cattivo', b: 'male' }, { a: 'migliore', b: 'meglio' }, { a: 'peggiore', b: 'peggio' }], answer: [0, 1, 2, 3], explanation: T('Os quatro são irregulares e muito usados.') },
  ],
};
