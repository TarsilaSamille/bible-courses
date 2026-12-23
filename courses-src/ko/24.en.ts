import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Bibles in Korean'),
  subtitle: T('개역한글, 개역개정, 새번역'),
  section: T('Readings'),
  bibleRef: ['JHN.11.25', 'JHN.1.5'],
  body: C(`A Korean reader finds several translations, and each one speaks in its own tone.

## From the beginning to 1961

The first complete New Testament in Korean came out in 1887, made by John Ross with Korean co-workers. The whole Bible came out in 1911. After revisions came the {개역한글} (gaeyeokhangeul) of 1961, the KRV.

## The more recent ones

The {개역개정} (gaeyeokgaejeong), from 1998, updates words of the KRV and keeps the solemn tone; it is widely used in Protestant churches. The {새번역} (saebeonyeok) uses language closer to today's. The {공동번역} (gongdongbeonyeok), from 1977, was prepared by Catholics and Protestants together.

## The name of God

Protestants say {하나님} (hananim); Catholics say {하느님} (haneunim). Both forms are usually linked to {하늘} (haneul) "heaven", with the respectful {님} (nim). Many Protestants also hear {하나} (hana) "one" in the first.

## Old words of the KRV

{가라사대} (garasadae) introduces the speech of Jesus or God; today one would say {말씀하셨다} (malsseumhasyeotda) "said". {가로되} (garodoe) does the same, usually for other people.`),
  vocab: [
    V('번역', '번역', 'translation'),
    V('구약', '구약', 'Old Testament'),
    V('신약', '신약', 'New Testament'),
    V('장', '장', 'chapter'),
    V('절', '절', 'verse'),
    V('하느님', '하느님', 'God (Catholic use)'),
    V('말씀하시다', '말씀하시다', 'to say (respectful)'),
    V('어둠', '어둠', 'darkness'),
    V('부활', '부활', 'resurrection'),
    V('복음', '복음', 'gospel'),
  ],
  rules: [
    { n: '1', text: T('{개역한글} is from 1961; {개역개정} is from 1998 and keeps the solemn tone.') },
    { n: '2', text: T('{하나님} is the Protestant use; {하느님}, the Catholic one.') },
    { n: '3', text: T('{가라사대} and {가로되} announce that someone speaks.') },
  ],
  notes: [
    { label: T('How a verse is cited'), text: T('Chapter is {장} (jang) and verse is {절} (jeol), with numbers from the Chinese set: John 3:16 is read {요한복음 삼 장 십육 절} (yohanbogeum sam jang simnyuk jeol). For Psalms, {편} (pyeon) is used instead of {장} (jang): {시편 이십삼 편} (sipyeon isipsam pyeon).') },
  ],
  examples: [
    { text: '예수께서 가라사대 나는 부활이요 생명이니', translit: 'yesukkeseo garasadae naneun buhwariyo saengmyeongini', gloss: T('Jesus said: I am the resurrection and the life.') },
    { text: '빛이 어두움에 비취되', translit: 'bichi eoduume bichwidoe', gloss: T('The light shines in the darkness.') },
    { text: '예수님께서 말씀하셨어요.', translit: 'yesunimkkeseo malsseumhasyeosseoyo.', gloss: T('Jesus said.') },
  ],
  tables: [
    { caption: T('Words of the KRV and of today'), head: ['KRV', T('Today'), T('Meaning')], rows: [['가라사대 (garasadae)', '말씀하셨다 (malsseumhasyeotda)', T('said')], ['저희 (jeohui)', '그들 (geudeul)', T('they')], ['어두움 (eoduum)', '어둠 (eodum)', T('darkness')], ['독생자 (doksaengja)', '외아들 (oeadeul)', T('only son')], ['사랑하라 (saranghara)', '사랑하세요 (saranghaseyo)', T('love')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which translation was prepared by Catholics and Protestants together?'), options: [T('공동번역'), T('개역한글'), T('개역개정')], answer: 0, explanation: T('{공동} (gongdong) means "joint": it is the joint translation of 1977.') },
  exercises: [
    { kind: 'fill', prompt: T('Write in Hangul the word that Korean Catholics use for "God": ___'), answer: '하느님', hint: T('Compare {하늘} (haneul) "heaven".'), explanation: T('Catholics say {하느님} (haneunim), and Protestants say {하나님} (hananim).') },
    { kind: 'choose', prompt: T('In the KRV, what is {가라사대} (garasadae) for?'), options: [T('to introduce speech'), T('to ask a question'), T('to negate an action')], answer: 0, explanation: T('It comes right before the words of Jesus or God.') },
    { kind: 'match', prompt: T('Match the KRV word with today\'s word.'), pairs: [{ a: '저희', b: '그들' }, { a: '어두움', b: '어둠' }, { a: '독생자', b: '외아들' }, { a: '가라사대', b: '말씀하셨다' }], answer: [0, 1, 2, 3], explanation: T('The meaning is the same; the form on the right is the one used today.') },
  ],
};
