'use strict';

const words = [
  { hanzi: '你好', pinyin: 'nǐ hǎo', thai: 'สวัสดี', icon: '👋', color: 'peach', audio: ['hello'], group: 'people' },
  { hanzi: '我', pinyin: 'wǒ', thai: 'ฉัน', icon: '🙋', color: 'lilac', audio: ['me'], group: 'people' },
  { hanzi: '你', pinyin: 'nǐ', thai: 'เธอ / คุณ', icon: '🫵', color: 'mint', audio: ['you'], group: 'people' },
  { hanzi: '喜欢', pinyin: 'xǐhuan', thai: 'ชอบ', icon: '💖', color: 'peach', audio: ['like'], group: 'people' },
  { hanzi: '家', pinyin: 'jiā', thai: 'บ้าน', icon: '🏠', color: 'sun', audio: ['home'], group: 'people' },
  { hanzi: '人', pinyin: 'rén', thai: 'คน', icon: '🧍', color: 'mint', audio: ['person'], group: 'people' },
  { hanzi: '朋友', pinyin: 'péngyou', thai: 'เพื่อน', icon: '🤝', color: 'lilac', audio: ['friend'], group: 'people' },
  { hanzi: '谢谢', pinyin: 'xièxie', thai: 'ขอบคุณ', icon: '🙏', color: 'sun', audio: ['thanks'], group: 'people' },
  { hanzi: '颜色', pinyin: 'yánsè', thai: 'สี', icon: '🎨', color: 'sun', audio: ['color'], group: 'colors' },
  { hanzi: '红色', pinyin: 'hóngsè', thai: 'สีแดง', swatch: '#e8494f', color: 'peach', audio: ['red-part', 'color-part'], group: 'colors' },
  { hanzi: '蓝色', pinyin: 'lánsè', thai: 'สีน้ำเงิน', swatch: '#4186e4', color: 'lilac', audio: ['blue-part', 'color-part'], group: 'colors' },
  { hanzi: '黄色', pinyin: 'huángsè', thai: 'สีเหลือง', swatch: '#f7ce43', color: 'sun', audio: ['yellow'], group: 'colors' },
  { hanzi: '绿色', pinyin: 'lǜsè', thai: 'สีเขียว', swatch: '#36a65b', color: 'mint', audio: ['green-part', 'color-part'], group: 'colors' },
];

const phrases = [
  { hanzi: '你好！', pinyin: 'Nǐ hǎo!', thai: 'สวัสดี!', icon: '👋', color: 'peach', audio: ['hello'] },
  { hanzi: '我叫小明。', pinyin: 'Wǒ jiào Xiǎomíng.', thai: 'ฉันชื่อเสี่ยวหมิง', icon: '🙋', color: 'lilac', audio: ['me', 'name', 'xiao-part', 'ming2'] },
  { hanzi: '我喜欢黄色。', pinyin: 'Wǒ xǐhuan huángsè.', thai: 'ฉันชอบสีเหลือง', icon: '💛', color: 'sun', audio: ['wo2', 'like', 'yellow'] },
  { hanzi: '我是泰国人。', pinyin: 'Wǒ shì Tàiguó rén.', thai: 'ฉันเป็นคนไทย', icon: '🇹🇭', color: 'mint', audio: ['me', 'be', 'tai4', 'guo2', 'person'] },
];

