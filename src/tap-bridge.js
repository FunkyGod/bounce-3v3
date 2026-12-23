/* TapTap Play 宿主桥：演示模式、接手、心跳、安全区与 host 存档（feedStore） */
(function () {
  'use strict';
  var IN_FEED = window.parent !== window;
  function send(type, p) {
    if (!IN_FEED) return;
    try {
      parent.postMessage(Object.assign({ __g: 1, type: type }, p || {}), '*');
    } catch (e) {}
  }

  /* ---- 存档：feed 内用 window.name 里的 feedStore 并通过 store 消息写回 ---- */
  var store = {};
  if (IN_FEED) {
    try {
      store = JSON.parse(window.name || '{}').feedStore || {};
    } catch (e) {
      store = {};
    }
    var pushStore = function () {
      send('store', { data: store });
    };
    window.__bounceHostStorage = {
      getItem: function (k) {
        return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null;
      },
      setItem: function (k, v) {
        store[k] = String(v);
        pushStore();
      },
      removeItem: function (k) {
        delete store[k];
        pushStore();
      },
    };
  }

  var feed = { mode: IN_FEED ? 'ai' : 'human', running: true, ready: false, muted: false, gotInit: !IN_FEED };
  var game = null;
  var lastSent = '';
  var lastPush = 0;
  var demoStart = 0;
  var DEMO_MAX_MS = 20000;

  function audioSys() {
    return game && game.audio ? game.audio : null;
  }

  function bestScore() {
    try {
      var raw = window.__bounceHostStorage ? window.__bounceHostStorage.getItem('bounce-record') : null;
      if (!raw) return 0;
      var r = JSON.parse(raw);
      return Math.max(0, r.wins | 0);
    } catch (e) {
      return 0;
    }
  }

  function snapshot() {
    var scores = (game && game.scores) || { BOS: 0, HOU: 0 };
    var over = !!game && (game.phase === 'over' || game.phase === 'menu');
    return {
      score: scores.BOS | 0,
      best: Math.max(bestScore(), scores.BOS | 0),
      personalScore: feed.mode === 'human' ? scores.BOS | 0 : 0,
      round: (game && game.quarter) || 1,
      over: over && feed.mode === 'human' ? game.phase === 'over' : false,
      label: game
        ? feed.mode === 'human'
          ? 'BOS ' + (scores.BOS | 0) + ' : ' + (scores.HOU | 0) + ' HOU'
          : '演示 · BOS ' + (scores.BOS | 0) + ' : ' + (scores.HOU | 0) + ' HOU'
        : '',
      audio: 'none',
    };
  }

  function pushState(force) {
    if (!IN_FEED || !feed.ready) return;
    var s = snapshot();
    var k = JSON.stringify(s);
    if (force || k !== lastSent || performance.now() - lastPush > 900) {
      lastSent = k;
      lastPush = performance.now();
      send('state', s);
    }
  }

  function applySafe(s) {
    s = s || {};
    var st = document.documentElement.style;
    st.setProperty('--tap-safe-t', (s.top || 0) + 'px');
    st.setProperty('--tap-safe-r', (s.right || 0) + 'px');
    st.setProperty('--tap-safe-b', (s.bottom || 0) + 'px');
    st.setProperty('--tap-safe-l', (s.left || 0) + 'px');
  }

  function startDemo() {
    if (!game) return;
    game.setDemoMode(true);
    try {
      var a = audioSys();
      if (a) {
        a.setMuted(true);
        a.setHype(0.15);
      }
    } catch (e) {}
    if (game.phase === 'menu' || game.phase === 'over') game.startGame('normal');
    else game.restart();
    demoStart = performance.now();
    pushState(true);
  }

  function startHuman() {
    if (!game) return;
    var wasDemo = game.demoMode;
    game.setDemoMode(false);
    try {
      var a = audioSys();
      if (a) a.setMuted(!!feed.muted);
    } catch (e) {}
    if (game.phase === 'menu' || game.phase === 'over') {
      game.startGame('normal');
    } else if (wasDemo) {
      // continue：保留当前回合，玩家立刻接手
      game._updateControl();
    }
    pushState(true);
  }

  function restartDemo() {
    if (!game || feed.mode !== 'ai') return;
    game.restart();
    demoStart = performance.now();
    pushState(true);
  }

  addEventListener('message', function (e) {
    var m = e.data;
    if (!m || !m.__h || e.source !== window.parent) return;
    switch (m.type) {
      case 'init':
        feed.gotInit = true;
        if (m.safe) applySafe(m.safe);
        feed.mode = m.mode || 'ai';
        feed.muted = !!m.muted;
        if (game) {
          if (feed.mode === 'ai') startDemo();
          else startHuman();
        }
        if (feed.ready) {
          send('ready', snapshot());
          pushState(true);
        }
        break;
      case 'run':
        feed.running = !!m.on;
        if (m.visit) feed.visit = m.visit;
        if (feed.running && feed.mode === 'ai' && game && game.phase === 'menu') startDemo();
        if (feed.running) pushState(true);
        break;
      case 'mode':
        feed.mode = m.mode || 'human';
        if (feed.mode === 'ai') startDemo();
        else startHuman();
        pushState(true);
        break;
      case 'restart':
        if (feed.mode === 'ai') restartDemo();
        break;
      case 'safe':
        applySafe(m.safe || {});
        break;
      case 'mute':
        feed.muted = !!m.muted;
        try {
          var a = audioSys();
          if (a) a.setMuted(feed.muted || feed.mode !== 'human');
        } catch (e) {}
        break;
      case 'unlock':
        try {
          var au = audioSys();
          if (au && feed.mode === 'human') {
            au.init();
            au.resume();
          }
        } catch (e) {}
        break;
      case 'input':
        // 接手用：若玩家在演示中点击，mode 消息已先到并切换为 human；这里只负责音频唤醒
        if (feed.mode === 'human') {
          try {
            var ax = audioSys();
            if (ax) {
              ax.init();
              ax.resume();
            }
          } catch (e) {}
        }
        break;
    }
  });

  for (var i = 0, evs = ['selectstart', 'contextmenu', 'dragstart']; i < evs.length; i++) {
    document.addEventListener(
      evs[i],
      function (e) {
        e.preventDefault();
      },
      false
    );
  }
  document.addEventListener('gesturestart', function (e) { e.preventDefault(); }, { passive: false });

  addEventListener('keydown', function (e) {
    if (IN_FEED && (['PageUp', 'PageDown', 'Escape'].indexOf(e.key) >= 0 || (feed.mode !== 'human' && ['ArrowUp', 'ArrowDown'].indexOf(e.key) >= 0))) {
      e.preventDefault();
      send('key', { key: e.key });
    }
  });

  function syncTitle() {
    try {
      if (window.xdI18n && window.xdI18n.t) {
        var t = window.xdI18n.t('_meta.title');
        if (t && t !== '_meta.title') document.title = t;
      }
    } catch (e) {}
  }

  function bootCheck() {
    if (!game && window.__game) {
      game = window.__game;
      syncTitle();
    }
    if (game && !feed.ready) {
      feed.ready = true;
      send('ready', snapshot());
      if (feed.gotInit && feed.mode === 'ai') startDemo();
      pushState(true);
    }
  }
  var bootTimer = setInterval(function () {
    bootCheck();
    if (feed.ready) {
      clearInterval(bootTimer);
      // 严格宿主未发送 init 时，iframe 内也默认自动演示
      setTimeout(function () {
        if (IN_FEED && !feed.gotInit && game && game.phase === 'menu') {
          feed.gotInit = true;
          startDemo();
        }
      }, 600);
    }
  }, 60);

  setInterval(function () {
    bootCheck();
    if (feed.ready && feed.running && IN_FEED) pushState(false);
    if (game && feed.mode === 'ai') {
      if (game.phase === 'over') {
        if (performance.now() - demoStart > 800) restartDemo();
      } else if (demoStart && performance.now() - demoStart > DEMO_MAX_MS) {
        restartDemo();
      }
    }
  }, 250);
})();
