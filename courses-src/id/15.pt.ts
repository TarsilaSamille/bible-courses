import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Os sufixos -kan e -i'),
  subtitle: T('membersihkan, memberikan, mengasihi'),
  section: T('Prefixos e sufixos'),
  bibleRef: ['MAT.22.39', 'JHN.3.17', 'MAT.5.6'],
  body: C(`Os dois sufixos trabalham junto com {meN-} ou {di-} e mudam quem ou o que recebe a ação.

## -kan: fazer ficar, fazer acontecer

{bersih} «limpo» dá {membersihkan} «limpar». {hidup} «viver» dá {menghidupkan} «dar vida». {selamat} «salvo» dá {menyelamatkan} «salvar».

## -kan: para alguém

{membeli} «comprar» dá {membelikan} «comprar para»: {ibu membelikan anaknya buku} «a mãe compra um livro para o filho dela».

## -i: o alvo é uma pessoa ou lugar

{kasih} «amor» dá {mengasihi} «amar alguém». {datang} dá {mendatangi} «ir até alguém». {naik} «subir» dá {menaiki} «subir em».

## O par

Com «dar»: {memberikan buku kepada dia} põe o livro primeiro; {memberi dia buku} põe a pessoa (aqui o i é da raiz {beri}, não o sufixo). Com «enviar»: {mengirimkan surat} tem a carta como objeto; {mengirimi dia surat} tem a pessoa.`),
  vocab: [
    V('membersihkan', 'bersih', 'limpar'),
    V('menghidupkan', 'hidup', 'dar vida'),
    V('menyelamatkan', 'selamat', 'salvar'),
    V('membelikan', 'beli', 'comprar para alguém'),
    V('memberikan', 'beri', 'dar (algo)'),
    V('mengasihi', 'kasih', 'amar'),
    V('menaiki', 'naik', 'subir em'),
    V('mengirimi', 'kirim', 'enviar a (alguém)'),
    V('kasihilah', 'kasih', 'ama!'),
    V('dipuaskan', 'puas', 'ser saciado'),
  ],
  rules: [
    { n: '1', text: T('{-kan} com adjetivo ou estado = causar esse estado.') },
    { n: '2', text: T('{-kan} com verbo que já tem objeto pode ser «fazer para alguém»: {membelikan}.') },
    { n: '3', text: T('{-i} faz da pessoa ou do lugar o objeto direto.') },
  ],
  notes: [
    { label: T('Nem toda raiz aceita'), text: T('Use {-kan} e {-i} com os verbos que você já viu. {mendengarkan} «escutar com atenção» tem {-kan}, sem ideia de causa.') },
  ],
  examples: [
    { text: 'Kasihilah sesamamu manusia seperti dirimu sendiri.', gloss: T('Ama o teu próximo como a ti mesmo.') },
    { text: 'melainkan untuk menyelamatkannya', gloss: T('Mas para salvá-lo') },
    { text: 'karena mereka akan dipuaskan', gloss: T('Porque serão saciados.') },
  ],
  tables: [
    { caption: T('-kan e -i com a mesma raiz'), head: [T('Raiz'), '-kan', '-i'], rows: [['kirim', T('mengirimkan surat (enviar a carta)'), T('mengirimi dia (enviar a ele)')], ['datang', T('mendatangkan (trazer)'), T('mendatangi (ir até)')], ['naik', T('menaikkan (levantar)'), T('menaiki (subir em)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{bersih} é «limpo». «Limpar» é:'), options: [T('membersihkan'), T('kebersihan'), T('terbersih')], answer: 0, explanation: T('{-kan} faz a coisa ficar no estado que o adjetivo diz.') },
  exercises: [
    { kind: 'fill', prompt: T('Forme «amar» com {meN-} + {kasih} + {-i}: ___'), answer: 'mengasihi', hint: T('O k cai.'), explanation: T('{meN-} apaga o k, e {-i} põe a pessoa amada como objeto.') },
    { kind: 'choose', prompt: T('«Ibu membelikan anaknya buku»: para quem é o livro?'), options: [T('para o filho'), T('para a mãe'), T('para o vendedor')], answer: 0, explanation: T('{-kan} aqui quer dizer «para alguém», e quem vem logo depois do verbo é o beneficiado.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'menyelamatkan', b: T('salvar') }, { a: 'menghidupkan', b: T('dar vida') }, { a: 'menaiki', b: T('subir em') }, { a: 'mengasihi', b: T('amar') }], answer: [0, 1, 2, 3], explanation: T('Os dois primeiros causam um estado; os dois últimos têm um alvo.') },
  ],
};
