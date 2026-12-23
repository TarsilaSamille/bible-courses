import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('«Que, este, aquele»'),
  subtitle: T('ὅς, οὗτος, ἐκεῖνος'),
  section: T('A frase'),
  bibleRef: ['JHN.1.2', 'JHN.1.9', 'JHN.2.22', 'MRK.4.35', 'JHN.15.20'],
  body: C(`O relativo liga uma frase a um nome. Os demonstrativos apontam.

## O relativo {ὅς}, {ἥ}, {ὅ}

Toma o gênero e o número do nome que retoma, mas o caso depende do seu papel na própria frase. Em {τῷ λόγῳ ὃν εἶπεν ὁ Ἰησοῦς} «na palavra que Jesus disse», {λόγῳ} é dativo e {ὅν} é acusativo, porque é o objeto de {εἶπεν}.

## Não confunda

O relativo tem espírito áspero e acento: {ἥ} «que», mas {ἡ} «a»; {ὅ} «que, o que», mas {ὁ} «o».

## {οὗτος} e {ἐκεῖνος}

{οὗτος}, {αὕτη}, {τοῦτο} é «este»; {ἐκεῖνος}, {ἐκείνη}, {ἐκεῖνο} é «aquele». Com nome, ficam fora do artigo: {οὗτος ὁ ἄνθρωπος} ou {ὁ ἄνθρωπος οὗτος} «este homem». Sozinhos, valem como pronome: {οὗτος ἦν ἐν ἀρχῇ} «este estava no princípio».

## Atração

Às vezes o relativo pega o caso do nome vizinho. Em {τοῦ λόγου οὗ ἐγὼ εἶπον} «da palavra que eu disse» esperava-se {ὅν}.`),
  vocab: [
    V('ὅς', 'ὅς', 'que, quem'),
    V('οὗτος', 'οὗτος', 'este'),
    V('ἐκεῖνος', 'ἐκεῖνος', 'aquele'),
    V('ἀληθινός', 'ἀληθινός', 'verdadeiro'),
    V('φωτίζω', 'φωτίζω', 'iluminar'),
    V('γραφή', 'γραφή', 'escritura'),
    V('μνημονεύω', 'μνημονεύω', 'lembrar-se'),
    V('δοῦλος', 'δοῦλος', 'escravo, servo'),
    V('ὅσος', 'ὅσος', 'quanto, tudo o que'),
  ],
  rules: [
    { n: '1', text: T('Relativo: gênero e número do nome retomado; caso conforme a própria frase.') },
    { n: '2', text: T('{οὗτος} e {ἐκεῖνος} com nome: fora do artigo.') },
    { n: '3', text: T('O {τ-} de {τοῦτο} falta no nominativo masculino e no feminino: {οὗτος}, {αὕτη}, {οὗτοι}, {αὗται}.') },
  ],
  notes: [
    { label: T('{Αὕτη} ou {αὐτή}'), text: T('Só os sinais separam {αὕτη} «esta» de {αὐτή} «ela mesma». A primeira tem espírito áspero e acento no começo; a segunda, brando e acento no fim.') },
  ],
  examples: [
    { text: 'οὗτος ἦν ἐν ἀρχῇ πρὸς τὸν θεόν', translit: 'houtos ēn en archē pros ton theon', gloss: T('Este estava no princípio com Deus.') },
    { text: 'τὸ φῶς τὸ ἀληθινόν, ὃ φωτίζει πάντα ἄνθρωπον', translit: 'to phōs to alēthinon, ho phōtizei panta anthrōpon', gloss: T('a luz verdadeira, que ilumina todo ser humano') },
    { text: 'ἐπίστευσαν τῇ γραφῇ καὶ τῷ λόγῳ ὃν εἶπεν ὁ Ἰησοῦς', translit: 'episteusan tē graphē kai tō logō hon eipen ho Iēsous', gloss: T('Creram na Escritura e na palavra que Jesus disse.') },
    { text: 'ἐν ἐκείνῃ τῇ ἡμέρᾳ', translit: 'en ekeinē tē hēmera', gloss: T('naquele dia') },
  ],
  tables: [
    { caption: T('O relativo'), head: [T('Caso'), T('Masculino'), T('Feminino'), T('Neutro')], rows: [[T('nominativo singular'), 'ὅς', 'ἥ', 'ὅ'], [T('genitivo singular'), 'οὗ', 'ἧς', 'οὗ'], [T('dativo singular'), 'ᾧ', 'ᾗ', 'ᾧ'], [T('acusativo singular'), 'ὅν', 'ἥν', 'ὅ'], [T('nominativo plural'), 'οἵ', 'αἵ', 'ἅ'], [T('genitivo plural'), 'ὧν', 'ὧν', 'ὧν'], [T('dativo plural'), 'οἷς', 'αἷς', 'οἷς'], [T('acusativo plural'), 'οὕς', 'ἅς', 'ἅ']] },
    { caption: T('οὗτος «este»'), head: [T('Caso'), T('Masculino'), T('Feminino'), T('Neutro')], rows: [[T('nominativo singular'), 'οὗτος', 'αὕτη', 'τοῦτο'], [T('genitivo singular'), 'τούτου', 'ταύτης', 'τούτου'], [T('dativo singular'), 'τούτῳ', 'ταύτῃ', 'τούτῳ'], [T('acusativo singular'), 'τοῦτον', 'ταύτην', 'τοῦτο'], [T('nominativo plural'), 'οὗτοι', 'αὗται', 'ταῦτα'], [T('genitivo plural'), 'τούτων', 'τούτων', 'τούτων'], [T('dativo plural'), 'τούτοις', 'ταύταις', 'τούτοις'], [T('acusativo plural'), 'τούτους', 'ταύτας', 'ταῦτα']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {τῷ λόγῳ ὃν εἶπεν ὁ Ἰησοῦς}, por que {ὅν} é acusativo?'), options: [T('É o objeto de {εἶπεν}.'), T('Copia o caso de {λόγῳ}.'), T('É o sujeito de {εἶπεν}.')], answer: 0, explanation: T('O caso do relativo vem da sua própria frase: Jesus disse o quê? A palavra.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o relativo: «ἡ ἐντολὴ ___ ἔχομεν» («o mandamento que temos»).'), answer: ['ἥν', 'ἣν'], hint: T('Feminino singular, e é o objeto de {ἔχομεν}.'), explanation: T('O gênero vem de {ἐντολή}; o acusativo, do papel de objeto.') },
    { kind: 'choose', prompt: T('Como se diz «este mundo»?'), options: [T('ὁ κόσμος οὗτος'), T('ὁ αὐτὸς κόσμος'), T('ἐκεῖνος ὁ κόσμος')], answer: 0, explanation: T('{οὗτος} fica fora do artigo. {ὁ αὐτὸς κόσμος} é «o mesmo mundo» e {ἐκεῖνος} é «aquele».') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'ἡ', b: T('a (artigo)') }, { a: 'ἥ', b: T('que (relativo)') }, { a: 'αὕτη', b: T('esta') }, { a: 'αὐτή', b: T('ela mesma') }], answer: [0, 1, 2, 3], explanation: T('O acento e o espírito são a única diferença em cada dupla.') },
  ],
};
