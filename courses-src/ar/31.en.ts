import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Final reading: Psalm 23'),
  subtitle: T('الرَّبُّ رَاعِيَّ'),
  section: T('Readings'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`Open the psalm and follow verse by verse. You have met nearly all its grammar in some lesson.

## Verses 1 to 3: "he"

{الرَّبُّ رَاعِيَّ} (ar-rabbu rāʿiyya) is a verbless sentence. {رَاعٍ} (rāʿin) "shepherd", one who tends sheep, takes "my" and becomes {رَاعِيَّ}. Then comes {لَا يُعْوِزُنِي شَيْءٌ} (lā yuʿwizunī shayʾun), word for word "nothing is lacking to me": {شَيْءٌ} is the subject.

{يُرْبِضُنِي} (yurbiḍunī) "makes me lie down" and {يُورِدُنِي} (yūridunī) "brings me to water" are form IV: they begin with {يُ} and "make someone do". {مَرَاعٍ خُضْرٍ} (marāʿin khuḍrin) are "green pastures", two broken plurals. {يَرُدُّ نَفْسِي} (yaruddu nafsī) has a doubled letter, and {يَهْدِينِي} (yahdīnī) "guides me" has a weak last letter.

## Verse 4: "you"

{إِذَا سِرْتُ} (idhā sirtu) "when I walk": past with a future meaning. The psalmist stops speaking about God and speaks to him: {أَنْتَ مَعِي} (anta maʿī) "you are with me". {عَصَاكَ وَعُكَّازُكَ} (ʿaṣāka wa-ʿukkāzuka) "your rod and your staff" are two, and the verb goes into the dual: {يُعَزِّيَانِنِي} (yuʿazziyāninī) "comfort me".

## Verses 5 and 6

{تُرَتِّبُ} (turattibu) "you prepare" and {مَسَحْتَ} (masaḥta) "you anointed" go on with "you". {كَأْسِي رَيَّا} (kaʾsī rayyā) "my cup is full to overflowing" agrees in the feminine. At the end, {خَيْرٌ وَرَحْمَةٌ} (khayrun wa-raḥmatun) "goodness and mercy" are two again: {يَتْبَعَانِنِي} (yatbaʿāninī) "follow me". And {أَسْكُنُ} (askunu) "I dwell" closes the psalm.`),
  vocab: [
    V('رَاعٍ', 'راع', '(rāʿin) shepherd'),
    V('مِيَاه', 'ماء', '(miyāh) waters'),
    V('رَاحَة', 'راحة', '(rāḥa) rest'),
    V('هَدَى', 'هدى', '(hadā) he guided'),
    V('وَادٍ', 'واد', '(wādin) valley'),
    V('ظِلّ', 'ظل', '(ẓill) shadow'),
    V('مَوْت', 'موت', '(mawt) death'),
    V('عَصًا', 'عصا', '(ʿaṣan) rod'),
    V('مَائِدَة', 'مائدة', '(māʾida) table'),
    V('كَأْس', 'كأس', '(kaʾs) cup'),
    V('رَحْمَة', 'رحمة', '(raḥma) mercy'),
    V('سَكَنَ', 'سكن', '(sakana) he dwelt'),
  ],
  rules: [
    { n: '1', text: T('Two subjects before the verb call for a dual verb: {يَتْبَعَانِنِي}.') },
    { n: '2', text: T('"Me" on a verb is {-nī}; "my" on a noun is {-ī}.') },
    { n: '3', text: T('After {إِذَا}, the past speaks of what is expected.') },
  ],
  notes: [
    { label: T('From "he" to "you"'), text: T('The change happens in the middle of verse 4, at the darkest point of the road. In Arabic you can see it in the letters: {يَهْدِينِي} begins with {يَ}, "he", and {تُرَتِّبُ} with {تُ}, "you".') },
  ],
  examples: [
    { text: 'الرَّبُّ رَاعِيَّ فَلَا يُعْوِزُنِي شَيْءٌ', translit: 'ar-rabbu rāʿiyya fa-lā yuʿwizunī shayʾun', gloss: T('The Lord is my shepherd; I lack nothing.') },
    { text: 'لِأَنَّكَ أَنْتَ مَعِي', translit: 'li-annaka anta maʿī', gloss: T('For you are with me.') },
    { text: 'مَسَحْتَ بِالدُّهْنِ رَأْسِي', translit: 'masaḥta bi-d-duhni raʾsī', gloss: T('You anointed my head with oil.') },
    { text: 'وَأَسْكُنُ فِي بَيْتِ الرَّبِّ إِلَى مَدَى الْأَيَّامِ', translit: 'wa-askunu fī bayti r-rabbi ilā madā l-ayyāmi', gloss: T('And I dwell in the house of the Lord for the length of my days.') },
  ],
  tables: [
    { caption: T('The verbs of the psalm'), head: [T('Verse'), T('Verb'), T('Who'), T('Meaning')], rows: [['1', 'يُعْوِزُنِي (yuʿwizunī)', T('nothing'), T('is lacking to me')], ['2', 'يُرْبِضُنِي (yurbiḍunī)', T('the Lord'), T('makes me lie down')], ['3', 'يَهْدِينِي (yahdīnī)', T('the Lord'), T('guides me')], ['4', 'لَا أَخَافُ (lā akhāfu)', T('I'), T('I do not fear')], ['4', 'يُعَزِّيَانِنِي (yuʿazziyāninī)', T('rod and staff'), T('comfort me')], ['5', 'تُرَتِّبُ (turattibu)', T('you'), T('you prepare')], ['6', 'يَتْبَعَانِنِي (yatbaʿāninī)', T('goodness and mercy'), T('follow me')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {لَا يُعْوِزُنِي شَيْءٌ}, what is the role of {شَيْءٌ}?'), options: [T('object'), T('subject'), T('after a preposition')], answer: 1, explanation: T('The ending {-un} is nominative: it is the "thing" that is lacking. {-nī} is the object.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete verse 1: "الرَّبُّ ___" ("the Lord is my shepherd")'), answer: 'راعي', hint: T('From {رَاعٍ}, with "my" at the end.'), explanation: T('The ī of the noun and the {-ī} of "my" join in {رَاعِيَّ}.') },
    { kind: 'choose', prompt: T('Why is {يُعَزِّيَانِنِي} dual?'), options: [T('Because it speaks to two people'), T('Because the rod and the staff are two'), T('Because the action is repeated')], answer: 1, explanation: T('The verb agrees with the two things named before it.') },
    { kind: 'match', prompt: T('Match the Arabic with its meaning.'), pairs: [{ a: 'يَرُدُّ نَفْسِي', b: T('he restores my soul') }, { a: 'لَا أَخَافُ شَرًّا', b: T('I fear no evil') }, { a: 'أَنْتَ مَعِي', b: T('you are with me') }, { a: 'كُلَّ أَيَّامِ حَيَاتِي', b: T('all the days of my life') }], answer: [0, 1, 2, 3], explanation: T('The {-ī} of "my, with me" comes back in three of the phrases.') },
  ],
};
