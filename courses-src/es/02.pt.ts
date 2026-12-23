import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('A sílaba forte e o acento'),
  subtitle: T('camino, verdad, corazón, lámpara'),
  section: T('Sons e acentos'),
  bibleRef: ['PSA.119.105', 'JHN.14.6'],
  body: C(`Toda palavra tem uma sílaba mais forte. Duas regras dizem qual é, e o acento escrito marca quem foge delas.

## Regra 1

Palavra terminada em vogal, {n} ou {s} tem força na penúltima sílaba: {camino} «caminho», {joven} «jovem», {lunes} «segunda-feira».

## Regra 2

Palavra terminada em outra consoante tem força na última: {verdad} «verdade», {amor} «amor», {cantar} «cantar».

## Quando foge, leva acento

{corazón} termina em {n}, mas a força está na última. {árbol} «árvore» termina em {l}, mas a força está na penúltima. Se a força cai na antepenúltima, há acento em qualquer caso: {lámpara} «lâmpada», {espíritu} «espírito».

## Um acento só

O espanhol usa apenas o agudo, a {tilde}. Não há circunflexo nem crase.

## Vogais separadas

Um {i} ou {u} forte ao lado de {a}, {e}, {o} leva acento: {día} «dia», {María}. O acento mostra que são duas sílabas.

## Palavras gêmeas

Às vezes o acento só distingue o sentido: {tú} «tu» e {tu} «teu», {él} «ele» e {el} «o», {sí} «sim» e {si} «se».`),
  vocab: [
    V('camino', 'camino', 'caminho'),
    V('verdad', 'verdad', 'verdade'),
    V('árbol', 'árbol', 'árvore'),
    V('lámpara', 'lámpara', 'lâmpada, candeia'),
    V('espíritu', 'espíritu', 'espírito'),
    V('día', 'día', 'dia'),
    V('amor', 'amor', 'amor'),
    V('joven', 'joven', 'jovem'),
    V('ángel', 'ángel', 'anjo'),
    V('cantar', 'cantar', 'cantar'),
  ],
  rules: [
    { n: '1', text: T('Final em vogal, {n} ou {s}: força na penúltima. Outra consoante: força na última.') },
    { n: '2', text: T('Quem foge da regra leva acento: {corazón}, {árbol}.') },
    { n: '3', text: T('Força na antepenúltima: há acento, como em {lámpara}.') },
  ],
  notes: [
    { label: T('Pontuação de abertura'), text: T('Perguntas e exclamações têm um sinal também no começo, de cabeça para baixo: {¿Crees esto?} «Crês isto?». Ele não é acento, só avisa a entonação.') },
  ],
  examples: [
    { text: 'Lámpara es a mis pies tu palabra', gloss: T('Tua palavra é lâmpada para os meus pés.') },
    { text: 'Yo soy el camino, y la verdad, y la vida', gloss: T('Eu sou o caminho, e a verdade, e a vida.') },
    { text: 'María es joven.', gloss: T('Maria é jovem.') },
  ],
  tables: [
    { caption: T('Onde está a força'), head: [T('Sílaba forte'), T('Sem acento'), T('Com acento')], rows: [[T('última'), 'verdad, cantar', 'corazón'], [T('penúltima'), 'camino, joven', 'árbol, ángel'], [T('antepenúltima'), T('não há'), 'lámpara, espíritu']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual palavra tem força na última sílaba?'), options: [T('camino'), T('ángel'), T('verdad')], answer: 2, explanation: T('{verdad} termina em {d} e não tem acento, então a força fica no fim.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «___ eres mi Dios» (pronome, segunda pessoa do singular).'), answer: 'tú', hint: T('É a pessoa com quem se fala, não a posse.'), explanation: T('Com acento, {tú} é o pronome. Sem acento, {tu} indica posse: {tu palabra}.') },
    { kind: 'choose', prompt: T('Por que {árbol} leva acento?'), options: [T('Termina em vogal'), T('A força está na última'), T('Termina em {l} e a força está na penúltima')], answer: 2, explanation: T('Terminando em {l}, a regra pediria força na última. O acento avisa que ela está antes.') },
    { kind: 'match', prompt: T('Ligue a palavra ao motivo do acento.'), pairs: [{ a: 'corazón', b: T('força na última, termina em n') }, { a: 'ángel', b: T('força na penúltima, termina em l') }, { a: 'lámpara', b: T('força na antepenúltima') }, { a: 'día', b: T('duas vogais que se separam') }], answer: [0, 1, 2, 3], explanation: T('Os três primeiros fogem da regra ou têm a força longe do fim. {día} separa {i} de {a}.') },
  ],
};
