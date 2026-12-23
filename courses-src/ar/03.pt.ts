import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Sons novos, a hamza e a letra dobrada'),
  subtitle: T('قَلْب، كَلْب؛ عَلِمَ، عَلَّمَ'),
  section: T('As letras e os sons'),
  bibleRef: ['JHN.4.24', 'JHN.8.32', 'MAT.28.20'],
  body: C(`Alguns sons do árabe não existem em português. Ouvir a diferença importa, porque ela separa palavras.

## Quatro letras pesadas

{ص} (ṣ), {ض} (ḍ), {ط} (ṭ) e {ظ} (ẓ) se dizem com o fundo da língua levantado, e a vogal ao lado soa mais escura. Compare {سَيْف} (sayf) «espada» e {صَيْف} (ṣayf) «verão», {تِين} (tīn) «figo» e {طِين} (ṭīn) «barro».

## Sons da garganta

{ح} (ḥ) é um h forte, soprado do meio da garganta: {حَقّ} (ḥaqq) «verdade». {ع} (ʿ) sai do mesmo lugar, com voz: {عَيْن} (ʿayn) «olho». {خ} (kh) raspa como o r de «carro» em muitas regiões do Brasil. {غ} (gh) é o mesmo som, com voz. {ق} (q) é um k dito bem atrás: {قَلْب} (qalb) «coração», mas {كَلْب} (kalb) «cão».

## A hamza

A hamza {ء} (ʾ) é um corte curto da voz. No começo da palavra ela se apoia no alif: {أَنَا} (anā) «eu», {إِلَى} (ilā) «para». Dentro da palavra o apoio varia: {سَأَلَ} (saʾala) «perguntou», {مُؤْمِن} (muʾmin) «crente», {بِئْر} (biʾr) «poço», {مَاء} (māʾ) «água».

## A letra dobrada

A shadda faz a consoante durar o dobro. {عَلِمَ} (ʿalima) é «soube»; {عَلَّمَ} (ʿallama) é «ensinou».`),
  vocab: [
    V('قَلْب', 'قلب', '(qalb) coração'),
    V('كَلْب', 'كلب', '(kalb) cão'),
    V('سَيْف', 'سيف', '(sayf) espada'),
    V('عَيْن', 'عين', '(ʿayn) olho'),
    V('حَقّ', 'حق', '(ḥaqq) verdade'),
    V('مَاء', 'ماء', '(māʾ) água'),
    V('سَأَلَ', 'سأل', '(saʾala) perguntou, pediu'),
    V('عَلِمَ', 'علم', '(ʿalima) soube'),
    V('عَلَّمَ', 'علم', '(ʿallama) ensinou'),
    V('مُؤْمِن', 'مؤمن', '(muʾmin) crente'),
  ],
  rules: [
    { n: '1', text: T('{ص}, {ض}, {ط} e {ظ} são as pesadas de {س}, {د}, {ت} e {ذ}.') },
    { n: '2', text: T('No começo da palavra, a hamza fica em cima do alif com a ou u, e embaixo dele com i.') },
    { n: '3', text: T('A shadda vale duas consoantes: a sílaba fecha na primeira e abre na segunda.') },
  ],
  notes: [
    { label: T('O alif com til'), text: T('Hamza seguida de ā se escreve {آ}. Assim começa {آدَم} (ādam) «Adão» e {آمَنَ} (āmana) «creu».') },
  ],
  examples: [
    { text: 'وَالْحَقُّ يُحَرِّرُكُمْ', translit: 'wa-l-ḥaqqu yuḥarrirukum', gloss: T('E a verdade vos libertará.') },
    { text: 'وَعَلِّمُوهُمْ', translit: 'wa-ʿallimūhum', gloss: T('E ensinai-os.') },
    { text: 'قَلْبٌ وَكَلْبٌ', translit: 'qalbun wa-kalbun', gloss: T('Um coração e um cão.') },
  ],
  tables: [
    { caption: T('Leves e pesadas'), head: [T('Leve'), T('Pesada'), T('Exemplo'), T('Sentido')], rows: [['س (s)', 'ص (ṣ)', 'صَيْف (ṣayf)', T('verão')], ['ت (t)', 'ط (ṭ)', 'طِين (ṭīn)', T('barro')], ['د (d)', 'ض (ḍ)', 'أَرْض (arḍ)', T('terra')], ['ذ (dh)', 'ظ (ẓ)', 'ظِلّ (ẓill)', T('sombra')]] },
  ],
  exercise: { kind: 'choose', prompt: T('O que quer dizer {قَلْب} (qalb)?'), options: [T('coração'), T('cão'), T('espada')], answer: 0, explanation: T('Com {ق} é «coração»; com {ك}, {كَلْب}, é «cão».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva māʾ («água») em árabe: ___'), answer: 'ماء', hint: T('Termina em hamza sem apoio, na linha.'), explanation: T('Depois da vogal longa ā, a hamza final fica sozinha: {مَاء}.') },
    { kind: 'choose', prompt: T('O que a shadda muda em {عَلَّمَ}?'), options: [T('O l dura o dobro'), T('O l perde a vogal'), T('O a fica longo')], answer: 0, explanation: T('Lê-se ʿal-la-ma, com dois l. Sem a shadda e com i, {عَلِمَ}, a palavra é «soube».') },
    { kind: 'match', prompt: T('Ligue a letra leve à pesada.'), pairs: [{ a: 'س', b: 'ص' }, { a: 'ت', b: 'ط' }, { a: 'د', b: 'ض' }, { a: 'ذ', b: 'ظ' }], answer: [0, 1, 2, 3], explanation: T('Cada par se diz quase no mesmo lugar; nas pesadas o fundo da língua sobe.') },
  ],
};
