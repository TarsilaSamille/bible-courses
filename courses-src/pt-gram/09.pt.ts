import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('A regência'),
  subtitle: T('obedecer ao pai, crer em Deus'),
  section: T('A regência, a crase e os pronomes'),
  bibleRef: ['MRK.4.41', 'JHN.1.14', 'GEN.1.28'],
  body: C(`Regência é a relação entre uma palavra e o termo que a completa. A pergunta é: com preposição ou sem? E qual?

## O verbo

O intransitivo não pede complemento: {Jesus chorou}. O transitivo direto pede objeto sem preposição: {ouvir a voz}. O transitivo indireto pede preposição: {crer em Deus}, {obedecer ao pai}, {precisar de ajuda}. Alguns pedem os dois objetos: {dar o pão aos pobres}.

## O pronome muda também

O objeto direto de terceira pessoa é {o}, {a}: {ouço-o}. O indireto com {a} costuma ser {lhe}: {obedeço-lhe}. Com outras preposições usa-se {ele}: {creio nele}, {preciso dele}. A preposição se junta ao pronome; na escrita não se usa {em ele}.

## O nome

Nomes e adjetivos também têm regência: {obediência a}, {confiança em}, {cheio de}, {fiel a}. Muitos seguem o verbo da mesma família: {obedecer a}, {obediência a}.`),
  vocab: [
    V('regência', 'regência', 'relação entre um termo e o seu complemento'),
    V('obedecer', 'obedecer', 'fazer o que é mandado'),
    V('crer', 'crer', 'ter fé, acreditar'),
    V('precisar', 'precisar', 'ter necessidade'),
    V('confiança', 'confiança', 'segurança posta em alguém'),
    V('cheio', 'cheio', 'repleto'),
    V('fiel', 'fiel', 'leal, constante'),
    V('graça', 'graça', 'favor dado sem mérito'),
    V('abençoou', 'abençoar', 'deu a bênção'),
  ],
  rules: [
    { n: '1', text: T('Transitivo direto: sem preposição, pronome {o}, {a}.') },
    { n: '2', text: T('Transitivo indireto com {a}: em geral, pronome {lhe}.') },
    { n: '3', text: T('{em} + {ele} dá {nele}; {de} + {ele} dá {dele}.') },
  ],
  notes: [
    { label: T('{amar a Deus}'), text: T('{amar} é transitivo direto: {amar o próximo}. Com {Deus}, porém, costuma aparecer {a}: {amar a Deus}. O verbo não mudou; é um objeto direto preposicionado, usado por reverência ou clareza.') },
  ],
  examples: [
    { text: 'até o vento e o mar lhe obedecem', gloss: T('Quem obedece, obedece a alguém: por isso «lhe», objeto indireto.') },
    { text: 'Deus os abençoou', gloss: T('«Abençoar» é transitivo direto: por isso «os».') },
    { text: 'cheio de graça e de verdade', gloss: T('O adjetivo «cheio» pede «de».') },
  ],
  tables: [
    { caption: T('Regências frequentes'), head: [T('Palavra'), T('Preposição'), T('Exemplo')], rows: [['ouvir', T('nenhuma'), 'ouvir a voz'], ['obedecer', 'a', 'obedecer ao Senhor'], ['crer', 'em', 'crer nele'], ['precisar', 'de', 'precisar de paz'], ['cheio', 'de', 'cheio de alegria'], ['fiel', 'a', 'fiel à promessa']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: «Os filhos obedecem ___ pais.»'), options: [T('aos'), T('dos'), T('nos')], answer: 0, explanation: T('{obedecer} pede {a}, e {a} + {os} dá {aos}.') },
  exercises: [
    { kind: 'fill', prompt: T('Junte {em} + {ele}: «Conheço Jesus e creio ___.»'), answer: 'nele', hint: T('É o masculino de {nela}.'), explanation: T('Na escrita, {em} se une ao pronome {ele}.') },
    { kind: 'choose', prompt: T('Complete: «cheio ___ graça».'), options: [T('de'), T('em'), T('a')], answer: 0, explanation: T('A preposição que {cheio} pede é {de}.') },
    { kind: 'match', prompt: T('Ligue o verbo à sua regência usual.'), pairs: [{ a: 'ouvir', b: T('sem preposição') }, { a: 'obedecer', b: T('com «a»') }, { a: 'crer', b: T('com «em»') }, { a: 'precisar', b: T('com «de»') }], answer: [0, 1, 2, 3], explanation: T('Cada verbo pede o seu complemento do seu modo; convém aprender os dois juntos.') },
  ],
};
