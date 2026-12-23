import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Como se forma o advérbio'),
  subtitle: T('quick, quickly; good, well; hard, hardly'),
  section: T('O advérbio'),
  bibleRef: ['JHN.13.27', 'MAT.26.75', 'MAT.19.23'],
  body: C(`O adjetivo descreve um nome: {a quick answer} «uma resposta rápida». O advérbio diz como a ação acontece: {he answered quickly} «ele respondeu depressa».

## A regra: -ly

{quick}, {quickly}; {bitter}, {bitterly} «amargamente». É o nosso «-mente». Consoante + {y} vira {-ily}: {happy}, {happily}. Final consoante + {le} vira {-ly}: {gentle}, {gently} «com brandura».

## Sem -ly

{fast} «rápido», {hard} «com força», {early} «cedo» e {late} «tarde» servem de adjetivo e de advérbio: {a hard stone}, {he works hard} «ele trabalha muito».

O advérbio de {good} é {well}: {she sings well} «ela canta bem».

## Cuidado com o sentido

{hardly} não é o advérbio de {hard}: quer dizer «quase não». {he hardly slept} é «ele quase não dormiu». {lately} é «ultimamente».

{friendly} «amigável» e {lovely} «encantador» terminam em {-ly}, mas são adjetivos.

## Depois de be, feel, look

Esses verbos descrevem o sujeito, por isso pedem adjetivo: {he is happy}, {she looks sad} «ela parece triste», {it feels good}.`),
  vocab: [
    V('quickly', 'quickly', 'depressa'),
    V('bitterly', 'bitterly', 'amargamente'),
    V('gently', 'gently', 'com brandura'),
    V('well', 'well', 'bem'),
    V('fast', 'fast', 'rápido, depressa'),
    V('hard', 'hard', 'duro; com força'),
    V('hardly', 'hardly', 'quase não'),
    V('early', 'early', 'cedo'),
    V('late', 'late', 'tarde'),
    V('friendly', 'friendly', 'amigável'),
    V('quick', 'quick', 'rápido'),
  ],
  rules: [
    { n: '1', text: T('Adjetivo + {-ly}; consoante + {y} vira {-ily}.') },
    { n: '2', text: T('{good} tem o advérbio {well}; {fast}, {hard}, {early}, {late} não mudam.') },
    { n: '3', text: T('Depois de {be}, {look} e {feel}, adjetivo.') },
  ],
  notes: [
    { label: T('hardly na KJV'), text: T('Em Mateus 19:23, {hardly} tem o sentido antigo «com dificuldade»: {a rich man shall hardly enter}. Hoje, na conversa, {hardly} se entende como «quase não».') },
  ],
  examples: [
    { text: 'That thou doest, do quickly', gloss: T('O que fazes, faze-o depressa.') },
    { text: 'And he went out, and wept bitterly', gloss: T('E, saindo, chorou amargamente.') },
    { text: 'a rich man shall hardly enter into the kingdom of heaven', gloss: T('Um rico dificilmente entrará no reino dos céus.') },
    { text: 'She sings well and speaks gently.', gloss: T('Ela canta bem e fala com brandura.') },
  ],
  tables: [
    { caption: T('Do adjetivo ao advérbio'), head: [T('Adjetivo'), T('Advérbio'), T('Mudança')], rows: [['quick', 'quickly', '+ ly'], ['happy', 'happily', 'y → ily'], ['gentle', 'gently', 'le → ly'], ['fast', 'fast', T('nenhuma')], ['good', 'well', T('outra palavra')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{He hardly slept} quer dizer que ele:'), options: [T('dormiu profundamente'), T('quase não dormiu'), T('dormiu no chão duro')], answer: 1, explanation: T('{hardly} é «quase não» e não tem o sentido de {hard}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o advérbio de {good}: «She teaches ___» («Ela ensina bem»).'), answer: 'well', hint: T('É irregular, sem -ly.'), explanation: T('{good} descreve o nome; para a ação usa-se {well}.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('She looks happily.'), T('She looks happy.'), T('She looks happiness.')], answer: 1, explanation: T('{look}, com o sentido de «parecer», descreve o sujeito e pede adjetivo.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'hard', b: T('com força') }, { a: 'hardly', b: T('quase não') }, { a: 'late', b: T('tarde') }, { a: 'lately', b: T('ultimamente') }], answer: [0, 1, 2, 3], explanation: T('Com {hard} e {late}, o {-ly} cria outro sentido.') },
  ],
};
