import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('A língua antiga na Bíblia'),
  subtitle: T('なり (nari), わが (waga), 愛せよ (aiseyo)'),
  section: T('Leituras'),
  bibleRef: ['PSA.1.1', 'MAT.22.39', 'JHN.20.28'],
  body: C(`Até a primeira metade do século 20, muitos textos formais japoneses usavam uma língua escrita própria, o {文語} (bungo). As Bíblias modernas guardam restos dela.

## Ler chinês em japonês

Por séculos, textos cultos vieram em chinês. O leitor japonês os lia na ordem da sua própria língua, com marcas ao lado dos kanji. Esse método se liga ao {漢文} (kanbun), «texto chinês». Em chinês o verbo vem antes do objeto: {読書} (dokusho) tem «ler» e depois «livro». Em japonês fica {書を読む} (sho o yomu), com o verbo no fim.

## Terminações antigas

{なり} (nari) é o antigo {である} (de aru) «é». {ず} (zu) nega, como {ない} (nai): {歩まず} (ayumazu) «não anda». {せよ} (seyo) é a ordem de {する} (suru): {愛せよ} (aiseyo) «ama!».

## Palavras antigas

{わが} (waga) é «meu», como {わたしの} (watashi no): {わが神} (waga Kami) «meu Deus». {悪しき} (ashiki) é o antigo {悪い} (warui) «mau».

## Por que ficaram

O som antigo soa solene, e muitos leitores já conheciam essas frases de cor.`),
  vocab: [
    V('文語', '文語', 'bungo, língua literária antiga'),
    V('漢文', '漢文', 'kanbun, texto em chinês clássico'),
    V('わが', 'わが', 'waga, meu (literário)'),
    V('悪い', '悪い', 'warui, mau'),
    V('歩む', '歩む', 'ayumu, caminhar (literário)'),
    V('隣り人', '隣り人', 'tonaribito, próximo'),
    V('自分', '自分', 'jibun, si mesmo'),
    V('書', '書', 'sho, escrito, livro (formal)'),
  ],
  rules: [
    { n: '1', text: T('{なり} (nari) antigo: {である} (de aru) hoje.') },
    { n: '2', text: T('{ず} (zu) no fim do verbo nega.') },
    { n: '3', text: T('{せよ} (seyo) dá uma ordem.') },
  ],
  notes: [
    { label: T('João 1:1 na tradução de 1917'), text: T('Ela diz {言は神なりき} (kotoba wa Kami nariki). O {き} (ki) final é o passado antigo: «a Palavra era Deus». A versão moderna diz {言は神であった} (kotoba wa Kami de atta).') },
  ],
  examples: [
    { text: 'わが主よ、わが神よ', translit: 'Waga Shu yo, waga Kami yo.', gloss: T('Meu Senhor e meu Deus!') },
    { text: '自分を愛するようにあなたの隣り人を愛せよ', translit: 'Jibun o aisuru yō ni anata no tonaribito o aiseyo.', gloss: T('Ama o teu próximo como a ti mesmo.') },
    { text: '悪しき者のはかりごとに歩まず', translit: 'Ashiki mono no hakarigoto ni ayumazu.', gloss: T('Não anda segundo os planos dos maus.') },
  ],
  tables: [
    { caption: T('Antigo e atual'), head: [T('Antigo'), T('Atual'), T('Sentido')], rows: [['なり (nari)', 'である (de aru)', T('é')], ['歩まず (ayumazu)', '歩まない (ayumanai)', T('não caminha')], ['愛せよ (aiseyo)', '愛しなさい (aishinasai)', T('ama!')], ['わが (waga)', 'わたしの (watashi no)', T('meu')], ['悪しき (ashiki)', '悪い (warui)', T('mau')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{歩まず} (ayumazu) quer dizer:'), options: [T('caminha'), T('caminha!'), T('não caminha')], answer: 2, explanation: T('{ず} (zu) é a negativa antiga, igual em sentido a {ない} (nai).') },
  exercises: [
    { kind: 'fill', prompt: T('Qual palavra de três letras de hiragana, nas Bíblias modernas, faz o papel do antigo {なり} (nari) «é»? {神は愛} (Kami wa ai) ___'), answer: 'である', hint: T('É a forma escrita do verbo «ser», no presente.'), explanation: T('{神は愛である} (Kami wa ai de aru) é como se lê em 1 João 4:8.') },
    { kind: 'choose', prompt: T('Ao ler um texto chinês em japonês, para onde vai o verbo?'), options: [T('para o começo da frase'), T('não muda de lugar'), T('para depois do objeto')], answer: 2, explanation: T('O chinês põe o verbo antes do objeto; o japonês o leva para o fim.') },
    { kind: 'match', prompt: T('Ligue a forma antiga à atual.'), pairs: [{ a: 'なり (nari)', b: 'である (de aru)' }, { a: 'わが (waga)', b: 'わたしの (watashi no)' }, { a: '愛せよ (aiseyo)', b: '愛しなさい (aishinasai)' }, { a: '悪しき (ashiki)', b: '悪い (warui)' }], answer: [0, 1, 2, 3], explanation: T('Cada par tem o mesmo sentido; muda a época e o tom.') },
  ],
};
