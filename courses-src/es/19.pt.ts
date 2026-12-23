import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('O subjuntivo'),
  subtitle: T('venga tu reino, para que tengan vida'),
  section: T('Os verbos'),
  bibleRef: ['MAT.6.10', 'JHN.10.10', 'LUK.23.42', 'JHN.15.12'],
  body: C(`O indicativo afirma um fato. O subjuntivo apresenta algo como desejado, incerto ou ainda por acontecer.

## O presente

Parte-se da forma de «eu» e troca-se a vogal: {hablo}, {hable}; {tengo}, {tenga}; {digo}, {diga}. Seis não seguem o «eu»: {sea} (ser), {esté} (estar), {vaya} (ir), {sepa} (saber), {dé} (dar), {haya} (haber).

## Quando usar

Depois de vontade: {quiero que vengas} «quero que venhas». Depois de {para que}: {para que tengan vida}. Ao negar uma crença: {no creo que sea así} «não creio que seja assim». Em votos: {venga tu reino} «venha o teu reino».

## Quando, no futuro

Onde o português diz «quando vieres», o espanhol usa o presente do subjuntivo: {cuando vengas}. Com {si}, que é o «se» da condição, usa-se o indicativo: {si vienes} «se vieres».

## O passado

Vem de «eles» do pretérito, sem {-ron}: {hablaron}, {hablara} ou {hablase}; {tuvieron}, {tuviera} ou {tuviese}. As duas formas valem o mesmo: {quería que viniera} «queria que viesse».`),
  vocab: [
    V('desear', 'desear', 'desejar'),
    V('para que', 'para que', 'para que'),
    V('si', 'si', 'se'),
    V('voluntad', 'voluntad', 'vontade'),
    V('acordarse', 'acordarse', 'lembrar-se'),
    V('esperar', 'esperar', 'esperar'),
    V('así', 'así', 'assim'),
    V('salvar', 'salvar', 'salvar'),
    V('pueblo', 'pueblo', 'povo'),
    V('mundo', 'mundo', 'mundo'),
  ],
  rules: [
    { n: '1', text: T('«Eu» do presente com a vogal trocada: {tengo}, {tenga}.') },
    { n: '2', text: T('{quiero que} e {para que} pedem subjuntivo.') },
    { n: '3', text: T('Futuro: {cuando} + subjuntivo; {si} + presente do indicativo.') },
  ],
  notes: [
    { label: T('Formas em -re'), text: T('A Reina-Valera guarda um futuro do subjuntivo, irmão do nosso: {si me fuere} «se eu for», em João 14:3. No espanhol de hoje, quase só aparece em leis.') },
  ],
  examples: [
    { text: 'Venga tu reino.', gloss: T('Venha o teu reino.') },
    { text: 'Que os améis unos a otros', gloss: T('Que vos ameis uns aos outros') },
    { text: 'Acuérdate de mí cuando vengas en tu reino.', gloss: T('Lembra-te de mim quando vieres no teu reino.') },
  ],
  tables: [
    { caption: T('O presente do subjuntivo'), head: [T('Pessoa'), 'hablar', 'tener', 'ser', 'ir'], rows: [['yo', 'hable', 'tenga', 'sea', 'vaya'], ['tú', 'hables', 'tengas', 'seas', 'vayas'], ['él, ella, usted', 'hable', 'tenga', 'sea', 'vaya'], ['nosotros', 'hablemos', 'tengamos', 'seamos', 'vayamos'], ['vosotros', 'habléis', 'tengáis', 'seáis', 'vayáis'], ['ellos, ustedes', 'hablen', 'tengan', 'sean', 'vayan']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete com o futuro em mente: {Cuando ___, hablamos}.'), options: [T('vendrás'), T('vengas'), T('vendrías')], answer: 1, explanation: T('Depois de {cuando}, o que ainda não aconteceu vai no presente do subjuntivo, não no futuro.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Quiero que tú ___ la verdad» ({decir}).'), answer: 'digas', hint: T('Parta da forma de «eu» do presente.'), explanation: T('{digo} dá {diga}, e com {tú} junta-se {-s}. {quiero que} pede subjuntivo.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Si vengas, te doy pan'), T('Si vienes, te doy pan'), T('Si vendrás, te doy pan')], answer: 1, explanation: T('O {si} de condição, para algo possível, vai com o presente do indicativo.') },
    { kind: 'match', prompt: T('Ligue o infinitivo ao presente do subjuntivo.'), pairs: [{ a: 'ser', b: 'sea' }, { a: 'ir', b: 'vaya' }, { a: 'saber', b: 'sepa' }, { a: 'haber', b: 'haya' }], answer: [0, 1, 2, 3], explanation: T('São quatro dos seis verbos que não seguem a forma de «eu».') },
  ],
};
