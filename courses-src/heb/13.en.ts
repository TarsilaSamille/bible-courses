import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Reading: Psalm 23:1-3'),
  subtitle: T('יְהוָה רֹעִי לֹא אֶחְסָר'),
  section: T('Other verb forms and gutturals'),
  bibleRef: ['PSA.23.1-3'],
  body: C(`The psalm speaks in few words. Notice the ending {־נִי} (ni) "me", which keeps returning attached to the verbs.

## Verse 1

{יְהוָה רֹעִי} (Adonai roʿi) "the Lord is my shepherd": {רֹעֶה} (roʿe) "shepherd" with the suffix {־ִי} "my", and no verb "to be". {לֹא אֶחְסָר} (lo eḥsar) is the "I" form of the yiqtol: "I shall not lack".

## Verse 2

{בִּנְאוֹת דֶּשֶׁא} (binot deshe) "in pastures of green grass" and {מֵי מְנֻחוֹת} (me menuḥot) "waters of rest" are constructs. {יַרְבִּיצֵנִי} (yarbitseni) "he makes me lie down" is Hifil, the pattern that makes someone act: the shepherd makes the sheep lie down. {יְנַהֲלֵנִי} (yenahaleni) "he leads me" is Piel. Both are yiqtol, what he usually does.

## Verse 3

{נַפְשִׁי יְשׁוֹבֵב} (nafshi yeshovev) "he restores my life": the object comes first. {יְשׁוֹבֵב} is an intensive form of {שׁוּב} (shuv) "to return", that is, "to bring back". {יַנְחֵנִי} (yanḥeni) "he guides me" is also Hifil. {לְמַעַן שְׁמוֹ} (lemaʿan shemo) "for the sake of his name" has {שֵׁם} with the suffix "his".`),
  vocab: [
    V('רֹעֶה', 'רֹעֶה', 'shepherd'),
    V('חָסֵר', 'חָסֵר', 'to lack'),
    V('דֶּשֶׁא', 'דֶּשֶׁא', 'green grass'),
    V('רָבַץ', 'רָבַץ', 'to lie down (animal)'),
    V('מְנוּחָה', 'מְנוּחָה', 'rest'),
    V('שׁוּב', 'שׁוּב', 'to return'),
    V('מַעְגָּל', 'מַעְגָּל', 'path, track'),
    V('צֶדֶק', 'צֶדֶק', 'righteousness'),
    V('לְמַעַן', 'לְמַעַן', 'for the sake of'),
  ],
  rules: [
    { n: '1', text: T('{־נִי} at the end of a verb is "me": {יַנְחֵנִי} "he guides me".') },
    { n: '2', text: T('A noun in the construct joins two ideas: {מֵי מְנֻחוֹת} "waters of rest", that is, quiet waters.') },
    { n: '3', text: T('In poetry the yiqtol can express what is repeated, not only the future.') },
  ],
  notes: [
    { label: T('Soul or life'), text: T('{נֶפֶשׁ} (nefesh) is the whole living person, breath and life. "He restores my soul" means that he gives back life and strength.') },
  ],
  examples: [
    { text: 'יְהוָה רֹעִי לֹא אֶחְסָר', translit: 'Adonai roʿi lo eḥsar', gloss: T('The Lord is my shepherd; I shall not lack.') },
    { text: 'בִּנְאוֹת דֶּשֶׁא יַרְבִּיצֵנִי עַל־מֵי מְנֻחוֹת יְנַהֲלֵנִי', translit: 'binot deshe yarbitseni ʿal me menuḥot yenahaleni', gloss: T('In pastures of green grass he makes me lie down; beside waters of rest he leads me.') },
    { text: 'נַפְשִׁי יְשׁוֹבֵב יַנְחֵנִי בְמַעְגְּלֵי־צֶדֶק לְמַעַן שְׁמוֹ', translit: 'nafshi yeshovev yanḥeni vemaʿgele tsedeq lemaʿan shemo', gloss: T('He restores my life; he guides me in paths of righteousness for the sake of his name.') },
  ],
  tables: [
    { caption: T('The shepherd\'s verbs'), head: [T('Form'), T('Pattern'), T('Meaning')], rows: [['יַרְבִּיצֵנִי', 'Hifil', T('he makes me lie down')], ['יְנַהֲלֵנִי', 'Piel', T('he leads me')], ['יַנְחֵנִי', 'Hifil', T('he guides me')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Who lies down and who acts in {יַרְבִּיצֵנִי}?'), options: [T('he lies down by himself'), T('I lie down because he makes me'), T('I make him lie down')], answer: 1, explanation: T('The prefix {י} is "he", the Hifil is "make", and {־נִי} is "me".') },
  exercises: [
    { kind: 'fill', prompt: T('Complete verse 1 with the negative: {יְהוָה רֹעִי} ___ {אֶחְסָר}'), answer: 'לֹא', hint: T('Two letters: "not".'), explanation: T('{לֹא} stands right before the verb in the yiqtol.') },
    { kind: 'choose', prompt: T('Why is there no verb in {יְהוָה רֹעִי}?'), options: [T('{רֹעִי} is a yiqtol'), T('Hebrew links the two terms without the verb "to be"'), T('the verb is in verse 2')], answer: 1, explanation: T('It is the same construction as {הָאִישׁ טוֹב} "the man is good".') },
    { kind: 'match', prompt: T('Match the Hebrew with its meaning.'), pairs: [{ a: 'רֹעִי', b: T('my shepherd') }, { a: 'נַפְשִׁי', b: T('my life') }, { a: 'שְׁמוֹ', b: T('his name') }, { a: 'יַנְחֵנִי', b: T('he guides me') }], answer: [0, 1, 2, 3], explanation: T('On a noun, {־ִי} is "my" and {־וֹ} is "his"; on a verb, {־נִי} is "me".') },
  ],
};
