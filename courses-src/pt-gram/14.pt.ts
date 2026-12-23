import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Plural, gênero e grau'),
  subtitle: T('corações, irmã, santíssimo'),
  section: T('A flexão e a concordância'),
  bibleRef: ['PHP.4.7', 'JHN.1.4', 'PSA.23.3'],
  body: C(`O substantivo e o adjetivo se flexionam em número e em gênero. O grau indica tamanho ou intensidade.

## O plural

Final em vogal recebe {-s}: {casas}. Final em {-r} ou {-z} recebe {-es}: {pastores}, {luzes}. Final em {-m} vira {-ns}: {homens}. Final em {-al}, {-el}, {-ol} troca o {-l} por {-is}: {animais}, {fiéis}, {sóis}.

## O final {-ão}

Tem três plurais: {-ões}, o mais comum, {corações}; {-ães}, {pães}; {-ãos}, {irmãos}, {mãos}. Aprenda cada palavra com o seu.

## O gênero

Muitos trocam {-o} por {-a}: {filho}, {filha}. Outros mudam mais: {irmão}, {irmã}; {leão}, {leoa}; {profeta}, {profetisa}. Alguns usam outra palavra: {homem}, {mulher}.

## O grau

No substantivo há aumentativo, {casarão}, e diminutivo, {casinha}. No adjetivo há comparativo, {mais forte que}, e superlativo, {santíssimo} ou {muito santo}.`),
  vocab: [
    V('plural', 'plural', 'forma que indica mais de um'),
    V('corações', 'coração', 'centro dos sentimentos'),
    V('pães', 'pão', 'alimentos de farinha assada'),
    V('irmã', 'irmã', 'filha dos mesmos pais'),
    V('leoa', 'leoa', 'fêmea do leão'),
    V('profetisa', 'profetisa', 'mulher que profetiza'),
    V('animais', 'animal', 'seres vivos que se movem'),
    V('veredas', 'vereda', 'caminhos estreitos'),
    V('santíssimo', 'santo', 'muito santo'),
  ],
  rules: [
    { n: '1', text: T('{-r}, {-z}: mais {-es}. {-m}: {-ns}. {-al}, {-el}, {-ol} tônicos: {-ais}, {-éis}, {-óis}.') },
    { n: '2', text: T('{-ão} faz {-ões}, {-ães} ou {-ãos}, conforme a palavra.') },
    { n: '3', text: T('O gênero da palavra não depende só da terminação: veja o artigo.') },
  ],
  notes: [
    { label: T('Uma forma para dois'), text: T('Alguns nomes têm um gênero só, para homem e mulher: {a criança}, {a testemunha}. Outros mudam só o artigo: {o mártir}, {a mártir}. E {lápis} não muda no plural: {os lápis}.') },
  ],
  examples: [
    { text: 'guardará os vossos corações e os vossos sentimentos', gloss: T('«Coração» faz «corações»; «sentimento» só recebe «-s».') },
    { text: 'a vida era a luz dos homens', gloss: T('«Homem» termina em «-m» e faz «homens».') },
    { text: 'guia-me pelas veredas da justiça', gloss: T('«Veredas» é feminino plural; «pelas» traz o artigo «as».') },
  ],
  tables: [
    { caption: T('O plural pelo final da palavra'), head: [T('Final'), 'Singular', 'Plural'], rows: [[T('vogal'), 'casa', 'casas'], ['-r, -z', 'pastor, luz', 'pastores, luzes'], ['-m', 'homem', 'homens'], ['-al, -el', 'animal, fiel', 'animais, fiéis'], ['-ão, -ões', 'coração', 'corações'], ['-ão, -ães', 'pão', 'pães'], ['-ão, -ãos', 'mão', 'mãos']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o plural de {pão}?'), options: [T('pãos'), T('pões'), T('pães')], answer: 2, explanation: T('{pão} é do grupo menor, com {-ães}, como {cão}, {cães}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha no plural: a luz, as ___.'), answer: 'luzes', hint: T('Final em {-z} recebe {-es}.'), explanation: T('O {z} se mantém e entra {-es}.') },
    { kind: 'choose', prompt: T('O plural de {fiel} é:'), options: [T('fieles'), T('fiels'), T('fiéis')], answer: 2, explanation: T('O final {-el} tônico vira {-éis}.') },
    { kind: 'match', prompt: T('Ligue o masculino ao feminino.'), pairs: [{ a: 'irmão', b: 'irmã' }, { a: 'leão', b: 'leoa' }, { a: 'homem', b: 'mulher' }, { a: 'profeta', b: 'profetisa' }], answer: [0, 1, 2, 3], explanation: T('Nem todo feminino se faz com a simples troca de {-o} por {-a}.') },
  ],
};
