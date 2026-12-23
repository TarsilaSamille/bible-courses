import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Leitura: o Pai Nosso'),
  subtitle: T('Πάτερ ἡμῶν · Πατέρα μας'),
  section: T('Leituras'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`Nas igrejas ortodoxas gregas o Pai Nosso ainda se diz em grego antigo. Com o que você sabe, já dá para acompanhar Mateus 6:9-13. As frases modernas daqui são explicações, não uma tradução publicada.

## O começo

{πάτερ ἡμῶν} «Pai nosso»: {πάτερ} é o vocativo antigo; hoje, {Πατέρα μας}. {ὁ ἐν τοῖς οὐρανοῖς} «que estás nos céus» usa {ἐν} com dativo; hoje, {στους ουρανούς}.

## Três desejos

{ἁγιασθήτω}, {ἐλθάτω}, {γενηθήτω} são ordens na terceira pessoa: «seja santificado», «venha», «seja feita». O grego moderno perdeu essa forma e usa {ας}: {ας έρθει η βασιλεία σου} «venha o teu reino».

## O pão

{τὸν ἄρτον ἡμῶν}: o pão antigo é {ἄρτος}, o de hoje, {ψωμί}. {δὸς ἡμῖν} «dá-nos» é hoje {δώσε μας}. {σήμερον} virou {σήμερα}.

## O perdão

{ἄφες ἡμῖν τὰ ὀφειλήματα ἡμῶν} «perdoa-nos as nossas dívidas». Hoje «perdoar» é {συγχωρώ}, e «dívida», {χρέος}.

## A proibição

{μὴ εἰσενέγκῃς ἡμᾶς} «não nos conduzas»: {μή} com subjuntivo, como o {μη} de hoje.`),
  vocab: [
    V('προσευχή', 'προσευχή', 'oração'),
    V('συγχωρώ', 'συγχωρώ', 'perdoar'),
    V('χρέος', 'χρέος', 'dívida'),
    V('πειρασμός', 'πειρασμός', 'tentação'),
    V('πονηρός', 'πονηρός', 'mau, maligno'),
    V('ἄρτος', 'ἄρτος', 'pão, em grego antigo'),
    V('ορθόδοξος', 'ορθόδοξος', 'ortodoxo'),
    V('Αμήν', 'αμήν', 'amém'),
    V('όπως', 'όπως', 'como, assim como'),
  ],
  rules: [
    { n: '1', text: T('Ordem antiga na terceira pessoa: {ἐλθάτω}. Hoje: {ας έρθει}.') },
    { n: '2', text: T('{ἡμῶν} «nosso» é hoje {μας}; {ἡμῖν} «a nós» também é {μας}.') },
    { n: '3', text: T('{μή} proíbe, antes e agora.') },
  ],
  notes: [
    { label: T('Nosso e vosso soavam igual'), text: T('Com a pronúncia de hoje, {ἡμῶν} «nosso» e {ὑμῶν} «vosso» se leem do mesmo modo, imón. {μας} e {σας} desfazem a confusão.') },
  ],
  examples: [
    { text: 'πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς', translit: 'páter imón o en tis uranís', gloss: T('Grego antigo: Pai nosso, que estás nos céus.') },
    { text: 'ἐλθάτω ἡ βασιλεία σου', translit: 'eltháto i vasilía su', gloss: T('Grego antigo: Venha o teu reino.') },
    { text: 'τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ἡμῖν σήμερον', translit: 'ton árton imón ton epiúsion dhos imín símeron', gloss: T('Grego antigo: O pão nosso de cada dia dá-nos hoje.') },
    { text: 'Δώσε μας σήμερα το ψωμί μας.', translit: 'dhóse mas símera to psomí mas', gloss: T('Grego de hoje: Dá-nos hoje o nosso pão.') },
  ],
  tables: [
    { caption: T('Antigo e moderno'), head: [T('Mateus 6'), T('Grego de hoje'), T('Sentido')], rows: [['πάτερ ἡμῶν', 'Πατέρα μας', T('Pai nosso')], ['τὸ ὄνομά σου', 'το όνομά σου', T('o teu nome')], ['ἐλθάτω', 'ας έρθει', T('venha')], ['δὸς ἡμῖν', 'δώσε μας', T('dá-nos')], ['σήμερον', 'σήμερα', T('hoje')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como o grego de hoje exprime {ἐλθάτω} «venha»?'), options: [T('έλα'), T('ας έρθει'), T('ήρθε')], answer: 1, explanation: T('O desejo sobre uma terceira pessoa usa {ας}; {έλα} fala com alguém, e {ήρθε} é passado.') },
  exercises: [
    { kind: 'fill', prompt: T('Passe para o grego de hoje o {ἡμῶν} de {πάτερ ἡμῶν}: «Πατέρα ___».'), answer: 'μας', hint: T('«Nosso», depois do nome.'), explanation: T('O possessivo moderno de «nós» é {μας}.') },
    { kind: 'choose', prompt: T('Em {τὸν ἄρτον ἡμῶν … δὸς ἡμῖν}, o que se pede?'), options: [T('perdão'), T('pão'), T('um nome')], answer: 1, explanation: T('{ἄρτον} é o acusativo de {ἄρτος}, o objeto de «dá».') },
    { kind: 'match', prompt: T('Ligue o antigo ao moderno.'), pairs: [{ a: 'ἄρτος', b: 'ψωμί' }, { a: 'σήμερον', b: 'σήμερα' }, { a: 'πάτερ', b: 'πατέρα' }, { a: 'ἐν τοῖς οὐρανοῖς', b: 'στους ουρανούς' }], answer: [0, 1, 2, 3], explanation: T('Só «pão» trocou de palavra; os outros mudaram de forma.') },
  ],
};
