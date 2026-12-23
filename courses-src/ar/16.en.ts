import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Two, and many with an ending'),
  subtitle: T('كِتَابَانِ، مُؤْمِنُونَ، كَلِمَاتٌ'),
  section: T('Noun and sentence'),
  bibleRef: ['MAT.4.18', 'MAT.6.24', 'MAT.5.9', 'GEN.1.16'],
  body: C(`Arabic counts one, two and many. "Two" has its own form, the dual.

## The dual

Add {-āni} when the noun is the subject, and {-ayni} in the accusative and genitive: {كِتَابَانِ} (kitābāni), {كِتَابَيْنِ} (kitābayni) "two books". The letter {ة} becomes {ت}: {كَلِمَتَانِ} (kalimatāni) "two words". The number "two" need not appear.

## The masculine plural with an ending

Many nouns for people make their plural in {-ūna} in the nominative and {-īna} in the other two cases: {مُؤْمِن} (muʾmin), {مُؤْمِنُونَ} (muʾminūna), {مُؤْمِنِينَ} (muʾminīna) "believers".

## The feminine plural with an ending

{ة} gives way to {-āt}: {كَلِمَة} (kalima), {كَلِمَاتٌ} (kalimātun) "words". In the accusative and genitive it ends in i: {كَلِمَاتٍ} (kalimātin).

## The n that drops

In the dual and the masculine plural, the final n disappears when another noun follows directly in the sense of "of": {يَدَا الْمَلِكِ} (yadā l-maliki) "the king's two hands", {صَانِعِي السَّلَامِ} (ṣāniʿī s-salāmi) "makers of peace".

Many other nouns change inside to make the plural. They are the subject of the next lesson.`),
  vocab: [
    V('سَيِّد', 'سيد', '(sayyid) master, lord'),
    V('أَخ', 'أخ', '(akh) brother'),
    V('سَمَكَة', 'سمكة', '(samaka) fish'),
    V('خَدَمَ', 'خدم', '(khadama) he served'),
    V('أَبْصَرَ', 'أبصر', '(abṣara) he saw'),
    V('مُؤْمِن', 'مؤمن', '(muʾmin) believer'),
    V('سَاعَة', 'ساعة', '(sāʿa) hour'),
    V('خَاطِئ', 'خاطئ', '(khāṭiʾ) sinner'),
    V('أَحَد', 'أحد', '(aḥad) anyone, someone'),
    V('طُوبَى', 'طوبى', '(ṭūbā) blessed'),
  ],
  rules: [
    { n: '1', text: T('Dual: {-āni} in the nominative, {-ayni} in the other cases.') },
    { n: '2', text: T('Masculine plural: {-ūna}, {-īna}. Feminine plural: {-ātun}, {-ātin}.') },
    { n: '3', text: T('The n of the dual and masculine plural drops before "of".') },
  ],
  notes: [
    { label: T('Telling {-ayni} from {-īna}'), text: T('Without the signs, both endings are written {ين}. The vowel decides: in {كِتَابَيْنِ} the sound is ay and the n takes i; in {مُؤْمِنِينَ} the sound is ī and the n takes a.') },
  ],
  examples: [
    { text: 'أَبْصَرَ أَخَوَيْنِ', translit: 'abṣara akhawayni', gloss: T('He saw two brothers.') },
    { text: 'لَا يَقْدِرُ أَحَدٌ أَنْ يَخْدِمَ سَيِّدَيْنِ', translit: 'lā yaqdiru aḥadun an yakhdima sayyidayni', gloss: T('No one can serve two masters.') },
    { text: 'طُوبَى لِصَانِعِي السَّلَامِ', translit: 'ṭūbā li-ṣāniʿī s-salāmi', gloss: T('Blessed are the peacemakers.') },
    { text: 'فَعَمِلَ اللهُ النُّورَيْنِ الْعَظِيمَيْنِ', translit: 'fa-ʿamila llāhu n-nūrayni l-ʿaẓīmayni', gloss: T('And God made the two great lights.') },
  ],
  tables: [
    { caption: T('The number endings'), head: [T('Number'), T('Nominative'), T('Accusative and genitive')], rows: [[T('two books'), 'كِتَابَانِ (kitābāni)', 'كِتَابَيْنِ (kitābayni)'], [T('two words'), 'كَلِمَتَانِ (kalimatāni)', 'كَلِمَتَيْنِ (kalimatayni)'], [T('believers (men)'), 'مُؤْمِنُونَ (muʾminūna)', 'مُؤْمِنِينَ (muʾminīna)'], [T('believers (women)'), 'مُؤْمِنَاتٌ (muʾminātun)', 'مُؤْمِنَاتٍ (muʾminātin)']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Two books", as the subject of the sentence, is:'), options: [T('كِتَابَيْنِ'), T('كِتَابَانِ'), T('كُتُبٌ')], answer: 1, explanation: T('The subject calls for {-āni}. {كُتُبٌ} is "books", more than two.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the plural of {مُؤْمِن} (men), as the subject: ___'), answer: 'مؤمنون', hint: T('The nominative plural ending has ū and n.'), explanation: T('In the nominative the masculine plural ends in {-ūna}: {مُؤْمِنُونَ}.') },
    { kind: 'choose', prompt: T('Why does {صَانِعِي السَّلَامِ} not end in {-īna}?'), options: [T('Because it is singular'), T('Because another noun follows directly'), T('Because it is feminine')], answer: 1, explanation: T('{صَانِعِينَ} loses its n before {السَّلَامِ}: "makers of peace".') },
    { kind: 'match', prompt: T('Match the singular with its dual or plural.'), pairs: [{ a: 'كَلِمَة', b: 'كَلِمَات' }, { a: 'مُؤْمِن', b: 'مُؤْمِنُونَ' }, { a: 'كِتَاب', b: 'كِتَابَانِ' }, { a: 'سَمَكَة', b: 'سَمَكَتَانِ' }], answer: [0, 1, 2, 3], explanation: T('{-āt} and {-ūna} are plurals; {-āni} is dual.') },
  ],
};
