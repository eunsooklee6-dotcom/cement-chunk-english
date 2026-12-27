// ============================================================
// 시멘트 & 청크 영어 — 메인 애플리케이션 로직 (100% 브라우저 동작)
// ============================================================

const STORAGE_KEY = "cement_chunk_english_state_v1";

// -------------------- 상태 관리 --------------------
const defaultState = {
  currentDay: 1,
  selectedVoice: "auto", // 사용자가 선택한 영어 음성 이름 (또는 "auto")
  quizCompleted: {},     // { [day]: true }
  quizBestScore: {},     // { [day]: number }
  shadowing: {},         // { [day]: { [chunkIdx]: 0..3 } }
  readingCompleted: {},  // { [day]: true }
  wordClicks: {},        // { [lowerWord]: { word, count, day } }
  writing: {}            // { [day]: { swap: ["","",""], fill: ["","",""], free: ["","","",""] } }
};

let state = loadState();
let activeTab = "home";
let activeWeekFilter = "all";
let ttsRate = 1.0;
let highlightEnabled = true;
let readingMode = "interleaved"; // 'interleaved' | 'stacked' | 'en-only'
let lastFocusedTextarea = null;

// 퀴즈 런타임 상태
let quizSession = {
  active: false,
  index: 0,
  score: 0,
  answered: false
};

let toastTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(defaultState),
      ...parsed
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    showToast("브라우저 저장 공간이 부족해 저장에 실패했어요.");
  }
}

function getDayData(dayNum) {
  return curriculumData.find((d) => d.day === dayNum) || curriculumData[0];
}

function isDayAvailable(dayNum) {
  return curriculumData.some((d) => d.day === dayNum);
}

// -------------------- 완료율 계산 --------------------
function getDayWritingState(dayNum) {
  if (!state.writing[dayNum]) {
    state.writing[dayNum] = {
      swap: ["", "", ""],
      fill: ["", "", ""],
      free: ["", "", "", ""]
    };
  }
  return state.writing[dayNum];
}

function countWrittenSentences(dayNum) {
  const w = getDayWritingState(dayNum);
  const all = [...w.swap, ...w.fill, ...w.free];
  return all.filter((text) => text.trim().length >= 3).length;
}

function isShadowingDone(dayNum) {
  const dayData = curriculumData.find((d) => d.day === dayNum);
  if (!dayData) return false;
  const counts = state.shadowing[dayNum] || {};
  return dayData.chunks.every((_, idx) => (counts[idx] || 0) >= 3);
}

function getDayStepFlags(dayNum) {
  const step1 = Boolean(state.quizCompleted[dayNum]) && isShadowingDone(dayNum);
  const step2 = Boolean(state.readingCompleted[dayNum]);
  const step3 = countWrittenSentences(dayNum) >= 5;
  const doneCount = [step1, step2, step3].filter(Boolean).length;
  return { step1, step2, step3, doneCount, allDone: doneCount === 3 };
}

function getOverallStats() {
  let totalStepsDone = 0;
  let completedDays = 0;
  const totalDays = curriculumRoadmap.length; // 28

  curriculumRoadmap.forEach((item) => {
    if (isDayAvailable(item.day)) {
      const flags = getDayStepFlags(item.day);
      totalStepsDone += flags.doneCount;
      if (flags.allDone) completedDays += 1;
    }
  });

  const percent = Math.round((totalStepsDone / (totalDays * 3)) * 100);
  return { completedDays, totalDays, percent };
}

// -------------------- 토스트 & 유틸 --------------------
function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("show");
  }, 2400);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function copyTextToClipboard(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast(successMsg),
      () => fallbackCopy(text, successMsg)
    );
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast(successMsg);
  } catch {
    showToast("복사에 실패했어요. 직접 선택해서 복사해 주세요.");
  }
  document.body.removeChild(ta);
}

// -------------------- Web Speech API (자연스러운 영어 음성 우선 선택) --------------------
const NOVELTY_VOICES = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Eddy|Flo|Fred|Good News|Grandma|Grandpa|Jester|Junior|Kathy|Organ|Ralph|Reed|Rocko|Sandy|Shelley|Superstar|Trinoids|Whisper|Wobble|Zarvox/i;

let cachedEnglishVoices = [];

function scoreVoiceNaturalness(voice) {
  let score = 0;
  const name = voice.name || "";
  const lang = (voice.lang || "").toLowerCase();

  if (NOVELTY_VOICES.test(name)) return -100;
  if (lang === "en-us" || lang === "en_us") score += 40;
  else if (lang === "en-gb" || lang === "en_gb") score += 28;
  else if (lang.startsWith("en")) score += 15;
  else return -200;

  // 고품질 자연어 음성 가산점 (Chrome Google / Edge Natural / Apple Premium·Enhanced·Siri)
  if (/Natural|Online/i.test(name)) score += 60;
  if (/Premium/i.test(name)) score += 55;
  if (/Enhanced/i.test(name)) score += 45;
  if (/Google US English/i.test(name)) score += 50;
  if (/Google UK English/i.test(name)) score += 42;
  if (/Siri/i.test(name)) score += 48;
  if (/^(Ava|Zoe|Samantha|Allison|Nicky|Aaron|Evan|Jenny|Aria|Guy|Joelle|Stephanie)\b/i.test(name)) score += 32;
  if (!voice.localService) score += 10; // 클라우드 고품질 음성 우대

  return score;
}

