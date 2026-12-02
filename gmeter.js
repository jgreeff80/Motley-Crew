/* Copied unchanged from jgreeff80/sports-chrono simulator/gmeter.js (commit 16cfe83): the gauge's G-meter logic. */
/* Sports Chrono: G-meter core. Pure logic, time passed in.
 * Input: lat/lon from Telemetry.gForce (measured specific force, g; lat + = to the right, lon + = forward).
 * The dot shows the force the occupants FEEL: braking pushes you forward (dot up), accelerating pushes you
 * back (dot down), a right-hand bend pushes you left (dot left). */
(function (root) {
  'use strict';
  var DEFAULTS = { tauMs: 120, trailMs: 2000, maxG: 1.2, reseedMs: 500, peakHoldMs: 150 };
  function create(opts) {
    var cfg = {}, k; for (k in DEFAULTS) cfg[k] = DEFAULTS[k]; if (opts) for (k in opts) cfg[k] = opts[k];
    return { cfg: cfg, x: 0, y: 0, ready: false, lastT: null, trail: [], hold: [], peak: { brake: 0, accel: 0, left: 0, right: 0 } };
  }
  function update(s, gf, t) {
    var c = s.cfg;
    if (!gf || !isFinite(gf.lat) || !isFinite(gf.lon) || !isFinite(t)) { s.ready = false; s.trail = []; s.hold = []; return s; }
    if (Math.abs(gf.lat) > c.maxG || Math.abs(gf.lon) > c.maxG) {   // beyond what the car can do: a fault, ignored
      if (s.lastT != null && t - s.lastT > c.reseedMs) { s.ready = false; s.trail = []; s.hold = []; }   // and if it persists, show "no data"
      return s;
    }
    var fx = -gf.lat, fy = gf.lon;          // felt force, screen axes (x right, y down)
    var reseed = !s.ready || s.lastT == null || t <= s.lastT || t - s.lastT > c.reseedMs;
    if (reseed) { s.x = fx; s.y = fy; s.hold = []; }
    else { var k = Math.min(1, (t - s.lastT) / c.tauMs); s.x += (fx - s.x) * k; s.y += (fy - s.y) * k; }
    s.lastT = t; s.ready = true;
    s.trail.push([t, s.x, s.y]); while (s.trail.length && t - s.trail[0][0] > c.trailMs) s.trail.shift();
    // a peak only counts once it has been held for peakHoldMs (a one-off spike can't set a record)
    s.hold.push([t, fx, fy]);   // raw readings: a peak must really be there for the whole hold time
    while (s.hold.length && t - s.hold[0][0] > c.peakHoldMs) s.hold.shift();
    if (!reseed && s.hold.length > 1 && t - s.hold[0][0] >= c.peakHoldMs * 0.9) {
      var brake = Infinity, accel = Infinity, left = Infinity, right = Infinity;
      for (var i = 0; i < s.hold.length; i++) { var h = s.hold[i];
        brake = Math.min(brake, -h[2]); accel = Math.min(accel, h[2]); left = Math.min(left, -h[1]); right = Math.min(right, h[1]); }
      var p = s.peak;
      if (brake > p.brake) p.brake = brake; if (accel > p.accel) p.accel = accel;
      if (left > p.left) p.left = left;     if (right > p.right) p.right = right;
    }
    return s;
  }
  function resetPeaks(s) { s.peak = { brake: 0, accel: 0, left: 0, right: 0 }; return s; }
  function view(s, now) {
    var ready = s.ready && !(isFinite(now) && s.lastT != null && now - s.lastT > s.cfg.reseedMs);   // no fresh reading: not live
    return { ready: ready, x: s.x, y: s.y, total: Math.sqrt(s.x * s.x + s.y * s.y), trail: ready ? s.trail : [], peak: s.peak };
  }
  var api = { create: create, update: update, resetPeaks: resetPeaks, view: view, DEFAULTS: DEFAULTS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.GMeter = api;
})(this);
