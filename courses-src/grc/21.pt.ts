import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Perfeito médio-passivo e futuro passivo'),
  subtitle: T('λέλυται, κέκριται; δοθήσεται'),
  section: T('O verbo'),
  bibleRef: ['MAT.7.7', 'MAT.5.7', 'JHN.3.18', '1CO.15.4'],
  body: C(`Faltam duas peças do quadro das vozes.

## O perfeito médio-passivo

Tem redobro, mas não tem {κ}, e os finais se juntam direto ao radical: {λέλυμαι}, {λέλυσαι}, {λέλυται}, {λελύμεθα}, {λέλυσθε}, {λέλυνται}. {κέκριται} é «está julgado», de {κρίνω}.

Se o radical termina em consoante, ela se adapta ao final: {γράφω} tem {γέγραμμαι}, mas {γέγραπται} «está escrito».

## O futuro passivo

Junta o {-θη-} do aoristo passivo, o {σ} do futuro e os finais médios: {λυθήσομαι}, {λυθήσῃ}, {λυθήσεται}. Não há aumento: {ἐλύθην} «fui solto», {λυθήσομαι} «serei solto».

{δίδωμι} dá {δοθήσεται} «será dado»; {σώζω} dá {σωθήσεται} «será salvo»; {ἐλεέω} «ter misericórdia» dá {ἐλεηθήσονται} «receberão misericórdia».

## Médio ou passivo?

No presente, no imperfeito e no perfeito, as duas vozes têm a mesma forma. {λύεται} pode ser «é solto» ou «solta para si». O contexto decide. No aoristo e no futuro elas se separam.`),
  vocab: [
    V('ἐλεέω', 'ἐλεέω', 'ter misericórdia'),
    V('κρούω', 'κρούω', 'bater à porta'),
    V('ἀνοίγω', 'ἀνοίγω', 'abrir'),
    V('ἤδη', 'ἤδη', 'já'),
    V('τρίτος', 'τρίτος', 'terceiro'),
    V('δοθήσεται', 'δίδωμι', 'será dado'),
    V('κέκριται', 'κρίνω', 'está julgado'),
    V('ἐγήγερται', 'ἐγείρω', 'está ressuscitado'),
    V('σωθήσεται', 'σώζω', 'será salvo'),
  ],
  rules: [
    { n: '1', text: T('Perfeito médio-passivo: redobro + radical + {-μαι}, {-σαι}, {-ται}.') },
    { n: '2', text: T('Futuro passivo: radical + {-θησ-} + {-ομαι}, sem aumento.') },
    { n: '3', text: T('Médio e passivo só têm formas separadas no aoristo e no futuro.') },
  ],
  notes: [
    { label: T('Passiva sem agente'), text: T('Em Mateus 7:7, {δοθήσεται ὑμῖν} não diz quem dará. Muitos leitores entendem que é Deus, e o versículo 11 fala do Pai que dá. A gramática só mostra que a ação é recebida.') },
  ],
  examples: [
    { text: 'Αἰτεῖτε, καὶ δοθήσεται ὑμῖν', translit: 'aiteite, kai dothēsetai hymin', gloss: T('Pedi, e vos será dado.') },
    { text: 'αὐτοὶ ἐλεηθήσονται', translit: 'autoi eleēthēsontai', gloss: T('Eles receberão misericórdia.') },
    { text: 'ὁ μὴ πιστεύων ἤδη κέκριται', translit: 'ho mē pisteuōn ēdē kekritai', gloss: T('Quem não crê já está julgado.') },
    { text: 'ἐγήγερται τῇ ἡμέρᾳ τῇ τρίτῃ', translit: 'egēgertai tē hēmera tē tritē', gloss: T('Ressuscitou no terceiro dia.') },
  ],
  tables: [
    { caption: T('Duas formas passivas de λύω'), head: [T('Pessoa'), T('Perfeito médio-passivo'), T('Futuro passivo')], rows: [[T('eu'), 'λέλυμαι', 'λυθήσομαι'], [T('tu'), 'λέλυσαι', 'λυθήσῃ'], [T('ele, ela'), 'λέλυται', 'λυθήσεται'], [T('nós'), 'λελύμεθα', 'λυθησόμεθα'], [T('vós'), 'λέλυσθε', 'λυθήσεσθε'], [T('eles, elas'), 'λέλυνται', 'λυθήσονται']] },
  ],
  exercise: { kind: 'choose', prompt: T('{σωθήσεται} quer dizer:'), options: [T('será salvo'), T('foi salvo'), T('salvará')], answer: 0, explanation: T('{-θησ-} é o sinal do futuro passivo. «Foi salvo» é {ἐσώθη}, e «salvará» é {σώσει}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {λύω} no perfeito médio-passivo, «ele»: ___'), answer: 'λέλυται', hint: T('Redobro, radical e um final com {τ}, sem {κ}.'), explanation: T('{λε} + {λυ} + {ται}: «está solto».') },
    { kind: 'choose', prompt: T('Qual forma pode ser média ou passiva?'), options: [T('λύεται'), T('λυθήσεται'), T('λύσεται')], answer: 0, explanation: T('No presente as duas vozes são iguais. {λύσεται} é futuro médio e {λυθήσεται} é futuro passivo.') },
    { kind: 'match', prompt: T('Ligue a forma à descrição.'), pairs: [{ a: 'ἐλύθη', b: T('aoristo passivo') }, { a: 'λυθήσεται', b: T('futuro passivo') }, { a: 'λέλυται', b: T('perfeito médio-passivo') }, { a: 'λέλυκεν', b: T('perfeito ativo') }], answer: [0, 1, 2, 3], explanation: T('O aumento marca o aoristo, {-θησ-} o futuro passivo, o redobro os dois perfeitos, e o {κ} o ativo.') },
  ],
};
