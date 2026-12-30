import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Pasiva y causativa'),
  subtitle: T('呼ばれる (yobareru), 飲ませる (nomaseru)'),
  section: T('El verbo'),
  bibleRef: ['MAT.5.9', 'MAT.7.7', 'JHN.4.7'],
  body: C(`Dos terminaciones cambian el papel de cada persona en la acción. La pasiva dice que alguien recibe la acción. La causativa dice que alguien hace o deja que otro actúe.

## La pasiva

Grupo 1: la vocal pasa a a y entra {れる} (reru). {呼ぶ} (yobu) «llamar» da {呼ばれる} (yobareru) «ser llamado»; {救う} (sukuu) «salvar» da {救われる} (sukuwareru) «ser salvo». Grupo 2: {られる} (rareru), como {与えられる} (ataerareru) «ser dado». {する} (suru) da {される} (sareru) y {来る} (kuru) da {来られる} (korareru).

Quien actúa lleva {に} (ni) o, en texto formal, {によって} (ni yotte).

## La causativa

Grupo 1: vocal a y {せる} (seru). {飲む} (nomu) «beber» da {飲ませる} (nomaseru) «dar de beber». Grupo 2: {させる} (saseru), como {食べさせる} (tabesaseru) «dar de comer». {する} (suru) da {させる} (saseru) y {来る} (kuru) da {来させる} (kosaseru).

## ¿Pasiva o respeto?

La terminación de la pasiva es también la del respeto. {神は言われた} (Kami wa iwareta) es «Dios dijo». Mira quién es el centro de la frase: si es alguien honrado que actúa, es respeto.`),
  vocab: [
    V('呼ぶ', '呼ぶ', 'yobu, llamar'),
    V('救う', '救う', 'sukuu, salvar'),
    V('呼ばれる', '呼ぶ', 'yobareru, ser llamado'),
    V('与えられる', '与える', 'ataerareru, ser dado'),
    V('飲ませる', '飲む', 'nomaseru, dar de beber'),
    V('食べさせる', '食べる', 'tabesaseru, dar de comer'),
    V('求める', '求める', 'motomeru, pedir, buscar'),
    V('平和', '平和', 'heiwa, paz'),
    V('母', '母', 'haha, madre'),
  ],
  rules: [
    { n: '1', text: T('Pasiva: a + {れる} (reru) en el grupo 1, {られる} (rareru) en el grupo 2.') },
    { n: '2', text: T('Causativa: a + {せる} (seru) en el grupo 1, {させる} (saseru) en el grupo 2.') },
    { n: '3', text: T('En la pasiva, quien actúa lleva {に} (ni).') },
  ],
  notes: [
    { label: T('En {う} (u), entra w'), text: T('Los verbos en {う} (u) hacen wa, como en la negativa: {言う} (iu), {言わない} (iwanai), {言われる} (iwareru), {言わせる} (iwaseru).') },
  ],
  examples: [
    { text: '彼らは神の子と呼ばれるであろう', translit: 'Karera wa Kami no ko to yobareru de arō.', gloss: T('Ellos serán llamados hijos de Dios.') },
    { text: '求めよ、そうすれば、与えられるであろう', translit: 'Motomeyo, sō sureba, ataerareru de arō.', gloss: T('Pedid, y se os dará.') },
    { text: '水を飲ませて下さい', translit: 'Mizu o nomasete kudasai.', gloss: T('Dame de beber.') },
  ],
  tables: [
    { caption: T('Pasiva y causativa'), head: [T('Diccionario'), T('Pasiva'), T('Causativa')], rows: [['呼ぶ (yobu)', '呼ばれる (yobareru)', '呼ばせる (yobaseru)'], ['飲む (nomu)', '飲まれる (nomareru)', '飲ませる (nomaseru)'], ['言う (iu)', '言われる (iwareru)', '言わせる (iwaseru)'], ['食べる (taberu)', '食べられる (taberareru)', '食べさせる (tabesaseru)'], ['する (suru)', 'される (sareru)', 'させる (saseru)'], ['来る (kuru)', '来られる (korareru)', '来させる (kosaseru)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ser llamado», de {呼ぶ} (yobu), es:'), options: [T('呼ばせる (yobaseru)'), T('呼ばない (yobanai)'), T('呼ばれる (yobareru)')], answer: 2, explanation: T('{れる} (reru) hace la pasiva; {せる} (seru) hace la causativa; {ない} (nai) niega.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {救う} (sukuu) «salvar» en la pasiva, forma simple del presente, en hiragana: ___'), answer: ['すくわれる', '救われる'], hint: T('Es del grupo 1 y termina en {う} (u), así que entra w.'), explanation: T('{う} (u) pasa a {わ} (wa) y entra {れる} (reru): {救われる} (sukuwareru) «ser salvo».') },
    { kind: 'choose', prompt: T('En {母は子供にパンを食べさせる} (haha wa kodomo ni pan o tabesaseru), ¿quién come?'), options: [T('la madre'), T('nadie'), T('el niño')], answer: 2, explanation: T('En la causativa, {は} (wa) muestra quién provoca la acción y {に} (ni) muestra quién la realiza.') },
    { kind: 'match', prompt: T('Une la forma con su sentido.'), pairs: [{ a: '飲む (nomu)', b: T('beber') }, { a: '飲まれる (nomareru)', b: T('ser bebido') }, { a: '飲ませる (nomaseru)', b: T('dar de beber') }, { a: '飲まない (nomanai)', b: T('no beber') }], answer: [0, 1, 2, 3], explanation: T('Las tres formas largas salen de la misma base, noma.') },
  ],
};
