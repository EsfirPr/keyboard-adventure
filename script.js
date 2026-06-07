const screens = {
  welcome: "welcome",
  route: "route",
  letters: "letters",
  numbers: "numbers",
  special: "special",
  wasd: "wasd",
  reward: "reward",
  final: "final",
};

const gameState = {
  screen: screens.welcome,
  os: null,
  playerName: "",
  difficulty: "Легко",
  helper: "",
  currentLocation: "",
  pendingNextScreen: "",
  completedLocations: {
    letters: false,
    numbers: false,
    special: false,
    wasd: false,
  },
  crystals: 0,
  rewards: [],
  letterIndex: 0,
  letterWordIndex: 0,
  numberIndex: 0,
  numberInput: "",
  specialIndex: 0,
  quizIndex: 0,
  quizScore: 0,
  wasd: {
    x: 12,
    y: 50,
    collected: [],
  },
};

const locations = [
  {
    id: "letters",
    title: "Гора букв",
    icon: "ABC",
    image: "locationLetters",
    description: "Буквы помогают писать слова.",
  },
  {
    id: "numbers",
    title: "Пещера цифр",
    icon: "123",
    image: "locationNumbers",
    description: "Цифры помогают писать возраст, очки и коды.",
  },
  {
    id: "special",
    title: "Дом специальных клавиш",
    icon: "Keys",
    image: "locationSpecial",
    description: "Специальные клавиши помогают управлять текстом.",
  },
  {
    id: "wasd",
    title: "Тренировка WASD",
    icon: "WASD",
    image: "locationWasd",
    description: "WASD часто используют для движения в играх.",
  },
];

const lessonData = {
  letters: ["R", "O", "B", "L", "O", "X", "G", "A", "M", "E"],
  word: "ROBLOX",
  numberCodes: ["123", "507", "90", "2468"],
  specialTasks: [
    {
      id: "space",
      key: " ",
      label: "Space",
      title: "Space делает пробел",
      text: "Нажми Space, чтобы разделить слова.",
      before: "Приветмир",
      after: "Привет мир",
      doneText: "Space помогает делать пробел между словами.",
    },
    {
      id: "enter",
      key: "Enter",
      label: "Enter",
      title: "Enter подтверждает",
      text: "Нажми Enter, чтобы отправить сообщение.",
      before: "Отправить сообщение",
      after: "Сообщение отправлено!",
      doneText: "Enter подтверждает действие.",
    },
    {
      id: "backspace",
      key: "Backspace",
      label: "Backspace",
      title: "Backspace исправляет",
      text: "Нажми Backspace, чтобы убрать лишнюю букву справа.",
      before: "Robloxx",
      after: "Roblox",
      doneText: "Backspace исправляет ошибку слева от курсора.",
    },
    {
      id: "shift",
      key: "Shift+R",
      label: "Shift",
      title: "Shift делает большую букву",
      text: "Зажми Shift и нажми R.",
      before: "r",
      after: "R",
      doneText: "Shift помогает сделать одну большую букву.",
    },
    {
      id: "capslock",
      key: "CapsLock",
      label: "Caps Lock",
      title: "Caps Lock включает большие буквы",
      text: "Нажми Caps Lock.",
      before: "режим больших букв выключен",
      after: "Режим больших букв включен",
      doneText: "Caps Lock включает режим больших букв.",
    },
    {
      id: "delete",
      key: "Delete",
      label: "Delete",
      title: "Delete удаляет объект",
      text: "Нажми Delete, чтобы убрать лишний снежный куб.",
      before: "cube",
      after: "Лишний куб исчез!",
      doneText: "Delete удаляет выбранный объект.",
    },
    {
      id: "esc",
      key: "Escape",
      label: "Esc",
      title: "Esc закрывает меню",
      text: "Нажми Esc, чтобы выйти из меню.",
      before: "menu",
      after: "Меню закрыто",
      doneText: "Esc помогает выйти из меню.",
    },
    {
      id: "tab",
      key: "Tab",
      label: "Tab",
      title: "Tab переходит дальше",
      text: "Нажимай Tab, чтобы перейти к следующему полю.",
      before: "fields",
      after: "Отлично! Tab умеет переходить между полями.",
      doneText: "Tab переходит к следующему полю.",
      presses: 3,
    },
    {
      id: "ctrlz",
      key: "Modifier+Z",
      label: "Shortcut + Z",
      title: "Сочетание отменяет",
      text: "Зажми клавишу-модификатор и нажми Z, чтобы отменить действие.",
      before: "Ледяная башня построена",
      after: "Отмена: башня убрана",
      doneText: "Сочетание отменяет действие.",
    },
    {
      id: "ctrlc",
      key: "Modifier+C",
      label: "Shortcut + C",
      title: "Сочетание копирует",
      text: "Зажми клавишу-модификатор и нажми C, чтобы скопировать слово.",
      before: "Слово ROBOT выбрано",
      after: "Слово ROBOT скопировано",
      doneText: "Сочетание копирует выбранное.",
    },
    {
      id: "ctrlv",
      key: "Modifier+V",
      label: "Shortcut + V",
      title: "Сочетание вставляет",
      text: "Зажми клавишу-модификатор и нажми V, чтобы вставить слово.",
      before: "Пустое поле",
      after: "ROBOT вставлен",
      doneText: "Сочетание вставляет скопированное.",
    },
  ],
  quiz: [
    {
      question: "Какая клавиша делает пробел?",
      options: ["Space", "Delete", "Caps Lock"],
      answer: "Space",
    },
    {
      question: "Какая клавиша исправляет ошибку слева?",
      options: ["Backspace", "Tab", "Esc"],
      answer: "Backspace",
    },
    {
      question: "Какая клавиша помогает сделать большую букву?",
      options: ["Shift", "Space", "Delete"],
      answer: "Shift",
    },
    {
      question: "Какие клавиши часто используют для движения в играх?",
      options: ["WASD", "QWER", "ZXCV"],
      answer: "WASD",
    },
    {
      question: "Какая клавиша подтверждает действие?",
      options: ["Enter", "Esc", "A"],
      answer: "Enter",
    },
    {
      question: "Какая клавиша удаляет объект?",
      options: ["Delete", "Space", "R"],
      answer: "Delete",
    },
    {
      question: "Какая пара отменяет действие?",
      options: ["modifierUndo", "modifierCopy", "modifierPaste"],
      answer: "modifierUndo",
    },
    {
      question: "Какая пара вставляет скопированное?",
      options: ["modifierPaste", "modifierCopy", "modifierUndo"],
      answer: "modifierPaste",
    },
  ],
};

