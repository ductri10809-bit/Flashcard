const STORAGE_KEY = "personal_flashcard_topics_v2";

const topicForm = document.getElementById("topicForm");
const topicNameInput = document.getElementById("topicName");
const topicList = document.getElementById("topicList");

const selectedTopicText = document.getElementById("selectedTopicText");
const cardForm = document.getElementById("cardForm");
const frontTextInput = document.getElementById("frontText");
const ipaTextInput = document.getElementById("ipaText");
const backTextInput = document.getElementById("backText");
const cardList = document.getElementById("cardList");

const quizCountInput = document.getElementById("quizCount");
const startQuizBtn = document.getElementById("startQuizBtn");

const quizModal = document.getElementById("quizModal");
const quizProgressBar = document.getElementById("quizProgressBar");
const quizProgress = document.getElementById("quizProgress");
const quizQuestion = document.getElementById("quizQuestion");
const quizHint = document.getElementById("quizHint");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");
const closeQuizBtn = document.getElementById("closeQuizBtn");

const familyModal = document.getElementById("familyModal");
const closeFamilyBtn = document.getElementById("closeFamilyBtn");
const familyModalTitle = document.getElementById("familyModalTitle");
const familyPos = document.getElementById("familyPos");
const familyWord = document.getElementById("familyWord");
const familyVi = document.getElementById("familyVi");
const addFamilyItemBtn = document.getElementById("addFamilyItemBtn");
const clearFamilyBtn = document.getElementById("clearFamilyBtn");
const familyList = document.getElementById("familyList");

const builtinTopicSelect = document.getElementById("builtinTopicSelect");
const lvlB2 = document.getElementById("lvlB2");
const lvlC1 = document.getElementById("lvlC1");
const lvlC2 = document.getElementById("lvlC2");
const builtinStats = document.getElementById("builtinStats");
const grammarPanel = document.getElementById("grammarPanel");
const builtinDeck = document.getElementById("builtinDeck");
const builtinQuizCountInput = document.getElementById("builtinQuizCount");
const startBuiltinQuizBtn = document.getElementById("startBuiltinQuizBtn");
const familyQuizEnabled = document.getElementById("familyQuizEnabled");
const familyQuizEnabledMine = document.getElementById("familyQuizEnabledMine");

const studyCardMount = document.getElementById("studyCardMount");
const btnStudyPrev = document.getElementById("btnStudyPrev");
const btnStudyNext = document.getElementById("btnStudyNext");
const studyIndexLabel = document.getElementById("studyIndexLabel");
const jumpIndex = document.getElementById("jumpIndex");
const btnJump = document.getElementById("btnJump");

const tabButtons = document.querySelectorAll(".tab");
const panelBuiltin = document.getElementById("panel-builtin");
const panelMine = document.getElementById("panel-mine");

let state = loadState();
let selectedTopicId = state.topics[0]?.id || null;
let quizState = null;

let builtinFilteredCards = [];
let builtinStudyIndex = 0;
let voicesReady = false;

const BUILTIN_FAMILY_OVERRIDES_KEY = "flashcard_builtin_family_overrides_v1";
let builtinFamilyOverrides = loadBuiltinFamilyOverrides();

let familyEditCtx = null; // { getFamily, setFamily, title }

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.topics)) {
        return parsed;
      }
    }
    const legacy = localStorage.getItem("personal_flashcard_topics_v1");
    if (legacy) {
      const parsed = JSON.parse(legacy);
      if (parsed && Array.isArray(parsed.topics)) {
        parsed.topics.forEach((t) => {
          t.cards.forEach((c) => {
            if (c.ipa === undefined) {
              c.ipa = "";
            }
          });
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        return parsed;
      }
    }
  } catch {
    /* ignore */
  }
  return { topics: [] };
}

