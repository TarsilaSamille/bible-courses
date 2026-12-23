import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('O verbo {是} (shì) e a frase com adjetivo'),
  subtitle: T('我是好牧人。'),
  section: T('A frase'),
  bibleRef: ['JHN.10.11', '1JN.4.8', '1CO.13.4'],
  body: C(`{是} (shì) liga dois nomes: A {是} (shì) B. Não muda com a pessoa nem com o tempo: serve para «sou», «és», «é», «era».

## Nome com nome

{我是好牧人} (wǒ shì hǎo mùrén) «eu sou o bom pastor». Não há artigo: {好牧人} (hǎo mùrén) pode ser «um bom pastor» ou «o bom pastor», e o contexto decide.

## Mais força

{就是} (jiù shì) afirma com firmeza que são a mesma coisa: {道就是神} (dào jiù shì Shén) «a Palavra é Deus».

## Com adjetivo, sem {是} (shì)

Quando se descreve com adjetivo, o normal é não usar {是} (shì). O adjetivo já faz o papel do verbo, com {很} (hěn) antes: {山很高} (shān hěn gāo) «o monte é alto». {很} (hěn) quer dizer «muito», mas aqui, sem força na voz, quase só completa a frase. Na Bíblia aparece também {甚} (shèn) «muito», mais literário.

## Exceção aparente

Em 1 Coríntios 13.4 lemos {爱是恒久忍耐} (ài shì héngjiǔ rěnnài) «o amor é paciente por muito tempo». Ali {是} (shì) põe em destaque o que o amor é. Numa descrição simples e neutra, prefira {很} (hěn).`),
  vocab: [
    V('是', '是', 'ser (shì)'),
    V('就是', '就是', 'é justamente (jiù shì)'),
    V('好', '好', 'bom (hǎo)'),
    V('牧人', '牧人', 'pastor (mùrén)'),
    V('世界', '世界', 'mundo (shìjiè)'),
    V('很', '很', 'muito (hěn)'),
    V('甚', '甚', 'muito (literário) (shèn)'),
    V('高', '高', 'alto (gāo)'),
    V('小', '小', 'pequeno (xiǎo)'),
    V('粮', '粮', 'pão, alimento (liáng)'),
  ],
  rules: [
    { n: '1', text: T('Nome + {是} (shì) + nome.') },
    { n: '2', text: T('Nome + {很} (hěn) + adjetivo, sem {是} (shì).') },
    { n: '3', text: T('{是} (shì) não muda com pessoa nem tempo.') },
  ],
  notes: [
    { label: T('Adjetivo sem {很} (hěn)'), text: T('Sem {很} (hěn), a frase curta soa como comparação: {山高} (shān gāo) sugere «o monte é mais alto (que outra coisa)».') },
  ],
  examples: [
    { text: '我是好牧人；好牧人为羊舍命。', translit: 'Wǒ shì hǎo mùrén; hǎo mùrén wèi yáng shě mìng.', gloss: T('Eu sou o bom pastor; o bom pastor dá a vida pelas ovelhas.') },
    { text: '神就是爱', translit: 'Shén jiù shì ài', gloss: T('Deus é amor.') },
    { text: '神看着一切所造的都甚好。', translit: 'Shén kànzhe yīqiè suǒ zào de dōu shèn hǎo.', gloss: T('Deus viu que tudo o que tinha feito era muito bom.') },
    { text: '这本书很好。', translit: 'Zhè běn shū hěn hǎo.', gloss: T('Este livro é bom.') },
  ],
  tables: [
    { caption: T('Dois modos de dizer «é»'), head: [T('O que vem depois'), T('Palavra'), T('Exemplo')], rows: [[T('nome'), '是 (shì)', '我是好牧人 (wǒ shì hǎo mùrén)'], [T('nome, com ênfase'), '就是 (jiù shì)', '神就是爱 (Shén jiù shì ài)'], [T('adjetivo'), '很 (hěn)', '山很高 (shān hěn gāo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Este livro é bom», numa descrição neutra:'), options: [T('这本书是好 (zhè běn shū shì hǎo)'), T('这本书很好 (zhè běn shū hěn hǎo)'), T('是这本书好 (shì zhè běn shū hǎo)')], answer: 1, explanation: T('Com adjetivo usa-se {很} (hěn), não {是} (shì).') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «ser»: «神就___爱» («Deus é amor»).'), answer: '是', hint: T('O verbo que liga dois nomes.'), explanation: T('{神} (Shén) e {爱} (ài) são ligados por {是} (shì); {就} (jiù) dá firmeza.') },
    { kind: 'choose', prompt: T('Que forma tem {是} (shì) em «nós éramos»?'), options: [T('是 (shì) + 们 (men)'), T('是 (shì), sem mudança'), T('很 (hěn)')], answer: 1, explanation: T('O verbo chinês não muda com a pessoa nem com o tempo.') },
    { kind: 'match', prompt: T('Ligue o começo ao fim da frase.'), pairs: [{ a: '神就是 (Shén jiù shì)', b: '爱 (ài)' }, { a: '山很 (shān hěn)', b: '高 (gāo)' }, { a: '五个 (wǔ gè)', b: '饼 (bǐng)' }], answer: [0, 1, 2], explanation: T('Depois de {是} (shì) vem um nome; depois de {很} (hěn), um adjetivo; depois de {个} (gè), a coisa contada.') },
  ],
};