const helperChoices = [
  { id: "snowflake", title: "Снежинка", icon: "*" },
  { id: "pet", title: "Робот-питомец", icon: "Bot" },
  { id: "star", title: "Звездочка", icon: "*" },
];

const difficulties = ["Легко", "Средне", "Вызов"];
const rewardOrder = ["sticker", "coin", "crystal"];
const wasdCrystals = [
  { x: 28, y: 26 },
  { x: 58, y: 20 },
  { x: 78, y: 45 },
  { x: 42, y: 70 },
  { x: 82, y: 78 },
];

const gameContainer = document.getElementById("gameContainer");
const screenRoot = document.getElementById("screenRoot");
const guideSpeech = document.getElementById("guideSpeech");
const helperBadge = document.getElementById("helperBadge");
const feedback = document.getElementById("feedback");
const mapStrip = document.getElementById("mapStrip");
const crystalCount = document.getElementById("crystalCount");
const rewardCount = document.getElementById("rewardCount");

let feedbackTimer = 0;
let tabPresses = 0;
const soundPlayers = {};

function getShortcutModifierName() {
  return gameState.os === "macos" ? "Command" : "Ctrl";
}

function getShortcutModifierSymbol() {
  return gameState.os === "macos" ? "⌘" : "Ctrl";
}

function getShortcutText(letter, useSymbol = false) {
  return `${useSymbol ? getShortcutModifierSymbol() : getShortcutModifierName()} + ${letter.toUpperCase()}`;
}

function getShortcutLabel(key) {
  return getShortcutText(key);
}

function isUndoShortcut(event) {
  return isPlatformShortcut(event, "z");
}

function isCopyShortcut(event) {
  return isPlatformShortcut(event, "c");
}

function isPasteShortcut(event) {
  return isPlatformShortcut(event, "v");
}

function isPlatformShortcut(event, letter) {
  const key = normalizeKey(event);
  if (gameState.os === "macos") {
    return event.metaKey && key === letter;
  }
  return event.ctrlKey && key === letter;
}

function setupAssets() {
  document.querySelector(".game-frame").style.backgroundImage =
    `linear-gradient(180deg, rgba(255, 255, 255, 0.62), rgba(255, 255, 255, 0.28)), url("${ASSETS.images.backgroundWinterMap}")`;
  document.getElementById("robotMiniImage").src = ASSETS.images.aitigenik;
  document.getElementById("robotLargeImage").src = ASSETS.images.aitigenikHappy;
}

function updateStatus() {
  crystalCount.textContent = String(gameState.crystals);
  rewardCount.textContent = String(gameState.rewards.length);
  helperBadge.textContent = gameState.helper
    ? `Помощник: ${gameState.helper}`
    : "Помощник: не выбран";
  mapStrip.innerHTML = locations
    .map((location) => {
      const classes = [
        "map-item",
        gameState.completedLocations[location.id] ? "done" : "",
        gameState.currentLocation === location.id ? "active" : "",
      ]
        .filter(Boolean)
        .join(" ");
      const mark = gameState.completedLocations[location.id] ? "✓" : location.icon;
      return `<div class="${classes}"><span>${mark}</span><span>${location.title}</span></div>`;
    })
    .join("");
}

function goToScreen(screenName) {
  gameState.screen = screenName;
  gameState.currentLocation = locations.some((item) => item.id === screenName)
    ? screenName
    : "";
  updateStatus();

  const renderers = {
    [screens.welcome]: renderWelcome,
    [screens.route]: renderRoute,
    [screens.letters]: renderLetters,
    [screens.numbers]: renderNumbers,
    [screens.special]: renderSpecial,
    [screens.wasd]: renderWasd,
    [screens.reward]: renderReward,
    [screens.final]: renderFinal,
  };

  renderers[screenName]();
  if (screenName !== screens.welcome) {
    window.setTimeout(focusGame, 0);
  }
}

