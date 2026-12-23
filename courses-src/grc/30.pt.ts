import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Leitura: as bem-aventuranças (Mateus 5:3-10)'),
  subtitle: T('μακάριοι οἱ πτωχοὶ τῷ πνεύματι'),
  section: T('Leituras'),
  bibleRef: ['MAT.5.3-10'],
  body: C(`Oito frases com o mesmo desenho: {μακάριοι} + artigo + quem, e depois {ὅτι} «porque» + promessa.

## A primeira parte

{μακάριοι} «felizes» vem primeiro e fora do artigo: é o que se afirma, e «são» fica subentendido. Quem são? Às vezes adjetivos com artigo, {οἱ πτωχοί} «os pobres», {οἱ πραεῖς} «os mansos». Às vezes particípios: {οἱ πενθοῦντες} «os que choram», presente ativo; {οἱ δεδιωγμένοι} «os que têm sido perseguidos», perfeito passivo.

{τῷ πνεύματι} e {τῇ καρδίᾳ} são dativos que dizem em que aspecto: pobres «em espírito», limpos «de coração».

## A promessa

A primeira e a última têm presente: {αὐτῶν ἐστιν ἡ βασιλεία τῶν οὐρανῶν} «deles é o reino dos céus». As seis do meio têm futuro. Quatro são passivos, como {χορτασθήσονται} «serão saciados» e {κληθήσονται} «serão chamados». {κληρονομήσουσιν} «herdarão» é ativo, e {ὄψονται} «verão» é médio na forma.

## O destaque

{αὐτοί} não era necessário. Ele dá força: «são eles que».`),
  vocab: [
    V('πτωχός', 'πτωχός', 'pobre'),
    V('πραΰς', 'πραΰς', 'manso'),
    V('πενθέω', 'πενθέω', 'chorar, estar de luto'),
    V('πεινάω', 'πεινάω', 'ter fome'),
    V('διψάω', 'διψάω', 'ter sede'),
    V('δικαιοσύνη', 'δικαιοσύνη', 'justiça'),
    V('ἐλεήμων', 'ἐλεήμων', 'misericordioso'),
    V('καθαρός', 'καθαρός', 'limpo, puro'),
    V('εἰρηνοποιός', 'εἰρηνοποιός', 'pacificador'),
    V('κληρονομέω', 'κληρονομέω', 'herdar'),
    V('χορτάζω', 'χορτάζω', 'saciar'),
    V('παρακαλέω', 'παρακαλέω', 'consolar, exortar'),
  ],
  rules: [
    { n: '1', text: T('Adjetivo fora do artigo, sem verbo: entende-se «são».') },
    { n: '2', text: T('Artigo + adjetivo ou particípio diz de quem se fala.') },
    { n: '3', text: T('O dativo pode dizer em que aspecto: {καθαροὶ τῇ καρδίᾳ}.') },
  ],
  notes: [
    { label: T('A ordem dos versículos'), text: T('Na edição de Tischendorf, usada aqui, os mansos estão no versículo 4 e os que choram no 5. Muitas Bíblias trazem a ordem inversa, seguindo outros manuscritos. O texto de cada frase é o mesmo.') },
  ],
  examples: [
    { text: 'μακάριοι οἱ πτωχοὶ τῷ πνεύματι, ὅτι αὐτῶν ἐστιν ἡ βασιλεία τῶν οὐρανῶν', translit: 'makarioi hoi ptōchoi tō pneumati, hoti autōn estin hē basileia tōn ouranōn', gloss: T('Felizes os pobres em espírito, porque deles é o reino dos céus.') },
    { text: 'μακάριοι οἱ πενθοῦντες, ὅτι αὐτοὶ παρακληθήσονται', translit: 'makarioi hoi penthountes, hoti autoi paraklēthēsontai', gloss: T('Felizes os que choram, porque eles serão consolados.') },
    { text: 'μακάριοι οἱ καθαροὶ τῇ καρδίᾳ, ὅτι αὐτοὶ τὸν θεὸν ὄψονται', translit: 'makarioi hoi katharoi tē kardia, hoti autoi ton theon opsontai', gloss: T('Felizes os limpos de coração, porque eles verão a Deus.') },
    { text: 'μακάριοι οἱ εἰρηνοποιοί, ὅτι υἱοὶ θεοῦ κληθήσονται', translit: 'makarioi hoi eirēnopoioi, hoti hyioi theou klēthēsontai', gloss: T('Felizes os pacificadores, porque serão chamados filhos de Deus.') },
  ],
  tables: [
    { caption: T('As promessas'), head: [T('Verbo'), T('Do dicionário'), T('Forma'), T('Sentido')], rows: [['κληρονομήσουσιν', 'κληρονομέω', T('futuro ativo'), T('herdarão')], ['παρακληθήσονται', 'παρακαλέω', T('futuro passivo'), T('serão consolados')], ['χορτασθήσονται', 'χορτάζω', T('futuro passivo'), T('serão saciados')], ['ἐλεηθήσονται', 'ἐλεέω', T('futuro passivo'), T('receberão misericórdia')], ['ὄψονται', 'ὁράω', T('futuro médio'), T('verão')], ['κληθήσονται', 'καλέω', T('futuro passivo'), T('serão chamados')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{οἱ δεδιωγμένοι} é particípio de qual tempo e voz?'), options: [T('perfeito passivo'), T('presente ativo'), T('aoristo passivo')], answer: 0, explanation: T('O redobro {δε-} marca o perfeito e {-μένοι} o passivo, de {διώκω}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {καλέω} no futuro passivo, «eles»: «υἱοὶ θεοῦ ___».'), answer: 'κληθήσονται', hint: T('O radical do passivo é {κλη-}.'), explanation: T('{κλη} + {θησ} + {ονται}: «serão chamados».') },
    { kind: 'choose', prompt: T('O que diz o dativo em {πτωχοὶ τῷ πνεύματι}?'), options: [T('em que aspecto são pobres'), T('a quem eles dão'), T('quando são pobres')], answer: 0, explanation: T('É o mesmo uso de {τῇ καρδίᾳ}: «no espírito», «no coração».') },
    { kind: 'match', prompt: T('Ligue as pessoas à promessa.'), pairs: [{ a: 'οἱ πενθοῦντες', b: 'παρακληθήσονται' }, { a: 'οἱ ἐλεήμονες', b: 'ἐλεηθήσονται' }, { a: 'οἱ καθαροὶ τῇ καρδίᾳ', b: 'τὸν θεὸν ὄψονται' }, { a: 'οἱ πραεῖς', b: 'κληρονομήσουσιν τὴν γῆν' }], answer: [0, 1, 2, 3], explanation: T('Quem chora será consolado, quem tem misericórdia a recebe, os puros verão a Deus e os mansos herdarão a terra.') },
  ],
};
