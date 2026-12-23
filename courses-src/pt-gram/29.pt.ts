import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Orações substantivas e adjetivas'),
  subtitle: T('tu sabes que te amo'),
  section: T('O sentido e as orações subordinadas'),
  bibleRef: ['JHN.21.15', 'MRK.4.38', 'PHP.4.7'],
  body: C(`Na subordinação, uma oração é termo de outra. A que recebe esse termo se chama principal; a que serve de termo, subordinada.

## A oração substantiva

Faz o papel de um substantivo. Teste: troque-a por {isto}. {tu sabes que te amo} vira {tu sabes isto}: é o objeto direto, e por isso a oração é objetiva direta. {é bom que ores} vira {isto é bom}: a oração é subjetiva. Quem abre é uma conjunção integrante: {que} para o certo, {se} para a dúvida, {não sei se ele vem}.

## A oração adjetiva

Faz o papel de um adjetivo e se liga a um nome por um pronome relativo: {o homem que crê}. Teste: o relativo {que} se troca por {o qual}, {a qual}.

## Com ou sem vírgula

A restritiva limita o nome e vai sem vírgula: {os homens que creem viverão}, só esses. A explicativa acrescenta algo sobre o todo e vai entre vírgulas: {Deus, que é bom, perdoa}.`),
  vocab: [
    V('subordinada', 'subordinada', 'oração que é termo de outra'),
    V('principal', 'principal', 'oração que recebe a subordinada'),
    V('relativo', 'relativo', 'pronome que retoma um nome'),
    V('sabes', 'saber', 'tens conhecimento'),
    V('pereçamos', 'perecer', 'morramos'),
    V('excede', 'exceder', 'vai além de'),
    V('entendimento', 'entendimento', 'capacidade de compreender'),
    V('isto', 'isto', 'esta coisa'),
  ],
  rules: [
    { n: '1', text: T('Troca por {isto}: substantiva. {que} trocado por {o qual}: adjetiva.') },
    { n: '2', text: T('A substantiva recebe o nome da função que exerce.') },
    { n: '3', text: T('Sem vírgula, restringe; entre vírgulas, explica.') },
  ],
  notes: [
    { label: T('A função do relativo'), text: T('O pronome relativo também tem função na sua oração. Em {o homem que veio}, {que} é o sujeito de {veio}. Em {o homem que vi}, {que} é o objeto direto de {vi}.') },
  ],
  examples: [
    { text: 'tu sabes que te amo', gloss: T('«Que te amo» é objetiva direta: tu sabes isto.') },
    { text: 'não te importa que pereçamos?', gloss: T('«Que pereçamos» é subjetiva: isto não te importa?') },
    { text: 'a paz de Deus, que excede todo o entendimento', gloss: T('Adjetiva explicativa, com vírgula: «que» retoma «a paz de Deus».') },
  ],
  tables: [
    { caption: T('As orações substantivas'), head: [T('Tipo'), T('Exemplo'), T('Função')], rows: [[T('subjetiva'), 'É bom que ores.', T('sujeito')], [T('objetiva direta'), 'Sei que ele vive.', T('objeto direto')], [T('objetiva indireta'), 'Preciso de que me ajudes.', T('objeto indireto')], [T('completiva nominal'), 'Tenho certeza de que ele vive.', T('complemento nominal')], [T('predicativa'), 'A verdade é que ele vive.', T('predicativo')], [T('apositiva'), 'Digo uma coisa: que ele vive.', T('aposto')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {tu sabes que te amo}, {que te amo} é:'), options: [T('subjetiva'), T('adjetiva'), T('objetiva direta')], answer: 2, explanation: T('Troca-se por {isto}: {tu sabes isto}. O sujeito é {tu}.') },
  exercises: [
    { kind: 'fill', prompt: T('A dúvida é entre sim e não: «Não sei ___ ele vem.»'), answer: 'se', hint: T('Conjunção integrante de duas letras.'), explanation: T('Para o que é certo usa-se {que}; para a dúvida, {se}.') },
    { kind: 'choose', prompt: T('Em {a paz de Deus, que excede todo o entendimento}, a oração adjetiva é:'), options: [T('restritiva'), T('subjetiva'), T('explicativa')], answer: 2, explanation: T('A vírgula mostra que ela diz algo sobre toda a paz de Deus, sem separar um tipo de paz.') },
    { kind: 'match', prompt: T('Que tipo de oração {que} abre?'), pairs: [{ a: 'É bom que ores.', b: T('subjetiva') }, { a: 'Espero que venhas.', b: T('objetiva direta') }, { a: 'A verdade é que ele vive.', b: T('predicativa') }, { a: 'Vi o homem que crê.', b: T('adjetiva') }], answer: [0, 1, 2, 3], explanation: T('As três primeiras se trocam por {isto}; na última, {que} retoma {o homem}.') },
  ],
};
