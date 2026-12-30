import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Os pronomes reflexivos'),
  subtitle: T('me levanto, se llama, amémonos'),
  section: T('Os pronomes'),
  bibleRef: ['LUK.15.18', 'LUK.23.42', 'MRK.1.15', '1JN.4.7'],
  body: C(`O pronome reflexivo mostra que a ação volta para quem a faz: {me lavo} «eu me lavo».

## As formas

{me}, {te}, {se}, {nos}, {os}, {se}. No dicionário, esses verbos levam {se} no fim: {levantarse} «levantar-se», {llamarse} «chamar-se».

## O lugar

Antes do verbo conjugado: {me levanto}. No fim do infinitivo, do gerúndio e da ordem: {quiero levantarme}, {levántate} «levanta-te».

## Um ao outro

No plural, pode ser recíproco: {se aman} «amam-se». Para deixar claro, junta-se {unos a otros} «uns aos outros».

## Verbos que pedem se

Alguns só existem assim: {arrepentirse} «arrepender-se». {acordarse de} é «lembrar-se de»: {me acuerdo de ti}.

## Com se, outro sentido

{ir} é «ir», {irse} é «ir embora». {dormir} é «dormir», {dormirse} é «adormecer». {volver} é «voltar», {volverse} pode ser «virar-se» ou «tornar-se».`),
  vocab: [
    V('levantarse', 'levantarse', 'levantar-se'),
    V('llamarse', 'llamarse', 'chamar-se'),
    V('lavarse', 'lavarse', 'lavar-se'),
    V('arrepentirse', 'arrepentirse', 'arrepender-se'),
    V('acordarse', 'acordarse', 'lembrar-se'),
    V('irse', 'irse', 'ir embora'),
    V('dormirse', 'dormirse', 'adormecer'),
    V('sentarse', 'sentarse', 'sentar-se'),
    V('acercarse', 'acercarse', 'aproximar-se'),
    V('evangelio', 'evangelio', 'evangelho'),
  ],
  rules: [
    { n: '1', text: T('{me}, {te}, {se}, {nos}, {os}, {se} acompanham a pessoa do verbo.') },
    { n: '2', text: T('Antes do verbo conjugado; no fim do infinitivo e da ordem.') },
    { n: '3', text: T('{unos a otros} deixa claro o sentido recíproco.') },
  ],
  notes: [
    { label: T('A letra que cai'), text: T('Na ordem de {nosotros}, o {-s} cai antes de {nos}: {amemos} + {nos} dá {amémonos}. Na de {vosotros} cai o {-d}: {arrepentíos}.') },
  ],
  examples: [
    { text: 'Me levantaré e iré a mi padre', gloss: T('Eu me levantarei e irei a meu pai.') },
    { text: 'arrepentíos, y creed en el evangelio', gloss: T('Arrependei-vos e crede no evangelho.') },
    { text: 'Amados, amémonos unos a otros', gloss: T('Amados, amemo-nos uns aos outros.') },
  ],
  tables: [
    { caption: T('levantarse'), head: [T('Pessoa'), T('Presente'), T('Pretérito')], rows: [['yo', 'me levanto', 'me levanté'], ['tú', 'te levantas', 'te levantaste'], ['él, ella, usted', 'se levanta', 'se levantó'], ['nosotros', 'nos levantamos', 'nos levantamos'], ['vosotros', 'os levantáis', 'os levantasteis'], ['ellos, ustedes', 'se levantan', 'se levantaron']] },
  ],
  exercise: { kind: 'choose', prompt: T('{El niño se durmió} quer dizer que ele:'), options: [T('adormeceu'), T('acordou'), T('pôs alguém para dormir')], answer: 0, explanation: T('{dormirse} marca o momento em que o sono começa.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Yo ___ llamo Juan» («Meu nome é João»).'), answer: 'me', hint: T('O pronome é da mesma pessoa que o verbo.'), explanation: T('Com {yo}, o reflexivo é {me}: {me llamo Juan} é dizer o próprio nome.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Quiero levantarme'), T('Quiero levantarse'), T('Quiero me levanto')], answer: 0, explanation: T('Quem quer e quem se levanta é «eu», e o pronome vai preso ao infinitivo.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'ir', b: T('dirigir-se a um lugar') }, { a: 'irse', b: T('deixar o lugar') }, { a: 'dormir', b: T('estar no sono') }, { a: 'dormirse', b: T('entrar no sono') }], answer: [0, 1, 2, 3], explanation: T('O {se} muda o ponto de vista: mostra a partida ou o começo.') },
  ],
};
