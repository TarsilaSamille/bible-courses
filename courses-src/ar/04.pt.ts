import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('O artigo: letras do sol e da lua'),
  subtitle: T('الشَّمْس، الْقَمَر'),
  section: T('As letras e os sons'),
  bibleRef: ['JHN.1.5', 'GEN.1.1', 'PSA.23.1'],
  body: C(`O artigo do árabe é um só: {ال} (al). Ele serve para masculino e feminino, singular e plural, e se escreve colado à palavra: {بَيْت} (bayt) «casa», {الْبَيْت} (al-bayt) «a casa».

## Letras da lua

Diante de metade das letras o {ل} se ouve. São as letras da lua, por causa de {الْقَمَر} (al-qamar) «a lua».

## Letras do sol

Diante da outra metade o {ل} se escreve, mas não se diz: a letra seguinte dobra no lugar dele. São as letras do sol, por causa de {الشَّمْس} (ash-shams) «o sol». Também {النُّور} (an-nūr) «a luz» e {الرَّبّ} (ar-rabb) «o Senhor». Repare na shadda: ela avisa.

São as letras ditas com a ponta da língua, perto do próprio l. A língua já está ali e passa direto.

## O a que some

Depois de uma vogal, o a do artigo não se pronuncia: {فِي الْبَيْتِ} (fī l-bayti) «na casa», {وَالنُّور} (wa-n-nūr) «e a luz». A escrita continua com alif.

## «Um» não se diz

Não há artigo indefinido. O n final faz esse papel: {كِتَابٌ} (kitābun) «um livro», {الْكِتَاب} (al-kitāb) «o livro». Artigo e n final não aparecem juntos.`),
  vocab: [
    V('شَمْس', 'شمس', '(shams) sol'),
    V('قَمَر', 'قمر', '(qamar) lua'),
    V('نُور', 'نور', '(nūr) luz'),
    V('ظُلْمَة', 'ظلمة', '(ẓulma) trevas'),
    V('بَدْء', 'بدء', '(badʾ) começo'),
    V('حَيَاة', 'حياة', '(ḥayāh) vida'),
    V('سَمَاء', 'سماء', '(samāʾ) céu'),
    V('أَرْض', 'أرض', '(arḍ) terra'),
    V('وَ', 'و', '(wa) e'),
    V('الله', 'الله', '(Allāh) Deus'),
  ],
  rules: [
    { n: '1', text: T('Letra da lua: diz-se al-. Letra do sol: o l vira a letra seguinte.') },
    { n: '2', text: T('O artigo se escreve sempre igual, {ال}, colado à palavra.') },
    { n: '3', text: T('Depois de vogal, o a inicial do artigo cai na fala.') },
  ],
  notes: [
    { label: T('O nome de Deus'), text: T('{الله} (Allāh) tem forma própria: o l é duplo e a vogal seguinte é longa, embora o alif não se escreva. É a palavra «Deus» na Bíblia em árabe, desde Gênesis 1:1.') },
  ],
  examples: [
    { text: 'وَالنُّورُ يُضِيءُ فِي الظُّلْمَةِ', translit: 'wa-n-nūru yuḍīʾu fī ẓ-ẓulmati', gloss: T('E a luz brilha nas trevas.') },
    { text: 'فِي الْبَدْءِ', translit: 'fī l-badʾi', gloss: T('No princípio.') },
    { text: 'الشَّمْسُ وَالْقَمَرُ', translit: 'ash-shamsu wa-l-qamaru', gloss: T('O sol e a lua.') },
  ],
  tables: [
    { caption: T('As duas metades do alfabeto'), head: [T('Grupo'), T('Letras'), T('Exemplos')], rows: [[T('sol'), 'ت ث د ذ ر ز س ش ص ض ط ظ ل ن', 'الشَّمْس (ash-shams)'], [T('sol'), 'د', 'الدَّم (ad-dam)'], [T('sol'), 'س', 'السَّلَام (as-salām)'], [T('lua'), 'ا ب ج ح خ ع غ ف ق ك م ه و ي', 'الْقَمَر (al-qamar)'], [T('lua'), 'ح', 'الْحَيَاة (al-ḥayāh)'], [T('lua'), 'ا', 'الْأَرْض (al-arḍ)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se lê {السَّمَاء}?'), options: [T('al-samāʾ'), T('as-samāʾ'), T('samāʾ-al')], answer: 1, explanation: T('{س} é letra do sol: o l não se ouve e o s dobra.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha o artigo em {بَيْت} («a casa»): ___'), answer: 'البيت', hint: T('O artigo se escreve colado, numa palavra só.'), explanation: T('{ب} é letra da lua, e o l se ouve: {الْبَيْت}, al-bayt.') },
    { kind: 'choose', prompt: T('Em qual palavra o l do artigo se ouve?'), options: [T('النُّور'), T('الْقَمَر'), T('الرَّبّ')], answer: 1, explanation: T('{ق} é letra da lua. {ن} e {ر} são letras do sol e trazem shadda.') },
    { kind: 'match', prompt: T('Ligue a palavra à leitura.'), pairs: [{ a: 'النُّور', b: 'an-nūr' }, { a: 'السَّلَام', b: 'as-salām' }, { a: 'الدَّم', b: 'ad-dam' }, { a: 'الْحَيَاة', b: 'al-ḥayāh' }], answer: [0, 1, 2, 3], explanation: T('Só diante de {ح}, letra da lua, o l continua a soar.') },
  ],
};
