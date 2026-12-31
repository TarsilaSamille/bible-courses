import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('O futuro'),
  subtitle: T('je parlerai, il viendra, nous serons'),
  section: T('Os verbos'),
  bibleRef: ['PSA.23.6', 'MAT.22.39', 'MAT.5.8', 'LUK.15.18'],
  body: C(`O futuro francês se forma como o nosso: infinitivo mais um final que vem do verbo «haver», em francês {avoir}.

## A forma

{parler} dá {je parlerai}, {tu parleras}, {il parlera}, {nous parlerons}, {vous parlerez}, {ils parleront}. Verbos em {-re} perdem o {-e}: {rendre}, {je rendrai}.

## Raízes irregulares

Os finais são os mesmos, mas a raiz muda: {être}, {je serai}; {avoir}, {j’aurai}; {aller}, {j’irai}; {faire}, {je ferai}; {venir}, {je viendrai}; {voir}, {je verrai}; {pouvoir}, {je pourrai}; {vouloir}, {je voudrai}; {savoir}, {je saurai}; {devoir}, {je devrai}.

## Dois futuros

{je vais parler} é mais comum na conversa para algo próximo. {je parlerai} serve para promessas e previsões, e domina na Bíblia.

O futuro também dá ordens solenes: {Tu aimeras ton prochain} «Amarás o teu próximo».

## Depois de quand

Se a frase fala do futuro, {quand} leva futuro: {quand il viendra} «quando ele vier». Em português usamos o subjuntivo.`),
  vocab: [
    V('habiter', 'habiter', 'morar'),
    V('prochain', 'prochain', 'próximo'),
    V('promesse', 'promesse', 'promessa'),
    V('manquer', 'manquer', 'faltar'),
    V('suivre', 'suivre', 'seguir'),
    V('boire', 'boire', 'beber'),
    V('donner', 'donner', 'dar'),
    V('régner', 'régner', 'reinar'),
    V('règne', 'règne', 'reino, reinado'),
    V('fin', 'fin', 'fim'),
  ],
  rules: [
    { n: '1', text: T('Infinitivo + {-ai}, {-as}, {-a}, {-ons}, {-ez}, {-ont}.') },
    { n: '2', text: T('Irregulares: só muda a raiz, que termina em {r}.') },
    { n: '3', text: T('{quand} + futuro, quando se fala do que virá.') },
  ],
  notes: [
    { label: T('si não leva futuro'), text: T('Com {si} «se», a condição fica no presente: {si tu crois, tu verras} «se creres, verás». O futuro vai só na outra parte.') },
  ],
  examples: [
    { text: 'j’habiterai dans la maison de l’Éternel', gloss: T('Morarei na casa do Eterno.') },
    { text: 'Tu aimeras ton prochain comme toi-même', gloss: T('Amarás o teu próximo como a ti mesmo.') },
    { text: 'Je me lèverai, j’irai vers mon père', gloss: T('Eu me levantarei, irei para meu pai.') },
    { text: 'ils verront Dieu', gloss: T('Eles verão a Deus.') },
  ],
  tables: [
    { caption: T('Futuro'), head: [T('Pessoa'), 'parler', 'être', 'avoir', 'aller'], rows: [['je, j’', 'parlerai', 'serai', 'aurai', 'irai'], ['tu', 'parleras', 'seras', 'auras', 'iras'], ['il, elle', 'parlera', 'sera', 'aura', 'ira'], ['nous', 'parlerons', 'serons', 'aurons', 'irons'], ['vous', 'parlerez', 'serez', 'aurez', 'irez'], ['ils, elles', 'parleront', 'seront', 'auront', 'iront']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele virá» é:'), options: [T('il viendra'), T('il venira'), T('il vient')], answer: 0, explanation: T('A raiz do futuro de {venir} é {viendr-}. {il vient} é presente.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Ils ___ libres» (être, futuro).'), answer: 'seront', hint: T('A raiz é a mesma de {je serai}.'), explanation: T('Raiz {ser-} mais o final de «eles», {-ont}.') },
    { kind: 'choose', prompt: T('«Quando ele vier, falarei» é:'), options: [T('Quand il viendra, je parlerai'), T('Quand il venait, je parlerai'), T('Quand il viendra, je parlais')], answer: 0, explanation: T('Os dois fatos estão no futuro, e aqui {quand} pede o futuro.') },
    { kind: 'match', prompt: T('Ligue a forma ao infinitivo.'), pairs: [{ a: 'aurai', b: 'avoir' }, { a: 'irai', b: 'aller' }, { a: 'ferai', b: 'faire' }, { a: 'verrai', b: 'voir' }], answer: [0, 1, 2, 3], explanation: T('O final {-ai} é regular; o que se aprende é a raiz.') },
  ],
};
