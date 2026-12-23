import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Comparações e cores'),
  subtitle: T('טוֹב מִן, לָבָן, שָׁחֹר'),
  section: T('Preposições, comparação, perguntas e tempo'),
  bibleRef: ['PRO.8.11', 'ECC.7.1', 'SNG.1.5', '1SA.9.2'],
  body: C(`O adjetivo hebraico não tem forma especial para «melhor» ou «maior». A comparação se faz com {מִן} (min), a mesma palavra de «desde».

## «Mais do que»

{טוֹב מִן} (tov min) é ao pé da letra «bom a partir de», isto é, «melhor do que»: {טוֹבָה חָכְמָה מִפְּנִינִים} (tova ḥokhma mippeninim) «a sabedoria é melhor do que joias». O adjetivo continua concordando com o nome.

## O mais alto grau

Para «o maior» ou «o menor», muitas vezes basta o artigo: {הַקָּטָן} (haqqatan) «o menor, o mais novo». O contexto mostra que se fala do grau mais alto.

## Igualdade

«Como, tal qual» é {כְּ}: {כַּשֶּׁלֶג} (kashsheleg) «como a neve».

## As cores

São adjetivos comuns e concordam com o nome: {לָבָן} (lavan) «branco», {לְבָנָה} (levana) «branca»; {שָׁחֹר} (shaḥor) «preto», {שְׁחֹרָה} (sheḥora) «preta»; {אָדֹם} (adom) «vermelho», {אֲדֻמָּה} (adumma) «vermelha». A Bíblia fala também de cor com nomes, como {תְּכֵלֶת} (tekhelet), um fio ou tecido azul-violeta.`),
  vocab: [
    V('חָכְמָה', 'חָכְמָה', 'sabedoria'),
    V('לָבָן', 'לָבָן', 'branco'),
    V('שָׁחֹר', 'שָׁחֹר', 'preto'),
    V('אָדֹם', 'אָדֹם', 'vermelho'),
    V('תְּכֵלֶת', 'תְּכֵלֶת', 'azul-violeta, tecido azul'),
    V('שֶׁלֶג', 'שֶׁלֶג', 'neve'),
    V('יַיִן', 'יַיִן', 'vinho'),
    V('שֶׁמֶן', 'שֶׁמֶן', 'óleo, azeite'),
    V('גָּבֹהַּ', 'גָּבֹהַּ', 'alto'),
    V('כֶּסֶף', 'כֶּסֶף', 'prata, dinheiro'),
  ],
  rules: [
    { n: '1', text: T('Adjetivo + {מִן} = «mais do que».') },
    { n: '2', text: T('O adjetivo não muda de grau; quem compara é {מִן}.') },
    { n: '3', text: T('As cores concordam: {לָבָן}, {לְבָנָה}.') },
  ],
  notes: [
    { label: T('Vermelho, homem e solo'), text: T('{אָדֹם} «vermelho», {אָדָם} (adam) «ser humano» e {אֲדָמָה} (adama) «solo» têm as mesmas três primeiras consoantes. Gênesis 2:7 aproxima as duas últimas: o homem é formado do pó do solo.') },
  ],
  examples: [
    { text: 'כִּי־טוֹבָה חָכְמָה מִפְּנִינִים', translit: 'ki tova ḥokhma mippeninim', gloss: T('Porque a sabedoria é melhor do que joias.') },
    { text: 'טוֹב שֵׁם מִשֶּׁמֶן טוֹב', translit: 'tov shem mishshemen tov', gloss: T('Melhor é um bom nome do que um bom óleo.') },
    { text: 'גָּבֹהַּ מִכָּל־הָעָם', translit: 'gavoah mikkol haʿam', gloss: T('Mais alto do que todo o povo.') },
    { text: 'שְׁחוֹרָה אֲנִי וְנָאוָה', translit: 'sheḥora ani venava', gloss: T('Eu sou morena e bela.') },
  ],
  tables: [
    { caption: T('Cores'), head: [T('Sentido'), T('Masculino'), T('Feminino')], rows: [[T('branco'), 'לָבָן', 'לְבָנָה'], [T('preto'), 'שָׁחֹר', 'שְׁחֹרָה'], [T('vermelho'), 'אָדֹם', 'אֲדֻמָּה']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {טוֹבָה חָכְמָה מִפְּנִינִים}, o que mostra a comparação?'), options: [T('o final {־ָה} de {טוֹבָה}'), T('{מִ} colado a {פְּנִינִים}'), T('a ordem das palavras')], answer: 1, explanation: T('{מִן} colado quer dizer «do que»; {־ָה} é só o feminino.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o feminino de {לָבָן}: ___ «branca».'), answer: 'לְבָנָה', hint: T('Acrescente o final comum do feminino.'), explanation: T('A cor concorda como qualquer adjetivo, e a primeira vogal se encurta.') },
    { kind: 'choose', prompt: T('Como se diz «maior do que o rei»?'), options: [T('גָּדוֹל כַּמֶּלֶךְ'), T('גָּדוֹל מִן־הַמֶּלֶךְ'), T('הַמֶּלֶךְ הַגָּדוֹל')], answer: 1, explanation: T('{מִן} compara; com {כְּ} seria «grande como o rei».') },
    { kind: 'match', prompt: T('Ligue o hebraico ao sentido.'), pairs: [{ a: 'שֶׁלֶג לָבָן', b: T('neve branca') }, { a: 'סוּס שָׁחֹר', b: T('cavalo preto') }, { a: 'טוֹב מִיַּיִן', b: T('melhor do que vinho') }, { a: 'כַּשֶּׁלֶג', b: T('como a neve') }], answer: [0, 1, 2, 3], explanation: T('O adjetivo vem depois do nome, {מִן} compara e {כְּ} iguala.') },
  ],
};
