import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Lectura: Salmo 23:1-3'),
  subtitle: T('יְהוָה רֹעִי לֹא אֶחְסָר'),
  section: T('Otras formas del verbo y guturales'),
  bibleRef: ['PSA.23.1-3'],
  body: C(`El salmo habla con pocas palabras. Fíjate en el final {־נִי} (ni) «me», que se repite pegado a los verbos.

## Versículo 1

{יְהוָה רֹעִי} (Adonai roʿi) «el Señor es mi pastor»: {רֹעֶה} (roʿe) «pastor» con el sufijo {־ִי} «mi», y ningún verbo «ser». {לֹא אֶחְסָר} (lo eḥsar) es el yiqtol de «yo»: «no careceré de nada».

## Versículo 2

{בִּנְאוֹת דֶּשֶׁא} (binot deshe) «en pastos de hierba verde» y {מֵי מְנֻחוֹת} (me menuḥot) «aguas de descanso» son constructos. {יַרְבִּיצֵנִי} (yarbitseni) «él me hace recostar» es Hifil, el molde que hace actuar a alguien: el pastor hace que la oveja se recueste. {יְנַהֲלֵנִי} (yenahaleni) «él me conduce» es Piel. Los dos son yiqtol, lo que él suele hacer.

## Versículo 3

{נַפְשִׁי יְשׁוֹבֵב} (nafshi yeshovev) «restaura mi vida»: el objeto va delante. {יְשׁוֹבֵב} es una forma intensiva de {שׁוּב} (shuv) «volver», es decir, «hacer volver». {יַנְחֵנִי} (yanḥeni) «él me guía» también es Hifil. {לְמַעַן שְׁמוֹ} (lemaʿan shemo) «por causa de su nombre» trae {שֵׁם} con el sufijo «de él».`),
  vocab: [
    V('רֹעֶה', 'רֹעֶה', 'pastor'),
    V('חָסֵר', 'חָסֵר', 'carecer, faltar'),
    V('דֶּשֶׁא', 'דֶּשֶׁא', 'hierba verde'),
    V('רָבַץ', 'רָבַץ', 'echarse (animal)'),
    V('מְנוּחָה', 'מְנוּחָה', 'descanso'),
    V('שׁוּב', 'שׁוּב', 'volver'),
    V('מַעְגָּל', 'מַעְגָּל', 'senda'),
    V('צֶדֶק', 'צֶדֶק', 'justicia'),
    V('לְמַעַן', 'לְמַעַן', 'por causa de'),
  ],
  rules: [
    { n: '1', text: T('{־נִי} al final del verbo es «me»: {יַנְחֵנִי} «él me guía».') },
    { n: '2', text: T('El nombre en constructo une dos ideas: {מֵי מְנֻחוֹת} «aguas de descanso», es decir, tranquilas.') },
    { n: '3', text: T('El yiqtol en la poesía puede expresar lo que se repite, no solo el futuro.') },
  ],
  notes: [
    { label: T('Alma o vida'), text: T('{נֶפֶשׁ} (nefesh) es la persona viva entera, su aliento y su vida. «Restaura mi alma» quiere decir que él devuelve la vida y las fuerzas.') },
  ],
  examples: [
    { text: 'יְהוָה רֹעִי לֹא אֶחְסָר', translit: 'Adonai roʿi lo eḥsar', gloss: T('El Señor es mi pastor; no careceré de nada.') },
    { text: 'בִּנְאוֹת דֶּשֶׁא יַרְבִּיצֵנִי עַל־מֵי מְנֻחוֹת יְנַהֲלֵנִי', translit: 'binot deshe yarbitseni ʿal me menuḥot yenahaleni', gloss: T('En pastos de hierba verde me hace recostar; junto a aguas de descanso me conduce.') },
    { text: 'נַפְשִׁי יְשׁוֹבֵב יַנְחֵנִי בְמַעְגְּלֵי־צֶדֶק לְמַעַן שְׁמוֹ', translit: 'nafshi yeshovev yanḥeni vemaʿgele tsedeq lemaʿan shemo', gloss: T('Restaura mi vida; me guía por sendas de justicia, por causa de su nombre.') },
  ],
  tables: [
    { caption: T('Los verbos del pastor'), head: [T('Forma'), T('Molde'), T('Sentido')], rows: [['יַרְבִּיצֵנִי', 'Hifil', T('me hace recostar')], ['יְנַהֲלֵנִי', 'Piel', T('me conduce')], ['יַנְחֵנִי', 'Hifil', T('me guía')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Quién se recuesta y quién actúa en {יַרְבִּיצֵנִי}?'), options: [T('él se recuesta solo'), T('yo me recuesto porque él me hace recostar'), T('yo hago que él se recueste')], answer: 1, explanation: T('El prefijo {י} es «él», el Hifil es «hacer», y {־נִי} es «me».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa el versículo 1 con la negación: {יְהוָה רֹעִי} ___ {אֶחְסָר}'), answer: 'לֹא', hint: T('Dos letras: «no».'), explanation: T('{לֹא} va justo antes del verbo en yiqtol.') },
    { kind: 'choose', prompt: T('¿Por qué no hay verbo en {יְהוָה רֹעִי}?'), options: [T('{רֹעִי} es un yiqtol'), T('el hebreo une los dos términos sin el verbo «ser»'), T('el verbo está en el versículo 2')], answer: 1, explanation: T('Es la misma construcción de {הָאִישׁ טוֹב} «el hombre es bueno».') },
    { kind: 'match', prompt: T('Une el hebreo con su sentido.'), pairs: [{ a: 'רֹעִי', b: T('mi pastor') }, { a: 'נַפְשִׁי', b: T('mi vida') }, { a: 'שְׁמוֹ', b: T('su nombre') }, { a: 'יַנְחֵנִי', b: T('él me guía') }], answer: [0, 1, 2, 3], explanation: T('En el nombre, {־ִי} es «mi» y {־וֹ} es «de él»; en el verbo, {־נִי} es «me».') },
  ],
};