function loadBuiltinFamilyOverrides() {
  try {
    const raw = localStorage.getItem(BUILTIN_FAMILY_OVERRIDES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveBuiltinFamilyOverrides() {
  localStorage.setItem(BUILTIN_FAMILY_OVERRIDES_KEY, JSON.stringify(builtinFamilyOverrides));
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getSelectedTopic() {
  return state.topics.find((topic) => topic.id === selectedTopicId) || null;
}

function createId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function shuffle(arr) {
  const clone = [...arr];
  for (let i = clone.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [clone[i], clone[j]] = [clone[j], clone[i]];
  }
  return clone;
}

function initVoices() {
  if (!("speechSynthesis" in window)) {
    return;
  }
  const fill = () => {
    voicesReady = true;
  };
  speechSynthesis.addEventListener("voiceschanged", fill, { once: true });
  if (speechSynthesis.getVoices().length) {
    fill();
  }
}

function speakEnglish(text) {
  if (!("speechSynthesis" in window)) {
    alert("Trình duyệt không hỗ trợ đọc tiếng Anh.");
    return;
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.95;
  const voices = speechSynthesis.getVoices();
  const en = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en-us")) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
  if (en) {
    u.voice = en;
  }
  speechSynthesis.speak(u);
}

function createFlipElement(card, opts) {
  const compact = opts && opts.compact;
  const showEdit = !opts || opts.showEdit !== false;
  const scene = document.createElement("div");
  scene.className = "flip-scene" + (compact ? "" : " is-wide");
  scene.setAttribute("role", "button");
  scene.setAttribute("tabindex", "0");
  scene.setAttribute("aria-label", "Thẻ từ vựng, nhấn để lật");

  const inner = document.createElement("div");
  inner.className = "flip-inner";

  const front = document.createElement("div");
  front.className = "flip-face flip-front";
  const ipa = card.ipa ? `<p class="flip-ipa">${escapeHtml(card.ipa)}</p>` : "";
  front.innerHTML = `
    <p class="flip-meta">${escapeHtml(card.level || "")}</p>
    <p class="flip-word">${escapeHtml(card.front)}</p>
    ${ipa}
    <div class="flip-actions">
      <button type="button" class="btn-speak">Đọc 🔊</button>
    </div>
    <span class="flip-hint">Nhấn thẻ để xem nghĩa</span>
  `;

  const back = document.createElement("div");
  back.className = "flip-face flip-back";
  const hasFamily = Array.isArray(card.family) && card.family.length > 0;
  const familyBtn = hasFamily
    ? `<button type="button" class="family-toggle">Xem thêm · Word family</button>`
    : "";
  const familyBox = hasFamily
    ? `<div class="family-box hidden"></div>`
    : "";
  const editBtn = showEdit
    ? `<button type="button" class="family-toggle" data-action="edit-family">Sửa Word family</button>`
    : "";
  back.innerHTML = `
    <p class="flip-mean">${escapeHtml(card.back)}</p>
    ${familyBtn}
    ${familyBox}
    ${editBtn}
    <span class="flip-hint">Nhấn để quay lại</span>
  `;

  inner.appendChild(front);
  inner.appendChild(back);
  scene.appendChild(inner);

  const toggle = () => {
    scene.classList.toggle("is-flipped");
  };
  scene.addEventListener("click", (e) => {
    if (e.target.closest("button")) {
      return;
    }
    toggle();
  });
  scene.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  });

  front.querySelector(".btn-speak").addEventListener("click", (e) => {
    e.stopPropagation();
    speakEnglish(card.front);
  });

  if (hasFamily) {
    const btn = back.querySelector(".family-toggle");
    const box = back.querySelector(".family-box");
    box.innerHTML = card.family
      .map(
        (f) => `
        <div class="family-item">
          <div class="family-pos">${escapeHtml(f.pos)}</div>
          <div>
            <div class="family-word">${escapeHtml(f.word)}</div>
            <div class="family-mean">${escapeHtml(f.vi || "")}</div>
          </div>
          <button type="button" class="family-speak" data-say="${escapeHtml(f.word)}" title="Đọc">🔊</button>
        </div>`
      )
      .join("");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      box.classList.toggle("hidden");
    });
    box.addEventListener("click", (e) => e.stopPropagation());

    box.querySelectorAll("[data-say]").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        speakEnglish(b.dataset.say);
      });
    });
  }

  const editEl = back.querySelector('[data-action="edit-family"]');
  if (editEl) {
    editEl.addEventListener("click", (e) => {
      e.stopPropagation();
      openFamilyEditor(card);
    });
  }

  return scene;
}

