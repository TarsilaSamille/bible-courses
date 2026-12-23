import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('O passado: imperfeito e aoristo'),
  subtitle: T('ἔλυον, ἔλυσα'),
  section: T('O verbo'),
  bibleRef: ['JHN.3.16', 'MRK.2.13', 'LUK.17.27', 'ROM.4.3'],
  body: C(`O grego tem dois passados muito usados. Os dois levam um sinal na frente, o aumento.

## O aumento

Antes de consoante, é um {ε-}: {λύω} (lyō) «solto», {ἔλυον} (elyon) «soltava». Se o verbo começa por vogal, ela se alonga: {ἀκούω}, {ἤκουον} (ēkouon) «ouvia».

## O imperfeito

Usa o radical do presente: {ἔλυον}, {ἔλυες}, {ἔλυεν}. Mostra a ação em curso ou repetida no passado: {ἐδίδασκεν} (edidasken) «ensinava».

## O aoristo

Põe um {σ} e finais com {α}: {ἔλυσα}, {ἔλυσας}, {ἔλυσεν}. Apresenta a ação como um todo, sem olhar por dentro: {ἐπίστευσεν} (episteusen) «creu». Ele não diz se ela foi rápida ou demorada, única ou repetida.

## O {σ} e as consoantes

{π}, {β}, {φ} + {σ} dão {ψ}: {γράφω}, {ἔγραψα} (egrapsa). {κ}, {γ}, {χ} + {σ} dão {ξ}: {διώκω}, {ἐδίωξα} (ediōxa). {τ}, {δ}, {θ} e muitas vezes {ζ} caem: {βαπτίζω}, {ἐβάπτισα} (ebaptisa).

## Os contratos

A vogal se alonga antes do {σ}: {ἀγαπάω}, {ἠγάπησα} (ēgapēsa); {ποιέω}, {ἐποίησα} (epoiēsa).`),
  vocab: [
    V('λύω', 'λύω', 'soltar, desatar'),
    V('διδάσκω', 'διδάσκω', 'ensinar'),
    V('διώκω', 'διώκω', 'perseguir'),
    V('βαπτίζω', 'βαπτίζω', 'batizar'),
    V('ἐσθίω', 'ἐσθίω', 'comer'),
    V('πίνω', 'πίνω', 'beber'),
    V('κηρύσσω', 'κηρύσσω', 'proclamar'),
    V('ὄχλος', 'ὄχλος', 'multidão'),
    V('γάρ', 'γάρ', 'pois'),
    V('δέ', 'δέ', 'mas, e'),
  ],
  rules: [
    { n: '1', text: T('Imperfeito: aumento + radical do presente. Ação em curso ou repetida.') },
    { n: '2', text: T('Aoristo: aumento + {σ} + finais com {α}. Ação vista como um todo.') },
    { n: '3', text: T('Verbo que começa por {α} ou {ε} tem aumento em {η}, na maioria dos casos: {ἀγαπάω}, {ἠγάπησα}.') },
  ],
  notes: [
    { label: T('{Ἔλυον} tem dois sujeitos'), text: T('No imperfeito, «eu» e «eles» têm a mesma forma: {ἔλυον}. No aoristo eles se separam: {ἔλυσα} «eu soltei», {ἔλυσαν} «eles soltaram».') },
  ],
  examples: [
    { text: 'ἠγάπησεν ὁ θεὸς τὸν κόσμον', translit: 'ēgapēsen ho theos ton kosmon', gloss: T('Deus amou o mundo.') },
    { text: 'καὶ ἐδίδασκεν αὐτούς', translit: 'kai edidasken autous', gloss: T('E ele os ensinava.') },
    { text: 'ἤσθιον, ἔπινον', translit: 'ēsthion, epinon', gloss: T('Comiam, bebiam.') },
    { text: 'ἐπίστευσεν δὲ Ἀβραὰμ τῷ θεῷ', translit: 'episteusen de Abraam tō theō', gloss: T('E Abraão creu em Deus.') },
  ],
  tables: [
    { caption: T('λύω no passado'), head: [T('Pessoa'), T('Imperfeito'), T('Aoristo')], rows: [[T('eu'), 'ἔλυον', 'ἔλυσα'], [T('tu'), 'ἔλυες', 'ἔλυσας'], [T('ele, ela'), 'ἔλυε(ν)', 'ἔλυσε(ν)'], [T('nós'), 'ἐλύομεν', 'ἐλύσαμεν'], [T('vós'), 'ἐλύετε', 'ἐλύσατε'], [T('eles, elas'), 'ἔλυον', 'ἔλυσαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('O que diz o aoristo sobre a ação?'), options: [T('Que ela foi rápida.'), T('Que ela ainda não acabou.'), T('Ele a apresenta como um todo.')], answer: 2, explanation: T('A duração e a repetição vêm do contexto; o aoristo não as informa.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {βαπτίζω} no aoristo, «eu»: ___'), answer: 'ἐβάπτισα', hint: T('Aumento na frente; o {ζ} cai diante do {σ}.'), explanation: T('Aumento {ἐ-}, queda do {ζ} e final {-σα}: «batizei».') },
    { kind: 'choose', prompt: T('{ἐλύομεν} é:'), options: [T('aoristo, «nós»'), T('presente, «nós»'), T('imperfeito, «nós»')], answer: 2, explanation: T('Tem aumento, então não é presente; não tem {σα}, então não é aoristo.') },
    { kind: 'match', prompt: T('Ligue o presente ao aoristo.'), pairs: [{ a: 'γράφω', b: 'ἔγραψα' }, { a: 'ἀκούω', b: 'ἤκουσα' }, { a: 'διώκω', b: 'ἐδίωξα' }, { a: 'ποιέω', b: 'ἐποίησα' }], answer: [0, 1, 2, 3], explanation: T('{φσ} dá {ψ}, {κσ} dá {ξ}, e a vogal do contrato se alonga.') },
  ],
};
