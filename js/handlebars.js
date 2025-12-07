(() => {
  "use strict";
  var e,
    t,
    r,
    o = {
      30670: function (e, t, r) {
        var o =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
        Object.defineProperty(t, "__esModule", { value: !0 });
        const n = o(r(92334)),
          s = r(10611),
          i = r(11213);
        (n.default.registerHelper("quote", (e) => {
          const t = [];
          for (const r of e.split("\n")) t.push(`> ${r}`);
          return t.join("\n");
        }),
          n.default.registerHelper("date", (e) => {
            const t = new Date();
            return (
              "string" != typeof e && (e = "yyyy-MM-dd HH:mm:ss"),
              (0, i.format)(t, e)
            );
          }),
          n.default.registerHelper("filename", (e) =>
            "string" == typeof e ? e.replace(/[/\\?%*:|"<>#]/g, "") : "",
          ),
          n.default.registerHelper("json", (e) =>
            "string" == typeof e ? JSON.stringify(e) : "",
          ),
          n.default.registerHelper("uuid", () => (0, s.v4)()),
          window.addEventListener("message", function (e) {
            const t = e.data.command,
              r = document.getElementById("debug");
            r && (r.innerHTML = JSON.stringify(e.data));
            try {
              if ("render" !== t) throw new Error(`Unexpected command: ${t}`);
              e.source.postMessage(
                {
                  type: "response",
                  success: !0,
                  request: (o = e.data),
                  rendered: n.default.compile(o.template, { noEscape: !0 })(
                    o.context,
                  ),
                },
                e.origin,
              );
            } catch (t) {
              e.source.postMessage(
                {
                  success: !1,
                  type: "response",
                  request: e.data,
                  message: t.message,
                },
                e.origin,
              );
            }
            var o;
          }),
          window.parent.postMessage(
            { source: "obsidian-web-sandbox", success: !0 },
            "*",
          ));
      },
    },
    n = {};
  function s(e) {
    var t = n[e];
    if (void 0 !== t) return t.exports;
    var r = (n[e] = { exports: {} });
    return (o[e].call(r.exports, r, r.exports, s), r.exports);
  }
  ((s.m = o),
    (e = []),
    (s.O = (t, r, o, n) => {
      if (!r) {
        var i = 1 / 0;
        for (c = 0; c < e.length; c++) {
          for (var [r, o, n] = e[c], a = !0, u = 0; u < r.length; u++)
            (!1 & n || i >= n) && Object.keys(s.O).every((e) => s.O[e](r[u]))
              ? r.splice(u--, 1)
              : ((a = !1), n < i && (i = n));
          if (a) {
            e.splice(c--, 1);
            var f = o();
            void 0 !== f && (t = f);
          }
        }
        return t;
      }
      n = n || 0;
      for (var c = e.length; c > 0 && e[c - 1][2] > n; c--) e[c] = e[c - 1];
      e[c] = [r, o, n];
    }),
    (s.n = (e) => {
      var t = e && e.__esModule ? () => e.default : () => e;
      return (s.d(t, { a: t }), t);
    }),
    (r = Object.getPrototypeOf
      ? (e) => Object.getPrototypeOf(e)
      : (e) => e.__proto__),
    (s.t = function (e, o) {
      if ((1 & o && (e = this(e)), 8 & o)) return e;
      if ("object" == typeof e && e) {
        if (4 & o && e.__esModule) return e;
        if (16 & o && "function" == typeof e.then) return e;
      }
      var n = Object.create(null);
      s.r(n);
      var i = {};
      t = t || [null, r({}), r([]), r(r)];
      for (var a = 2 & o && e; "object" == typeof a && !~t.indexOf(a); a = r(a))
        Object.getOwnPropertyNames(a).forEach((t) => (i[t] = () => e[t]));
      return ((i.default = () => e), s.d(n, i), n);
    }),
    (s.d = (e, t) => {
      for (var r in t)
        s.o(t, r) &&
          !s.o(e, r) &&
          Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
    }),
    (s.g = (function () {
      if ("object" == typeof globalThis) return globalThis;
      try {
        return this || new Function("return this")();
      } catch (e) {
        if ("object" == typeof window) return window;
      }
    })()),
    (s.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (s.r = (e) => {
      ("undefined" != typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 }));
    }),
    (s.j = 367),
    (() => {
      var e = { 367: 0 };
      s.O.j = (t) => 0 === e[t];
      var t = (t, r) => {
          var o,
            n,
            [i, a, u] = r,
            f = 0;
          if (i.some((t) => 0 !== e[t])) {
            for (o in a) s.o(a, o) && (s.m[o] = a[o]);
            if (u) var c = u(s);
          }
          for (t && t(r); f < i.length; f++)
            ((n = i[f]), s.o(e, n) && e[n] && e[n][0](), (e[n] = 0));
          return s.O(c);
        },
        r = (self.webpackChunkobsidian_web =
          self.webpackChunkobsidian_web || []);
      (r.forEach(t.bind(null, 0)), (r.push = t.bind(null, r.push.bind(r))));
    })());
  var i = s.O(void 0, [121], () => s(30670));
  i = s.O(i);
})();