function renderTopics() {
  topicList.innerHTML = "";
  if (state.topics.length === 0) {
    topicList.innerHTML = "<li class=\"muted\">Chưa có topic.</li>";
    return;
  }

  state.topics.forEach((topic) => {
    const li = document.createElement("li");
    li.className = "topic-item";

    const left = document.createElement("div");
    left.textContent = `${topic.name} (${topic.cards.length} thẻ)`;

    const actions = document.createElement("div");
    actions.className = "topic-actions";

    const selectBtn = document.createElement("button");
    selectBtn.type = "button";
    selectBtn.textContent = topic.id === selectedTopicId ? "Đang chọn" : "Chọn";
    selectBtn.className = "topic-select-btn";
    selectBtn.disabled = topic.id === selectedTopicId;
    selectBtn.addEventListener("click", () => {
      selectedTopicId = topic.id;
      renderAll();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Xóa";
    deleteBtn.className = "topic-delete-btn";
    deleteBtn.addEventListener("click", () => {
      const ok = confirm(`Xóa topic "${topic.name}"?`);
      if (!ok) {
        return;
      }
      state.topics = state.topics.filter((t) => t.id !== topic.id);
      if (selectedTopicId === topic.id) {
        selectedTopicId = state.topics[0]?.id || null;
      }
      saveState();
      renderAll();
    });

    actions.appendChild(selectBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(left);
    li.appendChild(actions);
    topicList.appendChild(li);
  });
}

function renderCards() {
  const topic = getSelectedTopic();
  if (!topic) {
    selectedTopicText.textContent = "Chưa chọn topic.";
    cardList.innerHTML = "<p class=\"muted\">Hãy tạo và chọn topic trước.</p>";
    return;
  }

  selectedTopicText.textContent = `Topic đang chọn: ${topic.name}`;
  if (topic.cards.length === 0) {
    cardList.innerHTML = "<p class=\"muted\">Chưa có thẻ.</p>";
    return;
  }

  cardList.innerHTML = "";
  topic.cards.forEach((card) => {
    const wrap = document.createElement("div");
    wrap.className = "deck-card-wrap";
    const flip = createFlipElement(
      {
        front: card.front,
        back: card.back,
        ipa: card.ipa || "",
        level: "Của bạn",
        family: Array.isArray(card.family) ? card.family : [],
        __meta: { kind: "mine", topicId: topic.id, cardId: card.id }
      },
      { compact: true }
    );
    const del = document.createElement("button");
    del.type = "button";
    del.textContent = "Xóa thẻ";
    del.className = "topic-delete-btn";
    del.style.marginTop = "8px";
    del.style.width = "100%";
    del.addEventListener("click", () => {
      topic.cards = topic.cards.filter((c) => c.id !== card.id);
      saveState();
      renderAll();
    });
    wrap.appendChild(flip);
    wrap.appendChild(del);
    cardList.appendChild(wrap);
  });
}

function normalizeQuizCards(cards, prefix) {
  return cards.map((c, i) => ({
    id: c.id || `${prefix}_${i}_${c.front}`,
    front: c.front,
    back: c.back,
    family: Array.isArray(c.family) ? c.family : [],
    __meta: c.__meta || null
  }));
}

function buildMeaningQuestionSet(topicCards, desiredCount) {
  const cards = shuffle(topicCards).slice(0, desiredCount);
  return cards.map((card) => {
    const wrongPool = topicCards.filter((c) => c.id !== card.id).map((c) => c.back);
    const wrongChoices = shuffle(wrongPool).slice(0, Math.min(3, wrongPool.length));
    const options = shuffle([card.back, ...wrongChoices]);
    return {
      type: "meaning",
      prompt: card.front,
      correct: card.back,
      options
    };
  });
}

function familyPosLabel(pos) {
  const p = String(pos || "").toLowerCase();
  if (p === "n" || p === "noun") return "Noun (danh từ)";
  if (p === "v" || p === "verb") return "Verb (động từ)";
  if (p === "adj" || p === "adjective") return "Adj (tính từ)";
  if (p === "adv" || p === "adverb") return "Adv (trạng từ)";
  return pos;
}

function pickFamilyQuestions(topicCards, desiredCount) {
  const candidates = topicCards.filter((c) => Array.isArray(c.family) && c.family.length >= 2);
  if (candidates.length === 0) {
    return [];
  }

  const allFamily = [];
  topicCards.forEach((c) => {
    (c.family || []).forEach((f) => {
      allFamily.push({ baseId: c.id, ...f });
    });
  });

  const chosenBases = shuffle(candidates).slice(0, Math.min(desiredCount, candidates.length));
  return chosenBases.map((base) => {
    const fam = shuffle(base.family);
    const correctEntry = fam[0];
    const pos = correctEntry.pos;
    const poolSamePos = allFamily.filter((f) => f.pos === pos && f.word !== correctEntry.word);
    const wrongWords = shuffle(poolSamePos).slice(0, 3).map((f) => f.word);
    while (wrongWords.length < 3) {
      const extra = shuffle(allFamily).find((f) => f.word !== correctEntry.word && !wrongWords.includes(f.word));
      if (!extra) break;
      wrongWords.push(extra.word);
    }
    const options = shuffle([correctEntry.word, ...wrongWords].slice(0, 4));
    return {
      type: "family",
      prompt: `Chọn dạng ${familyPosLabel(pos)} của: ${base.front}`,
      correct: correctEntry.word,
      options,
      explanation: `${correctEntry.word} — ${correctEntry.vi || ""}`.trim()
    };
  });
}

function buildQuestionSet(topicCards, desiredCount, allowFamily) {
  const meaning = buildMeaningQuestionSet(topicCards, desiredCount);
  if (!allowFamily) return meaning;

  const familyQs = pickFamilyQuestions(topicCards, Math.ceil(desiredCount * 0.4));
  if (familyQs.length === 0) return meaning;

  const mixed = shuffle([...meaning, ...familyQs]).slice(0, desiredCount);
  return mixed;
}

function setQuizProgressBar() {
  if (!quizState) {
    return;
  }
  const total = quizState.questions.length;
  const done = quizState.answered ? quizState.index + 1 : quizState.index;
  const pct = total ? Math.round((done / total) * 100) : 0;
  quizProgressBar.style.width = `${pct}%`;
}

function startQuizWithCardList(rawCards, countInput) {
  const normalized = normalizeQuizCards(rawCards, "card");
  if (normalized.length < 2) {
    alert("Cần ít nhất 2 thẻ để làm trắc nghiệm.");
    return;
  }

  let count = Number(countInput.value);
  if (!Number.isFinite(count) || count < 1) {
    count = 1;
  }
  if (count > normalized.length) {
    count = normalized.length;
  }
  countInput.value = String(count);

  quizState = {
    questions: buildQuestionSet(normalized, count, !!familyQuizEnabled.checked),
    index: 0,
    score: 0,
    answered: false
  };

  quizModal.classList.remove("hidden");
  renderQuestion();
}

function startQuiz() {
  const topic = getSelectedTopic();
  if (!topic) {
    alert("Hãy chọn topic của bạn.");
    return;
  }
  startQuizWithCardList(topic.cards, quizCountInput);
}

function getBuiltinTopics() {
  return Array.isArray(window.VOCAB_B2_C2_TOPICS) ? window.VOCAB_B2_C2_TOPICS : [];
}

function getSelectedBuiltinTopic() {
  const id = builtinTopicSelect.value;
  return getBuiltinTopics().find((t) => t.id === id) || null;
}

function getSelectedLevels() {
  const set = new Set();
  if (lvlB2.checked) {
    set.add("B2");
  }
  if (lvlC1.checked) {
    set.add("C1");
  }
  if (lvlC2.checked) {
    set.add("C2");
  }
  return set;
}

function getFilteredBuiltinCards() {
  const topic = getSelectedBuiltinTopic();
  if (!topic) {
    return [];
  }
  const levels = getSelectedLevels();
  if (levels.size === 0) {
    return [];
  }
  return topic.cards
    .filter((c) => levels.has(c.level))
    .map((c) => {
      const key = `${topic.id}::${c.front}`;
      const override = builtinFamilyOverrides[key];
      const mergedFamily = Array.isArray(override) ? override : Array.isArray(c.family) ? c.family : [];
      return {
        ...c,
        family: mergedFamily,
        __meta: { kind: "builtin", key, topicId: topic.id }
      };
    });
}

function renderGrammar(topic) {
  if (!topic.grammar || !topic.grammar.patterns) {
    grammarPanel.classList.add("hidden");
    grammarPanel.innerHTML = "";
    return;
  }
  grammarPanel.classList.remove("hidden");
  const items = topic.grammar.patterns
    .map(
      (p) => `
      <li>
        <div><strong>${escapeHtml(p.vi)}</strong></div>
        <div class="en">${escapeHtml(p.en)}</div>
        ${p.structure ? `<div class="muted" style="margin-top:6px;"><b>Cấu trúc:</b> ${escapeHtml(p.structure)}</div>` : ""}
        ${p.example ? `<div class="muted" style="margin-top:4px;"><b>Ví dụ:</b> ${escapeHtml(p.example)}</div>` : ""}
        <div class="muted" style="margin-top:4px;">${escapeHtml(p.note || "")}</div>
      </li>`
    )
    .join("");
  grammarPanel.innerHTML = `
    <h4>${escapeHtml(topic.grammar.title || "Ngữ pháp / mẫu câu")}</h4>
    <ul>${items}</ul>
  `;
}

function renderStudyCard() {
  studyCardMount.innerHTML = "";
  if (builtinFilteredCards.length === 0) {
    studyIndexLabel.textContent = "";
    return;
  }
  if (builtinStudyIndex >= builtinFilteredCards.length) {
    builtinStudyIndex = 0;
  }
  if (builtinStudyIndex < 0) {
    builtinStudyIndex = builtinFilteredCards.length - 1;
  }
  const c = builtinFilteredCards[builtinStudyIndex];
  const flip = createFlipElement(c, { compact: false, showEdit: true });
  studyCardMount.appendChild(flip);
  studyIndexLabel.textContent = `${builtinStudyIndex + 1} / ${builtinFilteredCards.length}`;
}

function renderBuiltinTopicSelect() {
  const topics = getBuiltinTopics();
  builtinTopicSelect.innerHTML = "";
  if (topics.length === 0) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "Không có dữ liệu (kiểm tra flashcard-b2c2-topics.js)";
    builtinTopicSelect.appendChild(opt);
    builtinTopicSelect.disabled = true;
    return;
  }
  builtinTopicSelect.disabled = false;
  topics.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t.id;
    opt.textContent = t.name;
    builtinTopicSelect.appendChild(opt);
  });
}

