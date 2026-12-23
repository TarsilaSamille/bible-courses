import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Las preposiciones'),
  subtitle: T('בַּבַּיִת, לַמֶּלֶךְ, מֵאֶרֶץ'),
  section: T('Preposiciones, comparación, preguntas y tiempo'),
  bibleRef: ['GEN.2.2', 'GEN.12.4', 'PSA.121.7', 'PSA.136.1'],
  body: C(`Tres preposiciones tienen una sola letra y se pegan a la palabra siguiente: {בְּ} (be) «en, con», {כְּ} (ke) «como», {לְ} (le) «a, para».

## Con el artículo

Cuando la palabra tiene artículo, su {ה} desaparece y la preposición se queda con la vocal: {בְּ} + {הַבַּיִת} da {בַּבַּיִת} (babbayit) «en la casa». Del mismo modo, {לַמֶּלֶךְ} (lammelekh) «al rey». Sin artículo, {לְמֶלֶךְ} (lemelekh) es «a un rey».

## Ante sheva

Dos letras seguidas con sheva no comienzan palabra, por eso la primera recibe «i»: {בִּדְבַר} (bidvar) «por la palabra de».

## «De», «desde»

{מִן} (min) puede quedar separada, pero muchas veces se pega y la {נ} se funde en la letra siguiente: {מִכָּל} (mikkol) «de todo». Ante gutural, la vocal se alarga: {מֵאֶרֶץ} (meerets) «de la tierra».

## Las que quedan aparte

{אֶל} (el) «hacia», {עַל} (ʿal) «sobre», {עִם} (ʿim) «con», {תַּחַת} (taḥat) «debajo de, en lugar de», {אַחֲרֵי} (aḥare) «después de», {לִפְנֵי} (lifne) «delante de», {בֵּין} (ben) «entre». También reciben sufijos: {עָלַי} (ʿalay) «sobre mí», {אַחֲרָיו} (aḥarav) «después de él».`),
  vocab: [
    V('בְּ', 'בְּ', 'en, con, por'),
    V('לְ', 'לְ', 'a, para'),
    V('מִן', 'מִן', 'de, desde'),
    V('אֶל', 'אֶל', 'hacia, a'),
    V('עִם', 'עִם', 'con'),
    V('תַּחַת', 'תַּחַת', 'debajo de, en lugar de'),
    V('אַחֲרֵי', 'אַחֲרֵי', 'después de, detrás de'),
    V('לִפְנֵי', 'לִפְנֵי', 'delante de, antes de'),
    V('בֵּין', 'בֵּין', 'entre'),
    V('מָקוֹם', 'מָקוֹם', 'lugar'),
  ],
  rules: [
    { n: '1', text: T('{בְּ}, {כְּ}, {לְ} absorben el artículo: {לְ} + {הַמֶּלֶךְ} da {לַמֶּלֶךְ}.') },
    { n: '2', text: T('{מִן} pegada: dagesh en la letra siguiente, o {מֵ} ante gutural y ante {ר}.') },
    { n: '3', text: T('Ante sheva, {בְּ}, {כְּ} y {לְ} reciben «i».') },
  ],
  notes: [
    { label: T('Dos {אֵת}'), text: T('{אֵת} (et) también puede ser «con». Con sufijo los dos se distinguen: {אִתּוֹ} (itto) es «con él», y {אֹתוֹ} (oto) es «a él, lo», objeto directo.') },
  ],
  examples: [
    { text: 'בַּיּוֹם הַשְּׁבִיעִי', translit: 'bayyom hashsheviʿi', gloss: T('En el séptimo día.') },
    { text: 'וַיֵּלֶךְ אִתּוֹ לוֹט', translit: 'vayyelekh itto lot', gloss: T('Y Lot fue con él.') },
    { text: 'יְהוָה יִשְׁמָרְךָ מִכָּל־רָע', translit: 'Adonai yishmorkha mikkol raʿ', gloss: T('El Señor te guardará de todo mal.') },
    { text: 'הוֹדוּ לַיהוָה כִּי־טוֹב', translit: 'hodu ladonai ki tov', gloss: T('Dad gracias al Señor, porque él es bueno.') },
  ],
  tables: [
    { caption: T('Con artículo y sin artículo'), head: [T('Preposición'), T('Sin artículo'), T('Con artículo')], rows: [['בְּ', 'בְּבַיִת', 'בַּבַּיִת'], ['כְּ', 'כְּמֶלֶךְ', 'כַּמֶּלֶךְ'], ['לְ', 'לְמֶלֶךְ', 'לַמֶּלֶךְ'], ['לְ + א', 'לְאִישׁ', 'לָאִישׁ']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué quiere decir {בַּבַּיִת}?'), options: [T('en la casa'), T('en una casa'), T('desde la casa')], answer: 0, explanation: T('La «a» y el dagesh muestran que el artículo está ahí dentro.') },
  exercises: [
    { kind: 'fill', prompt: T('Une {לְ} y {הַמֶּלֶךְ}: ___ «al rey».'), answer: 'לַמֶּלֶךְ', hint: T('La {ה} del artículo desaparece.'), explanation: T('{לְ} toma la vocal del artículo, y el dagesh queda en la {מ}.') },
    { kind: 'choose', prompt: T('¿En cuál de estas palabras está {מִן}?'), options: [T('מֵאֶרֶץ'), T('מֶלֶךְ'), T('מָקוֹם')], answer: 0, explanation: T('Es «de la tierra»: ante {א}, la {נ} no puede duplicar la letra y la vocal pasa a {מֵ}.') },
    { kind: 'match', prompt: T('Une la preposición con su sentido.'), pairs: [{ a: 'תַּחַת', b: T('debajo de') }, { a: 'אַחֲרֵי', b: T('después de') }, { a: 'לִפְנֵי', b: T('delante de') }, { a: 'בֵּין', b: T('entre') }], answer: [0, 1, 2, 3], explanation: T('{לִפְנֵי} contiene {פָּנִים} «rostro»: «al rostro de», es decir, delante.') },
  ],
};
