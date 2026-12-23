import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('O passado: έγραψα'),
  subtitle: T('έγραψα, πίστεψα, αγάπησα'),
  section: T('O verbo'),
  bibleRef: ['JHN.11.35'],
  body: C(`Para contar o que aconteceu, o grego usa o aoristo, um passado que mostra a ação inteira: {έγραψα} (éghrapsa) «escrevi».

## Dois sinais

O primeiro é um s antes do final, muitas vezes fundido com a consoante do verbo. O segundo é o acento, que recua para a antepenúltima sílaba.

{γράφω}, {έγραψα}; {πιστεύω}, {πίστεψα} (pístepsa) «cri»; {διαβάζω}, {διάβασα} (dhyávasa) «li»; {ανοίγω} (anígho) «abro», {άνοιξα} (ániksa) «abri»; {αγαπάω}, {αγάπησα} (aghápisa) «amei»; {ακούω}, {άκουσα} (ákusa) «ouvi».

## Os finais

{-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}: {πίστεψα}, {πίστεψες}, {πίστεψε}, {πιστέψαμε} (pistépsame), {πιστέψατε}, {πίστεψαν}.

## O ε- da frente

Se a palavra é curta demais para o acento recuar, entra um {ε-}: {έγραψα}, {έγραψες}, {έγραψε}, {έγραψαν}. Quando ele não é preciso, some: {γράψαμε} (ghrápsame), {γράψατε}. Em {πίστεψα} já há três sílabas, e o {ε-} não aparece.`),
  vocab: [
    V('έγραψα', 'γράφω', 'escrevi (éghrapsa)'),
    V('διάβασα', 'διαβάζω', 'li (dhyávasa)'),
    V('μίλησα', 'μιλάω', 'falei (mílisa)'),
    V('άκουσα', 'ακούω', 'ouvi (ákusa)'),
    V('ανοίγω', 'ανοίγω', 'abrir (anígho)'),
    V('σώζω', 'σώζω', 'salvar (sózo)'),
    V('δακρύζω', 'δακρύζω', 'derramar lágrimas (dhakrízo)'),
    V('χθες', 'χθες', 'ontem (khthes)'),
    V('γράμμα', 'γράμμα', 'carta, letra (ghráma)'),
    V('πόρτα', 'πόρτα', 'porta (pórta)'),
  ],
  rules: [
    { n: '1', text: T('Finais do passado: {-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}.') },
    { n: '2', text: T('Muitos verbos em {-φω}, {-πω}, {-βω} e {-εύω} fazem {-ψα}; muitos em {-γω}, {-κω} e {-χω}, {-ξα}; os em {-άω}, em geral, {-ησα}.') },
    { n: '3', text: T('O {ε-} só entra quando falta sílaba para o acento: {έγραψα}, mas {γράψαμε}.') },
  ],
  notes: [
    { label: T('Verbos em -ζω'), text: T('Muitos fazem {-σα}: {διαβάζω}, {διάβασα}; {σώζω}, {έσωσα} (ésosa) «salvei». Outros fazem {-ξα}: {φωνάζω} (fonázo) «grito», {φώναξα} (fónaksa). Convém aprender cada verbo com o seu passado.') },
  ],
  examples: [
    { text: 'ἐδάκρυσεν ὁ Ἰησοῦς', translit: 'edhákrisen o iisús', gloss: T('Grego antigo, em que este passado levava ε- também em palavras longas: Jesus chorou.') },
    { text: 'Ο Ιησούς δάκρυσε.', translit: 'o iisús dhákrise', gloss: T('O mesmo hoje, sem o ε-: Jesus chorou.') },
    { text: 'Χθες διάβασα το γράμμα του.', translit: 'khthes dhyávasa to ghráma tu', gloss: T('Ontem li a carta dele.') },
  ],
  tables: [
    { caption: T('O aoristo'), head: [T('Pessoa'), 'γράφω', 'πιστεύω', 'αγαπάω'], rows: [['εγώ', 'έγραψα', 'πίστεψα', 'αγάπησα'], ['εσύ', 'έγραψες', 'πίστεψες', 'αγάπησες'], [T('ele, ela'), 'έγραψε', 'πίστεψε', 'αγάπησε'], ['εμείς', 'γράψαμε', 'πιστέψαμε', 'αγαπήσαμε'], ['εσείς', 'γράψατε', 'πιστέψατε', 'αγαπήσατε'], [T('eles, elas'), 'έγραψαν', 'πίστεψαν', 'αγάπησαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Eles ouviram» é:'), options: [T('άκουσαν'), T('ακούσαμε'), T('ακούνε')], answer: 0, explanation: T('{-αν} é «eles» no passado; {ακούνε} é presente.') },
  exercises: [
    { kind: 'fill', prompt: T('Passe {γράφω} para o passado: «Χθες εμείς ___ το γράμμα» («ontem nós escrevemos a carta»).'), answer: 'γράψαμε', hint: T('Aqui o {ε-} não é preciso.'), explanation: T('Com {-αμε} já há três sílabas, e o acento cabe sem o {ε-}.') },
    { kind: 'choose', prompt: T('Por que {έγραψα} tem {ε-} e {μίλησα} não?'), options: [T('{μίλησα} já tem três sílabas'), T('{μίλησα} é presente'), T('{μίλησα} é plural')], answer: 0, explanation: T('O {ε-} serve para dar lugar ao acento, na antepenúltima.') },
    { kind: 'match', prompt: T('Ligue o presente ao passado.'), pairs: [{ a: 'ανοίγω', b: 'άνοιξα' }, { a: 'πιστεύω', b: 'πίστεψα' }, { a: 'μιλάω', b: 'μίλησα' }, { a: 'διαβάζω', b: 'διάβασα' }], answer: [0, 1, 2, 3], explanation: T('O s se funde com a consoante: {γ} + s dá {ξ}, e {-εύω} dá {-εψα}.') },
  ],
};
