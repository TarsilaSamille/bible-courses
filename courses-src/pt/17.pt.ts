import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Os outros pronomes'),
  subtitle: T('meu, teu, seu; este, aquele; alguém; cujo'),
  section: T('Os pronomes'),
  bibleRef: ['JHN.1.6', 'JHN.14.1', 'LUK.15.24', 'JHN.1.12', '1CO.13.7'],
  body: C(`Há pronomes que dizem de quem é, qual é e quem é, sem repetir o nome.

## Os possessivos

{meu}, {teu}, {seu}, {nosso}, {vosso}, {seu}. Combinam com a coisa possuída: {meu pai}, {minha casa}, {vossos filhos}. No Brasil, o artigo antes deles é livre: {minha casa} ou {a minha casa}. Portugal costuma pôr o artigo.

## seu ou dele

{seu} pode ser «dele», «dela», «deles» ou «de você». Para deixar claro, usa-se {dele}, {dela}, {deles}, {delas} depois do nome: {a casa dela}.

## este, esse, aquele

Na norma, {este} aponta o que está perto de quem fala, {esse} o que está perto de quem ouve, {aquele} o que está longe dos dois. {isto}, {isso}, {aquilo} não têm nome ao lado. Juntam-se a {de} e {em}: {deste}, {nesse}. Com {a}, só se juntam {aquele}, {aquela} e {aquilo}: {àquele}.

## Os indefinidos

{alguém} e {ninguém} são para pessoas; {algo} e {nada}, para coisas. {cada} não muda. {tudo} fica sozinho: {tudo sofre}; {todo} acompanha nome.

## Os relativos

{que} é o mais usado. {quem}, com preposição, é para pessoas: {de quem eu dizia}. {cujo} é «do qual», e combina com o que vem depois: {cujo nome}, {cuja filha}.`),
  vocab: [
    V('meu', 'meu', 'que me pertence'),
    V('vosso', 'vosso', 'que pertence a vós'),
    V('seu', 'seu', 'dele, dela, de você'),
    V('este', 'este', 'o que está aqui'),
    V('aquele', 'aquele', 'o que está lá'),
    V('alguém', 'alguém', 'uma pessoa qualquer'),
    V('tudo', 'tudo', 'todas as coisas'),
    V('cada', 'cada', 'um por um'),
    V('cujo', 'cujo', 'do qual, de quem'),
    V('varão', 'varão', 'homem'),
  ],
  rules: [
    { n: '1', text: T('O possessivo combina com a coisa possuída, não com o dono.') },
    { n: '2', text: T('{este} perto de mim, {esse} perto de ti, {aquele} longe de nós.') },
    { n: '3', text: T('Depois de {cujo} vem o nome, sem artigo.') },
  ],
  notes: [
    { label: T('Na fala'), text: T('No Brasil, a conversa mistura {este} e {esse}, e {cujo} quase não se ouve. Na leitura da Bíblia, a distinção e o {cujo} continuam úteis.') },
  ],
  examples: [
    { text: 'Houve um homem enviado de Deus, cujo nome era João.', gloss: T('Existiu um homem que Deus mandou; o nome dele era João.') },
    { text: 'Não se turbe o vosso coração', gloss: T('Não se perturbe o coração de vocês.') },
    { text: 'este meu filho estava morto e reviveu', gloss: T('Meu filho aqui tinha morrido e voltou a viver.') },
    { text: 'tudo sofre, tudo crê, tudo espera, tudo suporta', gloss: T('O amor aguenta, crê e espera em todas as coisas.') },
  ],
  tables: [
    { caption: T('Os possessivos'), head: [T('Dono'), T('Masculino'), T('Feminino'), 'Plural'], rows: [['eu', 'meu', 'minha', 'meus, minhas'], ['tu', 'teu', 'tua', 'teus, tuas'], ['ele, ela, você', 'seu', 'sua', 'seus, suas'], ['nós', 'nosso', 'nossa', 'nossos, nossas'], ['vós', 'vosso', 'vossa', 'vossos, vossas'], ['eles, elas, vocês', 'seu', 'sua', 'seus, suas']] },
  ],
  exercise: { kind: 'choose', prompt: T('João fala do livro de Maria. Qual frase não deixa dúvida?'), options: [T('João leu o seu livro.'), T('João leu o livro dele.'), T('João leu o livro dela.')], answer: 2, explanation: T('{dela} só pode ser de uma mulher. {seu} poderia ser do próprio João ou de {você}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «uma mulher ___ filha era doente» (posse).'), answer: 'cuja', hint: T('Combine com {filha}.'), explanation: T('{cujo} combina com a coisa possuída, e {filha} é feminino.') },
    { kind: 'choose', prompt: T('Qual frase usa {tudo} ou {todo} corretamente?'), options: [T('Deus fez tudo homem.'), T('Deus fez tudos os homens.'), T('Deus fez tudo.')], answer: 2, explanation: T('{tudo} fica sozinho e não muda. Com nome usa-se {todo}: {todo homem}, {todos os homens}.') },
    { kind: 'match', prompt: T('Ligue a forma às suas partes.'), pairs: [{ a: 'deste', b: 'de + este' }, { a: 'naquele', b: 'em + aquele' }, { a: 'àquele', b: 'a + aquele' }, { a: 'nisso', b: 'em + isso' }], answer: [0, 1, 2, 3], explanation: T('O demonstrativo se junta à preposição, como o artigo.') },
  ],
};
