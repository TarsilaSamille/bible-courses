import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Leitura: o Pai-Nosso'),
  subtitle: T('أَبَانَا الَّذِي فِي السَّمَاوَاتِ'),
  section: T('Leituras'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`Leia o texto em Mateus 6:9-13. Quase toda a gramática dele você já viu.

## O chamado

{أَبَانَا} (abānā) «Pai nosso»: ao chamar alguém com possuidor colado, o nome vai para o acusativo, e {أَب} alonga a vogal: {أَبَا}. {الَّذِي فِي السَّمَاوَاتِ} (alladhī fī s-samāwāti) é «que estás nos céus», sem verbo «estar».

## Três desejos

Os três começam com {لِ} (li) e a forma cortada. {لِيَتَقَدَّسِ اسْمُكَ} (li-yataqaddasi smuka) «santificado seja o teu nome»: o i final só liga ao alif seguinte. {لِيَأْتِ مَلَكُوتُكَ} (li-yaʾti malakūtuka) «venha o teu reino»: o verbo é {أَتَى} (atā) «vir», e a letra fraca do fim caiu. {لِتَكُنْ مَشِيئَتُكَ} (li-takun mashīʾatuka) «seja feita a tua vontade»: o {تَ} é de «ela», porque «vontade» é feminino.

## O pão

{خُبْزَنَا} (khubzanā) «o nosso pão» vem na frente para dar destaque, mas é objeto: por isso o a. {كَفَافَنَا} (kafāfanā), «o que nos basta», explica o pão. O verbo é {أَعْطِنَا} (aʿṭinā) «dá-nos».

## Os pedidos finais

{اغْفِرْ لَنَا} (ighfir lanā) «perdoa-nos» é ordem; {نَغْفِرُ} (naghfiru) «perdoamos» é presente, com {نَ}. {لَا تُدْخِلْنَا} (lā tudkhilnā) «não nos faças entrar» é proibição. {نَجِّنَا} (najjinā) «livra-nos» é ordem, e {الشِّرِّيرِ} (ash-shirrīri) é «o maligno».`),
  vocab: [
    V('أَتَى', 'أتى', '(atā) veio'),
    V('مَلَكُوت', 'ملكوت', '(malakūt) reino'),
    V('مَشِيئَة', 'مشيئة', '(mashīʾa) vontade'),
    V('أَعْطَى', 'أعطى', '(aʿṭā) deu'),
    V('غَفَرَ', 'غفر', '(ghafara) perdoou'),
    V('ذَنْب', 'ذنب', '(dhanb) culpa, pecado'),
    V('تَجْرِبَة', 'تجربة', '(tajriba) tentação, prova'),
    V('شِرِّير', 'شرير', '(shirrīr) maligno, mau'),
    V('قُوَّة', 'قوة', '(quwwa) poder, força'),
    V('مَجْد', 'مجد', '(majd) glória'),
  ],
  rules: [
    { n: '1', text: T('Desejo na terceira pessoa: {لِ} + forma cortada.') },
    { n: '2', text: T('O objeto pode vir antes do verbo; o final a o denuncia.') },
    { n: '3', text: T('Final {-nā}: «nosso» no nome, «nos» no verbo.') },
  ],
  notes: [
    { label: T('A frase de encerramento'), text: T('Em «porque teu é o reino» lemos {لَكَ الْمُلْكَ} (laka l-mulka): {لَكَ} vem primeiro, e {الْمُلْكَ} termina em a por causa de {أَنَّ} (anna) «que, porque», que põe no acusativo o nome da sua frase.') },
  ],
  examples: [
    { text: 'أَبَانَا الَّذِي فِي السَّمَاوَاتِ، لِيَتَقَدَّسِ اسْمُكَ', translit: 'abānā lladhī fī s-samāwāti, li-yataqaddasi smuka', gloss: T('Pai nosso que estás nos céus, santificado seja o teu nome.') },
    { text: 'لِيَأْتِ مَلَكُوتُكَ. لِتَكُنْ مَشِيئَتُكَ', translit: 'li-yaʾti malakūtuka. li-takun mashīʾatuka', gloss: T('Venha o teu reino. Seja feita a tua vontade.') },
    { text: 'خُبْزَنَا كَفَافَنَا أَعْطِنَا الْيَوْمَ', translit: 'khubzanā kafāfanā aʿṭinā l-yawma', gloss: T('O nosso pão, o que nos basta, dá-nos hoje.') },
    { text: 'وَاغْفِرْ لَنَا ذُنُوبَنَا كَمَا نَغْفِرُ نَحْنُ أَيْضًا لِلْمُذْنِبِينَ إِلَيْنَا', translit: 'wa-ghfir lanā dhunūbanā kamā naghfiru naḥnu ayḍan li-l-mudhnibīna ilaynā', gloss: T('E perdoa-nos as nossas culpas, como também nós perdoamos aos que nos ofendem.') },
  ],
  tables: [
    { caption: T('Os verbos da oração'), head: [T('No texto'), T('Dicionário'), T('Forma')], rows: [['لِيَتَقَدَّسْ (li-yataqaddas)', 'تَقَدَّسَ (taqaddasa)', T('desejo')], ['لِيَأْتِ (li-yaʾti)', 'أَتَى (atā)', T('desejo')], ['أَعْطِنَا (aʿṭinā)', 'أَعْطَى (aʿṭā)', T('ordem')], ['اغْفِرْ (ighfir)', 'غَفَرَ (ghafara)', T('ordem')], ['لَا تُدْخِلْنَا (lā tudkhilnā)', 'أَدْخَلَ (adkhala)', T('proibição')], ['نَجِّنَا (najjinā)', 'نَجَّى (najjā)', T('ordem')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que {خُبْزَنَا} tem a antes de {-nā}?'), options: [T('É o sujeito da frase'), T('Vem depois de preposição'), T('É o objeto de «dá-nos»')], answer: 2, explanation: T('O pão é o que se pede. Mesmo na frente do verbo, o objeto fica no acusativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «لِيَأْتِ ___» («venha o teu reino»)'), answer: 'ملكوتك', hint: T('«Reino» é {مَلَكُوت}; cole «teu» no fim.'), explanation: T('{-ka} é «teu», dito a um homem ou a Deus: {مَلَكُوتُكَ}.') },
    { kind: 'choose', prompt: T('Qual destas formas é uma proibição?'), options: [T('اغْفِرْ لَنَا'), T('نَجِّنَا'), T('لَا تُدْخِلْنَا')], answer: 2, explanation: T('{لَا} + forma cortada proíbe. As outras duas são ordens.') },
    { kind: 'match', prompt: T('Ligue o árabe ao sentido.'), pairs: [{ a: 'لِتَكُنْ مَشِيئَتُكَ', b: T('seja feita a tua vontade') }, { a: 'اغْفِرْ لَنَا', b: T('perdoa-nos') }, { a: 'نَجِّنَا', b: T('livra-nos') }, { a: 'أَبَانَا', b: T('Pai nosso') }], answer: [0, 1, 2, 3], explanation: T('O final {-nā} aparece em três delas: «nos» ou «nosso».') },
  ],
};
