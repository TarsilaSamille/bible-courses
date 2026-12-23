import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Leitura: João 3:16'),
  subtitle: T('この世を愛して下さった (kono yo o aishite kudasatta)'),
  section: T('Leituras'),
  bibleRef: ['JHN.3.16'],
  body: C(`Nesta tradução o versículo tem duas frases. Vamos por pedaços.

## Primeiro pedaço

{神はそのひとり子を賜わったほどに} (Kami wa sono hitoriko o tamawatta hodo ni). {神は} dá o assunto. {ひとり子} (hitoriko) é «filho único», com {を} (o). {賜わった} (tamawatta) é «deu», palavra de honra. {ほどに} (hodo ni) mede o grau: «a ponto de dar».

## Segundo pedaço

{この世を愛して下さった} (kono yo o aishite kudasatta). {この世} (kono yo) é «este mundo». {愛する} (aisuru) «amar» está na forma em {て} (te), com {下さった} (kudasatta), que diz: ele nos fez esse favor.

## Terceiro pedaço

{それは} (sore wa) «isso» retoma tudo. Depois vem quem recebe: {御子を信じる者が} (miko o shinjiru mono ga) «aquele que crê no Filho».

## O fim

{ひとりも滅びないで} (hitori mo horobinaide) «sem que nem um só pereça». {永遠の命を得るためである} (eien no inochi o eru tame de aru) «é para que tenha a vida eterna». {ため} (tame) diz a finalidade.`),
  vocab: [
    V('ひとり子', 'ひとり子', 'hitoriko, filho único'),
    V('賜わる', '賜わる', 'tamawaru, dar (com honra)'),
    V('ほど', 'ほど', 'hodo, a ponto de, grau'),
    V('この世', 'この世', 'kono yo, este mundo'),
    V('滅びる', '滅びる', 'horobiru, perecer'),
    V('永遠', '永遠', 'eien, eternidade'),
    V('得る', '得る', 'eru, obter, ter'),
    V('ため', 'ため', 'tame, finalidade'),
  ],
  rules: [
    { n: '1', text: T('{ほどに} (hodo ni): «a ponto de».') },
    { n: '2', text: T('Verbo + {ため} (tame): finalidade.') },
    { n: '3', text: T('{ひとりも} (hitori mo) + negativa: «nem um só».') },
  ],
  notes: [
    { label: T('A leitura de {ひとり子}'), text: T('Esta edição anota {こ} (ko) sobre o kanji: hitoriko. Hoje também é comum ouvir {ひとりご} (hitorigo). O sentido é o mesmo.') },
  ],
  examples: [
    { text: '神はそのひとり子を賜わったほどに、この世を愛して下さった', translit: 'Kami wa sono hitoriko o tamawatta hodo ni, kono yo o aishite kudasatta.', gloss: T('Deus amou este mundo a ponto de dar o seu Filho único.') },
    { text: 'それは御子を信じる者がひとりも滅びないで', translit: 'Sore wa miko o shinjiru mono ga hitori mo horobinaide.', gloss: T('Isso é para que, dos que creem no Filho, nem um só pereça.') },
    { text: '永遠の命を得るためである', translit: 'Eien no inochi o eru tame de aru.', gloss: T('É para que tenham a vida eterna.') },
  ],
  tables: [
    { caption: T('Peça por peça'), head: [T('Japonês'), T('Leitura'), T('Papel')], rows: [['神は', 'Kami wa', T('assunto')], ['ひとり子を', 'hitoriko o', T('o que é dado')], ['この世を', 'kono yo o', T('o que é amado')], ['信じる者が', 'shinjiru mono ga', T('quem não perece')], ['命を', 'inochi o', T('o que se recebe')]] },
  ],
  exercise: { kind: 'choose', prompt: T('O que {ためである} (tame de aru) mostra no fim do versículo?'), options: [T('a finalidade'), T('o lugar'), T('uma pergunta')], answer: 0, explanation: T('{ため} (tame) depois do verbo {得る} (eru) diz para que Deus fez isso.') },
  exercises: [
    { kind: 'fill', prompt: T('«Aquele que crê no Filho»: {御子} (miko) ___ {信じる者} (shinjiru mono). Uma letra de hiragana.'), answer: 'を', hint: T('Em japonês o Filho é o objeto direto de «crer».'), explanation: T('Em português dizemos «crer em»; aqui {信じる} (shinjiru) leva {を} (o).') },
    { kind: 'choose', prompt: T('Quem é que não perece, segundo o versículo?'), options: [T('御子を信じる者 (miko o shinjiru mono)'), T('ひとり子 (hitoriko)'), T('この世 (kono yo)')], answer: 0, explanation: T('É o nome com {が} (ga) antes de {滅びないで} (horobinaide).') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: 'ひとり子 (hitoriko)', b: T('filho único') }, { a: 'この世 (kono yo)', b: T('este mundo') }, { a: '永遠の命 (eien no inochi)', b: T('vida eterna') }, { a: 'ひとりも…ない (hitori mo … nai)', b: T('nem um só') }], answer: [0, 1, 2, 3], explanation: T('Com essas quatro peças você já tem o esqueleto do versículo.') },
  ],
};
