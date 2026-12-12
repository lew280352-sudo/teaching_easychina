'use strict';

const challengeTitle = 'แบบทดสอบสุดโหด';
let challenge;

const challengeListening = [
  ['ชื่อ', 'ผู้พูดชื่ออะไร?', 'เสี่ยวหมิง', 'เสี่ยวหง', 'เสี่ยวหลี่', 'เสี่ยวหวัง'],
  ['อายุ', 'ผู้พูดอายุเท่าไร?', 'ห้าขวบ', 'สี่ขวบ', 'หกขวบ', 'แปดขวบ'],
  ['โรงเรียน', 'ผู้พูดมาจากที่ไหน?', 'โรงเรียนอนุบาลแสงแดด', 'กรุงเทพฯ', 'ประเทศจีน', 'บ้านเพื่อน'],
  ['สิ่งที่ชอบ', 'ผู้พูดชอบทำอะไร?', 'วาดรูป', 'ร้องเพลง', 'กินแอปเปิล', 'ฝึกเขียนตัวเลข'],
  ['สิ่งที่ไม่ชอบ', 'ผู้พูดไม่ชอบอะไร?', 'ของเผ็ด', 'แอปเปิล', 'วาดรูป', 'ร้องเพลง'],
  ['ที่บ้านมีกี่คน', 'ครอบครัวผู้พูดมีกี่คน?', 'สี่คน', 'สองคน', 'สามคน', 'ห้าคน'],
  ['ที่บ้านมีใครบ้าง', 'ผู้พูดพูดถึงใครในครอบครัว?', 'พ่อ แม่ น้องสาว และตัวเอง', 'พ่อ แม่ พี่สาว และตัวเอง', 'พ่อ แม่ พี่ชาย และตัวเอง', 'พ่อ แม่ น้องชาย และตัวเอง'],
  ['เป็นคนประเทศอะไร', 'ผู้พูดเป็นคนประเทศอะไร?', 'ไทย', 'จีน', 'ญี่ปุ่น', 'เกาหลีใต้'],
  ['มาจากที่ไหน', 'ผู้พูดมาจากเมืองไหน?', 'กรุงเทพฯ', 'ปักกิ่ง', 'เซี่ยงไฮ้', 'เชียงใหม่'],
];

const challengeReading = [
  ['เติมคำให้ตรงกับความหมาย “ฉันอายุห้าขวบ”', '我五＿＿。', '岁', '人', '家', '手', '岁 (suì) ใช้บอกอายุ เช่น 我五岁。 แปลว่า ฉันอายุห้าขวบ'],
  ['เติมคำให้ตรงกับความหมาย “ฉันชอบวาดรูป”', '我＿＿画画。', '喜欢', '不喜欢', '来自', '叫', '喜欢 (xǐhuan) แปลว่า ชอบ ส่วน 不喜欢 แปลว่า ไม่ชอบ'],
  ['เติมคำให้ตรงกับความหมาย “ที่บ้านฉันมีสี่คน”', '我家＿＿四口人。', '有', '叫', '喜欢', '来自', '有 (yǒu) แปลว่า มี จึงใช้ในประโยค 我家有四口人。'],
  ['เติมคำให้ตรงกับความหมาย “ฉันมาจากกรุงเทพฯ”', '我＿＿曼谷。', '来自', '叫', '喜欢', '不喜欢', '来自 (láizì) แปลว่า มาจาก จึงใช้บอกว่ามาจากที่ไหน'],
  ['เติมคำให้ตรงกับความหมาย “พ่อและแม่”', '爸爸＿＿妈妈', '和', '有', '叫', '岁', '和 (hé) แปลว่า และ ใช้เชื่อม 爸爸 กับ 妈妈'],
  ['เลือกคำตอบให้ตรงกับคำถาม “เธออายุเท่าไร?”', '你几岁？', '我五岁。', '我叫小明。', '我喜欢画画。', '我来自曼谷。', '你几岁？ ถามอายุ จึงตอบว่า 我五岁。 (ฉันอายุห้าขวบ)'],
  ['เลือกคำตอบให้ตรงกับคำถาม “ที่บ้านเธอมีกี่คน?”', '你家有几口人？', '我家有四口人。', '我是泰国人。', '我五岁。', '我喜欢唱歌。', '几口人 ถามจำนวนคนในครอบครัว จึงตอบว่า 我家有四口人。'],
  ['เลือกคำตอบให้ตรงกับคำถาม “เธอชอบอะไร?”', '你喜欢什么？', '我喜欢唱歌。', '我来自曼谷。', '我五岁。', '我家有四口人。', '什么 (shénme) แปลว่า อะไร คำถามนี้ถามสิ่งที่ชอบ จึงตอบว่า 我喜欢唱歌。'],
  ['เสี่ยวหมิงไม่ชอบอะไร?', '我喜欢苹果。我不喜欢辣的东西。', 'ของเผ็ด', 'แอปเปิล', 'วาดรูป', 'ร้องเพลง', 'ไม่ชอบคือ 不喜欢 คำที่ตามมาคือ 辣的东西 (ของเผ็ด)'],
  ['ผู้พูดชอบสีอะไร?', '我不喜欢红色。我喜欢蓝色。', 'สีน้ำเงิน', 'สีแดง', 'สีเหลือง', 'สีเขียว', '蓝色 (lánsè) แปลว่า สีน้ำเงิน และอยู่หลัง 我喜欢'],
  ['ผู้พูดเป็นคนประเทศอะไร?', '你好，我叫小明。我是泰国人。', 'ไทย', 'จีน', 'ญี่ปุ่น', 'เกาหลีใต้', '泰国人 (Tàiguó rén) แปลว่า คนไทย'],
];

