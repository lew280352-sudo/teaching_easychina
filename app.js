'use strict';

const wordGroups = [
  ['all', 'ทั้งหมด'], ['people', 'ตัวฉัน'], ['intro', 'แนะนำตัว'],
  ['family', 'ครอบครัว'], ['likes', 'สิ่งที่ชอบ'], ['numbers', 'ตัวเลข'], ['colors', 'สี'],
  ['nature', 'ธรรมชาติ (1)'],
];

const words = [
  { hanzi: '你好', pinyin: 'nǐ hǎo', thai: 'สวัสดี', icon: '👋', color: 'peach', audio: ['hello'], group: 'people' },
  { hanzi: '我', pinyin: 'wǒ', thai: 'ฉัน', icon: '🙋', color: 'lilac', audio: ['me'], group: 'people' },
  { hanzi: '你', pinyin: 'nǐ', thai: 'เธอ / คุณ', icon: '🫵', color: 'mint', audio: ['you'], group: 'people' },
  { hanzi: '喜欢', pinyin: 'xǐhuan', thai: 'ชอบ', icon: '💖', color: 'peach', audio: ['like'], group: 'likes' },
  { hanzi: '家', pinyin: 'jiā', thai: 'บ้าน', icon: '🏠', color: 'sun', audio: ['home'], group: 'family' },
  { hanzi: '人', pinyin: 'rén', thai: 'คน', icon: '🧍', color: 'mint', audio: ['person'], group: 'intro' },
  { hanzi: '朋友', pinyin: 'péngyou', thai: 'เพื่อน', icon: '🤝', color: 'lilac', audio: ['friend'], group: 'people' },
  { hanzi: '谢谢', pinyin: 'xièxie', thai: 'ขอบคุณ', icon: '🙏', color: 'sun', audio: ['thanks'], group: 'people' },
  { hanzi: '颜色', pinyin: 'yánsè', thai: 'สี', icon: '🎨', color: 'sun', audio: ['color'], group: 'colors' },
  { hanzi: '红色', pinyin: 'hóngsè', thai: 'สีแดง', swatch: '#e8494f', color: 'peach', audio: ['red-part', 'color-part'], group: 'colors' },
  { hanzi: '蓝色', pinyin: 'lánsè', thai: 'สีน้ำเงิน', swatch: '#4186e4', color: 'lilac', audio: ['blue-part', 'color-part'], group: 'colors' },
  { hanzi: '黄色', pinyin: 'huángsè', thai: 'สีเหลือง', swatch: '#f7ce43', color: 'sun', audio: ['yellow'], group: 'colors' },
  { hanzi: '绿色', pinyin: 'lǜsè', thai: 'สีเขียว', swatch: '#36a65b', color: 'mint', audio: ['green-part', 'color-part'], group: 'colors' },
];

