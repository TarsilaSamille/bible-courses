import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Leitura final: o Salmo 23'),
  subtitle: T('الرَّبُّ رَاعِيَّ'),
  section: T('Leituras'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`Abra o salmo e siga verso a verso. Quase toda a gramática dele você já viu em alguma lição.

## Versos 1 a 3: «ele»

{الرَّبُّ رَاعِيَّ} (ar-rabbu rāʿiyya) é frase sem verbo. {رَاعٍ} (rāʿin) «pastor», quem apascenta, recebe «meu» e fica {رَاعِيَّ}. Depois vem {لَا يُعْوِزُنِي شَيْءٌ} (lā yuʿwizunī shayʾun), ao pé da letra «nada me falta»: {شَيْءٌ} é o sujeito.

{يُرْبِضُنِي} (yurbiḍunī) «faz-me deitar» e {يُورِدُنِي} (yūridunī) «leva-me às águas» são forma IV: começam com {يُ} e «fazem com que». {مَرَاعٍ خُضْرٍ} (marāʿin khuḍrin) são «pastos verdes», dois plurais quebrados. {يَرُدُّ نَفْسِي} (yaruddu nafsī) tem letra dobrada, e {يَهْدِينِي} (yahdīnī) «guia-me» tem letra fraca no fim.

## Verso 4: «tu»

{إِذَا سِرْتُ} (idhā sirtu) «quando eu andar»: passado com sentido de futuro. O salmista deixa de falar sobre Deus e fala com ele: {أَنْتَ مَعِي} (anta maʿī) «tu estás comigo». {عَصَاكَ وَعُكَّازُكَ} (ʿaṣāka wa-ʿukkāzuka) «a tua vara e o teu cajado» são dois, e o verbo vai para o dual: {يُعَزِّيَانِنِي} (yuʿazziyāninī) «me consolam».

## Versos 5 e 6

{تُرَتِّبُ} (turattibu) «preparas» e {مَسَحْتَ} (masaḥta) «ungiste» continuam no «tu». {كَأْسِي رَيَّا} (kaʾsī rayyā) «o meu cálice transborda» concorda no feminino. No fim, {خَيْرٌ وَرَحْمَةٌ} (khayrun wa-raḥmatun) «bondade e misericórdia» são dois outra vez: {يَتْبَعَانِنِي} (yatbaʿāninī) «me seguem». E {أَسْكُنُ} (askunu) «habito» fecha o salmo.`),
  vocab: [
    V('رَاعٍ', 'راع', '(rāʿin) pastor'),
    V('مِيَاه', 'ماء', '(miyāh) águas'),
    V('رَاحَة', 'راحة', '(rāḥa) descanso'),
    V('هَدَى', 'هدى', '(hadā) guiou'),
    V('وَادٍ', 'واد', '(wādin) vale'),
    V('ظِلّ', 'ظل', '(ẓill) sombra'),
    V('مَوْت', 'موت', '(mawt) morte'),
    V('عَصًا', 'عصا', '(ʿaṣan) vara'),
    V('مَائِدَة', 'مائدة', '(māʾida) mesa'),
    V('كَأْس', 'كأس', '(kaʾs) cálice, copo'),
    V('رَحْمَة', 'رحمة', '(raḥma) misericórdia'),
    V('سَكَنَ', 'سكن', '(sakana) habitou'),
  ],
  rules: [
    { n: '1', text: T('Dois sujeitos antes do verbo pedem verbo no dual: {يَتْبَعَانِنِي}.') },
    { n: '2', text: T('«Me» no verbo é {-nī}; «meu» no nome é {-ī}.') },
    { n: '3', text: T('Depois de {إِذَا}, o passado fala do que se espera.') },
  ],
  notes: [
    { label: T('De «ele» para «tu»'), text: T('A mudança acontece no meio do verso 4, no ponto mais escuro do caminho. Em árabe ela se vê nas letras: {يَهْدِينِي} começa com {يَ}, «ele», e {تُرَتِّبُ} com {تُ}, «tu».') },
  ],
  examples: [
    { text: 'الرَّبُّ رَاعِيَّ فَلَا يُعْوِزُنِي شَيْءٌ', translit: 'ar-rabbu rāʿiyya fa-lā yuʿwizunī shayʾun', gloss: T('O Senhor é meu pastor; nada me falta.') },
    { text: 'لِأَنَّكَ أَنْتَ مَعِي', translit: 'li-annaka anta maʿī', gloss: T('Porque tu estás comigo.') },
    { text: 'مَسَحْتَ بِالدُّهْنِ رَأْسِي', translit: 'masaḥta bi-d-duhni raʾsī', gloss: T('Ungiste com óleo a minha cabeça.') },
    { text: 'وَأَسْكُنُ فِي بَيْتِ الرَّبِّ إِلَى مَدَى الْأَيَّامِ', translit: 'wa-askunu fī bayti r-rabbi ilā madā l-ayyāmi', gloss: T('E habito na casa do Senhor por todo o correr dos dias.') },
  ],
  tables: [
    { caption: T('Os verbos do salmo'), head: [T('Verso'), T('Verbo'), T('Quem'), T('Sentido')], rows: [['1', 'يُعْوِزُنِي (yuʿwizunī)', T('nada'), T('falta-me')], ['2', 'يُرْبِضُنِي (yurbiḍunī)', T('o Senhor'), T('faz-me deitar')], ['3', 'يَهْدِينِي (yahdīnī)', T('o Senhor'), T('guia-me')], ['4', 'لَا أَخَافُ (lā akhāfu)', T('eu'), T('não temo')], ['4', 'يُعَزِّيَانِنِي (yuʿazziyāninī)', T('vara e cajado'), T('consolam-me')], ['5', 'تُرَتِّبُ (turattibu)', T('tu'), T('preparas')], ['6', 'يَتْبَعَانِنِي (yatbaʿāninī)', T('bondade e misericórdia'), T('seguem-me')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {لَا يُعْوِزُنِي شَيْءٌ}, qual é o papel de {شَيْءٌ}?'), options: [T('objeto'), T('sujeito'), T('depois de preposição')], answer: 1, explanation: T('O final {-un} é do nominativo: é a «coisa» que falta. O {-nī} é o objeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete o verso 1: «الرَّبُّ ___» («o Senhor é meu pastor»)'), answer: 'راعي', hint: T('De {رَاعٍ}, com «meu» no fim.'), explanation: T('O ī do nome e o {-ī} de «meu» se juntam em {رَاعِيَّ}.') },
    { kind: 'choose', prompt: T('Por que {يُعَزِّيَانِنِي} está no dual?'), options: [T('Porque fala com duas pessoas'), T('Porque a vara e o cajado são dois'), T('Porque a ação se repete')], answer: 1, explanation: T('O verbo concorda com as duas coisas citadas antes dele.') },
    { kind: 'match', prompt: T('Ligue o árabe ao sentido.'), pairs: [{ a: 'يَرُدُّ نَفْسِي', b: T('restaura a minha alma') }, { a: 'لَا أَخَافُ شَرًّا', b: T('não temo mal algum') }, { a: 'أَنْتَ مَعِي', b: T('tu estás comigo') }, { a: 'كُلَّ أَيَّامِ حَيَاتِي', b: T('todos os dias da minha vida') }], answer: [0, 1, 2, 3], explanation: T('O {-ī} de «meu, comigo» volta em três das frases.') },
  ],
};
