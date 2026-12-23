import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('ein, eine e kein'),
  subtitle: T('ein Mensch, eine Tür, kein Brot'),
  section: T('Os artigos'),
  bibleRef: ['LUK.15.11', 'LUK.1.37', 'MRK.4.40'],
  body: C(`«Um» e «uma» são {ein} e {eine}. O masculino e o neutro usam {ein}: {ein Mann} «um homem», {ein Kind} «uma criança». O feminino usa {eine}: {eine Frau} «uma mulher».

## No objeto direto

Outra vez só o masculino muda: {Ich sehe einen Mann} «vejo um homem». Mas {Ich sehe eine Frau}, {Ich sehe ein Kind}.

## Não existe «uns»

{ein} não tem plural. «Tenho filhos» é {Ich habe Kinder}, sem artigo.

## kein, a negação do nome

Para negar um nome com {ein} ou sem artigo, usa-se {kein} «nenhum»: {Das ist kein Brot} «isto não é pão», {Ich habe keinen Bruder} «não tenho irmão». {kein} tem as mesmas terminações de {ein} e também plural: {keine Kinder}.

## nicht, para o resto

{nicht} «não» nega o verbo, o adjetivo ou o nome com artigo definido: {Er kommt nicht} «ele não vem», {Das ist nicht der Vater} «este não é o pai».`),
  vocab: [
    V('ein', 'ein', 'um'),
    V('kein', 'kein', 'nenhum'),
    V('nicht', 'nicht', 'não'),
    V('der Mann', 'Mann', 'homem'),
    V('die Frau', 'Frau', 'mulher'),
    V('der Mensch', 'Mensch', 'ser humano'),
    V('der Bruder', 'Bruder', 'irmão'),
    V('das Brot', 'Brot', 'pão'),
    V('das Ding', 'Ding', 'coisa'),
    V('haben', 'haben', 'ter'),
  ],
  rules: [
    { n: '1', text: T('{ein} no masculino e no neutro, {eine} no feminino.') },
    { n: '2', text: T('Objeto direto masculino: {einen}, {keinen}.') },
    { n: '3', text: T('{kein} nega o nome com {ein} ou sem artigo; {nicht} nega o resto.') },
  ],
  notes: [
    { label: T('Um só ou nenhum'), text: T('{kein} é {ein} com um {k} na frente. Se você sabe a terminação de um, sabe a do outro: {einen Weg}, {keinen Weg}.') },
  ],
  examples: [
    { text: 'Ein Mensch hatte zwei Söhne.', gloss: T('Um homem tinha dois filhos.') },
    { text: 'Denn bei Gott ist kein Ding unmöglich.', gloss: T('Porque para Deus nada é impossível.') },
    { text: 'Ich habe eine Mutter und einen Bruder.', gloss: T('Tenho mãe e um irmão.') },
    { text: 'Er hat kein Brot.', gloss: T('Ele não tem pão.') },
  ],
  tables: [
    { caption: T('ein e kein'), head: [T('Papel'), 'Masc.', 'Fem.', T('Neutro'), 'Plural'], rows: [[T('sujeito'), 'ein, kein', 'eine, keine', 'ein, kein', 'keine'], [T('objeto direto'), 'einen, keinen', 'eine, keine', 'ein, kein', 'keine'], [T('a quem (dativo)'), 'einem, keinem', 'einer, keiner', 'einem, keinem', 'keinen'], [T('de quem (genitivo)'), 'eines, keines', 'einer, keiner', 'eines, keines', 'keiner']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Isto não é pão» é:'), options: [T('Das ist keine Brot.'), T('Das ist kein Brot.'), T('Das ist keinen Brot.')], answer: 1, explanation: T('{Brot} é neutro, e o neutro usa {kein} sem terminação.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «um»: «Ich habe ___ Bruder» («Tenho um irmão»).'), answer: 'einen', hint: T('{Bruder} é masculino e objeto direto.'), explanation: T('No objeto direto masculino, {ein} ganha {-en}.') },
    { kind: 'choose', prompt: T('Como se diz «ele não vem»?'), options: [T('Er kommt kein.'), T('Er kommt nicht.'), T('Er kein kommt.')], answer: 1, explanation: T('Aqui se nega o verbo, e para isso serve {nicht}.') },
    { kind: 'match', prompt: T('Ligue o alemão ao sentido.'), pairs: [{ a: 'ein Kind', b: T('uma criança') }, { a: 'kein Kind', b: T('nenhuma criança') }, { a: 'das Kind', b: T('a criança') }, { a: 'Kinder', b: T('crianças') }], answer: [0, 1, 2, 3], explanation: T('O artigo definido aponta alguém conhecido, {ein} apresenta alguém novo, {kein} nega.') },
  ],
};
