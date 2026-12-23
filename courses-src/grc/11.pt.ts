import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('O infinitivo e o primeiro particípio'),
  subtitle: T('λύειν, λῦσαι; ὁ πιστεύων'),
  section: T('O verbo'),
  bibleRef: ['MAT.6.24', 'MAT.5.17', 'JHN.3.30', 'JHN.6.47'],
  body: C(`O infinitivo dá o nome da ação, sem dizer a pessoa: «soltar». O particípio é um adjetivo feito de verbo: «que solta, soltando».

## As formas do infinitivo

O presente termina em {-ειν}: {λύειν} «soltar», {ἀκούειν} «ouvir». O aoristo termina em {-σαι}, sem aumento: {λῦσαι}, {ἀκοῦσαι}. De {εἰμί} é {εἶναι}. Nos contratos há fusão: {ποιεῖν}, {ἀγαπᾶν}.

## Onde aparece

Depois de {δύναται} «pode», de {θέλω} «quero» e de {δεῖ} «é preciso»: {δύναται ἀκούειν} «pode ouvir». Com verbo de movimento, diz a finalidade: {ἦλθον πληρῶσαι} «vim para cumprir».

## Quem faz a ação

Se o infinitivo tem sujeito próprio, ele vai em geral no acusativo: {ἐκεῖνον δεῖ αὐξάνειν} «é preciso que ele cresça».

## O particípio com artigo

{πιστεύων} é «que crê». Com artigo vira pessoa: {ὁ πιστεύων} «aquele que crê», {οἱ πιστεύοντες} «os que creem».

## A negação

Infinitivo e particípio se negam em geral com {μή}: {ὁ μὴ πιστεύων} «aquele que não crê».`),
  vocab: [
    V('δύναμαι', 'δύναμαι', 'poder'),
    V('θέλω', 'θέλω', 'querer'),
    V('δεῖ', 'δεῖ', 'é preciso'),
    V('δουλεύω', 'δουλεύω', 'servir (como escravo)'),
    V('καταλύω', 'καταλύω', 'destruir, abolir'),
    V('αὐξάνω', 'αὐξάνω', 'crescer'),
    V('ἦλθον', 'ἔρχομαι', 'vim'),
    V('ἀλλά', 'ἀλλά', 'mas'),
    V('οὐδείς', 'οὐδείς', 'ninguém'),
  ],
  rules: [
    { n: '1', text: T('Infinitivo ativo: presente {-ειν}, aoristo {-σαι}.') },
    { n: '2', text: T('Presente e aoristo no infinitivo diferem no ponto de vista, não no tempo.') },
    { n: '3', text: T('Artigo + particípio: «aquele que…».') },
  ],
  notes: [
    { label: T('O infinitivo flexionado'), text: T('O português pode dizer «é preciso crescermos», com a pessoa no infinitivo. O grego deixa o infinitivo sem pessoa e põe quem age no acusativo: {δεῖ ἡμᾶς αὐξάνειν}.') },
  ],
  examples: [
    { text: 'Οὐδεὶς δύναται δυσὶ κυρίοις δουλεύειν', translit: 'oudeis dynatai dysi kyriois douleuein', gloss: T('Ninguém pode servir a dois senhores.') },
    { text: 'οὐκ ἦλθον καταλῦσαι ἀλλὰ πληρῶσαι', translit: 'ouk ēlthon katalysai alla plērōsai', gloss: T('Não vim abolir, mas cumprir.') },
    { text: 'ἐκεῖνον δεῖ αὐξάνειν', translit: 'ekeinon dei auxanein', gloss: T('É preciso que ele cresça.') },
    { text: 'ὁ πιστεύων ἔχει ζωὴν αἰώνιον', translit: 'ho pisteuōn echei zōēn aiōnion', gloss: T('Aquele que crê tem vida eterna.') },
  ],
  tables: [
    { caption: T('Infinitivos ativos'), head: [T('Verbo'), T('Presente'), T('Aoristo')], rows: [['λύω', 'λύειν', 'λῦσαι'], ['ἀκούω', 'ἀκούειν', 'ἀκοῦσαι'], ['γράφω', 'γράφειν', 'γράψαι'], ['ποιέω', 'ποιεῖν', 'ποιῆσαι'], ['ἀγαπάω', 'ἀγαπᾶν', 'ἀγαπῆσαι'], ['πληρόω', 'πληροῦν', 'πληρῶσαι']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {οὐκ ἦλθον καταλῦσαι}, o infinitivo indica:'), options: [T('causa'), T('lugar'), T('finalidade')], answer: 2, explanation: T('Depois de verbo de movimento, o infinitivo diz para que se veio.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {ἀκούω} no infinitivo presente: «δύναται ___» («pode ouvir»).'), answer: 'ἀκούειν', hint: T('Tire o {-ω} e ponha um final de três letras.'), explanation: T('O infinitivo presente ativo termina em {-ειν}.') },
    { kind: 'choose', prompt: T('{ὁ μὴ πιστεύων} quer dizer:'), options: [T('não creias!'), T('ele não creu'), T('aquele que não crê')], answer: 2, explanation: T('Artigo com particípio designa uma pessoa, e {μή} nega o particípio.') },
    { kind: 'match', prompt: T('Ligue o infinitivo presente ao aoristo.'), pairs: [{ a: 'λύειν', b: 'λῦσαι' }, { a: 'γράφειν', b: 'γράψαι' }, { a: 'ποιεῖν', b: 'ποιῆσαι' }, { a: 'πληροῦν', b: 'πληρῶσαι' }], answer: [0, 1, 2, 3], explanation: T('O aoristo mostra o {σ}, que em {γράψαι} está dentro do {ψ}.') },
  ],
};
