import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Lugar, destino y persona: {에}, {에서}, {에게}'),
  subtitle: T('집에, 집에서, 친구에게'),
  section: T('Las partículas'),
  bibleRef: ['MAT.6.10', 'JHN.2.1', 'PSA.136.1'],
  body: C(`El español usa «en», «a» y «de». El coreano elige la partícula mirando el verbo y el nombre: ¿lugar o persona?

## Estar e ir: e

{에} (e) marca dónde está algo, adónde se va y cuándo: {집에 있어요} (jibe isseoyo) «está en casa», {교회에 가요} (gyohoee gayo) «va a la iglesia», {아침에} (achime) «por la mañana».

## Actuar y partir: eseo

{에서} (eseo) marca dónde ocurre la acción y de dónde se viene: {집에서 읽어요} (jibeseo ilgeoyo) «lee en casa», {한국에서 왔어요} (hangugeseo wasseoyo) «vino de Corea». Compara: con {있다} (itda) «estar», {에}; con {읽다} (ikda) «leer», {에서}.

## A alguien: ege, hante, kke

Para personas y animales, «a» es {에게} (ege) en la escritura y {한테} (hante) en el habla: {친구에게 줘요} (chinguege jwoyo) «le doy al amigo». Para quien se respeta, {께} (kke): {하나님께 기도해요} (hananimkke gidohaeyo) «oro a Dios».

## De alguien: egeseo

«Recibir de alguien» usa {에게서} (egeseo) o {한테서} (hanteseo): {친구에게서 들었어요} (chinguegeseo deureosseoyo) «lo oí del amigo». Con respeto, también {께} (kke).`),
  vocab: [
    V('에', '에', 'en, a (lugar, tiempo)'),
    V('에서', '에서', 'en (acción); de (origen)'),
    V('에게', '에게', 'a, para (persona)'),
    V('한테', '한테', 'a, para (persona, en el habla)'),
    V('께', '께', 'a, para (con respeto)'),
    V('한국', '한국', 'Corea'),
    V('받다', '받다', 'recibir'),
    V('감사하다', '감사하다', 'agradecer'),
    V('뜻', '뜻', 'voluntad; sentido'),
    V('혼인', '혼인', 'boda, matrimonio'),
  ],
  rules: [
    { n: '1', text: T('{에}: estar, ir, tiempo. {에서}: acción, origen.') },
    { n: '2', text: T('Para personas: {에게} (escritura), {한테} (habla), {께} (respeto).') },
    { n: '3', text: T('De una persona: {에게서}, {한테서}.') },
  ],
  notes: [
    { label: T('Tiempo sin partícula'), text: T('{오늘} (oneul), {어제} (eoje), {내일} (naeil) y {지금} (jigeum) no llevan {에} (e). Los días, las horas y las partes del día sí: {세 시에} (se sie) «a las tres».') },
  ],
  examples: [
    { text: '뜻이 하늘에서 이룬 것 같이 땅에서도 이루어지이다', translit: 'tteusi haneureseo irun geot gachi ttangeseodo irueojiida', gloss: T('Hágase tu voluntad, como en el cielo, también en la tierra.') },
    { text: '갈릴리 가나에 혼인이 있어', translit: 'gallilli ganae honini isseo', gloss: T('Hubo una boda en Caná de Galilea.') },
    { text: '여호와께 감사하라', translit: 'yeohowakke gamsahara', gloss: T('Dad gracias a Jehová.') },
  ],
  tables: [
    { caption: T('Qué partícula usar'), head: [T('Relación'), T('Lugar'), T('Persona')], rows: [[T('estar en, estar con'), '집에 있어요 (jibe isseoyo)', '친구에게 있어요 (chinguege isseoyo)'], [T('ir a, dar a'), '집에 가요 (jibe gayo)', '친구에게 줘요 (chinguege jwoyo)'], [T('actuar en'), '집에서 읽어요 (jibeseo ilgeoyo)', T('no se usa')], [T('venir de, oír de'), '집에서 왔어요 (jibeseo wasseoyo)', '친구에게서 들었어요 (chinguegeseo deureosseoyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Estudio en la escuela» es:'), options: [T('학교에서 공부해요'), T('학교에 공부해요'), T('학교에게 공부해요')], answer: 0, explanation: T('Estudiar es una acción, y el lugar de la acción lleva {에서} (eseo).') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «Dios» con la partícula de respeto que quiere decir «a»: ___ 기도해요. («Oro a Dios.»)'), answer: ['하나님께', '하느님께'], hint: T('No es {에게} (ege), sino la forma para quien se respeta.'), explanation: T('{께} (kke) hace el papel de {에게} (ege) cuando la persona merece respeto: {하나님께} (hananimkke).') },
    { kind: 'choose', prompt: T('¿Por qué se dice {집에 있어요} (jibe isseoyo), con {에}?'), options: [T('{있다} dice dónde se está'), T('{집} termina en consonante'), T('{집} es una persona')], answer: 0, explanation: T('Con {있다} (itda), el lugar lleva {에}; {에서} queda para las acciones. {에} no cambia según el sonido final.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: '교회에 가요', b: T('va a la iglesia') }, { a: '교회에서 와요', b: T('viene de la iglesia') }, { a: '친구에게 줘요', b: T('da al amigo') }, { a: '친구에게서 들어요', b: T('lo oye del amigo') }], answer: [0, 1, 2, 3], explanation: T('La partícula y el verbo juntos dan la dirección.') },
  ],
};
