import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Quatro palavras parecidas: أَنْ، أَنَّ، إِنَّ، إِنْ'),
  subtitle: T('أَنْ، أَنَّ، إِنَّ، إِنْ'),
  section: T('As palavras pequenas'),
  bibleRef: ['PSA.46.10', 'JHN.20.17', 'JHN.20.31', 'MAT.24.35'],
  body: C(`Estas quatro palavras têm as mesmas letras, {ان}. A hamza, as vogais e a shadda as separam, e cada uma pede algo diferente.

## {أَنْ}: que, antes de verbo

{أَنْ} (an) vem antes de um verbo no subjuntivo: {أُرِيدُ أَنْ أَكْتُبَ} (urīdu an aktuba) «quero escrever», ao pé da letra «quero que eu escreva».

## {أَنَّ}: que, antes de nome

{أَنَّ} (anna) vem antes de um nome ou pronome, depois de «saber, ver, ouvir»: {عَلِمْتُ أَنَّ الرَّبَّ مَعَكَ} (ʿalimtu anna r-rabba maʿaka) «eu soube que o Senhor está contigo». Dela se faz {لِأَنَّ} (li-anna) «porque»; {لكِنَّ} (lākinna) «mas» se comporta do mesmo modo.

## {إِنَّ}: no começo e depois de «dizer»

{إِنَّ} (inna) abre a frase e lhe dá firmeza: {إِنَّ اللهَ مَحَبَّةٌ} (inna llāha maḥabbatun). Muitas vezes nem se traduz. Depois de {قَالَ} (qāla) também se usa: {قَالَ إِنَّهُ مَلِكٌ} (qāla innahu malikun) «disse que era rei».

## O que elas fazem ao nome

{أَنَّ}, {إِنَّ}, {لِأَنَّ} e {لكِنَّ} põem o sujeito no acusativo. O que se diz dele continua no nominativo: {اللهُ مَحَبَّةٌ} (Allāhu maḥabbatun) vira {إِنَّ اللهَ مَحَبَّةٌ}. O sujeito pode ser um pronome colado: {أَنَّهُ} (annahu), {إِنِّي} (innī), {لِأَنَّكَ} (li-annaka).

## {إِنْ}: se

{إِنْ} (in) abre uma condição, tema da lição depois da próxima.`),
  vocab: [
    V('أَنْ', 'أن', '(an) que (antes de verbo)'),
    V('أَنَّ', 'أن', '(anna) que (antes de nome)'),
    V('إِنَّ', 'إن', '(inna) de fato; que'),
    V('إِنْ', 'إن', '(in) se'),
    V('لِأَنَّ', 'لأن', '(li-anna) porque'),
    V('لكِنْ', 'لكن', '(lākin) mas'),
    V('أَرَادَ', 'أراد', '(arāda) quis'),
    V('صَعِدَ', 'صعد', '(ṣaʿida) subiu'),
    V('زَالَ', 'زال', '(zāla) passou, acabou'),
    V('عَلِمَ', 'علم', '(ʿalima) soube'),
  ],
  rules: [
    { n: '1', text: T('{أَنْ} + verbo em a. {أَنَّ} + nome em a.') },
    { n: '2', text: T('Depois de {قَالَ}, «que» é {إِنَّ}.') },
    { n: '3', text: T('Com {إِنَّ}, {أَنَّ}, {لِأَنَّ}, {لكِنَّ}: sujeito no acusativo, o resto no nominativo.') },
  ],
  notes: [
    { label: T('«Mas» leve e «mas» pesado'), text: T('{لكِنْ} (lākin), sem shadda, não muda o caso e pode vir antes de um verbo. {لكِنَّ}, com shadda, pede um nome ou pronome no acusativo, como em Mateus 24:35.') },
  ],
  examples: [
    { text: 'وَاعْلَمُوا أَنِّي أَنَا اللهُ', translit: 'wa-ʿlamū annī anā llāhu', gloss: T('E sabei que eu sou Deus.') },
    { text: 'إِنِّي أَصْعَدُ إِلَى أَبِي', translit: 'innī aṣʿadu ilā abī', gloss: T('Eu subo para meu Pai.') },
    { text: 'لِتُؤْمِنُوا أَنَّ يَسُوعَ هُوَ الْمَسِيحُ', translit: 'li-tuʾminū anna yasūʿa huwa l-masīḥu', gloss: T('Para que creiais que Jesus é o Messias.') },
    { text: 'وَلكِنَّ كَلَامِي لَا يَزُولُ', translit: 'wa-lākinna kalāmī lā yazūlu', gloss: T('Mas a minha palavra não passa.') },
  ],
  tables: [
    { caption: T('As quatro lado a lado'), head: [T('Palavra'), T('Sentido'), T('O que vem depois')], rows: [['أَنْ (an)', T('que'), T('verbo em a')], ['أَنَّ (anna)', T('que'), T('nome no acusativo')], ['إِنَّ (inna)', T('de fato; que, depois de «dizer»'), T('nome no acusativo')], ['إِنْ (in)', T('se'), T('verbo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual palavra completa «عَلِمْتُ ___ الرَّبَّ مَعَكَ» («eu soube que o Senhor está contigo»)?'), options: [T('أَنْ'), T('إِنْ'), T('أَنَّ')], answer: 2, explanation: T('Depois vem um nome no acusativo, {الرَّبَّ}. {أَنْ} pede verbo, e {إِنْ} é «se».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «porque», numa palavra só: «___ اللهَ مَعَنَا» («porque Deus está conosco»)'), answer: ['لأن', 'لان'], hint: T('{لِ} colado a uma das quatro palavras.'), explanation: T('{لِ} + {أَنَّ} dá {لِأَنَّ}, e {اللهَ} fica no acusativo.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('إِنَّ اللهُ مَحَبَّةٌ'), T('إِنَّ اللهَ مَحَبَّةً'), T('إِنَّ اللهَ مَحَبَّةٌ')], answer: 2, explanation: T('O sujeito vai para o acusativo, e o que se diz dele fica no nominativo.') },
    { kind: 'match', prompt: T('Ligue a palavra ao uso.'), pairs: [{ a: 'أَنْ', b: T('que + verbo') }, { a: 'أَنَّ', b: T('que + nome') }, { a: 'إِنْ', b: T('se') }, { a: 'لكِنَّ', b: T('mas') }], answer: [0, 1, 2, 3], explanation: T('A shadda anuncia um nome; sem ela costuma vir verbo.') },
  ],
};
