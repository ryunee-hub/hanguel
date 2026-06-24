/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// --------------------------------------------------------------------------
// Core Game State
// --------------------------------------------------------------------------
let batteryCharge = 30; // Starts at 30% and goes up to 100%
let activeTab = 'sound-play'; // 'sound-play' | 'word-quiz' | 'card-matching'
let activeLetterType = 'consonant'; // 'consonant' | 'vowel'
let robotMode = 'robot'; // 'robot' | 'car'

// Vocabulary Bank for Games (Consonants)
const consonantData = {
  'ㄱ': { word: '기차', emoji: '🚂', desc: '칙칙폭폭 신나는 기차!' },
  'ㄴ': { word: '나비', emoji: '🦋', desc: '팔랑팔랑 예쁜 나비!' },
  'ㄷ': { word: '다람쥐', emoji: '🐿️', desc: '도토리를 좋아하는 다람쥐!' },
  'ㄹ': { word: '로봇', emoji: '🤖', desc: '안녕! 힘차고 착한 변신 로봇!' },
  'ㅁ': { word: '모자', emoji: '👒', desc: '머리에 쓰는 멋진 모자!' },
  'ㅂ': { word: '바나나', emoji: '🍌', desc: '달콤하고 노란 바나나!' },
  'ㅅ': { word: '사과', emoji: '🍎', desc: '아삭아삭 새콤달콤 사과!' },
  'ㅇ': { word: '아기', emoji: '👶', desc: '방긋방긋 웃는 귀여운 아기!' },
  'ㅈ': { word: '자동차', emoji: '🚗', desc: '부릉부릉 씽씽 달리는 자동차!' },
  'ㅊ': { word: '치즈', emoji: '🧀', desc: '쭉쭉 늘어나는 고소한 치즈!' },
  'ㅋ': { word: '코끼리', emoji: '🐘', desc: '코가 아주 길고 멋진 코끼리!' },
  'ㅌ': { word: '토끼', emoji: '🐰', desc: '깡충깡충 하얗고 귀여운 토끼!' },
  'ㅍ': { word: '포도', emoji: '🍇', desc: '알알이 달콤한 보랏빛 포도!' },
  'ㅎ': { word: '하늘', emoji: '☁️', desc: '두둥실 뭉게구름이 떠 있는 하늘!' }
};

// Vocabulary Bank (Vowels)
const vowelData = {
  'ㅏ': { word: '아기', emoji: '👶', desc: '방긋방긋 미소 짓는 귀여운 아기!' },
  'ㅑ': { word: '야구', emoji: '⚾', desc: '야구공을 힘차게 던져서 홈런!' },
  'ㅓ': { word: '어머니', emoji: '👩', desc: '나를 아주 많이 사랑해 주시는 엄마!' },
  'ㅕ': { word: '여우', emoji: '🦊', desc: '숲속에 사는 아주 똑똑한 갈색 여우!' },
  'ㅗ': { word: '오이', emoji: '🥒', desc: '수분이 가득하고 맛있는 초록색 오이!' },
  'ㅛ': { word: '요술봉', emoji: '🪄', desc: '뾰로롱! 무엇이든 변하는 신기한 요술봉!' },
  'ㅜ': { word: '우산', emoji: '☔', desc: '비가 올 때 쓰는 멋진 알록달록 우산!' },
  'ㅠ': { word: '유리구두', emoji: '👠', desc: '반짝반짝 신데렐라가 신은 유리구두!' },
  'ㅡ': { word: '으뜸', emoji: '👍', desc: '오늘도 우리 친구가 정말 최고야! 으뜸!' },
  'ㅣ': { word: '이불', emoji: '🛌', desc: '누우면 포근하고 잠이 잘 오는 아기 이불!' }
};

