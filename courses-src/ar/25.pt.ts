import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('A voz passiva'),
  subtitle: T('كُتِبَ، يُكْتَبُ'),
  section: T('O verbo'),
  bibleRef: ['JHN.20.31', 'MAT.7.7', '1CO.15.4', 'MAT.5.7'],
  body: C(`O árabe faz a passiva trocando vogais, sem verbo auxiliar. As consoantes ficam iguais.

## Passado: u, i

{كَتَبَ} (kataba) «escreveu» vira {كُتِبَ} (kutiba) «foi escrito». Nos derivados vale o mesmo: {أَرْسَلَ} (arsala), {أُرْسِلَ} (ursila) «foi enviado»; {عَلَّمَ} (ʿallama), {عُلِّمَ} (ʿullima) «foi ensinado». As vogais vêm antes da última letra: u no começo, i no fim.

## Presente: u, a

{يَكْتُبُ} (yaktubu) «escreve» vira {يُكْتَبُ} (yuktabu) «é escrito». Também {يُفْتَحُ} (yuftaḥu) «é aberto».

## Letra fraca

{قَالَ} (qāla) «disse» vira {قِيلَ} (qīla) «foi dito», e no presente {يُقَالُ} (yuqālu) «é dito, diz-se».

## O sujeito

O que era objeto passa a sujeito e termina em u: {كُتِبَ الْكِتَابُ} (kutiba l-kitābu) «o livro foi escrito». O verbo concorda com ele em gênero: {كُتِبَتْ} (kutibat) «ela foi escrita».

A passiva costuma calar quem agiu. Se ele importa, o árabe prefere a frase ativa.

## Fato ou estado

{كُتِبَ} conta o que aconteceu: «foi escrito». {مَكْتُوبٌ} (maktūbun) diz como a coisa está: «está escrito».`),
  vocab: [
    V('وَلَدَ', 'ولد', '(walada) gerou, deu à luz'),
    V('دَفَنَ', 'دفن', '(dafana) sepultou'),
    V('فَتَحَ', 'فتح', '(fataḥa) abriu'),
    V('رَحِمَ', 'رحم', '(raḥima) teve misericórdia'),
    V('خَلَقَ', 'خلق', '(khalaqa) criou'),
    V('دَفَعَ', 'دفع', '(dafaʿa) entregou'),
    V('قَرَعَ', 'قرع', '(qaraʿa) bateu à porta'),
    V('حَسَبَ', 'حسب', '(ḥasaba) conforme'),
    V('قَبْر', 'قبر', '(qabr) sepulcro'),
    V('ثَالِث', 'ثالث', '(thālith) terceiro'),
  ],
  rules: [
    { n: '1', text: T('Passiva no passado: u no começo, i antes da última letra.') },
    { n: '2', text: T('Passiva no presente: u no começo, a antes da última letra.') },
    { n: '3', text: T('O antigo objeto vira sujeito, no nominativo.') },
  ],
  notes: [
    { label: T('Uma passiva escondida'), text: T('«Nasceu» em árabe é passiva: {وُلِدَ} (wulida), ao pé da letra «foi gerado, foi dado à luz». É a palavra do anjo em Lucas 2:11.') },
  ],
  examples: [
    { text: 'وَأَمَّا هذِهِ فَقَدْ كُتِبَتْ لِتُؤْمِنُوا', translit: 'wa-ammā hādhihi fa-qad kutibat li-tuʾminū', gloss: T('Mas estas coisas foram escritas para que creiais.') },
    { text: 'اِقْرَعُوا يُفْتَحْ لَكُمْ', translit: 'iqraʿū yuftaḥ lakum', gloss: T('Batei, e vos será aberto.') },
    { text: 'وَأَنَّهُ دُفِنَ', translit: 'wa-annahu dufina', gloss: T('E que ele foi sepultado.') },
    { text: 'طُوبَى لِلرُّحَمَاءِ، لِأَنَّهُمْ يُرْحَمُونَ', translit: 'ṭūbā li-r-ruḥamāʾi, li-annahum yurḥamūna', gloss: T('Felizes os misericordiosos, porque serão tratados com misericórdia.') },
  ],
  tables: [
    { caption: T('Ativa e passiva'), head: [T('Ativa, passado'), T('Passiva, passado'), T('Passiva, presente')], rows: [['كَتَبَ (kataba)', 'كُتِبَ (kutiba)', 'يُكْتَبُ (yuktabu)'], ['فَتَحَ (fataḥa)', 'فُتِحَ (futiḥa)', 'يُفْتَحُ (yuftaḥu)'], ['دَفَنَ (dafana)', 'دُفِنَ (dufina)', 'يُدْفَنُ (yudfanu)'], ['أَرْسَلَ (arsala)', 'أُرْسِلَ (ursila)', 'يُرْسَلُ (yursalu)'], ['عَلَّمَ (ʿallama)', 'عُلِّمَ (ʿullima)', 'يُعَلَّمُ (yuʿallamu)'], ['قَالَ (qāla)', 'قِيلَ (qīla)', 'يُقَالُ (yuqālu)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual forma quer dizer «foi aberto»?'), options: [T('فَتَحَ'), T('فُتِحَ'), T('يُفْتَحُ')], answer: 1, explanation: T('No passado passivo as vogais são u, i. {يُفْتَحُ} é presente, «é aberto».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «foi dito», a passiva de {قَالَ}: ___'), answer: 'قيل', hint: T('A vogal longa muda para ī.'), explanation: T('No verbo com letra fraca no meio, u e i se fundem em ī: {قِيلَ}.') },
    { kind: 'choose', prompt: T('Em {كُتِبَ الْكِتَابُ}, por que {الْكِتَابُ} termina em u?'), options: [T('Porque é o objeto'), T('Porque é o sujeito da passiva'), T('Porque é quem escreveu')], answer: 1, explanation: T('Na passiva, o que recebe a ação ocupa o lugar do sujeito.') },
    { kind: 'match', prompt: T('Ligue a ativa à passiva.'), pairs: [{ a: 'خَلَقَ', b: 'خُلِقَ' }, { a: 'أَرْسَلَ', b: 'أُرْسِلَ' }, { a: 'عَلَّمَ', b: 'عُلِّمَ' }, { a: 'يَكْتُبُ', b: 'يُكْتَبُ' }], answer: [0, 1, 2, 3], explanation: T('Mudam só as vogais; as consoantes são as mesmas.') },
  ],
};
