import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Objetos, complemento nominal e agente da passiva'),
  subtitle: T('eles verão a Deus, feito por ele'),
  section: T('A oração e seus termos'),
  bibleRef: ['MAT.5.8', 'JHN.1.10', 'LUK.15.12'],
  body: C(`Estes termos completam um sentido. Para distingui-los, veja que palavra eles completam.

## Os objetos

Completam um verbo. O direto vem sem preposição pedida: {viu o filho}. O indireto vem com a preposição que o verbo pede: {obedeceu ao pai}. Um verbo pode ter os dois: {deu a parte ao filho}. Em {eles verão a Deus}, o {a} não é pedido por {ver}: trata-se de objeto direto preposicionado.

## O complemento nominal

Completa um substantivo ou adjetivo que pede preposição: {obediência à lei}, {cheio de graça}. Não o confunda com o adjunto adnominal. Se o termo indica quem age, é adjunto: {o amor da mãe pelo filho}, a mãe ama. Se indica quem recebe, é complemento: {o amor ao filho}.

## O agente da passiva

Na voz ativa, o sujeito age: {ele fez o mundo}. Na passiva, o sujeito recebe a ação, e quem age vem com {por}: {o mundo foi feito por ele}.`),
  vocab: [
    V('voz', 'voz', 'forma do verbo que mostra se o sujeito age ou recebe'),
    V('ativa', 'ativo', 'em que o sujeito age'),
    V('passiva', 'passivo', 'em que o sujeito recebe a ação'),
    V('agente', 'agente', 'quem pratica a ação'),
    V('obediência', 'obediência', 'ato de obedecer'),
    V('feito', 'fazer', 'particípio de «fazer»'),
    V('limpos', 'limpo', 'puros'),
    V('conheceu', 'conhecer', 'teve conhecimento de'),
    V('pertence', 'pertencer', 'é de alguém'),
  ],
  rules: [
    { n: '1', text: T('Completa verbo: objeto. Completa nome: complemento nominal.') },
    { n: '2', text: T('O objeto direto da ativa vira o sujeito da passiva.') },
    { n: '3', text: T('Quem age na passiva vem, em geral, com {por}.') },
  ],
  notes: [
    { label: T('{o amor de Deus}'), text: T('Fora do contexto, {o amor de Deus} aceita duas leituras. Se Deus ama, {de Deus} é adjunto adnominal. Se Deus é amado, é complemento nominal. {o amor a Deus} só aceita a segunda leitura.') },
  ],
  examples: [
    { text: 'eles verão a Deus', gloss: T('«A Deus» é objeto direto preposicionado: «ver» não pede preposição.') },
    { text: 'o mundo foi feito por ele e o mundo não o conheceu', gloss: T('«Por ele» é agente da passiva; «o», antes de «conheceu», é objeto direto.') },
    { text: 'E ele repartiu por eles a fazenda', gloss: T('A voz é ativa: «ele» age, e «por eles» quer dizer «entre eles». Não é agente da passiva.') },
  ],
  tables: [
    { caption: T('Da ativa à passiva'), head: [T('Voz ativa'), T('Voz passiva')], rows: [['Deus criou a luz.', 'A luz foi criada por Deus.'], ['O pai viu o filho.', 'O filho foi visto pelo pai.'], ['Os pastores guardam a ovelha.', 'A ovelha é guardada pelos pastores.'], ['Ele fará a paz.', 'A paz será feita por ele.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {eles verão a Deus}, {a Deus} é:'), options: [T('objeto direto preposicionado'), T('objeto indireto'), T('complemento nominal')], answer: 0, explanation: T('{ver} é transitivo direto. A preposição aparece por ênfase ou reverência.') },
  exercises: [
    { kind: 'fill', prompt: T('Passe para a passiva: {Ele criou a luz}, «A luz foi ___ por ele».'), answer: 'criada', hint: T('O particípio concorda com o sujeito da passiva.'), explanation: T('{a luz} é feminino singular, e o particípio de {criar} toma essa forma.') },
    { kind: 'choose', prompt: T('Em {a obediência à lei}, {à lei} é:'), options: [T('complemento nominal'), T('objeto indireto'), T('agente da passiva')], answer: 0, explanation: T('Completa o nome {obediência}. Se completasse {obedecer}, seria objeto indireto.') },
    { kind: 'match', prompt: T('Que termo está entre parênteses?'), pairs: [{ a: 'Ela partiu (o pão).', b: T('objeto direto') }, { a: 'Ela obedece (ao pai).', b: T('objeto indireto') }, { a: 'A luz foi feita (por Deus).', b: T('agente da passiva') }, { a: 'Ele é fiel (à promessa).', b: T('complemento nominal') }], answer: [0, 1, 2, 3], explanation: T('{partiu} e {obedece} são verbos; {fiel} é adjetivo; {foi feita} é voz passiva.') },
  ],
};
