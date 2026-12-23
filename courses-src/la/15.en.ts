import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Demonstratives and the relative'),
  subtitle: T('hic, iste, ille, ipse; qui, quæ, quod'),
  section: T('Pronouns and linked clauses'),
  bibleRef: ['MAT.26.26', 'JHN.1.9', 'JHN.4.18'],
  body: C(`A demonstrative is a word that points. A relative is a word that ties a second clause to a noun.

## Pointing

{hic}, {hæc}, {hoc} is "this", near the speaker. {ille}, {illa}, {illud} is "that". {iste} is "that of yours", near the hearer, and in the Vulgate it often means just "this". {ipse} adds emphasis: {ipse venit} "he himself came".

## Without a noun

On their own they become "he, this": {ille dixit} "he said", {hæc dixit} "he said these things".

## The relative

{qui} (masculine), {quæ} (feminine), {quod} (neuter) is "who, which, that".

## The rule

The relative takes the gender and number of the noun it refers to. Its case depends on its role in its own clause. In {servus quem video} "the servant whom I see", {quem} is masculine singular because of {servus}, and accusative because it is the object of {video}.

## Whose

{cujus} is "whose, of whom", and {cui} is "to whom", in all three genders.`),
  vocab: [
    V('hic', 'hic', 'this'),
    V('iste', 'iste', 'that, this'),
    V('ille', 'ille', 'that, he'),
    V('ipse', 'ipse', 'himself, the very'),
    V('qui', 'qui', 'who, which, that'),
    V('quem', 'qui', 'whom (accusative)'),
    V('cujus', 'qui', 'whose, of whom'),
    V('bibo', 'bibo', 'to drink (inf. bibere)'),
    V('illumino', 'illumino', 'to give light to'),
    V('vir', 'vir', 'man, husband (m., gen. viri)'),
  ],
  rules: [
    { n: '1', text: T('{hic} near, {ille} far, {ipse} for emphasis.') },
    { n: '2', text: T('Relative: gender and number from its noun, case from its own clause.') },
    { n: '3', text: T('Many pronouns form the genitive in {-jus} or {-ius} and the dative in {-i}: {hujus}, {illius}, {cujus}; {illi}, {cui}.') },
  ],
  notes: [
    { label: T('Hic, this or here'), text: T('{hic} can also be the adverb "here", spelled the same. In {Hic est Filius meus} it is "this"; in {non est hic} it is "here".') },
  ],
  examples: [
    { text: 'hoc est corpus meum', gloss: T('This is my body.') },
    { text: 'Erat lux vera, quæ illuminat omnem hominem', gloss: T('It was the true light, which gives light to every person.') },
    { text: 'et nunc, quem habes, non est tuus vir', gloss: T('And the one you have now is not your husband.') },
  ],
  tables: [
    { caption: T('Hic and ille in the singular'), head: [T('Case'), 'hic m.', 'hic f.', 'hic n.', 'ille m.', 'ille f.', 'ille n.'], rows: [[T('Nominative'), 'hic', 'hæc', 'hoc', 'ille', 'illa', 'illud'], [T('Genitive'), 'hujus', 'hujus', 'hujus', 'illius', 'illius', 'illius'], [T('Dative'), 'huic', 'huic', 'huic', 'illi', 'illi', 'illi'], [T('Accusative'), 'hunc', 'hanc', 'hoc', 'illum', 'illam', 'illud'], [T('Ablative'), 'hoc', 'hac', 'hoc', 'illo', 'illa', 'illo']] },
    { caption: T('The relative'), head: [T('Case'), 'Sing. m.', 'Sing. f.', 'Sing. n.', 'Plur. m.', 'Plur. f.', 'Plur. n.'], rows: [[T('Nominative'), 'qui', 'quæ', 'quod', 'qui', 'quæ', 'quæ'], [T('Genitive'), 'cujus', 'cujus', 'cujus', 'quorum', 'quarum', 'quorum'], [T('Dative'), 'cui', 'cui', 'cui', 'quibus', 'quibus', 'quibus'], [T('Accusative'), 'quem', 'quam', 'quod', 'quos', 'quas', 'quæ'], [T('Ablative'), 'quo', 'qua', 'quo', 'quibus', 'quibus', 'quibus']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {lux quæ illuminat}, why {quæ} and not {quam}?'), options: [T('it is the subject of {illuminat}'), T('it is the object of {illuminat}'), T('{lux} is neuter')], answer: 0, explanation: T('It is the light that gives light, and the subject goes in the nominative. {lux} is feminine, hence {quæ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "aqua ___ bibo" ("the water that I drink").'), answer: 'quam', hint: T('Feminine singular, and the direct object of {bibo}.'), explanation: T('{aqua} gives the feminine singular, and {bibo} calls for the accusative.') },
    { kind: 'choose', prompt: T('"This man" is:'), options: [T('hic homo'), T('hoc homo'), T('hæc homo')], answer: 0, explanation: T('{homo} is masculine, and the masculine is {hic}.') },
    { kind: 'match', prompt: T('Match the pronoun with its meaning.'), pairs: [{ a: 'hic', b: T('this') }, { a: 'ille', b: T('that') }, { a: 'ipse', b: T('he himself') }, { a: 'cujus', b: T('whose') }], answer: [0, 1, 2, 3], explanation: T('{hic} and {ille} point, {ipse} emphasizes, and {cujus} is the genitive of the relative.') },
  ],
};
