import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Os outros termos da oração'),
  subtitle: T('Deus amou o mundo. Eu sou a luz.'),
  section: T('A oração e seus termos'),
  bibleRef: ['JHN.3.16', 'JHN.8.12', 'JHN.1.3'],
  body: C(`Dentro do sujeito e do predicado há termos menores. Uns completam um sentido que ficaria em aberto; outros só acrescentam informação.

## O que completa o verbo

O objeto direto se liga ao verbo sem preposição: {Deus amou o mundo}. O objeto indireto se liga com preposição: {creio em Deus}.

## Depois do verbo de ligação

{ser}, {estar}, {parecer} e {ficar} podem ligar o sujeito a uma característica. Essa característica se chama {predicativo do sujeito}: {Deus é amor}.

## Outros complementos

O complemento nominal completa um nome: {o amor a Deus}. O agente da passiva diz quem faz a ação quando o sujeito a recebe: {o mundo foi feito por ele}.

## Os acessórios

O {adjunto adnominal} acompanha um substantivo: {o bom Pastor}. O adjunto adverbial dá a circunstância: {ele voltou cedo}. O aposto explica um nome: {Davi, o rei, cantou}.

## O vocativo

Chama alguém e fica fora do sujeito e do predicado: {Pai, pequei}.`),
  vocab: [
    V('objeto', 'objeto', 'termo que completa o verbo'),
    V('complemento', 'complemento', 'termo que completa outro'),
    V('predicativo', 'predicativo', 'característica ligada ao sujeito'),
    V('adjunto', 'adjunto', 'termo que acrescenta informação'),
    V('aposto', 'aposto', 'termo que explica um nome'),
    V('vocativo', 'vocativo', 'termo que chama alguém'),
    V('amou', 'amar', 'teve amor por'),
    V('mundo', 'mundo', 'a terra e os seus habitantes'),
    V('cedo', 'cedo', 'antes da hora'),
  ],
  rules: [
    { n: '1', text: T('Sem preposição: objeto direto. Com preposição pedida pelo verbo: objeto indireto.') },
    { n: '2', text: T('Depois de verbo de ligação vem o predicativo, não o objeto.') },
    { n: '3', text: T('Integrantes completam; acessórios acrescentam. O vocativo fica à parte.') },
  ],
  notes: [
    { label: T('{estar} nem sempre liga'), text: T('Em {o espírito está pronto}, {estar} é verbo de ligação e {pronto} é predicativo. Em {o livro está na mesa}, {na mesa} indica lugar: é adjunto adverbial.') },
  ],
  examples: [
    { text: 'Deus amou o mundo', gloss: T('«O mundo» completa «amou» sem preposição: objeto direto.') },
    { text: 'Eu sou a luz do mundo', gloss: T('«A luz do mundo» vem depois de verbo de ligação: predicativo do sujeito.') },
    { text: 'Todas as coisas foram feitas por ele', gloss: T('O sujeito «todas as coisas» recebe a ação; «por ele» é o agente da passiva.') },
  ],
  tables: [
    { caption: T('Os termos num exemplo'), head: [T('Termo'), T('Exemplo'), T('Palavras')], rows: [[T('objeto direto'), 'Deus amou o mundo.', 'o mundo'], [T('objeto indireto'), 'Creio em Deus.', 'em Deus'], [T('predicativo do sujeito'), 'Deus é amor.', 'amor'], [T('complemento nominal'), 'o amor a Deus', 'a Deus'], [T('agente da passiva'), 'O mundo foi feito por ele.', 'por ele'], [T('adjunto adnominal'), 'o bom Pastor', 'o, bom'], [T('adjunto adverbial'), 'Ele voltou cedo.', 'cedo'], [T('aposto'), 'Davi, o rei, cantou.', 'o rei']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {creio em Deus}, {em Deus} é:'), options: [T('objeto direto'), T('objeto indireto'), T('sujeito')], answer: 1, explanation: T('Completa o verbo com a preposição {em}. O sujeito é {eu}, oculto.') },
  exercises: [
    { kind: 'fill', prompt: T('Troque {a luz} por um pronome: {Deus criou a luz}, «Deus ___ criou».'), answer: 'a', hint: T('Objeto direto, feminino, singular.'), explanation: T('O objeto direto feminino singular é retomado pelo pronome {a}.') },
    { kind: 'choose', prompt: T('Em {Deus é amor}, {amor} é:'), options: [T('objeto direto'), T('predicativo do sujeito'), T('adjunto adverbial')], answer: 1, explanation: T('{é} é verbo de ligação: une {Deus} ao que se diz dele.') },
    { kind: 'match', prompt: T('Que termo está entre parênteses?'), pairs: [{ a: '(Pai), pequei.', b: T('vocativo') }, { a: 'Davi, (o rei), cantou.', b: T('aposto') }, { a: 'A luz foi feita (por Deus).', b: T('agente da passiva') }, { a: 'Ele voltou (cedo).', b: T('adjunto adverbial') }], answer: [0, 1, 2, 3], explanation: T('O vocativo chama; o aposto explica; o agente faz a ação; o adjunto dá a circunstância.') },
  ],
};
