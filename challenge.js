'use strict';

const challengeTitle = 'แบบทดสอบสุดโหด';
const challengePartSize = 20;
const topicPartSize = 10;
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

const vocabularyListeningFormats = [
  { instruction: 'ฟังแล้วเลือกตัวจีนที่ตรงกับเสียง', answer: ['hanzi'], language: 'zh-CN' },
  { instruction: 'ฟังแล้วเลือกพินอินที่ตรงกับเสียง', answer: ['pinyin'], language: 'zh-Latn' },
  { instruction: 'ฟังแล้วเลือกความหมาย', answer: ['thai'], language: 'th' },
  { instruction: 'ฟังแล้วเลือกตัวจีนพร้อมความหมาย', answer: ['hanzi', 'thai'], language: 'th' },
  { instruction: 'ฟังแล้วเลือกพินอินพร้อมความหมาย', answer: ['pinyin', 'thai'], language: 'th' },
];

const vocabularyReadingFormats = [
  { instruction: 'เลือกความหมายของตัวจีนนี้', stem: 'hanzi', stemLanguage: 'zh-CN', answer: ['thai'], language: 'th' },
  { instruction: 'เลือกตัวจีนที่ตรงกับความหมายนี้', stem: 'thai', stemLanguage: 'th', answer: ['hanzi'], language: 'zh-CN' },
  { instruction: 'เลือกพินอินของตัวจีนนี้', stem: 'hanzi', stemLanguage: 'zh-CN', answer: ['pinyin'], language: 'zh-Latn' },
  { instruction: 'เลือกตัวจีนที่อ่านด้วยพินอินนี้', stem: 'pinyin', stemLanguage: 'zh-Latn', answer: ['hanzi'], language: 'zh-CN' },
  { instruction: 'เลือกความหมายของพินอินนี้', stem: 'pinyin', stemLanguage: 'zh-Latn', answer: ['thai'], language: 'th' },
];

function vocabularyChallengeQuestion(word, cards, format) {
  const value = card => format.answer.map(key => card[key]).join(' · ');
  return challengeQuestion({
    instruction: format.instruction,
    stem: format.stem ? word[format.stem] : '',
    stemLanguage: format.stemLanguage,
    audio: format.stem ? null : word.audio,
    language: format.language,
    correct: value(word),
    distractors: cards.filter(card => card !== word).map(value),
    explanation: `${word.hanzi} (${word.pinyin}) แปลว่า ${word.thai}`,
  });
}

function phonicsChallengeQuestion(card, cards) {
  return challengeQuestion({
    instruction: card.mark ? 'เสียงนี้ตรงกับพินอินข้อไหน?' : 'ฟังแล้วเลือกพินอินที่ตรงกับเสียง',
    audio: [card.clip], language: 'zh-Latn',
    correct: card.pinyin,
    distractors: cards.filter(option => option !== card).map(option => option.pinyin),
    explanation: `เสียงที่ได้ยินคือ ${card.pinyin}`,
  });
}

function sentenceChallengeQuestion([label, instruction, correct, ...distractors]) {
  const phrase = phrases.find(item => item.label === label);
  return challengeQuestion({
    instruction, correct, distractors, audio: phrase.audio, language: 'th',
    explanation: `${phrase.hanzi} (${phrase.pinyin}) แปลว่า ${phrase.thai}`,
  });
}

function readingChallengeQuestion([instruction, stem, correct, a, b, c, explanation]) {
  return challengeQuestion({ instruction, stem, correct, distractors: [a, b, c], explanation, language: /\p{Script=Han}/u.test(correct) ? 'zh-CN' : 'th' });
}

function phraseChoiceQuestion(phrase, instruction, field, language, listening) {
  return challengeQuestion({
    instruction,
    audio: listening ? phrase.audio : null,
    stem: listening ? '' : phrase.hanzi,
    language,
    correct: phrase[field],
    distractors: phrases.filter(option => option !== phrase).map(option => option[field]),
    explanation: `${phrase.hanzi} (${phrase.pinyin}) แปลว่า ${phrase.thai}`,
  });
}

