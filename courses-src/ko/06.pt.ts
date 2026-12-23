import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Os verbos essenciais no presente'),
  subtitle: T('가요, 와요, 먹어요, 해요'),
  section: T('O verbo'),
  bibleRef: ['JHN.1.39'],
  body: C(`No dicionário, o verbo termina em {-다} (-da): {가다} (gada) «ir», {먹다} (meokda) «comer». Tirando o {-다}, sobra o radical, a parte que recebe as terminações.

## O presente educado

Na conversa, a terminação mais útil é {-아요} (-ayo) ou {-어요} (-eoyo). Se a última vogal do radical é {ㅏ} (a) ou {ㅗ} (o), use {-아요}: {앉다} (anda) «sentar-se» dá {앉아요} (anjayo). Com as outras vogais, use {-어요}: {먹다} dá {먹어요} (meogeoyo).

## Vogais que se juntam

Nestes verbos, sem consoante final, o radical se funde com a terminação: {가다} dá {가요} (gayo), {오다} (oda) «vir» dá {와요} (wayo), {보다} (boda) «ver» dá {봐요} (bwayo).

## O verbo fazer

{하다} (hada) «fazer» dá {해요} (haeyo). Muitos verbos são um nome + {하다}: {사랑하다} (saranghada) «amar», {기도하다} (gidohada) «orar».

## Uma forma para todos

O verbo não muda conforme a pessoa. {가요} pode ser «eu vou», «você vai» ou «eles vão». A mesma forma, com a voz subindo no fim, faz a pergunta: {가요?}.`),
  vocab: [
    V('가다', '가다', 'ir'),
    V('오다', '오다', 'vir'),
    V('보다', '보다', 'ver'),
    V('먹다', '먹다', 'comer'),
    V('하다', '하다', 'fazer'),
    V('있다', '있다', 'existir, estar, ter'),
    V('읽다', '읽다', 'ler'),
    V('앉다', '앉다', 'sentar-se'),
    V('사랑하다', '사랑하다', 'amar'),
    V('기도하다', '기도하다', 'orar'),
    V('믿다', '믿다', 'crer'),
  ],
  rules: [
    { n: '1', text: T('Radical com {ㅏ} (a) ou {ㅗ} (o): {-아요}. Com outra vogal: {-어요}.') },
    { n: '2', text: T('{하다} dá {해요}, também nos verbos compostos.') },
    { n: '3', text: T('O verbo é o mesmo para todas as pessoas.') },
  ],
  notes: [
    { label: T('{있다} tem vários sentidos'), text: T('{책이 있어요} (chaegi isseoyo) pode ser «há um livro» ou «tenho um livro». O coreano diz a posse como existência: para mim, um livro existe.') },
  ],
  examples: [
    { text: '저는 바다를 봐요.', translit: 'jeoneun badareul bwayo.', gloss: T('Eu vejo o mar.') },
    { text: '친구가 빵을 먹어요.', translit: 'chinguga ppangeul meogeoyo.', gloss: T('O amigo come pão.') },
    { text: '와 보라', translit: 'wa bora', gloss: T('Venham e vejam.') },
    { text: '우리는 하나님을 사랑해요.', translit: 'urineun hananimeul saranghaeyo.', gloss: T('Nós amamos a Deus.') },
  ],
  tables: [
    { caption: T('Do dicionário à conversa'), head: [T('Dicionário'), T('Presente educado'), T('Sentido')], rows: [['가다 (gada)', '가요 (gayo)', T('ir')], ['오다 (oda)', '와요 (wayo)', T('vir')], ['보다 (boda)', '봐요 (bwayo)', T('ver')], ['앉다 (anda)', '앉아요 (anjayo)', T('sentar-se')], ['먹다 (meokda)', '먹어요 (meogeoyo)', T('comer')], ['읽다 (ikda)', '읽어요 (ilgeoyo)', T('ler')], ['하다 (hada)', '해요 (haeyo)', T('fazer')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o presente educado de {오다} (oda) «vir»?'), options: [T('와요'), T('오요'), T('오어요')], answer: 0, explanation: T('O {ㅗ} (o) pede {-아요} (-ayo), e as duas vogais se juntam: {와요} (wayo).') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {믿다} (mitda) «crer» no presente educado, com {-아요} (-ayo) ou {-어요} (-eoyo): 저는 하나님을 ___.'), answer: '믿어요', hint: T('A vogal do radical é {ㅣ} (i).'), explanation: T('{ㅣ} (i) não é {ㅏ} (a) nem {ㅗ} (o), por isso a terminação é {-어요} (-eoyo): {믿어요} (mideoyo).') },
    { kind: 'choose', prompt: T('O que muda em {가요} (gayo) quando o sujeito passa de «eu» para «eles»?'), options: [T('nada'), T('a terminação'), T('o radical')], answer: 0, explanation: T('O verbo coreano não concorda com a pessoa.') },
    { kind: 'match', prompt: T('Ligue o verbo do dicionário ao presente educado.'), pairs: [{ a: '보다', b: '봐요' }, { a: '하다', b: '해요' }, { a: '읽다', b: '읽어요' }, { a: '가다', b: '가요' }], answer: [0, 1, 2, 3], explanation: T('{보다} (boda) e {가다} (gada) se fundem com {-아요} (-ayo), {읽다} (ikda) recebe {-어요} (-eoyo) e {하다} (hada) tem forma própria.') },
  ],
};
