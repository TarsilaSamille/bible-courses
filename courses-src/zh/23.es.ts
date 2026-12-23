import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Verbos en serie'),
  subtitle: T('来看 · 进城买食物 · 使我躺卧'),
  section: T('El verbo'),
  bibleRef: ['JHN.1.39', 'JHN.4.7', 'MAT.11.28'],
  body: C(`El chino pone dos o más verbos seguidos sin «para» ni «y». El orden sigue el orden de los hechos.

## Ir o venir a hacer

Primero el movimiento, después la finalidad: {来看} (lái kàn) «venir a ver», {去买} (qù mǎi) «ir a comprar», {来打水} (lái dǎ shuǐ) «venir a sacar agua». En Juan 1:39, {你们来看} (nǐmen lái kàn) es «venid y ved».

## Con qué

El medio va primero: {用手吃饭} (yòng shǒu chī fàn) «comer con la mano», al pie de la letra «usar mano comer».

## Una persona, dos papeles

Con {叫} (jiào), {使} (shǐ) y {请} (qǐng), la persona del medio es objeto del primer verbo y hace el segundo: {他使我得安息} (tā shǐ wǒ dé ānxī) «él hace que yo tenga descanso». {我} (wǒ) recibe la acción de {使} (shǐ) y es quien descansa.

{使} (shǐ) es de la escritura. {叫} (jiào), que ya vimos como «llamar», aquí es «hacer, mandar». {请} (qǐng) es «pedir, invitar»: {他请我吃饭} (tā qǐng wǒ chī fàn) «él me invita a comer».

## Dónde va {不} (bù)

La negación suele ir antes del primer verbo: {我不去看} (wǒ bù qù kàn) «no voy a ver».`),
  vocab: [
    V('进', '进', 'entrar (jìn)'),
    V('出', '出', 'salir (chū)'),
    V('城', '城', 'ciudad (chéng)'),
    V('走', '走', 'andar, irse (zǒu)'),
    V('用', '用', 'usar; con (yòng)'),
    V('手', '手', 'mano (shǒu)'),
    V('使', '使', 'hacer que (shǐ)'),
    V('叫', '叫', 'hacer, mandar; llamar (jiào)'),
    V('请', '请', 'pedir, invitar (qǐng)'),
    V('安息', '安息', 'descanso, descansar (ānxī)'),
    V('食物', '食物', 'comida (shíwù)'),
  ],
  rules: [
    { n: '1', text: T('Movimiento + finalidad: {来看} (lái kàn).') },
    { n: '2', text: T('Medio + acción: {用} (yòng)… + verbo.') },
    { n: '3', text: T('{叫} (jiào), {使} (shǐ) o {请} (qǐng) + persona + lo que hace.') },
  ],
  notes: [
    { label: T('{去} (qù) al final'), text: T('A veces el movimiento aparece también al final: en Juan 4:8 los discípulos {进城买食物去了} (jìn chéng mǎi shíwù qù le), «fueron a la ciudad a comprar comida». El sentido es el mismo.') },
  ],
  examples: [
    { text: '你们来看。', translit: 'Nǐmen lái kàn.', gloss: T('Venid y ved.') },
    { text: '有一个撒马利亚的妇人来打水。', translit: 'Yǒu yī gè Sāmǎlìyà de fùrén lái dǎ shuǐ.', gloss: T('Una mujer de Samaria vino a sacar agua.') },
    { text: '可以到我这里来，我就使你们得安息。', translit: 'Kěyǐ dào wǒ zhèlǐ lái, wǒ jiù shǐ nǐmen dé ānxī.', gloss: T('Podéis venir a mí, y yo os daré descanso.') },
    { text: '起来，拿你的褥子走吧！', translit: 'Qǐlái, ná nǐ de rùzi zǒu ba!', gloss: T('¡Levántate, toma tu camilla y anda!') },
  ],
  tables: [
    { caption: T('Quién hace cada verbo'), head: [T('Frase'), T('Primer verbo'), T('Segundo verbo')], rows: [['他来看。', '他 (tā)', '他 (tā)'], ['他用手吃饭。', '他 (tā)', '他 (tā)'], ['他使我得安息。', '他 (tā)', '我 (wǒ)'], ['他请我吃饭。', '他 (tā)', '我 (wǒ)']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {他使我得安息} (tā shǐ wǒ dé ānxī), ¿quién descansa?'), options: [T('他 (tā)'), T('los dos'), T('我 (wǒ)')], answer: 2, explanation: T('{我} (wǒ) es el objeto de {使} (shǐ) y hace el segundo verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «comprar»: «门徒进城___食物» («los discípulos fueron a la ciudad a comprar comida»).'), answer: ['买', '買'], hint: T('Tercer tono; no lo confundas con «vender».'), explanation: T('Primero se entra en la ciudad, después se compra: el orden de los verbos es el de los hechos.') },
    { kind: 'choose', prompt: T('«Voy a ver» (ir para ver) es:'), options: [T('我看去和 (wǒ kàn qù hé)'), T('看我去 (kàn wǒ qù)'), T('我去看 (wǒ qù kàn)')], answer: 2, explanation: T('El movimiento va antes de la finalidad, sin palabra de enlace.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: '来打水 (lái dǎ shuǐ)', b: T('venir a sacar agua') }, { a: '去买书 (qù mǎi shū)', b: T('ir a comprar libros') }, { a: '请他来 (qǐng tā lái)', b: T('pedirle que venga') }, { a: '使他信 (shǐ tā xìn)', b: T('hacer que él crea') }], answer: [0, 1, 2, 3], explanation: T('En las dos primeras hay una sola persona; en las dos últimas, {他} (tā) hace el segundo verbo.') },
  ],
};
