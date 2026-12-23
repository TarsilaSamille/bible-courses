import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('«Primeiro, segundo, terceiro»'),
  subtitle: T('רִאשׁוֹן, שֵׁנִי, שְׁלִישִׁי'),
  section: T('Ordinais'),
  bibleRef: ['GEN.1.8', 'GEN.1.13', 'EXO.12.2', 'ISA.44.6'],
  body: C(`Os ordinais dizem a posição numa sequência. Em hebraico são adjetivos: vêm depois do nome e concordam com ele.

## Primeiro

{רִאשׁוֹן} (rishon) «primeiro» vem de {רֹאשׁ} (rosh) «cabeça», e não do número «um». O contrário é {אַחֲרוֹן} (aḥaron) «último», da raiz de {אַחַר} (aḥar) «depois».

## De segundo a décimo

Formam-se do número com um {־ִי} no fim: {שֵׁנִי} (sheni) «segundo», {שְׁלִישִׁי} (shelishi) «terceiro», {רְבִיעִי} (reviʿi) «quarto». O feminino termina em {־ִית}: {שְׁלִישִׁית} (shelishit), {שְׁבִיעִית} (sheviʿit) «sétima».

## Sem regra cruzada

A troca de gênero que vimos de três a dez não acontece aqui. Nome masculino pede ordinal masculino: {יוֹם שְׁלִישִׁי} (yom shelishi) «terceiro dia». Nome feminino pede feminino: {הַשָּׁנָה הַשְּׁבִיעִית} (hashshana hashsheviʿit) «o sétimo ano».

## Depois de dez

Não há forma especial. Usa-se o número comum, e o contexto mostra que é ordem.

## Uma vez mais

O feminino {שֵׁנִית} (shenit) sozinho quer dizer «pela segunda vez».`),
  vocab: [
    V('רִאשׁוֹן', 'רִאשׁוֹן', 'primeiro'),
    V('שֵׁנִי', 'שֵׁנִי', 'segundo'),
    V('שְׁלִישִׁי', 'שְׁלִישִׁי', 'terceiro'),
    V('רְבִיעִי', 'רְבִיעִי', 'quarto'),
    V('חֲמִישִׁי', 'חֲמִישִׁי', 'quinto'),
    V('שִׁשִּׁי', 'שִׁשִּׁי', 'sexto'),
    V('שְׁבִיעִי', 'שְׁבִיעִי', 'sétimo'),
    V('עֲשִׂירִי', 'עֲשִׂירִי', 'décimo'),
    V('אַחֲרוֹן', 'אַחֲרוֹן', 'último'),
  ],
  rules: [
    { n: '1', text: T('O ordinal é um adjetivo: vem depois do nome e concorda com ele.') },
    { n: '2', text: T('Masculino em {־ִי}, feminino em {־ִית}, de «segundo» a «décimo».') },
    { n: '3', text: T('Acima de dez, o número comum serve de ordinal.') },
  ],
  notes: [
    { label: T('O primeiro dia de Gênesis'), text: T('Gênesis 1:5 diz {יוֹם אֶחָד} (yom eḥad) «um dia», com o número comum. A partir do segundo vêm os ordinais: {יוֹם שֵׁנִי} (yom sheni), {יוֹם שְׁלִישִׁי}.') },
  ],
  examples: [
    { text: 'וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שֵׁנִי', translit: 'vayehi ʿerev vayehi voqer yom sheni', gloss: T('E houve tarde e houve manhã, segundo dia.') },
    { text: 'רִאשׁוֹן הוּא לָכֶם לְחָדְשֵׁי הַשָּׁנָה', translit: 'rishon hu lakhem leḥodshe hashshana', gloss: T('Ele será para vós o primeiro dos meses do ano.') },
    { text: 'אֲנִי רִאשׁוֹן וַאֲנִי אַחֲרוֹן', translit: 'ani rishon vaani aḥaron', gloss: T('Eu sou o primeiro e eu sou o último.') },
  ],
  tables: [
    { caption: T('Número e ordinal'), head: [T('Valor'), T('Número, com feminino'), 'Ordinal masc.', 'Ordinal fem.'], rows: [['1', 'אַחַת', 'רִאשׁוֹן', 'רִאשׁוֹנָה'], ['2', 'שְׁתַּיִם', 'שֵׁנִי', 'שֵׁנִית'], ['3', 'שָׁלֹשׁ', 'שְׁלִישִׁי', 'שְׁלִישִׁית'], ['4', 'אַרְבַּע', 'רְבִיעִי', 'רְבִיעִית'], ['5', 'חָמֵשׁ', 'חֲמִישִׁי', 'חֲמִישִׁית'], ['6', 'שֵׁשׁ', 'שִׁשִּׁי', 'שִׁשִּׁית'], ['7', 'שֶׁבַע', 'שְׁבִיעִי', 'שְׁבִיעִית'], ['8', 'שְׁמֹנֶה', 'שְׁמִינִי', 'שְׁמִינִית'], ['9', 'תֵּשַׁע', 'תְּשִׁיעִי', 'תְּשִׁיעִית'], ['10', 'עֶשֶׂר', 'עֲשִׂירִי', 'עֲשִׂירִית']] },
  ],
  exercise: { kind: 'choose', prompt: T('De que palavra vem {רִאשׁוֹן} «primeiro»?'), options: [T('אֶחָד'), T('רֹאשׁ'), T('אִישׁ')], answer: 1, explanation: T('O primeiro é o que está à «cabeça».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «terceiro»: {יוֹם} ___'), answer: 'שְׁלִישִׁי', hint: T('Vem da raiz de {שָׁלֹשׁ}.'), explanation: T('{יוֹם} é masculino, então o ordinal termina em {־ִי}.') },
    { kind: 'choose', prompt: T('Como se diz «o sétimo ano»?'), options: [T('הַשָּׁנָה הַשְּׁבִיעִי'), T('הַשָּׁנָה הַשְּׁבִיעִית'), T('שֶׁבַע שָׁנִים')], answer: 1, explanation: T('{שָׁנָה} é feminino e pede {־ִית}; {שֶׁבַע שָׁנִים} é «sete anos».') },
    { kind: 'match', prompt: T('Ligue o número ao ordinal.'), pairs: [{ a: 'שְׁנַיִם', b: 'שֵׁנִי' }, { a: 'אַרְבַּע', b: 'רְבִיעִי' }, { a: 'שֵׁשׁ', b: 'שִׁשִּׁי' }, { a: 'עֶשֶׂר', b: 'עֲשִׂירִי' }], answer: [0, 1, 2, 3], explanation: T('Em {רְבִיעִי} o {א} de {אַרְבַּע} desaparece.') },
  ],
};
