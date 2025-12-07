(() => {
  "use strict";
  var e,
    t,
    n,
    o = {
      50365: (e, t, n) => {
        (n.r(t), n.d(t, { default: () => l }));
        var o = n(31601),
          a = n.n(o),
          i = n(76314),
          r = n.n(i)()(a());
        r.push([
          e.id,
          '@font-face {\n  font-family: "Roboto";\n  font-style: normal;\n  font-weight: 400;\n  font-display: swap;\n  src: local("Roboto"), url(chrome-extension://__MSG_@@extension_id__/Roboto-Regular.ttf);\n}\n\n@font-face {\n  font-family: "Material Icons";\n  font-style: normal;\n  font-weight: 400;\n  font-display: swap;\n  src: url(chrome-extension://__MSG_@@extension_id__/MaterialIcons-Regular.ttf);\n}\n\nbody {\n  font-family: "Roboto";\n}\n\nbody.options {\n  min-width: 800px;\n}\n\nbody.options #root {\n  margin: 20px;\n}\n\np.popup-text {\n  font-size: 16px;\n  margin-top: 0px;\n  margin-bottom: 20px;\n}\n\n.hover-popup {\n  background-color: rgb(100, 100, 100, 0.75);\n}\n\ndiv.background {\n  position: fixed;\n  left: 0px;\n  top: 0px;\n  width: 100vw;\n  height: 100vh;\n  background-color: rgb(100, 100, 100, 0.33);\n\n  opacity: 0;\n  transition: opacity 0.25s linear;\n}\n\ndiv.background.displayed {\n  opacity: 100;\n  transition: opacity 0.25s linear;\n}\n\ndiv.obsidian-web-popup {\n  position: fixed;\n  right: 25px;\n  top: 25px;\n  z-index: 9999999;\n}\n\ndiv.popup {\n  position: relative;\n  opacity: 0.95;\n  border-radius: 10px;\n  width: 600px;\n  font-family: Roboto, Helvetica, Arial, sans-serif;\n  max-height: 95vh;\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n\ndiv.popup.message {\n}\n\ndiv.popup div.preset-selector {\n  padding-left: 10px;\n}\n\ndiv.popup .MuiAccordion-root {\n  font-size: 12px;\n  color: lightgray;\n}\n\ndiv.auth-field {\n  width: 90%;\n}\n\ndiv.option-value {\n  display: flex;\n  flex-direction: row;\n  margin-bottom: 10px;\n  justify-content: space-between;\n}\n\ndiv.option-value.host, div.option-value.api-key {\n  justify-content: left;\n}\n\ndiv.validation-icon svg {\n  margin-top: 30%;\n}\n\ndiv.submit {\n  display: flex;\n  flex-direction: row;\n  justify-content: right;\n}\n\ndiv.modal {\n  display: flex;\n  flex-direction: column;\n  margin: 50px auto;\n  padding: 25px;\n  overflow-y: auto;\n  overflow-x: hidden;\n  max-height: calc(100vh - 200px);\n  max-width: min(950px, 100vw - 50px);\n}\ndiv.modal.small {\n  margin: 100px auto;\n  max-width: 450px;\n}\n\nsvg.action-icon {\n  cursor: pointer;\n}\n\n.permission-modal {\n  display: flex;\n  flex-direction: column;\n  width: 300px;\n  height: 200px;\n  padding: 25px;\n  margin: 0 auto;\n  margin-top: 25vh;\n}\n\n.modal-content {\n  flex-grow: 1;\n}\n\ndiv.options-header {\n  display: flex;\n  flex-direction: row;\n  justify-content: left;\n}\n\ndiv.options-header div.right{\n  width: 100px;\n  flex-grow: 10;\n  display: flex;\n  flex-direction: row;\n  justify-content: right;\n}\n\ndiv.options-container {\n  max-width: 800px;\n  margin: 0 auto;\n  padding: 10px 50px;\n}\n\ndiv.options-container .MuiPaper-root {\n  margin-bottom: 10px;\n}\n\ndiv.loading {\n  display: flex;\n  flex-direction: column;\n  padding: 20px;\n}\n\ndiv.loading > p {\n  text-align: center;\n}\n\ndiv.loading > span {\n  margin: 0 auto;\n}\n\n.paper-option-panel {\n  padding: 5px 20px 20px 20px;\n  margin-top: 10px;\n}\n\ndiv.mentions {\n  display: flex;\n  flex-direction: column;\n}\n\ndiv.mentions div.mention-notice {\n  margin-top: 5px;\n}\n\ndiv.mentions div.mention-notice div.MuiAlert-message {\n  width: 100%;\n}\n\ndiv.mentions div.mention-notice a {\n  cursor: pointer;\n}\n\ndiv.mentions blockquote {\n  font-style: italic;\n}\ndiv.mentions blockquote::before {\n  content: open-quote;\n}\ndiv.mentions blockquote::after {\n  content: close-quote;\n}\n\n.mention-cta {\n  padding: 0 !important;\n  float: right;\n}\n\n.show-form-cta {\n  position: absolute;\n  right: 8px;\n  bottom: 8px;\n}\n\ndiv.protip {\n  margin-top: 10px;\n  padding: 20px;\n  background-color: #ede8ed;\n}\n\ndiv.protip p {\n  margin-bottom: 0px;\n}\n\n.send-to-obsidian {\n  width: 56px;\n  height: 56px;\n}\n\n.send-to-obsidian-icon {\n  width: 30px;\n  height: 30px;\n}\n\n.MuiAlert-message {\n  flex-grow: 1\n}\n\np.request-params-no-url-notice {\n  flex-grow: 1;\n  margin: auto 10px;\n  color: gray;\n  font-style: italic;\n}\n\n.method-select {\n  min-width: 80px;\n}\n\n.template-input-stack {\n  flex-grow: 1;\n}\n\n.template-content {\n  flex-grow: 1;\n}\n\n.template-rendered-preview {\n  flex-grow: 1;\n  padding: 5px;\n  width: 100%;\n  font-size: 16px;\n  margin: 0px;\n  overflow: auto;\n  color: #7a61cb;\n  font-size: 10px;\n}\n\n.preview-content.url {\n  margin-bottom: 12px;\n  margin-left: 80px;\n}\n\n.drag-handle {\n  height: 10px;\n  background-color: gray;\n}\n\n.MuiFormGroup-root {\n  margin: 10px;\n}\n',
          "",
        ]);
        const l = r;
      },
      18789: function (e, t, n) {
        var o =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
        Object.defineProperty(t, "__esModule", { value: !0 });
        const a = o(n(96540)),
          i = o(n(25561)),
          r = o(n(47497)),
          l = o(n(54468)),
          d = o(n(71764)),
          s = n(16554);
        t.default = ({
          type: e,
          templateSuggestion: t,
          mention: n,
          acceptSuggestion: o,
        }) =>
          a.default.createElement(
            i.default,
            {
              severity: "direct" === e ? "warning" : "info",
              className: "mention-notice",
              key: n.filename,
            },
            t &&
            a.default.createElement(
              l.default,
              {
                onClick: () => o(n.filename, t),
                className: "mention-cta",
                "aria-label": "Use existing note",
                title: "Use existing note",
              },
              a.default.createElement(d.default, null),
            ),
            "direct" === e &&
            a.default.createElement(
              a.default.Fragment,
              null,
              "This URL has a dedicated note: ",
            ),
            "mention" === e &&
            a.default.createElement(
              a.default.Fragment,
              null,
              "This URL is mentioned in an existing note: ",
            ),
            a.default.createElement(
              r.default,
              {
                title: "Open in Obsidian",
                onClick: () => (0, s.openFileInObsidian)(n.filename),
              },
              n.filename,
            ),
            "direct" === e &&
            n.meta.frontmatter["web-message"] &&
            a.default.createElement(
              "blockquote",
              null,
              String(n.meta.frontmatter["web-message"]),
            ),
          );
      },
      71706: function (e, t, n) {
        var o =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
        Object.defineProperty(t, "__esModule", { value: !0 });
        const a = o(n(96540)),
          i = n(95304),
          r = o(n(53369));
        t.default = ({ mousePosition: e, mentions: t }) => {
          const n = () => t.count,
            o = () => {
              var e;
              const n = (
                null !== (e = null == t ? void 0 : t.direct) && void 0 !== e
                  ? e
                  : []
              ).filter(
                (e) =>
                  "string" == typeof e.meta.frontmatter["web-badge-message"],
              );
              if (n.length > 0)
                return n[0].meta.frontmatter["web-badge-message"];
            };
          return a.default.createElement(i.Chip, {
            className: "hover-popup",
            label: a.default.createElement(
              a.default.Fragment,
              null,
              o() &&
              a.default.createElement(
                a.default.Fragment,
                null,
                a.default.createElement("b", null, o()),
                " ",
              ),
              (() => {
                var e;
                const n = (
                  null !== (e = null == t ? void 0 : t.direct) && void 0 !== e
                    ? e
                    : []
                ).filter(
                  (e) => "string" == typeof e.meta.frontmatter["web-message"],
                );
                if (n.length > 0) return n[0].meta.frontmatter["web-message"];
              })(),
              " ",
              a.default.createElement(
                "i",
                null,
                "(",
                n(),
                " mention",
                1 !== n() ? "s" : "",
                ")",
              ),
            ),
            icon: a.default.createElement(r.default, {
              style: {
                color: (() => {
                  var e, n, o;
                  const a = (
                    null !== (e = null == t ? void 0 : t.direct) && void 0 !== e
                      ? e
                      : []
                  ).filter(
                    (e) =>
                      "string" == typeof e.meta.frontmatter["web-badge-color"],
                  );
                  return a.length > 0
                    ? a[0].meta.frontmatter["web-badge-color"]
                    : null !== (n = null == t ? void 0 : t.direct.length) &&
                      void 0 !== n &&
                      n
                      ? "#A68B36"
                      : null !== (o = null == t ? void 0 : t.mentions.length) &&
                        void 0 !== o &&
                        o
                        ? "#3D7D98"
                        : "#FFFFFF";
                })(),
              },
            }),
            style: { position: "absolute", left: e.x + 10, top: e.y - 40 },
          });
        };
      },
      17466: function (e, t, n) {
        var o =
          (this && this.__createBinding) ||
          (Object.create
            ? function (e, t, n, o) {
              void 0 === o && (o = n);
              var a = Object.getOwnPropertyDescriptor(t, n);
              ((a &&
                !("get" in a
                  ? !t.__esModule
                  : a.writable || a.configurable)) ||
                (a = {
                  enumerable: !0,
                  get: function () {
                    return t[n];
                  },
                }),
                Object.defineProperty(e, o, a));
            }
            : function (e, t, n, o) {
              (void 0 === o && (o = n), (e[o] = t[n]));
            }),
          a =
            (this && this.__setModuleDefault) ||
            (Object.create
              ? function (e, t) {
                Object.defineProperty(e, "default", {
                  enumerable: !0,
                  value: t,
                });
              }
              : function (e, t) {
                e.default = t;
              }),
          i =
            (this && this.__importStar) ||
            function (e) {
              if (e && e.__esModule) return e;
              var t = {};
              if (null != e)
                for (var n in e)
                  "default" !== n &&
                    Object.prototype.hasOwnProperty.call(e, n) &&
                    o(t, e, n);
              return (a(t, e), t);
            },
          r =
            (this && this.__awaiter) ||
            function (e, t, n, o) {
              return new (n || (n = Promise))(function (a, i) {
                function r(e) {
                  try {
                    d(o.next(e));
                  } catch (e) {
                    i(e);
                  }
                }
                function l(e) {
                  try {
                    d(o.throw(e));
                  } catch (e) {
                    i(e);
                  }
                }
                function d(e) {
                  var t;
                  e.done
                    ? a(e.value)
                    : ((t = e.value),
                      t instanceof n
                        ? t
                        : new n(function (e) {
                          e(t);
                        })).then(r, l);
                }
                d((o = o.apply(e, t || [])).next());
              });
            },
          l =
            (this && this.__importDefault) ||
            function (e) {
              return e && e.__esModule ? e : { default: e };
            };
        Object.defineProperty(t, "__esModule", { value: !0 });
        const d = i(n(96540)),
          s = l(n(83362)),
          c = l(n(40961)),
          u = l(n(18431)),
          m = n(77321),
          f = n(50396),
          p = l(n(78729)),
          h = l(n(20363)),
          g = l(n(54468)),
          v = l(n(19169)),
          b = l(n(80449)),
          w = l(n(61691)),
          y = l(n(72048)),
          x = l(n(25561)),
          E = l(n(66056)),
          S = n(17437),
          O = l(n(55794)),
          _ = l(n(82641)),
          k = l(n(50365)),
          C = n(36465),
          M = l(n(56849)),
          P = n(29266),
          L = n(16554),
          N = l(n(97784)),
          j = n(96921),
          T = l(n(18789)),
          R = n(95304),
          F = l(n(71706)),
          U = O.default,
          I = "obsidian-web-container-52517814-34bd-4393-9c12-7e4417831245";
        if (!document.getElementById(I)) {
          function A(e, t) {
            const n = new CustomEvent("obsidian-web", {
              detail: { action: e, data: t },
            });
            window.dispatchEvent(n);
          }
          ((window.ObsidianWeb = {
            showPopUp: () => {
              A("show-popup");
            },
            showPopUpMessage: () => {
              A("show-popup-message");
            },
            hidePopUp: () => {
              A("hide-popup");
            },
            togglePopUp: () => {
              A("toggle-popup");
            },
            destroyPopUp: () => {
              A("destroy-popup");
            },
          }),
            window.addEventListener("message", P.compileTemplateCallback, {
              signal: P.compileTemplateCallbackController.signal,
            }));
          const D = ({ sandbox: e }) => {
            const [t, n] = (0, d.useState)(),
              [o, a] = (0, d.useState)(!1),
              [i, l] = (0, d.useState)(),
              [c, E] = (0, d.useState)(null),
              [S, O] = (0, d.useState)(null),
              [k, I] = (0, d.useState)(null),
              [A, D] = (0, d.useState)(),
              [q, H] = (0, d.useState)(!1),
              [$, W] = (0, d.useState)(!1),
              [z, G] = (0, d.useState)([]),
              [B, V] = (0, d.useState)([]),
              [K, Y] = (0, d.useState)(!1),
              [J, X] = (0, d.useState)(),
              [Q, Z] = (0, d.useState)(),
              [ee, te] = (0, d.useState)(),
              [ne, oe] = (0, d.useState)(!1),
              [ae, ie] = (0, d.useState)(),
              [re, le] = (0, d.useState)(0),
              [de, se] = (0, d.useState)(),
              [ce, ue] = (0, d.useState)("post"),
              [me, fe] = (0, d.useState)(""),
              [pe, he] = (0, d.useState)({}),
              [ge, ve] = (0, d.useState)(""),
              [be, we] = (0, d.useState)(),
              [ye, xe] = (0, d.useState)(""),
              [Ee, Se] = (0, d.useState)(""),
              [Oe, _e] = (0, d.useState)(!1),
              [ke, Ce] = (0, d.useState)(!1),
              [Me, Pe] = (0, d.useState)(!1),
              [Le, Ne] = (0, d.useState)(""),
              [je, Te] = (0, d.useState)(!1),
              [Re, Fe] = (0, d.useState)(window.location.href),
              [Ue, Ie] = (0, d.useState)("loading"), [autoSubmit, setAutoSubmit] = (0, d.useState)(!1), [createdNotePath, setCreatedNotePath] = (0, d.useState)(null), [popupTimeout, setPopupTimeout] = (0, d.useState)(4000),
              Ae = new u.default(j.TurndownConfiguration);
            Ae.use(m.gfm);
            const De = d.default.useCallback(
              (e, t) =>
                e.method === t.method &&
                e.url === t.url &&
                JSON.stringify(e.headers) === JSON.stringify(t.headers) &&
                e.content === t.content,
              [],
            );
            ((0, d.useEffect)(() => {
              void 0 !== A && null !== k && void 0 !== i
                ? void 0 === A || 0 !== A.length
                  ? Ie(
                    null == k || k
                      ? t
                        ? "alert"
                        : i
                          ? "error"
                          : "form"
                      : "permission",
                  )
                  : Ie("welcome")
                : Ie("loading");
            }, [t, A, i, k]),
              (0, d.useEffect)(() => {
                de &&
                  (ue(de.method),
                    fe(de.urlTemplate),
                    he(de.headers),
                    ve(de.contentTemplate),
                    we({
                      method: de.method,
                      url: de.urlTemplate,
                      headers: de.headers,
                      content: de.contentTemplate,
                    }));
              }, [de]));
            const [qe, He] = (0, d.useState)(),
              [$e, We] = (0, d.useState)(),
              [ze, Ge] = (0, d.useState)(),
              Be = (e) => {
                "A" === e.target.tagName &&
                  (He(e.target),
                    We({ x: e.clientX, y: e.clientY }),
                    Ge(void 0),
                    e.target.addEventListener("mouseout", (e) => {
                      (He(void 0), We(void 0), Ge(void 0));
                    }));
              };
            function Ve(e) {
              "Escape" === e.code && it();
            }
            ((0, d.useEffect)(() => {
              !(function () {
                r(this, void 0, void 0, function* () {
                  if (qe && qe.href && window.location.href !== qe.href) {
                    const e = new URL(qe.href, window.location.href).href,
                      t = yield (0, L.getUrlMentions)(e);
                    Ge(t);
                  }
                });
              })();
            }, [qe]),
              (0, d.useEffect)(
                () => (
                  ne &&
                  (document.body.addEventListener("mouseover", Be),
                    document.addEventListener("keydown", Ve)),
                  () => {
                    ne &&
                      (document.body.removeEventListener("mouseover", Be),
                        document.removeEventListener("keydown", Ve));
                  }
                ),
                [ne],
              ));
            const Ke = (e) => {
              "obsidian-web-sandbox" === e.data.source &&
                !0 === e.data.success &&
                a(!0);
            },
              Ye = (e) => {
                "show-popup" === e.detail.action
                  ? (Ce(!0), Pe(!0))
                  : "show-popup-message" === e.detail.action
                    ? Ce(!0)
                    : "hide-popup" === e.detail.action
                      ? Ce(!1)
                      : "toggle-popup" === e.detail.action
                        ? Pe((e) => (Ce(!e), !e))
                        : "show-message" === e.detail.action
                          ? Ce(!0)
                          : console.error(
                            "Obsidian Web received unexpected event!",
                            e,
                          );
              },
              Je = () => {
                Re !== window.location.href && Fe(window.location.href);
              };
            (0, d.useEffect)(() => {
              (window.addEventListener("message", Ke),
                window.addEventListener("obsidian-web", Ye),
                window.addEventListener("popstate", Je),
                window.addEventListener("hashchange", Je));
              const e = window.setInterval(Je, 1e3);
              return () => {
                (window.removeEventListener("message", Ke),
                  window.removeEventListener("obsidian-web", Ye),
                  window.removeEventListener("popstate", Je),
                  window.removeEventListener("hashchange", Je),
                  window.clearInterval(e));
              };
            }, []);
            const Xe = () =>
              r(void 0, void 0, void 0, function* () {
                try {
                  if (!c) throw new Error("No API URL configured");
                  const e = (yield (0, L.obsidianRequest)("/", {
                    method: "get",
                  })).data;
                  if (!e) return void l(!0);
                  const t = e;
                  "OK" === t.status &&
                    t.authenticated &&
                    t.service.includes("Obsidian Local REST API")
                    ? l(!1)
                    : l(!0);
                } catch (e) {
                  l(!0);
                }
              });
            ((0, d.useEffect)(() => {
              ke && A && Xe();
            }, [A, ke]),
              (0, d.useEffect)(() => {
                r(void 0, void 0, void 0, function* () {
                  let e, t;
                  try {
                    t = yield (0, P.getLocalSettings)(chrome.storage.local);
                  } catch (e) {
                    return void n({
                      severity: "error",
                      title: "Error",
                      message: "Could not get local settings!",
                    });
                  }
                  try {
                    ((e = yield (0, P.getSyncSettings)(chrome.storage.sync)),
                      ie(e.presets));
                  } catch (e) {
                    return void n({
                      severity: "error",
                      title: "Error",
                      message: "Could not get sync settings!",
                    });
                  }
                  (E(t.url),
                    D(t.apiKey),
                    Y(e.searchMatch.enabled),
                    e.searchMatch.mentions.suggestionEnabled
                      ? X(e.searchMatch.mentions.template)
                      : X(void 0),
                    e.searchMatch.direct.suggestionEnabled
                      ? Z(e.searchMatch.direct.template)
                      : Z(void 0),
                    e.searchMatch.enabled
                      ? oe(e.searchMatch.hoverEnabled)
                      : oe(!1),
                    Ne(e.onboardedToVersion), setAutoSubmit(e.autoSubmit !== undefined ? e.autoSubmit : !0), setPopupTimeout(e.popupTimeout !== undefined ? e.popupTimeout : 4000));
                });
              }, [ke]),
              (0, d.useEffect)(() => {
                c &&
                  (0, P.checkHasHostPermission)(c).then((e) => {
                    I(e);
                  });
              }, [c]),
              (0, d.useEffect)(() => {
                if (autoSubmit && Ee && ye && c && !je && !t && Me) {
                  r(void 0, void 0, void 0, function* () {
                    const headers = Object.assign(Object.assign({}, pe), {
                      "Content-Type": "text/markdown",
                    });
                    const blockId = Math.random().toString(36).substring(2, 8);
                    const contentToSend = Ee + " ^" + blockId;
                    const options = {
                      method: ce,
                      body: contentToSend,
                      headers: headers,
                    };
                    let response;
                    if (c !== null) {
                      Te(!0);
                      try {
                        response = yield (0, L.obsidianRequest)(ye, options);
                      } catch (e) {
                        Te(!1);
                        return void n({
                          severity: "error",
                          title: "Error",
                          message: `Could not send content to Obsidian: ${e}`,
                          recoverable: !0,
                        });
                      }
                      if (response.status < 300) {
                        let notePath = null;
                        if (response.data && response.data.filename) {
                          notePath = response.data.filename;
                        } else if (response.data && response.data.path) {
                          notePath = response.data.path;
                        } else {
                          notePath = ye.replace(/^\/vault\//, '').replace(/^\/periodic\/daily\//, new Date().toISOString().split('T')[0] + '.md');
                        }

                        if (notePath) {
                          notePath += '#^' + blockId;
                        }
                        setCreatedNotePath(notePath);
                        n({
                          severity: "success",
                          title: "All done!",
                          message: "Your content was sent to Obsidian successfully.",
                          recoverable: !0,
                          notePath: notePath,
                        });
                        setTimeout(() => it(!0), popupTimeout);
                      } else {
                        Te(!1);
                        try {
                          const t = response.data || {};
                          n({
                            severity: "error",
                            title: "Error",
                            message: `Could not send content to Obsidian: (Error Code ${t.errorCode}) ${t.message}`,
                            recoverable: !0,
                          });
                        } catch (e) {
                          n({
                            severity: "error",
                            title: "Error",
                            message: `Could not send content to Obsidian!: (Status Code ${response.status}) ${response.data}`,
                            recoverable: !0,
                          });
                        }
                      }
                    }
                  });
                }
              }, [autoSubmit, Ee, ye, pe, ce, c, je, t, Me]));
            const [Qe, Ze] = d.default.useState();
            function et(e) {
              "Escape" !== e.code && e.stopPropagation();
            }
            ((0, d.useEffect)(
              () => (
                ke && Me
                  ? ((function () {
                    var e, t;
                    r(this, void 0, void 0, function* () {
                      let n;
                      Te(!0);
                      try {
                        const e = tt(
                          (0, P.getWindowSelectionAsHtml)(),
                          window.document.location.href,
                        );
                        n = nt(e);
                        if (n && n.trim()) {
                          n = "```\n" + n + "\n```";
                        }
                      } catch (e) {
                        n = "";
                      }
                      const o = {
                        page: {
                          url:
                            null !== (e = window.document.location.href) &&
                              void 0 !== e
                              ? e
                              : "",
                          title:
                            null !== (t = window.document.title) &&
                              void 0 !== t
                              ? t
                              : "",
                          selectedText: n,
                          content: "",
                        },
                        article: {},
                      };
                      try {
                        const e = tt(
                          window.document.body.innerHTML,
                          window.document.location.href,
                        );
                        ((o.article = e
                          ? {
                            title: e.title,
                            length: e.length,
                            excerpt: e.excerpt,
                            byline: e.byline,
                            dir: e.dir,
                            siteName: e.siteName,
                          }
                          : {}),
                          (o.page.content = nt(e)));
                      } catch (e) { }
                      (Ze(o), Te(!1));
                    });
                  })(),
                    document.addEventListener("keydown", et, !0))
                  : document.removeEventListener("keydown", et, !0),
                () => {
                  document.removeEventListener("keydown", et, !0);
                }
              ),
              [ke, Me, Re],
            ),
              (0, d.useEffect)(() => {
                K &&
                  ke &&
                  (function () {
                    r(this, void 0, void 0, function* () {
                      if (!c) return;
                      const e = yield (0, L.getUrlMentions)(
                        window.location.href,
                      );
                      (G(e.mentions),
                        V(e.direct),
                        0 === e.count && ke && !Me && Ce(!1));
                    });
                  })();
              }, [Re, K, ke]),
              (0, d.useEffect)(() => {
                if (!o || void 0 === ae) return;
                let e;
                ((e = -2 === re && ee ? ee : ae[re]), se(e));
              }, [o, ae, re]));
            const tt = (e, t) => {
              const n = document.implementation.createHTMLDocument(),
                o = n.createElement("base");
              return (
                (o.href = t),
                n.head.append(o),
                (n.body.innerHTML = e),
                new f.Readability(n).parse()
              );
            },
              nt = (e) => (e ? Ae.turndown(e.content) : ""),
              ot = (e, t) =>
                r(void 0, void 0, void 0, function* () {
                  if (void 0 === ae)
                    throw new Error(
                      "Unexpectedly had no presets when accepting suggestion",
                    );
                  (Pe(!0),
                    te({
                      name: "",
                      urlTemplate: `/vault/${e}`,
                      method: t.method,
                      headers: t.headers,
                      contentTemplate: t.contentTemplate,
                    }),
                    le(-2),
                    W(!0));
                }),
              at = () =>
                Boolean(
                  !be ||
                  De(be, { method: ce, url: me, headers: pe, content: ge }) ||
                  window.confirm(
                    "You have unsaved changes; if you continue, those changes will be lost!  Continue?",
                  ),
                ),
              it = (e) => {
                (e || at()) && (Pe(!1), Ce(!1), n(void 0));
              };
            return d.default.createElement(
              h.default,
              { theme: C.DarkPurpleTheme },
              qe &&
              $e &&
              ze &&
              ze.count > 0 &&
              d.default.createElement(F.default, {
                mousePosition: $e,
                mentions: ze,
              }),
              d.default.createElement(
                "div",
                {
                  className: "obsidian-web-popup",
                  title: "Double-click to dismiss",
                  onDoubleClick: () => it(),
                },
                ke &&
                d.default.createElement(
                  U,
                  { handle: ".drag-handle" },
                  d.default.createElement(
                    "div",
                    { className: "popup" },
                    d.default.createElement("div", {
                      className: "drag-handle",
                    }),
                    d.default.createElement(
                      R.Paper,
                      {
                        onClick: (e) => {
                          e.stopPropagation();
                        },
                      },
                      Le &&
                      (0, s.default)(Le, "0.0") > 0 &&
                      (0, s.default)(Le, j.CurrentMaxOnboardingVersion) <
                      0 &&
                      d.default.createElement(
                        x.default,
                        { severity: "success" },
                        d.default.createElement(
                          "p",
                          { className: "popup-text" },
                          "New features were added as part of the latest version of Obsidian Web that make it even more useful!",
                        ),
                        d.default.createElement(
                          "div",
                          { className: "submit" },
                          d.default.createElement(
                            p.default,
                            {
                              target: "_blank",
                              variant: "contained",
                              href: `chrome-extension://${chrome.runtime.id}/options.html`,
                            },
                            "See what's new (opens new window)",
                          ),
                        ),
                      ),
                      "welcome" === Ue &&
                      d.default.createElement(
                        d.default.Fragment,
                        null,
                        d.default.createElement(
                          x.default,
                          { severity: "success" },
                          d.default.createElement(
                            "p",
                            { className: "popup-text" },
                            "Thanks for installing Obsidian Web! Obsidian Web needs some information from you before it can connect to your Obsidian instance.",
                          ),
                          d.default.createElement(
                            "div",
                            { className: "submit" },
                            d.default.createElement(
                              p.default,
                              {
                                target: "_blank",
                                variant: "contained",
                                href: `chrome-extension://${chrome.runtime.id}/options.html`,
                              },
                              "Go to settings",
                            ),
                          ),
                        ),
                      ),
                      "permission" === Ue &&
                      c &&
                      d.default.createElement(
                        x.default,
                        { severity: "warning", style: { flexGrow: 1 } },
                        d.default.createElement(
                          "p",
                          { className: "popup-text" },
                          "Obsidian Web needs permission to access Obsidian at '",
                          c,
                          "'.",
                        ),
                        d.default.createElement(
                          "div",
                          { className: "submit" },
                          d.default.createElement(
                            p.default,
                            {
                              target: "_blank",
                              variant: "outlined",
                              href: `chrome-extension://${chrome.runtime.id}/options.html`,
                            },
                            "Go to settings",
                          ),
                          d.default.createElement(
                            p.default,
                            {
                              variant: "contained",
                              onClick: () => {
                                (0, P.requestHostPermission)(c).then(
                                  (e) => {
                                    I(e);
                                  },
                                );
                              },
                            },
                            "Grant",
                          ),
                        ),
                      ),
                      "alert" === Ue &&
                      t &&
                      d.default.createElement(
                        M.default,
                        { value: t },
                        t.recoverable &&
                        d.default.createElement(
                          "div",
                          { className: "submit" },
                          "success" === t.severity && t.notePath &&
                          d.default.createElement(
                            p.default,
                            {
                              variant: "outlined",
                              onClick: () => (0, L.openFileInObsidian)(t.notePath),
                            },
                            "Open",
                          ),
                          d.default.createElement(
                            p.default,
                            {
                              variant: "contained",
                              onClick: () => "success" === t.severity ? it(!0) : n(void 0),
                            },
                            "success" === t.severity ? "Close" : "Back",
                          ),
                        ),
                      ),
                      "error" === Ue &&
                      d.default.createElement(
                        x.default,
                        { severity: "error" },
                        d.default.createElement(
                          "p",
                          { className: "popup-text" },
                          "Could not connect to Obsidian! Make sure Obsidian is running, that the Obsidian Local REST API plugin is enabled, and that Obsidian Web is configured with the correct API Key.",
                        ),
                        d.default.createElement(
                          "div",
                          { className: "submit" },
                          d.default.createElement(
                            p.default,
                            {
                              target: "_blank",
                              variant: "outlined",
                              href: `chrome-extension://${chrome.runtime.id}/options.html`,
                            },
                            "Go to settings",
                          ),
                          d.default.createElement(
                            p.default,
                            { variant: "contained", onClick: () => Xe() },
                            "Retry",
                          ),
                        ),
                      ),
                      "loading" === Ue &&
                      d.default.createElement(
                        "div",
                        { className: "loading" },
                        " ",
                        d.default.createElement(R.LinearProgress, null),
                      ),
                      "form" === Ue &&
                      d.default.createElement(
                        d.default.Fragment,
                        null,
                        c &&
                        d.default.createElement(
                          d.default.Fragment,
                          null,
                          (z.length > 0 || B.length > 0) &&
                          d.default.createElement(
                            "div",
                            { className: "mentions" },
                            B.map((e) =>
                              d.default.createElement(T.default, {
                                key: e.filename,
                                type: "direct",
                                templateSuggestion: Q,
                                mention: e,
                                acceptSuggestion: ot,
                              }),
                            ),
                            z
                              .filter(
                                (e) =>
                                  !B.find(
                                    (t) => t.filename === e.filename,
                                  ),
                              )
                              .map((e) =>
                                d.default.createElement(T.default, {
                                  key: e.filename,
                                  type: "mention",
                                  templateSuggestion: J,
                                  mention: e,
                                  acceptSuggestion: ot,
                                }),
                              ),
                          ),
                        ),
                        Me &&
                        d.default.createElement(
                          d.default.Fragment,
                          null,
                          (je || !Qe) &&
                          d.default.createElement(
                            R.LinearProgress,
                            null,
                          ),
                          d.default.createElement(
                            "div",
                            { className: "option" },
                            d.default.createElement(
                              "div",
                              { className: "option-value" },
                              d.default.createElement(
                                R.NativeSelect,
                                {
                                  autoFocus: !0,
                                  className: "preset-selector",
                                  value: re,
                                  fullWidth: !0,
                                  onChange: (e) => {
                                    (console.log(
                                      `Changing preset to ${e.target.value}`,
                                    ),
                                      at() &&
                                      le(
                                        "number" ==
                                          typeof e.target.value
                                          ? e.target.value
                                          : parseInt(
                                            e.target.value,
                                            10,
                                          ),
                                      ));
                                  },
                                },
                                $ &&
                                ee &&
                                d.default.createElement(
                                  "option",
                                  { key: "___suggestion", value: -2 },
                                  "[Suggested Template]",
                                ),
                                ae &&
                                ae.map((e, t) =>
                                  d.default.createElement(
                                    "option",
                                    { key: e.name, value: t },
                                    e.name,
                                  ),
                                ),
                              ),
                              d.default.createElement(
                                g.default,
                                {
                                  className: "send-to-obsidian",
                                  color: "primary",
                                  size: "large",
                                  disabled: !Oe || !Qe,
                                  onClick: () =>
                                    r(
                                      void 0,
                                      void 0,
                                      void 0,
                                      function* () {
                                        var e;
                                        const t = Object.assign(
                                          Object.assign({}, pe),
                                          {
                                          },
                                        );
                                        const blockId = Math.random().toString(36).substring(2, 8);
                                        const contentToSend = Ee + " ^" + blockId;
                                        const o = {
                                          method: ce,
                                          body: contentToSend,
                                          headers: t,
                                        };
                                        let a;
                                        if (null !== c) {
                                          try {
                                            a = yield (0,
                                              L.obsidianRequest)(ye, o);
                                          } catch (e) {
                                            return void n({
                                              severity: "error",
                                              title: "Error",
                                              message:
                                                `Could not send content to Obsidian: ${e}`,
                                              recoverable: !0,
                                            });
                                          }
                                          if (a.status < 300) {
                                            let notePath = null;
                                            if (a.data && a.data.filename) {
                                              notePath = a.data.filename;
                                            } else if (a.data && a.data.path) {
                                              notePath = a.data.path;
                                            } else {
                                              notePath = ye.replace(/^\/vault\//, '').replace(/^\/periodic\/daily\//, new Date().toISOString().split('T')[0] + '.md');
                                            }

                                            if (notePath) {
                                              notePath += '#^' + blockId;
                                            }
                                            setCreatedNotePath(notePath);
                                            n({
                                              severity: "success",
                                              title: "All done!",
                                              message:
                                                "Your content was sent to Obsidian successfully.",
                                              recoverable: !0,
                                              notePath: notePath,
                                            });
                                            setTimeout(
                                              () => it(!0),
                                              popupTimeout,
                                            );
                                          }
                                          else
                                            try {
                                              const t =
                                                null !== (e = a.data) &&
                                                  void 0 !== e
                                                  ? e
                                                  : {};
                                              n({
                                                severity: "error",
                                                title: "Error",
                                                message: `Could not send content to Obsidian: (Error Code ${t.errorCode
                                                  }) ${t.message}`,
                                                recoverable: !0,
                                              });
                                            } catch (e) {
                                              n({
                                                severity: "error",
                                                title: "Error",
                                                message: `Could not send content to Obsidian!: (Status Code ${a.status}) ${a.data}`,
                                                recoverable: !0,
                                              });
                                            }
                                        } else
                                          console.error(
                                            "Cannot send to Obsidian; no hostname set.",
                                          );
                                      },
                                    ),
                                  title: "Send to Obsidian",
                                },
                                d.default.createElement(_.default, {
                                  className: "send-to-obsidian-icon",
                                }),
                              ),
                            ),
                          ),
                          d.default.createElement(
                            v.default,
                            null,
                            d.default.createElement(
                              w.default,
                              {
                                expandIcon: d.default.createElement(
                                  y.default,
                                  null,
                                ),
                              },
                              d.default.createElement(
                                "p",
                                null,
                                "View Request Details",
                              ),
                            ),
                            d.default.createElement(
                              b.default,
                              null,
                              d.default.createElement(N.default, {
                                method: ce,
                                url: me,
                                sandbox: e,
                                headers: pe,
                                previewContext: null != Qe ? Qe : {},
                                content: ge,
                                onChangeMethod: ue,
                                onChangeUrl: fe,
                                onChangeHeaders: he,
                                onChangeContent: ve,
                                onChangeIsValid: _e,
                                onChangeRenderedContent: Se,
                                onChangeRenderedUrl: xe,
                                showCrystalizeOption: !0,
                              }),
                            ),
                          ),
                        ),
                        !Me &&
                        d.default.createElement(
                          g.default,
                          {
                            onClick: () => Pe(!0),
                            className: "show-form-cta",
                            "aria-label": "Show form",
                            title: "Show form",
                          },
                          d.default.createElement(_.default, null),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            );
          },
            q = document.createElement("div");
          q.id = I;
          const H = q.attachShadow({ mode: "open" }),
            $ = document.createElement("style");
          (($.innerHTML = ":host {all: initial}"), H.appendChild($));
          const W = document.createElement("div");
          H.appendChild(W);
          const z = document.createElement("div");
          H.appendChild(z);
          const G = document.createElement("style");
          ((G.innerHTML = k.default), H.appendChild(G));
          const B = document.createElement("iframe");
          ((B.id = "handlebars-sandbox"),
            (B.src = chrome.runtime.getURL("handlebars.html")),
            (B.hidden = !0),
            H.appendChild(B));
          const V = (0, E.default)({
            key: "obsidian-web",
            prepend: !0,
            container: z,
          });
          (document.body.prepend(q),
            c.default.render(
              d.default.createElement(
                d.default.StrictMode,
                null,
                d.default.createElement(
                  S.CacheProvider,
                  { value: V },
                  d.default.createElement(
                    "div",
                    { style: { position: "relative", zIndex: "999999999" } },
                    d.default.createElement(D, { sandbox: B }),
                  ),
                ),
              ),
              W,
            ));
        }
      },
    },
    a = {};
  function i(e) {
    var t = a[e];
    if (void 0 !== t) return t.exports;
    var n = (a[e] = { id: e, exports: {} });
    return (o[e].call(n.exports, n, n.exports, i), n.exports);
  }
  ((i.m = o),
    (e = []),
    (i.O = (t, n, o, a) => {
      if (!n) {
        var r = 1 / 0;
        for (c = 0; c < e.length; c++) {
          for (var [n, o, a] = e[c], l = !0, d = 0; d < n.length; d++)
            (!1 & a || r >= a) && Object.keys(i.O).every((e) => i.O[e](n[d]))
              ? n.splice(d--, 1)
              : ((l = !1), a < r && (r = a));
          if (l) {
            e.splice(c--, 1);
            var s = o();
            void 0 !== s && (t = s);
          }
        }
        return t;
      }
      a = a || 0;
      for (var c = e.length; c > 0 && e[c - 1][2] > a; c--) e[c] = e[c - 1];
      e[c] = [n, o, a];
    }),
    (i.n = (e) => {
      var t = e && e.__esModule ? () => e.default : () => e;
      return (i.d(t, { a: t }), t);
    }),
    (n = Object.getPrototypeOf
      ? (e) => Object.getPrototypeOf(e)
      : (e) => e.__proto__),
    (i.t = function (e, o) {
      if ((1 & o && (e = this(e)), 8 & o)) return e;
      if ("object" == typeof e && e) {
        if (4 & o && e.__esModule) return e;
        if (16 & o && "function" == typeof e.then) return e;
      }
      var a = Object.create(null);
      i.r(a);
      var r = {};
      t = t || [null, n({}), n([]), n(n)];
      for (var l = 2 & o && e; "object" == typeof l && !~t.indexOf(l); l = n(l))
        Object.getOwnPropertyNames(l).forEach((t) => (r[t] = () => e[t]));
      return ((r.default = () => e), i.d(a, r), a);
    }),
    (i.d = (e, t) => {
      for (var n in t)
        i.o(t, n) &&
          !i.o(e, n) &&
          Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
    }),
    (i.g = (function () {
      if ("object" == typeof globalThis) return globalThis;
      try {
        return this || new Function("return this")();
      } catch (e) {
        if ("object" == typeof window) return window;
      }
    })()),
    (i.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (i.r = (e) => {
      ("undefined" != typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 }));
    }),
    (i.j = 887),
    (() => {
      var e = { 887: 0 };
      i.O.j = (t) => 0 === e[t];
      var t = (t, n) => {
        var o,
          a,
          [r, l, d] = n,
          s = 0;
        if (r.some((t) => 0 !== e[t])) {
          for (o in l) i.o(l, o) && (i.m[o] = l[o]);
          if (d) var c = d(i);
        }
        for (t && t(n); s < r.length; s++)
          ((a = r[s]), i.o(e, a) && e[a] && e[a][0](), (e[a] = 0));
        return i.O(c);
      },
        n = (self.webpackChunkobsidian_web =
          self.webpackChunkobsidian_web || []);
      (n.forEach(t.bind(null, 0)), (n.push = t.bind(null, n.push.bind(n))));
    })());
  var r = i.O(void 0, [121], () => i(17466));
  r = i.O(r);
})();
