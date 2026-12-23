import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('As letras e os sons'),
  subtitle: T('λόγος, φως, Θεός'),
  section: T('O nome e o artigo'),
  bibleRef: ['REV.1.8'],
  body: C(`O grego de hoje usa as mesmas 24 letras do Novo Testamento, mas com a pronúncia moderna. Ao lado de cada palavra nova você verá a leitura em letras latinas, com o acento na sílaba forte: {λόγος} (lóghos) «palavra».

## Consoantes novas

{θ} é «th», o som de «think» em inglês: {Θεός} (theós) «Deus». {δ} é «dh», o de «this»: {δρόμος} (dhrómos) «caminho». {χ} é «kh», um h raspado na garganta: {χέρι} (khéri) «mão». {β} soa v: {βιβλίο} (vivlío) «livro».

{γ} é «gh», um g suave, sem fechar a garganta. Antes de som de e ou i vira «y», como em «iate»: {γη} (yi) «terra».

## Um som, várias grafias

{ι}, {η}, {υ}, {ει} e {οι} soam todos i. {ε} e {αι} soam e. {ο} e {ω} soam o. {ου} soa u: {ουρανός} (uranós) «céu».

## av, ev

{αυ} e {ευ} soam «av, ev», ou «af, ef» antes de som surdo, como k, p, t, s, th, kh: {αυτός} (aftós) «ele».

## O acento

O sinal {´} marca a sílaba forte. Palavra de uma sílaba em geral não o leva: {φως} (fos) «luz».`),
  vocab: [
    V('λόγος', 'λόγος', 'palavra (lóghos)'),
    V('φως', 'φως', 'luz (fos)'),
    V('Θεός', 'θεός', 'Deus (theós)'),
    V('δρόμος', 'δρόμος', 'caminho, rua (dhrómos)'),
    V('χέρι', 'χέρι', 'mão (khéri)'),
    V('βιβλίο', 'βιβλίο', 'livro (vivlío)'),
    V('γη', 'γη', 'terra (yi)'),
    V('ουρανός', 'ουρανός', 'céu (uranós)'),
    V('και', 'και', 'e (ke)'),
    V('ευχαριστώ', 'ευχαριστώ', 'obrigado; agradeço (efkharistó)'),
  ],
  rules: [
    { n: '1', text: T('{ι}, {η}, {υ}, {ει}, {οι} têm o mesmo som: i.') },
    { n: '2', text: T('O s se escreve {σ} no começo e no meio, {ς} no fim da palavra: {σοφός} (sofós) «sábio».') },
    { n: '3', text: T('Palavra de duas ou mais sílabas leva um acento escrito, na sílaba forte.') },
  ],
  notes: [
    { label: T('Letras que se juntam'), text: T('No começo da palavra, {μπ} soa b e {ντ} soa d: {μπορώ} (boró) «posso», {ντύνω} (díno) «visto». No meio da palavra costumam soar mb e nd: {πέντε} (pénde) «cinco». {γγ} e {γκ} soam g duro, muitas vezes com um n antes: {άγγελος} (ángelos) «anjo». Antes de {μ}, o {σ} soa z: {κόσμος} (kózmos) «mundo».') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι τὸ ἄλφα', translit: 'eghó imi to álfa', gloss: T('Grego antigo: Eu sou o Alfa.') },
    { text: 'ο ουρανός και η γη', translit: 'o uranós ke i yi', gloss: T('o céu e a terra') },
    { text: 'το φως και ο δρόμος', translit: 'to fos ke o dhrómos', gloss: T('a luz e o caminho') },
  ],
  tables: [
    { caption: T('As 24 letras'), head: [T('Letra'), T('Nome'), T('Leitura'), T('Exemplo')], rows: [['Α α', 'álfa', 'a', 'αγάπη (aghápi)'], ['Β β', 'víta', 'v', 'βιβλίο (vivlío)'], ['Γ γ', 'gháma', 'gh, y', 'γη (yi)'], ['Δ δ', 'dhélta', 'dh', 'δρόμος (dhrómos)'], ['Ε ε', 'épsilon', 'e', 'εγώ (eghó)'], ['Ζ ζ', 'zíta', 'z', 'ζωή (zoí)'], ['Η η', 'íta', 'i', 'ημέρα (iméra)'], ['Θ θ', 'thíta', 'th', 'Θεός (theós)'], ['Ι ι', 'yóta', 'i', 'Ιησούς (iisús)'], ['Κ κ', 'kápa', 'k', 'και (ke)'], ['Λ λ', 'lámdha', 'l', 'λόγος (lóghos)'], ['Μ μ', 'mi', 'm', 'μητέρα (mitéra)'], ['Ν ν', 'ni', 'n', 'νερό (neró)'], ['Ξ ξ', 'ksi', 'ks', 'ξένος (ksénos)'], ['Ο ο', 'ómikron', 'o', 'όνομα (ónoma)'], ['Π π', 'pi', 'p', 'πατέρας (patéras)'], ['Ρ ρ', 'ro', 'r', 'ρήμα (ríma)'], ['Σ σ, ς', 'síghma', 's', 'σοφός (sofós)'], ['Τ τ', 'taf', 't', 'τόπος (tópos)'], ['Υ υ', 'ípsilon', 'i', 'ύπνος (ípnos)'], ['Φ φ', 'fi', 'f', 'φως (fos)'], ['Χ χ', 'khi', 'kh', 'χέρι (khéri)'], ['Ψ ψ', 'psi', 'ps', 'ψωμί (psomí)'], ['Ω ω', 'omégha', 'o', 'ώρα (óra)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Que som têm {η}, {υ} e {ει}?'), options: [T('e'), T('i'), T('u')], answer: 1, explanation: T('No grego de hoje as três grafias soam i, como o {ι}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva em letras gregas a palavra «palavra», lida lóghos: ___'), answer: 'λόγος', hint: T('Dois o iguais e o s de fim de palavra.'), explanation: T('O «gh» é {γ}, o s final é {ς} e o acento fica na primeira sílaba.') },
    { kind: 'choose', prompt: T('Como se lê {ουρανός}?'), options: [T('ouranós'), T('uranós'), T('iranós')], answer: 1, explanation: T('{ου} é um som só, u.') },
    { kind: 'match', prompt: T('Ligue a palavra à leitura.'), pairs: [{ a: 'φως', b: 'fos' }, { a: 'γη', b: 'yi' }, { a: 'και', b: 'ke' }, { a: 'χέρι', b: 'khéri' }], answer: [0, 1, 2, 3], explanation: T('{αι} soa e, {η} soa i, e {γ} antes de som de i vira y.') },
  ],
};
