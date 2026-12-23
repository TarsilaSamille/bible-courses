import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Leitura final: Marcos 4:35-41'),
  subtitle: T('Γιατί φοβάστε; Δεν έχετε πίστη;'),
  section: T('Leituras'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`A tempestade acalmada junta quase tudo o que vimos. Leia o texto antigo ao lado das frases modernas, escritas para esta lição.

## O convite

{διέλθωμεν εἰς τὸ πέραν} «passemos para o outro lado» é um convite com «nós». Hoje: {Ας περάσουμε απέναντι}.

## A tempestade

O texto antigo conta com o presente, {γίνεται λαῖλαψ μεγάλη ἀνέμου} «levanta-se uma grande tempestade de vento». Hoje se diria no passado: {Έγινε μια μεγάλη καταιγίδα}. Jesus dormia: {κοιμόταν}, imperfeito de {κοιμάμαι}, a cena de fundo.

## A ordem

{σιώπα, πεφίμωσο} «cala-te, aquieta-te» são duas ordens a uma só: o mar. Em grego de hoje: {Σώπα, ησύχασε!}. O resultado vem no aoristo: {ἐκόπασεν ὁ ἄνεμος} «o vento cessou», hoje {Ο άνεμος σταμάτησε}.

## As perguntas

{τί δειλοί ἐστε οὕτως;} «por que sois tão medrosos?». Aqui {τί} é «por quê»; hoje se diz {γιατί}: {Γιατί φοβάστε;}

## Quem é este

{τίς ἄρα οὗτός ἐστιν} «quem é, então, este?»: {τίς} é {ποιος}, e {οὗτος} é {αυτός}. {Ποιος είναι λοιπόν αυτός;}`),
  vocab: [
    V('άνεμος', 'άνεμος', 'vento'),
    V('κύμα', 'κύμα', 'onda'),
    V('καταιγίδα', 'καταιγίδα', 'tempestade'),
    V('πλοίο', 'πλοίο', 'barco, navio'),
    V('απέναντι', 'απέναντι', 'do outro lado'),
    V('περνάω', 'περνάω', 'passar, atravessar'),
    V('σταματάω', 'σταματάω', 'parar'),
    V('γαλήνη', 'γαλήνη', 'calmaria'),
    V('ησυχάζω', 'ησυχάζω', 'aquietar-se'),
    V('υπακούω', 'υπακούω', 'obedecer'),
    V('ξυπνάω', 'ξυπνάω', 'acordar'),
  ],
  rules: [
    { n: '1', text: T('Cena de fundo: imperfeito, {κοιμόταν}. Fato: aoristo, {σταμάτησε}.') },
    { n: '2', text: T('Convite com «nós»: {ας} + verbo na forma de «nós», em geral {-ουμε}.') },
    { n: '3', text: T('Antigo {τίς} «quem» é hoje {ποιος}; antigo {τί} «por quê» é hoje {γιατί}.') },
  ],
  notes: [
    { label: T('O imperfeito dos verbos em -μαι'), text: T('Os finais são {-όμουν}, {-όσουν}, {-όταν}, {-όμασταν}, {-όσασταν}, {-ονταν} (nos verbos como {φοβάμαι}, {-όνταν}): {κοιμόμουν} «eu dormia», {φοβόταν} «ele tinha medo», {έρχονταν} «eles vinham».') },
  ],
  examples: [
    { text: 'ἐγένετο γαλήνη μεγάλη', translit: 'eyéneto ghalíni megháli', gloss: T('Grego antigo: Houve grande calmaria.') },
    { text: 'Ο άνεμος σταμάτησε και έγινε μεγάλη γαλήνη.', translit: 'o ánemos stamátise ke éyine megháli ghalíni', gloss: T('Grego de hoje: O vento parou, e houve grande calmaria.') },
    { text: 'πῶς οὐκ ἔχετε πίστιν', translit: 'pos uk ékhete pístin', gloss: T('Grego antigo: Como não tendes fé?') },
    { text: 'Και ο άνεμος και η θάλασσα τον υπακούουν.', translit: 'ke o ánemos ke i thálasa ton ipakúun', gloss: T('Grego de hoje: Tanto o vento como o mar lhe obedecem.') },
  ],
  tables: [
    { caption: T('Marcos 4 e o grego de hoje'), head: [T('Antigo'), T('Hoje'), T('Sentido')], rows: [['ἄνεμος', 'άνεμος', T('vento')], ['τὰ κύματα', 'τα κύματα', T('as ondas')], ['τῇ θαλάσσῃ', 'στη θάλασσα', T('ao mar')], ['εἶπεν', 'είπε', T('disse')], ['τίς', 'ποιος', T('quem')], ['πίστιν', 'πίστη', T('fé')]] },
  ],
  exercise: { kind: 'choose', prompt: T('A quem se dirige {σιώπα}?'), options: [T('aos discípulos'), T('ao mar'), T('à multidão')], answer: 1, explanation: T('O texto diz {εἶπεν τῇ θαλάσσῃ} «disse ao mar», e a ordem está no singular.') },
  exercises: [
    { kind: 'fill', prompt: T('Pergunte pelo motivo em grego de hoje: «___ φοβάστε;» («por que tendes medo?»).'), answer: 'γιατί', hint: T('Serve também para «porque».'), explanation: T('O antigo {τί} «por quê» cedeu lugar a {γιατί}.') },
    { kind: 'choose', prompt: T('Por que se diz {κοιμόταν} e não {κοιμήθηκε}?'), options: [T('porque a ação é futura'), T('porque a ação estava em curso'), T('porque é uma ordem')], answer: 1, explanation: T('O imperfeito pinta a cena: ele dormia enquanto o vento soprava.') },
    { kind: 'match', prompt: T('Ligue o antigo ao moderno.'), pairs: [{ a: 'τίς', b: 'ποιος' }, { a: 'οὗτος', b: 'αυτός' }, { a: 'εἶπεν', b: 'είπε' }, { a: 'τῇ θαλάσσῃ', b: 'στη θάλασσα' }], answer: [0, 1, 2, 3], explanation: T('O dativo {τῇ θαλάσσῃ} se faz hoje com {σε} e acusativo.') },
  ],
};
