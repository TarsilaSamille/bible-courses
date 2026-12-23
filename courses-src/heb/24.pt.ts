import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('«Me», «te», «o»: o objeto do verbo'),
  subtitle: T('שְׁלָחַנִי, יְבָרֶכְךָ, אֹתוֹ'),
  section: T('Leituras e formas compostas'),
  bibleRef: ['EXO.3.14', 'NUM.6.24', 'GEN.1.27', 'PSA.8.5'],
  body: C(`«Deus me enviou», «ele te guarde»: o hebraico tem dois modos de dizer «me», «te», «o».

## Preso ao verbo

O sufixo se cola ao fim do verbo: {שָׁלַח} (shalaḥ) «enviou», {שְׁלָחַנִי} (shelaḥani) «enviou-me»; {יִשְׁמֹר} (yishmor) «guardará», {יִשְׁמָרְךָ} (yishmorkha) «te guardará». A palavra cresce e as vogais de dentro mudam, mas as consoantes da raiz continuam ali.

## Os finais

{־נִי} é «me», {־ךָ} é «te», {־הוּ} ou {־וֹ} é «o», {־הָ} ou {־ָהּ} é «a», {־נוּ} é «nos», {־ם} é «os». Quase todos se parecem com os sufixos do nome; a diferença maior é {־נִי}, com {נ}.

## Um נ a mais

No yiqtol pode entrar um {נ} antes do sufixo, e ele se funde: {תִּזְכְּרֶנּוּ} (tizkerennu) «te lembras dele».

## Com אֵת

O outro modo é pôr o sufixo na marca do objeto: {אֹתִי} (oti) «me», {אֹתוֹ} (oto) «o», {אֹתָהּ} (otah) «a», {אֹתָם} (otam) «os». Assim {בָּרָא אֹתוֹ} (bara oto) é «criou-o». Os dois modos dizem o mesmo.`),
  vocab: [
    V('שָׁלַח', 'שָׁלַח', 'enviar'),
    V('שְׁלָחַנִי', 'שָׁלַח', 'enviou-me'),
    V('יְבָרֶכְךָ', 'בֵּרַךְ', 'te abençoe'),
    V('שָׁמַר', 'שָׁמַר', 'guardar'),
    V('זָכַר', 'זָכַר', 'lembrar-se'),
    V('עָזַב', 'עָזַב', 'deixar, abandonar'),
    V('אָהַב', 'אָהַב', 'amar'),
    V('אֹתוֹ', 'אֵת', 'o, a ele'),
    V('אָדָם', 'אָדָם', 'ser humano'),
  ],
  rules: [
    { n: '1', text: T('{־נִי} no verbo é «me»; {־ִי} no nome é «meu».') },
    { n: '2', text: T('O sufixo do verbo mostra quem recebe a ação, não quem a faz.') },
    { n: '3', text: T('{אֹתוֹ} e um sufixo no verbo valem o mesmo: «o».') },
  ],
  notes: [
    { label: T('Como ler uma palavra comprida'), text: T('Tire do fim o sufixo e do começo o prefixo, e procure a raiz. {יְבָרֶכְךָ} (yevarekhekha): {י} «ele», {ברך} «abençoar», {־ךָ} «te».') },
  ],
  examples: [
    { text: 'אֶהְיֶה שְׁלָחַנִי אֲלֵיכֶם', translit: 'ehye shelaḥani alekhem', gloss: T('«Eu Sou» me enviou a vós.') },
    { text: 'יְבָרֶכְךָ יְהוָה וְיִשְׁמְרֶךָ', translit: 'yevarekhekha Adonai veyishmerekha', gloss: T('O Senhor te abençoe e te guarde.') },
    { text: 'מָה־אֱנוֹשׁ כִּי־תִזְכְּרֶנּוּ', translit: 'ma enosh ki tizkerennu', gloss: T('Que é o homem, para que te lembres dele?') },
    { text: 'בְּצֶלֶם אֱלֹהִים בָּרָא אֹתוֹ', translit: 'betselem elohim bara oto', gloss: T('À imagem de Deus o criou.') },
  ],
  tables: [
    { caption: T('Os dois modos'), head: [T('Sentido'), T('Final no verbo'), T('Com אֵת')], rows: [[T('me'), '־נִי', 'אֹתִי'], [T('te, masc.'), '־ךָ', 'אֹתְךָ'], [T('o'), '־הוּ, ־וֹ', 'אֹתוֹ'], [T('a'), '־הָ, ־ָהּ', 'אֹתָהּ'], [T('nos'), '־נוּ', 'אֹתָנוּ'], [T('os'), '־ם', 'אֹתָם']] },
  ],
  exercise: { kind: 'choose', prompt: T('Quem envia e quem é enviado em {שְׁלָחַנִי}?'), options: [T('ele envia, eu sou enviado'), T('eu envio, ele é enviado'), T('nós enviamos, ele é enviado')], answer: 0, explanation: T('O verbo sem outro final é «ele», e {־נִי} é «me».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com a marca do objeto e o sufixo: {בָּרָא} ___ «criou-o».'), answer: ['אֹתוֹ', 'אוֹתוֹ'], hint: T('É {אֵת} com o final de «ele».'), explanation: T('Com sufixo de «ele», {אֵת} vira {אֹתוֹ}.') },
    { kind: 'choose', prompt: T('O que quer dizer {יִשְׁמָרְךָ}?'), options: [T('ele te guardará'), T('tu o guardarás'), T('ele me guardará')], answer: 0, explanation: T('{י} na frente é «ele»; {־ךָ} no fim é «te».') },
    { kind: 'match', prompt: T('Ligue a forma ao sentido.'), pairs: [{ a: 'אֹתִי', b: T('me') }, { a: 'אֹתָהּ', b: T('a') }, { a: 'אֹתָנוּ', b: T('nos') }, { a: 'אֹתָם', b: T('os') }], answer: [0, 1, 2, 3], explanation: T('Os finais são os mesmos sufixos que você viu no nome.') },
  ],
};
