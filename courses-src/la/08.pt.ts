import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('A terceira declinação'),
  subtitle: T('rex, regis; nomen, nominis'),
  section: T('Declinações e o verbo sum'),
  bibleRef: ['JHN.19.19', 'GEN.1.4', 'MAT.28.19'],
  body: C(`A terceira declinação reúne nomes dos três gêneros, e o nominativo não tem um final fixo: {rex} «rei», {homo} «homem», {nomen} «nome».

## O genitivo mostra a base

O genitivo termina em {-is}. Tire esse final e você tem a base: {rex, regis}, base {reg-}; {homo, hominis}, base {homin-}. Os outros casos nascem dela: {regem}, {hominem}. Por isso se aprende o nome com o genitivo e o gênero.

## Masculinos e femininos

Acusativo em {-em}, dativo em {-i}, ablativo em {-e}. No plural, {-es} serve ao nominativo e ao acusativo: {reges}.

## Neutros

Como todo neutro, têm nominativo e acusativo iguais: {nomen}. No plural terminam em {-a}: {nomina}.

## O grupo com -i-

Alguns nomes têm genitivo plural em {-ium}: {mons, montis} «monte», {montium}; {nox, noctis} «noite», {noctium}. Neutros como {mare, maris} «mar» têm ablativo em {-i} e plural em {-ia}: {mari}, {maria}.`),
  vocab: [
    V('rex', 'rex', 'rei (m., gen. regis)'),
    V('homo', 'homo', 'homem, ser humano (m., gen. hominis)'),
    V('pater', 'pater', 'pai (m., gen. patris)'),
    V('mater', 'mater', 'mãe (f., gen. matris)'),
    V('frater', 'frater', 'irmão (m., gen. fratris)'),
    V('caro', 'caro', 'carne (f., gen. carnis)'),
    V('veritas', 'veritas', 'verdade (f., gen. veritatis)'),
    V('civitas', 'civitas', 'cidade (f., gen. civitatis)'),
    V('nomen', 'nomen', 'nome (n., gen. nominis)'),
    V('mons', 'mons', 'monte (m., gen. montis)'),
    V('nox', 'nox', 'noite (f., gen. noctis)'),
    V('mare', 'mare', 'mar (n., gen. maris)'),
  ],
  rules: [
    { n: '1', text: T('Genitivo sem {-is}: a base do nome.') },
    { n: '2', text: T('Masculino e feminino: {-em}, {-i}, {-e}; plural {-es}.') },
    { n: '3', text: T('Neutro: nominativo e acusativo iguais, plural em {-a}.') },
  ],
  notes: [
    { label: T('Não confunda os finais'), text: T('{-is} é genitivo singular na terceira ({regis} «do rei»), mas dativo e ablativo plural na primeira e na segunda ({servis} «aos servos»). Saber a declinação do nome evita o erro.') },
  ],
  examples: [
    { text: 'Jesus Nazarenus, Rex Judæorum', gloss: T('Jesus Nazareno, Rei dos Judeus.') },
    { text: 'Et vidit Deus lucem', gloss: T('E Deus viu a luz.') },
    { text: 'in nomine Patris, et Filii', gloss: T('Em nome do Pai e do Filho.') },
  ],
  tables: [
    { caption: T('A terceira declinação'), head: [T('Caso'), 'Sing. m., f.', 'Plur. m., f.', 'Sing. n.', 'Plur. n.'], rows: [[T('Nominativo'), 'rex', 'reges', 'nomen', 'nomina'], [T('Genitivo'), 'regis', 'regum', 'nominis', 'nominum'], [T('Dativo'), 'regi', 'regibus', 'nomini', 'nominibus'], [T('Acusativo'), 'regem', 'reges', 'nomen', 'nomina'], [T('Ablativo'), 'rege', 'regibus', 'nomine', 'nominibus']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é a base de {homo, hominis}?'), options: [T('hom-'), T('homo-'), T('homin-')], answer: 2, explanation: T('Tira-se {-is} do genitivo. O nominativo, sozinho, engana.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «in ___ Patris» («em nome do Pai»; use {nomen}).'), answer: 'nomine', hint: T('Ablativo singular, com a base do genitivo.'), explanation: T('A base é {nomin-}, e o ablativo desta declinação termina em {-e}.') },
    { kind: 'choose', prompt: T('{lucem} é:'), options: [T('nominativo singular'), T('genitivo plural'), T('acusativo singular')], answer: 2, explanation: T('{-em} é o acusativo singular. O nominativo é {lux} e o genitivo plural seria em {-um}.') },
    { kind: 'match', prompt: T('Ligue o nominativo ao genitivo.'), pairs: [{ a: 'rex', b: 'regis' }, { a: 'caro', b: 'carnis' }, { a: 'mons', b: 'montis' }, { a: 'veritas', b: 'veritatis' }], answer: [0, 1, 2, 3], explanation: T('O genitivo revela a base que o nominativo esconde.') },
  ],
};
