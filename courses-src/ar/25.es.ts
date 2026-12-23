import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('La voz pasiva'),
  subtitle: T('كُتِبَ، يُكْتَبُ'),
  section: T('El verbo'),
  bibleRef: ['JHN.20.31', 'MAT.7.7', '1CO.15.4', 'MAT.5.7'],
  body: C(`El árabe hace la pasiva cambiando vocales, sin verbo auxiliar. Las consonantes quedan iguales.

## Pasado: u, i

{كَتَبَ} (kataba) «escribió» pasa a {كُتِبَ} (kutiba) «fue escrito». En los derivados vale lo mismo: {أَرْسَلَ} (arsala), {أُرْسِلَ} (ursila) «fue enviado»; {عَلَّمَ} (ʿallama), {عُلِّمَ} (ʿullima) «fue enseñado». Las vocales van antes de la última letra: u al comienzo, i al final.

## Presente: u, a

{يَكْتُبُ} (yaktubu) «escribe» pasa a {يُكْتَبُ} (yuktabu) «es escrito». También {يُفْتَحُ} (yuftaḥu) «es abierto».

## Letra débil

{قَالَ} (qāla) «dijo» pasa a {قِيلَ} (qīla) «fue dicho», y en presente {يُقَالُ} (yuqālu) «es dicho, se dice».

## El sujeto

Lo que era objeto pasa a sujeto y termina en u: {كُتِبَ الْكِتَابُ} (kutiba l-kitābu) «el libro fue escrito». El verbo concuerda con él en género: {كُتِبَتْ} (kutibat) «ella fue escrita».

La pasiva suele callar quién actuó. Si importa, el árabe prefiere la frase activa.

## Hecho o estado

{كُتِبَ} cuenta lo que ocurrió: «fue escrito». {مَكْتُوبٌ} (maktūbun) dice cómo está la cosa: «está escrito».`),
  vocab: [
    V('وَلَدَ', 'ولد', '(walada) engendró, dio a luz'),
    V('دَفَنَ', 'دفن', '(dafana) sepultó'),
    V('فَتَحَ', 'فتح', '(fataḥa) abrió'),
    V('رَحِمَ', 'رحم', '(raḥima) tuvo misericordia'),
    V('خَلَقَ', 'خلق', '(khalaqa) creó'),
    V('دَفَعَ', 'دفع', '(dafaʿa) entregó'),
    V('قَرَعَ', 'قرع', '(qaraʿa) llamó a la puerta'),
    V('حَسَبَ', 'حسب', '(ḥasaba) según'),
    V('قَبْر', 'قبر', '(qabr) sepulcro'),
    V('ثَالِث', 'ثالث', '(thālith) tercero'),
  ],
  rules: [
    { n: '1', text: T('Pasiva en pasado: u al comienzo, i antes de la última letra.') },
    { n: '2', text: T('Pasiva en presente: u al comienzo, a antes de la última letra.') },
    { n: '3', text: T('El antiguo objeto pasa a sujeto, en nominativo.') },
  ],
  notes: [
    { label: T('Una pasiva escondida'), text: T('«Nació» en árabe es pasiva: {وُلِدَ} (wulida), palabra por palabra «fue engendrado, fue dado a luz». Es la palabra del ángel en Lucas 2:11.') },
  ],
  examples: [
    { text: 'وَأَمَّا هذِهِ فَقَدْ كُتِبَتْ لِتُؤْمِنُوا', translit: 'wa-ammā hādhihi fa-qad kutibat li-tuʾminū', gloss: T('Pero estas cosas fueron escritas para que creáis.') },
    { text: 'اِقْرَعُوا يُفْتَحْ لَكُمْ', translit: 'iqraʿū yuftaḥ lakum', gloss: T('Llamad, y se os abrirá.') },
    { text: 'وَأَنَّهُ دُفِنَ', translit: 'wa-annahu dufina', gloss: T('Y que fue sepultado.') },
    { text: 'طُوبَى لِلرُّحَمَاءِ، لِأَنَّهُمْ يُرْحَمُونَ', translit: 'ṭūbā li-r-ruḥamāʾi, li-annahum yurḥamūna', gloss: T('Felices los misericordiosos, porque recibirán misericordia.') },
  ],
  tables: [
    { caption: T('Activa y pasiva'), head: [T('Activa, pasado'), T('Pasiva, pasado'), T('Pasiva, presente')], rows: [['كَتَبَ (kataba)', 'كُتِبَ (kutiba)', 'يُكْتَبُ (yuktabu)'], ['فَتَحَ (fataḥa)', 'فُتِحَ (futiḥa)', 'يُفْتَحُ (yuftaḥu)'], ['دَفَنَ (dafana)', 'دُفِنَ (dufina)', 'يُدْفَنُ (yudfanu)'], ['أَرْسَلَ (arsala)', 'أُرْسِلَ (ursila)', 'يُرْسَلُ (yursalu)'], ['عَلَّمَ (ʿallama)', 'عُلِّمَ (ʿullima)', 'يُعَلَّمُ (yuʿallamu)'], ['قَالَ (qāla)', 'قِيلَ (qīla)', 'يُقَالُ (yuqālu)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué forma quiere decir «fue abierto»?'), options: [T('فَتَحَ'), T('فُتِحَ'), T('يُفْتَحُ')], answer: 1, explanation: T('En el pasado pasivo las vocales son u, i. {يُفْتَحُ} es presente, «es abierto».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «fue dicho», la pasiva de {قَالَ}: ___'), answer: 'قيل', hint: T('La vocal larga pasa a ī.'), explanation: T('En el verbo con letra débil en medio, u e i se funden en ī: {قِيلَ}.') },
    { kind: 'choose', prompt: T('En {كُتِبَ الْكِتَابُ}, ¿por qué {الْكِتَابُ} termina en u?'), options: [T('Porque es el objeto'), T('Porque es el sujeto de la pasiva'), T('Porque es quien escribió')], answer: 1, explanation: T('En la pasiva, lo que recibe la acción ocupa el lugar del sujeto.') },
    { kind: 'match', prompt: T('Une la activa con la pasiva.'), pairs: [{ a: 'خَلَقَ', b: 'خُلِقَ' }, { a: 'أَرْسَلَ', b: 'أُرْسِلَ' }, { a: 'عَلَّمَ', b: 'عُلِّمَ' }, { a: 'يَكْتُبُ', b: 'يُكْتَبُ' }], answer: [0, 1, 2, 3], explanation: T('Cambian solo las vocales; las consonantes son las mismas.') },
  ],
};
