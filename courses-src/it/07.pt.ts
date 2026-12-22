import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('O congiuntivo e os pronomes'),
  subtitle: T('spero che venga; Dio ti ama'),
  section: T('O passado e a leitura'),
  bibleRef: ['JHN.3.16', 'JHN.14.27'],
  body: C(`O {congiuntivo} é o nosso subjuntivo: aparece depois de desejo, dúvida, opinião e finalidade.

## O presente

{-are} dá {-i}: {che io parli}. {-ere} e {-ire} dão {-a}: {che io creda}, {che io dorma}, {che io finisca}. As três pessoas do singular são iguais, e por isso o pronome costuma aparecer. «Nós» é {-iamo} e «vós» é {-iate}.

## Os irregulares

{sia} «seja», {abbia} «tenha», {faccia} «faça», {venga} «venha», {vada} «vá», {possa} «possa».

## Quando usar

Depois de {spero che} «espero que», {credo che} «acho que», {voglio che} «quero que», {affinché} «para que». Em italiano até «acho que» pede subjuntivo: {credo che sia vero}. Mas {so che} «sei que» fica no indicativo, porque é certeza.

## Pronomes de objeto

{mi}, {ti}, {lo}, {la}, {ci}, {vi}, {li}, {le} vêm antes do verbo conjugado: {Dio ti ama} «Deus te ama», {lo vedo} «eu o vejo».`),
  vocab: [
    V('sperare', 'sperare', 'esperar (ter esperança)'),
    V('affinché', 'affinché', 'para que'),
    V('sia', 'essere', 'seja'),
    V('abbia', 'avere', 'tenha'),
    V('venga', 'venire', 'venha'),
    V('chiunque', 'chiunque', 'quem quer que'),
    V('perire', 'perire', 'perecer'),
    V('eterno', 'eterno', 'eterno'),
    V('vedere', 'vedere', 'ver'),
    V('cuore', 'cuore', 'coração'),
  ],
  rules: [
    { n: '1', text: T('Desejo, opinião e finalidade + {che} = {congiuntivo}.') },
    { n: '2', text: T('Certeza ({so che}) = indicativo.') },
    { n: '3', text: T('Pronome de objeto antes do verbo conjugado.') },
  ],
  notes: [
    { label: T('Mesmo sujeito'), text: T('Se quem quer e quem faz é a mesma pessoa, usa-se o infinitivo: {voglio venire} «quero vir». Com outra pessoa: {voglio che tu venga}.') },
  ],
  examples: [
    { text: 'affinché chiunque crede in lui non perisca, ma abbia vita eterna', gloss: T('Para que todo o que nele crê não pereça, mas tenha a vida eterna.') },
    { text: 'Il vostro cuore non sia turbato', gloss: T('Não se perturbe o vosso coração.') },
    { text: 'Spero che tu venga domani.', gloss: T('Espero que você venha amanhã.') },
  ],
  tables: [
    { caption: T('Congiuntivo presente'), head: [T('Pessoa'), 'parlare', 'credere', 'finire', 'essere', 'avere'], rows: [['che io, tu, lui', 'parli', 'creda', 'finisca', 'sia', 'abbia'], ['che noi', 'parliamo', 'crediamo', 'finiamo', 'siamo', 'abbiamo'], ['che voi', 'parliate', 'crediate', 'finiate', 'siate', 'abbiate'], ['che loro', 'parlino', 'credano', 'finiscano', 'siano', 'abbiano']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Spero che Dio è con te'), T('Spero che Dio sia con te'), T('Spero che Dio essere con te')], answer: 1, explanation: T('{sperare che} pede {congiuntivo}. Com {so che} seria {è}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Dio ___ ama» («Deus nos ama»).'), answer: 'ci', hint: T('«Nos».'), explanation: T('{ci} é «nos» e vem antes do verbo.') },
    { kind: 'choose', prompt: T('O {congiuntivo} de «que tu termines» é:'), options: [T('che tu finisci'), T('che tu finisca'), T('che tu finito')], answer: 1, explanation: T('As três pessoas do singular têm a mesma forma: {finisca}. {finisci} é indicativo.') },
    { kind: 'match', prompt: T('Ligue o indicativo ao congiuntivo.'), pairs: [{ a: 'è', b: 'sia' }, { a: 'ha', b: 'abbia' }, { a: 'viene', b: 'venga' }, { a: 'fa', b: 'faccia' }], answer: [0, 1, 2, 3], explanation: T('São formas de «ele»; as da direita vêm depois de {che} com desejo ou dúvida.') },
  ],
};
