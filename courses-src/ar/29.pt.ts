import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Os números'),
  subtitle: T('وَاحِد، اِثْنَان، ثَلَاثَة'),
  section: T('O nome e a frase'),
  bibleRef: ['JHN.6.9', 'MAT.14.17', 'MAT.4.2', 'JHN.2.1', 'GEN.1.5'],
  body: C(`Contar em árabe pede atenção ao gênero e à forma do nome contado.

## Um e dois

{وَاحِد} (wāḥid) é adjetivo e vem depois: {رَجُلٌ وَاحِدٌ} (rajulun wāḥidun), {كَلِمَةٌ وَاحِدَةٌ} (kalimatun wāḥidatun). Para dois basta o dual: {رَجُلَانِ} (rajulāni).

## De três a dez

O número vem antes, e o nome vai para o plural, no genitivo. O gênero se cruza: número com {ة} para nome masculino, sem {ة} para nome feminino. {ثَلَاثَةُ رِجَالٍ} (thalāthatu rijālin) «três homens», {ثَلَاثُ كَلِمَاتٍ} (thalāthu kalimātin) «três palavras». O que conta é o gênero do singular.

## De onze a noventa e nove

O nome fica no singular, em {-an}: {أَحَدَ عَشَرَ رَجُلًا} (aḥada ʿashara rajulan) «onze homens», {عِشْرُونَ رَجُلًا} (ʿishrūna rajulan) «vinte homens». A unidade vem antes da dezena: {خَمْسَةٌ وَعِشْرُونَ} (khamsatun wa-ʿishrūna) «vinte e cinco», ao pé da letra «cinco e vinte». As dezenas terminam em {-ūna}, ou {-īna} fora do nominativo.

## Cem e mil

O nome fica no singular, no genitivo: {مِائَةُ رَجُلٍ} (miʾatu rajulin), {أَلْفُ رَجُلٍ} (alfu rajulin).

## Primeiro, segundo, terceiro

{أَوَّل} (awwal) «primeiro», {ثَانٍ} (thānin) «segundo», {ثَالِث} (thālith) «terceiro», {رَابِع} (rābiʿ) «quarto». São adjetivos e concordam com o nome.`),
  vocab: [
    V('وَاحِد', 'واحد', '(wāḥid) um'),
    V('اِثْنَانِ', 'اثنان', '(ithnāni) dois'),
    V('ثَلَاثَة', 'ثلاثة', '(thalātha) três'),
    V('خَمْسَة', 'خمسة', '(khamsa) cinco'),
    V('سَبْعَة', 'سبعة', '(sabʿa) sete'),
    V('عَشَرَة', 'عشرة', '(ʿashara) dez'),
    V('أَرْبَعُونَ', 'أربعون', '(arbaʿūna) quarenta'),
    V('مِائَة', 'مائة', '(miʾa) cem'),
    V('أَلْف', 'ألف', '(alf) mil'),
    V('رَغِيف', 'رغيف', '(raghīf) pão (unidade)'),
  ],
  rules: [
    { n: '1', text: T('3 a 10: nome no plural, genitivo, com o gênero cruzado.') },
    { n: '2', text: T('11 a 99: nome no singular, em {-an}.') },
    { n: '3', text: T('100 e 1000: nome no singular, genitivo.') },
  ],
  notes: [
    { label: T('Pães no masculino'), text: T('Em Mateus 14:17 lemos {خَمْسَةُ أَرْغِفَةٍ} (khamsatu arghifatin). O singular {رَغِيف} (raghīf) é masculino, e por isso o número tem {ة}. O plural {أَرْغِفَة} (arghifa) termina em {ة}, mas não é ele que decide.') },
  ],
  examples: [
    { text: 'خَمْسَةُ أَرْغِفَةِ شَعِيرٍ وَسَمَكَتَانِ', translit: 'khamsatu arghifati shaʿīrin wa-samakatāni', gloss: T('Cinco pães de cevada e dois peixes.') },
    { text: 'صَامَ أَرْبَعِينَ نَهَارًا وَأَرْبَعِينَ لَيْلَةً', translit: 'ṣāma arbaʿīna nahāran wa-arbaʿīna laylatan', gloss: T('Jejuou quarenta dias e quarenta noites.') },
    { text: 'وَفِي الْيَوْمِ الثَّالِثِ كَانَ عُرْسٌ', translit: 'wa-fī l-yawmi th-thālithi kāna ʿursun', gloss: T('E no terceiro dia houve um casamento.') },
    { text: 'وَكَانَ مَسَاءٌ وَكَانَ صَبَاحٌ يَوْمًا وَاحِدًا', translit: 'wa-kāna masāʾun wa-kāna ṣabāḥun yawman wāḥidan', gloss: T('E houve tarde e houve manhã, um dia.') },
  ],
  tables: [
    { caption: T('De um a dez'), head: [T('Número'), T('Com masculino'), T('Com feminino')], rows: [['1', 'رَجُلٌ وَاحِدٌ (rajulun wāḥidun)', 'كَلِمَةٌ وَاحِدَةٌ (kalimatun wāḥidatun)'], ['2', 'رَجُلَانِ (rajulāni)', 'كَلِمَتَانِ (kalimatāni)'], ['3', 'ثَلَاثَةُ رِجَالٍ (thalāthatu rijālin)', 'ثَلَاثُ كَلِمَاتٍ (thalāthu kalimātin)'], ['4', 'أَرْبَعَةُ رِجَالٍ (arbaʿatu rijālin)', 'أَرْبَعُ كَلِمَاتٍ (arbaʿu kalimātin)'], ['5', 'خَمْسَةُ رِجَالٍ (khamsatu rijālin)', 'خَمْسُ كَلِمَاتٍ (khamsu kalimātin)'], ['6', 'سِتَّةُ رِجَالٍ (sittatu rijālin)', 'سِتُّ كَلِمَاتٍ (sittu kalimātin)'], ['7', 'سَبْعَةُ رِجَالٍ (sabʿatu rijālin)', 'سَبْعُ كَلِمَاتٍ (sabʿu kalimātin)'], ['8', 'ثَمَانِيَةُ رِجَالٍ (thamāniyatu rijālin)', 'ثَمَانِي كَلِمَاتٍ (thamānī kalimātin)'], ['9', 'تِسْعَةُ رِجَالٍ (tisʿatu rijālin)', 'تِسْعُ كَلِمَاتٍ (tisʿu kalimātin)'], ['10', 'عَشَرَةُ رِجَالٍ (ʿasharatu rijālin)', 'عَشْرُ كَلِمَاتٍ (ʿashru kalimātin)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «sete palavras»?'), options: [T('سَبْعَةُ كَلِمَاتٍ'), T('سَبْعُ كَلِمَةٍ'), T('سَبْعُ كَلِمَاتٍ')], answer: 2, explanation: T('«Palavra» é feminino: o número fica sem {ة}, e o nome vai para o plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «cinco»: «___ رِجَالٍ» («cinco homens»)'), answer: 'خمسة', hint: T('O gênero se cruza.'), explanation: T('«Homem» é masculino, e o número recebe {ة}: {خَمْسَةُ رِجَالٍ}.') },
    { kind: 'choose', prompt: T('Em {أَرْبَعِينَ نَهَارًا} «quarenta dias», em que forma está «dia»?'), options: [T('plural, em -in'), T('dual'), T('singular, em -an')], answer: 2, explanation: T('De 11 a 99 o nome contado fica no singular, no acusativo.') },
    { kind: 'match', prompt: T('Ligue o número ao sentido.'), pairs: [{ a: 'ثَالِث', b: T('terceiro') }, { a: 'ثَلَاثَة', b: T('três') }, { a: 'مِائَة', b: T('cem') }, { a: 'أَلْف', b: T('mil') }], answer: [0, 1, 2, 3], explanation: T('{ثَالِث} e {ثَلَاثَة} têm a mesma raiz; o molde com ā depois da primeira letra dá a ordem.') },
  ],
};
