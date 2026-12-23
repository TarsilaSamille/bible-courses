import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('O presente'),
  subtitle: T('ich glaube, du glaubst, er glaubt'),
  section: T('Os verbos'),
  bibleRef: ['JHN.1.5', '1CO.13.7', 'PSA.121.3'],
  body: C(`O infinitivo, a forma do dicionário, termina quase sempre em {-en}: {glauben} «crer». Tira-se {-en} e põe-se a terminação da pessoa.

## As terminações

{ich glaube}, {du glaubst}, {er glaubt}, {wir glauben}, {ihr glaubt}, {sie glauben}. O tratamento formal {Sie} «o senhor, a senhora» usa a forma de «eles»: {Sie glauben}.

## Verbos que mudam a vogal

Só com {du} e {er}, muitos verbos trocam a vogal. De {e} para {i}: {geben}, {du gibst}, {er gibt}; {sprechen} «falar», {er spricht}. De {e} para {ie}: {sehen}, {er sieht}; {lesen}, {er liest}. De {a} para {ä}: {schlafen} «dormir», {er schläft}.

## Um e de apoio

Raiz em {-t} ou {-d} pede um {e} para se pronunciar: {arbeiten} «trabalhar», {er arbeitet}; {finden} «achar», {er findet}.

## Um presente para tudo

{Er liest} vale «ele lê» e «ele está lendo». O alemão não tem uma forma própria para a ação em curso, e o presente pode falar também do futuro próximo.`),
  vocab: [
    V('glauben', 'glauben', 'crer'),
    V('sprechen', 'sprechen', 'falar'),
    V('schlafen', 'schlafen', 'dormir'),
    V('arbeiten', 'arbeiten', 'trabalhar'),
    V('finden', 'finden', 'achar, encontrar'),
    V('scheinen', 'scheinen', 'brilhar; parecer'),
    V('hoffen', 'hoffen', 'esperar (ter esperança)'),
    V('leben', 'leben', 'viver'),
    V('beten', 'beten', 'orar'),
    V('alles', 'alles', 'tudo'),
  ],
  rules: [
    { n: '1', text: T('Terminações: {-e}, {-st}, {-t}, {-en}, {-t}, {-en}.') },
    { n: '2', text: T('A troca de vogal acontece só com {du} e {er}, {sie}, {es}.') },
    { n: '3', text: T('Raiz em {-t} ou {-d}: {er arbeitet}, {er findet}.') },
  ],
  notes: [
    { label: T('O -et antigo'), text: T('A Bíblia de 1912 às vezes guarda um {e} que hoje caiu: {sie glaubet} é o atual {sie glaubt}, {er führet} é {er führt} «ele guia». O sentido é o mesmo.') },
  ],
  examples: [
    { text: 'Und das Licht scheint in der Finsternis', gloss: T('E a luz brilha nas trevas.') },
    { text: 'sie glaubet alles, sie hoffet alles', gloss: T('Ele tudo crê, tudo espera (o amor).') },
    { text: 'der dich behütet schläft nicht', gloss: T('Aquele que te guarda não dorme.') },
    { text: 'Er liest und betet jeden Tag.', gloss: T('Ele lê e ora todos os dias.') },
  ],
  tables: [
    { caption: T('O presente'), head: [T('Pessoa'), 'glauben', 'geben', 'schlafen', 'arbeiten'], rows: [['ich', 'glaube', 'gebe', 'schlafe', 'arbeite'], ['du', 'glaubst', 'gibst', 'schläfst', 'arbeitest'], ['er, sie, es', 'glaubt', 'gibt', 'schläft', 'arbeitet'], ['wir', 'glauben', 'geben', 'schlafen', 'arbeiten'], ['ihr', 'glaubt', 'gebt', 'schlaft', 'arbeitet'], ['sie, Sie', 'glauben', 'geben', 'schlafen', 'arbeiten']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o presente de {geben} com {er}?'), options: [T('er gibt'), T('er gebt'), T('er gibst')], answer: 0, explanation: T('O {e} vira {i}, e a terminação de {er} é {-t}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {scheinen}: «Das Licht ___ in der Finsternis» («A luz brilha nas trevas»).'), answer: 'scheint', hint: T('Presente, terceira pessoa do singular.'), explanation: T('{das Licht} vale como {es}: raiz {schein-} mais {-t}.') },
    { kind: 'choose', prompt: T('Como se diz «ele está lendo»?'), options: [T('Er liest.'), T('Er ist liest.'), T('Er lest.')], answer: 0, explanation: T('O presente simples cobre a ação em curso, e {lesen} troca {e} por {ie}.') },
    { kind: 'match', prompt: T('Ligue o pronome à forma de {sprechen}.'), pairs: [{ a: 'ich', b: 'spreche' }, { a: 'du', b: 'sprichst' }, { a: 'er', b: 'spricht' }, { a: 'ihr', b: 'sprecht' }], answer: [0, 1, 2, 3], explanation: T('A vogal muda com {du} e {er}, mas não com {ihr}.') },
  ],
};
