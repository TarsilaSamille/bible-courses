import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Lectura: Salmo 23'),
  subtitle: T('主はわたしの牧者 (Shu wa watashi no bokusha)'),
  section: T('Lecturas'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`Lee cada verso buscando primero el verbo del final.

## El pastor (v. 1)

{主はわたしの牧者であって} (Shu wa watashi no bokusha de atte): {であって} es {である} (de aru) en la forma en {て} (te), «es mi pastor y…». Después viene {わたしには乏しいことがない} (watashi ni wa toboshii koto ga nai), literalmente «para mí no hay falta».

## El cuidado (v. 2-3)

{緑の牧場} (midori no makiba) es «pasto verde». {伏させ} (fusase) es causativa: él me hace recostar. {伴われる} (tomonawareru) y {導かれる} (michibikareru) parecen pasivas, pero quien actúa es el Señor. Es la forma de respeto: «él me lleva consigo», «él me guía».

## El giro (v. 4)

Hasta aquí el salmo habla sobre el Señor. En el verso 4 pasa a hablar con él: {あなたがわたしと共におられるからです} (anata ga watashi to tomo ni orareru kara desu) «porque tú estás conmigo». El tono se vuelve cortés: {恐れません} (osoremasen) «no temo».

## La mesa y la casa (v. 5-6)

{わたしの杯はあふれます} (watashi no sakazuki wa afuremasu) «mi copa rebosa». El final mira hacia delante: {住むでしょう} (sumu deshō) «habitaré». {でしょう} es la forma cortés de {であろう} (de arō).`),
  vocab: [
    V('牧者', '牧者', 'bokusha, pastor'),
    V('乏しい', '乏しい', 'toboshii, escaso'),
    V('緑', '緑', 'midori, verde'),
    V('牧場', '牧場', 'makiba, pasto'),
    V('魂', '魂', 'tamashii, alma'),
    V('谷', '谷', 'tani, valle'),
    V('恐れる', '恐れる', 'osoreru, temer'),
    V('導く', '導く', 'michibiku, guiar'),
    V('杯', '杯', 'sakazuki, copa'),
    V('住む', '住む', 'sumu, habitar'),
  ],
  rules: [
    { n: '1', text: T('Mira quién actúa: pasiva y respeto tienen la misma terminación.') },
    { n: '2', text: T('{から} (kara) al final de la frase es «porque».') },
    { n: '3', text: T('{でしょう} (deshō) es el {であろう} (de arō) cortés.') },
  ],
  notes: [
    { label: T('Otra lectura del mismo kanji'), text: T('{牧場} se lee {まきば} (makiba) en el salmo, con lectura kun. Para la granja de ganado de hoy es común la lectura on, {ぼくじょう} (bokujō).') },
  ],
  examples: [
    { text: '主はわたしの牧者であって、わたしには乏しいことがない', translit: 'Shu wa watashi no bokusha de atte, watashi ni wa toboshii koto ga nai.', gloss: T('El Señor es mi pastor, y nada me falta.') },
    { text: '主はわたしを緑の牧場に伏させ、いこいのみぎわに伴われる', translit: 'Shu wa watashi o midori no makiba ni fusase, ikoi no migiwa ni tomonawareru.', gloss: T('El Señor me hace recostar en pasto verde y me lleva consigo a la orilla del agua, lugar de descanso.') },
    { text: 'わざわいを恐れません。あなたがわたしと共におられるからです', translit: 'Wazawai o osoremasen. Anata ga watashi to tomo ni orareru kara desu.', gloss: T('No temo ningún mal, porque tú estás conmigo.') },
    { text: 'わたしはとこしえに主の宮に住むでしょう', translit: 'Watashi wa tokoshie ni Shu no miya ni sumu deshō.', gloss: T('Habitaré para siempre en la casa del Señor.') },
  ],
  tables: [
    { caption: T('Los verbos del salmo'), head: [T('Verso'), T('Forma'), 'Base', T('Qué es')], rows: [['2', '伏させ (fusase)', '伏す (fusu)', T('causativa')], ['2', '伴われる (tomonawareru)', '伴う (tomonau)', T('respeto')], ['3', '導かれる (michibikareru)', '導く (michibiku)', T('respeto')], ['4', '恐れません (osoremasen)', '恐れる (osoreru)', T('negativa cortés')], ['5', 'あふれます (afuremasu)', 'あふれる (afureru)', T('cortés')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En el verso 3, {導かれる} (michibikareru) quiere decir:'), options: [T('él es guiado por mí'), T('él guía, dicho con respeto'), T('él no guía')], answer: 1, explanation: T('Quien actúa es {主} (Shu) «el Señor», y {わたしを} (watashi o) recibe la acción. La terminación muestra honra.') },
  exercises: [
    { kind: 'fill', prompt: T('«Porque tú estás conmigo»: {あなたがわたしと共におられる} (anata ga watashi to tomo ni orareru) ___ {です} (desu). Dos letras de hiragana.'), answer: 'から', hint: T('Es la palabra que da el motivo.'), explanation: T('{から} (kara) después del verbo da el motivo de no temer.') },
    { kind: 'choose', prompt: T('¿Qué cambia en el verso 4?'), options: [T('el Señor empieza a hablar'), T('el salmo pasa a hablar con el Señor'), T('el salmo pasa a hablar con las ovejas')], answer: 1, explanation: T('Aparece {あなた} (anata) «tú», dicho al Señor.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '牧者 (bokusha)', b: T('pastor') }, { a: '魂 (tamashii)', b: T('alma') }, { a: '谷 (tani)', b: T('valle') }, { a: '杯 (sakazuki)', b: T('copa') }], answer: [0, 1, 2, 3], explanation: T('Aparecen en los versos 1, 3, 4 y 5, en ese orden.') },
  ],
};