function showFeedback(type, text) {
  clearTimeout(feedbackTimer);
  feedback.className = `feedback show ${type} ${type === "success" ? "stars" : ""}`;
  feedback.textContent = text;
  feedbackTimer = window.setTimeout(() => {
    feedback.className = "feedback";
  }, 1900);
}

function playSound(name) {
  const soundMap = {
    success: ASSETS.sounds.correct,
    hint: ASSETS.sounds.tryAgain,
    reward: ASSETS.sounds.reward,
    move: ASSETS.sounds.keyPress,
    click: ASSETS.sounds.click,
    complete: ASSETS.sounds.levelComplete,
    delete: ASSETS.sounds.deletePop,
    space: ASSETS.sounds.magicSpace,
    menu: ASSETS.sounds.menuClose,
    final: ASSETS.sounds.finalFanfare,
  };
  const source = soundMap[name] || ASSETS.sounds.click;
  soundPlayers[source] ||= new Audio(source);
  const player = soundPlayers[source];
  player.currentTime = 0;
  player.play().catch(() => {});
}

function setSpeech(text) {
  guideSpeech.textContent = text;
}

function focusGame() {
  gameContainer.focus({ preventScroll: true });
}

function handleGameClick(event) {
  if (event.target.closest("button, input")) return;
  focusGame();
}

function renderKeyPrompt(label, helperText = "Нажми эту клавишу на настоящей клавиатуре") {
  return `<div class="key-prompt" data-key-prompt><span>${label}</span><small>${helperText}</small></div>`;
}

function markKeyPrompt(type) {
  const prompt = document.querySelector("[data-key-prompt]");
  if (!prompt) return;
  prompt.classList.remove("correct", "hint");
  prompt.classList.add(type);
  window.setTimeout(() => prompt.classList.remove(type), 520);
}

function normalizeKey(event) {
  if (event.key === " " || event.key === "Space" || event.code === "Space") return " ";
  if (event.key === "Esc") return "Escape";
  if (event.key.length === 1) return event.key.toLowerCase();
  return event.key;
}

function isCorrectKey(event, expectedKey) {
  return normalizeKey(event) === expectedKey;
}

function isCorrectCombo(event, expectedCombo) {
  const normalized = normalizeKey(event);
  return expectedCombo.every((key) => {
    if (key === "Modifier") return gameState.os === "macos" ? event.metaKey : event.ctrlKey;
    if (key === "Meta") return event.metaKey;
    if (key === "Control") return event.ctrlKey;
    if (key === "Shift") return event.shiftKey;
    return normalized === key.toLowerCase();
  });
}

function checkKeyboardAnswer(event, currentTask) {
  if (!currentTask) return false;
  if (currentTask.type === "combo") {
    return isCorrectCombo(event, currentTask.expectedCombo);
  }
  return isCorrectKey(event, currentTask.expectedKey);
}

function shouldPreventBrowserDefault(event) {
  if (![screens.letters, screens.numbers, screens.special, screens.wasd, screens.final].includes(gameState.screen)) {
    return false;
  }
  const key = normalizeKey(event);
  return (
    key === " " ||
    key === "Tab" ||
    key === "Backspace" ||
    ((event.ctrlKey || event.metaKey) && ["z", "c", "v"].includes(key))
  );
}

function hintForExpected(expected) {
  const key = Array.isArray(expected)
    ? expected.map((item) => (item === "Modifier" ? getShortcutModifierName() : item)).join(" + ")
    : expected;
  if (key === " ") return "Подсказка: это длинная клавиша внизу.";
  if (["Tab", "CapsLock", "Shift"].includes(key)) return "Подсказка: ищи клавишу слева.";
  if (["Backspace", "Delete"].includes(key)) return "Подсказка: ищи клавишу справа.";
  if (/^\d$/.test(key)) return "Подсказка: цифры обычно в верхнем ряду.";
  return "Почти! Попробуй еще раз.";
}

function showKeySuccess(text) {
  markKeyPrompt("correct");
  playSound("success");
  showFeedback("success", text);
}

function showKeyHint(expected) {
  markKeyPrompt("hint");
  playSound("hint");
  showFeedback("hint", hintForExpected(expected));
}

