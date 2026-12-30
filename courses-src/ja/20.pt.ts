import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Passiva e causativa'),
  subtitle: T('呼ばれる (yobareru), 飲ませる (nomaseru)'),
  section: T('O verbo'),
  bibleRef: ['MAT.5.9', 'MAT.7.7', 'JHN.4.7'],
  body: C(`Duas terminações mudam o papel de cada pessoa na ação. A passiva diz que alguém recebe a ação. A causativa diz que alguém faz ou deixa outro agir.

## A passiva

Grupo 1: a vogal vira a e entra {れる} (reru). {呼ぶ} (yobu) «chamar» dá {呼ばれる} (yobareru) «ser chamado»; {救う} (sukuu) «salvar» dá {救われる} (sukuwareru) «ser salvo». Grupo 2: {られる} (rareru), como {与えられる} (ataerareru) «ser dado». {する} (suru) dá {される} (sareru) e {来る} (kuru) dá {来られる} (korareru).

Quem age leva {に} (ni) ou, em texto formal, {によって} (ni yotte).

## A causativa

Grupo 1: vogal a e {せる} (seru). {飲む} (nomu) «beber» dá {飲ませる} (nomaseru) «dar de beber». Grupo 2: {させる} (saseru), como {食べさせる} (tabesaseru) «dar de comer». {する} (suru) dá {させる} (saseru) e {来る} (kuru) dá {来させる} (kosaseru).

## Passiva ou respeito?

A terminação da passiva é também a do respeito. {神は言われた} (Kami wa iwareta) é «Deus disse». Veja quem é o centro da frase: se é alguém honrado que age, é respeito.`),
  vocab: [
    V('呼ぶ', '呼ぶ', 'yobu, chamar'),
    V('救う', '救う', 'sukuu, salvar'),
    V('呼ばれる', '呼ぶ', 'yobareru, ser chamado'),
    V('与えられる', '与える', 'ataerareru, ser dado'),
    V('飲ませる', '飲む', 'nomaseru, dar de beber'),
    V('食べさせる', '食べる', 'tabesaseru, dar de comer'),
    V('求める', '求める', 'motomeru, pedir, buscar'),
    V('平和', '平和', 'heiwa, paz'),
    V('母', '母', 'haha, mãe'),
  ],
  rules: [
    { n: '1', text: T('Passiva: a + {れる} (reru) no grupo 1, {られる} (rareru) no grupo 2.') },
    { n: '2', text: T('Causativa: a + {せる} (seru) no grupo 1, {させる} (saseru) no grupo 2.') },
    { n: '3', text: T('Na passiva, quem age leva {に} (ni).') },
  ],
  notes: [
    { label: T('Em {う} (u), entra w'), text: T('Os verbos em {う} (u) fazem wa, como na negativa: {言う} (iu), {言わない} (iwanai), {言われる} (iwareru), {言わせる} (iwaseru).') },
  ],
  examples: [
    { text: '彼らは神の子と呼ばれるであろう', translit: 'Karera wa Kami no ko to yobareru de arō.', gloss: T('Eles serão chamados filhos de Deus.') },
    { text: '求めよ、そうすれば、与えられるであろう', translit: 'Motomeyo, sō sureba, ataerareru de arō.', gloss: T('Pedi, e vos será dado.') },
    { text: '水を飲ませて下さい', translit: 'Mizu o nomasete kudasai.', gloss: T('Dá-me de beber.') },
  ],
  tables: [
    { caption: T('Passiva e causativa'), head: [T('Dicionário'), T('Passiva'), T('Causativa')], rows: [['呼ぶ (yobu)', '呼ばれる (yobareru)', '呼ばせる (yobaseru)'], ['飲む (nomu)', '飲まれる (nomareru)', '飲ませる (nomaseru)'], ['言う (iu)', '言われる (iwareru)', '言わせる (iwaseru)'], ['食べる (taberu)', '食べられる (taberareru)', '食べさせる (tabesaseru)'], ['する (suru)', 'される (sareru)', 'させる (saseru)'], ['来る (kuru)', '来られる (korareru)', '来させる (kosaseru)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ser chamado», de {呼ぶ} (yobu), é:'), options: [T('呼ばせる (yobaseru)'), T('呼ばない (yobanai)'), T('呼ばれる (yobareru)')], answer: 2, explanation: T('{れる} (reru) faz a passiva; {せる} (seru) faz a causativa; {ない} (nai) nega.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {救う} (sukuu) «salvar» na passiva, forma simples do presente, em hiragana: ___'), answer: ['すくわれる', '救われる'], hint: T('É do grupo 1 e termina em {う} (u), então entra w.'), explanation: T('{う} (u) vira {わ} (wa) e entra {れる} (reru): {救われる} (sukuwareru) «ser salvo».') },
    { kind: 'choose', prompt: T('Em {母は子供にパンを食べさせる} (haha wa kodomo ni pan o tabesaseru), quem come?'), options: [T('a mãe'), T('ninguém'), T('a criança')], answer: 2, explanation: T('Na causativa, {は} (wa) mostra quem provoca a ação e {に} (ni) mostra quem a realiza.') },
    { kind: 'match', prompt: T('Ligue a forma ao sentido.'), pairs: [{ a: '飲む (nomu)', b: T('beber') }, { a: '飲まれる (nomareru)', b: T('ser bebido') }, { a: '飲ませる (nomaseru)', b: T('dar de beber') }, { a: '飲まない (nomanai)', b: T('não beber') }], answer: [0, 1, 2, 3], explanation: T('As três formas longas saem da mesma base, noma.') },
  ],
};
