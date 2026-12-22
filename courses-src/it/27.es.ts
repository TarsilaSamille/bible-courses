import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Gerundio y participio'),
  subtitle: T('parlando, avendo detto, detto questo'),
  section: T('Números, conjunciones y gerundio'),
  bibleRef: ['LUK.15.13', 'MRK.4.36', 'MRK.4.39'],
  body: C(`Son formas sin persona. Acortan la frase y aparecen mucho en la narración bíblica.

## El gerundio

{-are} da {-ando}: {parlando}. {-ere} e {-ire} dan {-endo}: {leggendo}, {dormendo}. Irregulares: {facendo}, {dicendo}, {bevendo}. Dice cómo, cuándo o por qué: {vivendo dissolutamente}.

## El gerundio compuesto

{avendo detto} «habiendo dicho», {essendo venuto} «habiendo venido»: la acción que va antes.

## stare + gerundio

{sto leggendo} «estoy leyendo»: ahora mismo. Los pronombres pueden ir antes, {lo sto leggendo}, o al final, {sto leggendolo}.

## El participio absoluto

El participio solo resume una acción acabada: {detto questo} «dicho esto», {congedata la folla} «despedida la multitud». Concuerda con el nombre: {folla} es femenino, {congedata}.

## El pronombre al final

{svegliatosi} «habiéndose despertado» = {svegliato} + {si}.`),
  vocab: [
    V('vivendo', 'vivere', 'viviendo'),
    V('dicendo', 'dire', 'diciendo'),
    V('folla', 'folla', 'multitud'),
    V('congedare', 'congedare', 'despedir'),
    V('svegliare', 'svegliare', 'despertar'),
    V('sgridare', 'sgridare', 'reprender'),
    V('vento', 'vento', 'viento'),
    V('mare', 'mare', 'mar'),
    V('lontano', 'lontano', 'lejano'),
  ],
  rules: [
    { n: '1', text: T('{-are} → {-ando}; {-ere}, {-ire} → {-endo}.') },
    { n: '2', text: T('El sujeto del gerundio es, en general, el de la frase principal.') },
    { n: '3', text: T('El participio absoluto concuerda con su nombre.') },
  ],
  notes: [
    { label: T('El gerundio no es un nombre'), text: T('«Leer es bueno» es {leggere è bello}, con infinitivo.') },
  ],
  examples: [
    { text: 'vi sperperò i suoi beni, vivendo dissolutamente', gloss: T('Allí malgastó sus bienes, viviendo perdidamente.') },
    { text: 'I discepoli, congedata la folla, lo presero', gloss: T('Los discípulos, despedida la multitud, lo tomaron.') },
    { text: 'Egli, svegliatosi, sgridò il vento', gloss: T('Él, habiéndose despertado, reprendió al viento.') },
  ],
  tables: [
    { caption: T('Formas sin persona'), head: [T('Forma'), T('Ejemplo'), T('Sentido')], rows: [[T('gerundio'), 'dicendo', T('diciendo')], [T('gerundio compuesto'), 'avendo detto', T('habiendo dicho')], [T('participio absoluto'), 'detto questo', T('dicho esto')]] },
  ],
  exercise: { kind: 'choose', prompt: T('El gerundio de {dire} es:'), options: [T('dicendo'), T('direndo'), T('dicando')], answer: 0, explanation: T('{dire} usa la raíz antigua {dic-}, como en {dicevo}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Sto ___ la Bibbia» (leggere).'), answer: 'leggendo', hint: T('«Leyendo».'), explanation: T('{stare} + gerundio muestra lo que ocurre ahora.') },
    { kind: 'choose', prompt: T('¿Por qué {congedata} termina en {-a}?'), options: [T('concuerda con {folla}'), T('concuerda con {discepoli}'), T('es un presente')], answer: 0, explanation: T('El participio absoluto sigue al nombre que lo acompaña.') },
    { kind: 'match', prompt: T('Une el infinitivo con el gerundio.'), pairs: [{ a: 'fare', b: 'facendo' }, { a: 'bere', b: 'bevendo' }, { a: 'andare', b: 'andando' }, { a: 'venire', b: 'venendo' }], answer: [0, 1, 2, 3], explanation: T('{fare} y {bere} guardan la raíz latina.') },
  ],
};
