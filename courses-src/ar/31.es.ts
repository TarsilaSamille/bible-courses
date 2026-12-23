import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Lectura final: el Salmo 23'),
  subtitle: T('الرَّبُّ رَاعِيَّ'),
  section: T('Lecturas'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`Abre el salmo y sigue versículo a versículo. Casi toda su gramática ya la viste en alguna lección.

## Versículos 1 a 3: «él»

{الرَّبُّ رَاعِيَّ} (ar-rabbu rāʿiyya) es frase sin verbo. {رَاعٍ} (rāʿin) «pastor», quien apacienta, recibe «mi» y queda {رَاعِيَّ}. Después va {لَا يُعْوِزُنِي شَيْءٌ} (lā yuʿwizunī shayʾun), palabra por palabra «nada me falta»: {شَيْءٌ} es el sujeto.

{يُرْبِضُنِي} (yurbiḍunī) «me hace recostar» y {يُورِدُنِي} (yūridunī) «me lleva a las aguas» son forma IV: empiezan con {يُ} y «hacen que». {مَرَاعٍ خُضْرٍ} (marāʿin khuḍrin) son «pastos verdes», dos plurales rotos. {يَرُدُّ نَفْسِي} (yaruddu nafsī) tiene letra doble, y {يَهْدِينِي} (yahdīnī) «me guía» tiene letra débil al final.

## Versículo 4: «tú»

{إِذَا سِرْتُ} (idhā sirtu) «cuando ande»: pasado con sentido de futuro. El salmista deja de hablar sobre Dios y habla con él: {أَنْتَ مَعِي} (anta maʿī) «tú estás conmigo». {عَصَاكَ وَعُكَّازُكَ} (ʿaṣāka wa-ʿukkāzuka) «tu vara y tu cayado» son dos, y el verbo va en dual: {يُعَزِّيَانِنِي} (yuʿazziyāninī) «me consuelan».

## Versículos 5 y 6

{تُرَتِّبُ} (turattibu) «preparas» y {مَسَحْتَ} (masaḥta) «ungiste» siguen en el «tú». {كَأْسِي رَيَّا} (kaʾsī rayyā) «mi copa rebosa» concuerda en femenino. Al final, {خَيْرٌ وَرَحْمَةٌ} (khayrun wa-raḥmatun) «bondad y misericordia» son dos otra vez: {يَتْبَعَانِنِي} (yatbaʿāninī) «me siguen». Y {أَسْكُنُ} (askunu) «habito» cierra el salmo.`),
  vocab: [
    V('رَاعٍ', 'راع', '(rāʿin) pastor'),
    V('مِيَاه', 'ماء', '(miyāh) aguas'),
    V('رَاحَة', 'راحة', '(rāḥa) descanso'),
    V('هَدَى', 'هدى', '(hadā) guio'),
    V('وَادٍ', 'واد', '(wādin) valle'),
    V('ظِلّ', 'ظل', '(ẓill) sombra'),
    V('مَوْت', 'موت', '(mawt) muerte'),
    V('عَصًا', 'عصا', '(ʿaṣan) vara'),
    V('مَائِدَة', 'مائدة', '(māʾida) mesa'),
    V('كَأْس', 'كأس', '(kaʾs) copa'),
    V('رَحْمَة', 'رحمة', '(raḥma) misericordia'),
    V('سَكَنَ', 'سكن', '(sakana) habitó'),
  ],
  rules: [
    { n: '1', text: T('Dos sujetos antes del verbo piden verbo en dual: {يَتْبَعَانِنِي}.') },
    { n: '2', text: T('«Me» en el verbo es {-nī}; «mi» en el nombre es {-ī}.') },
    { n: '3', text: T('Después de {إِذَا}, el pasado habla de lo que se espera.') },
  ],
  notes: [
    { label: T('De «él» a «tú»'), text: T('El cambio ocurre en medio del versículo 4, en el punto más oscuro del camino. En árabe se ve en las letras: {يَهْدِينِي} empieza con {يَ}, «él», y {تُرَتِّبُ} con {تُ}, «tú».') },
  ],
  examples: [
    { text: 'الرَّبُّ رَاعِيَّ فَلَا يُعْوِزُنِي شَيْءٌ', translit: 'ar-rabbu rāʿiyya fa-lā yuʿwizunī shayʾun', gloss: T('El Señor es mi pastor; nada me falta.') },
    { text: 'لِأَنَّكَ أَنْتَ مَعِي', translit: 'li-annaka anta maʿī', gloss: T('Porque tú estás conmigo.') },
    { text: 'مَسَحْتَ بِالدُّهْنِ رَأْسِي', translit: 'masaḥta bi-d-duhni raʾsī', gloss: T('Ungiste con aceite mi cabeza.') },
    { text: 'وَأَسْكُنُ فِي بَيْتِ الرَّبِّ إِلَى مَدَى الْأَيَّامِ', translit: 'wa-askunu fī bayti r-rabbi ilā madā l-ayyāmi', gloss: T('Y habito en la casa del Señor a lo largo de los días.') },
  ],
  tables: [
    { caption: T('Los verbos del salmo'), head: [T('Versículo'), T('Verbo'), T('Quién'), T('Sentido')], rows: [['1', 'يُعْوِزُنِي (yuʿwizunī)', T('nada'), T('me falta')], ['2', 'يُرْبِضُنِي (yurbiḍunī)', T('el Señor'), T('me hace recostar')], ['3', 'يَهْدِينِي (yahdīnī)', T('el Señor'), T('me guía')], ['4', 'لَا أَخَافُ (lā akhāfu)', T('yo'), T('no temo')], ['4', 'يُعَزِّيَانِنِي (yuʿazziyāninī)', T('vara y cayado'), T('me consuelan')], ['5', 'تُرَتِّبُ (turattibu)', T('tú'), T('preparas')], ['6', 'يَتْبَعَانِنِي (yatbaʿāninī)', T('bondad y misericordia'), T('me siguen')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {لَا يُعْوِزُنِي شَيْءٌ}, ¿qué papel tiene {شَيْءٌ}?'), options: [T('objeto'), T('sujeto'), T('después de preposición')], answer: 1, explanation: T('El final {-un} es del nominativo: es la «cosa» que falta. El {-nī} es el objeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa el versículo 1: «الرَّبُّ ___» («el Señor es mi pastor»)'), answer: 'راعي', hint: T('De {رَاعٍ}, con «mi» al final.'), explanation: T('La ī del nombre y la {-ī} de «mi» se juntan en {رَاعِيَّ}.') },
    { kind: 'choose', prompt: T('¿Por qué {يُعَزِّيَانِنِي} está en dual?'), options: [T('Porque habla con dos personas'), T('Porque la vara y el cayado son dos'), T('Porque la acción se repite')], answer: 1, explanation: T('El verbo concuerda con las dos cosas nombradas antes de él.') },
    { kind: 'match', prompt: T('Une el árabe con su sentido.'), pairs: [{ a: 'يَرُدُّ نَفْسِي', b: T('restaura mi alma') }, { a: 'لَا أَخَافُ شَرًّا', b: T('no temo ningún mal') }, { a: 'أَنْتَ مَعِي', b: T('tú estás conmigo') }, { a: 'كُلَّ أَيَّامِ حَيَاتِي', b: T('todos los días de mi vida') }], answer: [0, 1, 2, 3], explanation: T('El {-ī} de «mi, conmigo» vuelve en tres de las frases.') },
  ],
};