function refreshVoiceList() {
  if (!("speechSynthesis" in window)) return;
  const all = window.speechSynthesis.getVoices() || [];
  cachedEnglishVoices = all
    .filter((v) => (v.lang || "").toLowerCase().startsWith("en") && !NOVELTY_VOICES.test(v.name || ""))
    .sort((a, b) => scoreVoiceNaturalness(b) - scoreVoiceNaturalness(a));

  const selectEl = document.getElementById("voice-select");
  if (!selectEl) return;

  const bestName = cachedEnglishVoices[0] ? cachedEnglishVoices[0].name : "";
  const autoLabel = bestName ? `자동 추천 (${bestName})` : "자동 (가장 자연스러운 목소리)";

  selectEl.innerHTML =
    `<option value="auto">${escapeHtml(autoLabel)}</option>` +
    cachedEnglishVoices
      .slice(0, 15)
      .map((v) => {
        const tag = (v.lang || "").replace("_", "-");
        return `<option value="${escapeHtml(v.name)}">${escapeHtml(v.name)} (${escapeHtml(tag)})</option>`;
      })
      .join("");

  if (state.selectedVoice && [...selectEl.options].some((o) => o.value === state.selectedVoice)) {
    selectEl.value = state.selectedVoice;
  } else {
    selectEl.value = "auto";
  }
}

function getPreferredVoice() {
  if (cachedEnglishVoices.length === 0) refreshVoiceList();
  if (state.selectedVoice && state.selectedVoice !== "auto") {
    const picked = cachedEnglishVoices.find((v) => v.name === state.selectedVoice);
    if (picked) return picked;
  }
  return cachedEnglishVoices[0] || null;
}

let activeAudioPlayer = null;

function speakEnglish(text, rate = ttsRate) {
  const norm = String(text || "").trim().replace(/\s+/g, " ");
  if (!norm) return;

  // 기존 재생 중지
  if (activeAudioPlayer) {
    activeAudioPlayer.pause();
    activeAudioPlayer.currentTime = 0;
    activeAudioPlayer = null;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  // 1) 사전 생성된 AI 원어민 MP3 음성이 있으면 우선 재생
  const audioSrc = typeof AUDIO_MANIFEST !== "undefined" ? AUDIO_MANIFEST[norm] : null;
  if (audioSrc) {
    const audio = new Audio(audioSrc);
    audio.playbackRate = rate;
    activeAudioPlayer = audio;
    audio.play().catch(() => {
      fallbackSpeakTTS(norm, rate);
    });
    return;
  }

  // 2) 생존 단어장 개별 단어 등은 브라우저 TTS로 폴백
  fallbackSpeakTTS(norm, rate);
}

function fallbackSpeakTTS(text, rate) {
  if (!("speechSynthesis" in window)) {
    showToast("이 브라우저는 음성 읽기를 지원하지 않아요.");
    return;
  }
  const utter = new SpeechSynthesisUtterance(text);
  const voice = getPreferredVoice();
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang || "en-US";
  } else {
    utter.lang = "en-US";
  }
  utter.rate = rate === 1.0 ? 0.95 : rate;
  utter.pitch = 1.0;
  window.speechSynthesis.speak(utter);
}

// -------------------- 헤더 & 탭 전환 --------------------
function updateHeader() {
  const dayData = getDayData(state.currentDay);
  document.getElementById("header-day-num").textContent = dayData.day;
  document.getElementById("header-day-title").textContent = dayData.title;

  const survivedCount = getSurvivedWords().length;
  document.getElementById("header-wordbook-count").textContent = survivedCount;
}

function switchTab(tabName) {
  activeTab = tabName;

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.tab === tabName);
  });

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.target === tabName);
  });

  if (tabName === "home") renderHome();
  if (tabName === "quiz") renderQuizAndShadowing();
  if (tabName === "reading") renderReadingTab();
  if (tabName === "writing") renderWritingTab();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectDay(dayNum) {
  if (!isDayAvailable(dayNum)) {
    showToast(`DAY ${dayNum} 콘텐츠는 곧 업데이트될 예정이에요!`);
    return;
  }
  quizSession.active = false;
  state.currentDay = dayNum;
  saveState();
  updateHeader();
  renderHome();
  showToast(`DAY ${dayNum} 학습으로 전환했어요!`);
}

