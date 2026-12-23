import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Cómo se forman las palabras'),
  subtitle: T('desfazer, livraria, planalto'),
  section: T('Las palabras y sus clases'),
  bibleRef: ['JAS.1.22', 'MAT.5.9'],
  body: C(`El portugués forma palabras de dos modos principales: la derivación parte de una sola raíz; la composición junta dos o más.

## Derivación con afijos

En la prefijal entra un prefijo: {fazer} «hacer», {desfazer} «deshacer». En la sufijal entra un sufijo: {livro} «libro», {livraria} «librería». En la parasintética entran los dos a la vez: {rico} «rico», {enriquecer} «enriquecer». No existe la palabra solo con el prefijo ni solo con el sufijo.

## Derivación sin afijo

En la regresiva, el verbo pierde el final y da un sustantivo: {pescar} «pescar», {a pesca} «la pesca»; {chorar} «llorar», {o choro} «el llanto». En la impropia, la palabra cambia de clase sin cambiar de forma: {jantar} «cenar» es verbo, {o jantar} «la cena» es sustantivo.

## Composición

En la yuxtaposición, las palabras quedan enteras: {passatempo} «pasatiempo», {guarda-chuva} «paraguas». En la aglutinación, una de ellas pierde algún sonido: {planalto} «meseta» viene de {plano} «plano» y {alto} «alto»; {aguardente} «aguardiente» viene de {água} «agua» y {ardente} «ardiente».`),
  vocab: [
    V('derivação', 'derivação', 'derivación'),
    V('composição', 'composição', 'composición'),
    V('desfazer', 'desfazer', 'deshacer'),
    V('enriquecer', 'enriquecer', 'enriquecer'),
    V('pesca', 'pesca', 'pesca'),
    V('choro', 'choro', 'llanto'),
    V('cumpridores', 'cumpridor', 'cumplidores'),
    V('ouvintes', 'ouvinte', 'oyentes'),
    V('pacificadores', 'pacificador', 'pacificadores'),
  ],
  rules: [
    { n: '1', text: T('Una sola raíz: derivación. Dos o más: composición.') },
    { n: '2', text: T('Prefijo y sufijo a la vez, sin forma intermedia: parasintética.') },
    { n: '3', text: T('Palabras enteras: yuxtaposición. Pérdida de sonido: aglutinación.') },
  ],
  notes: [
    { label: T('El guion con {anti-}'), text: T('Ante {s} y {r} no hay guion y la letra se dobla: {antissocial} «antisocial». Ante {i} y {h} hay guion: {anti-inflamatório} «antiinflamatorio», {anti-higiênico} «antihigiénico».') },
  ],
  examples: [
    { text: 'sede cumpridores da palavra e não somente ouvintes', gloss: T('Sed cumplidores de la palabra y no solo oyentes. «Cumpridor» viene de «cumprir», y «ouvinte» viene de «ouvir»: derivación sufijal.') },
    { text: 'bem-aventurados os pacificadores', gloss: T('Bienaventurados los pacificadores. «Bem-aventurado» junta «bem» y «aventurado» sin pérdida de sonido: yuxtaposición.') },
    { text: 'O choro durou uma noite.', gloss: T('El llanto duró una noche. «Choro» viene del verbo «chorar»: derivación regresiva.') },
  ],
  tables: [
    { caption: T('Modos de formar palabras'), head: [T('Proceso'), T('Ejemplo'), T('Origen')], rows: [[T('prefijal'), 'desfazer', 'des-, fazer'], [T('sufijal'), 'livraria', 'livro, -aria'], [T('parasintética'), 'enriquecer', 'en-, rico, -ecer'], [T('regresiva'), 'a pesca', 'pescar'], [T('impropia'), 'o jantar', 'jantar'], [T('yuxtaposición'), 'passatempo', 'passa, tempo'], [T('aglutinación'), 'planalto', 'plano, alto']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se formó {enriquecer}?'), options: [T('por composición'), T('por derivación regresiva'), T('por derivación parasintética')], answer: 2, explanation: T('El prefijo {en-} y el sufijo {-ecer} entraron juntos en la raíz de {rico}.') },
  exercises: [
    { kind: 'fill', prompt: T('Forma el sustantivo por derivación regresiva: {pescar}, a ___.'), answer: 'pesca', hint: T('Quita el final del verbo; no pongas sufijo.'), explanation: T('El verbo perdió la {-r} y pasó a nombrar la acción.') },
    { kind: 'choose', prompt: T('¿Por qué {planalto} es aglutinación?'), options: [T('porque tiene sufijo'), T('porque las dos palabras quedaron enteras'), T('porque {plano} perdió un sonido')], answer: 2, explanation: T('De {plano} quedó {plan-}. Si quedara entero, sería yuxtaposición.') },
    { kind: 'match', prompt: T('Une la palabra con su modo de formación.'), pairs: [{ a: 'desfazer', b: T('prefijal') }, { a: 'livraria', b: T('sufijal') }, { a: 'passatempo', b: T('yuxtaposición') }, { a: 'o choro', b: T('regresiva') }], answer: [0, 1, 2, 3], explanation: T('Busca primero cuántas raíces hay; luego mira qué se añadió o se quitó.') },
  ],
};
