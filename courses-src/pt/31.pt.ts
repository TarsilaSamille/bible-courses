import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Leitura: Marcos 4.35-41'),
  subtitle: T('Cala-te, aquieta-te'),
  section: T('Leitura'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`A tempestade no mar reúne quase tudo o que estudamos.

## A partida

{sendo já tarde} é gerúndio: «como já era tarde». {Passemos} é o subjuntivo de «nós», um convite: «vamos passar». {o levaram consigo}: {o} é Jesus, e {consigo} é «com eles».

## O perigo

{levantou-se grande temporal}: o perfeito conta o fato, e o sujeito vem depois. {subiam as ondas} e {se enchia de água}: o imperfeito mostra o que ia acontecendo. {ele estava na popa dormindo}: ação em curso.

## O pedido

{despertaram-no}: depois de som nasal, {o} vira {no}. {não te importa que pereçamos?} «não te preocupa que a gente morra?»: {importa que} leva subjuntivo.

## A ordem

{repreendeu o vento e disse ao mar}: o primeiro verbo é direto, o segundo pede {a}. {Cala-te, aquieta-te} são ordens a {tu}. {houve grande bonança}: {haver} «existir», no singular.

## A pergunta

{Por que sois tão tímidos?} fala com {vós}. No fim, {até o vento e o mar lhe obedecem}: {até} mostra espanto, o verbo está no plural, e {lhe} é «a ele», porque {obedecer} pede {a}.`),
  vocab: [
    V('temporal', 'temporal', 'tempestade forte'),
    V('popa', 'popa', 'parte de trás do barco'),
    V('almofada', 'almofada', 'objeto macio para a cabeça'),
    V('mestre', 'mestre', 'quem ensina'),
    V('repreender', 'repreender', 'advertir com firmeza'),
    V('bonança', 'bonança', 'calma do mar'),
    V('tímidos', 'tímido', 'medrosos'),
    V('temor', 'temor', 'medo, respeito profundo'),
    V('passar', 'passar', 'ir de um lado a outro'),
    V('barco', 'barco', 'embarcação'),
    V('importar', 'importar', 'ter importância'),
  ],
  rules: [
    { n: '1', text: T('{Passemos}: o subjuntivo de «nós» convida.') },
    { n: '2', text: T('Perfeito para os fatos: {levantou-se}; imperfeito para o cenário: {subiam}.') },
    { n: '3', text: T('Depois de som nasal, {o} vira {no}: {despertaram-no}.') },
  ],
  notes: [
    { label: T('Tímidos e temor'), text: T('Jesus pergunta por que são {tímidos}, «medrosos». No versículo seguinte eles sentem {um grande temor}, que aqui é medo com respeito diante dele.') },
  ],
  examples: [
    { text: 'Passemos para a outra margem.', gloss: T('Vamos para o outro lado do mar.') },
    { text: 'Mestre, não te importa que pereçamos?', gloss: T('Mestre, não te preocupa a nossa morte?') },
    { text: 'E o vento se aquietou, e houve grande bonança.', gloss: T('O vento parou, e o mar ficou muito calmo.') },
    { text: 'quem é este que até o vento e o mar lhe obedecem?', gloss: T('Que homem é esse, se o próprio mar cumpre sua ordem?') },
  ],
  tables: [
    { caption: T('As formas do trecho'), head: [T('Versículo'), T('Forma'), T('O que é')], rows: [['35', 'Passemos', T('convite a «nós»')], ['37', 'subiam', T('imperfeito, cenário')], ['38', 'dormindo', T('gerúndio, em curso')], ['38', 'pereçamos', T('subjuntivo, «nós»')], ['39', 'Cala-te', T('ordem a {tu}')], ['40', 'sois', T('presente, {vós}')]] },
  ],
  exercise: { kind: 'choose', prompt: T('A quem Jesus diz {Cala-te}?'), options: [T('aos discípulos'), T('ao mar'), T('à multidão')], answer: 1, explanation: T('O versículo diz {disse ao mar}, e {te} é singular.') },
  exercises: [
    { kind: 'fill', prompt: T('Junte o pronome {o}: «despertaram» + {o} dá «despertaram-___».'), answer: 'no', hint: T('O verbo termina em som nasal.'), explanation: T('Depois de {-m}, {o} vira {no}.') },
    { kind: 'choose', prompt: T('Por que o texto diz {subiam as ondas}, e não {subiram}?'), options: [T('para falar do futuro'), T('para mostrar a ação em andamento'), T('para dar uma ordem')], answer: 1, explanation: T('O imperfeito põe o leitor dentro da cena, enquanto as ondas sobem.') },
    { kind: 'match', prompt: T('Ligue a fala a quem fala.'), pairs: [{ a: 'Não te importa que pereçamos?', b: T('os discípulos, no perigo') }, { a: 'Ainda não tendes fé?', b: T('Jesus, depois da bonança') }, { a: 'Quem é este?', b: T('os discípulos, uns aos outros') }], answer: [0, 1, 2], explanation: T('{tendes} fala com {vós}, os discípulos; {pereçamos} fala de «nós», quem está no barco.') },
  ],
};