function renderWelcome() {
  setSpeech("Привет! Я Айтигеник. Сегодня мы научимся дружить с клавиатурой.");
  screenRoot.innerHTML = `
    <div class="screen-grid">
      <div>
        <h2 class="hero-title">Добро пожаловать в экспедицию!</h2>
        <p class="lead">Выбери компьютер, имя героя, сложность и помощника. Потом отправимся по карте.</p>
      </div>
      <div class="screen-grid">
        <h3>На каком компьютере ты играешь?</h3>
        <div class="button-row os-choice-row" id="osChoices">
          <button class="btn ghost" type="button" data-os="windows">Windows</button>
          <button class="btn ghost" type="button" data-os="macos">macOS</button>
        </div>
      </div>
      <div class="form-row">
        <label for="playerName">Как тебя зовут?</label>
        <input id="playerName" type="text" maxlength="18" placeholder="Имя героя" autocomplete="off" />
      </div>
      <div class="screen-grid">
        <h3>Сложность</h3>
        <div class="button-row" id="difficultyChoices">
          ${difficulties
            .map(
              (item) =>
                `<button class="btn ghost" type="button" data-difficulty="${item}">${item}</button>`,
            )
            .join("")}
        </div>
      </div>
      <div class="screen-grid">
        <h3>Помощник Айтигеника</h3>
        <div class="choice-grid">
          ${helperChoices
            .map(
              (helper) => `
                <button class="choice-card no-icon" type="button" data-helper="${helper.title}">
                  <span class="choice-title">${helper.title}</span>
                  <span class="choice-text">Будет радоваться рядом.</span>
                </button>`,
            )
            .join("")}
        </div>
      </div>
      <button class="btn primary" type="button" id="startGame">Начать экспедицию</button>
    </div>
  `;

  const nameInput = document.getElementById("playerName");
  nameInput.value = gameState.playerName;
  nameInput.focus();
  markSelectedChoices();

  document.getElementById("osChoices").addEventListener("click", (event) => {
    const button = event.target.closest("[data-os]");
    if (!button) return;
    gameState.os = button.dataset.os;
    showFeedback("success", `Компьютер: ${button.textContent}`);
    markSelectedChoices();
  });

  document.getElementById("difficultyChoices").addEventListener("click", (event) => {
    const button = event.target.closest("[data-difficulty]");
    if (!button) return;
    gameState.difficulty = button.dataset.difficulty;
    showFeedback("success", `Сложность: ${gameState.difficulty}`);
    markSelectedChoices();
  });

  screenRoot.querySelectorAll("[data-helper]").forEach((button) => {
    button.addEventListener("click", () => {
      gameState.helper = button.dataset.helper;
      updateStatus();
      showFeedback("success", `Помощник выбран: ${gameState.helper}`);
      markSelectedChoices();
    });
  });

  document.getElementById("startGame").addEventListener("click", () => {
    if (!gameState.os) {
      showFeedback("hint", "Сначала выбери Windows или macOS.");
      return;
    }
    gameState.playerName = nameInput.value.trim() || "Исследователь";
    if (!gameState.helper) {
      gameState.helper = "Звездочка";
    }
    goToScreen(screens.route);
    focusGame();
  });
}

function markSelectedChoices() {
  screenRoot.querySelectorAll("[data-os]").forEach((button) => {
    button.classList.toggle("warning", button.dataset.os === gameState.os);
  });
  screenRoot.querySelectorAll("[data-difficulty]").forEach((button) => {
    button.classList.toggle("warning", button.dataset.difficulty === gameState.difficulty);
  });
  screenRoot.querySelectorAll("[data-helper]").forEach((button) => {
    button.classList.toggle("selected", button.dataset.helper === gameState.helper);
  });
}

function renderRoute() {
  const allDone = checkAllLocationsCompleted();
  setSpeech(
    allDone
      ? "Все локации пройдены! Можно получить сертификат."
      : `${gameState.playerName}, выбери локацию. Можно идти в любом порядке!`,
  );
  screenRoot.innerHTML = `
    <div class="screen-grid">
      <div>
        <h2 class="hero-title">Карта маршрута</h2>
        <p class="lead">Выбери, куда отправиться первой. Это приключение, а не тест.</p>
      </div>
      <div class="choice-grid">
        ${locations
          .map(
              (location) => `
              <button class="choice-card ${gameState.completedLocations[location.id] ? "selected" : ""}" type="button" data-location="${location.id}">
                <span class="choice-icon"><img src="${ASSETS.images[location.image]}" alt="" /></span>
                <span class="choice-title">${location.title}</span>
                <span class="choice-text">${gameState.completedLocations[location.id] ? "Пройдено. Можно повторить, но не обязательно." : location.description}</span>
              </button>`,
          )
          .join("")}
      </div>
      <div class="button-row">
        <button class="btn primary certificate-button" type="button" id="finalButton" ${allDone ? "" : "disabled"}>${allDone ? "Получить сертификат" : "Сертификат откроется после 4 локаций"}</button>
      </div>
    </div>
  `;

  screenRoot.querySelectorAll("[data-location]").forEach((button) => {
    button.addEventListener("click", () => startLocation(button.dataset.location));
  });
  document.getElementById("finalButton").addEventListener("click", () => {
    goToScreen(screens.final);
  });
}

function startLocation(locationId) {
  gameState.currentLocation = locationId;
  if (locationId === "letters") {
    gameState.letterIndex = 0;
    gameState.letterWordIndex = 0;
  }
  if (locationId === "numbers") {
    gameState.numberIndex = 0;
    gameState.numberInput = "";
  }
  if (locationId === "special") {
    gameState.specialIndex = 0;
    tabPresses = 0;
  }
  if (locationId === "wasd") {
    gameState.wasd = { x: 12, y: 50, collected: [] };
  }
  goToScreen(locationId);
}

