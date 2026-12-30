import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('«Se»: três tipos de condição'),
  subtitle: T('إِنْ، إِذَا، لَوْ'),
  section: T('As palavras pequenas'),
  bibleRef: ['JHN.14.15', 'JHN.11.21', 'ROM.8.31', 'JHN.14.28'],
  body: C(`O árabe escolhe a palavra «se» conforme a chance de a coisa acontecer.

## {إِنْ}: pode ser ou não

{إِنْ} (in) deixa a questão aberta. O verbo vem na forma cortada, nas duas partes, {إِنْ تَكْتُبْ أَقْرَأْ} (in taktub aqraʾ) «se escreveres, eu leio», ou no passado, {إِنْ كَتَبْتَ قَرَأْتُ} (in katabta qaraʾtu), com o mesmo sentido. Depois de {إِنْ} o passado não fala de ontem; só põe a condição.

## {إِذَا}: quando, se

{إِذَا} (idhā) espera que a coisa aconteça: {إِذَا جَاءَ الْمَلِكُ} (idhā jāʾa l-maliku) «quando o rei vier». O verbo costuma estar no passado, com sentido de futuro.

## {لَوْ}: não foi assim

{لَوْ} (law) imagina o que não é ou não foi: {لَوْ كُنْتَ} (law kunta) «se tu fosses, se tivesses sido». A resposta muitas vezes começa com {لَ} (la): {لَوْ جَاءَ لَرَأَيْتُهُ} (law jāʾa la-raʾaytuhu) «se ele tivesse vindo, eu o teria visto».

## O {فَ} da resposta

Se a resposta é uma ordem, uma pergunta ou uma frase sem verbo, ela costuma começar com {فَ} (fa): em João 14:15, {فَاحْفَظُوا} (fa-ḥfaẓū) «então guardai».

## {مَنْ}: quem quer que

{مَنْ} (man) também abre condição: «quem fizer isto».`),
  vocab: [
    V('إِنْ', 'إن', '(in) se (aberto)'),
    V('إِذَا', 'إذا', '(idhā) quando, se'),
    V('لَوْ', 'لو', '(law) se (irreal)'),
    V('حَفِظَ', 'حفظ', '(ḥafiẓa) guardou'),
    V('وَصِيَّة', 'وصية', '(waṣiyya) mandamento'),
    V('مَاتَ', 'مات', '(māta) morreu'),
    V('عَطِشَ', 'عطش', '(ʿaṭisha) teve sede'),
    V('فَرِحَ', 'فرح', '(fariḥa) alegrou-se'),
    V('قَرَأَ', 'قرأ', '(qaraʾa) leu'),
    V('سَيِّد', 'سيد', '(sayyid) senhor'),
  ],
  rules: [
    { n: '1', text: T('{إِنْ}: possível. {إِذَا}: esperado. {لَوْ}: irreal.') },
    { n: '2', text: T('Depois de {إِنْ} e {إِذَا}, o passado costuma ter sentido de presente ou futuro.') },
    { n: '3', text: T('Ordem, pergunta ou frase sem verbo na resposta: {فَ}.') },
  ],
  notes: [
    { label: T('A frase de Marta'), text: T('Em João 11:21 a resposta é {لَمْ يَمُتْ أَخِي} (lam yamut akhī) «meu irmão não teria morrido». O {لَوْ} do começo avisa que isso não aconteceu: Lázaro morreu.') },
  ],
  examples: [
    { text: 'إِنْ كُنْتُمْ تُحِبُّونَنِي فَاحْفَظُوا وَصَايَايَ', translit: 'in kuntum tuḥibbūnanī fa-ḥfaẓū waṣāyāya', gloss: T('Se me amais, guardai os meus mandamentos.') },
    { text: 'لَوْ كُنْتَ ههُنَا لَمْ يَمُتْ أَخِي', translit: 'law kunta hāhunā lam yamut akhī', gloss: T('Se tivesses estado aqui, meu irmão não teria morrido.') },
    { text: 'إِنْ كَانَ اللهُ مَعَنَا، فَمَنْ عَلَيْنَا؟', translit: 'in kāna llāhu maʿanā, fa-man ʿalaynā?', gloss: T('Se Deus está conosco, quem está contra nós?') },
    { text: 'لَوْ كُنْتُمْ تُحِبُّونَنِي لَكُنْتُمْ تَفْرَحُونَ', translit: 'law kuntum tuḥibbūnanī la-kuntum tafraḥūna', gloss: T('Se me amásseis, vós vos alegraríeis.') },
  ],
  tables: [
    { caption: T('As três palavras'), head: [T('Palavra'), T('Ideia'), T('Verbo depois dela')], rows: [['إِنْ (in)', T('possível'), T('forma cortada ou passado')], ['إِذَا (idhā)', T('esperado'), T('em geral passado')], ['لَوْ (law)', T('irreal'), T('em geral passado')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em «se tivesses estado aqui», qual palavra abre a frase árabe de João 11:21?'), options: [T('إِنْ'), T('لَوْ'), T('إِذَا')], answer: 1, explanation: T('A condição não se cumpriu: Jesus não estava lá. É o caso de {لَوْ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o «se» que deixa a questão aberta: «___ كَانَ اللهُ مَعَنَا» («se Deus está conosco»)'), answer: ['إن', 'ان'], hint: T('Duas letras; não é a condição irreal.'), explanation: T('É o começo da pergunta de Romanos 8:31, com {إِنْ}.') },
    { kind: 'choose', prompt: T('Por que João 14:15 põe {فَ} antes de «guardai»?'), options: [T('Porque a frase é irreal'), T('Porque a resposta é uma ordem'), T('Porque o verbo está no passado')], answer: 1, explanation: T('Ordem, pergunta e frase sem verbo pedem {فَ} na resposta.') },
    { kind: 'match', prompt: T('Ligue a palavra à ideia.'), pairs: [{ a: 'إِنْ', b: T('pode ser ou não') }, { a: 'إِذَا', b: T('espera-se que aconteça') }, { a: 'لَوْ', b: T('não foi assim') }, { a: 'مَنْ', b: T('quem quer que') }], answer: [0, 1, 2, 3], explanation: T('As quatro abrem uma condição, cada uma com um grau de certeza ou com uma pessoa.') },
  ],
};
