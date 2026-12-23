import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Language varies'),
  subtitle: T('vós sois, vocês são, tu és'),
  section: T('Meaning and subordinate clauses'),
  bibleRef: ['MAT.5.13', 'MAT.11.28', 'MAT.6.15'],
  body: C(`Nobody speaks the same way in every place and every situation. Variation is normal in any language.

## Four types

Historical variation comes from time: the Almeida Bible uses {varão} "man", rarer today than {homem}. Regional variation comes from place: in Brazil people say {estou orando} "I am praying"; in Portugal, mostly {estou a orar}. Social variation depends on group and schooling. Situational variation runs from formal to informal.

## {tu}, {vós}, {você}, {vocês}

The Almeida Bible addresses one person as {tu} and several as {vós}. In Brazil the common form for several people is {vocês}. It refers to the hearers but takes the verb in the third person: {vós sois}, {vocês são} "you are".

## The imperative

{vinde} "come!" is the form for {vós}; {venham} is the one for {vocês}. In the negative, {vós} uses the subjunctive: {orai} "pray!", {não oreis} "do not pray!".

## Correct or suitable?

The written standard is one variety among others, the one expected in formal texts.`),
  vocab: [
    V('variação', 'variação', 'variation'),
    V('norma', 'norma', 'standard'),
    V('vocês', 'você', 'you, plural'),
    V('vós', 'vós', 'you, plural, older use'),
    V('sal', 'sal', 'salt'),
    V('cansados', 'cansado', 'tired'),
    V('oprimidos', 'oprimido', 'oppressed'),
    V('ide', 'ir', 'go!'),
  ],
  rules: [
    { n: '1', text: T('{vós} takes the second person plural; {vocês}, the third.') },
    { n: '2', text: T('Imperative of {vós}: as a rule, the present without {-s}. {orais} gives {orai}. Exception: {sede}, from {ser}.') },
    { n: '3', text: T('Imperative of {vocês}: use the present subjunctive, {orem}.') },
  ],
  notes: [
    { label: T('{fores} is not archaic'), text: T('{quando fores} "when you go" is the future subjunctive of {ir} or {ser}, a living tense in today\'s Portuguese. What has changed in much of Brazil is the person: {quando você for} is more common.') },
  ],
  examples: [
    { text: 'Vós sois o sal da terra', gloss: T('You are the salt of the earth. In common Brazilian usage: "Vocês são o sal da terra".') },
    { text: 'Vinde a mim, todos os que estais cansados e oprimidos', gloss: T('Come to me, all you who are tired and oppressed. With "vocês": "Venham a mim, todos os que estão cansados e oprimidos".') },
    { text: 'também vosso Pai vos não perdoará as vossas ofensas', gloss: T('Neither will your Father forgive you your offences. Old order; today, "não vos perdoará" or "não lhes perdoará".') },
  ],
  tables: [
    { caption: T('From {vós} to {vocês}'), head: [T('Verb'), T('vós, present'), T('vocês, present'), T('Command to vós'), T('Command to vocês')], rows: [['orar', 'orais', 'oram', 'orai', 'orem'], ['crer', 'credes', 'creem', 'crede', 'creiam'], ['pedir', 'pedis', 'pedem', 'pedi', 'peçam'], ['vir', 'vindes', 'vêm', 'vinde', 'venham'], ['ir', 'ides', 'vão', 'ide', 'vão']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Orai!} "Pray!", said to several people with {vocês}, becomes:'), options: [T('Oram!'), T('Orem!'), T('Ores!')], answer: 1, explanation: T('The imperative of {vocês} comes from the present subjunctive. {oram} is present indicative.') },
  exercises: [
    { kind: 'fill', prompt: T('Change to {vocês}: {vós sois}, "vocês ___".'), answer: 'são', hint: T('It is the same form as for {eles}.'), explanation: T('{vocês} takes the verb in the third person plural.') },
    { kind: 'choose', prompt: T('In {quando fores}, {fores} is:'), options: [T('conditional'), T('future subjunctive'), T('imperfect subjunctive')], answer: 1, explanation: T('It comes from {foram} without {-am}, plus the {-es} of {tu}. The conditional would be {irias} or {serias}.') },
    { kind: 'match', prompt: T('Match the command with {vós} to the one with {vocês}.'), pairs: [{ a: 'vinde', b: 'venham' }, { a: 'ide', b: 'vão' }, { a: 'crede', b: 'creiam' }, { a: 'pedi', b: 'peçam' }], answer: [0, 1, 2, 3], explanation: T('The meaning is the same; the way of addressing the hearers changes.') },
  ],
};
