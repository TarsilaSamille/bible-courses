import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('O advérbio'),
  subtitle: T('bene, vere, fortiter, hodie'),
  section: T('Advérbios e partículas'),
  bibleRef: ['JHN.4.17', 'MAT.27.54', 'PHP.4.4', 'REV.22.20'],
  body: C(`O advérbio diz como, quando ou onde algo acontece. Ele não tem gênero, número nem caso, e por isso não concorda com nada.

## Do adjetivo ao advérbio

Adjetivos em {-us}, {-a}, {-um} costumam trocar o final por {-e}: {verus}, {vere} «verdadeiramente»; {sanctus}, {sancte}. Adjetivos da terceira usam {-iter}, ou {-er} depois de {-nt-}: {fortis}, {fortiter} «com força»; {sapiens}, {sapienter} «sabiamente».

## Os irregulares

{bonus} faz {bene} «bem», {malus} faz {male} «mal», {facilis} faz {facile} «facilmente», {multus} faz {multum} «muito».

## Mais e muito

O comparativo do advérbio é o neutro do adjetivo: {fortius} «com mais força», {melius} «melhor». O superlativo termina em {-e}: {fortissime}.

## Tempo

{hodie} «hoje», {heri} «ontem», {cras} «amanhã», {nunc} «agora», {semper} «sempre», {cito} «logo, depressa».

## Lugar

O latim separa três perguntas: {ubi} «onde», {quo} «para onde», {unde} «de onde». As respostas seguem: {hic} «aqui», {huc} «para cá», {hinc} «daqui».`),
  vocab: [
    V('bene', 'bene', 'bem'),
    V('male', 'male', 'mal'),
    V('vere', 'vere', 'verdadeiramente'),
    V('semper', 'semper', 'sempre'),
    V('cito', 'cito', 'logo, depressa'),
    V('heri', 'heri', 'ontem'),
    V('cras', 'cras', 'amanhã'),
    V('ubi', 'ubi', 'onde'),
    V('unde', 'unde', 'de onde'),
    V('huc', 'huc', 'para cá'),
    V('valde', 'valde', 'muito'),
    V('sapiens', 'sapiens', 'sábio (gen. sapientis)'),
  ],
  rules: [
    { n: '1', text: T('Adjetivo da 1.ª e 2.ª: advérbio em {-e}. Da 3.ª: em {-iter} ou {-nter}.') },
    { n: '2', text: T('Comparativo do advérbio: {-ius}. Superlativo: {-issime}.') },
    { n: '3', text: T('{ubi} onde, {quo} para onde, {unde} de onde.') },
  ],
  notes: [
    { label: T('Advérbio ou adjetivo'), text: T('{melius} pode ser «melhor» como adjetivo neutro ({verbum melius} «palavra melhor») ou como advérbio ({melius facit} «faz melhor»). Veja se a palavra acompanha um nome ou um verbo.') },
  ],
  examples: [
    { text: 'Bene dixisti, quia non habeo virum', gloss: T('Disseste bem: não tenho marido.') },
    { text: 'Vere Filius Dei erat iste.', gloss: T('Verdadeiramente este era Filho de Deus.') },
    { text: 'Gaudete in Domino semper', gloss: T('Alegrai-vos sempre no Senhor.') },
    { text: 'Etiam venio cito', gloss: T('Sim, venho logo.') },
  ],
  tables: [
    { caption: T('Do adjetivo ao advérbio'), head: [T('Adjetivo'), T('Advérbio'), T('Comparativo'), T('Superlativo')], rows: [['verus', 'vere', 'verius', 'verissime'], ['fortis', 'fortiter', 'fortius', 'fortissime'], ['sapiens', 'sapienter', 'sapientius', 'sapientissime'], ['bonus', 'bene', 'melius', 'optime'], ['malus', 'male', 'pejus', 'pessime'], ['multus', 'multum', 'plus', 'plurimum']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o advérbio de {fortis}?'), options: [T('fortis'), T('fortem'), T('fortiter')], answer: 2, explanation: T('Adjetivos da terceira declinação formam o advérbio com {-iter}. {fortem} é acusativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Servus ___ fecit» («o servo fez mal»; de {malus}).'), answer: 'male', hint: T('É advérbio e não muda com o sujeito.'), explanation: T('O advérbio de {malus} é {male}, assim como o de {bonus} é {bene}.') },
    { kind: 'choose', prompt: T('«Para onde vais?» é:'), options: [T('Ubi vadis?'), T('Unde vadis?'), T('Quo vadis?')], answer: 2, explanation: T('Movimento para um lugar pede {quo}. {ubi} é «onde», parado, e {unde} é «de onde».') },
    { kind: 'match', prompt: T('Ligue o advérbio ao sentido.'), pairs: [{ a: 'heri', b: T('ontem') }, { a: 'hodie', b: T('hoje') }, { a: 'cras', b: T('amanhã') }, { a: 'semper', b: T('sempre') }], answer: [0, 1, 2, 3], explanation: T('São advérbios de tempo e têm uma só forma.') },
  ],
};