function updateBuiltinPanel() {
  const topic = getSelectedBuiltinTopic();
  if (!topic) {
    builtinStats.textContent = "";
    builtinDeck.innerHTML = "";
    grammarPanel.classList.add("hidden");
    return;
  }

  builtinFilteredCards = getFilteredBuiltinCards();
  const b2 = topic.cards.filter((c) => c.level === "B2").length;
  const c1 = topic.cards.filter((c) => c.level === "C1").length;
  const c2 = topic.cards.filter((c) => c.level === "C2").length;
  builtinStats.textContent = `Chủ đề: ${topic.name} — Tổng ${topic.cards.length} từ (B2: ${b2}, C1: ${c1}, C2: ${c2}). Sau lọc: ${builtinFilteredCards.length} thẻ.`;

  renderGrammar(topic);

  builtinDeck.innerHTML = "";
  if (builtinFilteredCards.length === 0) {
    builtinDeck.innerHTML = "<p class=\"muted\">Chọn ít nhất một cấp độ (B2 / C1 / C2).</p>";
    studyCardMount.innerHTML = "";
    studyIndexLabel.textContent = "";
    return;
  }

  builtinStudyIndex = 0;
  builtinFilteredCards.forEach((c, idx) => {
    const el = createFlipElement(c, { compact: true, showEdit: true });
    el.dataset.idx = String(idx);
    builtinDeck.appendChild(el);
  });
  renderStudyCard();
}

