import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Os sete moldes do verbo'),
  subtitle: T('מָלַךְ, הִמְלִיךְ, הָמְלַךְ'),
  section: T('Verbos e números'),
  bibleRef: ['GEN.6.9', 'GEN.44.3', '1SA.8.22'],
  body: C(`A mesma raiz pode entrar em moldes diferentes, e cada um muda o sentido. Cada molde se chama binyan, «construção». Há sete principais.

## Qal, o básico

É a forma simples que você já conhece: {מָלַךְ} (malakh) «ele reinou».

## Nifal

Começa com {נִ} no qatal. Muitas vezes é passivo ou reflexivo: {נִשְׁמַר} (nishmar) «foi guardado» ou «guardou-se».

## Piel e Pual

A letra do meio é dobrada. O Piel é ativo: {קִדַּשׁ} (qiddash) «ele consagrou». O Pual é o seu passivo, com a vogal «u»: {שֻׁלַּח} (shullaḥ) «foi despedido».

## Hifil e Hofal

O Hifil começa com {הִ} e muitas vezes faz alguém agir: {הִמְלִיךְ} (himlikh) «fez reinar». O Hofal é o seu passivo: {הָמְלַךְ} (homlakh) «foi feito rei». Aqui o qamats se lê «o».

## Hitpael

Começa com {הִתְ} e em geral volta a ação para quem a faz: {הִתְקַדֵּשׁ} (hitqaddesh) «ele se consagrou».

## Um cuidado

O sentido do molde é uma tendência, não uma conta. {דִּבֶּר} (dibber) «falou» é Piel, e não há nele nada de intenso. Confira no dicionário.`),
  vocab: [
    V('מָלַךְ', 'מָלַךְ', 'reinar'),
    V('הִמְלִיךְ', 'הִמְלִיךְ', 'fazer rei'),
    V('נִשְׁמַר', 'נִשְׁמַר', 'guardar-se, ser guardado'),
    V('קִדַּשׁ', 'קִדַּשׁ', 'consagrar, santificar'),
    V('דִּבֶּר', 'דִּבֶּר', 'falar'),
    V('שָׁלַח', 'שָׁלַח', 'enviar'),
    V('הִתְהַלֵּךְ', 'הִתְהַלֵּךְ', 'andar, andar de um lado a outro'),
    V('הִגִּיד', 'הִגִּיד', 'anunciar, contar'),
  ],
  rules: [
    { n: '1', text: T('Letra do meio dobrada: Piel, Pual ou Hitpael.') },
    { n: '2', text: T('{הִ} no começo do qatal: Hifil; {הִתְ}: Hitpael; {נִ}: Nifal.') },
    { n: '3', text: T('Pual é o passivo do Piel, e Hofal é o passivo do Hifil.') },
  ],
  notes: [
    { label: T('Os nomes dos moldes'), text: T('{קַל} (qal) quer dizer «leve»: sem nada acrescentado. Os outros nomes imitam a forma de «ele» no qatal da raiz {פעל}, «fazer»: Nifal, Piel, Hifil.') },
  ],
  examples: [
    { text: 'וְהִמְלַכְתָּ לָהֶם מֶלֶךְ', translit: 'vehimlakhta lahem melekh', gloss: T('E faze reinar sobre eles um rei.') },
    { text: 'וְהָאֲנָשִׁים שֻׁלְּחוּ', translit: 'vehaanashim shulleḥu', gloss: T('E os homens foram despedidos.') },
    { text: 'אֶת־הָאֱלֹהִים הִתְהַלֶּךְ־נֹחַ', translit: 'et haelohim hithallekh noaḥ', gloss: T('Com Deus andava Noé.') },
  ],
  tables: [
    { caption: T('Os sete moldes'), head: [T('Molde'), T('Qatal, «ele»'), T('Sentido')], rows: [['Qal', 'מָלַךְ', T('reinou')], ['Nifal', 'נִשְׁמַר', T('foi guardado')], ['Piel', 'קִדַּשׁ', T('consagrou')], ['Pual', 'שֻׁלַּח', T('foi despedido')], ['Hifil', 'הִמְלִיךְ', T('fez reinar')], ['Hofal', 'הָמְלַךְ', T('foi feito rei')], ['Hitpael', 'הִתְקַדֵּשׁ', T('consagrou-se')]] },
  ],
  exercise: { kind: 'choose', prompt: T('O que quer dizer {הָמְלַךְ}?'), options: [T('reinou'), T('foi feito rei'), T('fez alguém reinar')], answer: 1, explanation: T('É Hofal, o passivo do Hifil {הִמְלִיךְ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Como {הִמְלִיךְ}, forme o Hifil da raiz {קדשׁ}: ___ «ele consagrou».'), answer: ['הִקְדִּישׁ', 'הִקְדִּשׁ'], hint: T('Uma letra na frente e um yod antes da última.'), explanation: T('O Hifil põe {הִ} na frente e {־ִי־} antes da última letra da raiz.') },
    { kind: 'choose', prompt: T('Que molde é {הִתְקַדֵּשׁ}?'), options: [T('Hifil'), T('Hitpael'), T('Nifal')], answer: 1, explanation: T('O {הִתְ} do começo e a letra do meio dobrada marcam o Hitpael.') },
    { kind: 'match', prompt: T('Ligue o verbo ao seu molde.'), pairs: [{ a: 'נִשְׁמַר', b: 'Nifal' }, { a: 'דִּבֶּר', b: 'Piel' }, { a: 'שֻׁלַּח', b: 'Pual' }, { a: 'שָׁמַר', b: 'Qal' }], answer: [0, 1, 2, 3], explanation: T('{נִ} é Nifal; o meio dobrado é Piel com «i» e Pual com «u»; sem acréscimo é Qal.') },
  ],
};
