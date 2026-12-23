import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('El plural de los nombres'),
  subtitle: T('les eaux, les cieux, les yeux'),
  section: T('El nombre'),
  bibleRef: ['GEN.1.1', 'PSA.23.2', 'PSA.121.1', 'JHN.10.27'],
  body: C(`El plural se marca en la escritura con {-s}, pero esa {-s} no se oye. Quien avisa al oído es el artículo.

## La regla general

{la montagne}, {les montagnes} «las montañas». {la main}, {les mains} «las manos».

## Sin cambio

Los nombres que ya terminan en {-s}, {-x} o {-z} quedan igual: {le fils}, {les fils}; {la voix} «la voz», {les voix}; {la brebis} «la oveja», {les brebis}; {le nez} «la nariz», {les nez}.

## Plural en -x

{-eau} y casi todos los nombres en {-eu} añaden {-x}: {les eaux}, {les troupeaux}, {le feu} «el fuego», {les feux}. Algunos en {-ou} también: {le genou} «la rodilla», {les genoux}. Los demás en {-ou} llevan {-s}: {les trous} «los agujeros».

## -al pasa a -aux

{le cheval} «el caballo», {les chevaux}; {le mal} «el mal», {les maux}. Hay pocas excepciones, como {les festivals}.

## Irregulares

{l’œil} «el ojo» hace {les yeux}. {le ciel} hace {les cieux} en la Biblia y en el lenguaje elevado.`),
  vocab: [
    V('montagne', 'montagne', 'montaña'),
    V('main', 'main', 'mano'),
    V('voix', 'voix', 'voz'),
    V('brebis', 'brebis', 'oveja'),
    V('feu', 'feu', 'fuego'),
    V('genou', 'genou', 'rodilla'),
    V('cheval', 'cheval', 'caballo'),
    V('mal', 'mal', 'mal'),
    V('yeux', 'œil', 'ojos'),
    V('cieux', 'ciel', 'cielos'),
    V('entendre', 'entendre', 'oír'),
  ],
  rules: [
    { n: '1', text: T('Plural general: {-s} escrita y muda.') },
    { n: '2', text: T('{-s}, {-x}, {-z} no cambian; {-eau} añade {-x}; {-al} pasa en general a {-aux}.') },
    { n: '3', text: T('{œil} hace {yeux}; {ciel} hace {cieux}.') },
  ],
  notes: [
    { label: T('Enlace en el plural'), text: T('Ante vocal, la {s} de {les} suena como la «z» francesa, con vibración, y se une a la palabra siguiente: {les yeux}, {les hommes}.') },
  ],
  examples: [
    { text: 'Dieu créa les cieux et la terre', gloss: T('Dios creó los cielos y la tierra.') },
    { text: 'Je lève mes yeux vers les montagnes', gloss: T('Levanto mis ojos hacia las montañas.') },
    { text: 'Il me dirige près des eaux paisibles', gloss: T('Él me guía junto a las aguas tranquilas.') },
    { text: 'Mes brebis entendent ma voix', gloss: T('Mis ovejas oyen mi voz.') },
  ],
  tables: [
    { caption: T('Singular y plural'), head: [T('Final'), 'Singular', 'Plural'], rows: [[T('regla general'), 'la main', 'les mains'], ['-s, -x, -z', 'la voix', 'les voix'], ['-eau', 'l’eau', 'les eaux'], ['-eu', 'le feu', 'les feux'], ['-al', 'le cheval', 'les chevaux'], [T('irregular'), 'l’œil', 'les yeux']] },
  ],
  exercise: { kind: 'choose', prompt: T('El plural de {le mal} es:'), options: [T('les mals'), T('les maux'), T('les males')], answer: 1, explanation: T('{mal} sigue la regla de {-al}: el plural es en {-aux}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «le cheval, les ___» («los caballos»).'), answer: 'chevaux', hint: T('La misma regla que {mal}.'), explanation: T('El final {-al} pasa a {-aux}.') },
    { kind: 'choose', prompt: T('¿Cuál de estos nombres no cambia en plural?'), options: [T('le feu'), T('la voix'), T('la main')], answer: 1, explanation: T('{voix} ya termina en {-x}. {feu} hace {feux} y {main} hace {mains}.') },
    { kind: 'match', prompt: T('Une el singular con el plural.'), pairs: [{ a: 'œil', b: 'yeux' }, { a: 'ciel', b: 'cieux' }, { a: 'eau', b: 'eaux' }, { a: 'genou', b: 'genoux' }], answer: [0, 1, 2, 3], explanation: T('{œil} y {ciel} cambian la palabra; {eau} y {genou} solo añaden {-x}.') },
  ],
};
