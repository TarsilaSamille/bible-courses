import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('El infinitivo y un primer participio'),
  subtitle: T('λύειν, λῦσαι; ὁ πιστεύων'),
  section: T('El verbo'),
  bibleRef: ['MAT.6.24', 'MAT.5.17', 'JHN.3.30', 'JHN.6.47'],
  body: C(`El infinitivo da el nombre de la acción, sin decir la persona: «soltar». El participio es un adjetivo hecho de verbo: «que suelta, soltando».

## Las formas del infinitivo

El presente termina en {-ειν}: {λύειν} «soltar», {ἀκούειν} «oír». El aoristo termina en {-σαι}, sin aumento: {λῦσαι}, {ἀκοῦσαι}. De {εἰμί} es {εἶναι}. En los contractos hay fusión: {ποιεῖν}, {ἀγαπᾶν}.

## Dónde aparece

Después de {δύναται} «puede», de {θέλω} «quiero» y de {δεῖ} «es necesario»: {δύναται ἀκούειν} «puede oír». Con verbo de movimiento, dice la finalidad: {ἦλθον πληρῶσαι} «vine a cumplir».

## Quién hace la acción

Si el infinitivo tiene sujeto propio, este va por lo general en acusativo: {ἐκεῖνον δεῖ αὐξάνειν} «es necesario que él crezca».

## El participio con artículo

{πιστεύων} es «que cree». Con artículo pasa a ser persona: {ὁ πιστεύων} «el que cree», {οἱ πιστεύοντες} «los que creen».

## La negación

El infinitivo y el participio se niegan por lo general con {μή}: {ὁ μὴ πιστεύων} «el que no cree».`),
  vocab: [
    V('δύναμαι', 'δύναμαι', 'poder'),
    V('θέλω', 'θέλω', 'querer'),
    V('δεῖ', 'δεῖ', 'es necesario'),
    V('δουλεύω', 'δουλεύω', 'servir (como esclavo)'),
    V('καταλύω', 'καταλύω', 'destruir, abolir'),
    V('αὐξάνω', 'αὐξάνω', 'crecer'),
    V('ἦλθον', 'ἔρχομαι', 'vine'),
    V('ἀλλά', 'ἀλλά', 'sino, pero'),
    V('οὐδείς', 'οὐδείς', 'nadie'),
  ],
  rules: [
    { n: '1', text: T('Infinitivo activo: presente {-ειν}, aoristo {-σαι}.') },
    { n: '2', text: T('En el infinitivo, presente y aoristo difieren en el punto de vista, no en el tiempo.') },
    { n: '3', text: T('Artículo + participio: «el que…».') },
  ],
  notes: [
    { label: T('El sujeto del infinitivo'), text: T('El español cambia de modo: «es necesario que crezcamos». El griego deja el infinitivo sin persona y pone a quien actúa en acusativo: {δεῖ ἡμᾶς αὐξάνειν}.') },
  ],
  examples: [
    { text: 'Οὐδεὶς δύναται δυσὶ κυρίοις δουλεύειν', translit: 'oudeis dynatai dysi kyriois douleuein', gloss: T('Nadie puede servir a dos señores.') },
    { text: 'οὐκ ἦλθον καταλῦσαι ἀλλὰ πληρῶσαι', translit: 'ouk ēlthon katalysai alla plērōsai', gloss: T('No vine a abolir, sino a cumplir.') },
    { text: 'ἐκεῖνον δεῖ αὐξάνειν', translit: 'ekeinon dei auxanein', gloss: T('Es necesario que él crezca.') },
    { text: 'ὁ πιστεύων ἔχει ζωὴν αἰώνιον', translit: 'ho pisteuōn echei zōēn aiōnion', gloss: T('El que cree tiene vida eterna.') },
  ],
  tables: [
    { caption: T('Infinitivos activos'), head: [T('Verbo'), T('Presente'), T('Aoristo')], rows: [['λύω', 'λύειν', 'λῦσαι'], ['ἀκούω', 'ἀκούειν', 'ἀκοῦσαι'], ['γράφω', 'γράφειν', 'γράψαι'], ['ποιέω', 'ποιεῖν', 'ποιῆσαι'], ['ἀγαπάω', 'ἀγαπᾶν', 'ἀγαπῆσαι'], ['πληρόω', 'πληροῦν', 'πληρῶσαι']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {οὐκ ἦλθον καταλῦσαι}, el infinitivo indica:'), options: [T('causa'), T('lugar'), T('finalidad')], answer: 2, explanation: T('Tras un verbo de movimiento, el infinitivo dice para qué se vino.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {ἀκούω} en infinitivo presente: «δύναται ___» («puede oír»).'), answer: 'ἀκούειν', hint: T('Quita {-ω} y pon un final de tres letras.'), explanation: T('El infinitivo presente activo termina en {-ειν}.') },
    { kind: 'choose', prompt: T('{ὁ μὴ πιστεύων} quiere decir:'), options: [T('¡no creas!'), T('él no creyó'), T('el que no cree')], answer: 2, explanation: T('El artículo con participio designa a una persona, y {μή} niega el participio.') },
    { kind: 'match', prompt: T('Une el infinitivo presente con el aoristo.'), pairs: [{ a: 'λύειν', b: 'λῦσαι' }, { a: 'γράφειν', b: 'γράψαι' }, { a: 'ποιεῖν', b: 'ποιῆσαι' }, { a: 'πληροῦν', b: 'πληρῶσαι' }], answer: [0, 1, 2, 3], explanation: T('El aoristo muestra la {σ}, que en {γράψαι} está dentro de la {ψ}.') },
  ],
};