const groupColors = { intro: 'lilac', family: 'mint', likes: 'peach', numbers: 'sun' };
const recordedWords = {
  called: 'name', age: 'sui4', have: 'you3', and: 'he2', one: 'yi1', two: 'er4',
  'two-quantity': 'liang3', three: 'san1', four: 'si4', five: 'wu3', six: 'liu4',
  seven: 'qi1', eight: 'ba1', nine: 'jiu3', ten: 'shi2',
};
const introWords = [
  ['名字', 'míngzi', 'ชื่อ', '🏷️', 'intro', 'name'],
  ['叫', 'jiào', 'ชื่อ / เรียกว่า', '🗣️', 'intro', 'called'],
  ['岁', 'suì', 'ขวบ / ปี (อายุ)', '🎂', 'intro', 'age'],
  ['几岁', 'jǐ suì', 'อายุกี่ขวบ', '🎂', 'intro', 'how-old'],
  ['学校', 'xuéxiào', 'โรงเรียน', '🏫', 'intro', 'school'],
  ['幼儿园', "yòu'éryuán", 'โรงเรียนอนุบาล', '🧸', 'intro', 'kindergarten'],
  ['来自', 'láizì', 'มาจาก', '📍', 'intro', 'from'],
  ['泰国', 'Tàiguó', 'ประเทศไทย', '🇹🇭', 'intro', 'thailand'],
  ['泰国人', 'Tàiguó rén', 'คนไทย', '🇹🇭', 'intro', 'thai-person'],
  ['中国', 'Zhōngguó', 'ประเทศจีน', '🇨🇳', 'intro', 'china'],
  ['中国人', 'Zhōngguó rén', 'คนจีน', '🇨🇳', 'intro', 'chinese-person'],
  ['曼谷', 'Màngǔ', 'กรุงเทพฯ', '🏙️', 'intro', 'bangkok'],
  ['有', 'yǒu', 'มี', '🤲', 'family', 'have'],
  ['几口人', 'jǐ kǒu rén', 'มีกี่คนในครอบครัว', '👪', 'family', 'family-size'],
  ['爸爸', 'bàba', 'พ่อ', '👨', 'family', 'dad'],
  ['妈妈', 'māma', 'แม่', '👩', 'family', 'mom'],
  ['哥哥', 'gēge', 'พี่ชาย', '👦', 'family', 'older-brother'],
  ['姐姐', 'jiějie', 'พี่สาว', '👧', 'family', 'older-sister'],
  ['弟弟', 'dìdi', 'น้องชาย', '👦', 'family', 'younger-brother'],
  ['妹妹', 'mèimei', 'น้องสาว', '👧', 'family', 'younger-sister'],
  ['和', 'hé', 'และ', '🤝', 'family', 'and'],
  ['不喜欢', 'bù xǐhuan', 'ไม่ชอบ', '🙅', 'likes', 'dislike'],
  ['什么', 'shénme', 'อะไร', '❔', 'likes', 'what'],
  ['画画', 'huàhuà', 'วาดรูป', '🎨', 'likes', 'draw'],
  ['唱歌', 'chànggē', 'ร้องเพลง', '🎤', 'likes', 'sing'],
  ['苹果', 'píngguǒ', 'แอปเปิล', '🍎', 'likes', 'apple'],
  ['辣的东西', 'là de dōngxi', 'ของเผ็ด', '🌶️', 'likes', 'spicy-food'],
  ['一', 'yī', 'หนึ่ง', '1️⃣', 'numbers', 'one'],
  ['二', 'èr', 'สอง', '2️⃣', 'numbers', 'two'],
  ['两', 'liǎng', 'สอง (หน้าคำบอกหน่วย)', '✌️', 'numbers', 'two-quantity'],
  ['三', 'sān', 'สาม', '3️⃣', 'numbers', 'three'],
  ['四', 'sì', 'สี่', '4️⃣', 'numbers', 'four'],
  ['五', 'wǔ', 'ห้า', '5️⃣', 'numbers', 'five'],
  ['六', 'liù', 'หก', '6️⃣', 'numbers', 'six'],
  ['七', 'qī', 'เจ็ด', '7️⃣', 'numbers', 'seven'],
  ['八', 'bā', 'แปด', '8️⃣', 'numbers', 'eight'],
  ['九', 'jiǔ', 'เก้า', '9️⃣', 'numbers', 'nine'],
  ['十', 'shí', 'สิบ', '🔟', 'numbers', 'ten'],
].map(([hanzi, pinyin, thai, icon, group, slug]) => ({
  hanzi, pinyin, thai, icon, group, color: groupColors[group], audio: [recordedWords[slug] ?? `word-${slug}.wav`],
}));
words.push(...introWords);

