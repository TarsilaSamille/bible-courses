import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Sujeito e predicado'),
  subtitle: T('Jesus chorou. Disse Deus.'),
  section: T('A oração e seus termos'),
  bibleRef: ['JHN.11.35', 'GEN.1.1', 'PSA.23.6'],
  body: C(`Uma oração se organiza em torno de um verbo. Seus dois termos essenciais são o sujeito e o predicado.

## O sujeito

É o termo com que o verbo concorda. Ache o verbo e pergunte quem ou o quê: em {a luz resplandece nas trevas}, o que resplandece? {a luz}. O resto, {resplandece nas trevas}, é o predicado: aquilo que se declara.

## O núcleo

É a palavra principal do sujeito. Em {a tua palavra permanece}, o núcleo é {palavra}. Com um núcleo, o sujeito é simples; com dois ou mais, composto: {a bondade e a misericórdia}.

## O sujeito depois do verbo

A ordem pode mudar. Em {criou Deus os céus}, quem criou foi {Deus}: ele é o sujeito, embora venha depois.

## O sujeito oculto

Às vezes a terminação do verbo já diz quem é. Em {pequei}, só pode ser {eu}. A escola chama esse sujeito de oculto ou desinencial.`),
  vocab: [
    V('oração', 'oração', 'enunciado organizado em torno de um verbo'),
    V('sujeito', 'sujeito', 'termo com que o verbo concorda'),
    V('predicado', 'predicado', 'aquilo que se declara do sujeito'),
    V('núcleo', 'núcleo', 'palavra principal de um termo'),
    V('chorar', 'chorar', 'derramar lágrimas'),
    V('criou', 'criar', 'fez existir'),
    V('bondade', 'bondade', 'qualidade de quem é bom'),
    V('misericórdia', 'misericórdia', 'compaixão que perdoa'),
    V('pequei', 'pecar', 'cometi pecado'),
  ],
  rules: [
    { n: '1', text: T('Sujeito é o termo com que o verbo concorda, esteja antes ou depois dele.') },
    { n: '2', text: T('Um núcleo: sujeito simples. Dois ou mais: sujeito composto.') },
    { n: '3', text: T('Sujeito oculto: não aparece, mas a terminação do verbo o mostra.') },
  ],
  notes: [
    { label: T('O que não vale como regra'), text: T('O sujeito nem sempre pratica a ação. Em {o mundo foi feito por ele}, o sujeito é {o mundo}, que recebe a ação. O que decide é a concordância com o verbo.') },
  ],
  examples: [
    { text: 'Jesus chorou', gloss: T('Sujeito: «Jesus». Predicado: «chorou».') },
    { text: 'No princípio, criou Deus os céus e a terra', gloss: T('Sujeito: «Deus», depois do verbo. O resto é o predicado.') },
    { text: 'a bondade e a misericórdia me seguirão', gloss: T('Sujeito composto, com dois núcleos: «bondade» e «misericórdia».') },
  ],
  tables: [
    { caption: T('Ache o sujeito'), head: [T('Oração'), T('Sujeito'), T('Tipo')], rows: [['Jesus chorou.', 'Jesus', T('simples')], ['Disse Deus: Haja luz.', 'Deus', T('simples, depois do verbo')], ['O céu e a terra passarão.', 'o céu e a terra', T('composto')], ['Pequei contra o céu.', '(eu)', T('oculto')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {perto está o Senhor}, qual é o sujeito?'), options: [T('o Senhor'), T('perto'), T('está')], answer: 0, explanation: T('Quem está perto? {o Senhor}. Ele vem depois do verbo, mas o verbo concorda com ele.') },
  exercises: [
    { kind: 'fill', prompt: T('O sujeito oculto de {cremos em Deus} é o pronome ___.'), answer: 'nós', hint: T('Olhe a terminação {-mos}.'), explanation: T('A desinência {-mos} é da primeira pessoa do plural.') },
    { kind: 'choose', prompt: T('O sujeito de {a fé e o amor permanecem} é:'), options: [T('composto'), T('simples'), T('oculto')], answer: 0, explanation: T('Há dois núcleos, {fé} e {amor}, e o verbo vai ao plural.') },
    { kind: 'match', prompt: T('Ligue a oração ao seu sujeito.'), pairs: [{ a: 'Disse Deus.', b: 'Deus' }, { a: 'Chegaram os pastores.', b: 'os pastores' }, { a: 'Creio na promessa.', b: T('eu, oculto') }, { a: 'Vieste cedo.', b: T('tu, oculto') }], answer: [0, 1, 2, 3], explanation: T('Nas duas últimas, só a terminação do verbo mostra a pessoa.') },
  ],
};