// ==================== TAB 0: 홈 렌더링 ====================
function renderHome() {
  updateHeader();
  const dayData = getDayData(state.currentDay);
  const overall = getOverallStats();
  const dayFlags = getDayStepFlags(dayData.day);

  // 상단 진행률 카드
  document.getElementById("overall-progress-pct").textContent = `${overall.percent}%`;
  document.getElementById("overall-progress-bar").style.width = `${overall.percent}%`;
  document.getElementById("overall-completed-days").textContent =
    `완료한 DAY: ${overall.completedDays} / ${overall.totalDays}일`;
  document.getElementById("current-day-progress-text").textContent =
    `DAY ${dayData.day} 진행: ${dayFlags.doneCount} / 3단계`;

  // 오늘의 목표 요약
  document.getElementById("summary-day-heading").textContent =
    `DAY ${dayData.day} · ${dayData.title}`;

  const cementList = document.getElementById("home-cement-list");
  cementList.innerHTML = dayData.cementDetails
    .map(
      (c) => `
      <div class="cement-card">
        <div class="cement-word">${escapeHtml(c.word)}</div>
        <div class="cement-role">${escapeHtml(c.role)}</div>
        <div class="cement-tip">${escapeHtml(c.tip)}</div>
      </div>
    `
    )
    .join("");

  const chunkList = document.getElementById("home-chunk-list");
  chunkList.innerHTML = dayData.chunks
    .map(
      (ch) => `
      <div class="chunk-pill">
        <strong>${escapeHtml(ch.en)}</strong>
        <span>${escapeHtml(ch.ko)}</span>
      </div>
    `
    )
    .join("");

  const stepStatus = document.getElementById("home-step-status");
  stepStatus.innerHTML = `
    <button type="button" class="step-status-item ${dayFlags.step1 ? "done" : ""}" data-jump="quiz">
      ${dayFlags.step1 ? "✅" : "⚡"} 1. 퀴즈·쉐도잉
    </button>
    <button type="button" class="step-status-item ${dayFlags.step2 ? "done" : ""}" data-jump="reading">
      ${dayFlags.step2 ? "✅" : "📖"} 2. 좌영우한
    </button>
    <button type="button" class="step-status-item ${dayFlags.step3 ? "done" : ""}" data-jump="writing">
      ${dayFlags.step3 ? "✅" : "✍️"} 3. 문장 조립
    </button>
  `;

  stepStatus.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.jump));
  });

  // DAY 1~28 카드 그리드
  renderDayGrid();
}

function renderDayGrid() {
  const grid = document.getElementById("day-grid");
  const filtered = curriculumRoadmap.filter(
    (item) => activeWeekFilter === "all" || String(item.week) === String(activeWeekFilter)
  );

  grid.innerHTML = filtered
    .map((item) => {
      const available = isDayAvailable(item.day);
      const isActive = item.day === state.currentDay;
      const flags = available ? getDayStepFlags(item.day) : null;

      let badgeHtml = `<span class="day-badge soon">준비 중</span>`;
      if (available) {
        if (flags.allDone) {
          badgeHtml = `<span class="day-badge done">완료</span>`;
        } else if (flags.doneCount > 0) {
          badgeHtml = `<span class="day-badge">${flags.doneCount}/3</span>`;
        } else {
          badgeHtml = `<span class="day-badge">학습 가능</span>`;
        }
      }

      return `
        <button type="button"
          class="day-card ${isActive ? "active" : ""} ${available ? "" : "locked"}"
          data-day="${item.day}">
          <div class="day-card-top">
            <span class="day-num">DAY ${item.day}</span>
            ${badgeHtml}
          </div>
          <div class="day-card-title">${escapeHtml(item.title)}</div>
          <div class="day-card-preview">${escapeHtml(item.cementPreview)}</div>
        </button>
      `;
    })
    .join("");

  grid.querySelectorAll(".day-card").forEach((card) => {
    card.addEventListener("click", () => selectDay(Number(card.dataset.day)));
  });
}

// ==================== TAB 1: 3초 퀴즈 & 쉐도잉 ====================
function renderQuizAndShadowing() {
  const dayData = getDayData(state.currentDay);

  // 퀴즈 완료 상태 뱃지
  const pill = document.getElementById("quiz-status-pill");
  const isQuizDone = Boolean(state.quizCompleted[dayData.day]);
  const best = state.quizBestScore[dayData.day];
  if (isQuizDone) {
    pill.textContent = `완료 (최고 ${best}/${dayData.quizzes.length})`;
    pill.classList.add("done");
  } else {
    pill.textContent = "미완료";
    pill.classList.remove("done");
  }

  renderQuizView();
  renderShadowingList();
}

function startQuiz() {
  quizSession = {
    active: true,
    index: 0,
    score: 0,
    answered: false
  };
  renderQuizQuestion();
}

function renderQuizView() {
  const container = document.getElementById("quiz-container");
  const dayData = getDayData(state.currentDay);

  if (!quizSession.active) {
    const best = state.quizBestScore[dayData.day];
    container.innerHTML = `
      <div class="quiz-intro">
        <h4>DAY ${dayData.day} 기능어 빈칸 퀴즈</h4>
        <p>총 ${dayData.quizzes.length}문항 · 시간 제한 없이 차분하게 풀어보세요${best !== undefined ? ` · 최고 기록 ${best}/${dayData.quizzes.length}` : ""}</p>
        <button type="button" class="btn btn-primary" id="start-quiz-btn">
          ⚡ 퀴즈 시작하기
        </button>
      </div>
    `;
    document.getElementById("start-quiz-btn").addEventListener("click", startQuiz);
  } else {
    renderQuizQuestion();
  }
}

