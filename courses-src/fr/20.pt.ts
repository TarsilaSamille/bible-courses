import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('O imperativo'),
  subtitle: T('Viens! Soyez patients! Ne crains point!'),
  section: T('Os verbos'),
  bibleRef: ['JHN.5.8', 'ROM.12.12', 'JHN.20.17', 'LUK.15.23'],
  body: C(`O imperativo dá ordem, conselho ou faz um pedido. Tem três pessoas: {tu}, {nous} e {vous}, e o pronome não se diz.

## A forma

É a do presente: {finis!} «termina!», {finissons!} «terminemos!», {finissez!} «terminai!, terminem!».

Nos verbos em {-er}, a forma de {tu} perde o {-s}: {tu parles}, mas {parle!}. O mesmo com {aller}: {va!} «vai!».

## Quatro irregulares

{être}: {sois}, {soyons}, {soyez}. {avoir}: {aie}, {ayons}, {ayez}. {savoir}: {sache}, {sachons}, {sachez}. {vouloir}: {veuillez} «queira, por favor».

## Com pronome

Na ordem afirmativa, o pronome vem depois, com hífen: {suis-le!} «segue-o!», {donne-nous} «dá-nos». {me} e {te} viram {moi} e {toi}: {suis-moi!} «segue-me!», {lève-toi!} «levanta-te!».

## A proibição

{ne} … {pas} cerca o verbo, e o pronome volta para a frente: {ne parle pas!} «não fales!», {ne me touche pas!} «não me toques!».`),
  vocab: [
    V('toucher', 'toucher', 'tocar'),
    V('craindre', 'craindre', 'temer'),
    V('marcher', 'marcher', 'andar'),
    V('manger', 'manger', 'comer'),
    V('se réjouir', 'réjouir', 'alegrar-se'),
    V('lit', 'lit', 'cama, leito'),
    V('patient', 'patient', 'paciente'),
    V('écouter', 'écouter', 'escutar'),
    V('ouvrir', 'ouvrir', 'abrir'),
    V('prière', 'prière', 'oração'),
  ],
  rules: [
    { n: '1', text: T('Presente sem pronome; {-er} e {aller} perdem o {-s} de {tu}.') },
    { n: '2', text: T('Ordem afirmativa: verbo + hífen + pronome.') },
    { n: '3', text: T('Proibição: {ne} + pronome + verbo + {pas}.') },
  ],
  notes: [
    { label: T('O s que volta'), text: T('Antes de {y} «ali» e {en} «disso», a forma de {tu} recupera o {-s}, para facilitar a ligação: {va!}, mas {vas-y!} «vai lá!».') },
  ],
  examples: [
    { text: 'prends ton lit, et marche', gloss: T('Toma o teu leito e anda.') },
    { text: 'Soyez patients dans l’affliction', gloss: T('Sede pacientes na aflição.') },
    { text: 'Ne me touche pas', gloss: T('Não me toques.') },
    { text: 'Mangeons et réjouissons-nous', gloss: T('Comamos e alegremo-nos.') },
  ],
  tables: [
    { caption: T('Imperativo'), head: [T('Verbo'), 'tu', 'nous', 'vous'], rows: [['parler', 'parle', 'parlons', 'parlez'], ['finir', 'finis', 'finissons', 'finissez'], ['venir', 'viens', 'venons', 'venez'], ['aller', 'va', 'allons', 'allez'], ['faire', 'fais', 'faisons', 'faites'], ['être', 'sois', 'soyons', 'soyez'], ['avoir', 'aie', 'ayons', 'ayez']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Fala!», para uma pessoa a quem se diz {tu}, é:'), options: [T('Parles!'), T('Parlez!'), T('Parle!')], answer: 2, explanation: T('Nos verbos em {-er}, a forma de {tu} perde o {-s} no imperativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «___ patients!» (être, para várias pessoas).'), answer: 'soyez', hint: T('É irregular; «nós» é {soyons}.'), explanation: T('{être} não usa {êtes} no imperativo, mas {soyez}.') },
    { kind: 'choose', prompt: T('«Não me sigas!» é:'), options: [T('Ne suis-moi pas!'), T('Ne suis pas me!'), T('Ne me suis pas!')], answer: 2, explanation: T('Na proibição, o pronome vem antes do verbo e fica {me}.') },
    { kind: 'match', prompt: T('Ligue a ordem ao sentido.'), pairs: [{ a: 'viens', b: T('vem') }, { a: 'va', b: T('vai') }, { a: 'dis', b: T('dize') }, { a: 'fais', b: T('faze') }], answer: [0, 1, 2, 3], explanation: T('São formas de {tu}, iguais às do presente, salvo {va}, que perde o {-s}.') },
  ],
};
