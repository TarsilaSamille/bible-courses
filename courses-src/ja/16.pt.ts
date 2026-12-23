import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Ligar ações com て (te)'),
  subtitle: T('立って (tatte), 行って (itte), 食べて (tabete)'),
  section: T('O verbo'),
  bibleRef: ['JHN.5.8', 'LUK.15.18', 'REV.3.20'],
  body: C(`Numa sequência de ações, só o último verbo leva o tempo da frase. Os anteriores ficam na forma em {て} (te), que quer dizer mais ou menos «e».

## Como se faz

Tome o passado e troque {た} (ta) por {て} (te), ou {だ} (da) por {で} (de): {来た} (kita) dá {来て} (kite), {読んだ} (yonda) dá {読んで} (yonde), {行った} (itta) dá {行って} (itte).

## Uma ação depois da outra

{起きて歩く} (okite aruku) «levantar-se e andar». A ordem dos verbos segue a ordem dos fatos.

## Pedir

{て} (te) com {ください} (kudasai) é um pedido: {待ってください} (matte kudasai) «espere, por favor».

## Estar fazendo

{て} (te) com {いる} (iru) mostra ação em curso ou estado: {待っている} (matte iru) «está esperando».

## O jeito literário

Textos escritos ligam ações também com a base de {ます} (masu), sem {ます}: {取りあげ} (toriage) «toma e…», de {取りあげる} (toriageru). João 5:8 usa os dois jeitos na mesma frase.`),
  vocab: [
    V('立つ', '立つ', 'tatsu, pôr-se de pé'),
    V('取る', '取る', 'toru, pegar'),
    V('床', '床', 'toko, leito, esteira'),
    V('たたく', 'たたく', 'tataku, bater'),
    V('外', '外', 'soto, fora'),
    V('所', '所', 'tokoro, lugar'),
    V('ください', 'ください', 'kudasai, por favor, dê-me'),
    V('そして', 'そして', 'soshite, e, e então'),
  ],
  rules: [
    { n: '1', text: T('{た} (ta) vira {て} (te); {だ} (da) vira {で} (de).') },
    { n: '2', text: T('Pedido: {て} (te) + {ください} (kudasai).') },
    { n: '3', text: T('Ação em curso ou estado: {て} (te) + {いる} (iru).') },
  ],
  notes: [
    { label: T('A ordem com {なさい} (nasai)'), text: T('{なさい} (nasai) se junta à base de {ます} (masu): {歩きます} (arukimasu) dá {歩きなさい} (arukinasai) «anda!». É a ordem de quem tem autoridade, como pais e mestres.') },
  ],
  examples: [
    { text: '起きて、あなたの床を取りあげ、そして歩きなさい', translit: 'Okite, anata no toko o toriage, soshite arukinasai.', gloss: T('Levanta-te, toma o teu leito e anda.') },
    { text: '立って、父のところへ帰って', translit: 'Tatte, chichi no tokoro e kaette.', gloss: T('Vou me levantar, voltar para meu pai e…') },
    { text: 'わたしは戸の外に立って、たたいている', translit: 'Watashi wa to no soto ni tatte, tataite iru.', gloss: T('Estou de pé do lado de fora da porta e bato.') },
  ],
  tables: [
    { caption: T('Do dicionário ao て (te)'), head: [T('Dicionário'), T('Passado'), T('Forma em て (te)')], rows: [['言う (iu)', '言った (itta)', '言って (itte)'], ['読む (yomu)', '読んだ (yonda)', '読んで (yonde)'], ['書く (kaku)', '書いた (kaita)', '書いて (kaite)'], ['話す (hanasu)', '話した (hanashita)', '話して (hanashite)'], ['見る (miru)', '見た (mita)', '見て (mite)'], ['する (suru)', 'した (shita)', 'して (shite)'], ['来る (kuru)', '来た (kita)', '来て (kite)']] },
  ],
  exercise: { kind: 'choose', prompt: T('A forma em {て} (te) de {飲む} (nomu) «beber» é:'), options: [T('飲って (notte)'), T('飲んで (nonde)'), T('飲むて (nomute)')], answer: 1, explanation: T('O passado é {飲んだ} (nonda); {だ} (da) vira {で} (de).') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {行く} (iku) «ir» na forma que liga ações, em hiragana: ___'), answer: ['いって', '行って'], hint: T('Parta do passado, que é irregular.'), explanation: T('O passado é {行った} (itta), e {た} (ta) vira {て} (te).') },
    { kind: 'choose', prompt: T('{起きて歩く} (okite aruku) quer dizer:'), options: [T('andar e depois levantar-se'), T('levantar-se e depois andar'), T('levantar-se sem andar')], answer: 1, explanation: T('Os verbos ligados por {て} (te) seguem a ordem dos fatos.') },
    { kind: 'match', prompt: T('Ligue a forma ao sentido.'), pairs: [{ a: '待ってください (matte kudasai)', b: T('espere, por favor') }, { a: '待っている (matte iru)', b: T('está esperando') }, { a: '待った (matta)', b: T('esperou') }, { a: '待たない (matanai)', b: T('não espera') }], answer: [0, 1, 2, 3], explanation: T('Tudo sai do mesmo verbo, {待つ} (matsu) «esperar».') },
  ],
};
