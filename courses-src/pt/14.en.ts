import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('The plural'),
  subtitle: T('homens, luzes, irmãos, pães, corações'),
  section: T('The noun'),
  bibleRef: ['MRK.6.38', 'REV.21.5', 'JHN.1.4', 'PSA.23.2'],
  body: C(`After a vowel, {-s} is enough: {casa}, {casas}; {rei}, {reis} "kings"; {réu}, {réus} "accused". The ending {-ão} is a case apart. The rest depends on the final consonant.

## -r, -z and -s

They add {-es}: {pastor}, {pastores} "shepherds"; {luz}, {luzes} "lights"; {deus}, {deuses} "gods". When the stress is not on the last syllable, a noun in {-s} does not change: {o lápis}, {os lápis} "pencil, pencils".

## -m

It becomes {-ns}: {homem}, {homens} "men"; {jovem}, {jovens} "young people".

## -l

{-l} becomes {-is}: {sinal}, {sinais} "signs"; {fiel}, {fiéis} "faithful"; {sol}, {sóis} "suns". For {-il} there are two paths: {barril}, {barris} "barrels", stressed at the end; {fácil}, {fáceis} "easy", stressed earlier.

## -ão

There are three plurals. {-ões} is the most common: {coração}, {corações} "hearts"; {nação}, {nações} "nations". {-ãos} appears in {mão}, {mãos} "hands"; {irmão}, {irmãos} "brothers"; {cristão}, {cristãos} "Christians". {-ães} appears in {pão}, {pães} "loaves"; {cão}, {cães} "dogs"; {capitão}, {capitães} "captains". The difference comes from Latin and is learned word by word.`),
  vocab: [
    V('pães', 'pão', 'loaves'),
    V('peixes', 'peixe', 'fish (plural)'),
    V('homens', 'homem', 'men'),
    V('sinal', 'sinal', 'sign'),
    V('fiéis', 'fiel', 'faithful (plural)'),
    V('nação', 'nação', 'nation'),
    V('irmãos', 'irmão', 'brothers'),
    V('pastos', 'pasto', 'pastures'),
    V('rei', 'rei', 'king'),
    V('palavras', 'palavra', 'words'),
  ],
  rules: [
    { n: '1', text: T('{-r}, {-z}: + {-es}. {-m}: {-ns}. {-l}: {-is}.') },
    { n: '2', text: T('{-ão} makes {-ões}, {-ãos} or {-ães}; {-ões} is the most common.') },
    { n: '3', text: T('The adjective follows the same rules: {fiel}, {fiéis}; {verde}, {verdes}.') },
  ],
  notes: [
    { label: T('Only in the plural'), text: T('{trevas} "darkness" and {núpcias} "wedding" are used in the plural, and the verb follows: {as trevas não a compreenderam}.') },
  ],
  examples: [
    { text: 'Cinco pães e dois peixes.', gloss: T('Five loaves and two fish.') },
    { text: 'estas palavras são verdadeiras e fiéis', gloss: T('These words are true and faithful.') },
    { text: 'Deitar-me faz em verdes pastos', gloss: T('He makes me lie down in green pastures.') },
  ],
  tables: [
    { caption: T('From singular to plural'), head: [T('Ending'), 'Singular', 'Plural'], rows: [['-r', 'pastor', 'pastores'], ['-z', 'cruz', 'cruzes'], ['-m', 'homem', 'homens'], ['-al', 'sinal', 'sinais'], ['-el', 'fiel', 'fiéis'], ['-ão', 'nação', 'nações'], ['-ão', 'mão', 'mãos'], ['-ão', 'pão', 'pães']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the plural of {luz}?'), options: [T('luces'), T('luzs'), T('luzes')], answer: 2, explanation: T('The {z} stays and adds {-es}.') },
  exercises: [
    { kind: 'fill', prompt: T('Plural of {irmão}: "os ___".'), answer: 'irmãos', hint: T('It makes the same plural as {mão}.'), explanation: T('{irmão} and {mão} just add {-s}.') },
    { kind: 'choose', prompt: T('Which phrase is right?'), options: [T('os homems fiéis'), T('os homens fiels'), T('os homens fiéis')], answer: 2, explanation: T('{-m} becomes {-ns}, and {-el} becomes {-éis}.') },
    { kind: 'match', prompt: T('Match the singular with the plural.'), pairs: [{ a: 'pão', b: 'pães' }, { a: 'coração', b: 'corações' }, { a: 'cristão', b: 'cristãos' }, { a: 'sinal', b: 'sinais' }], answer: [0, 1, 2, 3], explanation: T('The three nouns in {-ão} show the three possible plurals.') },
  ],
};
