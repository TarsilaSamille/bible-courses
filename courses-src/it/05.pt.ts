import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('O passado: passato prossimo'),
  subtitle: T('ho parlato, sono venuto'),
  section: T('O passado e a leitura'),
  bibleRef: ['JHN.1.10-12', 'JHN.20.29', 'JHN.1.14'],
  body: C(`O passado mais usado tem duas partes: {avere} ou {essere} no presente, mais o particípio. {ho parlato} é «falei».

## O particípio

{-are} dá {-ato}: {parlato}. {-ere} dá {-uto}: {creduto}. {-ire} dá {-ito}: {dormito}. Vários são irregulares: {fatto} «feito», {detto} «dito», {scritto} «escrito», {visto} «visto», {venuto} «vindo».

## avere ou essere

A maioria usa {avere}. Usam {essere} os verbos de ir, vir, nascer, morrer, ficar e tornar-se, e todos os reflexivos: {sono andato}, {è nato}, {è diventato}.

## A concordância

Com {essere}, o particípio concorda com o sujeito: {Maria è venuta}, {i discepoli sono venuti}. Com {avere} ele fica em {-o}, a não ser que venha antes {lo}, {la}, {li} ou {le}: {l’ho vista} «eu a vi».

## O outro passado

A Bíblia também usa o {passato remoto}, de uma palavra só: {disse} «disse», {venne} «veio». Ele narra fatos distantes. {disse} e {ha detto} não são o mesmo tempo.`),
  vocab: [
    V('creduto', 'credere', 'crido'),
    V('detto', 'dire', 'dito'),
    V('fatto', 'fare', 'feito'),
    V('scritto', 'scrivere', 'escrito'),
    V('visto', 'vedere', 'visto'),
    V('venuto', 'venire', 'vindo'),
    V('nato', 'nascere', 'nascido'),
    V('diventato', 'diventare', 'tornado'),
    V('ricevuto', 'ricevere', 'recebido'),
    V('abitare', 'abitare', 'habitar'),
  ],
  rules: [
    { n: '1', text: T('Passado = {avere} ou {essere} no presente + particípio.') },
    { n: '2', text: T('Com {essere}, o particípio concorda com o sujeito.') },
    { n: '3', text: T('Ir, vir, nascer, morrer, ficar, tornar-se e reflexivos: {essere}.') },
  ],
  notes: [
    { label: T('Partire'), text: T('«Partir» faz {sono partito} («eu parti»), com {essere}, porque é um verbo de ir, como {andare}.') },
  ],
  examples: [
    { text: 'È venuto in casa sua e i suoi non l’hanno ricevuto', gloss: T('Veio para o que era seu, e os seus não o receberam.') },
    { text: 'Perché mi hai visto, tu hai creduto', gloss: T('Porque me viste, creste.') },
    { text: 'E la Parola è diventata carne', gloss: T('E a Palavra se fez carne.') },
  ],
  tables: [
    { caption: T('avere ou essere'), head: [T('Verbo'), T('Auxiliar'), T('Exemplo')], rows: [['parlare', 'avere', 'ho parlato'], ['vedere', 'avere', 'ho visto'], ['andare', 'essere', 'sono andato, sono andata'], ['nascere', 'essere', 'è nato, è nata'], ['alzarsi', 'essere', 'si è alzato, si è alzata']] },
  ],
  exercise: { kind: 'choose', prompt: T('Uma mulher diz «eu vim». Qual é a forma?'), options: [T('ho venuto'), T('sono venuto'), T('sono venuta')], answer: 2, explanation: T('{venire} usa {essere}, e o particípio concorda com quem fala: {-a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Gesù ha ___ la verità» (dire).'), answer: 'detto', hint: T('Particípio irregular.'), explanation: T('O particípio de {dire} é {detto}, com dois t.') },
    { kind: 'choose', prompt: T('Qual destas é {passato remoto}, e não {passato prossimo}?'), options: [T('è venuto'), T('ha detto'), T('venne')], answer: 2, explanation: T('O {passato remoto} tem uma palavra só. As outras têm auxiliar.') },
    { kind: 'match', prompt: T('Ligue o infinitivo ao particípio.'), pairs: [{ a: 'fare', b: 'fatto' }, { a: 'scrivere', b: 'scritto' }, { a: 'vedere', b: 'visto' }, { a: 'credere', b: 'creduto' }], answer: [0, 1, 2, 3], explanation: T('Só {creduto} é regular; os outros três se decoram.') },
  ],
};
