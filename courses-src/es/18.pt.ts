import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('O imperativo'),
  subtitle: T('habla, venid, no temas'),
  section: T('Os verbos'),
  bibleRef: ['MAT.11.28', '1SA.3.10', 'JHN.4.7', 'MAT.6.11'],
  body: C(`O imperativo dá ordem, conselho ou faz pedido.

## tú

É igual ao «ele» do presente: {habla} «fala», {cree} «crê», {escribe} «escreve». Oito são curtos: {di} «dize», {haz} «faze», {ve} «vai», {ven} «vem», {pon} «põe», {sal} «sai», {ten} «tem», {sé} «sê».

## vosotros

Troca-se o {-r} do infinitivo por {-d}: {hablad} «falai», {creed} «crede», {venid} «vinde». É a forma do plural na Reina-Valera 1960.

## usted, ustedes, nosotros

Trocam a vogal: {-ar} passa a {e}, {-er} e {-ir} passam a {a}. {hable}, {hablen} «fale, falem»; {coma}, {coman}; {oremos} «oremos».

## A proibição

{no} + essas formas de vogal trocada, também com «tu» e «vós»: {no hables}, {no temas} «não temas», {no temáis} «não temais».

## Os pronomes

Na ordem, grudam no fim: {dame} «dá-me», {dánoslo} «dá-no-lo». Na proibição, vêm antes: {no me des}.`),
  vocab: [
    V('temer', 'temer', 'temer'),
    V('venid', 'venir', 'vinde'),
    V('beber', 'beber', 'beber'),
    V('escuchar', 'escuchar', 'escutar'),
    V('siervo', 'siervo', 'servo'),
    V('mirar', 'mirar', 'olhar'),
    V('andar', 'andar', 'andar'),
    V('descansar', 'descansar', 'descansar'),
    V('palabra', 'palabra', 'palavra'),
    V('miedo', 'miedo', 'medo'),
  ],
  rules: [
    { n: '1', text: T('{tú}: forma de «ele»; {vosotros}: infinitivo com {-d}.') },
    { n: '2', text: T('Proibição: {no} + vogal trocada ({hablas}, {no hables}; {temes}, {no temas}).') },
    { n: '3', text: T('Ordem: pronome no fim. Proibição: pronome antes.') },
  ],
  notes: [
    { label: T('O d que cai'), text: T('Com {os}, o {-d} de {vosotros} desaparece: {amad} + {os} dá {amaos} «amai-vos», e {arrepentid} + {os} dá {arrepentíos}.') },
  ],
  examples: [
    { text: 'Venid a mí todos los que estáis trabajados y cargados', gloss: T('Vinde a mim, todos os que estais cansados e sobrecarregados.') },
    { text: 'Habla, porque tu siervo oye.', gloss: T('Fala, porque o teu servo ouve.') },
    { text: 'Dame de beber.', gloss: T('Dá-me de beber.') },
  ],
  tables: [
    { caption: T('Ordem e proibição'), head: [T('Pessoa'), T('Ordem'), T('Proibição')], rows: [['tú', 'habla, come', 'no hables, no comas'], ['usted', 'hable, coma', 'no hable, no coma'], ['nosotros', 'hablemos, comamos', 'no hablemos, no comamos'], ['vosotros', 'hablad, comed', 'no habléis, no comáis'], ['ustedes', 'hablen, coman', 'no hablen, no coman']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «não temas» ({temer})?'), options: [T('no temas'), T('no teme'), T('no temer')], answer: 0, explanation: T('A proibição com {tú} troca a vogal: {temes}, {no temas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o imperativo de {vosotros}: «___ a mí» ({venir}).'), answer: 'venid', hint: T('Olhe a última letra do infinitivo.'), explanation: T('O {-r} de {venir} vira {-d}.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('No me digas'), T('No dime'), T('No digasme')], answer: 0, explanation: T('Na proibição, o pronome vem antes do verbo, e a vogal muda.') },
    { kind: 'match', prompt: T('Ligue o infinitivo ao imperativo de {tú}.'), pairs: [{ a: 'hacer', b: 'haz' }, { a: 'ir', b: 've' }, { a: 'venir', b: 'ven' }, { a: 'ser', b: 'sé' }], answer: [0, 1, 2, 3], explanation: T('São quatro das oito formas curtas.') },
  ],
};
