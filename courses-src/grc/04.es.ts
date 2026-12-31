import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Nombres en -ος y -ον: la segunda declinación'),
  subtitle: T('λόγος, ἔργον'),
  section: T('El nombre y el artículo'),
  bibleRef: ['MRK.2.28', 'MRK.4.4', 'GEN.1.1', 'JHN.6.48'],
  body: C(`La segunda declinación tiene dos modelos: nombres en {-ος}, casi todos masculinos, y nombres en {-ον}, neutros.

## El masculino

{λόγος} (logos) «palabra»: {λόγου}, {λόγῳ}, {λόγον}. En plural: {λόγοι}, {λόγων}, {λόγοις}, {λόγους}. Compara con el artículo {τοῦ}, {τῷ}, {τόν}: los finales se parecen mucho.

## El neutro

{ἔργον} (ergon) «obra» solo difiere del masculino en el nominativo, el acusativo y el vocativo, que verás más abajo. En el neutro, el nominativo y el acusativo son iguales: {ἔργον} en singular, {ἔργα} (erga) en plural.

## Neutro plural con verbo en singular

Cuando el sujeto es neutro plural, el verbo suele ir en singular. Marcos 4:4 dice {ἦλθεν τὰ πετεινά} (ēlthen ta peteina), con el verbo en singular, para «las aves vinieron».

## Para llamar a alguien

Hay un quinto caso, el vocativo, para hablar a alguien. En los nombres en {-ος} el singular termina en {-ε}: {κύριε} (kyrie) «¡Señor!».

## Femeninos en {-ος}

Algunos nombres en {-ος} son femeninos y llevan artículo femenino: {ἡ ὁδός} (hē hodos) «el camino», {ἡ ἔρημος} (hē erēmos) «el desierto».`),
  vocab: [
    V('κύριος', 'κύριος', 'señor'),
    V('υἱός', 'υἱός', 'hijo'),
    V('οὐρανός', 'οὐρανός', 'cielo'),
    V('ἄρτος', 'ἄρτος', 'pan'),
    V('ἔργον', 'ἔργον', 'obra'),
    V('τέκνον', 'τέκνον', 'hijo, niño'),
    V('σάββατον', 'σάββατον', 'sábado'),
    V('πετεινόν', 'πετεινόν', 'ave'),
    V('ὁδός', 'ὁδός', 'camino'),
    V('ἔρημος', 'ἔρημος', 'desierto'),
    V('ἀγρός', 'ἀγρός', 'campo'),
  ],
  rules: [
    { n: '1', text: T('Nombres en {-ος}: genitivo {-ου}, dativo {-ῳ}, acusativo {-ον}.') },
    { n: '2', text: T('Neutros: nominativo y acusativo iguales, y plural en {-α}.') },
    { n: '3', text: T('El sujeto neutro plural pide por lo general el verbo en singular.') },
  ],
  notes: [
    { label: T('Hijo del hombre'), text: T('{ὁ υἱὸς τοῦ ἀνθρώπου} (ho hyios tou anthrōpou) tiene dos artículos, uno para cada nombre. {ἄνθρωπος} es «ser humano»; para el hombre en contraste con la mujer hay otra palabra, {ἀνήρ} (anēr).') },
  ],
  examples: [
    { text: 'κύριός ἐστιν ὁ υἱὸς τοῦ ἀνθρώπου καὶ τοῦ σαββάτου', translit: 'kyrios estin ho hyios tou anthrōpou kai tou sabbatou', gloss: T('El Hijo del Hombre es señor también del sábado.') },
    { text: 'ἐποίησεν ὁ θεὸς τὸν οὐρανὸν καὶ τὴν γῆν', translit: 'epoiēsen ho theos ton ouranon kai tēn gēn', gloss: T('Dios hizo el cielo y la tierra.') },
    { text: 'ἐγώ εἰμι ὁ ἄρτος τῆς ζωῆς', translit: 'egō eimi ho artos tēs zōēs', gloss: T('Yo soy el pan de la vida.') },
  ],
  tables: [
    { caption: T('La segunda declinación'), head: [T('Caso'), 'λόγος', 'λόγοι (plural)', 'ἔργον', 'ἔργα (plural)'], rows: [[T('nominativo'), 'λόγος', 'λόγοι', 'ἔργον', 'ἔργα'], [T('genitivo'), 'λόγου', 'λόγων', 'ἔργου', 'ἔργων'], [T('dativo'), 'λόγῳ', 'λόγοις', 'ἔργῳ', 'ἔργοις'], [T('acusativo'), 'λόγον', 'λόγους', 'ἔργον', 'ἔργα'], [T('vocativo'), 'λόγε', 'λόγοι', 'ἔργον', 'ἔργα']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {τὸν οὐρανόν}, ¿cuál es el caso?'), options: [T('nominativo'), T('acusativo'), T('genitivo')], answer: 1, explanation: T('{τόν} y el final {-ον} del masculino marcan el objeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {κύριος} en genitivo singular: «ὁ λόγος τοῦ ___».'), answer: 'κυρίου', hint: T('El final es igual al del artículo {τοῦ}.'), explanation: T('Genitivo en {-ου}: {ὁ λόγος τοῦ κυρίου} «la palabra del Señor». El acento pasa a la {ί}.') },
    { kind: 'choose', prompt: T('¿Cuál es el plural de {τὸ ἔργον}?'), options: [T('οἱ ἔργοι'), T('τὰ ἔργα'), T('αἱ ἔργαι')], answer: 1, explanation: T('{ἔργον} es neutro: artículo {τά} y final {-α}.') },
    { kind: 'match', prompt: T('Une el singular con el plural del mismo caso.'), pairs: [{ a: 'ὁ λόγος', b: 'οἱ λόγοι' }, { a: 'τοῦ λόγου', b: 'τῶν λόγων' }, { a: 'τῷ λόγῳ', b: 'τοῖς λόγοις' }, { a: 'τὸν λόγον', b: 'τοὺς λόγους' }], answer: [0, 1, 2, 3], explanation: T('El artículo y el nombre cambian juntos, caso por caso.') },
  ],
};
