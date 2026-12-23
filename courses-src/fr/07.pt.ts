import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('O plural dos nomes'),
  subtitle: T('les eaux, les cieux, les yeux'),
  section: T('O nome'),
  bibleRef: ['GEN.1.1', 'PSA.23.2', 'PSA.121.1', 'JHN.10.27'],
  body: C(`O plural se marca na escrita com {-s}, mas esse {-s} não se ouve. Quem avisa o ouvido é o artigo.

## A regra geral

{la montagne}, {les montagnes} «as montanhas». {la main}, {les mains} «as mãos».

## Sem mudança

Nomes que já terminam em {-s}, {-x} ou {-z} ficam iguais: {le fils}, {les fils}; {la voix} «a voz», {les voix}; {la brebis} «a ovelha», {les brebis}; {le nez} «o nariz», {les nez}.

## Plural em -x

{-eau} e quase todos os nomes em {-eu} ganham {-x}: {les eaux}, {les troupeaux}, {le feu} «o fogo», {les feux}. Alguns em {-ou} também: {le genou} «o joelho», {les genoux}. Os outros em {-ou} levam {-s}: {les trous} «os buracos».

## -al vira -aux

{le cheval} «o cavalo», {les chevaux}; {le mal} «o mal», {les maux}. Há poucas exceções, como {les festivals}.

## Irregulares

{l’œil} «o olho» faz {les yeux}. {le ciel} faz {les cieux} na Bíblia e na linguagem elevada.`),
  vocab: [
    V('montagne', 'montagne', 'montanha'),
    V('main', 'main', 'mão'),
    V('voix', 'voix', 'voz'),
    V('brebis', 'brebis', 'ovelha'),
    V('feu', 'feu', 'fogo'),
    V('genou', 'genou', 'joelho'),
    V('cheval', 'cheval', 'cavalo'),
    V('mal', 'mal', 'mal'),
    V('yeux', 'œil', 'olhos'),
    V('cieux', 'ciel', 'céus'),
    V('entendre', 'entendre', 'ouvir'),
  ],
  rules: [
    { n: '1', text: T('Plural geral: {-s} escrito e mudo.') },
    { n: '2', text: T('{-s}, {-x}, {-z} não mudam; {-eau} ganha {-x}; {-al} vira em geral {-aux}.') },
    { n: '3', text: T('{œil} faz {yeux}; {ciel} faz {cieux}.') },
  ],
  notes: [
    { label: T('Ligação no plural'), text: T('Antes de vogal, o {s} de {les} soa «z»: {les yeux} se lê «lé-ziê», {les hommes} se lê «lé-zóm».') },
  ],
  examples: [
    { text: 'Dieu créa les cieux et la terre', gloss: T('Deus criou os céus e a terra.') },
    { text: 'Je lève mes yeux vers les montagnes', gloss: T('Levanto os meus olhos para as montanhas.') },
    { text: 'Il me dirige près des eaux paisibles', gloss: T('Ele me guia para perto das águas tranquilas.') },
    { text: 'Mes brebis entendent ma voix', gloss: T('As minhas ovelhas ouvem a minha voz.') },
  ],
  tables: [
    { caption: T('Singular e plural'), head: [T('Final'), 'Singular', 'Plural'], rows: [[T('regra geral'), 'la main', 'les mains'], ['-s, -x, -z', 'la voix', 'les voix'], ['-eau', 'l’eau', 'les eaux'], ['-eu', 'le feu', 'les feux'], ['-al', 'le cheval', 'les chevaux'], [T('irregular'), 'l’œil', 'les yeux']] },
  ],
  exercise: { kind: 'choose', prompt: T('O plural de {le mal} é:'), options: [T('les mals'), T('les maux'), T('les males')], answer: 1, explanation: T('{mal} segue a regra de {-al}: o plural é em {-aux}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «le cheval, les ___» («os cavalos»).'), answer: 'chevaux', hint: T('Mesma regra de {mal}.'), explanation: T('O final {-al} vira {-aux}.') },
    { kind: 'choose', prompt: T('Qual destes nomes não muda no plural?'), options: [T('le feu'), T('la voix'), T('la main')], answer: 1, explanation: T('{voix} já termina em {-x}. {feu} faz {feux} e {main} faz {mains}.') },
    { kind: 'match', prompt: T('Ligue o singular ao plural.'), pairs: [{ a: 'œil', b: 'yeux' }, { a: 'ciel', b: 'cieux' }, { a: 'eau', b: 'eaux' }, { a: 'genou', b: 'genoux' }], answer: [0, 1, 2, 3], explanation: T('{œil} e {ciel} mudam a palavra; {eau} e {genou} só ganham {-x}.') },
  ],
};
