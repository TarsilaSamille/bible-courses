import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Dónde va el adverbio'),
  subtitle: T('he always prays, he is always here'),
  section: T('El adverbio'),
  bibleRef: ['JHN.11.42', '1CO.13.8', 'PHP.4.4'],
  body: C(`El lugar del adverbio es bastante fijo. Piensa primero en el tipo.

## Frecuencia: en medio

{always} «siempre», {often} «a menudo», {sometimes} «a veces» y {never} «nunca» dicen con qué frecuencia. Van antes del verbo principal: {he always prays} «él siempre ora».

Con {be} van después: {he is always here}. Si hay auxiliar, van después del primero: {I have always wanted it} «siempre lo he querido», {he will never leave} «él nunca se irá».

## never ya niega

{never} pide verbo afirmativo: {he never sleeps}. El español dice «no viene nunca», con dos negaciones; el inglés estándar usa una.

## Modo, lugar y tiempo: al final

{he spoke gently} «habló con suavidad». Cuando hay varios, el orden común es modo, lugar, tiempo: {he taught well there yesterday}. El tiempo también puede abrir la frase: {Yesterday he taught there}.

## No separes verbo y objeto

{She speaks English well}, y no {She speaks well English}.

## still, already, yet

{still} «todavía» dice que continúa: {he is still here}. {already} «ya» dice que ocurrió: {he has already come}. {yet}, al final, va en negaciones y preguntas: {he has not come yet} «él todavía no ha venido».`),
  vocab: [
    V('always', 'always', 'siempre'),
    V('often', 'often', 'a menudo'),
    V('sometimes', 'sometimes', 'a veces'),
    V('never', 'never', 'nunca'),
    V('still', 'still', 'todavía (continúa)'),
    V('already', 'already', 'ya'),
    V('yet', 'yet', 'todavía (no)'),
    V('leave', 'leave', 'irse, dejar'),
    V('fail', 'fail', 'fallar'),
    V('rejoice', 'rejoice', 'alegrarse'),
  ],
  rules: [
    { n: '1', text: T('Frecuencia: antes del verbo principal, después de {be} y del primer auxiliar.') },
    { n: '2', text: T('{never} va con verbo afirmativo.') },
    { n: '3', text: T('Nada entre el verbo y el objeto: {She speaks English well}.') },
  ],
  notes: [
    { label: T('alway'), text: T('En Filipenses 4:4 la KJV escribe {alway}, forma antigua de {always}. La KJV también pone el adverbio en otros lugares: {thou hearest me always} es hoy {you always hear me}.') },
  ],
  examples: [
    { text: 'And I knew that thou hearest me always', gloss: T('Y yo sabía que siempre me oyes.') },
    { text: 'Charity never faileth', gloss: T('El amor nunca deja de ser.') },
    { text: 'Rejoice in the Lord alway', gloss: T('Alegraos en el Señor siempre.') },
    { text: 'He is still here, but he has not eaten yet.', gloss: T('Él todavía está aquí, pero aún no ha comido.') },
  ],
  tables: [
    { caption: T('El lugar de always'), head: [T('Verbo'), T('Ejemplo')], rows: [[T('verbo principal'), 'he always prays'], ['be', 'he is always here'], [T('un auxiliar'), 'he will always pray'], [T('dos auxiliares'), 'he has always been loved']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('He always is been here.'), T('He is here never.'), T('He is always here.')], answer: 2, explanation: T('Con {be}, el adverbio de frecuencia va justo después del verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con una palabra: «He has not come ___» («Él todavía no ha venido»).'), answer: 'yet', hint: T('Va al final de la negación.'), explanation: T('En la negación, «todavía no» se dice {not … yet}; {still} iría antes del auxiliar.') },
    { kind: 'choose', prompt: T('¿Dónde va {often} en {She reads the Psalms}?'), options: [T('She reads often the Psalms.'), T('She reads the often Psalms.'), T('She often reads the Psalms.')], answer: 2, explanation: T('Va antes del verbo principal y no separa {reads} de {the Psalms}.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'always', b: T('siempre') }, { a: 'often', b: T('a menudo') }, { a: 'sometimes', b: T('a veces') }, { a: 'never', b: T('nunca') }], answer: [0, 1, 2, 3], explanation: T('Van de lo más frecuente a lo que no ocurre.') },
  ],
};