function challengeParts(listening, reading) {
  return [
    ...shuffled(listening).map(question => ({ ...question, part: 'listen' })),
    ...shuffled(reading).map(question => ({ ...question, part: 'read' })),
  ];
}

function makeMixedChallenge() {
  const basics = basicChallengeTopics();
  const vocabulary = formats => {
    const usedWords = new Set();
    return basics.map(topic => {
      const cards = groupWords(topic);
      const word = shuffled(cards).find(card => !usedWords.has(card));
      usedWords.add(word);
      return vocabularyChallengeQuestion(word, cards, shuffled(formats)[0]);
    });
  };
  const phonicsQuestions = makePhonicsChallenge();
  const dialogueQuestions = makeDialogueChallenge();
  const phonicsCount = 6;
  const dialogueCount = challengePartSize - basics.length - phonicsCount;
  return challengeParts(
    [
      ...vocabulary(vocabularyListeningFormats),
      ...phonicsQuestions.filter(question => question.part === 'listen').slice(0, phonicsCount),
      ...dialogueQuestions.filter(question => question.part === 'listen').slice(0, dialogueCount),
    ],
    [
      ...vocabulary(vocabularyReadingFormats),
      ...phonicsQuestions.filter(question => question.part === 'read').slice(0, phonicsCount),
      ...dialogueQuestions.filter(question => question.part === 'read').slice(0, dialogueCount),
    ],
  );
}

function makePhonicsChallenge() {
  const firstSounds = shuffled(initials);
  const tones = shuffled(phonics.tones.cards);
  const initialCount = challengePartSize - tones.length;
  const initialReading = shuffled(initials).slice(0, initialCount).map(card => challengeQuestion({
    instruction: 'พินอินนี้ขึ้นต้นด้วยพยัญชนะอะไร?', stem: card.pinyin, stemLanguage: 'zh-Latn', language: 'zh-Latn',
    correct: card.label,
    distractors: initials.filter(option => option !== card).map(option => option.label),
    explanation: `${card.pinyin} ขึ้นต้นด้วย ${card.label}`,
  }));
  const toneReading = tones.map(card => challengeQuestion({
    instruction: 'พินอินนี้เป็นวรรณยุกต์เสียงที่เท่าไร?', stem: card.pinyin, stemLanguage: 'zh-Latn', language: 'th',
    correct: `เสียงที่ ${card.label}`,
    distractors: tones.filter(option => option !== card).map(option => `เสียงที่ ${option.label}`),
    explanation: `${card.pinyin} เป็นวรรณยุกต์เสียงที่ ${card.label}`,
  }));
  return challengeParts(
    [...firstSounds.slice(0, initialCount).map(card => phonicsChallengeQuestion(card, initials)), ...tones.map(card => phonicsChallengeQuestion(card, tones))],
    [...initialReading, ...toneReading],
  );
}

function makeDialogueChallenge() {
  const sentenceChoice = shuffled(phrases).slice(0, 7).map(phrase =>
    phraseChoiceQuestion(phrase, 'ฟังแล้วเลือกประโยคจีนที่ได้ยิน', 'hanzi', 'zh-CN', true));
  const meaningChoice = shuffled(phrases).slice(0, 6).map(phrase =>
    phraseChoiceQuestion(phrase, 'ฟังแล้วเลือกความหมายของทั้งประโยค', 'thai', 'th', true));
  const translatedPhrases = phrases.map(phrase =>
    phraseChoiceQuestion(phrase, 'อ่านแล้วเลือกความหมายของทั้งประโยค', 'thai', 'th', false));
  return challengeParts(
    [...shuffled(challengeListening).slice(0, 7).map(sentenceChallengeQuestion), ...sentenceChoice, ...meaningChoice],
    [...challengeReading.map(readingChallengeQuestion), ...translatedPhrases],
  );
}

