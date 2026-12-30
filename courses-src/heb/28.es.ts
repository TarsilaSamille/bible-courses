import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('«Primero, segundo, tercero»'),
  subtitle: T('רִאשׁוֹן, שֵׁנִי, שְׁלִישִׁי'),
  section: T('Ordinales'),
  bibleRef: ['GEN.1.8', 'GEN.1.13', 'EXO.12.2', 'ISA.44.6'],
  body: C(`Los ordinales dicen la posición en una secuencia. En hebreo son adjetivos: van después del nombre y concuerdan con él.

## Primero

{רִאשׁוֹן} (rishon) «primero» viene de {רֹאשׁ} (rosh) «cabeza», y no del número «uno». Lo contrario es {אַחֲרוֹן} (aḥaron) «último», de la raíz de {אַחַר} (aḥar) «después».

## De segundo a décimo

Se forman del número con una {־ִי} al final: {שֵׁנִי} (sheni) «segundo», {שְׁלִישִׁי} (shelishi) «tercero», {רְבִיעִי} (reviʿi) «cuarto». El femenino termina en {־ִית}: {שְׁלִישִׁית} (shelishit), {שְׁבִיעִית} (sheviʿit) «séptima».

## Sin regla cruzada

El cambio de género que vimos de tres a diez no ocurre aquí. El nombre masculino pide ordinal masculino: {יוֹם שְׁלִישִׁי} (yom shelishi) «tercer día». El nombre femenino pide femenino: {הַשָּׁנָה הַשְּׁבִיעִית} (hashshana hashsheviʿit) «el séptimo año».

## Después de diez

No hay forma especial. Se usa el número común, y el contexto muestra que es orden.

## Una vez más

El femenino {שֵׁנִית} (shenit), por sí solo, quiere decir «por segunda vez».`),
  vocab: [
    V('רִאשׁוֹן', 'רִאשׁוֹן', 'primero'),
    V('שֵׁנִי', 'שֵׁנִי', 'segundo'),
    V('שְׁלִישִׁי', 'שְׁלִישִׁי', 'tercero'),
    V('רְבִיעִי', 'רְבִיעִי', 'cuarto'),
    V('חֲמִישִׁי', 'חֲמִישִׁי', 'quinto'),
    V('שִׁשִּׁי', 'שִׁשִּׁי', 'sexto'),
    V('שְׁבִיעִי', 'שְׁבִיעִי', 'séptimo'),
    V('עֲשִׂירִי', 'עֲשִׂירִי', 'décimo'),
    V('אַחֲרוֹן', 'אַחֲרוֹן', 'último'),
  ],
  rules: [
    { n: '1', text: T('El ordinal es un adjetivo: va después del nombre y concuerda con él.') },
    { n: '2', text: T('Masculino en {־ִי}, femenino en {־ִית}, de «segundo» a «décimo».') },
    { n: '3', text: T('Por encima de diez, el número común sirve de ordinal.') },
  ],
  notes: [
    { label: T('El primer día del Génesis'), text: T('Génesis 1:5 dice {יוֹם אֶחָד} (yom eḥad) «un día», con el número común. A partir del segundo vienen los ordinales: {יוֹם שֵׁנִי} (yom sheni), {יוֹם שְׁלִישִׁי}.') },
  ],
  examples: [
    { text: 'וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שֵׁנִי', translit: 'vayehi ʿerev vayehi voqer yom sheni', gloss: T('Y hubo tarde y hubo mañana, segundo día.') },
    { text: 'רִאשׁוֹן הוּא לָכֶם לְחָדְשֵׁי הַשָּׁנָה', translit: 'rishon hu lakhem leḥodshe hashshana', gloss: T('Él será para vosotros el primero de los meses del año.') },
    { text: 'אֲנִי רִאשׁוֹן וַאֲנִי אַחֲרוֹן', translit: 'ani rishon vaani aḥaron', gloss: T('Yo soy el primero y yo soy el último.') },
  ],
  tables: [
    { caption: T('Número y ordinal'), head: [T('Valor'), T('Número, con femenino'), 'Ordinal masc.', 'Ordinal fem.'], rows: [['1', 'אַחַת', 'רִאשׁוֹן', 'רִאשׁוֹנָה'], ['2', 'שְׁתַּיִם', 'שֵׁנִי', 'שֵׁנִית'], ['3', 'שָׁלֹשׁ', 'שְׁלִישִׁי', 'שְׁלִישִׁית'], ['4', 'אַרְבַּע', 'רְבִיעִי', 'רְבִיעִית'], ['5', 'חָמֵשׁ', 'חֲמִישִׁי', 'חֲמִישִׁית'], ['6', 'שֵׁשׁ', 'שִׁשִּׁי', 'שִׁשִּׁית'], ['7', 'שֶׁבַע', 'שְׁבִיעִי', 'שְׁבִיעִית'], ['8', 'שְׁמֹנֶה', 'שְׁמִינִי', 'שְׁמִינִית'], ['9', 'תֵּשַׁע', 'תְּשִׁיעִי', 'תְּשִׁיעִית'], ['10', 'עֶשֶׂר', 'עֲשִׂירִי', 'עֲשִׂירִית']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿De qué palabra viene {רִאשׁוֹן} «primero»?'), options: [T('אֶחָד'), T('רֹאשׁ'), T('אִישׁ')], answer: 1, explanation: T('El primero es el que está a la «cabeza».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «tercero»: {יוֹם} ___'), answer: 'שְׁלִישִׁי', hint: T('Viene de la raíz de {שָׁלֹשׁ}.'), explanation: T('{יוֹם} es masculino, así que el ordinal termina en {־ִי}.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «el séptimo año»?'), options: [T('הַשָּׁנָה הַשְּׁבִיעִי'), T('הַשָּׁנָה הַשְּׁבִיעִית'), T('שֶׁבַע שָׁנִים')], answer: 1, explanation: T('{שָׁנָה} es femenino y pide {־ִית}; {שֶׁבַע שָׁנִים} es «siete años».') },
    { kind: 'match', prompt: T('Une el número con el ordinal.'), pairs: [{ a: 'שְׁנַיִם', b: 'שֵׁנִי' }, { a: 'אַרְבַּע', b: 'רְבִיעִי' }, { a: 'שֵׁשׁ', b: 'שִׁשִּׁי' }, { a: 'עֶשֶׂר', b: 'עֲשִׂירִי' }], answer: [0, 1, 2, 3], explanation: T('En {רְבִיעִי} la {א} de {אַרְבַּע} desaparece.') },
  ],
};
