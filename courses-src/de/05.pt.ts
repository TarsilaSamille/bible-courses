import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Quando não se usa artigo'),
  subtitle: T('Gott ist Liebe; ich trinke Wasser'),
  section: T('Os artigos'),
  bibleRef: ['1JN.4.8', 'MRK.1.16', '1CO.13.13'],
  body: C(`Muitas vezes o nome alemão aparece sozinho, sem {der} nem {ein}.

## Profissão, origem, fé

Depois de {sein} «ser», a profissão vem sem artigo: {Er ist Lehrer} «ele é professor». O mesmo vale para a origem e a fé: {Sie ist Deutsche} «ela é alemã», {Ich bin Christ} «sou cristão». Com um adjetivo, o artigo volta: {Er ist ein guter Lehrer} «ele é um bom professor».

## Quantidade não medida

{Ich trinke Wasser} «bebo água», {Wir essen Brot} «comemos pão».

## Ideias em geral

{Gott ist Liebe} «Deus é amor». Também em séries: {Glaube, Hoffnung, Liebe} «fé, esperança, amor».

## Idiomas, cidades e países

{Ich lerne Deutsch} «aprendo alemão». {Berlin}, {Deutschland} e {Brasilien} vão sem artigo; em português dizemos «a Alemanha», «o Brasil». Alguns poucos países têm artigo: {die Schweiz} «a Suíça», {die Türkei} «a Turquia».

## Com dias e estações há artigo

Ele se esconde na preposição: {am Sonntag} «no domingo», {im Sommer} «no verão».`),
  vocab: [
    V('der Lehrer', 'Lehrer', 'professor'),
    V('der Fischer', 'Fischer', 'pescador'),
    V('der Christ', 'Christ', 'cristão'),
    V('das Wasser', 'Wasser', 'água'),
    V('die Hoffnung', 'Hoffnung', 'esperança'),
    V('der Sonntag', 'Sonntag', 'domingo'),
    V('der Sommer', 'Sommer', 'verão'),
    V('trinken', 'trinken', 'beber'),
    V('essen', 'essen', 'comer'),
    V('lernen', 'lernen', 'aprender'),
  ],
  rules: [
    { n: '1', text: T('Profissão depois de {sein}: sem artigo. Com adjetivo: {ein guter Lehrer}.') },
    { n: '2', text: T('Substância em quantidade não medida: sem artigo.') },
    { n: '3', text: T('A maioria dos países vai sem artigo; {die Schweiz} e {die Türkei} o levam.') },
  ],
  notes: [
    { label: T('Com ou sem artigo'), text: T('No mesmo capítulo, a Bíblia de Lutero traz {Gott ist Liebe} (1 João 4:8) e {Gott ist die Liebe} (4:16). Com nomes de ideias, muitas vezes as duas formas são possíveis.') },
  ],
  examples: [
    { text: 'denn Gott ist Liebe', gloss: T('Porque Deus é amor.') },
    { text: 'denn sie waren Fischer', gloss: T('Porque eram pescadores.') },
    { text: 'Nun aber bleibt Glaube, Hoffnung, Liebe', gloss: T('Agora, porém, permanecem fé, esperança, amor.') },
    { text: 'Ich trinke Wasser und lerne Deutsch.', gloss: T('Bebo água e aprendo alemão.') },
  ],
  tables: [
    { caption: T('Sem artigo ou com artigo'), head: [T('Sem artigo'), T('Com artigo')], rows: [['Er ist Lehrer.', 'Er ist ein guter Lehrer.'], ['Ich trinke Wasser.', 'Das Wasser ist gut.'], ['Deutschland', 'die Schweiz'], ['Ich lerne Deutsch.', 'am Sonntag, im Sommer']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele é pescador» é:'), options: [T('Er ist einen Fischer.'), T('Er ist den Fischer.'), T('Er ist Fischer.')], answer: 2, explanation: T('A profissão depois de {sein} dispensa o artigo, e depois de {sein} não há objeto direto.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Er ist ___ guter Lehrer» («Ele é um bom professor»).'), answer: 'ein', hint: T('Há um adjetivo antes da profissão.'), explanation: T('Com adjetivo, o artigo volta; no masculino depois de {sein}, ele é {ein}.') },
    { kind: 'choose', prompt: T('Qual destes países leva artigo na frase comum?'), options: [T('Deutschland'), T('Brasilien'), T('Schweiz')], answer: 2, explanation: T('Diz-se {die Schweiz}. Os outros dois vão sem artigo.') },
    { kind: 'match', prompt: T('Por que não há artigo? Ligue a frase ao motivo.'), pairs: [{ a: 'Er ist Fischer.', b: T('profissão') }, { a: 'Ich trinke Wasser.', b: T('quantidade não medida') }, { a: 'Ich lerne Deutsch.', b: T('idioma') }, { a: 'Gott ist Liebe.', b: T('ideia geral') }], answer: [0, 1, 2, 3], explanation: T('São os quatro usos mais comuns do nome sem artigo.') },
  ],
};