function renderLetters() {
  const currentLetter = lessonData.letters[gameState.letterIndex];
  if (currentLetter) {
    setSpeech("Найди эту букву и нажми ее на настоящей клавиатуре.");
    screenRoot.innerHTML = `
      <div class="screen-grid">
        <h2>Гора букв</h2>
        <p class="lead">Буквы помогают писать слова.</p>
        <div class="lesson-stage">
          ${renderKeyPrompt(currentLetter, `Найди и нажми ${currentLetter} на клавиатуре`)}
        </div>
      </div>
    `;
    return;
  }

  const word = lessonData.word;
  const filled = word
    .split("")
    .map((letter, index) => `<span class="letter-tile ${index < gameState.letterWordIndex ? "filled" : ""}">${index < gameState.letterWordIndex ? letter : ""}</span>`)
    .join("");
  const nextLetter = word[gameState.letterWordIndex];
  setSpeech("Мини-задание: собери слово ROBLOX по буквам.");
  screenRoot.innerHTML = `
    <div class="screen-grid">
      <h2>Собери слово</h2>
      <p class="lead">Нажимай буквы на настоящей клавиатуре по порядку: ROBLOX.</p>
      <div class="lesson-stage">
        <div class="word-builder">${filled}</div>
        ${renderKeyPrompt(nextLetter, `Следующая буква: ${nextLetter}`)}
      </div>
    </div>
  `;
}

function handleLettersKey(event) {
  const currentLetter = lessonData.letters[gameState.letterIndex];

  if (currentLetter) {
    if (checkKeyboardAnswer(event, { type: "key", prompt: `Нажми букву ${currentLetter}`, expectedKey: currentLetter.toLowerCase() })) {
      gameState.letterIndex += 1;
      showKeySuccess("Отлично! Буквы помогают писать слова.");
      window.setTimeout(renderLetters, 350);
    } else if (/^[a-zа-яё]$/i.test(normalizeKey(event))) {
      showKeyHint(currentLetter);
    }
    return;
  }

  const nextLetter = lessonData.word[gameState.letterWordIndex];
  if (checkKeyboardAnswer(event, { type: "key", prompt: `Нажми букву ${nextLetter}`, expectedKey: nextLetter.toLowerCase() })) {
    gameState.letterWordIndex += 1;
    showKeySuccess("Буква на месте!");
    if (gameState.letterWordIndex >= lessonData.word.length) {
      completeLocation("letters", "Слово собрано! Гора букв покорена.");
    } else {
      renderLetters();
    }
  } else if (/^[a-zа-яё]$/i.test(normalizeKey(event))) {
    showKeyHint(nextLetter);
  }
}

function renderNumbers() {
  const code = lessonData.numberCodes[gameState.numberIndex];
  if (!code) {
    completeLocation("numbers", "Все коды открыты. Цифры стали друзьями!");
    return;
  }
  const nextDigit = code[gameState.numberInput.length];
  setSpeech("Введи код на настоящей клавиатуре, чтобы открыть сундук.");
  screenRoot.innerHTML = `
    <div class="screen-grid">
      <h2>Пещера цифр</h2>
      <p class="lead">Цифры помогают писать возраст, очки и коды.</p>
      <div class="lesson-stage">
        <div class="chest">
          <div class="chest-code">${gameState.numberInput.padEnd(code.length, "_")}</div>
        </div>
        <div class="word-builder">
          ${code
            .split("")
            .map((digit, index) => `<span class="code-tile ${index < gameState.numberInput.length ? "filled" : ""}">${index < gameState.numberInput.length ? digit : ""}</span>`)
            .join("")}
        </div>
        ${renderKeyPrompt(nextDigit, `Найди цифру ${nextDigit} в верхнем ряду`)}
      </div>
    </div>
  `;
}

function handleNumbersKey(event) {
  if (!/^\d$/.test(normalizeKey(event))) return;
  const code = lessonData.numberCodes[gameState.numberIndex];
  const expected = code[gameState.numberInput.length];

  if (checkKeyboardAnswer(event, { type: "key", prompt: `Нажми цифру ${expected}`, expectedKey: expected })) {
    gameState.numberInput += normalizeKey(event);
    markKeyPrompt("correct");
    playSound("success");
    if (gameState.numberInput.length === code.length) {
      showFeedback("success", "Сундук открылся!");
      gameState.numberIndex += 1;
      gameState.numberInput = "";
      if (gameState.numberIndex >= lessonData.numberCodes.length) {
        completeLocation("numbers", "Все коды открыты. Цифры стали друзьями!");
      } else {
        window.setTimeout(renderNumbers, 450);
      }
    } else {
      renderNumbers();
    }
  } else {
    showKeyHint(expected);
  }
}

function getSpecialKeyTasks() {
  return lessonData.specialTasks.filter((task) => !(gameState.os === "macos" && task.id === "delete"));
}

function renderSpecial() {
  const tasks = getSpecialKeyTasks();
  const task = tasks[gameState.specialIndex];
  if (!task) {
    completeLocation("special", "Дом специальных клавиш открыт!");
    return;
  }
  const presentation = getSpecialPresentation(task);
  setSpeech(presentation.text);
  screenRoot.innerHTML = `
    <div class="screen-grid">
      <h2>Дом специальных клавиш</h2>
      <p class="lead">${presentation.title}</p>
      <div class="lesson-stage">
        ${renderSpecialDisplay(task)}
        ${renderKeyPrompt(presentation.label, presentation.text)}
      </div>
    </div>
  `;
}

