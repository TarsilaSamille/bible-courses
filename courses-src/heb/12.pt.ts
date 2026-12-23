import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Os números'),
  subtitle: T('שְׁלֹשָׁה בָנִים, שֶׁבַע שָׁנִים'),
  section: T('Verbos e números'),
  bibleRef: ['GEN.6.10', 'GEN.29.20', 'EXO.24.18', 'PSA.90.10'],
  body: C(`Os números hebraicos também têm forma para o masculino e para o feminino. De três a dez, porém, acontece algo inesperado.

## Um e dois

{אֶחָד} (eḥad) «um» vem depois do nome, como um adjetivo: {יוֹם אֶחָד} (yom eḥad) «um dia». O feminino é {אַחַת} (aḥat). «Dois» é {שְׁנַיִם} (shenayim), feminino {שְׁתַּיִם} (shetayim). Antes do nome costumam aparecer as formas {שְׁנֵי} (shene) e {שְׁתֵּי} (shete).

## De três a dez

Com nome masculino usa-se o número terminado em {־ָה}, que parece feminino: {שְׁלֹשָׁה בָנִים} (shelosha vanim) «três filhos». Com nome feminino usa-se a forma curta: {שָׁלֹשׁ בָּנוֹת} (shalosh banot) «três filhas». As terminações se cruzam.

## As dezenas

De trinta a noventa, o número parece o plural da unidade: {שְׁלֹשִׁים} (sheloshim) «trinta», {אַרְבָּעִים} (arbaʿim) «quarenta», {שִׁבְעִים} (shivʿim) «setenta». «Vinte» é {עֶשְׂרִים} (ʿesrim). Elas servem aos dois gêneros.

## Singular depois do número

De três a dez, o nome vai para o plural. Depois das dezenas, palavras comuns de contagem ficam no singular: {אַרְבָּעִים יוֹם} (arbaʿim yom) «quarenta dias».`),
  vocab: [
    V('אֶחָד', 'אֶחָד', 'um'),
    V('שְׁנַיִם', 'שְׁנַיִם', 'dois'),
    V('שָׁלֹשׁ', 'שָׁלֹשׁ', 'três'),
    V('שֶׁבַע', 'שֶׁבַע', 'sete'),
    V('עֶשֶׂר', 'עֶשֶׂר', 'dez'),
    V('אַרְבָּעִים', 'אַרְבָּעִים', 'quarenta'),
    V('מֵאָה', 'מֵאָה', 'cem'),
    V('אֶלֶף', 'אֶלֶף', 'mil'),
    V('שָׁנָה', 'שָׁנָה', 'ano'),
    V('לַיְלָה', 'לַיְלָה', 'noite'),
  ],
  rules: [
    { n: '1', text: T('De três a dez, nome masculino pede o número em {־ָה}.') },
    { n: '2', text: T('De três a dez, nome feminino pede o número curto: {שֶׁבַע שָׁנִים} «sete anos».') },
    { n: '3', text: T('«Um» vem depois do nome e concorda com ele normalmente.') },
  ],
  notes: [
    { label: T('Atenção ao gênero real'), text: T('{שָׁנִים} (shanim) «anos» termina em {־ִים}, mas {שָׁנָה} (shana) é feminino. Por isso se diz {שֶׁבַע} (shevaʿ), a forma curta.') },
  ],
  examples: [
    { text: 'וַיּוֹלֶד נֹחַ שְׁלֹשָׁה בָנִים', translit: 'vayyoled noaḥ shelosha vanim', gloss: T('E Noé gerou três filhos.') },
    { text: 'וַיַּעֲבֹד יַעֲקֹב בְּרָחֵל שֶׁבַע שָׁנִים', translit: 'vayyaʿavod yaʿaqov beraḥel shevaʿ shanim', gloss: T('E Jacó serviu por Raquel sete anos.') },
    { text: 'אַרְבָּעִים יוֹם וְאַרְבָּעִים לָיְלָה', translit: 'arbaʿim yom vearbaʿim layela', gloss: T('Quarenta dias e quarenta noites.') },
    { text: 'שִׁבְעִים שָׁנָה', translit: 'shivʿim shana', gloss: T('Setenta anos.') },
  ],
  tables: [
    { caption: T('De um a dez'), head: [T('Número'), T('Com masculino'), T('Com feminino')], rows: [['1', 'אֶחָד', 'אַחַת'], ['2', 'שְׁנַיִם', 'שְׁתַּיִם'], ['3', 'שְׁלֹשָׁה', 'שָׁלֹשׁ'], ['4', 'אַרְבָּעָה', 'אַרְבַּע'], ['5', 'חֲמִשָּׁה', 'חָמֵשׁ'], ['6', 'שִׁשָּׁה', 'שֵׁשׁ'], ['7', 'שִׁבְעָה', 'שֶׁבַע'], ['8', 'שְׁמֹנָה', 'שְׁמֹנֶה'], ['9', 'תִּשְׁעָה', 'תֵּשַׁע'], ['10', 'עֲשָׂרָה', 'עֶשֶׂר']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «três filhos»?'), options: [T('שְׁלֹשָׁה בָנִים'), T('שָׁלֹשׁ בָּנִים'), T('שְׁלֹשִׁים בָּנִים')], answer: 0, explanation: T('{בָּנִים} é masculino e pede o número em {־ָה}; {שְׁלֹשִׁים} é «trinta».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o número: ___ {שָׁנִים} «sete anos».'), answer: 'שֶׁבַע', hint: T('O singular é {שָׁנָה}, feminino.'), explanation: T('Com nome feminino, o número de três a dez não leva {־ָה}.') },
    { kind: 'choose', prompt: T('Por que {אַרְבָּעִים יוֹם} tem o nome no singular?'), options: [T('é o uso comum depois das dezenas'), T('porque é um só dia'), T('porque {יוֹם} não tem plural')], answer: 0, explanation: T('São «quarenta dias»; o número já diz que são muitos.') },
    { kind: 'match', prompt: T('Ligue o número ao valor.'), pairs: [{ a: 'שְׁנַיִם', b: '2' }, { a: 'חָמֵשׁ', b: '5' }, { a: 'עֶשֶׂר', b: '10' }, { a: 'שְׁלֹשִׁים', b: '30' }], answer: [0, 1, 2, 3], explanation: T('{שְׁלֹשִׁים} vem de {שָׁלֹשׁ}, com o final de plural.') },
  ],
};
