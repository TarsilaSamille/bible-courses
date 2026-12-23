import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('As peças do verbo em ordem'),
  subtitle: T('가 + 시 + 었 + 습니다'),
  section: T('O verbo'),
  bibleRef: ['JHN.3.16', 'JHN.1.2'],
  body: C(`Um verbo coreano longo é uma fila de peças pequenas, e a ordem delas é fixa.

## A fila

Primeiro o radical, depois o respeito {-시-} (-si-), depois o tempo {-었-} (-eot-), por fim o final de tom. {가} (ga) + {시} (si) + {었} (eot) + {습니다} (seumnida) se funde em {가셨습니다} (gasyeotseumnida) «foi», dito com respeito.

## A fusão de si e eo

{시} (si) + {어} (eo) vira {셔} (syeo). Por isso aparecem {가셨어요} (gasyeosseoyo), {하셨어요} (hasyeosseoyo), {읽으셨어요} (ilgeusyeosseoyo). Ao encontrar {셨} (syeot) num verbo, pense: respeito + passado.

## A peça -get-

{-겠-} (-get-) vem depois do respeito e do passado, antes do final. Mostra intenção ou suposição: {제가 하겠습니다} (jega hagetseumnida) «eu faço, pode deixar».

## Radicais que mudam

Alguns verbos trocam a última letra antes de vogal. {듣다} (deutda) «ouvir» dá {들어요} (deureoyo), {돕다} (dopda) «ajudar» dá {도와요} (dowayo), {부르다} (bureuda) «chamar» dá {불러요} (bulleoyo), {짓다} (jitda) «construir» dá {지어요} (jieoyo). Antes de consoante, voltam ao normal: {듣고} (deutgo), {돕고} (dopgo). Já o radical em {ㄹ} (l) perde essa letra antes de {ㄴ} (n), {ㅂ} (b) e {ㅅ} (s): {열다} (yeolda) «abrir» dá {엽니다} (yeomnida), e {알다} (alda) «saber» dá {아세요} (aseyo).`),
  vocab: [
    V('가셨습니다', '가다', 'foi (com respeito, formal)'),
    V('주셨습니다', '주다', 'deu (com respeito, formal)'),
    V('보내다', '보내다', 'enviar'),
    V('창조하다', '창조하다', 'criar'),
    V('돕다', '돕다', 'ajudar'),
    V('부르다', '부르다', 'chamar; cantar'),
    V('듣다', '듣다', 'ouvir'),
    V('짓다', '짓다', 'construir'),
    V('독생자', '독생자', 'filho unigênito'),
    V('구원하다', '구원하다', 'salvar'),
  ],
  rules: [
    { n: '1', text: T('Ordem: radical + respeito + tempo + {-겠-} + final.') },
    { n: '2', text: T('{-시-} + {-었-} = {-셨-}.') },
    { n: '3', text: T('Verbos como {듣다} mudam a última letra só antes de vogal.') },
  ],
  notes: [
    { label: T('Fazer um favor'), text: T('Verbo em {-아/-어} (-a/-eo) + {주다} (juda) quer dizer «fazer por alguém»: {읽어 주세요} (ilgeo juseyo) «leia para mim, por favor». É a maneira mais comum de pedir um favor.') },
  ],
  examples: [
    { text: '하나님께서 세상을 창조하셨습니다.', translit: 'hananimkkeseo sesangeul changjohasyeotseumnida.', gloss: T('Deus criou o mundo.') },
    { text: '독생자를 주셨으니', translit: 'doksaengjareul jusyeosseuni', gloss: T('Deu o seu Filho unigênito.') },
    { text: '그가 태초에 하나님과 함께 계셨고', translit: 'geuga taechoe hananimgwa hamkke gyesyeotgo', gloss: T('Ele estava com Deus no princípio.') },
  ],
  tables: [
    { caption: T('A fila de peças'), head: [T('Radical'), T('Respeito'), T('Passado'), T('Final'), T('Resultado')], rows: [['가 (ga)', '시 (si)', '었', '습니다 (seumnida)', '가셨습니다 (gasyeotseumnida)'], ['읽 (ik)', '으시 (eusi)', '었', '어요 (eoyo)', '읽으셨어요 (ilgeusyeosseoyo)'], ['하 (ha)', '시 (si)', '었', '다 (da)', '하셨다 (hasyeotda)'], ['가 (ga)', T('não há'), '았', '어요 (eoyo)', '갔어요 (gasseoyo)']] },
    { caption: T('Radicais que mudam antes de vogal'), head: [T('Dicionário'), T('Antes de vogal'), T('Antes de consoante')], rows: [['듣다 (deutda)', '들어요 (deureoyo)', '듣고 (deutgo)'], ['돕다 (dopda)', '도와요 (dowayo)', '돕고 (dopgo)'], ['부르다 (bureuda)', '불러요 (bulleoyo)', '부르고 (bureugo)'], ['짓다 (jitda)', '지어요 (jieoyo)', '짓고 (jitgo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('O que {셨} (syeot) mostra em {오셨어요} (osyeosseoyo)?'), options: [T('só futuro'), T('negação e passado'), T('respeito e passado')], answer: 2, explanation: T('É a fusão de {시} (si), de respeito, com {었} (eot), de passado.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva {하다} (hada) «fazer» com respeito e no passado, no tom do dia a dia: 목사님께서 말씀을 ___. («O pastor falou.»)'), answer: '하셨어요', hint: T('Radical + {시} (si) + passado + {어요} (eoyo).'), explanation: T('{하} (ha) + {시} (si) + {었어요} (eosseoyo) se funde em {하셨어요} (hasyeosseoyo).') },
    { kind: 'choose', prompt: T('Qual é o presente do dia a dia de {듣다} (deutda) «ouvir»?'), options: [T('듣어요'), T('듣아요'), T('들어요')], answer: 2, explanation: T('Antes de vogal, o {ㄷ} (d) deste verbo vira {ㄹ} (l).') },
    { kind: 'match', prompt: T('Ligue o verbo à forma do dia a dia.'), pairs: [{ a: '돕다', b: '도와요' }, { a: '부르다', b: '불러요' }, { a: '짓다', b: '지어요' }, { a: '주다', b: '줘요' }], answer: [0, 1, 2, 3], explanation: T('Os três primeiros mudam o radical; em {줘요} (jwoyo), as vogais só se juntam.') },
  ],
};
