import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('«Me», «te», «lo»: el objeto del verbo'),
  subtitle: T('שְׁלָחַנִי, יְבָרֶכְךָ, אֹתוֹ'),
  section: T('Lecturas y formas compuestas'),
  bibleRef: ['EXO.3.14', 'NUM.6.24', 'GEN.1.27', 'PSA.8.5'],
  body: C(`«Dios me envió», «él te guarde»: el hebreo tiene dos modos de decir «me», «te», «lo».

## Unido al verbo

El sufijo se pega al final del verbo: {שָׁלַח} (shalaḥ) «envió», {שְׁלָחַנִי} (shelaḥani) «me envió»; {יִשְׁמֹר} (yishmor) «guardará», {יִשְׁמָרְךָ} (yishmorkha) «te guardará». La palabra crece y las vocales de dentro cambian, pero las consonantes de la raíz siguen ahí.

## Los finales

{־נִי} es «me», {־ךָ} es «te», {־הוּ} o {־וֹ} es «lo», {־הָ} o {־ָהּ} es «la», {־נוּ} es «nos», {־ם} es «los». Casi todos se parecen a los sufijos del nombre; la diferencia mayor es {־נִי}, con {נ}.

## Una נ de más

En el yiqtol puede entrar una {נ} antes del sufijo, y se funde: {תִּזְכְּרֶנּוּ} (tizkerennu) «te acuerdas de él».

## Con אֵת

El otro modo es poner el sufijo en la marca del objeto: {אֹתִי} (oti) «me», {אֹתוֹ} (oto) «lo», {אֹתָהּ} (otah) «la», {אֹתָם} (otam) «los». Así {בָּרָא אֹתוֹ} (bara oto) es «lo creó». Los dos modos dicen lo mismo.`),
  vocab: [
    V('שָׁלַח', 'שָׁלַח', 'enviar'),
    V('שְׁלָחַנִי', 'שָׁלַח', 'me envió'),
    V('יְבָרֶכְךָ', 'בֵּרַךְ', 'te bendiga'),
    V('שָׁמַר', 'שָׁמַר', 'guardar'),
    V('זָכַר', 'זָכַר', 'acordarse'),
    V('עָזַב', 'עָזַב', 'dejar, abandonar'),
    V('אָהַב', 'אָהַב', 'amar'),
    V('אֹתוֹ', 'אֵת', 'lo, a él'),
    V('אָדָם', 'אָדָם', 'ser humano'),
  ],
  rules: [
    { n: '1', text: T('{־נִי} en el verbo es «me»; {־ִי} en el nombre es «mi».') },
    { n: '2', text: T('El sufijo del verbo muestra quién recibe la acción, no quién la hace.') },
    { n: '3', text: T('{אֹתוֹ} y un sufijo en el verbo valen lo mismo: «lo».') },
  ],
  notes: [
    { label: T('Cómo leer una palabra larga'), text: T('Quita del final el sufijo y del comienzo el prefijo, y busca la raíz. {יְבָרֶכְךָ} (yevarekhekha): {י} «él», {ברך} «bendecir», {־ךָ} «te».') },
  ],
  examples: [
    { text: 'אֶהְיֶה שְׁלָחַנִי אֲלֵיכֶם', translit: 'ehye shelaḥani alekhem', gloss: T('«Yo Soy» me envió a vosotros.') },
    { text: 'יְבָרֶכְךָ יְהוָה וְיִשְׁמְרֶךָ', translit: 'yevarekhekha Adonai veyishmerekha', gloss: T('El Señor te bendiga y te guarde.') },
    { text: 'מָה־אֱנוֹשׁ כִּי־תִזְכְּרֶנּוּ', translit: 'ma enosh ki tizkerennu', gloss: T('¿Qué es el hombre, para que te acuerdes de él?') },
    { text: 'בְּצֶלֶם אֱלֹהִים בָּרָא אֹתוֹ', translit: 'betselem elohim bara oto', gloss: T('A imagen de Dios lo creó.') },
  ],
  tables: [
    { caption: T('Los dos modos'), head: [T('Sentido'), T('Final en el verbo'), T('Con אֵת')], rows: [[T('me'), '־נִי', 'אֹתִי'], [T('te, masc.'), '־ךָ', 'אֹתְךָ'], [T('lo'), '־הוּ, ־וֹ', 'אֹתוֹ'], [T('la'), '־הָ, ־ָהּ', 'אֹתָהּ'], [T('nos'), '־נוּ', 'אֹתָנוּ'], [T('los'), '־ם', 'אֹתָם']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Quién envía y quién es enviado en {שְׁלָחַנִי}?'), options: [T('él envía, yo soy enviado'), T('yo envío, él es enviado'), T('nosotros enviamos, él es enviado')], answer: 0, explanation: T('El verbo sin otro final es «él», y {־נִי} es «me».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con la marca del objeto y su sufijo: {בָּרָא} ___ «lo creó».'), answer: ['אֹתוֹ', 'אוֹתוֹ'], hint: T('Es {אֵת} con el final de «él».'), explanation: T('Con el sufijo de «él», {אֵת} pasa a {אֹתוֹ}.') },
    { kind: 'choose', prompt: T('¿Qué quiere decir {יִשְׁמָרְךָ}?'), options: [T('él te guardará'), T('tú lo guardarás'), T('él me guardará')], answer: 0, explanation: T('{י} delante es «él»; {־ךָ} al final es «te».') },
    { kind: 'match', prompt: T('Une la forma con su sentido.'), pairs: [{ a: 'אֹתִי', b: T('me') }, { a: 'אֹתָהּ', b: T('la') }, { a: 'אֹתָנוּ', b: T('nos') }, { a: 'אֹתָם', b: T('los') }], answer: [0, 1, 2, 3], explanation: T('Los finales son los mismos sufijos que viste en el nombre.') },
  ],
};
