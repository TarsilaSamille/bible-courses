import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('A coordenação'),
  subtitle: T('e, mas, ou, portanto, pois'),
  section: T('O período'),
  bibleRef: ['MAT.26.41', '1CO.13.7', 'ROM.8.31'],
  body: C(`Num período composto, as orações podem ficar lado a lado, sem que uma seja termo da outra. São as orações coordenadas.

## Sem conjunção

A coordenada que não traz conjunção se chama assindética: {tudo crê, tudo espera}. A que traz se chama sindética.

## Cinco relações

A aditiva soma: {vigiai e orai}. A adversativa opõe: {o espírito está pronto, mas a carne é fraca}. A alternativa põe escolha ou revezamento: {ou fala, ou cala}. A conclusiva tira uma consequência: {creio, portanto falo}. A explicativa justifica o que se disse: {alegrai-vos, porque o Senhor está perto}.

## As duas faces de {pois}

Antes do verbo, no começo da oração, {pois} explica: {não temas, pois Deus está contigo}. Depois do verbo, isolado por vírgula, conclui: {Deus está contigo; não temas, pois}. No segundo caso equivale a {portanto}.`),
  vocab: [
    V('coordenada', 'coordenada', 'oração que não é termo de outra'),
    V('mas', 'mas', 'porém'),
    V('ou', 'ou', 'indica escolha'),
    V('portanto', 'portanto', 'por isso, logo'),
    V('pois', 'pois', 'porque; portanto'),
    V('espírito', 'espírito', 'parte imaterial da pessoa'),
    V('carne', 'carne', 'o corpo, a natureza humana'),
    V('fraca', 'fraco', 'sem força'),
    V('suporta', 'suportar', 'aguenta com paciência'),
  ],
  rules: [
    { n: '1', text: T('Coordenada: nenhuma oração é termo da outra.') },
    { n: '2', text: T('{e} soma, {mas} opõe, {ou} alterna, {portanto} conclui, {porque} explica.') },
    { n: '3', text: T('{pois} antes do verbo explica; depois do verbo conclui.') },
  ],
  notes: [
    { label: T('O sentido decide'), text: T('Às vezes {e} vale por {mas}: {chamei, e ninguém respondeu}. A forma é a da aditiva, mas a relação é de oposição.') },
  ],
  examples: [
    { text: 'o espírito está pronto, mas a carne é fraca', gloss: T('A segunda oração é coordenada sindética adversativa.') },
    { text: 'tudo sofre, tudo crê, tudo espera, tudo suporta', gloss: T('Quatro orações assindéticas; em cada uma «tudo» é objeto direto.') },
    { text: 'Que diremos, pois, a estas coisas?', gloss: T('«Pois» vem depois do verbo e conclui.') },
  ],
  tables: [
    { caption: T('As coordenadas sindéticas'), head: [T('Tipo'), T('Relação'), T('Conjunções')], rows: [[T('aditiva'), T('soma'), 'e, nem'], [T('adversativa'), T('oposição'), 'mas, porém, contudo'], [T('alternativa'), T('escolha'), 'ou, ora… ora'], [T('conclusiva'), T('consequência'), 'logo, portanto'], [T('explicativa'), T('justificativa'), 'porque, que, pois']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {Que diremos, pois, a estas coisas?}, {pois} indica:'), options: [T('conclusão'), T('oposição'), T('explicação')], answer: 0, explanation: T('Vem depois do verbo, entre vírgulas, e equivale a {portanto}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com a conjunção que oferece uma escolha: «Ele vem hoje ___ amanhã?»'), answer: 'ou', hint: T('Tem duas letras.'), explanation: T('A alternativa liga duas possibilidades com {ou}.') },
    { kind: 'choose', prompt: T('{tudo crê, tudo espera}: que orações são essas?'), options: [T('coordenadas sem conjunção'), T('coordenadas alternativas'), T('uma oração só')], answer: 0, explanation: T('Há dois verbos e nenhuma conjunção: são coordenadas sem palavra de ligação.') },
    { kind: 'match', prompt: T('Ligue a conjunção à relação.'), pairs: [{ a: 'nem', b: T('soma, na negativa') }, { a: 'porém', b: T('oposição') }, { a: 'ou', b: T('escolha') }, { a: 'portanto', b: T('conclusão') }], answer: [0, 1, 2, 3], explanation: T('{nem} vale por {e não}; {porém} vale por {mas}.') },
  ],
};