function startBuiltinQuiz() {
  if (builtinFilteredCards.length < 2) {
    alert("Cần ít nhất 2 thẻ sau khi lọc cấp độ.");
    return;
  }
  startQuizWithCardList(builtinFilteredCards, builtinQuizCountInput);
}

function renderQuestion() {
  if (!quizState) {
    return;
  }

  const total = quizState.questions.length;
  const question = quizState.questions[quizState.index];

  quizProgress.textContent = `Câu ${quizState.index + 1} / ${total} · Đúng: ${quizState.score}`;
  quizQuestion.textContent = question.prompt;
  quizHint.textContent =
    question.type === "family" ? "Chọn đúng dạng từ (word family)" : "Chọn nghĩa tiếng Việt đúng";
  quizOptions.innerHTML = "";
  quizFeedback.textContent = "";
  quizFeedback.style.color = "";
  nextQuestionBtn.disabled = true;
  quizState.answered = false;
  setQuizProgressBar();

  const labels = ["A", "B", "C", "D"];
  question.options.forEach((optionText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-opt";
    btn.dataset.value = optionText;
    btn.innerHTML = `<strong>${labels[idx] || "?"}</strong> · ${escapeHtml(optionText)}`;
    btn.addEventListener("click", () => chooseAnswer(optionText, btn));
    quizOptions.appendChild(btn);
  });
}

