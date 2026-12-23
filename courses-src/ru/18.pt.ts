import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Como se formam os pares'),
  subtitle: T('делать — сделать, прощать — простить'),
  section: T('O verbo: presente e aspecto'),
  bibleRef: ['MAT.6.12', 'JHN.14.27', 'JHN.4.14'],
  body: C(`Um verbo imperfectivo e o seu perfectivo formam um par. Há três caminhos principais.

## Com prefixo

O perfectivo ganha uma sílaba ou letra na frente: {делать}, {сделать} «fazer»; {писать}, {написать} «escrever»; {читать}, {прочитать} «ler». Não há como adivinhar qual prefixo.

## Com outro sufixo

A mudança fica no meio da palavra: {прощать}, {простить} «perdoar»; {получать}, {получить} «receber»; {спасать}, {спасти} «salvar»; {давать}, {дать} «dar». Muitas vezes o imperfectivo é o mais comprido.

## Com outra raiz

Alguns pares juntam palavras diferentes: {говорить}, {сказать} «dizer»; {брать}, {взять} «tomar, pegar».

## Verbos sem par

Verbos de estado costumam ter só o imperfectivo: {знать} «saber», {иметь} «ter». Alguns poucos servem aos dois aspectos, como {велеть} «mandar».

## O par na Bíblia

No Pai-Nosso, {прости} «perdoa» é perfectivo, um pedido de ato completo; {прощаем} «perdoamos» é imperfectivo, o que se faz habitualmente.`),
  vocab: [
    V('прощать', 'прощать', 'perdoar (imperfectivo)'),
    V('простить', 'простить', 'perdoar (perfectivo)'),
    V('спасти', 'спасти', 'salvar (perfectivo)'),
    V('дать', 'дать', 'dar (perfectivo)'),
    V('брать', 'брать', 'tomar (imperfectivo)'),
    V('взять', 'взять', 'tomar (perfectivo)'),
    V('получить', 'получить', 'receber (perfectivo)'),
    V('долг', 'долг', 'dívida; dever'),
    V('должник', 'должник', 'devedor'),
    V('пить', 'пить', 'beber'),
  ],
  rules: [
    { n: '1', text: T('Aprenda o verbo em par: {делать}, {сделать}.') },
    { n: '2', text: T('Três caminhos: prefixo, sufixo, outra raiz.') },
    { n: '3', text: T('Verbos de estado, como {знать} e {иметь}, costumam ficar só no imperfectivo.') },
  ],
  notes: [
    { label: T('As formas de {дать}'), text: T('{дать} é irregular e, por ser perfectivo, fala do futuro: {я дам} «darei», {ты дашь}, {он даст}, {мы дадим}, {вы дадите}, {они дадут}.') },
  ],
  examples: [
    { text: 'и прости нам долги наши, как и мы прощаем должникам нашим', translit: 'i prosti nam dolgi nashi, kak i mɨ proshchayem dolzhnikam nashim', gloss: T('E perdoa-nos as nossas dívidas, como também nós perdoamos aos nossos devedores.') },
    { text: 'не так, как мир дает, Я даю вам', translit: 'ne tak, kak mir dayet, Ya dayu vam', gloss: T('Não como o mundo dá é que eu vos dou.') },
    { text: 'воду, которую Я дам ему', translit: 'vodu, kotoruyu Ya dam yemu', gloss: T('A água que eu lhe darei.') },
  ],
  tables: [
    { caption: T('Pares frequentes'), head: [T('Imperfectivo'), T('Perfectivo'), T('Sentido')], rows: [['делать', 'сделать', T('fazer')], ['писать', 'написать', T('escrever')], ['прощать', 'простить', T('perdoar')], ['давать', 'дать', T('dar')], ['спасать', 'спасти', T('salvar')], ['говорить', 'сказать', T('dizer')], ['брать', 'взять', T('tomar')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual destes verbos é perfectivo?'), options: [T('дать'), T('давать'), T('брать')], answer: 0, explanation: T('{дать} é o perfectivo de {давать}; o de {брать} é {взять}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o perfectivo de {делать}: ___'), answer: 'сделать', hint: T('O prefixo é uma só consoante.'), explanation: T('{делать} forma o par com o prefixo {с-}.') },
    { kind: 'choose', prompt: T('Por que {мы прощаем} fala de um hábito?'), options: [T('É imperfectivo, no presente'), T('É perfectivo, no futuro'), T('É um infinitivo')], answer: 0, explanation: T('{прощать} é o membro imperfectivo do par; com ele o presente é possível.') },
    { kind: 'match', prompt: T('Ligue o imperfectivo ao perfectivo.'), pairs: [{ a: 'говорить', b: 'сказать' }, { a: 'брать', b: 'взять' }, { a: 'прощать', b: 'простить' }, { a: 'читать', b: 'прочитать' }], answer: [0, 1, 2, 3], explanation: T('Os dois primeiros pares usam outra raiz, o terceiro outro sufixo, o último um prefixo.') },
  ],
};
