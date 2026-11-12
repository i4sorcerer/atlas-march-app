(function () {
  "use strict";

  var DATA = window.MAGIC_SNAKE_DATA;
  if (!DATA || !Array.isArray(DATA.shapes)) return;

  var BOARD = DATA.boardSize || 9;
  var STORAGE_KEY = "mario-magic-snake-manual-v1";
  var DIRS = {
    U: [0, -1],
    R: [1, 0],
    D: [0, 1],
    L: [-1, 0]
  };
  var DIR_WORD = { U: "上", R: "右", D: "下", L: "左" };
  var DIR_ICON = { U: "⬆️", R: "➡️", D: "⬇️", L: "⬅️" };
  var LEVELS = DATA.levels || [];
  var SHAPES = DATA.shapes || [];
  var $ = function (id) { return document.getElementById(id); };
  var levelMap = Object.fromEntries(LEVELS.map(function (level) { return [level.id, level]; }));
  var shapeMap = Object.fromEntries(SHAPES.map(function (shape) { return [shape.id, shape]; }));
  var progress = loadProgress();
  var galleryShapeId = SHAPES[0] ? SHAPES[0].id : "";

  var state = {
    mode: "guide",
    level: LEVELS[0] ? LEVELS[0].id : "easy",
    shapeId: SHAPES[0] ? SHAPES[0].id : "",
    step: 0
  };

  /* ---------------- 数据与折叠步骤 ---------------- */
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

  function isDone(shapeId) {
    var value = progress[shapeId];
    return value === true || !!(value && (value.done || value === 1));
  }

  function markDone(shapeId) {
    progress[shapeId] = { done: true, at: Date.now() };
    saveProgress();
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

  function levelColor(levelId) {
    return levelId === "easy" ? "#35b985" : levelId === "medium" ? "#3d78e8" : "#ef5b58";
  }

  function levelBg(levelId) {
    return levelId === "easy" ? "#e8f8f1" : levelId === "medium" ? "#eef4ff" : "#fff0ed";
  }

  function turnBetween(from, to) {
    var order = ["U", "R", "D", "L"];
    var diff = (order.indexOf(to) - order.indexOf(from) + 4) % 4;
    if (diff === 1) return { key: "right", word: "右", icon: "↻" };
    if (diff === 3) return { key: "left", word: "左", icon: "↺" };
    return { key: "around", word: "反方向", icon: "↕" };
  }

  function buildSteps(shape) {
    var moves = shape.moves.split("");
    var turns = [];
    for (var i = 1; i < moves.length; i++) {
      if (moves[i] !== moves[i - 1]) {
        turns.push({
          joint: i,
          from: moves[i - 1],
          to: moves[i],
          turn: turnBetween(moves[i - 1], moves[i])
        });
      }
    }

    var firstReveal = turns.length ? turns[0].joint + 1 : moves.length + 1;
    var steps = [{
      kind: "start",
      reveal: firstReveal,
      focus: Math.max(0, firstReveal - 1),
      title: "把魔尺拉直",
      instruction: "把魔尺平放在桌上，找到魔尺的一头（有红头就用红头）。让前 " + firstReveal + " 节排成一条直线，朝" + DIR_WORD[moves[0]] + "。",
      check: "选好的一端就是起点。先不要折，摸一摸每一节，确认魔尺没有打结。",
      tip: "如果魔尺打结了，先轻轻拉直，再重新开始。"
    }];

    turns.forEach(function (item, index) {
      steps.push({
        kind: "fold",
        reveal: item.joint + 1,
        focus: item.joint,
        turn: item.turn,
        title: "第 " + (index + 1) + " 折：向" + item.turn.word + "转 90°",
        instruction: "从红头数到第 " + (item.joint + 1) + " 节，捏住它后面的关节，把后面的魔尺向" + item.turn.word + "转 90°。",
        check: "折好后，新接上来的一节应该朝" + DIR_WORD[item.to] + "。",
        tip: "慢一点折，等到“咔哒”一声，再找下一个关节。"
      });
    });

    steps.push({
      kind: "check",
      reveal: moves.length + 1,
      focus: moves.length,
      title: "和成品图比一比",
      instruction: "把魔尺平放在桌上，和成品图比一比。头、尾巴和每一个转角都一样，就完成啦。",
      check: "如果有一个弯反了，退回上一个关节重新折。",
      tip: "可以请爸爸妈妈帮你拍照，留下今天的作品。"
    });
    return steps;
  }

  function cellStyle(point) {
    return "left:" + (point[0] * 100 / BOARD) + "%;top:" + (point[1] * 100 / BOARD) + "%;";
  }

  function connectorStyle(from, to) {
    var x1 = (from[0] + 0.5) * 100 / BOARD;
    var y1 = (from[1] + 0.5) * 100 / BOARD;
    var x2 = (to[0] + 0.5) * 100 / BOARD;
    var y2 = (to[1] + 0.5) * 100 / BOARD;
    var length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    var angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    return "left:" + x1 + "%;top:" + y1 + "%;width:" + length + "%;transform:rotate(" + angle + "deg);";
  }

  function shapeSteps(shape) {
    return buildSteps(shape);
  }

  function foldCount(shape) {
    return shapeSteps(shape).filter(function (step) { return step.kind === "fold"; }).length;
  }

  /* ---------------- 模式与难度 ---------------- */
  function switchMode(mode, shouldScroll) {
    state.mode = mode;
    if (window.Mario) window.Mario.stop();
    document.querySelectorAll(".ms-mode-tabs button").forEach(function (button) {
      button.classList.toggle("is-active", button.dataset.mode === mode);
    });
    document.querySelectorAll(".ms-mode-panel").forEach(function (panel) {
      panel.classList.toggle("is-active", panel.id === "mode-" + mode);
    });
    if (mode === "gallery") renderGalleryDetail(galleryShapeId);
    if (shouldScroll !== false) {
      setTimeout(function () {
        var panel = $("mode-" + mode);
        if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 0);
    }
  }

  function renderLevels() {
    $("levelTabs").innerHTML = LEVELS.map(function (level) {
      var shapes = shapesForLevel(level.id);
      var done = shapes.filter(function (shape) { return isDone(shape.id); }).length;
      return '<button type="button" class="ms-level ' + (state.level === level.id ? "is-active" : "") +
        '" data-level="' + level.id + '" style="--level-color:' + levelColor(level.id) + ';--level-bg:' + levelBg(level.id) + '">' +
        '<span class="ms-level-stars">' + level.stars + "</span>" +
        '<span class="ms-level-emoji">' + level.emoji + "</span>" +
        "<span><b>" + level.name + "</b><small>" + level.desc + "<br>已完成 " + done + " / " + shapes.length + " 个</small></span>" +
        "</button>";
    }).join("");

    $("levelTabs").querySelectorAll("[data-level]").forEach(function (button) {
      button.addEventListener("click", function () {
        var shapes = shapesForLevel(button.dataset.level);
        if (!shapes.length) return;
        state.level = button.dataset.level;
        loadMission(shapes[0].id, false);
      });
    });
  }

  function renderMissionList() {
    var shapes = shapesForLevel(state.level);
    $("missionList").innerHTML = shapes.map(function (shape) {
      var steps = shapeSteps(shape);
      return '<button type="button" class="ms-mission ' +
        (state.shapeId === shape.id ? "is-active " : "") + (isDone(shape.id) ? "is-done" : "") +
        '" data-shape="' + shape.id + '">' +
        '<span class="mi">' + shape.emoji + "</span>" +
        "<span><b>" + shape.name + "</b><small>" + shapePoints(shape).length + " 节 · " +
        foldCount(shape) + " 个折点<br>" + (isDone(shape.id) ? "✅ 已完成" : "点开看图折") + "</small></span></button>";
    }).join("");

    $("missionList").querySelectorAll("[data-shape]").forEach(function (button) {
      button.addEventListener("click", function () {
        loadMission(button.dataset.shape, false);
      });
    });
  }

  function loadMission(shapeId, speak) {
    var shape = shapeMap[shapeId];
    if (!shape) return;
    state.shapeId = shapeId;
    state.level = shape.level;
    state.step = 0;
    $("manualResult").classList.remove("show");
    renderLevels();
    renderMissionList();
    renderManual();
    if (speak && window.Mario) speakCurrentStep();
  }

  /* ---------------- 实物折法示意 ---------------- */
  function renderManual() {
    var shape = currentShape();
    var steps = shapeSteps(shape);
    var step = steps[state.step] || steps[0];
    var level = levelMap[state.level] || LEVELS[0];

    $("missionLevel").textContent = level.emoji + " " + level.name;
    $("missionName").textContent = shape.name + " " + shape.emoji;
    $("stepPill").textContent = step.kind === "start" ? "准备" : step.kind === "check" ? "完成检查" : "第 " + state.step + " 折";
    $("progressBar").style.width = (state.step / Math.max(1, steps.length - 1) * 100) + "%";
    $("stepKind").textContent = step.kind === "start" ? "准备" : step.kind === "check" ? "完成" : "实物折法";
    $("stepCounter").textContent = "第 " + (state.step + 1) + " / " + steps.length + " 步";
    $("stepTitle").textContent = step.title;
    $("stepInstruction").textContent = step.instruction;
    $("stepCheck").textContent = step.check;
    $("stepTip").textContent = step.tip;
    $("manualInstruction").textContent = step.instruction;
    $("boardBadge").textContent = step.kind === "start" ? "亮色是准备排直的部分" : "亮色 = 已经折到这里";
    $("prevStepBtn").disabled = state.step === 0;
    $("nextStepBtn").disabled = false;
    $("nextStepBtn").textContent = state.step === steps.length - 1 ? "✅ 我折好了" : "下一步 →";
    renderBoard(shape, step);
    renderStepDots(steps);
  }

  function renderBoard(shape, step) {
    var points = shapePoints(shape);
    var level = levelMap[state.level] || LEVELS[0];
    var html = "";

    points.forEach(function (point, index) {
      html += '<div class="ms-target" style="' + cellStyle(point) + '">' +
        (level.showNumbers ? '<span class="ms-order">' + (index + 1) + "</span>" : "") +
        "</div>";
    });

    html += '<div class="ms-start-mark" style="' + cellStyle(points[0]) + '"><span>M</span></div>';
    html += '<div class="ms-end-mark" style="' + cellStyle(points[points.length - 1]) + '"><span>🏁</span></div>';

    for (var i = 0; i < step.reveal; i++) {
      html += '<div class="ms-seg color-' + (i % 4) + (i === step.reveal - 1 ? " is-new" : "") +
        '" style="' + cellStyle(points[i]) + '"><i></i></div>';
    }

    if (step.focus !== null && step.focus !== undefined) {
      var focus = points[step.focus];
      if (focus) {
        if (step.kind === "fold" && points[step.focus + 1]) {
          html += '<div class="ms-next-direction" style="' + connectorStyle(focus, points[step.focus + 1]) + '"></div>';
        }
        html += '<div class="ms-joint-focus" style="' + cellStyle(focus) + '"><span></span></div>';
        if (step.kind === "fold") {
          html += '<div class="ms-fold-arrow is-' + step.turn.key + '" style="' + cellStyle(focus) +
            '" aria-hidden="true"><b>' + step.turn.icon + "</b><small>向" + step.turn.word + "</small></div>";
        }
      }
    }

    var board = $("manualBoard");
    board.innerHTML = html;
    board.setAttribute("aria-label", shape.name + "折法示意图，第 " + (state.step + 1) + " 步");
  }

  function renderStepDots(steps) {
    $("stepDots").innerHTML = steps.map(function (step, index) {
      return '<button type="button" class="' + (index === state.step ? "is-current " : "") +
        (index < state.step ? "is-past" : "") + '" data-step="' + index + '" aria-label="第 ' + (index + 1) +
        ' 步：' + step.title + '" title="第 ' + (index + 1) + " 步：" + step.title + '">' + (index + 1) + "</button>";
    }).join("");
    $("stepDots").querySelectorAll("[data-step]").forEach(function (button) {
      button.addEventListener("click", function () {
        state.step = Number(button.dataset.step);
        renderManual();
      });
    });
  }

  /* ---------------- 步骤操作 ---------------- */
  function speakCurrentStep() {
    if (!window.Mario) return;
    var step = shapeSteps(currentShape())[state.step];
    if (!step) return;
    window.Mario.speak(step.title + "。" + step.instruction + " " + step.check, { rate: 0.86 });
  }

  function nextStep() {
    var steps = shapeSteps(currentShape());
    if (state.step < steps.length - 1) {
      state.step++;
      renderManual();
      return;
    }
    markDone(state.shapeId);
    renderLevels();
    renderMissionList();
    $("nextStepBtn").disabled = true;
    $("nextStepBtn").textContent = "✅ 已完成";
    $("manualResultText").textContent = currentShape().finish +
      " 把作品举起来给爸爸妈妈看看，再放回桌上收好。";
    $("manualResult").classList.add("show");
    if (window.Mario) {
      window.Mario.speak(currentShape().finish, { rate: 0.88 });
      window.Mario.confetti(18);
    }
    setTimeout(function () {
      $("manualResult").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 200);
  }

  function previousStep() {
    if (state.step <= 0) return;
    state.step--;
    renderManual();
  }

  function nextShapeInfo(shape) {
    var shapes = shapesForLevel(shape.level);
    var index = shapes.findIndex(function (item) { return item.id === shape.id; });
    if (index >= 0 && index < shapes.length - 1) return shapes[index + 1];
    var levelIndex = LEVELS.findIndex(function (level) { return level.id === shape.level; });
    if (levelIndex >= 0 && levelIndex < LEVELS.length - 1) {
      return shapesForLevel(LEVELS[levelIndex + 1].id)[0];
    }
    return shapesForLevel(LEVELS[0].id)[0];
  }

  /* ---------------- 图鉴 ---------------- */
  function miniBoard(shape) {
    var points = shapePoints(shape);
    var html = points.map(function (point) {
      return '<span class="ms-mini-cell" style="' + cellStyle(point) + '"><i></i></span>';
    }).join("");
    return '<div class="ms-mini-board" aria-hidden="true">' + html + "</div>";
  }

  function renderGallery() {
    $("galleryGrid").innerHTML = SHAPES.map(function (shape) {
      var level = levelMap[shape.level];
      return '<button type="button" class="ms-gallery-card ' + (isDone(shape.id) ? "is-done" : "") +
        '" data-recipe="' + shape.id + '">' + miniBoard(shape) +
        "<span><b>" + shape.emoji + " " + shape.name + "</b><small>" +
        level.emoji + " " + level.name + " · " + foldCount(shape) + " 个折点<br>" +
        shape.tagline + "</small></span></button>";
    }).join("");
    $("galleryGrid").querySelectorAll("[data-recipe]").forEach(function (button) {
      button.addEventListener("click", function () {
        galleryShapeId = button.dataset.recipe;
        renderGalleryDetail(galleryShapeId);
      });
    });
  }

  function renderGalleryDetail(shapeId) {
    var shape = shapeMap[shapeId];
    if (!shape) return;
    galleryShapeId = shapeId;
    var level = levelMap[shape.level];
    $("galleryGrid").querySelectorAll("[data-recipe]").forEach(function (button) {
      button.classList.toggle("is-active", button.dataset.recipe === shape.id);
    });
    $("galleryPreview").innerHTML = '<div class="ms-board">' +
      shapePoints(shape).map(function (point, index) {
        return '<div class="ms-target" style="' + cellStyle(point) + '"><span class="ms-order">' + (index + 1) + "</span></div>";
      }).join("") +
      shapePoints(shape).map(function (point, index) {
        return '<div class="ms-seg color-' + (index % 4) + '" style="' + cellStyle(point) + '"><i></i></div>';
      }).join("") +
      '<div class="ms-start-mark" style="' + cellStyle(shapePoints(shape)[0]) + '"><span>M</span></div>' +
      '<div class="ms-end-mark" style="' + cellStyle(shapePoints(shape)[shape.moves.length]) + '"><span>🏁</span></div>' +
      "</div>";
    $("galleryLevel").textContent = level.emoji + " " + level.name;
    $("galleryTitle").textContent = shape.emoji + " " + shape.name;
    $("galleryDesc").textContent = shape.tagline + "。" + shape.intro;
    $("galleryMeta").innerHTML = "<span>🧩 " + shapePoints(shape).length + " 节</span><span>📐 " + foldCount(shape) + " 个折点</span><span>" +
      (isDone(shape.id) ? "✅ 已经折过" : "⏳ 还没折过") + "</span>";
    $("openGuideBtn").disabled = false;
    $("readGalleryBtn").disabled = false;
  }

  /* ---------------- 朗读 ---------------- */
  function speakButton(button, text) {
    if (!window.Mario) return;
    if (button.classList.contains("is-speaking")) {
      window.Mario.stop();
      return;
    }
    window.Mario.speak(text, { button: button, rate: 0.86 });
  }

  /* ---------------- 事件 ---------------- */
  document.querySelectorAll(".ms-mode-tabs button").forEach(function (button) {
    button.addEventListener("click", function () { switchMode(button.dataset.mode); });
  });

  $("startBtn").addEventListener("click", function () {
    switchMode("guide");
  });
  $("prevStepBtn").addEventListener("click", previousStep);
  $("nextStepBtn").addEventListener("click", nextStep);
  $("listenStepBtn").addEventListener("click", function () {
    var step = shapeSteps(currentShape())[state.step];
    if (step) speakButton($("listenStepBtn"), step.title + "。" + step.instruction + " " + step.check);
  });
  $("printBtn").addEventListener("click", function () { window.print(); });
  $("againShapeBtn").addEventListener("click", function () { loadMission(state.shapeId, false); });
  $("nextShapeBtn").addEventListener("click", function () {
    var next = nextShapeInfo(currentShape());
    if (next) loadMission(next.id, false);
  });
  $("openGuideBtn").addEventListener("click", function () {
    loadMission(galleryShapeId, false);
    switchMode("guide");
  });
  $("readGalleryBtn").addEventListener("click", function () {
    var shape = shapeMap[galleryShapeId];
    if (shape) speakButton($("readGalleryBtn"), shape.intro + " " + shape.finish);
  });

  $("readPageBtn").addEventListener("click", function () {
    var shape = currentShape();
    var step = shapeSteps(shape)[state.step];
    var text = state.mode === "gallery"
      ? "这里是魔尺造型图鉴。先看成品，再点打开实物折法。"
      : state.mode === "basics"
        ? "这里是折法小课堂。先拉直魔尺，找到红头，一次只折一个关节。"
        : "我是 Mario！现在教你折" + shape.name + "。" + step.title + "。" + step.instruction;
    speakButton($("readPageBtn"), text);
  });
  $("listenIntroBtn").addEventListener("click", function () {
    speakButton($("listenIntroBtn"), "我是 Mario！屏幕上的画是给你看的，真正的魔尺在你手里。先把魔尺拉直，找到魔尺的一头。每折一步，都先数关节，再轻轻转 90 度。折不动就停下来，我陪你看图。");
  });
  $("listenGuideBtn").addEventListener("click", function () {
    speakButton($("listenGuideBtn"), "先选难度，再选一个造型。看左边的图，跟着右边的文字折。亮色是已经折到的部分，闪光的地方是现在要折的关节。");
  });
  $("listenGalleryBtn").addEventListener("click", function () {
    speakButton($("listenGalleryBtn"), "这里是九种魔尺造型图鉴。点一个造型，看看它有多少节、多少个折点，再打开实物折法。");
  });
  $("listenBasicsBtn").addEventListener("click", function () {
    speakButton($("listenBasicsBtn"), "先拉直魔尺，找到红色的一头。一次只折一个关节，轻轻转九十度，听到咔哒一声再继续。折不动就退一步。折完还可以闭眼摸造型、给作品编故事，或者玩找关节游戏。");
  });

  window.addEventListener("pagehide", function () {
    if (window.Mario) window.Mario.stop();
  });

  /* ---------------- 启动 ---------------- */
  renderLevels();
  renderGallery();
  loadMission(SHAPES[0].id, false);
  renderGalleryDetail(galleryShapeId);
  if (document.readyState !== "loading") {
    if (window.Mario) window.Mario.init(document);
  } else {
    document.addEventListener("DOMContentLoaded", function () {
      if (window.Mario) window.Mario.init(document);
    });
  }
})();
