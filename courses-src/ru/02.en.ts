import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('The new letters'),
  subtitle: T('Б Ж З И Й Ц Ч Ш Щ Ъ Ы Ь Э Ю Я Ё'),
  section: T('Writing and sounds'),
  bibleRef: ['JHN.8.12', '1JN.1.5'],
  body: C(`There are 16 letters left. Two of them have no sound of their own.

## Consonants

{Б} is b and {З} is z: {Бог} (Bog) "God", {знак} (znak) "sign". {Ж} is the s in "pleasure": {жена} (zhena) "wife". {Ц} is ts in "cats": {царь} (tsar’) "king". {Ч} is ch in "church": {час} (chas) "hour". {Ш} is a hard sh, with the tongue drawn back: {душа} (dusha) "soul". {Щ} is a softer and longer sh: {ещё} (yeshchyo) "still, yet".

## Vowels

{И} is ee in "see": {мир} (mir) "world" or "peace". {Й} is the short y in "boy": {мой} (moy) "my". {Э} is e in "met": {это} (eto) "this". {Ы} does not exist in standard English: say ee with the tongue pulled back, {сын} (sɨn) "son".

{Я}, {Ю}, {Ё} sound "ya", "yu", "yo" at the start of a word or after a vowel: {я} (ya) "I", {моя} (moya) "my" with a feminine noun.

## The two signs

{Ь}, the soft sign, softens the consonant before it: {жизнь} (zhizn’) "life". {Ъ}, the hard sign, separates a prefix from the vowel that follows: {объять} (ob”yat’) "to embrace". In the romanization they are ’ and ”.`),
  vocab: [
    V('Бог', 'Бог', 'God'),
    V('мир', 'мир', 'world; peace'),
    V('сын', 'сын', 'son'),
    V('жена', 'жена', 'wife'),
    V('царь', 'царь', 'king'),
    V('душа', 'душа', 'soul'),
    V('жизнь', 'жизнь', 'life'),
    V('я', 'я', 'I'),
    V('это', 'это', 'this'),
    V('свет', 'свет', 'light'),
    V('юг', 'юг', 'south'),
  ],
  rules: [
    { n: '1', text: T('{Ж} is zh, {Ц} is ts, {Ч} is ch, {Ш} is sh, {Щ} is shch in the romanization.') },
    { n: '2', text: T('{Ы} is romanized ɨ, so as not to be confused with {и} (i) or {й} (y).') },
    { n: '3', text: T('{Ь} and {Ъ} have no sound: one softens, the other separates.') },
  ],
  notes: [
    { label: T('{Ш} and {Щ}'), text: T('The only difference in shape is the little tail of {Щ}. The same kind of tail tells {Ц} from {И}.') },
  ],
  examples: [
    { text: 'Я свет миру', translit: 'Ya svet miru', gloss: T('I am light to the world.') },
    { text: 'Бог есть свет', translit: 'Bog yest’ svet', gloss: T('God is light.') },
    { text: 'Это мой сын.', translit: 'Eto moy sɨn.', gloss: T('This is my son.') },
  ],
  tables: [
    { caption: T('The new letters'), head: [T('Letter'), T('Romanization'), T('Example')], rows: [['Б б', 'b', 'Бог'], ['Ж ж', 'zh', 'жена'], ['З з', 'z', 'знак'], ['И и', 'i', 'мир'], ['Й й', 'y', 'мой'], ['Ц ц', 'ts', 'царь'], ['Ч ч', 'ch', 'час'], ['Ш ш', 'sh', 'душа'], ['Щ щ', 'shch', 'ещё'], ['Ы ы', 'ɨ', 'сын'], ['Э э', 'e', 'это'], ['Ю ю', 'yu', 'юг'], ['Я я', 'ya', 'я'], ['Ё ё', 'yo', 'моё'], ['Ь ь', '’', 'жизнь'], ['Ъ ъ', '”', 'объять']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which letter sounds like ts in "cats"?'), options: [T('Ч'), T('Щ'), T('Ц')], answer: 2, explanation: T('{Ц} is ts, as in {царь}. {Ч} is the first sound of {час}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put into Latin letters: {наша} "our" → ___'), answer: 'nasha', hint: T('{Ш} takes two Latin letters.'), explanation: T('{Н} is n and {ш} is sh.') },
    { kind: 'choose', prompt: T('What does {ь} do in {жизнь}?'), options: [T('it adds a vowel'), T('it makes the {н} silent'), T('it softens the {н}')], answer: 2, explanation: T('The soft sign has no sound of its own; it changes the consonant before it.') },
    { kind: 'match', prompt: T('Match the word with its romanization.'), pairs: [{ a: 'жена', b: 'zhena' }, { a: 'час', b: 'chas' }, { a: 'душа', b: 'dusha' }, { a: 'сын', b: 'sɨn' }], answer: [0, 1, 2, 3], explanation: T('{Ж} is zh, {ч} is ch, {ш} is sh and {ы} is ɨ.') },
  ],
};
