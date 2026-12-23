import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Adjectives'),
  subtitle: T('ἀγαθός, ἀγαθή, ἀγαθόν'),
  section: T('Nouns and the article'),
  bibleRef: ['JHN.10.11', 'ROM.7.12', '1CO.1.9', 'MAT.7.17'],
  body: C(`The adjective agrees with its noun in gender, number and case.

## Endings you already know

{ἀγαθός} (agathos) "good" uses the second declension in the masculine and neuter, and the first in the feminine: {ἀγαθός}, {ἀγαθή}, {ἀγαθόν}. After {ε}, {ι} or {ρ}, the feminine has {α}: {ἅγιος}, {ἁγία}, {ἅγιον} (hagios, hagia, hagion) "holy".

## With the article or without it

Position changes the meaning. If the adjective comes right after an article, it describes the noun: {ὁ ἀγαθὸς λόγος} (ho agathos logos) or {ὁ λόγος ὁ ἀγαθός}, "the good word". If it stands outside the article, it states something: {ὁ λόγος ἀγαθός} "the word is good". The verb "is" is understood.

## Agreeing is not rhyming

The endings may differ. In {ἡ ὁδὸς ἡ ἁγία} (hē hodos hē hagia) "the holy way", {ὁδός} is feminine, and so is the adjective.

## The adjective alone

With an article it becomes a noun: {οἱ ἅγιοι} (hoi hagioi) "the saints", {τὸ ἀγαθόν} (to agathon) "the good".`),
  vocab: [
    V('ἀγαθός', 'ἀγαθός', 'good'),
    V('καλός', 'καλός', 'good, beautiful'),
    V('ἅγιος', 'ἅγιος', 'holy'),
    V('δίκαιος', 'δίκαιος', 'just, righteous'),
    V('πιστός', 'πιστός', 'faithful'),
    V('πονηρός', 'πονηρός', 'evil, bad'),
    V('νόμος', 'νόμος', 'law'),
    V('ἐντολή', 'ἐντολή', 'commandment'),
    V('δένδρον', 'δένδρον', 'tree'),
    V('καρπός', 'καρπός', 'fruit'),
    V('ποιμήν', 'ποιμήν', 'shepherd'),
  ],
  rules: [
    { n: '1', text: T('The adjective follows the noun in gender, number and case, even with a different ending.') },
    { n: '2', text: T('Right after the article: it describes. {ὁ λόγος ὁ ἀγαθός} "the good word".') },
    { n: '3', text: T('Outside the article: it states. {ὁ λόγος ἀγαθός} "the word is good".') },
  ],
  notes: [
    { label: T('Adjectives with two forms'), text: T('Some adjectives use one form for masculine and feminine. {αἰώνιος} (aiōnios) "eternal" is one of them: {ζωὴν αἰώνιον} (zōēn aiōnion) "eternal life".') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι ὁ ποιμὴν ὁ καλός', translit: 'egō eimi ho poimēn ho kalos', gloss: T('I am the good shepherd.') },
    { text: 'πιστὸς ὁ θεός', translit: 'pistos ho theos', gloss: T('God is faithful.') },
    { text: 'ἡ ἐντολὴ ἁγία καὶ δικαία καὶ ἀγαθή', translit: 'hē entolē hagia kai dikaia kai agathē', gloss: T('The commandment is holy and just and good.') },
    { text: 'πᾶν δένδρον ἀγαθὸν καρποὺς καλοὺς ποιεῖ', translit: 'pan dendron agathon karpous kalous poiei', gloss: T('Every good tree bears good fruit.') },
  ],
  tables: [
    { caption: T('ἀγαθός "good"'), head: [T('Case'), T('Masculine'), T('Feminine'), T('Neuter')], rows: [[T('nominative singular'), 'ἀγαθός', 'ἀγαθή', 'ἀγαθόν'], [T('genitive singular'), 'ἀγαθοῦ', 'ἀγαθῆς', 'ἀγαθοῦ'], [T('dative singular'), 'ἀγαθῷ', 'ἀγαθῇ', 'ἀγαθῷ'], [T('accusative singular'), 'ἀγαθόν', 'ἀγαθήν', 'ἀγαθόν'], [T('nominative plural'), 'ἀγαθοί', 'ἀγαθαί', 'ἀγαθά'], [T('genitive plural'), 'ἀγαθῶν', 'ἀγαθῶν', 'ἀγαθῶν'], [T('dative plural'), 'ἀγαθοῖς', 'ἀγαθαῖς', 'ἀγαθοῖς'], [T('accusative plural'), 'ἀγαθούς', 'ἀγαθάς', 'ἀγαθά']] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {ὁ νόμος ἅγιος} mean?'), options: [T('the law of the holy one'), T('the holy law'), T('The law is holy.')], answer: 2, explanation: T('The adjective is outside the article, so the phrase states something, with "is" understood.') },
  exercises: [
    { kind: 'fill', prompt: T('Use {ἅγιος} in the right form: "ἡ ἐντολὴ ἡ ___" ("the holy commandment").'), answer: 'ἁγία', hint: T('{ἐντολή} is feminine, and the adjective has {ι} before the ending.'), explanation: T('Feminine nominative singular; after {ι} the ending is {-α}, not {-η}.') },
    { kind: 'choose', prompt: T('How do you say "the good shepherd"?'), options: [T('ὁ ποιμὴν καλός'), T('ὁ ποιμὴν ἡ καλή'), T('ὁ ποιμὴν ὁ καλός')], answer: 2, explanation: T('The repeated article ties the adjective to the noun. Without it the phrase says "the shepherd is good".') },
    { kind: 'match', prompt: T('Match the noun with the adjective that agrees.'), pairs: [{ a: 'ὁ λόγος', b: 'ἀγαθός' }, { a: 'τὴν ζωήν', b: 'ἀγαθήν' }, { a: 'τὰ ἔργα', b: 'ἀγαθά' }, { a: 'τοῖς λόγοις', b: 'ἀγαθοῖς' }], answer: [0, 1, 2, 3], explanation: T('Gender, number and case are the same on both sides of each pair.') },
  ],
};
