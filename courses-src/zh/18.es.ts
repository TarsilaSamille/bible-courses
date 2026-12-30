import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('{被} (bèi) y {把} (bǎ)'),
  subtitle: T('被请 · 把羊赐给我'),
  section: T('El verbo'),
  bibleRef: ['JHN.2.2', 'MAT.4.1', 'JHN.10.29'],
  body: C(`Dos palabras cambian el foco de la frase sin cambiar el verbo.

## {被} (bèi): quien sufre la acción

{被} (bèi) hace la voz pasiva. Quien sufre la acción va primero; luego {被} (bèi), quien actúa, y el verbo: {耶稣被圣灵引到旷野} (Yēsū bèi Shènglíng yǐn dào kuàngyě) «Jesús fue llevado por el Espíritu al desierto». Quien actúa puede faltar: {他被请去赴席} (tā bèi qǐng qù fùxí) «él fue invitado al banquete».

Muchas veces el hecho es malo para quien lo sufre: {他被批评了} (tā bèi pīpíng le) «él fue criticado». En la Biblia también se usa para hechos buenos.

## {把} (bǎ): lo que se hace con la cosa

{把} (bǎ) pone el objeto antes del verbo y muestra lo que le pasa: {我父把羊赐给我} (wǒ fù bǎ yáng cì gěi wǒ) «mi Padre me ha dado las ovejas».

El verbo no va solo: después viene el resultado, el destino o {了} (le). {他把饼吃了} (tā bǎ bǐng chī le) «él se comió el pan». El objeto es algo ya conocido.

## {将} (jiāng)

En la Biblia, {将} (jiāng) hace muchas veces el papel de {把} (bǎ). En Juan 3:16, Dios {将他的独生子赐给他们} (jiāng tā de dúshēngzǐ cì gěi tāmen) «les dio a su Hijo único».`),
  vocab: [
    V('被', '被', 'ser (pasiva), por (bèi)'),
    V('把', '把', 'pone el objeto antes del verbo (bǎ)'),
    V('将', '将', 'como {把} (bǎ), literario (jiāng)'),
    V('赐', '赐', 'conceder (cì)'),
    V('引', '引', 'guiar, llevar (yǐn)'),
    V('圣灵', '圣灵', 'Espíritu Santo (Shènglíng)'),
    V('旷野', '旷野', 'desierto (kuàngyě)'),
    V('批评', '批评', 'criticar (pīpíng)'),
    V('磐石', '磐石', 'roca (pánshí)'),
    V('建造', '建造', 'construir (jiànzào)'),
  ],
  rules: [
    { n: '1', text: T('Quien sufre + {被} (bèi) + quien actúa + verbo.') },
    { n: '2', text: T('Quien actúa + {把} (bǎ) + cosa + verbo + resultado.') },
    { n: '3', text: T('La negación va antes de {被} (bèi) y de {把} (bǎ).') },
  ],
  notes: [
    { label: T('{将} (jiāng) tiene otro uso'), text: T('Ante un verbo, {将} (jiāng) también puede indicar futuro: {将来} (jiānglái) es «el futuro». Si después va un nombre y luego un verbo, equivale a {把} (bǎ).') },
  ],
  examples: [
    { text: '耶稣被圣灵引到旷野', translit: 'Yēsū bèi Shènglíng yǐn dào kuàngyě', gloss: T('Jesús fue llevado por el Espíritu Santo al desierto.') },
    { text: '耶稣和他的门徒也被请去赴席。', translit: 'Yēsū hé tā de méntú yě bèi qǐng qù fùxí.', gloss: T('Jesús y sus discípulos también fueron invitados al banquete.') },
    { text: '我要把我的教会建造在这磐石上', translit: 'Wǒ yào bǎ wǒ de jiàohuì jiànzào zài zhè pánshí shàng', gloss: T('Edificaré mi iglesia sobre esta roca.') },
    { text: '将他的独生子赐给他们', translit: 'jiāng tā de dúshēngzǐ cì gěi tāmen', gloss: T('les dio a su Hijo único') },
  ],
  tables: [
    { caption: T('La misma acción, tres focos'), head: [T('Molde'), T('Frase'), T('Sentido')], rows: [[T('simple'), '他吃了饼 (tā chī le bǐng)', T('él comió pan')], [T('con 把 (bǎ)'), '他把饼吃了 (tā bǎ bǐng chī le)', T('él se comió el pan')], [T('con 被 (bèi)'), '饼被他吃了 (bǐng bèi tā chī le)', T('el pan fue comido por él')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {耶稣被圣灵引到旷野} (Yēsū bèi Shènglíng yǐn dào kuàngyě), ¿quién guía?'), options: [T('圣灵 (Shènglíng)'), T('耶稣 (Yēsū)'), T('旷野 (kuàngyě)')], answer: 0, explanation: T('Quien actúa va justo después de {被} (bèi). Jesús, antes de {被} (bèi), es quien es llevado.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «他___饼吃了» («él se comió el pan»); usa la palabra que pone el objeto antes del verbo en el habla común.'), answer: '把', hint: T('La otra palabra con ese papel es del lenguaje bíblico.'), explanation: T('{把} (bǎ) trae el pan antes del verbo, y {了} (le) cierra la acción.') },
    { kind: 'choose', prompt: T('{他被批评了} (tā bèi pīpíng le) quiere decir:'), options: [T('él fue criticado'), T('él criticó a alguien'), T('él no fue criticado')], answer: 0, explanation: T('Con {被} (bèi), el sujeto sufre la acción.') },
    { kind: 'match', prompt: T('Une la frase con su sentido.'), pairs: [{ a: '他请我 (tā qǐng wǒ)', b: T('él me invita') }, { a: '他被请去赴席 (tā bèi qǐng qù fùxí)', b: T('él fue invitado al banquete') }, { a: '他把书给我 (tā bǎ shū gěi wǒ)', b: T('él me da el libro') }, { a: '书被他买了 (shū bèi tā mǎi le)', b: T('el libro fue comprado por él') }], answer: [0, 1, 2, 3], explanation: T('Mira quién está antes del verbo y qué palabra lo acompaña.') },
  ],
};