function getSpecialPresentation(task) {
  if (task.id === "ctrlz") {
    const shortcut = getShortcutLabel("z");
    return {
      label: shortcut,
      title: `${shortcut} отменяет`,
      text: `Зажми ${getShortcutModifierName()} и нажми Z, чтобы отменить действие.`,
      doneText: `${shortcut} отменяет действие.`,
    };
  }
  if (task.id === "ctrlc") {
    const shortcut = getShortcutLabel("c");
    return {
      label: shortcut,
      title: `${shortcut} копирует`,
      text: `Зажми ${getShortcutModifierName()} и нажми C, чтобы скопировать слово.`,
      doneText: `${shortcut} копирует выбранное.`,
    };
  }
  if (task.id === "ctrlv") {
    const shortcut = getShortcutLabel("v");
    return {
      label: shortcut,
      title: `${shortcut} вставляет`,
      text: `Зажми ${getShortcutModifierName()} и нажми V, чтобы вставить слово.`,
      doneText: `${shortcut} вставляет скопированное.`,
    };
  }
  return {
    label: task.label,
    title: task.title,
    text: task.text,
    doneText: task.doneText,
  };
}

function renderSpecialDisplay(task, done = false) {
  if (task.id === "delete" && !done) {
    return `<div class="special-display"><span>Снежная дорожка</span><img class="snow-cube" src="${ASSETS.images.snowCube}" alt="Лишний снежный куб" /></div>`;
  }
  if (task.id === "esc" && !done) {
    return `<div class="special-display"><div class="fake-menu"><strong>Меню</strong><p>Выход через Esc</p></div></div>`;
  }
  if (task.id === "tab" && !done) {
    const fieldLabels = ["Имя", "Возраст", "Любимая игра"];
    return `
      <div class="special-display">
        <div class="field-grid">
          ${fieldLabels
            .map((label, index) => `<div class="fake-field ${index === Math.min(tabPresses, fieldLabels.length - 1) ? "active" : ""}">${label}</div>`)
            .join("")}
        </div>
      </div>`;
  }
  return `<div class="special-display">${done ? task.after : task.before}</div>`;
}

function handleSpecialKey(event) {
  const tasks = getSpecialKeyTasks();
  const task = tasks[gameState.specialIndex];
  if (!task) return;
  const inputTask = getSpecialInputTask(task);
  const success = checkKeyboardAnswer(event, inputTask);

  if (!success) {
    if (event.key.length === 1 || ["Enter", "Backspace", "Delete", "Escape", "Tab", "CapsLock", " "].includes(event.key)) {
      showKeyHint(inputTask.expectedCombo || inputTask.expectedKey);
    }
    return;
  }

  if (task.id === "tab") {
    tabPresses += 1;
    markKeyPrompt("correct");
    renderSpecial();
    focusGame();
    if (tabPresses < task.presses) {
      playSound("move");
      showFeedback("success", "Переход к следующему полю!");
      return;
    }
  }

  showKeySuccess(getSpecialPresentation(task).doneText);
  window.setTimeout(() => {
    screenRoot.querySelector(".lesson-stage").innerHTML = `
      ${renderSpecialDisplay(task, true)}
      <button class="btn primary" type="button" id="nextSpecial">Дальше</button>
    `;
    document.getElementById("nextSpecial").addEventListener("click", () => {
      gameState.specialIndex += 1;
      tabPresses = 0;
      if (gameState.specialIndex >= getSpecialKeyTasks().length) {
        completeLocation("special", "Дом специальных клавиш открыт!");
      } else {
        renderSpecial();
        focusGame();
      }
    });
  }, 280);
}

function getSpecialInputTask(task) {
  if (task.id === "shift") {
    return { type: "combo", prompt: "Нажми Shift + R", expectedCombo: ["Shift", "r"] };
  }
  if (task.id === "ctrlz") {
    return { type: "combo", prompt: `Нажми ${getShortcutLabel("z")}`, expectedCombo: ["Modifier", "z"] };
  }
  if (task.id === "ctrlc") {
    return { type: "combo", prompt: `Нажми ${getShortcutLabel("c")}`, expectedCombo: ["Modifier", "c"] };
  }
  if (task.id === "ctrlv") {
    return { type: "combo", prompt: `Нажми ${getShortcutLabel("v")}`, expectedCombo: ["Modifier", "v"] };
  }
  return { type: "key", prompt: `Нажми ${task.label}`, expectedKey: task.key };
}

