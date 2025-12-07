/*! For license information please see background.js.LICENSE.txt */
(() => {
  var e = {
    79155: (e, t, n) => {
      "use strict";
      const r = n(84427),
        o = n(92527),
        a = n(87128);
      e.exports = function e(t, n) {
        switch (o(t)) {
          case "object":
            return (function (t, n) {
              if ("function" == typeof n) return n(t);
              if (n || a(t)) {
                const r = new t.constructor();
                for (let o in t) r[o] = e(t[o], n);
                return r;
              }
              return t;
            })(t, n);
          case "array":
            return (function (t, n) {
              const r = new t.constructor(t.length);
              for (let o = 0; o < t.length; o++) r[o] = e(t[o], n);
              return r;
            })(t, n);
          default:
            return r(t);
        }
      };
    },
    87128: (e, t, n) => {
      "use strict";
      var r = n(13798);
      function o(e) {
        return (
          !0 === r(e) &&
          "[object Object]" === Object.prototype.toString.call(e)
        );
      }
      e.exports = function (e) {
        var t, n;
        return (
          !1 !== o(e) &&
          "function" == typeof (t = e.constructor) &&
          !1 !== o((n = t.prototype)) &&
          !1 !== n.hasOwnProperty("isPrototypeOf")
        );
      };
    },
    13798: (e) => {
      "use strict";
      e.exports = function (e) {
        return null != e && "object" == typeof e && !1 === Array.isArray(e);
      };
    },
    92527: (e) => {
      var t = Object.prototype.toString;
      function n(e) {
        return "function" == typeof e.constructor ? e.constructor.name : null;
      }
      e.exports = function (e) {
        if (void 0 === e) return "undefined";
        if (null === e) return "null";
        var r = typeof e;
        if ("boolean" === r) return "boolean";
        if ("string" === r) return "string";
        if ("number" === r) return "number";
        if ("symbol" === r) return "symbol";
        if ("function" === r)
          return "GeneratorFunction" === n(e)
            ? "generatorfunction"
            : "function";
        if (
          (function (e) {
            return Array.isArray ? Array.isArray(e) : e instanceof Array;
          })(e)
        )
          return "array";
        if (
          (function (e) {
            return (
              !(
                !e.constructor || "function" != typeof e.constructor.isBuffer
              ) && e.constructor.isBuffer(e)
            );
          })(e)
        )
          return "buffer";
        if (
          (function (e) {
            try {
              if (
                "number" == typeof e.length &&
                "function" == typeof e.callee
              )
                return !0;
            } catch (e) {
              if (-1 !== e.message.indexOf("callee")) return !0;
            }
            return !1;
          })(e)
        )
          return "arguments";
        if (
          (function (e) {
            return (
              e instanceof Date ||
              ("function" == typeof e.toDateString &&
                "function" == typeof e.getDate &&
                "function" == typeof e.setDate)
            );
          })(e)
        )
          return "date";
        if (
          (function (e) {
            return (
              e instanceof Error ||
              ("string" == typeof e.message &&
                e.constructor &&
                "number" == typeof e.constructor.stackTraceLimit)
            );
          })(e)
        )
          return "error";
        if (
          (function (e) {
            return (
              e instanceof RegExp ||
              ("string" == typeof e.flags &&
                "boolean" == typeof e.ignoreCase &&
                "boolean" == typeof e.multiline &&
                "boolean" == typeof e.global)
            );
          })(e)
        )
          return "regexp";
        switch (n(e)) {
          case "Symbol":
            return "symbol";
          case "Promise":
            return "promise";
          case "WeakMap":
            return "weakmap";
          case "WeakSet":
            return "weakset";
          case "Map":
            return "map";
          case "Set":
            return "set";
          case "Int8Array":
            return "int8array";
          case "Uint8Array":
            return "uint8array";
          case "Uint8ClampedArray":
            return "uint8clampedarray";
          case "Int16Array":
            return "int16array";
          case "Uint16Array":
            return "uint16array";
          case "Int32Array":
            return "int32array";
          case "Uint32Array":
            return "uint32array";
          case "Float32Array":
            return "float32array";
          case "Float64Array":
            return "float64array";
        }
        if (
          (function (e) {
            return (
              "function" == typeof e.throw &&
              "function" == typeof e.return &&
              "function" == typeof e.next
            );
          })(e)
        )
          return "generator";
        switch ((r = t.call(e))) {
          case "[object Object]":
            return "object";
          case "[object Map Iterator]":
            return "mapiterator";
          case "[object Set Iterator]":
            return "setiterator";
          case "[object String Iterator]":
            return "stringiterator";
          case "[object Array Iterator]":
            return "arrayiterator";
        }
        return r.slice(8, -1).toLowerCase().replace(/\s/g, "");
      };
    },
    84427: (e, t, n) => {
      "use strict";
      const r = Symbol.prototype.valueOf,
        o = n(92527);
      e.exports = function (e, t) {
        switch (o(e)) {
          case "array":
            return e.slice();
          case "object":
            return Object.assign({}, e);
          case "date":
            return new e.constructor(Number(e));
          case "map":
            return new Map(e);
          case "set":
            return new Set(e);
          case "buffer":
            return (function (e) {
              const t = e.length,
                n = Buffer.allocUnsafe
                  ? Buffer.allocUnsafe(t)
                  : Buffer.from(t);
              return (e.copy(n), n);
            })(e);
          case "symbol":
            return (function (e) {
              return r ? Object(r.call(e)) : {};
            })(e);
          case "arraybuffer":
            return (function (e) {
              const t = new e.constructor(e.byteLength);
              return (new Uint8Array(t).set(new Uint8Array(e)), t);
            })(e);
          case "float32array":
          case "float64array":
          case "int16array":
          case "int32array":
          case "int8array":
          case "uint16array":
          case "uint32array":
          case "uint8clampedarray":
          case "uint8array":
            return (function (e, t) {
              return new e.constructor(e.buffer, e.byteOffset, e.length);
            })(e);
          case "regexp":
            return (function (e) {
              const t =
                void 0 !== e.flags ? e.flags : /\w+$/.exec(e) || void 0,
                n = new e.constructor(e.source, t);
              return ((n.lastIndex = e.lastIndex), n);
            })(e);
          case "error":
            return Object.create(e);
          default:
            return e;
        }
      };
    },
    96921: (e, t) => {
      "use strict";
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.MaximumErrorLogLength =
          t.TurndownConfiguration =
          t.KnownSyncSettingKeys =
          t.DefaultSyncSettings =
          t.SyncSettingsVersion =
          t.DefaultSearchMatchTemplate =
          t.KnownLocalSettingKeys =
          t.DefaultPreviewContext =
          t.DefaultLocalSettings =
          t.LocalSettingsVersion =
          t.DefaultMethod =
          t.DefaultHeaders =
          t.DefaultUrlTemplate =
          t.DefaultContentTemplate =
          t.CurrentMaxOnboardingVersion =
          void 0),
        (t.CurrentMaxOnboardingVersion = "3.2"),
        (t.DefaultContentTemplate =
          '---\npage-title: {{json page.title}}\nurl: {{page.url}}\nweb-message:\nweb-badge-color: ""\nweb-badge-message:\ndate: "{{date}}"\n---\n{{#if page.selectedText}}\n\n{{quote page.selectedText}}\n{{/if}}'),
        (t.DefaultUrlTemplate = "/vault/{{filename page.title}}.md"),
        (t.DefaultHeaders = {}),
        (t.DefaultMethod = "put"),
        (t.LocalSettingsVersion = "3.0"),
        (t.DefaultLocalSettings = {
          version: t.LocalSettingsVersion,
          url: "https://127.0.0.1:27124/",
          apiKey: "",
        }),
        (t.DefaultPreviewContext = {
          page: {
            url: "https://fortelabs.com/blog/para/",
            title:
              "The PARA Method: The Simple System for Organizing Your Digital Life in Seconds",
            selectedText:
              "Imagine for a moment the perfect organizational system.",
            content: "CONTENT",
          },
          article: {
            title:
              "The PARA Method: The Simple System for Organizing Your Digital Life in Seconds",
            length: 1e3,
            excerpt:
              "It’s called PARA – a simple, comprehensive, yet extremely flexible system for organizing any type of digital information across any platform.",
            byline: "Tiago Forte",
            dir: "ltr",
            siteName: "Forte Labs",
          },
        }),
        (t.KnownLocalSettingKeys = [
          "version",
          "url",
          "host",
          "insecureMode",
          "apiKey",
        ]),
        (t.DefaultSearchMatchTemplate = {
          contentTemplate:
            "## {{date}}\n{{#if page.selectedText}}\n\n{{quote page.selectedText}}\n{{/if}}",
          headers: {},
          method: "post",
        }),
        (t.SyncSettingsVersion = "2.1"),
        (t.DefaultSyncSettings = {
          version: t.SyncSettingsVersion,
          presets: [
            {
              name: "Append to current daily note",
              urlTemplate: "/periodic/daily/",
              contentTemplate:
                "## {{page.title}}\nURL: {{page.url}}\n{{#if page.selectedText}}\n\n{{quote page.selectedText}}\n{{/if}}",
              headers: {},
              method: "post",
            },
            {
              name: "Create new note",
              urlTemplate: t.DefaultUrlTemplate,
              contentTemplate: t.DefaultContentTemplate,
              headers: t.DefaultHeaders,
              method: t.DefaultMethod,
            },
            {
              name: "Capture page snapshot",
              urlTemplate: t.DefaultUrlTemplate,
              contentTemplate:
                '---\npage-title: {{json page.title}}\nurl: {{page.url}}\ndate: "{{date}}"\n---\n{{#if page.selectedText}}\n\n{{quote page.selectedText}}\n\n---\n\n{{/if}}{{page.content}}',
              headers: t.DefaultHeaders,
              method: t.DefaultMethod,
            },
          ],
          searchMatch: {
            enabled: !1,
            backgroundEnabled: !1,
            autoOpen: "never",
            hoverEnabled: !1,
            mentions: {
              suggestionEnabled: !1,
              template: t.DefaultSearchMatchTemplate,
            },
            direct: {
              suggestionEnabled: !0,
              template: t.DefaultSearchMatchTemplate,
            },
          },
          onboardedToVersion: "",
        }),
        (t.KnownSyncSettingKeys = [
          "version",
          "presets",
          "searchMatch",
          "searchEnabled",
          "searchBackgroundEnabled",
          "searchMatchMentionTemplate",
          "searchMatchDirectTemplate",
          "onboardedToVersion",
        ]),
        (t.TurndownConfiguration = {
          headingStyle: "atx",
          hr: "---",
          bulletListMarker: "-",
          codeBlockStyle: "fenced",
          emDelimiter: "*",
        }),
        (t.MaximumErrorLogLength = 250));
    },
    87900: function (e, t, n) {
      "use strict";
      var r =
        (this && this.__awaiter) ||
        function (e, t, n, r) {
          return new (n || (n = Promise))(function (o, a) {
            function i(e) {
              try {
                c(r.next(e));
              } catch (e) {
                a(e);
              }
            }
            function s(e) {
              try {
                c(r.throw(e));
              } catch (e) {
                a(e);
              }
            }
            function c(e) {
              var t;
              e.done
                ? o(e.value)
                : ((t = e.value),
                  t instanceof n
                    ? t
                    : new n(function (e) {
                      e(t);
                    })).then(i, s);
            }
            c((r = r.apply(e, t || [])).next());
          });
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      const o = n(29266),
        a = n(57870),
        i = n(96921),
        s = [];
      function c(e) {
        var t, n, r, o, a, c;
        return (
          console[null !== (t = e.level) && void 0 !== t ? t : "log"](
            null !== (n = e.message) && void 0 !== n ? n : "",
            e.data,
          ),
          s.push({
            date: new Date().toISOString(),
            level: null !== (r = e.level) && void 0 !== r ? r : "log",
            message: null !== (o = e.message) && void 0 !== o ? o : "",
            data: null !== (a = e.data) && void 0 !== a ? a : null,
            stack: null !== (c = e.stack) && void 0 !== c ? c : null,
          }) > i.MaximumErrorLogLength && s.shift(),
          s.length
        );
      }
      function u(e, t) {
        chrome.scripting
          .executeScript({
            target: { tabId: e },
            files: ["js/vendor.js", "js/popup.js"],
          })
          .then(() => {
            chrome.scripting.executeScript({ target: { tabId: e }, func: t });
          });
      }
      (chrome.tabs.onUpdated.addListener((e, t, n) =>
        r(void 0, void 0, void 0, function* () {
          const r = yield (0, o.getLocalSettings)(chrome.storage.local),
            i = yield (0, o.getSyncSettings)(chrome.storage.sync),
            s = n.url;
          if (
            r &&
            r.url &&
            r.apiKey &&
            i.searchMatch.backgroundEnabled &&
            s &&
            "loading" === t.status
          )
            try {
              const t = yield (0, a._getUrlMentions)(r.url, r.apiKey, s);
              (t.count > 0
                ? (chrome.action.setBadgeText({
                  text: `${t.count}`,
                  tabId: e,
                }),
                  chrome.action.setTitle({
                    title: `${t.count} mentions`,
                    tabId: e,
                  }))
                : (chrome.action.setBadgeText({ text: "", tabId: e }),
                  chrome.action.setTitle({ title: "", tabId: e })),
                t.direct.length > 0
                  ? chrome.action.setBadgeBackgroundColor({
                    color: "#A68B36",
                    tabId: e,
                  })
                  : t.mentions.length > 0 &&
                  chrome.action.setBadgeBackgroundColor({
                    color: "#3D7D98",
                    tabId: e,
                  }),
                ("direct-message" === i.searchMatch.autoOpen &&
                  t.direct.length > 0 &&
                  t.direct.filter((e) => e.meta.frontmatter["web-message"])
                    .length > 0) ||
                  ("direct" === i.searchMatch.autoOpen &&
                    t.direct.length > 0) ||
                  ("mention" === i.searchMatch.autoOpen && t.count > 0)
                  ? u(e, () => window.ObsidianWeb.showPopUpMessage())
                  : i.searchMatch.hoverEnabled && u(e, () => { }),
                console.log("Processing pageview"));
              for (const n of t.direct)
                (console.log("Looking at direct mentions"),
                  "string" == typeof n.meta.frontmatter["web-badge-color"] &&
                  chrome.action.setBadgeBackgroundColor({
                    color: n.meta.frontmatter["web-badge-color"],
                    tabId: e,
                  }),
                  "string" ==
                  typeof n.meta.frontmatter["web-badge-message"] &&
                  (chrome.action.setBadgeText({
                    text: n.meta.frontmatter["web-badge-message"],
                    tabId: e,
                  }),
                    chrome.action.setTitle({
                      title: n.meta.frontmatter["web-badge-message"],
                      tabId: e,
                    })));
            } catch (t) {
              (chrome.action.setBadgeBackgroundColor({
                color: "#FF0000",
                tabId: e,
              }),
                chrome.action.setBadgeText({ text: "ERR", tabId: e }),
                chrome.action.setTitle({ title: `ERR: ${t}`, tabId: e }),
                c(t),
                console.error(t));
            }
        }),
      ),
        chrome.action.onClicked.addListener((e) => {
          e.id
            ? u(e.id, () => {
              window.ObsidianWeb.togglePopUp();
            })
            : console.error(
              "No tab ID found when attempting to inject into tab",
              e,
            );
        }),
        chrome.runtime.onMessage.addListener((e, t, n) => {
          switch (
          (c({
            message: `Incoming ${e.type} background request`,
            data: { sender: t, message: e },
          }),
            e.type)
          ) {
            case "check-has-host-permission":
              chrome.permissions.contains({ origins: [e.url] }, (e) => {
                (c({ message: "check-has-host-permission result", data: e }),
                  n(e));
              });
              break;
            case "request-host-permission":
              chrome.permissions.request({ origins: [e.url] }, (e) => {
                (c({ message: "request-host-permission result", data: e }),
                  n(e));
              });
              break;
            case "check-keyboard-shortcut":
              chrome.commands.getAll((e) => {
                for (const t of e)
                  "_execute_action" === t.name &&
                    (n(t.shortcut),
                      c({
                        message: "check-keyboard-shortcut result",
                        data: t.shortcut,
                      }));
              });
              break;
            case "obsidian-request-verify":
              (0, a._obsidianRequest)(
                e.request.url,
                e.request.apiKey,
                "/",
                e.request.options,
              )
                .then((t) => {
                  const r = { status: t.status, headers: {} };
                  for (const [e, n] of t.headers.entries()) r.headers[e] = n;
                  t.text()
                    .then((o) => {
                      let a;
                      r.ok = !0;
                      try {
                        ((a = JSON.parse(o)), (r.data = a));
                      } catch (e) { }
                      (n(r),
                        c({
                          message: "obsidian-request-verify response parsed",
                          data: {
                            request: {
                              url: e.request.url,
                              apiKey: e.request.apiKey,
                              options: e.request.options,
                            },
                            response: { status: t.status, json: a, text: o },
                          },
                        }));
                    })
                    .catch((r) => {
                      (c({
                        message:
                          "obsidian-request-verify request failed to parse",
                        data: {
                          request: {
                            url: e.request.url,
                            apiKey: e.request.apiKey,
                            options: e.request.options,
                          },
                          response: { status: t.status, text: t.text },
                          error: r,
                        },
                      }),
                        n({ ok: !1, error: r.toString() }));
                    });
                })
                .catch((t) => {
                  (c({
                    message: "obsidian-request-verify request failed",
                    data: {
                      request: {
                        url: e.request.url,
                        apiKey: e.request.apiKey,
                        options: e.request.options,
                      },
                      error: t,
                    },
                  }),
                    n({ ok: !1, error: t.toString() }));
                });
              break;
            case "obsidian-request":
              (0, o.getLocalSettings)(chrome.storage.local).then((t) => {
                (0, a._obsidianRequest)(
                  t.url,
                  t.apiKey,
                  e.request.path,
                  e.request.options,
                )
                  .then((t) => {
                    const r = { status: t.status, headers: {} };
                    for (const [e, n] of t.headers.entries())
                      r.headers[e] = n;
                    t.text()
                      .then((o) => {
                        let a;
                        r.ok = !0;
                        try {
                          ((a = JSON.parse(o)), (r.data = a));
                        } catch (e) { }
                        (n(r),
                          c({
                            message: "obsidian-request response parsed",
                            data: {
                              request: {
                                path: e.request.path,
                                options: e.request.options,
                              },
                              response: {
                                status: t.status,
                                json: a,
                                text: o,
                              },
                            },
                          }));
                      })
                      .catch((r) => {
                        (c({
                          message: "obsidian-request request failed to parse",
                          data: {
                            request: {
                              path: e.request.path,
                              options: e.request.options,
                            },
                            response: { status: t.status, text: t.text },
                            error: r,
                          },
                        }),
                          n({ ok: !1, error: r.toString() }));
                      });
                  })
                  .catch((t) => {
                    (c({
                      message: "obsidian-request request failed",
                      data: {
                        request: {
                          path: e.request.path,
                          options: e.request.options,
                        },
                        error: t,
                      },
                    }),
                      n({ ok: !1, error: t.toString() }));
                  });
              });
              break;
            case "background-error-log":
              n(s);
          }
          return !0;
        }));
    },
    86679: function (e, t, n) {
      "use strict";
      var r =
        (this && this.__awaiter) ||
        function (e, t, n, r) {
          return new (n || (n = Promise))(function (o, a) {
            function i(e) {
              try {
                c(r.next(e));
              } catch (e) {
                a(e);
              }
            }
            function s(e) {
              try {
                c(r.throw(e));
              } catch (e) {
                a(e);
              }
            }
            function c(e) {
              var t;
              e.done
                ? o(e.value)
                : ((t = e.value),
                  t instanceof n
                    ? t
                    : new n(function (e) {
                      e(t);
                    })).then(i, s);
            }
            c((r = r.apply(e, t || [])).next());
          });
        },
        o =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.migrateSyncSettings = t.migrateLocalSettings = void 0));
      const a = n(96921),
        i = o(n(79155));
      ((t.migrateLocalSettings = function (e, t) {
        return r(this, void 0, void 0, function* () {
          if (
            ("0.2" === t.version &&
              ((t.version = "2.0"), yield e.clear(), yield e.set(t)),
              "2.0" === t.version)
          ) {
            const n = t,
              r = {
                version: "3.0",
                url: `${!0 === n.insecureMode ? "http" : "https"}://${n.host}:${!0 === n.insecureMode ? "27123" : "27124"}/`,
                apiKey: n.apiKey,
              };
            (yield e.clear(), yield e.set(r), (t = r));
          }
          return t;
        });
      }),
        (t.migrateSyncSettings = function (e, t) {
          return r(this, void 0, void 0, function* () {
            if ("0.1" === t.version) {
              const n = (0, i.default)(t),
                r = n.presets.find(
                  (e) => e.name === n.searchMatchMentionTemplate,
                ),
                o = n.presets.find(
                  (e) => e.name === n.searchMatchDirectTemplate,
                ),
                s = {
                  version: "0.2",
                  presets: n.presets,
                  searchMatch: {
                    enabled: Boolean(n.searchEnabled),
                    backgroundEnabled: Boolean(n.searchBackgroundEnabled),
                    mentions: {
                      suggestionEnabled: Boolean(
                        n.searchMatchMentionTemplate,
                      ),
                      template: r
                        ? {
                          contentTemplate: r.contentTemplate,
                          headers: r.headers,
                          method: r.method,
                        }
                        : a.DefaultSearchMatchTemplate,
                    },
                    direct: {
                      suggestionEnabled: Boolean(n.searchMatchDirectTemplate),
                      template: o
                        ? {
                          contentTemplate: o.contentTemplate,
                          headers: o.headers,
                          method: o.method,
                        }
                        : a.DefaultSearchMatchTemplate,
                    },
                  },
                };
              (yield e.clear(), yield e.set(s), (t = s));
            }
            return (
              "0.2" == t.version &&
              ((t.version = "2.0"), yield e.clear(), yield e.set(t)),
              "2.0" == t.version &&
              (t.onboardedToVersion || (t.onboardedToVersion = "2.0"),
                (t.searchMatch.autoOpen = "never"),
                (t.version = "2.1"),
                yield e.clear(),
                yield e.set(t)),
              t
            );
          });
        }));
    },
    29266: function (e, t, n) {
      "use strict";
      var r =
        (this && this.__awaiter) ||
        function (e, t, n, r) {
          return new (n || (n = Promise))(function (o, a) {
            function i(e) {
              try {
                c(r.next(e));
              } catch (e) {
                a(e);
              }
            }
            function s(e) {
              try {
                c(r.throw(e));
              } catch (e) {
                a(e);
              }
            }
            function c(e) {
              var t;
              e.done
                ? o(e.value)
                : ((t = e.value),
                  t instanceof n
                    ? t
                    : new n(function (e) {
                      e(t);
                    })).then(i, s);
            }
            c((r = r.apply(e, t || [])).next());
          });
        };
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.countMentions =
          t.compileTemplateCallback =
          t.unregisterCompileTemplateCallback =
          t.compileTemplateCallbackController =
          t.getWindowSelectionAsHtml =
          t.compileTemplate =
          t.getBackgroundErrorLog =
          t.checkKeyboardShortcut =
          t.requestHostPermission =
          t.checkHasHostPermission =
          t.sendBackgroundRequest =
          t.normalizeCacheUrl =
          t.getContentCache =
          t.setContentCache =
          t.getLocalSettings =
          t.getSyncSettings =
          void 0));
      const o = n(10611),
        a = n(96921),
        i = n(86679),
        s = {};
      function c(e) {
        return r(this, void 0, void 0, function* () {
          return yield chrome.runtime.sendMessage(e);
        });
      }
      ((t.getSyncSettings = function (e) {
        return r(this, void 0, void 0, function* () {
          let t = yield e.get(a.KnownSyncSettingKeys);
          t = yield (0, i.migrateSyncSettings)(e, t);
          for (const e in a.DefaultSyncSettings)
            void 0 === t[e] && (t[e] = a.DefaultSyncSettings[e]);
          return (yield e.set(t), t);
        });
      }),
        (t.getLocalSettings = function (e) {
          return r(this, void 0, void 0, function* () {
            let t = yield e.get(a.KnownLocalSettingKeys);
            t = yield (0, i.migrateLocalSettings)(e, t);
            for (const e in a.DefaultLocalSettings)
              void 0 === t[e] && (t[e] = a.DefaultLocalSettings[e]);
            return (yield e.set(t), t);
          });
        }),
        (t.setContentCache = function (e, t) {
          return r(this, void 0, void 0, function* () {
            yield e.set({ contentCache: t });
          });
        }),
        (t.getContentCache = function (e) {
          var t;
          return r(this, void 0, void 0, function* () {
            const n = yield e.get({ contentCache: {} });
            return null !== (t = n.contentCache) && void 0 !== t ? t : {};
          });
        }),
        (t.normalizeCacheUrl = function (e) {
          const t = new URL(e);
          return (
            (t.hash = ""),
            (t.username = ""),
            (t.password = ""),
            t.toString()
          );
        }),
        (t.sendBackgroundRequest = c),
        (t.checkHasHostPermission = function (e) {
          return r(this, void 0, void 0, function* () {
            return yield c({ type: "check-has-host-permission", url: e });
          });
        }),
        (t.requestHostPermission = function (e) {
          return r(this, void 0, void 0, function* () {
            return yield c({ type: "request-host-permission", url: e });
          });
        }),
        (t.checkKeyboardShortcut = function () {
          return r(this, void 0, void 0, function* () {
            return yield c({ type: "check-keyboard-shortcut" });
          });
        }),
        (t.getBackgroundErrorLog = function () {
          return r(this, void 0, void 0, function* () {
            return yield c({ type: "background-error-log" });
          });
        }),
        (t.compileTemplate = function (e, t, n) {
          if (!e || !e.contentWindow) throw new Error("No sandbox available");
          return new Promise((r, a) => {
            if (!e.contentWindow)
              throw new Error(
                "No content window found for handlebars sandbox!",
              );
            const i = (0, o.v4)(),
              c = { command: "render", id: i, template: t, context: n };
            ((s[i] = { resolve: r, reject: a }),
              e.contentWindow.postMessage(c, "*"));
          });
        }),
        (t.getWindowSelectionAsHtml = function () {
          const e = window.getSelection();
          if (!e) return "";
          const t = e.getRangeAt(0).cloneContents(),
            n = document.createElement("div");
          return (n.appendChild(t.cloneNode(!0)), n.innerHTML);
        }),
        (t.compileTemplateCallbackController = new AbortController()),
        (t.unregisterCompileTemplateCallback = function () {
          t.compileTemplateCallbackController.abort();
        }),
        (t.compileTemplateCallback = function (e) {
          const t = e.data;
          if ("response" !== t.type) return;
          const n = s[t.request.id];
          if (!n)
            throw new Error(
              `Received template compilation callback, but could not identify message: ${JSON.stringify(t)}`,
            );
          (t.success ? n.resolve(t.rendered) : n.reject(t.message),
            delete s[t.request.id]);
        }),
        (t.countMentions = function (e, t) {
          const n = [];
          for (const r of [e, t])
            for (const e of r)
              -1 === n.indexOf(e.filename) && n.push(e.filename);
          return n.length;
        }));
    },
    57870: function (e, t, n) {
      "use strict";
      var r =
        (this && this.__awaiter) ||
        function (e, t, n, r) {
          return new (n || (n = Promise))(function (o, a) {
            function i(e) {
              try {
                c(r.next(e));
              } catch (e) {
                a(e);
              }
            }
            function s(e) {
              try {
                c(r.throw(e));
              } catch (e) {
                a(e);
              }
            }
            function c(e) {
              var t;
              e.done
                ? o(e.value)
                : ((t = e.value),
                  t instanceof n
                    ? t
                    : new n(function (e) {
                      e(t);
                    })).then(i, s);
            }
            c((r = r.apply(e, t || [])).next());
          });
        },
        o =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        (t._getPageMetadata =
          t._obsidianRequest =
          t._obsidianSearchRequest =
          t._getUrlMentions =
          void 0));
      const a = o(n(55163)),
        i = n(29266);
      function s(e, t, n) {
        return r(this, void 0, void 0, function* () {
          const r = yield c(e, t, "/search/", {
            method: "post",
            body: JSON.stringify(n),
            headers: {
              "Content-type": "application/vnd.olrapi.jsonlogic+json",
            },
          });
          return yield r.json();
        });
      }
      function c(e, t, n, o) {
        var a;
        return r(this, void 0, void 0, function* () {
          const r = Object.assign(Object.assign({}, o), {
            headers: Object.assign(Object.assign({}, o.headers), {
              Authorization: `Bearer ${t}`,
            }),
            method:
              null === (a = o.method) || void 0 === a
                ? void 0
                : a.toUpperCase(),
            mode: "cors",
          }),
            i = new URL(n, e);
          return fetch(i.href, r);
        });
      }
      function u(e, t, n) {
        return r(this, void 0, void 0, function* () {
          const r = yield c(e, t, `/vault/${n}`, {
            method: "get",
            headers: { Accept: "application/vnd.olrapi.note+json" },
          });
          return yield r.json();
        });
      }
      ((t._getUrlMentions = function (e, t, n) {
        return r(this, void 0, void 0, function* () {
          const o = yield (function () {
            return r(this, void 0, void 0, function* () {
              return yield s(e, t, {
                regexp: [
                  `${(0, a.default)(n)}(?=\\s|\\)|$)`,
                  { var: "content" },
                ],
              });
            });
          })(),
            c = yield (function () {
              return r(this, void 0, void 0, function* () {
                const r = yield s(e, t, {
                  or: [
                    { glob: [{ var: "frontmatter.url" }, n] },
                    {
                      some: [
                        { var: "frontmatter.url-aliases" },
                        { glob: [{ var: "" }, n] },
                      ],
                    },
                  ],
                }),
                  o = [];
                for (const n of r) {
                  const r = yield u(e, t, n.filename);
                  o.push(Object.assign(Object.assign({}, n), { meta: r }));
                }
                return o;
              });
            })();
          return {
            mentions: o,
            direct: c,
            count: (0, i.countMentions)(o, c),
          };
        });
      }),
        (t._obsidianSearchRequest = s),
        (t._obsidianRequest = c),
        (t._getPageMetadata = u));
    },
    10611: (e, t, n) => {
      "use strict";
      var r;
      (n.r(t),
        n.d(t, {
          NIL: () => j,
          parse: () => m,
          stringify: () => l,
          v1: () => g,
          v3: () => k,
          v4: () => q,
          v5: () => A,
          validate: () => s,
          version: () => O,
        }));
      var o = new Uint8Array(16);
      function a() {
        if (
          !r &&
          !(r =
            ("undefined" != typeof crypto &&
              crypto.getRandomValues &&
              crypto.getRandomValues.bind(crypto)) ||
            ("undefined" != typeof msCrypto &&
              "function" == typeof msCrypto.getRandomValues &&
              msCrypto.getRandomValues.bind(msCrypto)))
        )
          throw new Error(
            "crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported",
          );
        return r(o);
      }
      const i =
        /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i,
        s = function (e) {
          return "string" == typeof e && i.test(e);
        };
      for (var c = [], u = 0; u < 256; ++u)
        c.push((u + 256).toString(16).substr(1));
      const l = function (e) {
        var t =
          arguments.length > 1 && void 0 !== arguments[1]
            ? arguments[1]
            : 0,
          n = (
            c[e[t + 0]] +
            c[e[t + 1]] +
            c[e[t + 2]] +
            c[e[t + 3]] +
            "-" +
            c[e[t + 4]] +
            c[e[t + 5]] +
            "-" +
            c[e[t + 6]] +
            c[e[t + 7]] +
            "-" +
            c[e[t + 8]] +
            c[e[t + 9]] +
            "-" +
            c[e[t + 10]] +
            c[e[t + 11]] +
            c[e[t + 12]] +
            c[e[t + 13]] +
            c[e[t + 14]] +
            c[e[t + 15]]
          ).toLowerCase();
        if (!s(n)) throw TypeError("Stringified UUID is invalid");
        return n;
      };
      var d,
        f,
        p = 0,
        h = 0;
      const g = function (e, t, n) {
        var r = (t && n) || 0,
          o = t || new Array(16),
          i = (e = e || {}).node || d,
          s = void 0 !== e.clockseq ? e.clockseq : f;
        if (null == i || null == s) {
          var c = e.random || (e.rng || a)();
          (null == i && (i = d = [1 | c[0], c[1], c[2], c[3], c[4], c[5]]),
            null == s && (s = f = 16383 & ((c[6] << 8) | c[7])));
        }
        var u = void 0 !== e.msecs ? e.msecs : Date.now(),
          g = void 0 !== e.nsecs ? e.nsecs : h + 1,
          m = u - p + (g - h) / 1e4;
        if (
          (m < 0 && void 0 === e.clockseq && (s = (s + 1) & 16383),
            (m < 0 || u > p) && void 0 === e.nsecs && (g = 0),
            g >= 1e4)
        )
          throw new Error(
            "uuid.v1(): Can't create more than 10M uuids/sec",
          );
        ((p = u), (h = g), (f = s));
        var y = (1e4 * (268435455 & (u += 122192928e5)) + g) % 4294967296;
        ((o[r++] = (y >>> 24) & 255),
          (o[r++] = (y >>> 16) & 255),
          (o[r++] = (y >>> 8) & 255),
          (o[r++] = 255 & y));
        var v = ((u / 4294967296) * 1e4) & 268435455;
        ((o[r++] = (v >>> 8) & 255),
          (o[r++] = 255 & v),
          (o[r++] = ((v >>> 24) & 15) | 16),
          (o[r++] = (v >>> 16) & 255),
          (o[r++] = (s >>> 8) | 128),
          (o[r++] = 255 & s));
        for (var b = 0; b < 6; ++b) o[r + b] = i[b];
        return t || l(o);
      },
        m = function (e) {
          if (!s(e)) throw TypeError("Invalid UUID");
          var t,
            n = new Uint8Array(16);
          return (
            (n[0] = (t = parseInt(e.slice(0, 8), 16)) >>> 24),
            (n[1] = (t >>> 16) & 255),
            (n[2] = (t >>> 8) & 255),
            (n[3] = 255 & t),
            (n[4] = (t = parseInt(e.slice(9, 13), 16)) >>> 8),
            (n[5] = 255 & t),
            (n[6] = (t = parseInt(e.slice(14, 18), 16)) >>> 8),
            (n[7] = 255 & t),
            (n[8] = (t = parseInt(e.slice(19, 23), 16)) >>> 8),
            (n[9] = 255 & t),
            (n[10] =
              ((t = parseInt(e.slice(24, 36), 16)) / 1099511627776) & 255),
            (n[11] = (t / 4294967296) & 255),
            (n[12] = (t >>> 24) & 255),
            (n[13] = (t >>> 16) & 255),
            (n[14] = (t >>> 8) & 255),
            (n[15] = 255 & t),
            n
          );
        };
      function y(e, t, n) {
        function r(e, r, o, a) {
          if (
            ("string" == typeof e &&
              (e = (function (e) {
                e = unescape(encodeURIComponent(e));
                for (var t = [], n = 0; n < e.length; ++n)
                  t.push(e.charCodeAt(n));
                return t;
              })(e)),
              "string" == typeof r && (r = m(r)),
              16 !== r.length)
          )
            throw TypeError(
              "Namespace must be array-like (16 iterable integer values, 0-255)",
            );
          var i = new Uint8Array(16 + e.length);
          if (
            (i.set(r),
              i.set(e, r.length),
              ((i = n(i))[6] = (15 & i[6]) | t),
              (i[8] = (63 & i[8]) | 128),
              o)
          ) {
            a = a || 0;
            for (var s = 0; s < 16; ++s) o[a + s] = i[s];
            return o;
          }
          return l(i);
        }
        try {
          r.name = e;
        } catch (e) { }
        return (
          (r.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8"),
          (r.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8"),
          r
        );
      }
      function v(e) {
        return 14 + (((e + 64) >>> 9) << 4) + 1;
      }
      function b(e, t) {
        var n = (65535 & e) + (65535 & t);
        return (((e >> 16) + (t >> 16) + (n >> 16)) << 16) | (65535 & n);
      }
      function w(e, t, n, r, o, a) {
        return b(
          ((i = b(b(t, e), b(r, a))) << (s = o)) | (i >>> (32 - s)),
          n,
        );
        var i, s;
      }
      function S(e, t, n, r, o, a, i) {
        return w((t & n) | (~t & r), e, t, o, a, i);
      }
      function T(e, t, n, r, o, a, i) {
        return w((t & r) | (n & ~r), e, t, o, a, i);
      }
      function x(e, t, n, r, o, a, i) {
        return w(t ^ n ^ r, e, t, o, a, i);
      }
      function M(e, t, n, r, o, a, i) {
        return w(n ^ (t | ~r), e, t, o, a, i);
      }
      const k = y("v3", 48, function (e) {
        if ("string" == typeof e) {
          var t = unescape(encodeURIComponent(e));
          e = new Uint8Array(t.length);
          for (var n = 0; n < t.length; ++n) e[n] = t.charCodeAt(n);
        }
        return (function (e) {
          for (
            var t = [], n = 32 * e.length, r = "0123456789abcdef", o = 0;
            o < n;
            o += 8
          ) {
            var a = (e[o >> 5] >>> (o % 32)) & 255,
              i = parseInt(r.charAt((a >>> 4) & 15) + r.charAt(15 & a), 16);
            t.push(i);
          }
          return t;
        })(
          (function (e, t) {
            ((e[t >> 5] |= 128 << (t % 32)), (e[v(t) - 1] = t));
            for (
              var n = 1732584193,
              r = -271733879,
              o = -1732584194,
              a = 271733878,
              i = 0;
              i < e.length;
              i += 16
            ) {
              var s = n,
                c = r,
                u = o,
                l = a;
              ((n = S(n, r, o, a, e[i], 7, -680876936)),
                (a = S(a, n, r, o, e[i + 1], 12, -389564586)),
                (o = S(o, a, n, r, e[i + 2], 17, 606105819)),
                (r = S(r, o, a, n, e[i + 3], 22, -1044525330)),
                (n = S(n, r, o, a, e[i + 4], 7, -176418897)),
                (a = S(a, n, r, o, e[i + 5], 12, 1200080426)),
                (o = S(o, a, n, r, e[i + 6], 17, -1473231341)),
                (r = S(r, o, a, n, e[i + 7], 22, -45705983)),
                (n = S(n, r, o, a, e[i + 8], 7, 1770035416)),
                (a = S(a, n, r, o, e[i + 9], 12, -1958414417)),
                (o = S(o, a, n, r, e[i + 10], 17, -42063)),
                (r = S(r, o, a, n, e[i + 11], 22, -1990404162)),
                (n = S(n, r, o, a, e[i + 12], 7, 1804603682)),
                (a = S(a, n, r, o, e[i + 13], 12, -40341101)),
                (o = S(o, a, n, r, e[i + 14], 17, -1502002290)),
                (n = T(
                  n,
                  (r = S(r, o, a, n, e[i + 15], 22, 1236535329)),
                  o,
                  a,
                  e[i + 1],
                  5,
                  -165796510,
                )),
                (a = T(a, n, r, o, e[i + 6], 9, -1069501632)),
                (o = T(o, a, n, r, e[i + 11], 14, 643717713)),
                (r = T(r, o, a, n, e[i], 20, -373897302)),
                (n = T(n, r, o, a, e[i + 5], 5, -701558691)),
                (a = T(a, n, r, o, e[i + 10], 9, 38016083)),
                (o = T(o, a, n, r, e[i + 15], 14, -660478335)),
                (r = T(r, o, a, n, e[i + 4], 20, -405537848)),
                (n = T(n, r, o, a, e[i + 9], 5, 568446438)),
                (a = T(a, n, r, o, e[i + 14], 9, -1019803690)),
                (o = T(o, a, n, r, e[i + 3], 14, -187363961)),
                (r = T(r, o, a, n, e[i + 8], 20, 1163531501)),
                (n = T(n, r, o, a, e[i + 13], 5, -1444681467)),
                (a = T(a, n, r, o, e[i + 2], 9, -51403784)),
                (o = T(o, a, n, r, e[i + 7], 14, 1735328473)),
                (n = x(
                  n,
                  (r = T(r, o, a, n, e[i + 12], 20, -1926607734)),
                  o,
                  a,
                  e[i + 5],
                  4,
                  -378558,
                )),
                (a = x(a, n, r, o, e[i + 8], 11, -2022574463)),
                (o = x(o, a, n, r, e[i + 11], 16, 1839030562)),
                (r = x(r, o, a, n, e[i + 14], 23, -35309556)),
                (n = x(n, r, o, a, e[i + 1], 4, -1530992060)),
                (a = x(a, n, r, o, e[i + 4], 11, 1272893353)),
                (o = x(o, a, n, r, e[i + 7], 16, -155497632)),
                (r = x(r, o, a, n, e[i + 10], 23, -1094730640)),
                (n = x(n, r, o, a, e[i + 13], 4, 681279174)),
                (a = x(a, n, r, o, e[i], 11, -358537222)),
                (o = x(o, a, n, r, e[i + 3], 16, -722521979)),
                (r = x(r, o, a, n, e[i + 6], 23, 76029189)),
                (n = x(n, r, o, a, e[i + 9], 4, -640364487)),
                (a = x(a, n, r, o, e[i + 12], 11, -421815835)),
                (o = x(o, a, n, r, e[i + 15], 16, 530742520)),
                (n = M(
                  n,
                  (r = x(r, o, a, n, e[i + 2], 23, -995338651)),
                  o,
                  a,
                  e[i],
                  6,
                  -198630844,
                )),
                (a = M(a, n, r, o, e[i + 7], 10, 1126891415)),
                (o = M(o, a, n, r, e[i + 14], 15, -1416354905)),
                (r = M(r, o, a, n, e[i + 5], 21, -57434055)),
                (n = M(n, r, o, a, e[i + 12], 6, 1700485571)),
                (a = M(a, n, r, o, e[i + 3], 10, -1894986606)),
                (o = M(o, a, n, r, e[i + 10], 15, -1051523)),
                (r = M(r, o, a, n, e[i + 1], 21, -2054922799)),
                (n = M(n, r, o, a, e[i + 8], 6, 1873313359)),
                (a = M(a, n, r, o, e[i + 15], 10, -30611744)),
                (o = M(o, a, n, r, e[i + 6], 15, -1560198380)),
                (r = M(r, o, a, n, e[i + 13], 21, 1309151649)),
                (n = M(n, r, o, a, e[i + 4], 6, -145523070)),
                (a = M(a, n, r, o, e[i + 11], 10, -1120210379)),
                (o = M(o, a, n, r, e[i + 2], 15, 718787259)),
                (r = M(r, o, a, n, e[i + 9], 21, -343485551)),
                (n = b(n, s)),
                (r = b(r, c)),
                (o = b(o, u)),
                (a = b(a, l)));
            }
            return [n, r, o, a];
          })(
            (function (e) {
              if (0 === e.length) return [];
              for (
                var t = 8 * e.length, n = new Uint32Array(v(t)), r = 0;
                r < t;
                r += 8
              )
                n[r >> 5] |= (255 & e[r / 8]) << (r % 32);
              return n;
            })(e),
            8 * e.length,
          ),
        );
      }),
        q = function (e, t, n) {
          var r = (e = e || {}).random || (e.rng || a)();
          if (((r[6] = (15 & r[6]) | 64), (r[8] = (63 & r[8]) | 128), t)) {
            n = n || 0;
            for (var o = 0; o < 16; ++o) t[n + o] = r[o];
            return t;
          }
          return l(r);
        };
      function C(e, t, n, r) {
        switch (e) {
          case 0:
            return (t & n) ^ (~t & r);
          case 1:
          case 3:
            return t ^ n ^ r;
          case 2:
            return (t & n) ^ (t & r) ^ (n & r);
        }
      }
      function D(e, t) {
        return (e << t) | (e >>> (32 - t));
      }
      const A = y("v5", 80, function (e) {
        var t = [1518500249, 1859775393, 2400959708, 3395469782],
          n = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
        if ("string" == typeof e) {
          var r = unescape(encodeURIComponent(e));
          e = [];
          for (var o = 0; o < r.length; ++o) e.push(r.charCodeAt(o));
        } else Array.isArray(e) || (e = Array.prototype.slice.call(e));
        e.push(128);
        for (
          var a = e.length / 4 + 2,
          i = Math.ceil(a / 16),
          s = new Array(i),
          c = 0;
          c < i;
          ++c
        ) {
          for (var u = new Uint32Array(16), l = 0; l < 16; ++l)
            u[l] =
              (e[64 * c + 4 * l] << 24) |
              (e[64 * c + 4 * l + 1] << 16) |
              (e[64 * c + 4 * l + 2] << 8) |
              e[64 * c + 4 * l + 3];
          s[c] = u;
        }
        ((s[i - 1][14] = (8 * (e.length - 1)) / Math.pow(2, 32)),
          (s[i - 1][14] = Math.floor(s[i - 1][14])),
          (s[i - 1][15] = (8 * (e.length - 1)) & 4294967295));
        for (var d = 0; d < i; ++d) {
          for (var f = new Uint32Array(80), p = 0; p < 16; ++p)
            f[p] = s[d][p];
          for (var h = 16; h < 80; ++h)
            f[h] = D(f[h - 3] ^ f[h - 8] ^ f[h - 14] ^ f[h - 16], 1);
          for (
            var g = n[0], m = n[1], y = n[2], v = n[3], b = n[4], w = 0;
            w < 80;
            ++w
          ) {
            var S = Math.floor(w / 20),
              T = (D(g, 5) + C(S, m, y, v) + b + t[S] + f[w]) >>> 0;
            ((b = v), (v = y), (y = D(m, 30) >>> 0), (m = g), (g = T));
          }
          ((n[0] = (n[0] + g) >>> 0),
            (n[1] = (n[1] + m) >>> 0),
            (n[2] = (n[2] + y) >>> 0),
            (n[3] = (n[3] + v) >>> 0),
            (n[4] = (n[4] + b) >>> 0));
        }
        return [
          (n[0] >> 24) & 255,
          (n[0] >> 16) & 255,
          (n[0] >> 8) & 255,
          255 & n[0],
          (n[1] >> 24) & 255,
          (n[1] >> 16) & 255,
          (n[1] >> 8) & 255,
          255 & n[1],
          (n[2] >> 24) & 255,
          (n[2] >> 16) & 255,
          (n[2] >> 8) & 255,
          255 & n[2],
          (n[3] >> 24) & 255,
          (n[3] >> 16) & 255,
          (n[3] >> 8) & 255,
          255 & n[3],
          (n[4] >> 24) & 255,
          (n[4] >> 16) & 255,
          (n[4] >> 8) & 255,
          255 & n[4],
        ];
      }),
        j = "00000000-0000-0000-0000-000000000000",
        O = function (e) {
          if (!s(e)) throw TypeError("Invalid UUID");
          return parseInt(e.substr(14, 1), 16);
        };
    },
    55163: (e, t, n) => {
      "use strict";
      function r(e) {
        if ("string" != typeof e) throw new TypeError("Expected a string");
        return e
          .replace(/[|\\{}()[\]^$+*?.]/g, "\\$&")
          .replace(/-/g, "\\x2d");
      }
      (n.r(t), n.d(t, { default: () => r }));
    },
  },
    t = {};
  function n(r) {
    var o = t[r];
    if (void 0 !== o) return o.exports;
    var a = (t[r] = { exports: {} });
    return (e[r].call(a.exports, a, a.exports, n), a.exports);
  }
  ((n.d = (e, t) => {
    for (var r in t)
      n.o(t, r) &&
        !n.o(e, r) &&
        Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
  }),
    (n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (n.r = (e) => {
      ("undefined" != typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 }));
    }),
    n(87900));
})();