words.push(
  { hanzi: '日', pinyin: 'rì', thai: 'ดวงอาทิตย์', icon: '☀️', color: 'sun', audio: ['ri4'], group: 'nature' },
  { hanzi: '月', pinyin: 'yuè', thai: 'ดวงจันทร์', icon: '🌙', color: 'lilac', audio: ['yue4'], group: 'nature' },
  { hanzi: '天', pinyin: 'tiān', thai: 'ท้องฟ้า', icon: '⛅', color: 'mint', audio: ['tian1'], group: 'nature' },
  { hanzi: '雨', pinyin: 'yǔ', thai: 'ฝน', icon: '🌧️', color: 'lilac', audio: ['yu3'], group: 'nature' },
  { hanzi: '水', pinyin: 'shuǐ', thai: 'น้ำ', icon: '💧', color: 'mint', audio: ['shui3'], group: 'nature' },
  { hanzi: '火', pinyin: 'huǒ', thai: 'ไฟ', icon: '🔥', color: 'peach', audio: ['huo3'], group: 'nature' },
);

const phrases = [
  ['ชื่อ', '你好，我叫___。', '你好，我叫小明。', 'Nǐ hǎo, wǒ jiào Xiǎomíng.', 'สวัสดี ฉันชื่อเสี่ยวหมิง', '👋', 'peach', 'name'],
  ['อายุ', '我___岁。', '我五岁。', 'Wǒ wǔ suì.', 'ฉันอายุห้าขวบ', '🎂', 'sun', 'age'],
  ['โรงเรียน', '我来自___。', '我来自阳光幼儿园。', "Wǒ láizì Yángguāng Yòu'éryuán.", 'ฉันมาจากโรงเรียนอนุบาลแสงแดด', '🏫', 'lilac', 'school'],
  ['สิ่งที่ชอบ', '我喜欢___。', '我喜欢画画。', 'Wǒ xǐhuan huàhuà.', 'ฉันชอบวาดรูป', '🎨', 'peach', 'like'],
  ['สิ่งที่ไม่ชอบ', '我不喜欢___。', '我不喜欢辣的东西。', 'Wǒ bù xǐhuan là de dōngxi.', 'ฉันไม่ชอบของเผ็ด', '🌶️', 'sun', 'dislike'],
  ['ที่บ้านมีกี่คน', '我家有___口人。', '我家有四口人。', 'Wǒ jiā yǒu sì kǒu rén.', 'ครอบครัวฉันมีสี่คน', '🏠', 'mint', 'family-size'],
  ['ที่บ้านมีใครบ้าง', '我家有___。', '我家有爸爸、妈妈、妹妹和我。', 'Wǒ jiā yǒu bàba, māma, mèimei hé wǒ.', 'ที่บ้านมีพ่อ แม่ น้องสาว และฉัน', '👪', 'mint', 'family-members'],
  ['เป็นคนประเทศอะไร', '我是___人。', '我是泰国人。', 'Wǒ shì Tàiguó rén.', 'ฉันเป็นคนไทย', '🇹🇭', 'lilac', 'nationality'],
  ['มาจากที่ไหน', '我来自___。', '我来自曼谷。', 'Wǒ láizì Màngǔ.', 'ฉันมาจากกรุงเทพฯ', '📍', 'peach', 'hometown'],
].map(([label, template, hanzi, pinyin, thai, icon, color, slug]) => ({
  label, template, hanzi, pinyin, thai, icon, color, audio: [`intro-${slug}.wav`],
}));

const initials = [
  ['b', 'bō', 'bo1', 'โป'], ['p', 'pō', 'po1', 'โพ'], ['m', 'mō', 'mo1', 'โม'], ['f', 'fó', 'fo2', 'โฟ'],
  ['d', 'dē', 'de1', 'เตอ'], ['t', 'tē', 'te1', 'เทอ'], ['n', 'nē', 'ne1', 'เนอ'], ['l', 'lē', 'le1', 'เลอ'],
  ['g', 'gē', 'ge1', 'เกอ'], ['k', 'kē', 'ke1', 'เคอ'], ['h', 'hē', 'he1', 'เฮอ'],
  ['j', 'jī', 'ji1', 'จี'], ['q', 'qī', 'qi1', 'ชี'], ['x', 'xī', 'xi1', 'ซี'],
  ['zh', 'zhī', 'zhi1', 'จรือ'], ['ch', 'chī', 'chi1', 'ชรือ'], ['sh', 'shī', 'shi1', 'ซรือ'], ['r', 'rī', 'ri1', 'รือ'],
  ['z', 'zī', 'zi1', 'จือ'], ['c', 'cī', 'ci1', 'ชือ'], ['s', 'sī', 'si1', 'ซือ'], ['y', 'yī', 'yi1', 'อี'], ['w', 'wū', 'wu1', 'อู'],
].map(([label, pinyin, clip, thai]) => ({ label, pinyin, clip, thai }));