function renderWasd() {
  setSpeech("Двигай маленького Айтигеника клавишами W, A, S, D и собирай кристаллы.");
  screenRoot.innerHTML = `
    <div class="screen-grid">
      <h2>Тренировка WASD</h2>
      <p class="lead">Собери 5 кристаллов на снежной дорожке.</p>
      <div class="wasd-wrap">
        <div class="snow-track" id="snowTrack">
          <div class="player" id="wasdPlayer" aria-label="Игрок"></div>
          ${wasdCrystals
            .map(
              (crystal, index) =>
                `<div class="crystal ${gameState.wasd.collected.includes(index) ? "hidden" : ""}" data-crystal="${index}" style="left:${crystal.x}%; top:${crystal.y}%"></div>`,
            )
            .join("")}
        </div>
        <div class="wasd-side">
          <div class="mini-wasd" aria-label="Клавиши движения">
            <div class="key-button">W</div>
            <div class="key-button">A</div>
            <div class="key-button">S</div>
            <div class="key-button">D</div>
          </div>
          <p class="lead">Собрано: ${gameState.wasd.collected.length} из 5</p>
        </div>
      </div>
    </div>
  `;
  positionPlayer();
}

function positionPlayer() {
  const player = document.getElementById("wasdPlayer");
  if (!player) return;
  player.style.left = `${gameState.wasd.x}%`;
  player.style.top = `${gameState.wasd.y}%`;
}

function handleWasdKey(event) {
  const key = normalizeKey(event);
  if (!["w", "a", "s", "d"].includes(key)) return;

  const stepMap = {
    "Легко": 9,
    "Средне": 7,
    "Вызов": 6,
  };
  const step = stepMap[gameState.difficulty] || 8;
  if (key === "w") gameState.wasd.y -= step;
  if (key === "s") gameState.wasd.y += step;
  if (key === "a") gameState.wasd.x -= step;
  if (key === "d") gameState.wasd.x += step;
  gameState.wasd.x = clamp(gameState.wasd.x, 6, 94);
  gameState.wasd.y = clamp(gameState.wasd.y, 9, 91);
  playSound("move");
  positionPlayer();
  checkWasdCrystals();
}

function checkWasdCrystals() {
  wasdCrystals.forEach((crystal, index) => {
    if (gameState.wasd.collected.includes(index)) return;
    const distance = Math.hypot(gameState.wasd.x - crystal.x, gameState.wasd.y - crystal.y);
    if (distance < 10) {
      gameState.wasd.collected.push(index);
      gameState.crystals += 1;
      updateStatus();
      playSound("success");
      showFeedback("success", "Кристалл найден!");
      const node = document.querySelector(`[data-crystal="${index}"]`);
      node?.classList.add("hidden");
    }
  });

  if (gameState.wasd.collected.length >= wasdCrystals.length) {
    completeLocation("wasd", "Тренировка WASD завершена!");
  }
}

function checkAllLocationsCompleted() {
  return Object.values(gameState.completedLocations).every(Boolean);
}

function unlockCertificate() {
  updateStatus();
}

function completeLocation(locationId, message) {
  if (gameState.completedLocations[locationId]) {
    showFeedback("success", "Эта локация уже пройдена. Возвращаемся на карту.");
    window.setTimeout(() => goToScreen(screens.route), 700);
    return;
  }

  gameState.completedLocations[locationId] = true;
  gameState.crystals += 1;
  gameState.pendingNextScreen = screens.route;
  updateStatus();
  if (checkAllLocationsCompleted()) {
    unlockCertificate();
  }
  playSound("complete");
  showFeedback("success", message);
  window.setTimeout(() => goToScreen(screens.reward), 700);
}

function renderReward() {
  setSpeech("Выбери награду за приключение. Решение за тобой!");
  screenRoot.innerHTML = `
    <div class="screen-grid">
      <h2 class="hero-title">Награда экспедиции</h2>
      <p class="lead">Что положим в рюкзак?</p>
      <div class="choice-grid">
        ${rewardOrder
          .map(
            (rewardType) => `
              <button class="choice-card" type="button" data-reward="${rewardType}">
                <span class="choice-icon"><img src="${getRewardImage(rewardType)}" alt="" /></span>
                <span class="choice-title">${REWARDS[rewardType].title}</span>
                <span class="choice-text">Твой выбор после задания.</span>
              </button>`,
          )
          .join("")}
      </div>
    </div>
  `;

  screenRoot.querySelectorAll("[data-reward]").forEach((button) => {
    button.addEventListener("click", () => {
      const rewardType = button.dataset.reward;
      const reward = REWARDS[rewardType];
      gameState.rewards.push(reward.title);
      if (rewardType === "crystal") {
        gameState.crystals += 1;
      }
      updateStatus();
      showRewardAnimation(rewardType, () => {
        goToScreen(gameState.pendingNextScreen || screens.route);
      });
    });
  });
}

function showRewardAnimation(rewardType, onComplete) {
  const reward = REWARDS[rewardType];
  if (!reward) {
    onComplete?.();
    return;
  }

  document.querySelector(".reward-overlay")?.remove();
  playSound("reward");
  showFeedback("success", `Ты получил ${reward.label}!`);

  const overlay = document.createElement("div");
  overlay.className = "reward-overlay";
  overlay.innerHTML = `
    <div class="reward-popup">
      <img class="reward-image" src="${reward.image}" alt="" />
      <div class="reward-text">Ты получил ${reward.label}!</div>
    </div>
  `;
  gameContainer.append(overlay);

  window.setTimeout(() => {
    overlay.remove();
    onComplete?.();
  }, 1500);
}

function renderFinal() {
  renderCertificate();
}

