import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('El futuro'),
  subtitle: T('je parlerai, il viendra, nous serons'),
  section: T('Los verbos'),
  bibleRef: ['PSA.23.6', 'MAT.22.39', 'MAT.5.8', 'LUK.15.18'],
  body: C(`El futuro francés se forma como el nuestro: infinitivo más un final que viene del verbo «haber», en francés {avoir}.

## La forma

{parler} da {je parlerai}, {tu parleras}, {il parlera}, {nous parlerons}, {vous parlerez}, {ils parleront}. Los verbos en {-re} pierden la {-e}: {rendre}, {je rendrai}.

## Raíces irregulares

Los finales son los mismos, pero la raíz cambia: {être}, {je serai}; {avoir}, {j’aurai}; {aller}, {j’irai}; {faire}, {je ferai}; {venir}, {je viendrai}; {voir}, {je verrai}; {pouvoir}, {je pourrai}; {vouloir}, {je voudrai}; {savoir}, {je saurai}; {devoir}, {je devrai}.

## Dos futuros

{je vais parler} es más común en la conversación para algo próximo. {je parlerai} sirve para promesas y predicciones, y domina en la Biblia.

El futuro también da órdenes solemnes: {Tu aimeras ton prochain} «Amarás a tu prójimo».

## Después de quand

Si la frase habla del futuro, {quand} lleva futuro: {quand il viendra} «cuando venga». En español usamos el subjuntivo.`),
  vocab: [
    V('habiter', 'habiter', 'vivir, habitar'),
    V('prochain', 'prochain', 'prójimo; próximo'),
    V('promesse', 'promesse', 'promesa'),
    V('manquer', 'manquer', 'faltar'),
    V('suivre', 'suivre', 'seguir'),
    V('boire', 'boire', 'beber'),
    V('donner', 'donner', 'dar'),
    V('régner', 'régner', 'reinar'),
    V('règne', 'règne', 'reino, reinado'),
    V('fin', 'fin', 'fin'),
  ],
  rules: [
    { n: '1', text: T('Infinitivo + {-ai}, {-as}, {-a}, {-ons}, {-ez}, {-ont}.') },
    { n: '2', text: T('Irregulares: solo cambia la raíz, que termina en {r}.') },
    { n: '3', text: T('{quand} + futuro, cuando se habla de lo que vendrá.') },
  ],
  notes: [
    { label: T('si no lleva futuro'), text: T('Con {si} «si», la condición queda en presente: {si tu crois, tu verras} «si crees, verás». El futuro va solo en la otra parte.') },
  ],
  examples: [
    { text: 'j’habiterai dans la maison de l’Éternel', gloss: T('Habitaré en la casa del Eterno.') },
    { text: 'Tu aimeras ton prochain comme toi-même', gloss: T('Amarás a tu prójimo como a ti mismo.') },
    { text: 'Je me lèverai, j’irai vers mon père', gloss: T('Me levantaré, iré hacia mi padre.') },
    { text: 'ils verront Dieu', gloss: T('Ellos verán a Dios.') },
  ],
  tables: [
    { caption: T('Futuro'), head: [T('Persona'), 'parler', 'être', 'avoir', 'aller'], rows: [['je, j’', 'parlerai', 'serai', 'aurai', 'irai'], ['tu', 'parleras', 'seras', 'auras', 'iras'], ['il, elle', 'parlera', 'sera', 'aura', 'ira'], ['nous', 'parlerons', 'serons', 'aurons', 'irons'], ['vous', 'parlerez', 'serez', 'aurez', 'irez'], ['ils, elles', 'parleront', 'seront', 'auront', 'iront']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él vendrá» es:'), options: [T('il viendra'), T('il venira'), T('il vient')], answer: 0, explanation: T('La raíz del futuro de {venir} es {viendr-}. {il vient} es presente.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Ils ___ libres» (être, futuro).'), answer: 'seront', hint: T('La raíz es la misma de {je serai}.'), explanation: T('Raíz {ser-} más el final de «ellos», {-ont}.') },
    { kind: 'choose', prompt: T('«Cuando él venga, hablaré» es:'), options: [T('Quand il viendra, je parlerai'), T('Quand il venait, je parlerai'), T('Quand il viendra, je parlais')], answer: 0, explanation: T('Los dos hechos están en el futuro, y aquí {quand} pide el futuro.') },
    { kind: 'match', prompt: T('Une la forma con el infinitivo.'), pairs: [{ a: 'aurai', b: 'avoir' }, { a: 'irai', b: 'aller' }, { a: 'ferai', b: 'faire' }, { a: 'verrai', b: 'voir' }], answer: [0, 1, 2, 3], explanation: T('El final {-ai} es regular; lo que se aprende es la raíz.') },
  ],
};
