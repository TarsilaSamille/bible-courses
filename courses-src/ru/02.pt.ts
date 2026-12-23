import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('As letras novas'),
  subtitle: T('Б Ж З И Й Ц Ч Ш Щ Ъ Ы Ь Э Ю Я Ё'),
  section: T('A escrita e os sons'),
  bibleRef: ['JHN.8.12', '1JN.1.5'],
  body: C(`Faltam 16 letras. Duas delas não têm som próprio.

## Consoantes

{Б} é b e {З} é z: {Бог} (Bog) «Deus», {знак} (znak) «sinal». {Ж} é o j de «já»: {жена} (zhena) «esposa». {Ц} soa ts, como em «pizza»: {царь} (tsar’) «rei». {Ч} é o tch de «tchau»: {час} (chas) «hora». {Ш} é um ch duro, com a língua recuada: {душа} (dusha) «alma». {Щ} é um ch mais macio e mais longo: {ещё} (yeshchyo) «ainda».

## Vogais

{И} é i: {мир} (mir) «mundo» ou «paz». {Й} é um i curto, como em «pai»: {мой} (moy) «meu». {Э} é um e aberto: {это} (eto) «isto». {Ы} não existe em português: diga i com a língua puxada para trás, {сын} (sɨn) «filho».

{Я}, {Ю}, {Ё} soam «ia», «iu», «io» no começo da palavra ou depois de vogal: {я} (ya) «eu», {моя} (moya) «minha».

## Os dois sinais

{Ь}, o sinal mole, amacia a consoante anterior: {жизнь} (zhizn’) «vida». {Ъ}, o sinal duro, separa o prefixo da vogal seguinte: {объять} (ob”yat’) «abraçar». Na transcrição eles são ’ e ”.`),
  vocab: [
    V('Бог', 'Бог', 'Deus'),
    V('мир', 'мир', 'mundo; paz'),
    V('сын', 'сын', 'filho'),
    V('жена', 'жена', 'esposa'),
    V('царь', 'царь', 'rei'),
    V('душа', 'душа', 'alma'),
    V('жизнь', 'жизнь', 'vida'),
    V('я', 'я', 'eu'),
    V('это', 'это', 'isto'),
    V('свет', 'свет', 'luz'),
    V('юг', 'юг', 'sul'),
  ],
  rules: [
    { n: '1', text: T('{Ж} é zh, {Ц} é ts, {Ч} é ch, {Ш} é sh, {Щ} é shch na transcrição.') },
    { n: '2', text: T('{Ы} se transcreve ɨ, para não se confundir com {и} (i) nem com {й} (y).') },
    { n: '3', text: T('{Ь} e {Ъ} não têm som: um amacia, o outro separa.') },
  ],
  notes: [
    { label: T('{Ш} e {Щ}'), text: T('A diferença no desenho é só a perninha de {Щ}. A mesma perninha distingue {Ц} de {И}.') },
  ],
  examples: [
    { text: 'Я свет миру', translit: 'Ya svet miru', gloss: T('Eu sou luz para o mundo.') },
    { text: 'Бог есть свет', translit: 'Bog yest’ svet', gloss: T('Deus é luz.') },
    { text: 'Это мой сын.', translit: 'Eto moy sɨn.', gloss: T('Este é o meu filho.') },
  ],
  tables: [
    { caption: T('As letras novas'), head: [T('Letra'), T('Transcrição'), T('Exemplo')], rows: [['Б б', 'b', 'Бог'], ['Ж ж', 'zh', 'жена'], ['З з', 'z', 'знак'], ['И и', 'i', 'мир'], ['Й й', 'y', 'мой'], ['Ц ц', 'ts', 'царь'], ['Ч ч', 'ch', 'час'], ['Ш ш', 'sh', 'душа'], ['Щ щ', 'shch', 'ещё'], ['Ы ы', 'ɨ', 'сын'], ['Э э', 'e', 'это'], ['Ю ю', 'yu', 'юг'], ['Я я', 'ya', 'я'], ['Ё ё', 'yo', 'моё'], ['Ь ь', '’', 'жизнь'], ['Ъ ъ', '”', 'объять']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual letra soa como o ts de «pizza»?'), options: [T('Ч'), T('Щ'), T('Ц')], answer: 2, explanation: T('{Ц} é ts, como em {царь}. {Ч} é o som inicial de {час}.') },
  exercises: [
    { kind: 'fill', prompt: T('Passe para letras latinas: {наша} «nossa» → ___'), answer: 'nasha', hint: T('{Ш} pede duas letras latinas.'), explanation: T('{Н} é n e {ш} é sh.') },
    { kind: 'choose', prompt: T('O que faz o {ь} em {жизнь}?'), options: [T('acrescenta uma vogal'), T('torna o {н} mudo'), T('amacia o {н}')], answer: 2, explanation: T('O sinal mole não tem som próprio; ele muda a consoante anterior.') },
    { kind: 'match', prompt: T('Ligue a palavra à transcrição.'), pairs: [{ a: 'жена', b: 'zhena' }, { a: 'час', b: 'chas' }, { a: 'душа', b: 'dusha' }, { a: 'сын', b: 'sɨn' }], answer: [0, 1, 2, 3], explanation: T('{Ж} é zh, {ч} é ch, {ш} é sh e {ы} é ɨ.') },
  ],
};
