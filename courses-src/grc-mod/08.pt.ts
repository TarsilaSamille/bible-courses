import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Meu, teu, seu'),
  subtitle: T('ο πατέρας μου, το όνομά σου'),
  section: T('O nome e o artigo'),
  bibleRef: ['JHN.20.28'],
  body: C(`Para dizer «meu», o grego põe uma palavrinha depois do nome e mantém o artigo: {ο πατέρας μου} (o patéras mu), ao pé da letra «o pai de mim».

## As formas

{μου} (mu) «meu», {σου} (su) «teu», {του} (tu) «dele», {της} (tis) «dela», {μας} (mas) «nosso», {σας} (sas) «vosso, de vocês», {τους} (tus) «deles, delas».

Elas não mudam com o gênero nem com o número da coisa: {το βιβλίο μου} «meu livro», {τα βιβλία μου} «meus livros».

## Dele ou dela

O grego distingue o que «seu» deixa em dúvida: {η μητέρα του} (i mitéra tu) «a mãe dele», {η μητέρα της} (i mitéra tis) «a mãe dela».

## Um segundo acento

Essas palavrinhas não têm força própria e se apoiam no nome. Se o nome tem o acento na antepenúltima sílaba, ganha outro na última: {το όνομα}, {το όνομά μου} (to ónomá mu); {ο δάσκαλος}, {ο δάσκαλός μας} (o dháskalós mas).

## Com destaque

«É meu» se diz com {δικός} (dhikós): {Το βιβλίο είναι δικό μου} (to vivlío íne dhikó mu) «o livro é meu».`),
  vocab: [
    V('μου', 'μου', 'meu, minha (mu)'),
    V('σου', 'σου', 'teu, tua (su)'),
    V('του', 'του', 'dele (tu)'),
    V('της', 'της', 'dela (tis)'),
    V('μας', 'μας', 'nosso, nossa (mas)'),
    V('σας', 'σας', 'vosso, de vocês (sas)'),
    V('τους', 'τους', 'deles, delas (tus)'),
    V('Κύριος', 'κύριος', 'Senhor (kírios)'),
    V('δικός', 'δικός', 'próprio, de alguém (dhikós)'),
    V('λαός', 'λαός', 'povo (laós)'),
  ],
  rules: [
    { n: '1', text: T('Artigo + nome + {μου}, {σου}, {του}, {της}, {μας}, {σας}, {τους}.') },
    { n: '2', text: T('O possessivo não muda com a coisa possuída.') },
    { n: '3', text: T('Nome com acento na antepenúltima ganha um segundo acento: {το όνομά σου}.') },
  ],
  notes: [
    { label: T('O nome muda, o possessivo não'), text: T('No acusativo o artigo e o nome mudam como na lição anterior: {ο φίλος μου}, {βλέπω τον φίλο μου} (vlépo ton fílo mu) «vejo meu amigo».') },
  ],
  examples: [
    { text: 'ὁ κύριός μου καὶ ὁ θεός μου', translit: 'o kíriós mu ke o theós mu', gloss: T('Grego antigo: Meu Senhor e meu Deus.') },
    { text: 'Ο Κύριός μου και ο Θεός μου.', translit: 'o kíriós mu ke o theós mu', gloss: T('A mesma frase na escrita de hoje: Meu Senhor e meu Deus.') },
    { text: 'Τα παιδιά μας αγαπούν τον δάσκαλό τους.', translit: 'ta pedhyá mas aghapún ton dháskaló tus', gloss: T('Nossos filhos amam o professor deles.') },
  ],
  tables: [
    { caption: T('Os possessivos'), head: [T('Dono'), T('Forma'), T('Exemplo')], rows: [[T('eu'), 'μου', 'το σπίτι μου'], [T('tu'), 'σου', 'το σπίτι σου'], [T('ele'), 'του', 'το σπίτι του'], [T('ela'), 'της', 'το σπίτι της'], [T('nós'), 'μας', 'το σπίτι μας'], [T('vós'), 'σας', 'το σπίτι σας'], [T('eles, elas'), 'τους', 'το σπίτι τους']] },
  ],
  exercise: { kind: 'choose', prompt: T('«A mãe dela» é:'), options: [T('η μητέρα του'), T('η της μητέρα'), T('η μητέρα της')], answer: 2, explanation: T('{της} aponta uma dona, e o possessivo vem depois do nome.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha o possessivo: «ο πατέρας ___» («nosso pai»).'), answer: 'μας', hint: T('O dono é «nós».'), explanation: T('{μας} é «nosso», para um ou muitos objetos.') },
    { kind: 'choose', prompt: T('Qual escrita está certa?'), options: [T('το όνομα μού'), T('το ονομά μου'), T('το όνομά μου')], answer: 2, explanation: T('{όνομα} tem o acento na antepenúltima; com {μου}, ganha outro na última e conserva o primeiro.') },
    { kind: 'match', prompt: T('Ligue o grego ao sentido.'), pairs: [{ a: 'ο φίλος μου', b: T('meu amigo') }, { a: 'ο φίλος μας', b: T('nosso amigo') }, { a: 'ο φίλος τους', b: T('o amigo deles') }, { a: 'ο φίλος σου', b: T('teu amigo') }], answer: [0, 1, 2, 3], explanation: T('Só o possessivo muda, e ele indica o dono.') },
  ],
};