function renderQuizQuestion() {
  const container = document.getElementById("quiz-container");
  const dayData = getDayData(state.currentDay);
  const q = dayData.quizzes[quizSession.index];

  if (!q) {
    renderQuizResult();
    return;
  }

  quizSession.answered = false;
  const progressPct = Math.round(((quizSession.index + 1) / dayData.quizzes.length) * 100);
  const fullSentence = q.sentence.replace("______", q.answer);

  container.innerHTML = `
    <div class="quiz-top-bar">
      <span>문제 ${quizSession.index + 1} / ${dayData.quizzes.length}</span>
      <span class="timer-text">${progressPct}%</span>
    </div>
    <div class="timer-track">
      <div class="timer-fill" style="width: ${progressPct}%"></div>
    </div>
    <p class="quiz-ko">${escapeHtml(q.ko)}</p>
    <div class="quiz-sentence quiz-sentence-hidden" id="quiz-sentence-box">
      <span class="quiz-sentence-text" id="quiz-sentence-text">🔒 정답을 선택하면 영어 문장이 공개됩니다</span>
      <button type="button" class="mini-speak-btn" id="quiz-speak-btn" aria-label="퀴즈 문장 듣기" title="음성으로 미리 듣기">🔊</button>
    </div>
    <div class="quiz-options" id="quiz-options">
      ${q.options
        .map(
          (opt) =>
            `<button type="button" class="quiz-opt-btn" data-opt="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`
        )
        .join("")}
    </div>
    <div id="quiz-feedback-area"></div>
  `;

  document.getElementById("quiz-speak-btn").addEventListener("click", () => {
    speakEnglish(fullSentence, ttsRate);
  });

  container.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => handleQuizAnswer(btn.dataset.opt));
  });
}

function handleQuizAnswer(selected) {
  if (quizSession.answered) return;
  quizSession.answered = true;

  const dayData = getDayData(state.currentDay);
  const q = dayData.quizzes[quizSession.index];
  const fullSentence = q.sentence.replace("______", q.answer);
  const revealedHtml = escapeHtml(q.sentence).replace(
    "______",
    `<span class="quiz-blank">${escapeHtml(q.answer)}</span>`
  );
  const isCorrect = selected === q.answer;
  if (isCorrect) quizSession.score += 1;

  const sentenceBox = document.getElementById("quiz-sentence-box");
  const sentenceText = document.getElementById("quiz-sentence-text");
  if (sentenceBox) sentenceBox.classList.remove("quiz-sentence-hidden");
  if (sentenceText) sentenceText.innerHTML = revealedHtml;

  document.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
    btn.disabled = true;
    if (btn.dataset.opt === q.answer) {
      btn.classList.add("correct");
    } else if (selected && btn.dataset.opt === selected) {
      btn.classList.add("wrong");
    }
  });

  const feedbackArea = document.getElementById("quiz-feedback-area");
  const isLast = quizSession.index === dayData.quizzes.length - 1;
  const statusMsg = isCorrect
    ? `🎉 정답이에요! (<strong>${escapeHtml(q.answer)}</strong>)`
    : `💡 아쉬워요! 정답은 <strong>${escapeHtml(q.answer)}</strong>입니다.`;

  feedbackArea.innerHTML = `
    <div class="quiz-feedback ${isCorrect ? "ok" : "fail"}">
      <div>${statusMsg}</div>
      <div style="margin-top:4px;">📌 팁: ${escapeHtml(q.tip)}</div>
    </div>
    <div class="quiz-next-wrap" style="justify-content: space-between;">
      <button type="button" class="tts-btn" id="quiz-feedback-speak-btn">🔊 정답 문장 듣기</button>
      <button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn">
        ${isLast ? "결과 보기 →" : "다음 문제 →"}
      </button>
    </div>
  `;

  document.getElementById("quiz-feedback-speak-btn").addEventListener("click", () => {
    speakEnglish(fullSentence, ttsRate);
  });

  document.getElementById("quiz-next-btn").addEventListener("click", () => {
    quizSession.index += 1;
    renderQuizQuestion();
  });
}

function renderQuizResult() {
  const dayData = getDayData(state.currentDay);
  const total = dayData.quizzes.length;
  const score = quizSession.score;

  state.quizCompleted[dayData.day] = true;
  const prevBest = state.quizBestScore[dayData.day] || 0;
  if (score > prevBest) state.quizBestScore[dayData.day] = score;
  saveState();

  const pill = document.getElementById("quiz-status-pill");
  pill.textContent = `완료 (최고 ${state.quizBestScore[dayData.day]}/${total})`;
  pill.classList.add("done");

  const container = document.getElementById("quiz-container");
  container.innerHTML = `
    <div class="quiz-result">
      <h4>퀴즈 완료! ${score} / ${total} 정답</h4>
      <p>${score === total ? "완벽해요! 시멘트 감각이 살아있어요." : "좋아요! 익숙해질 때까지 한 번 더 도전해 보세요."}</p>
      <button type="button" class="btn btn-primary" id="retry-quiz-btn">🔄 다시 도전하기</button>
    </div>
  `;
  document.getElementById("retry-quiz-btn").addEventListener("click", startQuiz);
}

function renderShadowingList() {
  const dayData = getDayData(state.currentDay);
  const counts = state.shadowing[dayData.day] || {};
  const listEl = document.getElementById("shadowing-list");

  listEl.innerHTML = dayData.chunks
    .map((ch, idx) => {
      const count = counts[idx] || 0;
      const done = count >= 3;
      return `
        <div class="chunk-card ${done ? "done" : ""}">
          <div class="chunk-card-head">
            <div>
              <div class="chunk-en">${escapeHtml(ch.en)}</div>
              <div class="chunk-ko">${escapeHtml(ch.ko)}</div>
            </div>
            <span class="status-pill ${done ? "done" : ""}">${count} / 3회</span>
          </div>
          <p class="chunk-example">${escapeHtml(ch.example)}</p>
          <div class="chunk-actions">
            <div class="tts-btn-group">
              <button type="button" class="tts-btn" data-speak="${escapeHtml(ch.en)}">🔊 청크 듣기</button>
              <button type="button" class="tts-btn" data-speak="${escapeHtml(ch.example)}">🔊 예문 듣기</button>
            </div>
            <button type="button" class="shadow-count-btn ${done ? "done" : ""}" data-shadow-idx="${idx}">
              ${done ? "✅ 3/3 완료!" : `🗣️ 따라 말하기 (${count}/3)`}
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  listEl.querySelectorAll("[data-speak]").forEach((btn) => {
    btn.addEventListener("click", () => speakEnglish(btn.dataset.speak, ttsRate));
  });

  listEl.querySelectorAll("[data-shadow-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.shadowIdx);
      if (!state.shadowing[dayData.day]) state.shadowing[dayData.day] = {};
      const current = state.shadowing[dayData.day][idx] || 0;
      if (current < 3) {
        state.shadowing[dayData.day][idx] = current + 1;
        saveState();
        if (current + 1 === 3) {
          showToast(`"${dayData.chunks[idx].en}" 3회 쉐도잉 완료!`);
        }
        renderShadowingList();
      } else {
        showToast("이미 3/3 완료한 청크예요! 한 번 더 소리 내어 연습해도 좋아요.");
      }
    });
  });
}

