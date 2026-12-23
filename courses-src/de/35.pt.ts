import { C, T, V } from '../shared.mts';

export default {
  id: 35,
  title: T('Leitura: o Salmo 23'),
  subtitle: T('Der HERR ist mein Hirte'),
  section: T('Leituras'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`Leia o salmo inteiro em voz alta e depois volte a cada parte.

## Versículos 1 a 3

{mir wird nichts mangeln}: futuro com {wird}; o sujeito é {nichts}, e {mir} é dativo. Em {er weidet mich} «ele me apascenta», {mich} é acusativo. {auf grüner Aue} «em pasto verde» está no dativo: não há artigo, e o adjetivo toma a terminação de {der}. {um seines Namens willen} «por causa do seu nome» é genitivo: {um … willen} abraça o nome.

## Versículo 4

{ob ich schon wanderte} «ainda que eu andasse»: hoje se diria {auch wenn}. {im finstern Tal} «no vale escuro» responde a {wo?}, dativo. Em {fürchte ich}, o verbo vem antes do sujeito, porque a dependente abriu a frase.

## Versículo 5

{vor mir} é «diante de mim», e {einen Tisch} é o que se prepara. {schenkest … voll ein} vem de {einschenken} «servir bebida»: enches a taça.

## Versículo 6

{Gutes} é um adjetivo feito nome: «o que é bom». {werden mir folgen} é futuro, com dativo. {im Hause} traz um {-e} antigo do dativo; hoje, {im Haus}.`),
  vocab: [
    V('mangeln', 'mangeln', 'faltar'),
    V('weiden', 'weiden', 'apascentar'),
    V('die Aue', 'Aue', 'pasto, campina'),
    V('führen', 'führen', 'guiar'),
    V('finster', 'finster', 'escuro, tenebroso'),
    V('das Tal', 'Tal', 'vale'),
    V('das Unglück', 'Unglück', 'mal, desgraça'),
    V('der Stab', 'Stab', 'cajado, vara'),
    V('der Feind', 'Feind', 'inimigo'),
    V('das Haupt', 'Haupt', 'cabeça (elevado)'),
  ],
  rules: [
    { n: '1', text: T('{mangeln}: o que falta é o sujeito, e a pessoa fica no dativo.') },
    { n: '2', text: T('Dependente no começo: o verbo principal vem logo depois.') },
    { n: '3', text: T('{um … willen} «por causa de» pede genitivo.') },
  ],
  notes: [
    { label: T('Formas antigas do salmo'), text: T('{führet}, {erquicket}, {salbest}, {schenkest} são hoje {führt}, {erquickt}, {salbst}, {schenkst}. {Stecken} é uma palavra antiga para «vara, bastão».') },
  ],
  examples: [
    { text: 'Der HERR ist mein Hirte; mir wird nichts mangeln.', gloss: T('O Senhor é o meu pastor; nada me faltará.') },
    { text: 'Er weidet mich auf grüner Aue und führet mich zum frischen Wasser.', gloss: T('Ele me apascenta em pasto verde e me guia à água fresca.') },
    { text: 'fürchte ich kein Unglück; denn du bist bei mir', gloss: T('Não temo mal nenhum, pois tu estás comigo.') },
    { text: 'Gutes und Barmherzigkeit werden mir folgen mein Leben lang', gloss: T('O bem e a misericórdia me seguirão por toda a minha vida.') },
  ],
  tables: [
    { caption: T('mich ou mir no salmo'), head: [T('Verso'), T('Alemão'), T('Caso'), T('Motivo')], rows: [['1', 'mir wird nichts mangeln', T('dativo'), 'mangeln'], ['2', 'er weidet mich', T('acusativo'), T('objeto direto')], ['4', 'du bist bei mir', T('dativo'), 'bei'], ['4', 'trösten mich', T('acusativo'), T('objeto direto')], ['6', 'werden mir folgen', T('dativo'), 'folgen']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o sujeito de {mir wird nichts mangeln}?'), options: [T('mir'), T('der HERR'), T('nichts')], answer: 2, explanation: T('{mir} é dativo e não pode ser sujeito; o que «faltará» é {nichts}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «denn du bist bei ___» («pois tu estás comigo»).'), answer: 'mir', hint: T('{bei} pede dativo.'), explanation: T('O dativo de {ich} é {mir}; {mich} é acusativo.') },
    { kind: 'choose', prompt: T('Que verbo está em {du schenkest mir voll ein}?'), options: [T('schenken «dar de presente»'), T('einschlafen «adormecer»'), T('einschenken «servir bebida»')], answer: 2, explanation: T('A partícula {ein} no fim pertence ao verbo e muda o sentido.') },
    { kind: 'match', prompt: T('Ligue o nome ao sentido.'), pairs: [{ a: 'Hirte', b: T('pastor') }, { a: 'Tal', b: T('vale') }, { a: 'Feind', b: T('inimigo') }, { a: 'Stab', b: T('cajado') }], answer: [0, 1, 2, 3], explanation: T('{der Hirte} é um dos masculinos que ganham {-n}: {den Hirten}.') },
  ],
};
