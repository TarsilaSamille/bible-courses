import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('O futuro e a voz média'),
  subtitle: T('λύσω, λύσομαι; ἔσται, ὄψονται'),
  section: T('O verbo'),
  bibleRef: ['JHN.8.32', 'MAT.1.21', 'MAT.6.21', 'MAT.5.8'],
  body: C(`O futuro ativo é fácil de formar: um {σ} entre o radical e os finais do presente.

## Futuro ativo

{λύω}, {λύσω} «soltarei», {λύσεις}, {λύσει}. As consoantes se fundem com o {σ} como no aoristo, mas sem aumento: {γράψω}, {διώξω}, {βαπτίσω}. O contrato alonga a vogal: {ἀγαπήσω}, {ποιήσω}.

## O que é voz média

Na voz ativa o sujeito age. Na média ele age e está envolvido no que faz: age em si, para si ou em seu interesse. Os finais são {-ομαι}, {-ῃ}, {-εται}, {-όμεθα}, {-εσθε}, {-ονται}. O futuro médio é {λύσομαι}.

## Ativo no presente, médio no futuro

Vários verbos comuns têm presente ativo e futuro com finais médios, traduzido como ativo: {γινώσκω}, {γνώσομαι} «conhecerei»; {λαμβάνω}, {λήμψομαι} «receberei»; {ὁράω}, {ὄψομαι} «verei». O mesmo faz {εἰμί}: {ἔσομαι}.

## Futuro que manda

Como em português, o futuro pode ser ordem: {καλέσεις τὸ ὄνομα αὐτοῦ Ἰησοῦν} «chamarás o seu nome Jesus».`),
  vocab: [
    V('ἐλευθερόω', 'ἐλευθερόω', 'libertar'),
    V('λαμβάνω', 'λαμβάνω', 'tomar, receber'),
    V('λαός', 'λαός', 'povo'),
    V('θησαυρός', 'θησαυρός', 'tesouro'),
    V('ἐκεῖ', 'ἐκεῖ', 'ali, lá'),
    V('ὅπου', 'ὅπου', 'onde'),
    V('ὄψομαι', 'ὁράω', 'verei'),
    V('γνώσομαι', 'γινώσκω', 'conhecerei'),
    V('ἀπό', 'ἀπό', 'de, desde (com genitivo)'),
  ],
  rules: [
    { n: '1', text: T('Futuro ativo: radical + {σ} + finais do presente, sem aumento.') },
    { n: '2', text: T('Futuro médio: radical + {σ} + {-ομαι}, {-ῃ}, {-εται}…') },
    { n: '3', text: T('Se o futuro é só médio, traduza-o como ativo: {ὄψονται} «verão».') },
  ],
  notes: [
    { label: T('Verbos em {λ}, {μ}, {ν}, {ρ}'), text: T('Se o radical termina em {λ}, {μ}, {ν} ou {ρ}, o futuro em geral não mostra o {σ} e se conjuga como {ποιῶ}: {μένω} «permaneço», {μενῶ} «permanecerei». O acento distingue as duas formas.') },
  ],
  examples: [
    { text: 'καὶ ἡ ἀλήθεια ἐλευθερώσει ὑμᾶς', translit: 'kai hē alētheia eleutherōsei hymas', gloss: T('E a verdade vos libertará.') },
    { text: 'αὐτὸς γὰρ σώσει τὸν λαὸν αὐτοῦ', translit: 'autos gar sōsei ton laon autou', gloss: T('Pois ele salvará o seu povo.') },
    { text: 'ἐκεῖ ἔσται καὶ ἡ καρδία σου', translit: 'ekei estai kai hē kardia sou', gloss: T('Ali estará também o teu coração.') },
    { text: 'αὐτοὶ τὸν θεὸν ὄψονται', translit: 'autoi ton theon opsontai', gloss: T('Eles verão a Deus.') },
  ],
  tables: [
    { caption: T('O futuro'), head: [T('Pessoa'), T('Ativo'), T('Médio'), 'ὁράω'], rows: [[T('eu'), 'λύσω', 'λύσομαι', 'ὄψομαι'], [T('tu'), 'λύσεις', 'λύσῃ', 'ὄψῃ'], [T('ele, ela'), 'λύσει', 'λύσεται', 'ὄψεται'], [T('nós'), 'λύσομεν', 'λυσόμεθα', 'ὀψόμεθα'], [T('vós'), 'λύσετε', 'λύσεσθε', 'ὄψεσθε'], [T('eles, elas'), 'λύσουσι(ν)', 'λύσονται', 'ὄψονται']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ὄψονται}, de {ὁράω}, é:'), options: [T('futuro médio, «eles verão»'), T('futuro ativo, «eles verão»'), T('presente médio, «eles se veem»')], answer: 0, explanation: T('O final {-ονται} é médio, embora a tradução seja ativa. O presente de {ὁράω} tem outro radical.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {γράφω} no futuro ativo, «eu»: ___'), answer: 'γράψω', hint: T('{φ} + {σ} se escrevem com uma só letra.'), explanation: T('{φσ} dá {ψ}, e não há aumento: «escreverei».') },
    { kind: 'choose', prompt: T('Qual forma quer dizer «ele libertará»?'), options: [T('ἐλευθερώσει'), T('ἐλευθεροῖ'), T('ἠλευθέρωσεν')], answer: 0, explanation: T('O futuro tem {σ} e não tem aumento. As outras são presente e aoristo.') },
    { kind: 'match', prompt: T('Ligue o presente ao futuro.'), pairs: [{ a: 'λαμβάνω', b: 'λήμψομαι' }, { a: 'γινώσκω', b: 'γνώσομαι' }, { a: 'ὁράω', b: 'ὄψομαι' }, { a: 'εἰμί', b: 'ἔσομαι' }], answer: [0, 1, 2, 3], explanation: T('Os quatro têm futuro com finais médios e tradução ativa.') },
  ],
};