const phonics = {
  initials: {
    title: 'เสียงพยัญชนะ', description: 'แตะฟังเสียงอ่านพินอินทั้ง 23 ตัว แล้วลองพูดตาม', question: 'เสียงนี้ตรงกับพินอินตัวไหน?',
    color: 'lilac', cards: initials,
  },
  tones: {
    title: 'เสียงวรรณยุกต์', description: 'แตะที่เครื่องหมายเพื่อฟัง ma ทั้ง 4 เสียง', question: 'เสียงที่ได้ยินใช้เครื่องหมายไหน?',
    color: 'mint',
    cards: [
      ['1', 'mā', 'ma1', 'ˉ'], ['2', 'má', 'ma2', 'ˊ'],
      ['3', 'mǎ', 'ma3', 'ˇ'], ['4', 'mà', 'ma4', 'ˋ'],
    ].map(([label, pinyin, clip, mark]) => ({ label, pinyin, clip, mark })),
  },
};

const vocabularyGameModes = new Map([
  ['words', 'สุ่มจากการ์ดคำศัพท์'], ['all', 'สุ่มทั้งหมด'], ...wordGroups.slice(1),
]);
const gameRoundLimit = 20;
const wordGroupIcons = { people: '🙋', intro: '👋', family: '🏠', likes: '💛', numbers: '🔢', colors: '🎨', nature: '🌿' };
const home = document.querySelector('#home');
const activity = document.querySelector('#activity');
const soundStatus = document.querySelector('#sound-status');
const audioPlayer = new Audio();
const navigation = [...document.querySelectorAll('.main-nav a')];
const routes = new Set([
  'home', 'words', 'nature', 'initials', 'tones', 'introduce', 'listen', 'initials-game', 'tones-game',
  ...Array.from(vocabularyGameModes.keys(), mode => `listen/${mode}`),
]);
let playingButton;
let audioRequest = 0;
let route;
let wordGroup = 'all';
let game;

function stopSound() {
  audioRequest += 1;
  audioPlayer.onended = null;
  audioPlayer.pause();
  playingButton?.classList.remove('is-playing');
  playingButton = undefined;
}

function playSound(clips, button, onFinished) {
  stopSound();
  const request = audioRequest;
  playingButton = button;
  button.classList.add('is-playing');
  soundStatus.hidden = true;

  function playClip(index) {
    const clip = clips[index];
    const name = clip.includes('.') ? clip : `${clip}.mp3`;
    audioPlayer.src = globalThis.embeddedAudio?.[name] ?? `audio/${name}`;
    audioPlayer.onended = () => {
      if (request !== audioRequest) return;
      if (index + 1 < clips.length) {
        playClip(index + 1);
        return;
      }
      stopSound();
      onFinished?.();
    };
    audioPlayer.play().catch(() => {
      if (request !== audioRequest) return;
      stopSound();
      soundStatus.textContent = 'เปิดเสียงไม่ได้ ลองแตะปุ่มฟังอีกครั้งนะ';
      soundStatus.hidden = false;
    });
  }

  playClip(0);
}

function header(title, description, action = '', cssClass = '') {
  return `<div class="activity-header ${cssClass}"><div>
    <a class="back" href="#home" data-go="home">⌂ หน้าหลัก</a>
    <h1 id="activity-title" tabindex="-1">${title}</h1><p>${description}</p>
    </div>${action}</div>`;
}

function flashSound() {
  return '<span class="flash-sound" aria-hidden="true">🔊</span>';
}

