import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('El subjuntivo y el optativo'),
  subtitle: T('ἵνα πιστεύητε; μὴ γένοιτο'),
  section: T('El verbo'),
  bibleRef: ['JHN.20.31', 'JHN.3.17', '1JN.4.7', 'ROM.6.2', 'LUK.1.38', 'JHN.8.12'],
  body: C(`El subjuntivo habla de lo que se quiere, se espera o puede pasar, como en «para que creáis».

## La forma

La vocal del final es larga: {λύομεν} «soltamos», {λύωμεν} (lyōmen) «soltemos»; {λύετε}, {λύητε} (lyēte). En el aoristo hay {σ}, pero no hay aumento: {λύσω}, {λύσῃς}, {λύσῃ} (lysō, lysēs, lysē).

## Presente o aoristo

Aquí la diferencia no es de tiempo. El presente ve la acción en curso; el aoristo la ve como un todo.

## Después de {ἵνα}

{ἵνα} (hina) «para que» pide por lo general subjuntivo: {ἵνα πιστεύητε} (hina pisteuēte) «para que creáis».

## ¡Vamos!

En la forma de «nosotros» invita: {ἀγαπῶμεν ἀλλήλους} (agapōmen allēlous) «amémonos unos a otros».

## La negación

Con el subjuntivo es {μή} (mē), no {οὐ}.

## El optativo

Expresa deseo y es raro en el Nuevo Testamento. La forma más común es {γένοιτο} (genoito) «suceda», de {γίνομαι} (ginomai). Pablo la usa para rechazar una idea: {μὴ γένοιτο} (mē genoito) «¡de ningún modo!».`),
  vocab: [
    V('ἵνα', 'ἵνα', 'para que'),
    V('μή', 'μή', 'no'),
    V('ἐάν', 'ἐάν', 'si'),
    V('ἀλλήλων', 'ἀλλήλων', 'unos a otros'),
    V('γίνομαι', 'γίνομαι', 'llegar a ser, suceder'),
    V('κρίνω', 'κρίνω', 'juzgar'),
    V('σώζω', 'σώζω', 'salvar'),
    V('ῥῆμα', 'ῥῆμα', 'palabra, dicho'),
    V('κατά', 'κατά', 'según, conforme a'),
  ],
  rules: [
    { n: '1', text: T('Subjuntivo: vocal larga en el final, {ω} o {η}.') },
    { n: '2', text: T('El subjuntivo aoristo no tiene aumento.') },
    { n: '3', text: T('El indicativo se niega por lo general con {οὐ}; el subjuntivo, con {μή}.') },
  ],
  notes: [
    { label: T('La negación fuerte'), text: T('{οὐ μή} (ou mē) con subjuntivo aoristo niega con fuerza lo que vendrá: {οὐ μὴ περιπατήσῃ ἐν τῇ σκοτίᾳ} (ou mē peripatēsē en tē skotia), Juan 8:12, «de ningún modo andará en la oscuridad».') },
  ],
  examples: [
    { text: 'ταῦτα δὲ γέγραπται ἵνα πιστεύητε', translit: 'tauta de gegraptai hina pisteuēte', gloss: T('Pero estas cosas están escritas para que creáis.') },
    { text: 'ἵνα σωθῇ ὁ κόσμος δι’ αὐτοῦ', translit: 'hina sōthē ho kosmos di’ autou', gloss: T('para que el mundo sea salvado por él') },
    { text: 'Ἀγαπητοί, ἀγαπῶμεν ἀλλήλους', translit: 'agapētoi, agapōmen allēlous', gloss: T('Amados, amémonos unos a otros.') },
    { text: 'γένοιτό μοι κατὰ τὸ ῥῆμά σου', translit: 'genoito moi kata to rhēma sou', gloss: T('Suceda conmigo según tu palabra.') },
  ],
  tables: [
    { caption: T('El subjuntivo'), head: [T('Persona'), T('Presente'), T('Aoristo'), 'εἰμί'], rows: [[T('yo'), 'λύω', 'λύσω', 'ὦ'], [T('tú'), 'λύῃς', 'λύσῃς', 'ᾖς'], [T('él, ella'), 'λύῃ', 'λύσῃ', 'ᾖ'], [T('nosotros'), 'λύωμεν', 'λύσωμεν', 'ὦμεν'], [T('vosotros'), 'λύητε', 'λύσητε', 'ἦτε'], [T('ellos, ellas'), 'λύωσι(ν)', 'λύσωσι(ν)', 'ὦσι(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {ἵνα πιστεύητε}, ¿qué muestra que es subjuntivo?'), options: [T('la vocal larga {η}'), T('un aumento'), T('una {σ}')], answer: 0, explanation: T('El indicativo es {πιστεύετε}, con {ε}; el subjuntivo tiene {η}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {λύω} en subjuntivo presente, «nosotros»: «ἵνα ___» («para que soltemos»).'), answer: 'λύωμεν', hint: T('Alarga la vocal de {λύομεν}.'), explanation: T('La {ο} del indicativo pasa a {ω} en el subjuntivo.') },
    { kind: 'choose', prompt: T('{μὴ γένοιτο} en Romanos 6:2 sirve para:'), options: [T('rechazar una idea'), T('dar una orden a alguien'), T('contar un hecho pasado')], answer: 0, explanation: T('Es optativo, el modo del deseo: «¡que no suceda!».') },
    { kind: 'match', prompt: T('Une el indicativo con el subjuntivo de la misma persona.'), pairs: [{ a: 'λύεις', b: 'λύῃς' }, { a: 'λύει', b: 'λύῃ' }, { a: 'λύετε', b: 'λύητε' }, { a: 'λύουσιν', b: 'λύωσιν' }], answer: [0, 1, 2, 3], explanation: T('{ει} pasa a {ῃ}, {ε} pasa a {η} y {ου} pasa a {ω}.') },
  ],
};
