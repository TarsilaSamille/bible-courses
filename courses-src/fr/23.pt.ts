import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('As preposições'),
  subtitle: T('à, de, en, dans, sur, chez, pour'),
  section: T('As preposições'),
  bibleRef: ['JHN.1.14', 'ROM.8.31', 'PSA.23.5', 'LUK.2.11'],
  body: C(`As preposições ligam palavras e mostram lugar, tempo, fim ou companhia. {à} e {de} você já conhece; aqui estão as outras mais usadas.

## Lugar

{dans} «dentro de, em»: {dans la vallée} «no vale». {sur} «sobre», {sous} «debaixo de», {devant} «diante de», {derrière} «atrás de», {entre} «entre dois», {parmi} «entre vários», {vers} «em direção a».

{chez} + pessoa é «na casa de»: {chez Pierre}, {chez moi} «na minha casa».

## Cidades e países

Cidade: {à Jérusalem}. País feminino: {en France}. País masculino: {au Brésil}. A mesma palavra vale para «estar em» e «ir a».

## Tempo

{dans deux jours} é «daqui a dois dias». {en deux jours} é o tempo gasto: «em dois dias». {avant} «antes de», {après} «depois de», {pendant} «durante».

## Fim, companhia, falta

{pour} «para, por», {avec} «com», {sans} «sem», {contre} «contra». {pour} e {sans} aceitam infinitivo: {pour vivre} «para viver», {sans parler} «sem falar».`),
  vocab: [
    V('dans', 'dans', 'em, dentro de'),
    V('sur', 'sur', 'sobre, em cima de'),
    V('sous', 'sous', 'debaixo de'),
    V('devant', 'devant', 'diante de'),
    V('derrière', 'derrière', 'atrás de'),
    V('parmi', 'parmi', 'entre (vários)'),
    V('chez', 'chez', 'na casa de'),
    V('vers', 'vers', 'em direção a'),
    V('pour', 'pour', 'para, por'),
    V('contre', 'contre', 'contra'),
    V('ville', 'ville', 'cidade'),
    V('vallée', 'vallée', 'vale'),
  ],
  rules: [
    { n: '1', text: T('Cidade: {à}. País feminino: {en}. País masculino: {au}.') },
    { n: '2', text: T('{chez} vai com pessoas, não com lugares.') },
    { n: '3', text: T('{dans} + tempo: daqui a. {en} + tempo: duração.') },
  ],
  notes: [
    { label: T('Países com vogal'), text: T('País masculino que começa com vogal também usa {en}: {en Israël}. País no plural usa {aux}: {aux États-Unis} «nos Estados Unidos».') },
  ],
  examples: [
    { text: 'elle a habité parmi nous', gloss: T('Ela habitou entre nós.') },
    { text: 'Si Dieu est pour nous, qui sera contre nous?', gloss: T('Se Deus é por nós, quem será contra nós?') },
    { text: 'Tu dresses devant moi une table', gloss: T('Preparas diante de mim uma mesa.') },
    { text: 'dans la ville de David, il vous est né un Sauveur', gloss: T('Na cidade de Davi vos nasceu um Salvador.') },
  ],
  tables: [
    { caption: T('Lugar'), head: [T('Preposição'), T('Sentido'), T('Exemplo')], rows: [['dans', T('dentro de'), 'dans la maison'], ['sur', T('sobre'), 'sur la table'], ['sous', T('debaixo de'), 'sous l’arbre'], ['devant', T('diante de'), 'devant la porte'], ['derrière', T('atrás de'), 'derrière la maison'], ['chez', T('na casa de'), 'chez mon père']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Na casa de Pedro» é:'), options: [T('dans Pierre'), T('en Pierre'), T('chez Pierre')], answer: 2, explanation: T('{chez} já contém a ideia de casa e vai com o nome da pessoa.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Il va ___ France» («ele vai à França»; {France} é feminino).'), answer: 'en', hint: T('Com {Brésil}, masculino, seria {au}.'), explanation: T('País feminino leva {en}, sem artigo, tanto para ir como para estar.') },
    { kind: 'choose', prompt: T('«Ele virá daqui a dois dias» é:'), options: [T('Il viendra en deux jours'), T('Il viendra pendant deux jours'), T('Il viendra dans deux jours')], answer: 2, explanation: T('{dans} + tempo aponta para o futuro a partir de agora.') },
    { kind: 'match', prompt: T('Ligue os contrários.'), pairs: [{ a: 'sur', b: 'sous' }, { a: 'devant', b: 'derrière' }, { a: 'avec', b: 'sans' }, { a: 'pour', b: 'contre' }], answer: [0, 1, 2, 3], explanation: T('{sur} e {sous} opõem cima e baixo; {devant} e {derrière}, frente e trás.') },
  ],
};
