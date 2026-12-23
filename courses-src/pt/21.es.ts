import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Los números'),
  subtitle: T('dois, duas, doze, duzentos, primeiro'),
  section: T('El artículo y el número'),
  bibleRef: ['LUK.15.4', 'JHN.21.11', 'MRK.6.44', 'GEN.1.5'],
  body: C(`Los números que cuentan son cardinales; los que ordenan son ordinales.

## Los que tienen femenino

{um}, {uma} «uno, una»; {dois}, {duas} «dos»; y las centenas de doscientos a novecientos: {duzentos}, {duzentas}. {dois filhos} «dos hijos», {duas ovelhas} «dos ovejas»: en español «dos» no cambia. De {três} a {cem} y en {mil} hay una sola forma, salvo cuando acaba en {um} o {dois}: {vinte e duas casas} «veintidós casas».

## cem y cento

{cem} es el número redondo: {cem ovelhas} «cien ovejas». Con algo más, {cento e}: {cento e um} «ciento uno».

## La e que enlaza

Se pone {e} «y» entre centena, decena y unidad: {cento e cinquenta e três} «ciento cincuenta y tres». El portugués repite la {e}.

## mil y milhão

{mil} no cambia: {cinco mil homens} «cinco mil hombres». {milhão} «millón» es nombre, tiene plural y pide {de}: {dois milhões de pessoas} «dos millones de personas».

## Los ordinales

{primeiro}, {segundo}, {terceiro}, {quarto}, {quinto}, {sexto}, {sétimo}, {oitavo}, {nono}, {décimo}: de «primero» a «décimo». Concuerdan con el nombre: {terceira vez} «tercera vez». Suelen ir antes; en Génesis van después, {o dia primeiro} «el día primero».

## Grupos

{uma dúzia} son doce. {ambos} es «los dos»: {ambos vieram} «ambos vinieron».`),
  vocab: [
    V('dois', 'dois', 'dos'),
    V('cinco', 'cinco', 'cinco'),
    V('doze', 'doze', 'doce'),
    V('cem', 'cem', 'cien'),
    V('mil', 'mil', 'mil'),
    V('milhão', 'milhão', 'millón'),
    V('primeiro', 'primeiro', 'primero'),
    V('terceira', 'terceiro', 'tercera'),
    V('dúzia', 'dúzia', 'docena'),
    V('ambos', 'ambos', 'ambos'),
    V('vez', 'vez', 'vez'),
  ],
  rules: [
    { n: '1', text: T('{dois}, {duas} y {duzentos}, {duzentas} concuerdan con el nombre.') },
    { n: '2', text: T('{e} entre centena, decena y unidad.') },
    { n: '3', text: T('{milhão} pide {de} ante el nombre; {mil} no.') },
  ],
  notes: [
    { label: T('Dezesseis y bilhão'), text: T('En Brasil se escribe {dezesseis} «16», {dezessete} «17», {dezenove} «19»; en Portugal, {dezasseis}, {dezassete}, {dezanove}. {bilhão} en Brasil son mil millones, no un «billón» español.') },
  ],
  examples: [
    { text: 'tendo cem ovelhas e perdendo uma delas', gloss: T('Teniendo cien ovejas y perdiendo una de ellas.') },
    { text: 'cento e cinquenta e três grandes peixes', gloss: T('Ciento cincuenta y tres peces grandes.') },
    { text: 'eram quase cinco mil homens', gloss: T('Eran casi cinco mil hombres.') },
    { text: 'E foi a tarde e a manhã: o dia primeiro.', gloss: T('Y fue la tarde y la mañana: el día primero.') },
  ],
  tables: [
    { caption: T('Números útiles'), head: [T('Número'), 'Cardinal', 'Ordinal'], rows: [['1', 'um, uma', 'primeiro'], ['2', 'dois, duas', 'segundo'], ['3', 'três', 'terceiro'], ['7', 'sete', 'sétimo'], ['10', 'dez', 'décimo'], ['12', 'doze', 'décimo segundo'], ['40', 'quarenta', 'quadragésimo'], ['100', 'cem', 'centésimo']] },
  ],
  exercise: { kind: 'choose', prompt: T('«200 ovejas» se lee:'), options: [T('duzentas ovelhas'), T('duzentos ovelhas'), T('dois cem ovelhas')], answer: 0, explanation: T('Las centenas concuerdan con el nombre, y {ovelhas} es femenino.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el número 2: «___ mulheres vieram».'), answer: 'duas', hint: T('{mulheres} es femenino.'), explanation: T('El número 2 tiene femenino en portugués: {dois homens}, {duas mulheres}.') },
    { kind: 'choose', prompt: T('¿Cuál es correcto?'), options: [T('três milhões de homens'), T('três milhões homens'), T('três milhão de homens')], answer: 0, explanation: T('{milhão} es nombre: va al plural y pide {de}.') },
    { kind: 'match', prompt: T('Une el cardinal con el ordinal.'), pairs: [{ a: 'três', b: 'terceiro' }, { a: 'cinco', b: 'quinto' }, { a: 'sete', b: 'sétimo' }, { a: 'nove', b: 'nono' }], answer: [0, 1, 2, 3], explanation: T('Los ordinales hasta diez son palabras propias y se memorizan.') },
  ],
};
