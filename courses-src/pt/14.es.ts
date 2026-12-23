import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('El plural'),
  subtitle: T('homens, luzes, irmãos, pães, corações'),
  section: T('El sustantivo'),
  bibleRef: ['MRK.6.38', 'REV.21.5', 'JHN.1.4', 'PSA.23.2'],
  body: C(`Tras vocal basta {-s}: {casa}, {casas}; {rei}, {reis} «reyes»; {réu}, {réus} «reos». El final {-ão} es un caso aparte. Lo demás depende de la consonante final.

## -r, -z y -s

Añaden {-es}: {pastor}, {pastores}; {luz}, {luzes} «luces», con z; {deus}, {deuses} «dioses». Cuando la fuerza no cae en la última sílaba, el nombre en {-s} no cambia: {o lápis}, {os lápis}.

## -m

Pasa a {-ns}: {homem}, {homens} «hombres»; {jovem}, {jovens} «jóvenes».

## -l

La {-l} pasa a {-is}: {sinal}, {sinais} «señales»; {fiel}, {fiéis} «fieles»; {sol}, {sóis} «soles». En {-il} hay dos caminos: {barril}, {barris}, con fuerza al final; {fácil}, {fáceis}, con fuerza antes.

## -ão

Hay tres plurales, y el español ayuda a elegir. {-ões} es el más común y suele responder a «-ones»: {coração}, {corações} «corazones»; {nação}, {nações} «naciones». {-ãos} suele responder a «-anos»: {mão}, {mãos} «manos»; {irmão}, {irmãos} «hermanos»; {cristão}, {cristãos}. {-ães} suele responder a «-anes»: {pão}, {pães} «panes»; {cão}, {cães} «canes»; {capitão}, {capitães}.`),
  vocab: [
    V('pães', 'pão', 'panes'),
    V('peixes', 'peixe', 'peces'),
    V('homens', 'homem', 'hombres'),
    V('sinal', 'sinal', 'señal'),
    V('fiéis', 'fiel', 'fieles'),
    V('nação', 'nação', 'nación'),
    V('irmãos', 'irmão', 'hermanos'),
    V('pastos', 'pasto', 'pastos'),
    V('rei', 'rei', 'rey'),
    V('palavras', 'palavra', 'palabras'),
  ],
  rules: [
    { n: '1', text: T('{-r}, {-z}: + {-es}. {-m}: {-ns}. {-l}: {-is}.') },
    { n: '2', text: T('{-ão} hace {-ões}, {-ãos} o {-ães}; {-ões} es el más común.') },
    { n: '3', text: T('El adjetivo sigue las mismas reglas: {fiel}, {fiéis}; {verde}, {verdes}.') },
  ],
  notes: [
    { label: T('Solo en plural'), text: T('{trevas} «tinieblas» y {núpcias} «nupcias» se usan en plural, y el verbo acompaña: {as trevas não a compreenderam}.') },
  ],
  examples: [
    { text: 'Cinco pães e dois peixes.', gloss: T('Cinco panes y dos peces.') },
    { text: 'estas palavras são verdadeiras e fiéis', gloss: T('Estas palabras son verdaderas y fieles.') },
    { text: 'Deitar-me faz em verdes pastos', gloss: T('Me hace descansar en verdes pastos.') },
  ],
  tables: [
    { caption: T('Del singular al plural'), head: [T('Final'), 'Singular', 'Plural'], rows: [['-r', 'pastor', 'pastores'], ['-z', 'cruz', 'cruzes'], ['-m', 'homem', 'homens'], ['-al', 'sinal', 'sinais'], ['-el', 'fiel', 'fiéis'], ['-ão', 'nação', 'nações'], ['-ão', 'mão', 'mãos'], ['-ão', 'pão', 'pães']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el plural de {luz}?'), options: [T('luces'), T('luzs'), T('luzes')], answer: 2, explanation: T('La {z} se queda y añade {-es}.') },
  exercises: [
    { kind: 'fill', prompt: T('Plural de {irmão}: «os ___».'), answer: 'irmãos', hint: T('Hace el mismo plural que {mão}.'), explanation: T('{irmão} y {mão} solo añaden {-s}.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('os homems fiéis'), T('os homens fiels'), T('os homens fiéis')], answer: 2, explanation: T('{-m} pasa a {-ns}, y {-el} pasa a {-éis}.') },
    { kind: 'match', prompt: T('Une el singular con el plural.'), pairs: [{ a: 'pão', b: 'pães' }, { a: 'coração', b: 'corações' }, { a: 'cristão', b: 'cristãos' }, { a: 'sinal', b: 'sinais' }], answer: [0, 1, 2, 3], explanation: T('Los tres nombres en {-ão} muestran los tres plurales posibles.') },
  ],
};