// ==================== TAB 2: 좌영우한 읽기 & 생존 단어장 ====================
function renderReadingTab() {
  const dayData = getDayData(state.currentDay);
  const completeBtn = document.getElementById("complete-reading-btn");
  const isDone = Boolean(state.readingCompleted[dayData.day]);
  completeBtn.textContent = isDone ? "✅ 읽기 완료됨" : "읽기 완료 체크";
  completeBtn.classList.toggle("completed", isDone);

  renderParallelText();
  renderWordbookList("wordbook-list");
  updateWordbookCounts();
}

function buildHighlightedEnglishHtml(sentence, dayData) {
  // 1) 하이라이트 구간 찾기 (청크 우선 -> 기능어)
  const ranges = [];
  if (highlightEnabled) {
    const patterns = [];

    // 청크 패턴 (긴 것 우선, '~'와 '~ing' 패턴도 유연하게 하이라이트)
    dayData.chunks.forEach((ch) => {
      // "end up" -> "ended up", "without even ~ing" -> "without even checking", "it takes ~ to" 등 매칭
      const escaped = ch.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const flexible = escaped
        .replace(/^end up$/i, "end(?:ed|s|ing)? up")
        .replace(/~ing/gi, "[A-Za-z]+ing")
        .replace(/\s*~\s*/g, "\\s+[^.!?,]{1,30}?\\s+");
      patterns.push({ regex: new RegExp(`\\b${flexible}\\b`, "gi"), type: "chunk" });
    });

    // 기능어 패턴
    dayData.cementWords.forEach((cw) => {
      const escaped = cw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      patterns.push({ regex: new RegExp(`\\b${escaped}\\b`, "gi"), type: "cement" });
    });

    patterns.forEach(({ regex, type }) => {
      let m;
      while ((m = regex.exec(sentence)) !== null) {
        const start = m.index;
        const end = start + m[0].length;
        const overlaps = ranges.some((r) => !(end <= r.start || start >= r.end));
        if (!overlaps) {
          ranges.push({ start, end, type });
        }
      }
    });
    ranges.sort((a, b) => a.start - b.start);
  }

  // 2) 구간별로 나누어 단어 토큰화
  let cursor = 0;
  let html = "";

  const tokenizeSegment = (text) => {
    return text.replace(/[A-Za-z]+(?:'[A-Za-z]+)?/g, (word) => {
      const key = word.toLowerCase();
      const info = state.wordClicks[key];
      const count = info ? info.count : 0;
      let cls = "word-token";
      if (count >= 3) cls += " survived";
      else if (count === 2) cls += " clicked-2";
      else if (count === 1) cls += " clicked-1";
      return `<span class="${cls}" data-word="${escapeHtml(word)}" title="클릭해서 생존 단어장에 추가 (${count}/3)">${escapeHtml(word)}</span>`;
    });
  };

  ranges.forEach((r) => {
    if (cursor < r.start) {
      html += tokenizeSegment(sentence.slice(cursor, r.start));
    }
    const cls = r.type === "chunk" ? "hl-chunk" : "hl-cement";
    html += `<mark class="${cls}">${tokenizeSegment(sentence.slice(r.start, r.end))}</mark>`;
    cursor = r.end;
  });

  if (cursor < sentence.length) {
    html += tokenizeSegment(sentence.slice(cursor));
  }

  return html;
}

