import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('As palavras de pergunta'),
  subtitle: T('¿quién?, ¿qué?, ¿cuál?, ¿dónde?'),
  section: T('Os pronomes'),
  bibleRef: ['JHN.20.13', 'LUK.10.29', 'EXO.3.13', 'JHN.20.15'],
  body: C(`As palavras de pergunta levam acento, e a pergunta se abre com {¿} e se fecha com {?}.

## Pessoas e coisas

{¿quién?} «quem», plural {¿quiénes?}. {¿qué?} «que, o quê»: {¿qué dices?} «que dizes?».

## qué ou cuál

{¿qué es?} pede uma definição: {¿qué es la verdad?} «que é a verdade?». {¿cuál es?} pede para escolher ou identificar: {¿cuál es su nombre?} «qual é o nome dele?». Antes de um nome, o geral é {qué}: {¿qué libro lees?} «que livro lês?».

## Circunstâncias

{¿dónde?} «onde», {¿adónde?} «aonde», {¿cuándo?} «quando», {¿cómo?} «como», {¿por qué?} «por quê». {¿cuánto?} «quanto» concorda: {¿cuántos años?} «quantos anos?».

## A preposição vai na frente

{¿A quién buscas?} «a quem procuras?», {¿De dónde eres?} «de onde és?».

## Pergunta dentro da frase

O acento continua: {no sé dónde está} «não sei onde está». As mesmas palavras servem para exclamar: {¡Qué día!} «que dia!».`),
  vocab: [
    V('quién', 'quién', 'quem'),
    V('qué', 'qué', 'que, o quê'),
    V('cuál', 'cuál', 'qual'),
    V('cuándo', 'cuándo', 'quando'),
    V('cómo', 'cómo', 'como'),
    V('cuánto', 'cuánto', 'quanto'),
    V('por qué', 'por qué', 'por quê'),
    V('adónde', 'adónde', 'aonde'),
    V('preguntar', 'preguntar', 'perguntar'),
    V('pregunta', 'pregunta', 'pergunta'),
  ],
  rules: [
    { n: '1', text: T('Na pergunta, direta ou indireta, essas palavras levam acento.') },
    { n: '2', text: T('{¿qué es?} define; {¿cuál es?} identifica.') },
    { n: '3', text: T('A preposição abre a pergunta: {¿con quién?}, {¿de dónde?}.') },
  ],
  notes: [
    { label: T('Pergunta e resposta'), text: T('{¿por qué?}, duas palavras com acento, pergunta; {porque}, uma palavra sem acento, responde: {¿Por qué lloras? Porque estoy solo}.') },
  ],
  examples: [
    { text: 'Mujer, ¿por qué lloras?', gloss: T('Mulher, por que choras?') },
    { text: '¿Y quién es mi prójimo?', gloss: T('E quem é o meu próximo?') },
    { text: '¿Cuál es su nombre?', gloss: T('Qual é o nome dele?') },
  ],
  tables: [
    { caption: T('Perguntar'), head: [T('Palavra'), T('Pergunta por')], rows: [['¿quién?', T('pessoa')], ['¿qué?', T('coisa, definição')], ['¿cuál?', T('escolha')], ['¿dónde?', T('lugar')], ['¿cuándo?', T('tempo')], ['¿cómo?', T('modo')], ['¿cuánto?', T('quantidade')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Para saber o nome de alguém, pergunta-se:'), options: [T('¿Cuál es su nombre?'), T('¿Qué es su nombre?'), T('¿Quién es su nombre?')], answer: 0, explanation: T('Pede-se identificar um nome entre muitos. {¿qué es?} pediria a definição de «nome».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «¿___ años tienes?» (quantidade).'), answer: 'cuántos', hint: T('Concorda com {años}.'), explanation: T('{años} é masculino plural, e a palavra de quantidade concorda com ele.') },
    { kind: 'choose', prompt: T('Qual frase está escrita corretamente?'), options: [T('No sé dónde está'), T('No sé donde está'), T('¿Donde está?')], answer: 0, explanation: T('Também na pergunta indireta {dónde} leva acento.') },
    { kind: 'match', prompt: T('Ligue a pergunta à resposta.'), pairs: [{ a: '¿Quién viene?', b: 'Pedro' }, { a: '¿Cuándo viene?', b: 'mañana' }, { a: '¿Dónde vive?', b: 'en la ciudad' }, { a: '¿Cómo está?', b: 'muy bien' }], answer: [0, 1, 2, 3], explanation: T('Cada palavra de pergunta pede um tipo de resposta: pessoa, tempo, lugar, modo.') },
  ],
};
