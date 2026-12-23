import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Los participios aoristo y perfecto'),
  subtitle: T('λύσας, λαβών, λυθείς, λελυκώς'),
  section: T('El verbo'),
  bibleRef: ['MRK.14.22', 'MAT.2.10', 'JHN.20.29', 'EPH.2.8'],
  body: C(`Estos participios cuentan lo que pasó junto al verbo principal, muchas veces antes de él.

## El aoristo

El activo es {λύσας}, {λύσασα}, {λῦσαν}: «habiendo soltado». No hay aumento. El aoristo segundo tiene su propia raíz y finales como los de {λύων}: {λαβών}, {λαβοῦσα}, {λαβόν} «habiendo tomado». El pasivo es {λυθείς}, {λυθεῖσα}, {λυθέν} «habiendo sido soltado».

## El tiempo

Por lo general la acción va antes del verbo principal: {ἰδόντες τὸν ἀστέρα ἐχάρησαν} «al ver la estrella, se alegraron». Pero puede ser la misma acción: {ἀποκριθεὶς εἶπεν} es «respondiendo, dijo», y no dos discursos.

## Varios en fila

Esta parte de Marcos 14:22 tiene dos participios y dos verbos: {λαβὼν ἄρτον εὐλογήσας ἔκλασεν καὶ ἔδωκεν}. En español podemos decir «tomó pan, bendijo, lo partió y lo dio».

## El perfecto

Muestra un estado: {λελυκώς}, {λελυκυῖα}, {λελυκός} en el activo; {λελυμένος}, {-μένη}, {-μένον} en el medio-pasivo. {σεσῳσμένοι} es «salvados», personas que fueron salvadas y están en ese estado.`),
  vocab: [
    V('εὐλογέω', 'εὐλογέω', 'bendecir'),
    V('εὐχαριστέω', 'εὐχαριστέω', 'dar gracias'),
    V('κλάω', 'κλάω', 'partir (el pan)'),
    V('ἀστήρ', 'ἀστήρ', 'estrella'),
    V('χαίρω', 'χαίρω', 'alegrarse'),
    V('μακάριος', 'μακάριος', 'feliz, bienaventurado'),
    V('λαβών', 'λαμβάνω', 'habiendo tomado'),
    V('ἰδών', 'ὁράω', 'habiendo visto'),
    V('εἰπών', 'λέγω', 'habiendo dicho'),
  ],
  rules: [
    { n: '1', text: T('Participio aoristo: sin aumento, muchas veces para una acción anterior.') },
    { n: '2', text: T('Aoristo segundo: {-ών}, {-οῦσα}, {-όν}, con el acento en el final.') },
    { n: '3', text: T('Perfecto: reduplicación y sentido de estado.') },
  ],
  notes: [
    { label: T('Dos verbos en la Cena'), text: T('Sobre el pan, Marcos 14:22 dice {εὐλογήσας} «habiendo bendecido», y Lucas 22:19 dice {εὐχαριστήσας} «habiendo dado gracias». Marcos usa {εὐχαριστήσας} en el versículo siguiente, sobre la copa.') },
  ],
  examples: [
    { text: 'λαβὼν ἄρτον εὐλογήσας ἔκλασεν καὶ ἔδωκεν αὐτοῖς', translit: 'labōn arton eulogēsas eklasen kai edōken autois', gloss: T('Tomó pan, bendijo, lo partió y se lo dio.') },
    { text: 'ἰδόντες δὲ τὸν ἀστέρα ἐχάρησαν χαρὰν μεγάλην σφόδρα', translit: 'idontes de ton astera echarēsan charan megalēn sphodra', gloss: T('Al ver la estrella, se alegraron con inmensa alegría.') },
    { text: 'μακάριοι οἱ μὴ ἰδόντες καὶ πιστεύσαντες', translit: 'makarioi hoi mē idontes kai pisteusantes', gloss: T('Felices los que no vieron y creyeron.') },
    { text: 'τῇ γὰρ χάριτί ἐστε σεσῳσμένοι διὰ πίστεως', translit: 'tē gar chariti este sesōsmenoi dia pisteōs', gloss: T('Pues por la gracia estáis salvados, por medio de la fe.') },
  ],
  tables: [
    { caption: T('Participios en nominativo'), head: [T('Tiempo y voz'), T('Masculino'), T('Femenino'), T('Neutro'), T('Genitivo masculino')], rows: [[T('aoristo activo'), 'λύσας', 'λύσασα', 'λῦσαν', 'λύσαντος'], [T('aoristo segundo activo'), 'λαβών', 'λαβοῦσα', 'λαβόν', 'λαβόντος'], [T('aoristo pasivo'), 'λυθείς', 'λυθεῖσα', 'λυθέν', 'λυθέντος'], [T('perfecto activo'), 'λελυκώς', 'λελυκυῖα', 'λελυκός', 'λελυκότος'], [T('perfecto medio-pasivo'), 'λελυμένος', 'λελυμένη', 'λελυμένον', 'λελυμένου']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué participio es aoristo pasivo?'), options: [T('λύσας'), T('λελυμένος'), T('λυθείς')], answer: 2, explanation: T('La {θ} viene de la señal pasiva {-θη-}. {λύσας} es activo y {λελυμένος}, con reduplicación, es perfecto.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {λαμβάνω} en participio aoristo, nominativo masculino singular: ___'), answer: 'λαβών', hint: T('Parte de {ἔλαβον}, sin el aumento.'), explanation: T('Raíz {λαβ-} + {-ών}, con el acento en el final: «habiendo tomado».') },
    { kind: 'choose', prompt: T('En Efesios 2:8, {ἐστε σεσῳσμένοι} presenta:'), options: [T('una orden'), T('una acción futura'), T('un estado que resulta de una acción')], answer: 2, explanation: T('Es {εἰμί} en presente con participio perfecto pasivo: «estáis salvados».') },
    { kind: 'match', prompt: T('Une el participio con el verbo del diccionario.'), pairs: [{ a: 'ἰδών', b: 'ὁράω' }, { a: 'ἐλθών', b: 'ἔρχομαι' }, { a: 'εἰπών', b: 'λέγω' }, { a: 'ἀποκριθείς', b: 'ἀποκρίνομαι' }], answer: [0, 1, 2, 3], explanation: T('El participio usa la raíz del aoristo: {εἶδον}, {ἦλθον}, {εἶπον}, {ἀπεκρίθην}.') },
  ],
};
