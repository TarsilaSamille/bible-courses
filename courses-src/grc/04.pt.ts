import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Nomes em -ος e -ον: a segunda declinação'),
  subtitle: T('λόγος, ἔργον'),
  section: T('O nome e o artigo'),
  bibleRef: ['MRK.2.28', 'MRK.4.4', 'GEN.1.1', 'JHN.6.48'],
  body: C(`A segunda declinação tem dois modelos: nomes em {-ος}, quase todos masculinos, e nomes em {-ον}, neutros.

## O masculino

{λόγος} (logos) «palavra»: {λόγου}, {λόγῳ}, {λόγον}. No plural: {λόγοι}, {λόγων}, {λόγοις}, {λόγους}. Compare com o artigo {τοῦ}, {τῷ}, {τόν}: os finais se parecem muito.

## O neutro

{ἔργον} (ergon) «obra» só difere do masculino no nominativo, no acusativo e no vocativo, que você verá abaixo. No neutro, o nominativo e o acusativo são iguais: {ἔργον} no singular, {ἔργα} (erga) no plural.

## Neutro plural com verbo no singular

Quando o sujeito é neutro plural, o verbo costuma ficar no singular. Marcos 4:4 diz {ἦλθεν τὰ πετεινά} (ēlthen ta peteina), com o verbo no singular, para «as aves vieram».

## Para chamar alguém

Há um quinto caso, o vocativo, para falar com alguém. Nos nomes em {-ος} o singular termina em {-ε}: {κύριε} (kyrie) «Senhor!».

## Femininos em {-ος}

Alguns nomes em {-ος} são femininos e levam artigo feminino: {ἡ ὁδός} (hē hodos) «o caminho», {ἡ ἔρημος} (hē erēmos) «o deserto».`),
  vocab: [
    V('κύριος', 'κύριος', 'senhor'),
    V('υἱός', 'υἱός', 'filho'),
    V('οὐρανός', 'οὐρανός', 'céu'),
    V('ἄρτος', 'ἄρτος', 'pão'),
    V('ἔργον', 'ἔργον', 'obra'),
    V('τέκνον', 'τέκνον', 'filho, criança'),
    V('σάββατον', 'σάββατον', 'sábado'),
    V('πετεινόν', 'πετεινόν', 'ave'),
    V('ὁδός', 'ὁδός', 'caminho'),
    V('ἔρημος', 'ἔρημος', 'deserto'),
    V('ἀγρός', 'ἀγρός', 'campo'),
  ],
  rules: [
    { n: '1', text: T('Nomes em {-ος}: genitivo {-ου}, dativo {-ῳ}, acusativo {-ον}.') },
    { n: '2', text: T('Neutros: nominativo e acusativo iguais, e plural em {-α}.') },
    { n: '3', text: T('Sujeito neutro plural pede em geral o verbo no singular.') },
  ],
  notes: [
    { label: T('Filho do homem'), text: T('{ὁ υἱὸς τοῦ ἀνθρώπου} (ho hyios tou anthrōpou) tem dois artigos, um para cada nome. {ἄνθρωπος} é «ser humano»; para o homem em contraste com a mulher há outra palavra, {ἀνήρ} (anēr).') },
  ],
  examples: [
    { text: 'κύριός ἐστιν ὁ υἱὸς τοῦ ἀνθρώπου καὶ τοῦ σαββάτου', translit: 'kyrios estin ho hyios tou anthrōpou kai tou sabbatou', gloss: T('O Filho do Homem é senhor também do sábado.') },
    { text: 'ἐποίησεν ὁ θεὸς τὸν οὐρανὸν καὶ τὴν γῆν', translit: 'epoiēsen ho theos ton ouranon kai tēn gēn', gloss: T('Deus fez o céu e a terra.') },
    { text: 'ἐγώ εἰμι ὁ ἄρτος τῆς ζωῆς', translit: 'egō eimi ho artos tēs zōēs', gloss: T('Eu sou o pão da vida.') },
  ],
  tables: [
    { caption: T('A segunda declinação'), head: [T('Caso'), 'λόγος', 'λόγοι (plural)', 'ἔργον', 'ἔργα (plural)'], rows: [[T('nominativo'), 'λόγος', 'λόγοι', 'ἔργον', 'ἔργα'], [T('genitivo'), 'λόγου', 'λόγων', 'ἔργου', 'ἔργων'], [T('dativo'), 'λόγῳ', 'λόγοις', 'ἔργῳ', 'ἔργοις'], [T('acusativo'), 'λόγον', 'λόγους', 'ἔργον', 'ἔργα'], [T('vocativo'), 'λόγε', 'λόγοι', 'ἔργον', 'ἔργα']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {τὸν οὐρανόν}, qual é o caso?'), options: [T('nominativo'), T('acusativo'), T('genitivo')], answer: 1, explanation: T('{τόν} e o final {-ον} do masculino marcam o objeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {κύριος} no genitivo singular: «ὁ λόγος τοῦ ___».'), answer: 'κυρίου', hint: T('O final é igual ao do artigo {τοῦ}.'), explanation: T('Genitivo em {-ου}: {ὁ λόγος τοῦ κυρίου} «a palavra do Senhor». O acento passa para o {ί}.') },
    { kind: 'choose', prompt: T('Qual é o plural de {τὸ ἔργον}?'), options: [T('οἱ ἔργοι'), T('τὰ ἔργα'), T('αἱ ἔργαι')], answer: 1, explanation: T('{ἔργον} é neutro: artigo {τά} e final {-α}.') },
    { kind: 'match', prompt: T('Ligue o singular ao plural do mesmo caso.'), pairs: [{ a: 'ὁ λόγος', b: 'οἱ λόγοι' }, { a: 'τοῦ λόγου', b: 'τῶν λόγων' }, { a: 'τῷ λόγῳ', b: 'τοῖς λόγοις' }, { a: 'τὸν λόγον', b: 'τοὺς λόγους' }], answer: [0, 1, 2, 3], explanation: T('O artigo e o nome mudam juntos, caso por caso.') },
  ],
};
