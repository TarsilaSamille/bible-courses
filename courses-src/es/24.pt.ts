import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('As formas de tratamento'),
  subtitle: T('tú eres, usted es, vosotros sois'),
  section: T('Os pronomes'),
  bibleRef: ['MAT.16.15-16', 'JHN.15.14', 'JHN.20.26'],
  body: C(`O espanhol escolhe a forma de «você» pela distância entre as pessoas e pela região.

## Uma pessoa

{tú} é para família, amigos, crianças e também para Deus, na oração: {Tú eres el Cristo} «tu és o Cristo». {usted} é o tratamento respeitoso, parecido com «o senhor, a senhora», e pede o verbo na terceira pessoa: {usted es}, {usted tiene}.

## Várias pessoas

Na Espanha, {vosotros} é o plural de {tú}: {vosotros sois}. {ustedes} é o plural de {usted}. Na América, {ustedes} serve para todos: {ustedes son}.

## vos

Em países como Argentina e Uruguai, {vos} ocupa o lugar de {tú}, com formas próprias: {vos sos}, {vos tenés}, {vos hablás}.

## Tudo combina

Quem usa {usted} usa também {su}, {lo}, {la}, {le}: {usted y su casa}. Com {tú}, {tu} e {te}. Com {vosotros}, {vuestro} e {os}. Não se misturam as séries com a mesma pessoa, como fazemos ao dizer «você» e «te».`),
  vocab: [
    V('usted', 'usted', 'o senhor, a senhora'),
    V('ustedes', 'ustedes', 'vocês, os senhores'),
    V('vosotros', 'vosotros', 'vós, vocês'),
    V('señor', 'señor', 'senhor'),
    V('señora', 'señora', 'senhora'),
    V('amigo', 'amigo', 'amigo'),
    V('paz', 'paz', 'paz'),
    V('maestro', 'maestro', 'mestre, professor'),
    V('saludar', 'saludar', 'cumprimentar'),
    V('respeto', 'respeto', 'respeito'),
  ],
  rules: [
    { n: '1', text: T('{usted} e {ustedes}: verbo na terceira pessoa.') },
    { n: '2', text: T('Plural de {tú}: {vosotros} na Espanha, {ustedes} na América.') },
    { n: '3', text: T('Pronome, verbo e possessivo seguem a mesma série.') },
  ],
  notes: [
    { label: T('Na Reina-Valera 1960'), text: T('Nos versículos que lemos aqui, {tú} vale para uma pessoa e {vosotros} para várias, seja qual for a posição delas. Jesus trata Pedro por {tú}, e Pedro responde a Jesus também com {tú}.') },
  ],
  examples: [
    { text: 'Tú eres el Cristo, el Hijo del Dios viviente.', gloss: T('Tu és o Cristo, o Filho do Deus vivo.') },
    { text: 'Vosotros sois mis amigos, si hacéis lo que yo os mando.', gloss: T('Vós sois meus amigos, se fazeis o que eu vos mando.') },
    { text: '¿Es usted el maestro?', gloss: T('O senhor é o professor?') },
  ],
  tables: [
    { caption: T('Quem se trata como'), head: [T('Forma'), T('Verbo ser'), T('Possessivo'), T('Objeto')], rows: [['tú', 'eres', 'tu', 'te'], ['vos', 'sos', 'tu', 'te'], ['usted', 'es', 'su', 'lo, la, le'], ['vosotros', 'sois', 'vuestro', 'os'], ['ustedes', 'son', 'su', 'los, las, les']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «a senhora tem», com respeito?'), options: [T('usted tiene'), T('usted tienes'), T('tú tienes')], answer: 0, explanation: T('{usted} leva o verbo na terceira pessoa. {tú tienes} é familiar.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Vosotros ___ la luz» ({ser}, presente).'), answer: 'sois', hint: T('Termina em {-is}, como {estáis}.'), explanation: T('Com {vosotros}, o presente de {ser} é {sois}.') },
    { kind: 'choose', prompt: T('No México, a mãe fala com os dois filhos. Qual frase é natural?'), options: [T('Ustedes son mis hijos'), T('Vosotros sois mis hijos'), T('Usted es mis hijos')], answer: 0, explanation: T('Na América, o plural de {tú} é {ustedes}. {vosotros} é da Espanha.') },
    { kind: 'match', prompt: T('Ligue a forma ao possessivo.'), pairs: [{ a: 'tú', b: 'tu casa' }, { a: 'usted', b: 'su casa' }, { a: 'vosotros', b: 'vuestra casa' }], answer: [0, 1, 2], explanation: T('Cada tratamento tem sua série de palavras.') },
  ],
};
