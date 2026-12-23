import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Leitura: 1 João 1:1-4'),
  subtitle: T('Ὃ ἦν ἀπ’ ἀρχῆς'),
  section: T('Leituras'),
  bibleRef: ['1JN.1.1-4'],
  body: C(`A carta começa com uma frase longa, que só encontra o verbo principal no versículo 3.

## Versículo 1

{ὅ} «o que» aparece quatro vezes. É neutro, embora o tema seja {ὁ λόγος τῆς ζωῆς}. O primeiro é sujeito de {ἦν}; os outros são objeto. {ἀκηκόαμεν} e {ἑωράκαμεν} são perfeitos, «temos ouvido, temos visto». {ἐθεασάμεθα} «contemplamos» e {ἐψηλάφησαν} «apalparam» são aoristos. O sujeito de {ἐψηλάφησαν} é {αἱ χεῖρες ἡμῶν} «as nossas mãos».

## Versículo 2

É um parêntese. {ἐφανερώθη} «foi manifestada» é aoristo passivo e aparece no começo e no fim. Entre os dois há três verbos em «nós»: um perfeito, {ἑωράκαμεν}, e dois presentes, {μαρτυροῦμεν} e {ἀπαγγέλλομεν}.

## Versículo 3

Aqui chega o verbo principal, {ἀπαγγέλλομεν} «anunciamos», com a finalidade: {ἵνα… κοινωνίαν ἔχητε} «para que tenhais comunhão», subjuntivo presente.

## Versículo 4

{ᾖ πεπληρωμένη} junta o subjuntivo de {εἰμί} e o particípio perfeito passivo: «esteja completa».`),
  vocab: [
    V('θεάομαι', 'θεάομαι', 'contemplar'),
    V('ψηλαφάω', 'ψηλαφάω', 'apalpar'),
    V('χείρ', 'χείρ', 'mão'),
    V('ὀφθαλμός', 'ὀφθαλμός', 'olho'),
    V('μαρτυρέω', 'μαρτυρέω', 'testemunhar'),
    V('ἀπαγγέλλω', 'ἀπαγγέλλω', 'anunciar'),
    V('κοινωνία', 'κοινωνία', 'comunhão'),
    V('χαρά', 'χαρά', 'alegria'),
    V('ὅστις', 'ὅστις', 'que, o qual'),
    V('περί', 'περί', 'sobre, a respeito de (com genitivo)'),
  ],
  rules: [
    { n: '1', text: T('Ache primeiro o verbo principal; as frases com {ὅ} dependem dele.') },
    { n: '2', text: T('{ἵνα} + subjuntivo dá a finalidade do anúncio e da escrita.') },
    { n: '3', text: T('{εἰμί} + particípio perfeito forma um perfeito em duas palavras.') },
  ],
  notes: [
    { label: T('Por que o neutro?'), text: T('O texto não explica por que {ὅ} é neutro. Muitos entendem que ele abarca tudo o que se anuncia: a pessoa, as palavras e os fatos. É interpretação; a gramática mostra apenas a forma neutra.') },
  ],
  examples: [
    { text: 'Ὃ ἦν ἀπ’ ἀρχῆς, ὃ ἀκηκόαμεν, ὃ ἑωράκαμεν τοῖς ὀφθαλμοῖς ἡμῶν', translit: 'ho ēn ap’ archēs, ho akēkoamen, ho heōrakamen tois ophthalmois hēmōn', gloss: T('O que era desde o princípio, o que temos ouvido, o que temos visto com os nossos olhos') },
    { text: 'καὶ ἡ ζωὴ ἐφανερώθη', translit: 'kai hē zōē ephanerōthē', gloss: T('E a vida foi manifestada.') },
    { text: 'ἵνα καὶ ὑμεῖς κοινωνίαν ἔχητε μεθ’ ἡμῶν', translit: 'hina kai hymeis koinōnian echēte meth’ hēmōn', gloss: T('para que também vós tenhais comunhão conosco') },
    { text: 'ἵνα ἡ χαρὰ ἡμῶν ᾖ πεπληρωμένη', translit: 'hina hē chara hēmōn ē peplērōmenē', gloss: T('para que a nossa alegria esteja completa') },
  ],
  tables: [
    { caption: T('Os verbos do texto'), head: [T('Forma'), T('Verbo'), T('Análise'), T('Sentido')], rows: [['ἀκηκόαμεν', 'ἀκούω', T('perfeito, «nós»'), T('temos ouvido')], ['ἑωράκαμεν', 'ὁράω', T('perfeito, «nós»'), T('temos visto')], ['ἐθεασάμεθα', 'θεάομαι', T('aoristo médio, «nós»'), T('contemplamos')], ['ἐψηλάφησαν', 'ψηλαφάω', T('aoristo ativo, «eles, elas»'), T('apalparam')], ['ἐφανερώθη', 'φανερόω', T('aoristo passivo, «ele, ela»'), T('foi manifestada')], ['ἀπαγγέλλομεν', 'ἀπαγγέλλω', T('presente ativo, «nós»'), T('anunciamos')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o sujeito de {ἐψηλάφησαν}?'), options: [T('τοῖς ὀφθαλμοῖς ἡμῶν'), T('τοῦ λόγου τῆς ζωῆς'), T('αἱ χεῖρες ἡμῶν')], answer: 2, explanation: T('{αἱ χεῖρες} é nominativo plural, e o verbo está em «eles, elas». Os outros são dativo e genitivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete o versículo 3 com {ἔχω} no subjuntivo presente, «vós»: «ἵνα καὶ ὑμεῖς κοινωνίαν ___».'), answer: 'ἔχητε', hint: T('O indicativo é {ἔχετε}; alongue a vogal.'), explanation: T('Depois de {ἵνα} vem o subjuntivo, com {η}.') },
    { kind: 'choose', prompt: T('{ἐφανερώθη} é:'), options: [T('perfeito ativo'), T('futuro passivo'), T('aoristo passivo')], answer: 2, explanation: T('Aumento {ἐ-} e {-θη} no fim: «foi manifestada». O perfeito ativo é {πεφανέρωκα}.') },
    { kind: 'match', prompt: T('Ligue a forma ao tempo e modo.'), pairs: [{ a: 'ἀκηκόαμεν', b: T('perfeito') }, { a: 'ἐψηλάφησαν', b: T('aoristo') }, { a: 'μαρτυροῦμεν', b: T('presente') }, { a: 'ἦν', b: T('imperfeito') }], answer: [0, 1, 2, 3], explanation: T('O redobro mostra o perfeito, o aumento com {σ} o aoristo, e a contração {ου} o presente.') },
  ],
};
