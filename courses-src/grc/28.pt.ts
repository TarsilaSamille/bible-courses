import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Números e tempo'),
  subtitle: T('εἷς, δύο, τρεῖς; νυκτός; ὥρα τρίτη'),
  section: T('A frase'),
  bibleRef: ['MRK.12.29', 'JHN.2.1', 'JHN.3.2', 'MAT.4.2', 'MRK.15.25'],
  body: C(`Os primeiros números mudam de forma; os demais, até cem, quase todos são fixos.

## Um, dois, três

«Um» tem três gêneros: {εἷς}, {μία}, {ἕν}. Atenção aos sinais: {εἷς} «um», {εἰς} «para»; {ἕν} «um», {ἐν} «em». {δύο} «dois» só muda no dativo, {δυσίν}. {τρεῖς} «três» tem o neutro {τρία}. Com {οὐδέ} «nem» e {εἷς} se forma {οὐδείς}, {οὐδεμία}, {οὐδέν} «ninguém, nenhum, nada».

## O caso marca o tempo

O genitivo diz o período dentro do qual algo acontece: {νυκτός} «de noite». O dativo diz quando: {τῇ ἡμέρᾳ τῇ τρίτῃ} «no terceiro dia». O acusativo diz quanto tempo dura: {ἡμέρας τεσσεράκοντα} «durante quarenta dias».

## As horas

As doze horas do dia se contavam a partir do nascer do sol. A terceira hora fica perto das nove da manhã; a sexta, do meio-dia; a nona, das três da tarde. São medidas aproximadas, porque a luz do dia varia com a estação.`),
  vocab: [
    V('εἷς', 'εἷς', 'um'),
    V('δύο', 'δύο', 'dois'),
    V('τρεῖς', 'τρεῖς', 'três'),
    V('πέντε', 'πέντε', 'cinco'),
    V('ἑπτά', 'ἑπτά', 'sete'),
    V('δέκα', 'δέκα', 'dez'),
    V('δώδεκα', 'δώδεκα', 'doze'),
    V('πρῶτος', 'πρῶτος', 'primeiro'),
    V('δεύτερος', 'δεύτερος', 'segundo'),
    V('γάμος', 'γάμος', 'casamento, festa de casamento'),
    V('νηστεύω', 'νηστεύω', 'jejuar'),
  ],
  rules: [
    { n: '1', text: T('Tempo no genitivo: dentro de. No dativo: quando. No acusativo: por quanto tempo.') },
    { n: '2', text: T('{εἷς}, {μία}, {ἕν} concorda com o nome.') },
    { n: '3', text: T('Os ordinais se declinam como {ἀγαθός} ou {ἅγιος}: {τρίτος}, {τρίτη}, {τρίτον}.') },
  ],
  notes: [
    { label: T('Contar incluindo o começo'), text: T('Na contagem antiga era comum incluir o dia inicial. Por isso {τῇ ἡμέρᾳ τῇ τρίτῃ} pode corresponder ao que chamamos «dois dias depois».') },
  ],
  examples: [
    { text: 'κύριος ὁ θεὸς ἡμῶν κύριος εἷς ἐστιν', translit: 'kyrios ho theos hēmōn kyrios heis estin', gloss: T('O Senhor nosso Deus é um só Senhor.') },
    { text: 'τῇ ἡμέρᾳ τῇ τρίτῃ γάμος ἐγένετο', translit: 'tē hēmera tē tritē gamos egeneto', gloss: T('No terceiro dia houve um casamento.') },
    { text: 'οὗτος ἦλθεν πρὸς αὐτὸν νυκτός', translit: 'houtos ēlthen pros auton nyktos', gloss: T('Este veio a ele de noite.') },
    { text: 'νηστεύσας ἡμέρας τεσσεράκοντα', translit: 'nēsteusas hēmeras tesserakonta', gloss: T('tendo jejuado quarenta dias') },
  ],
  tables: [
    { caption: T('Um, dois, três'), head: [T('Caso'), T('um'), T('uma'), T('um (neutro)'), T('dois'), T('três'), T('três (neutro)')], rows: [[T('nominativo'), 'εἷς', 'μία', 'ἕν', 'δύο', 'τρεῖς', 'τρία'], [T('genitivo'), 'ἑνός', 'μιᾶς', 'ἑνός', 'δύο', 'τριῶν', 'τριῶν'], [T('dativo'), 'ἑνί', 'μιᾷ', 'ἑνί', 'δυσί(ν)', 'τρισί(ν)', 'τρισί(ν)'], [T('acusativo'), 'ἕνα', 'μίαν', 'ἕν', 'δύο', 'τρεῖς', 'τρία']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ἡμέρας τεσσεράκοντα} em Mateus 4:2 é acusativo. O que indica?'), options: [T('em que dia começou'), T('quanto tempo durou'), T('em que parte do dia foi')], answer: 1, explanation: T('O acusativo de tempo diz a duração: quarenta dias de jejum.') },
  exercises: [
    { kind: 'fill', prompt: T('Diga «de noite», com {νύξ} no genitivo: «ἦλθεν ___».'), answer: 'νυκτός', hint: T('O radical é {νυκτ-}.'), explanation: T('Terceira declinação, genitivo em {-ός}: «veio de noite».') },
    { kind: 'choose', prompt: T('{ὥρα τρίτη} em Marcos 15:25, contando do nascer do sol, é perto de:'), options: [T('três da manhã'), T('nove da manhã'), T('três da tarde')], answer: 1, explanation: T('O dia começava por volta das seis; a terceira hora termina perto das nove.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'εἷς', b: T('um (masculino)') }, { a: 'εἰς', b: T('para') }, { a: 'ἕν', b: T('um (neutro)') }, { a: 'ἐν', b: T('em') }], answer: [0, 1, 2, 3], explanation: T('O espírito áspero marca o número; o brando marca a preposição.') },
  ],
};
