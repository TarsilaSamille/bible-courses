import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('{被} (bèi) e {把} (bǎ)'),
  subtitle: T('被请 · 把羊赐给我'),
  section: T('O verbo'),
  bibleRef: ['JHN.2.2', 'MAT.4.1', 'JHN.10.29'],
  body: C(`Duas palavras mudam o foco da frase sem mudar o verbo.

## {被} (bèi): quem sofre a ação

{被} (bèi) faz a voz passiva. Quem sofre a ação vem primeiro; depois {被} (bèi), quem age, e o verbo: {耶稣被圣灵引到旷野} (Yēsū bèi Shènglíng yǐn dào kuàngyě) «Jesus foi levado pelo Espírito ao deserto». Quem age pode faltar: {他被请去赴席} (tā bèi qǐng qù fùxí) «ele foi convidado para a festa».

Muitas vezes o fato é ruim para quem sofre: {他被批评了} (tā bèi pīpíng le) «ele foi criticado». Na Bíblia também se usa para fatos bons.

## {把} (bǎ): o que se faz com a coisa

{把} (bǎ) põe o objeto antes do verbo e mostra o que acontece com ele: {我父把羊赐给我} (wǒ fù bǎ yáng cì gěi wǒ) «meu Pai me deu as ovelhas».

O verbo não fica sozinho: depois dele vem o resultado, o destino ou {了} (le). {他把饼吃了} (tā bǎ bǐng chī le) «ele comeu o pão todo». O objeto é algo já conhecido.

## {将} (jiāng)

Na Bíblia, {将} (jiāng) faz muitas vezes o papel de {把} (bǎ). Em João 3.16, Deus {将他的独生子赐给他们} (jiāng tā de dúshēngzǐ cì gěi tāmen) «deu-lhes o seu Filho único».`),
  vocab: [
    V('被', '被', 'ser (passiva), por (bèi)'),
    V('把', '把', 'põe o objeto antes do verbo (bǎ)'),
    V('将', '将', 'como {把} (bǎ), literário (jiāng)'),
    V('赐', '赐', 'conceder (cì)'),
    V('引', '引', 'guiar, levar (yǐn)'),
    V('圣灵', '圣灵', 'Espírito Santo (Shènglíng)'),
    V('旷野', '旷野', 'deserto (kuàngyě)'),
    V('批评', '批评', 'criticar (pīpíng)'),
    V('磐石', '磐石', 'rocha (pánshí)'),
    V('建造', '建造', 'construir (jiànzào)'),
  ],
  rules: [
    { n: '1', text: T('Quem sofre + {被} (bèi) + quem age + verbo.') },
    { n: '2', text: T('Quem age + {把} (bǎ) + coisa + verbo + resultado.') },
    { n: '3', text: T('A negação vem antes de {被} (bèi) e de {把} (bǎ).') },
  ],
  notes: [
    { label: T('{将} (jiāng) tem outro uso'), text: T('Antes de um verbo, {将} (jiāng) também pode indicar futuro: {将来} (jiānglái) é «o futuro». Se depois dele vem um nome e depois um verbo, equivale a {把} (bǎ).') },
  ],
  examples: [
    { text: '耶稣被圣灵引到旷野', translit: 'Yēsū bèi Shènglíng yǐn dào kuàngyě', gloss: T('Jesus foi levado pelo Espírito Santo ao deserto.') },
    { text: '耶稣和他的门徒也被请去赴席。', translit: 'Yēsū hé tā de méntú yě bèi qǐng qù fùxí.', gloss: T('Jesus e seus discípulos também foram convidados para a festa.') },
    { text: '我要把我的教会建造在这磐石上', translit: 'Wǒ yào bǎ wǒ de jiàohuì jiànzào zài zhè pánshí shàng', gloss: T('Edificarei a minha igreja sobre esta rocha.') },
    { text: '将他的独生子赐给他们', translit: 'jiāng tā de dúshēngzǐ cì gěi tāmen', gloss: T('deu-lhes o seu Filho único') },
  ],
  tables: [
    { caption: T('A mesma ação, três focos'), head: [T('Molde'), T('Frase'), T('Sentido')], rows: [[T('simples'), '他吃了饼 (tā chī le bǐng)', T('ele comeu pão')], [T('com 把 (bǎ)'), '他把饼吃了 (tā bǎ bǐng chī le)', T('ele comeu o pão todo')], [T('com 被 (bèi)'), '饼被他吃了 (bǐng bèi tā chī le)', T('o pão foi comido por ele')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {耶稣被圣灵引到旷野} (Yēsū bèi Shènglíng yǐn dào kuàngyě), quem guia?'), options: [T('圣灵 (Shènglíng)'), T('耶稣 (Yēsū)'), T('旷野 (kuàngyě)')], answer: 0, explanation: T('Quem age vem logo depois de {被} (bèi). Jesus, antes de {被} (bèi), é quem é levado.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «他___饼吃了» («ele comeu o pão todo»); use a palavra que põe o objeto antes do verbo na fala comum.'), answer: '把', hint: T('A outra palavra com esse papel é da linguagem bíblica.'), explanation: T('{把} (bǎ) traz o pão para antes do verbo, e {了} (le) fecha a ação.') },
    { kind: 'choose', prompt: T('{他被批评了} (tā bèi pīpíng le) quer dizer:'), options: [T('ele foi criticado'), T('ele criticou alguém'), T('ele não foi criticado')], answer: 0, explanation: T('Com {被} (bèi), o sujeito sofre a ação.') },
    { kind: 'match', prompt: T('Ligue a frase ao sentido.'), pairs: [{ a: '他请我 (tā qǐng wǒ)', b: T('ele me convida') }, { a: '他被请去赴席 (tā bèi qǐng qù fùxí)', b: T('ele foi convidado para a festa') }, { a: '他把书给我 (tā bǎ shū gěi wǒ)', b: T('ele me dá o livro') }, { a: '书被他买了 (shū bèi tā mǎi le)', b: T('o livro foi comprado por ele') }], answer: [0, 1, 2, 3], explanation: T('Veja quem está antes do verbo e qual palavra o acompanha.') },
  ],
};
