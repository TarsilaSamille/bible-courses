import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('O perfeito, o particípio e o gerúndio'),
  subtitle: T('he venido, has dicho, está orando'),
  section: T('Os verbos'),
  bibleRef: ['LUK.15.18', 'JHN.10.10', 'JHN.13.34'],
  body: C(`Há outro passado, formado com o presente de {haber} e o particípio: {he venido} «vim».

## O particípio

{-ar} faz {-ado}: {hablado}. {-er} e {-ir} fazem {-ido}: {comido}, {venido}. Alguns são irregulares: {hecho} «feito», {dicho} «dito», {visto} «visto», {escrito} «escrito», {puesto} «posto», {muerto} «morto», {abierto} «aberto», {vuelto} «voltado».

## Com haber

{he}, {has}, {ha}, {hemos}, {habéis}, {han} + particípio. O particípio não concorda: {ella ha venido}. Nada entra entre os dois verbos: {no he visto}. O auxiliar é {haber}, não {tener}.

## O que ele diz

Liga um fato passado ao presente: {he pecado} «pequei», e isso pesa agora. Não equivale ao nosso «tenho pecado», que fala de repetição. Na América se usa muito o pretérito no lugar dele.

## O gerúndio

{-ar} faz {-ando}; {-er} e {-ir} fazem {-iendo}: {orando}, {comiendo}. Com {estar}, mostra a ação em andamento: {está orando} «está orando». Alguns mudam: {diciendo}, {durmiendo}, {leyendo}.`),
  vocab: [
    V('haber', 'haber', 'haver, ter (auxiliar)'),
    V('hecho', 'hacer', 'feito'),
    V('dicho', 'decir', 'dito'),
    V('visto', 'ver', 'visto'),
    V('escrito', 'escribir', 'escrito'),
    V('pecar', 'pecar', 'pecar'),
    V('contra', 'contra', 'contra'),
    V('aprender', 'aprender', 'aprender'),
    V('abundancia', 'abundancia', 'abundância'),
    V('como', 'como', 'como'),
  ],
  rules: [
    { n: '1', text: T('{haber} no presente + particípio sem concordância.') },
    { n: '2', text: T('Particípio: {-ado}, {-ido}; irregulares {hecho}, {dicho}, {visto}, {escrito}, {puesto}.') },
    { n: '3', text: T('{estar} + {-ando} ou {-iendo}: ação em andamento.') },
  ],
  notes: [
    { label: T('Antes de outro passado'), text: T('Com o imperfeito de {haber}, o fato fica anterior a outro: {había venido} «tinha vindo». A Reina-Valera usa também {hubo tomado}, de sentido parecido e hoje raro.') },
  ],
  examples: [
    { text: 'he pecado contra el cielo y contra ti', gloss: T('Pequei contra o céu e contra ti.') },
    { text: 'yo he venido para que tengan vida', gloss: T('Eu vim para que tenham vida.') },
    { text: 'como yo os he amado', gloss: T('Como eu vos amei') },
  ],
  tables: [
    { caption: T('haber e o particípio'), head: [T('Pessoa'), 'haber', 'hablar', 'venir', 'decir'], rows: [['yo', 'he', 'hablado', 'venido', 'dicho'], ['tú', 'has', 'hablado', 'venido', 'dicho'], ['él, ella, usted', 'ha', 'hablado', 'venido', 'dicho'], ['nosotros', 'hemos', 'hablado', 'venido', 'dicho'], ['vosotros', 'habéis', 'hablado', 'venido', 'dicho'], ['ellos, ustedes', 'han', 'hablado', 'venido', 'dicho']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Ella ha venida'), T('Ella ha venido'), T('Ella tiene venido')], answer: 1, explanation: T('Com {haber} o particípio não muda, e o auxiliar não é {tener}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o particípio de {ver}: «No he ___ al rey».'), answer: 'visto', hint: T('É irregular: não termina em {-ido}.'), explanation: T('{ver} faz {visto}: {no he visto} «não vi».') },
    { kind: 'choose', prompt: T('{Está orando} quer dizer que ele:'), options: [T('já terminou de orar'), T('ora neste momento'), T('vai orar amanhã')], answer: 1, explanation: T('{estar} + gerúndio mostra a ação em andamento.') },
    { kind: 'match', prompt: T('Ligue o infinitivo ao particípio.'), pairs: [{ a: 'hacer', b: 'hecho' }, { a: 'poner', b: 'puesto' }, { a: 'morir', b: 'muerto' }, { a: 'volver', b: 'vuelto' }], answer: [0, 1, 2, 3], explanation: T('Os quatro são irregulares e muito frequentes na Bíblia.') },
  ],
};
