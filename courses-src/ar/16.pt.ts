import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Dois, e muitos com final próprio'),
  subtitle: T('كِتَابَانِ، مُؤْمِنُونَ، كَلِمَاتٌ'),
  section: T('O nome e a frase'),
  bibleRef: ['MAT.4.18', 'MAT.6.24', 'MAT.5.9', 'GEN.1.16'],
  body: C(`O árabe conta um, dois e muitos. «Dois» tem forma própria, o dual.

## O dual

Acrescenta-se {-āni} quando o nome é sujeito, e {-ayni} no acusativo e no genitivo: {كِتَابَانِ} (kitābāni), {كِتَابَيْنِ} (kitābayni) «dois livros». A letra {ة} vira {ت}: {كَلِمَتَانِ} (kalimatāni) «duas palavras». O número «dois» não precisa aparecer.

## O plural masculino com final

Muitos nomes de pessoas fazem o plural em {-ūna} no nominativo e {-īna} nos outros dois casos: {مُؤْمِن} (muʾmin), {مُؤْمِنُونَ} (muʾminūna), {مُؤْمِنِينَ} (muʾminīna) «crentes».

## O plural feminino com final

{ة} dá lugar a {-āt}: {كَلِمَة} (kalima), {كَلِمَاتٌ} (kalimātun) «palavras». No acusativo e no genitivo termina em i: {كَلِمَاتٍ} (kalimātin).

## O n que cai

No dual e no plural masculino, o n do fim desaparece quando outro nome vem logo depois, no sentido de «de»: {يَدَا الْمَلِكِ} (yadā l-maliki) «as duas mãos do rei», {صَانِعِي السَّلَامِ} (ṣāniʿī s-salāmi) «os fazedores de paz».

Muitos outros nomes mudam por dentro para fazer o plural. São o tema da próxima lição.`),
  vocab: [
    V('سَيِّد', 'سيد', '(sayyid) senhor, dono'),
    V('أَخ', 'أخ', '(akh) irmão'),
    V('سَمَكَة', 'سمكة', '(samaka) peixe'),
    V('خَدَمَ', 'خدم', '(khadama) serviu'),
    V('أَبْصَرَ', 'أبصر', '(abṣara) viu'),
    V('مُؤْمِن', 'مؤمن', '(muʾmin) crente'),
    V('سَاعَة', 'ساعة', '(sāʿa) hora'),
    V('خَاطِئ', 'خاطئ', '(khāṭiʾ) pecador'),
    V('أَحَد', 'أحد', '(aḥad) alguém'),
    V('طُوبَى', 'طوبى', '(ṭūbā) feliz, bem-aventurado'),
  ],
  rules: [
    { n: '1', text: T('Dual: {-āni} no nominativo, {-ayni} nos outros casos.') },
    { n: '2', text: T('Plural masculino: {-ūna}, {-īna}. Plural feminino: {-ātun}, {-ātin}.') },
    { n: '3', text: T('O n do dual e do plural masculino cai antes de «de».') },
  ],
  notes: [
    { label: T('Como distinguir {-ayni} de {-īna}'), text: T('Sem os sinais, os dois finais se escrevem {ين}. A vogal decide: em {كِتَابَيْنِ} o som é ay e o n leva i; em {مُؤْمِنِينَ} o som é ī e o n leva a.') },
  ],
  examples: [
    { text: 'أَبْصَرَ أَخَوَيْنِ', translit: 'abṣara akhawayni', gloss: T('Ele viu dois irmãos.') },
    { text: 'لَا يَقْدِرُ أَحَدٌ أَنْ يَخْدِمَ سَيِّدَيْنِ', translit: 'lā yaqdiru aḥadun an yakhdima sayyidayni', gloss: T('Ninguém pode servir a dois senhores.') },
    { text: 'طُوبَى لِصَانِعِي السَّلَامِ', translit: 'ṭūbā li-ṣāniʿī s-salāmi', gloss: T('Felizes os que fazem a paz.') },
    { text: 'فَعَمِلَ اللهُ النُّورَيْنِ الْعَظِيمَيْنِ', translit: 'fa-ʿamila llāhu n-nūrayni l-ʿaẓīmayni', gloss: T('E Deus fez as duas grandes luzes.') },
  ],
  tables: [
    { caption: T('Os finais de número'), head: [T('Número'), T('Nominativo'), T('Acusativo e genitivo')], rows: [[T('dois livros'), 'كِتَابَانِ (kitābāni)', 'كِتَابَيْنِ (kitābayni)'], [T('duas palavras'), 'كَلِمَتَانِ (kalimatāni)', 'كَلِمَتَيْنِ (kalimatayni)'], [T('crentes (homens)'), 'مُؤْمِنُونَ (muʾminūna)', 'مُؤْمِنِينَ (muʾminīna)'], [T('crentes (mulheres)'), 'مُؤْمِنَاتٌ (muʾminātun)', 'مُؤْمِنَاتٍ (muʾminātin)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Dois livros», como sujeito da frase, é:'), options: [T('كِتَابَيْنِ'), T('كِتَابَانِ'), T('كُتُبٌ')], answer: 1, explanation: T('O sujeito pede {-āni}. {كُتُبٌ} é «livros», mais de dois.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o plural de {مُؤْمِن} (homens), como sujeito: ___'), answer: 'مؤمنون', hint: T('O final do nominativo plural tem ū e n.'), explanation: T('No nominativo o plural masculino termina em {-ūna}: {مُؤْمِنُونَ}.') },
    { kind: 'choose', prompt: T('Por que {صَانِعِي السَّلَامِ} não termina em {-īna}?'), options: [T('Porque é singular'), T('Porque outro nome vem logo depois'), T('Porque é feminino')], answer: 1, explanation: T('{صَانِعِينَ} perde o n antes de {السَّلَامِ}: «fazedores da paz».') },
    { kind: 'match', prompt: T('Ligue o singular ao dual ou plural.'), pairs: [{ a: 'كَلِمَة', b: 'كَلِمَات' }, { a: 'مُؤْمِن', b: 'مُؤْمِنُونَ' }, { a: 'كِتَاب', b: 'كِتَابَانِ' }, { a: 'سَمَكَة', b: 'سَمَكَتَانِ' }], answer: [0, 1, 2, 3], explanation: T('{-āt} e {-ūna} são plurais; {-āni} é dual.') },
  ],
};
