import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Verbos em λ, μ, ν, ρ e o aoristo passivo'),
  subtitle: T('ἔμεινεν, ἀπέστειλεν; ἐβαπτίσθη, ἠγέρθη'),
  section: T('O verbo'),
  bibleRef: ['JHN.3.17', 'MRK.1.9', 'MRK.16.6', 'LUK.15.24'],
  body: C(`São duas formações sem o {σ} de {ἔλυσα}.

## Radical em {λ}, {μ}, {ν}, {ρ}

Esses verbos em geral perdem o {σ} do aoristo e alongam a vogal: {μένω}, {ἔμεινα} «permaneci»; {ἀγγέλλω}, {ἤγγειλα} «anunciei»; {ἀποστέλλω}, {ἀπέστειλα} «enviei»; {κρίνω}, {ἔκρινα} «julguei». Os finais são os de sempre: {-α}, {-ας}, {-ε(ν)}. Num verbo composto, o aumento fica depois da preposição: {ἀπ-έ-στειλα}.

## O aoristo passivo

Na voz passiva o sujeito sofre a ação. O sinal no aoristo é {-θη-}: {ἐλύθην}, {ἐλύθης}, {ἐλύθη}, {ἐλύθημεν}, {ἐλύθητε}, {ἐλύθησαν}. Assim {ἐβαπτίσθη} «foi batizado», {ἐσώθη} «foi salvo».

## Por quem

Quem age vem com {ὑπό} + genitivo: {ἐβαπτίσθη ὑπὸ Ἰωάννου} «foi batizado por João».

## {-θη-} nem sempre é passivo

Alguns verbos têm {-θη-} com sentido ativo: {ἀπεκρίθη} «respondeu», {ἐφοβήθησαν} «tiveram medo», {ἐπορεύθη} «foi, partiu».`),
  vocab: [
    V('μένω', 'μένω', 'permanecer'),
    V('ἀποστέλλω', 'ἀποστέλλω', 'enviar'),
    V('ἀγγέλλω', 'ἀγγέλλω', 'anunciar'),
    V('ἐγείρω', 'ἐγείρω', 'levantar, despertar'),
    V('ἀποκρίνομαι', 'ἀποκρίνομαι', 'responder'),
    V('ὑπό', 'ὑπό', 'por (com genitivo)'),
    V('νεκρός', 'νεκρός', 'morto'),
    V('ὧδε', 'ὧδε', 'aqui'),
    V('εὑρέθη', 'εὑρίσκω', 'foi achado'),
  ],
  rules: [
    { n: '1', text: T('Radical em {λ}, {μ}, {ν}, {ρ}: aoristo em {-α} sem {σ}, com vogal alongada.') },
    { n: '2', text: T('Aoristo passivo: aumento + radical + {-θη-} + {-ν}, {-ς}, nada, {-μεν}, {-τε}, {-σαν}.') },
    { n: '3', text: T('Agente da passiva: {ὑπό} + genitivo.') },
  ],
  notes: [
    { label: T('Passivo sem {θ}'), text: T('Alguns verbos têm só {-η-}: {ἐγράφη} «foi escrito», de {γράφω}. Os finais são os mesmos. {ἐχάρησαν} «alegraram-se», de {χαίρω}, tem essa forma e sentido ativo.') },
  ],
  examples: [
    { text: 'ἀπέστειλεν ὁ θεὸς τὸν υἱὸν εἰς τὸν κόσμον', translit: 'apesteilen ho theos ton hyion eis ton kosmon', gloss: T('Deus enviou o Filho ao mundo.') },
    { text: 'καὶ ἐβαπτίσθη εἰς τὸν Ἰορδάνην ὑπὸ Ἰωάννου', translit: 'kai ebaptisthē eis ton Iordanēn hypo Iōannou', gloss: T('E foi batizado no Jordão por João.') },
    { text: 'ἠγέρθη, οὐκ ἔστιν ὧδε', translit: 'ēgerthē, ouk estin hōde', gloss: T('Ele ressuscitou, não está aqui.') },
    { text: 'ἦν ἀπολωλὼς καὶ εὑρέθη', translit: 'ēn apolōlōs kai heurethē', gloss: T('Estava perdido e foi achado.') },
  ],
  tables: [
    { caption: T('O aoristo sem σ e o passivo'), head: [T('Pessoa'), T('μένω, aoristo'), T('λύω, aoristo passivo')], rows: [[T('eu'), 'ἔμεινα', 'ἐλύθην'], [T('tu'), 'ἔμεινας', 'ἐλύθης'], [T('ele, ela'), 'ἔμεινε(ν)', 'ἐλύθη'], [T('nós'), 'ἐμείναμεν', 'ἐλύθημεν'], [T('vós'), 'ἐμείνατε', 'ἐλύθητε'], [T('eles, elas'), 'ἔμειναν', 'ἐλύθησαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ἐβαπτίσθησαν} quer dizer:'), options: [T('batizaram'), T('foi batizado'), T('foram batizados')], answer: 2, explanation: T('{-θη-} é passivo aqui, e {-σαν} é «eles».') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {μένω} no aoristo, «eu»: ___'), answer: 'ἔμεινα', hint: T('Não há {σ}; o {ε} do radical passa a {ει}.'), explanation: T('O radical termina em {ν}: o {σ} cai e a vogal se alonga. «Permaneci».') },
    { kind: 'choose', prompt: T('Em Marcos 1:9, o que {ὑπὸ Ἰωάννου} indica?'), options: [T('quem foi batizado'), T('onde foi o batismo'), T('quem batizou')], answer: 2, explanation: T('{ὑπό} com genitivo mostra o agente da voz passiva: «por João».') },
    { kind: 'match', prompt: T('Ligue o presente ao aoristo.'), pairs: [{ a: 'ἀποστέλλω', b: 'ἀπέστειλα' }, { a: 'ἀγγέλλω', b: 'ἤγγειλα' }, { a: 'κρίνω', b: 'ἔκρινα' }, { a: 'ἀποκρίνομαι', b: 'ἀπεκρίθην' }], answer: [0, 1, 2, 3], explanation: T('Os três primeiros são ativos sem {σ}; {ἀπεκρίθην} tem {-θη-} e quer dizer «respondi».') },
  ],
};
