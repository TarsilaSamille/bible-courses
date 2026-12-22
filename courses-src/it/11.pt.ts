import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('O imperativo'),
  subtitle: T('prega! preghi! non temere!'),
  section: T('Os tempos do verbo'),
  bibleRef: ['LUK.1.30', 'MAT.6.9-11', 'MRK.4.39'],
  body: C(`Para dar ordem, o italiano tem formas próprias só para «tu». O resto vem do presente ou do {congiuntivo}.

## tu

Verbos em {-are} terminam em {-a}: {ascolta!} «escuta!», {parla!}. Os outros terminam em {-i}: {credi!}, {dormi!}, {finisci!}.

## noi e voi

São iguais ao presente: {preghiamo!} «oremos!», {ascoltate!} «escutai!». Exceções com «vós»: {siate!} «sede!», {abbiate!} «tende!».

## Lei, o tratamento formal

Usa-se o {congiuntivo}: {ascolti!} «escute!», {venga!} «venha!», {dorma!} «durma!».

## A proibição

Com «tu», é {non} + infinitivo: {non temere!} «não temas!». Com «vós», {non} + presente: {non temete!}. Com {Lei}, {non} + {congiuntivo}: {non tema!}.

## Os curtos

{di’} «dize», {fa’} «faze», {da’} «dá», {va’} «vai», {sta’} «fica». Outros irregulares: {abbi} «tem», {sii} «sê», {sappi} «fica sabendo».`),
  vocab: [
    V('temere', 'temere', 'temer'),
    V('tacere', 'tacere', 'calar-se'),
    V('cercare', 'cercare', 'procurar'),
    V('bussare', 'bussare', 'bater à porta'),
    V('abbi', 'avere', 'tem!'),
    V('sii', 'essere', 'sê!'),
    V('sappi', 'sapere', 'fica sabendo!'),
    V('grazia', 'grazia', 'graça'),
    V('trovare', 'trovare', 'encontrar'),
    V('andate', 'andare', 'ide!'),
  ],
  rules: [
    { n: '1', text: T('«Tu»: {-a} nos verbos em {-are}, {-i} nos outros.') },
    { n: '2', text: T('Proibir a «tu»: {non} + infinitivo.') },
    { n: '3', text: T('{Lei} formal: {congiuntivo}.') },
  ],
  notes: [
    { label: T('Onde vai o pronome'), text: T('Na ordem afirmativa com «tu», «nós» e «vós» ele se cola: {ascoltami!}, {ascoltatemi!}. Com {Lei} fica antes: {mi ascolti!}. Com os curtos o som dobra: {dimmi!}, {fammi!}, {dammi!}. Na proibição com «tu» ele também pode vir antes: {non ci esporre}.') },
  ],
  examples: [
    { text: 'Non temere, Maria', gloss: T('Não temas, Maria.') },
    { text: 'cercate e troverete; bussate e vi sarà aperto', gloss: T('Buscai e encontrareis; batei e vos será aberto.') },
    { text: 'Dimmi la verità.', gloss: T('Dize-me a verdade.') },
  ],
  tables: [
    { caption: T('O imperativo'), head: [T('Pessoa'), 'parlare', 'credere', 'dormire', 'finire'], rows: [['tu', 'parla', 'credi', 'dormi', 'finisci'], ['Lei', 'parli', 'creda', 'dorma', 'finisca'], ['noi', 'parliamo', 'crediamo', 'dormiamo', 'finiamo'], ['voi', 'parlate', 'credete', 'dormite', 'finite']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Não temas!», a um amigo, é:'), options: [T('Non temi!'), T('Non teme!'), T('Non temere!')], answer: 2, explanation: T('Proibição com «tu» usa o infinitivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Junte {di’} + {mi} numa palavra só: ___'), answer: 'dimmi', hint: T('O som do pronome dobra.'), explanation: T('Com {di’}, {fa’}, {da’}, {sta’} e {va’}, a consoante do pronome se dobra, menos em {gli}: {digli}.') },
    { kind: 'choose', prompt: T('A um desconhecido, com respeito, você diz:'), options: [T('Ascolta!'), T('Ascoltare!'), T('Ascolti!')], answer: 2, explanation: T('{Lei} usa o {congiuntivo}: nos verbos em {-are}, final {-i}.') },
    { kind: 'match', prompt: T('Ligue o infinitivo ao imperativo de «tu».'), pairs: [{ a: 'avere', b: 'abbi' }, { a: 'essere', b: 'sii' }, { a: 'sapere', b: 'sappi' }, { a: 'fare', b: 'fa’' }], answer: [0, 1, 2, 3], explanation: T('Os três primeiros vêm do {congiuntivo}; {fa’} é uma forma cortada.') },
  ],
};
