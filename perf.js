/* Sports Chrono: the performance timer (Johan, 24 Nov 2026): 0 to 100, 100 to 200 and a rolling 80 to 120 km/h, from
 * GPS speed with the motion sensor marking the exact launch. Pure logic, no screen; time passed in; ports to the board
 * (firmware/components/chrono_core/perf.c, replayed exactly).
 *
 *  - Starts by itself. 0 to 100 is armed when the car has stood still (GPS under stillKmh: a parked GPS wanders a
 *    km/h or two) for a second; the run starts at the launch: the motion sensor's raw forward g crossing launchG, dated
 *    back to its last quiet reading (under quietG, where the pull began; later onsets only after quietMs settled), or
 *    without it where the speed left 0 between the last still and first moving readings (readings over workBackMs apart:
 *    worked back to 0 km/h from the first two moving readings).
 *  - GPS times are when the speed was measured: the caller takes off the receiver's delay (the board stamps fixes from
 *    satellite time; the simulator's drive model delivers them 300 ms late).
 *  - Each GPS reading is checked against its neighbours (one reading late): a fix over wildKmh beyond both the readings
 *    either side is taken as on the line between them, so one wild fix is neither a finish nor a lift. A reading older than the last starts again (a clock step after a GPS restart).
 *  - Each finish (100, 200, 120) is the moment the speed crosses it, interpolated between readings, as is the start of
 *    100 to 200 (the 100 crossing of a hard pull) and of 80 to 120 (the 80 crossing of a hard pull).
 *  - Only a full pull counts, and is followed at all (timing(), which holds back the song pop-up, is on only then): the
 *    speed must never fall more than liftKmh below its best of the run, must keep up with a pace line (0 to 100: an
 *    average of pace0g from the launch; 100 to 200: pace100g; 80 to 120: pace80g, each with paceKmh of slack), and the
 *    run must finish within its time limit. 100 to 200 starts at 100 only within a timed 0 to 100 or a hard pull
 *    (startG); 80 to 120 needs a hard pull at 80 (fullG); the pull is the speed's slope over about a second (two
 *    readings 0.2 s apart are mostly noise).
 *  - A gap in the GPS over gapMs drops the run (no guessing across a tunnel).
 *  - 80 to 120 also from a steady 80 floored (see roll80MaxKmh). A card stays up at least minShowMs before the next.
 *  - Nothing shows during a run. A finished run gives a result: { kind, ms, best (the best before it), isBest, at, wall }
 *    (at: the card's start, the caller's clock; wall: seconds since 1970 when the clock is known, else 0); the screen
 *    shows it as a card (popupMs) and the board saves it (best and recent, per car).
 */
