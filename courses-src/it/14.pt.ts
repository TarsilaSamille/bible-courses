import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('A voz passiva'),
  subtitle: T('è scritto, fu fatto, si vende'),
  section: T('Os pronomes e a passiva'),
  bibleRef: ['JHN.1.3', 'JHN.1.10', 'MAT.5.4'],
  body: C(`Na passiva, o sujeito recebe a ação. Faz-se com {essere} + particípio: {il libro è scritto da Luca} «o livro é escrito por Lucas».

## O tempo está em essere

{è scritto} «é escrito», {fu scritto} «foi escrito», {sarà scritto} «será escrito», {è stato scritto} também «foi escrito», no passado composto. O auxiliar nunca é {avere}, nem no passado composto.

## O particípio concorda

{la lettera è scritta}, {i libri sono scritti}, {le parole furono scritte}.

## da, o autor

«Por» é {da}, que se junta ao artigo: {dal padre} «pelo pai». Com a pessoa por meio de quem, usa-se {per mezzo di}.

## venire e si

{venire} no lugar de {essere} mostra a ação acontecendo: {la porta viene aperta} «a porta está sendo aberta». E {si} faz uma passiva sem autor: {si vende una casa} «vende-se uma casa», {si vendono case} «vendem-se casas». O verbo concorda com a coisa.`),
  vocab: [
    V('scrivere', 'scrivere', 'escrever'),
    V('lettera', 'lettera', 'carta, letra'),
    V('vendere', 'vendere', 'vender'),
    V('aperto', 'aprire', 'aberto'),
    V('porta', 'porta', 'porta'),
    V('da', 'da', 'por, de (origem)'),
    V('consolare', 'consolare', 'consolar'),
    V('chiamare', 'chiamare', 'chamar'),
    V('afflitto', 'afflitto', 'aflito'),
  ],
  rules: [
    { n: '1', text: T('Passiva = {essere} no tempo certo + particípio que concorda.') },
    { n: '2', text: T('O autor vem com {da}.') },
    { n: '3', text: T('{si} + verbo: singular com uma coisa, plural com várias.') },
  ],
  notes: [
    { label: T('Dois sentidos de è aperta'), text: T('{la porta è aperta} pode ser «está aberta» ou «é aberta». Com {viene aperta} só sobra a ação.') },
  ],
  examples: [
    { text: 'e il mondo fu fatto per mezzo di lui', gloss: T('E o mundo foi feito por meio dele.') },
    { text: 'perché saranno consolati', gloss: T('Porque serão consolados.') },
    { text: 'Qui si vendono libri.', gloss: T('Aqui se vendem livros.') },
  ],
  tables: [
    { caption: T('A passiva em cada tempo'), head: [T('Tempo'), T('«A carta… escrita»')], rows: [[T('presente'), 'è scritta'], ['imperfetto', 'era scritta'], ['passato prossimo', 'è stata scritta'], ['passato remoto', 'fu scritta'], [T('futuro'), 'sarà scritta']] },
  ],
  exercise: { kind: 'choose', prompt: T('«As palavras foram escritas» é:'), options: [T('Le parole furono scritto'), T('Le parole fu scritte'), T('Le parole furono scritte')], answer: 2, explanation: T('{parole} é feminino plural: verbo no plural e particípio em {-e}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Il libro è scritto ___ Luca».'), answer: 'da', hint: T('Quem fez a ação.'), explanation: T('O autor da passiva vem com {da}.') },
    { kind: 'choose', prompt: T('O auxiliar em {è stato scritto} é:'), options: [T('avere'), T('venire'), T('essere')], answer: 2, explanation: T('{è} e {stato} vêm os dois de {essere}.') },
    { kind: 'match', prompt: T('Ligue a ativa à passiva.'), pairs: [{ a: 'scrive', b: 'è scritto' }, { a: 'scriverà', b: 'sarà scritto' }, { a: 'scriveva', b: 'era scritto' }, { a: 'ha scritto', b: 'è stato scritto' }], answer: [0, 1, 2, 3], explanation: T('O tempo do verbo ativo passa para {essere}.') },
  ],
};
