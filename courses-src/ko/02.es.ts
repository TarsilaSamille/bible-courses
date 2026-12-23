import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Las otras letras y la consonante final'),
  subtitle: T('빛, 땅, 책'),
  section: T('La escritura'),
  bibleRef: ['GEN.1.3', 'JHN.8.12', 'MAT.28.18'],
  body: C(`Faltan tres grupos de letras. Casi todas se forman a partir de las que ya conoces.

## Con soplo

{ㅋ} (k), {ㅌ} (t), {ㅍ} (p) y {ㅊ} (ch) salen con un soplo fuerte de aire: {포도} (podo) «uva», {친구} (chingu) «amigo».

## Letras dobles

{ㄲ} (kk), {ㄸ} (tt), {ㅃ} (pp), {ㅆ} (ss) y {ㅉ} (jj) salen tensas, sin soplo: {땅} (ttang) «tierra». El soplo y la tensión cambian la palabra: {달} (dal) es «luna», {딸} (ttal) es «hija».

## Vocales combinadas

{ㅐ} (ae) y {ㅔ} (e) suenan casi iguales en el habla de hoy: {책} (chaek) «libro», {세상} (sesang) «mundo». Otras empiezan con una «u» rápida, como {ㅘ} (wa) en {왕} (wang) «rey».

## La consonante final

La consonante de abajo se llama {받침} (batchim). En esa posición solo existen siete sonidos. Por eso {빛} (bit) «luz» se escribe con {ㅊ} (ch), pero sola termina en sonido de «t». El aire no llega a soltarse.

Si sigue una partícula o terminación que empieza por vocal, la letra recupera su sonido y pasa a la sílaba siguiente: {빛이} (bichi). La escritura no cambia.`),
  vocab: [
    V('책', '책', 'libro'),
    V('빛', '빛', 'luz'),
    V('땅', '땅', 'tierra'),
    V('친구', '친구', 'amigo'),
    V('세상', '세상', 'mundo'),
    V('왕', '왕', 'rey'),
    V('딸', '딸', 'hija'),
    V('달', '달', 'luna'),
    V('포도', '포도', 'uva'),
    V('떡', '떡', 'pastel de arroz'),
  ],
  rules: [
    { n: '1', text: T('{ㅋ}, {ㅌ}, {ㅍ} y {ㅊ} llevan soplo; las letras dobles son tensas y sin soplo.') },
    { n: '2', text: T('Al final de la sílaba hay siete sonidos: k, n, t, l, m, p, ng.') },
    { n: '3', text: T('Ante partícula o terminación con vocal, la consonante final pasa a la sílaba siguiente; {ㅇ} (ng) se queda donde está.') },
  ],
  notes: [
    { label: T('El pan y el {떡} (tteok)'), text: T('En la Biblia coreana antigua, el pan aparece como {떡} (tteok), el pastel de arroz de la mesa coreana. El pan de trigo de hoy se llama {빵} (ppang), palabra que vino del portugués a través del japonés.') },
  ],
  examples: [
    { text: '빛이 있으라', translit: 'bichi isseura', gloss: T('Haya luz.') },
    { text: '하늘과 땅', translit: 'haneulgwa ttang', gloss: T('El cielo y la tierra.') },
    { text: '세상의 빛', translit: 'sesangui bit', gloss: T('La luz del mundo.') },
  ],
  tables: [
    { caption: T('Simple, con soplo y doble'), head: [T('Simple'), T('Con soplo'), T('Doble')], rows: [['ㄱ (g, k)', 'ㅋ (k)', 'ㄲ (kk)'], ['ㄷ (d, t)', 'ㅌ (t)', 'ㄸ (tt)'], ['ㅂ (b, p)', 'ㅍ (p)', 'ㅃ (pp)'], ['ㅈ (j)', 'ㅊ (ch)', 'ㅉ (jj)'], ['ㅅ (s)', T('no hay'), 'ㅆ (ss)']] },
    { caption: T('Los siete sonidos finales'), head: [T('Sonido'), T('Letras'), T('Ejemplo')], rows: [['k', 'ㄱ, ㅋ, ㄲ', '책 (chaek)'], ['n', 'ㄴ', '산 (san)'], ['t', 'ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ', '빛 (bit)'], ['l', 'ㄹ', '달 (dal)'], ['m', 'ㅁ', '이름 (ireum)'], ['p', 'ㅂ, ㅍ', '앞 (ap)'], ['ng', 'ㅇ', '땅 (ttang)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{빛} «luz», dicha sola, ¿en qué sonido termina?'), options: [T('ch'), T('ng'), T('t')], answer: 2, explanation: T('Al final de la sílaba, {ㅊ} (ch) se reduce al sonido de «t»: {빛} (bit).') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en hangul, en un solo bloque, la palabra «libro» (chaek): ___'), answer: '책', hint: T('La primera letra lleva soplo, y la vocal es {ㅐ} (ae).'), explanation: T('{ㅊ} (ch) + {ㅐ} (ae), con {ㄱ} (k) abajo.') },
    { kind: 'choose', prompt: T('¿Qué palabra empieza con consonante tensa?'), options: [T('달'), T('포도'), T('딸')], answer: 2, explanation: T('{딸} (ttal) «hija» empieza con la letra doble {ㄸ} (tt); {달} (dal) «luna» empieza con la simple.') },
    { kind: 'match', prompt: T('Une la palabra con su sonido final.'), pairs: [{ a: '앞', b: 'p' }, { a: '책', b: 'k' }, { a: '달', b: 'l' }, { a: '왕', b: 'ng' }], answer: [0, 1, 2, 3], explanation: T('{앞} (ap) «frente» se escribe con {ㅍ} (p), pero al final de la sílaba el soplo desaparece.') },
  ],
};
