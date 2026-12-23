import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('El artículo: letras solares y lunares'),
  subtitle: T('الشَّمْس، الْقَمَر'),
  section: T('Las letras y los sonidos'),
  bibleRef: ['JHN.1.5', 'GEN.1.1', 'PSA.23.1'],
  body: C(`El árabe tiene un solo artículo: {ال} (al). Sirve para masculino y femenino, singular y plural, y se escribe pegado a la palabra: {بَيْت} (bayt) «casa», {الْبَيْت} (al-bayt) «la casa».

## Letras de la luna

Ante la mitad de las letras la {ل} se oye. Son las letras lunares, por {الْقَمَر} (al-qamar) «la luna».

## Letras del sol

Ante la otra mitad la {ل} se escribe, pero no se dice: la letra siguiente se dobla en su lugar. Son las letras solares, por {الشَّمْس} (ash-shams) «el sol». También {النُّور} (an-nūr) «la luz» y {الرَّبّ} (ar-rabb) «el Señor». Fíjate en la shadda: ella avisa.

Son las letras dichas con la punta de la lengua, cerca de la propia l. La lengua ya está allí y pasa directamente.

## La a que desaparece

Después de una vocal, la a del artículo no se pronuncia: {فِي الْبَيْتِ} (fī l-bayti) «en la casa», {وَالنُّور} (wa-n-nūr) «y la luz». La escritura conserva el alif.

## «Un» no se dice

No hay artículo indefinido. La n final hace ese papel: {كِتَابٌ} (kitābun) «un libro», {الْكِتَاب} (al-kitāb) «el libro». El artículo y la n final no aparecen juntos.`),
  vocab: [
    V('شَمْس', 'شمس', '(shams) sol'),
    V('قَمَر', 'قمر', '(qamar) luna'),
    V('نُور', 'نور', '(nūr) luz'),
    V('ظُلْمَة', 'ظلمة', '(ẓulma) tinieblas'),
    V('بَدْء', 'بدء', '(badʾ) comienzo'),
    V('حَيَاة', 'حياة', '(ḥayāh) vida'),
    V('سَمَاء', 'سماء', '(samāʾ) cielo'),
    V('أَرْض', 'أرض', '(arḍ) tierra'),
    V('وَ', 'و', '(wa) y'),
    V('الله', 'الله', '(Allāh) Dios'),
  ],
  rules: [
    { n: '1', text: T('Letra lunar: se dice al-. Letra solar: la l se convierte en la letra siguiente.') },
    { n: '2', text: T('El artículo se escribe siempre igual, {ال}, pegado a la palabra.') },
    { n: '3', text: T('Después de vocal, la a inicial del artículo cae en el habla.') },
  ],
  notes: [
    { label: T('El nombre de Dios'), text: T('{الله} (Allāh) tiene forma propia: la l es doble y la vocal siguiente es larga, aunque el alif no se escribe. Es la palabra «Dios» en la Biblia en árabe, desde Génesis 1:1.') },
  ],
  examples: [
    { text: 'وَالنُّورُ يُضِيءُ فِي الظُّلْمَةِ', translit: 'wa-n-nūru yuḍīʾu fī ẓ-ẓulmati', gloss: T('Y la luz brilla en las tinieblas.') },
    { text: 'فِي الْبَدْءِ', translit: 'fī l-badʾi', gloss: T('En el principio.') },
    { text: 'الشَّمْسُ وَالْقَمَرُ', translit: 'ash-shamsu wa-l-qamaru', gloss: T('El sol y la luna.') },
  ],
  tables: [
    { caption: T('Las dos mitades del alfabeto'), head: [T('Grupo'), T('Letras'), T('Ejemplos')], rows: [[T('sol'), 'ت ث د ذ ر ز س ش ص ض ط ظ ل ن', 'الشَّمْس (ash-shams)'], [T('sol'), 'د', 'الدَّم (ad-dam)'], [T('sol'), 'س', 'السَّلَام (as-salām)'], [T('luna'), 'ا ب ج ح خ ع غ ف ق ك م ه و ي', 'الْقَمَر (al-qamar)'], [T('luna'), 'ح', 'الْحَيَاة (al-ḥayāh)'], [T('luna'), 'ا', 'الْأَرْض (al-arḍ)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se lee {السَّمَاء}?'), options: [T('al-samāʾ'), T('as-samāʾ'), T('samāʾ-al')], answer: 1, explanation: T('{س} es letra solar: la l no se oye y la s se dobla.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon el artículo a {بَيْت} («la casa»): ___'), answer: 'البيت', hint: T('El artículo se escribe pegado, en una sola palabra.'), explanation: T('{ب} es letra lunar, y la l se oye: {الْبَيْت}, al-bayt.') },
    { kind: 'choose', prompt: T('¿En qué palabra se oye la l del artículo?'), options: [T('النُّور'), T('الْقَمَر'), T('الرَّبّ')], answer: 1, explanation: T('{ق} es letra lunar. {ن} y {ر} son letras solares y llevan shadda.') },
    { kind: 'match', prompt: T('Une la palabra con su lectura.'), pairs: [{ a: 'النُّور', b: 'an-nūr' }, { a: 'السَّلَام', b: 'as-salām' }, { a: 'الدَّم', b: 'ad-dam' }, { a: 'الْحَيَاة', b: 'al-ḥayāh' }], answer: [0, 1, 2, 3], explanation: T('Solo ante {ح}, letra lunar, la l sigue sonando.') },
  ],
};