function renderParallelText() {
  const dayData = getDayData(state.currentDay);
  const container = document.getElementById("parallel-container");
  container.className = `parallel-container mode-${readingMode}`;

  if (readingMode === "ko-only") {
    container.innerHTML = dayData.parallelText
      .map(
        (pair, idx) => `
        <div class="ko-only-row">
          <div class="ko-only-text">${escapeHtml(pair.ko)}</div>
          <div class="ko-only-actions">
            <button type="button" class="peek-en-btn" data-peek-idx="${idx}">👁️ 영어 정답 보기</button>
            <button type="button" class="peek-en-btn" data-speak-line="${escapeHtml(pair.en)}">🔊 원어민 듣기</button>
          </div>
          <div class="ko-only-answer" id="ko-peek-${idx}" hidden>
            ${buildHighlightedEnglishHtml(pair.en, dayData)}
          </div>
        </div>
      `
      )
      .join("");

    container.querySelectorAll("[data-peek-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.dataset.peekIdx;
        const ansEl = document.getElementById(`ko-peek-${idx}`);
        if (!ansEl) return;
        const willShow = ansEl.hidden;
        ansEl.hidden = !willShow;
        btn.textContent = willShow ? "🙈 영어 숨기기" : "👁️ 영어 정답 보기";
      });
    });
  } else if (readingMode === "stacked") {
    const enBlock = dayData.parallelText
      .map(
        (pair) => `
        <p class="stacked-sentence parallel-en">
          <span class="parallel-en-text">${buildHighlightedEnglishHtml(pair.en, dayData)}</span>
          <button type="button" class="mini-speak-btn" data-speak-line="${escapeHtml(pair.en)}" aria-label="문장 듣기">🔊</button>
        </p>
      `
      )
      .join("");

    const koBlock = dayData.parallelText
      .map((pair) => `<p class="stacked-sentence">${escapeHtml(pair.ko)}</p>`)
      .join("");

    container.innerHTML = `
      <div class="stacked-block">
        <h4>ENGLISH</h4>
        ${enBlock}
      </div>
      <div class="stacked-block">
        <h4>한국어 해석</h4>
        ${koBlock}
      </div>
    `;
  } else {
    container.innerHTML = dayData.parallelText
      .map(
        (pair) => `
        <div class="parallel-row">
          <div class="parallel-en">
            <span class="parallel-en-text">${buildHighlightedEnglishHtml(pair.en, dayData)}</span>
            <button type="button" class="mini-speak-btn" data-speak-line="${escapeHtml(pair.en)}" aria-label="문장 듣기">🔊</button>
          </div>
          <div class="parallel-ko">${escapeHtml(pair.ko)}</div>
        </div>
      `
      )
      .join("");
  }

  // 단어 클릭 이벤트
  container.querySelectorAll(".word-token").forEach((tok) => {
    tok.addEventListener("click", () => handleWordClick(tok.dataset.word));
  });

  // 문장 듣기 이벤트
  container.querySelectorAll("[data-speak-line]").forEach((btn) => {
    btn.addEventListener("click", () => speakEnglish(btn.dataset.speakLine, ttsRate));
  });
}

function handleWordClick(rawWord) {
  const key = rawWord.toLowerCase();
  const prev = state.wordClicks[key] || { word: key, count: 0, day: state.currentDay };
  prev.count += 1;
  prev.day = state.currentDay;
  state.wordClicks[key] = prev;
  saveState();

  if (prev.count === 3) {
    showToast(`🛟 "${key}" 3회 클릭! 생존 단어장에 등록되었어요.`);
  } else if (prev.count < 3) {
    showToast(`"${key}" 클릭 ${prev.count}/3 (3회 시 생존 단어장 등록)`);
  } else {
    showToast(`"${key}" 누적 ${prev.count}회 클릭됨`);
  }

  renderParallelText();
  renderWordbookList("wordbook-list");
  updateWordbookCounts();
}

function getSurvivedWords() {
  return Object.values(state.wordClicks)
    .filter((item) => item.count >= 3)
    .sort((a, b) => b.count - a.count);
}

function updateWordbookCounts() {
  const count = getSurvivedWords().length;
  const headerBadge = document.getElementById("header-wordbook-count");
  const inlineCount = document.getElementById("wordbook-inline-count");
  if (headerBadge) headerBadge.textContent = count;
  if (inlineCount) inlineCount.textContent = `(${count}개)`;
}

function renderWordbookList(targetId) {
  const container = document.getElementById(targetId);
  if (!container) return;
  const words = getSurvivedWords();

  if (words.length === 0) {
    container.innerHTML = `
      <div class="wordbook-empty">
        아직 3회 이상 클릭한 단어가 없어요.<br />
        지문에서 헷갈리는 영어 단어를 3번 클릭해 보세요!
      </div>
    `;
    return;
  }

  container.innerHTML = words
    .map(
      (item) => `
      <div class="wordbook-chip">
        <button type="button" class="wordbook-word-btn" data-wb-speak="${escapeHtml(item.word)}">
          🔊 ${escapeHtml(item.word)}
        </button>
        <span class="wordbook-count">${item.count}회</span>
        <button type="button" class="wordbook-del-btn" data-wb-del="${escapeHtml(item.word)}" aria-label="단어 삭제">✕</button>
      </div>
    `
    )
    .join("");

  container.querySelectorAll("[data-wb-speak]").forEach((btn) => {
    btn.addEventListener("click", () => speakEnglish(btn.dataset.wbSpeak, 0.9));
  });

  container.querySelectorAll("[data-wb-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.wbDel.toLowerCase();
      delete state.wordClicks[key];
      saveState();
      renderWordbookList("wordbook-list");
      renderWordbookList("modal-wordbook-list");
      updateWordbookCounts();
      if (activeTab === "reading") renderParallelText();
      showToast(`"${key}" 단어를 생존 단어장에서 제거했어요.`);
    });
  });
}

function copyWordbook() {
  const words = getSurvivedWords();
  if (words.length === 0) {
    showToast("복사할 생존 단어가 아직 없어요.");
    return;
  }
  const text = words.map((w, i) => `${i + 1}. ${w.word} (${w.count}회 클릭)`).join("\n");
  copyTextToClipboard(text, `생존 단어 ${words.length}개를 복사했어요!`);
}

