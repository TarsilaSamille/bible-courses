import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('A primeira declinação'),
  subtitle: T('terra, terræ, terram'),
  section: T('Declinações e o verbo sum'),
  bibleRef: ['GEN.1.1', 'LUK.1.28', 'JHN.14.6'],
  body: C(`Em latim, o final do nome mostra o papel dele na frase. Esses finais são os casos, e o conjunto deles é a declinação. O latim não tem artigo: {terra} é «terra», «a terra» ou «uma terra».

## Os casos

O nominativo é o sujeito: {puella} «a menina». O acusativo é o objeto direto: {puellam}. O genitivo é «de»: {puellæ} «da menina». O dativo é «a, para»: {puellæ} «à menina». O ablativo diz com que, de onde ou onde, muitas vezes com preposição: {in terra} «na terra». O vocativo chama alguém: {Maria!}

## A ordem é livre

{Puella aquam portat} e {aquam puella portat} dizem o mesmo: «a menina leva água». Quem leva é {puella}, porque {aquam} está no acusativo.

## O gênero

Quase todos os nomes desta declinação são femininos. Alguns são masculinos, porque falam de homens: {propheta} «profeta», {nauta} «marinheiro».

## Formas iguais

{terræ} pode ser «da terra», «à terra» ou «as terras». As palavras em volta resolvem.`),
  vocab: [
    V('puella', 'puella', 'menina (f.)'),
    V('aqua', 'aqua', 'água (f.)'),
    V('vita', 'vita', 'vida (f.)'),
    V('via', 'via', 'caminho (f.)'),
    V('ecclesia', 'ecclesia', 'igreja, assembleia (f.)'),
    V('gloria', 'gloria', 'glória (f.)'),
    V('propheta', 'propheta', 'profeta (m.)'),
    V('portat', 'porto', 'leva, carrega'),
    V('amat', 'amo', 'ama'),
    V('videt', 'video', 'vê'),
    V('in', 'in', 'em'),
  ],
  rules: [
    { n: '1', text: T('Sujeito em {-a}, objeto direto em {-am}.') },
    { n: '2', text: T('No plural: sujeito em {-æ}, objeto direto em {-as}.') },
    { n: '3', text: T('O dicionário dá o nominativo e o genitivo: {terra, terræ}.') },
  ],
  notes: [
    { label: T('Nominativo e ablativo'), text: T('No singular os dois se escrevem {terra}. Com preposição, como em {in terra}, não é sujeito. Alguns livros marcam o ablativo com um traço sobre o {a}; a Vulgata não marca.') },
  ],
  examples: [
    { text: 'In principio creavit Deus cælum et terram.', gloss: T('No princípio Deus criou o céu e a terra.') },
    { text: 'Ego sum via, et veritas, et vita.', gloss: T('Eu sou o caminho, e a verdade, e a vida.') },
    { text: 'Puella aquam portat.', gloss: T('A menina leva água.') },
  ],
  tables: [
    { caption: T('A primeira declinação: terra'), head: [T('Caso'), T('Papel'), T('Singular'), T('Plural')], rows: [[T('Nominativo'), T('sujeito'), 'terra', 'terræ'], [T('Genitivo'), T('de'), 'terræ', 'terrarum'], [T('Dativo'), T('a, para'), 'terræ', 'terris'], [T('Acusativo'), T('objeto direto'), 'terram', 'terras'], [T('Ablativo'), T('com, de, em'), 'terra', 'terris'], [T('Vocativo'), T('chamar'), 'terra', 'terræ']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {Aquam puella portat}, qual é o papel de {aquam}?'), options: [T('sujeito'), T('vocativo'), T('objeto direto')], answer: 2, explanation: T('O final {-am} é o acusativo singular. A posição na frase não muda isso.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Maria ___ amat» («Maria ama a vida»; use {vita}).'), answer: 'vitam', hint: T('É o objeto direto, no singular.'), explanation: T('O objeto direto vai para o acusativo, e na primeira declinação o singular dele termina em {-am}.') },
    { kind: 'choose', prompt: T('{terrarum} é:'), options: [T('da terra'), T('às terras'), T('das terras')], answer: 2, explanation: T('{-arum} é o genitivo plural da primeira declinação.') },
    { kind: 'match', prompt: T('Ligue a forma de {via} ao sentido.'), pairs: [{ a: 'viam', b: T('o caminho (objeto direto)') }, { a: 'viarum', b: T('dos caminhos') }, { a: 'vias', b: T('os caminhos (objeto direto)') }, { a: 'viis', b: T('aos caminhos') }], answer: [0, 1, 2, 3], explanation: T('{-am} e {-as} são acusativos, {-arum} é genitivo e {-is} serve ao dativo e ao ablativo plural.') },
  ],
};
