import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Dizer e citar'),
  subtitle: T('耶稣对他说：“……”'),
  section: T('O verbo'),
  bibleRef: ['JHN.14.5-6', 'MAT.16.15-16'],
  body: C(`As narrativas da Bíblia estão cheias de falas. O chinês as apresenta com poucas palavras.

## {说} (shuō) e com quem se fala

{说} (shuō) é «dizer». A pessoa que escuta vem antes do verbo, com {对} (duì): {耶稣对他说} (Yēsū duì tā shuō) «Jesus lhe disse». Não se põe a pessoa logo depois de {说} (shuō).

## Outros verbos

{告诉} (gàosu) é «contar, avisar» e, ao contrário de {说} (shuō), pede a pessoa logo depois: {我告诉你们} (wǒ gàosu nǐmen) «eu vos digo». {问} (wèn) é «perguntar»: {他问耶稣} (tā wèn Yēsū) «ele perguntou a Jesus». {回答} (huídá) é «responder», muitas vezes seguido de {说} (shuō): {彼得回答说} (Bǐdé huídá shuō).

## Chamar-se

{叫} (jiào) é «chamar, chamar-se»: {他叫约翰} (tā jiào Yuēhàn) «ele se chama João». Nas narrativas aparece {名叫} (míng jiào), «de nome».

## As aspas

Depois de {说} (shuō) vêm dois pontos e a fala entre aspas: {说：“……”} (shuō). Uma fala dentro da outra leva outro tipo de aspas; esta edição usa {『』}, e os livros da China continental, ‘ ’.`),
  vocab: [
    V('说', '说', 'dizer (shuō)'),
    V('对', '对', 'a, para (pessoa) (duì)'),
    V('告诉', '告诉', 'contar, avisar (gàosu)'),
    V('问', '问', 'perguntar (wèn)'),
    V('回答', '回答', 'responder (huídá)'),
    V('叫', '叫', 'chamar, chamar-se (jiào)'),
    V('名叫', '名叫', 'de nome, chamado (míng jiào)'),
    V('话', '话', 'palavra, fala (huà)'),
    V('请', '请', 'por favor; pedir (qǐng)'),
    V('基督', '基督', 'Cristo (Jīdū)'),
  ],
  rules: [
    { n: '1', text: T('{对} (duì) + pessoa + {说} (shuō).') },
    { n: '2', text: T('{告诉} (gàosu) + pessoa, sem {对} (duì).') },
    { n: '3', text: T('Depois de {说} (shuō): dois pontos e aspas.') },
  ],
  notes: [
    { label: T('«Em verdade vos digo»'), text: T('Em João, Jesus repete {我实实在在地告诉你们} (wǒ shíshí-zàizài de gàosu nǐmen). {实在} (shízài) é «de fato», e a repetição dá solenidade.') },
  ],
  examples: [
    { text: '耶稣说：“你们说我是谁？”', translit: 'Yēsū shuō: "Nǐmen shuō wǒ shì shéi?"', gloss: T('Jesus disse: «E vós, quem dizeis que eu sou?»') },
    { text: '多马对他说', translit: 'Duōmǎ duì tā shuō', gloss: T('Tomé lhe disse') },
    { text: '我实实在在地告诉你们，信的人有永生。', translit: 'Wǒ shíshí-zàizài de gàosu nǐmen, xìn de rén yǒu yǒngshēng.', gloss: T('Em verdade vos digo: quem crê tem vida eterna.') },
    { text: '他名叫约翰。', translit: 'Tā míng jiào Yuēhàn.', gloss: T('Ele se chama João.') },
  ],
  tables: [
    { caption: T('Onde fica a pessoa'), head: [T('Verbo'), T('Molde'), T('Sentido')], rows: [['说 (shuō)', '对他说 (duì tā shuō)', T('dizer-lhe')], ['告诉 (gàosu)', '告诉他 (gàosu tā)', T('contar-lhe')], ['问 (wèn)', '问他 (wèn tā)', T('perguntar-lhe')], ['回答 (huídá)', '回答他 (huídá tā)', T('responder-lhe')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Jesus lhe disse» é:'), options: [T('耶稣说他对 (Yēsū shuō tā duì)'), T('耶稣对他说 (Yēsū duì tā shuō)'), T('对耶稣他说 (duì Yēsū tā shuō)')], answer: 1, explanation: T('Quem escuta vem com {对} (duì) antes de {说} (shuō).') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «contar, avisar», em dois caracteres: «我___你们» («eu vos digo»).'), answer: ['告诉', '告訴'], hint: T('Este verbo pede a pessoa logo depois.'), explanation: T('{告诉} (gàosu) é seguido direto por {你们} (nǐmen), sem {对} (duì).') },
    { kind: 'choose', prompt: T('Que verbo pede {对} (duì) antes da pessoa?'), options: [T('告诉 (gàosu)'), T('说 (shuō)'), T('问 (wèn)')], answer: 1, explanation: T('{说} (shuō) não aceita a pessoa logo depois; {告诉} (gàosu) e {问} (wèn) aceitam.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: '问 (wèn)', b: T('perguntar') }, { a: '回答 (huídá)', b: T('responder') }, { a: '告诉 (gàosu)', b: T('contar') }, { a: '叫 (jiào)', b: T('chamar-se') }], answer: [0, 1, 2, 3], explanation: T('{问} (wèn), {叫} (jiào) e {告诉} (gàosu) trazem {口} (kǒu) «boca» em alguma parte.') },
  ],
};