function chooseAnswer(selectedOption, btnEl) {
  if (!quizState || quizState.answered) {
    return;
  }
  const question = quizState.questions[quizState.index];
  const isCorrect = selectedOption === question.correct;
  quizState.answered = true;

  if (isCorrect) {
    quizState.score += 1;
    quizFeedback.textContent = "Chính xác!";
    quizFeedback.style.color = "#4ade80";
    btnEl.classList.add("is-correct");
  } else {
    const extra = question.type === "family" && question.explanation ? ` (${question.explanation})` : "";
    quizFeedback.textContent = `Chưa đúng. Đáp án: ${question.correct}${extra}`;
    quizFeedback.style.color = "#fb7185";
    btnEl.classList.add("is-wrong");
    Array.from(quizOptions.children).forEach((b) => {
      if (b.dataset.value === question.correct) {
        b.classList.add("is-correct");
      }
    });
  }

  Array.from(quizOptions.children).forEach((b) => {
    b.disabled = true;
  });

  nextQuestionBtn.disabled = false;
  setQuizProgressBar();
}

function nextQuestion() {
  if (!quizState) {
    return;
  }
  if (!quizState.answered) {
    return;
  }

  const isLast = quizState.index >= quizState.questions.length - 1;
  if (isLast) {
    const score = quizState.score;
    const total = quizState.questions.length;
    alert(`Kết thúc! Bạn đúng ${score} / ${total} câu.`);
    closeQuiz();
    return;
  }
  quizState.index += 1;
  renderQuestion();
}

function closeQuiz() {
  quizModal.classList.add("hidden");
  quizState = null;
  quizProgressBar.style.width = "0%";
}

function renderAll() {
  renderTopics();
  renderCards();
}

function setTab(name) {
  tabButtons.forEach((b) => {
    b.classList.toggle("is-active", b.dataset.tab === name);
  });
  panelBuiltin.classList.toggle("is-active", name === "builtin");
  panelMine.classList.toggle("is-active", name === "mine");
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => setTab(btn.dataset.tab));
});

topicForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = topicNameInput.value.trim();
  if (!name) {
    return;
  }
  const exists = state.topics.some((t) => t.name.toLowerCase() === name.toLowerCase());
  if (exists) {
    alert("Topic này đã tồn tại.");
    return;
  }
  const topic = {
    id: createId("topic"),
    name,
    cards: []
  };
  state.topics.push(topic);
  selectedTopicId = topic.id;
  saveState();
  topicNameInput.value = "";
  renderAll();
});

cardForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const topic = getSelectedTopic();
  if (!topic) {
    alert("Hãy tạo / chọn topic trước.");
    return;
  }
  const front = frontTextInput.value.trim();
  const back = backTextInput.value.trim();
  const ipa = ipaTextInput.value.trim();
  if (!front || !back) {
    return;
  }

  topic.cards.push({
    id: createId("card"),
    front,
    back,
    ipa,
    family: []
  });
  saveState();
  frontTextInput.value = "";
  backTextInput.value = "";
  ipaTextInput.value = "";
  renderAll();
});

startQuizBtn.addEventListener("click", startQuiz);
nextQuestionBtn.addEventListener("click", nextQuestion);
closeQuizBtn.addEventListener("click", closeQuiz);
quizModal.addEventListener("click", (e) => {
  if (e.target === quizModal) {
    closeQuiz();
  }
});

renderBuiltinTopicSelect();
builtinTopicSelect.addEventListener("change", updateBuiltinPanel);
[lvlB2, lvlC1, lvlC2].forEach((el) => el.addEventListener("change", updateBuiltinPanel));
startBuiltinQuizBtn.addEventListener("click", startBuiltinQuiz);

