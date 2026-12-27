// The 3D force portrait on the home page and /projects/: plain WebGL, no library.
// Data and its format: scripts/make_force_portrait.py. ax is forward, ay the runner's right, az up.
(function () {
  "use strict";
  var FINE = 12; // points drawn per recorded sample, on a cubic spline
  var VIEWS = { above: [0, 90], behind: [0, 0], side: [90, 0] }; // turn, height, in degrees
  var RAD = Math.PI / 180;

  // Natural cubic spline through one coordinate, at FINE points per sample.
  function spline(y) {
    var n = y.length, m = new Float64Array(n), c = new Float64Array(n), i, k;
    for (i = 1; i < n - 1; i++) {
      var w = 4 - c[i - 1];
      c[i] = 1 / w;
      m[i] = (6 * (y[i + 1] - 2 * y[i] + y[i - 1]) - m[i - 1]) / w;
    }
    for (i = n - 2; i > 0; i--) m[i] -= c[i] * m[i + 1];
    var out = new Float32Array((n - 1) * FINE + 1);
    for (i = 0; i < n - 1; i++) {
      for (k = 0; k < FINE; k++) {
        var b = k / FINE, a = 1 - b;
        out[i * FINE + k] = a * y[i] + b * y[i + 1] + ((a * a * a - a) * m[i] + (b * b * b - b) * m[i + 1]) / 6;
      }
    }
    out[out.length - 1] = y[n - 1];
    return out;
  }

  function read(buffer) {
    var v = new DataView(buffer), n = v.getUint32(0, true), i, j, k;
    var centre = [4, 8, 12].map(function (o) { return v.getFloat32(o, true); });
    var scale = v.getFloat32(16, true), axes = [];
    for (j = 0; j < 3; j++) {
      var y = new Float64Array(n);
      for (i = 0; i < n; i++) y[i] = v.getInt16(20 + 2 * (3 * i + j), true) / 32767 * scale;
      axes.push(spline(y));
    }
    var total = axes[0].length, data = new Float32Array(total * 4);
    for (i = 0; i < total; i++) {
      for (j = 0; j < 3; j++) data[4 * i + j] = axes[j][i];
      k = Math.min(n - 2, Math.floor(i / FINE));
      var t = i / FINE - k;
      data[4 * i + 3] = ((1 - t) * v.getUint8(20 + 6 * n + k) + t * v.getUint8(20 + 6 * n + k + 1)) / 255;
    }
    return { data: data, total: total, centre: centre };
  }

  var VERTEX = "attribute vec4 p; uniform mat3 turn; uniform vec2 fit; uniform float axis; varying float d;" +
    "void main() { vec3 q = turn * p.xyz; d = axis > 0.5 ? -1.0 : p.w; gl_Position = vec4(q.xy * fit, 0.0, 1.0); }";
  // Colours after matplotlib's inferno: purple where the path passes seldom, yellow where often.
  var FRAGMENT = "precision mediump float; varying float d; uniform float glow;" +
    "void main() { if (d < 0.0) { gl_FragColor = vec4(vec3(0.38), 1.0); return; }" +
    "vec3 a = vec3(0.34, 0.06, 0.43), b = vec3(0.73, 0.21, 0.33), c = vec3(0.98, 0.55, 0.04), e = vec3(0.98, 0.90, 0.45);" +
    "vec3 col = d < 0.4 ? mix(a, b, d / 0.4) : d < 0.8 ? mix(b, c, (d - 0.4) / 0.4) : mix(c, e, (d - 0.8) / 0.2);" +
    "gl_FragColor = vec4(col * glow * mix(1.0, 0.55, d), 1.0); }";

  function start(root, portrait) {
    var stage = root.querySelector(".portrait__stage"), bar = root.querySelector(".portrait__bar");
    var canvas = document.createElement("canvas");
    var gl = canvas.getContext("webgl", { alpha: false, antialias: true });
    if (!gl) return;
    var program = gl.createProgram();
    [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(function (s) {
      var shader = gl.createShader(s[0]);
      gl.shaderSource(shader, s[1]);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.bindAttribLocation(program, 0, "p");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    var at = {};
    ["turn", "fit", "axis", "glow"].forEach(function (u) { at[u] = gl.getUniformLocation(program, u); });

    // The three axes cross at zero acceleration, which is off the middle of the plot.
    var zero = portrait.centre.map(function (c) { return -c; });
    var tips = [[2.0, 0, 0], [0, 2.0, 0], [0, 0, 5.2]].map(function (t) {
      return t.map(function (x, j) { return x + zero[j]; });
    });
    var lines = [];
    tips.forEach(function (t) { lines.push(zero[0], zero[1], zero[2], 0, t[0], t[1], t[2], 0); });
    var all = new Float32Array(portrait.data.length + lines.length);
    all.set(portrait.data);
    all.set(lines, portrait.data.length);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, all, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.clearColor(0, 0, 0, 1);

    canvas.tabIndex = 0;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "A runner's force portrait in 3D. Arrow keys turn it, plus and minus zoom.");
    var labels = ["x", "y", "z"].map(function (s) {
      var e = document.createElement("span");
      e.className = "portrait__label";
      e.setAttribute("aria-hidden", "true");
      e.innerHTML = "a<sub>" + s + "</sub>";
      return e;
    });

    var turn = 0, height = 90, zoom = 1, queued = false, moving = 0;

    function draw() {
      queued = false;
      var w = canvas.clientWidth, h = canvas.clientHeight, r = Math.min(window.devicePixelRatio || 1, 2);
      if (!w || !h) return;
      if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r)) {
        canvas.width = Math.round(w * r);
        canvas.height = Math.round(h * r);
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      var ct = Math.cos(turn * RAD), st = Math.sin(turn * RAD), ch = Math.cos(height * RAD), sh = Math.sin(height * RAD);
      // Right, up and toward the viewer, in (ax, ay, az). With ay to the runner's right these axes are left-handed.
      var right = [st, ct, 0], up = [ct * sh, -st * sh, ch], near = [-ct * ch, st * ch, sh];
      // The path is taller than it is wide, so step back as the view comes down from above.
      var half = (2.05 + 1.95 * Math.abs(ch)) / zoom, fit = [h / w / half, 1 / half];
      gl.uniformMatrix3fv(at.turn, false, [right[0], up[0], near[0], right[1], up[1], near[1], right[2], up[2], near[2]]);
      gl.uniform2f(at.fit, fit[0], fit[1]);
      gl.uniform1f(at.glow, Math.min(0.9, Math.max(0.38, 0.52 * Math.sqrt(canvas.height / 725 * zoom))));
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(at.axis, 1);
      gl.drawArrays(gl.LINES, portrait.total, 6);
      gl.uniform1f(at.axis, 0);
      gl.drawArrays(gl.LINE_STRIP, 0, portrait.total);
      var origin = project(zero);
      labels.forEach(function (e, i) {
        var t = project(tips[i]), dx = t[0] - origin[0], dy = t[1] - origin[1], long = Math.hypot(dx, dy);
        // An axis along the line of sight has no length: a circled dot when it points at the viewer, a circled cross away.
        var end = long < 24 ? (near[i] > 0 ? "out" : "in") : "";
        e.className = "portrait__label" + (end && " portrait__label--" + end);
        e.style.left = (end ? origin[0] : t[0] + 12 * dx / long) + "px";
        e.style.top = (end ? origin[1] : t[1] + 12 * dy / long) + "px";
      });
      function project(q) {
        var x = right[0] * q[0] + right[1] * q[1] + right[2] * q[2], y = up[0] * q[0] + up[1] * q[1] + up[2] * q[2];
        return [(1 + x * fit[0]) * w / 2, (1 - y * fit[1]) * h / 2];
      }
    }
    function redraw() {
      if (!queued) { queued = true; requestAnimationFrame(draw); }
    }
    function rotate(dx, dy) {
      moving++;
      turn -= dx;
      height = Math.max(-90, Math.min(90, height + dy));
      redraw();
    }
    function scaleBy(f) {
      zoom = Math.max(0.6, Math.min(8, zoom * f));
      redraw();
    }
    function look(name) {
      var to = VIEWS[name], from = [((turn + 180) % 360 + 360) % 360 - 180, height, zoom], id = ++moving, t0 = null;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        turn = to[0]; height = to[1]; zoom = 1;
        return redraw();
      }
      requestAnimationFrame(function step(now) {
        if (id !== moving) return;
        if (t0 === null) t0 = now;
        var t = Math.min(1, (now - t0) / 700), s = t * t * (3 - 2 * t);
        turn = from[0] + s * (to[0] - from[0]);
        height = from[1] + s * (to[1] - from[1]);
        zoom = from[2] + s * (1 - from[2]);
        draw();
        if (t < 1) requestAnimationFrame(step);
      });
    }

    // One finger or the mouse turns it, two fingers zoom. A finger moving up or down first scrolls the page.
    var fingers = {}, gap = 0;
    function spread() {
      var k = Object.keys(fingers);
      return k.length === 2 ? Math.hypot(fingers[k[0]].x - fingers[k[1]].x, fingers[k[0]].y - fingers[k[1]].y) : 0;
    }
    canvas.addEventListener("pointerdown", function (e) {
      canvas.setPointerCapture(e.pointerId);
      fingers[e.pointerId] = { x: e.clientX, y: e.clientY };
      gap = spread();
    });
    canvas.addEventListener("pointermove", function (e) {
      var f = fingers[e.pointerId];
      if (!f) return;
      var dx = e.clientX - f.x, dy = e.clientY - f.y;
      f.x = e.clientX;
      f.y = e.clientY;
      var g = spread();
      if (g) {
        if (gap) scaleBy(g / gap);
        gap = g;
      } else rotate(dx * 0.4, dy * 0.4);
    });
    ["pointerup", "pointercancel"].forEach(function (name) {
      canvas.addEventListener(name, function (e) { delete fingers[e.pointerId]; gap = spread(); });
    });
    // The wheel scrolls the page as usual; with Ctrl (or a trackpad pinch) it zooms.
    canvas.addEventListener("wheel", function (e) {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      scaleBy(Math.exp(-e.deltaY * 0.005));
    }, { passive: false });
    canvas.addEventListener("keydown", function (e) {
      var turns = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
      if (turns) rotate(turns[0], turns[1]);
      else if (e.key === "+" || e.key === "=") scaleBy(1.25);
      else if (e.key === "-") scaleBy(0.8);
      else return;
      e.preventDefault();
    });
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.view) look(b.dataset.view);
      else scaleBy(+b.dataset.zoom);
    });
    canvas.addEventListener("webglcontextlost", function () { // back to the picture
      stage.classList.remove("is-ready");
      bar.hidden = true;
    });

    stage.appendChild(canvas);
    labels.forEach(function (e) { stage.appendChild(e); });
    stage.classList.add("is-ready");
    bar.hidden = false;
    if (window.ResizeObserver) new ResizeObserver(redraw).observe(canvas);
    else addEventListener("resize", redraw);
    draw();
  }

  function load(root) {
    fetch(root.dataset.src).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.arrayBuffer();
    }).then(function (b) { start(root, read(b)); }).catch(function () {}); // the picture stays
  }

  document.querySelectorAll(".portrait").forEach(function (root) {
    if (!window.IntersectionObserver) return load(root);
    new IntersectionObserver(function (seen, watcher) {
      if (!seen.some(function (s) { return s.isIntersecting; })) return;
      watcher.disconnect();
      load(root);
    }, { rootMargin: "300px" }).observe(root);
  });
})();