// ==================== TAB 3: 문장 조립 (3-3-4) ====================
function checkAlthoughButError(text) {
  if (!text) return false;
  // 문장 단위로 분리해 같은 문장 안에 although / even though / though 와 but이 동시에 있는지 검사
  const sentences = text.split(/[.!?;\n]+/);
  return sentences.some((s) => /\b(although|even\s+though|though)\b/i.test(s) && /\bbut\b/i.test(s));
}

function renderWritingTab() {
  const dayData = getDayData(state.currentDay);
  const w = getDayWritingState(dayData.day);

  // 오늘의 재료 빠른 삽입 칩
  const materialsBar = document.getElementById("writing-materials-bar");
  const cementChips = dayData.cementWords
    .map(
      (cw) =>
        `<button type="button" class="material-chip cement" data-insert="${escapeHtml(cw)}">+ ${escapeHtml(cw)}</button>`
    )
    .join("");
  const chunkChips = dayData.chunks
    .map(
      (ch) =>
        `<button type="button" class="material-chip chunk" data-insert="${escapeHtml(ch.en)}">+ ${escapeHtml(ch.en)}</button>`
    )
    .join("");
  materialsBar.innerHTML = cementChips + chunkChips;

  materialsBar.querySelectorAll("[data-insert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = lastFocusedTextarea || document.querySelector("#tab-writing .writing-input");
      if (!target) return;
      const word = btn.dataset.insert;
      const start = target.selectionStart ?? target.value.length;
      const end = target.selectionEnd ?? target.value.length;
      const prefix = start > 0 && !/\s$/.test(target.value.slice(0, start)) ? " " : "";
      const nextVal = target.value.slice(0, start) + prefix + word + " " + target.value.slice(end);
      target.value = nextVal;
      target.focus();
      target.dispatchEvent(new Event("input", { bubbles: true }));
    });
  });

  // 1단계: 틀 바꾸기 (3문장)
  const swapEl = document.getElementById("writing-swap-list");
  swapEl.innerHTML = dayData.writing.swap
    .map((prompt, idx) => renderWritingCard("swap", idx, idx + 1, `원문: ${prompt}`, w.swap[idx], prompt, "원문 복사"))
    .join("");

  // 2단계: 뼈대 채우기 (3문장)
  const fillEl = document.getElementById("writing-fill-list");
  fillEl.innerHTML = dayData.writing.fill
    .map((prompt, idx) => renderWritingCard("fill", idx, idx + 4, `뼈대: ${prompt} ...`, w.fill[idx], `${prompt} `, "뼈대 넣기"))
    .join("");

  // 3단계: 완전 자작 (4문장) — DAY 16~21은 이중 접속사(although/even though + but) 체크 힌트 표시
  const freeHint =
    dayData.day >= 16 && dayData.day <= 21
      ? "자유 작문 (⚠️ although / even though와 but 동시 사용 금지!)"
      : "자유 작문 (오늘의 시멘트·청크 활용)";
  const freeEl = document.getElementById("writing-free-list");
  freeEl.innerHTML = [0, 1, 2, 3]
    .map((idx) =>
      renderWritingCard(
        "free",
        idx,
        idx + 7,
        `${freeHint} #${idx + 1}`,
        w.free[idx],
        "",
        null
      )
    )
    .join("");

  // 입력 이벤트 & 뼈대 넣기 이벤트 바인딩
  document.querySelectorAll("#tab-writing .writing-input").forEach((ta) => {
    ta.addEventListener("focus", () => {
      lastFocusedTextarea = ta;
    });
    ta.addEventListener("input", () => {
      const group = ta.dataset.group;
      const idx = Number(ta.dataset.idx);
      const val = ta.value;
      const writingObj = getDayWritingState(dayData.day);
      writingObj[group][idx] = val;
      saveState();

      // although + but 실시간 검사
      const warnEl = document.getElementById(`warn-${group}-${idx}`);
      const hasErr = checkAlthoughButError(val);
      ta.classList.toggle("has-warning", hasErr);
      if (warnEl) warnEl.hidden = !hasErr;

      updateWritingStatus();
    });
  });

  document.querySelectorAll("#tab-writing .insert-starter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ta = document.getElementById(btn.dataset.targetId);
      if (!ta) return;
      ta.value = btn.dataset.starter;
      ta.focus();
      ta.dispatchEvent(new Event("input", { bubbles: true }));
    });
  });

  updateWritingStatus();
}

function renderWritingCard(group, idx, displayNum, label, value, starterText, starterBtnLabel) {
  const inputId = `writing-${group}-${idx}`;
  const hasErr = checkAlthoughButError(value);
  return `
    <div class="writing-item">
      <div class="writing-prompt-row">
        <label class="writing-prompt" for="${inputId}">
          <span class="writing-num">#${displayNum}</span>${escapeHtml(label)}
        </label>
        ${
          starterBtnLabel
            ? `<button type="button" class="insert-starter-btn" data-target-id="${inputId}" data-starter="${escapeHtml(starterText)}">${starterBtnLabel}</button>`
            : ""
        }
      </div>
      <textarea
        id="${inputId}"
        class="writing-input ${hasErr ? "has-warning" : ""}"
        data-group="${group}"
        data-idx="${idx}"
        rows="2"
        placeholder="여기에 영어 문장을 직접 조립해 보세요..."
      >${escapeHtml(value || "")}</textarea>
      <div class="grammar-warning" id="warn-${group}-${idx}" ${hasErr ? "" : "hidden"}>
        ⚠️ 'although / even though'와 'but'은 한 문장에 함께 쓸 수 없어요! 둘 중 하나만 사용해 보세요.
      </div>
    </div>
  `;
}