// Đồng bộ checkbox word family giữa 2 tab
familyQuizEnabledMine.checked = familyQuizEnabled.checked;
familyQuizEnabled.addEventListener("change", () => {
  familyQuizEnabledMine.checked = familyQuizEnabled.checked;
});
familyQuizEnabledMine.addEventListener("change", () => {
  familyQuizEnabled.checked = familyQuizEnabledMine.checked;
});

btnStudyPrev.addEventListener("click", () => {
  if (builtinFilteredCards.length === 0) {
    return;
  }
  builtinStudyIndex -= 1;
  if (builtinStudyIndex < 0) {
    builtinStudyIndex = builtinFilteredCards.length - 1;
  }
  renderStudyCard();
});
btnStudyNext.addEventListener("click", () => {
  if (builtinFilteredCards.length === 0) {
    return;
  }
  builtinStudyIndex += 1;
  if (builtinStudyIndex >= builtinFilteredCards.length) {
    builtinStudyIndex = 0;
  }
  renderStudyCard();
});

function jumpToIndex(n1Based) {
  if (builtinFilteredCards.length === 0) return;
  const idx = Math.max(1, Math.min(Number(n1Based), builtinFilteredCards.length)) - 1;
  builtinStudyIndex = idx;
  renderStudyCard();
}

btnJump.addEventListener("click", () => {
  const n = Number(jumpIndex.value);
  if (!Number.isFinite(n)) return;
  jumpToIndex(n);
});
jumpIndex.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    btnJump.click();
  }
});

// Drag animation: kéo thẻ nhỏ lên thẻ chính
let drag = null;

function isInsideDrop(x, y) {
  const r = studyCardMount.getBoundingClientRect();
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
}

function startDragFromDeck(sourceEl, startX, startY) {
  const idx = Number(sourceEl.dataset.idx);
  if (!Number.isFinite(idx)) return;
  const rect = sourceEl.getBoundingClientRect();

  const ghost = sourceEl.cloneNode(true);
  ghost.classList.remove("is-flipped");
  ghost.classList.add("drag-ghost");
  ghost.style.width = `${rect.width}px`;
  ghost.style.height = `${rect.height}px`;
  document.body.appendChild(ghost);

  drag = {
    idx,
    ghost,
    offsetX: startX - (rect.left + rect.width / 2),
    offsetY: startY - (rect.top + rect.height / 2)
  };

  studyCardMount.classList.add("drop-highlight");
  moveGhost(startX, startY);
}

function moveGhost(x, y) {
  if (!drag) return;
  drag.ghost.style.left = `${x - drag.offsetX}px`;
  drag.ghost.style.top = `${y - drag.offsetY}px`;
}

function endDrag(x, y) {
  if (!drag) return;
  const { idx, ghost } = drag;
  const dropOk = isInsideDrop(x, y);

  if (dropOk) {
    // animation bay vào center thẻ chính
    const target = studyCardMount.getBoundingClientRect();
    const toX = target.left + target.width / 2;
    const toY = target.top + target.height / 2;
    ghost.animate(
      [
        { transform: ghost.style.transform || "translate(-50%, -50%) scale(1)", opacity: 0.92 },
        { transform: "translate(-50%, -50%) scale(1.08)", opacity: 0.98, offset: 0.65 },
        { left: `${toX}px`, top: `${toY}px`, transform: "translate(-50%, -50%) scale(0.1)", opacity: 0.0 }
      ],
      { duration: 360, easing: "cubic-bezier(0.2, 0.9, 0.2, 1)" }
    ).onfinish = () => {
      ghost.remove();
    };
    builtinStudyIndex = idx;
    renderStudyCard();
  } else {
    ghost.animate([{ opacity: 0.92 }, { opacity: 0 }], { duration: 160, easing: "ease-out" }).onfinish = () => {
      ghost.remove();
    };
  }

  studyCardMount.classList.remove("drop-highlight");
  drag = null;
}

// Pointer events trên deck: giữ để kéo
builtinDeck.addEventListener("pointerdown", (e) => {
  const cardEl = e.target.closest(".flip-scene");
  if (!cardEl) return;
  if (e.target.closest("button")) return; // tránh kéo khi bấm nút
  if (!cardEl.dataset.idx) return;

  cardEl.setPointerCapture(e.pointerId);
  startDragFromDeck(cardEl, e.clientX, e.clientY);
});