const phonics = {
  initials: {
    title: 'เสียงพยัญชนะ', description: 'กดการ์ดเพื่อฟังเสียงต้นพยางค์', question: 'พยางค์นี้ขึ้นต้นด้วยตัวไหน?',
    color: 'lilac', limit: 5,
    cards: [
      ['b', 'bā', 'ba1'], ['p', 'pā', 'pa1'], ['m', 'mā', 'ma1'], ['f', 'fā', 'fa1'],
      ['d', 'dā', 'da1'], ['t', 'tā', 'ta1'], ['n', 'nā', 'na1'], ['l', 'lā', 'la1'],
    ].map(([label, pinyin, clip]) => ({ label, pinyin, clip })),
  },
  tones: {
    title: 'เสียงวรรณยุกต์', description: 'ลองฟัง ma 4 แบบ แล้วสังเกตว่าเสียงขึ้นหรือลง', question: 'เมื่อกี้ได้ยินเสียงที่เท่าไหร่?',
    color: 'mint', limit: 4,
    cards: [
      ['1', 'mā', 'ma1', 'สูงคงที่'], ['2', 'má', 'ma2', 'ไต่ขึ้น'],
      ['3', 'mǎ', 'ma3', 'ต่ำแล้วขึ้น'], ['4', 'mà', 'ma4', 'ตกลงเร็ว'],
    ].map(([label, pinyin, clip, hint]) => ({ label, pinyin, clip, hint })),
  },
};

