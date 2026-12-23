import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('O presente e o verbo «ser»'),
  subtitle: T('λέγω, λέγεις, λέγει'),
  section: T('O verbo'),
  bibleRef: ['JHN.9.38', 'JHN.6.47', 'MAT.5.14', 'JHN.10.27', 'JHN.16.31'],
  body: C(`O verbo grego muda de final conforme a pessoa. O dicionário o apresenta na forma de «eu» do presente: {λέγω} (legō) «digo».

## Os finais

{λέγω}, {λέγεις}, {λέγει}, {λέγομεν}, {λέγετε}, {λέγουσι} (legō, legeis, legei, legomen, legete, legousi). Tire o {-ω} e ponha os finais: {πιστεύω} (pisteuō) «creio», {πιστεύομεν} «cremos». O final de «eles» pode ganhar um {ν}: {λέγουσιν}.

## O pronome é opcional

O final já diz a pessoa. {ἐγώ} (egō) «eu» e {σύ} (sy) «tu» aparecem para dar destaque.

## O que o presente diz

Ele mostra a ação em andamento, repetida ou geral. {ἀκούω} (akouō) pode ser «ouço» ou «estou ouvindo». O contexto escolhe.

## O verbo «ser»

É irregular: {εἰμί}, {εἶ}, {ἐστίν}, {ἐσμέν}, {ἐστέ}, {εἰσίν} (eimi, ei, estin, esmen, este, eisin). Cobre «ser» e «estar».

## Negar

Põe-se {οὐ} (ou) antes do verbo. Antes de vogal com espírito brando é {οὐκ}; com áspero, {οὐχ}: {οὐκ ἀκούω} «não ouço».`),
  vocab: [
    V('λέγω', 'λέγω', 'dizer'),
    V('πιστεύω', 'πιστεύω', 'crer'),
    V('ἀκούω', 'ἀκούω', 'ouvir'),
    V('ἔχω', 'ἔχω', 'ter'),
    V('γινώσκω', 'γινώσκω', 'conhecer'),
    V('γράφω', 'γράφω', 'escrever'),
    V('βλέπω', 'βλέπω', 'ver, olhar'),
    V('εἰμί', 'εἰμί', 'ser, estar'),
    V('οὐ', 'οὐ', 'não'),
    V('ἀμήν', 'ἀμήν', 'amém, em verdade'),
    V('σύ', 'σύ', 'tu'),
  ],
  rules: [
    { n: '1', text: T('Presente: {-ω}, {-εις}, {-ει}, {-ομεν}, {-ετε}, {-ουσι(ν)}.') },
    { n: '2', text: T('{οὐ} antes de consoante, {οὐκ} antes de espírito brando, {οὐχ} antes de áspero.') },
    { n: '3', text: T('Uma pergunta pode ter as mesmas palavras da afirmação; o sinal {;} a distingue.') },
  ],
  notes: [
    { label: T('Ouvir com genitivo'), text: T('{ἀκούω} pode levar no genitivo aquilo ou aquele que se ouve: {τῆς φωνῆς μου ἀκούουσιν} (tēs phōnēs mou akouousin), «ouvem a minha voz». Não se traduz esse «de».') },
  ],
  examples: [
    { text: 'πιστεύω, κύριε', translit: 'pisteuō, kyrie', gloss: T('Creio, Senhor.') },
    { text: 'Ὑμεῖς ἐστε τὸ φῶς τοῦ κόσμου', translit: 'hymeis este to phōs tou kosmou', gloss: T('Vós sois a luz do mundo.') },
    { text: 'ἄρτι πιστεύετε;', translit: 'arti pisteuete?', gloss: T('Agora credes?') },
    { text: 'ἀμὴν ἀμὴν λέγω ὑμῖν', translit: 'amēn amēn legō hymin', gloss: T('Em verdade, em verdade vos digo.') },
  ],
  tables: [
    { caption: T('O presente'), head: [T('Pessoa'), 'λέγω', 'πιστεύω', 'εἰμί'], rows: [[T('eu'), 'λέγω', 'πιστεύω', 'εἰμί'], [T('tu'), 'λέγεις', 'πιστεύεις', 'εἶ'], [T('ele, ela'), 'λέγει', 'πιστεύει', 'ἐστί(ν)'], [T('nós'), 'λέγομεν', 'πιστεύομεν', 'ἐσμέν'], [T('vós'), 'λέγετε', 'πιστεύετε', 'ἐστέ'], [T('eles, elas'), 'λέγουσι(ν)', 'πιστεύουσι(ν)', 'εἰσί(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ἀκούουσιν} quer dizer:'), options: [T('eles ouvem'), T('vós ouvis'), T('nós ouvimos')], answer: 0, explanation: T('{-ουσιν} é o final de «eles, elas».') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {λέγω} na forma de «nós», presente: «ἡμεῖς ___».'), answer: 'λέγομεν', hint: T('O final tem quatro letras e termina em {ν}.'), explanation: T('«Nós» no presente termina em {-ομεν}.') },
    { kind: 'choose', prompt: T('Qual está certo para «não tenho»? {ἔχω} começa com espírito brando.'), options: [T('οὐκ ἔχω'), T('οὐχ ἔχω'), T('οὐ ἔχω')], answer: 0, explanation: T('Antes de vogal com espírito brando, a negação é {οὐκ}.') },
    { kind: 'match', prompt: T('Ligue a forma de {εἰμί} à pessoa.'), pairs: [{ a: 'εἶ', b: T('tu') }, { a: 'ἐστίν', b: T('ele, ela') }, { a: 'ἐσμέν', b: T('nós') }, { a: 'ἐστέ', b: T('vós') }], answer: [0, 1, 2, 3], explanation: T('Em {ἐσμέν} e {ἐστέ} ainda se veem os finais {-μεν} e {-τε}.') },
  ],
};
