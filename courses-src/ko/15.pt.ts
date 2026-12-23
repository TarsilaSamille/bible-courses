import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Perguntar, pedir, convidar'),
  subtitle: T('-아요?, -세요, -네요, -지요?'),
  section: T('A frase'),
  bibleRef: ['JHN.21.16', '1JN.4.7', 'JHN.13.34'],
  body: C(`O final do verbo também mostra a intenção: perguntar, pedir, convidar ou reagir.

## Perguntar

No dia a dia, basta subir a voz: {가요?} (gayo?). No tom formal, use {까} (kka): {갑니까?} (gamnikka?) «vai?».

## Pedir com educação

{-세요} (-seyo) depois de vogal e {-으세요} (-euseyo) depois de consoante: {앉으세요} (anjeuseyo) «sente-se, por favor». É a mesma forma de respeito que vem de {-시-} (-si-); o contexto mostra se é pedido ou descrição.

## Convidar

{-ㅂ시다} (-psida) depois de vogal e {-읍시다} (-eupsida) depois de consoante querem dizer «vamos…»: {기도합시다} (gidohapsida) «oremos». Muito usado por quem dirige um grupo. Entre conhecidos, {가요} (gayo) também pode ser «vamos».

## Reagir

{-네요} (-neyo) mostra surpresa ou descoberta: {비가 오네요} (biga oneyo) «olha, está chovendo». {-지요?} (-jiyo?), na fala {-죠?} (-jyo?), busca concordância: {좋지요?} (jochiyo?) «é bom, não é?».`),
  vocab: [
    V('앉으세요', '앉다', 'sente-se, por favor'),
    V('오세요', '오다', 'venha, por favor'),
    V('주다', '주다', 'dar'),
    V('서로', '서로', 'uns aos outros'),
    V('같이', '같이', 'junto'),
    V('노래하다', '노래하다', 'cantar'),
    V('질문', '질문', 'pergunta'),
    V('대답하다', '대답하다', 'responder'),
    V('들어오다', '들어오다', 'entrar'),
    V('정말', '정말', 'mesmo, de verdade'),
  ],
  rules: [
    { n: '1', text: T('Pedido: {-세요} ou {-으세요}.') },
    { n: '2', text: T('Convite: {-ㅂ시다} ou {-읍시다}.') },
    { n: '3', text: T('Pergunta formal: {다} vira {까}.') },
  ],
  notes: [
    { label: T('Um cuidado com {-ㅂ시다}'), text: T('Dito a uma só pessoa mais velha, {-ㅂ시다} pode soar pouco respeitoso. É mais seguro perguntar: {같이 갈까요?} (gachi galkkayo?) «vamos juntos?».') },
  ],
  examples: [
    { text: '네가 나를 사랑하느냐', translit: 'nega nareul saranghaneunya', gloss: T('Tu me amas?') },
    { text: '우리가 서로 사랑하자', translit: 'uriga seoro saranghaja', gloss: T('Amemos uns aos outros.') },
    { text: '서로 사랑하라', translit: 'seoro saranghara', gloss: T('Amai-vos uns aos outros.') },
    { text: '여기 앉으세요.', translit: 'yeogi anjeuseyo.', gloss: T('Sente-se aqui, por favor.') },
  ],
  tables: [
    { caption: T('A mesma intenção hoje e na KRV'), head: [T('Intenção'), T('Hoje'), T('Na KRV')], rows: [[T('pergunta'), '사랑합니까? (saranghamnikka?)', '사랑하느냐 (saranghaneunya)'], [T('pedido, ordem'), '사랑하세요 (saranghaseyo)', '사랑하라 (saranghara)'], [T('convite'), '사랑합시다 (saranghapsida)', '사랑하자 (saranghaja)'], [T('afirmação'), '사랑합니다 (saranghamnida)', '사랑하느니라 (saranghaneunira)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se convida um grupo a orar?'), options: [T('기도합시다'), T('기도합니다'), T('기도합니까?')], answer: 0, explanation: T('{-ㅂ시다} é «vamos». Os outros dois são afirmação e pergunta.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva {오다} (oda) «vir» como pedido educado, com {-세요} (-seyo): 교회에 ___. («Venha à igreja, por favor.»)'), answer: '오세요', hint: T('O radical termina em vogal.'), explanation: T('Depois de vogal, junta-se {-세요} (-seyo) direto ao radical {오} (o).') },
    { kind: 'choose', prompt: T('Você percebe agora que está chovendo e comenta. O que diz?'), options: [T('비가 오네요'), T('비가 옵시다'), T('비가 오지 마세요')], answer: 0, explanation: T('{-네요} (-neyo) mostra que você acabou de perceber algo.') },
    { kind: 'match', prompt: T('Ligue a forma à intenção.'), pairs: [{ a: '읽습니까?', b: T('pergunta') }, { a: '읽으세요', b: T('pedido') }, { a: '읽읍시다', b: T('convite') }, { a: '읽네요', b: T('surpresa') }], answer: [0, 1, 2, 3], explanation: T('O verbo é o mesmo, {읽다} (ikda) «ler»; o final dá a intenção.') },
  ],
};
