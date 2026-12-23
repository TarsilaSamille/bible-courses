import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('The passive voice'),
  subtitle: T('foi dada, serão consolados, abre-se a porta'),
  section: T('The sentence'),
  bibleRef: ['JHN.1.17', 'MAT.5.4', 'MAT.4.4', 'MAT.7.8'],
  body: C(`In the active voice the subject acts: {Deus fez a terra} "God made the earth". In the passive, the subject receives the action: {a terra foi feita por Deus} "the earth was made by God".

## ser + participle

The tense stays in {ser}: {é dada} "is given", {foi dada} "was given", {será dada} "will be given". The participle agrees with the subject: {a lei foi dada} "the law was given", {os céus foram feitos} "the heavens were made". The one who acts comes with {por} "by": {por Moisés}, {pelo profeta}.

## How to form the participle

{-ar} makes {-ado}: {amado} "loved". {-er} and {-ir} make {-ido}: {recebido}, {partido}. Several are irregular: {feito} "made", {dito} "said", {escrito} "written", {visto} "seen", {aberto} "opened", {posto} "put".

## foi aberta, está aberta

{ser} tells the action: {a porta foi aberta} "the door was opened". {estar} shows the result: {a porta está aberta} "the door is open". That is why the Bible says {Está escrito} "it is written": the text is there, complete.

## The passive with se

Without saying who acts, use {se}: {abre-se a porta} "the door is opened". In the written standard the verb agrees with the thing: {vendem-se casas} "houses are sold". In Brazilian speech {vende-se casas} is often heard.`),
  vocab: [
    V('lei', 'lei', 'law'),
    V('dada', 'dar', 'given (feminine)'),
    V('escrito', 'escrever', 'written'),
    V('dito', 'dizer', 'said'),
    V('aberta', 'abrir', 'open, opened (feminine)'),
    V('consolados', 'consolar', 'comforted (plural)'),
    V('achado', 'achar', 'found'),
    V('profeta', 'profeta', 'prophet'),
    V('vender', 'vender', 'to sell'),
    V('servo', 'servo', 'servant'),
  ],
  rules: [
    { n: '1', text: T('{ser} carries the tense; the participle agrees with the subject.') },
    { n: '2', text: T('The one who acts comes with {por}.') },
    { n: '3', text: T('{foi aberta} is an action; {está aberta} is a result.') },
  ],
  notes: [
    { label: T('Two participles'), text: T('Some verbs have two participles. With {ser} the short one is usual: {foi entregue} "was handed over", {foi aceito} "was accepted". With {ter} the standard prefers the long one: {tinha entregado} "had handed over".') },
  ],
  examples: [
    { text: 'a lei foi dada por Moisés', gloss: T('The law was given through Moses.') },
    { text: 'eles serão consolados', gloss: T('They will be comforted.') },
    { text: 'Está escrito: Nem só de pão viverá o homem', gloss: T('It is written: Man shall not live by bread alone.') },
    { text: 'ao que bate, se abre', gloss: T('To the one who knocks, it is opened.') },
  ],
  tables: [
    { caption: T('From active to passive'), head: [T('Tense'), T('Active'), T('Passive')], rows: [[T('present'), 'Deus dá a paz', 'a paz é dada por Deus'], [T('perfect'), 'Moisés deu a lei', 'a lei foi dada por Moisés'], [T('imperfect'), 'o servo abria as portas', 'as portas eram abertas pelo servo'], [T('future'), 'Deus consolará os tristes', 'os tristes serão consolados por Deus']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the passive of {O rei escreveu as cartas}?'), options: [T('As cartas foram escrito pelo rei.'), T('As cartas são escritas pelo rei.'), T('As cartas foram escritas pelo rei.')], answer: 2, explanation: T('The perfect moves to {ser}, and {escritas} agrees with {cartas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "A porta foi ___ pelo servo" (abrir, participle).'), answer: 'aberta', hint: T('It is irregular and feminine.'), explanation: T('{abrir} makes {aberto}, and the feminine agrees with {a porta}.') },
    { kind: 'choose', prompt: T('What does {a mesa está posta} show?'), options: [T('who set the table'), T('a future action'), T('the result, the table ready')], answer: 2, explanation: T('{estar} + participle shows the state left after the action.') },
    { kind: 'match', prompt: T('Match the verb with its participle.'), pairs: [{ a: 'dizer', b: 'dito' }, { a: 'ver', b: 'visto' }, { a: 'pôr', b: 'posto' }, { a: 'crer', b: 'crido' }], answer: [0, 1, 2, 3], explanation: T('The first three are irregular; {crido} follows the {-er} rule.') },
  ],
};
