import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('El adverbio: el lugar en la frase'),
  subtitle: T('já não existe, só Pedro, agora conheço'),
  section: T('El adjetivo y el adverbio'),
  bibleRef: ['REV.21.1', 'MRK.4.41', 'LUK.15.21', '1CO.13.12'],
  body: C(`El adverbio tiene más libertad que otras palabras, pero el lugar cambia el énfasis y, a veces, el sentido.

## Tiempo al principio o al final

{Ontem ele chegou}, {Ele chegou ontem} «llegó ayer». Al principio, el tiempo se vuelve escenario. La Almeida lo separa con comas: {agora, conheço em parte} «ahora conozco en parte».

## Modo después del verbo

El «cómo» suele ir justo después del verbo: {falou claramente} «habló claramente», {guia-me mansamente}.

## sempre, nunca, já, ainda

Suelen ir antes del verbo: {nunca morrerá} «nunca morirá», {ainda estava longe} «todavía estaba lejos». {já} es «ya»: {já chegou} «ya llegó».

## já não y não mais

{já não existe} «ya no existe». El habla de Brasil prefiere {não existe mais}, literalmente «no existe más». Las dos dicen que algo terminó.

## só y até

Van junto a la palabra que destacan. {Só Pedro viu Jesus} «solo Pedro vio a Jesús»: nadie más lo vio. {Pedro viu só Jesus} «Pedro vio solo a Jesús»: no vio a nadie más. {até} es «hasta, incluso»: {até o vento e o mar lhe obedecem} «hasta el viento y el mar le obedecen».

## muito

Va antes del adjetivo y después del verbo: {muito bom} «muy bueno», {chorou muito} «lloró mucho».`),
  vocab: [
    V('já', 'já', 'ya'),
    V('ainda', 'ainda', 'todavía'),
    V('só', 'só', 'solo'),
    V('até', 'até', 'hasta, incluso'),
    V('longe', 'longe', 'lejos'),
    V('parte', 'parte', 'parte'),
    V('digno', 'digno', 'digno'),
    V('chegar', 'chegar', 'llegar'),
    V('existir', 'existir', 'existir'),
    V('vento', 'vento', 'viento'),
    V('mar', 'mar', 'mar'),
  ],
  rules: [
    { n: '1', text: T('{só} y {até} van junto a la palabra destacada.') },
    { n: '2', text: T('{já não} + verbo dice lo mismo que {não} + verbo + {mais}.') },
    { n: '3', text: T('{muito} antes del adjetivo, después del verbo.') },
  ],
  notes: [
    { label: T('El adjetivo só'), text: T('{só} también es adjetivo, «solo, sin compañía», y entonces tiene plural: {eles estão sós} «están solos». El adverbio «solamente» no cambia: {só eles vieram} «solo ellos vinieron».') },
  ],
  examples: [
    { text: 'o mar já não existe', gloss: T('El mar ya no existe.') },
    { text: 'até o vento e o mar lhe obedecem', gloss: T('Hasta el viento y el mar le obedecen.') },
    { text: 'já não sou digno de ser chamado teu filho', gloss: T('Ya no soy digno de ser llamado tu hijo.') },
    { text: 'agora, conheço em parte', gloss: T('Ahora conozco en parte.') },
  ],
  tables: [
    { caption: T('El lugar habitual'), head: [T('Tipo'), T('Lugar'), T('Ejemplo')], rows: [[T('tiempo'), T('principio o final'), 'Hoje ele veio.'], [T('modo'), T('después del verbo'), 'Falou bem.'], [T('frecuencia'), T('antes del verbo'), 'Ele sempre ora.'], [T('énfasis'), T('junto a la palabra'), 'Só Deus sabe.']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase dice que nadie más oró?'), options: [T('Maria só orou.'), T('Só Maria orou.'), T('Maria orou só ontem.')], answer: 1, explanation: T('{só} ante {Maria} limita la persona. Ante {orou} limita la acción.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el sentido de «incluso»: «___ os reis vieram».'), answer: 'até', hint: T('Tiene tres letras y acento.'), explanation: T('{até} junto a {os reis} muestra que ni ellos faltaron.') },
    { kind: 'choose', prompt: T('{Ele já não mora aqui} quiere decir:'), options: [T('nunca vivió aquí'), T('vivía aquí y se mudó'), T('va a vivir aquí pronto')], answer: 1, explanation: T('{já não} marca que algo terminó.') },
    { kind: 'match', prompt: T('Une la frase con su sentido.'), pairs: [{ a: 'já não chora', b: 'não chora mais' }, { a: 'ainda não chora', b: 'não chora por enquanto' }, { a: 'nunca chora', b: 'não chora em tempo nenhum' }, { a: 'só chora', b: 'não faz outra coisa' }], answer: [0, 1, 2, 3], explanation: T('El adverbio ante el verbo cambia todo el sentido.') },
  ],
};
