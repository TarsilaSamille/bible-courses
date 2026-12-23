import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Leitura: o Pai-Nosso (Mateus 6:9-13)'),
  subtitle: T('πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς'),
  section: T('Leituras'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`A oração junta quase tudo: casos, imperativos, aoristos e pronomes.

## O chamado

{πάτερ} é o vocativo de {πατήρ}. {ὁ ἐν τοῖς οὐρανοῖς} «o que está nos céus»: o artigo faz de uma expressão com preposição uma descrição.

## Três pedidos em «ele»

{ἁγιασθήτω τὸ ὄνομά σου}, {ἐλθάτω ἡ βασιλεία σου}, {γενηθήτω τὸ θέλημά σου}. São imperativos aoristos de terceira pessoa, com {-τω}. O verbo vem primeiro, e o sujeito termina em {σου} «teu». {ἁγιασθήτω} é passivo: «seja santificado».

## Os pedidos em «tu»

{δὸς ἡμῖν} «dá-nos» e {ἄφες ἡμῖν} «perdoa-nos» são imperativos aoristos. {ὡς καὶ ἡμεῖς ἀφήκαμεν}: o aoristo diz «como também nós já perdoamos».

{μὴ εἰσενέγκῃς} é a proibição com {μή} e subjuntivo aoristo, de {εἰσφέρω} «levar para dentro». {ῥῦσαι} «livra» é imperativo aoristo médio de {ῥύομαι}.

## O fim

{ἀπὸ τοῦ πονηροῦ} pode ser «do mal» ou «do Maligno»: o genitivo é igual no neutro e no masculino.`),
  vocab: [
    V('ἁγιάζω', 'ἁγιάζω', 'santificar'),
    V('θέλημα', 'θέλημα', 'vontade'),
    V('ἐπιούσιος', 'ἐπιούσιος', 'de cada dia (sentido incerto)'),
    V('σήμερον', 'σήμερον', 'hoje'),
    V('ὀφείλημα', 'ὀφείλημα', 'dívida'),
    V('ὀφειλέτης', 'ὀφειλέτης', 'devedor'),
    V('εἰσφέρω', 'εἰσφέρω', 'levar para dentro'),
    V('πειρασμός', 'πειρασμός', 'tentação, provação'),
    V('ῥύομαι', 'ῥύομαι', 'livrar'),
    V('ὡς', 'ὡς', 'como'),
  ],
  rules: [
    { n: '1', text: T('{-θήτω} é o imperativo aoristo passivo de «ele»: {ἁγιασθήτω}.') },
    { n: '2', text: T('Os pedidos afirmativos estão no imperativo; o negativo, em {μή} + subjuntivo aoristo.') },
    { n: '3', text: T('Artigo + expressão com preposição descreve o nome: {ὁ ἐν τοῖς οὐρανοῖς}.') },
  ],
  notes: [
    { label: T('O pão {ἐπιούσιος}'), text: T('{ἐπιούσιος} é palavra raríssima, e seu sentido é discutido: «de hoje», «de amanhã», «necessário». A tradição latina antiga ajudou a fixar «de cada dia».') },
  ],
  examples: [
    { text: 'πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς, ἁγιασθήτω τὸ ὄνομά σου', translit: 'pater hēmōn ho en tois ouranois, hagiasthētō to onoma sou', gloss: T('Pai nosso que estás nos céus, santificado seja o teu nome.') },
    { text: 'ἐλθάτω ἡ βασιλεία σου, γενηθήτω τὸ θέλημά σου, ὡς ἐν οὐρανῷ καὶ ἐπὶ γῆς', translit: 'elthatō hē basileia sou, genēthētō to thelēma sou, hōs en ouranō kai epi gēs', gloss: T('Venha o teu reino, faça-se a tua vontade, como no céu, também na terra.') },
    { text: 'τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ἡμῖν σήμερον', translit: 'ton arton hēmōn ton epiousion dos hēmin sēmeron', gloss: T('O nosso pão de cada dia nos dá hoje.') },
    { text: 'ἀλλὰ ῥῦσαι ἡμᾶς ἀπὸ τοῦ πονηροῦ', translit: 'alla rhysai hēmas apo tou ponērou', gloss: T('Mas livra-nos do mal.') },
  ],
  tables: [
    { caption: T('Os verbos da oração'), head: [T('Forma'), T('Verbo'), T('Análise'), T('Sentido')], rows: [['ἁγιασθήτω', 'ἁγιάζω', T('imperativo aoristo passivo, «ele»'), T('seja santificado')], ['ἐλθάτω', 'ἔρχομαι', T('imperativo aoristo ativo, «ele»'), T('venha')], ['γενηθήτω', 'γίνομαι', T('imperativo aoristo passivo na forma, «ele»'), T('faça-se')], ['δός', 'δίδωμι', T('imperativo aoristo ativo, «tu»'), T('dá')], ['ἄφες', 'ἀφίημι', T('imperativo aoristo ativo, «tu»'), T('perdoa')], ['εἰσενέγκῃς', 'εἰσφέρω', T('subjuntivo aoristo ativo, «tu»'), T('(não) leves para dentro')], ['ῥῦσαι', 'ῥύομαι', T('imperativo aoristo médio, «tu»'), T('livra')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que {εἰσενέγκῃς} está no subjuntivo?'), options: [T('Vem depois de {ἵνα}.'), T('É pedido negativo com {μή} no aoristo.'), T('É uma pergunta.')], answer: 1, explanation: T('Para proibir no aoristo, o grego usa {μή} com subjuntivo na segunda pessoa.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «a nós», dativo: «τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ___ σήμερον».'), answer: 'ἡμῖν', hint: T('«Nós» começa por {η}, não por {υ}.'), explanation: T('Quem recebe o pão vai no dativo plural: {ἡμῖν}.') },
    { kind: 'choose', prompt: T('{ἐλθάτω ἡ βασιλεία σου} tem como sujeito:'), options: [T('«tu», o Pai'), T('ἡ βασιλεία σου'), T('«nós»')], answer: 1, explanation: T('{-τω} é terceira pessoa, e {ἡ βασιλεία} é nominativo: «venha o teu reino».') },
    { kind: 'match', prompt: T('Ligue o verbo ao seu complemento ou sujeito na oração.'), pairs: [{ a: 'ἁγιασθήτω', b: 'τὸ ὄνομά σου' }, { a: 'γενηθήτω', b: 'τὸ θέλημά σου' }, { a: 'δός', b: 'τὸν ἄρτον' }, { a: 'ἄφες', b: 'τὰ ὀφειλήματα' }], answer: [0, 1, 2, 3], explanation: T('Os dois primeiros têm sujeito, em «ele»; os dois últimos têm objeto, no acusativo.') },
  ],
};
