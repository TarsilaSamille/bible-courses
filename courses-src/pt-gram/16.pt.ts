import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Os verbos irregulares mais usados'),
  subtitle: T('sou, fui, vim, fiz, disse'),
  section: T('A flexão e a concordância'),
  bibleRef: ['JHN.14.3', 'JHN.1.14', 'GEN.1.3'],
  body: C(`Verbos muito usados costumam ser irregulares: o radical ou a terminação foge do modelo.

## {ser} e {ir}

No presente são diferentes: {sou}, {vou}. No passado são iguais: {fui}, {foste}, {foi}, {fomos}, {fostes}, {foram}. O contexto decide: {foi rei} é de {ser}; {foi ao templo} é de {ir}.

## {vir} e {ver}

{vir} faz {venho} no presente e {vim}, {veio}, {viemos} no perfeito. {ver} faz {vejo}, e no perfeito {vi}, {viu}, {vimos}. A forma {vimos} serve aos dois: é presente de {vir} e perfeito de {ver}.

## O futuro do subjuntivo

Tome a forma de «eles» no perfeito e tire {-am}: {fizeram} dá {fizer}; {disseram} dá {disser}; {vieram} dá {vier}; {foram} dá {for}. De {viram} vem {vir}: {se eu vir} é do verbo {ver}.

## {haver}

No sentido de existir, usa-se no singular: {há}, {havia}, {houve}, {haja}.`),
  vocab: [
    V('ser', 'ser', 'ter identidade ou qualidade'),
    V('estar', 'estar', 'achar-se num lugar ou estado'),
    V('ter', 'ter', 'possuir'),
    V('haver', 'haver', 'existir'),
    V('ir', 'ir', 'deslocar-se para lá'),
    V('vir', 'vir', 'deslocar-se para cá'),
    V('ver', 'ver', 'perceber com os olhos'),
    V('fazer', 'fazer', 'realizar, criar'),
    V('for', 'ir', 'vá, em condição futura'),
  ],
  rules: [
    { n: '1', text: T('{fui}, {foi}, {foram} são de {ser} e de {ir}: decida pelo contexto.') },
    { n: '2', text: T('Futuro do subjuntivo: forma de «eles» no perfeito sem {-am}.') },
    { n: '3', text: T('{vier} é de {vir}; {vir}, depois de {se} ou {quando}, é de {ver}.') },
  ],
  notes: [
    { label: T('Os derivados seguem o modelo'), text: T('{deter}, {manter} e {conter} vão como {ter}: {ele deteve}. {intervir} vai como {vir}: {ele interveio}. {refazer} vai como {fazer}: {ele refez}.') },
  ],
  examples: [
    { text: 'se eu for e vos preparar lugar, virei outra vez', gloss: T('«For» é futuro do subjuntivo de «ir»; «virei» é futuro de «vir».') },
    { text: 'vimos a sua glória', gloss: T('Aqui «vimos» é pretérito perfeito de «ver».') },
    { text: 'E disse Deus: Haja luz. E houve luz.', gloss: T('«Haja» e «houve» são de «haver»; «disse» é de «dizer».') },
  ],
  tables: [
    { caption: T('Três formas que ensinam o resto'), head: [T('Verbo'), T('eu, presente'), T('eles, perfeito'), T('se eu…')], rows: [['ser', 'sou', 'foram', 'for'], ['estar', 'estou', 'estiveram', 'estiver'], ['ter', 'tenho', 'tiveram', 'tiver'], ['ir', 'vou', 'foram', 'for'], ['vir', 'venho', 'vieram', 'vier'], ['ver', 'vejo', 'viram', 'vir'], ['fazer', 'faço', 'fizeram', 'fizer'], ['dizer', 'digo', 'disseram', 'disser']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {se eu for e vos preparar lugar}, {for} é do verbo:'), options: [T('ser'), T('ir'), T('fazer')], answer: 1, explanation: T('O sentido é deslocar-se para preparar um lugar.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {vir} no futuro do subjuntivo: «Quando ele ___, falaremos.»'), answer: 'vier', hint: T('Parta da forma de «eles» no perfeito: {vieram}.'), explanation: T('Sem {-am}, {vieram} dá a forma pedida. {quando ele vir} seria do verbo {ver}.') },
    { kind: 'choose', prompt: T('{Nós vimos a sua glória}: {vimos} aqui é:'), options: [T('presente de {vir}'), T('perfeito de {ver}'), T('perfeito de {ir}')], answer: 1, explanation: T('Tem objeto direto, {a sua glória}: o sentido é ver, não chegar.') },
    { kind: 'match', prompt: T('Ligue o verbo à forma de «eu» no perfeito.'), pairs: [{ a: 'fazer', b: 'fiz' }, { a: 'dizer', b: 'disse' }, { a: 'ter', b: 'tive' }, { a: 'vir', b: 'vim' }], answer: [0, 1, 2, 3], explanation: T('Essas formas têm radical próprio e não seguem o modelo regular.') },
  ],
};