builtinDeck.addEventListener("pointermove", (e) => {
  if (!drag) return;
  moveGhost(e.clientX, e.clientY);
});

builtinDeck.addEventListener("pointerup", (e) => {
  if (!drag) return;
  endDrag(e.clientX, e.clientY);
});

builtinDeck.addEventListener("pointercancel", (e) => {
  if (!drag) return;
  endDrag(e.clientX, e.clientY);
});

initVoices();
updateBuiltinPanel();
renderAll();

function openFamilyEditor(card) {
  if (card.__meta?.kind === "builtin") {
    const key = card.__meta.key;
    familyEditCtx = {
      title: `Bộ có sẵn · ${card.front}`,
      getFamily: () => (Array.isArray(builtinFamilyOverrides[key]) ? builtinFamilyOverrides[key] : card.family || []),
      setFamily: (fam) => {
        builtinFamilyOverrides[key] = fam;
        saveBuiltinFamilyOverrides();
        updateBuiltinPanel();
      }
    };
  } else if (card.__meta?.kind === "mine") {
    const topic = state.topics.find((t) => t.id === card.__meta.topicId);
    const c = topic?.cards.find((x) => x.id === card.__meta.cardId);
    familyEditCtx = {
      title: `Topic của tôi · ${card.front}`,
      getFamily: () => (Array.isArray(c?.family) ? c.family : []),
      setFamily: (fam) => {
        if (!c) return;
        c.family = fam;
        saveState();
        renderAll();
      }
    };
  } else {
    let mem = Array.isArray(card.family) ? card.family : [];
    familyEditCtx = {
      title: `${card.front}`,
      getFamily: () => mem,
      setFamily: (fam) => {
        mem = fam;
      }
    };
  }

  familyModalTitle.textContent = familyEditCtx.title;
  familyWord.value = "";
  familyVi.value = "";
  familyPos.value = "n";
  renderFamilyList();
  familyModal.classList.remove("hidden");
}

function closeFamilyEditor() {
  familyModal.classList.add("hidden");
  familyEditCtx = null;
}

function renderFamilyList() {
  if (!familyEditCtx) return;
  const fam = familyEditCtx.getFamily();
  if (!fam || fam.length === 0) {
    familyList.innerHTML =
      `<div class="family-row"><div class="pos">—</div><div><div class="w">Chưa có</div><div class="vi">Hãy thêm noun/verb/adj/adv.</div></div><div></div></div>`;
    return;
  }
  familyList.innerHTML = fam
    .map(
      (f, idx) => `
        <div class="family-row">
          <div class="pos">${escapeHtml(f.pos)}</div>
          <div>
            <div class="w">${escapeHtml(f.word)}</div>
            <div class="vi">${escapeHtml(f.vi || "")}</div>
          </div>
          <button type="button" class="icon-btn" data-del="${idx}" title="Xóa">✕</button>
        </div>
      `
    )
    .join("");

  familyList.querySelectorAll("[data-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.del);
      const current = familyEditCtx.getFamily();
      const next = current.filter((_, idx) => idx !== i);
      familyEditCtx.setFamily(next);
      renderFamilyList();
    });
  });
}

addFamilyItemBtn.addEventListener("click", () => {
  if (!familyEditCtx) return;
  const pos = familyPos.value.trim();
  const w = familyWord.value.trim();
  const vi = familyVi.value.trim();
  if (!w) return;
  const current = familyEditCtx.getFamily();
  const next = [...current, { pos, word: w, vi }];
  familyEditCtx.setFamily(next);
  familyWord.value = "";
  familyVi.value = "";
  familyWord.focus();
  renderFamilyList();
});

clearFamilyBtn.addEventListener("click", () => {
  if (!familyEditCtx) return;
  const ok = confirm("Xóa hết Word family của thẻ này?");
  if (!ok) return;
  familyEditCtx.setFamily([]);
  renderFamilyList();
});

closeFamilyBtn.addEventListener("click", closeFamilyEditor);
familyModal.addEventListener("click", (e) => {
  if (e.target === familyModal) closeFamilyEditor();
});
  