// Word Quiz Database
const quizData = [
  { word: '사과', emoji: '🍎', hint: '사 _', correct: '과', options: ['과', '나', '바'], hintSpeech: '아삭아삭 빨간 사과!' },
  { word: '나비', emoji: '🦋', hint: '나 _', correct: '비', options: ['비', '기', '차'], hintSpeech: '팔랑팔랑 춤추는 예쁜 나비!' },
  { word: '바나나', emoji: '🍌', hint: '바 나 _', correct: '나', options: ['나', '다', '사'], hintSpeech: '노랗고 달콤한 바나나!' },
  { word: '토끼', emoji: '🐰', hint: '토 _', correct: '끼', options: ['끼', '리', '토'], hintSpeech: '깡충깡충 귀여운 토끼!' },
  { word: '자동차', emoji: '🚗', hint: '자 _ 차', correct: '동', options: ['동', '람', '모'], hintSpeech: '부릉부릉 멋진 자동차!' },
  { word: '기차', emoji: '🚂', hint: '기 _', correct: '차', options: ['차', '치', '로'], hintSpeech: '칙칙폭폭 기다란 기차!' },
  { word: '모자', emoji: '👒', hint: '_ 자', correct: '모', options: ['모', '오', '우'], hintSpeech: '머리에 폭 쓰고 나들이 갈 때 쓰는 모자!' },
  { word: '우유', emoji: '🥛', hint: '우 _', correct: '유', options: ['유', '이', '아'], hintSpeech: '고소하고 하얀 건강 우유!' },
  { word: '사자', emoji: '🦁', hint: '_ 자', correct: '사', options: ['사', '바', '가'], hintSpeech: '어흥! 멋진 갈기를 지닌 사자!' },
  { word: '치즈', emoji: '🧀', hint: '치 _', correct: '즈', options: ['즈', '나', '늘'], hintSpeech: '냠냠 쩝쩝 고소한 노란 치즈!' }
];

let currentQuizIndex = 0;

// Card Matching Game State
let matchingCards = [];
let flippedCards = [];
let matchedPairsCount = 0;

// --------------------------------------------------------------------------
// Sound Synthesizer (Web Audio API)
// --------------------------------------------------------------------------
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playSound(type) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    const now = ctx.currentTime;

    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(450, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.08);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'success') {
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.07);
        gain.gain.setValueAtTime(0.15, now + idx * 0.07);
        gain.gain.linearRampToValueAtTime(0.01, now + idx * 0.07 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.3);
      });
    } else if (type === 'error') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.linearRampToValueAtTime(100, now + 0.25);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'win') {
      const melody = [523.25, 523.25, 659.25, 783.99, 1046.50];
      const durations = [0.1, 0.1, 0.1, 0.2, 0.6];
      const delays = [0, 0.12, 0.24, 0.36, 0.6];
      melody.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + delays[idx]);
        gain.gain.setValueAtTime(0.2, now + delays[idx]);
        gain.gain.linearRampToValueAtTime(0.01, now + delays[idx] + durations[idx]);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + delays[idx]);
        osc.stop(now + delays[idx] + durations[idx] + 0.05);
      });
    } else if (type === 'transform') {
      // Transforming robot/car mechanical sound sweep
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      const gain2 = ctx.createGain();
      
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(120, now);
      osc1.frequency.linearRampToValueAtTime(900, now + 0.15);
      osc1.frequency.linearRampToValueAtTime(350, now + 0.3);
      osc1.frequency.linearRampToValueAtTime(1100, now + 0.5);
      
      osc2.type = 'square';
      osc2.frequency.setValueAtTime(350, now);
      osc2.frequency.exponentialRampToValueAtTime(950, now + 0.4);
      
      gain1.gain.setValueAtTime(0.15, now);
      gain1.gain.linearRampToValueAtTime(0.01, now + 0.5);
      gain2.gain.setValueAtTime(0.08, now);
      gain2.gain.linearRampToValueAtTime(0.01, now + 0.5);
      
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      
      osc1.start(now);
      osc1.stop(now + 0.5);
      osc2.start(now);
      osc2.stop(now + 0.5);
    }
  } catch (err) {
    console.warn('Audio synthesis not initialized or blocked:', err);
  }
}

// --------------------------------------------------------------------------
// Web Speech API (Text-to-Speech)
// --------------------------------------------------------------------------
let isRobotSpeaking = false;

