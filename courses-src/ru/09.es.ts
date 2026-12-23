import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Quién elige el caso'),
  subtitle: T('верить Богу, без любви, к Отцу'),
  section: T('Los casos'),
  bibleRef: ['JHN.14.6', 'MAT.12.30', 'MAT.6.24'],
  body: C(`El caso no es libre. La mayoría de las veces lo exige un verbo o una preposición.

## Verbos

{любить} (lyubit’) «amar» y {знать} (znat’) «conocer» piden el acusativo. {верить} (verit’) «creer», {служить} (sluzhit’) «servir» y {помогать} (pomogat’) «ayudar» piden el dativo: {верить Богу} (verit’ Bogu) «creer a Dios». {бояться} (boyat’sya) «temer» pide el genitivo: {бояться зла} (boyat’sya zla) «temer el mal».

## Preposiciones

{без} (bez) «sin», {от} (ot) «de, de parte de», {из} (iz) «de dentro de», {до} (do) «hasta» y {у} (u) «junto a» piden el genitivo. {к} (k) «hacia, a» pide el dativo. {через} (cherez) «a través de» pide el acusativo.

{с} (s) «con» pide el instrumental: {с миром} (s mirom) «con paz». {о} (o) «sobre, acerca de» pide el prepositivo: {о слове} (o slove) «sobre la palabra».

## {в} y {на}: lugar o destino

Con lugar, prepositivo: {в доме} (v dome) «dentro de la casa». Con destino, acusativo: {в дом} (v dom) «hacia dentro de la casa». Lo mismo vale para {на} (na) «sobre».

## Finales blandos

Los que terminan en consonante blanda cambian {а} por {я}, {у} por {ю}, {ы} por {и}. Los femeninos en {-ь} tienen su propio modelo.`),
  vocab: [
    V('любить', 'любить', 'amar'),
    V('верить', 'верить', 'creer'),
    V('служить', 'служить', 'servir'),
    V('помогать', 'помогать', 'ayudar'),
    V('бояться', 'бояться', 'temer'),
    V('без', 'без', 'sin'),
    V('от', 'от', 'de, de parte de'),
    V('к', 'к', 'hacia, a'),
    V('через', 'через', 'a través de, por medio de'),
    V('с', 'с', 'con'),
    V('на', 'на', 'sobre, en'),
    V('дождь', 'дождь', 'lluvia'),
  ],
  rules: [
    { n: '1', text: T('Aprende el verbo y la preposición junto con el caso que piden.') },
    { n: '2', text: T('{в} y {на}: prepositivo para lugar, acusativo para destino.') },
    { n: '3', text: T('{верить} y {служить} piden el dativo.') },
  ],
  notes: [
    { label: T('Una vocal de apoyo'), text: T('Ante ciertos grupos de consonantes la preposición gana {о}: {ко Мне} (ko Mne) «a mí», {во тьме} (vo t’me) «en las tinieblas», {со Мною} (so Mnoyu) «conmigo». El caso no cambia.') },
  ],
  examples: [
    { text: 'никто не приходит к Отцу, как только через Меня', translit: 'nikto ne prikhodit k Ottsu, kak tol’ko cherez Menya', gloss: T('Nadie viene al Padre sino por mí.') },
    { text: 'Кто не со Мною, тот против Меня', translit: 'Kto ne so Mnoyu, tot protiv Menya', gloss: T('El que no está conmigo está contra mí.') },
    { text: 'Не можете служить Богу и маммоне', translit: 'Ne mozhete sluzhit’ Bogu i mammone', gloss: T('No podéis servir a Dios y a las riquezas.') },
  ],
  tables: [
    { caption: T('Finales blandos en singular'), head: [T('Caso'), T('Masculino'), T('Femenino -я'), T('Femenino -ь')], rows: [[T('nominativo'), 'дождь', 'земля', 'жизнь'], [T('genitivo'), 'дождя', 'земли', 'жизни'], [T('dativo'), 'дождю', 'земле', 'жизни'], [T('acusativo'), 'дождь', 'землю', 'жизнь'], ['instrumental', 'дождём', 'землёй', 'жизнью'], [T('prepositivo'), 'дожде', 'земле', 'жизни']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él entró en la casa»: ¿qué forma dice el destino?'), options: [T('в дом'), T('в доме'), T('из дома')], answer: 0, explanation: T('El movimiento hacia dentro pide {в} con acusativo. {в доме} dice solo el lugar.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {Бог}: «верить ___» («creer a Dios»).'), answer: 'Богу', hint: T('{верить} pide el dativo.'), explanation: T('El dativo masculino termina en {-у}.') },
    { kind: 'choose', prompt: T('¿Qué forma va tras {без} «sin»?'), options: [T('веры'), T('веру'), T('верой')], answer: 0, explanation: T('{без} pide el genitivo: {без веры} «sin fe».') },
    { kind: 'match', prompt: T('Une la preposición con el caso que pide.'), pairs: [{ a: T('от «de»'), b: T('genitivo') }, { a: T('к «hacia»'), b: T('dativo') }, { a: T('через «a través de»'), b: T('acusativo') }, { a: T('с «con»'), b: 'instrumental' }], answer: [0, 1, 2, 3], explanation: T('Cada preposición trae su caso, y el final del nombre lo confirma.') },
  ],
};
