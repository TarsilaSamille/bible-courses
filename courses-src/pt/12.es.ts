import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Por, para y la crasis'),
  subtitle: T('por amor, para o bem, à luz'),
  section: T('Las palabras de enlace'),
  bibleRef: ['JHN.14.6', 'PSA.23.2-3', 'GEN.1.5', 'MAT.6.13'],
  body: C(`Las preposiciones son palabras cortas que enlazan. Tres de ellas piden atención.

## por

Dice la causa, el medio, quien actúa y el lugar por donde se pasa: {por amor do seu nome} «por amor de su nombre», {foi feito por ele} «fue hecho por él», {pelo vale} «por el valle». {senão por mim} es «sino por mí».

## para

Dice el destino, la finalidad y a quién se destina algo: {para a outra margem} «a la otra orilla», {para testemunho} «para testimonio», {pão para os pobres} «pan para los pobres». Ante infinitivo es «con el fin de»: {saiu para semear} «salió a sembrar».

## a + a da à

La preposición {a} se funde con el artículo {a} «la». Esa fusión se llama crasis y se marca con acento grave: {à luz} «a la luz», {às trevas} «a las tinieblas». También con {aquele} «aquel»: {àquele}. El español escribe las dos palabras: «a la».

## La prueba del masculino

Cambia la palabra femenina por una masculina. Si aparece {ao} «al», se escribe {à}: {foi ao templo} «fue al templo», luego {foi à casa do rei} «fue a la casa del rey».

## Dónde no hay crasis

Sin artículo femenino no hay crasis: ante masculino, {a pé} «a pie»; ante verbo, {a falar}; ante el artículo {uma}. En {a águas tranquilas} «a aguas tranquilas», {a} está en singular y el nombre en plural: es solo preposición.`),
  vocab: [
    V('por', 'por', 'por'),
    V('para', 'para', 'para'),
    V('à', 'à', 'a la'),
    V('margem', 'margem', 'orilla'),
    V('vale', 'vale', 'valle'),
    V('testemunho', 'testemunho', 'testimonio'),
    V('tentação', 'tentação', 'tentación'),
    V('senão', 'senão', 'sino'),
    V('tranquilas', 'tranquilo', 'tranquilas'),
    V('noite', 'noite', 'noche'),
  ],
  rules: [
    { n: '1', text: T('{por}: causa, medio, agente, paso. {para}: destino y finalidad.') },
    { n: '2', text: T('{a} + {a} da {à}; {a} + {as} da {às}.') },
    { n: '3', text: T('Si con un masculino se dice {ao}, con el femenino se escribe {à}.') },
  ],
  notes: [
    { label: T('Ante el posesivo'), text: T('Ante {minha}, {tua}, {sua} en singular, el artículo es libre en Brasil, y la crasis también: {à sua casa} y {a sua casa} son correctos para «a su casa».') },
  ],
  examples: [
    { text: 'Ninguém vem ao Pai senão por mim.', gloss: T('Nadie viene al Padre sino por mí.') },
    { text: 'E Deus chamou à luz Dia', gloss: T('Y Dios llamó a la luz Día.') },
    { text: 'não nos induzas à tentação', gloss: T('No nos lleves a la tentación.') },
    { text: 'guia-me pelas veredas da justiça por amor do seu nome', gloss: T('Me guía por sendas de justicia por amor de su nombre.') },
  ],
  tables: [
    { caption: T('Con crasis y sin crasis'), head: [T('Frase'), T('Por qué')], rows: [['voltou à terra', T('a + artículo a')], ['às três horas', T('a + artículo as')], ['voltou ao mar', T('masculino: ao')], ['começou a orar', T('sin artículo ante este verbo')], ['foi a uma casa', T('uma ya ocupa el lugar del artículo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase está bien escrita?'), options: [T('Ele voltou à cidade.'), T('Ele veio à pé.'), T('Ele começou à falar.')], answer: 0, explanation: T('Con masculino sería {ao campo}, luego {à cidade}. {pé} es masculino y {falar} es verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Une la preposición {a} al artículo: «Ele deu água ___ ovelhas» («dio agua a las ovejas»).'), answer: 'às', hint: T('{ovelhas} es femenino plural.'), explanation: T('Con masculino sería {aos servos}; con femenino es {às ovelhas}.') },
    { kind: 'choose', prompt: T('En {Ele saiu para semear}, {para} dice:'), options: [T('la finalidad'), T('la causa'), T('quién actúa')], answer: 0, explanation: T('Ante infinitivo, {para} quiere decir «con el fin de».') },
    { kind: 'match', prompt: T('Une la expresión con el valor de la preposición.'), pairs: [{ a: 'feito por ele', b: T('quién actúa') }, { a: 'andou pelo vale', b: T('lugar de paso') }, { a: 'pão para os pobres', b: T('a quién se destina') }, { a: 'morreu por falta de água', b: T('causa') }], answer: [0, 1, 2, 3], explanation: T('{por} tiene varios valores; el contexto elige uno.') },
  ],
};