function renderQuiz() {
  const question = getQuizQuestion(gameState.quizIndex);
  if (!question) {
    renderCertificate();
    return;
  }
  setSpeech("Финальная станция! Выбирай ответ мышью или клавишами 1, 2, 3.");
  screenRoot.innerHTML = `
    <div class="screen-grid">
      <h2>Главная клавиатурная станция</h2>
      <p class="lead">Вопрос ${gameState.quizIndex + 1} из ${getQuizQuestions().length}</p>
      <div class="lesson-stage">
        <h3>${question.question}</h3>
        <div class="screen-grid" style="width:min(520px,100%)">
          ${question.options
            .map((option, index) => `<button class="btn ghost quiz-option" type="button" data-answer="${option}">${index + 1}. ${option}</button>`)
            .join("")}
        </div>
      </div>
    </div>
  `;
  screenRoot.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => answerQuiz(button.dataset.answer));
  });
}

function answerQuiz(answer) {
  const question = getQuizQuestion(gameState.quizIndex);
  if (answer === question.answer) {
    gameState.quizScore += 1;
    playSound("success");
    showFeedback("success", "Верно! Станция светится ярче.");
  } else {
    playSound("hint");
    showFeedback("hint", "Почти! Ответ покажет Айтигеник.");
  }
  gameState.quizIndex += 1;
  window.setTimeout(renderQuiz, 550);
}

function getQuizQuestions() {
  return lessonData.quiz
    .filter((question) => {
      if (gameState.os !== "macos") return true;
      if (question.answer === "Delete") return false;
      return !question.options.includes("Delete");
    })
    .map((question) => {
  const undo = getShortcutLabel("z");
  const copy = getShortcutLabel("c");
  const paste = getShortcutLabel("v");

      if (question.answer === "modifierUndo") {
        return {
          ...question,
          options: [undo, copy, paste],
          answer: undo,
        };
      }
      if (question.answer === "modifierPaste") {
        return {
          ...question,
          options: [paste, copy, undo],
          answer: paste,
        };
      }
      return question;
    });
}

function getQuizQuestion(index) {
  const question = getQuizQuestions()[index];
  if (!question) return null;
  return question;
}

function renderCertificate() {
  playSound("final");
  setSpeech("Победа! Ты прошел всю Клавиатурную экспедицию.");
  screenRoot.innerHTML = `
    <div class="certificate">
      <div class="certificate-badge">Победа!</div>
      <h2>Поздравляем, ${gameState.playerName}!</h2>
      <p class="lead" style="margin-left:auto;margin-right:auto">Ты прошёл/прошла Клавиатурную экспедицию и стал/стала исследователем клавиатуры!</p>
      <p><strong>Кристаллы:</strong> ${gameState.crystals}</p>
      <p><strong>Награды:</strong> ${gameState.rewards.join(", ") || "скоро появятся"}</p>
      <div class="button-row" style="justify-content:center">
        <button class="btn primary" type="button" id="playAgain">Играть снова</button>
        <button class="btn ghost" type="button" id="backToMap">Вернуться на карту</button>
      </div>
    </div>
  `;
  document.getElementById("playAgain").addEventListener("click", resetGame);
  document.getElementById("backToMap").addEventListener("click", () => goToScreen(screens.route));
}

function getRewardImage(rewardType) {
  return REWARDS[rewardType]?.image || REWARDS.crystal.image;
}

function handleQuizKey(event) {
  if (!document.querySelector(".quiz-option")) return;
  if (!["1", "2", "3"].includes(normalizeKey(event))) return;
  const question = getQuizQuestion(gameState.quizIndex);
  if (!question) return;
  answerQuiz(question.options[Number(normalizeKey(event)) - 1]);
}

function resetGame() {
  gameState.screen = screens.welcome;
  gameState.os = null;
  gameState.playerName = "";
  gameState.difficulty = "Легко";
  gameState.helper = "";
  gameState.currentLocation = "";
  gameState.pendingNextScreen = "";
  gameState.completedLocations = {
    letters: false,
    numbers: false,
    special: false,
    wasd: false,
  };
  gameState.crystals = 0;
  gameState.rewards = [];
  gameState.letterIndex = 0;
  gameState.letterWordIndex = 0;
  gameState.numberIndex = 0;
  gameState.numberInput = "";
  gameState.specialIndex = 0;
  gameState.quizIndex = 0;
  gameState.quizScore = 0;
  gameState.wasd = { x: 12, y: 50, collected: [] };
  tabPresses = 0;
  document.querySelector(".reward-overlay")?.remove();
  goToScreen(screens.welcome);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function handleKeyDown(event) {
  if (shouldPreventBrowserDefault(event)) {
    event.preventDefault();
  }

  if (gameState.screen === screens.letters) handleLettersKey(event);
  if (gameState.screen === screens.numbers) handleNumbersKey(event);
  if (gameState.screen === screens.special) handleSpecialKey(event);
  if (gameState.screen === screens.wasd) handleWasdKey(event);
  if (gameState.screen === screens.final) handleQuizKey(event);
}

window.addEventListener("keydown", handleKeyDown);
gameContainer.addEventListener("click", handleGameClick);

setupAssets();
goToScreen(screens.welcome);
