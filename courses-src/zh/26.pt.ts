import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Frases em par: {若} (ruò)… {就} (jiù), {虽然} (suīrán)… {也} (yě)'),
  subtitle: T('若 … 就 · 虽然 … 也 · 不是 … 乃是'),
  section: T('A frase'),
  bibleRef: ['JHN.14.15', 'JHN.11.25', 'MAT.5.17'],
  body: C(`Muitas frases da Bíblia chinesa têm duas metades, e cada metade traz uma palavra de aviso. Ao ver a primeira, espere a segunda.

## Condição: {若} (ruò)… {就} (jiù)

{若} (ruò) é «se»; {就} (jiù) é «então» e fica depois do sujeito, junto do verbo: {你若信，就必得救} (nǐ ruò xìn, jiù bì dé jiù) «se creres, serás salvo». {若} (ruò) também pode vir depois do sujeito, como aí. Na fala de hoje, «se» costuma ser {如果} (rúguǒ).

## Concessão: {虽然} (suīrán)… {也} (yě)

{虽然} (suīrán) é «embora»; {也} (yě) «mesmo assim» abre a segunda metade. Em vez de {也} (yě) pode vir {但是} (dànshì) ou {却} (què).

## Correção: {不是} (bù shì)… {乃是} (nǎi shì)

«Não é isto, mas aquilo»: nega-se uma coisa e afirma-se outra. {乃是} (nǎi shì) é da língua escrita; a fala usa {而是} (ér shì).

## Todos: {凡} (fán)… {都} (dōu)

{凡} (fán) é «todo aquele que»; {都} (dōu) ou {就} (jiù) vem depois: {凡信他的都得救} (fán xìn tā de dōu dé jiù) «todos os que creem nele são salvos».`),
  vocab: [
    V('若', '若', 'se (ruò)'),
    V('就', '就', 'então, logo (jiù)'),
    V('虽然', '虽然', 'embora (suīrán)'),
    V('也', '也', 'também; mesmo assim (yě)'),
    V('乃是', '乃是', 'e sim, mas é (nǎi shì)'),
    V('凡', '凡', 'todo aquele que (fán)'),
    V('遵守', '遵守', 'guardar, obedecer (zūnshǒu)'),
    V('命令', '命令', 'mandamento, ordem (mìnglìng)'),
    V('得救', '得救', 'ser salvo (dé jiù)'),
    V('成全', '成全', 'cumprir, completar (chéngquán)'),
  ],
  rules: [
    { n: '1', text: T('{若} (ruò) abre a condição; {就} (jiù) abre o resultado.') },
    { n: '2', text: T('{虽然} (suīrán) pede {也} (yě), {却} (què) ou {但是} (dànshì) na segunda metade.') },
    { n: '3', text: T('{不是} (bù shì) A {乃是} (nǎi shì) B: não A, mas B.') },
  ],
  notes: [
    { label: T('O «se» que não aparece'), text: T('{就} (jiù) sozinho já pode mostrar a condição. Em Mateus 7.7, {寻找，就寻见} (xúnzhǎo, jiù xúnjiàn) é «buscai e achareis», ou «se buscardes, achareis».') },
  ],
  examples: [
    { text: '你们若爱我，就必遵守我的命令。', translit: 'Nǐmen ruò ài wǒ, jiù bì zūnshǒu wǒ de mìnglìng.', gloss: T('Se me amais, guardareis os meus mandamentos.') },
    { text: '信我的人虽然死了，也必复活', translit: 'Xìn wǒ de rén suīrán sǐ le, yě bì fùhuó', gloss: T('Quem crê em mim, ainda que morra, ressuscitará.') },
    { text: '我来不是要废掉，乃是要成全。', translit: 'Wǒ lái bù shì yào fèidiào, nǎi shì yào chéngquán.', gloss: T('Não vim para abolir, mas para cumprir.') },
    { text: '因为凡祈求的，就得着', translit: 'Yīnwèi fán qíqiú de, jiù dézháo', gloss: T('Porque todo o que pede recebe.') },
  ],
  tables: [
    { caption: T('As duas metades'), head: [T('Primeira'), T('Segunda'), T('Relação')], rows: [['若 (ruò)', '就 (jiù)', T('condição')], ['虽然 (suīrán)', '也 (yě)', T('concessão')], ['不是 (bù shì)', '乃是 (nǎi shì)', T('correção')], ['凡 (fán)', '都 (dōu)', T('totalidade')], ['因为 (yīnwèi)', '所以 (suǒyǐ)', T('causa')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Na frase «Não vim para abolir, mas para cumprir», qual par se usa?'), options: [T('若 (ruò)… 就 (jiù)'), T('虽然 (suīrán)… 也 (yě)'), T('不是 (bù shì)… 乃是 (nǎi shì)')], answer: 2, explanation: T('Nega-se a primeira parte e afirma-se a segunda.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete João 14.15 com «se»: «你们___爱我，就必遵守我的命令。»'), answer: '若', hint: T('Um caractere, próprio da escrita; faz par com {就} (jiù).'), explanation: T('{若} (ruò) vem depois do sujeito {你们} (nǐmen) e abre a condição.') },
    { kind: 'choose', prompt: T('Depois de ler {虽然} (suīrán), o que se espera?'), options: [T('um resultado, com 所以 (suǒyǐ)'), T('uma lista de nomes, com 和 (hé)'), T('um contraste, com 也 (yě), 却 (què) ou 但是 (dànshì)')], answer: 2, explanation: T('{虽然} (suīrán) admite um fato, e a segunda metade diz algo que contrasta com ele.') },
    { kind: 'match', prompt: T('Ligue a primeira palavra ao seu par.'), pairs: [{ a: '若 (ruò)', b: '就 (jiù)' }, { a: '虽然 (suīrán)', b: '也 (yě)' }, { a: '不是 (bù shì)', b: '乃是 (nǎi shì)' }, { a: '因为 (yīnwèi)', b: '所以 (suǒyǐ)' }], answer: [0, 1, 2, 3], explanation: T('Condição, concessão, correção e causa: cada relação tem o seu par mais comum.') },
  ],
};
