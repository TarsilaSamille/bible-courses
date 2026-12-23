import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Adjetivos longos e curtos'),
  subtitle: T('добрый пастырь, Бог свят'),
  section: T('Gênero, número e adjetivo'),
  bibleRef: ['JHN.10.11', 'MAT.11.29', 'REV.21.5'],
  body: C(`O adjetivo acompanha o gênero e o número do nome. Muitos têm duas formas, a longa e a curta.

## A forma longa

Vai junto do nome: {новый закон} (novɨy zakon) «lei nova», {новая земля} (novaya zemlya) «terra nova», {новое слово} (novoye slovo) «palavra nova», {новые люди} (novɨye lyudi) «pessoas novas». No plural há uma forma só para os três gêneros.

Com acento no final, o masculino é {-ой}: {молодой} (molodoy) «jovem». Depois de {г}, {к}, {х} se escreve {-ий}: {великий} (velikiy) «grande». Alguns têm consoante mole: {последний} (posledniy) «último», {последняя} (poslednyaya), {последнее} (posledneye), {последние} (posledniye).

## A forma curta

Serve para dizer como alguém ou algo é ou está. Fica depois do nome, sem verbo no presente: {Бог свят} (Bog svyat) «Deus é santo». O masculino não tem final, o feminino tem {-а}, o neutro {-о}, o plural {-ы} ou {-и}: {добр} (dobr), {добра} (dobra), {добро} (dobro), {добры} (dobrɨ) «bom, boa, bons».

## A ordem

O adjetivo longo costuma vir antes do nome. A Bíblia Sinodal muitas vezes o põe depois, com tom solene: {пастырь добрый} (pastɨr’ dobrɨy) «o bom pastor».`),
  vocab: [
    V('новый', 'новый', 'novo'),
    V('добрый', 'добрый', 'bom, bondoso'),
    V('великий', 'великий', 'grande'),
    V('святой', 'святой', 'santo'),
    V('последний', 'последний', 'último'),
    V('молодой', 'молодой', 'jovem'),
    V('пастырь', 'пастырь', 'pastor'),
    V('кроткий', 'кроткий', 'manso'),
    V('верный', 'верный', 'fiel, verdadeiro'),
    V('смиренный', 'смиренный', 'humilde'),
  ],
  rules: [
    { n: '1', text: T('Longa: {-ый}, {-ая}, {-ое}, {-ые}.') },
    { n: '2', text: T('Curta: sem final no masculino, {-а}, {-о}, {-ы} nas outras.') },
    { n: '3', text: T('A curta é predicado: diz como o sujeito é ou está, e não acompanha o nome.') },
  ],
  notes: [
    { label: T('Nem todos têm a curta'), text: T('Adjetivos que classificam, como {небесный} (nebesnɨy) «celeste» e {последний} (posledniy), em geral só se usam na forma longa.') },
  ],
  examples: [
    { text: 'Я есмь пастырь добрый', translit: 'Ya yesm’ pastɨr’ dobrɨy', gloss: T('Eu sou o bom pastor.') },
    { text: 'Я кроток и смирен сердцем', translit: 'Ya krotok i smiren serdtsem', gloss: T('Sou manso e humilde de coração.') },
    { text: 'слова сии истинны и верны', translit: 'slova sii istinnɨ i vernɨ', gloss: T('Estas palavras são verdadeiras e fiéis.') },
  ],
  tables: [
    { caption: T('Longa e curta'), head: [T('Forma'), T('Masculino'), T('Feminino'), T('Neutro'), 'Plural'], rows: [[T('longa'), 'новый', 'новая', 'новое', 'новые'], [T('longa, mole'), 'последний', 'последняя', 'последнее', 'последние'], [T('longa, acento final'), 'святой', 'святая', 'святое', 'святые'], [T('curta'), 'свят', 'свята', 'свято', 'святы']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Palavra santa» é:'), options: [T('святая слово'), T('святое слово'), T('святой слово')], answer: 1, explanation: T('{слово} é neutro, e o adjetivo longo neutro termina em {-ое}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {новый} na forma longa: «___ книга».'), answer: 'новая', hint: T('{книга} termina em {-а}.'), explanation: T('{книга} é feminino: final {-ая}.') },
    { kind: 'choose', prompt: T('Em qual frase o adjetivo está na forma curta?'), options: [T('Он добрый отец.'), T('Он добр.'), T('Это добрый человек.')], answer: 1, explanation: T('{добр} não tem final: é a forma curta masculina.') },
    { kind: 'match', prompt: T('Ligue o sujeito à forma curta.'), pairs: [{ a: 'Бог', b: 'свят' }, { a: 'земля', b: 'свята' }, { a: 'имя', b: 'свято' }, { a: 'люди', b: 'святы' }], answer: [0, 1, 2, 3], explanation: T('A curta também acompanha gênero e número: nada, {-а}, {-о}, {-ы}.') },
  ],
};
