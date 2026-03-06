/* ============================================
   TypeBlitz — Core Typing Engine
   ============================================ */

import './style.css';

// ─── Word Bank (500 words) ──────────────────────────────────────────
const WORD_BANK = [
  "the","of","and","to","in","is","it","you","that","he",
  "was","for","on","are","with","his","they","at","be","this",
  "have","from","or","one","had","by","but","not","what","all",
  "were","we","when","your","can","said","there","each","which","she",
  "do","how","their","if","will","up","other","about","out","many",
  "then","them","these","so","some","her","would","make","like","has",
  "look","two","more","write","go","see","number","no","way","could",
  "people","my","than","first","water","been","call","who","oil","its",
  "now","find","long","down","day","did","get","come","made","after",
  "back","only","round","man","year","came","show","every","good","me",
  "give","our","under","name","very","through","just","form","sentence","great",
  "think","say","help","low","line","differ","turn","cause","much","mean",
  "before","move","right","boy","old","too","same","tell","does","set",
  "three","want","air","well","also","play","small","end","put","home",
  "read","hand","port","large","spell","add","even","land","here","must",
  "big","high","such","follow","act","why","ask","men","change","went",
  "light","kind","off","need","house","picture","try","us","again","animal",
  "point","mother","world","near","build","self","earth","father","head","stand",
  "own","page","should","country","found","answer","school","grow","study","still",
  "learn","plant","cover","food","sun","four","between","state","keep","eye",
  "never","last","let","thought","city","tree","cross","farm","hard","start",
  "might","story","saw","far","sea","draw","left","late","run","while",
  "press","close","night","real","life","few","north","open","seem","together",
  "next","white","children","begin","got","walk","example","ease","paper","group",
  "always","music","those","both","mark","often","letter","until","mile","river",
  "car","feet","care","second","book","carry","took","science","eat","room",
  "friend","began","idea","fish","mountain","stop","once","base","hear","horse",
  "cut","sure","watch","color","face","wood","main","enough","plain","girl",
  "usual","young","ready","above","ever","red","list","though","feel","talk",
  "bird","soon","body","dog","family","direct","pose","leave","song","measure",
  "door","product","black","short","numeral","class","wind","question","happen","complete",
  "ship","area","half","rock","order","fire","south","problem","piece","told",
  "knew","pass","since","top","whole","king","space","heard","best","hour",
  "better","true","during","hundred","five","remember","step","early","hold","west",
  "ground","interest","reach","fast","verb","sing","listen","six","table","travel",
  "less","morning","ten","simple","several","vowel","toward","war","lay","against",
  "pattern","slow","center","love","person","money","serve","appear","road","map",
  "rain","rule","govern","pull","cold","notice","voice","unit","power","town",
  "fine","certain","fly","fall","lead","cry","dark","machine","note","wait",
  "plan","figure","star","box","noun","field","rest","correct","able","pound",
  "done","beauty","drive","stood","contain","front","teach","week","final","gave",
  "green","quick","develop","ocean","warm","free","minute","strong","special","mind",
  "behind","clear","tail","produce","fact","street","inch","multiply","nothing","course",
  "stay","wheel","full","force","blue","object","decide","surface","deep","moon",
  "island","foot","system","busy","test","record","boat","common","gold","possible",
  "plane","stead","dry","wonder","laugh","thousand","ago","ran","check","game",
  "shape","equate","hot","miss","brought","heat","snow","tire","bring","yes",
  "distant","fill","east","paint","language","among","grand","ball","yet","wave",
  "drop","heart","am","present","heavy","dance","engine","position","arm","wide",
  "sail","material","size","vary","settle","speak","weight","general","ice","matter",
  "circle","pair","include","divide","syllable","felt","perhaps","pick","sudden","count",
];

// ─── Config ─────────────────────────────────────────────────────────
const WORDS_PER_TEST = 80; // generate more than needed
let testDuration = 30;     // default seconds

// ─── State ──────────────────────────────────────────────────────────
let words = [];
let currentWordIndex = 0;
let currentCharIndex = 0;
let correctWords = 0;
let incorrectWords = 0;
let totalCharsTyped = 0;
let isTestActive = false;
let isTestFinished = false;
let isCountingDown = false;
let timerInterval = null;
let timeLeft = testDuration;
let startTime = null;

// ─── DOM Elements ───────────────────────────────────────────────────
const wordsContainer   = document.getElementById('words-container');
const typingInput      = document.getElementById('typing-input');
const timerDisplay     = document.getElementById('timer');
const wpmDisplay       = document.getElementById('wpm');
const accuracyDisplay  = document.getElementById('accuracy');
const correctDisplay   = document.getElementById('correct-words');
const restartBtn       = document.getElementById('restart-btn');
const tryAgainBtn      = document.getElementById('try-again-btn');
const resultsOverlay   = document.getElementById('results-overlay');
const countdownOverlay = document.getElementById('countdown-overlay');
const countdownNumber  = document.getElementById('countdown-number');
const statTimer        = document.getElementById('stat-timer');
const durationBtns     = document.querySelectorAll('.btn-duration');

