(function () {
  "use strict";

  var DATA = window.MAGIC_SNAKE_DATA;
  if (!DATA || !Array.isArray(DATA.shapes)) return;

  var BOARD = DATA.boardSize || 9;
  var MAX_FREE = 24;
  var STORAGE_KEY = "mario-magic-snake-progress-v1";
  var DIRS = {
    U: [0, -1],
    R: [1, 0],
    D: [0, 1],
    L: [-1, 0]
  };
  var DIR_SHORT = { U: "上", R: "右", D: "下", L: "左" };
  var DIR_LABEL = { U: "向上", R: "向右", D: "向下", L: "向左" };
  var DIR_ICON = { U: "⬆️", R: "➡️", D: "⬇️", L: "⬅️" };
  var LEVELS = DATA.levels || [];
  var SHAPES = DATA.shapes || [];

  var $ = function (id) { return document.getElementById(id); };
  var levelMap = Object.fromEntries(LEVELS.map(function (level) { return [level.id, level]; }));
  var shapeMap = Object.fromEntries(SHAPES.map(function (shape) { return [shape.id, shape]; }));
  var progress = loadProgress();

  var state = {
    mode: "play",
    level: LEVELS[0] ? LEVELS[0].id : "easy",
    shapeId: SHAPES[0] ? SHAPES[0].id : "",
    path: [],
    step: 0,
    manualHints: 0,
    wrong: 0,
    done: false,
    nextInfo: null
  };

  var free = {
    path: [[Math.floor(BOARD / 2), Math.floor(BOARD / 2)]],
    matched: ""
  };

  var recipe = {
    shapeId: "",
    step: 0,
    timer: null
  };

  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (e) {}
  }

  function shapePoints(shape) {
    var point = shape.start.slice();
    var points = [point.slice()];
    for (var i = 0; i < shape.moves.length; i++) {
      var delta = DIRS[shape.moves[i]];
      point = [point[0] + delta[0], point[1] + delta[1]];
      points.push(point.slice());
    }
    return points;
  }

  function currentShape() {
    return shapeMap[state.shapeId] || SHAPES[0];
  }

  function shapesForLevel(levelId) {
    return SHAPES.filter(function (shape) { return shape.level === levelId; });
  }

  function levelShapesCount(levelId) {
    return shapesForLevel(levelId).length;
  }

  function bestFor(shapeId) {
    return Number(progress[shapeId] || 0);
  }

  function starsText(count) {
    var total = Math.max(0, Math.min(3, Number(count) || 0));
    return "⭐".repeat(total) + "☆".repeat(3 - total);
  }

  function levelStars(levelId) {
    return shapesForLevel(levelId).reduce(function (sum, shape) {
      return sum + bestFor(shape.id);
    }, 0);
  }

  function cellStyle(point) {
    return "left:" + (point[0] * 100 / BOARD) + "%;top:" + (point[1] * 100 / BOARD) + "%;";
  }

  function nextPoint(point, dir) {
    var delta = DIRS[dir];
    if (!delta) return null;
    return [point[0] + delta[0], point[1] + delta[1]];
  }

  function insideBoard(point) {
    return point && point[0] >= 0 && point[1] >= 0 && point[0] < BOARD && point[1] < BOARD;
  }

  function samePoint(a, b) {
    return a[0] === b[0] && a[1] === b[1];
  }

  function hasPoint(points, point) {
    return points.some(function (p) { return samePoint(p, point); });
  }

  /* ---------------- 模式切换 ---------------- */
  function switchMode(mode, shouldScroll) {
    state.mode = mode;
    if (window.Mario) window.Mario.stop();
    if (mode !== "gallery" && recipe.timer) {
      clearTimeout(recipe.timer);
      recipe.timer = null;
      $("playRecipeBtn").textContent = "▶ 一步一步折给我看";
    }
    document.querySelectorAll(".ms-mode-tabs button").forEach(function (button) {
      button.classList.toggle("is-active", button.dataset.mode === mode);
    });
    document.querySelectorAll(".ms-mode-panel").forEach(function (panel) {
      panel.classList.toggle("is-active", panel.id === "mode-" + mode);
    });

    if (mode === "gallery" && !recipe.shapeId) openRecipe(SHAPES[0].id, false);
    if (mode === "free") renderFreeBoard();
    if (shouldScroll !== false) {
      setTimeout(function () {
        var panel = $("mode-" + mode);
        if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 0);
    }
  }

  document.querySelectorAll(".ms-mode-tabs button").forEach(function (button) {
    button.addEventListener("click", function () { switchMode(button.dataset.mode); });
  });

  /* ---------------- 难度与关卡 ---------------- */
  function renderLevels() {
    $("levelTabs").innerHTML = LEVELS.map(function (level) {
      var maxStars = levelShapesCount(level.id) * 3;
      return '<button type="button" class="ms-level ' + (state.level === level.id ? "is-active" : "") +
        '" data-level="' + level.id + '" style="--level-color:' + levelColor(level.id) + ';--level-bg:' + levelBg(level.id) + '">' +
        '<span class="ms-level-stars">' + level.stars + "</span>" +
        '<span class="ms-level-emoji">' + level.emoji + "</span>" +
        "<span><b>" + level.name + "</b><small>" + level.desc + "<br>已获 " + levelStars(level.id) + " / " + maxStars + " 星</small></span>" +
        "</button>";
    }).join("");

    $("levelTabs").querySelectorAll("[data-level]").forEach(function (button) {
      button.addEventListener("click", function () {
        var shapes = shapesForLevel(button.dataset.level);
        if (!shapes.length) return;
        state.level = button.dataset.level;
        renderLevels();
        loadMission(shapes[0].id, true);
      });
    });
  }

  function levelColor(levelId) {
    return levelId === "easy" ? "#35b985" : levelId === "medium" ? "#3d78e8" : "#ef5b58";
  }

  function levelBg(levelId) {
    return levelId === "easy" ? "#e8f8f1" : levelId === "medium" ? "#eef4ff" : "#fff0ed";
  }

  function renderMissionList() {
    var shapes = shapesForLevel(state.level);
    $("missionList").innerHTML = shapes.map(function (shape) {
      var best = bestFor(shape.id);
      return '<button type="button" class="ms-mission ' +
        (state.shapeId === shape.id ? "is-active " : "") + (best > 0 ? "is-done" : "") +
        '" data-shape="' + shape.id + '">' +
        '<span class="mi">' + shape.emoji + "</span>" +
        "<span><b>" + shape.name + "</b><small>" + shape.moves.length + " 步 · " +
        (best ? starsText(best) : "还没挑战") + "</small></span></button>";
    }).join("");

    $("missionList").querySelectorAll("[data-shape]").forEach(function (button) {
      button.addEventListener("click", function () {
        loadMission(button.dataset.shape, true);
      });
    });
  }

  /* ---------------- 闯关棋盘 ---------------- */
  function loadMission(shapeId, speak) {
    var shape = shapeMap[shapeId];
    if (!shape) return;
    state.shapeId = shapeId;
    state.level = shape.level;
    state.path = [shape.start.slice()];
    state.step = 0;
    state.manualHints = 0;
    state.wrong = 0;
    state.done = false;
    state.nextInfo = null;
    $("resultCard").classList.remove("show");
    renderLevels();
    renderMissionList();
    renderBoard();
    if (speak && window.Mario) {
      window.Mario.speak(shape.intro, { rate: 0.9 });
    }
  }

  function renderBoard() {
    var shape = currentShape();
    var level = levelMap[state.level] || LEVELS[0];
    var allPoints = shapePoints(shape);
    var board = $("gameBoard");
    var html = "";

    board.className = "ms-board " + (level.ghostClass || "") + (state.done ? " is-complete" : "");

    allPoints.forEach(function (point, index) {
      var nextIndex = state.path.length;
      var nextClass = !state.done && index === nextIndex && state.level !== "hard" ? " is-next" : "";
      var targetStep = index > 0 ? ' data-step="' + (index - 1) + '"' : "";
      html += '<div class="ms-target' + nextClass + '"' + targetStep + ' style="' + cellStyle(point) + '">' +
        (level.showNumbers ? '<span class="ms-order">' + (index + 1) + "</span>" : "") +
        "</div>";
    });

    html += '<div class="ms-start-mark" style="' + cellStyle(allPoints[0]) + '"><span>M</span></div>';
    html += '<div class="ms-end-mark" style="' + cellStyle(allPoints[allPoints.length - 1]) + '"><span>🏁</span></div>';

    state.path.forEach(function (point, index) {
      html += '<div class="ms-seg color-' + (index % 4) + (index === state.path.length - 1 ? " is-new" : "") +
        '" style="' + cellStyle(point) + '"><i></i></div>';
    });

    board.innerHTML = html;
    var total = shape.moves.length;
    $("missionLevel").textContent = level.emoji + " " + level.name;
    $("missionName").textContent = shape.name + " " + shape.emoji;
    $("stepPill").textContent = "第 " + state.step + " / " + total + " 步";
    $("progressBar").style.width = (state.step / total * 100) + "%";
    $("boardBadge").textContent = state.done ? "🎉 完成啦" : "从我的 M 标记开始";
    if (!state.done) {
      $("gameInstruction").textContent = state.step === 0
        ? "从我的 M 标记出发。点亮的下一格，或者方向键，都能往前走！"
        : state.step === total
          ? "拼好啦！"
          : "接得真棒！我陪你继续找下一格，慢一点也没关系。";
    }
  }

  $("gameBoard").addEventListener("click", function (event) {
    var target = event.target.closest(".ms-target[data-step]");
    if (!target || state.done || state.mode !== "play") return;
    if (Number(target.dataset.step) !== state.step) {
      $("gameInstruction").textContent = "先找一找现在该接的下一格。发光格子就是它！";
      return;
    }
    attemptMove(currentShape().moves[state.step]);
  });

  function currentShapeButton(dir) {
    return $("gameArrows").querySelector('[data-dir="' + dir + '"]');
  }

  function clearArrowHint() {
    $("gameArrows").querySelectorAll("button").forEach(function (button) {
      button.classList.remove("is-hint");
    });
  }

  function showHint(countIt, speak) {
    if (state.done) return;
    var shape = currentShape();
    var correct = shape.moves[state.step];
    if (!correct) return;
    if (countIt) state.manualHints++;
    clearArrowHint();
    var button = currentShapeButton(correct);
    if (button) button.classList.add("is-hint");
    $("boardBadge").textContent = "💡 闪光箭头就是下一步";
    $("gameInstruction").textContent = "下一步往" + DIR_SHORT[correct] + "。发光格子和闪光箭头都在等你！";
    if (speak && window.Mario) window.Mario.speak("下一步往" + DIR_SHORT[correct] + "。", { rate: 0.92 });
    setTimeout(clearArrowHint, 2600);
  }

  function attemptMove(dir) {
    if (state.done || state.mode !== "play") return;
    var shape = currentShape();
    var expected = shape.moves[state.step];
    if (!expected) return;
    var target = nextPoint(state.path[state.path.length - 1], dir);

    if (dir === expected && insideBoard(target)) {
      state.wrong = 0;
      state.path.push(target);
      state.step++;
      clearArrowHint();
      if (window.Mario) window.Mario.beep("correct");
      renderBoard();
      if (state.step >= shape.moves.length) finishMission();
      return;
    }

    state.wrong++;
    if (window.Mario) window.Mario.beep("wrong");
    var board = $("gameBoard");
    board.classList.remove("is-shaking");
    void board.offsetWidth;
    board.classList.add("is-shaking");
    $("gameInstruction").textContent = "这边没有路哦。我先帮你照亮下一格，再试一次吧。";
    var level = levelMap[state.level] || LEVELS[0];
    if (state.wrong >= Number(level.autoHintAfter || 2)) showHint(false, true);
  }

  function finishMission() {
    state.done = true;
    var shape = currentShape();
    var level = levelMap[state.level] || LEVELS[0];
    var stars = state.manualHints === 0 ? 3 : state.manualHints <= 2 ? 2 : 1;
    progress[shape.id] = Math.max(bestFor(shape.id), stars);
    saveProgress();
    renderBoard();
    renderLevels();
    renderMissionList();
    $("resultStars").textContent = "⭐".repeat(stars) + "☆".repeat(3 - stars);
    $("resultTitle").textContent = shape.name + "，完成！";
    $("resultText").textContent = shape.finish + " 这次得到 " + stars + " 颗星。";
    var next = nextMissionInfo(shape);
    state.nextInfo = next;
    $("nextMissionBtn").textContent = next.label;
    $("resultCard").classList.add("show");
    if (window.Mario) {
      window.Mario.confetti(34);
      window.Mario.speak(shape.finish, { rate: 0.9 });
      window.Mario.reportQuiz("magic-snake", level.name + " · " + shape.name, shape.emoji, stars, 3);
    }
    setTimeout(function () {
      $("resultCard").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 220);
  }

  function nextMissionInfo(shape) {
    var shapes = shapesForLevel(shape.level);
    var index = shapes.findIndex(function (item) { return item.id === shape.id; });
    if (index >= 0 && index < shapes.length - 1) {
      return { level: shape.level, shapeId: shapes[index + 1].id, label: "下一关 →" };
    }
    var levelIndex = LEVELS.findIndex(function (level) { return level.id === shape.level; });
    if (levelIndex >= 0 && levelIndex < LEVELS.length - 1) {
      var nextLevel = LEVELS[levelIndex + 1];
      var nextShapes = shapesForLevel(nextLevel.id);
      return { level: nextLevel.id, shapeId: nextShapes[0].id, label: "挑战" + nextLevel.name + " →" };
    }
    return { level: LEVELS[0].id, shapeId: shapesForLevel(LEVELS[0].id)[0].id, label: "回到第一关 ↺" };
  }

  function restartMission() {
    loadMission(state.shapeId, false);
    $("gameInstruction").textContent = "重新出发！从我的 M 标记开始，点亮哪一格就点哪一格。";
  }

  $("gameArrows").querySelectorAll("button").forEach(function (button) {
    button.addEventListener("click", function () { attemptMove(button.dataset.dir); });
  });
  $("hintBtn").addEventListener("click", function () { showHint(true, true); });
  $("restartBtn").addEventListener("click", restartMission);
  $("replayBtn").addEventListener("click", restartMission);
  $("nextMissionBtn").addEventListener("click", function () {
    if (!state.nextInfo) return;
    state.level = state.nextInfo.level;
    loadMission(state.nextInfo.shapeId, true);
  });

  /* ---------------- 折法图鉴 ---------------- */
  function miniBoard(shape) {
    return '<div class="ms-mini-board">' + shapePoints(shape).map(function (point) {
      return '<span class="ms-mini-cell" style="' + cellStyle(point) + '"><i></i></span>';
    }).join("") + "</div>";
  }

  function renderGallery() {
    $("galleryGrid").innerHTML = SHAPES.map(function (shape) {
      var level = levelMap[shape.level];
      return '<button type="button" class="ms-gallery-card" data-recipe="' + shape.id + '">' +
        miniBoard(shape) +
        "<span><b>" + shape.emoji + " " + shape.name + "</b><small>" +
        level.emoji + " " + level.name + " · " + (shape.moves.length + 1) + " 格<br>" +
        shape.tagline + "</small></span></button>";
    }).join("");
    $("galleryGrid").querySelectorAll("[data-recipe]").forEach(function (button) {
      button.addEventListener("click", function () { openRecipe(button.dataset.recipe, true); });
    });
  }

  function recipeBoard(shape, visibleCount) {
    var points = shapePoints(shape);
    var count = Math.max(1, visibleCount || 1);
    var html = points.map(function (point) {
      return '<div class="ms-target" style="' + cellStyle(point) + '"></div>';
    }).join("");
    html += '<div class="ms-start-mark" style="' + cellStyle(points[0]) + '"><span>M</span></div>';
    for (var i = 0; i < count; i++) {
      html += '<div class="ms-seg color-' + (i % 4) + '" style="' + cellStyle(points[i]) + '"><i></i></div>';
    }
    return '<div class="ms-board ghost-medium" aria-label="' + shape.name + '折法预览">' + html + "</div>";
  }

  function renderRecipeRoute(shape, currentStep) {
    $("recipeRoute").innerHTML = shape.moves.split("").map(function (dir, index) {
      return '<span class="' + (index === currentStep ? "is-current" : "") +
        '" title="第' + (index + 1) + "步" + DIR_LABEL[dir] + '">' + DIR_ICON[dir] + "</span>";
    }).join("");
  }

  function openRecipe(shapeId, speak) {
    var shape = shapeMap[shapeId];
    if (!shape) return;
    if (recipe.timer) clearTimeout(recipe.timer);
    recipe.timer = null;
    recipe.shapeId = shapeId;
    recipe.step = 0;
    var level = levelMap[shape.level];
    $("galleryGrid").querySelectorAll("[data-recipe]").forEach(function (button) {
      button.classList.toggle("is-active", button.dataset.recipe === shapeId);
    });
    $("recipePreview").innerHTML = recipeBoard(shape, 1);
    $("recipeLevel").textContent = level.emoji + " " + level.name + " · " + (shape.moves.length + 1) + " 格";
    $("recipeTitle").textContent = shape.emoji + " " + shape.name;
    $("recipeDesc").textContent = "我来带你折：" + shape.tagline + "。" + shape.intro;
    renderRecipeRoute(shape, -1);
    $("playRecipeBtn").disabled = false;
    $("readRecipeBtn").disabled = false;
    $("playRecipeBtn").textContent = "▶ 一步一步折给我看";
    if (speak && window.Mario) window.Mario.speak(shape.intro, { rate: 0.9 });
  }

  function playRecipe() {
    var shape = shapeMap[recipe.shapeId];
    if (!shape) return;
    if (recipe.timer) {
      clearTimeout(recipe.timer);
      recipe.timer = null;
      $("playRecipeBtn").textContent = "↺ 重新播放";
      return;
    }
    recipe.step = 0;
    $("playRecipeBtn").textContent = "⏸ 暂停一下";
    recipeBoardStep(shape);
  }

  function recipeBoardStep(shape) {
    var total = shape.moves.length + 1;
    recipe.step++;
    $("recipePreview").innerHTML = recipeBoard(shape, recipe.step);
    renderRecipeRoute(shape, Math.min(recipe.step - 1, shape.moves.length - 1));
    if (recipe.step >= total) {
      recipe.timer = null;
      $("playRecipeBtn").textContent = "↺ 再折一次";
      if (window.Mario) {
        window.Mario.confetti(20);
        window.Mario.speak(shape.finish, { rate: 0.9 });
      }
      return;
    }
    recipe.timer = setTimeout(function () { recipeBoardStep(shape); }, 330);
  }

  $("playRecipeBtn").addEventListener("click", playRecipe);
  $("readRecipeBtn").addEventListener("click", function () {
    var shape = shapeMap[recipe.shapeId];
    if (shape && window.Mario) window.Mario.speak(shape.intro + "。" + shape.finish, { rate: 0.9 });
  });

  /* ---------------- 自由创作 ---------------- */
  function renderFreeBoard() {
    var html = "";
    free.path.forEach(function (point, index) {
      html += '<div class="ms-seg color-' + (index % 4) + (index === free.path.length - 1 ? " is-new" : "") +
        '" style="' + cellStyle(point) + '"><i></i></div>';
    });
    html += '<div class="ms-start-mark" style="' + cellStyle(free.path[0]) + '"><span>M</span></div>';
    if (free.path.length > 1) {
      html += '<div class="ms-end-mark" style="' + cellStyle(free.path[free.path.length - 1]) + '"><span>🎨</span></div>';
    }
    var head = free.path[free.path.length - 1];
    Object.keys(DIRS).forEach(function (dir) {
      var option = nextPoint(head, dir);
      if (!insideBoard(option) || hasPoint(free.path, option)) return;
      html += '<button type="button" class="ms-free-option" data-dir="' + dir + '" style="' + cellStyle(option) +
        '" aria-label="向' + DIR_SHORT[dir] + '折一节"><span>＋</span></button>';
    });
    $("freeBoard").innerHTML = html;
    $("freeStepPill").textContent = "已折 " + free.path.length + " 节";
  }

  function normalizedPath(points) {
    var minX = Math.min.apply(null, points.map(function (point) { return point[0]; }));
    var minY = Math.min.apply(null, points.map(function (point) { return point[1]; }));
    return points.map(function (point) { return (point[0] - minX) + "," + (point[1] - minY); }).join("|");
  }

  function matchedShape(points) {
    var key = normalizedPath(points);
    return SHAPES.find(function (shape) {
      return normalizedPath(shapePoints(shape)) === key;
    }) || null;
  }

  function freeMove(dir) {
    if (state.mode !== "free") return;
    if (free.path.length >= MAX_FREE) {
      $("freeInstruction").textContent = "已经折满 24 节啦！可以退回一节，或者给作品收个尾。";
      return;
    }
    var target = nextPoint(free.path[free.path.length - 1], dir);
    if (!insideBoard(target) || hasPoint(free.path, target)) {
      if (window.Mario) window.Mario.beep("wrong");
      $("freeBoard").classList.remove("is-shaking");
      void $("freeBoard").offsetWidth;
      $("freeBoard").classList.add("is-shaking");
      $("freeInstruction").textContent = "这里被挡住啦。换一个闪光的加号，让魔尺绕过去吧。";
      return;
    }
    free.path.push(target);
    free.matched = "";
    if (window.Mario) window.Mario.beep("correct");
    renderFreeBoard();
    var match = matchedShape(free.path);
    if (match) {
      free.matched = match.id;
      $("freeInstruction").textContent = "哇！你自由折出了「" + match.name + "」" + match.emoji + "，太巧啦！";
      if (window.Mario) {
        window.Mario.confetti(24);
        window.Mario.speak("哇，你折出了" + match.name + "！", { rate: 0.92 });
      }
    } else {
      $("freeInstruction").textContent = "已经折了 " + free.path.length + " 节。继续点加号转弯，或者点「我的作品完成啦」。";
    }
  }

  $("freeArrows").querySelectorAll("button").forEach(function (button) {
    button.addEventListener("click", function () { freeMove(button.dataset.dir); });
  });
  $("freeBoard").addEventListener("click", function (event) {
    var option = event.target.closest(".ms-free-option");
    if (option) freeMove(option.dataset.dir);
  });
  $("freeUndoBtn").addEventListener("click", function () {
    if (free.path.length <= 1) return;
    free.path.pop();
    free.matched = "";
    renderFreeBoard();
    $("freeInstruction").textContent = "退回一节啦，我陪你换条路试试看。";
  });
  $("freeResetBtn").addEventListener("click", function () {
    free.path = [[Math.floor(BOARD / 2), Math.floor(BOARD / 2)]];
    free.matched = "";
    renderFreeBoard();
    $("freeInstruction").textContent = "重新开始！从中间的 M 方块出发，想怎么折都可以。";
  });
  $("freeFinishBtn").addEventListener("click", function () {
    if (window.Mario) window.Mario.confetti(30);
    var match = matchedShape(free.path);
    var message = match
      ? "你折出了" + match.name + "！这是你自己找到的造型。"
      : "你的魔尺作品完成啦！它一共有 " + free.path.length + " 节，是全世界独一无二的造型。";
    $("freeInstruction").textContent = message;
    if (window.Mario) window.Mario.speak(message, { rate: 0.9 });
  });

  /* ---------------- 朗读 ---------------- */
  function speakButton(button, text) {
    if (!window.Mario) return;
    if (button.classList.contains("is-speaking")) {
      window.Mario.stop();
      return;
    }
    window.Mario.speak(text, { button: button, rate: 0.9 });
  }

  $("readPageBtn").addEventListener("click", function () {
    var shape = currentShape();
    var level = levelMap[state.level] || LEVELS[0];
    var text = state.mode === "gallery"
      ? "这里是魔尺折法图鉴。点一个造型，再点一步一步折给我看。每个小格子就是魔尺的一节。"
      : state.mode === "free"
        ? "这里是自由创作工坊。点方向键，把魔尺往上下左右拉长，最多二十四节。没有标准答案，想怎么折都可以。"
        : "我是 Mario！现在是" + level.name + "。" + shape.intro + " 从 Mario 标记出发，点方向键，让魔尺沿着虚线一节一节走。";
    speakButton($("readPageBtn"), text);
  });
  $("listenIntroBtn").addEventListener("click", function () {
    speakButton($("listenIntroBtn"), "我是 Mario！今天带来一把会变身的魔尺。我们先在屏幕上找路，再拿真的魔尺跟着折。走错了也没关系，每一次转弯都是新发现！");
  });
  $("listenPlayBtn").addEventListener("click", function () {
    speakButton($("listenPlayBtn"), "先选难度，再选一个造型。从写着 M 的格子出发，点亮哪一格就点哪一格，也可以点大箭头。走对了魔尺会长出一节，走错了也没关系，可以点提示。");
  });
  $("listenGalleryBtn").addEventListener("click", function () {
    speakButton($("listenGalleryBtn"), "这里是折法图鉴。先点一个喜欢的造型，再点一步一步折给我看。可以暂停，也可以重复播放。");
  });
  $("listenFreeBtn").addEventListener("click", function () {
    speakButton($("listenFreeBtn"), "这里是自由创作工坊。点方向键，或者点棋盘上闪光的加号，让魔尺转弯。想折几节都可以，最多二十四节。折完以后点我的作品完成啦。");
  });

  /* ---------------- 键盘 ---------------- */
  document.addEventListener("keydown", function (event) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    var map = { ArrowUp: "U", ArrowRight: "R", ArrowDown: "D", ArrowLeft: "L" };
    var dir = map[event.key];
    if (!dir) return;
    if (state.mode === "play") {
      event.preventDefault();
      attemptMove(dir);
    } else if (state.mode === "free") {
      event.preventDefault();
      freeMove(dir);
    }
  });

  $("startBtn").addEventListener("click", function () {
    switchMode("play");
    setTimeout(function () {
      if (window.Mario) window.Mario.speak(currentShape().intro, { rate: 0.9 });
    }, 320);
  });

  window.addEventListener("pagehide", function () {
    if (recipe.timer) clearTimeout(recipe.timer);
    if (window.Mario) window.Mario.stop();
  });

  /* ---------------- 启动 ---------------- */
  renderLevels();
  renderGallery();
  loadMission(SHAPES[0].id, false);
  renderFreeBoard();
  openRecipe(SHAPES[0].id, false);
  if (document.readyState !== "loading") {
    if (window.Mario) window.Mario.init(document);
  } else {
    document.addEventListener("DOMContentLoaded", function () {
      if (window.Mario) window.Mario.init(document);
    });
  }
})();
