import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Os verbos reflexivos'),
  subtitle: T('se lever, se souvenir, aimez-vous'),
  section: T('Os pronomes'),
  bibleRef: ['PHP.4.4', 'JHN.13.34', 'LUK.15.20', 'JHN.9.11'],
  body: C(`No verbo reflexivo, o pronome repete o sujeito: {je me lave} «eu me lavo».

## Os pronomes

{je me}, {tu te}, {il se}, {nous nous}, {vous vous}, {ils se}. Antes de vogal: {m’}, {t’}, {s’}. {se lever} «levantar-se»: {je me lève}, {tu te lèves}, {il se lève}, {nous nous levons}, {vous vous levez}, {ils se lèvent}.

## Três sentidos

A si mesmo: {il se lave}. Um ao outro: {ils s’aiment} «eles se amam». E verbos em que o pronome só faz parte da palavra: {se souvenir} «lembrar-se», {s’en aller} «ir embora».

Nem todos coincidem com o português: {se promener} é «passear».

## No passado

O auxiliar é {être}: {il s’est levé}, {elle s’est levée}. Se vem depois um objeto direto, não há concordância: {elle s’est lavé les mains} «ela lavou as mãos».

## Na ordem

{lève-toi!}, {levez-vous!}. Na proibição: {ne te lève pas!}.`),
  vocab: [
    V('se laver', 'laver', 'lavar-se'),
    V('se lever', 'lever', 'levantar-se'),
    V('s’asseoir', 'asseoir', 'sentar-se'),
    V('s’appeler', 'appeler', 'chamar-se'),
    V('se réjouir', 'réjouir', 'alegrar-se'),
    V('s’inquiéter', 'inquiéter', 'preocupar-se'),
    V('se promener', 'promener', 'passear'),
    V('s’en aller', 'aller', 'ir embora'),
    V('se taire', 'taire', 'calar-se'),
    V('tôt', 'tôt', 'cedo'),
  ],
  rules: [
    { n: '1', text: T('O pronome repete a pessoa do sujeito: {je me}, {tu te}, {il se}.') },
    { n: '2', text: T('No {passé composé}, os reflexivos usam {être}.') },
    { n: '3', text: T('Ordem: {lève-toi!}. Proibição: {ne te lève pas!}.') },
  ],
  notes: [
    { label: T('Uns aos outros'), text: T('Para deixar claro que a ação é recíproca, acrescenta-se {les uns les autres}: {aimez-vous les uns les autres}. Sem isso, {aimez-vous} poderia ser «amai a vós mesmos».') },
  ],
  examples: [
    { text: 'Réjouissez-vous toujours dans le Seigneur', gloss: T('Alegrai-vos sempre no Senhor.') },
    { text: 'Aimez-vous les uns les autres', gloss: T('Amai-vos uns aos outros.') },
    { text: 'Et il se leva, et alla vers son père', gloss: T('E ele se levantou e foi para seu pai.') },
    { text: 'je me suis lavé, et j’ai recouvré la vue', gloss: T('Eu me lavei e recuperei a vista.') },
  ],
  tables: [
    { caption: T('se lever'), head: [T('Pessoa'), T('Presente'), 'Passé composé'], rows: [['je', 'me lève', 'me suis levé'], ['tu', 'te lèves', 't’es levé'], ['il', 'se lève', 's’est levé'], ['elle', 'se lève', 's’est levée'], ['nous', 'nous levons', 'nous sommes levés'], ['vous', 'vous levez', 'vous êtes levés'], ['ils', 'se lèvent', 'se sont levés']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ela se levantou» é:'), options: [T('Elle s’a levé'), T('Elle se lève'), T('Elle s’est levée')], answer: 2, explanation: T('O reflexivo usa {être}, e o particípio concorda com {elle}. {elle se lève} é presente.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Tu ___ lèves tôt» («tu te levantas cedo»).'), answer: 'te', hint: T('O pronome repete a pessoa de {tu}.'), explanation: T('Cada sujeito tem o seu pronome: {je me}, {tu te}, {il se}.') },
    { kind: 'choose', prompt: T('A proibição de {lève-toi!} é:'), options: [T('Ne lève-toi pas!'), T('Ne toi lève pas!'), T('Ne te lève pas!')], answer: 2, explanation: T('Na proibição, o pronome volta para antes do verbo, na forma {te}.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 's’asseoir', b: T('sentar-se') }, { a: 'se taire', b: T('calar-se') }, { a: 's’appeler', b: T('chamar-se') }, { a: 's’inquiéter', b: T('preocupar-se') }], answer: [0, 1, 2, 3], explanation: T('No infinitivo do dicionário aparece {se}; na frase, ele muda com a pessoa.') },
  ],
};
