import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Leitura: Filipenses 2'),
  subtitle: T('mengosongkan diri, merendahkan diri'),
  section: T('Leituras'),
  bibleRef: ['PHP.2.5-11'],
  body: C(`O hino de Cristo desce e depois sobe, e os verbos mostram o movimento.

## Descer

{mengosongkan diri-Nya} «esvaziou-se»: de {kosong} «vazio», com {meN-} e {-kan}. O k de {kosong} caiu. {merendahkan diri-Nya} «humilhou-se»: de {rendah} «baixo». {taat sampai mati} é «obediente até a morte».

O objeto dos dois é {diri-Nya} «a si mesmo». Ele não foi esvaziado por outro: a voz é ativa.

## Subir

No versículo 9 o sujeito muda: agora é {Allah}. {sangat meninggikan Dia} «o exaltou muito», de {tinggi} «alto». {mengaruniakan} «conceder de graça» vem de {karunia} «dom».

## O final

{supaya} «para que» abre a finalidade: que todo joelho se dobre e {segala lidah mengaku} «toda língua confesse». O que ela confessa vem com {adalah}: {Yesus Kristus adalah Tuhan}.`),
  vocab: [
    V('mengosongkan', 'kosong', 'esvaziar'),
    V('merendahkan', 'rendah', 'rebaixar, humilhar'),
    V('taat', 'taat', 'obediente'),
    V('mati', 'mati', 'morrer, morto'),
    V('meninggikan', 'tinggi', 'exaltar'),
    V('mengaruniakan', 'karunia', 'conceder de graça'),
    V('lidah', 'lidah', 'língua'),
    V('mengaku', 'aku', 'confessar'),
    V('hamba', 'hamba', 'servo'),
  ],
  rules: [
    { n: '1', text: T('Adjetivo + {meN-…-kan} = levar a esse estado.') },
    { n: '2', text: T('{diri} + {-Nya} = «a si mesmo», referido a Cristo.') },
    { n: '3', text: T('{supaya} introduz a finalidade de tudo o que veio antes.') },
  ],
  notes: [
    { label: T('Mengaku'), text: T('{mengaku} vem de {aku} «eu»: é dizer «sou eu», assumir, confessar.') },
  ],
  examples: [
    { text: 'dan taat sampai mati', gloss: T('Obediente até a morte') },
    { text: 'Allah sangat meninggikan Dia', gloss: T('Deus o exaltou soberanamente.') },
    { text: 'Yesus Kristus adalah Tuhan', gloss: T('Jesus Cristo é o Senhor.') },
  ],
  tables: [
    { caption: T('Os verbos do hino'), head: [T('Verbo'), T('Raiz'), T('Direção')], rows: [['mengosongkan', T('kosong (vazio)'), T('desce')], ['merendahkan', T('rendah (baixo)'), T('desce')], ['meninggikan', T('tinggi (alto)'), T('sobe')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Quem é o sujeito de {meninggikan}?'), options: [T('Allah'), T('Yesus'), T('segala lidah')], answer: 0, explanation: T('Cristo desce por si mesmo, mas quem o exalta é Deus.') },
  exercises: [
    { kind: 'fill', prompt: T('Forme «exaltar» com {meN-…-kan} e {tinggi}: ___'), answer: 'meninggikan', hint: T('O t cai.'), explanation: T('{tinggi} é «alto»; com {-kan}, «tornar alto». O t some diante de {men-}.') },
    { kind: 'choose', prompt: T('{diri-Nya} em {mengosongkan diri-Nya} é:'), options: [T('a si mesmo'), T('o trono dele'), T('por eles')], answer: 0, explanation: T('{diri} faz o reflexivo, e {-Nya} diz de quem se fala.') },
    { kind: 'match', prompt: T('Ligue o verbo à raiz.'), pairs: [{ a: 'mengosongkan', b: 'kosong' }, { a: 'merendahkan', b: 'rendah' }, { a: 'mengaku', b: 'aku' }, { a: 'mengaruniakan', b: 'karunia' }], answer: [0, 1, 2, 3], explanation: T('O k caiu em {kosong} e em {karunia}; {aku} e {rendah} ficaram inteiros.') },
  ],
};
