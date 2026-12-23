import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Todas as partículas e Mateus 5.14-16'),
  subtitle: T('너희는 세상의 빛이라'),
  section: T('Leituras'),
  bibleRef: ['MAT.5.14', 'MAT.5.16'],
  body: C(`Dois versículos de Mateus reúnem quase tudo o que você aprendeu sobre partículas.

## Versículo 14, primeira parte

{너희는 세상의 빛이라} (neohuineun sesangui bichira) «vocês são a luz do mundo». {너희는} é o tema, {세상의} é «do mundo» e {빛이라} é «é luz», com {-라} (-ra) solene.

## Versículo 14, segunda parte

{산위에 있는 동네가 숨기우지 못할 것이요} (sanwie inneun dongnega sumgiuji motal geosiyo) «a cidade que está sobre um monte não pode ficar escondida». {산위에 있는} descreve {동네} (dongne) «cidade, povoado», que é o sujeito, com {가} (ga). {-지 못할} (-ji motal) é a negação de possibilidade.

## Versículo 16

{너희 빛을 사람 앞에 비취게 하여} (neohui bicheul saram ape bichwige hayeo) «fazendo brilhar a luz de vocês diante das pessoas». {빛을} é o objeto; {앞에} é «diante de». {-게 하다} (-ge hada) quer dizer «fazer que». Depois, {너희 착한 행실을 보고} (neohui chakan haengsireul bogo) «vendo as boas obras de vocês». {하늘에 계신 너희 아버지께} (haneure gyesin neohui abeojikke) é «ao Pai de vocês, que está no céu»: {에} para o lugar, {께} para quem recebe a honra. {영광을 돌리게 하라} (yeonggwangeul dollige hara) é «façam que deem glória».

## Um método de leitura

Ache o verbo no fim, depois as partículas e, por último, o que descreve cada nome.`),
  vocab: [
    V('앞', '앞', 'frente'),
    V('비취다', '비취다', 'brilhar, iluminar (grafia antiga)'),
    V('착하다', '착하다', 'ser bom, bondoso'),
    V('행실', '행실', 'conduta, obras'),
    V('영광', '영광', 'glória'),
    V('돌리다', '돌리다', 'dar, devolver'),
    V('숨기다', '숨기다', 'esconder'),
    V('위', '위', 'em cima, parte de cima'),
    V('동네', '동네', 'povoado'),
    V('등불', '등불', 'lâmpada, luz de lamparina'),
  ],
  rules: [
    { n: '1', text: T('Verbo primeiro: ele está no fim da frase.') },
    { n: '2', text: T('Depois as partículas: elas dão o papel de cada nome.') },
    { n: '3', text: T('{-게 하다}: fazer que algo aconteça.') },
  ],
  notes: [
    { label: T('«Ser» e «estar» de Deus'), text: T('Em {하늘에 계신 아버지} (haneure gyesin abeoji) «Pai que está no céu», usa-se {계시다} (gyesida), a forma de respeito de {있다} (itda). É assim que começa o Pai-Nosso em Mateus 6.9: {하늘에 계신 우리 아버지여} (haneure gyesin uri abeojiyeo).') },
  ],
  examples: [
    { text: '너희는 세상의 빛이라', translit: 'neohuineun sesangui bichira', gloss: T('Vós sois a luz do mundo.') },
    { text: '너희 빛을 사람 앞에 비취게 하여', translit: 'neohui bicheul saram ape bichwige hayeo', gloss: T('Fazendo brilhar a vossa luz diante das pessoas.') },
    { text: '하늘에 계신 너희 아버지께 영광을 돌리게 하라', translit: 'haneure gyesin neohui abeojikke yeonggwangeul dollige hara', gloss: T('Fazei que deem glória ao vosso Pai que está no céu.') },
  ],
  tables: [
    { caption: T('As partículas reunidas'), head: [T('Partícula'), T('Função'), T('Exemplo')], rows: [['은/는', T('tema, contraste'), '너희는 (neohuineun)'], ['이/가', T('sujeito'), '동네가 (dongnega)'], ['을/를', T('objeto'), '빛을 (bicheul)'], ['의 (ui)', T('dono'), '세상의 (sesangui)'], ['에 (e)', T('lugar, destino, tempo'), '하늘에 (haneure)'], ['에서 (eseo)', T('lugar da ação, origem'), '집에서 (jibeseo)'], ['에게, 한테 (ege, hante)', T('a alguém'), '친구에게 (chinguege)'], ['께 (kke)', T('a alguém, com respeito'), '아버지께 (abeojikke)'], ['께서 (kkeseo)', T('sujeito, com respeito'), '예수께서 (yesukkeseo)'], ['(으)로', T('rumo, meio'), '길로 (gillo)'], ['부터, 까지 (buteo, kkaji)', T('desde, até'), '지금부터 (jigeumbuteo)'], ['과/와, 하고 (gwa/wa, hago)', T('e, com'), '하늘과 땅 (haneulgwa ttang)'], ['도, 만, 마다 (do, man, mada)', T('também, só, cada'), '너희도 (neohuido)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {아버지께 영광을 돌리다} (abeojikke yeonggwangeul dollida), quem recebe a glória?'), options: [T('as pessoas'), T('o Pai'), T('não se diz')], answer: 1, explanation: T('{께} (kke) marca, com respeito, a pessoa a quem algo é dado.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «luz» com a partícula de objeto, como no versículo 16: 너희 ___ 사람 앞에 비취게 하여.'), answer: '빛을', hint: T('O nome é {빛} (bit), com consoante final.'), explanation: T('Depois de consoante, o objeto leva {을} (eul): {빛을} (bicheul).') },
    { kind: 'choose', prompt: T('Em {산위에 있는 동네가} (sanwie inneun dongnega), qual é o sujeito?'), options: [T('산'), T('동네'), T('위')], answer: 1, explanation: T('{가} está em {동네} (dongne); {산위에 있는} só descreve onde a cidade fica.') },
    { kind: 'match', prompt: T('Ligue a palavra à função da sua partícula.'), pairs: [{ a: '너희는', b: T('tema') }, { a: '빛을', b: T('objeto') }, { a: '세상의', b: T('dono') }, { a: '하늘에', b: T('lugar') }], answer: [0, 1, 2, 3], explanation: T('Com as partículas na mão, a frase se abre peça por peça.') },
  ],
};