function renderWords() {
  activity.innerHTML = `${header('การ์ดคำศัพท์', 'แตะการ์ดเพื่อฟัง แล้วลองพูดตาม')}
    <div class="filters" role="group" aria-label="หมวดคำศัพท์">
      ${wordGroups.map(([key, name]) =>
        `<button class="filter" type="button" data-filter="${key}" aria-pressed="${wordGroup === key}">${name}</button>`).join('')}
    </div><div class="card-grid" id="word-grid"></div>`;
  renderWordCards();
}

function renderNature() {
  const allWordsLink = '<a class="button plain" href="#words" data-go="words" data-word-group="all">ดูคำศัพท์ทั้งหมด</a>';
  activity.innerHTML = `${header('บทที่ 7 ธรรมชาติ (1)', 'แตะการ์ดเพื่อฟัง แล้วลองพูดตาม', allWordsLink)}
    <div class="card-grid" id="word-grid"></div>`;
  renderWordCards('nature');
}

function wordVisual(word) {
  return word.swatch
    ? `<span class="swatch" style="background:${word.swatch}" aria-hidden="true"></span>`
    : `<span class="flash-visual" aria-hidden="true">${word.icon}</span>`;
}

function renderWordCards(group = wordGroup) {
  document.querySelector('#word-grid').innerHTML = words.map((word, index) => {
    if (group !== 'all' && word.group !== group) return '';
    return `<button type="button" class="flashcard ${word.color}" data-word="${index}">
      ${flashSound()}${wordVisual(word)}<span class="hanzi" lang="zh-CN">${word.hanzi}</span>
      <span class="pinyin" lang="zh-Latn">${word.pinyin}</span><span class="meaning">${word.thai}</span></button>`;
  }).join('');
}

function renderPhonics(mode) {
  const lesson = phonics[mode];
  const start = `<a class="button primary" href="#${mode}-game" data-go="${mode}-game"><span aria-hidden="true">▶</span> เล่นเกม${lesson.title}</a>`;
  activity.innerHTML = `${header(lesson.title, lesson.description, start)}<div class="card-grid">
    ${lesson.cards.map((card, index) => `<button type="button" class="flashcard phonics-card ${lesson.color}" data-phonics="${index}" ${card.mark ? `aria-label="ฟังวรรณยุกต์เสียงที่ ${card.label} ${card.pinyin}"` : ''}>
      ${flashSound()}<span class="${card.mark ? 'tone-mark' : 'letter'}">${card.mark ?? card.label}</span>
      <span class="pinyin" lang="zh-Latn">${card.pinyin}</span>
      ${card.thai ? `<span class="meaning">${card.thai}</span>` : ''}</button>`).join('')}
    </div>${mode === 'initials' ? '<p class="phonics-note">คำอ่านไทยใช้ช่วยจำ ลองฟังเสียงจีนในแต่ละการ์ดด้วยนะ</p>' : ''}`;
}

function renderPhrases() {
  const wordsLink = '<a class="button plain" href="#words" data-go="words" data-word-group="intro">คำศัพท์แนะนำตัว</a>';
  activity.innerHTML = `${header('แนะนำตัว', 'ฟังตัวอย่าง แล้วลองพูดโดยเติมข้อมูลของตัวเองในช่องว่าง', wordsLink)}
    <div class="phrase-list">${phrases.map((phrase, index) => `<article class="phrase-card ${phrase.color}">
      <h2 class="phrase-heading"><span class="phrase-icon" aria-hidden="true">${phrase.icon}</span>${phrase.label}</h2>
      <p class="hanzi phrase-template" lang="zh-CN">${phrase.template.replace('___', '<span class="phrase-blank">___</span>')}</p>
      <button type="button" class="phrase" data-phrase="${index}">
        <span class="phrase-text"><span class="hanzi" lang="zh-CN">${phrase.hanzi}</span><span class="pinyin" lang="zh-Latn">${phrase.pinyin}</span>
        <span class="meaning">${phrase.thai}</span></span><span class="phrase-play"><span aria-hidden="true">🔊</span> ฟังตัวอย่าง</span>
      </button></article>`).join('')}</div>`;
}

