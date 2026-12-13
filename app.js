'use strict';

const wordGroups = [
  ['all', 'ทั้งหมด'], ['people', 'ตัวฉัน'], ['intro', 'แนะนำตัว'],
  ['family', 'ครอบครัว'], ['likes', 'สิ่งที่ชอบ'], ['numbers', 'ตัวเลข'], ['colors', 'สี'],
  ['lesson5', 'บทที่ 5 คน'], ['lesson6', 'บทที่ 6 อวัยวะ'], ['nature', 'บทที่ 7 ธรรมชาติ'],
];

const chapters = new Map([
  ['lesson5', 'บทที่ 5 ตัวอักษรที่มีความหมายว่าคน'],
  ['lesson6', 'บทที่ 6 อวัยวะ'],
  ['nature', 'บทที่ 7 ธรรมชาติ'],
]);

const words = [
  { hanzi: '你好', pinyin: 'nǐ hǎo', thai: 'สวัสดี', icon: '👋', color: 'peach', audio: ['hello'], group: 'people' },
  { hanzi: '我', pinyin: 'wǒ', thai: 'ฉัน', icon: '🙋', color: 'lilac', audio: ['me'], group: 'people' },
  { hanzi: '你', pinyin: 'nǐ', thai: 'เธอ / คุณ', icon: '🫵', color: 'mint', audio: ['you'], group: 'people' },
  { hanzi: '喜欢', pinyin: 'xǐhuan', thai: 'ชอบ', icon: '💖', color: 'peach', audio: ['like'], group: 'likes' },
  { hanzi: '家', pinyin: 'jiā', thai: 'บ้าน', icon: '🏠', color: 'sun', audio: ['home'], group: 'family' },
  { hanzi: '人', pinyin: 'rén', thai: 'คน', icon: '🧍', color: 'mint', audio: ['person'], group: 'intro', chapter: 'lesson5', oracle: 'ren' },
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
  { hanzi: '子', pinyin: 'zǐ', thai: 'เด็กผู้ชาย', icon: '👦', color: 'sun', audio: ['zi3'], group: 'lesson5', oracle: 'zi' },
  { hanzi: '男', pinyin: 'nán', thai: 'ผู้ชาย', icon: '👨', color: 'lilac', audio: ['nan2'], group: 'lesson5', oracle: 'nan' },
  { hanzi: '女', pinyin: 'nǚ', thai: 'ผู้หญิง', icon: '👩', color: 'peach', audio: ['nv3'], group: 'lesson5', oracle: 'nv' },
  { hanzi: '目', pinyin: 'mù', thai: 'ตา', icon: '👁️', color: 'lilac', audio: ['mu4'], group: 'lesson6' },
  { hanzi: '耳', pinyin: 'ěr', thai: 'หู', icon: '👂', color: 'sun', audio: ['er3'], group: 'lesson6' },
  { hanzi: '口', pinyin: 'kǒu', thai: 'ปาก', icon: '👄', color: 'peach', audio: ['kou3'], group: 'lesson6' },
  { hanzi: '手', pinyin: 'shǒu', thai: 'มือ', icon: '✋', color: 'mint', audio: ['shou3'], group: 'lesson6' },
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

const wordTopics = wordGroups.slice(1).map(([key]) => key);
const topicNames = new Map(wordGroups);
const picked = { listen: [], match: [] };
const sizeOptions = ['10', '20', '30', '40'];
const defaultSize = '20';
const roundSizes = {
  listen: { choice: defaultSize, custom: '' },
  match: { choice: defaultSize, custom: '' },
};
const cardRevealSeconds = 2;
const cardTimers = new Map();
const wordGroupIcons = { people: '🙋', intro: '👋', family: '🏠', likes: '💛', numbers: '🔢', colors: '🎨', lesson5: '🧍', lesson6: '✋', nature: '🌿', initials: '🔤', tones: '🎵' };
const home = document.querySelector('#home');
const activity = document.querySelector('#activity');
const soundStatus = document.querySelector('#sound-status');
const audioPlayer = new Audio();
const navigation = [...document.querySelectorAll('.main-nav a')];
const routes = new Set([
  'home', 'words', ...chapters.keys(), 'initials', 'tones', 'introduce', 'listen', 'initials-game', 'tones-game',
  'match', 'match/chapters', 'match/all', 'listen/all', 'listen/words',
  'challenge', 'challenge/basics', 'challenge/lessons', 'challenge/start',
]);
let playingButton;
let audioRequest = 0;
let route;
let wordGroup = 'all';
let game;
let matching;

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

const lessonArt = {
  challenge: ['red-panda', '考试', 'kǎoshì'],
  listen: ['panda', '听', 'tīng'],
  match: ['red-panda', '配对', 'pèiduì'],
  words: ['bunny', '卡片', 'kǎpiàn'],
  initials: ['panda', '声母', 'shēngmǔ'],
  tones: ['bunny', '声调', 'shēngdiào'],
  introduce: ['red-panda', '你好', 'nǐ hǎo'],
};

function lessonBanner(title, kind, { backRoute = 'home', backLabel = 'หน้าหลัก' } = {}) {
  const [mascot, hanzi, pinyin] = lessonArt[kind];
  return `<header class="picker-banner banner-${mascot}">
    <a href="#${backRoute}" data-go="${backRoute}"><span aria-hidden="true">‹</span> ${backLabel}</a>
    <h1 class="listen-title" id="activity-title" tabindex="-1">${title}</h1>
    <div class="picker-art">
      <span class="word-bubble"><strong lang="zh-CN">${hanzi}</strong><span lang="zh-Latn">${pinyin}</span></span>
      <img src="${mascot}.webp" width="180" height="180" alt="">
    </div>
  </header>`;
}

function header(title, description, action = '') {
  return `${lessonBanner(title, chapters.has(route) ? 'words' : route)}
    <div class="activity-header"><p>${description}</p>${action}</div>`;
}

function flashSound() {
  return '<span class="flash-sound" aria-hidden="true">🔊</span>';
}

function belongsToGroup(word, group) {
  return group === 'all' || word.group === group || word.chapter === group;
}

function groupWords(group) {
  return words.filter(word => belongsToGroup(word, group));
}

function renderWords(group = wordGroup) {
  const chapter = chapters.get(route);
  const allWords = chapter
    ? '<a class="button plain" href="#words" data-go="words" data-word-group="all">ดูคำศัพท์ทั้งหมด</a>'
    : '';
  const filters = chapter ? '' : `<div class="filters" role="group" aria-label="หมวดคำศัพท์">
      ${wordGroups.map(([key, name]) =>
        `<button class="filter" type="button" data-filter="${key}" aria-pressed="${group === key}">${name}</button>`).join('')}
    </div>`;
  activity.innerHTML = `${lessonBanner(chapter ?? 'การ์ดคำศัพท์', 'words')}
    <div class="activity-header word-actions">${allWords}<span id="match-link"></span></div>
    ${filters}<div class="card-grid" id="word-grid"></div><div id="word-extra"></div>`;
  renderWordCards(group);
}

function wordVisual(word) {
  return word.swatch
    ? `<span class="swatch" style="background:${word.swatch}" aria-hidden="true"></span>`
    : `<span class="flash-visual" aria-hidden="true">${word.icon}</span>`;
}

function wordReading(word) {
  return `<span class="hanzi" lang="zh-CN">${word.hanzi}</span><span class="pinyin" lang="zh-Latn">${word.pinyin}</span>`;
}

function renderWordCards(group = wordGroup) {
  clearCardTimers();
  document.querySelector('#word-grid').innerHTML = words.map((word, index) => {
    if (!belongsToGroup(word, group)) return '';
    const oracle = word.oracle ? `<span class="oracle"><img src="oracle/${word.oracle}.svg" width="42" height="42" alt="รูปอักษรโบราณของ ${word.hanzi}">อักษรโบราณ</span>` : '';
    return `<button type="button" class="flashcard word-card ${word.color}" data-word="${index}" aria-pressed="false">
      <span class="card-turn">
        <span class="card-face card-front" aria-hidden="false">${flashSound()}
          ${wordReading(word)}
        </span>
        <span class="card-face card-back" aria-hidden="true">
          <span class="word-pictures">${wordVisual(word)}${oracle}</span>
          <span class="meaning">${word.thai}</span><span class="reverse-hanzi" lang="zh-CN">${word.hanzi}</span>
        </span>
      </span></button>`;
  }).join('');
  document.querySelector('#match-link').innerHTML = `<a class="button primary" href="#match" data-go="match" data-pick="${group}">
    <span aria-hidden="true">🧩</span> ${group === 'all' ? 'เลือกหมวดจับคู่' : 'จับคู่คำศัพท์หมวดนี้'}</a>`;
  document.querySelector('#word-extra').innerHTML = group === 'lesson5' ? lessonFiveDialogue() : '';
}

function lessonFiveDialogue() {
  const lines = [
    ['你好！', 'Nǐ hǎo!', 'สวัสดี'],
    ['你是男孩还是女孩？', 'Nǐ shì nánhái háishi nǚhái?', 'เธอเป็นเด็กผู้ชายหรือเด็กผู้หญิง'],
    ['我是男孩。 / 我是女孩。', 'Wǒ shì nánhái. / Wǒ shì nǚhái.', 'ฉันเป็นเด็กผู้ชาย / ฉันเป็นเด็กผู้หญิง'],
    ['爸爸是男的还是女的？', 'Bàba shì nán de háishi nǚ de?', 'คุณพ่อเป็นผู้ชายหรือผู้หญิง'],
    ['爸爸是男的。', 'Bàba shì nán de.', 'คุณพ่อเป็นผู้ชาย'],
    ['妈妈是男的还是女的？', 'Māma shì nán de háishi nǚ de?', 'คุณแม่เป็นผู้ชายหรือผู้หญิง'],
    ['妈妈是女的。', 'Māma shì nǚ de.', 'คุณแม่เป็นผู้หญิง'],
  ];
  return `<details class="dialogue"><summary>ฝึกสนทนา บทที่ 5</summary>
    ${lines.map(([zh, pinyin, thai]) => `<p><strong lang="zh-CN">${zh}</strong><span lang="zh-Latn">${pinyin}</span><span>${thai}</span></p>`).join('')}
  </details>`;
}

function clearCardTimers() {
  for (const timer of cardTimers.values()) clearTimeout(timer);
  cardTimers.clear();
}

function setCardFace(button, flipped) {
  button.setAttribute('aria-pressed', flipped);
  button.querySelector('.card-front').setAttribute('aria-hidden', flipped);
  button.querySelector('.card-back').setAttribute('aria-hidden', !flipped);
}

function flipWordCard(button) {
  const flipped = button.getAttribute('aria-pressed') !== 'true';
  setCardFace(button, flipped);
  if (flipped) {
    const timer = setTimeout(() => {
      cardTimers.delete(button);
      setCardFace(button, false);
    }, cardRevealSeconds * 1000);
    cardTimers.set(button, timer);
  } else {
    clearTimeout(cardTimers.get(button));
    cardTimers.delete(button);
  }
  playSound(words[button.dataset.word].audio, button);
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

function selectedWords(groups) {
  return words.filter(word => groups.includes(word.group) || groups.includes(word.chapter));
}

function gameTopics(kind) {
  return kind === 'listen' ? [...wordTopics, ...Object.keys(phonics)] : wordTopics;
}

function expandTopics(kind, mode) {
  if (mode === 'all') return gameTopics(kind);
  if (mode === 'words') return wordTopics;
  if (mode === 'chapters') return [...chapters.keys()];
  return mode.split(',');
}

function topicTitle(mode) {
  if (mode === 'all') return 'สุ่มทุกหมวด';
  if (mode === 'words') return 'สุ่มคำศัพท์ทุกหมวด';
  if (mode === 'chapters') return 'ทบทวนบทที่ 5–7';
  return topicNames.get(mode) ?? `สุ่มจาก ${mode.split(',').length} หมวด`;
}

function renderPicker(kind) {
  const listening = kind === 'listen';
  const unit = listening ? 'ข้อ' : 'คู่';
  const tile = key => {
    const lesson = phonics[key];
    const count = lesson ? lesson.cards.length : groupWords(key).length;
    return `<label class="topic-link">
      <span class="topic-icon" aria-hidden="true">${wordGroupIcons[key]}</span>
      <span class="topic-text"><strong>${lesson?.title ?? topicNames.get(key)}</strong><span>${count} ${unit}</span></span>
      <input type="checkbox" data-topic value="${key}" ${picked[kind].includes(key) ? 'checked' : ''}>
    </label>`;
  };
  const size = roundSizes[kind];
  activity.innerHTML = `<div class="game-picker">
    ${lessonBanner(listening ? 'เล่นเกมฟังเสียง' : 'เล่นเกมจับคู่', kind)}
    <div class="picker-layout">
      <section class="topic-panel" aria-labelledby="choose-topics">
        <div class="picker-heading">
          <h2 id="choose-topics"><b aria-hidden="true">1</b>เลือกหมวด</h2>
          <button type="button" class="pick-clear" data-preset="none">
            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5v6h6M3.5 11a8.5 8.5 0 1 1 2 7"/></svg>
            ล้างที่เลือก
          </button>
        </div>
        <div class="pick-shortcuts">
          <button type="button" class="filter" data-preset="all">เลือกทั้งหมด</button>
          ${listening ? '<button type="button" class="filter" data-preset="words">เฉพาะคำศัพท์</button>' : ''}
          <button type="button" class="filter" data-preset="chapters">บทที่ 5–7</button>
        </div>
        <div class="topic-grid" role="group" aria-label="หมวดคำศัพท์">${wordTopics.map(tile).join('')}</div>
        ${listening ? `<div class="phonics-topics">
          <h3>พินอิน</h3>
          <div class="topic-grid">${Object.keys(phonics).map(tile).join('')}</div>
        </div>` : ''}
      </section>
      <section class="size-panel" aria-labelledby="round-title">
        <h2 id="round-title"><b aria-hidden="true">2</b>จำนวน${unit}</h2>
        <div class="size-options" role="group" aria-labelledby="round-title">
          ${[...sizeOptions, 'all', 'custom'].map(value => `<button type="button" data-size="${value}" aria-pressed="${size.choice === value}">${value === 'all' ? 'ทั้งหมด' : value === 'custom' ? 'กำหนดเอง' : value}</button>`).join('')}
        </div>
        <label id="custom-field" ${size.choice === 'custom' ? '' : 'hidden'}>
          <span>ระบุจำนวน${unit}</span>
          <input id="custom-count" type="number" inputmode="numeric" min="1" step="1" value="${size.custom}" placeholder="เช่น 15" aria-describedby="pick-summary">
        </label>
        <div class="pick-footer">
          <span id="pick-summary" role="status"></span>
          <button type="button" class="button primary" id="pick-start" disabled>เริ่มสุ่ม</button>
        </div>
      </section>
    </div>
  </div>`;
  updatePicker(kind);
}

function availableCount(groups) {
  return selectedWords(groups).length + groups.reduce((n, key) => n + (phonics[key]?.cards.length ?? 0), 0);
}

function requestedSize(kind) {
  const { choice, custom } = roundSizes[kind];
  if (choice === 'all') return Infinity;
  if (choice !== 'custom') return Number(choice);
  return /^\d+$/.test(custom) && Number.isSafeInteger(Number(custom)) ? Number(custom) : 0;
}

function updatePicker(kind) {
  const groups = picked[kind];
  const total = availableCount(groups);
  const unit = kind === 'listen' ? 'ข้อ' : 'คู่';
  const start = document.querySelector('#pick-start');
  const requested = requestedSize(kind);
  const count = Math.min(requested, total);
  const { choice } = roundSizes[kind];
  const custom = choice === 'custom';
  document.querySelector('#custom-field').hidden = !custom;
  document.querySelector('#custom-count').setAttribute('aria-invalid', custom && !requested);
  for (const option of document.querySelectorAll('[data-size]')) {
    option.setAttribute('aria-pressed', option.dataset.size === choice);
  }
  start.disabled = !count;
  start.textContent = count ? `เริ่มสุ่ม ${count} ${unit}` : 'เริ่มสุ่ม';
  let mode = groups.join(',');
  const summary = document.querySelector('#pick-summary');
  summary.textContent = !requested ? 'ใส่จำนวนเต็มตั้งแต่ 1 ขึ้นไป'
    : !total ? 'เลือกอย่างน้อย 1 หมวด'
    : requested > total && choice !== 'all' ? `เล่นครบทั้ง ${total} ${unit}ที่มี`
    : `เลือก ${groups.length} หมวด · มี ${total} ${unit}`;
  document.querySelector('.pick-clear').disabled = !total;
  for (const chip of document.querySelectorAll('.pick-shortcuts .filter')) {
    const preset = expandTopics(kind, chip.dataset.preset);
    const selected = preset.length === groups.length && preset.every(key => groups.includes(key));
    chip.setAttribute('aria-pressed', selected);
    if (selected) mode = chip.dataset.preset;
  }
  const suffix = choice === defaultSize ? '' : `?n=${custom ? requested : choice}`;
  start.dataset.go = count ? `${kind}/${mode}${suffix}` : '';
}

document.addEventListener('input', event => {
  if (event.target.id !== 'custom-count') return;
  roundSizes[route].custom = event.target.value;
  updatePicker(route);
});

function syncPicker(preset) {
  const keys = preset === 'none' ? [] : preset && expandTopics(route, preset);
  const inputs = [...document.querySelectorAll('[data-topic]')];
  if (keys) for (const input of inputs) input.checked = keys.includes(input.value);
  picked[route] = inputs.filter(input => input.checked).map(input => input.value);
  updatePicker(route);
}

document.addEventListener('change', event => {
  if (event.target.matches('[data-topic]')) syncPicker();
});

function shuffled(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

// Give each chosen topic a turn first. For short games, randomize which topics get a spot.
function drawQuestions(groups, limit) {
  const pool = selectedWords(groups);
  const initials = groups.includes('initials') ? phonics.initials.cards : [];
  const tones = groups.includes('tones') ? phonics.tones.cards : [];
  const selected = new Set();
  const add = cards => {
    for (const card of cards) {
      if (selected.size >= limit) break;
      selected.add(card);
    }
  };
  for (const key of shuffled(groups)) {
    if (selected.size >= limit) break;
    const cards = phonics[key]?.cards ?? groupWords(key);
    const first = shuffled(cards).find(card => !selected.has(card));
    if (first) selected.add(first);
  }
  // Reserve about one fifth for each sound type, then fill unused spots without repeats.
  for (const cards of shuffled([tones, initials])) {
    const quota = Math.ceil(limit / 5) - cards.filter(card => selected.has(card)).length;
    add(shuffled(cards.filter(card => !selected.has(card))).slice(0, quota));
  }
  add(shuffled(pool));
  add(shuffled([...initials, ...tones]));
  return shuffled(selected);
}

function startMatching(group) {
  const groups = expandTopics('match', group);
  picked.match = groups;
  const deck = drawQuestions(groups, requestedSize('match'));
  const title = topicTitle(group);
  matching = { group, deck, matched: 0, attempts: 0, selected: null };
  activity.innerHTML = `<div class="quiz-screen">
    <div class="quiz-navigation"><a class="back" href="#match" data-go="match"><span aria-hidden="true">‹</span> เลือกหมวด</a></div>
    <h1 class="listen-title" id="activity-title" tabindex="-1">จับคู่ · ${title}</h1>
    <div class="quiz" id="match-board"></div>
  </div>`;
  renderMatchBoard();
}

function renderMatchBoard() {
  stopSound();
  soundStatus.hidden = true;
  const { deck, matched } = matching;
  const remaining = deck.length - matched;
  // Balance the sets so the last screen never contains just one answer.
  const size = Math.ceil(remaining / Math.ceil(remaining / 6));
  const indices = Array.from({ length: size }, (_, index) => matched + index);
  const translations = shuffled(indices);
  if (translations.every((id, index) => id === indices[index])) translations.push(translations.shift());
  matching.setEnd = matched + size;
  matching.selected = null;
  const column = (side, label, ids) => `<div class="pair-column" role="group" aria-label="${label}">
    <strong>${label}</strong>
    ${ids.map(id => `<button type="button" class="pair-choice" data-pair="${id}" data-side="${side}" aria-pressed="false">
      ${side === 'hanzi' ? wordReading(deck[id]) : deck[id].thai}
    </button>`).join('')}
  </div>`;
  document.querySelector('#match-board').innerHTML = `<div class="quiz-meta">
      <span>จับคู่แล้ว <strong id="pair-score">${matched}</strong> / ${deck.length} คู่</span>
      <button type="button" class="filter" data-match-again>เริ่มใหม่</button>
    </div>
    <progress class="progress" id="pair-progress" value="${matched}" max="${deck.length}" aria-label="จำนวนคู่ที่จับถูก"></progress>
    <div class="pair-grid">${column('hanzi', 'ตัวจีน', indices)}${column('thai', 'ความหมาย', translations)}</div>
    <div class="quiz-footer">
      <p class="feedback" id="pair-feedback" role="status">เลือกตัวจีนกับความหมายที่ตรงกัน</p>
      <button class="button primary" type="button" data-next-set hidden>ชุดถัดไป</button>
    </div>`;
}

function choosePair(button) {
  if (button.disabled) return;
  const feedback = document.querySelector('#pair-feedback');
  const first = matching.selected;
  for (const tile of document.querySelectorAll('.pair-choice.is-wrong')) tile.classList.remove('is-wrong');
  feedback.className = 'feedback';
  if (first) first.setAttribute('aria-pressed', false);
  if (first === button) {
    matching.selected = null;
    feedback.textContent = 'เลือกตัวจีนกับความหมายที่ตรงกัน';
    return;
  }
  const word = matching.deck[button.dataset.pair];
  if (button.dataset.side === 'hanzi') playSound(word.audio, button);
  if (!first || first.dataset.side === button.dataset.side) {
    matching.selected = button;
    button.setAttribute('aria-pressed', true);
    feedback.textContent = button.dataset.side === 'hanzi' ? 'เลือกความหมาย' : 'เลือกตัวจีน';
    return;
  }
  matching.selected = null;
  matching.attempts += 1;
  if (first.dataset.pair !== button.dataset.pair) {
    first.classList.add('is-wrong');
    button.classList.add('is-wrong');
    feedback.className = 'feedback wrong';
    feedback.textContent = 'ลองจับคู่ใหม่อีกครั้งนะ';
    return;
  }
  for (const tile of [first, button]) {
    tile.classList.add('is-right');
    tile.disabled = true;
  }
  matching.matched += 1;
  document.querySelector('#pair-score').textContent = matching.matched;
  document.querySelector('#pair-progress').value = matching.matched;
  feedback.className = 'feedback right';
  feedback.textContent = `ถูกแล้ว! ${word.hanzi} (${word.pinyin}) แปลว่า ${word.thai}`;
  if (matching.matched === matching.setEnd) {
    const next = document.querySelector('[data-next-set]');
    if (matching.matched === matching.deck.length) {
      feedback.textContent = `จับคู่ครบ ${matching.matched} คู่แล้ว!`;
      next.textContent = 'ดูผลคะแนน';
      document.querySelector('.quiz-meta [data-match-again]').hidden = true;
    }
    next.hidden = false;
    next.focus();
  }
}

function renderMatchingResult() {
  stopSound();
  const { matched, attempts } = matching;
  renderGameResult(document.querySelector('#match-board'), {
    correct: matched,
    total: attempts,
    summary: `จับคู่ถูก ${matched} จาก ${attempts} ครั้ง`,
    replay: 'data-match-again',
    nextMode: '<a class="button plain" href="#match" data-go="match">เปลี่ยนหมวด</a>',
  });
}

function makeRounds(cards, type, sample) {
  return sample.map(correct => ({
    type, correct,
    choices: type === 'tones' ? cards : shuffled([correct, ...shuffled(cards.filter(card => card !== correct)).slice(0, 3)]),
  }));
}

function startGame(mode) {
  const groups = expandTopics('listen', mode);
  picked.listen = groups;
  const limit = route.endsWith('-game') ? Number(defaultSize) : requestedSize('listen');
  const sample = new Set(drawQuestions(groups, limit));
  const categories = [['words', selectedWords(groups)], ...Object.entries(phonics).map(([key, lesson]) => [key, lesson.cards])];
  const rounds = shuffled(categories.flatMap(([type, cards]) =>
    makeRounds(cards, type, cards.filter(card => sample.has(card)))));
  game = { mode, rounds, index: 0, score: 0, answered: false };
  renderGame();
}

function renderGame() {
  const { mode } = game;
  const lesson = phonics[mode];
  const title = lesson ? `เกม${lesson.title}` : topicTitle(mode);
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

function renderGameResult(container, { correct, total, summary, replay, nextMode }) {
  const percent = total ? Math.round(correct * 100 / total) : 0;
  const [mascot, color, message] = percent >= 90
    ? ['panda', 'sun', 'ยอดเยี่ยมเลย!']
    : percent >= 70
      ? ['red-panda', 'mint', 'เก่งมาก!']
      : ['bunny', 'lilac', 'พยายามอีกนิดนะ!'];

  container.innerHTML = `<div class="result ${color}">
    <div class="result-celebration">
      <div class="result-confetti" aria-hidden="true">
        <span>✦</span><span>✧</span><span>✦</span><span>✦</span><span>✧</span><span>✦</span>
      </div>
      <div class="result-mascot"><img src="${mascot}.webp" width="220" height="220" alt=""></div>
      <div class="result-bubble">
        <h2 id="result-title" tabindex="-1">${message}<span class="result-percent">${percent}%</span></h2>
        <p>${summary}</p>
      </div>
    </div>
    <div class="result-actions">
      <button type="button" class="button primary" ${replay}>เล่นอีกครั้ง</button>
      ${nextMode}
    </div>
  </div>`;
  document.querySelector('#result-title').focus();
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
    renderGameResult(quiz, {
      correct: game.score,
      total: rounds.length,
      summary: `ตอบถูก ${game.score} จาก ${rounds.length} ข้อ`,
      replay: 'data-restart',
      nextMode,
    });
    return;
  }
  game.answered = false;
  const isWord = round.type === 'words';
  const question = isWord ? 'ได้ยินคำไหน?' : phonics[round.type].question;
  quiz.innerHTML = `<div class="quiz-tracker">
    <div class="quiz-meta"><span>ข้อ <strong>${index + 1}</strong> / ${rounds.length}</span><span class="score" id="score">⭐ ${game.score} ดาว</span></div>
    <progress class="progress" id="progress" value="${index}" max="${rounds.length}" aria-label="จำนวนข้อที่ตอบแล้ว"></progress></div>
    <div class="listen-area"><div><p class="question" id="question">${question}</p>
    <p class="listen-label" id="listen-label">แตะปุ่มลำโพงเพื่อฟัง</p></div>
    <button type="button" class="listen-button" data-listen aria-label="ฟังเสียงโจทย์"><span aria-hidden="true">🔊</span></button></div>
    <div class="answers${isWord ? ' word-answers' : ''}" role="group" aria-labelledby="question">${round.choices.map((card, index) => renderAnswer(card, index, isWord)).join('')}</div>
    <div class="quiz-footer"><p class="feedback" id="feedback" aria-live="polite">ฟังเสียงก่อนนะ</p>
    <button type="button" class="button primary" data-next hidden>${index + 1 === rounds.length ? 'ดูผลคะแนน' : 'ข้อต่อไป'}</button></div>`;
}

function listenToRound() {
  const { correct } = game.rounds[game.index];
  const button = document.querySelector('[data-listen]');
  playSound(correct.audio ?? [correct.clip], button, () => {
    if (game.answered) return;
    document.querySelector('#listen-label').textContent = 'ฟังอีกครั้ง';
    const answers = document.querySelectorAll('.answer');
    const waiting = answers[0]?.disabled;
    for (const answer of answers) answer.disabled = false;
    if (waiting) document.querySelector('#feedback').textContent = 'เลือกคำตอบได้เลย';
  });
}

function chooseAnswer(button) {
  if (game.answered || button.disabled) return;
  const { correct, choices, type } = game.rounds[game.index];
  const selected = choices[Number(button.dataset.answer)];
  const isCorrect = selected === correct;
  game.answered = true;
  if (isCorrect) game.score += 1;

  const answers = document.querySelectorAll('.answer');
  for (const answer of answers) answer.disabled = true;
  answers[choices.indexOf(correct)].classList.add('is-right');
  if (!isCorrect) button.classList.add('is-wrong');

  const feedback = document.querySelector('#feedback');
  const explanation = type === 'words'
    ? `${correct.hanzi} (${correct.pinyin}) แปลว่า ${correct.thai}`
    : `${correct.pinyin} คือ ${correct.mark ?? correct.label}`;
  feedback.className = isCorrect ? 'feedback right' : 'feedback wrong';
  feedback.textContent = `${isCorrect ? 'ถูกแล้ว!' : 'เฉลย'} ${explanation}`;
  document.querySelector('#listen-label').textContent = 'ฟังเสียงคำตอบที่ถูก';
  document.querySelector('[data-listen]').setAttribute('aria-label', 'ฟังเสียงคำตอบที่ถูก');
  document.querySelector('#score').textContent = `⭐ ${game.score} ดาว`;
  document.querySelector('#progress').value = game.index + 1;
  const next = document.querySelector('[data-next]');
  next.hidden = false;
  next.focus();
  playSound(selected.audio ?? [selected.clip], button);
}

function showRoute(target, { focus = false, play = false } = {}) {
  if (target === route) return;
  const previousRoute = route;
  clearCardTimers();
  stopSound();
  soundStatus.hidden = true;
  route = target;
  home.hidden = route !== 'home';
  activity.hidden = route === 'home';
  const lesson = chapters.has(route) ? 'words' : route.replace(/-game$/, '');
  for (const link of navigation) {
    if (link.dataset.go === lesson) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (route === 'words') renderWords();
  if (chapters.has(route)) renderWords(route);
  if (route === 'match' || route === 'listen') renderPicker(route);
  if (route === 'challenge') renderChallengeHome();
  if (route.startsWith('challenge/')) {
    const [, topic, part] = route.split('/');
    if (topic === 'basics' || topic === 'lessons') renderChallengeList(topic);
    else startChallenge(topic, part);
  }
  const [path, size = defaultSize] = route.split('?n=');
  if (path.startsWith('match/') || path.startsWith('listen/')) {
    const kind = path.split('/')[0];
    const config = roundSizes[kind];
    if (size === 'all' || sizeOptions.includes(size)) config.choice = size;
    else {
      config.choice = 'custom';
      config.custom = size;
    }
  }
  if (path.startsWith('match/')) startMatching(path.slice('match/'.length));
  if (route === 'introduce') renderPhrases();
  if (route in phonics) renderPhonics(route);
  const gameMode = path.startsWith('listen/') ? path.slice('listen/'.length) : route.endsWith('-game') ? lesson : null;
  if (gameMode) {
    startGame(gameMode);
    if (play) listenToRound();
  }
  if (focus) {
    if (previousRoute?.startsWith('challenge/')) {
      const topic = previousRoute.split('/')[1];
      if (isChallengeTopic(topic) && route === challengeListRoute(topic)) {
        const heading = document.querySelector(`#challenge-topic-${topic}`);
        heading.focus({ preventScroll: true });
        heading.scrollIntoView({ block: 'start' });
        return;
      }
    }
    document.querySelector(route === 'home' ? '#main' : '#activity-title').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function readRoute() {
  const target = location.hash.slice(1);
  const [path, size, rest] = target.split('?n=');
  if (size !== undefined) {
    if (rest !== undefined || !/^(listen|match)\//.test(path)) return 'home';
    if (size !== 'all' && (!/^[1-9]\d*$/.test(size) || !Number.isSafeInteger(Number(size)))) return 'home';
  }
  if (routes.has(path)) return target;
  const [kind, mode, part, extra] = path.split('/');
  if (kind === 'challenge' && isChallengeTopic(mode) && extra === undefined &&
      (part === undefined || part === 'listen' || part === 'read')) return target;
  if ((kind === 'listen' || kind === 'match') && mode && part === undefined) {
    const groups = mode.split(',');
    const allowed = gameTopics(kind);
    if (groups.length <= allowed.length && new Set(groups).size === groups.length && groups.every(key => allowed.includes(key))) return target;
  }
  return 'home';
}

document.addEventListener('click', event => {
  const link = event.target.closest('[data-go]');
  if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button === 0) {
    event.preventDefault();
    const target = link.dataset.go;
    if (!target || link.disabled) return;
    if (link.dataset.wordGroup) wordGroup = link.dataset.wordGroup;
    if (link.dataset.pick) picked.match = link.dataset.pick === 'all' ? [] : [link.dataset.pick];
    if (target !== route) history.pushState(null, '', `#${target}`);
    showRoute(target, { focus: true, play: true });
    return;
  }

  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.size) {
    roundSizes[route].choice = data.size;
    updatePicker(route);
    if (data.size === 'custom') document.querySelector('#custom-count').focus();
  } else if (data.preset) {
    syncPicker(data.preset);
  } else if (data.filter) {
    stopSound();
    soundStatus.hidden = true;
    wordGroup = data.filter;
    for (const filter of document.querySelectorAll('.filter')) filter.setAttribute('aria-pressed', filter.dataset.filter === wordGroup);
    renderWordCards();
  } else if ('word' in data) {
    flipWordCard(button);
  } else if ('pair' in data) {
    choosePair(button);
  } else if ('nextSet' in data) {
    if (matching.matched === matching.deck.length) {
      renderMatchingResult();
    } else {
      renderMatchBoard();
      document.querySelector('.pair-choice').focus();
    }
  } else if ('matchAgain' in data) {
    startMatching(matching.group);
    document.querySelector('.pair-choice').focus();
  } else if ('challengeAnswer' in data) {
    chooseChallengeAnswer(button);
  } else if ('challengePrev' in data || 'challengeNext' in data) {
    moveChallenge('challengeNext' in data ? 1 : -1);
  } else if ('challengeAudio' in data) {
    playSound(challenge.questions[challenge.index].audio, button);
  } else if ('challengeReviewAudio' in data) {
    playSound(challenge.questions[Number(data.challengeReviewAudio)].audio, button);
  } else if ('challengeStart' in data) {
    startChallenge(challenge.topic, challenge.part);
    document.querySelector('#challenge-prompt').focus();
  } else if ('phrase' in data) {
    playSound(phrases[data.phrase].audio, button);
  } else if ('phonics' in data) {
    playSound([phonics[route].cards[data.phonics].clip], button);
  } else if ('listen' in data) {
    listenToRound();
  } else if ('answer' in data) {
    chooseAnswer(button);
  } else if ('next' in data && game.answered) {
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
