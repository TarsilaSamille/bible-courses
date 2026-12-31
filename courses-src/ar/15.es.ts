import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Lectura: Juan 1:1-5'),
  subtitle: T('فِي الْبَدْءِ كَانَ الْكَلِمَةُ'),
  section: T('Lecturas'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Ya tienes lo necesario para leer estos cinco versículos. Ve despacio, una frase cada vez.

## Versículo 1

{فِي الْبَدْءِ كَانَ الْكَلِمَةُ} (fī l-badʾi kāna l-kalimatu) «en el principio era el Verbo». El nombre {كَلِمَة} (kalima) es femenino, pero el verbo {كَانَ} (kāna) está en masculino, porque la «Palabra» aquí es una persona, Cristo. {عِنْدَ اللهِ} (ʿinda llāhi) es «junto a Dios». En {وَكَانَ الْكَلِمَةُ اللهَ} (wa-kāna l-kalimatu llāha), {اللهَ} termina en a: es lo que se dice del sujeto, después de {كَانَ}.

## Versículo 3

{بِهِ كَانَ} (bihi kāna) es, palabra por palabra, «por él fue»: aquí {كَانَ} quiere decir «llegar a existir». {لَمْ يَكُنْ شَيْءٌ} (lam yakun shayʾun) niega el pasado con la forma cortada: «nada llegó a ser». {مِمَّا} (mimmā) une {مِنْ} (min) y {مَا} (mā): «de lo que».

## Versículo 4

Ahora el verbo va en femenino, con «vida»: {كَانَتِ الْحَيَاةُ} (kānati l-ḥayātu). La i final solo ayuda a unir la t con el artículo. {نُورَ} termina en a, otra vez después de {كَانَ}: {كَانَتْ نُورَ النَّاسِ} (kānat nūra n-nāsi) «era la luz de los hombres».

## Versículo 5

{يُضِيءُ} (yuḍīʾu) está en presente: la luz brilla todavía. {لَمْ تُدْرِكْهُ} (lam tudrikhu) viene de {أَدْرَكَ} (adraka) y está en femenino por causa de {الظُّلْمَةُ} (aẓ-ẓulmatu). El {-hu} es el objeto y señala a {النُّورُ} (an-nūru), masculino en árabe.`),
  vocab: [
    V('بَدْء', 'بدء', '(badʾ) principio'),
    V('كَلِمَة', 'كلمة', '(kalima) palabra, verbo'),
    V('عِنْدَ', 'عند', '(ʿinda) junto a'),
    V('شَيْء', 'شيء', '(shayʾ) cosa'),
    V('غَيْر', 'غير', '(ghayr) otro que no, sin'),
    V('حَيَاة', 'حياة', '(ḥayāh) vida'),
    V('نَاس', 'ناس', '(nās) gente, hombres'),
    V('أَضَاءَ', 'أضاء', '(aḍāʾa) brilló'),
    V('ظُلْمَة', 'ظلمة', '(ẓulma) tinieblas'),
    V('أَدْرَكَ', 'أدرك', '(adraka) alcanzó, comprendió'),
  ],
  rules: [
    { n: '1', text: T('Después de {كَانَ}, lo que se dice del sujeto va en acusativo: {نُورَ}, {اللهَ}.') },
    { n: '2', text: T('{لَمْ} + forma cortada cuenta lo que no ocurrió.') },
    { n: '3', text: T('Una t final sin vocal gana i ante el artículo: {كَانَتِ الْحَيَاةُ}.') },
  ],
  notes: [
    { label: T('Dos sentidos en un verbo'), text: T('{أَدْرَكَ} es «alcanzar» y también «comprender». El versículo 5 puede decir que las tinieblas no vencieron la luz o que no la entendieron. La traducción árabe deja abiertos los dos.') },
  ],
  examples: [
    { text: 'فِي الْبَدْءِ كَانَ الْكَلِمَةُ، وَالْكَلِمَةُ كَانَ عِنْدَ اللهِ', translit: 'fī l-badʾi kāna l-kalimatu, wa-l-kalimatu kāna ʿinda llāhi', gloss: T('En el principio era el Verbo, y el Verbo estaba junto a Dios.') },
    { text: 'كُلُّ شَيْءٍ بِهِ كَانَ', translit: 'kullu shayʾin bihi kāna', gloss: T('Todo llegó a existir por él.') },
    { text: 'فِيهِ كَانَتِ الْحَيَاةُ، وَالْحَيَاةُ كَانَتْ نُورَ النَّاسِ', translit: 'fīhi kānati l-ḥayātu, wa-l-ḥayātu kānat nūra n-nāsi', gloss: T('En él estaba la vida, y la vida era la luz de los hombres.') },
    { text: 'وَالظُّلْمَةُ لَمْ تُدْرِكْهُ', translit: 'wa-ẓ-ẓulmatu lam tudrikhu', gloss: T('Y las tinieblas no la alcanzaron.') },
  ],
  tables: [
    { caption: T('Los verbos del pasaje'), head: [T('Verbo'), T('Sujeto'), T('Tiempo')], rows: [['كَانَ (kāna)', 'الْكَلِمَةُ (al-kalimatu)', T('pasado')], ['لَمْ يَكُنْ (lam yakun)', 'شَيْءٌ (shayʾun)', T('pasado negado')], ['كَانَتْ (kānat)', 'الْحَيَاةُ (al-ḥayātu)', T('pasado, femenino')], ['يُضِيءُ (yuḍīʾu)', 'النُّورُ (an-nūru)', T('presente')], ['لَمْ تُدْرِكْ (lam tudrik)', 'الظُّلْمَةُ (aẓ-ẓulmatu)', T('pasado negado, femenino')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué el verbo está en masculino en {فِي الْبَدْءِ كَانَ الْكَلِمَةُ}?'), options: [T('Porque la Palabra es Cristo'), T('Porque {كَلِمَة} es un nombre masculino'), T('Porque {كَانَ} no tiene femenino')], answer: 0, explanation: T('El nombre es femenino, pero el verbo sigue a la persona de quien se habla. El femenino de {كَانَ} aparece en el versículo 4.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa el versículo 5: «وَالنُّورُ ___ فِي الظُّلْمَةِ» («brilla»)'), answer: 'يضيء', hint: T('Presente, «él», del verbo {أَضَاءَ}.'), explanation: T('{يُضِيءُ} es el presente de {أَضَاءَ}, con {ي} al comienzo porque «luz» es masculino.') },
    { kind: 'choose', prompt: T('En {لَمْ تُدْرِكْهُ}, ¿a qué se refiere el {-hu} final?'), options: [T('a la luz'), T('a las tinieblas'), T('a la vida')], answer: 0, explanation: T('{-hu} es masculino, como {النُّورُ}. «Tinieblas» y «vida» son femeninos en árabe.') },
    { kind: 'match', prompt: T('Une el árabe con su sentido.'), pairs: [{ a: 'فِي الْبَدْءِ', b: T('en el principio') }, { a: 'عِنْدَ اللهِ', b: T('junto a Dios') }, { a: 'نُورُ النَّاسِ', b: T('la luz de los hombres') }, { a: 'كُلُّ شَيْءٍ', b: T('toda cosa') }], answer: [0, 1, 2, 3], explanation: T('En todas, el último nombre está en genitivo, con final i.') },
  ],
};
