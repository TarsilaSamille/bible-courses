import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Lectura: el Padrenuestro'),
  subtitle: T('Отче наш, сущий на небесах'),
  section: T('Lecturas'),
  bibleRef: ['MAT.6.9-13', 'LUK.11.3'],
  body: C(`Muchos rusos saben esta oración de memoria. Reúne el vocativo, el deseo con {да} y el imperativo.

## La llamada

{Отче наш} «Padre nuestro» abre con el vocativo. {сущий} es «que es, que está», participio antiguo ligado a {быть}. {на небесах} es prepositivo plural de {небо}.

## Tres deseos

{да святится имя Твое}, {да приидет Царствие Твое}, {да будет воля Твоя}: {да} más la tercera persona. El sujeto va después del verbo. {приидет} es la forma antigua de {придёт} «vendrá».

## Las peticiones

{дай} «da», {прости} «perdona» y {избавь} «libra» son imperativos perfectivos: piden un acto completo. {хлеб наш насущный} es el objeto, en acusativo. {должникам нашим} es dativo plural, porque {прощать} pide dativo de la persona.

{не введи нас в искушение} usa el perfectivo {ввести} «hacer entrar», con {в} y acusativo. {от лукавого} es genitivo: «del mal» o «del maligno».

## Mateo y Lucas

Mateo dice {дай нам на сей день}, perfectivo, para hoy. Lucas dice {подавай нам на каждый день}, imperfectivo, para cada día. El aspecto acompaña al sentido.`),
  vocab: [
    V('сущий', 'сущий', 'que es, que está (antiguo)'),
    V('царствие', 'царствие', 'reino (solemne)'),
    V('насущный', 'насущный', 'necesario, de cada día'),
    V('подавать', 'подавать', 'dar, proveer (imperfectivo)'),
    V('ввести', 'ввести', 'hacer entrar, conducir adentro'),
    V('искушение', 'искушение', 'tentación'),
    V('избавить', 'избавить', 'librar'),
    V('лукавый', 'лукавый', 'astuto; el maligno'),
    V('сила', 'сила', 'fuerza, poder'),
    V('царство', 'царство', 'reino'),
  ],
  rules: [
    { n: '1', text: T('{да} + tercera persona: deseo solemne.') },
    { n: '2', text: T('{прости нам долги}: la persona en dativo, la deuda en acusativo.') },
    { n: '3', text: T('Petición única, perfectivo: {дай}. Petición que se repite, imperfectivo: {подавай}.') },
  ],
  notes: [
    { label: T('El {не} con perfectivo'), text: T('La prohibición común usa el imperfectivo. Con el perfectivo, como en {не введи}, la frase suena más a ruego de que algo no ocurra.') },
  ],
  examples: [
    { text: 'да приидет Царствие Твое; да будет воля Твоя и на земле, как на небе', translit: 'da priidet Tsarstviye Tvoye; da budet volya Tvoya i na zemle, kak na nebe', gloss: T('Venga tu reino; hágase tu voluntad también en la tierra, como en el cielo.') },
    { text: 'хлеб наш насущный дай нам на сей день', translit: 'khleb nash nasushchnɨy day nam na sey den’', gloss: T('El pan nuestro de cada día dánoslo hoy.') },
    { text: 'хлеб наш насущный подавай нам на каждый день', translit: 'khleb nash nasushchnɨy podavay nam na kazhdɨy den’', gloss: T('El pan nuestro necesario dánoslo cada día.') },
    { text: 'не введи нас в искушение, но избавь нас от лукавого', translit: 'ne vvedi nas v iskusheniye, no izbav’ nas ot lukavogo', gloss: T('No nos conduzcas a la tentación, mas líbranos del mal.') },
  ],
  tables: [
    { caption: T('Los verbos de la oración'), head: [T('Texto'), T('Verbo'), T('Forma')], rows: [['да святится', 'святиться', T('deseo, tercera persona')], ['да приидет', 'прийти', T('deseo, tercera persona')], ['дай', 'дать', T('imperativo perfectivo')], ['прости', 'простить', T('imperativo perfectivo')], ['прощаем', 'прощать', T('presente, «nosotros»')], ['избавь', 'избавить', T('imperativo perfectivo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {да святится имя Твое}, el sujeto es:'), options: [T('{имя Твое}'), T('{да}'), T('un «nosotros» que no aparece')], answer: 0, explanation: T('{имя} está en nominativo, y el verbo concuerda con él en tercera persona.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {мы} en dativo: «прости ___ долги наши».'), answer: 'нам', hint: T('¿A quién se le perdona la deuda?'), explanation: T('{простить} lleva la persona en dativo.') },
    { kind: 'choose', prompt: T('¿Por qué Lucas usa {подавай}, y no {дай}?'), options: [T('la petición vale para cada día'), T('la petición habla del pasado'), T('el pan está en genitivo')], answer: 0, explanation: T('{на каждый день} indica repetición, y la repetición pide el imperfectivo.') },
    { kind: 'match', prompt: T('Une el fragmento con el caso del nombre.'), pairs: [{ a: 'на небесах', b: T('prepositivo') }, { a: 'должникам', b: T('dativo') }, { a: 'в искушение', b: T('acusativo, destino') }, { a: 'от лукавого', b: T('genitivo') }], answer: [0, 1, 2, 3], explanation: T('Los finales {-ах}, {-ам}, {-ого} y el {в} de movimiento dan la respuesta.') },
  ],
};
