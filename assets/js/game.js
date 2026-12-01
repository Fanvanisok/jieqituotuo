(() => {
  'use strict';

  /* ================= 数据层 ================= */
  const SEASONS = [
    { key:'spring', name:'春', full:'春季', icon:'🌸', motto:'万物生', color:'#2f7b45' },
    { key:'summer', name:'夏', full:'夏季', icon:'☀️', motto:'万物长', color:'#965a08' },
    { key:'autumn', name:'秋', full:'秋季', icon:'🍁', motto:'万物收', color:'#954022' },
    { key:'winter', name:'冬', full:'冬季', icon:'❄️', motto:'万物藏', color:'#1f668c' }
  ];

  const TERMS = [
    { name:'立春', season:'春', icon:'🌱', desc:'春季的第一个节气。天气慢慢回暖，小草探头，树木发芽，农民开始准备春耕。' },
    { name:'雨水', season:'春', icon:'🌧️', desc:'降雨渐渐增多，冰雪融化，空气湿润。草木吸饱水分，悄悄长出嫩芽。' },
    { name:'惊蛰', season:'春', icon:'🐛', desc:'春雷响起，惊醒了冬眠的小动物。虫子们爬出泥土，田野变得热闹起来。' },
    { name:'春分', season:'春', icon:'🌸', desc:'白天和黑夜差不多一样长。春意正浓，桃花开放，正是踏青、放风筝的好时候。' },
    { name:'清明', season:'春', icon:'🌿', desc:'天气清爽明朗，草木长得茂盛。人们扫墓祭祖，也会到郊外踏青、放风筝。' },
    { name:'谷雨', season:'春', icon:'🌾', desc:'“雨生百谷”，雨水滋润庄稼。农民忙着播种、插秧，这是春季最后一个节气。' },

    { name:'立夏', season:'夏', icon:'☀️', desc:'夏季开始，气温升高，雷雨增多。庄稼和树木进入生长旺季，处处绿意浓浓。' },
    { name:'小满', season:'夏', icon:'🌾', desc:'麦子的籽粒渐渐饱满，但还没有完全成熟。田野里一片将熟未熟的青黄色。' },
    { name:'芒种', season:'夏', icon:'🌱', desc:'有芒的麦子成熟，要忙着收割；稻子也要赶紧播种，所以又叫“忙种”。' },
    { name:'夏至', season:'夏', icon:'🌞', desc:'一年中白天最长的一天。炎热的夏天到了，要记得多喝水、注意防暑。' },
    { name:'小暑', season:'夏', icon:'🌻', desc:'天气开始炎热，但还没有到最热的时候。蝉儿鸣叫，荷花盛开，夏天正浓。' },
    { name:'大暑', season:'夏', icon:'🔥', desc:'一年中最热的时期，雷雨频繁。要注意防晒、补水，午后尽量减少户外活动。' },

    { name:'立秋', season:'秋', icon:'🍃', desc:'秋季开始，暑气还没有完全消退，但早晚渐渐凉快，树叶也开始变色。' },
    { name:'处暑', season:'秋', icon:'🌤️', desc:'“处”是结束的意思，炎热的暑天到此结束。天气转凉，秋意慢慢显现。' },
    { name:'白露', season:'秋', icon:'💧', desc:'昼夜温差变大，清晨的露水凝结在草叶上，晶莹发白，所以叫“白露”。' },
    { name:'秋分', season:'秋', icon:'🍁', desc:'白天和黑夜再次等长。秋高气爽，稻谷金黄，是庆祝丰收的好时节。' },
    { name:'寒露', season:'秋', icon:'🌫️', desc:'露水更凉，快要凝结成霜。菊花开放，枫叶变红，深秋悄悄来临。' },
    { name:'霜降', season:'秋', icon:'🍂', desc:'天气越来越冷，开始出现白霜。草木凋零，这是秋季的最后一个节气。' },

    { name:'立冬', season:'冬', icon:'🧣', desc:'冬季开始，万物收藏，动物准备冬眠。天气转冷，要添衣保暖，注意进补。' },
    { name:'小雪', season:'冬', icon:'🌨️', desc:'开始下雪，但雪量还不大。天气越来越冷，地面偶尔会铺上一层薄雪。' },
    { name:'大雪', season:'冬', icon:'⛄', desc:'降雪增多，地面积起厚厚的雪。寒冬来临，要防寒防滑，注意保暖。' },
    { name:'冬至', season:'冬', icon:'🥟', desc:'一年中白天最短的一天。北方吃饺子，南方吃汤圆，从这天开始“数九”。' },
    { name:'小寒', season:'冬', icon:'🧤', desc:'天气寒冷，但还没有冷到极点。北风呼啸，要注意手脚和耳朵的保暖。' },
    { name:'大寒', season:'冬', icon:'🧊', desc:'一年中最冷的时期，也是冬季最后一个节气。熬过大寒，春天就要来了。' }
  ];

  const TOTAL_CARDS = 10;
  const SEASON_ORDER = ['春','夏','秋','冬'];
  const metaBySeason = Object.fromEntries(SEASONS.map(s => [s.name, s]));

  /* ================= 元素引用 ================= */
  const app = document.getElementById('app');
  const cardBoard = document.getElementById('cardBoard');
  const basketGrid = document.getElementById('basketGrid');
  const helperText = document.getElementById('helperText');
  const progressNum = document.getElementById('progressNum');
  const correctCountEl = document.getElementById('correctCount');
  const wrongCountEl = document.getElementById('wrongCount');
  const timerText = document.getElementById('timerText');
  const correctStat = document.getElementById('correctStat');
  const wrongStat = document.getElementById('wrongStat');
  const resetBtn = document.getElementById('resetBtn');
  const atlasBtn = document.getElementById('atlasBtn');

  const correctModal = document.getElementById('correctModal');
  const correctIcon = document.getElementById('correctIcon');
  const correctName = document.getElementById('correctName');
  const correctSeason = document.getElementById('correctSeason');
  const correctDesc = document.getElementById('correctDesc');
  const correctStep = document.getElementById('correctStep');
  const continueBtn = document.getElementById('continueBtn');

  const resultModal = document.getElementById('resultModal');
  const finalCorrect = document.getElementById('finalCorrect');
  const finalWrong = document.getElementById('finalWrong');
  const finalTime = document.getElementById('finalTime');
  const finalAccuracy = document.getElementById('finalAccuracy');
  const resultStars = document.getElementById('resultStars');
  const resultMessage = document.getElementById('resultMessage');
  const resultSummary = document.getElementById('resultSummary');
  const playAgainBtn = document.getElementById('playAgainBtn');
  const resultAtlasBtn = document.getElementById('resultAtlasBtn');

  const atlasModal = document.getElementById('atlasModal');
  const atlasBackdrop = document.getElementById('atlasBackdrop');
  const atlasBody = document.getElementById('atlasBody');
  const atlasCloseBtn = document.getElementById('atlasCloseBtn');
  const atlasBackBtn = document.getElementById('atlasBackBtn');

  const detailModal = document.getElementById('detailModal');
  const detailBackdrop = document.getElementById('detailBackdrop');
  const detailCloseBtn = document.getElementById('detailCloseBtn');
  const detailOkBtn = document.getElementById('detailOkBtn');
  const detailIcon = document.getElementById('detailIcon');
  const detailSeason = document.getElementById('detailSeason');
  const detailName = document.getElementById('detailName');
  const detailOrder = document.getElementById('detailOrder');
  const detailDesc = document.getElementById('detailDesc');

  const toast = document.getElementById('toast');

  /* ================= 状态 ================= */
  const state = {
    roundTerms: [],
    correct: 0,
    wrong: 0,
    mistakeTerms: new Set(),
    finished: false,
    interactionLocked: false,
    selectedCard: null,
    drag: null,
    timerStarted: false,
    timerRunning: false,
    timerAccum: 0,
    timerStamp: 0,
    atlasWasRunning: false,
    atlasReturnFocus: null,
    detailReturnFocus: null
  };

  let toastTimer = 0;
  let timerInterval = 0;
  let roundSeed = 0;

  const INITIAL_HELPER = '拖一拖卡片，或者先点卡片、再点篮子。';

  /* ================= 工具函数 ================= */
  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function pickRoundTerms() {
    const chosen = [];
    SEASON_ORDER.forEach(seasonName => {
      const pool = TERMS.filter(t => t.season === seasonName);
      chosen.push(pool[Math.floor(Math.random() * pool.length)]);
    });

    const chosenNames = new Set(chosen.map(t => t.name));
    const rest = shuffle(TERMS.filter(t => !chosenNames.has(t.name)));
    chosen.push(...rest.slice(0, TOTAL_CARDS - chosen.length));
    return shuffle(chosen);
  }

  function formatTime(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
  }

  function setHelper(message) {
    helperText.textContent = message;
  }

  function isAnyModalOpen() {
    return !correctModal.hidden || !resultModal.hidden || !atlasModal.hidden || !detailModal.hidden;
  }

  function getTopModalLayer() {
    if (!detailModal.hidden) return detailModal;
    if (!atlasModal.hidden) return atlasModal;
    if (!resultModal.hidden) return resultModal;
    if (!correctModal.hidden) return correctModal;
    return null;
  }

  function syncInertAndScroll() {
    const atlasOpen = !atlasModal.hidden;
    const detailOpen = !detailModal.hidden;
    const resultOpen = !resultModal.hidden;
    const correctOpen = !correctModal.hidden;
    const anyOpen = atlasOpen || detailOpen || resultOpen || correctOpen;

    app.inert = anyOpen;
    resultModal.inert = atlasOpen || detailOpen;
    atlasModal.inert = detailOpen;
    document.body.classList.toggle('modal-open', anyOpen);
  }

  function focusFirst(modal) {
    const preferred = modal.querySelector('[data-autofocus]');
    const target = preferred || modal.querySelector('button:not([disabled])');
    if (target) window.setTimeout(() => target.focus({ preventScroll: true }), 30);
  }

  function showToast(message, variant) {
    window.clearTimeout(toastTimer);
    toast.className = 'toast' + (variant === 'info' ? ' info' : '');
    toast.innerHTML = '<span class="toast-emoji" aria-hidden="true">' + (variant === 'info' ? '🌿' : '💪') + '</span>' + message;
    void toast.offsetWidth;
    toast.classList.add('show');
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 1450);
  }

  function hideToast() {
    window.clearTimeout(toastTimer);
    toast.classList.remove('show');
  }

  function popStat(el) {
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
    window.setTimeout(() => el.classList.remove('bump'), 430);
  }

  /* ================= 计时器 ================= */
  function updateTimerDisplay() {
    timerText.textContent = formatTime(state.timerAccum + (state.timerRunning ? performance.now() - state.timerStamp : 0));
  }

  function ensureTimerStarted() {
    if (state.finished) return;
    if (!state.timerStarted) {
      state.timerStarted = true;
      state.timerRunning = true;
      state.timerStamp = performance.now();
    }
  }

  function pauseTimer() {
    if (!state.timerRunning) return;
    state.timerAccum += performance.now() - state.timerStamp;
    state.timerRunning = false;
    updateTimerDisplay();
  }

  function resumeTimer() {
    if (state.finished || !state.timerStarted || state.timerRunning) return;
    if (isAnyModalOpen()) return;
    state.timerStamp = performance.now();
    state.timerRunning = true;
  }

  function resetTimer() {
    state.timerStarted = false;
    state.timerRunning = false;
    state.timerAccum = 0;
    state.timerStamp = 0;
    timerText.textContent = '00:00';
  }

  function getElapsed() {
    return state.timerAccum + (state.timerRunning ? performance.now() - state.timerStamp : 0);
  }

  /* ================= 渲染篮子 ================= */
  function renderBaskets() {
    basketGrid.innerHTML = '';
    SEASONS.forEach(meta => {
      const basket = document.createElement('button');
      basket.type = 'button';
      basket.className = 'basket ' + meta.key;
      basket.dataset.season = meta.name;
      basket.setAttribute('aria-label', meta.full + '篮子，已收集 0 个节气。可拖入卡片，或先选卡片再点这里。');

      const top = document.createElement('span');
      top.className = 'basket-top';
      top.innerHTML =
        '<span class="basket-icon" aria-hidden="true">' + meta.icon + '</span>' +
        '<span><span class="basket-name">' + meta.name + '</span><span class="basket-sub">' + meta.full + '</span></span>' +
        '<span class="basket-count" aria-hidden="true">0</span>';

      const items = document.createElement('span');
      items.className = 'basket-items';
      items.setAttribute('aria-hidden', 'true');

      const hint = document.createElement('span');
      hint.className = 'basket-hint';
      hint.textContent = '拖到这里';

      basket.append(top, items, hint);
      basket.addEventListener('click', () => onBasketClick(basket));
      basketGrid.appendChild(basket);
    });
  }

  function getBasketCount(basket) {
    return basket.querySelectorAll('.basket-chip').length;
  }

  function updateBasketAria(basket) {
    const meta = metaBySeason[basket.dataset.season];
    const count = getBasketCount(basket);
    basket.setAttribute(
      'aria-label',
      meta.full + '篮子，已收集 ' + count + ' 个节气。可拖入卡片，或先选卡片再点这里。'
    );
  }

  function addBasketChip(basket, term) {
    const items = basket.querySelector('.basket-items');
    const chip = document.createElement('span');
    chip.className = 'basket-chip';
    chip.title = term.name + '：' + term.desc;
    chip.innerHTML = '<span aria-hidden="true">' + term.icon + '</span>' + term.name;
    items.appendChild(chip);

    basket.classList.add('has-items');
    const count = getBasketCount(basket);
    const countEl = basket.querySelector('.basket-count');
    countEl.textContent = String(count);
    countEl.classList.remove('pop');
    void countEl.offsetWidth;
    countEl.classList.add('pop');
    updateBasketAria(basket);
  }

  function clearBasketChips() {
    basketGrid.querySelectorAll('.basket').forEach(basket => {
      basket.querySelector('.basket-items').innerHTML = '';
      basket.querySelector('.basket-count').textContent = '0';
      basket.classList.remove('has-items', 'drop-hover', 'correct-target', 'wrong-basket');
      updateBasketAria(basket);
    });
    basketGrid.classList.remove('awaiting');
  }

  /* ================= 渲染卡片 ================= */
  function createCard(term, index) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'term-card';
    card.style.setProperty('--i', String(index));
    card.setAttribute('aria-label', '节气卡片：' + term.name + '。可拖到季节篮子，也可以先点卡片再点篮子。');
    card.setAttribute('aria-pressed', 'false');
    card._term = term;
    card.innerHTML =
      '<span class="term-icon" aria-hidden="true">' + term.icon + '</span>' +
      '<span class="term-name">' + term.name + '</span>';

    bindCardEvents(card);
    return card;
  }

  function renderRound() {
    cardBoard.innerHTML = '';
    state.roundTerms.forEach((term, index) => {
      cardBoard.appendChild(createCard(term, index));
    });
    cardBoard.classList.remove('is-empty');
  }

  function updateHUD() {
    correctCountEl.textContent = String(state.correct);
    wrongCountEl.textContent = String(state.wrong);
    progressNum.textContent = String(state.correct);
  }

  /* ================= 选择与拖拽 ================= */
  function clearSelection() {
    if (state.selectedCard) {
      state.selectedCard.classList.remove('selected');
      state.selectedCard.setAttribute('aria-pressed', 'false');
    }
    state.selectedCard = null;
    basketGrid.classList.remove('awaiting');
    basketGrid.querySelectorAll('.basket.drop-hover').forEach(b => b.classList.remove('drop-hover'));
  }

  function selectCard(card) {
    if (!card || state.interactionLocked || state.finished || isAnyModalOpen()) return;
    ensureTimerStarted();

    if (state.selectedCard === card) {
      clearSelection();
      setHelper(INITIAL_HELPER);
      return;
    }

    clearSelection();
    state.selectedCard = card;
    card.classList.add('selected');
    card.setAttribute('aria-pressed', 'true');
    basketGrid.classList.add('awaiting');
    setHelper('已选中「' + card._term.name + '」，再点一个季节篮子吧！');
    try { card.focus({ preventScroll: true }); } catch (err) { /* 忽略旧浏览器 */ }
  }

  function onBasketClick(basket) {
    if (state.interactionLocked || state.finished || isAnyModalOpen()) return;
    if (state.drag) return;

    if (!state.selectedCard) {
      showToast('先点一张节气卡片，再点篮子哦～', 'info');
      setHelper('先点一张节气卡片，再来点季节篮子。');
      return;
    }

    const card = state.selectedCard;
    attemptPlace(card, basket);
  }

  function bindCardEvents(card) {
    card.addEventListener('pointerdown', onCardPointerDown);
    card.addEventListener('pointermove', onCardPointerMove);
    card.addEventListener('pointerup', onCardPointerUp);
    card.addEventListener('pointercancel', onCardPointerCancel);
    card.addEventListener('click', event => {
      // 键盘和读屏软件触发的 click 没有鼠标点击计数，交给点击选择逻辑。
      event.preventDefault();
      if (event.detail === 0 && !state.interactionLocked && !isAnyModalOpen()) {
        selectCard(card);
      }
    });
  }

  function onCardPointerDown(event) {
    if (event.button !== undefined && event.button !== 0) return;
    const card = event.currentTarget;
    if (state.interactionLocked || state.finished || isAnyModalOpen() || card.classList.contains('locked')) return;

    event.preventDefault();
    ensureTimerStarted();

    state.drag = {
      card,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
      lastDx: 0,
      lastDy: 0
    };

    try { card.setPointerCapture(event.pointerId); } catch (err) { /* 忽略 */ }
  }

  function onCardPointerMove(event) {
    const drag = state.drag;
    if (!drag || drag.pointerId !== event.pointerId || drag.card !== event.currentTarget) return;

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;

    if (!drag.moved && Math.hypot(dx, dy) > 7) {
      drag.moved = true;
      clearSelection();
      drag.card.classList.add('dragging');
      drag.card.style.zIndex = '60';
      const panel = drag.card.closest('.game-panel');
      if (panel) panel.classList.add('drag-active');
      basketGrid.classList.add('awaiting');
      setHelper('把它放进你认为是正确的季节篮子吧！');
    }

    if (drag.moved) {
      event.preventDefault();
      drag.lastDx = dx;
      drag.lastDy = dy;
      const tilt = Math.max(-7, Math.min(7, dx * 0.035));
      drag.card.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.055) rotate(' + tilt + 'deg)';
      highlightBasketAt(event.clientX, event.clientY);
    }
  }

  function onCardPointerUp(event) {
    const drag = state.drag;
    if (!drag || drag.pointerId !== event.pointerId || drag.card !== event.currentTarget) return;

    const card = drag.card;
    const wasMoved = drag.moved;
    const basket = wasMoved ? basketAtPoint(event.clientX, event.clientY) : null;

    try { card.releasePointerCapture(event.pointerId); } catch (err) { /* 忽略 */ }

    state.drag = null;
    clearDragHighlights();

    if (!wasMoved) {
      card.classList.remove('dragging');
      card.style.zIndex = '';
      card.style.transform = '';
      selectCard(card);
      return;
    }

    if (basket) {
      // 保持 transform 直到飞行克隆完成测量，卡片会飞向篮子。
      attemptPlace(card, basket);
    } else {
      snapCardBack(card);
      setHelper('卡片回到原位啦，再试一次吧。');
    }
  }

  function onCardPointerCancel(event) {
    const drag = state.drag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const card = drag.card;
    state.drag = null;
    clearDragHighlights();
    snapCardBack(card);
  }

  function clearDragHighlights() {
    basketGrid.classList.remove('awaiting');
    basketGrid.querySelectorAll('.basket.drop-hover').forEach(b => b.classList.remove('drop-hover'));
    const panel = cardBoard.closest('.game-panel');
    if (panel) panel.classList.remove('drag-active');
  }

  function highlightBasketAt(x, y) {
    const basket = basketAtPoint(x, y);
    basketGrid.querySelectorAll('.basket.drop-hover').forEach(b => {
      if (b !== basket) b.classList.remove('drop-hover');
    });
    if (basket) basket.classList.add('drop-hover');
  }

  function basketAtPoint(x, y) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
    // 用 elementsFromPoint 而不是 elementFromPoint：拖动时卡片会跟着指针，
    // 可能正盖在篮子上方；要穿透卡片找到下面的篮子。
    const stack = document.elementsFromPoint
      ? document.elementsFromPoint(x, y)
      : [document.elementFromPoint(x, y)];
    for (const el of stack) {
      if (!el) continue;
      const basket = el.closest('.basket');
      if (basket) return basket;
    }
    return null;
  }

  function snapCardBack(card) {
    const current = card.style.transform || 'none';
    card.classList.remove('dragging');
    card.style.zIndex = '';
    card.style.transform = '';
    if (current !== 'none' && typeof card.animate === 'function') {
      card.animate(
        [{ transform: current }, { transform: 'none' }],
        { duration: 240, easing: 'cubic-bezier(.2,.85,.35,1)' }
      );
    }
  }

  /* ================= 对错判定 ================= */
  function attemptPlace(card, basket) {
    if (!card || !basket || state.interactionLocked || state.finished) return;
    if (!card.isConnected || card.classList.contains('locked')) return;

    ensureTimerStarted();
    const isCorrect = card._term.season === basket.dataset.season;

    if (isCorrect) {
      handleCorrect(card, basket);
    } else {
      handleWrong(card, basket);
    }
  }

  function handleWrong(card, basket) {
    state.wrong += 1;
    if (card._term) state.mistakeTerms.add(card._term.name);
    updateHUD();
    popStat(wrongStat);
    clearSelection();
    showToast('再试一次～');
    setHelper('没关系，再试一次！卡片已经回到原位啦。');

    card.classList.remove('wrong');
    card.style.zIndex = '';
    card.style.transform = '';
    void card.offsetWidth;
    card.classList.add('wrong');
    basket.classList.remove('wrong-basket');
    void basket.offsetWidth;
    basket.classList.add('wrong-basket');

    card.classList.remove('dragging');
    window.setTimeout(() => {
      card.classList.remove('wrong');
      basket.classList.remove('wrong-basket');
    }, 620);

    try { card.focus({ preventScroll: true }); } catch (err) { /* 忽略 */ }
  }

  function handleCorrect(card, basket) {
    const term = card._term;
    const meta = metaBySeason[term.season];

    state.correct += 1;
    state.interactionLocked = true;
    pauseTimer();
    updateHUD();
    popStat(correctStat);
    clearSelection();
    basketGrid.classList.remove('awaiting');

    card.classList.add('locked');
    card.setAttribute('aria-disabled', 'true');
    basket.classList.add('correct-target');

    const firstRect = card.getBoundingClientRect();
    const clone = card.cloneNode(true);
    clone.classList.remove('selected', 'dragging', 'wrong');
    clone.classList.add('flying-card');
    clone.setAttribute('aria-hidden', 'true');
    clone.tabIndex = -1;
    Object.assign(clone.style, {
      position: 'fixed',
      left: firstRect.left + 'px',
      top: firstRect.top + 'px',
      width: firstRect.width + 'px',
      height: firstRect.height + 'px',
      margin: '0',
      transform: 'none',
      transition: 'transform .52s cubic-bezier(.22,.85,.3,1), opacity .52s ease',
      opacity: '1'
    });
    document.body.appendChild(clone);
    card.style.visibility = 'hidden';

    const targetRect = basket.getBoundingClientRect();
    const targetX = targetRect.left + targetRect.width / 2;
    const targetY = targetRect.top + Math.min(48, targetRect.height * .36);
    const dx = targetX - (firstRect.left + firstRect.width / 2);
    const dy = targetY - (firstRect.top + firstRect.height / 2);

    // 强制一次布局，确保克隆卡片从原位开始动画。
    void clone.getBoundingClientRect();
    window.requestAnimationFrame(() => {
      clone.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(.18) rotate(16deg)';
      clone.style.opacity = '.35';
    });

    setHelper('分类正确！看看它的节气小知识吧。');

    window.setTimeout(() => {
      clone.remove();
      card.remove();
      addBasketChip(basket, term);
      basket.classList.remove('correct-target');
      cardBoard.classList.toggle('is-empty', cardBoard.children.length === 0);

      if (state.correct >= TOTAL_CARDS) {
        // 最后一张也先展示“正确”知识卡，点“继续”后进入成绩面板。
        state.finishedPending = true;
      }

      showCorrectModal(term);
    }, 560);
  }

  /* ================= 正确弹窗 ================= */
  function showCorrectModal(term) {
    const meta = metaBySeason[term.season];
    correctIcon.textContent = term.icon;
    correctName.textContent = term.name;
    correctSeason.textContent = meta.full + ' · ' + meta.motto;
    correctSeason.className = 'season-tag ' + meta.key;
    correctDesc.textContent = term.desc;
    correctStep.textContent = String(state.correct);

    correctModal.hidden = false;
    syncInertAndScroll();
    spawnConfetti(correctModal.querySelector('.correct-card'), 16);
    focusFirst(correctModal);
  }

  function hideCorrectModal() {
    correctModal.hidden = true;
    syncInertAndScroll();
  }

  continueBtn.addEventListener('click', event => {
    hideCorrectModal();
    if (state.correct >= TOTAL_CARDS) {
      finishGame();
      return;
    }
    state.interactionLocked = false;
    resumeTimer();
    const left = TOTAL_CARDS - state.correct;
    setHelper('还剩 ' + left + ' 张节气卡片，继续加油！');
    // 键盘用户（Enter/空格触发时 detail 为 0）才把焦点移到下一张卡；
    // 鼠标或触屏不制造多余的焦点框，避免看起来像“已选中”。
    if (event.detail === 0) {
      const next = cardBoard.querySelector('.term-card:not(.locked)');
      if (next) {
        try { next.focus({ preventScroll: true }); } catch (err) { /* 忽略 */ }
      }
    }
  });

  /* ================= 结果面板 ================= */
  function renderResultStars(stars) {
    const ns = 'http://www.w3.org/2000/svg';
    resultStars.innerHTML = '';
    for (let i = 1; i <= 3; i++) {
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 100 100');
      svg.setAttribute('class', 'result-star' + (i > stars ? ' dim' : ''));
      svg.setAttribute('aria-hidden', 'true');
      svg.style.setProperty('--i', String(i - 1));
      const use = document.createElementNS(ns, 'use');
      use.setAttribute('href', '#starShape');
      use.setAttribute('width', '100');
      use.setAttribute('height', '100');
      svg.appendChild(use);
      resultStars.appendChild(svg);
    }
    resultStars.setAttribute('aria-label', '获得 ' + stars + ' 颗星，共 3 颗');
  }

  function finishGame() {
    state.finished = true;
    state.interactionLocked = true;
    pauseTimer();

    const elapsed = getElapsed();
    const total = state.correct;
    const attempts = total + state.wrong;
    const accuracy = attempts ? Math.round(total / attempts * 100) : 100;
    const retried = state.mistakeTerms.size;
    const firstTry = Math.max(0, total - retried);

    finalCorrect.textContent = String(total);
    finalWrong.textContent = String(state.wrong);
    finalTime.textContent = formatTime(elapsed);
    finalAccuracy.textContent = accuracy + '%';
    timerText.textContent = formatTime(elapsed);
    resultSummary.innerHTML =
      '<span class="rs-leaf" aria-hidden="true">🌿</span>' +
      '<span>本局 10 张卡片：<b>' + firstTry + '</b> 张一次答对，<b>' + retried + '</b> 张试错后答对。</span>';

    let stars = 1;
    if (state.wrong <= 1) stars = 3;
    else if (state.wrong <= 4) stars = 2;

    if (state.wrong === 0) {
      resultMessage.textContent = '十张卡片全部一次答对，节气小专家就是你，太厉害啦！';
    } else if (stars === 3) {
      resultMessage.textContent = '十位节气朋友全部回家，你记得又快又准，真棒！';
    } else if (stars === 2) {
      resultMessage.textContent = '十位节气朋友都回家了，再练一次，你会记得更牢！';
    } else {
      resultMessage.textContent = '每一张卡片都分类正确，坚持到底真棒！慢慢来，你会越来越熟悉节气。';
    }

    resultModal.hidden = false;
    renderResultStars(stars);
    syncInertAndScroll();
    spawnConfetti(resultModal.querySelector('.result-card'), 38);
    focusFirst(resultModal);
  }

  playAgainBtn.addEventListener('click', () => {
    resetGame();
  });

  resultAtlasBtn.addEventListener('click', () => {
    openAtlas('result');
  });

  /* ================= 图鉴 ================= */
  function renderAtlas() {
    atlasBody.innerHTML = SEASONS.map(meta => {
      const seasonTerms = TERMS.filter(t => t.season === meta.name);
      const items = seasonTerms.map((term, index) => {
        return (
          '<button class="atlas-item" type="button" data-term="' + term.name + '" ' +
          'aria-label="查看' + term.name + '的详细介绍">' +
            '<span class="atlas-item-icon" aria-hidden="true">' + term.icon + '</span>' +
            '<span class="atlas-item-copy">' +
              '<span class="atlas-item-name">' + term.name + '<em>' + meta.name + '</em></span>' +
              '<span class="atlas-item-desc">' + term.desc + '</span>' +
            '</span>' +
          '</button>'
        );
      }).join('');

      return (
        '<section class="atlas-group ' + meta.key + '" aria-labelledby="atlasGroup-' + meta.key + '">' +
          '<div class="atlas-group-head">' +
            '<span class="atlas-group-icon" aria-hidden="true">' + meta.icon + '</span>' +
            '<span class="atlas-group-name" id="atlasGroup-' + meta.key + '">' + meta.full + '</span>' +
            '<span class="atlas-group-sub">' + meta.motto + '</span>' +
            '<span class="atlas-group-count">' + seasonTerms.length + ' 个节气</span>' +
          '</div>' +
          '<div class="atlas-grid">' + items + '</div>' +
        '</section>'
      );
    }).join('');
  }

  function openAtlas(source) {
    if (!atlasModal.hidden) return;
    state.atlasReturnFocus = document.activeElement;
    state.atlasWasRunning = state.timerRunning;
    pauseTimer();
    atlasBackBtn.textContent = source === 'result' ? '返回成绩单' : '回到游戏';
    atlasModal.hidden = false;
    syncInertAndScroll();
    focusFirst(atlasModal);
  }

  function closeAtlas() {
    if (atlasModal.hidden) return;
    atlasModal.hidden = true;
    syncInertAndScroll();
    if (state.atlasWasRunning && !state.finished) {
      resumeTimer();
    }
    if (state.atlasReturnFocus && typeof state.atlasReturnFocus.focus === 'function') {
      try { state.atlasReturnFocus.focus({ preventScroll: true }); } catch (err) { /* 忽略 */ }
    }
  }

  function openDetail(termName) {
    const term = TERMS.find(t => t.name === termName);
    if (!term) return;
    const meta = metaBySeason[term.season];
    const seasonTerms = TERMS.filter(t => t.season === term.season);
    const seasonIndex = seasonTerms.findIndex(t => t.name === term.name) + 1;
    const overallIndex = TERMS.findIndex(t => t.name === term.name) + 1;

    state.detailReturnFocus = document.activeElement;
    detailIcon.textContent = term.icon;
    detailSeason.textContent = meta.full;
    detailSeason.className = 'season-tag ' + meta.key;
    detailName.textContent = term.name;
    detailOrder.textContent = meta.full + '第 ' + seasonIndex + ' 个节气 · 二十四节气第 ' + overallIndex + ' 个';
    detailDesc.textContent = term.desc;

    detailModal.hidden = false;
    syncInertAndScroll();
    focusFirst(detailModal);
  }

  function closeDetail() {
    if (detailModal.hidden) return;
    detailModal.hidden = true;
    syncInertAndScroll();
    if (state.detailReturnFocus && typeof state.detailReturnFocus.focus === 'function') {
      try { state.detailReturnFocus.focus({ preventScroll: true }); } catch (err) { /* 忽略 */ }
    }
  }

  atlasBody.addEventListener('click', event => {
    const item = event.target.closest('.atlas-item');
    if (!item) return;
    openDetail(item.dataset.term);
  });

  atlasBtn.addEventListener('click', () => openAtlas('game'));
  atlasCloseBtn.addEventListener('click', closeAtlas);
  atlasBackBtn.addEventListener('click', closeAtlas);
  atlasBackdrop.addEventListener('click', closeAtlas);
  detailCloseBtn.addEventListener('click', closeDetail);
  detailOkBtn.addEventListener('click', closeDetail);
  detailBackdrop.addEventListener('click', closeDetail);

  /* ================= 重置 / 新一局 ================= */
  function resetGame() {
    hideToast();
    clearSelection();
    state.drag = null;
    state.correct = 0;
    state.wrong = 0;
    state.finished = false;
    state.finishedPending = false;
    state.interactionLocked = false;
    state.mistakeTerms.clear();
    clearDragHighlights();

    correctModal.hidden = true;
    resultModal.hidden = true;
    atlasModal.hidden = true;
    detailModal.hidden = true;
    syncInertAndScroll();

    clearBasketChips();
    resetTimer();
    updateHUD();
    setHelper(INITIAL_HELPER);

    roundSeed += 1;
    state.roundTerms = pickRoundTerms();
    renderRound();
    cardBoard.classList.remove('is-empty');

    // 将焦点放回第一张卡片附近，方便键盘用户继续游戏。
    const firstCard = cardBoard.querySelector('.term-card');
    if (firstCard) {
      try { firstCard.focus({ preventScroll: true }); } catch (err) { /* 忽略 */ }
      if (typeof firstCard.blur === 'function') firstCard.blur();
    }
  }

  resetBtn.addEventListener('click', () => {
    resetGame();
    showToast('新的一局开始啦！', 'info');
  });

  /* ================= 礼花 ================= */
  function spawnConfetti(container, count) {
    if (!container) return;
    container.querySelectorAll('.confetti').forEach(el => el.remove());
    const colors = ['#ffd34e', '#ff8a5b', '#69cf7a', '#67b9e8', '#f47fb0', '#b58cf0', '#fff2a8'];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti';
      piece.setAttribute('aria-hidden', 'true');
      piece.style.left = (5 + Math.random() * 90) + '%';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.setProperty('--dx', (Math.random() * 180 - 90) + 'px');
      piece.style.setProperty('--dy', (260 + Math.random() * 230) + 'px');
      piece.style.setProperty('--rot', (Math.random() * 900 - 450) + 'deg');
      piece.style.setProperty('--dur', (1.15 + Math.random() * .8) + 's');
      piece.style.setProperty('--delay', (Math.random() * .28) + 's');
      piece.style.width = (5 + Math.random() * 6) + 'px';
      piece.style.height = (8 + Math.random() * 10) + 'px';
      container.appendChild(piece);
      window.setTimeout(() => piece.remove(), 2600);
    }
  }

  /* ================= 弹窗焦点管理 ================= */
  document.addEventListener('keydown', event => {
    const top = getTopModalLayer();
    if (!top) return;

    if (event.key === 'Escape') {
      if (!detailModal.hidden) {
        event.preventDefault();
        closeDetail();
      } else if (!atlasModal.hidden) {
        event.preventDefault();
        closeAtlas();
      }
      return;
    }

    if (event.key !== 'Tab') return;
    const focusables = Array.from(top.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(el => el.offsetParent !== null || el === document.activeElement);
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* ================= 启动 ================= */
  function init() {
    renderBaskets();
    renderAtlas();
    state.roundTerms = pickRoundTerms();
    renderRound();
    updateHUD();
    resetTimer();

    timerInterval = window.setInterval(() => {
      if (state.timerRunning) updateTimerDisplay();
    }, 200);
  }

  init();
})();
