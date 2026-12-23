import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('The seven verb patterns'),
  subtitle: T('מָלַךְ, הִמְלִיךְ, הָמְלַךְ'),
  section: T('Verbs and numbers'),
  bibleRef: ['GEN.6.9', 'GEN.44.3', '1SA.8.22'],
  body: C(`The same root can go into different patterns, and each one changes the meaning. Each pattern is called a binyan, "building". There are seven main ones.

## Qal, the basic one

It is the simple form you already know: {מָלַךְ} (malakh) "he reigned".

## Nifal

It begins with {נִ} in the qatal. It is often passive or reflexive: {נִשְׁמַר} (nishmar) "he was guarded" or "he guarded himself".

## Piel and Pual

The middle letter is doubled. The Piel is active: {קִדַּשׁ} (qiddash) "he consecrated". The Pual is its passive, with the vowel "u": {שֻׁלַּח} (shullaḥ) "he was sent away".

## Hifil and Hofal

The Hifil begins with {הִ} and often makes someone act: {הִמְלִיךְ} (himlikh) "he made someone king". The Hofal is its passive: {הָמְלַךְ} (homlakh) "he was made king". Here the qamats is read "o".

## Hitpael

It begins with {הִתְ} and usually turns the action back on the doer: {הִתְקַדֵּשׁ} (hitqaddesh) "he consecrated himself".

## A caution

The meaning of a pattern is a tendency, not a sum. {דִּבֶּר} (dibber) "he spoke" is Piel, and there is nothing intense about it. Check the dictionary.`),
  vocab: [
    V('מָלַךְ', 'מָלַךְ', 'to reign'),
    V('הִמְלִיךְ', 'הִמְלִיךְ', 'to make king'),
    V('נִשְׁמַר', 'נִשְׁמַר', 'to guard oneself, be guarded'),
    V('קִדַּשׁ', 'קִדַּשׁ', 'to consecrate'),
    V('דִּבֶּר', 'דִּבֶּר', 'to speak'),
    V('שָׁלַח', 'שָׁלַח', 'to send'),
    V('הִתְהַלֵּךְ', 'הִתְהַלֵּךְ', 'to walk, walk about'),
    V('הִגִּיד', 'הִגִּיד', 'to tell, announce'),
  ],
  rules: [
    { n: '1', text: T('Doubled middle letter: Piel, Pual or Hitpael.') },
    { n: '2', text: T('{הִ} at the start of the qatal: Hifil; {הִתְ}: Hitpael; {נִ}: Nifal.') },
    { n: '3', text: T('Pual is the passive of the Piel, and Hofal is the passive of the Hifil.') },
  ],
  notes: [
    { label: T('The names of the patterns'), text: T('{קַל} (qal) means "light": nothing added. The other names copy the "he" form of the qatal of the root {פעל}, "to do": Nifal, Piel, Hifil.') },
  ],
  examples: [
    { text: 'וְהִמְלַכְתָּ לָהֶם מֶלֶךְ', translit: 'vehimlakhta lahem melekh', gloss: T('And make a king reign over them.') },
    { text: 'וְהָאֲנָשִׁים שֻׁלְּחוּ', translit: 'vehaanashim shulleḥu', gloss: T('And the men were sent away.') },
    { text: 'אֶת־הָאֱלֹהִים הִתְהַלֶּךְ־נֹחַ', translit: 'et haelohim hithallekh noaḥ', gloss: T('Noah walked with God.') },
  ],
  tables: [
    { caption: T('The seven patterns'), head: [T('Pattern'), T('Qatal, "he"'), T('Meaning')], rows: [['Qal', 'מָלַךְ', T('he reigned')], ['Nifal', 'נִשְׁמַר', T('he was guarded')], ['Piel', 'קִדַּשׁ', T('he consecrated')], ['Pual', 'שֻׁלַּח', T('he was sent away')], ['Hifil', 'הִמְלִיךְ', T('he made king')], ['Hofal', 'הָמְלַךְ', T('he was made king')], ['Hitpael', 'הִתְקַדֵּשׁ', T('he consecrated himself')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {הָמְלַךְ} mean?'), options: [T('he reigned'), T('he was made king'), T('he made someone king')], answer: 1, explanation: T('It is Hofal, the passive of the Hifil {הִמְלִיךְ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Like {הִמְלִיךְ}, form the Hifil of the root {קדשׁ}: ___ "he consecrated".'), answer: ['הִקְדִּישׁ', 'הִקְדִּשׁ'], hint: T('One letter in front and a yod before the last one.'), explanation: T('The Hifil puts {הִ} in front and {־ִי־} before the last root letter.') },
    { kind: 'choose', prompt: T('Which pattern is {הִתְקַדֵּשׁ}?'), options: [T('Hifil'), T('Hitpael'), T('Nifal')], answer: 1, explanation: T('The {הִתְ} at the start and the doubled middle letter mark the Hitpael.') },
    { kind: 'match', prompt: T('Match the verb with its pattern.'), pairs: [{ a: 'נִשְׁמַר', b: 'Nifal' }, { a: 'דִּבֶּר', b: 'Piel' }, { a: 'שֻׁלַּח', b: 'Pual' }, { a: 'שָׁמַר', b: 'Qal' }], answer: [0, 1, 2, 3], explanation: T('{נִ} is Nifal; a doubled middle is Piel with "i" and Pual with "u"; nothing added is Qal.') },
  ],
};
