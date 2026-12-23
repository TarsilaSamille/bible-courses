import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('El sujeto que falta y las fórmulas de la Biblia'),
  subtitle: T('看哪！ · 阿们 · 直到永远'),
  section: T('La frase'),
  bibleRef: ['LUK.15.20', 'MAT.7.7', 'JHN.1.29'],
  body: C(`En chino el sujeto puede faltar cuando ya se sabe quién es. El verbo no da pistas, porque no cambia; ayuda el contexto.

## La misma persona continúa

En Lucas 15:20 leemos {于是起来，往他父亲那里去} (yúshì qǐlái, wǎng tā fùqīn nàlǐ qù): «entonces se levantó y fue a su padre». Dos verbos y ningún sujeto. Es el hijo menor, que hablaba en el versículo anterior. Cuando la persona cambia, suele nombrarse: justo después aparece {他父亲} (tā fùqīn).

## En órdenes y consejos

El sujeto puede faltar: {不要怕} (bùyào pà). Pero también puede quedarse: {你们祈求} (nǐmen qíqiú) «pedid».

## Fórmulas

{看哪} (kàn na) «he aquí, mirad» llama la atención. {有福了} (yǒu fú le) «dichoso, bendito» cierra la primera parte de cada bienaventuranza. {愿你们平安} (yuàn nǐmen píng'ān) «paz a vosotros» saluda. {直到永远} (zhídào yǒngyuǎn) «para siempre» termina salmos y oraciones. {阿们} (āmen) «amén» solo copia el sonido.

## {吧} (ba)

Al final de la frase, {吧} (ba) suaviza la orden: {走吧} (zǒu ba) «anda, camina».`),
  vocab: [
    V('于是', '于是', 'entonces, así (yúshì)'),
    V('起来', '起来', 'levantarse (qǐlái)'),
    V('往', '往', 'hacia (wǎng)'),
    V('看哪', '看哪', 'he aquí (kàn na)'),
    V('阿们', '阿们', 'amén (āmen)'),
    V('永远', '永远', 'para siempre (yǒngyuǎn)'),
    V('直到', '直到', 'hasta (zhídào)'),
    V('祈求', '祈求', 'pedir (en oración) (qíqiú)'),
    V('寻找', '寻找', 'buscar (xúnzhǎo)'),
    V('叩门', '叩门', 'llamar a la puerta (kòu mén)'),
    V('吧', '吧', 'suaviza la orden (ba)'),
  ],
  rules: [
    { n: '1', text: T('Si la persona es la misma de la frase anterior, el sujeto puede faltar.') },
    { n: '2', text: T('Si la persona cambia, en general se nombra.') },
    { n: '3', text: T('El verbo solo no dice quién actúa: vuelve a la última persona nombrada.') },
  ],
  notes: [
    { label: T('La lectura de {哪} (nǎ)'), text: T('En {看哪} (kàn na), el segundo carácter es una exclamación corta, na. Es el mismo dibujo de {哪里} (nǎlǐ) «¿dónde?», con otro papel.') },
  ],
  examples: [
    { text: '于是起来，往他父亲那里去。', translit: 'Yúshì qǐlái, wǎng tā fùqīn nàlǐ qù.', gloss: T('Entonces se levantó y fue a su padre.') },
    { text: '你们祈求，就给你们；寻找，就寻见；叩门，就给你们开门。', translit: 'Nǐmen qíqiú, jiù gěi nǐmen; xúnzhǎo, jiù xúnjiàn; kòu mén, jiù gěi nǐmen kāi mén.', gloss: T('Pedid y se os dará; buscad y hallaréis; llamad y se os abrirá la puerta.') },
    { text: '看哪，神的羔羊，除去…世人罪孽的！', translit: 'Kàn na, Shén de gāoyáng, chúqù… shìrén zuìniè de!', gloss: T('¡He aquí el Cordero de Dios, que quita el pecado del mundo!') },
  ],
  tables: [
    { caption: T('Fórmulas de la Biblia'), head: [T('Fórmula'), T('Sentido'), T('Dónde aparece')], rows: [['看哪 (kàn na)', T('he aquí'), T('Juan 1:29')], ['有福了 (yǒu fú le)', T('dichoso'), T('Mateo 5:3')], ['愿你们平安 (yuàn nǐmen píng\'ān)', T('paz a vosotros'), T('Juan 20:19')], ['直到永远 (zhídào yǒngyuǎn)', T('para siempre'), T('Salmo 23:6')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {于是起来，往他父亲那里去} (yúshì qǐlái, wǎng tā fùqīn nàlǐ qù), ¿quién se levanta?'), options: [T('el hijo menor, nombrado antes'), T('el padre'), T('los criados')], answer: 0, explanation: T('El sujeto falta porque sigue la misma persona que hablaba. El padre es el destino.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «amén», en dos caracteres: «直到永远。___！»'), answer: ['阿们', '阿們', '阿门', '阿門'], hint: T('Los caracteres solo imitan el sonido; el segundo es el del plural «nosotros».'), explanation: T('{阿们} (āmen) viene del hebreo por el sonido, y el sentido de los caracteres no cuenta.') },
    { kind: 'choose', prompt: T('¿Qué hace {吧} (ba) en {走吧} (zǒu ba)?'), options: [T('suaviza la orden'), T('niega la orden'), T('pone el verbo en pasado')], answer: 0, explanation: T('{吧} (ba) al final suena a invitación o ánimo.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido, como en Mateo 7:7.'), pairs: [{ a: '祈求 (qíqiú)', b: T('pedir') }, { a: '寻找 (xúnzhǎo)', b: T('buscar') }, { a: '叩门 (kòu mén)', b: T('llamar a la puerta') }], answer: [0, 1, 2], explanation: T('Después de cada verbo va {就} (jiù) y el resultado.') },
  ],
};
