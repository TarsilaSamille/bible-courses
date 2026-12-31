import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('O adjetivo e a comparação'),
  subtitle: T('كَبِير، أَكْبَر'),
  section: T('O nome e a frase'),
  bibleRef: ['JHN.10.11', 'JHN.14.28', 'GEN.1.16', '1CO.13.13'],
  body: C(`O adjetivo vem depois do nome e o copia em quatro coisas: gênero, número, caso e artigo. {الْبَيْتُ الْكَبِيرُ} (al-baytu l-kabīru) «a casa grande», {بَيْتٌ كَبِيرٌ} (baytun kabīrun) «uma casa grande», {الْمَدِينَةُ الْكَبِيرَةُ} (al-madīnatu l-kabīratu) «a cidade grande».

## O artigo decide

Com artigo nos dois, é uma expressão: «a casa grande». Com artigo só no nome, é uma frase: {الْبَيْتُ كَبِيرٌ} (al-baytu kabīrun) «a casa é grande».

## Maior, menor

O comparativo tem um molde único: {أَ}, duas consoantes juntas, a, última consoante. De {كَبِير} (kabīr) «grande» vem {أَكْبَر} (akbar) «maior»; de {عَظِيم} (ʿaẓīm) «grandioso», {أَعْظَم} (aʿẓam). «Do que» é {مِنْ} (min): {أَعْظَمُ مِنْ} (aʿẓamu min) «maior do que».

Essa forma não muda para o feminino nem para o plural, e não recebe n.

## O maior

Para «o maior», a mesma palavra ganha artigo, {النُّورَ الْأَكْبَرَ} (an-nūra l-akbara) «a luz maior», ou se liga ao que vem depois: {أَكْبَرُ مَلِكٍ} (akbaru malikin) «o maior rei», {أَعْظَمَهُنَّ} (aʿẓamahunna) «o maior deles».

Com artigo existe um feminino próprio: {الْعُظْمَى} (al-ʿuẓmā) «a grandiosa, a maior», como com {الْوَصِيَّةُ} (al-waṣiyyatu) «o mandamento», feminino em árabe.`),
  vocab: [
    V('كَبِير', 'كبير', '(kabīr) grande'),
    V('صَغِير', 'صغير', '(ṣaghīr) pequeno'),
    V('عَظِيم', 'عظيم', '(ʿaẓīm) grandioso'),
    V('صَالِح', 'صالح', '(ṣāliḥ) bom'),
    V('رَاعٍ', 'راع', '(rāʿin) pastor'),
    V('أَعْظَم', 'أعظم', '(aʿẓam) maior'),
    V('حُكْم', 'حكم', '(ḥukm) governo'),
    V('رَجَاء', 'رجاء', '(rajāʾ) esperança'),
    V('إِيمَان', 'إيمان', '(īmān) fé'),
    V('قَدِيم', 'قديم', '(qadīm) antigo'),
  ],
  rules: [
    { n: '1', text: T('O adjetivo segue o nome em gênero, número, caso e artigo.') },
    { n: '2', text: T('Comparativo: molde {أَكْبَر} + {مِنْ} «do que».') },
    { n: '3', text: T('O comparativo não recebe n final e não muda com {مِنْ}.') },
  ],
  notes: [
    { label: T('Bom, melhor'), text: T('{خَيْر} (khayr) quer dizer «o bem», e com {مِنْ} quer dizer «melhor do que». É um comparativo que perdeu o molde comum por ser muito usado.') },
  ],
  examples: [
    { text: 'أَنَا هُوَ الرَّاعِي الصَّالِحُ', translit: 'anā huwa r-rāʿī ṣ-ṣāliḥu', gloss: T('Eu sou o bom pastor.') },
    { text: 'لِأَنَّ أَبِي أَعْظَمُ مِنِّي', translit: 'li-anna abī aʿẓamu minnī', gloss: T('Porque meu Pai é maior do que eu.') },
    { text: 'النُّورَ الْأَكْبَرَ لِحُكْمِ النَّهَارِ', translit: 'an-nūra l-akbara li-ḥukmi n-nahāri', gloss: T('A luz maior para governar o dia.') },
    { text: 'وَلكِنَّ أَعْظَمَهُنَّ الْمَحَبَّةُ', translit: 'wa-lākinna aʿẓamahunna l-maḥabbatu', gloss: T('Mas o maior deles é o amor.') },
  ],
  tables: [
    { caption: T('Do adjetivo ao comparativo'), head: [T('Adjetivo'), T('Comparativo'), T('Sentido')], rows: [['كَبِير (kabīr)', 'أَكْبَر (akbar)', T('grande, maior')], ['صَغِير (ṣaghīr)', 'أَصْغَر (aṣghar)', T('pequeno, menor')], ['عَظِيم (ʿaẓīm)', 'أَعْظَم (aʿẓam)', T('grandioso, maior')], ['كَثِير (kathīr)', 'أَكْثَر (akthar)', T('muito, mais')], ['قَرِيب (qarīb)', 'أَقْرَب (aqrab)', T('perto, mais perto')], ['حَسَن (ḥasan)', 'أَحْسَن (aḥsan)', T('bom, melhor')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «a cidade grande»?'), options: [T('الْمَدِينَةُ الْكَبِيرَةُ'), T('الْمَدِينَةُ كَبِيرَةٌ'), T('الْمَدِينَةُ الْكَبِيرُ')], answer: 0, explanation: T('O adjetivo copia o artigo e o feminino. A segunda opção é a frase «a cidade é grande».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o comparativo de {كَبِير} («maior»): ___'), answer: ['أكبر', 'اكبر'], hint: T('Uma letra na frente das três consoantes, sem vogal longa.'), explanation: T('O ī de {كَبِير} cai e entra {أَ} no começo: {أَكْبَر}.') },
    { kind: 'choose', prompt: T('Depois de um comparativo, que palavra quer dizer «do que»?'), options: [T('مِنْ'), T('إِلَى'), T('مَعَ')], answer: 0, explanation: T('Diz-se {أَعْظَمُ مِنِّي} «maior do que eu», com {مِنْ}, que também é «de».') },
    { kind: 'match', prompt: T('Ligue o adjetivo ao comparativo.'), pairs: [{ a: 'صَغِير', b: 'أَصْغَر' }, { a: 'عَظِيم', b: 'أَعْظَم' }, { a: 'كَثِير', b: 'أَكْثَر' }, { a: 'قَرِيب', b: 'أَقْرَب' }], answer: [0, 1, 2, 3], explanation: T('As três consoantes são as mesmas nos dois.') },
  ],
};
