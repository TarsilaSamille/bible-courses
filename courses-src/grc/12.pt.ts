import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Quatro verbos irregulares: εἰμί, οἶδα, φημί, ἔρχομαι'),
  subtitle: T('ἦν, οἶδα, ἔφη, ἔρχεται'),
  section: T('O verbo'),
  bibleRef: ['JHN.1.10', 'JHN.9.25', 'JHN.4.25', 'JHN.14.3'],
  body: C(`Estes verbos fogem do modelo de {λύω} e aparecem em toda parte.

## {εἰμί} no passado e no futuro

O imperfeito é {ἤμην}, {ἦς}, {ἦν}, {ἦμεν}, {ἦτε}, {ἦσαν}: «eu era, tu eras». Este verbo não tem aoristo; {ἦν} serve para «era», «estava» e «foi». O futuro é {ἔσομαι} «serei», {ἔσται} «será», {ἔσονται} «serão».

## {οἶδα}

Quer dizer «sei». A forma é de perfeito, mas o sentido é presente: {οἶδα}, {οἶδας}, {οἶδεν}, {οἴδαμεν}, {οἴδατε}, {οἴδασιν}.

## {φημί}

É outro verbo para «dizer». Encontram-se sobretudo {φησίν} «diz» e {ἔφη} «disse».

## {ἔρχομαι}

Quer dizer «vir, ir». Seus finais são outros: {ἔρχομαι}, {ἔρχῃ}, {ἔρχεται}, {ἐρχόμεθα}, {ἔρχεσθε}, {ἔρχονται}. São os finais da voz média. Muitos verbos têm só formas médias no presente e se traduzem como ativos: {γίνομαι} «tornar-se», {δύναμαι} «poder», {πορεύομαι} «ir».`),
  vocab: [
    V('οἶδα', 'οἶδα', 'saber'),
    V('φημί', 'φημί', 'dizer, afirmar'),
    V('ἔρχομαι', 'ἔρχομαι', 'vir, ir'),
    V('πορεύομαι', 'πορεύομαι', 'ir, caminhar'),
    V('τυφλός', 'τυφλός', 'cego'),
    V('ἄρτι', 'ἄρτι', 'agora'),
    V('πάλιν', 'πάλιν', 'de novo'),
    V('ἔσται', 'εἰμί', 'será'),
    V('ἦσαν', 'εἰμί', 'eram, estavam'),
  ],
  rules: [
    { n: '1', text: T('{ἦν} é «era, estava»; {ἔσται} é «será».') },
    { n: '2', text: T('{οἶδα} tem forma de perfeito e sentido de presente: «sei».') },
    { n: '3', text: T('Finais médios do presente: {-ομαι}, {-ῃ}, {-εται}, {-όμεθα}, {-εσθε}, {-ονται}.') },
  ],
  notes: [
    { label: T('Palavras que se apoiam'), text: T('No presente, {εἰμί} se apoia na palavra anterior e muitas vezes perde o acento: {κύριός ἐστιν}. É o que se chama enclítica. A forma {εἶ} «és» não faz isso. Depois de {οὐκ}, ou quando quer dizer «existe», a forma de «ele» se escreve {ἔστιν}.') },
  ],
  examples: [
    { text: 'ἐν τῷ κόσμῳ ἦν', translit: 'en tō kosmō ēn', gloss: T('Ele estava no mundo.') },
    { text: 'ἓν οἶδα, ὅτι τυφλὸς ὢν ἄρτι βλέπω', translit: 'hen oida, hoti typhlos ōn arti blepō', gloss: T('Uma coisa sei: eu era cego e agora vejo.') },
    { text: 'οἶδα ὅτι Μεσσίας ἔρχεται', translit: 'oida hoti Messias erchetai', gloss: T('Sei que vem o Messias.') },
    { text: 'πάλιν ἔρχομαι', translit: 'palin erchomai', gloss: T('Venho outra vez.') },
  ],
  tables: [
    { caption: T('Formas para reconhecer'), head: [T('Pessoa'), T('εἰμί, imperfeito'), T('εἰμί, futuro'), 'οἶδα', 'ἔρχομαι'], rows: [[T('eu'), 'ἤμην', 'ἔσομαι', 'οἶδα', 'ἔρχομαι'], [T('tu'), 'ἦς', 'ἔσῃ', 'οἶδας', 'ἔρχῃ'], [T('ele, ela'), 'ἦν', 'ἔσται', 'οἶδε(ν)', 'ἔρχεται'], [T('nós'), 'ἦμεν', 'ἐσόμεθα', 'οἴδαμεν', 'ἐρχόμεθα'], [T('vós'), 'ἦτε', 'ἔσεσθε', 'οἴδατε', 'ἔρχεσθε'], [T('eles, elas'), 'ἦσαν', 'ἔσονται', 'οἴδασι(ν)', 'ἔρχονται']] },
  ],
  exercise: { kind: 'choose', prompt: T('{οἴδαμεν} quer dizer:'), options: [T('sabemos'), T('vimos'), T('dizemos')], answer: 0, explanation: T('{οἶδα} tem sentido presente, e {-μεν} é «nós».') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {ἔρχομαι} na forma de «ele», presente: «ὁ κύριος ___».'), answer: 'ἔρχεται', hint: T('O final médio de «ele» tem {τ}.'), explanation: T('O final médio da terceira pessoa é {-εται}: «o Senhor vem».') },
    { kind: 'choose', prompt: T('Qual forma é futuro?'), options: [T('ἔσται'), T('ἦν'), T('ἐστίν')], answer: 0, explanation: T('{ἔσται} «será». {ἦν} é passado e {ἐστίν} é presente.') },
    { kind: 'match', prompt: T('Ligue a forma ao sentido.'), pairs: [{ a: 'ἔφη', b: T('ele disse') }, { a: 'ἦσαν', b: T('eles eram') }, { a: 'οἶδας', b: T('tu sabes') }, { a: 'ἔρχονται', b: T('eles vêm') }], answer: [0, 1, 2, 3], explanation: T('Os finais {-σαν}, {-ας} e {-ονται} mostram a pessoa; {ἔφη} se aprende inteiro.') },
  ],
};
