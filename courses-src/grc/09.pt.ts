import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('O subjuntivo e o optativo'),
  subtitle: T('ἵνα πιστεύητε; μὴ γένοιτο'),
  section: T('O verbo'),
  bibleRef: ['JHN 20:31', 'JHN 3:17', '1JN 4:7', 'ROM 6:2', 'LUK 1:38', 'JHN 8:12'],
  body: C(`O subjuntivo fala do que se quer, se espera ou pode acontecer, como em «para que creiais».

## A forma

A vogal do final fica longa: {λύομεν} «soltamos», {λύωμεν} (lyōmen) «soltemos»; {λύετε}, {λύητε} (lyēte). No aoristo há {σ}, mas não há aumento: {λύσω}, {λύσῃς}, {λύσῃ} (lysō, lysēs, lysē).

## Presente ou aoristo

Aqui a diferença não é de tempo. O presente vê a ação em andamento; o aoristo a vê como um todo.

## Depois de {ἵνα}

{ἵνα} (hina) «para que» pede em geral subjuntivo: {ἵνα πιστεύητε} (hina pisteuēte) «para que creiais».

## Vamos!

Na forma de «nós», ele convida: {ἀγαπῶμεν ἀλλήλους} (agapōmen allēlous) «amemos uns aos outros».

## A negação

Com o subjuntivo é {μή} (mē), não {οὐ}.

## O optativo

Exprime desejo e é raro no Novo Testamento. A forma mais comum é {γένοιτο} (genoito) «aconteça», de {γίνομαι} (ginomai). Paulo a usa para rejeitar uma ideia: {μὴ γένοιτο} (mē genoito) «de modo nenhum!».`),
  vocab: [
    V('ἵνα', 'ἵνα', 'para que'),
    V('μή', 'μή', 'não'),
    V('ἐάν', 'ἐάν', 'se'),
    V('ἀλλήλων', 'ἀλλήλων', 'uns aos outros'),
    V('γίνομαι', 'γίνομαι', 'tornar-se, acontecer'),
    V('κρίνω', 'κρίνω', 'julgar'),
    V('σώζω', 'σώζω', 'salvar'),
    V('ῥῆμα', 'ῥῆμα', 'palavra, dito'),
    V('κατά', 'κατά', 'segundo, conforme'),
  ],
  rules: [
    { n: '1', text: T('Subjuntivo: vogal longa no final, {ω} ou {η}.') },
    { n: '2', text: T('O subjuntivo aoristo não tem aumento.') },
    { n: '3', text: T('O indicativo se nega em geral com {οὐ}; o subjuntivo, com {μή}.') },
  ],
  notes: [
    { label: T('A negação forte'), text: T('{οὐ μή} (ou mē) com subjuntivo aoristo nega com força o que virá: {οὐ μὴ περιπατήσῃ ἐν τῇ σκοτίᾳ} (ou mē peripatēsē en tē skotia), João 8:12, «de modo nenhum andará na escuridão».') },
  ],
  examples: [
    { text: 'ταῦτα δὲ γέγραπται ἵνα πιστεύητε', translit: 'tauta de gegraptai hina pisteuēte', gloss: T('Mas estas coisas estão escritas para que creiais.') },
    { text: 'ἵνα σωθῇ ὁ κόσμος δι’ αὐτοῦ', translit: 'hina sōthē ho kosmos di’ autou', gloss: T('para que o mundo seja salvo por ele') },
    { text: 'Ἀγαπητοί, ἀγαπῶμεν ἀλλήλους', translit: 'agapētoi, agapōmen allēlous', gloss: T('Amados, amemos uns aos outros.') },
    { text: 'γένοιτό μοι κατὰ τὸ ῥῆμά σου', translit: 'genoito moi kata to rhēma sou', gloss: T('Aconteça comigo segundo a tua palavra.') },
  ],
  tables: [
    { caption: T('O subjuntivo'), head: [T('Pessoa'), T('Presente'), T('Aoristo'), 'εἰμί'], rows: [[T('eu'), 'λύω', 'λύσω', 'ὦ'], [T('tu'), 'λύῃς', 'λύσῃς', 'ᾖς'], [T('ele, ela'), 'λύῃ', 'λύσῃ', 'ᾖ'], [T('nós'), 'λύωμεν', 'λύσωμεν', 'ὦμεν'], [T('vós'), 'λύητε', 'λύσητε', 'ἦτε'], [T('eles, elas'), 'λύωσι(ν)', 'λύσωσι(ν)', 'ὦσι(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {ἵνα πιστεύητε}, o que mostra que é subjuntivo?'), options: [T('a vogal longa {η}'), T('um aumento'), T('um {σ}')], answer: 0, explanation: T('O indicativo é {πιστεύετε}, com {ε}; o subjuntivo tem {η}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {λύω} no subjuntivo presente, «nós»: «ἵνα ___» («para que soltemos»).'), answer: 'λύωμεν', hint: T('Alongue a vogal de {λύομεν}.'), explanation: T('O {ο} do indicativo vira {ω} no subjuntivo.') },
    { kind: 'choose', prompt: T('{μὴ γένοιτο} em Romanos 6:2 serve para:'), options: [T('rejeitar uma ideia'), T('dar uma ordem a alguém'), T('contar um fato passado')], answer: 0, explanation: T('É optativo, o modo do desejo: «que isso não aconteça!».') },
    { kind: 'match', prompt: T('Ligue o indicativo ao subjuntivo da mesma pessoa.'), pairs: [{ a: 'λύεις', b: 'λύῃς' }, { a: 'λύει', b: 'λύῃ' }, { a: 'λύετε', b: 'λύητε' }, { a: 'λύουσιν', b: 'λύωσιν' }], answer: [0, 1, 2, 3], explanation: T('{ει} vira {ῃ}, {ε} vira {η} e {ου} vira {ω}.') },
  ],
};
