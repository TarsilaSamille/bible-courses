import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('{被} (bèi) and {把} (bǎ)'),
  subtitle: T('被请 · 把羊赐给我'),
  section: T('The verb'),
  bibleRef: ['JHN.2.2', 'MAT.4.1', 'JHN.10.29'],
  body: C(`Two words shift the focus of the sentence without changing the verb.

## {被} (bèi): the one who undergoes the action

{被} (bèi) makes the passive. The one who undergoes the action comes first; then {被} (bèi), the doer, and the verb: {耶稣被圣灵引到旷野} (Yēsū bèi Shènglíng yǐn dào kuàngyě) "Jesus was led by the Spirit into the desert". The doer may be missing: {他被请去赴席} (tā bèi qǐng qù fùxí) "he was invited to the feast".

Often the event is bad for the one who undergoes it: {他被批评了} (tā bèi pīpíng le) "he was criticised". In the Bible it is also used for good events.

## {把} (bǎ): what is done with the thing

{把} (bǎ) puts the object before the verb and shows what happens to it: {我父把羊赐给我} (wǒ fù bǎ yáng cì gěi wǒ) "my Father has given me the sheep".

The verb does not stand alone: after it comes the result, the destination or {了} (le). {他把饼吃了} (tā bǎ bǐng chī le) "he ate up the bread". The object is something already known.

## {将} (jiāng)

In the Bible {将} (jiāng) often does the work of {把} (bǎ). In John 3:16 God {将他的独生子赐给他们} (jiāng tā de dúshēngzǐ cì gěi tāmen) "gave them his only Son".`),
  vocab: [
    V('被', '被', 'by (passive) (bèi)'),
    V('把', '把', 'puts the object before the verb (bǎ)'),
    V('将', '将', 'like {把} (bǎ), literary (jiāng)'),
    V('赐', '赐', 'to grant (cì)'),
    V('引', '引', 'to lead (yǐn)'),
    V('圣灵', '圣灵', 'Holy Spirit (Shènglíng)'),
    V('旷野', '旷野', 'desert, wilderness (kuàngyě)'),
    V('批评', '批评', 'to criticise (pīpíng)'),
    V('磐石', '磐石', 'rock (pánshí)'),
    V('建造', '建造', 'to build (jiànzào)'),
  ],
  rules: [
    { n: '1', text: T('Undergoer + {被} (bèi) + doer + verb.') },
    { n: '2', text: T('Doer + {把} (bǎ) + thing + verb + result.') },
    { n: '3', text: T('The negative comes before {被} (bèi) and {把} (bǎ).') },
  ],
  notes: [
    { label: T('{将} (jiāng) has another use'), text: T('Before a verb, {将} (jiāng) can also point to the future: {将来} (jiānglái) is "the future". If a noun and then a verb follow, it equals {把} (bǎ).') },
  ],
  examples: [
    { text: '耶稣被圣灵引到旷野', translit: 'Yēsū bèi Shènglíng yǐn dào kuàngyě', gloss: T('Jesus was led by the Holy Spirit into the desert.') },
    { text: '耶稣和他的门徒也被请去赴席。', translit: 'Yēsū hé tā de méntú yě bèi qǐng qù fùxí.', gloss: T('Jesus and his disciples were also invited to the feast.') },
    { text: '我要把我的教会建造在这磐石上', translit: 'Wǒ yào bǎ wǒ de jiàohuì jiànzào zài zhè pánshí shàng', gloss: T('I will build my church on this rock.') },
    { text: '将他的独生子赐给他们', translit: 'jiāng tā de dúshēngzǐ cì gěi tāmen', gloss: T('he gave them his only Son') },
  ],
  tables: [
    { caption: T('The same action, three focuses'), head: [T('Pattern'), T('Sentence'), T('Meaning')], rows: [[T('plain'), '他吃了饼 (tā chī le bǐng)', T('he ate bread')], [T('with 把 (bǎ)'), '他把饼吃了 (tā bǎ bǐng chī le)', T('he ate up the bread')], [T('with 被 (bèi)'), '饼被他吃了 (bǐng bèi tā chī le)', T('the bread was eaten by him')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {耶稣被圣灵引到旷野} (Yēsū bèi Shènglíng yǐn dào kuàngyě), who leads?'), options: [T('圣灵 (Shènglíng)'), T('耶稣 (Yēsū)'), T('旷野 (kuàngyě)')], answer: 0, explanation: T('The doer comes right after {被} (bèi). Jesus, before {被} (bèi), is the one led.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "他___饼吃了" ("he ate up the bread"); use the word that puts the object before the verb in ordinary speech.'), answer: '把', hint: T('The other word with this role belongs to biblical language.'), explanation: T('{把} (bǎ) brings the bread before the verb, and {了} (le) closes the action.') },
    { kind: 'choose', prompt: T('{他被批评了} (tā bèi pīpíng le) means:'), options: [T('he was criticised'), T('he criticised someone'), T('he was not criticised')], answer: 0, explanation: T('With {被} (bèi) the subject undergoes the action.') },
    { kind: 'match', prompt: T('Match the sentence with its meaning.'), pairs: [{ a: '他请我 (tā qǐng wǒ)', b: T('he invites me') }, { a: '他被请去赴席 (tā bèi qǐng qù fùxí)', b: T('he was invited to the feast') }, { a: '他把书给我 (tā bǎ shū gěi wǒ)', b: T('he gives me the book') }, { a: '书被他买了 (shū bèi tā mǎi le)', b: T('the book was bought by him') }], answer: [0, 1, 2, 3], explanation: T('See who stands before the verb and which word goes with it.') },
  ],
};
