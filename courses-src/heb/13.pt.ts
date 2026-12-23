import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Leitura: Salmo 23:1-3'),
  subtitle: T('יְהוָה רֹעִי לֹא אֶחְסָר'),
  section: T('Outras formas do verbo e guturais'),
  bibleRef: ['PSA.23.1-3'],
  body: C(`O salmo fala com poucas palavras. Repare no final {־נִי} (ni) «me», que se repete colado aos verbos.

## Versículo 1

{יְהוָה רֹעִי} (Adonai roʿi) «o Senhor é o meu pastor»: {רֹעֶה} (roʿe) «pastor» com o sufixo {־ִי} «meu», e nenhum verbo «ser». {לֹא אֶחְסָר} (lo eḥsar) é o yiqtol de «eu»: «não terei falta».

## Versículo 2

{בִּנְאוֹת דֶּשֶׁא} (binot deshe) «em pastos de erva verde» e {מֵי מְנֻחוֹת} (me menuḥot) «águas de descanso» são construtos. {יַרְבִּיצֵנִי} (yarbitseni) «ele me faz deitar» é Hifil, o molde que faz alguém agir: o pastor faz a ovelha se deitar. {יְנַהֲלֵנִי} (yenahaleni) «ele me conduz» é Piel. Os dois são yiqtol, o que ele costuma fazer.

## Versículo 3

{נַפְשִׁי יְשׁוֹבֵב} (nafshi yeshovev) «restaura a minha vida»: o objeto vem na frente. {יְשׁוֹבֵב} é uma forma intensiva de {שׁוּב} (shuv) «voltar», isto é, «fazer voltar». {יַנְחֵנִי} (yanḥeni) «ele me guia» também é Hifil. {לְמַעַן שְׁמוֹ} (lemaʿan shemo) «por causa do seu nome» traz {שֵׁם} com o sufixo «dele».`),
  vocab: [
    V('רֹעֶה', 'רֹעֶה', 'pastor'),
    V('חָסֵר', 'חָסֵר', 'ter falta, faltar'),
    V('דֶּשֶׁא', 'דֶּשֶׁא', 'erva verde'),
    V('רָבַץ', 'רָבַץ', 'deitar-se (animal)'),
    V('מְנוּחָה', 'מְנוּחָה', 'descanso'),
    V('שׁוּב', 'שׁוּב', 'voltar'),
    V('מַעְגָּל', 'מַעְגָּל', 'caminho, trilha'),
    V('צֶדֶק', 'צֶדֶק', 'justiça'),
    V('לְמַעַן', 'לְמַעַן', 'por causa de'),
  ],
  rules: [
    { n: '1', text: T('{־נִי} no fim do verbo é «me»: {יַנְחֵנִי} «ele me guia».') },
    { n: '2', text: T('O nome no construto junta duas ideias: {מֵי מְנֻחוֹת} «águas de descanso», isto é, tranquilas.') },
    { n: '3', text: T('O yiqtol na poesia pode exprimir o que se repete, não só o futuro.') },
  ],
  notes: [
    { label: T('Alma ou vida'), text: T('{נֶפֶשׁ} (nefesh) é a pessoa viva inteira, seu fôlego e sua vida. «Restaura a minha alma» quer dizer que ele devolve a vida e as forças.') },
  ],
  examples: [
    { text: 'יְהוָה רֹעִי לֹא אֶחְסָר', translit: 'Adonai roʿi lo eḥsar', gloss: T('O Senhor é o meu pastor; não terei falta.') },
    { text: 'בִּנְאוֹת דֶּשֶׁא יַרְבִּיצֵנִי עַל־מֵי מְנֻחוֹת יְנַהֲלֵנִי', translit: 'binot deshe yarbitseni ʿal me menuḥot yenahaleni', gloss: T('Em pastos de erva verde me faz deitar; junto a águas de descanso me conduz.') },
    { text: 'נַפְשִׁי יְשׁוֹבֵב יַנְחֵנִי בְמַעְגְּלֵי־צֶדֶק לְמַעַן שְׁמוֹ', translit: 'nafshi yeshovev yanḥeni vemaʿgele tsedeq lemaʿan shemo', gloss: T('Restaura a minha vida; guia-me por caminhos de justiça, por causa do seu nome.') },
  ],
  tables: [
    { caption: T('Os verbos do pastor'), head: [T('Forma'), T('Molde'), T('Sentido')], rows: [['יַרְבִּיצֵנִי', 'Hifil', T('me faz deitar')], ['יְנַהֲלֵנִי', 'Piel', T('me conduz')], ['יַנְחֵנִי', 'Hifil', T('me guia')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Quem está deitado e quem age em {יַרְבִּיצֵנִי}?'), options: [T('ele se deita sozinho'), T('eu me deito porque ele me faz deitar'), T('eu faço que ele se deite')], answer: 1, explanation: T('O prefixo {י} é «ele», o Hifil é «fazer», e {־נִי} é «me».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete o versículo 1 com a negação: {יְהוָה רֹעִי} ___ {אֶחְסָר}'), answer: 'לֹא', hint: T('Duas letras: «não».'), explanation: T('{לֹא} vem logo antes do verbo no yiqtol.') },
    { kind: 'choose', prompt: T('Por que não há verbo em {יְהוָה רֹעִי}?'), options: [T('{רֹעִי} é um yiqtol'), T('o hebraico liga os dois termos sem o verbo «ser»'), T('o verbo está no versículo 2')], answer: 1, explanation: T('É a mesma construção de {הָאִישׁ טוֹב} «o homem é bom».') },
    { kind: 'match', prompt: T('Ligue o hebraico ao sentido.'), pairs: [{ a: 'רֹעִי', b: T('meu pastor') }, { a: 'נַפְשִׁי', b: T('minha vida') }, { a: 'שְׁמוֹ', b: T('seu nome') }, { a: 'יַנְחֵנִי', b: T('ele me guia') }], answer: [0, 1, 2, 3], explanation: T('No nome, {־ִי} é «meu» e {־וֹ} é «dele»; no verbo, {־נִי} é «me».') },
  ],
};
