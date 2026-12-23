import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('«Que», «quem» e as perguntas'),
  subtitle: T('الَّذِي، مَنْ، هَلْ، أَيْنَ'),
  section: T('As palavras pequenas'),
  bibleRef: ['GEN.3.9', 'JHN.18.38', 'JHN.21.16', 'JHN.20.2', 'PHP.4.13'],
  body: C(`Para juntar uma descrição a um nome, o árabe usa uma palavra que concorda com ele.

## {الَّذِي} e companhia

{الَّذِي} (alladhī) é «que, o qual» para um masculino, {الَّتِي} (allatī) para um feminino, {الَّذِينَ} (alladhīna) para vários homens. {الرَّجُلُ الَّذِي جَاءَ} (ar-rajulu lladhī jāʾa) «o homem que veio».

Quando acompanha um nome, esse nome é definido. Sozinha, quer dizer «aquele que», como em João 15:5. Com nome indefinido, a frase vem direto: {رَجُلٌ جَاءَ} (rajulun jāʾa) «um homem que veio».

## O pronome que volta

Se o nome é o objeto da frase que vem depois, um pronome costuma lembrá-lo: {الْكِتَابُ الَّذِي كَتَبْتُهُ} (al-kitābu lladhī katabtuhu) «o livro que escrevi», palavra por palavra «o livro que o escrevi».

## {مَنْ} e {مَا}

{مَنْ} (man) é «quem, aquele que»; {مَا} (mā) é «o que, aquilo que». Servem para ligar e para perguntar.

## Perguntar

Pergunta de sim ou não começa com {هَلْ} (hal) ou com {أَ} (a) colado: {هَلْ تُحِبُّنِي؟} (hal tuḥibbunī?), {أَتُحِبُّنِي؟} (a-tuḥibbunī?) «amas-me?». A ordem das palavras não muda.

Outras perguntas: {مَاذَا} (mādhā) «o quê?», {لِمَاذَا} (li-mādhā) «por quê?», {أَيْنَ} (ayna) «onde?», {مَتَى} (matā) «quando?», {كَيْفَ} (kayfa) «como?». O ponto de interrogação é virado: {؟}.`),
  vocab: [
    V('الَّذِي', 'الذي', '(alladhī) que, o qual'),
    V('الَّتِي', 'التي', '(allatī) que, a qual'),
    V('مَنْ', 'من', '(man) quem'),
    V('مَاذَا', 'ماذا', '(mādhā) o quê?'),
    V('هَلْ', 'هل', '(hal) (abre pergunta de sim ou não)'),
    V('أَيْنَ', 'أين', '(ayna) onde?'),
    V('مَتَى', 'متى', '(matā) quando?'),
    V('كَيْفَ', 'كيف', '(kayfa) como?'),
    V('أَحَبَّ', 'أحب', '(aḥabba) amou'),
    V('قَوَّى', 'قوى', '(qawwā) fortaleceu'),
  ],
  rules: [
    { n: '1', text: T('{الَّذِي} acompanha um nome definido, não um indefinido, e concorda com ele.') },
    { n: '2', text: T('O objeto costuma ser lembrado por um pronome: {الْكِتَابُ الَّذِي كَتَبْتُهُ}.') },
    { n: '3', text: T('Sim ou não: {هَلْ} ou {أَ} no começo, sem mudar a ordem.') },
  ],
  notes: [
    { label: T('Dois usos de {مَا}'), text: T('Antes de verbo no passado, {مَا} pode ser «não» ou «o que». Em João 19:22, {مَا كَتَبْتُ} (mā katabtu) é «o que escrevi», porque a frase continua com outro verbo.') },
  ],
  examples: [
    { text: 'أَيْنَ أَنْتَ؟', translit: 'ayna anta?', gloss: T('Onde estás?') },
    { text: 'مَا هُوَ الْحَقُّ؟', translit: 'mā huwa l-ḥaqqu?', gloss: T('O que é a verdade?') },
    { text: 'أَتُحِبُّنِي؟', translit: 'a-tuḥibbunī?', gloss: T('Amas-me?') },
    { text: 'فِي الْمَسِيحِ الَّذِي يُقَوِّينِي', translit: 'fī l-masīḥi lladhī yuqawwīnī', gloss: T('Em Cristo, que me fortalece.') },
  ],
  tables: [
    { caption: T('As palavras de pergunta'), head: [T('Palavra'), T('Sentido'), T('Exemplo')], rows: [['مَنْ (man)', T('quem?'), 'مَنْ أَنْتَ (man anta)'], ['مَا (mā)', T('o que é?'), 'مَا هذَا (mā hādhā)'], ['مَاذَا (mādhā)', T('o quê?'), 'مَاذَا فَعَلْتَ (mādhā faʿalta)'], ['أَيْنَ (ayna)', T('onde?'), 'أَيْنَ الْبَيْتُ (ayna l-baytu)'], ['مَتَى (matā)', T('quando?'), 'مَتَى جِئْتَ (matā jiʾta)'], ['كَيْفَ (kayfa)', T('como?'), 'كَيْفَ عَرَفْتَ (kayfa ʿarafta)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «um homem que veio»?'), options: [T('رَجُلٌ جَاءَ'), T('رَجُلٌ الَّذِي جَاءَ'), T('الرَّجُلُ الَّذِي جَاءَ')], answer: 0, explanation: T('Depois de nome indefinido não se usa {الَّذِي}. A terceira opção é «o homem que veio».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «___ أَنْتَ؟» («onde estás?»)'), answer: ['أين', 'اين'], hint: T('É a pergunta de Deus a Adão.'), explanation: T('{أَيْنَ} pergunta o lugar; o verbo «estar» não aparece.') },
    { kind: 'choose', prompt: T('Em {الْكِتَابُ الَّذِي كَتَبْتُهُ}, a que se refere o {-hu} do verbo?'), options: [T('ao livro'), T('a quem escreveu'), T('a quem lê')], answer: 0, explanation: T('O pronome lembra o objeto, «livro», que ficou na frente.') },
    { kind: 'match', prompt: T('Ligue a pergunta ao sentido.'), pairs: [{ a: 'مَنْ', b: T('quem?') }, { a: 'مَتَى', b: T('quando?') }, { a: 'كَيْفَ', b: T('como?') }, { a: 'لِمَاذَا', b: T('por quê?') }], answer: [0, 1, 2, 3], explanation: T('{لِمَاذَا} é {لِ} «para» mais {مَاذَا} «o quê».') },
  ],
};