function robotSpeak(text) {
  if (!('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported in this browser.');
    return;
  }

  // Cancel any active speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ko-KR';

  // Find high-quality Korean voice
  const voices = window.speechSynthesis.getVoices();
  const koVoice = voices.find(v => v.lang.includes('ko') || v.lang.includes('KO'));
  if (koVoice) {
    utterance.voice = koVoice;
  }

  // Speed updated: standard natural rate (around 1.0) for responsive kids flow
  utterance.rate = 1.0; 
  utterance.pitch = 1.35; // friendly cute tone

  // Interactive callbacks to animate mouth and body
  utterance.onstart = () => {
    isRobotSpeaking = true;
    const robotMouth = document.getElementById('robot-mouth');
    const carHeadlight = document.getElementById('car-headlight-glow');
    if (robotMouth) robotMouth.classList.add('mouth-talking');
    if (carHeadlight) carHeadlight.classList.add('scale-150', 'bg-yellow-200');
    
    document.getElementById('robot-speech-text').innerText = text;
  };

  utterance.onend = () => {
    isRobotSpeaking = false;
    const robotMouth = document.getElementById('robot-mouth');
    const carHeadlight = document.getElementById('car-headlight-glow');
    if (robotMouth) robotMouth.classList.remove('mouth-talking');
    if (carHeadlight) carHeadlight.classList.remove('scale-150', 'bg-yellow-200');
  };

  utterance.onerror = () => {
    isRobotSpeaking = false;
    const robotMouth = document.getElementById('robot-mouth');
    const carHeadlight = document.getElementById('car-headlight-glow');
    if (robotMouth) robotMouth.classList.remove('mouth-talking');
    if (carHeadlight) carHeadlight.classList.remove('scale-150', 'bg-yellow-200');
  };

  window.speechSynthesis.speak(utterance);
}

// --------------------------------------------------------------------------
// Transforming Robot Control (Transformers-style)
// --------------------------------------------------------------------------
function toggleRobotMode() {
  playSound('transform');
  
  const transformBtn = document.getElementById('btn-transform');
  const robotVisual = document.getElementById('robot-visual-wrapper');
  const carVisual = document.getElementById('car-visual-wrapper');
  const modeBadge = document.getElementById('robot-mode-badge');

  if (robotMode === 'robot') {
    robotMode = 'car';
    transformBtn.innerHTML = "🤖 로봇으로 변신하기!";
    transformBtn.className = "bouncy-btn mt-3 px-6 py-2 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-full font-bold shadow-md cursor-pointer text-sm font-jua flex items-center gap-1.5";
    
    robotVisual.classList.add('hidden');
    carVisual.classList.remove('hidden');
    
    modeBadge.innerText = "스포츠카 모드 🚗";
    modeBadge.className = "bg-amber-100 text-amber-600 font-bold text-lg px-4 py-1.5 rounded-full font-jua";

    setRobotMood('normal');
    robotSpeak("슈우웅 철컥! 번개보다 빠른 빨간색 멋진 스포츠카 모드로 변신 완료! 부릉부릉 씽씽 달려볼까?");
  } else {
    robotMode = 'robot';
    transformBtn.innerHTML = "🚗 자동차로 변신하기!";
    transformBtn.className = "bouncy-btn mt-3 px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-bold shadow-md cursor-pointer text-sm font-jua flex items-center gap-1.5";
    
    robotVisual.classList.remove('hidden');
    carVisual.classList.add('hidden');

    modeBadge.innerText = "트랜스포머 로봇 모드 🤖";
    modeBadge.className = "bg-rose-100 text-[#FF7E67] font-bold text-lg px-4 py-1.5 rounded-full font-jua";

    setRobotMood('excited');
    robotSpeak("트랜스포머 파워 변신! 웅장하고 용감한 수호 로봇 모드 완료! 한글을 지키러 가자! 삐리비빕!");
  }
}

