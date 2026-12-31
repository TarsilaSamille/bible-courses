import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Masculino e feminino'),
  subtitle: T('مَلِك، مَلِكَة'),
  section: T('O nome e a frase'),
  bibleRef: ['MRK.5.34', 'PSA.118.24', 'MAT.22.38'],
  body: C(`Todo nome árabe é masculino ou feminino. Não há neutro. O gênero decide a forma do pronome, do adjetivo e do verbo que o acompanham.

## A marca do feminino

A maioria dos femininos termina em {ة} (tāʾ marbūṭa): {مَلِك} (malik) «rei», {مَلِكَة} (malika) «rainha», {كَلِمَة} (kalima) «palavra». Antes dela a vogal é a.

Em pausa, no fim da frase, ela soa só a. Quando a palavra se liga à seguinte, soa t: {كَلِمَةُ اللهِ} (kalimatu llāhi) «a palavra de Deus».

## Femininos sem marca

Alguns nomes são femininos sem {ة}. Mulheres: {أُمّ} (umm) «mãe», {بِنْت} (bint) «filha, moça». Muitas partes do corpo que vêm em par: {يَد} (yad) «mão», {عَيْن} (ʿayn) «olho». E alguns que se aprendem um a um: {شَمْس} (shams) «sol», {أَرْض} (arḍ) «terra», {نَفْس} (nafs) «alma».

## Ele, ela, este, esta

{هُوَ} (huwa) é «ele» e {هِيَ} (hiya) é «ela». {هذَا} (hādhā) é «este» e {هذِهِ} (hādhihi) é «esta». Diante de nome com artigo: {هذَا الْبَاب} (hādhā l-bāb) «esta porta», masculino em árabe, e {هذِهِ الْكَلِمَة} (hādhihi l-kalima) «esta palavra».

O gênero não precisa coincidir com o do português: «sol» é feminino em árabe, e «porta» é masculino.`),
  vocab: [
    V('مَلِك', 'ملك', '(malik) rei'),
    V('مَلِكَة', 'ملكة', '(malika) rainha'),
    V('كَلِمَة', 'كلمة', '(kalima) palavra'),
    V('أُمّ', 'أم', '(umm) mãe'),
    V('أَب', 'أب', '(ab) pai'),
    V('ابْن', 'ابن', '(ibn) filho'),
    V('ابْنَة', 'ابنة', '(ibna) filha'),
    V('نَفْس', 'نفس', '(nafs) alma'),
    V('يَد', 'يد', '(yad) mão'),
    V('هذَا', 'هذا', '(hādhā) este'),
    V('هذِهِ', 'هذه', '(hādhihi) esta'),
  ],
  rules: [
    { n: '1', text: T('{ة} no fim da palavra é quase sempre feminino.') },
    { n: '2', text: T('Sem pausa, {ة} se lê t; em pausa, só a vogal a.') },
    { n: '3', text: T('Masculino: {هُوَ}, {هذَا}. Feminino: {هِيَ}, {هذِهِ}.') },
  ],
  notes: [
    { label: T('Um a que não se escreve'), text: T('Em {هذَا} e {هذِهِ} o primeiro a é longo, mas não tem alif. É uma grafia antiga, guardada em poucas palavras muito usadas, como {ذلِكَ} (dhālika) «aquele».') },
  ],
  examples: [
    { text: 'يَا ابْنَةُ، إِيمَانُكِ قَدْ شَفَاكِ', translit: 'yā bnatu, īmānuki qad shafāki', gloss: T('Filha, a tua fé te curou.') },
    { text: 'هذَا هُوَ الْيَوْمُ', translit: 'hādhā huwa l-yawmu', gloss: T('Este é o dia.') },
    { text: 'هذِهِ هِيَ الْوَصِيَّةُ الْأُولَى', translit: 'hādhihi hiya l-waṣiyyatu l-ūlā', gloss: T('Este é o primeiro mandamento.') },
  ],
  tables: [
    { caption: T('Pares de masculino e feminino'), head: [T('Masculino'), T('Feminino'), T('Sentido')], rows: [['مَلِك (malik)', 'مَلِكَة (malika)', T('rei, rainha')], ['ابْن (ibn)', 'ابْنَة (ibna)', T('filho, filha')], ['تِلْمِيذ (tilmīdh)', 'تِلْمِيذَة (tilmīdha)', T('discípulo, discípula')], ['مُؤْمِن (muʾmin)', 'مُؤْمِنَة (muʾmina)', T('crente')], ['هُوَ (huwa)', 'هِيَ (hiya)', T('ele, ela')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual destes nomes é feminino, mesmo sem {ة}?'), options: [T('بَيْت'), T('كِتَاب'), T('أَرْض')], answer: 2, explanation: T('{أَرْض} «terra» é um dos femininos sem marca.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o feminino de {مَلِك}: ___ («rainha»)'), answer: 'ملكة', hint: T('Acrescente a letra do feminino.'), explanation: T('Com {ة} no fim, «rei» vira «rainha»: {مَلِكَة}.') },
    { kind: 'choose', prompt: T('Como se diz «esta palavra»?'), options: [T('هذَا الْكَلِمَة'), T('هُوَ الْكَلِمَة'), T('هذِهِ الْكَلِمَة')], answer: 2, explanation: T('{كَلِمَة} é feminino e pede {هذِهِ}.') },
    { kind: 'match', prompt: T('Ligue o masculino ao feminino.'), pairs: [{ a: 'ابْن', b: 'ابْنَة' }, { a: 'هُوَ', b: 'هِيَ' }, { a: 'هذَا', b: 'هذِهِ' }, { a: 'مُؤْمِن', b: 'مُؤْمِنَة' }], answer: [0, 1, 2, 3], explanation: T('Nos nomes o feminino ganha {ة}; o pronome e o demonstrativo têm forma própria.') },
  ],
};
