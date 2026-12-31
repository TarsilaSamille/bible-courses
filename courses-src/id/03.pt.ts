import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Verbos do dia a dia'),
  subtitle: T('makan, minum, pergi, datang, tidur'),
  section: T('O verbo'),
  bibleRef: ['JHN.11.35', 'MRK.4.39'],
  body: C(`Alguns verbos se usam na forma simples, sem prefixo: {makan} «comer», {minum} «beber», {pergi} «ir», {datang} «vir», {tidur} «dormir», {duduk} «sentar», {tahu} «saber», {mau} «querer».

## Uma forma só

{saya makan} é «eu como», «eu comi» ou «estou comendo». {dia makan} é «ele come» ou «ela comeu». Quem quer deixar o tempo claro acrescenta uma palavra: {kemarin} «ontem», {sekarang} «agora», {besok} «amanhã».

## Dois verbos seguidos

{mau}, {bisa} «poder, conseguir» e {harus} «dever» vêm antes do outro verbo, sem nada no meio: {saya mau minum} «quero beber», {dia harus pergi} «ele tem de ir».

## Mandar

O verbo simples já serve de ordem. O sufixo {-lah} suaviza e deixa a frase mais solene: {datanglah} «venha». É a forma preferida da Bíblia.`),
  vocab: [
    V('makan', 'makan', 'comer'),
    V('minum', 'minum', 'beber'),
    V('pergi', 'pergi', 'ir'),
    V('datang', 'datang', 'vir'),
    V('tidur', 'tidur', 'dormir'),
    V('duduk', 'duduk', 'sentar-se'),
    V('tahu', 'tahu', 'saber'),
    V('mau', 'mau', 'querer'),
    V('bisa', 'bisa', 'poder, conseguir'),
    V('harus', 'harus', 'ter de, dever'),
    V('kemarin', 'kemarin', 'ontem'),
    V('sekarang', 'sekarang', 'agora'),
    V('besok', 'besok', 'amanhã'),
  ],
  rules: [
    { n: '1', text: T('O verbo tem uma forma só para todas as pessoas e tempos.') },
    { n: '2', text: T('{mau}, {bisa} e {harus} vêm logo antes do verbo principal.') },
    { n: '3', text: T('Verbo + {-lah} é ordem ou convite solene.') },
  ],
  notes: [
    { label: T('-lah também dá destaque'), text: T('Fora das ordens, {-lah} põe foco na palavra: {menangislah Yesus} é «Jesus chorou», com peso no verbo. Não marca passado.') },
  ],
  examples: [
    { text: 'Maka menangislah Yesus.', gloss: T('E Jesus chorou.') },
    { text: 'Diam! Tenanglah!', gloss: T('Cala-te! Acalma-te!') },
    { text: 'Saya mau makan sekarang.', gloss: T('Quero comer agora.') },
    { text: 'Dia tidur kemarin.', gloss: T('Ele dormiu ontem.') },
  ],
  tables: [
    { caption: T('Antes do verbo'), head: [T('Palavra'), T('Exemplo'), T('Sentido')], rows: [['mau', 'saya mau tidur', T('quero dormir')], ['bisa', 'saya bisa datang', T('posso vir')], ['harus', 'saya harus pergi', T('tenho de ir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Dia makan kemarin» significa:'), options: [T('ele comeu ontem'), T('ele come agora'), T('ele vai comer amanhã')], answer: 0, explanation: T('O passado vem de {kemarin}; o verbo {makan} não muda.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «dever»: «Kamu ___ pergi» («você tem de ir»).'), answer: 'harus', hint: T('Vem antes do verbo principal.'), explanation: T('{harus} vem direto antes de {pergi}, sem outra palavra.') },
    { kind: 'choose', prompt: T('O que {-lah} faz em {Tenanglah!}?'), options: [T('torna a ordem mais solene'), T('marca o passado'), T('nega o verbo')], answer: 0, explanation: T('{-lah} suaviza a ordem e a deixa mais solene. Não indica passado.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'datang', b: T('vir') }, { a: 'pergi', b: T('ir') }, { a: 'duduk', b: T('sentar-se') }, { a: 'tahu', b: T('saber') }], answer: [0, 1, 2, 3], explanation: T('{datang} e {pergi} são opostos: um chega, o outro sai.') },
  ],
};