// --------------------------------------------------------------------------
// Robot Face & Mood Control
// --------------------------------------------------------------------------
function setRobotMood(mood) {
  const eyes = document.getElementById('robot-eyes');
  const cheeks = document.getElementById('robot-cheeks');
  const body = document.getElementById('robot-body');

  if (!eyes || !cheeks || !body) return;

  // Reset helper classes
  body.classList.remove('robot-dance');
  cheeks.classList.add('opacity-0');
  cheeks.classList.remove('opacity-80', 'bg-pink-400');

  let eyesSVG = '';

  switch (mood) {
    case 'happy':
      eyesSVG = `
        <div class="flex justify-around w-full px-6">
          <svg class="w-10 h-10 text-cyan-400" fill="none" stroke="currentColor" stroke-width="6" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7" />
          </svg>
          <svg class="w-10 h-10 text-cyan-400" fill="none" stroke="currentColor" stroke-width="6" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </div>
      `;
      cheeks.classList.remove('opacity-0');
      cheeks.classList.add('opacity-80', 'bg-pink-400');
      break;

    case 'excited':
      eyesSVG = `
        <div class="flex justify-around w-full px-6 star-glow">
          <span class="text-3xl text-yellow-300">★</span>
          <span class="text-3xl text-yellow-300">★</span>
        </div>
      `;
      body.classList.add('robot-dance');
      cheeks.classList.remove('opacity-0');
      cheeks.classList.add('opacity-80', 'bg-pink-400');
      break;

    case 'thinking':
      eyesSVG = `
        <div class="flex justify-around w-full px-8">
          <div class="w-8 h-2 bg-cyan-300 rounded-full"></div>
          <div class="w-8 h-2 bg-cyan-300 rounded-full"></div>
        </div>
      `;
      break;

    case 'sad':
      eyesSVG = `
        <div class="flex justify-around w-full px-6">
          <svg class="w-10 h-10 text-cyan-500" fill="none" stroke="currentColor" stroke-width="6" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
          <svg class="w-10 h-10 text-cyan-500" fill="none" stroke="currentColor" stroke-width="6" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      `;
      break;

    case 'normal':
    default:
      eyesSVG = `
        <div class="flex justify-around w-full px-8 eye-blink">
          <div class="w-6 h-6 bg-cyan-300 rounded-full shadow-[0_0_10px_#22d3ee]"></div>
          <div class="w-6 h-6 bg-cyan-300 rounded-full shadow-[0_0_10px_#22d3ee]"></div>
        </div>
      `;
      break;
  }

  eyes.innerHTML = eyesSVG;
}

// --------------------------------------------------------------------------
// Battery System & Powering Up
// --------------------------------------------------------------------------
function updateBatteryDisplay(amount) {
  batteryCharge = Math.max(0, Math.min(100, batteryCharge + amount));
  
  const batteryBar = document.getElementById('battery-bar');
  const batteryPct = document.getElementById('battery-percent');
  const batteryText = document.getElementById('battery-text');

  if (!batteryBar || !batteryPct || !batteryText) return;

  batteryBar.style.width = `${batteryCharge}%`;
  batteryPct.innerText = `${batteryCharge}%`;

  if (batteryCharge < 40) {
    batteryBar.className = "h-full bg-red-500 rounded-full transition-all duration-500";
    batteryText.innerText = "초롱이가 배고파요..🔋 냠냠 글자를 눌러 에너지를 모아주세요!";
  } else if (batteryCharge < 80) {
    batteryBar.className = "h-full bg-yellow-400 rounded-full transition-all duration-500";
    batteryText.innerText = "배터리 파워 충전 중..⚡ 변신 카봇 파워가 솟아나요!";
  } else {
    batteryBar.className = "h-full bg-emerald-500 rounded-full transition-all duration-500";
    batteryText.innerText = "배터리 100%! 완벽한 트랜스포머 파워 장착 완료! ✨";
  }

  if (batteryCharge === 100) {
    triggerGrandCelebration();
  }
}

