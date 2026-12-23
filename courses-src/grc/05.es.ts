import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Los adjetivos'),
  subtitle: T('ἀγαθός, ἀγαθή, ἀγαθόν'),
  section: T('El nombre y el artículo'),
  bibleRef: ['JHN.10.11', 'ROM.7.12', '1CO.1.9', 'MAT.7.17'],
  body: C(`El adjetivo concuerda con el nombre en género, número y caso.

## Finales que ya conoces

{ἀγαθός} (agathos) «bueno» usa la segunda declinación en masculino y neutro, y la primera en femenino: {ἀγαθός}, {ἀγαθή}, {ἀγαθόν}. Tras {ε}, {ι} o {ρ}, el femenino tiene {α}: {ἅγιος}, {ἁγία}, {ἅγιον} (hagios, hagia, hagion) «santo».

## Con el artículo o sin él

La posición cambia el sentido. Si el adjetivo va justo después de un artículo, describe al nombre: {ὁ ἀγαθὸς λόγος} (ho agathos logos) o {ὁ λόγος ὁ ἀγαθός}, «la buena palabra». Si queda fuera del artículo, afirma algo: {ὁ λόγος ἀγαθός} «la palabra es buena». El verbo «ser» queda sobrentendido.

## Concordar no es rimar

Los finales pueden ser distintos. En {ἡ ὁδὸς ἡ ἁγία} (hē hodos hē hagia) «el camino santo», {ὁδός} es femenino, y el adjetivo también.

## El adjetivo solo

Con artículo se vuelve nombre: {οἱ ἅγιοι} (hoi hagioi) «los santos», {τὸ ἀγαθόν} (to agathon) «el bien».`),
  vocab: [
    V('ἀγαθός', 'ἀγαθός', 'bueno'),
    V('καλός', 'καλός', 'bueno, hermoso'),
    V('ἅγιος', 'ἅγιος', 'santo'),
    V('δίκαιος', 'δίκαιος', 'justo'),
    V('πιστός', 'πιστός', 'fiel'),
    V('πονηρός', 'πονηρός', 'malo'),
    V('νόμος', 'νόμος', 'ley'),
    V('ἐντολή', 'ἐντολή', 'mandamiento'),
    V('δένδρον', 'δένδρον', 'árbol'),
    V('καρπός', 'καρπός', 'fruto'),
    V('ποιμήν', 'ποιμήν', 'pastor'),
  ],
  rules: [
    { n: '1', text: T('El adjetivo sigue el género, el número y el caso del nombre, aunque el final sea distinto.') },
    { n: '2', text: T('Justo tras el artículo: describe. {ὁ λόγος ὁ ἀγαθός} «la buena palabra».') },
    { n: '3', text: T('Fuera del artículo: afirma. {ὁ λόγος ἀγαθός} «la palabra es buena».') },
  ],
  notes: [
    { label: T('Adjetivos de dos formas'), text: T('Algunos adjetivos usan la misma forma en masculino y femenino. {αἰώνιος} (aiōnios) «eterno» es uno de ellos: {ζωὴν αἰώνιον} (zōēn aiōnion) «vida eterna».') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι ὁ ποιμὴν ὁ καλός', translit: 'egō eimi ho poimēn ho kalos', gloss: T('Yo soy el buen pastor.') },
    { text: 'πιστὸς ὁ θεός', translit: 'pistos ho theos', gloss: T('Dios es fiel.') },
    { text: 'ἡ ἐντολὴ ἁγία καὶ δικαία καὶ ἀγαθή', translit: 'hē entolē hagia kai dikaia kai agathē', gloss: T('El mandamiento es santo, justo y bueno.') },
    { text: 'πᾶν δένδρον ἀγαθὸν καρποὺς καλοὺς ποιεῖ', translit: 'pan dendron agathon karpous kalous poiei', gloss: T('Todo árbol bueno da buenos frutos.') },
  ],
  tables: [
    { caption: T('ἀγαθός «bueno»'), head: [T('Caso'), T('Masculino'), T('Femenino'), T('Neutro')], rows: [[T('nominativo singular'), 'ἀγαθός', 'ἀγαθή', 'ἀγαθόν'], [T('genitivo singular'), 'ἀγαθοῦ', 'ἀγαθῆς', 'ἀγαθοῦ'], [T('dativo singular'), 'ἀγαθῷ', 'ἀγαθῇ', 'ἀγαθῷ'], [T('acusativo singular'), 'ἀγαθόν', 'ἀγαθήν', 'ἀγαθόν'], [T('nominativo plural'), 'ἀγαθοί', 'ἀγαθαί', 'ἀγαθά'], [T('genitivo plural'), 'ἀγαθῶν', 'ἀγαθῶν', 'ἀγαθῶν'], [T('dativo plural'), 'ἀγαθοῖς', 'ἀγαθαῖς', 'ἀγαθοῖς'], [T('acusativo plural'), 'ἀγαθούς', 'ἀγαθάς', 'ἀγαθά']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué quiere decir {ὁ νόμος ἅγιος}?'), options: [T('la ley del santo'), T('la santa ley'), T('La ley es santa.')], answer: 2, explanation: T('El adjetivo está fuera del artículo, así que la frase afirma algo, con «es» sobrentendido.') },
  exercises: [
    { kind: 'fill', prompt: T('Usa {ἅγιος} en la forma correcta: «ἡ ἐντολὴ ἡ ___» («el mandamiento santo»).'), answer: 'ἁγία', hint: T('{ἐντολή} es femenino, y el adjetivo tiene {ι} antes del final.'), explanation: T('Nominativo femenino singular; tras {ι} el final es {-α}, no {-η}.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «el buen pastor»?'), options: [T('ὁ ποιμὴν καλός'), T('ὁ ποιμὴν ἡ καλή'), T('ὁ ποιμὴν ὁ καλός')], answer: 2, explanation: T('El artículo repetido une el adjetivo al nombre. Sin él la frase dice «el pastor es bueno».') },
    { kind: 'match', prompt: T('Une el nombre con el adjetivo que concuerda.'), pairs: [{ a: 'ὁ λόγος', b: 'ἀγαθός' }, { a: 'τὴν ζωήν', b: 'ἀγαθήν' }, { a: 'τὰ ἔργα', b: 'ἀγαθά' }, { a: 'τοῖς λόγοις', b: 'ἀγαθοῖς' }], answer: [0, 1, 2, 3], explanation: T('Género, número y caso son los mismos en los dos lados de cada par.') },
  ],
};
