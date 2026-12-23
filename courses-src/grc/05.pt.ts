import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Os adjetivos'),
  subtitle: T('ἀγαθός, ἀγαθή, ἀγαθόν'),
  section: T('O nome e o artigo'),
  bibleRef: ['JHN.10.11', 'ROM.7.12', '1CO.1.9', 'MAT.7.17'],
  body: C(`O adjetivo concorda com o nome em gênero, número e caso.

## Finais que você já conhece

{ἀγαθός} (agathos) «bom» usa a segunda declinação no masculino e no neutro, e a primeira no feminino: {ἀγαθός}, {ἀγαθή}, {ἀγαθόν}. Depois de {ε}, {ι} ou {ρ}, o feminino tem {α}: {ἅγιος}, {ἁγία}, {ἅγιον} (hagios, hagia, hagion) «santo».

## Com o artigo ou sem ele

A posição muda o sentido. Se o adjetivo vem logo depois de um artigo, ele descreve o nome: {ὁ ἀγαθὸς λόγος} (ho agathos logos) ou {ὁ λόγος ὁ ἀγαθός}, «a boa palavra». Se fica fora do artigo, ele afirma algo: {ὁ λόγος ἀγαθός} «a palavra é boa». O verbo «ser» fica subentendido.

## Concordar não é rimar

Os finais podem ser diferentes. Em {ἡ ὁδὸς ἡ ἁγία} (hē hodos hē hagia) «o caminho santo», {ὁδός} é feminino, e o adjetivo também.

## O adjetivo sozinho

Com artigo, ele vira nome: {οἱ ἅγιοι} (hoi hagioi) «os santos», {τὸ ἀγαθόν} (to agathon) «o bem».`),
  vocab: [
    V('ἀγαθός', 'ἀγαθός', 'bom'),
    V('καλός', 'καλός', 'bom, belo'),
    V('ἅγιος', 'ἅγιος', 'santo'),
    V('δίκαιος', 'δίκαιος', 'justo'),
    V('πιστός', 'πιστός', 'fiel'),
    V('πονηρός', 'πονηρός', 'mau'),
    V('νόμος', 'νόμος', 'lei'),
    V('ἐντολή', 'ἐντολή', 'mandamento'),
    V('δένδρον', 'δένδρον', 'árvore'),
    V('καρπός', 'καρπός', 'fruto'),
    V('ποιμήν', 'ποιμήν', 'pastor'),
  ],
  rules: [
    { n: '1', text: T('O adjetivo segue o gênero, o número e o caso do nome, mesmo com final diferente.') },
    { n: '2', text: T('Logo depois do artigo: descreve. {ὁ λόγος ὁ ἀγαθός} «a boa palavra».') },
    { n: '3', text: T('Fora do artigo: afirma. {ὁ λόγος ἀγαθός} «a palavra é boa».') },
  ],
  notes: [
    { label: T('Adjetivos de duas formas'), text: T('Alguns adjetivos usam a mesma forma no masculino e no feminino. {αἰώνιος} (aiōnios) «eterno» é um deles: {ζωὴν αἰώνιον} (zōēn aiōnion) «vida eterna».') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι ὁ ποιμὴν ὁ καλός', translit: 'egō eimi ho poimēn ho kalos', gloss: T('Eu sou o bom pastor.') },
    { text: 'πιστὸς ὁ θεός', translit: 'pistos ho theos', gloss: T('Deus é fiel.') },
    { text: 'ἡ ἐντολὴ ἁγία καὶ δικαία καὶ ἀγαθή', translit: 'hē entolē hagia kai dikaia kai agathē', gloss: T('O mandamento é santo, justo e bom.') },
    { text: 'πᾶν δένδρον ἀγαθὸν καρποὺς καλοὺς ποιεῖ', translit: 'pan dendron agathon karpous kalous poiei', gloss: T('Toda árvore boa dá bons frutos.') },
  ],
  tables: [
    { caption: T('ἀγαθός «bom»'), head: [T('Caso'), T('Masculino'), T('Feminino'), T('Neutro')], rows: [[T('nominativo singular'), 'ἀγαθός', 'ἀγαθή', 'ἀγαθόν'], [T('genitivo singular'), 'ἀγαθοῦ', 'ἀγαθῆς', 'ἀγαθοῦ'], [T('dativo singular'), 'ἀγαθῷ', 'ἀγαθῇ', 'ἀγαθῷ'], [T('acusativo singular'), 'ἀγαθόν', 'ἀγαθήν', 'ἀγαθόν'], [T('nominativo plural'), 'ἀγαθοί', 'ἀγαθαί', 'ἀγαθά'], [T('genitivo plural'), 'ἀγαθῶν', 'ἀγαθῶν', 'ἀγαθῶν'], [T('dativo plural'), 'ἀγαθοῖς', 'ἀγαθαῖς', 'ἀγαθοῖς'], [T('acusativo plural'), 'ἀγαθούς', 'ἀγαθάς', 'ἀγαθά']] },
  ],
  exercise: { kind: 'choose', prompt: T('O que quer dizer {ὁ νόμος ἅγιος}?'), options: [T('a lei do santo'), T('a santa lei'), T('A lei é santa.')], answer: 2, explanation: T('O adjetivo está fora do artigo, então a frase afirma algo, com «é» subentendido.') },
  exercises: [
    { kind: 'fill', prompt: T('Use {ἅγιος} na forma certa: «ἡ ἐντολὴ ἡ ___» («o mandamento santo»).'), answer: 'ἁγία', hint: T('{ἐντολή} é feminino, e o adjetivo tem {ι} antes do final.'), explanation: T('Nominativo feminino singular; depois de {ι} o final é {-α}, não {-η}.') },
    { kind: 'choose', prompt: T('Como se diz «o bom pastor»?'), options: [T('ὁ ποιμὴν καλός'), T('ὁ ποιμὴν ἡ καλή'), T('ὁ ποιμὴν ὁ καλός')], answer: 2, explanation: T('O artigo repetido liga o adjetivo ao nome. Sem ele a frase diz «o pastor é bom».') },
    { kind: 'match', prompt: T('Ligue o nome ao adjetivo que concorda.'), pairs: [{ a: 'ὁ λόγος', b: 'ἀγαθός' }, { a: 'τὴν ζωήν', b: 'ἀγαθήν' }, { a: 'τὰ ἔργα', b: 'ἀγαθά' }, { a: 'τοῖς λόγοις', b: 'ἀγαθοῖς' }], answer: [0, 1, 2, 3], explanation: T('Gênero, número e caso são os mesmos nos dois membros de cada par.') },
  ],
};
