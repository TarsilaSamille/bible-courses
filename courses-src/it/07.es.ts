import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('El congiuntivo y los pronombres'),
  subtitle: T('spero che venga; Dio ti ama'),
  section: T('El pasado y la lectura'),
  bibleRef: ['JHN.3.16', 'JHN.14.27'],
  body: C(`El {congiuntivo} es nuestro subjuntivo: aparece tras deseo, duda, opinión y finalidad.

## El presente

{-are} da {-i}: {che io parli}. {-ere} e {-ire} dan {-a}: {che io creda}, {che io dorma}, {che io finisca}. Las tres personas del singular son iguales, y por eso el pronombre suele aparecer. «Nosotros» es {-iamo} y «vosotros» es {-iate}.

## Los irregulares

{sia} «sea», {abbia} «tenga», {faccia} «haga», {venga} «venga», {vada} «vaya», {possa} «pueda».

## Cuándo usarlo

Después de {spero che} «espero que», {credo che} «creo que», {voglio che} «quiero que», {affinché} «para que». En italiano hasta «creo que» pide subjuntivo: {credo che sia vero}. Pero {so che} «sé que» queda en indicativo, porque es certeza.

## Pronombres de objeto

{mi}, {ti}, {lo}, {la}, {ci}, {vi}, {li}, {le} van antes del verbo conjugado: {Dio ti ama} «Dios te ama», {lo vedo} «lo veo».`),
  vocab: [
    V('sperare', 'sperare', 'esperar (tener esperanza)'),
    V('affinché', 'affinché', 'para que'),
    V('sia', 'essere', 'sea'),
    V('abbia', 'avere', 'tenga'),
    V('venga', 'venire', 'venga'),
    V('chiunque', 'chiunque', 'quienquiera que'),
    V('perire', 'perire', 'perecer'),
    V('eterno', 'eterno', 'eterno'),
    V('vedere', 'vedere', 'ver'),
    V('cuore', 'cuore', 'corazón'),
  ],
  rules: [
    { n: '1', text: T('Deseo, opinión y finalidad + {che} = {congiuntivo}.') },
    { n: '2', text: T('Certeza ({so che}) = indicativo.') },
    { n: '3', text: T('Pronombre de objeto antes del verbo conjugado.') },
  ],
  notes: [
    { label: T('Mismo sujeto'), text: T('Si quien quiere y quien hace es la misma persona, se usa el infinitivo: {voglio venire} «quiero venir». Con otra persona: {voglio che tu venga}.') },
  ],
  examples: [
    { text: 'affinché chiunque crede in lui non perisca, ma abbia vita eterna', gloss: T('Para que todo el que cree en él no perezca, sino que tenga vida eterna.') },
    { text: 'Il vostro cuore non sia turbato', gloss: T('No se turbe vuestro corazón.') },
    { text: 'Spero che tu venga domani.', gloss: T('Espero que vengas mañana.') },
  ],
  tables: [
    { caption: T('Congiuntivo presente'), head: [T('Persona'), 'parlare', 'credere', 'finire', 'essere', 'avere'], rows: [['che io, tu, lui', 'parli', 'creda', 'finisca', 'sia', 'abbia'], ['che noi', 'parliamo', 'crediamo', 'finiamo', 'siamo', 'abbiamo'], ['che voi', 'parliate', 'crediate', 'finiate', 'siate', 'abbiate'], ['che loro', 'parlino', 'credano', 'finiscano', 'siano', 'abbiano']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Spero che Dio è con te'), T('Spero che Dio sia con te'), T('Spero che Dio essere con te')], answer: 1, explanation: T('{sperare che} pide {congiuntivo}. Con {so che} sería {è}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Dio ___ ama» («Dios nos ama»).'), answer: 'ci', hint: T('«Nos».'), explanation: T('{ci} es «nos» y va antes del verbo.') },
    { kind: 'choose', prompt: T('El {congiuntivo} de «que tú termines» es:'), options: [T('che tu finisci'), T('che tu finisca'), T('che tu finito')], answer: 1, explanation: T('Las tres personas del singular tienen la misma forma: {finisca}. {finisci} es indicativo.') },
    { kind: 'match', prompt: T('Une el indicativo con el congiuntivo.'), pairs: [{ a: 'è', b: 'sia' }, { a: 'ha', b: 'abbia' }, { a: 'viene', b: 'venga' }, { a: 'fa', b: 'faccia' }], answer: [0, 1, 2, 3], explanation: T('Son formas de «él»; las de la derecha van tras {che} con deseo o duda.') },
  ],
};
