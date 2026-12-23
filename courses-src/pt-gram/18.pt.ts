import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Casos especiais de concordância'),
  subtitle: T('havia trevas, faz dois anos, são três horas'),
  section: T('A flexão e a concordância'),
  bibleRef: ['GEN.1.2', 'JHN.14.2', 'MRK.4.36'],
  body: C(`Em alguns casos o verbo não segue a regra simples, porque não há sujeito ou porque ele é difícil de ver.

## {haver} e {fazer}

No sentido de existir, {haver} não tem sujeito e fica no singular: {havia muitos barcos}. {existir} tem sujeito e concorda: {existiam muitos barcos}. {fazer}, indicando tempo passado, também fica no singular: {faz dois anos}.

## {ser} nas horas

Concorda com o número: {é uma hora}, {são três horas}.

## O pronome {se}

Com verbo transitivo direto, forma passiva, e o verbo concorda: {abriram-se as portas}, isto é, as portas foram abertas. Com verbo que pede preposição, o sujeito é indeterminado, e o verbo fica no singular: {precisa-se de obreiros}.

## A maioria

{a maioria dos homens creu} concorda com {maioria}; {a maioria dos homens creram} concorda com {homens}. As duas são aceitas.

## No nome

{é proibida a entrada}, com artigo, concorda. {é proibido entrada}, sem artigo, não varia.`),
  vocab: [
    V('existir', 'existir', 'ter existência'),
    V('impessoal', 'impessoal', 'que não tem sujeito'),
    V('maioria', 'maioria', 'a maior parte'),
    V('barco', 'barco', 'embarcação'),
    V('obreiros', 'obreiro', 'trabalhadores'),
    V('abismo', 'abismo', 'lugar muito fundo'),
    V('moradas', 'morada', 'lugares de habitação'),
    V('porta', 'porta', 'abertura de entrada'),
  ],
  rules: [
    { n: '1', text: T('{haver} com o sentido de existir: terceira pessoa do singular.') },
    { n: '2', text: T('{se} com transitivo direto: o verbo concorda com o sujeito passivo.') },
    { n: '3', text: T('{se} com verbo preposicionado: verbo no singular.') },
  ],
  notes: [
    { label: T('O auxiliar também fica no singular'), text: T('Na locução com {haver} existencial, o auxiliar não vai ao plural: {deve haver muitas moradas}, {pode haver dúvidas}. Com {existir}, vai: {devem existir muitas moradas}.') },
  ],
  examples: [
    { text: 'havia trevas sobre a face do abismo', gloss: T('«Trevas» é objeto direto de «havia», não sujeito.') },
    { text: 'Na casa de meu Pai há muitas moradas', gloss: T('Nome no plural, «há» no singular.') },
    { text: 'havia também com ele outros barquinhos', gloss: T('«Outros barquinhos» é plural, e «havia» fica no singular.') },
  ],
  tables: [
    { caption: T('Singular ou plural?'), head: [T('Exemplo'), T('Por quê')], rows: [['Havia dois reis.', T('haver impessoal')], ['Existiam dois reis.', T('sujeito: dois reis')], ['Faz dez anos.', T('tempo passado, sem sujeito')], ['São dez horas.', T('ser concorda com a hora')], ['Abriram-se as portas.', T('sujeito: as portas')], ['Precisa-se de obreiros.', T('sujeito indeterminado')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: «___ dois reis naquela terra.»'), options: [T('Havia'), T('Haviam'), T('Existia')], answer: 0, explanation: T('{haver} com sentido de existir fica no singular. {existir} pediria o plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {fazer} no presente: «___ dez anos que ele voltou.»'), answer: 'Faz', hint: T('O verbo não tem sujeito.'), explanation: T('Indicando tempo passado, {fazer} é impessoal e fica no singular.') },
    { kind: 'choose', prompt: T('Qual segue a norma da escrita?'), options: [T('Abriram-se as portas.'), T('Abriu-se as portas.'), T('Se abriram as portas.')], answer: 0, explanation: T('{as portas} é o sujeito da passiva com {se}, e o pronome não abre o período.') },
    { kind: 'match', prompt: T('Ligue a frase à razão da concordância.'), pairs: [{ a: 'Havia muitos discípulos.', b: T('verbo sem sujeito, no singular') }, { a: 'Existiam muitos discípulos.', b: T('verbo que concorda com o sujeito depois dele') }, { a: 'Precisa-se de obreiros.', b: T('sujeito indeterminado com «se»') }, { a: 'São três horas.', b: T('verbo que concorda com a hora') }], answer: [0, 1, 2, 3], explanation: T('{haver} e {existir} têm o mesmo sentido, mas construções diferentes.') },
  ],
};
