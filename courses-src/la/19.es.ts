import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Gerundio y gerundivo'),
  subtitle: T('amandi, ad audiendum; amandus est'),
  section: T('Participios, gerundio y condición'),
  bibleRef: ['JAS.1.19', 'GEN.2.10', 'LUK.15.13'],
  body: C(`El infinitivo sirve de sujeto, {audire bonum est} «oír es bueno», y de objeto directo, {audire volo} «quiero oír». En los demás casos, y después de {ad}, el latín usa el gerundio, que es el nombre del verbo.

## El gerundio

Tiene {-nd-} y los finales de {verbum} en singular. Genitivo: {tempus audiendi} «tiempo de oír». Acusativo con {ad}, para finalidad: {ad audiendum} «para oír». Ablativo, para el modo o el medio: {audiendo} «oyendo, al oír».

## El gerundivo

Es un adjetivo: {amandus}, {amanda}, {amandum}. Con {sum} indica deber: {Deus amandus est} «Dios debe ser amado». Quien tiene el deber va en dativo: {verbum mihi audiendum est} «yo debo oír la palabra».

## Los dos se tocan

Con objeto, el latín suele preferir el gerundivo, que concuerda con el nombre: {ad verbum audiendum} «para oír la palabra».

## Un falso amigo

El gerundio latino no es el nuestro en todo. «Estoy oyendo» es solo {audio}. Para «oyendo, vino» se usa en general el participio: {audiens venit}.`),
  vocab: [
    V('tempus', 'tempus', 'tiempo (n., gen. temporis)'),
    V('velox', 'velox', 'veloz, pronto (gen. velocis)'),
    V('tardus', 'tardus', 'lento, tardo'),
    V('ira', 'ira', 'ira (f.)'),
    V('irrigo', 'irrigo', 'regar (inf. irrigare)'),
    V('paradisus', 'paradisus', 'jardín, paraíso (m.)'),
    V('vivo', 'vivo', 'vivir (inf. vivere)'),
    V('dissipo', 'dissipo', 'disipar, derrochar'),
    V('pario', 'pario', 'dar a luz (inf. parere)'),
    V('docendo', 'doceo', 'enseñando'),
  ],
  rules: [
    { n: '1', text: T('Gerundio: {-ndi}, {-ndo}, {ad} {-ndum}, {-ndo}.') },
    { n: '2', text: T('Gerundivo + {sum}: «debe ser».') },
    { n: '3', text: T('{ad} + gerundio o gerundivo: finalidad.') },
  ],
  notes: [
    { label: T('Las vocales antes de -nd-'), text: T('{amandi}, {habendi}, {mittendi}, {audiendi}. La primera conjugación tiene {a}, la segunda y la tercera {e}, y la cuarta {ie}. Los verbos como {facio} también tienen {ie}: {faciendi}.') },
  ],
  examples: [
    { text: 'velox ad audiendum: tardus autem ad loquendum', gloss: T('Pronto para oír, pero lento para hablar.') },
    { text: 'ad irrigandum paradisum', gloss: T('Para regar el jardín.') },
    { text: 'et ibi dissipavit substantiam suam vivendo luxuriose', gloss: T('Y allí disipó sus bienes viviendo disolutamente.') },
  ],
  tables: [
    { caption: T('El gerundio'), head: [T('Caso'), 'amare', 'habere', 'mittere', 'audire', T('Sentido de audire')], rows: [[T('Genitivo'), 'amandi', 'habendi', 'mittendi', 'audiendi', T('de oír')], [T('Dativo'), 'amando', 'habendo', 'mittendo', 'audiendo', T('a oír')], [T('ad + acusativo'), 'ad amandum', 'ad habendum', 'ad mittendum', 'ad audiendum', T('para oír')], [T('Ablativo'), 'amando', 'habendo', 'mittendo', 'audiendo', T('oyendo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{Deus laudandus est} es:'), options: [T('Dios fue alabado'), T('Dios debe ser alabado'), T('Dios está alabando')], answer: 1, explanation: T('El gerundivo con {est} indica deber. «Fue alabado» es {laudatus est}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «tempus ___» («tiempo de amar»; usa {amo}).'), answer: 'amandi', hint: T('Gerundio en genitivo.'), explanation: T('«De» después de un nombre es genitivo, y el gerundio lo hace en {-ndi}.') },
    { kind: 'choose', prompt: T('«Para oír la palabra» es:'), options: [T('ad verbum audiendi'), T('ad verbum audiendum'), T('ad verbo audiendo')], answer: 1, explanation: T('{ad} pide acusativo, y el gerundivo concuerda con {verbum}.') },
    { kind: 'match', prompt: T('Une el latín con su sentido.'), pairs: [{ a: 'mittendi', b: T('de enviar') }, { a: 'ad mittendum', b: T('para enviar') }, { a: 'mittendus est', b: T('debe ser enviado') }, { a: 'missus est', b: T('fue enviado') }], answer: [0, 1, 2, 3], explanation: T('{-nd-} con {est} es deber. El participio perfecto con {est} es pasado.') },
  ],
};
