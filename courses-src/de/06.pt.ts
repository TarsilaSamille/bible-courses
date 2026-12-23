import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('O substantivo por dentro'),
  subtitle: T('der Mensch, den Menschen; der Weinstock'),
  section: T('Os substantivos'),
  bibleRef: ['PSA.23.1', 'MAT.4.4', 'GEN.1.27'],
  body: C(`Todo substantivo alemão tem um gênero, um número (singular ou plural) e um caso. Quem mais mostra isso é o artigo; o nome em si muda pouco.

## Compostos

Num composto, a última parte manda. {der Wein} «o vinho» + {der Stock} «a cepa» dá {der Weinstock} «a videira». {der Tag} «o dia» + {die Zeit} «o tempo» dá {die Tageszeit} «a hora do dia», feminino por causa de {Zeit}. Às vezes entra uma letra de ligação: {Geburt} «nascimento» + {s} + {Tag} dá {der Geburtstag} «o aniversário».

## Diminutivos

{-chen} e {-lein} fazem «pequeno» e tornam o nome neutro: {das Brötchen} «o pãozinho». Por isso {das Mädchen} «a menina» é neutro.

## Os masculinos com -n

Alguns masculinos ganham {-n} ou {-en} em todas as formas, menos no sujeito singular: {der Mensch} «o ser humano», mas {Gott liebt den Menschen} «Deus ama o ser humano». Assim também {der Hirte} «o pastor», {den Hirten}; {der Name} «o nome», {den Namen}; {der Herr} «o senhor», {den Herrn}. Quase todos designam pessoas ou animais.`),
  vocab: [
    V('der Wein', 'Wein', 'vinho'),
    V('der Tag', 'Tag', 'dia'),
    V('die Tageszeit', 'Tageszeit', 'hora do dia'),
    V('der Geburtstag', 'Geburtstag', 'aniversário'),
    V('das Mädchen', 'Mädchen', 'menina'),
    V('der Hirte', 'Hirte', 'pastor'),
    V('der Name', 'Name', 'nome'),
    V('der Herr', 'Herr', 'senhor'),
    V('lieben', 'lieben', 'amar'),
    V('schaffen', 'schaffen', 'criar'),
  ],
  rules: [
    { n: '1', text: T('O composto leva o gênero da última parte.') },
    { n: '2', text: T('Nome em {-chen} ou {-lein} é neutro.') },
    { n: '3', text: T('{der Mensch}, {der Hirte}, {der Herr}, {der Name}: com {-n} ou {-en} fora do sujeito singular.') },
  ],
  notes: [
    { label: T('Herr no singular e no plural'), text: T('No singular, {Herr} ganha só {-n}: {den Herrn}. O plural é {die Herren} «os senhores». Um {e} faz a diferença.') },
  ],
  examples: [
    { text: 'Der HERR ist mein Hirte', gloss: T('O Senhor é o meu pastor.') },
    { text: 'Der Mensch lebt nicht vom Brot allein', gloss: T('O ser humano não vive só de pão.') },
    { text: 'Und Gott schuf den Menschen', gloss: T('E Deus criou o ser humano.') },
  ],
  tables: [
    { caption: T('Masculinos com -n'), head: [T('Papel'), T('ser humano'), T('pastor'), T('senhor')], rows: [[T('sujeito'), 'der Mensch', 'der Hirte', 'der Herr'], [T('objeto direto'), 'den Menschen', 'den Hirten', 'den Herrn'], [T('a quem (dativo)'), 'dem Menschen', 'dem Hirten', 'dem Herrn'], [T('de quem (genitivo)'), 'des Menschen', 'des Hirten', 'des Herrn'], ['plural', 'die Menschen', 'die Hirten', 'die Herren']] },
  ],
  exercise: { kind: 'choose', prompt: T('Que artigo leva {Tageszeit}, de {der Tag} + {die Zeit}?'), options: [T('die'), T('der'), T('das')], answer: 0, explanation: T('A última parte é {Zeit}, feminina, e ela decide.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {Mensch}: «Gott liebt den ___» («Deus ama o ser humano»).'), answer: 'Menschen', hint: T('É objeto direto, e este masculino ganha uma terminação.'), explanation: T('{der Mensch} ganha {-en} em todas as formas, menos no sujeito singular.') },
    { kind: 'choose', prompt: T('Por que {Mädchen} é neutro?'), options: [T('Porque termina em {-chen}'), T('Porque é um composto'), T('Porque está no plural')], answer: 0, explanation: T('O gênero segue a terminação, e não o sexo da pessoa.') },
    { kind: 'match', prompt: T('Ligue a palavra às suas partes.'), pairs: [{ a: 'der Weinstock', b: 'der Wein + der Stock' }, { a: 'die Tageszeit', b: 'der Tag + die Zeit' }, { a: 'das Himmelreich', b: 'der Himmel + das Reich' }, { a: 'der Geburtstag', b: 'die Geburt + der Tag' }], answer: [0, 1, 2, 3], explanation: T('O artigo do composto é o da segunda parte.') },
  ],
};
