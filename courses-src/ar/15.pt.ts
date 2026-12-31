import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Leitura: João 1:1-5'),
  subtitle: T('فِي الْبَدْءِ كَانَ الْكَلِمَةُ'),
  section: T('Leituras'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Você já tem o que precisa para ler estes cinco versos. Vá devagar, uma frase por vez.

## Verso 1

{فِي الْبَدْءِ كَانَ الْكَلِمَةُ} (fī l-badʾi kāna l-kalimatu) «no princípio era o Verbo». O nome {كَلِمَة} (kalima) é feminino, mas o verbo {كَانَ} (kāna) está no masculino, porque a «Palavra» aqui é uma pessoa, Cristo. {عِنْدَ اللهِ} (ʿinda llāhi) é «junto de Deus». Em {وَكَانَ الْكَلِمَةُ اللهَ} (wa-kāna l-kalimatu llāha), {اللهَ} termina em a: é o que se diz do sujeito, depois de {كَانَ}.

## Verso 3

{بِهِ كَانَ} (bihi kāna) é, ao pé da letra, «por ele foi»: aqui {كَانَ} quer dizer «vir a existir». {لَمْ يَكُنْ شَيْءٌ} (lam yakun shayʾun) nega o passado com a forma cortada: «nada veio a ser». {مِمَّا} (mimmā) junta {مِنْ} (min) e {مَا} (mā): «daquilo que».

## Verso 4

Agora o verbo vai para o feminino, com «vida»: {كَانَتِ الْحَيَاةُ} (kānati l-ḥayātu). O i final só ajuda a ligar o t ao artigo. {نُورَ} termina em a, de novo depois de {كَانَ}: {كَانَتْ نُورَ النَّاسِ} (kānat nūra n-nāsi) «era a luz dos homens».

## Verso 5

{يُضِيءُ} (yuḍīʾu) está no presente: a luz brilha ainda. {لَمْ تُدْرِكْهُ} (lam tudrikhu) vem de {أَدْرَكَ} (adraka) e está no feminino por causa de {الظُّلْمَةُ} (aẓ-ẓulmatu). O {-hu} é o objeto e aponta para {النُّورُ} (an-nūru), masculino em árabe.`),
  vocab: [
    V('بَدْء', 'بدء', '(badʾ) princípio'),
    V('كَلِمَة', 'كلمة', '(kalima) palavra, verbo'),
    V('عِنْدَ', 'عند', '(ʿinda) junto de'),
    V('شَيْء', 'شيء', '(shayʾ) coisa'),
    V('غَيْر', 'غير', '(ghayr) outro que não, sem'),
    V('حَيَاة', 'حياة', '(ḥayāh) vida'),
    V('نَاس', 'ناس', '(nās) gente, homens'),
    V('أَضَاءَ', 'أضاء', '(aḍāʾa) brilhou'),
    V('ظُلْمَة', 'ظلمة', '(ẓulma) trevas'),
    V('أَدْرَكَ', 'أدرك', '(adraka) alcançou, compreendeu'),
  ],
  rules: [
    { n: '1', text: T('Depois de {كَانَ}, o que se diz do sujeito fica no acusativo: {نُورَ}, {اللهَ}.') },
    { n: '2', text: T('{لَمْ} + forma cortada conta o que não aconteceu.') },
    { n: '3', text: T('Um t final sem vogal ganha i antes do artigo: {كَانَتِ الْحَيَاةُ}.') },
  ],
  notes: [
    { label: T('Dois sentidos num verbo'), text: T('{أَدْرَكَ} é «alcançar» e também «compreender». O verso 5 pode dizer que as trevas não venceram a luz ou que não a entenderam. A tradução árabe deixa os dois abertos.') },
  ],
  examples: [
    { text: 'فِي الْبَدْءِ كَانَ الْكَلِمَةُ، وَالْكَلِمَةُ كَانَ عِنْدَ اللهِ', translit: 'fī l-badʾi kāna l-kalimatu, wa-l-kalimatu kāna ʿinda llāhi', gloss: T('No princípio era o Verbo, e o Verbo estava junto de Deus.') },
    { text: 'كُلُّ شَيْءٍ بِهِ كَانَ', translit: 'kullu shayʾin bihi kāna', gloss: T('Tudo veio a existir por ele.') },
    { text: 'فِيهِ كَانَتِ الْحَيَاةُ، وَالْحَيَاةُ كَانَتْ نُورَ النَّاسِ', translit: 'fīhi kānati l-ḥayātu, wa-l-ḥayātu kānat nūra n-nāsi', gloss: T('Nele estava a vida, e a vida era a luz dos homens.') },
    { text: 'وَالظُّلْمَةُ لَمْ تُدْرِكْهُ', translit: 'wa-ẓ-ẓulmatu lam tudrikhu', gloss: T('E as trevas não a alcançaram.') },
  ],
  tables: [
    { caption: T('Os verbos do trecho'), head: [T('Verbo'), T('Sujeito'), T('Tempo')], rows: [['كَانَ (kāna)', 'الْكَلِمَةُ (al-kalimatu)', T('passado')], ['لَمْ يَكُنْ (lam yakun)', 'شَيْءٌ (shayʾun)', T('passado negado')], ['كَانَتْ (kānat)', 'الْحَيَاةُ (al-ḥayātu)', T('passado, feminino')], ['يُضِيءُ (yuḍīʾu)', 'النُّورُ (an-nūru)', T('presente')], ['لَمْ تُدْرِكْ (lam tudrik)', 'الظُّلْمَةُ (aẓ-ẓulmatu)', T('passado negado, feminino')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que o verbo está no masculino em {فِي الْبَدْءِ كَانَ الْكَلِمَةُ}?'), options: [T('Porque a Palavra é Cristo'), T('Porque {كَلِمَة} é um nome masculino'), T('Porque {كَانَ} não tem feminino')], answer: 0, explanation: T('O nome é feminino, mas o verbo segue a pessoa de quem se fala. O feminino de {كَانَ} aparece no verso 4.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete o verso 5: «وَالنُّورُ ___ فِي الظُّلْمَةِ» («brilha»)'), answer: 'يضيء', hint: T('Presente, «ele», do verbo {أَضَاءَ}.'), explanation: T('{يُضِيءُ} é o presente de {أَضَاءَ}, com {ي} no começo porque «luz» é masculino.') },
    { kind: 'choose', prompt: T('Em {لَمْ تُدْرِكْهُ}, a que se refere o {-hu} final?'), options: [T('à luz'), T('às trevas'), T('à vida')], answer: 0, explanation: T('{-hu} é masculino, como {النُّورُ}. «Trevas» e «vida» são femininos em árabe.') },
    { kind: 'match', prompt: T('Ligue o árabe ao sentido.'), pairs: [{ a: 'فِي الْبَدْءِ', b: T('no princípio') }, { a: 'عِنْدَ اللهِ', b: T('junto de Deus') }, { a: 'نُورُ النَّاسِ', b: T('a luz dos homens') }, { a: 'كُلُّ شَيْءٍ', b: T('toda coisa') }], answer: [0, 1, 2, 3], explanation: T('Em todas, o último nome está no genitivo, com final i.') },
  ],
};
