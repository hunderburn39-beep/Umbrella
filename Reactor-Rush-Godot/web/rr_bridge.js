/* Reactor Rush V5.2 — bridge between the Godot Web export and the engine (engine.js).
   Same rules as Reactor-Rush/index.html (Reactoonz 2 rules): independent rounds, win credited as round2(win x bet).
   Godot only draws what this returns. */
(function () {
  'use strict';
  var E = window.RREngine, rng = null, wagered = 0, paid = 0;
  function newSeed() { var a = new Uint32Array(1); if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a); else a[0] = Math.random() * 4294967296; return a[0] >>> 0; }
  // 'u' uncharged, 'e' electric, 'g1' Energoon 1x1, 'G1' Gargantoon 1x1; blocks carry their id: 'g2#7', 'G3#4', 'G2#5'
  function cell(x) { if (!x) return ''; if (x.k === 'n') return 't' + x.t; return x.size > 1 ? x.k + '#' + x.gid : x.k; }
  var SKIN_KEY = 'rrg-skin33';
  // Test mode for the automatic browser test only (?rrtest_garg=1): Quantumeter levels 8/14/20/26 so giant wilds appear quickly. Shown on screen.
  var TEST = /[?&]rrtest_garg=1/.test(location.search);
  function cfg() { return TEST ? Object.assign({}, E.DEFAULTS, { qmLevels: [8, 14, 20, 26] }) : E.DEFAULTS; }
  function pick(accept, maxBytes, cb) {
    var inp = document.createElement('input'); inp.type = 'file'; inp.accept = accept; inp.style.display = 'none';
    inp.onchange = function () {
      var f = inp.files && inp.files[0]; inp.remove();
      if (!f) return;
      if (f.size > maxBytes) { cb('ERR:size'); return; }
      var rd = new FileReader(); rd.onload = function () { cb(String(rd.result)); }; rd.onerror = function () { cb('ERR:read'); }; rd.readAsDataURL(f);
    };
    document.body.appendChild(inp); inp.click();
  }
  window.RRG = {
    ready: function () { return !!E; },
    testMode: function () { return TEST ? 'yes' : 'no'; },
    // custom horizontal background (as the HTML V3.3 option): WebP/PNG/JPEG up to 3 MB, kept in this browser
    pickSkin: function (cb) { pick('image/webp,image/png,image/jpeg', 3000000, function (d) {
      if (d.indexOf('ERR:') !== 0 && !/^data:image\/(webp|png|jpeg);base64,/.test(d)) d = 'ERR:type';
      if (d.indexOf('ERR:') !== 0) { try { localStorage.setItem(SKIN_KEY, d); } catch (e) {} }
      cb(d); }); },
    savedSkin: function () { try { return localStorage.getItem(SKIN_KEY) || ''; } catch (e) { return ''; } },
    clearSkin: function () { try { localStorage.removeItem(SKIN_KEY); } catch (e) {} return 'ok'; },
    // replacement music (.mp3), this session only
    pickMusic: function (cb) { pick('audio/mpeg,audio/mp3,.mp3', 30000000, cb); },
    init: function (seed) {
      if (!E) return 'missing';
      rng = E.createRng(seed ? seed >>> 0 : newSeed());
      wagered = 0; paid = 0;
      return 'ok';
    },
    spin: function (bet) {
      var res = E.playRoundTrace(rng, cfg());
      var won = Math.round(res.win * bet * 100) / 100;
      wagered += bet; paid += won;
      var frames = res.frames.map(function (f) {
        return { type: f.type, grid: f.grid.map(cell), clusters: (f.clusters || []).map(function (c) { return c.cells; }),
          win: f.win || 0, total: f.total || 0, qm: f.qm || 0, level: f.level || 0, fl: f.fl || 0, flMax: f.flMax || 4,
          garg: !!f.garg, ovc: !!f.ovc, spawn: f.spawn || [], reactor: f.reactor || 0, pair: f.pair || [],
          electric: f.electric || [], zap: f.zap || [], fluct: (typeof f.fluct === 'number' ? f.fluct : 0) };
      });
      return JSON.stringify({ win: res.win, credited: won, frames: frames, paid: paid, wagered: wagered });
    },
  };
})();