function challengeQuestion({ correct, distractors, ...question }) {
  return { ...question, correct, options: shuffled([correct, ...shuffled(distractors).slice(0, 3)]) };
}

function makeChallengeQuestions() {
  const usedWords = new Set();
  const topics = shuffled(wordTopics);
  const wordQuestion = (topic, listening) => {
    const cards = groupWords(topic);
    const word = shuffled(cards).find(card => !usedWords.has(card));
    usedWords.add(word);
    const answer = card => listening ? card.hanzi : card.thai;
    return challengeQuestion({
      instruction: listening ? 'ฟังแล้วเลือกตัวจีนที่ตรงกับเสียง' : 'เลือกความหมายของคำนี้',
      stem: listening ? '' : word.hanzi,
      audio: listening ? word.audio : null,
      language: listening ? 'zh-CN' : 'th',
      correct: answer(word),
      distractors: cards.filter(card => card !== word).map(answer),
      explanation: `${word.hanzi} (${word.pinyin}) แปลว่า ${word.thai}`,
    });
  };
  const phonicsQuestion = (cards, instruction) => {
    const card = shuffled(cards)[0];
    return challengeQuestion({
      instruction, audio: [card.clip], language: 'zh-Latn',
      correct: card.pinyin,
      distractors: cards.filter(option => option !== card).map(option => option.pinyin),
      explanation: `เสียงที่ได้ยินคือ ${card.pinyin}`,
    });
  };
  const sentenceQuestions = shuffled(challengeListening).slice(0, 4).map(([label, instruction, correct, ...distractors]) => {
    const phrase = phrases.find(item => item.label === label);
    return challengeQuestion({
      instruction, correct, distractors, audio: phrase.audio, language: 'th',
      explanation: `${phrase.hanzi} (${phrase.pinyin}) แปลว่า ${phrase.thai}`,
    });
  });
  const readingQuestions = shuffled(challengeReading).slice(0, 5).map(([instruction, stem, correct, a, b, c, explanation]) =>
    challengeQuestion({ instruction, stem, correct, distractors: [a, b, c], explanation, language: /\p{Script=Han}/u.test(correct) ? 'zh-CN' : 'th' }));
  return [
    ...shuffled([
      ...topics.slice(0, 4).map(topic => wordQuestion(topic, true)),
      phonicsQuestion(initials, 'ฟังแล้วเลือกพินอินที่ตรงกับเสียง'),
      phonicsQuestion(phonics.tones.cards, 'เสียงนี้ตรงกับพินอินข้อไหน?'),
      ...sentenceQuestions,
    ]).map(question => ({ ...question, part: 'listen' })),
    ...shuffled([
      ...topics.slice(4).map(topic => wordQuestion(topic, false)),
      ...readingQuestions,
    ]).map(question => ({ ...question, part: 'read' })),
  ];
}

function renderChallengeHome() {
  activity.innerHTML = `<div class="challenge-home">
    ${lessonBanner(challengeTitle, 'challenge')}
    <div class="challenge-intro">
      <div class="challenge-intro-copy">
        <h2>ข้อสอบฝึกแนว HSK</h2>
        <p>20 ข้อจากคำศัพท์ พินอิน และบทสนทนาที่เรียน ดูคะแนนและเฉลยหลังทำครบ</p>
        <a class="button primary" href="#challenge/start" data-go="challenge/start">เริ่มทำแบบทดสอบ</a>
      </div>
      <div class="challenge-cards">
        <div class="challenge-part mint"><span aria-hidden="true">🎧</span><div><strong>ฟังภาษาจีน</strong><p>10 ข้อ · คำศัพท์ พินอิน และประโยค</p></div></div>
        <div class="challenge-part peach"><span aria-hidden="true">📖</span><div><strong>อ่านภาษาจีน</strong><p>10 ข้อ · แปลคำ เติมคำ และอ่านบทสนทนา</p></div></div>
      </div>
    </div>
  </div>`;
}

function startChallenge() {
  stopSound();
  soundStatus.hidden = true;
  const questions = makeChallengeQuestions();
  challenge = { questions, index: 0, answers: Array(questions.length).fill(null) };
  activity.innerHTML = `<div class="quiz-screen challenge-screen">
    <div class="quiz-navigation"><a class="back" href="#challenge" data-go="challenge">‹ แบบทดสอบสุดโหด</a></div>
    <h1 class="listen-title" id="activity-title" tabindex="-1">${challengeTitle}</h1>
    <div class="quiz" id="challenge-question"></div>
    <div id="challenge-review"></div>
  </div>`;
  renderChallengeQuestion();
}

