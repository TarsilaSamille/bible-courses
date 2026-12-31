import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Los siete moldes del verbo'),
  subtitle: T('מָלַךְ, הִמְלִיךְ, הָמְלַךְ'),
  section: T('Verbos y números'),
  bibleRef: ['GEN.6.9', 'GEN.44.3', '1SA.8.22'],
  body: C(`La misma raíz puede entrar en moldes distintos, y cada uno cambia el sentido. Cada molde se llama binyan, «construcción». Hay siete principales.

## Qal, el básico

Es la forma simple que ya conoces: {מָלַךְ} (malakh) «él reinó».

## Nifal

Empieza con {נִ} en el qatal. Muchas veces es pasivo o reflexivo: {נִשְׁמַר} (nishmar) «fue guardado» o «se guardó».

## Piel y Pual

La letra del medio se duplica. El Piel es activo: {קִדַּשׁ} (qiddash) «él consagró». El Pual es su pasivo, con la vocal «u»: {שֻׁלַּח} (shullaḥ) «fue despedido».

## Hifil y Hofal

El Hifil empieza con {הִ} y muchas veces hace actuar a alguien: {הִמְלִיךְ} (himlikh) «hizo reinar». El Hofal es su pasivo: {הָמְלַךְ} (homlakh) «fue hecho rey». Aquí el qamats se lee «o».

## Hitpael

Empieza con {הִתְ} y en general devuelve la acción a quien la hace: {הִתְקַדֵּשׁ} (hitqaddesh) «él se consagró».

## Una advertencia

El sentido del molde es una tendencia, no una suma. {דִּבֶּר} (dibber) «habló» es Piel, y no hay en él nada intenso. Consulta el diccionario.`),
  vocab: [
    V('מָלַךְ', 'מָלַךְ', 'reinar'),
    V('הִמְלִיךְ', 'הִמְלִיךְ', 'hacer rey'),
    V('נִשְׁמַר', 'נִשְׁמַר', 'guardarse, ser guardado'),
    V('קִדַּשׁ', 'קִדַּשׁ', 'consagrar, santificar'),
    V('דִּבֶּר', 'דִּבֶּר', 'hablar'),
    V('שָׁלַח', 'שָׁלַח', 'enviar'),
    V('הִתְהַלֵּךְ', 'הִתְהַלֵּךְ', 'andar, andar de un lado a otro'),
    V('הִגִּיד', 'הִגִּיד', 'anunciar, contar'),
  ],
  rules: [
    { n: '1', text: T('Letra del medio duplicada: Piel, Pual o Hitpael.') },
    { n: '2', text: T('{הִ} al comienzo del qatal: Hifil; {הִתְ}: Hitpael; {נִ}: Nifal.') },
    { n: '3', text: T('Pual es el pasivo del Piel, y Hofal es el pasivo del Hifil.') },
  ],
  notes: [
    { label: T('Los nombres de los moldes'), text: T('{קַל} (qal) quiere decir «ligero»: sin nada añadido. Los otros nombres imitan la forma de «él» en el qatal de la raíz {פעל}, «hacer»: Nifal, Piel, Hifil.') },
  ],
  examples: [
    { text: 'וְהִמְלַכְתָּ לָהֶם מֶלֶךְ', translit: 'vehimlakhta lahem melekh', gloss: T('Y haz reinar sobre ellos un rey.') },
    { text: 'וְהָאֲנָשִׁים שֻׁלְּחוּ', translit: 'vehaanashim shulleḥu', gloss: T('Y los hombres fueron despedidos.') },
    { text: 'אֶת־הָאֱלֹהִים הִתְהַלֶּךְ־נֹחַ', translit: 'et haelohim hithallekh noaḥ', gloss: T('Con Dios andaba Noé.') },
  ],
  tables: [
    { caption: T('Los siete moldes'), head: [T('Molde'), T('Qatal, «él»'), T('Sentido')], rows: [['Qal', 'מָלַךְ', T('reinó')], ['Nifal', 'נִשְׁמַר', T('fue guardado')], ['Piel', 'קִדַּשׁ', T('consagró')], ['Pual', 'שֻׁלַּח', T('fue despedido')], ['Hifil', 'הִמְלִיךְ', T('hizo reinar')], ['Hofal', 'הָמְלַךְ', T('fue hecho rey')], ['Hitpael', 'הִתְקַדֵּשׁ', T('se consagró')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué quiere decir {הָמְלַךְ}?'), options: [T('reinó'), T('fue hecho rey'), T('hizo reinar a alguien')], answer: 1, explanation: T('Es Hofal, el pasivo del Hifil {הִמְלִיךְ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Como {הִמְלִיךְ}, forma el Hifil de la raíz {קדשׁ}: ___ «él consagró».'), answer: ['הִקְדִּישׁ', 'הִקְדִּשׁ'], hint: T('Una letra delante y una yod antes de la última.'), explanation: T('El Hifil pone {הִ} delante y {־ִי־} antes de la última letra de la raíz.') },
    { kind: 'choose', prompt: T('¿Qué molde es {הִתְקַדֵּשׁ}?'), options: [T('Hifil'), T('Hitpael'), T('Nifal')], answer: 1, explanation: T('El {הִתְ} del comienzo y la letra del medio duplicada marcan el Hitpael.') },
    { kind: 'match', prompt: T('Une el verbo con su molde.'), pairs: [{ a: 'נִשְׁמַר', b: 'Nifal' }, { a: 'דִּבֶּר', b: 'Piel' }, { a: 'שֻׁלַּח', b: 'Pual' }, { a: 'שָׁמַר', b: 'Qal' }], answer: [0, 1, 2, 3], explanation: T('{נִ} es Nifal; el medio duplicado es Piel con «i» y Pual con «u»; sin añadidos es Qal.') },
  ],
};
