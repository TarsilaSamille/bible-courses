import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('A língua da Bíblia Sinodal'),
  subtitle: T('Отче, плотию, ибо, глас'),
  section: T('A frase e a tradução'),
  bibleRef: ['JHN.1.14', 'MAT.6.9', 'MAT.3.17'],
  body: C(`A tradução Sinodal, publicada completa em 1876, é a Bíblia russa mais conhecida. A sua língua guarda formas do eslavo eclesiástico, a antiga língua da igreja.

## Um caso a mais

Para chamar alguém, ela usa às vezes o vocativo, que o russo comum perdeu: {Отче} «Pai!», {Господи} «Senhor!», {Боже} «Deus!». {Господи} e {Боже} continuam vivos na oração e em exclamações.

## Finais longos

O instrumental feminino pode ter {-ою}, {-ею} ou {-ию}: {водою}, {душею}, {плотию}. Hoje se escreve {водой}, {душой}, {плотью}.

## Palavras solenes

{ибо} é «porque», {дабы} é «para que», {сей} é «este», {ныне} é «agora, hoje». Algumas palavras têm forma mais curta que a comum: {глас} por {голос} «voz», {чрез} por {через}, {пред} por {перед}.

## Traduções de hoje

As traduções modernas trocam essas formas pelas atuais e às vezes explicam o sentido. Onde a Sinodal diz {Слово стало плотию} «a Palavra se tornou carne», uma tradução recente diz que Aquele que é a Palavra {стал человеком} «se tornou homem».`),
  vocab: [
    V('ибо', 'ибо', 'porque (solene)'),
    V('дабы', 'дабы', 'para que (solene)'),
    V('сей', 'сей', 'este (antigo)'),
    V('глас', 'глас', 'voz (solene)'),
    V('голос', 'голос', 'voz'),
    V('плоть', 'плоть', 'carne'),
    V('стать', 'стать', 'tornar-se'),
    V('потому что', 'потому что', 'porque'),
    V('чрез', 'чрез', 'através de (solene)'),
    V('возлюбленный', 'возлюбленный', 'amado'),
  ],
  rules: [
    { n: '1', text: T('Vocativo antigo: {Отче}, {Господи}, {Боже}.') },
    { n: '2', text: T('{-ою}, {-ею}, {-ию} no instrumental feminino equivalem a {-ой}, {-ей}, {-ью}.') },
    { n: '3', text: T('{ибо} é {потому что}; {дабы} é {чтобы}; {сей} é {этот}.') },
  ],
  notes: [
    { label: T('{стать} e {быть}'), text: T('Na Sinodal, João 1:1 diz {было} «era», e João 1:14 diz {стало} «tornou-se». A troca de verbo marca a passagem de um estado a um acontecimento.') },
  ],
  examples: [
    { text: 'И Слово стало плотию', translit: 'I Slovo stalo plotiyu', gloss: T('E a Palavra se tornou carne.') },
    { text: 'Отче наш, сущий на небесах!', translit: 'Otche nash, sushchiy na nebesakh!', gloss: T('Pai nosso, que estás nos céus!') },
    { text: 'Отец наш на Небесах!', translit: 'Otets nash na Nebesakh!', gloss: T('Pai nosso nos céus! (tradução moderna)') },
    { text: 'Сей есть Сын Мой возлюбленный', translit: 'Sey yest’ Sɨn Moy vozlyublennɨy', gloss: T('Este é o meu Filho amado.') },
  ],
  tables: [
    { caption: T('Da Sinodal ao russo de hoje'), head: [T('Sinodal'), T('Hoje'), T('Sentido')], rows: [['ибо', 'потому что', T('porque')], ['дабы', 'чтобы', T('para que')], ['сей', 'этот', T('este')], ['глас', 'голос', T('voz')], ['чрез', 'через', T('através de')], ['пред', 'перед', T('diante de')], ['плотию', 'плотью', T('com carne (instrumental)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('No russo de hoje, {ибо} se diz de modo comum:'), options: [T('чтобы'), T('потому что'), T('через')], answer: 1, explanation: T('{ибо} dá a razão, como {потому что}. {чтобы} dá a finalidade.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o vocativo solene de {отец}: ___'), answer: 'отче', hint: T('É a primeira palavra do Pai-Nosso.'), explanation: T('O vocativo troca {ц} por {ч} e termina em {-е}.') },
    { kind: 'choose', prompt: T('{плотию} é:'), options: [T('acusativo, forma antiga'), T('instrumental, forma antiga'), T('vocativo')], answer: 1, explanation: T('{стать} «tornar-se» pede o instrumental; hoje se diz {плотью}.') },
    { kind: 'match', prompt: T('Ligue a palavra solene à palavra comum.'), pairs: [{ a: 'глас', b: 'голос' }, { a: 'дабы', b: 'чтобы' }, { a: 'сей', b: 'этот' }, { a: 'пред', b: 'перед' }], answer: [0, 1, 2, 3], explanation: T('Muitas formas curtas vêm do eslavo eclesiástico; as comuns são as russas.') },
  ],
};
