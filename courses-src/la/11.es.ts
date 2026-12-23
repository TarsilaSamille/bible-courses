import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Verbos deponentes y el subjuntivo presente'),
  subtitle: T('loquor, sequor, morior; fiat, sit'),
  section: T('Los tiempos del verbo y los modos'),
  bibleRef: ['JHN.7.46', 'GEN.1.3', 'PSA.137.1'],
  body: C(`Algunos verbos tienen forma pasiva y sentido activo. Son los deponentes: {loquor} no es «soy hablado», sino «hablo».

## Los finales

Son los de la voz pasiva: {-r}, {-ris}, {-tur}, {-mur}, {-mini}, {-ntur}. Así: {loquor}, {loqueris}, {loquitur}, {loquimur}, {loquimini}, {loquuntur}.

## El perfecto

Se forma con un participio y {sum}: {locutus sum} «hablé». El participio concuerda con el sujeto: {Petrus locutus est}, {Maria locuta est}.

## Los más comunes

{sequor} «sigo», {morior} «muero», {nascor} «nazco», {miror} «admiro», {confiteor} «confieso, alabo». Hay deponentes en las cuatro conjugaciones.

## El subjuntivo presente

El subjuntivo expresa deseo, orden o finalidad. En el presente cambia la vocal: {amat} «ama», {amet} «ame»; en las otras conjugaciones entra {a}: {habeat} «tenga», {mittat} «envíe», {audiat} «oiga». El verbo {sum} hace {sit} «sea». De {fio} «hacerse, ser hecho» viene {fiat} «haya, hágase».`),
  vocab: [
    V('loquor', 'loquor', 'hablar (inf. loqui)'),
    V('sequor', 'sequor', 'seguir (inf. sequi)'),
    V('morior', 'morior', 'morir (inf. mori)'),
    V('nascor', 'nascor', 'nacer (inf. nasci)'),
    V('miror', 'miror', 'admirarse (inf. mirari)'),
    V('confiteor', 'confiteor', 'confesar, alabar (inf. confiteri)'),
    V('fio', 'fio', 'hacerse, ser hecho (inf. fieri)'),
    V('numquam', 'numquam', 'nunca'),
    V('sic', 'sic', 'así'),
    V('cor', 'cor', 'corazón (n., gen. cordis)'),
  ],
  rules: [
    { n: '1', text: T('Deponente: forma pasiva, sentido activo.') },
    { n: '2', text: T('Perfecto del deponente: participio + {sum}, con concordancia.') },
    { n: '3', text: T('Subjuntivo presente: {e} en la 1.ª conjugación, {a} en las demás.') },
  ],
  notes: [
    { label: T('Dos formas iguales'), text: T('{mittam} y {audiam} pueden ser futuro («enviaré») o subjuntivo («envíe»). Esto solo pasa con «yo»; en las demás personas el futuro tiene {e}: {mittet}, frente a {mittat}.') },
  ],
  examples: [
    { text: 'Numquam sic locutus est homo', gloss: T('Nunca habló así un hombre.') },
    { text: 'Fiat lux. Et facta est lux.', gloss: T('Haya luz. Y hubo luz.') },
    { text: 'Confitebor tibi, Domine, in toto corde meo', gloss: T('Te alabaré, Señor, con todo mi corazón.') },
  ],
  tables: [
    { caption: T('Deponentes comunes'), head: [T('Presente'), T('Infinitivo'), T('Perfecto'), T('Sentido')], rows: [['loquor', 'loqui', 'locutus sum', T('hablar')], ['sequor', 'sequi', 'secutus sum', T('seguir')], ['morior', 'mori', 'mortuus sum', T('morir')], ['nascor', 'nasci', 'natus sum', T('nacer')], ['miror', 'mirari', 'miratus sum', T('admirarse')], ['confiteor', 'confiteri', 'confessus sum', T('confesar')]] },
    { caption: T('El subjuntivo presente'), head: [T('Persona'), 'amo', 'habeo', 'mitto', 'audio', 'sum'], rows: [[T('yo'), 'amem', 'habeam', 'mittam', 'audiam', 'sim'], [T('tú'), 'ames', 'habeas', 'mittas', 'audias', 'sis'], [T('él, ella'), 'amet', 'habeat', 'mittat', 'audiat', 'sit'], [T('nosotros'), 'amemus', 'habeamus', 'mittamus', 'audiamus', 'simus'], [T('vosotros'), 'ametis', 'habeatis', 'mittatis', 'audiatis', 'sitis'], [T('ellos, ellas'), 'ament', 'habeant', 'mittant', 'audiant', 'sint']] },
  ],
  exercise: { kind: 'choose', prompt: T('{loquitur} es:'), options: [T('él es hablado'), T('él habló'), T('él habla')], answer: 2, explanation: T('{loquor} es deponente: el final {-tur} es pasivo, pero el sentido es activo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Maria ___ est» («María habló»; usa {loquor}).'), answer: 'locuta', hint: T('Participio en femenino, porque el sujeto es una mujer.'), explanation: T('El participio del deponente concuerda con el sujeto.') },
    { kind: 'choose', prompt: T('{Pax sit in terra} es:'), options: [T('hay paz en la tierra'), T('había paz en la tierra'), T('que haya paz en la tierra')], answer: 2, explanation: T('{sit} es subjuntivo de {sum} y expresa deseo. «Hay» sería {est}.') },
    { kind: 'match', prompt: T('Une el deponente con su sentido.'), pairs: [{ a: 'sequor', b: T('sigo') }, { a: 'morior', b: T('muero') }, { a: 'nascor', b: T('nazco') }, { a: 'confiteor', b: T('confieso') }], answer: [0, 1, 2, 3], explanation: T('Todos terminan en {-r}, y el sentido es activo.') },
  ],
};
