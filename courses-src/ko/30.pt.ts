import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Leitura: 1 Tessalonicenses 5.16-18'),
  subtitle: T('항상 기뻐하라 쉬지 말고 기도하라'),
  section: T('Leituras'),
  bibleRef: ['1TH.5.16-18'],
  body: C(`São três ordens curtas e uma explicação. O sujeito não aparece: a ordem já supõe «vocês».

## Versículo 16

{항상 기뻐하라} (hangsang gippeohara) «alegrem-se sempre». {항상} «sempre» vem antes do verbo. {기뻐하라} é {기뻐하다} (gippeohada) «alegrar-se» com o final de ordem {-라} (-ra).

## Versículo 17

{쉬지 말고 기도하라} (swiji malgo gidohara) «orem sem parar». {쉬다} (swida) é «descansar, parar». {-지 말고} (-ji malgo) junta a proibição de {말다} (malda) com {-고} (-go) «e»: «não parem, e orem». O segundo verbo é {기도하다} (gidohada) «orar».

## Versículo 18, a ordem

{범사에 감사하라} (beomsae gamsahara) «deem graças em tudo». {범사} (beomsa) quer dizer «todas as coisas»; {에} (e) mostra em que situação.

## Versículo 18, a razão

{이는} «isto» é o tema e retoma o que foi dito. A frase fecha com {하나님의 뜻이니라} (hananimui tteusinira) «é a vontade de Deus»: {의} (ui) liga Deus a {뜻} (tteut) «vontade», e {이니라} é «ser» no tom solene. No meio está {너희를 향하신} (neohuireul hyanghasin) «dirigida a vocês», que descreve {뜻} (tteut) e leva a marca de respeito {-시-} (-si-), porque a vontade é de Deus.`),
  vocab: [
    V('항상', '항상', 'sempre'),
    V('기뻐하다', '기뻐하다', 'alegrar-se'),
    V('쉬다', '쉬다', 'descansar, parar'),
    V('기도하다', '기도하다', 'orar'),
    V('범사', '범사', 'todas as coisas (literário)'),
    V('감사하다', '감사하다', 'agradecer'),
    V('그리스도', '그리스도', 'Cristo'),
    V('안', '안', 'parte de dentro'),
    V('향하다', '향하다', 'dirigir-se a'),
    V('뜻', '뜻', 'vontade'),
  ],
  rules: [
    { n: '1', text: T('{-(으)라}: ordem no tom da Bíblia e dos textos escritos.') },
    { n: '2', text: T('{-지 말고} + ordem: «não faça isso, e faça aquilo».') },
    { n: '3', text: T('{안에서}: «dentro de, em».') },
  ],
  notes: [
    { label: T('Como se diria hoje'), text: T('A mesma mensagem dita a um grupo: {항상 기뻐하세요. 쉬지 말고 기도하세요. 모든 일에 감사하세요.} (hangsang gippeohaseyo. swiji malgo gidohaseyo. modeun ire gamsahaseyo.) O final {-세요} (-seyo) transforma a ordem em pedido educado.') },
  ],
  examples: [
    { text: '항상 기뻐하라', translit: 'hangsang gippeohara', gloss: T('Alegrai-vos sempre.') },
    { text: '쉬지 말고 기도하라', translit: 'swiji malgo gidohara', gloss: T('Orai sem parar.') },
    { text: '범사에 감사하라', translit: 'beomsae gamsahara', gloss: T('Dai graças em tudo.') },
    { text: '너희를 향하신 하나님의 뜻이니라', translit: 'neohuireul hyanghasin hananimui tteusinira', gloss: T('É a vontade de Deus para vós.') },
  ],
  tables: [
    { caption: T('O versículo 18 em partes'), head: [T('Texto'), T('Partes'), T('Sentido')], rows: [['범사에 (beomsae)', T('nome + {에}'), T('em tudo')], ['감사하라 (gamsahara)', T('verbo + ordem'), T('dai graças')], ['이는 (ineun)', T('«isto» + tema'), T('isto')], ['그리스도 예수 안에서 (geuriseudo yesu aneseo)', T('nome + «dentro» + {에서}'), T('em Cristo Jesus')], ['너희를 향하신 (neohuireul hyanghasin)', T('objeto + verbo que descreve'), T('dirigida a vós')], ['하나님의 뜻이니라 (hananimui tteusinira)', T('dono + nome + «ser»'), T('é a vontade de Deus')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {쉬지 말고 기도하라} (swiji malgo gidohara), qual ação é proibida?'), options: [T('parar'), T('orar'), T('agradecer')], answer: 0, explanation: T('{-지 말고} (-ji malgo) se junta a {쉬다} (swida) «parar»; {기도하라} (gidohara) é a ordem positiva.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva {감사하다} (gamsahada) «agradecer» como ordem no tom da KRV: 범사에 ___.'), answer: '감사하라', hint: T('Troque {-다} (-da) pelo final de ordem de {기뻐하라} (gippeohara).'), explanation: T('O final de ordem é {-라} (-ra), junto ao radical {감사하} (gamsaha).') },
    { kind: 'choose', prompt: T('Por que {향하신} (hyanghasin) tem {시}?'), options: [T('por respeito a Deus'), T('por respeito a «vocês»'), T('para mostrar futuro')], answer: 0, explanation: T('A palavra descreve a vontade de Deus, e a honra vai para ele.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '항상', b: T('sempre') }, { a: '범사', b: T('todas as coisas') }, { a: '뜻', b: T('vontade') }, { a: '안', b: T('dentro') }], answer: [0, 1, 2, 3], explanation: T('Neste texto, {안} (an) é o nome «parte de dentro», e não a negação.') },
  ],
};
