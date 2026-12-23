import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Nombres de personas y el «de»'),
  subtitle: T('le roi, la reine; le Fils de Dieu'),
  section: T('El nombre'),
  bibleRef: ['LUK.1.38', 'JHN.4.18', 'JHN.20.17'],
  body: C(`Cuando el nombre habla de gente, el género sigue casi siempre el sexo de la persona.

## Pares diferentes

{le père} y {la mère} «madre», {le frère} y {la sœur}, {le fils} y {la fille} «hija», {le roi} y {la reine} «reina». {femme} es «mujer» y también «esposa»; {mari} es «marido».

## Pares con la misma raíz

Muchas veces basta añadir {-e}: {ami}, {amie}. Otros cambian el final:

{-er} da {-ère}: {berger}, {bergère} «pastora de ovejas». {-eur} da muchas veces {-euse}: {danseur}, {danseuse}. {-teur} da muchas veces {-trice}: {créateur}, {créatrice}. {serviteur} «siervo» tiene su propio par, {servante}.

## Una sola forma

En {disciple} «discípulo» y {enfant}, el artículo decide: {le disciple}, {la disciple}.

## De quién es

Para decir a quién pertenece algo se usa {de}: {le Fils de Dieu} «el Hijo de Dios», {la maison du roi} «la casa del rey». Recuerda: {de} + {le} da {du}.`),
  vocab: [
    V('mère', 'mère', 'madre'),
    V('fille', 'fille', 'hija, niña'),
    V('reine', 'reine', 'reina'),
    V('mari', 'mari', 'marido'),
    V('berger', 'berger', 'pastor de ovejas'),
    V('serviteur', 'serviteur', 'siervo'),
    V('servante', 'servante', 'sierva'),
    V('disciple', 'disciple', 'discípulo'),
    V('maison', 'maison', 'casa'),
    V('Dieu', 'Dieu', 'Dios'),
    V('Seigneur', 'seigneur', 'Señor'),
  ],
  rules: [
    { n: '1', text: T('Femenino más común: masculino + {-e}.') },
    { n: '2', text: T('{-er} da {-ère}; {-eur} da muchas veces {-euse}; {-teur} da muchas veces {-trice}.') },
    { n: '3', text: T('Posesión: cosa + {de} + dueño.') },
  ],
  notes: [
    { label: T('El sonido de femme'), text: T('{femme} se lee «fam»: la primera {e} suena «a». {fille} se lee «fiy», sin sonido de {l}.') },
  ],
  examples: [
    { text: 'Je suis la servante du Seigneur', gloss: T('Yo soy la sierva del Señor.') },
    { text: 'je monte vers mon Père et votre Père', gloss: T('Subo a mi Padre y a vuestro Padre.') },
    { text: 'La reine est la mère du roi.', gloss: T('La reina es la madre del rey.') },
  ],
  tables: [
    { caption: T('Pares de personas'), head: [T('Masculino'), T('Femenino'), T('Sentido')], rows: [['ami', 'amie', T('amigo, amiga')], ['berger', 'bergère', T('pastor, pastora')], ['danseur', 'danseuse', T('bailarín, bailarina')], ['créateur', 'créatrice', T('creador, creadora')], ['serviteur', 'servante', T('siervo, sierva')]] },
  ],
  exercise: { kind: 'choose', prompt: T('El femenino de {berger} es:'), options: [T('bergeuse'), T('bergertrice'), T('bergère')], answer: 2, explanation: T('Los nombres en {-er} hacen el femenino en {-ère}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «le roi et la ___» («el rey y la reina»).'), answer: 'reine', hint: T('El par tiene una forma propia.'), explanation: T('{roi} y {reine} no se forman uno del otro por la regla de la {-e}.') },
    { kind: 'choose', prompt: T('«La casa del rey» es:'), options: [T('la maison de le roi'), T('la maison de la roi'), T('la maison du roi')], answer: 2, explanation: T('{roi} es masculino, y {de} + {le} da {du}.') },
    { kind: 'match', prompt: T('Une el masculino con el femenino.'), pairs: [{ a: 'père', b: 'mère' }, { a: 'frère', b: 'sœur' }, { a: 'fils', b: 'fille' }, { a: 'serviteur', b: 'servante' }], answer: [0, 1, 2, 3], explanation: T('Son pares de la familia y de la casa, y cada uno se aprende junto.') },
  ],
};
