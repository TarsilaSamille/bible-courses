import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('The old language in the Bible'),
  subtitle: T('なり (nari), わが (waga), 愛せよ (aiseyo)'),
  section: T('Readings'),
  bibleRef: ['PSA.1.1', 'MAT.22.39', 'JHN.20.28'],
  body: C(`Until the first half of the 20th century, many formal Japanese texts used a written language of their own, {文語} (bungo). Modern Bibles keep traces of it.

## Reading Chinese in Japanese

For centuries, learned texts came in Chinese. The Japanese reader read them in the order of their own language, with marks beside the kanji. This method belongs to {漢文} (kanbun), "Chinese text". In Chinese the verb comes before the object: {読書} (dokusho) has "read" and then "book". In Japanese it becomes {書を読む} (sho o yomu), with the verb at the end.

## Old endings

{なり} (nari) is the old {である} (de aru) "is". {ず} (zu) negates, like {ない} (nai): {歩まず} (ayumazu) "does not walk". {せよ} (seyo) is the command of {する} (suru): {愛せよ} (aiseyo) "love!".

## Old words

{わが} (waga) is "my", like {わたしの} (watashi no): {わが神} (waga Kami) "my God". {悪しき} (ashiki) is the old {悪い} (warui) "bad, evil".

## Why they stayed

The old sound is solemn, and many readers already knew these sentences by heart.`),
  vocab: [
    V('文語', '文語', 'bungo, old literary language'),
    V('漢文', '漢文', 'kanbun, text in classical Chinese'),
    V('わが', 'わが', 'waga, my (literary)'),
    V('悪い', '悪い', 'warui, bad, evil'),
    V('歩む', '歩む', 'ayumu, to walk (literary)'),
    V('隣り人', '隣り人', 'tonaribito, neighbor'),
    V('自分', '自分', 'jibun, oneself'),
    V('書', '書', 'sho, writing, book (formal)'),
  ],
  rules: [
    { n: '1', text: T('Old {なり} (nari): {である} (de aru) today.') },
    { n: '2', text: T('{ず} (zu) at the end of a verb negates.') },
    { n: '3', text: T('{せよ} (seyo) gives a command.') },
  ],
  notes: [
    { label: T('John 1:1 in the 1917 translation'), text: T('It says {言は神なりき} (kotoba wa Kami nariki). The final {き} (ki) is the old past: "the Word was God". The modern version says {言は神であった} (kotoba wa Kami de atta).') },
  ],
  examples: [
    { text: 'わが主よ、わが神よ', translit: 'Waga Shu yo, waga Kami yo.', gloss: T('My Lord and my God!') },
    { text: '自分を愛するようにあなたの隣り人を愛せよ', translit: 'Jibun o aisuru yō ni anata no tonaribito o aiseyo.', gloss: T('Love your neighbor as yourself.') },
    { text: '悪しき者のはかりごとに歩まず', translit: 'Ashiki mono no hakarigoto ni ayumazu.', gloss: T('Does not walk in the plans of the wicked.') },
  ],
  tables: [
    { caption: T('Old and current'), head: [T('Old'), T('Current'), T('Meaning')], rows: [['なり (nari)', 'である (de aru)', T('is')], ['歩まず (ayumazu)', '歩まない (ayumanai)', T('does not walk')], ['愛せよ (aiseyo)', '愛しなさい (aishinasai)', T('love!')], ['わが (waga)', 'わたしの (watashi no)', T('my')], ['悪しき (ashiki)', '悪い (warui)', T('evil')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{歩まず} (ayumazu) means:'), options: [T('walks'), T('walk!'), T('does not walk')], answer: 2, explanation: T('{ず} (zu) is the old negative, with the same meaning as {ない} (nai).') },
  exercises: [
    { kind: 'fill', prompt: T('Which word of three hiragana letters does the work of the old {なり} (nari) "is" in modern Bibles? {神は愛} (Kami wa ai) ___'), answer: 'である', hint: T('It is the written form of the verb "to be", in the present.'), explanation: T('{神は愛である} (Kami wa ai de aru) is how 1 John 4:8 reads.') },
    { kind: 'choose', prompt: T('When a Chinese text is read in Japanese, where does the verb go?'), options: [T('to the start of the sentence'), T('it does not move'), T('after the object')], answer: 2, explanation: T('Chinese puts the verb before the object; Japanese takes it to the end.') },
    { kind: 'match', prompt: T('Match the old form with the current one.'), pairs: [{ a: 'なり (nari)', b: 'である (de aru)' }, { a: 'わが (waga)', b: 'わたしの (watashi no)' }, { a: '愛せよ (aiseyo)', b: '愛しなさい (aishinasai)' }, { a: '悪しき (ashiki)', b: '悪い (warui)' }], answer: [0, 1, 2, 3], explanation: T('Each pair has the same meaning; what changes is the period and the tone.') },
  ],
};