const home = document.querySelector('#home');
const activity = document.querySelector('#activity');
const soundStatus = document.querySelector('#sound-status');
const audioPlayer = new Audio();
const navigation = [...document.querySelectorAll('.main-nav a')];
const routes = new Set(['home', 'words', 'initials', 'tones', 'introduce', 'initials-game', 'tones-game']);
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
    const name = `${clips[index]}.mp3`;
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
      ${[['all', 'ทั้งหมด'], ['people', 'ตัวฉันและคนรอบตัว'], ['colors', 'สี']].map(([key, name]) =>
        `<button class="filter" type="button" data-filter="${key}" aria-pressed="${wordGroup === key}">${name}</button>`).join('')}
    </div><div class="card-grid" id="word-grid"></div>`;
  renderWordCards();
}

function renderWordCards() {
  document.querySelector('#word-grid').innerHTML = words.map((word, index) => {
    if (wordGroup !== 'all' && word.group !== wordGroup) return '';
    const visual = word.swatch ? `<span class="swatch" style="background:${word.swatch}" aria-hidden="true"></span>` : `<span class="flash-visual" aria-hidden="true">${word.icon}</span>`;
    return `<button type="button" class="flashcard ${word.color}" data-word="${index}">
      ${flashSound()}${visual}<span class="hanzi" lang="zh-CN">${word.hanzi}</span>
      <span class="pinyin" lang="zh-Latn">${word.pinyin}</span><span class="meaning">${word.thai}</span></button>`;
  }).join('');
}

function renderPhonics(mode) {
  const lesson = phonics[mode];
  const start = `<a class="button primary" href="#${mode}-game" data-go="${mode}-game"><span aria-hidden="true">▶</span> เล่นเกมฟังเสียง</a>`;
  activity.innerHTML = `${header(lesson.title, lesson.description, start)}<div class="card-grid">
    ${lesson.cards.map((card, index) => `<button type="button" class="flashcard phonics-card ${lesson.color}" data-phonics="${index}">
      ${flashSound()}<span class="letter">${card.label}</span><span class="pinyin" lang="zh-Latn">${card.pinyin}</span>
      ${card.hint ? `<span class="meaning">${card.hint}</span>` : ''}</button>`).join('')}
    </div>`;
}

function renderPhrases() {
  activity.innerHTML = `${header('แนะนำตัว', 'แตะประโยคแล้วพูดตาม ลองเปลี่ยนชื่อและสีเป็นของตัวเองนะ')}
    <div class="phrase-list">${phrases.map((phrase, index) => `<button type="button" class="phrase ${phrase.color}" data-phrase="${index}">
      <span class="phrase-icon" aria-hidden="true">${phrase.icon}</span><span class="phrase-text">
      <span class="hanzi" lang="zh-CN">${phrase.hanzi}</span><span class="pinyin" lang="zh-Latn">${phrase.pinyin}</span>
      <span class="meaning">${phrase.thai}</span></span><span class="phrase-play" aria-hidden="true">🔊</span></button>`).join('')}</div>`;
}

function shuffled(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

function startGame(mode) {
  const { cards, limit } = phonics[mode];
  const rounds = shuffled(cards).slice(0, limit).map(correct => ({
    correct,
    choices: mode === 'tones' ? cards : shuffled([correct, ...shuffled(cards.filter(card => card !== correct)).slice(0, 3)]),
  }));
  game = { mode, rounds, index: 0, solved: false };
  renderGame();
}

function renderGame() {
  const lesson = phonics[game.mode];
  const review = `<a class="button plain" href="#${game.mode}" data-go="${game.mode}">ฟังตัวอย่าง</a>`;
  activity.innerHTML = `${header(`เกม${lesson.title}`, 'ฟังเสียง แล้วแตะคำตอบที่ได้ยิน', review, 'quiz-header')}<div class="quiz" id="quiz"></div>`;
  renderRound();
}

function renderRound() {
  const { rounds, index, mode } = game;
  const round = rounds[index];
  const quiz = document.querySelector('#quiz');
  if (!round) {
    quiz.innerHTML = `<div class="result"><span class="result-icon" aria-hidden="true">🌟</span>
      <h2 id="result-title" tabindex="-1">เก่งมาก เล่นครบแล้ว!</h2><p>เก็บได้ ${rounds.length} ดาว</p>
      <button type="button" class="button primary" data-restart>เล่นอีกครั้ง</button>
      <a class="button plain" href="#${mode === 'initials' ? 'tones' : 'initials'}" data-go="${mode === 'initials' ? 'tones' : 'initials'}">${mode === 'initials' ? 'ลองวรรณยุกต์' : 'ลองพยัญชนะ'}</a></div>`;
    document.querySelector('#result-title').focus();
    return;
  }
  game.solved = false;
  quiz.innerHTML = `<div class="quiz-meta"><span>ข้อ ${index + 1} / ${rounds.length}</span><span class="score" id="score">⭐ ${index} ดาว</span></div>
    <progress class="progress" id="progress" value="${index}" max="${rounds.length}" aria-label="จำนวนข้อที่ตอบแล้ว"></progress>
    <div class="listen-area"><button type="button" class="listen-button" data-listen aria-label="ฟังเสียงโจทย์"><span aria-hidden="true">🔊</span></button>
    <p class="listen-label" id="listen-label">แตะเพื่อฟัง</p></div>
    <p class="question" id="question">${phonics[mode].question}</p>
    <div class="answers" role="group" aria-labelledby="question">${round.choices.map(card =>
      `<button type="button" class="answer" data-answer="${card.label}" disabled><b>${card.label}</b>${card.hint ? `<span>${card.hint}</span>` : ''}</button>`).join('')}</div>
    <div class="quiz-footer"><p class="feedback" id="feedback" aria-live="polite">ฟังเสียงก่อนนะ</p>
    <button type="button" class="button primary" data-next hidden>${index + 1 === rounds.length ? 'ดูดาวที่ได้' : 'ข้อต่อไป'}</button></div>`;
}

function listenToRound() {
  const { correct } = game.rounds[game.index];
  const button = document.querySelector('[data-listen]');
  playSound([correct.clip], button, () => {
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
  const { correct } = game.rounds[game.index];
  const feedback = document.querySelector('#feedback');
  if (button.dataset.answer !== correct.label) {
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
  const label = game.mode === 'tones' ? `เสียงที่ ${correct.label}` : correct.label;
  feedback.textContent = `ถูกแล้ว! ${correct.pinyin} คือ ${label}`;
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
  const lesson = route.replace(/-game$/, '');
  for (const link of navigation) {
    if (link.dataset.go === lesson) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (route === 'words') renderWords();
  if (route === 'introduce') renderPhrases();
  if (route in phonics) renderPhonics(route);
  if (route.endsWith('-game')) {
    startGame(lesson);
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
