import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Decir «no»: لَا، لَمْ، لَنْ'),
  subtitle: T('لَا يَكْتُبُ، لَمْ يَكْتُبْ، لَنْ يَكْتُبَ'),
  section: T('El verbo'),
  bibleRef: ['JHN.1.7', 'JHN.1.10', 'JHN.10.28', 'PSA.23.4'],
  body: C(`El presente tiene tres finales posibles, y la palabra que va antes elige cuál se usa.

## Las tres formas

Con u, la forma común: {يَكْتُبُ} (yaktubu) «escribe». Con a, la forma de lo que se quiere o se espera, el subjuntivo: {يَكْتُبَ} (yaktuba). Sin vocal, la forma cortada, el yusivo: {يَكْتُبْ} (yaktub).

## Tres maneras de negar

{لَا} (lā) + forma común niega el presente: {لَا يَكْتُبُ} (lā yaktubu) «no escribe».

{لَمْ} (lam) + forma cortada niega el pasado, aunque el verbo parezca presente: {لَمْ يَكْتُبْ} (lam yaktub) «no escribió».

{لَنْ} (lan) + forma en a niega el futuro: {لَنْ يَكْتُبَ} (lan yaktuba) «no escribirá».

El pasado también se niega con {مَا} (mā): {مَا كَتَبَ} (mā kataba) «no escribió».

## Qué más pide la forma en a

{أَنْ} (an) «que», {لِ} (li) «para» y {لِكَيْ} (li-kay) «para que»: después de ellas el verbo termina en a.

## Los finales con n

{-ūna} e {-īna} pierden la n tanto en la forma en a como en la cortada: {يَكْتُبُونَ} (yaktubūna), {يَكْتُبُوا} (yaktubū), con un alif mudo.

## Vocal larga

En la forma cortada, la ū de {يَكُونُ} (yakūnu) se acorta: {لَمْ يَكُنْ} (lam yakun) «no era».`),
  vocab: [
    V('لَا', 'لا', '(lā) no'),
    V('لَمْ', 'لم', '(lam) no (en pasado)'),
    V('لَنْ', 'لن', '(lan) no (en futuro)'),
    V('مَا', 'ما', '(mā) no; lo que'),
    V('أَنْ', 'أن', '(an) que'),
    V('خَافَ', 'خاف', '(khāfa) temió'),
    V('شَرّ', 'شر', '(sharr) mal'),
    V('هَلَكَ', 'هلك', '(halaka) pereció'),
    V('أَبَد', 'أبد', '(abad) eternidad'),
    V('شَهِدَ', 'شهد', '(shahida) dio testimonio'),
  ],
  rules: [
    { n: '1', text: T('{لَا} + final u: presente. {لَمْ} + sin vocal: pasado. {لَنْ} + final a: futuro.') },
    { n: '2', text: T('Después de {أَنْ} y {لِكَيْ} el verbo termina en a.') },
    { n: '3', text: T('{-ūna} pasa a {-ū} después de {لَمْ}, {لَنْ} y {أَنْ}.') },
  ],
  notes: [
    { label: T('Presente en la forma, pasado en el sentido'), text: T('Juan 1:10 dice {لَمْ يَعْرِفْهُ} (lam yaʿrifhu) «no lo conoció». Quien traduce solo el verbo lee «conoce»; es {لَمْ} lo que lleva la acción al pasado.') },
  ],
  examples: [
    { text: 'وَلَمْ يَعْرِفْهُ الْعَالَمُ', translit: 'wa-lam yaʿrifhu l-ʿālamu', gloss: T('Y el mundo no lo conoció.') },
    { text: 'وَلَنْ تَهْلِكَ إِلَى الْأَبَدِ', translit: 'wa-lan tahlika ilā l-abadi', gloss: T('Y no perecerán para siempre.') },
    { text: 'لَا أَخَافُ شَرًّا', translit: 'lā akhāfu sharran', gloss: T('No temo ningún mal.') },
    { text: 'لِيَشْهَدَ لِلنُّورِ', translit: 'li-yashhada li-n-nūri', gloss: T('Para dar testimonio de la luz.') },
  ],
  tables: [
    { caption: T('Las tres formas del presente'), head: [T('Persona'), T('Común (u)'), T('Subjuntivo (a)'), T('Yusivo (cortada)')], rows: [[T('él'), 'يَكْتُبُ (yaktubu)', 'يَكْتُبَ (yaktuba)', 'يَكْتُبْ (yaktub)'], [T('yo'), 'أَكْتُبُ (aktubu)', 'أَكْتُبَ (aktuba)', 'أَكْتُبْ (aktub)'], [T('ellos'), 'يَكْتُبُونَ (yaktubūna)', 'يَكْتُبُوا (yaktubū)', 'يَكْتُبُوا (yaktubū)'], [T('tú (mujer)'), 'تَكْتُبِينَ (taktubīna)', 'تَكْتُبِي (taktubī)', 'تَكْتُبِي (taktubī)'], [T('él era'), 'يَكُونُ (yakūnu)', 'يَكُونَ (yakūna)', 'يَكُنْ (yakun)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «él no escribió»?'), options: [T('لَنْ يَكْتُبَ'), T('لَا يَكْتُبُ'), T('لَمْ يَكْتُبْ')], answer: 2, explanation: T('{لَمْ} niega el pasado. {لَنْ} niega el futuro, y {لَا} el presente.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: {___ يَكْتُبَ} («él no escribirá»)'), answer: 'لن', hint: T('Es la negación del futuro; el verbo termina en a.'), explanation: T('El final a y el sentido futuro piden {لَنْ}.') },
    { kind: 'choose', prompt: T('En {لَمْ يَعْرِفْهُ}, ¿en qué tiempo ocurre la acción?'), options: [T('en el presente'), T('en el futuro'), T('en el pasado')], answer: 2, explanation: T('El verbo tiene forma de presente, pero {لَمْ} le da sentido de pasado.') },
    { kind: 'match', prompt: T('Une la palabra con lo que niega.'), pairs: [{ a: 'لَمْ يَكْتُبْ', b: T('pasado') }, { a: 'لَنْ يَكْتُبَ', b: T('futuro') }, { a: 'لَا يَكْتُبُ', b: T('presente') }, { a: 'لَيْسَ مَلِكًا', b: T('frase sin verbo') }], answer: [0, 1, 2, 3], explanation: T('{لَيْسَ} niega la frase «él es rey»; las otras tres niegan un verbo.') },
  ],
};
