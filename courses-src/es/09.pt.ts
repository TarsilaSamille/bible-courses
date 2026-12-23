import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Os advérbios'),
  subtitle: T('ciertamente, muy bien, todavía no, ya'),
  section: T('Adjetivos e advérbios'),
  bibleRef: ['PSA.23.6', '1CO.13.12', 'LUK.23.43', 'JHN.20.17'],
  body: C(`O advérbio diz como, quanto ou quando. Ele não muda de gênero nem de número.

## Com -mente

Junta-se {-mente} ao feminino do adjetivo: {clara}, {claramente}; {cierta}, {ciertamente} «certamente». Se o adjetivo tem acento, ele fica: {fácil}, {fácilmente}.

## bien e mal

{bueno} e {malo} são adjetivos; {bien} e {mal} são advérbios: {el pan es bueno}, {canta bien} «canta bem».

## muy e mucho

{muy} vai antes de adjetivo ou advérbio: {muy fuerte}, {muy bien}. {mucho} vai com verbo, e concorda quando acompanha um nome: {ama mucho} «ama muito», {mucha fe} «muita fé». Antes de {más}, {menos}, {mejor} e {peor} se usa {mucho}: {mucho mejor} «muito melhor».

## Quando

{ayer} «ontem», {hoy} «hoje», {mañana} «amanhã»; {antes} «antes», {ahora} «agora», {después} «depois»; {siempre} «sempre», {nunca} «nunca».

## ya e todavía

{ya} é «já», e {ya no} é «não mais». {todavía} é «ainda», igual a {aún}: {todavía no} «ainda não». Não confunda com o nosso «todavia», que em espanhol é {sin embargo}.`),
  vocab: [
    V('bien', 'bien', 'bem'),
    V('mal', 'mal', 'mal'),
    V('muy', 'muy', 'muito'),
    V('mucho', 'mucho', 'muito'),
    V('hoy', 'hoy', 'hoje'),
    V('ahora', 'ahora', 'agora'),
    V('siempre', 'siempre', 'sempre'),
    V('nunca', 'nunca', 'nunca'),
    V('ya', 'ya', 'já'),
    V('todavía', 'todavía', 'ainda'),
  ],
  rules: [
    { n: '1', text: T('Feminino do adjetivo + {-mente}: {claramente}.') },
    { n: '2', text: T('{muy} + adjetivo ou advérbio; {mucho} com verbo e com nome.') },
    { n: '3', text: T('{todavía no} = ainda não; {ya no} = não mais.') },
  ],
  notes: [
    { label: T('aún e aun'), text: T('Com acento, {aún} é «ainda». Sem acento, {aun} é «até, inclusive»: {aun el viento} «até o vento».') },
  ],
  examples: [
    { text: 'hoy estarás conmigo en el paraíso', gloss: T('Hoje estarás comigo no paraíso.') },
    { text: 'Ahora vemos por espejo, oscuramente', gloss: T('Agora vemos por espelho, obscuramente.') },
    { text: 'aún no he subido a mi Padre', gloss: T('Ainda não subi para meu Pai.') },
  ],
  tables: [
    { caption: T('muy ou mucho'), head: [T('Vem com'), T('Forma'), T('Exemplo')], rows: [[T('adjetivo'), 'muy', 'muy fuerte'], [T('advérbio'), 'muy', 'muy bien'], [T('verbo'), 'mucho', 'ama mucho'], [T('nome'), 'mucho, mucha, muchos, muchas', 'muchas ovejas'], ['más, menos, mejor, peor', 'mucho', 'mucho mejor']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «ela canta muito bem»?'), options: [T('Canta muy bien'), T('Canta mucho bien'), T('Canta muy bueno')], answer: 0, explanation: T('{bien} é advérbio e pede {muy}. {bueno} é adjetivo e não acompanha o verbo assim.') },
  exercises: [
    { kind: 'fill', prompt: T('Forme o advérbio em {-mente} de {fácil}. «Aprende ___».'), answer: 'fácilmente', hint: T('O adjetivo é igual no masculino e no feminino.'), explanation: T('Junta-se {-mente}, e o acento de {fácil} continua.') },
    { kind: 'choose', prompt: T('{Todavía no canta} quer dizer que ele:'), options: [T('ainda não canta'), T('não canta mais'), T('já canta')], answer: 0, explanation: T('{todavía no} deixa a porta aberta: pode acontecer. {ya no} diz que acabou.') },
    { kind: 'match', prompt: T('Ligue o advérbio ao sentido.'), pairs: [{ a: 'ayer', b: T('o dia antes de hoje') }, { a: 'mañana', b: T('o dia depois de hoje') }, { a: 'siempre', b: T('em todo momento') }, { a: 'nunca', b: T('em nenhum momento') }], answer: [0, 1, 2, 3], explanation: T('São quatro marcas de tempo que não mudam de forma.') },
  ],
};