function triggerGrandCelebration() {
  playSound('win');
  setRobotMood('excited');
  
  if (typeof confetti === 'function') {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
    }, 250);
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });
    }, 400);
  }

  document.getElementById('celebration-modal').classList.remove('hidden');
  document.getElementById('celebration-modal').classList.add('flex');

  robotSpeak("와아! 내 변신 로봇 배터리가 100% 가득 찼어! 대단해! 너는 우주 최고 최강의 한글 수호 천사야! 삐리비빕!");
}

function closeCelebrationModal() {
  playSound('click');
  document.getElementById('celebration-modal').classList.add('hidden');
  document.getElementById('celebration-modal').classList.remove('flex');
  batteryCharge = 40;
  updateBatteryDisplay(0);
  setRobotMood('normal');
}

// --------------------------------------------------------------------------
// Tab Routing & Initialization
// --------------------------------------------------------------------------
function switchTab(tabName) {
  playSound('click');
  activeTab = tabName;

  const tabs = ['sound-play', 'word-quiz', 'card-matching'];
  tabs.forEach(t => {
    const btn = document.getElementById(`tab-btn-${t}`);
    if (btn) {
      if (t === tabName) {
        btn.className = "px-6 py-3 bg-white text-rose-500 rounded-full font-bold shadow-md transform -translate-y-1 transition-all duration-300 font-jua text-lg";
      } else {
        btn.className = "px-6 py-3 text-rose-100 hover:text-white rounded-full font-bold hover:bg-rose-600 transition-all duration-300 font-jua text-lg";
      }
    }
  });

  document.getElementById('view-sound-play').classList.add('hidden');
  document.getElementById('view-word-quiz').classList.add('hidden');
  document.getElementById('view-card-matching').classList.add('hidden');

  if (tabName === 'sound-play') {
    document.getElementById('view-sound-play').classList.remove('hidden');
    robotSpeak("재미있는 글자판 놀이 시간이야! 자음과 모음을 꾹꾹 눌러보자!");
    setRobotMood('normal');
  } else if (tabName === 'word-quiz') {
    document.getElementById('view-word-quiz').classList.remove('hidden');
    loadQuizQuestion();
  } else if (tabName === 'card-matching') {
    document.getElementById('view-card-matching').classList.remove('hidden');
    initCardMatchingGame();
  }
}

// --------------------------------------------------------------------------
// Game 1: Letter Sound Play Logic (Supports Vowels & Consonants)
// --------------------------------------------------------------------------
function toggleLetterType(type) {
  playSound('click');
  activeLetterType = type;

  const btnConsonant = document.getElementById('btn-type-consonant');
  const btnVowel = document.getElementById('btn-type-vowel');

  if (type === 'consonant') {
    btnConsonant.className = "px-5 py-2.5 bg-[#FF7E67] text-white rounded-2xl font-jua text-lg shadow-md hover:bg-rose-600 transition-all duration-200 cursor-pointer";
    btnVowel.className = "px-5 py-2.5 bg-amber-50 text-amber-600 border-2 border-amber-200 rounded-2xl font-jua text-lg hover:bg-amber-100 transition-all duration-200 cursor-pointer";
    robotSpeak("자음 글자판 가동 완료! 멋진 한글 자음 소리를 들어봐!");
  } else {
    btnConsonant.className = "px-5 py-2.5 bg-rose-50 text-rose-600 border-2 border-rose-200 rounded-2xl font-jua text-lg hover:bg-[#FFEBE7] transition-all duration-200 cursor-pointer";
    btnVowel.className = "px-5 py-2.5 bg-[#FF7E67] text-white rounded-2xl font-jua text-lg shadow-md hover:bg-rose-600 transition-all duration-200 cursor-pointer";
    robotSpeak("모음 글자판 가동 완료! 소중한 한글 모음 소리를 들어봐!");
  }

  renderLetterBoard();
  
  // Clear preview card
  const cardContainer = document.getElementById('letter-display-card');
  cardContainer.innerHTML = `
    <div class="text-center">
      <span class="text-7xl block mb-2 animate-bounce">🦖</span>
      <h3 class="text-3xl font-jua text-rose-400">한글 대모험</h3>
      <p class="text-gray-500 font-bold font-gaegu text-lg mt-1">
        글자 버튼을 눌러보세요!
      </p>
    </div>
  `;
}

