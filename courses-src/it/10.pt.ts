import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('O futuro e o condizionale'),
  subtitle: T('parlerò, parlerei'),
  section: T('Os tempos do verbo'),
  bibleRef: ['JHN.8.32', 'REV.21.4', 'LUK.15.18'],
  body: C(`Os dois saem do mesmo radical, quase o infinitivo. Só o final muda.

## O futuro

{-ò}, {-ai}, {-à}, {-emo}, {-ete}, {-anno}. Os verbos em {-are} trocam o {a} por {e}: {parlerò} «falarei», {leggerò}, {dormirò}. O acento em {-ò} e {-à} é obrigatório.

## O condizionale

{-ei}, {-esti}, {-ebbe}, {-emmo}, {-este}, {-ebbero}: {parlerei} «falaria». Serve para o que dependeria de algo e para pedir com educação: {vorrei} «gostaria, queria».

## Radicais curtos

{sarò} «serei», {avrò} «terei», {andrò} «irei», {farò} «farei», {verrò} «virei», {vedrò} «verei», {potrò}, {dovrò}, {vorrò}. No condizionale o radical é o mesmo: {sarei}, {avrei}, {andrei}.

## Uma letra faz diferença

{parleremo} «falaremos» tem um {m}; {parleremmo} «falaríamos» tem dois. {farò} é «farei»; {farei} é «eu faria».`),
  vocab: [
    V('conoscerete', 'conoscere', 'conhecereis'),
    V('farà', 'fare', 'fará'),
    V('libero', 'libero', 'livre'),
    V('asciugare', 'asciugare', 'enxugar'),
    V('lacrima', 'lacrima', 'lágrima'),
    V('morte', 'morte', 'morte'),
    V('alzarsi', 'alzare', 'levantar-se'),
    V('vorrei', 'volere', 'gostaria'),
    V('domani', 'domani', 'amanhã'),
  ],
  rules: [
    { n: '1', text: T('Futuro: {-ò}, {-ai}, {-à}, {-emo}, {-ete}, {-anno}.') },
    { n: '2', text: T('Condizionale: {-ei}, {-esti}, {-ebbe}, {-emmo}, {-este}, {-ebbero}.') },
    { n: '3', text: T('«Teria dito» = condizionale do auxiliar + particípio: {avrei detto}, {sarei andato}.') },
  ],
  notes: [
    { label: T('Futuro de suposição'), text: T('Como em português, {sarà} pode ser «deve ser»: {sarà vero?} «será verdade?».') },
  ],
  examples: [
    { text: 'conoscerete la verità e la verità vi farà liberi', gloss: T('Conhecereis a verdade, e a verdade vos libertará.') },
    { text: 'Egli asciugherà ogni lacrima dai loro occhi', gloss: T('Ele enxugará toda lágrima dos olhos deles.') },
    { text: 'Vorrei leggere il Vangelo.', gloss: T('Eu gostaria de ler o Evangelho.') },
  ],
  tables: [
    { caption: T('Futuro e condizionale'), head: [T('Pessoa'), T('Futuro'), 'Condizionale'], rows: [['io', 'parlerò', 'parlerei'], ['tu', 'parlerai', 'parleresti'], ['lui, lei', 'parlerà', 'parlerebbe'], ['noi', 'parleremo', 'parleremmo'], ['voi', 'parlerete', 'parlereste'], ['loro', 'parleranno', 'parlerebbero']] },
  ],
  exercise: { kind: 'choose', prompt: T('{farei} é:'), options: [T('farei'), T('eu faria'), T('eu fazia')], answer: 1, explanation: T('Cuidado com o falso amigo: o futuro é {farò}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Dio ___ con noi» (essere, futuro).'), answer: 'sarà', hint: T('O radical é sar-, com acento no fim.'), explanation: T('{essere} tem radical curto no futuro: {sarò}, {sarai}, {sarà}.') },
    { kind: 'choose', prompt: T('«Falaríamos» se escreve:'), options: [T('parleremo'), T('parleremmo'), T('parlaremmo')], answer: 1, explanation: T('Com dois m é condizionale. E o {a} do infinitivo vira {e}.') },
    { kind: 'match', prompt: T('Ligue o infinitivo ao futuro.'), pairs: [{ a: 'venire', b: 'verrò' }, { a: 'vedere', b: 'vedrò' }, { a: 'avere', b: 'avrò' }, { a: 'andare', b: 'andrò' }], answer: [0, 1, 2, 3], explanation: T('Todos perdem uma vogal; {venire} ainda troca o n por r.') },
  ],
};
