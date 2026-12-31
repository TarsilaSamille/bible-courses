import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Gerúndio e gerundivo'),
  subtitle: T('amandi, ad audiendum; amandus est'),
  section: T('Particípios, gerúndio e condição'),
  bibleRef: ['JAS.1.19', 'GEN.2.10', 'LUK.15.13'],
  body: C(`O infinitivo serve de sujeito, {audire bonum est} «ouvir é bom», e de objeto direto, {audire volo} «quero ouvir». Nos outros casos, e depois de {ad}, o latim usa o gerúndio, que é o nome do verbo.

## O gerúndio

Tem {-nd-} e os finais de {verbum} no singular. Genitivo: {tempus audiendi} «tempo de ouvir». Acusativo com {ad}, para finalidade: {ad audiendum} «para ouvir». Ablativo, para o modo ou o meio: {audiendo} «ouvindo, por ouvir».

## O gerundivo

É um adjetivo: {amandus}, {amanda}, {amandum}. Com {sum} indica dever: {Deus amandus est} «Deus deve ser amado». Quem tem o dever vai no dativo: {verbum mihi audiendum est} «eu devo ouvir a palavra».

## Os dois se tocam

Com objeto, o latim costuma preferir o gerundivo, que concorda com o nome: {ad verbum audiendum} «para ouvir a palavra».

## Um falso amigo

O gerúndio latino não é o nosso em tudo. «Estou ouvindo» é só {audio}. Para «ouvindo, ele veio» usa-se em geral o particípio: {audiens venit}.`),
  vocab: [
    V('tempus', 'tempus', 'tempo (n., gen. temporis)'),
    V('velox', 'velox', 'veloz, pronto (gen. velocis)'),
    V('tardus', 'tardus', 'lento, tardio'),
    V('ira', 'ira', 'ira (f.)'),
    V('irrigo', 'irrigo', 'regar (inf. irrigare)'),
    V('paradisus', 'paradisus', 'jardim, paraíso (m.)'),
    V('vivo', 'vivo', 'viver (inf. vivere)'),
    V('dissipo', 'dissipo', 'dissipar, esbanjar'),
    V('pario', 'pario', 'dar à luz (inf. parere)'),
    V('docendo', 'doceo', 'ensinando, por ensinar'),
  ],
  rules: [
    { n: '1', text: T('Gerúndio: {-ndi}, {-ndo}, {ad} {-ndum}, {-ndo}.') },
    { n: '2', text: T('Gerundivo + {sum}: «deve ser».') },
    { n: '3', text: T('{ad} + gerúndio ou gerundivo: finalidade.') },
  ],
  notes: [
    { label: T('As vogais antes de -nd-'), text: T('{amandi}, {habendi}, {mittendi}, {audiendi}. A primeira conjugação tem {a}, a segunda e a terceira {e}, e a quarta {ie}. Verbos como {facio} também têm {ie}: {faciendi}.') },
  ],
  examples: [
    { text: 'velox ad audiendum: tardus autem ad loquendum', gloss: T('Pronto para ouvir, mas lento para falar.') },
    { text: 'ad irrigandum paradisum', gloss: T('Para regar o jardim.') },
    { text: 'et ibi dissipavit substantiam suam vivendo luxuriose', gloss: T('E ali dissipou os seus bens vivendo dissolutamente.') },
  ],
  tables: [
    { caption: T('O gerúndio'), head: [T('Caso'), 'amare', 'habere', 'mittere', 'audire', T('Sentido de audire')], rows: [[T('Genitivo'), 'amandi', 'habendi', 'mittendi', 'audiendi', T('de ouvir')], [T('Dativo'), 'amando', 'habendo', 'mittendo', 'audiendo', T('a ouvir')], [T('ad + acusativo'), 'ad amandum', 'ad habendum', 'ad mittendum', 'ad audiendum', T('para ouvir')], [T('Ablativo'), 'amando', 'habendo', 'mittendo', 'audiendo', T('ouvindo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{Deus laudandus est} é:'), options: [T('Deus foi louvado'), T('Deus deve ser louvado'), T('Deus está louvando')], answer: 1, explanation: T('O gerundivo com {est} indica dever. «Foi louvado» é {laudatus est}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «tempus ___» («tempo de amar»; use {amo}).'), answer: 'amandi', hint: T('Gerúndio no genitivo.'), explanation: T('«De» depois de um nome é genitivo, e o gerúndio o faz em {-ndi}.') },
    { kind: 'choose', prompt: T('«Para ouvir a palavra» é:'), options: [T('ad verbum audiendi'), T('ad verbum audiendum'), T('ad verbo audiendo')], answer: 1, explanation: T('{ad} pede acusativo, e o gerundivo concorda com {verbum}.') },
    { kind: 'match', prompt: T('Ligue o latim ao sentido.'), pairs: [{ a: 'mittendi', b: T('de enviar') }, { a: 'ad mittendum', b: T('para enviar') }, { a: 'mittendus est', b: T('deve ser enviado') }, { a: 'missus est', b: T('foi enviado') }], answer: [0, 1, 2, 3], explanation: T('{-nd-} com {est} é dever. O particípio perfeito com {est} é passado.') },
  ],
};
