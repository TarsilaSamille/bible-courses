import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Reading: the Lord\'s Prayer'),
  subtitle: T('أَبَانَا الَّذِي فِي السَّمَاوَاتِ'),
  section: T('Readings'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`Read the text in Matthew 6:9-13. You have already met nearly all its grammar.

## The call

{أَبَانَا} (abānā) "our Father": when you call someone with an owner attached, the noun goes into the accusative, and {أَب} lengthens its vowel: {أَبَا}. {الَّذِي فِي السَّمَاوَاتِ} (alladhī fī s-samāwāti) is "who are in the heavens", with no verb "to be".

## Three wishes

All three begin with {لِ} (li) and the cut form. {لِيَتَقَدَّسِ اسْمُكَ} (li-yataqaddasi smuka) "hallowed be your name": the final i just links to the next alif. {لِيَأْتِ مَلَكُوتُكَ} (li-yaʾti malakūtuka) "your kingdom come": the verb is {أَتَى} (atā) "to come", and its weak last letter has dropped. {لِتَكُنْ مَشِيئَتُكَ} (li-takun mashīʾatuka) "your will be done": the {تَ} is that of "she", because "will" is feminine.

## The bread

{خُبْزَنَا} (khubzanā) "our bread" comes first for emphasis, but it is the object: hence the a. {كَفَافَنَا} (kafāfanā), "what is enough for us", explains the bread. The verb is {أَعْطِنَا} (aʿṭinā) "give us".

## The last requests

{اغْفِرْ لَنَا} (ighfir lanā) "forgive us" is a command; {نَغْفِرُ} (naghfiru) "we forgive" is present, with {نَ}. {لَا تُدْخِلْنَا} (lā tudkhilnā) "do not make us enter" is a prohibition. {نَجِّنَا} (najjinā) "deliver us" is a command, and {الشِّرِّيرِ} (ash-shirrīri) is "the evil one".`),
  vocab: [
    V('أَتَى', 'أتى', '(atā) he came'),
    V('مَلَكُوت', 'ملكوت', '(malakūt) kingdom'),
    V('مَشِيئَة', 'مشيئة', '(mashīʾa) will'),
    V('أَعْطَى', 'أعطى', '(aʿṭā) he gave'),
    V('غَفَرَ', 'غفر', '(ghafara) he forgave'),
    V('ذَنْب', 'ذنب', '(dhanb) guilt, sin'),
    V('تَجْرِبَة', 'تجربة', '(tajriba) temptation, trial'),
    V('شِرِّير', 'شرير', '(shirrīr) evil one, wicked'),
    V('قُوَّة', 'قوة', '(quwwa) power'),
    V('مَجْد', 'مجد', '(majd) glory'),
  ],
  rules: [
    { n: '1', text: T('A wish in the third person: {لِ} + cut form.') },
    { n: '2', text: T('The object can come before the verb; the ending a gives it away.') },
    { n: '3', text: T('Ending {-nā}: "our" on a noun, "us" on a verb.') },
  ],
  notes: [
    { label: T('The closing line'), text: T('In "for yours is the kingdom" we read {لَكَ الْمُلْكَ} (laka l-mulka): {لَكَ} comes first, and {الْمُلْكَ} ends in a because of {أَنَّ} (anna) "that, because", which puts the noun of its sentence into the accusative.') },
  ],
  examples: [
    { text: 'أَبَانَا الَّذِي فِي السَّمَاوَاتِ، لِيَتَقَدَّسِ اسْمُكَ', translit: 'abānā lladhī fī s-samāwāti, li-yataqaddasi smuka', gloss: T('Our Father who are in the heavens, hallowed be your name.') },
    { text: 'لِيَأْتِ مَلَكُوتُكَ. لِتَكُنْ مَشِيئَتُكَ', translit: 'li-yaʾti malakūtuka. li-takun mashīʾatuka', gloss: T('Your kingdom come. Your will be done.') },
    { text: 'خُبْزَنَا كَفَافَنَا أَعْطِنَا الْيَوْمَ', translit: 'khubzanā kafāfanā aʿṭinā l-yawma', gloss: T('Our bread, what suffices us, give us today.') },
    { text: 'وَاغْفِرْ لَنَا ذُنُوبَنَا كَمَا نَغْفِرُ نَحْنُ أَيْضًا لِلْمُذْنِبِينَ إِلَيْنَا', translit: 'wa-ghfir lanā dhunūbanā kamā naghfiru naḥnu ayḍan li-l-mudhnibīna ilaynā', gloss: T('And forgive us our sins, as we too forgive those who sin against us.') },
  ],
  tables: [
    { caption: T('The verbs of the prayer'), head: [T('In the text'), T('Dictionary'), T('Form')], rows: [['لِيَتَقَدَّسْ (li-yataqaddas)', 'تَقَدَّسَ (taqaddasa)', T('wish')], ['لِيَأْتِ (li-yaʾti)', 'أَتَى (atā)', T('wish')], ['أَعْطِنَا (aʿṭinā)', 'أَعْطَى (aʿṭā)', T('command')], ['اغْفِرْ (ighfir)', 'غَفَرَ (ghafara)', T('command')], ['لَا تُدْخِلْنَا (lā tudkhilnā)', 'أَدْخَلَ (adkhala)', T('prohibition')], ['نَجِّنَا (najjinā)', 'نَجَّى (najjā)', T('command')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Why does {خُبْزَنَا} have a before {-nā}?'), options: [T('It is the subject of the sentence'), T('It follows a preposition'), T('It is the object of "give us"')], answer: 2, explanation: T('Bread is what is asked for. Even before the verb, the object stays in the accusative.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "لِيَأْتِ ___" ("your kingdom come")'), answer: 'ملكوتك', hint: T('"Kingdom" is {مَلَكُوت}; attach "your" at the end.'), explanation: T('{-ka} is "your", said to a man or to God: {مَلَكُوتُكَ}.') },
    { kind: 'choose', prompt: T('Which of these forms is a prohibition?'), options: [T('اغْفِرْ لَنَا'), T('نَجِّنَا'), T('لَا تُدْخِلْنَا')], answer: 2, explanation: T('{لَا} + cut form forbids. The other two are commands.') },
    { kind: 'match', prompt: T('Match the Arabic with its meaning.'), pairs: [{ a: 'لِتَكُنْ مَشِيئَتُكَ', b: T('your will be done') }, { a: 'اغْفِرْ لَنَا', b: T('forgive us') }, { a: 'نَجِّنَا', b: T('deliver us') }, { a: 'أَبَانَا', b: T('our Father') }], answer: [0, 1, 2, 3], explanation: T('The ending {-nā} appears in three of them: "us" or "our".') },
  ],
};
