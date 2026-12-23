import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Leitura: o Pai-Nosso e os termos acessórios'),
  subtitle: T('O pão nosso de cada dia dá-nos hoje'),
  section: T('A oração e seus termos'),
  bibleRef: ['MAT.6.9-13', 'LUK.1.32'],
  body: C(`Mateus 6.9-13 mostra bem os adjuntos, o vocativo e a ordem livre da frase.

## O vocativo

{Pai nosso, que estás nos céus} chama a Deus. Não é sujeito nem objeto: fica fora da estrutura da oração.

## Sujeitos depois do verbo

Em {venha o teu Reino}, o que deve vir? {o teu Reino} é o sujeito. Em {santificado seja o teu nome} e {seja feita a tua vontade}, a voz é passiva, e o sujeito também vem depois.

## O objeto na frente

{O pão nosso de cada dia dá-nos hoje} começa pelo objeto direto. O sujeito é oculto, {tu}. {nos} é objeto indireto. {hoje} é adjunto adverbial de tempo.

## Os adjuntos adnominais

Dentro do objeto, o núcleo é {pão}. {o}, {nosso} e {de cada dia} giram em torno dele: são adjuntos adnominais.

## O aposto

O Pai-Nosso não tem aposto. Lucas 1.32 tem: {o trono de Davi, seu pai}. {seu pai} explica quem é Davi.`),
  vocab: [
    V('pai', 'pai', 'aquele que gera ou cria'),
    V('céus', 'céu', 'morada de Deus'),
    V('santificado', 'santificar', 'tratado como santo'),
    V('venha', 'vir', 'chegue'),
    V('reino', 'reino', 'governo de um rei'),
    V('vontade', 'vontade', 'aquilo que se quer'),
    V('dívida', 'dívida', 'o que se deve'),
    V('trono', 'trono', 'assento do rei'),
    V('nome', 'nome', 'palavra que designa alguém'),
  ],
  rules: [
    { n: '1', text: T('Adjunto adnominal: acompanha um substantivo. Adjunto adverbial: dá a circunstância do verbo.') },
    { n: '2', text: T('O aposto explica um nome e em geral fica entre vírgulas.') },
    { n: '3', text: T('O vocativo chama e não pertence ao sujeito nem ao predicado.') },
  ],
  notes: [
    { label: T('{nos} e {nós} no texto'), text: T('Em {perdoa-nos as nossas dívidas, assim como nós perdoamos}, {nos} completa o verbo e {nós}, com acento, é o sujeito. {perdoamos} está no presente do indicativo.') },
  ],
  examples: [
    { text: 'Pai nosso, que estás nos céus', gloss: T('Vocativo; «nosso» é adjunto adnominal de «Pai».') },
    { text: 'O pão nosso de cada dia dá-nos hoje', gloss: T('Objeto direto antes do verbo; «hoje» é adjunto adverbial.') },
    { text: 'lhe dará o trono de Davi, seu pai', gloss: T('«Seu pai» é aposto de «Davi».') },
  ],
  tables: [
    { caption: T('Mateus 6, termo a termo'), head: [T('Palavras'), T('Função')], rows: [['Pai nosso', T('vocativo')], ['o teu Reino', T('sujeito de «venha»')], ['a tua vontade', T('sujeito de «seja feita»')], ['o pão nosso de cada dia', T('objeto direto de «dá»')], ['hoje', T('adjunto adverbial de tempo')], ['na terra', T('adjunto adverbial de lugar')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {venha o teu Reino}, {o teu Reino} é:'), options: [T('vocativo'), T('sujeito'), T('objeto direto')], answer: 1, explanation: T('É o Reino que deve vir. O sujeito está depois do verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('O sujeito oculto de {livra-nos do mal} é o pronome ___.'), answer: 'tu', hint: T('Quem ora se dirige a uma só pessoa, na segunda do singular.'), explanation: T('{livra} é o imperativo de {tu}. Com {vós} seria {livrai}.') },
    { kind: 'choose', prompt: T('Em {o pão nosso}, {nosso} é:'), options: [T('aposto'), T('adjunto adnominal'), T('objeto indireto')], answer: 1, explanation: T('O possessivo acompanha o substantivo {pão}, dentro do mesmo termo.') },
    { kind: 'match', prompt: T('Ligue as palavras à sua função.'), pairs: [{ a: 'hoje (dá-nos hoje)', b: T('adjunto adverbial') }, { a: 'de cada dia (pão de cada dia)', b: T('adjunto adnominal') }, { a: 'seu pai (Davi, seu pai)', b: T('aposto') }, { a: 'Pai nosso (Pai nosso, livra-nos)', b: T('vocativo') }], answer: [0, 1, 2, 3], explanation: T('{hoje} se liga ao verbo; {de cada dia} e {seu pai} se ligam a nomes; {Pai nosso} chama.') },
  ],
};
