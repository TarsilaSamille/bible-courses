import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Verbos derivados: formas II, III y IV'),
  subtitle: T('عَلَّمَ، بَارَكَ، أَرْسَلَ'),
  section: T('El verbo'),
  bibleRef: ['GEN.1.28', 'JHN.17.17', 'MAT.10.1', 'JHN.8.12'],
  body: C(`De una misma raíz el árabe saca varios verbos, encajando las tres consonantes en moldes fijos. Los estudiosos numeran los moldes de I a X. El verbo simple, como {كَتَبَ} (kataba), es la forma I.

## Forma II: la letra del medio se dobla

Muchas veces quiere decir «hacer que»: {عَلِمَ} (ʿalima) «supo», {عَلَّمَ} (ʿallama) «enseñó», es decir, hizo saber. También {كَلَّمَ} (kallama) «habló con» y {قَدَّسَ} (qaddasa) «santificó». Presente: {يُعَلِّمُ} (yuʿallimu).

## Forma III: ā después de la primera letra

Suele dirigir la acción a alguien: {بَارَكَ} (bāraka) «bendijo». Presente: {يُبَارِكُ} (yubāriku).

## Forma IV: una {أَ} delante

También es «hacer que»: {دَخَلَ} (dakhala) «entró», {أَدْخَلَ} (adkhala) «hizo entrar»; {خَرَجَ} (kharaja) «salió», {أَخْرَجَ} (akhraja) «hizo salir». {أَرْسَلَ} (arsala) es «envió». En presente la {أَ} desaparece: {يُرْسِلُ} (yursilu). En la orden vuelve: {أَرْسِلْ} (arsil) «¡envía!».

## La señal común

En presente, las tres empiezan con u y tienen i antes de la última letra: {يُعَلِّمُ}, {يُبَارِكُ}, {يُرْسِلُ}. Compara con el verbo simple, que empieza con a: {يَكْتُبُ} (yaktubu).

{آمَنَ} (āmana) «creyó», {يُؤْمِنُ} (yuʾminu) «cree», es forma IV: dos hamzas se fundieron en {آ}.`),
  vocab: [
    V('عَلَّمَ', 'علم', '(ʿallama) enseñó'),
    V('كَلَّمَ', 'كلم', '(kallama) habló con'),
    V('قَدَّسَ', 'قدس', '(qaddasa) santificó'),
    V('بَارَكَ', 'بارك', '(bāraka) bendijo'),
    V('أَرْسَلَ', 'أرسل', '(arsala) envió'),
    V('دَخَلَ', 'دخل', '(dakhala) entró'),
    V('خَرَجَ', 'خرج', '(kharaja) salió'),
    V('آمَنَ', 'آمن', '(āmana) creyó'),
    V('أَعْطَى', 'أعطى', '(aʿṭā) dio'),
    V('سُلْطَان', 'سلطان', '(sulṭān) autoridad'),
  ],
  rules: [
    { n: '1', text: T('Forma II: medio doble. Forma III: ā después de la primera. Forma IV: {أَ} delante.') },
    { n: '2', text: T('En presente, las formas II, III y IV empiezan con u: {يُـ}.') },
    { n: '3', text: T('II y IV muchas veces quieren decir «hacer que».') },
  ],
  notes: [
    { label: T('Buscar en el diccionario'), text: T('Los diccionarios impresos de árabe suelen reunir los derivados bajo la raíz: {أَرْسَلَ} está en {ر س ل}. Para hallar la raíz, quita lo que añadió el molde.') },
  ],
  examples: [
    { text: 'وَبَارَكَهُمُ اللهُ', translit: 'wa-bārakahumu llāhu', gloss: T('Y Dios los bendijo.') },
    { text: 'قَدِّسْهُمْ فِي حَقِّكَ', translit: 'qaddis-hum fī ḥaqqika', gloss: T('Santifícalos en tu verdad.') },
    { text: 'وَأَعْطَاهُمْ سُلْطَانًا', translit: 'wa-aʿṭāhum sulṭānan', gloss: T('Y les dio autoridad.') },
    { text: 'ثُمَّ كَلَّمَهُمْ يَسُوعُ', translit: 'thumma kallamahum yasūʿu', gloss: T('Después Jesús les habló.') },
  ],
  tables: [
    { caption: T('Las formas I a IV'), head: [T('Forma'), T('Pasado'), T('Presente'), T('Sentido')], rows: [['I', 'عَلِمَ (ʿalima)', 'يَعْلَمُ (yaʿlamu)', T('saber')], ['II', 'عَلَّمَ (ʿallama)', 'يُعَلِّمُ (yuʿallimu)', T('enseñar')], ['III', 'بَارَكَ (bāraka)', 'يُبَارِكُ (yubāriku)', T('bendecir')], ['IV', 'أَرْسَلَ (arsala)', 'يُرْسِلُ (yursilu)', T('enviar')], ['IV', 'أَدْخَلَ (adkhala)', 'يُدْخِلُ (yudkhilu)', T('hacer entrar')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{خَرَجَ} es «salió». ¿Qué quiere decir {أَخْرَجَ}?'), options: [T('hizo salir'), T('sale siempre'), T('no salió')], answer: 0, explanation: T('La {أَ} de la forma IV indica «hacer que».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «él envía», el presente de {أَرْسَلَ}: ___'), answer: 'يرسل', hint: T('La {أَ} del comienzo desaparece en presente.'), explanation: T('Forma IV: empieza con {يُ} y tiene i en medio: {يُرْسِلُ}.') },
    { kind: 'choose', prompt: T('¿Cuál de estos verbos es de forma III?'), options: [T('بَارَكَ'), T('قَدَّسَ'), T('أَدْخَلَ')], answer: 0, explanation: T('La ā va justo después de la primera letra. {قَدَّسَ} es forma II y {أَدْخَلَ}, forma IV.') },
    { kind: 'match', prompt: T('Une el pasado con el presente.'), pairs: [{ a: 'عَلَّمَ', b: 'يُعَلِّمُ' }, { a: 'بَارَكَ', b: 'يُبَارِكُ' }, { a: 'أَرْسَلَ', b: 'يُرْسِلُ' }, { a: 'آمَنَ', b: 'يُؤْمِنُ' }], answer: [0, 1, 2, 3], explanation: T('En las cuatro el presente empieza con {يُ}, con u.') },
  ],
};
