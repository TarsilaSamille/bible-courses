import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('A voz passiva'),
  subtitle: T('il est aimé, elles ont été faites'),
  section: T('Os verbos'),
  bibleRef: ['JHN.1.3', 'MAT.28.18', 'JHN.3.17', 'MAT.5.14-15'],
  body: C(`Na passiva, o sujeito não age: recebe a ação. {Dieu crée le monde} é ativa; {le monde est créé par Dieu} «o mundo é criado por Deus» é passiva.

## A forma

{être} + particípio, que concorda com o sujeito: {la porte est ouverte} «a porta é aberta», {ils sont appelés} «são chamados».

O tempo está em {être}: {il était aimé} «era amado», {il a été aimé} «foi amado», {il sera aimé} «será amado». {été} não muda.

## Por quem

Quem age vem com {par}. Com verbos de sentimento, também com {de}: {il est aimé de tous} «é amado por todos».

## Não confunda

{elle est venue} não é passiva: é o passado de {venir}, com o auxiliar {être}. Para haver passiva, o verbo precisa aceitar um objeto direto na ativa.

## Outra saída: on

Se não se diz quem age, o francês prefere muitas vezes {on} com verbo ativo: {on a ouvert la porte} «abriram a porta, a porta foi aberta». {on} leva o verbo na terceira pessoa do singular.`),
  vocab: [
    V('par', 'par', 'por'),
    V('on', 'on', 'a gente, se, alguém'),
    V('appeler', 'appeler', 'chamar'),
    V('porte', 'porte', 'porta'),
    V('pouvoir', 'pouvoir', 'poder, autoridade'),
    V('bâtir', 'bâtir', 'construir'),
    V('lampe', 'lampe', 'lâmpada'),
    V('allumer', 'allumer', 'acender'),
    V('juger', 'juger', 'julgar'),
    V('sans', 'sans', 'sem'),
  ],
  rules: [
    { n: '1', text: T('{être} no tempo desejado + particípio concordado.') },
    { n: '2', text: T('Quem age: {par}; com sentimentos, também {de}.') },
    { n: '3', text: T('{on} + verbo no singular evita a passiva.') },
  ],
  notes: [
    { label: T('l’on'), text: T('A escrita cuidada às vezes põe {l’} antes de {on}, sem mudar o sentido. Mateus 7.7 diz {l’on vous donnera} «vos será dado».') },
  ],
  examples: [
    { text: 'Toutes choses ont été faites par elle', gloss: T('Todas as coisas foram feitas por ela.') },
    { text: 'Tout pouvoir m’a été donné dans le ciel et sur la terre', gloss: T('Todo o poder me foi dado no céu e na terra.') },
    { text: 'pour que le monde soit sauvé par lui', gloss: T('Para que o mundo seja salvo por ele.') },
    { text: 'on n’allume pas une lampe pour la mettre sous le boisseau', gloss: T('Não se acende uma lâmpada para pô-la debaixo da vasilha.') },
  ],
  tables: [
    { caption: T('O tempo da passiva'), head: [T('Tempo'), T('Ativa'), T('Passiva')], rows: [[T('presente'), 'Dieu aime le monde', 'le monde est aimé'], [T('imperfeito'), 'Dieu aimait le monde', 'le monde était aimé'], ['passé composé', 'Dieu a aimé le monde', 'le monde a été aimé'], [T('futuro'), 'Dieu aimera le monde', 'le monde sera aimé']] },
  ],
  exercise: { kind: 'choose', prompt: T('«A porta foi aberta por Maria» é:'), options: [T('La porte a ouvert par Marie'), T('La porte a été ouverte par Marie'), T('La porte est été ouverte par Marie')], answer: 1, explanation: T('No {passé composé}, {être} usa {avoir}: {a été}, e o particípio concorda com {porte}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Elles sont ___ par Dieu» (aimer, particípio).'), answer: 'aimées', hint: T('Olhe o gênero e o número do sujeito.'), explanation: T('Na passiva o particípio concorda com o sujeito, aqui feminino plural.') },
    { kind: 'choose', prompt: T('Qual destas frases não é passiva?'), options: [T('Elle est aimée'), T('Elle est venue'), T('Elle est appelée')], answer: 1, explanation: T('{venir} não aceita objeto direto: {elle est venue} é «ela veio».') },
    { kind: 'match', prompt: T('Ligue a passiva ao sentido.'), pairs: [{ a: 'il est aimé', b: T('é amado') }, { a: 'il était aimé', b: T('era amado') }, { a: 'il a été aimé', b: T('foi amado') }, { a: 'il sera aimé', b: T('será amado') }], answer: [0, 1, 2, 3], explanation: T('Só {être} muda de tempo; o particípio fica igual.') },
  ],
};
