import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Verbos em par: abrir e abrir-se'),
  subtitle: T('出す (dasu), 出る (deru)'),
  section: T('O verbo'),
  bibleRef: ['LUK.15.24', 'JHN.11.43', 'MAT.8.25'],
  body: C(`Muitos verbos japoneses vêm em pares parecidos. Um precisa de objeto, isto é, de algo que recebe a ação. O outro conta o que acontece sozinho.

## Com objeto

Alguém faz algo a uma coisa, marcada com {を} (o): {戸を開ける} (to o akeru) «abrir a porta».

## Sem objeto

A própria coisa é o centro e leva {が} (ga): {戸が開く} (to ga aku) «a porta se abre». Em português muitas vezes usamos o mesmo verbo com «se»; no japonês o verbo é outro.

## Outros pares

{出す} (dasu) «pôr para fora» e {出る} (deru) «sair». {入れる} (ireru) «pôr dentro» e {入る} (hairu) «entrar». {始める} (hajimeru) «começar algo» e {始まる} (hajimaru) «ter início». {起こす} (okosu) «acordar alguém» e {起きる} (okiru) «levantar-se».

## Uma pista

Se o verbo termina em {す} (su), quase sempre pede objeto.

## {を} (o) com caminho

Com verbos de movimento, {を} marca o lugar por onde se passa ou de onde se sai: {道を歩く} (michi o aruku) «andar pelo caminho». Aí não há coisa que receba a ação.`),
  vocab: [
    V('戸', '戸', 'to, porta'),
    V('開ける', '開ける', 'akeru, abrir algo'),
    V('開く', '開く', 'aku, abrir-se'),
    V('出す', '出す', 'dasu, pôr para fora'),
    V('出る', '出る', 'deru, sair'),
    V('始める', '始める', 'hajimeru, começar algo'),
    V('始まる', '始まる', 'hajimaru, ter início'),
    V('起こす', '起こす', 'okosu, acordar alguém'),
    V('起きる', '起きる', 'okiru, levantar-se, acordar'),
    V('歩く', '歩く', 'aruku, andar'),
  ],
  rules: [
    { n: '1', text: T('Com objeto: coisa + {を} (o) + verbo.') },
    { n: '2', text: T('Sem objeto: coisa + {が} (ga) + o outro verbo do par.') },
    { n: '3', text: T('Verbo em {す} (su): quase sempre com objeto.') },
  ],
  notes: [
    { label: T('Três jeitos de «ver»'), text: T('{見る} (miru) é «ver, olhar» e leva {を} (o). {見える} (mieru) é «estar visível, conseguir ver»: {山が見える} (yama ga mieru) «vê-se o monte». {見せる} (miseru) é «mostrar».') },
  ],
  examples: [
    { text: '祝宴がはじまった', translit: 'Shukuen ga hajimatta.', gloss: T('O banquete começou.') },
    { text: 'ラザロよ、出てきなさい', translit: 'Razaro yo, dete kinasai.', gloss: T('Lázaro, vem para fora!') },
    { text: 'イエスを起し', translit: 'Iesu o okoshi.', gloss: T('Acordaram Jesus.') },
    { text: '戸を開ける。戸が開く。', translit: 'To o akeru. To ga aku.', gloss: T('Alguém abre a porta. A porta se abre.') },
  ],
  tables: [
    { caption: T('Pares de verbos'), head: [T('Com を (o)'), T('Sentido'), T('Com が (ga)'), T('Sentido')], rows: [['開ける (akeru)', T('abrir algo'), '開く (aku)', T('abrir-se')], ['出す (dasu)', T('pôr para fora'), '出る (deru)', T('sair')], ['入れる (ireru)', T('pôr dentro'), '入る (hairu)', T('entrar')], ['始める (hajimeru)', T('começar algo'), '始まる (hajimaru)', T('ter início')], ['起こす (okosu)', T('acordar alguém'), '起きる (okiru)', T('levantar-se')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «a criança sai»?'), options: [T('子供を出す (kodomo o dasu)'), T('子供が出す (kodomo ga dasu)'), T('子供が出る (kodomo ga deru)')], answer: 2, explanation: T('A criança faz o movimento e nada recebe a ação: {出る} (deru) com {が} (ga).') },
  exercises: [
    { kind: 'fill', prompt: T('«Tirar a água para fora»: {水} (mizu) ___ {出す} (dasu). Uma letra de hiragana.'), answer: 'を', hint: T('O verbo termina em {す} (su).'), explanation: T('{出す} (dasu) pede objeto, e o objeto leva {を} (o).') },
    { kind: 'choose', prompt: T('Como se diz «o banquete começou»? {祝宴} (shukuen) é «banquete».'), options: [T('祝宴が始めた (shukuen ga hajimeta)'), T('祝宴を始まった (shukuen o hajimatta)'), T('祝宴が始まった (shukuen ga hajimatta)')], answer: 2, explanation: T('O banquete tem início por si: {始まる} (hajimaru) com {が} (ga).') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: '開ける (akeru)', b: T('abrir algo') }, { a: '開く (aku)', b: T('abrir-se') }, { a: '入れる (ireru)', b: T('pôr dentro') }, { a: '入る (hairu)', b: T('entrar') }], answer: [0, 1, 2, 3], explanation: T('Em cada par, o primeiro pede objeto com {を} (o).') },
  ],
};
