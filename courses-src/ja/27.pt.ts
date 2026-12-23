import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('に (ni) e へ (e)'),
  subtitle: T('家にいる (ie ni iru), 父のところへ (chichi no tokoro e)'),
  section: T('Partículas'),
  bibleRef: ['GEN.12.1', 'LUK.15.18', 'JHN.2.1'],
  body: C(`{に} (ni) marca um ponto: um lugar, uma hora, uma pessoa. {へ}, que como partícula se lê e, marca a direção.

## {に} com lugar

Onde algo está: {家にいる} (ie ni iru) «estar em casa». Aonde se chega: {地に行く} (chi ni iku) «ir à terra».

## {に} com tempo

Hora e data marcadas: {三時に} (sanji ni) «às três», {三日目に} (mikkame ni) «no terceiro dia». Palavras como {今日} (kyō) «hoje» em geral vão sem partícula.

## {に} com pessoa

A quem se dá ou se diz: {子供に与える} (kodomo ni ataeru) «dar à criança».

## {に} com resultado

{なる} (naru) «tornar-se» pede {に}: {王になる} (ō ni naru) «tornar-se rei».

## {へ} (e)

{へ} aponta o rumo: {父のところへ帰る} (chichi no tokoro e kaeru) «voltar para junto do pai». Com verbos de ir e vir, {に} e {へ} servem muitas vezes os dois. Para dizer onde algo está, só {に}.

Antes de {の} (no) usa-se {へ}: {神への愛} (Kami e no ai) «o amor a Deus».`),
  vocab: [
    V('に', 'に', 'ni, em, a'),
    V('へ', 'へ', 'e, para, na direção de'),
    V('なる', 'なる', 'naru, tornar-se'),
    V('家', '家', 'ie, casa'),
    V('示す', '示す', 'shimesu, mostrar'),
    V('三日目', '三日目', 'mikkame, terceiro dia'),
    V('婚礼', '婚礼', 'konrei, casamento'),
    V('王', '王', 'ō, rei'),
  ],
  rules: [
    { n: '1', text: T('Onde algo está: {に} (ni).') },
    { n: '2', text: T('Hora marcada: {に} (ni).') },
    { n: '3', text: T('Direção: {へ} (e); também antes de {の} (no).') },
  ],
  notes: [
    { label: T('No alto de uma carta'), text: T('Depois do nome de quem recebe, a carta traz {へ} (e): {ヨハネへ} (Yohane e) «para João». Muitas cartas do Novo Testamento em japonês fazem assim.') },
  ],
  examples: [
    { text: 'わたしが示す地に行きなさい', translit: 'Watashi ga shimesu chi ni ikinasai.', gloss: T('Vai para a terra que eu mostrar.') },
    { text: '三日目にガリラヤのカナに婚礼があって', translit: 'Mikkame ni Gariraya no Kana ni konrei ga atte.', gloss: T('No terceiro dia houve um casamento em Caná da Galileia.') },
    { text: '立って、父のところへ帰って', translit: 'Tatte, chichi no tokoro e kaette.', gloss: T('Vou me levantar, voltar para meu pai e…') },
  ],
  tables: [
    { caption: T('Os usos de に (ni)'), head: [T('Uso'), T('Exemplo'), T('Sentido')], rows: [[T('lugar'), '家にいる (ie ni iru)', T('estar em casa')], [T('destino'), '町に行く (machi ni iku)', T('ir à cidade')], [T('hora'), '三時に来る (sanji ni kuru)', T('vir às três')], [T('pessoa'), '子供に与える (kodomo ni ataeru)', T('dar à criança')], [T('resultado'), '王になる (ō ni naru)', T('tornar-se rei')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «há água na casa»?'), options: [T('家に水がある (ie ni mizu ga aru)'), T('家へ水がある (ie e mizu ga aru)'), T('家を水がある (ie o mizu ga aru)')], answer: 0, explanation: T('Para dizer onde algo está usa-se {に} (ni); {へ} (e) é direção.') },
  exercises: [
    { kind: 'fill', prompt: T('«Vem às três»: {三時} (sanji) ___ {来ます} (kimasu). Uma letra de hiragana.'), answer: 'に', hint: T('A hora marcada é um ponto no tempo.'), explanation: T('Hora marcada leva {に} (ni).') },
    { kind: 'choose', prompt: T('Como se diz «o amor a Deus»?'), options: [T('神への愛 (Kami e no ai)'), T('神にの愛 (Kami ni no ai)'), T('愛への神 (ai e no kami)')], answer: 0, explanation: T('Antes de {の} (no) a direção se diz com {へ} (e), e a palavra principal, {愛} (ai), vem no fim.') },
    { kind: 'match', prompt: T('O que {に} (ni) marca em cada frase?'), pairs: [{ a: '家にいる (ie ni iru)', b: T('lugar onde está') }, { a: '三時に来る (sanji ni kuru)', b: T('hora') }, { a: '子供に与える (kodomo ni ataeru)', b: T('quem recebe') }, { a: '王になる (ō ni naru)', b: T('resultado') }], answer: [0, 1, 2, 3], explanation: T('O verbo e o nome mostram qual dos usos está na frase.') },
  ],
};
