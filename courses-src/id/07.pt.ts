import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Leitura: o Pai-Nosso'),
  subtitle: T('Bapa kami yang di sorga'),
  section: T('Leituras'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`A oração começa com {Bapa kami yang di sorga}: «Pai nosso que estás no céu». {kami} é o «nosso» que não inclui Deus, e {yang} é o nosso «que».

## Três pedidos com -lah

{dikuduskanlah nama-Mu} «santificado seja o teu nome». {datanglah Kerajaan-Mu} «venha o teu reino». {jadilah kehendak-Mu} «faça-se a tua vontade». Em todos, {-lah} transforma a palavra em pedido solene, e ela vem na frente.

## O -Mu com maiúscula

{-mu} colado ao nome é «teu, seu». A maiúscula em {-Mu} mostra que o dono é Deus: {nama-Mu} «teu nome», {Kerajaan-Mu} «teu reino».

## Pão e perdão

{Berikanlah kami} «dá-nos» vem de {beri} «dar». {pada hari ini} é «neste dia», «hoje». {makanan} é «comida», de {makan} «comer». Depois, {ampunilah kami akan kesalahan kami}: «perdoa-nos os nossos erros». Aqui {akan} não é futuro: é uma preposição, «quanto a», «de».`),
  vocab: [
    V('Bapa', 'bapa', 'Pai'),
    V('sorga', 'sorga', 'céu (morada de Deus)'),
    V('nama', 'nama', 'nome'),
    V('kerajaan', 'raja', 'reino'),
    V('kehendak', 'kehendak', 'vontade'),
    V('beri', 'beri', 'dar'),
    V('makanan', 'makan', 'comida'),
    V('ampunilah', 'ampun', 'perdoa!'),
    V('kesalahan', 'salah', 'erro, falta'),
    V('hari', 'hari', 'dia'),
  ],
  rules: [
    { n: '1', text: T('Verbo + {-lah} no começo da frase é pedido ou ordem solene.') },
    { n: '2', text: T('{-mu} é «teu»; {-Mu} com maiúscula se refere a Deus.') },
    { n: '3', text: T('{akan} antes de verbo é futuro; antes de nome é «de», «quanto a».') },
  ],
  notes: [
    { label: T('langit e sorga'), text: T('{langit} é o céu que se vê; {sorga} é a morada de Deus. Hoje também se escreve {surga}.') },
  ],
  examples: [
    { text: 'Bapa kami yang di sorga', gloss: T('Pai nosso que estás no céu') },
    { text: 'datanglah Kerajaan-Mu', gloss: T('Venha o teu reino.') },
    { text: 'lepaskanlah kami dari pada yang jahat', gloss: T('Livra-nos do mal.') },
  ],
  tables: [
    { caption: T('Pedidos do Pai-Nosso'), head: [T('Indonésio'), T('Raiz'), T('Sentido')], rows: [['dikuduskanlah', T('kudus (santo)'), T('seja santificado')], ['berikanlah', T('beri (dar)'), T('dá')], ['ampunilah', T('ampun (perdão)'), T('perdoa')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que a oração usa {kami} e não {kita}?'), options: [T('porque é mais educado'), T('porque quem ouve é Deus'), T('porque é singular')], answer: 1, explanation: T('{kami} deixa de fora quem ouve, e quem ouve a oração é Deus.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «datanglah ___-Mu» («venha o teu reino»).'), answer: 'Kerajaan', hint: T('Vem de raja, «rei».'), explanation: T('{kerajaan} é «reino», formado de {raja} «rei».') },
    { kind: 'choose', prompt: T('Em {akan kesalahan kami}, {akan} significa:'), options: [T('vai (futuro)'), T('quanto a'), T('não')], answer: 1, explanation: T('Depois dele vem um nome, {kesalahan}, e não um verbo. Por isso não é futuro.') },
    { kind: 'match', prompt: T('Ligue a palavra à sua raiz.'), pairs: [{ a: 'makanan', b: 'makan' }, { a: 'kerajaan', b: 'raja' }, { a: 'kesalahan', b: 'salah' }, { a: 'berikanlah', b: 'beri' }], answer: [0, 1, 2, 3], explanation: T('Tirando prefixos e sufixos se acha a raiz, que é o que o dicionário traz.') },
  ],
};