// Result elements
const resultWpm        = document.getElementById('result-wpm');
const resultAccuracy   = document.getElementById('result-accuracy');
const resultCorrect    = document.getElementById('result-correct');
const resultWrong      = document.getElementById('result-wrong');
const resultChars      = document.getElementById('result-chars');
const resultTime       = document.getElementById('result-time');

// ─── Generate Random Words ──────────────────────────────────────────
function generateWords() {
  const result = [];
  for (let i = 0; i < WORDS_PER_TEST; i++) {
    const randomIndex = Math.floor(Math.random() * WORD_BANK.length);
    result.push(WORD_BANK[randomIndex]);
  }
  return result;
}

// ─── Render Words ───────────────────────────────────────────────────
function renderWords() {
  wordsContainer.innerHTML = '';
  words.forEach((word, wIndex) => {
    const wordSpan = document.createElement('span');
    wordSpan.classList.add('word');
    if (wIndex === 0) wordSpan.classList.add('current');

    word.split('').forEach((char) => {
      const charSpan = document.createElement('span');
      charSpan.classList.add('char');
      charSpan.textContent = char;
      wordSpan.appendChild(charSpan);
    });

    wordsContainer.appendChild(wordSpan);
  });

  // Set first char as current
  const firstWord = wordsContainer.querySelector('.word.current');
  if (firstWord && firstWord.children[0]) {
    firstWord.children[0].classList.add('current');
  }
}

// ─── Countdown ──────────────────────────────────────────────────────
function runCountdown() {
  return new Promise((resolve) => {
    isCountingDown = true;
    typingInput.disabled = true;
    countdownOverlay.classList.remove('hidden');

    const steps = ['3', '2', '1', 'GO!'];
    let i = 0;

    function showNext() {
      if (i >= steps.length) {
        countdownOverlay.classList.add('hidden');
        isCountingDown = false;
        typingInput.disabled = false;
        typingInput.focus();
        resolve();
        return;
      }
      // Reset animation by re-creating the element content
      countdownNumber.classList.remove('fade-out');
      countdownNumber.textContent = steps[i];
      // Force reflow to restart animation
      void countdownNumber.offsetWidth;
      countdownNumber.style.animation = 'none';
      void countdownNumber.offsetWidth;
      countdownNumber.style.animation = '';

      i++;
      setTimeout(showNext, 700);
    }

    showNext();
  });
}

// ─── Start Test ─────────────────────────────────────────────────────
function startTest() {
  isTestActive = true;
  startTime = Date.now();
  timeLeft = testDuration;
  timerDisplay.textContent = timeLeft;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;

    // Timer warning colors
    statTimer.classList.remove('warning', 'danger');
    if (timeLeft <= 10) {
      statTimer.classList.add('danger');
    } else if (timeLeft <= 20) {
      statTimer.classList.add('warning');
    }

    // Update live stats
    updateLiveStats();

    if (timeLeft <= 0) {
      endTest();
    }
  }, 1000);
}

// ─── End Test ───────────────────────────────────────────────────────
function endTest() {
  isTestActive = false;
  isTestFinished = true;
  clearInterval(timerInterval);
  typingInput.disabled = true;

  const elapsed = testDuration; // full duration
  const wpm = Math.round((correctWords / elapsed) * 60);
  const totalWords = correctWords + incorrectWords;
  const accuracy = totalWords > 0 ? Math.round((correctWords / totalWords) * 100) : 0;

  // Populate results
  resultWpm.textContent = wpm;
  resultAccuracy.textContent = accuracy + '%';
  resultCorrect.textContent = correctWords;
  resultWrong.textContent = incorrectWords;
  resultChars.textContent = totalCharsTyped;
  resultTime.textContent = testDuration;

  // Show modal
  resultsOverlay.classList.remove('hidden');
}

// ─── Update Live Stats ──────────────────────────────────────────────
function updateLiveStats() {
  const elapsed = (Date.now() - startTime) / 1000;
  const wpm = elapsed > 0 ? Math.round((correctWords / elapsed) * 60) : 0;
  const totalWords = correctWords + incorrectWords;
  const accuracy = totalWords > 0 ? Math.round((correctWords / totalWords) * 100) : 100;

  wpmDisplay.textContent = wpm;
  accuracyDisplay.textContent = accuracy;
  correctDisplay.textContent = correctWords;
}

// ─── Scroll Current Word Into View ──────────────────────────────────
function scrollToCurrentWord() {
  const currentWordEl = wordsContainer.querySelector('.word.current');
  if (currentWordEl) {
    const container = document.getElementById('sentence-display');
    const containerRect = container.getBoundingClientRect();
    const wordRect = currentWordEl.getBoundingClientRect();

    if (wordRect.top > containerRect.top + containerRect.height * 0.65) {
      container.scrollTop += wordRect.top - containerRect.top - containerRect.height * 0.35;
    }
  }
}

