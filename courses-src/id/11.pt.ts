import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('O prefixo meN-'),
  subtitle: T('tulis → menulis, pukul → memukul'),
  section: T('Prefixos e sufixos'),
  bibleRef: ['GEN.1.1', 'JHN.21.15'],
  body: C(`{meN-} forma o verbo ativo, aquele em que o sujeito faz a ação: {tulis} «escrita, escrever» dá {menulis} «escrever». O N maiúsculo não é uma letra. Ele avisa que o som nasal muda conforme o começo da raiz.

## Quando a raiz perde a primeira letra

Com {p}, {t}, {k} e {s}, a nasal entra no lugar da letra: {pukul} vira {memukul} «bater», {tulis} vira {menulis}, {kirim} vira {mengirim} «enviar», {sapu} vira {menyapu} «varrer».

## Quando a raiz fica inteira

Com {b}, usa-se {mem-}: {baca}, {membaca}. Com {d}, {c} e {j}, usa-se {men-}: {dengar}, {mendengar} «ouvir»; {cari}, {mencari} «procurar». Com vogal, {g} e {h}, usa-se {meng-}: {ambil}, {mengambil} «pegar». Com {l}, {m}, {n}, {r}, {w} e {y}, só {me-}: {lihat}, {melihat} «ver»; {rasa}, {merasa} «sentir».

## No dicionário

Procure pela raiz. Diante de {menulis}, pense: a nasal n pode esconder um t. A raiz é {tulis}.`),
  vocab: [
    V('menulis', 'tulis', 'escrever'),
    V('mengirim', 'kirim', 'enviar'),
    V('memukul', 'pukul', 'bater'),
    V('menyapu', 'sapu', 'varrer'),
    V('mendengar', 'dengar', 'ouvir'),
    V('mencari', 'cari', 'procurar'),
    V('mengambil', 'ambil', 'pegar, tomar'),
    V('melihat', 'lihat', 'ver'),
    V('merasa', 'rasa', 'sentir'),
    V('surat', 'surat', 'carta'),
  ],
  rules: [
    { n: '1', text: T('p, t, k, s caem e a nasal fica no lugar: {mem-}, {men-}, {meng-}, {meny-}.') },
    { n: '2', text: T('Antes de l, m, n, r, w, y o prefixo é só {me-}.') },
    { n: '3', text: T('Verbo com {meN-} tem sujeito que age.') },
  ],
  notes: [
    { label: T('Raízes de uma sílaba e exceções'), text: T('Raízes muito curtas recebem {menge-}: {cek} «conferir» dá {mengecek}. E há exceções à queda da letra: {mempunyai}, de {punya}, guarda o p.') },
  ],
  examples: [
    { text: 'Allah melihat bahwa terang itu baik', gloss: T('Deus viu que a luz era boa.') },
    { text: 'Lalu aku mendengar suara yang nyaring', gloss: T('Então ouvi uma voz forte.') },
    { text: 'Paulus menulis surat.', gloss: T('Paulo escreve uma carta.') },
  ],
  tables: [
    { caption: T('meN- e o começo da raiz'), head: [T('Começo'), T('Prefixo'), T('Exemplo')], rows: [[T('p (cai)'), 'mem-', 'pukul → memukul'], [T('t (cai)'), 'men-', 'tulis → menulis'], [T('k (cai)'), 'meng-', 'kirim → mengirim'], [T('s (cai)'), 'meny-', 'sapu → menyapu'], ['b', 'mem-', 'baca → membaca'], ['d, c, j', 'men-', 'dengar → mendengar'], [T('vogal, g, h'), 'meng-', 'ambil → mengambil'], ['l, m, n, r, w, y', 'me-', 'lihat → melihat']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é a raiz de {mengirim}?'), options: [T('girim'), T('irim'), T('kirim')], answer: 2, explanation: T('O k cai diante de {meng-}. Por isso o dicionário traz {kirim}.') },
  exercises: [
    { kind: 'fill', prompt: T('Forme o verbo ativo de {tulis}: ___'), answer: 'menulis', hint: T('O t desaparece.'), explanation: T('Com t, a nasal n toma o lugar da consoante.') },
    { kind: 'choose', prompt: T('Em qual raiz a primeira letra NÃO cai?'), options: [T('pukul'), T('sapu'), T('baca')], answer: 2, explanation: T('Só p, t, k e s caem. O b de {baca} fica: {membaca}.') },
    { kind: 'match', prompt: T('Ligue a raiz ao verbo ativo.'), pairs: [{ a: 'lihat', b: 'melihat' }, { a: 'ambil', b: 'mengambil' }, { a: 'cari', b: 'mencari' }, { a: 'sapu', b: 'menyapu' }], answer: [0, 1, 2, 3], explanation: T('Cada começo de raiz pede sua forma do prefixo.') },
  ],
};