function topicLink(route, title, icon, total) {
  return `<a class="topic-link" href="#${route}" data-go="${route}">
    <span class="topic-icon" aria-hidden="true">${icon}</span>
    <span class="topic-text"><strong>${title}</strong><span>${Math.min(total, gameRoundLimit)} ข้อ</span></span>
  </a>`;
}

function renderListeningMenu() {
  const vocabularyTopics = wordGroups.slice(1).map(([mode, title]) => {
    const total = words.filter(word => word.group === mode).length;
    return topicLink(`listen/${mode}`, title, wordGroupIcons[mode], total);
  }).join('');
  activity.innerHTML = `<div class="listen-menu">
    <a class="back" href="#home" data-go="home">⌂ หน้าหลัก</a>
    <h1 class="listen-title" id="activity-title" tabindex="-1">เล่นเกมฟังเสียง</h1>
    <p class="listen-intro">สุ่มโจทย์ หรือเลือกหมวดที่อยากฝึก</p>
    <div class="listen-modes">
      <a class="listen-mode" href="#listen/words" data-go="listen/words">
        <span class="mode-icon" aria-hidden="true">🍎</span>
        <span class="mode-text"><strong>${vocabularyGameModes.get('words')}</strong><span>คำศัพท์คละหมวด</span></span>
        <span class="mode-count">${gameRoundLimit} ข้อ</span>
      </a>
      <a class="listen-mode mixed-mode" href="#listen/all" data-go="listen/all">
        <span class="mode-icon" aria-hidden="true">🎲</span>
        <span class="mode-text"><strong>${vocabularyGameModes.get('all')}</strong><span>คำศัพท์ พยัญชนะ และวรรณยุกต์</span></span>
        <span class="mode-count">${gameRoundLimit} ข้อ</span>
      </a>
    </div>
    <div class="listen-topics">
      <section class="topic-panel vocabulary-topics" aria-labelledby="listen-word-topics">
        <h2 id="listen-word-topics">หมวดคำศัพท์</h2>
        <div class="topic-grid">${vocabularyTopics}</div>
      </section>
      <section class="topic-panel phonics-topics" aria-labelledby="listen-pinyin-topics">
        <h2 id="listen-pinyin-topics">พินอิน</h2>
        <div class="topic-grid">
          ${topicLink('initials-game', phonics.initials.title, '🔤', phonics.initials.cards.length)}
          ${topicLink('tones-game', phonics.tones.title, '🎵', phonics.tones.cards.length)}
        </div>
      </section>
    </div>
  </div>`;
}

