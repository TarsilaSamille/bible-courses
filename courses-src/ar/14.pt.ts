import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Dizer «não»: لَا، لَمْ، لَنْ'),
  subtitle: T('لَا يَكْتُبُ، لَمْ يَكْتُبْ، لَنْ يَكْتُبَ'),
  section: T('O verbo'),
  bibleRef: ['JHN.1.7', 'JHN.1.10', 'JHN.10.28', 'PSA.23.4'],
  body: C(`O presente tem três finais possíveis, e a palavra que vem antes escolhe qual deles se usa.

## As três formas

Com u, a forma comum: {يَكْتُبُ} (yaktubu) «escreve». Com a, a forma do que se quer ou se espera, o subjuntivo: {يَكْتُبَ} (yaktuba). Sem vogal, a forma cortada, o jussivo: {يَكْتُبْ} (yaktub).

## Três maneiras de negar

{لَا} (lā) + forma comum nega o presente: {لَا يَكْتُبُ} (lā yaktubu) «não escreve».

{لَمْ} (lam) + forma cortada nega o passado, embora o verbo pareça presente: {لَمْ يَكْتُبْ} (lam yaktub) «não escreveu».

{لَنْ} (lan) + forma em a nega o futuro: {لَنْ يَكْتُبَ} (lan yaktuba) «não escreverá».

O passado também se nega com {مَا} (mā): {مَا كَتَبَ} (mā kataba) «não escreveu».

## O que mais pede a forma em a

{أَنْ} (an) «que», {لِ} (li) «para» e {لِكَيْ} (li-kay) «para que»: depois delas o verbo termina em a.

## Os finais com n

{-ūna} e {-īna} perdem o n tanto na forma em a como na cortada: {يَكْتُبُونَ} (yaktubūna), {يَكْتُبُوا} (yaktubū), com um alif mudo.

## Vogal longa

Na forma cortada, o ū de {يَكُونُ} (yakūnu) encurta: {لَمْ يَكُنْ} (lam yakun) «não era».`),
  vocab: [
    V('لَا', 'لا', '(lā) não'),
    V('لَمْ', 'لم', '(lam) não (no passado)'),
    V('لَنْ', 'لن', '(lan) não (no futuro)'),
    V('مَا', 'ما', '(mā) não; o que'),
    V('أَنْ', 'أن', '(an) que'),
    V('خَافَ', 'خاف', '(khāfa) temeu'),
    V('شَرّ', 'شر', '(sharr) mal'),
    V('هَلَكَ', 'هلك', '(halaka) pereceu'),
    V('أَبَد', 'أبد', '(abad) eternidade'),
    V('شَهِدَ', 'شهد', '(shahida) deu testemunho'),
  ],
  rules: [
    { n: '1', text: T('{لَا} + final u: presente. {لَمْ} + sem vogal: passado. {لَنْ} + final a: futuro.') },
    { n: '2', text: T('Depois de {أَنْ} e {لِكَيْ} o verbo termina em a.') },
    { n: '3', text: T('{-ūna} vira {-ū} depois de {لَمْ}, {لَنْ} e {أَنْ}.') },
  ],
  notes: [
    { label: T('Presente na forma, passado no sentido'), text: T('João 1:10 diz {لَمْ يَعْرِفْهُ} (lam yaʿrifhu) «não o conheceu». Quem traduz só o verbo lê «conhece»; é o {لَمْ} que leva a ação para o passado.') },
  ],
  examples: [
    { text: 'وَلَمْ يَعْرِفْهُ الْعَالَمُ', translit: 'wa-lam yaʿrifhu l-ʿālamu', gloss: T('E o mundo não o conheceu.') },
    { text: 'وَلَنْ تَهْلِكَ إِلَى الْأَبَدِ', translit: 'wa-lan tahlika ilā l-abadi', gloss: T('E elas não perecerão para sempre.') },
    { text: 'لَا أَخَافُ شَرًّا', translit: 'lā akhāfu sharran', gloss: T('Não temo mal algum.') },
    { text: 'لِيَشْهَدَ لِلنُّورِ', translit: 'li-yashhada li-n-nūri', gloss: T('Para dar testemunho da luz.') },
  ],
  tables: [
    { caption: T('As três formas do presente'), head: [T('Pessoa'), T('Comum (u)'), T('Subjuntivo (a)'), T('Jussivo (cortada)')], rows: [[T('ele'), 'يَكْتُبُ (yaktubu)', 'يَكْتُبَ (yaktuba)', 'يَكْتُبْ (yaktub)'], [T('eu'), 'أَكْتُبُ (aktubu)', 'أَكْتُبَ (aktuba)', 'أَكْتُبْ (aktub)'], [T('eles'), 'يَكْتُبُونَ (yaktubūna)', 'يَكْتُبُوا (yaktubū)', 'يَكْتُبُوا (yaktubū)'], [T('tu (mulher)'), 'تَكْتُبِينَ (taktubīna)', 'تَكْتُبِي (taktubī)', 'تَكْتُبِي (taktubī)'], [T('ele era'), 'يَكُونُ (yakūnu)', 'يَكُونَ (yakūna)', 'يَكُنْ (yakun)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «ele não escreveu»?'), options: [T('لَنْ يَكْتُبَ'), T('لَا يَكْتُبُ'), T('لَمْ يَكْتُبْ')], answer: 2, explanation: T('{لَمْ} nega o passado. {لَنْ} nega o futuro, e {لَا} o presente.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: {___ يَكْتُبَ} («ele não escreverá»)'), answer: 'لن', hint: T('É a negação do futuro; o verbo termina em a.'), explanation: T('O final a e o sentido futuro pedem {لَنْ}.') },
    { kind: 'choose', prompt: T('Em {لَمْ يَعْرِفْهُ}, a ação acontece em que tempo?'), options: [T('no presente'), T('no futuro'), T('no passado')], answer: 2, explanation: T('O verbo tem forma de presente, mas {لَمْ} lhe dá sentido de passado.') },
    { kind: 'match', prompt: T('Ligue a palavra ao que ela nega.'), pairs: [{ a: 'لَمْ يَكْتُبْ', b: T('passado') }, { a: 'لَنْ يَكْتُبَ', b: T('futuro') }, { a: 'لَا يَكْتُبُ', b: T('presente') }, { a: 'لَيْسَ مَلِكًا', b: T('frase sem verbo') }], answer: [0, 1, 2, 3], explanation: T('{لَيْسَ} nega a frase «ele é rei»; as outras três negam um verbo.') },
  ],
};
