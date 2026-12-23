import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Os seis casos'),
  subtitle: T('кто? кого? кому? кем? о ком?'),
  section: T('Os casos'),
  bibleRef: ['JHN.14.2', 'MAT.4.4', 'MAT.4.10'],
  body: C(`Em português, a ordem das palavras e as preposições mostram quem faz o quê. Em russo, o final do nome mostra isso. Essas formas se chamam casos, e há seis. Às vezes dois casos têm o mesmo final.

## O que cada um diz

O nominativo é o sujeito: {закон свят} (zakon svyat) «a lei é santa». É a forma do dicionário.

O genitivo é «de»: {слово отца} (slovo ottsa) «a palavra do pai».

O dativo é «a, para» alguém: {слово отцу} (slovo ottsu) «uma palavra ao pai».

O acusativo é o objeto direto, aquilo que recebe a ação: {я знаю правду} (ya znayu pravdu) «conheço a verdade».

O instrumental é «com, por meio de»: {словом} (slovom) «com a palavra».

O prepositivo só aparece depois de preposição, como {в} (v) «em» e {о} (o) «sobre»: {в слове} (v slove) «na palavra».

## As perguntas

Os russos lembram os casos por perguntas. {Кто? Что?} (Kto? Chto?) pede o nominativo; {кого? чего?} (kogo? chego?) o genitivo; {кому? чему?} (komu? chemu?) o dativo; {кого? что?} (kogo? chto?) o acusativo; {кем? чем?} (kem? chem?) o instrumental; {о ком? о чём?} (o kom? o chyom?) o prepositivo.`),
  vocab: [
    V('кто', 'кто', 'quem'),
    V('правда', 'правда', 'verdade, justiça'),
    V('знать', 'знать', 'saber, conhecer'),
    V('в', 'в', 'em'),
    V('о', 'о', 'sobre, a respeito de'),
    V('обитель', 'обитель', 'morada'),
    V('много', 'много', 'muito, muitos'),
    V('один', 'один', 'um; só'),
    V('жить', 'жить', 'viver'),
    V('Господь', 'Господь', 'Senhor'),
  ],
  rules: [
    { n: '1', text: T('O final do nome mostra a função na frase.') },
    { n: '2', text: T('O prepositivo aparece só depois de preposição.') },
    { n: '3', text: T('Feminino em {-а}: o acusativo é {-у}, o instrumental é {-ой}.') },
  ],
  notes: [
    { label: T('O instrumental feminino antigo'), text: T('A Bíblia Sinodal usa também a forma mais longa {-ою}: {водою} (vodoyu) em vez de {водой} (vodoy) «com água». O sentido é o mesmo.') },
  ],
  examples: [
    { text: 'В доме Отца Моего обителей много', translit: 'V dome Ottsa Moyego obiteley mnogo', gloss: T('Na casa de meu Pai há muitas moradas.') },
    { text: 'не хлебом одним будет жить человек', translit: 'ne khlebom odnim budet zhit’ chelovek', gloss: T('Não só de pão viverá o homem.') },
    { text: 'Господу Богу твоему поклоняйся', translit: 'Gospodu Bogu tvoyemu poklonyaysya', gloss: T('Adora o Senhor teu Deus.') },
  ],
  tables: [
    { caption: T('Os seis casos no singular'), head: [T('Caso'), T('Masculino'), T('Feminino'), T('Neutro')], rows: [[T('nominativo'), 'закон', 'вода', 'слово'], [T('genitivo'), 'закона', 'воды', 'слова'], [T('dativo'), 'закону', 'воде', 'слову'], [T('acusativo'), 'закон', 'воду', 'слово'], ['instrumental', 'законом', 'водой', 'словом'], [T('prepositivo'), 'законе', 'воде', 'слове']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {дом отца} «a casa do pai», {отца} está no:'), options: [T('dativo'), T('instrumental'), T('genitivo')], answer: 2, explanation: T('O genitivo diz de quem é a coisa: «do pai».') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {слово} no prepositivo: «в ___» («na palavra»).'), answer: 'слове', hint: T('Troque só a última vogal.'), explanation: T('No prepositivo, {закон}, {вода} e {слово} terminam em {-е}.') },
    { kind: 'choose', prompt: T('Complete com o objeto direto: «Я знаю ___» («conheço a verdade»).'), options: [T('правда'), T('правдой'), T('правду')], answer: 2, explanation: T('O objeto direto vai no acusativo, e o feminino em {-а} passa a {-у}.') },
    { kind: 'match', prompt: T('Ligue o caso à pergunta.'), pairs: [{ a: T('genitivo'), b: 'чего?' }, { a: T('dativo'), b: 'чему?' }, { a: 'instrumental', b: 'чем?' }, { a: T('prepositivo'), b: 'о чём?' }], answer: [0, 1, 2, 3], explanation: T('São as perguntas de {что} «o quê» em quatro casos.') },
  ],
};