function makeLessonMix() {
  const cards = [...chapters.keys()].flatMap(topic => groupWords(topic));
  const sample = formats => {
    const entries = shuffled(cards).map(word => ({ word, order: shuffled(formats) }));
    return formats.flatMap((_, index) =>
      entries.map(({ word, order }) => ({ word, format: order[index] })))
      .slice(0, challengePartSize)
      .map(({ word, format }) => vocabularyChallengeQuestion(word, cards, format));
  };
  return challengeParts(sample(vocabularyListeningFormats), sample(vocabularyReadingFormats));
}

const challengeMixes = {
  start: {
    name: 'ชุดรวมพื้นฐาน',
    title: 'ข้อสอบฝึกแนว HSK · ชุดรวมพื้นฐาน',
    section: 'basics',
    makeQuestions: makeMixedChallenge,
  },
  'lesson-mix': {
    name: 'ชุดรวมบทเรียน 5–7',
    title: 'ชุดรวมบทเรียน 5–7',
    section: 'lessons',
    makeQuestions: makeLessonMix,
  },
};

function makeChallengeQuestions(topic = 'start') {
  if (Object.hasOwn(challengeMixes, topic)) return challengeMixes[topic].makeQuestions();
  if (topic === 'pinyin' || topic === 'dialogue') {
    const questions = topic === 'pinyin' ? makePhonicsChallenge() : makeDialogueChallenge();
    return [
      ...questions.filter(question => question.part === 'listen').slice(0, topicPartSize),
      ...questions.filter(question => question.part === 'read').slice(0, topicPartSize),
    ];
  }
  const cards = groupWords(topic);
  const sample = formats => shuffled(formats.flatMap(format =>
    cards.map(word => vocabularyChallengeQuestion(word, cards, format)))).slice(0, topicPartSize);
  return challengeParts(
    sample(vocabularyListeningFormats),
    sample(vocabularyReadingFormats),
  );
}

const challengeTopics = {
  pinyin: 'พินอิน',
  dialogue: 'บทสนทนา',
};

function isChallengeTopic(topic) {
  return Object.hasOwn(challengeMixes, topic) || Object.hasOwn(challengeTopics, topic) || wordTopics.includes(topic);
}

function challengeTopicName(topic) {
  return challengeMixes[topic]?.name ?? challengeTopics[topic] ?? topicNames.get(topic);
}

function basicChallengeTopics() {
  return wordTopics.filter(topic => !chapters.has(topic));
}

function challengeListRoute(topic) {
  const section = challengeMixes[topic]?.section ?? (chapters.has(topic) ? 'lessons' : 'basics');
  return `challenge/${section}`;
}

