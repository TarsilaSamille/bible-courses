import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Como se formam as palavras'),
  subtitle: T('desfazer, livraria, planalto'),
  section: T('As palavras e suas classes'),
  bibleRef: ['JAS.1.22', 'MAT.5.9'],
  body: C(`O português forma palavras de dois modos principais: a derivação parte de um só radical; a composição junta dois ou mais.

## Derivação com afixos

Na prefixal entra um prefixo: {fazer}, {desfazer}. Na sufixal entra um sufixo: {livro}, {livraria}. Na parassintética entram os dois ao mesmo tempo: {rico}, {enriquecer}. Não existe a palavra só com o prefixo nem só com o sufixo.

## Derivação sem afixo

Na regressiva, o verbo perde o final e dá um substantivo: {pescar}, {a pesca}; {chorar}, {o choro}. Na imprópria, a palavra muda de classe sem mudar de forma: {jantar} é verbo, {o jantar} é substantivo.

## Composição

Na justaposição, as palavras ficam inteiras: {passatempo}, {guarda-chuva}. Na aglutinação, uma delas perde algum som: {planalto} vem de {plano} e {alto}; {aguardente} vem de {água} e {ardente}.`),
  vocab: [
    V('derivação', 'derivação', 'formação a partir de um só radical'),
    V('composição', 'composição', 'junção de dois ou mais radicais'),
    V('desfazer', 'desfazer', 'anular o que foi feito'),
    V('enriquecer', 'enriquecer', 'tornar rico'),
    V('pesca', 'pesca', 'ato de pescar'),
    V('choro', 'choro', 'ato de chorar'),
    V('cumpridores', 'cumpridor', 'os que cumprem'),
    V('ouvintes', 'ouvinte', 'os que ouvem'),
    V('pacificadores', 'pacificador', 'os que promovem a paz'),
  ],
  rules: [
    { n: '1', text: T('Um só radical: derivação. Dois ou mais: composição.') },
    { n: '2', text: T('Prefixo e sufixo ao mesmo tempo, sem forma intermediária: parassintética.') },
    { n: '3', text: T('Palavras inteiras: justaposição. Perda de som: aglutinação.') },
  ],
  notes: [
    { label: T('O hífen com {anti-}'), text: T('Antes de {s} e {r}, não há hífen e a letra dobra: {antissocial}. Antes de {i} e {h}, há hífen: {anti-inflamatório}, {anti-higiênico}.') },
  ],
  examples: [
    { text: 'sede cumpridores da palavra e não somente ouvintes', gloss: T('«Cumpridor» vem de «cumprir», e «ouvinte» vem de «ouvir»: derivação sufixal.') },
    { text: 'bem-aventurados os pacificadores', gloss: T('«Bem-aventurado» junta «bem» e «aventurado» sem perda de som: justaposição.') },
    { text: 'O choro durou uma noite.', gloss: T('«Choro» vem do verbo «chorar»: derivação regressiva.') },
  ],
  tables: [
    { caption: T('Modos de formar palavras'), head: [T('Processo'), T('Exemplo'), T('Origem')], rows: [[T('prefixal'), 'desfazer', 'des-, fazer'], [T('sufixal'), 'livraria', 'livro, -aria'], [T('parassintética'), 'enriquecer', 'en-, rico, -ecer'], [T('regressiva'), 'a pesca', 'pescar'], [T('imprópria'), 'o jantar', 'jantar'], [T('justaposição'), 'passatempo', 'passa, tempo'], [T('aglutinação'), 'planalto', 'plano, alto']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se formou {enriquecer}?'), options: [T('por composição'), T('por derivação regressiva'), T('por derivação parassintética')], answer: 2, explanation: T('O prefixo {en-} e o sufixo {-ecer} entraram juntos no radical de {rico}.') },
  exercises: [
    { kind: 'fill', prompt: T('Forme o substantivo por derivação regressiva: {pescar}, a ___.'), answer: 'pesca', hint: T('Tire o final do verbo; não ponha sufixo.'), explanation: T('O verbo perdeu o {-r} e virou nome da ação.') },
    { kind: 'choose', prompt: T('Por que {planalto} é aglutinação?'), options: [T('porque tem sufixo'), T('porque as duas palavras ficaram inteiras'), T('porque {plano} perdeu som')], answer: 2, explanation: T('De {plano} sobrou {plan-}. Se ficasse inteiro, seria justaposição.') },
    { kind: 'match', prompt: T('Ligue a palavra ao modo de formação.'), pairs: [{ a: 'desfazer', b: T('prefixal') }, { a: 'livraria', b: T('sufixal') }, { a: 'passatempo', b: T('justaposição') }, { a: 'o choro', b: T('regressiva') }], answer: [0, 1, 2, 3], explanation: T('Procure primeiro quantos radicais há; depois veja o que foi posto ou tirado.') },
  ],
};
