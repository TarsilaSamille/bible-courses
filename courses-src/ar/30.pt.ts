import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Quando, onde e como'),
  subtitle: T('الْيَوْمَ، هُنَا، أَيْضًا'),
  section: T('As palavras pequenas'),
  bibleRef: ['PSA.1.2', 'MAT.2.10', 'JHN.8.36', 'JHN.9.25'],
  body: C(`O árabe não tem um final como o nosso «-mente». Usa três caminhos.

## Nome no acusativo

É o mais comum. O final a ou {-an} transforma o nome em «quando» ou «como»: {يَوْم} (yawm) «dia», {الْيَوْمَ} (al-yawma) «hoje»; {نَهَارًا وَلَيْلًا} (nahāran wa-laylan) «de dia e de noite»; {غَدًا} (ghadan) «amanhã». Assim também {أَيْضًا} (ayḍan) «também», {مَعًا} (maʿan) «juntos», {أَوَّلًا} (awwalan) «primeiro», {كَثِيرًا} (kathīran) «muito», {جِدًّا} (jiddan) «muito, bastante».

{أَبَدًا} (abadan) é «para sempre»; com {لَا} (lā), «nunca».

## Palavras fixas

Algumas não mudam: {الْآنَ} (al-āna) «agora», {هُنَا} (hunā) «aqui», {هُنَاكَ} (hunāka) «ali», {ثُمَّ} (thumma) «depois, então».

## {بِ} e um nome

{بِ} (bi) «com» mais um nome dá o modo: {بِالْحَقِيقَةِ} (bi-l-ḥaqīqati) «de verdade», {بِقُوَّةٍ} (bi-quwwatin) «com força».

## O verbo e seu nome

Para reforçar um verbo, repete-se o nome da mesma ação, no acusativo, e a ele se junta um adjetivo. Mateus 2:10 diz dos magos {فَرِحُوا فَرَحًا عَظِيمًا} (fariḥū faraḥan ʿaẓīman) «alegraram-se com grande alegria», palavra por palavra «alegraram-se uma alegria grande».

O advérbio costuma vir depois do verbo, ou no começo quando se quer destaque.`),
  vocab: [
    V('الْيَوْمَ', 'اليوم', '(al-yawma) hoje'),
    V('الْآنَ', 'الآن', '(al-āna) agora'),
    V('غَدًا', 'غد', '(ghadan) amanhã'),
    V('أَبَدًا', 'أبدا', '(abadan) para sempre; nunca (com «não»)'),
    V('أَيْضًا', 'أيضا', '(ayḍan) também'),
    V('جِدًّا', 'جدا', '(jiddan) muito, bastante'),
    V('مَعًا', 'معا', '(maʿan) juntos'),
    V('هُنَا', 'هنا', '(hunā) aqui'),
    V('هُنَاكَ', 'هناك', '(hunāka) ali'),
    V('ثُمَّ', 'ثم', '(thumma) depois, então'),
  ],
  rules: [
    { n: '1', text: T('Nome em a ou {-an} serve de advérbio: {الْيَوْمَ}, {غَدًا}.') },
    { n: '2', text: T('{بِ} + nome diz o modo: {بِالْحَقِيقَةِ}.') },
    { n: '3', text: T('{أَبَدًا} com negação é «nunca».') },
  ],
  notes: [
    { label: T('Um artigo que muda o sentido'), text: T('{الْيَوْمَ} é «hoje», mas também pode ser «o dia» como objeto, no acusativo. O verbo ajuda: em Mateus 6:11, «dá-nos hoje», o objeto é o pão, e a palavra só pode dizer quando.') },
  ],
  examples: [
    { text: 'وَفِي نَامُوسِهِ يَلْهَجُ نَهَارًا وَلَيْلًا', translit: 'wa-fī nāmūsihi yalhaju nahāran wa-laylan', gloss: T('E na sua lei medita de dia e de noite.') },
    { text: 'فَرِحُوا فَرَحًا عَظِيمًا جِدًّا', translit: 'fariḥū faraḥan ʿaẓīman jiddan', gloss: T('Alegraram-se com alegria muito grande.') },
    { text: 'فَبِالْحَقِيقَةِ تَكُونُونَ أَحْرَارًا', translit: 'fa-bi-l-ḥaqīqati takūnūna aḥrāran', gloss: T('Então sereis livres de verdade.') },
    { text: 'كُنْتُ أَعْمَى وَالْآنَ أُبْصِرُ', translit: 'kuntu aʿmā wa-l-āna ubṣiru', gloss: T('Eu era cego e agora vejo.') },
  ],
  tables: [
    { caption: T('Do nome ao advérbio'), head: [T('Nome'), T('Advérbio'), T('Sentido')], rows: [['يَوْم (yawm)', 'الْيَوْمَ (al-yawma)', T('hoje')], ['لَيْل (layl)', 'لَيْلًا (laylan)', T('de noite')], ['نَهَار (nahār)', 'نَهَارًا (nahāran)', T('de dia')], ['أَبَد (abad)', 'أَبَدًا (abadan)', T('para sempre')], ['كَثِير (kathīr)', 'كَثِيرًا (kathīran)', T('muito')], ['أَوَّل (awwal)', 'أَوَّلًا (awwalan)', T('primeiro')]] },
  ],
  exercise: { kind: 'choose', prompt: T('O que transforma {لَيْل} «noite» em «de noite»?'), options: [T('O final {-an}'), T('O artigo {ال}'), T('O final {-in}')], answer: 0, explanation: T('O acusativo diz quando: {لَيْلًا}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «hoje»: «أَعْطِنَا ___» («dá-nos hoje»)'), answer: 'اليوم', hint: T('É a palavra «dia» com o artigo.'), explanation: T('«O dia», no acusativo, quer dizer «hoje»: {الْيَوْمَ}.') },
    { kind: 'choose', prompt: T('O que quer dizer {لَا أَخَافُ أَبَدًا}?'), options: [T('Nunca temo'), T('Não temo agora'), T('Não temo muito')], answer: 0, explanation: T('Com negação, {أَبَدًا} é «nunca».') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'الْآنَ', b: T('agora') }, { a: 'غَدًا', b: T('amanhã') }, { a: 'هُنَا', b: T('aqui') }, { a: 'هُنَاكَ', b: T('ali') }], answer: [0, 1, 2, 3], explanation: T('Duas dizem quando, duas dizem onde.') },
  ],
};
