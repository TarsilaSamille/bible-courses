import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('"If": three kinds of condition'),
  subtitle: T('إِنْ، إِذَا، لَوْ'),
  section: T('The small words'),
  bibleRef: ['JHN.14.15', 'JHN.11.21', 'ROM.8.31', 'JHN.14.28'],
  body: C(`Arabic chooses the word for "if" according to the chance of the thing happening.

## {إِنْ}: it may or may not be

{إِنْ} (in) leaves the matter open. The verb is in the cut form in both parts, {إِنْ تَكْتُبْ أَقْرَأْ} (in taktub aqraʾ) "if you write, I read", or in the past, {إِنْ كَتَبْتَ قَرَأْتُ} (in katabta qaraʾtu), with the same meaning. After {إِنْ} the past does not speak of yesterday; it just sets the condition.

## {إِذَا}: when, if

{إِذَا} (idhā) expects the thing to happen: {إِذَا جَاءَ الْمَلِكُ} (idhā jāʾa l-maliku) "when the king comes". The verb is usually in the past, with a future meaning.

## {لَوْ}: it was not so

{لَوْ} (law) imagines what is not or was not: {لَوْ كُنْتَ} (law kunta) "if you were, if you had been". The answer often begins with {لَ} (la): {لَوْ جَاءَ لَرَأَيْتُهُ} (law jāʾa la-raʾaytuhu) "if he had come, I would have seen him".

## The {فَ} of the answer

If the answer is a command, a question or a verbless sentence, it usually begins with {فَ} (fa): in John 14:15, {فَاحْفَظُوا} (fa-ḥfaẓū) "then keep".

## {مَنْ}: whoever

{مَنْ} (man) also opens a condition: "whoever does this".`),
  vocab: [
    V('إِنْ', 'إن', '(in) if (open)'),
    V('إِذَا', 'إذا', '(idhā) when, if'),
    V('لَوْ', 'لو', '(law) if (unreal)'),
    V('حَفِظَ', 'حفظ', '(ḥafiẓa) he kept'),
    V('وَصِيَّة', 'وصية', '(waṣiyya) commandment'),
    V('مَاتَ', 'مات', '(māta) he died'),
    V('عَطِشَ', 'عطش', '(ʿaṭisha) he was thirsty'),
    V('فَرِحَ', 'فرح', '(fariḥa) he rejoiced'),
    V('قَرَأَ', 'قرأ', '(qaraʾa) he read'),
    V('سَيِّد', 'سيد', '(sayyid) lord, sir'),
  ],
  rules: [
    { n: '1', text: T('{إِنْ}: possible. {إِذَا}: expected. {لَوْ}: unreal.') },
    { n: '2', text: T('After {إِنْ} and {إِذَا}, the past usually has a present or future meaning.') },
    { n: '3', text: T('Command, question or verbless sentence in the answer: {فَ}.') },
  ],
  notes: [
    { label: T('Martha\'s sentence'), text: T('In John 11:21 the answer is {لَمْ يَمُتْ أَخِي} (lam yamut akhī) "my brother would not have died". The {لَوْ} at the start warns that it was not so: Lazarus did die.') },
  ],
  examples: [
    { text: 'إِنْ كُنْتُمْ تُحِبُّونَنِي فَاحْفَظُوا وَصَايَايَ', translit: 'in kuntum tuḥibbūnanī fa-ḥfaẓū waṣāyāya', gloss: T('If you love me, keep my commandments.') },
    { text: 'لَوْ كُنْتَ ههُنَا لَمْ يَمُتْ أَخِي', translit: 'law kunta hāhunā lam yamut akhī', gloss: T('If you had been here, my brother would not have died.') },
    { text: 'إِنْ كَانَ اللهُ مَعَنَا، فَمَنْ عَلَيْنَا؟', translit: 'in kāna llāhu maʿanā, fa-man ʿalaynā?', gloss: T('If God is with us, who is against us?') },
    { text: 'لَوْ كُنْتُمْ تُحِبُّونَنِي لَكُنْتُمْ تَفْرَحُونَ', translit: 'law kuntum tuḥibbūnanī la-kuntum tafraḥūna', gloss: T('If you loved me, you would rejoice.') },
  ],
  tables: [
    { caption: T('The three words'), head: [T('Word'), T('Idea'), T('Verb after it')], rows: [['إِنْ (in)', T('possible'), T('cut form or past')], ['إِذَا (idhā)', T('expected'), T('usually past')], ['لَوْ (law)', T('unreal'), T('usually past')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In "if you had been here", which word opens the Arabic sentence in John 11:21?'), options: [T('إِنْ'), T('لَوْ'), T('إِذَا')], answer: 1, explanation: T('The condition was not met: Jesus was not there. This is the case for {لَوْ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the "if" that leaves the matter open: "___ كَانَ اللهُ مَعَنَا" ("if God is with us")'), answer: ['إن', 'ان'], hint: T('Two letters; it is not the unreal condition.'), explanation: T('It is the start of the question in Romans 8:31, with {إِنْ}.') },
    { kind: 'choose', prompt: T('Why does John 14:15 put {فَ} before "keep"?'), options: [T('Because the sentence is unreal'), T('Because the answer is a command'), T('Because the verb is in the past')], answer: 1, explanation: T('A command, a question and a verbless sentence call for {فَ} in the answer.') },
    { kind: 'match', prompt: T('Match the word with the idea.'), pairs: [{ a: 'إِنْ', b: T('it may or may not be') }, { a: 'إِذَا', b: T('it is expected to happen') }, { a: 'لَوْ', b: T('it was not so') }, { a: 'مَنْ', b: T('whoever') }], answer: [0, 1, 2, 3], explanation: T('All four open a condition, each with a degree of certainty or with a person.') },
  ],
};
