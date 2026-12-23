import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Fazer perguntas'),
  subtitle: T('だれですか (dare desu ka)'),
  section: T('O verbo'),
  bibleRef: ['JHN.21.17', 'JHN.20.15', 'MAT.2.2'],
  body: C(`Para perguntar, o japonês não muda a ordem das palavras. Basta pôr {か} (ka) no fim.

## Sim ou não

{これは水です} (kore wa mizu desu) é «isto é água». {これは水ですか} (kore wa mizu desu ka) é «isto é água?». A escrita formal termina com ponto, sem precisar do sinal de interrogação.

## Com palavra de pergunta

A palavra que pergunta fica no lugar da resposta. {だれ} (dare) «quem», {何} (nani) «o quê», {どこ} (doko) «onde», {いつ} (itsu) «quando», {なぜ} (naze) «por quê». Assim, {だれを見ましたか} (dare o mimashita ka) é «quem você viu?».

## Na Bíblia

Aparece {か} logo depois do verbo simples, ou {のか} (no ka), que pede uma explicação: {なぜ泣いているのか} (naze naite iru no ka) «por que estás chorando?».

## Responder

{はい} (hai) é «sim» e {いいえ} (iie) é «não». Muitas vezes se repete o verbo: {行きますか} (ikimasu ka) «você vai?» recebe {はい、行きます} (hai, ikimasu) «sim, vou».`),
  vocab: [
    V('か', 'か', 'ka, marca a pergunta'),
    V('何', '何', 'nani, o quê'),
    V('いつ', 'いつ', 'itsu, quando'),
    V('なぜ', 'なぜ', 'naze, por quê'),
    V('はい', 'はい', 'hai, sim'),
    V('いいえ', 'いいえ', 'iie, não'),
    V('女', '女', 'onna, mulher'),
    V('泣く', '泣く', 'naku, chorar'),
    V('王', '王', 'ō, rei'),
  ],
  rules: [
    { n: '1', text: T('Pergunta: frase + {か} (ka).') },
    { n: '2', text: T('A palavra que pergunta fica no lugar da resposta.') },
    { n: '3', text: T('{のか} (no ka) pede uma explicação.') },
  ],
  notes: [
    { label: T('{はい} (hai) a uma pergunta negativa'), text: T('{はい} (hai) quer dizer «é como você disse». A {知りませんか} (shirimasen ka) «você não sabe?», a resposta {はい、知りません} (hai, shirimasen) é «isso mesmo, não sei».') },
  ],
  examples: [
    { text: 'わたしを愛するか', translit: 'Watashi o aisuru ka.', gloss: T('Tu me amas?') },
    { text: '女よ、なぜ泣いているのか。だれを捜しているのか', translit: 'Onna yo, naze naite iru no ka. Dare o sagashite iru no ka.', gloss: T('Mulher, por que choras? A quem procuras?') },
    { text: 'どこにおられますか', translit: 'Doko ni oraremasu ka.', gloss: T('Onde está ele?') },
  ],
  tables: [
    { caption: T('Palavras de pergunta'), head: [T('Japonês'), T('Leitura'), T('Sentido')], rows: [['だれ', 'dare', T('quem')], ['何', 'nani', T('o quê')], ['どこ', 'doko', T('onde')], ['いつ', 'itsu', T('quando')], ['なぜ', 'naze', T('por quê')], ['どう', 'dō', T('como')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se pergunta «isto é água?»?'), options: [T('ですかこれは水 (desu ka kore wa mizu)'), T('これは水ですか (kore wa mizu desu ka)'), T('これは水です (kore wa mizu desu)')], answer: 1, explanation: T('A ordem não muda; {か} (ka) entra no fim.') },
  exercises: [
    { kind: 'fill', prompt: T('«Você vai?»: {行きます} (ikimasu) ___. Uma letra de hiragana.'), answer: 'か', hint: T('Fecha a frase e marca a pergunta.'), explanation: T('{か} (ka) no fim transforma a afirmação em pergunta.') },
    { kind: 'choose', prompt: T('Perguntam {知りませんか} (shirimasen ka) e alguém diz {はい、知りません} (hai, shirimasen). O que essa pessoa quer dizer?'), options: [T('que sabe'), T('que não sabe'), T('que não vai')], answer: 1, explanation: T('{はい} (hai) confirma a frase negativa: é isso, não sei.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'だれ (dare)', b: T('quem') }, { a: 'どこ (doko)', b: T('onde') }, { a: 'いつ (itsu)', b: T('quando') }, { a: 'なぜ (naze)', b: T('por quê') }], answer: [0, 1, 2, 3], explanation: T('Todas ficam no lugar onde estaria a resposta.') },
  ],
};