function challengeCard(topic) {
  const mix = challengeMixes[topic];
  const half = mix ? challengePartSize : topicPartSize;
  const name = challengeTopicName(topic);
  const vocabulary = topic === 'lesson-mix' || wordTopics.includes(topic);
  const listeningDetail = vocabulary ? 'ฟังแล้วเลือกตัวจีน พินอิน หรือความหมาย' :
    topic === 'pinyin' ? 'ฟังพยัญชนะและวรรณยุกต์' :
      topic === 'dialogue' ? 'ฟังประโยคแล้วตอบคำถาม' : 'คำศัพท์ พินอิน และประโยค';
  const readingDetail = vocabulary ? 'ทบทวนตัวจีน พินอิน และความหมาย' :
    topic === 'pinyin' ? 'แยกเสียงขึ้นต้นและวรรณยุกต์' : 'แปลคำ เติมคำ และบทสนทนา';
  const partLink = (part, color, title, icon, description) => {
    const path = `challenge/${topic}/${part}`;
    return `<a class="challenge-part ${color}" href="#${path}" data-go="${path}" aria-label="${title} ${half} ข้อ · ${name}">
      <span aria-hidden="true">${icon}</span>
      <div><strong>${title}</strong><p>${half} ข้อ · ${description}</p></div>
      <span class="challenge-part-arrow" aria-hidden="true">›</span>
    </a>`;
  };
  return `<section class="challenge-intro${mix ? ' challenge-mixed' : ''}" aria-labelledby="challenge-topic-${topic}">
    <div class="challenge-intro-copy">
      <h2 id="challenge-topic-${topic}" tabindex="-1">${mix?.title ?? `ข้อสอบ · ${name}`}</h2>
      <p>${topic === 'lesson-mix' ? 'คน อวัยวะ และธรรมชาติ · ' : ''}${half * 2} ข้อ พร้อมคะแนนและเฉลยหลังส่งคำตอบ</p>
      <a class="button primary" href="#challenge/${topic}" data-go="challenge/${topic}" aria-label="เริ่มทั้งชุด ${half * 2} ข้อ · ${name}">เริ่มทั้งชุด ${half * 2} ข้อ</a>
    </div>
    <div class="challenge-cards">
      ${partLink('listen', 'mint', 'ฟังภาษาจีน', '🎧', listeningDetail)}
      ${partLink('read', 'peach', 'อ่านภาษาจีน', '📖', readingDetail)}
    </div>
  </section>`;
}

function challengeBanner(title, backRoute, backLabel) {
  return `<a class="challenge-back" href="#${backRoute}" data-go="${backRoute}">
      <span aria-hidden="true">←</span> ${backLabel}
    </a>
    ${lessonBanner(title, 'challenge', { showBack: false })}`;
}

function renderChallengeHome() {
  activity.innerHTML = `<div class="challenge-home">
    ${challengeBanner(challengeTitle, 'home', 'หน้าหลัก')}
    <div class="challenge-categories" aria-label="ประเภทข้อสอบ" role="group">
      <a class="challenge-category challenge-category-basics" href="#challenge/basics" data-go="challenge/basics">
        <div>
          <h2>พื้นฐาน</h2>
          <p>ชุดรวม 40 ข้อ คำศัพท์ทั่วไป พินอิน และบทสนทนา</p>
        </div>
        <img src="panda.webp" alt="" width="146" height="146">
        <span class="challenge-category-arrow" aria-hidden="true">›</span>
      </a>
      <a class="challenge-category challenge-category-lessons" href="#challenge/lessons" data-go="challenge/lessons">
        <div>
          <h2>บทเรียน</h2>
          <p>ชุดรวม 40 ข้อ จากบทที่ 5 คน บทที่ 6 อวัยวะ และบทที่ 7 ธรรมชาติ</p>
        </div>
        <img src="bunny.webp" alt="" width="146" height="146">
        <span class="challenge-category-arrow" aria-hidden="true">›</span>
      </a>
    </div>
  </div>`;
}

function renderChallengeList(section) {
  const lessons = section === 'lessons';
  const title = lessons ? 'บทเรียน 5–7' : 'พื้นฐาน';
  const topics = lessons ? ['lesson-mix', ...chapters.keys()] : ['start', ...basicChallengeTopics(), 'pinyin', 'dialogue'];
  activity.innerHTML = `<div class="challenge-home">
    ${challengeBanner(title, 'challenge', 'เลือกประเภทข้อสอบ')}
    <div class="challenge-list">
      ${topics.map(challengeCard).join('')}
    </div>
  </div>`;
}

