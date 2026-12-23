import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Os pronomes e a frase sem «ser»'),
  subtitle: T('اللهُ مَحَبَّةٌ'),
  section: T('O nome e a frase'),
  bibleRef: ['1JN.4.8', 'JHN.15.5', 'MAT.5.14', 'JHN.10.30'],
  body: C(`No presente, o árabe não usa o verbo «ser» nem «estar». Põe o sujeito, põe o que se diz dele, e a frase está pronta: {اللهُ مَحَبَّةٌ} (Allāhu maḥabbatun) «Deus é amor», palavra por palavra «Deus amor».

## Como reconhecer a frase

O sujeito costuma ser definido (nome com artigo, nome próprio ou pronome), e a outra parte costuma ser indefinida, com n final: {الْمَلِكُ مُؤْمِنٌ} (al-maliku muʾminun) «o rei é crente». Se as duas partes têm artigo, já não é frase: {الْمَلِكُ الْمُؤْمِنُ} (al-maliku l-muʾminu) «o rei crente».

## Os pronomes

{أَنَا} (anā) é «eu» e {نَحْنُ} (naḥnu) é «nós». O «tu» separa homem e mulher: {أَنْتَ} (anta) e {أَنْتِ} (anti). {أَنْتُمْ} (antum) é «vós», e {هُمْ} (hum) é «eles».

## Quando os dois lados são definidos

Costuma entrar {هُوَ} (huwa) ou {هِيَ} (hiya) no meio, como ponte: {أَنَا هُوَ خُبْزُ الْحَيَاةِ} (anā huwa khubzu l-ḥayāti) «eu sou o pão da vida». Aqui {هُوَ} não quer dizer «ele»; só liga as duas partes.

## Dizer que não é

A negação é {لَيْسَ} (laysa) «não é». Com «eu», fica {لَسْتُ} (lastu) «não sou».`),
  vocab: [
    V('مَحَبَّة', 'محبة', '(maḥabba) amor'),
    V('كَرْمَة', 'كرمة', '(karma) videira'),
    V('غُصْن', 'غصن', '(ghuṣn) ramo'),
    V('وَاحِد', 'واحد', '(wāḥid) um'),
    V('خُبْز', 'خبز', '(khubz) pão'),
    V('أَنَا', 'أنا', '(anā) eu'),
    V('أَنْتَ', 'أنت', '(anta) tu (homem)'),
    V('نَحْنُ', 'نحن', '(naḥnu) nós'),
    V('هُمْ', 'هم', '(hum) eles'),
    V('لَيْسَ', 'ليس', '(laysa) não é'),
  ],
  rules: [
    { n: '1', text: T('Sujeito definido + parte indefinida é frase: «X é Y».') },
    { n: '2', text: T('Com os dois lados definidos, {هُوَ} ou {هِيَ} costuma servir de ponte.') },
    { n: '3', text: T('«Não é» se diz {لَيْسَ}; «não sou», {لَسْتُ}.') },
  ],
  notes: [
    { label: T('Definido ou não'), text: T('A diferença entre {الْمَلِكُ مُؤْمِنٌ} e {الْمَلِكُ الْمُؤْمِنُ} está só no artigo da segunda palavra. Um {ال} a mais transforma a frase inteira em «o rei crente».') },
  ],
  examples: [
    { text: 'أَنَا وَالْآبُ وَاحِدٌ', translit: 'anā wa-l-ābu wāḥidun', gloss: T('Eu e o Pai somos um.') },
    { text: 'أَنْتُمْ نُورُ الْعَالَمِ', translit: 'antum nūru l-ʿālami', gloss: T('Vós sois a luz do mundo.') },
    { text: 'أَنَا الْكَرْمَةُ وَأَنْتُمُ الْأَغْصَانُ', translit: 'anā l-karmatu wa-antumu l-aghṣānu', gloss: T('Eu sou a videira e vós, os ramos.') },
  ],
  tables: [
    { caption: T('Os pronomes'), head: [T('Pessoa'), 'Singular', 'Plural'], rows: [[T('eu, nós'), 'أَنَا (anā)', 'نَحْنُ (naḥnu)'], [T('tu, vós (homens)'), 'أَنْتَ (anta)', 'أَنْتُمْ (antum)'], [T('tu, vós (mulheres)'), 'أَنْتِ (anti)', 'أَنْتُنَّ (antunna)'], [T('ele, eles'), 'هُوَ (huwa)', 'هُمْ (hum)'], [T('ela, elas'), 'هِيَ (hiya)', 'هُنَّ (hunna)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «Deus é amor»?'), options: [T('اللهُ مَحَبَّةٌ'), T('مَحَبَّةُ اللهِ'), T('اللهُ وَالْمَحَبَّةُ')], answer: 0, explanation: T('Sujeito e predicado bastam, sem verbo. {مَحَبَّةُ اللهِ} é «o amor de Deus», e a terceira opção é «Deus e o amor».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o pronome: «___ نُورُ الْعَالَمِ» («vós sois a luz do mundo», dito a homens)'), answer: ['أنتم', 'انتم'], hint: T('É o plural de {أَنْتَ}.'), explanation: T('{أَنْتُمْ} é «vós»; o verbo «ser» não aparece.') },
    { kind: 'choose', prompt: T('Que papel tem {هُوَ} em {أَنَا هُوَ خُبْزُ الْحَيَاةِ}?'), options: [T('Liga as duas partes'), T('É o sujeito «ele»'), T('Nega a frase')], answer: 0, explanation: T('O sujeito é {أَنَا}. Como «o pão da vida» é definido, {هُوَ} entra como ponte.') },
    { kind: 'match', prompt: T('Ligue o pronome ao sentido.'), pairs: [{ a: 'نَحْنُ', b: T('nós') }, { a: 'هُمْ', b: T('eles') }, { a: 'هِيَ', b: T('ela') }, { a: 'أَنْتِ', b: T('tu (mulher)') }], answer: [0, 1, 2, 3], explanation: T('{أَنْتِ}, com i, fala a uma mulher; {أَنْتَ}, com a, a um homem.') },
  ],
};