function renderLetterBoard() {
  const container = document.getElementById('letters-grid');
  if (!container) return;
  container.innerHTML = '';

  const activeData = activeLetterType === 'consonant' ? consonantData : vowelData;

  Object.keys(activeData).forEach(char => {
    const btn = document.createElement('button');
    btn.className = "bouncy-btn w-16 h-16 md:w-20 md:h-20 bg-amber-100 border-4 border-amber-300 rounded-2xl flex items-center justify-center text-3xl md:text-4xl text-amber-600 font-bold font-jua cartoon-shadow-sm cursor-pointer hover:bg-amber-50 active:scale-95";
    btn.innerHTML = char;
    btn.id = `letter-btn-${char}`;
    btn.onclick = () => selectLetter(char);
    container.appendChild(btn);
  });
}

function selectLetter(char) {
  playSound('click');
  const activeData = activeLetterType === 'consonant' ? consonantData : vowelData;
  const data = activeData[char];

  // Highlight active button
  Object.keys(activeData).forEach(c => {
    const btn = document.getElementById(`letter-btn-${c}`);
    if (btn) {
      btn.classList.remove('bg-rose-400', 'text-white', 'border-rose-500');
      btn.classList.add('bg-amber-100', 'text-amber-600', 'border-amber-300');
    }
  });

  const activeBtn = document.getElementById(`letter-btn-${char}`);
  if (activeBtn) {
    activeBtn.classList.remove('bg-amber-100', 'text-amber-600', 'border-amber-300');
    activeBtn.classList.add('bg-rose-400', 'text-white', 'border-rose-500');
  }

  // Update card display
  const cardContainer = document.getElementById('letter-display-card');
  cardContainer.innerHTML = `
    <div class="text-center transform scale-95 transition-all duration-300 animate-bounce">
      <span class="text-8xl md:text-9xl block mb-2">${data.emoji}</span>
      <h3 class="text-4xl md:text-5xl font-jua text-rose-500 mb-1">${data.word}</h3>
      <p class="text-lg md:text-xl text-gray-500 font-medium">${data.desc}</p>
    </div>
  `;

  // Charge battery
  updateBatteryDisplay(2);

  // Character reaction
  setRobotMood('happy');
  robotSpeak(`${char}! ${char}로 시작하는 단어는, ${data.word}! ${data.desc}`);
}

// --------------------------------------------------------------------------
// Game 2: Word Quiz Logic
// --------------------------------------------------------------------------
function loadQuizQuestion() {
  const currentQuiz = quizData[currentQuizIndex];
  
  setRobotMood('thinking');
  robotSpeak(`어떤 글자가 비어있을까? 그림을 보고 알맞은 정답 글자를 아래에서 골라줘! 귀여운 ${currentQuiz.hintSpeech}`);

  const quizCard = document.getElementById('quiz-question-card');
  quizCard.innerHTML = `
    <div class="text-center p-4">
      <div class="text-7xl md:text-8xl mb-4 animate-bounce duration-1000">${currentQuiz.emoji}</div>
      <div class="text-5xl md:text-6xl font-jua text-gray-700 tracking-widest flex items-center justify-center gap-4">
        ${currentQuiz.hint.split(' ').map(part => {
          if (part === '_') {
            return `<span id="quiz-blank" class="inline-block w-20 h-20 leading-[4.5rem] text-center border-4 border-dashed border-rose-400 bg-rose-50 text-rose-500 rounded-2xl animate-pulse">?</span>`;
          } else {
            return `<span>${part}</span>`;
          }
        }).join('')}
      </div>
    </div>
  `;

  const optionsContainer = document.getElementById('quiz-options-container');
  optionsContainer.innerHTML = '';

  const shuffledOptions = [...currentQuiz.options];

  shuffledOptions.forEach(option => {
    const btn = document.createElement('button');
    btn.className = "bouncy-btn text-3xl md:text-4xl font-jua w-20 h-20 md:w-24 md:h-24 bg-white border-4 border-emerald-300 rounded-3xl flex items-center justify-center text-emerald-600 cartoon-shadow cursor-pointer hover:bg-emerald-50 active:scale-95";
    btn.innerText = option;
    btn.onclick = () => submitQuizAnswer(option);
    optionsContainer.appendChild(btn);
  });

  document.getElementById('quiz-next-btn').classList.add('hidden');
}

