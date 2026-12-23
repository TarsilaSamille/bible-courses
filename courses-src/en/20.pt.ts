import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Onde vai o advérbio'),
  subtitle: T('he always prays, he is always here'),
  section: T('O advérbio'),
  bibleRef: ['JHN.11.42', '1CO.13.8', 'PHP.4.4'],
  body: C(`O lugar do advérbio é bastante fixo. Pense primeiro no tipo.

## Frequência: no meio

{always} «sempre», {often} «muitas vezes», {sometimes} «às vezes» e {never} «nunca» dizem com que frequência. Eles vão antes do verbo principal: {he always prays} «ele sempre ora».

Com {be}, vão depois: {he is always here}. Se há auxiliar, vão depois do primeiro: {I have always wanted it} «eu sempre quis isso», {he will never leave} «ele nunca irá embora».

## never já nega

{never} pede verbo afirmativo: {he never sleeps}. O português diz «não vem nunca», com duas negações; o inglês padrão usa uma.

## Modo, lugar e tempo: no fim

{he spoke gently} «falou com brandura». Quando há vários, a ordem comum é modo, lugar, tempo: {he taught well there yesterday}. O tempo também pode abrir a frase: {Yesterday he taught there}.

## Não separe verbo e objeto

{She speaks English well}, e não {She speaks well English}.

## still, already, yet

{still} «ainda» diz que continua: {he is still here}. {already} «já» diz que aconteceu: {he has already come}. {yet}, no fim, vai em negações e perguntas: {he has not come yet} «ele ainda não veio».`),
  vocab: [
    V('always', 'always', 'sempre'),
    V('often', 'often', 'muitas vezes'),
    V('sometimes', 'sometimes', 'às vezes'),
    V('never', 'never', 'nunca'),
    V('still', 'still', 'ainda (continua)'),
    V('already', 'already', 'já'),
    V('yet', 'yet', 'ainda (não)'),
    V('leave', 'leave', 'ir embora, deixar'),
    V('fail', 'fail', 'falhar'),
    V('rejoice', 'rejoice', 'alegrar-se'),
  ],
  rules: [
    { n: '1', text: T('Frequência: antes do verbo principal, depois de {be} e do primeiro auxiliar.') },
    { n: '2', text: T('{never} vai com verbo afirmativo.') },
    { n: '3', text: T('Nada entre o verbo e o objeto: {She speaks English well}.') },
  ],
  notes: [
    { label: T('alway'), text: T('Em Filipenses 4:4 a KJV escreve {alway}, forma antiga de {always}. A KJV também põe o advérbio em outros lugares: {thou hearest me always} é hoje {you always hear me}.') },
  ],
  examples: [
    { text: 'And I knew that thou hearest me always', gloss: T('E eu sabia que sempre me ouves.') },
    { text: 'Charity never faileth', gloss: T('O amor nunca falha.') },
    { text: 'Rejoice in the Lord alway', gloss: T('Alegrai-vos sempre no Senhor.') },
    { text: 'He is still here, but he has not eaten yet.', gloss: T('Ele ainda está aqui, mas ainda não comeu.') },
  ],
  tables: [
    { caption: T('O lugar de always'), head: [T('Verbo'), T('Exemplo')], rows: [[T('verbo principal'), 'he always prays'], ['be', 'he is always here'], [T('um auxiliar'), 'he will always pray'], [T('dois auxiliares'), 'he has always been loved']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('He always is been here.'), T('He is here never.'), T('He is always here.')], answer: 2, explanation: T('Com {be}, o advérbio de frequência vem logo depois do verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com uma palavra: «He has not come ___» («Ele ainda não veio»).'), answer: 'yet', hint: T('Vai no fim da negação.'), explanation: T('Na negação, «ainda não» se diz {not … yet}; {still} viria antes do auxiliar.') },
    { kind: 'choose', prompt: T('Onde vai {often} em {She reads the Psalms}?'), options: [T('She reads often the Psalms.'), T('She reads the often Psalms.'), T('She often reads the Psalms.')], answer: 2, explanation: T('Vai antes do verbo principal e não separa {reads} de {the Psalms}.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'always', b: T('sempre') }, { a: 'often', b: T('muitas vezes') }, { a: 'sometimes', b: T('às vezes') }, { a: 'never', b: T('nunca') }], answer: [0, 1, 2, 3], explanation: T('Vão do mais frequente ao que não acontece.') },
  ],
};
