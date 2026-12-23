import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Verbos em -μι'),
  subtitle: T('δίδωμι, τίθημι, ἵστημι'),
  section: T('O verbo'),
  bibleRef: ['JHN.14.27', 'JHN.3.16', 'JHN.10.11', 'LUK.24.36'],
  body: C(`Um grupo pequeno e muito usado termina em {-μι}: {δίδωμι} «dar», {τίθημι} «pôr», {ἵστημι} «pôr de pé».

## O presente

A primeira sílaba se repete com {ι}: {δί-δω-μι}, {τί-θη-μι}. No singular os finais são {-μι}, {-ς}, {-σι(ν)}: {δίδωμι}, {δίδως}, {δίδωσιν}. No plural a vogal fica breve: {δίδομεν}, {δίδοτε}, {διδόασιν}.

## O aoristo com {κ}

Em vez de {σ}, dois deles têm {κ} no singular e, no Novo Testamento, em geral também no plural: {ἔδωκα} «dei», {ἔδωκεν} «deu», {ἔθηκα} «pus», {ἔθηκεν} «pôs». A repetição some, porque pertence ao presente.

## Os dois aoristos de {ἵστημι}

{ἔστησα} é «pus de pé», com objeto. {ἔστην} é «fiquei de pé», sem objeto: {ἔστη ἐν μέσῳ} «ele ficou de pé no meio».

## Os compostos

Com preposição na frente, surgem verbos muito comuns: {ἀφίημι} «deixar, perdoar», {παραδίδωμι} «entregar», {ἀνίστημι} «levantar».`),
  vocab: [
    V('δίδωμι', 'δίδωμι', 'dar'),
    V('τίθημι', 'τίθημι', 'pôr'),
    V('ἵστημι', 'ἵστημι', 'pôr de pé, ficar de pé'),
    V('ἀφίημι', 'ἀφίημι', 'deixar, perdoar'),
    V('παραδίδωμι', 'παραδίδωμι', 'entregar'),
    V('ἀνίστημι', 'ἀνίστημι', 'levantar, ressuscitar'),
    V('εἰρήνη', 'εἰρήνη', 'paz'),
    V('ψυχή', 'ψυχή', 'vida, alma'),
    V('πρόβατον', 'πρόβατον', 'ovelha'),
    V('ὑπέρ', 'ὑπέρ', 'por, em favor de (com genitivo)'),
  ],
  rules: [
    { n: '1', text: T('Presente singular: {-μι}, {-ς}, {-σι(ν)}, com a primeira sílaba repetida.') },
    { n: '2', text: T('Aoristo com {κ}: {ἔδωκα}, {ἔθηκα}.') },
    { n: '3', text: T('{ἔστησα}: pus de pé. {ἔστην}: fiquei de pé.') },
  ],
  notes: [
    { label: T('Dois imperativos para guardar'), text: T('{δός} «dá!» vem de {δίδωμι}, e {ἄφες} «deixa! perdoa!» vem de {ἀφίημι}. Os dois são aoristos e estão no Pai-Nosso.') },
  ],
  examples: [
    { text: 'εἰρήνην τὴν ἐμὴν δίδωμι ὑμῖν', translit: 'eirēnēn tēn emēn didōmi hymin', gloss: T('A minha paz vos dou.') },
    { text: 'τὸν υἱὸν τὸν μονογενῆ ἔδωκεν', translit: 'ton hyion ton monogenē edōken', gloss: T('Deu o Filho único.') },
    { text: 'ὁ ποιμὴν ὁ καλὸς τὴν ψυχὴν αὐτοῦ τίθησιν ὑπὲρ τῶν προβάτων', translit: 'ho poimēn ho kalos tēn psychēn autou tithēsin hyper tōn probatōn', gloss: T('O bom pastor dá a sua vida pelas ovelhas.') },
    { text: 'αὐτὸς ἔστη ἐν μέσῳ αὐτῶν', translit: 'autos estē en mesō autōn', gloss: T('Ele mesmo se pôs no meio deles.') },
  ],
  tables: [
    { caption: T('O presente em -μι'), head: [T('Pessoa'), 'δίδωμι', 'τίθημι', 'ἵστημι'], rows: [[T('eu'), 'δίδωμι', 'τίθημι', 'ἵστημι'], [T('tu'), 'δίδως', 'τίθης', 'ἵστης'], [T('ele, ela'), 'δίδωσι(ν)', 'τίθησι(ν)', 'ἵστησι(ν)'], [T('nós'), 'δίδομεν', 'τίθεμεν', 'ἵσταμεν'], [T('vós'), 'δίδοτε', 'τίθετε', 'ἵστατε'], [T('eles, elas'), 'διδόασι(ν)', 'τιθέασι(ν)', 'ἱστᾶσι(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{δίδωσιν} quer dizer:'), options: [T('eles dão'), T('ele dá'), T('ele deu')], answer: 1, explanation: T('{-σιν} aqui é o final de «ele». «Eles dão» é {διδόασιν}, e «ele deu» é {ἔδωκεν}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {δίδωμι} no aoristo, «eu»: ___'), answer: 'ἔδωκα', hint: T('Aumento, sem repetição, e {κ} no lugar do {σ}.'), explanation: T('{ἔ} + {δω} + {κα}: «dei».') },
    { kind: 'choose', prompt: T('Qual forma quer dizer «fiquei de pé», sem objeto?'), options: [T('ἔστησα'), T('ἔστην'), T('ἵστημι')], answer: 1, explanation: T('{ἔστησα} pede objeto: «pus alguém de pé». {ἵστημι} é presente.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'ἀφίημι', b: T('perdoar') }, { a: 'παραδίδωμι', b: T('entregar') }, { a: 'τίθημι', b: T('pôr') }, { a: 'ἀνίστημι', b: T('levantar') }], answer: [0, 1, 2, 3], explanation: T('A preposição da frente muda o sentido: {παρα-} com «dar» forma «entregar», {ἀν-} com «pôr de pé» forma «levantar».') },
  ],
};