function shuffled(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

function makeRounds(cards, type, limit = gameRoundLimit) {
  return shuffled(cards).slice(0, limit).map(correct => ({
    type, correct,
    choices: type === 'tones' ? cards : shuffled([correct, ...shuffled(cards.filter(card => card !== correct)).slice(0, 3)]),
  }));
}

function startGame(mode) {
  let rounds;
  if (mode in phonics) {
    rounds = makeRounds(phonics[mode].cards, mode);
  } else if (mode === 'all') {
    const phonicsRounds = 4;
    rounds = shuffled([
      ...makeRounds(words, 'words', gameRoundLimit - 2 * phonicsRounds),
      ...makeRounds(phonics.initials.cards, 'initials', phonicsRounds),
      ...makeRounds(phonics.tones.cards, 'tones', phonicsRounds),
    ]);
  } else {
    const cards = mode === 'words' ? words : words.filter(word => word.group === mode);
    rounds = makeRounds(cards, 'words');
  }
  game = { mode, rounds, index: 0, solved: false };
  renderGame();
}

function renderGame() {
  const { mode } = game;
  const lesson = phonics[mode];
  const title = lesson ? `เกม${lesson.title}` : vocabularyGameModes.get(mode);
  const review = lesson ? `<a class="back" href="#${mode}" data-go="${mode}">ฟังตัวอย่าง</a>` : '';
  activity.innerHTML = `<div class="quiz-screen">
    <div class="quiz-navigation">
      <a class="back" href="#listen" data-go="listen"><span aria-hidden="true">‹</span> เลือกหมวด</a>${review}
    </div>
    <h1 class="listen-title" id="activity-title" tabindex="-1">${title}</h1>
    <div class="quiz" id="quiz"></div>
  </div>`;
  renderRound();
}

function renderAnswer(card, index, isWord) {
  if (isWord) {
    return `<button type="button" class="answer word-answer" data-answer="${index}" disabled>
      ${wordVisual(card)}<b class="hanzi" lang="zh-CN">${card.hanzi}</b><span class="meaning">${card.thai}</span></button>`;
  }
  return `<button type="button" class="answer" data-answer="${index}" ${card.mark ? `aria-label="วรรณยุกต์เสียงที่ ${card.label}"` : ''} disabled>
    <b class="${card.mark ? 'tone-mark' : ''}">${card.mark ?? card.label}</b></button>`;
}

function renderRound() {
  const { rounds, index, mode } = game;
  const round = rounds[index];
  const quiz = document.querySelector('#quiz');
  if (!round) {
    const otherPhonics = mode === 'initials' ? 'tones' : 'initials';
    const nextMode = mode in phonics
      ? `<a class="button plain" href="#${otherPhonics}" data-go="${otherPhonics}">${mode === 'initials' ? 'ลองวรรณยุกต์' : 'ลองพยัญชนะ'}</a>`
      : '<a class="button plain" href="#listen" data-go="listen">เปลี่ยนหมวด</a>';
    quiz.innerHTML = `<div class="result"><span class="result-icon" aria-hidden="true">🌟</span>
      <h2 id="result-title" tabindex="-1">เก่งมาก เล่นครบแล้ว!</h2><p>เก็บได้ ${rounds.length} ดาว</p>
      <button type="button" class="button primary" data-restart>เล่นอีกครั้ง</button>
      ${nextMode}</div>`;
    document.querySelector('#result-title').focus();
    return;
  }
  game.solved = false;
  const isWord = round.type === 'words';
  const question = isWord ? 'ได้ยินคำไหน?' : phonics[round.type].question;
  quiz.innerHTML = `<div class="quiz-tracker">
    <div class="quiz-meta"><span>ข้อ <strong>${index + 1}</strong> / ${rounds.length}</span><span class="score" id="score">⭐ ${index} ดาว</span></div>
    <progress class="progress" id="progress" value="${index}" max="${rounds.length}" aria-label="จำนวนข้อที่ตอบแล้ว"></progress></div>
    <div class="listen-area"><div><p class="question" id="question">${question}</p>
    <p class="listen-label" id="listen-label">แตะปุ่มลำโพงเพื่อฟัง</p></div>
    <button type="button" class="listen-button" data-listen aria-label="ฟังเสียงโจทย์"><span aria-hidden="true">🔊</span></button></div>
    <div class="answers${isWord ? ' word-answers' : ''}" role="group" aria-labelledby="question">${round.choices.map((card, index) => renderAnswer(card, index, isWord)).join('')}</div>
    <div class="quiz-footer"><p class="feedback" id="feedback" aria-live="polite">ฟังเสียงก่อนนะ</p>
    <button type="button" class="button primary" data-next hidden>${index + 1 === rounds.length ? 'ดูดาวที่ได้' : 'ข้อต่อไป'}</button></div>`;
}

function listenToRound() {
  const { correct } = game.rounds[game.index];
  const button = document.querySelector('[data-listen]');
  playSound(correct.audio ?? [correct.clip], button, () => {
    document.querySelector('#listen-label').textContent = 'ฟังอีกครั้ง';
    if (game.solved) return;
    const answers = document.querySelectorAll('.answer:not(.is-wrong)');
    const waiting = answers[0]?.disabled;
    for (const answer of answers) answer.disabled = false;
    if (waiting) document.querySelector('#feedback').textContent = 'เลือกคำตอบได้เลย';
  });
}

function chooseAnswer(button) {
  if (game.solved || button.disabled) return;
  const { correct, choices, type } = game.rounds[game.index];
  const feedback = document.querySelector('#feedback');
  if (choices[Number(button.dataset.answer)] !== correct) {
    button.classList.add('is-wrong');
    button.disabled = true;
    feedback.className = 'feedback wrong';
    feedback.textContent = 'ลองฟังอีกครั้ง หรือเลือกคำตอบใหม่นะ';
    document.querySelector('[data-listen]').focus();
    return;
  }

  game.solved = true;
  button.classList.add('is-right');
  for (const answer of document.querySelectorAll('.answer')) answer.disabled = true;
  feedback.className = 'feedback right';
  feedback.textContent = type === 'words'
    ? `ถูกแล้ว! ${correct.hanzi} (${correct.pinyin}) แปลว่า ${correct.thai}`
    : `ถูกแล้ว! ${correct.pinyin} คือ ${correct.mark ?? correct.label}`;
  document.querySelector('#score').textContent = `⭐ ${game.index + 1} ดาว`;
  document.querySelector('#progress').value = game.index + 1;
  const next = document.querySelector('[data-next]');
  next.hidden = false;
  next.focus();
}

function showRoute(target, { focus = false, play = false } = {}) {
  if (target === route) return;
  stopSound();
  soundStatus.hidden = true;
  route = target;
  home.hidden = route !== 'home';
  activity.hidden = route === 'home';
  const lesson = route === 'nature' ? 'words' : route.replace(/-game$/, '');
  for (const link of navigation) {
    if (link.dataset.go === lesson) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (route === 'words') renderWords();
  if (route === 'nature') renderNature();
  if (route === 'listen') renderListeningMenu();
  if (route === 'introduce') renderPhrases();
  if (route in phonics) renderPhonics(route);
  const gameMode = route.startsWith('listen/') ? route.slice('listen/'.length) : route.endsWith('-game') ? lesson : null;
  if (gameMode) {
    startGame(gameMode);
    if (play) listenToRound();
  }
  if (focus) {
    document.querySelector(route === 'home' ? '#main' : '#activity-title').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function readRoute() {
  const target = location.hash.slice(1);
  return routes.has(target) ? target : 'home';
}

document.addEventListener('click', event => {
  const link = event.target.closest('[data-go]');
  if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button === 0) {
    event.preventDefault();
    const target = link.dataset.go;
    if (link.dataset.wordGroup) wordGroup = link.dataset.wordGroup;
    if (target !== route) history.pushState(null, '', `#${target}`);
    showRoute(target, { focus: true, play: true });
    return;
  }

  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.filter) {
    stopSound();
    soundStatus.hidden = true;
    wordGroup = data.filter;
    for (const filter of document.querySelectorAll('.filter')) filter.setAttribute('aria-pressed', filter.dataset.filter === wordGroup);
    renderWordCards();
  } else if ('word' in data) {
    playSound(words[data.word].audio, button);
  } else if ('phrase' in data) {
    playSound(phrases[data.phrase].audio, button);
  } else if ('phonics' in data) {
    playSound([phonics[route].cards[data.phonics].clip], button);
  } else if ('listen' in data) {
    listenToRound();
  } else if ('answer' in data) {
    chooseAnswer(button);
  } else if ('next' in data && game.solved) {
    stopSound();
    game.index += 1;
    renderRound();
    const listen = document.querySelector('[data-listen]');
    if (listen) {
      listen.focus();
      listenToRound();
    }
  } else if ('restart' in data) {
    startGame(game.mode);
    document.querySelector('[data-listen]').focus();
    listenToRound();
  }
});

window.addEventListener('hashchange', () => {
  if (location.hash !== '#main') showRoute(readRoute(), { focus: true });
});
showRoute(readRoute());
