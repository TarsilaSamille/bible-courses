import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('は (wa) e が (ga)'),
  subtitle: T('言があった。言は… (kotoba ga atta. kotoba wa…)'),
  section: T('Partículas'),
  bibleRef: ['JHN.1.1', 'JHN.6.35', '1JN.4.10'],
  body: C(`As duas partículas podem ficar depois de quem faz a ação, mas dizem coisas diferentes.

## {は} (wa): o assunto

{は} apresenta aquilo de que se vai falar, em geral algo já conhecido. É como «quanto a». A informação nova vem depois dele: {神は愛である} (Kami wa ai de aru) «Deus é amor».

## {が} (ga): quem é

{が} aponta quem faz ou o que existe, muitas vezes como informação nova. Por isso a palavra de pergunta leva {が}: {だれが来ましたか} (dare ga kimashita ka) «quem veio?». A resposta também: {ヨハネが来ました} (Yohane ga kimashita) «João veio».

## João 1:1 mostra os dois

{初めに言があった} (hajime ni kotoba ga atta) põe a Palavra em cena, com {が}. A frase seguinte já a conhece: {言は神と共にあった} (kotoba wa Kami to tomo ni atta).

## {は} para contraste

{は} também opõe duas coisas: {水はあるが、パンはない} (mizu wa aru ga, pan wa nai) «água há, mas pão não». O {が} depois do verbo é outra palavra: «mas».

## Dentro de uma descrição

Na frase que descreve um nome, quem age leva {が}, não {は}: {神が造った人} (Kami ga tsukutta hito) «a pessoa que Deus fez».`),
  vocab: [
    V('は', 'は', 'wa, marca o assunto'),
    V('が', 'が', 'ga, marca quem age ou existe'),
    V('初め', '初め', 'hajime, princípio'),
    V('言', '言', 'kotoba, a Palavra (João 1)'),
    V('共に', '共に', 'tomo ni, junto'),
    V('罪', '罪', 'tsumi, pecado'),
    V('痛い', '痛い', 'itai, dolorido'),
    V('頭', '頭', 'atama, cabeça'),
  ],
  rules: [
    { n: '1', text: T('Assunto conhecido: {は} (wa).') },
    { n: '2', text: T('Pergunta e resposta sobre «quem»: {が} (ga).') },
    { n: '3', text: T('Contraste entre duas coisas: {は} (wa).') },
  ],
  notes: [
    { label: T('As duas na mesma frase'), text: T('{わたしは頭が痛い} (watashi wa atama ga itai) é «estou com dor de cabeça»: o assunto sou eu, e o que dói é a cabeça.') },
  ],
  examples: [
    { text: '初めに言があった。言は神と共にあった', translit: 'Hajime ni kotoba ga atta. Kotoba wa Kami to tomo ni atta.', gloss: T('No princípio havia a Palavra. A Palavra estava com Deus.') },
    { text: 'わたしが命のパンである', translit: 'Watashi ga inochi no pan de aru.', gloss: T('Eu é que sou o pão da vida.') },
    { text: 'わたしたちが神を愛したのではなく、神がわたしたちを愛して', translit: 'Watashitachi ga Kami o aishita no de wa naku, Kami ga watashitachi o aishite.', gloss: T('Não fomos nós que amamos a Deus, foi Deus que nos amou.') },
  ],
  tables: [
    { caption: T('Quando usar'), head: [T('Situação'), T('Partícula'), T('Exemplo')], rows: [[T('assunto conhecido'), 'は (wa)', '神は愛である (Kami wa ai de aru)'], [T('algo entra em cena'), 'が (ga)', '光があった (hikari ga atta)'], [T('pergunta «quem?»'), 'が (ga)', 'だれが来ましたか (dare ga kimashita ka)'], [T('contraste'), 'は (wa)', '水はある (mizu wa aru)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Alguém pergunta {だれが来ましたか} (dare ga kimashita ka) «quem veio?». Qual é a resposta natural?'), options: [T('ヨハネは来ました (Yohane wa kimashita)'), T('ヨハネを来ました (Yohane o kimashita)'), T('ヨハネが来ました (Yohane ga kimashita)')], answer: 2, explanation: T('«João» é a informação nova pedida pela pergunta, por isso leva {が} (ga).') },
  exercises: [
    { kind: 'fill', prompt: T('«Quem veio?»: {だれ} (dare) ___ {来ましたか} (kimashita ka). Uma letra de hiragana.'), answer: 'が', hint: T('A palavra de pergunta não pode ser o assunto já conhecido.'), explanation: T('Quem age é desconhecido, então {だれ} (dare) leva {が} (ga).') },
    { kind: 'choose', prompt: T('Por que a segunda frase de João 1:1 diz {言は} (kotoba wa), e não {言が} (kotoba ga)?'), options: [T('porque a frase é uma pergunta'), T('porque a Palavra recebe a ação'), T('porque a Palavra já foi apresentada')], answer: 2, explanation: T('A primeira frase a põe em cena com {が} (ga); depois ela é o assunto conhecido.') },
    { kind: 'match', prompt: T('Ligue a partícula ao seu papel.'), pairs: [{ a: 'は (wa)', b: T('assunto conhecido') }, { a: 'が (ga)', b: T('quem age, informação nova') }, { a: 'を (o)', b: T('o que recebe a ação') }, { a: 'の (no)', b: T('o dono') }], answer: [0, 1, 2, 3], explanation: T('Cada partícula vem logo depois do nome e mostra o papel dele.') },
  ],
};
