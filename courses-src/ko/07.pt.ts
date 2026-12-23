import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('O tom do verbo: três finais'),
  subtitle: T('가요, 갑니다, 간다'),
  section: T('O verbo'),
  bibleRef: ['JHN.1.1', 'JHN.1.4', 'JHN.14.6'],
  body: C(`Em coreano, o final do verbo mostra o tom da conversa. A mesma ação, «ir», pode ter três finais, conforme a quem se fala.

## O tom educado do dia a dia

É a terminação que você já conhece: {가요} (gayo), {먹어요} (meogeoyo). Serve na loja, na rua, com colegas.

## O tom formal

Em discursos, notícias, cultos e apresentações usa-se {-습니다} (-seumnida) depois de consoante e {-ㅂ니다} (-mnida) depois de vogal: {먹습니다} (meokseumnida), {갑니다} (gamnida). A pergunta troca {다} (da) por {까} (kka): {갑니까?} (gamnikka?).

## O tom de livro

Jornais, livros e diários usam {-다} (-da). Nos verbos de ação há {-ㄴ다} (-nda) depois de vogal e {-는다} (-neunda) depois de consoante: {간다} (ganda), {먹는다} (meongneunda).

## O verbo «ser»

«Ser» é {이다} (ida) e se cola ao nome. No tom educado: {책이에요} (chaegieyo) «é um livro», depois de consoante, e {친구예요} (chinguyeyo) «é um amigo», depois de vogal. No formal: {책입니다} (chaegimnida). No de livro: {책이다} (chaegida).`),
  vocab: [
    V('이다', '이다', 'ser'),
    V('갑니다', '가다', 'vai (formal)'),
    V('먹습니다', '먹다', 'come (formal)'),
    V('말하다', '말하다', 'falar, dizer'),
    V('배우다', '배우다', 'aprender'),
    V('길', '길', 'caminho'),
    V('진리', '진리', 'verdade'),
    V('생명', '생명', 'vida'),
    V('한국어', '한국어', 'língua coreana'),
    V('성경', '성경', 'Bíblia'),
  ],
  rules: [
    { n: '1', text: T('Dia a dia: {-아요/-어요}. Formal: {-ㅂ니다/-습니다}. Livro: {-다}.') },
    { n: '2', text: T('{-습니다} depois de consoante, {-ㅂ니다} depois de vogal.') },
    { n: '3', text: T('«Ser» educado: {-이에요} depois de consoante, {-예요} depois de vogal.') },
  ],
  notes: [
    { label: T('O tom da Bíblia antiga'), text: T('A versão KRV, de 1961, usa finais solenes que não são da conversa de hoje: {-라} (-ra) e {-니라} (-nira). {빛이라} (bichira) equivale a {빛이다} (bichida), «é a luz». Aprenda a reconhecê-los, não a falar assim.') },
  ],
  examples: [
    { text: '저는 한국어를 배웁니다.', translit: 'jeoneun hangugeoreul baeumnida.', gloss: T('Eu aprendo coreano.') },
    { text: '이 생명은 사람들의 빛이라', translit: 'i saengmyeongeun saramdeurui bichira', gloss: T('Esta vida é a luz das pessoas.') },
    { text: '내가 곧 길이요 진리요 생명이니', translit: 'naega got giriyo jilliyo saengmyeongini', gloss: T('Eu sou o caminho, a verdade e a vida.') },
  ],
  tables: [
    { caption: T('Os três tons no presente'), head: [T('Verbo'), T('Dia a dia'), 'Formal', T('Livro')], rows: [['가다 (gada)', '가요 (gayo)', '갑니다 (gamnida)', '간다 (ganda)'], ['먹다 (meokda)', '먹어요 (meogeoyo)', '먹습니다 (meokseumnida)', '먹는다 (meongneunda)'], ['하다 (hada)', '해요 (haeyo)', '합니다 (hamnida)', '한다 (handa)'], ['책이다 (chaegida)', '책이에요 (chaegieyo)', '책입니다 (chaegimnida)', '책이다 (chaegida)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Num discurso formal, «(eu) leio» é:'), options: [T('읽는다'), T('읽습니다'), T('읽어요')], answer: 1, explanation: T('{-습니다} (-seumnida) é o final formal depois de consoante. {읽는다} (ingneunda) é de livro e {읽어요} (ilgeoyo) é do dia a dia.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva {오다} (oda) «vir» no tom formal: 친구가 ___. («O amigo vem.»)'), answer: '옵니다', hint: T('O radical termina em vogal.'), explanation: T('Depois de vogal, {ㅂ} (p) entra embaixo do radical e vem {니다} (nida): {옵니다} (omnida).') },
    { kind: 'choose', prompt: T('Como se diz «é um amigo», no tom do dia a dia?'), options: [T('친구이에요'), T('친구예요'), T('친구입니다')], answer: 1, explanation: T('{친구} (chingu) termina em vogal e pede {예요} (yeyo). {친구입니다} (chinguimnida) está certo, mas é formal.') },
    { kind: 'match', prompt: T('Ligue a forma ao tom.'), pairs: [{ a: '가요', b: T('conversa do dia a dia') }, { a: '갑니다', b: T('discurso formal') }, { a: '간다', b: T('livro ou diário') }], answer: [0, 1, 2], explanation: T('A ação é a mesma; muda só a relação com quem ouve ou lê.') },
  ],
};
