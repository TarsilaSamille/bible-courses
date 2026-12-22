import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Leitura final: Marcos 4:35-41'),
  subtitle: T('Taci, càlmati!'),
  section: T('Leituras e revisão'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`A tempestade acalmada reúne o que o curso ensinou. Abra o texto na Nuova Riveduta e acompanhe.

## O convite

{Passiamo all’altra riva} «passemos para a outra margem»: imperativo com «nós», e {all’} é {a} + {l’}.

## A tempestade

{gettava le onde} «lançava as ondas», {si riempiva} «se enchia»: imperfeito, a cena em andamento. {Egli stava dormendo}: {stare} + gerúndio, o contraste do quadro.

## A ordem

{Taci} vem de {tacere} «calar»; {càlmati} é {calma} + {ti}. São ordens com «tu», ditas ao mar. O acento de {càlmati} só ajuda a ler: a força não sai do lugar quando o pronome se cola.

## O resultado

{Il vento cessò e si fece gran bonaccia}: {passato remoto}, dois fatos secos. {si fece} vem de {farsi} «tornar-se».

## A pergunta

{Chi è dunque costui} «quem é este, então»: {costui} é «este homem», e {al quale} «a quem» usa {il quale} com {a}.`),
  vocab: [
    V('riva', 'riva', 'margem'),
    V('barca', 'barca', 'barco'),
    V('onda', 'onda', 'onda'),
    V('gettare', 'gettare', 'lançar'),
    V('riempire', 'riempire', 'encher'),
    V('maestro', 'maestro', 'mestre'),
    V('calmare', 'calmare', 'acalmar'),
    V('cessare', 'cessare', 'cessar'),
    V('timore', 'timore', 'temor'),
    V('ubbidire', 'ubbidire', 'obedecer'),
  ],
  rules: [
    { n: '1', text: T('Imperfeito pinta a cena; {passato remoto} faz a história andar.') },
    { n: '2', text: T('Ordem com «tu» + pronome colado: {càlmati}.') },
    { n: '3', text: T('{ubbidire a}: por isso {al quale}.') },
  ],
  notes: [
    { label: T('Continue lendo'), text: T('O próximo passo é ler um Evangelho inteiro em italiano. Marcos é o mais curto e usa frases diretas.') },
  ],
  examples: [
    { text: 'Passiamo all’altra riva', gloss: T('Passemos para a outra margem.') },
    { text: 'Il vento cessò e si fece gran bonaccia', gloss: T('O vento cessou e houve grande bonança.') },
    { text: 'persino il vento e il mare ubbidiscono', gloss: T('Até o vento e o mar obedecem.') },
  ],
  tables: [
    { caption: T('Tempos da narrativa'), head: [T('Forma'), T('Tempo'), T('Função')], rows: [['si riempiva', 'imperfetto', T('cena')], ['stava dormendo', T('stare + gerúndio'), T('em andamento')], ['sgridò, cessò', 'passato remoto', T('fato')], ['taci, càlmati', T('imperativo'), T('ordem')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Quem recebe a ordem {càlmati}?'), options: [T('os discípulos'), T('o mar'), T('a multidão')], answer: 1, explanation: T('O texto diz {disse al mare}, e {ti} é «tu», um só.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Egli ___ dormendo» (stare, imperfetto).'), answer: 'stava', hint: T('Ação em andamento no passado, com «ele».'), explanation: T('{stare} no {imperfetto} + gerúndio: {stava dormendo} «estava dormindo».') },
    { kind: 'choose', prompt: T('Por que {si riempiva} e não {si riempì}?'), options: [T('porque foi num instante só'), T('porque o barco ia se enchendo'), T('porque é futuro')], answer: 1, explanation: T('O imperfeito mostra a ação em curso, sem fim.') },
    { kind: 'match', prompt: T('Ligue o italiano ao sentido.'), pairs: [{ a: 'onde', b: T('ondas') }, { a: 'barca', b: T('barco') }, { a: 'riva', b: T('margem') }, { a: 'timore', b: T('temor') }], answer: [0, 1, 2, 3], explanation: T('{onde} é o plural de {onda}, feminino em {-a}.') },
  ],
};