function submitQuizAnswer(selectedOption) {
  const currentQuiz = quizData[currentQuizIndex];
  const blank = document.getElementById('quiz-blank');

  if (selectedOption === currentQuiz.correct) {
    playSound('success');
    setRobotMood('excited');

    if (blank) {
      blank.className = "inline-block w-20 h-20 leading-[4.5rem] text-center border-4 border-emerald-400 bg-emerald-50 text-emerald-500 rounded-2xl font-bold animate-bounce";
      blank.innerText = currentQuiz.correct;
    }

    if (typeof confetti === 'function') {
      confetti({
        particleCount: 45,
        spread: 45,
        origin: { y: 0.6 }
      });
    }

    updateBatteryDisplay(15);
    robotSpeak(`딩동댕! 대단해 친구야! 정답은 바로 '${currentQuiz.correct}' 였어. 완벽한 단어 완성! 짝짝짝!`);

    const optionBtns = document.getElementById('quiz-options-container').querySelectorAll('button');
    optionBtns.forEach(btn => btn.disabled = true);

    document.getElementById('quiz-next-btn').classList.remove('hidden');
  } else {
    playSound('error');
    setRobotMood('sad');
    robotSpeak(`어라라? '${selectedOption}'는 아쉽게도 정답이 아니야. 한 번 더 도전해봐!`);

    event.target.classList.add('animate-shake', 'bg-red-50', 'border-red-400', 'text-red-400');
    setTimeout(() => {
      event.target.classList.remove('animate-shake');
    }, 500);
  }
}

function loadNextQuiz() {
  playSound('click');
  currentQuizIndex = (currentQuizIndex + 1) % quizData.length;
  loadQuizQuestion();
}

// --------------------------------------------------------------------------
// Game 3: Card Matching Memory Game Logic (Combined Consonants & Vowels)
// --------------------------------------------------------------------------
function initCardMatchingGame() {
  matchedPairsCount = 0;
  flippedCards = [];
  
  // Choose random 3 words from combined set of consonants and vowels
  const allVocab = { ...consonantData, ...vowelData };
  const shuffledVocab = Object.values(allVocab).sort(() => 0.5 - Math.random());
  const selectedPairs = shuffledVocab.slice(0, 3);

  matchingCards = [];
  selectedPairs.forEach((pair, idx) => {
    matchingCards.push({
      id: `emoji-${idx}`,
      pairId: idx,
      type: 'emoji',
      content: pair.emoji,
      word: pair.word
    });
    matchingCards.push({
      id: `text-${idx}`,
      pairId: idx,
      type: 'text',
      content: pair.word,
      word: pair.word
    });
  });

  matchingCards.sort(() => 0.5 - Math.random());

  renderMatchingBoard();
  setRobotMood('normal');
  robotSpeak("한글 카드 짝맞추기 카드 놀이 출발! 그림과 매칭되는 알맞은 단어를 선택해줘!");
}

function renderMatchingBoard() {
  const container = document.getElementById('cards-matching-grid');
  if (!container) return;
  container.innerHTML = '';

  matchingCards.forEach((card, index) => {
    const cardEl = document.createElement('div');
    cardEl.className = "flip-card w-full h-28 md:h-32";
    cardEl.id = `card-${index}`;
    
    cardEl.innerHTML = `
      <div class="flip-card-inner w-full h-full" onclick="handleCardClick(${index})">
        <div class="flip-card-front">
          <span class="text-4xl">❓</span>
        </div>
        <div class="flip-card-back flex items-center justify-center p-2">
          ${card.type === 'emoji' 
            ? `<span class="text-5xl md:text-6xl">${card.content}</span>` 
            : `<span class="text-2.5xl md:text-3xl font-jua text-cyan-600">${card.content}</span>`
          }
        </div>
      </div>
    `;

    container.appendChild(cardEl);
  });
}

