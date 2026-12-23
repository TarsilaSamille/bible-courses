import { C, T, V } from '../shared.mts';

export default {
  id: 33,
  title: T('Perguntar'),
  subtitle: T('Qui cherches-tu? Où est cet homme?'),
  section: T('Indefinidos e perguntas'),
  bibleRef: ['JHN.20.15', 'JHN.9.12', 'MAT.16.15', 'JHN.21.16'],
  body: C(`O francês tem três jeitos de perguntar, do mais simples ao mais cuidado.

## Três modos

Só com a voz, na conversa: {tu viens?} «vens?». Com {est-ce que} na frente, sem mudar mais nada: {est-ce que tu viens?}. Com inversão, na escrita e na fala cuidada: {viens-tu?}. A Segond usa muito a inversão.

## A inversão

O pronome vai para depois do verbo, com hífen. Entre duas vogais entra um {-t-}: {parle-t-il?}, {a-t-elle?}. Se o sujeito é um nome, ele fica na frente e um pronome o repete: {Pierre vient-il?}. Depois de palavras como {où}, o próprio nome pode vir depois do verbo, sem hífen: {où est cet homme?}.

## As palavras

{qui} «quem», {que} «o que», {où} «onde», {quand} «quando», {comment} «como», {pourquoi} «por que», {combien} «quanto, quantos». Depois delas vem {est-ce que} ou a inversão: {où est-ce que tu vas?}, {où vas-tu?}. Se {qui} é o sujeito, o verbo vem logo depois: {qui parle?} «quem fala?».

Depois de preposição, {que} vira {quoi}: {de quoi parles-tu?} «de que falas?».

## Qual

{quel} concorda: {quel livre}, {quelle voix}, {quels}, {quelles}. Também vai com {être}: {quel est ton nom?} «qual é o teu nome?».`),
  vocab: [
    V('comment', 'comment', 'como'),
    V('pourquoi', 'pourquoi', 'por que'),
    V('combien', 'combien', 'quanto, quantos'),
    V('quoi', 'quoi', 'que, o quê'),
    V('quel', 'quel', 'qual, que'),
    V('parce que', 'parce que', 'porque'),
    V('question', 'question', 'pergunta'),
    V('réponse', 'réponse', 'resposta'),
    V('oui', 'oui', 'sim'),
    V('non', 'non', 'não'),
  ],
  rules: [
    { n: '1', text: T('Voz, {est-ce que} ou inversão: um só de cada vez.') },
    { n: '2', text: T('Verbo terminado em vogal + {il}, {elle}, {on}: põe-se {-t-}.') },
    { n: '3', text: T('{quel} concorda com o nome; {quoi} vem depois de preposição.') },
  ],
  notes: [
    { label: T('Sim depois de um não'), text: T('Para responder «sim» a uma pergunta negativa, usa-se {si}, não {oui}: {tu ne viens pas?}, {si, je viens}.') },
  ],
  examples: [
    { text: 'Femme, pourquoi pleures-tu? Qui cherches-tu?', gloss: T('Mulher, por que choras? A quem procuras?') },
    { text: 'Où est cet homme?', gloss: T('Onde está esse homem?') },
    { text: 'qui dites-vous que je suis?', gloss: T('Quem dizeis que eu sou?') },
    { text: 'Simon, fils de Jonas, m’aimes-tu?', gloss: T('Simão, filho de Jonas, tu me amas?') },
  ],
  tables: [
    { caption: T('A mesma pergunta'), head: [T('Modo'), T('Sim ou não'), T('Com palavra')], rows: [[T('voz'), 'Tu viens?', 'Tu vas où?'], ['est-ce que', 'Est-ce que tu viens?', 'Où est-ce que tu vas?'], [T('inversão'), 'Viens-tu?', 'Où vas-tu?']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual pergunta está bem formada?'), options: [T('Où est-ce que tu vas?'), T('Où est-ce que vas-tu?'), T('Où tu vas-tu?')], answer: 0, explanation: T('Com {est-ce que}, a ordem fica normal. Não se junta com a inversão.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Marie, ___ pleures-tu?» («Maria, por que choras?»).'), answer: 'pourquoi', hint: T('Pergunta pela causa.'), explanation: T('{pourquoi} pergunta a causa, e a resposta começa muitas vezes com {parce que}.') },
    { kind: 'choose', prompt: T('«Ele fala?», com inversão, é:'), options: [T('Parle-t-il?'), T('Parle-il?'), T('Parles-il?')], answer: 0, explanation: T('O verbo termina em vogal e o pronome começa com vogal: entra o {-t-}.') },
    { kind: 'match', prompt: T('Ligue a pergunta à resposta.'), pairs: [{ a: 'Où est-il?', b: 'À Jérusalem' }, { a: 'Quand vient-il?', b: 'Demain' }, { a: 'Qui parle?', b: 'Pierre' }, { a: 'Combien de fils a-t-il?', b: 'Deux' }], answer: [0, 1, 2, 3], explanation: T('{où} pede lugar, {quand} tempo, {qui} pessoa e {combien} quantidade.') },
  ],
};