function updateWritingStatus() {
  const dayData = getDayData(state.currentDay);
  const count = countWrittenSentences(dayData.day);
  const done = count >= 5;

  const pill = document.getElementById("writing-count-pill");
  pill.textContent = done
    ? `✅ ${count} / 10문장 (완료 인정!)`
    : `${count} / 10문장 (최소 5문장)`;
  pill.classList.toggle("done", done);

  const autosave = document.getElementById("autosave-status");
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  autosave.textContent = `💾 자동 저장됨 (${hh}:${mm})`;
}

function copyAllWritingForAI() {
  const dayData = getDayData(state.currentDay);
  const w = getDayWritingState(dayData.day);

  const lines = [];
  const collect = (title, arr) => {
    const filled = arr.map((s) => s.trim()).filter(Boolean);
    if (filled.length > 0) {
      lines.push(`[${title}]`);
      filled.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
      lines.push("");
    }
  };

  collect("1단계: 틀 바꾸기", w.swap);
  collect("2단계: 뼈대 채우기", w.fill);
  collect("3단계: 완전 자작", w.free);

  if (lines.length === 0) {
    showToast("복사할 문장이 아직 없어요. 최소 1문장 이상 작성해 보세요!");
    return;
  }

  const promptText = [
    `[영어 작문 교정 요청 — DAY ${dayData.day}: ${dayData.title}]`,
    `오늘의 기능어(시멘트): ${dayData.cementWords.join(", ")}`,
    `오늘의 청크: ${dayData.chunks.map((c) => c.en).join(", ")}`,
    "",
    ...lines,
    "위 영어 문장들의 문법 오류와 어색한 표현을 자연스러운 원어민 표현으로 교정해 주고, 핵심 이유를 한국어로 짧게 설명해 주세요."
  ].join("\n");

  copyTextToClipboard(promptText, "작성한 문장을 AI 교정용 형식으로 복사했어요!");
}

// ==================== 이벤트 초기화 ====================
function initEvents() {
  // 하단 4탭 전환
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.target));
  });

  // 홈 -> 바로 학습하기
  document.getElementById("start-today-btn").addEventListener("click", () => {
    switchTab("quiz");
  });

  // 홈 -> 주차 필터
  document.querySelectorAll("#week-filter .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      activeWeekFilter = chip.dataset.week;
      document.querySelectorAll("#week-filter .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderDayGrid();
    });
  });

  // 쉐도잉 TTS 목소리 선택 & 미리 듣기
  const voiceSelect = document.getElementById("voice-select");
  if (voiceSelect) {
    voiceSelect.addEventListener("change", (e) => {
      state.selectedVoice = e.target.value;
      saveState();
      speakEnglish("Although it was raining, I decided to walk.", ttsRate);
      showToast("선택한 영어 목소리로 변경했어요!");
    });
  }

  if ("speechSynthesis" in window) {
    refreshVoiceList();
    window.speechSynthesis.onvoiceschanged = refreshVoiceList;
  }

  // 쉐도잉 TTS 속도 전환
  document.querySelectorAll(".speed-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      ttsRate = Number(btn.dataset.speed);
      document.querySelectorAll(".speed-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      showToast(`음성 속도를 ${ttsRate}배속으로 설정했어요.`);
    });
  });

  // 좌영우한 형광펜 토글
  document.getElementById("highlight-toggle").addEventListener("change", (e) => {
    highlightEnabled = e.target.checked;
    renderParallelText();
  });

  // 좌영우한 보기 모드 전환
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      readingMode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderParallelText();
    });
  });

  // 읽기 완료 체크
  document.getElementById("complete-reading-btn").addEventListener("click", () => {
    const day = state.currentDay;
    state.readingCompleted[day] = !state.readingCompleted[day];
    saveState();
    renderReadingTab();
    showToast(state.readingCompleted[day] ? "📖 좌영우한 읽기를 완료했어요!" : "읽기 완료 표시를 해제했어요.");
  });

  // 생존 단어장 복사
  document.getElementById("copy-wordbook-btn").addEventListener("click", copyWordbook);

  // 생존 단어장 모달
  const modal = document.getElementById("wordbook-modal");
  const openModal = () => {
    renderWordbookList("modal-wordbook-list");
    modal.hidden = false;
  };
  const closeModal = () => {
    modal.hidden = true;
  };
  document.getElementById("open-wordbook-btn").addEventListener("click", openModal);
  document.getElementById("close-wordbook-modal").addEventListener("click", closeModal);
  document.getElementById("modal-close-confirm-btn").addEventListener("click", closeModal);
  document.getElementById("modal-copy-wordbook-btn").addEventListener("click", copyWordbook);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // 문장 조립: 전체 복사 & 초기화
  document.getElementById("copy-all-writing-btn").addEventListener("click", copyAllWritingForAI);
  document.getElementById("clear-writing-btn").addEventListener("click", () => {
    if (!confirm(`DAY ${state.currentDay}에 작성한 문장을 모두 지울까요?`)) return;
    state.writing[state.currentDay] = {
      swap: ["", "", ""],
      fill: ["", "", ""],
      free: ["", "", "", ""]
    };
    saveState();
    renderWritingTab();
    showToast("현재 DAY의 작문 내용을 초기화했어요.");
  });
}

// 앱 시작
document.addEventListener("DOMContentLoaded", () => {
  initEvents();
  renderHome();
});