(function (root) {
  'use strict';
  var KINDS = {
    '0-100':   { from: 0,   to: 100, maxMs: 15000 },
    '100-200': { from: 100, to: 200, maxMs: 40000 },
    '80-120':  { from: 80,  to: 120, maxMs: 12000 }
  };
  var DEFAULTS = { stillKmh: 3, armMs: 1000, launchG: 0.15, quietG: 0.05, liftKmh: 3, wildKmh: 2, quietMs: 300, workBackMs: 400, minShowMs: 5000, roll80MaxKmh: 90, gapMs: 1500, fullG: 0.2, startG: 0.15,
                   pace0g: 0.3, pace100g: 0.12, pace80g: 0.2, paceKmh: 5, slopeMs: 1000, popupMs: 8000, recent: 10 };
  var KMH_MS_PER_G = 9.80665 * 3.6 / 1000;   // km/h gained per ms at 1 g
  function fin(v) { return typeof v === 'number' && isFinite(v); }
  function okRun(r) { return r && KINDS[r.kind] && fin(r.ms) && r.ms > 0; }
  function create(opts, saved) {
    var cfg = {}, k; for (k in DEFAULTS) cfg[k] = DEFAULTS[k]; if (opts) for (k in opts) cfg[k] = opts[k];
    var best = {}; for (k in KINDS) best[k] = saved && saved.best && fin(saved.best[k]) && saved.best[k] > 0 ? saved.best[k] : null;   // (a damaged record: none)
    var recent = saved && Array.isArray(saved.recent) ? saved.recent.filter(okRun).slice(-cfg.recent) : [];
    var s = { cfg: cfg, best: best, recent: recent, shown: null, shownAt: -Infinity, next: null, above: false, quietAt: null, quietFrom: null, launchMark: null };
    restart(s); return s;
  }
  function restart(s) {   // the filter and every run start again (a bad reading, a clock step)
    s.before = null; s.pend = null; s.prev = null; s.hist = []; s.still = null; s.armed = false; s.lastStill = null; drop(s);
  }
  /* when the speed crossed v between readings a and b (each { t, kmh }), linearly */
  function cross(a, b, v) { return a.t + (b.t - a.t) * (v - a.kmh) / (b.kmh - a.kmh); }
  /* the pull (g): the least-squares slope of the speed over the last slopeMs (at least 400 ms of readings), else the
     last two readings' */
  function pull(s) {
    var h = s.hist, n = h.length, i, mt = 0, mv = 0, a = 0, b = 0;
    if (n < 2) return null;
    if (h[n - 1].t - h[0].t < 400) { var p = h[n - 2], c = h[n - 1]; return (c.kmh - p.kmh) / (c.t - p.t) / KMH_MS_PER_G; }
    for (i = 0; i < n; i++) { mt += h[i].t; mv += h[i].kmh; } mt /= n; mv /= n;
    for (i = 0; i < n; i++) { a += (h[i].t - mt) * (h[i].kmh - mv); b += (h[i].t - mt) * (h[i].t - mt); }
    return b > 0 ? a / b / KMH_MS_PER_G : null;
  }
  function finish(s, kind, ms, at, wall, out) {
    var before = s.best[kind], isBest = before == null || ms < before;
    if (isBest) s.best[kind] = ms;
    var r = { kind: kind, ms: ms, best: before, isBest: isBest, at: at, wall: fin(wall) && wall > 0 ? wall : 0 };
    s.recent.push(r); if (s.recent.length > s.cfg.recent) s.recent.shift();
    // a card still in its first minShowMs stays up that long; this one follows it (Johan, 30 Nov 2026: a launch past 120
    // showed the 0-100 card only 1.6 s); at: when its card starts
    promote(s, at);
    if (s.shown && at - s.shownAt < s.cfg.minShowMs) { r.at = s.shownAt + s.cfg.minShowMs; s.next = r; }
    else { s.shown = r; s.shownAt = at; s.next = null; }
    out.push(r);
  }
  function drop(s) { s.launch = null; s.launchWorked = false; s.from100 = null; s.from80 = null; s.used80 = false; s.max = 0; }
  function promote(s, now) { if (s.next && now >= s.next.at) { s.shown = s.next; s.shownAt = s.next.at; s.next = null; } }
  /* one filtered reading */
  function step(s, t, kmh, at, wall, out) {
    var c = s.cfg, p = s.prev, cur = { t: t, kmh: kmh };
    if (p && t - p.t > c.gapMs) { drop(s); p = null; s.hist = []; }        // a gap: no guessing across it
    if (s.hist.length === 16) s.hist.shift();   // (the board keeps 16)
    s.hist.push(cur); while (s.hist.length > 2 && t - s.hist[0].t > c.slopeMs) s.hist.shift();
    // standing still arms 0 to 100
    if (kmh < c.stillKmh) { if (s.still == null) s.still = t; if (t - s.still >= c.armMs) s.armed = true; s.lastStill = t; drop(s); }
    else s.still = null;
    if (p && s.launchWorked && s.launch != null && kmh > p.kmh && p.kmh >= c.stillKmh) {   // the second moving reading (GPS at 1 a second): worked back to 0 km/h
      s.launch = Math.max(s.lastStill != null ? s.lastStill : -Infinity, t - kmh * (t - p.t) / (kmh - p.kmh)); s.launchWorked = false;
    }
    if (p && s.armed && kmh >= c.stillKmh && s.launch == null) {           // pulling away from standstill
      s.armed = false; s.max = kmh;
      if (s.launchMark != null && s.launchMark <= t && s.launchMark >= p.t - 1000) s.launch = s.launchMark;   // the motion sensor's mark
      else { s.launch = Math.max(p.t, cross(p, cur, 0)); s.launchWorked = t - p.t > c.workBackMs; }        // (readings far apart: refined at the next one)
      s.launchMark = null;
    }
    if (s.launchMark != null && t - s.launchMark > 1000) s.launchMark = null;   // a jolt while waiting is not a launch
    if (p) {
      // the time limits and the pace lines: a run that can no longer count is dropped (and timing() goes off)
      if (s.launch != null && (t - s.launch > KINDS['0-100'].maxMs || !s.launchWorked && kmh + c.paceKmh < c.pace0g * KMH_MS_PER_G * (t - s.launch))) s.launch = null;   // (the pace from the launch once it is known)
      if (s.from100 != null && (t - s.from100 > KINDS['100-200'].maxMs || kmh + c.paceKmh < 100 + c.pace100g * KMH_MS_PER_G * (t - s.from100))) s.from100 = null;
      if (s.from80 != null && (t - s.from80 > KINDS['80-120'].maxMs || kmh + c.paceKmh < 80 + c.pace80g * KMH_MS_PER_G * (t - s.from80))) s.from80 = null;
    }
    if (p && kmh > p.kmh) {
      var g = pull(s);
      if (p.kmh < 100 && kmh >= 100) {
        var t100 = cross(p, cur, 100), timed = s.launch != null;
        if (timed) finish(s, '0-100', t100 - s.launch, at, wall, out);
        s.launch = null; s.from100 = timed || (g != null && g >= c.startG) ? t100 : null;   // 100 to 200 from a timed or hard pull
      }
      if (p.kmh < 80 && kmh >= 80) { s.from80 = g != null && g >= c.fullG ? cross(p, cur, 80) : null; s.used80 = s.from80 != null; }
      // floored from a steady 80 (Johan, 30 Nov 2026): a hard pull first seen between 80 and roll80MaxKmh starts 80 to 120
      // where its line through the last second's readings meets 80; once per pull
      else if (s.from80 == null && !s.used80 && p.kmh >= 80 && kmh <= c.roll80MaxKmh && g != null && g >= c.fullG) {
        s.from80 = Math.max(s.hist[0].t, t - (kmh - 80) / (g * KMH_MS_PER_G)); s.used80 = true;
      }
      if (p.kmh < 120 && kmh >= 120 && s.from80 != null) { finish(s, '80-120', cross(p, cur, 120) - s.from80, at, wall, out); s.from80 = null; }
      if (p.kmh < 200 && kmh >= 200 && s.from100 != null) { finish(s, '100-200', cross(p, cur, 200) - s.from100, at, wall, out); s.from100 = null; }
    }
    if (kmh < 78) s.used80 = false;   // (well under 80: a new pull may start one)
    if (kmh > s.max) s.max = kmh;
    else if (s.max - kmh > c.liftKmh) { drop(s); s.max = kmh; }             // lifted: every run in progress is dropped quietly
    s.prev = cur;
  }
  /* a GPS speed reading at the time it was measured, t (ms); wall: seconds since 1970 now (0: unknown); at: the caller's
     clock now, for the card (default t). Returns the runs finished by this reading (usually none; a reading late). */
  function speed(s, t, kmh, wall, at) {
    var out = [], c = s.cfg, q = s.pend, cur = { t: t, kmh: kmh }; at = fin(at) ? at : t;
    if (!fin(t) || !fin(kmh) || kmh < 0 || (q && t <= q.t)) { restart(s); return out; }   // a bad reading or a clock step: start again
    if (q) {
      var v = q.kmh, b = s.before;
      if (b && q.t - b.t <= c.gapMs && t - q.t <= c.gapMs &&   // one fix beyond both its neighbours: on the line between them instead
          (q.kmh > Math.max(b.kmh, kmh) + c.wildKmh || q.kmh < Math.min(b.kmh, kmh) - c.wildKmh)) v = b.kmh + (kmh - b.kmh) * (q.t - b.t) / (t - b.t);
      step(s, q.t, v, at, wall, out);
      s.before = { t: q.t, kmh: v };   // (as used: a wild fix never judges the next)
    } else s.before = null;
    s.pend = cur;
    return out;
  }
  /* the motion sensor's raw forward acceleration (g) at time t (not the G dial's smoothed one: that crosses late):
     marks the launch while armed, dated back to its last quiet reading */
  function accel(s, t, longG) {
    if (!fin(longG)) { s.above = false; s.wasQuiet = false; return; }
    if (longG < s.cfg.quietG) { if (!s.wasQuiet) s.quietFrom = t; s.quietAt = t; s.wasQuiet = true; } else s.wasQuiet = false;   // (a quiet stretch: from quietFrom to quietAt)
    var over = longG >= s.cfg.launchG;
    // the onset of a pull while armed; once marked, only a new onset after settling (quietMs under quietG) moves it (axle
    // tramp at the launch dips and rises again: not a new launch)
    if (over && !s.above && s.armed && (s.launchMark == null || s.quietAt - s.quietFrom >= s.cfg.quietMs))
      s.launchMark = s.quietAt != null && t - s.quietAt <= 1000 ? s.quietAt : t;
    s.above = over;
  }
  /* what the screen shows: the last result for popupMs after it, else null */
  function card(s, now) {
    var n = s.next; if (n && now >= n.at) return now - n.at < s.cfg.popupMs ? n : null;
    return s.shown && now - s.shownAt < s.cfg.popupMs ? s.shown : null;
  }
  /* held behind a turn (Johan, 1 Dec 2026: within 1 km the turn wins): the card's time stands still for dt, so it shows in
     full, its hands sweeping from the start, once the turn has gone */
  function defer(s, now, dt) {
    if (!(dt > 0)) return;
    if (s.next && now >= s.next.at && now - s.next.at < s.cfg.popupMs) { s.next.at += dt; return; }
    if (s.shown && now - s.shownAt < s.cfg.popupMs) { s.shownAt += dt; s.shown.at += dt; }
  }
  /* a tap on the card: it goes, and one waiting behind it shows now */
  function dismiss(s, now) { promote(s, now); s.shown = null; if (s.next) { s.next.at = now; promote(s, now); } }
  /* timing now (a run under way): no song pop-up meanwhile (Johan, 26 Nov 2026) */
  function timing(s) { return s.launch != null || s.from100 != null || s.from80 != null; }
  function saved(s) { return { best: Object.assign({}, s.best), recent: s.recent.map(function (r) { return { kind: r.kind, ms: r.ms, best: r.best, isBest: r.isBest, wall: r.wall }; }) }; }
  /* the card (Johan, 30 Nov 2026): one turn of the hands is 12 s (60 s for 100 to 200); the red sweeps out to this run,
     easing to a stop, in SWEEP_MS for half a turn or less (longer for more, so it never moves faster than that); the green
     waits at the best before it (none on a first run). from: where the red stood when this card came (a card replacing
     one still showing: it sweeps on from there, never jumps; else 0). Degrees from 12 o'clock. */
  var TURN_MS = { '0-100': 12000, '80-120': 12000, '100-200': 60000 }, SWEEP_MS = 1400;
  function hands(r, now, from) {
    var turn = TURN_MS[r.kind], to = 360 * r.ms / turn, a = from || 0, dur = SWEEP_MS * Math.max(1, Math.abs(to - a) / 180);
    var f = Math.min(1, Math.max(0, (now - r.at) / dur)), e = 1 - Math.pow(1 - f, 3);
    return { red: a + (to - a) * e, green: r.best != null ? 360 * r.best / turn : null };
  }
  /* its three lines: "0–100 KM/H", "6.31" (the S is the page's; small: ten seconds or more, set smaller so it stays clear of
     the plate's rim, art director 30 Nov 2026), and "NEW BEST · −0.11", "FIRST RUN" or "BEST 6.42 · +0.10" */
  function s2(ms) { return (Math.round(ms / 10) / 100).toFixed(2); }   // hundredths, rounded half up as the board does
  function texts(r) {
    var d = r.best != null ? Math.round(r.ms / 10) - Math.round(r.best / 10) : null;   // the gap in hundredths, from the shown times
    return { title: r.kind.replace('-', '\u2013') + ' KM/H', value: s2(r.ms), small: s2(r.ms).length > 4, newBest: !!r.isBest,
             note: r.isBest ? (d == null ? 'FIRST RUN' : 'NEW BEST \u00b7 \u2212' + (Math.abs(d) / 100).toFixed(2))
                            : 'BEST ' + s2(r.best) + ' \u00b7 +' + (d / 100).toFixed(2) };
  }
  var api = { KINDS: KINDS, DEFAULTS: DEFAULTS, TURN_MS: TURN_MS, SWEEP_MS: SWEEP_MS, create: create, speed: speed, accel: accel, card: card, dismiss: dismiss, defer: defer, timing: timing, saved: saved, hands: hands, texts: texts };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Perf = api;
})(this);
