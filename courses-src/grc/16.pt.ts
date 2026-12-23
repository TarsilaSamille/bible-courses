import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('O perfeito'),
  subtitle: T('πεπίστευκα, γέγραπται, τετέλεσται'),
  section: T('O verbo'),
  bibleRef: ['JHN.11.27', 'JHN.19.30', '2TI.4.7', 'JHN.20.18', 'MAT.4.4'],
  body: C(`O perfeito olha para um estado presente que resulta de algo anterior.

## A forma

A primeira consoante se repete com {ε}, e no ativo entra um {κ}: {λύω}, {λέλυκα}; {πιστεύω}, {πεπίστευκα} «cri e creio». Essa repetição se chama redobro. As consoantes {φ}, {θ}, {χ} se repetem como {π}, {τ}, {κ}: {φανερόω}, {πεφανέρωκα}. Verbo que começa por vogal a alonga.

## O sentido

{γέγραπται} é «está escrito»: foi escrito, e o texto está aí. {τετέλεσται} é «está consumado». A tradução varia: «tenho crido», «creio», «está escrito». Escolha pelo contexto.

## Perfeito e aoristo

O aoristo {ἔγραψα} conta o fato: «escrevi». O perfeito {γέγραφα} põe a atenção no resultado.

## Perfeitos sem {κ}

Alguns não têm {κ}: {γέγονα} de {γίνομαι}, {ἀκήκοα} «tenho ouvido» de {ἀκούω}. {ἑώρακα} «tenho visto» vem de {ὁράω}.`),
  vocab: [
    V('τελέω', 'τελέω', 'terminar, cumprir'),
    V('ὁράω', 'ὁράω', 'ver'),
    V('τηρέω', 'τηρέω', 'guardar'),
    V('φανερόω', 'φανερόω', 'manifestar'),
    V('δρόμος', 'δρόμος', 'corrida'),
    V('Χριστός', 'Χριστός', 'Cristo, ungido'),
    V('γέγραπται', 'γράφω', 'está escrito'),
    V('γέγονα', 'γίνομαι', 'tornei-me'),
    V('ἀκήκοα', 'ἀκούω', 'tenho ouvido'),
  ],
  rules: [
    { n: '1', text: T('Perfeito ativo: redobro com {ε} + radical + {-κα}.') },
    { n: '2', text: T('Aoristo conta o fato; perfeito mostra o estado que resulta dele.') },
    { n: '3', text: T('{φ}, {θ}, {χ} se redobram como {π}, {τ}, {κ}.') },
  ],
  notes: [
    { label: T('Aumento ou redobro'), text: T('Verbo cujo radical começa por duas consoantes muitas vezes tem só {ε-} no perfeito: {ἔγνωκα} «conheço, tenho conhecido», de {γινώσκω}. O {κ} é a pista. Mas {ἔδωκα} e {ἔθηκα} também têm {κ} e são aoristos; os perfeitos são {δέδωκα} e {τέθεικα}.') },
  ],
  examples: [
    { text: 'ἐγὼ πεπίστευκα ὅτι σὺ εἶ ὁ Χριστός', translit: 'egō pepisteuka hoti sy ei ho Christos', gloss: T('Eu creio que tu és o Cristo.') },
    { text: 'εἶπεν· τετέλεσται', translit: 'eipen: tetelestai', gloss: T('Ele disse: «Está consumado».') },
    { text: 'τὸν δρόμον τετέλεκα, τὴν πίστιν τετήρηκα', translit: 'ton dromon teteleka, tēn pistin tetērēka', gloss: T('Terminei a corrida, guardei a fé.') },
    { text: 'ἑώρακα τὸν κύριον', translit: 'heōraka ton kyrion', gloss: T('Vi o Senhor.') },
  ],
  tables: [
    { caption: T('O perfeito ativo'), head: [T('Pessoa'), 'λύω', 'πιστεύω'], rows: [[T('eu'), 'λέλυκα', 'πεπίστευκα'], [T('tu'), 'λέλυκας', 'πεπίστευκας'], [T('ele, ela'), 'λέλυκε(ν)', 'πεπίστευκε(ν)'], [T('nós'), 'λελύκαμεν', 'πεπιστεύκαμεν'], [T('vós'), 'λελύκατε', 'πεπιστεύκατε'], [T('eles, elas'), 'λελύκασι(ν)', 'πεπιστεύκασι(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{γέγραπται} põe a atenção em quê?'), options: [T('no ato de escrever em andamento'), T('no estado presente: está escrito'), T('num texto que será escrito')], answer: 1, explanation: T('O redobro {γε-} marca o perfeito, que olha para o resultado que permanece.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {λύω} no perfeito ativo, «eu»: ___'), answer: 'λέλυκα', hint: T('Redobre o {λ} com {ε} e acrescente o final com {κ}.'), explanation: T('{λε} + {λυ} + {κα}: «tenho soltado, soltei».') },
    { kind: 'choose', prompt: T('Qual destas formas é perfeito?'), options: [T('ἔδωκα'), T('δέδωκα'), T('δίδωμι')], answer: 1, explanation: T('{δέδωκα} tem redobro com {ε}. {ἔδωκα} tem aumento e é aoristo; {δίδωμι} é presente, com {ι}.') },
    { kind: 'match', prompt: T('Ligue o perfeito ao verbo do dicionário.'), pairs: [{ a: 'ἑώρακα', b: 'ὁράω' }, { a: 'ἀκήκοα', b: 'ἀκούω' }, { a: 'γέγονα', b: 'γίνομαι' }, { a: 'ἔγνωκα', b: 'γινώσκω' }], answer: [0, 1, 2, 3], explanation: T('São perfeitos frequentes que não seguem o modelo de {λέλυκα}; aprenda-os inteiros.') },
  ],
};