function handleCardClick(idx) {
  const selectedCardElement = document.getElementById(`card-${idx}`);
  if (!selectedCardElement || selectedCardElement.classList.contains('flipped') || flippedCards.length >= 2) {
    return;
  }

  playSound('click');
  selectedCardElement.classList.add('flipped');
  flippedCards.push({ index: idx, data: matchingCards[idx] });

  if (flippedCards.length === 2) {
    checkCardMatch();
  }
}

function checkCardMatch() {
  const [first, second] = flippedCards;

  if (first.data.pairId === second.data.pairId) {
    matchedPairsCount++;
    playSound('success');
    setRobotMood('happy');

    setTimeout(() => {
      document.getElementById(`card-${first.index}`).querySelector('.flip-card-back').classList.add('border-emerald-400', 'bg-emerald-50');
      document.getElementById(`card-${second.index}`).querySelector('.flip-card-back').classList.add('border-emerald-400', 'bg-emerald-50');
    }, 200);

    updateBatteryDisplay(15);
    robotSpeak(`와아! 정답이야! 그림 ${first.data.word} 와 글자 ${first.data.word}가 만났어!`);

    flippedCards = [];

    if (matchedPairsCount === 3) {
      setTimeout(() => {
        playSound('win');
        setRobotMood('excited');
        if (typeof confetti === 'function') {
          confetti({
            particleCount: 50,
            spread: 50
          });
        }
        robotSpeak("대단해! 단어 카드 짝맞추기를 모두 해결했어! 최고최고!");
      }, 800);
    }
  } else {
    playSound('error');
    setRobotMood('thinking');
    robotSpeak(`어라? 둘이 짝꿍이 아닌가 봐. 다시 한 번 기억해 보자!`);

    const firstCardEl = document.getElementById(`card-${first.index}`);
    const secondCardEl = document.getElementById(`card-${second.index}`);

    setTimeout(() => {
      if (firstCardEl) firstCardEl.classList.remove('flipped');
      if (secondCardEl) secondCardEl.classList.remove('flipped');
      flippedCards = [];
      setRobotMood('normal');
    }, 1500);
  }
}

// --------------------------------------------------------------------------
// Window Load: Initial Setup
// --------------------------------------------------------------------------
window.addEventListener('DOMContentLoaded', () => {
  renderLetterBoard();
  setRobotMood('normal');
  updateBatteryDisplay(0);

  // Attach button event handlers
  document.getElementById('tab-btn-sound-play').onclick = () => switchTab('sound-play');
  document.getElementById('tab-btn-word-quiz').onclick = () => switchTab('word-quiz');
  document.getElementById('tab-btn-card-matching').onclick = () => switchTab('card-matching');
  document.getElementById('quiz-next-btn').onclick = loadNextQuiz;
  document.getElementById('reset-matching-btn').onclick = initCardMatchingGame;
  document.getElementById('celebration-close-btn').onclick = closeCelebrationModal;

  // New Transforming handlers
  document.getElementById('btn-transform').onclick = toggleRobotMode;

  // New Vowel/Consonant toggles
  document.getElementById('btn-type-consonant').onclick = () => toggleLetterType('consonant');
  document.getElementById('btn-type-vowel').onclick = () => toggleLetterType('vowel');

  // Manual TTS speech repeater button
  document.getElementById('btn-repeat-speech').onclick = () => {
    playSound('click');
    const txt = document.getElementById('robot-speech-text').innerText;
    robotSpeak(txt);
  };

  // Welcome Greeting after brief delay
  setTimeout(() => {
    robotSpeak("안녕 친구들! 나는 한글을 지키는 멋진 트랜스포머 변신 로봇 초롱이야! 평소에는 귀여운 스포츠카지만, 한글 공부를 할 때는 웅장하고 강력한 로봇으로 변신해! 우리 같이 재미있게 한글을 배우고 나의 배터리를 힘차게 가득 충전해 주지 않을래? 삐리비빕!");
  }, 1000);
});