function startChallenge(topic, part) {
  stopSound();
  soundStatus.hidden = true;
  const questions = makeChallengeQuestions(topic).filter(question => !part || question.part === part);
  const title = challengeTopicName(topic);
  const listeningTotal = questions.filter(question => question.part === 'listen').length;
  const listRoute = challengeListRoute(topic);
  challenge = { topic, part, questions, listeningTotal, index: 0, answers: Array(questions.length).fill(null) };
  activity.innerHTML = `<div class="quiz-screen challenge-screen">
    <div class="quiz-navigation"><a class="back" href="#${listRoute}" data-go="${listRoute}"><span aria-hidden="true">‹</span> กลับไปข้อสอบ${listRoute === 'challenge/lessons' ? 'บทเรียน 5–7' : 'พื้นฐาน'}</a></div>
    <h1 class="listen-title" id="activity-title" tabindex="-1">ข้อสอบ · ${title}</h1>
    <div class="quiz" id="challenge-question"></div>
    <div id="challenge-review"></div>
  </div>`;
  renderChallengeQuestion();
}

function renderChallengeQuestion() {
  const { questions, index, answers, listeningTotal } = challenge;
  const question = questions[index];
  const selected = answers[index];
  const answeredCount = answers.filter(answer => answer !== null).length;
  const isListening = question.part === 'listen';
  const part = isListening ? 'ฟัง' : 'อ่าน';
  const partNumber = (isListening ? index : index - listeningTotal) + 1;
  const partTotal = isListening ? listeningTotal : questions.length - listeningTotal;
  document.querySelector('#challenge-question').innerHTML = `<div class="challenge-status">
      <span class="challenge-part-label ${question.part}"><span aria-hidden="true">${isListening ? '🎧' : '📖'}</span> พาร์ต${part} ${partNumber} / ${partTotal}</span>
      <span>ตอบแล้ว <strong id="challenge-count">${answeredCount}</strong> / ${questions.length}</span>
    </div>
    <progress class="progress" id="challenge-progress" value="${answeredCount}" max="${questions.length}" aria-label="จำนวนข้อที่ตอบแล้ว"></progress>
    <div class="challenge-prompt ${question.part}">
      <h2 id="challenge-prompt" tabindex="-1">${question.instruction}</h2>
      ${question.stem ? `<p class="challenge-stem hanzi" lang="${question.stemLanguage ?? 'zh-CN'}">${question.stem}</p>` : ''}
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
  const { topic, questions, answers, listeningTotal } = challenge;
  const readingTotal = questions.length - listeningTotal;
  const score = { listen: 0, read: 0 };
  const review = questions.map((question, i) => {
    const selected = question.options[answers[i]];
    const correct = selected === question.correct;
    if (correct) score[question.part] += 1;
    return `<li class="challenge-review-item ${correct ? 'correct' : 'incorrect'}">
      <p><strong>${i + 1}. ${question.instruction}</strong> <span class="challenge-review-mark">${correct ? '✓ ถูก' : '✕ ผิด'}</span></p>
      ${question.stem ? `<p lang="${question.stemLanguage ?? 'zh-CN'}">${question.stem}</p>` : ''}
      <p>คำตอบของคุณ <span lang="${question.language}">${selected}</span></p>
      <p><strong>เฉลย</strong> <span lang="${question.language}">${question.correct}</span> · ${question.explanation}</p>
      ${question.audio ? `<button class="filter" type="button" data-challenge-review-audio="${i}">🔊 ฟังโจทย์ข้อ ${i + 1}</button>` : ''}
    </li>`;
  });
  const summary = [
    listeningTotal ? `ฟัง ${score.listen}/${listeningTotal}` : '',
    readingTotal ? `อ่าน ${score.read}/${readingTotal}` : '',
  ].filter(Boolean).join(' · ');
  const listRoute = challengeListRoute(topic);
  renderGameResult(document.querySelector('#challenge-question'), {
    correct: score.listen + score.read,
    total: questions.length,
    summary,
    replay: 'data-challenge-start',
    nextMode: `<a class="button plain" href="#${listRoute}" data-go="${listRoute}">เลือกหมวดข้อสอบ</a>`,
  });
  document.querySelector('#challenge-review').innerHTML = `<details class="challenge-review">
    <summary>ดูเฉลยทั้ง ${questions.length} ข้อ</summary>
    <ol>${review.join('')}</ol>
  </details>`;
}
