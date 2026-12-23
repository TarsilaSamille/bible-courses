import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Verbos em sequência'),
  subtitle: T('来看 · 进城买食物 · 使我躺卧'),
  section: T('O verbo'),
  bibleRef: ['JHN.1.39', 'JHN.4.7', 'MAT.11.28'],
  body: C(`O chinês põe dois ou mais verbos seguidos sem «para» nem «e». A ordem segue a ordem dos fatos.

## Ir ou vir para fazer

Primeiro o movimento, depois a finalidade: {来看} (lái kàn) «vir ver», {去买} (qù mǎi) «ir comprar», {来打水} (lái dǎ shuǐ) «vir tirar água». Em João 1.39, {你们来看} (nǐmen lái kàn) é «vinde e vede».

## Com o quê

O meio vem primeiro: {用手吃饭} (yòng shǒu chī fàn) «comer com a mão», ao pé da letra «usar mão comer».

## Uma pessoa, dois papéis

Com {叫} (jiào), {使} (shǐ) e {请} (qǐng), a pessoa do meio é objeto do primeiro verbo e faz o segundo: {他使我得安息} (tā shǐ wǒ dé ānxī) «ele faz que eu tenha descanso». {我} (wǒ) recebe a ação de {使} (shǐ) e é quem descansa.

{使} (shǐ) é da escrita. {叫} (jiào), que já vimos como «chamar», aqui é «fazer, mandar». {请} (qǐng) é «pedir, convidar»: {他请我吃饭} (tā qǐng wǒ chī fàn) «ele me convida para comer».

## Onde vai o {不} (bù)

A negação costuma vir antes do primeiro verbo: {我不去看} (wǒ bù qù kàn) «não vou ver».`),
  vocab: [
    V('进', '进', 'entrar (jìn)'),
    V('出', '出', 'sair (chū)'),
    V('城', '城', 'cidade (chéng)'),
    V('走', '走', 'andar, ir embora (zǒu)'),
    V('用', '用', 'usar; com (yòng)'),
    V('手', '手', 'mão (shǒu)'),
    V('使', '使', 'fazer que, tornar (shǐ)'),
    V('叫', '叫', 'fazer, mandar; chamar (jiào)'),
    V('请', '请', 'pedir, convidar (qǐng)'),
    V('安息', '安息', 'descanso, descansar (ānxī)'),
    V('食物', '食物', 'comida (shíwù)'),
  ],
  rules: [
    { n: '1', text: T('Movimento + finalidade: {来看} (lái kàn).') },
    { n: '2', text: T('Meio + ação: {用} (yòng)… + verbo.') },
    { n: '3', text: T('{叫} (jiào), {使} (shǐ) ou {请} (qǐng) + pessoa + o que ela faz.') },
  ],
  notes: [
    { label: T('{去} (qù) no fim'), text: T('Às vezes o movimento aparece também no fim: em João 4.8 os discípulos {进城买食物去了} (jìn chéng mǎi shíwù qù le), «foram à cidade comprar comida». O sentido é o mesmo.') },
  ],
  examples: [
    { text: '你们来看。', translit: 'Nǐmen lái kàn.', gloss: T('Vinde e vede.') },
    { text: '有一个撒马利亚的妇人来打水。', translit: 'Yǒu yī gè Sāmǎlìyà de fùrén lái dǎ shuǐ.', gloss: T('Uma mulher de Samaria veio tirar água.') },
    { text: '可以到我这里来，我就使你们得安息。', translit: 'Kěyǐ dào wǒ zhèlǐ lái, wǒ jiù shǐ nǐmen dé ānxī.', gloss: T('Podeis vir a mim, e eu vos darei descanso.') },
    { text: '起来，拿你的褥子走吧！', translit: 'Qǐlái, ná nǐ de rùzi zǒu ba!', gloss: T('Levanta-te, pega a tua esteira e anda!') },
  ],
  tables: [
    { caption: T('Quem faz cada verbo'), head: [T('Frase'), T('Primeiro verbo'), T('Segundo verbo')], rows: [['他来看。', '他 (tā)', '他 (tā)'], ['他用手吃饭。', '他 (tā)', '他 (tā)'], ['他使我得安息。', '他 (tā)', '我 (wǒ)'], ['他请我吃饭。', '他 (tā)', '我 (wǒ)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {他使我得安息} (tā shǐ wǒ dé ānxī), quem descansa?'), options: [T('他 (tā)'), T('os dois'), T('我 (wǒ)')], answer: 2, explanation: T('{我} (wǒ) é o objeto de {使} (shǐ) e faz o segundo verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «comprar»: «门徒进城___食物» («os discípulos foram à cidade comprar comida»).'), answer: ['买', '買'], hint: T('Terceiro tom; não confunda com «vender».'), explanation: T('Primeiro se entra na cidade, depois se compra: a ordem dos verbos é a dos fatos.') },
    { kind: 'choose', prompt: T('«Eu vou ver» (ir para ver) é:'), options: [T('我看去和 (wǒ kàn qù hé)'), T('看我去 (kàn wǒ qù)'), T('我去看 (wǒ qù kàn)')], answer: 2, explanation: T('O movimento vem antes da finalidade, sem palavra de ligação.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: '来打水 (lái dǎ shuǐ)', b: T('vir tirar água') }, { a: '去买书 (qù mǎi shū)', b: T('ir comprar livros') }, { a: '请他来 (qǐng tā lái)', b: T('pedir que ele venha') }, { a: '使他信 (shǐ tā xìn)', b: T('fazer que ele creia') }], answer: [0, 1, 2, 3], explanation: T('Nas duas primeiras há uma só pessoa; nas duas últimas, {他} (tā) faz o segundo verbo.') },
  ],
};