function renderChallengeQuestion() {
  const { questions, index, answers } = challenge;
  const question = questions[index];
  const selected = answers[index];
  const answeredCount = answers.filter(answer => answer !== null).length;
  const part = question.part === 'listen' ? 'ฟัง' : 'อ่าน';
  const partNumber = index % 10 + 1;
  document.querySelector('#challenge-question').innerHTML = `<div class="challenge-status">
      <span class="challenge-part-label ${question.part}"><span aria-hidden="true">${question.audio ? '🎧' : '📖'}</span> พาร์ต${part} ${partNumber} / 10</span>
      <span>ตอบแล้ว <strong id="challenge-count">${answeredCount}</strong> / ${questions.length}</span>
    </div>
    <progress class="progress" id="challenge-progress" value="${answeredCount}" max="${questions.length}" aria-label="จำนวนข้อที่ตอบแล้ว"></progress>
    <div class="challenge-prompt ${question.part}">
      <h2 id="challenge-prompt" tabindex="-1">${question.instruction}</h2>
      ${question.stem ? `<p class="challenge-stem hanzi" lang="zh-CN">${question.stem}</p>` : ''}
      ${question.audio ? '<button type="button" class="listen-button" data-challenge-audio aria-label="ฟังเสียงโจทย์"><span aria-hidden="true">🔊</span></button>' : ''}
    </div>
    <div class="challenge-options" role="group" aria-labelledby="challenge-prompt">
      ${question.options.map((option, i) => `<button type="button" class="challenge-option" data-challenge-answer="${i}" aria-pressed="${selected === i}"><span aria-hidden="true">${'ABCD'[i]}</span><strong lang="${question.language}">${option}</strong></button>`).join('')}
    </div>
    <div class="challenge-controls">
      <button type="button" class="button plain" data-challenge-prev ${index === 0 ? 'disabled' : ''}>ข้อก่อนหน้า</button>
      <button type="button" class="button primary" data-challenge-next ${selected === null ? 'disabled' : ''}>${index === questions.length - 1 ? 'ส่งคำตอบ' : 'ข้อต่อไป'}</button>
    </div>`;
}

function chooseChallengeAnswer(button) {
  const { answers, index } = challenge;
  answers[index] = Number(button.dataset.challengeAnswer);
  for (const option of document.querySelectorAll('[data-challenge-answer]')) {
    option.setAttribute('aria-pressed', option === button);
  }
  const count = answers.filter(answer => answer !== null).length;
  document.querySelector('#challenge-count').textContent = count;
  document.querySelector('#challenge-progress').value = count;
  document.querySelector('[data-challenge-next]').disabled = false;
}

function moveChallenge(step) {
  const { index, questions, answers } = challenge;
  const next = index + step;
  if (next < 0 || (step > 0 && answers[index] === null)) return;
  stopSound();
  soundStatus.hidden = true;
  if (next === questions.length) {
    renderChallengeResult();
    return;
  }
  challenge.index = next;
  renderChallengeQuestion();
  document.querySelector('#challenge-prompt').focus();
}

function renderChallengeResult() {
  const { questions, answers } = challenge;
  const score = { listen: 0, read: 0 };
  const review = questions.map((question, i) => {
    const selected = question.options[answers[i]];
    const correct = selected === question.correct;
    if (correct) score[question.part] += 1;
    return `<li class="challenge-review-item ${correct ? 'correct' : 'incorrect'}">
      <p><strong>${i + 1}. ${question.instruction}</strong> <span class="challenge-review-mark">${correct ? '✓ ถูก' : '✕ ผิด'}</span></p>
      ${question.stem ? `<p lang="zh-CN">${question.stem}</p>` : ''}
      <p>คำตอบของคุณ <span lang="${question.language}">${selected}</span></p>
      <p><strong>เฉลย</strong> <span lang="${question.language}">${question.correct}</span> · ${question.explanation}</p>
      ${question.audio ? `<button class="filter" type="button" data-challenge-review-audio="${i}">🔊 ฟังโจทย์ข้อ ${i + 1}</button>` : ''}
    </li>`;
  });
  renderGameResult(document.querySelector('#challenge-question'), {
    correct: score.listen + score.read,
    total: questions.length,
    summary: `ฟัง ${score.listen}/10 · อ่าน ${score.read}/10`,
    replay: 'data-challenge-start',
    nextMode: '<a class="button plain" href="#challenge" data-go="challenge">กลับหน้าแบบทดสอบ</a>',
  });
  document.querySelector('#challenge-review').innerHTML = `<details class="challenge-review">
    <summary>ดูเฉลยทั้ง ${questions.length} ข้อ</summary>
    <ol>${review.join('')}</ol>
  </details>`;
}
