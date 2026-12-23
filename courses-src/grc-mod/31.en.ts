import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Final reading: Mark 4:35-41'),
  subtitle: T('Γιατί φοβάστε; Δεν έχετε πίστη;'),
  section: T('Readings'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`The calming of the storm brings together almost everything we have seen. Read the ancient text next to the modern sentences, which were written for this lesson.

## The invitation

{διέλθωμεν εἰς τὸ πέραν} "let us go across to the other side" is an invitation with "we". Today: {Ας περάσουμε απέναντι}.

## The storm

The ancient text narrates in the present, {γίνεται λαῖλαψ μεγάλη ἀνέμου} "a great storm of wind arises". Today it would be in the past: {Έγινε μια μεγάλη καταιγίδα}. Jesus was sleeping: {κοιμόταν}, imperfect of {κοιμάμαι}, the background scene.

## The command

{σιώπα, πεφίμωσο} "be silent, be still" are two commands to one hearer: the sea. In today's Greek: {Σώπα, ησύχασε!}. The result comes in the aorist: {ἐκόπασεν ὁ ἄνεμος} "the wind ceased", today {Ο άνεμος σταμάτησε}.

## The questions

{τί δειλοί ἐστε οὕτως;} "why are you so fearful?". Here {τί} is "why"; today one says {γιατί}: {Γιατί φοβάστε;}

## Who is this

{τίς ἄρα οὗτός ἐστιν} "who then is this?": {τίς} is {ποιος}, and {οὗτος} is {αυτός}. {Ποιος είναι λοιπόν αυτός;}`),
  vocab: [
    V('άνεμος', 'άνεμος', 'wind'),
    V('κύμα', 'κύμα', 'wave'),
    V('καταιγίδα', 'καταιγίδα', 'storm'),
    V('πλοίο', 'πλοίο', 'boat, ship'),
    V('απέναντι', 'απέναντι', 'across, opposite'),
    V('περνάω', 'περνάω', 'to pass, to cross'),
    V('σταματάω', 'σταματάω', 'to stop'),
    V('γαλήνη', 'γαλήνη', 'calm'),
    V('ησυχάζω', 'ησυχάζω', 'to calm down'),
    V('υπακούω', 'υπακούω', 'to obey'),
    V('ξυπνάω', 'ξυπνάω', 'to wake up'),
  ],
  rules: [
    { n: '1', text: T('Background scene: imperfect, {κοιμόταν}. Event: aorist, {σταμάτησε}.') },
    { n: '2', text: T('Invitation with "we": {ας} + verb in the "we" form, usually {-ουμε}.') },
    { n: '3', text: T('Ancient {τίς} "who" is now {ποιος}; ancient {τί} "why" is now {γιατί}.') },
  ],
  notes: [
    { label: T('The imperfect of verbs in -μαι'), text: T('The endings are {-όμουν}, {-όσουν}, {-όταν}, {-όμασταν}, {-όσασταν}, {-ονταν} (in verbs like {φοβάμαι}, {-όνταν}): {κοιμόμουν} "I was sleeping", {φοβόταν} "he was afraid", {έρχονταν} "they were coming".') },
  ],
  examples: [
    { text: 'ἐγένετο γαλήνη μεγάλη', translit: 'eyéneto ghalíni megháli', gloss: T('Ancient Greek: There was a great calm.') },
    { text: 'Ο άνεμος σταμάτησε και έγινε μεγάλη γαλήνη.', translit: 'o ánemos stamátise ke éyine megháli ghalíni', gloss: T('Today\'s Greek: The wind stopped, and there was a great calm.') },
    { text: 'πῶς οὐκ ἔχετε πίστιν', translit: 'pos uk ékhete pístin', gloss: T('Ancient Greek: How is it that you have no faith?') },
    { text: 'Και ο άνεμος και η θάλασσα τον υπακούουν.', translit: 'ke o ánemos ke i thálasa ton ipakúun', gloss: T('Today\'s Greek: Both the wind and the sea obey him.') },
  ],
  tables: [
    { caption: T('Mark 4 and today\'s Greek'), head: [T('Ancient'), T('Today'), T('Meaning')], rows: [['ἄνεμος', 'άνεμος', T('wind')], ['τὰ κύματα', 'τα κύματα', T('the waves')], ['τῇ θαλάσσῃ', 'στη θάλασσα', T('to the sea')], ['εἶπεν', 'είπε', T('he said')], ['τίς', 'ποιος', T('who')], ['πίστιν', 'πίστη', T('faith')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Whom does {σιώπα} address?'), options: [T('the disciples'), T('the sea'), T('the crowd')], answer: 1, explanation: T('The text says {εἶπεν τῇ θαλάσσῃ} "he said to the sea", and the command is singular.') },
  exercises: [
    { kind: 'fill', prompt: T('Ask for the reason in today\'s Greek: "___ φοβάστε;" ("why are you afraid?").'), answer: 'γιατί', hint: T('It also serves for "because".'), explanation: T('Ancient {τί} "why" gave way to {γιατί}.') },
    { kind: 'choose', prompt: T('Why {κοιμόταν} and not {κοιμήθηκε}?'), options: [T('because the action is future'), T('because the action was going on'), T('because it is a command')], answer: 1, explanation: T('The imperfect paints the scene: he was sleeping while the wind blew.') },
    { kind: 'match', prompt: T('Match the ancient with the modern.'), pairs: [{ a: 'τίς', b: 'ποιος' }, { a: 'οὗτος', b: 'αυτός' }, { a: 'εἶπεν', b: 'είπε' }, { a: 'τῇ θαλάσσῃ', b: 'στη θάλασσα' }], answer: [0, 1, 2, 3], explanation: T('The dative {τῇ θαλάσσῃ} is made today with {σε} and the accusative.') },
  ],
};
