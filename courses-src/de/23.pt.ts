import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Os verbos fortes'),
  subtitle: T('geben, gab, gegeben'),
  section: T('Os verbos'),
  bibleRef: ['GEN.1.1', 'JHN.1.14', 'JHN.3.16'],
  body: C(`Todo verbo alemão tem três formas de base: o infinitivo, o passado e o particípio. Com elas se monta o resto.

## Verbos fracos: regulares

Põe-se {-te} no passado e {ge- … -t} no particípio: {sagen}, {sagte}, {gesagt} «dizer, disse, dito».

## Verbos fortes: a vogal muda

O passado não tem terminação com {ich} e {er}, e o particípio termina em {-en}: {geben}, {gab}, {gegeben} «dar, deu, dado». É como «fazer, fez, feito»: a mudança está dentro da palavra.

## Famílias

Muitos verbos fortes mudam em grupo. {i}, {a}, {u}: {finden}, {fand}, {gefunden}; {trinken}, {trank}, {getrunken}. {ei}, {ie}, {ie}: {bleiben} «ficar», {blieb}, {geblieben}; {schreiben} «escrever», {schrieb}, {geschrieben}. {e}, {a}, {o}: {sprechen}, {sprach}, {gesprochen}.

## Mistos

Alguns mudam a vogal e levam {-te}: {bringen} «trazer», {brachte}, {gebracht}; {kennen}, {kannte}, {gekannt}; {wissen}, {wusste}, {gewusst}.

Aprenda as três formas em voz alta, como uma só frase.`),
  vocab: [
    V('bleiben', 'bleiben', 'ficar, permanecer'),
    V('schreiben', 'schreiben', 'escrever'),
    V('bringen', 'bringen', 'trazer'),
    V('denken', 'denken', 'pensar'),
    V('nehmen', 'nehmen', 'tomar, pegar'),
    V('rufen', 'rufen', 'chamar'),
    V('werfen', 'werfen', 'lançar'),
    V('die Herrlichkeit', 'Herrlichkeit', 'glória'),
    V('eingeboren', 'eingeboren', 'unigênito'),
  ],
  rules: [
    { n: '1', text: T('Fraco: {-te} e {ge- … -t}: {sagte}, {gesagt}.') },
    { n: '2', text: T('Forte: a vogal muda no passado, e o particípio termina em {-en}: {gab}, {gegeben}.') },
    { n: '3', text: T('Misto: vogal nova e {-te}: {brachte}, {gebracht}.') },
  ],
  notes: [
    { label: T('Dois verbos schaffen'), text: T('{schaffen}, {schuf}, {geschaffen} é «criar». O mesmo infinitivo com formas fracas, {schaffte}, {geschafft}, é «conseguir». As formas do passado separam os dois.') },
  ],
  examples: [
    { text: 'Am Anfang schuf Gott Himmel und Erde.', gloss: T('No princípio Deus criou céu e terra.') },
    { text: 'und wir sahen seine Herrlichkeit', gloss: T('E vimos a sua glória.') },
    { text: 'daß er seinen eingeborenen Sohn gab', gloss: T('Que ele deu o seu Filho unigênito.') },
    { text: 'Er schrieb ein Buch.', gloss: T('Ele escreveu um livro.') },
  ],
  tables: [
    { caption: T('As três formas'), head: [T('Infinitivo'), T('Passado'), T('Particípio'), T('Sentido')], rows: [['geben', 'gab', 'gegeben', T('dar')], ['sehen', 'sah', 'gesehen', T('ver')], ['nehmen', 'nahm', 'genommen', T('tomar')], ['sprechen', 'sprach', 'gesprochen', T('falar')], ['finden', 'fand', 'gefunden', T('achar')], ['bleiben', 'blieb', 'geblieben', T('ficar')], ['kommen', 'kam', 'gekommen', T('vir')], ['gehen', 'ging', 'gegangen', T('ir')], ['stehen', 'stand', 'gestanden', T('estar de pé')], ['tun', 'tat', 'getan', T('fazer')], ['bringen', 'brachte', 'gebracht', T('trazer')], ['denken', 'dachte', 'gedacht', T('pensar')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o passado de {geben} com {er}?'), options: [T('er gebte'), T('er gabt'), T('er gab')], answer: 2, explanation: T('{geben} é forte: muda a vogal e fica sem terminação com {er}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o particípio de {finden}: {finden}, {fand}, ___.'), answer: 'gefunden', hint: T('Segue a família de {trinken}, {trank}, {getrunken}.'), explanation: T('Na família {i}, {a}, {u}, o particípio tem {u} e termina em {-en}.') },
    { kind: 'choose', prompt: T('Qual destes verbos é fraco?'), options: [T('sprechen'), T('bleiben'), T('sagen')], answer: 2, explanation: T('{sagte}, {gesagt} não mudam a vogal. Os outros dão {sprach} e {blieb}.') },
    { kind: 'match', prompt: T('Ligue o infinitivo ao passado.'), pairs: [{ a: 'trinken', b: 'trank' }, { a: 'kommen', b: 'kam' }, { a: 'gehen', b: 'ging' }, { a: 'bringen', b: 'brachte' }], answer: [0, 1, 2, 3], explanation: T('{brachte} tem vogal nova e também {-te}: é um verbo misto.') },
  ],
};
