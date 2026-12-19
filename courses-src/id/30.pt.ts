import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  section: T('Leitura'),
  title: T('Leitura: Filipenses 2'),
  subtitle: T('o hino de Cristo: verbos que descem e sobem'),
  body: C(`## Um hino em prosa

{Filipenses 2:6-11} é um dos trechos mais conhecidos do Novo Testamento: Cristo, que estava na forma de Deus, desce até a morte na cruz, e Deus o exalta acima de todo nome. A TB traduz o trecho em prosa corrida, mas o movimento do hino continua lá, e quem carrega esse movimento são os verbos.

Leia o trecho na sua Bíblia em três passadas. Primeira: sublinhe os verbos com {meN-} e {-kan}. Segunda: marque as palavras de ligação ({yang}, {walaupun}, {melainkan}, {sebagai}, {supaya}). Terceira: procure o {-Nya} com maiúscula.

## Quatro verbos com meN-…-kan

O sufixo {-kan} sobre uma raiz de adjetivo ou de substantivo quer dizer «fazer ficar assim». O hino usa quatro verbos desse tipo, e eles desenham a descida e a subida:

- {mengosongkan} vem de {kosong} «vazio»: «esvaziar». Em {mengosongkan diri-Nya sendiri}, Cristo esvazia a si mesmo (v. 7).
- {merendahkan} vem de {rendah} «baixo»: «abaixar, humilhar». Em {merendahkan diri-Nya}, ele se humilha (v. 8).
- {meninggikan} vem de {tinggi} «alto»: «elevar, exaltar». Em {Allah sangat meninggikan Dia}, Deus o exalta muito (v. 9).
- {mengaruniakan} vem de {karunia} «dom, graça»: «conceder». Deus lhe concede {nama di atas segala nama} (v. 9).

Repare que o prefixo muda de forma conforme a primeira letra da raiz: {meng-} antes de vogal e de k (que cai: {kosong} → {mengosongkan}), {me-} antes de r ({merendahkan}), {men-} antes de t (que cai: {tinggi} → {meninggikan}). É a mesma regra da lição 2.

## O -Nya com maiúscula

{-Nya} é o pronome «ele, dele» colado à palavra. A TB o escreve com maiúscula quando se refere a Deus ou a Cristo: {diri-Nya}, {kepada-Nya}. É só uma convenção de respeito; a gramática é a mesma do {-nya} minúsculo.

{diri-Nya sendiri} é o reflexivo: {diri} «o próprio ser» + {-Nya} «dele» + {sendiri} «mesmo». Quando o verbo recai sobre quem o pratica, o indonésio usa {diri}.

## As palavras de ligação

O trecho é uma frase longa costurada por poucas palavras:

- {yang} abre o v. 6 e retoma «Cristo Jesus» do v. 5: «o qual».
- {walaupun} «embora»: {walaupun dalam rupa Allah}.
- {melainkan} «mas sim», depois de uma negação: não se apegou, {melainkan} esvaziou-se.
- {sebagai} «como, na condição de», sempre antes de um substantivo: {dalam keadaan sebagai manusia}.
- {sampai} «até»: {taat sampai mati}.
- {itulah sebabnya} «por isso» (v. 9): {itu} + {-lah} de ênfase + {sebab} «causa» + {-nya}.
- {supaya} «para que» (v. 10).

## telah e o tempo

O indonésio não marca tempo no verbo. {telah} é a versão escrita e formal de {sudah}: diz que a ação está concluída. Em {telah mengosongkan}, a TB marca o esvaziamento como fato realizado. O português escolhe o pretérito pelo contexto; o indonésio só precisa de {telah}.`),
  vocab: [
    V('mengosongkan', 'kosong', 'esvaziar'),
    V('merendahkan', 'rendah', 'humilhar, abaixar'),
    V('meninggikan', 'tinggi', 'exaltar, elevar'),
    V('mengaruniakan', 'karunia', 'conceder'),
    V('diri', 'diri', 'si mesmo, o próprio ser'),
    V('sendiri', 'sendiri', 'mesmo, próprio'),
    V('rupa', 'rupa', 'forma, aparência'),
    V('hamba', 'hamba', 'servo'),
    V('walaupun', 'walaupun', 'embora'),
    V('melainkan', 'melainkan', 'mas sim (depois de negação)'),
    V('sebagai', 'sebagai', 'como, na condição de'),
    V('taat', 'taat', 'obediente'),
    V('sampai', 'sampai', 'até'),
    V('salib', 'salib', 'cruz'),
    V('segala', 'segala', 'todo, todos'),
    V('supaya', 'supaya', 'para que'),
    V('telah', 'telah', 'já (ação concluída, formal)'),
    V('Tuhan', 'Tuhan', 'Senhor'),
  ],
  rules: [
    {
      n: '1',
      text: T('{meN-} + raiz de adjetivo ou substantivo + {-kan} = «fazer ficar assim»: {kosong} → {mengosongkan}, {tinggi} → {meninggikan}.'),
    },
    {
      n: '2',
      text: T('O prefixo se ajusta à primeira letra da raiz: k e t caem ({mengosongkan}, {meninggikan}); antes de r fica {me-} ({merendahkan}).'),
    },
    {
      n: '3',
      text: T('{-Nya} com maiúscula se refere a Deus ou a Cristo; {diri-Nya sendiri} = «a si mesmo».'),
    },
    {
      n: '4',
      text: T('{sebagai} vem sempre antes de um substantivo: «como, na condição de».'),
    },
    {
      n: '5',
      text: T('{telah} é a forma escrita de {sudah}: marca ação concluída, não tempo passado.'),
    },
  ],
  notes: [
    {
      label: T('Edições da TB'),
      text: T('A redação da TB pode variar um pouco entre edições. Se a sua cópia trouxer outra palavra num ponto isolado, os verbos e as ligações estudados aqui continuam os mesmos.'),
    },
    {
      label: T('Cuidado'),
      text: T('{meninggikan} não é «ficar alto»; é «tornar alto» alguém ou algo. Quem fica alto é sujeito de {tinggi}, sem afixo.'),
    },
  ],
  examples: [
    { text: 'Ia mengosongkan diri-Nya sendiri.', gloss: T('Ele esvaziou a si mesmo.') },
    { text: 'Ia merendahkan diri-Nya.', gloss: T('Ele se humilhou.') },
    { text: 'Allah meninggikan Dia.', gloss: T('Deus o exaltou.') },
    { text: 'Gelas itu kosong.', gloss: T('O copo está vazio.') },
    { text: 'Saya mengosongkan gelas itu.', gloss: T('Eu esvaziei o copo.') },
    { text: 'Dia datang sebagai hamba.', gloss: T('Ele veio como servo.') },
    { text: 'Walaupun hujan, mereka pergi.', gloss: T('Embora chovesse, eles foram.') },
    { text: 'Ia taat sampai mati.', gloss: T('Ele foi obediente até a morte.') },
    { text: 'Surat itu telah ditulis.', gloss: T('A carta já foi escrita.') },
    { text: 'Yesus Kristus adalah Tuhan.', gloss: T('Jesus Cristo é Senhor.') },
  ],
  tables: [
    {
      caption: T('Raiz e verbo com meN-…-kan'),
      head: [T('Raiz'), T('Sentido'), T('Verbo'), T('Sentido do verbo')],
      rows: [
        ['kosong', T('vazio'), 'mengosongkan', T('esvaziar')],
        ['rendah', T('baixo'), 'merendahkan', T('humilhar, abaixar')],
        ['tinggi', T('alto'), 'meninggikan', T('exaltar, elevar')],
        ['karunia', T('dom, graça'), 'mengaruniakan', T('conceder')],
      ],
    },
    {
      caption: T('Palavras de ligação do trecho'),
      head: [T('Palavra'), T('Sentido'), T('Onde')],
      rows: [
        ['yang', T('o qual, que'), T('v. 6')],
        ['walaupun', T('embora'), T('v. 6')],
        ['melainkan', T('mas sim'), T('v. 7')],
        ['sebagai', T('como, na condição de'), T('v. 6 e 8')],
        ['itulah sebabnya', T('por isso'), T('v. 9')],
        ['supaya', T('para que'), T('v. 10')],
      ],
    },
  ],
  exercise: {
    kind: 'choose',
    prompt: T('Em {mengosongkan diri-Nya sendiri}, de que raiz vem o verbo?'),
    options: [T('kosong «vazio»'), T('sendiri «mesmo»'), T('diri «si mesmo»'), T('tinggi «alto»')],
    answer: 0,
  },
  exercises: [
    {
      kind: 'fill',
      prompt: T('Complete: «Deus o exaltou» = Allah ___ Dia.'),
      answer: 'meninggikan',
      hint: T('meN- + tinggi + -kan, com o t que cai.'),
    },
    {
      kind: 'choose',
      prompt: T('Qual palavra vem sempre antes de um substantivo e quer dizer «como, na condição de»?'),
      options: [T('sebagai'), T('walaupun'), T('telah'), T('supaya')],
      answer: 0,
    },
    {
      kind: 'match',
      prompt: T('Ligue o verbo ao sentido'),
      pairs: [
        { a: T('{mengosongkan}'), b: T('esvaziar') },
        { a: T('{merendahkan}'), b: T('humilhar') },
        { a: T('{meninggikan}'), b: T('exaltar') },
        { a: T('{mengaruniakan}'), b: T('conceder') },
      ],
      answer: [0, 1, 2, 3],
    },
  ],
};
