import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Special cases of agreement'),
  subtitle: T('havia trevas, faz dois anos, são três horas'),
  section: T('Inflection and agreement'),
  bibleRef: ['GEN.1.2', 'JHN.14.2', 'MRK.4.36'],
  body: C(`In some cases the verb does not follow the simple rule, because there is no subject or because it is hard to see.

## {haver} and {fazer}

In the sense of "there is", {haver} has no subject and stays singular: {havia muitos barcos} "there were many boats". {existir} "to exist" has a subject and agrees: {existiam muitos barcos}. {fazer}, for time gone by, also stays singular: {faz dois anos} "it has been two years".

## {ser} with clock times

It agrees with the number: {é uma hora} "it is one o'clock", {são três horas} "it is three o'clock".

## The pronoun {se}

With a direct transitive verb it forms a passive, and the verb agrees: {abriram-se as portas} "the doors were opened". With a verb that requires a preposition the subject is indefinite, and the verb stays singular: {precisa-se de obreiros} "workers are needed".

## The majority

{a maioria dos homens creu} "most men believed" agrees with {maioria}; {a maioria dos homens creram} agrees with {homens}. Both are accepted.

## With the noun

{é proibida a entrada} "entry is forbidden", with an article, agrees. {é proibido entrada}, without one, does not change.`),
  vocab: [
    V('existir', 'existir', 'to exist'),
    V('impessoal', 'impessoal', 'impersonal'),
    V('maioria', 'maioria', 'majority'),
    V('barco', 'barco', 'boat'),
    V('obreiros', 'obreiro', 'workers'),
    V('abismo', 'abismo', 'abyss, the deep'),
    V('moradas', 'morada', 'dwellings'),
    V('porta', 'porta', 'door'),
  ],
  rules: [
    { n: '1', text: T('{haver} meaning "there is": third person singular.') },
    { n: '2', text: T('{se} with a direct transitive verb: the verb agrees with the passive subject.') },
    { n: '3', text: T('{se} with a verb that takes a preposition: singular verb.') },
  ],
  notes: [
    { label: T('The auxiliary is singular too'), text: T('In a verb phrase with existential {haver}, the auxiliary does not become plural: {deve haver muitas moradas} "there must be many dwellings", {pode haver dúvidas} "there may be doubts". With {existir} it does: {devem existir muitas moradas}.') },
  ],
  examples: [
    { text: 'havia trevas sobre a face do abismo', gloss: T('There was darkness over the face of the deep. "Trevas" is the direct object of "havia", not its subject.') },
    { text: 'Na casa de meu Pai há muitas moradas', gloss: T('In my Father\'s house there are many dwellings. Plural noun, singular "há".') },
    { text: 'havia também com ele outros barquinhos', gloss: T('There were also other little boats with him. "Outros barquinhos" is plural, and "havia" stays singular.') },
  ],
  tables: [
    { caption: T('Singular or plural?'), head: [T('Example'), T('Why')], rows: [['Havia dois reis.', T('impersonal haver')], ['Existiam dois reis.', T('subject: dois reis')], ['Faz dez anos.', T('time gone by, no subject')], ['São dez horas.', T('ser agrees with the time')], ['Abriram-se as portas.', T('subject: as portas')], ['Precisa-se de obreiros.', T('indefinite subject')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: "___ dois reis naquela terra" ("There were two kings in that land").'), options: [T('Havia'), T('Haviam'), T('Existia')], answer: 0, explanation: T('{haver} meaning "there is" stays singular. {existir} would need the plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete with {fazer} in the present: "___ dez anos que ele voltou" ("It has been ten years since he came back").'), answer: 'Faz', hint: T('The verb has no subject.'), explanation: T('For time gone by, {fazer} is impersonal and stays singular.') },
    { kind: 'choose', prompt: T('Which follows written usage?'), options: [T('Abriram-se as portas.'), T('Abriu-se as portas.'), T('Se abriram as portas.')], answer: 0, explanation: T('{as portas} is the subject of the passive with {se}, and the pronoun does not open the sentence.') },
    { kind: 'match', prompt: T('Match the sentence with the reason for its agreement.'), pairs: [{ a: 'Havia muitos discípulos.', b: T('verb with no subject, singular') }, { a: 'Existiam muitos discípulos.', b: T('verb agreeing with the subject after it') }, { a: 'Precisa-se de obreiros.', b: T('indefinite subject with "se"') }, { a: 'São três horas.', b: T('verb agreeing with the time') }], answer: [0, 1, 2, 3], explanation: T('{haver} and {existir} have the same meaning but different constructions.') },
  ],
};