// ─── Handle Typing ──────────────────────────────────────────────────
function handleInput(e) {
  if (isTestFinished || isCountingDown) return;

  // Start countdown + timer on first keypress
  if (!isTestActive) {
    // Save the first typed value, clear input, run countdown, then restore & start
    const firstValue = typingInput.value;
    typingInput.value = '';
    runCountdown().then(() => {
      typingInput.value = firstValue;
      startTest();
      // Re-trigger input handling with the restored value
      handleInput(null);
    });
    return;
  }

  const inputValue = typingInput.value;
  const wordElements = wordsContainer.querySelectorAll('.word');
  const currentWordEl = wordElements[currentWordIndex];
  const expectedWord = words[currentWordIndex];

  if (!currentWordEl) return;

  const chars = currentWordEl.querySelectorAll('.char:not(.extra)');

  // Check if Space was pressed (word submission)
  if (inputValue.endsWith(' ')) {
    const typedWord = inputValue.trim();
    totalCharsTyped += typedWord.length + 1; // +1 for space

    if (typedWord === expectedWord) {
      // ✅ Correct word
      correctWords++;
      currentWordEl.classList.remove('current');
      currentWordEl.classList.add('correct');
      // Color all chars green
      chars.forEach(c => {
        c.classList.remove('current', 'incorrect');
        c.classList.add('correct');
      });
    } else {
      // ❌ Incorrect word
      incorrectWords++;
      currentWordEl.classList.remove('current');
      currentWordEl.classList.add('incorrect');
    }

    // Remove any extra chars
    currentWordEl.querySelectorAll('.char.extra').forEach(c => c.remove());

    // Move to next word
    currentWordIndex++;
    currentCharIndex = 0;
    typingInput.value = '';

    // If we've exhausted words, generate more
    if (currentWordIndex >= words.length) {
      const newWords = generateWords();
      words = words.concat(newWords);
      // Render the new words
      newWords.forEach((word) => {
        const wordSpan = document.createElement('span');
        wordSpan.classList.add('word');
        word.split('').forEach((char) => {
          const charSpan = document.createElement('span');
          charSpan.classList.add('char');
          charSpan.textContent = char;
          wordSpan.appendChild(charSpan);
        });
        wordsContainer.appendChild(wordSpan);
      });
    }

    // Set new current word
    const nextWordEl = wordElements[currentWordIndex] || wordsContainer.querySelectorAll('.word')[currentWordIndex];
    if (nextWordEl) {
      nextWordEl.classList.add('current');
      if (nextWordEl.children[0]) {
        nextWordEl.children[0].classList.add('current');
      }
    }

    updateLiveStats();
    scrollToCurrentWord();
    return;
  }

  // Character-by-character highlighting
  const typedChars = inputValue.split('');
  currentCharIndex = typedChars.length;

  // Reset all chars in current word
  chars.forEach(c => {
    c.classList.remove('correct', 'incorrect', 'current');
  });
  // Remove extra chars
  currentWordEl.querySelectorAll('.char.extra').forEach(c => c.remove());

  // Highlight typed characters
  typedChars.forEach((typedChar, i) => {
    if (i < chars.length) {
      if (typedChar === expectedWord[i]) {
        chars[i].classList.add('correct');
      } else {
        chars[i].classList.add('incorrect');
      }
    } else {
      // Extra character beyond word length
      const extraSpan = document.createElement('span');
      extraSpan.classList.add('char', 'extra', 'incorrect');
      extraSpan.textContent = typedChar;
      currentWordEl.appendChild(extraSpan);
    }
  });

  // Mark next untyped char as current
  if (currentCharIndex < chars.length) {
    chars[currentCharIndex].classList.add('current');
  }
}

// ─── Reset / Restart ────────────────────────────────────────────────
function resetTest() {
  clearInterval(timerInterval);
  isTestActive = false;
  isTestFinished = false;
  currentWordIndex = 0;
  currentCharIndex = 0;
  correctWords = 0;
  incorrectWords = 0;
  totalCharsTyped = 0;
  timeLeft = testDuration;
  startTime = null;

  timerDisplay.textContent = timeLeft;
  wpmDisplay.textContent = '0';
  accuracyDisplay.textContent = '100';
  correctDisplay.textContent = '0';
  statTimer.classList.remove('warning', 'danger');

  typingInput.value = '';
  typingInput.disabled = false;
  resultsOverlay.classList.add('hidden');

  words = generateWords();
  renderWords();

  // Scroll sentence display back to top
  document.getElementById('sentence-display').scrollTop = 0;

  typingInput.focus();
}

// ─── Event Listeners ────────────────────────────────────────────────
typingInput.addEventListener('input', handleInput);

restartBtn.addEventListener('click', resetTest);
tryAgainBtn.addEventListener('click', resetTest);

// Duration picker
durationBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    durationBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    testDuration = parseInt(btn.dataset.duration, 10);
    resetTest();
  });
});

// Tab + Enter quick restart
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    restartBtn.focus();
  }
  if (e.key === 'Enter' && document.activeElement === restartBtn) {
    resetTest();
  }
});

// Prevent losing focus on the input (click anywhere to refocus)
document.addEventListener('click', (e) => {
  if (!isTestFinished && !e.target.closest('.btn') && !e.target.closest('.btn-duration')) {
    typingInput.focus();
  }
});

// ─── Initialize ─────────────────────────────────────────────────────
words = generateWords();
renderWords();
typingInput.focus();
