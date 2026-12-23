import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('A voz passiva'),
  subtitle: T('amatur, amabitur, amatus est'),
  section: T('Os tempos do verbo e os modos'),
  bibleRef: ['JHN.1.6', 'JHN.3.18', 'JHN.14.21'],
  body: C(`Na voz passiva o sujeito recebe a ação: {servus vocatur} «o servo é chamado».

## Uma palavra só

No presente, no imperfeito e no futuro, a passiva se faz com os finais {-r}, {-ris}, {-tur}, {-mur}, {-mini}, {-ntur}, os mesmos dos depoentes: {amor} «sou amado», {amabatur} «era amado», {amabitur} «será amado». Na terceira e na quarta conjugação o futuro é {mittetur}, {audietur}.

## Duas palavras

O perfeito usa o particípio passivo com {sum}: {amatus est} «foi amado». O particípio vem da quarta parte do verbo e concorda com o sujeito: {Maria vocata est}, {verba audita sunt}.

## Um engano comum

{vocatus est} não é «é chamado», embora {est} seja «é». O sentido é de passado: «foi chamado».

## Por quem

A pessoa que age vai no ablativo com {a} ou {ab}: {a Deo missus}. {ab} aparece antes de vogal e de {h}; {a} aparece antes de muitas consoantes. A coisa usada vai no ablativo sem preposição: {verbo vocatus est} «foi chamado com uma palavra».`),
  vocab: [
    V('amatus', 'amo', 'amado'),
    V('missus', 'mitto', 'enviado'),
    V('vocatus', 'voco', 'chamado'),
    V('judico', 'judico', 'julgar (inf. judicare)'),
    V('salvo', 'salvo', 'salvar (inf. salvare)'),
    V('aperio', 'aperio', 'abrir (inf. aperire)'),
    V('a', 'a', 'por, de (+ ablativo)'),
    V('jam', 'jam', 'já'),
    V('altissimus', 'altus', 'altíssimo'),
  ],
  rules: [
    { n: '1', text: T('Finais passivos: {-r}, {-ris}, {-tur}, {-mur}, {-mini}, {-ntur}.') },
    { n: '2', text: T('Perfeito passivo: particípio + {sum}, com sentido de passado.') },
    { n: '3', text: T('Pessoa que age: {a} ou {ab} + ablativo. Coisa usada: só ablativo.') },
  ],
  notes: [
    { label: T('A vogal do futuro'), text: T('Em {amabitur} há {i}, mas «tu» é {amaberis}, com {e}. Em {mittitur} «é enviado» e {mittetur} «será enviado», uma só vogal separa presente e futuro.') },
  ],
  examples: [
    { text: 'Fuit homo missus a Deo', gloss: T('Houve um homem enviado por Deus.') },
    { text: 'Qui autem diligit me, diligetur a Patre meo', gloss: T('E quem me ama será amado por meu Pai.') },
    { text: 'qui autem non credit, jam judicatus est', gloss: T('Mas quem não crê já foi julgado.') },
  ],
  tables: [
    { caption: T('A passiva de amo'), head: [T('Pessoa'), T('Presente'), T('Imperfeito'), T('Futuro'), T('Perfeito')], rows: [[T('eu'), 'amor', 'amabar', 'amabor', 'amatus sum'], [T('tu'), 'amaris', 'amabaris', 'amaberis', 'amatus es'], [T('ele'), 'amatur', 'amabatur', 'amabitur', 'amatus est'], [T('nós'), 'amamur', 'amabamur', 'amabimur', 'amati sumus'], [T('vós, vocês'), 'amamini', 'amabamini', 'amabimini', 'amati estis'], [T('eles'), 'amantur', 'amabantur', 'amabuntur', 'amati sunt']] },
  ],
  exercise: { kind: 'choose', prompt: T('{amatus est} é:'), options: [T('será amado'), T('foi amado'), T('amou')], answer: 1, explanation: T('Particípio passivo com {est} forma o perfeito passivo. «Amou» é {amavit}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Servus a domino ___» («o servo é chamado pelo senhor»; use {voco}).'), answer: 'vocatur', hint: T('Presente passivo, uma palavra só.'), explanation: T('No presente a passiva troca {-t} por {-tur}.') },
    { kind: 'choose', prompt: T('«Pelo rei», com verbo passivo, é:'), options: [T('a regem'), T('a rege'), T('a regis')], answer: 1, explanation: T('{a} pede ablativo, e o ablativo de {rex} é {rege}.') },
    { kind: 'match', prompt: T('Ligue o latim ao sentido.'), pairs: [{ a: 'mittit', b: T('envia') }, { a: 'mittitur', b: T('é enviado') }, { a: 'mittetur', b: T('será enviado') }, { a: 'missus est', b: T('foi enviado') }], answer: [0, 1, 2, 3], explanation: T('{-t} é ativo, {-tur} é passivo, e o perfeito passivo tem duas palavras.') },
  ],
};
