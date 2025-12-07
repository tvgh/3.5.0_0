(() => {
  "use strict";
  var e,
    t,
    a,
    n = {
      97076: function (e, t, a) {
        var n =
          (this && this.__createBinding) ||
          (Object.create
            ? function (e, t, a, n) {
              void 0 === n && (n = a);
              var l = Object.getOwnPropertyDescriptor(t, a);
              ((l &&
                !("get" in l
                  ? !t.__esModule
                  : l.writable || l.configurable)) ||
                (l = {
                  enumerable: !0,
                  get: function () {
                    return t[a];
                  },
                }),
                Object.defineProperty(e, n, l));
            }
            : function (e, t, a, n) {
              (void 0 === n && (n = a), (e[n] = t[a]));
            }),
          l =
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
          o =
            (this && this.__importStar) ||
            function (e) {
              if (e && e.__esModule) return e;
              var t = {};
              if (null != e)
                for (var a in e)
                  "default" !== a &&
                    Object.prototype.hasOwnProperty.call(e, a) &&
                    n(t, e, a);
              return (l(t, e), t);
            },
          r =
            (this && this.__importDefault) ||
            function (e) {
              return e && e.__esModule ? e : { default: e };
            };
        Object.defineProperty(t, "__esModule", { value: !0 });
        const i = o(a(96540)),
          s = a(48468),
          u = r(a(78729)),
          d = r(a(72450)),
          c = r(a(4825)),
          f = r(a(29010)),
          m = r(a(71802)),
          h = r(a(4604)),
          g = r(a(59489)),
          p = r(a(46947));
        t.default = ({ open: e, onClose: t, onExportBugReportData: a }) => {
          const [n, l] = (0, i.useState)(!0),
            [o, r] = (0, i.useState)(!0),
            [b, v] = (0, i.useState)(!0),
            E = (0, i.useMemo)(s.detect, []);
          return i.default.createElement(
            d.default,
            { open: e, onClose: t },
            i.default.createElement(
              c.default,
              { elevation: 3, className: "modal" },
              i.default.createElement(
                "div",
                { className: "modal-content" },
                i.default.createElement("h1", null, "Are you having trouble?"),
                E &&
                "chrome" !== E.name &&
                i.default.createElement(p.default, null),
                i.default.createElement(
                  h.default,
                  { paragraph: !0 },
                  "If you think you've found a bug or are looking for help with something else, you can find ongoing discussions on",
                  " ",
                  i.default.createElement(
                    "a",
                    {
                      target: "_blank",
                      href: "https://github.com/coddingtonbear/obsidian-web/discussions",
                    },
                    "our support forum",
                  ),
                  " ",
                  "— maybe somebody else has already found the answer you're looking for. If you think you've found something new that you'd like to report, feel free to create a new",
                  " ",
                  i.default.createElement(
                    "a",
                    {
                      target: "_blank",
                      href: "https://github.com/coddingtonbear/obsidian-web/discussions/new?category=bug-report",
                    },
                    "Bug Report",
                  ),
                  ". You might be able to speed things along, too, if you provide the an export generated using the below form.",
                ),
                i.default.createElement(
                  h.default,
                  { paragraph: !0 },
                  "You may be asked to provide a bug report export as part of a bug report submission, and you can generate that by using the below form. This file will include basic information about the environment in which you are running this extension and optionally may include logs or information about the template presets you have configured.",
                ),
              ),
              i.default.createElement(
                f.default,
                null,
                i.default.createElement(m.default, {
                  control: i.default.createElement(g.default, {
                    onChange: (e) => {
                      l(e.target.checked);
                    },
                    checked: n,
                  }),
                  label: i.default.createElement(
                    i.default.Fragment,
                    null,
                    i.default.createElement(
                      "b",
                      null,
                      "Include log entries from the previous fifteen minutes?",
                    ),
                    " ",
                    "This information is needed when troubleshooting problems that are occurring in background scripts. If you select this option, the exported file may reveal private information like what websites you have recently visited in any tab.",
                  ),
                }),
              ),
              i.default.createElement(
                f.default,
                null,
                i.default.createElement(m.default, {
                  control: i.default.createElement(g.default, {
                    onChange: (e) => {
                      r(e.target.checked);
                    },
                    checked: o,
                  }),
                  label: i.default.createElement(
                    i.default.Fragment,
                    null,
                    i.default.createElement(
                      "b",
                      null,
                      "Include a snapshot of your plugin configuration?",
                    ),
                    " This information is needed when troubleshooting configuration or template-related problems. If you select this option, the exported file may reveal detailed information about the template presets you have created, the address of the host you have configured this extension to communicate with, the permissions you've granted to the plugin, and the options you have enabled within the plugin.",
                  ),
                }),
              ),
              i.default.createElement(
                f.default,
                null,
                i.default.createElement(m.default, {
                  control: i.default.createElement(g.default, {
                    onChange: (e) => {
                      v(e.target.checked);
                    },
                    checked: b,
                  }),
                  label: i.default.createElement(
                    i.default.Fragment,
                    null,
                    i.default.createElement(
                      "b",
                      null,
                      "Include version information from Obsidian Local REST API?",
                    ),
                    " ",
                    "This information is useful when troubleshooting bugs that might be rooted in Obsidian Local REST API (the Obsidian plugin Obsidian Web uses for interacting with your notes). If you select this option the exported file may reveal information about the version of Obsidian you have installed and the version of Obsidian Local REST API you have installed within it.",
                  ),
                }),
              ),
              i.default.createElement(
                "div",
                { className: "submit" },
                i.default.createElement(
                  u.default,
                  { variant: "outlined", onClick: t },
                  "Cancel",
                ),
                i.default.createElement(
                  u.default,
                  { variant: "contained", onClick: () => a(n, o, b) },
                  "Export",
                ),
              ),
            ),
          );
        };
      },
      74770: function (e, t, a) {
        var n =
          (this && this.__createBinding) ||
          (Object.create
            ? function (e, t, a, n) {
              void 0 === n && (n = a);
              var l = Object.getOwnPropertyDescriptor(t, a);
              ((l &&
                !("get" in l
                  ? !t.__esModule
                  : l.writable || l.configurable)) ||
                (l = {
                  enumerable: !0,
                  get: function () {
                    return t[a];
                  },
                }),
                Object.defineProperty(e, n, l));
            }
            : function (e, t, a, n) {
              (void 0 === n && (n = a), (e[n] = t[a]));
            }),
          l =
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
          o =
            (this && this.__importStar) ||
            function (e) {
              if (e && e.__esModule) return e;
              var t = {};
              if (null != e)
                for (var a in e)
                  "default" !== a &&
                    Object.prototype.hasOwnProperty.call(e, a) &&
                    n(t, e, a);
              return (l(t, e), t);
            },
          r =
            (this && this.__importDefault) ||
            function (e) {
              return e && e.__esModule ? e : { default: e };
            };
        Object.defineProperty(t, "__esModule", { value: !0 });
        const i = o(a(96540)),
          s = r(a(72450)),
          u = r(a(4825)),
          d = r(a(4604)),
          c = a(95304);
        t.default = ({ open: e, onClose: t }) =>
          i.createElement(
            s.default,
            { open: e, onClose: t },
            i.createElement(
              u.default,
              { elevation: 3, className: "modal small" },
              i.createElement(
                "div",
                { className: "modal-content" },
                i.createElement(
                  "h1",
                  null,
                  "Help Shape the Future of Obsidian Web!",
                ),
                i.createElement(
                  d.default,
                  { paragraph: !0 },
                  "Do you want to have a say in what features are added to Obsidian Web in the future? This is your chance to influence the future! I'd love to chat about how you use Obsidian Web, what challenges you face with it, and what enhancements could make your experience even better.",
                ),
                i.createElement(
                  d.default,
                  { paragraph: !0 },
                  "I'm sure all of us use at least one product that has a feature that -- although it ",
                  i.createElement("em", null, "technically"),
                  " works -- it's either completely useless for solving your problem, or it's so difficult to use that it might as well have not been written. I want to avoid that on Obsidian Web as much as I can, but to do that I need to have conversations with as many people as possible...including you, if you'll let me.",
                ),
                i.createElement(
                  d.default,
                  { paragraph: !0 },
                  "Just to be clear: I'm not trying to sell you anything! I don't even have something to sell you if I wanted to! I just want to hear your thoughts!",
                ),
                i.createElement(
                  "div",
                  { className: "submit" },
                  i.createElement(
                    c.Button,
                    {
                      variant: "contained",
                      onClick: () => {
                        (window.open(
                          "https://calendar.app.google/vh4ZJFkmWWzL1kbt9",
                          "_blank",
                        ),
                          t());
                      },
                    },
                    "Schedule a 15-minute One-on-one Conversation",
                  ),
                ),
              ),
            ),
          );
      },
      83671: function (e, t, a) {
        var n =
          (this && this.__createBinding) ||
          (Object.create
            ? function (e, t, a, n) {
              void 0 === n && (n = a);
              var l = Object.getOwnPropertyDescriptor(t, a);
              ((l &&
                !("get" in l
                  ? !t.__esModule
                  : l.writable || l.configurable)) ||
                (l = {
                  enumerable: !0,
                  get: function () {
                    return t[a];
                  },
                }),
                Object.defineProperty(e, n, l));
            }
            : function (e, t, a, n) {
              (void 0 === n && (n = a), (e[n] = t[a]));
            }),
          l =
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
          o =
            (this && this.__importStar) ||
            function (e) {
              if (e && e.__esModule) return e;
              var t = {};
              if (null != e)
                for (var a in e)
                  "default" !== a &&
                    Object.prototype.hasOwnProperty.call(e, a) &&
                    n(t, e, a);
              return (l(t, e), t);
            },
          r =
            (this && this.__importDefault) ||
            function (e) {
              return e && e.__esModule ? e : { default: e };
            };
        Object.defineProperty(t, "__esModule", { value: !0 });
        const i = o(a(96540)),
          s = r(a(97784)),
          u = r(a(72450)),
          d = r(a(4825)),
          c = r(a(29982)),
          f = r(a(78729)),
          m = a(96921),
          h = a(95304),
          g = r(a(86251));
        t.default = ({
          open: e,
          sandbox: t,
          isAdhocSelectedTemplate: a = !0,
          name: n,
          method: l = "post",
          urlTemplate: o,
          headers: r,
          contentTemplate: p,
          onSave: b,
          onClose: v,
        }) => {
          const [E, y] = i.useState(null != n ? n : ""),
            [w, S] = i.useState(null != p ? p : ""),
            [k, O] = i.useState(null != o ? o : ""),
            [_, C] = i.useState(null != r ? r : {}),
            [P, T] = i.useState(l),
            [N, I] = i.useState(!1);
          return i.createElement(
            u.default,
            { open: e, onClose: v },
            i.createElement(
              d.default,
              { elevation: 3, className: "modal" },
              a &&
              i.createElement(
                "div",
                { className: "option" },
                i.createElement(
                  "div",
                  { className: "option-value" },
                  i.createElement(c.default, {
                    label: "Template Name",
                    fullWidth: !0,
                    value: E,
                    onChange: (e) => y(e.target.value),
                  }),
                ),
              ),
              i.createElement(
                h.Alert,
                { severity: "info" },
                i.createElement(
                  i.Fragment,
                  null,
                  a
                    ? i.createElement(
                      i.Fragment,
                      null,
                      "You can use",
                      " ",
                      i.createElement(
                        "a",
                        {
                          href: "https://handlebarsjs.com/guide/",
                          target: "_blank",
                        },
                        "Handlebars",
                      ),
                      " ",
                      "templating in your API URL and Content fields below.",
                    )
                    : i.createElement(
                      i.Fragment,
                      null,
                      "You can use",
                      " ",
                      i.createElement(
                        "a",
                        {
                          href: "https://handlebarsjs.com/guide/",
                          target: "_blank",
                        },
                        "Handlebars",
                      ),
                      " ",
                      "templating in your Content field below.",
                    ),
                  " ",
                  "See",
                  " ",
                  i.createElement(
                    g.default,
                    { target: "Understanding Templates" },
                    "Obsidian Web's template documentation",
                  ),
                  " ",
                  "to get an understanding of how to write your template and what context variables and helpers are available.",
                ),
                a &&
                i.createElement(
                  i.Fragment,
                  null,
                  i.createElement("br", null),
                  i.createElement("br", null),
                  "If you're not sure about what to enter for API URL below, see",
                  " ",
                  i.createElement(
                    "a",
                    {
                      href: "https://coddingtonbear.github.io/obsidian-local-rest-api/",
                      target: "_blank",
                    },
                    "Obsidian Local REST API's live documentation",
                  ),
                  " ",
                  "for insight into what URLs are provided for selecting the document you would like to modify.",
                ),
              ),
              i.createElement(s.default, {
                allowUrlConfiguration: a,
                method: P,
                sandbox: t,
                previewContext: m.DefaultPreviewContext,
                url: k,
                headers: _,
                content: w,
                onChangeMethod: T,
                onChangeUrl: O,
                onChangeHeaders: C,
                onChangeContent: S,
                onChangeIsValid: (e) => I(!e),
              }),
              i.createElement(
                "div",
                { className: "submit" },
                i.createElement(
                  f.default,
                  { variant: "outlined", onClick: v },
                  "Cancel",
                ),
                i.createElement(
                  f.default,
                  {
                    variant: "contained",
                    onClick: () => {
                      b({
                        name: E || void 0,
                        urlTemplate: k,
                        contentTemplate: w,
                        headers: _,
                        method: P,
                      });
                    },
                    disabled: N,
                  },
                  "Save Changes",
                ),
              ),
            ),
          );
        };
      },
      46947: function (e, t, a) {
        var n =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
        Object.defineProperty(t, "__esModule", { value: !0 });
        const l = n(a(96540)),
          o = n(a(25561));
        t.default = ({ }) =>
          l.default.createElement(
            "div",
            { className: "option-value" },
            l.default.createElement(
              o.default,
              { severity: "warning" },
              l.default.createElement(
                "strong",
                null,
                "You are running Obsidian Web in an unsupported environment!",
              ),
              " ",
              "Obsidian Web is tested only on recent versions of Chrome, and no guarantees are made by the maintainers of this project that it might work on any other browser — even other Chrome derivatives. Some features may not work correctly as a result, but you can feel free to",
              " ",
              l.default.createElement(
                "a",
                {
                  href: "https://github.com/coddingtonbear/obsidian-web/discussions/new?category=exotic-browser-support",
                  target: "_blank",
                },
                "start a new discussion",
              ),
              " ",
              "if you run into difficulty — members of the community may be able to help!",
            ),
          );
      },
      86251: function (e, t, a) {
        var n =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
        Object.defineProperty(t, "__esModule", { value: !0 });
        const l = n(a(96540)),
          o = {
            "Page Notes":
              "https://github.com/coddingtonbear/obsidian-web/wiki/Page-Notes",
            "Automatic Match Display":
              "https://github.com/coddingtonbear/obsidian-web/wiki/Automatic-Match-Display",
            "Hover Messages":
              "https://github.com/coddingtonbear/obsidian-web/wiki/Hover-Messages",
            "Understanding Templates":
              "https://github.com/coddingtonbear/obsidian-web/wiki/Understanding-Templates",
            "Extension Badge Messages":
              "https://github.com/coddingtonbear/obsidian-web/wiki/Extension-Badge-Messages",
          };
        t.default = ({ target: e, children: t }) =>
          l.default.createElement("a", { href: o[e], target: "_blank" }, t);
      },
      49102: function (e, t, a) {
        var n =
          (this && this.__createBinding) ||
          (Object.create
            ? function (e, t, a, n) {
              void 0 === n && (n = a);
              var l = Object.getOwnPropertyDescriptor(t, a);
              ((l &&
                !("get" in l
                  ? !t.__esModule
                  : l.writable || l.configurable)) ||
                (l = {
                  enumerable: !0,
                  get: function () {
                    return t[a];
                  },
                }),
                Object.defineProperty(e, n, l));
            }
            : function (e, t, a, n) {
              (void 0 === n && (n = a), (e[n] = t[a]));
            }),
          l =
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
          o =
            (this && this.__importStar) ||
            function (e) {
              if (e && e.__esModule) return e;
              var t = {};
              if (null != e)
                for (var a in e)
                  "default" !== a &&
                    Object.prototype.hasOwnProperty.call(e, a) &&
                    n(t, e, a);
              return (l(t, e), t);
            },
          r =
            (this && this.__awaiter) ||
            function (e, t, a, n) {
              return new (a || (a = Promise))(function (l, o) {
                function r(e) {
                  try {
                    s(n.next(e));
                  } catch (e) {
                    o(e);
                  }
                }
                function i(e) {
                  try {
                    s(n.throw(e));
                  } catch (e) {
                    o(e);
                  }
                }
                function s(e) {
                  var t;
                  e.done
                    ? l(e.value)
                    : ((t = e.value),
                      t instanceof a
                        ? t
                        : new a(function (e) {
                          e(t);
                        })).then(r, i);
                }
                s((n = n.apply(e, t || [])).next());
              });
            },
          i =
            (this && this.__importDefault) ||
            function (e) {
              return e && e.__esModule ? e : { default: e };
            };
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.OnboardingSteps = void 0));
        const s = o(a(96540)),
          u = i(a(40961)),
          d = i(a(83362)),
          c = a(48468),
          f = o(a(52950)),
          m = i(a(20363)),
          h = i(a(78729)),
          g = i(a(29982)),
          p = i(a(4604)),
          b = i(a(25561)),
          v = i(a(93307)),
          E = i(a(77923)),
          y = i(a(16191)),
          w = i(a(88046)),
          S = i(a(42381)),
          k = i(a(22333)),
          O = i(a(4825)),
          _ = i(a(54468)),
          C = i(a(72450)),
          P = i(a(59489)),
          T = i(a(71802)),
          N = i(a(29010)),
          I = i(a(86891)),
          M = i(a(55118)),
          j = i(a(90925)),
          x = i(a(86888)),
          R = i(a(72858)),
          A = i(a(21447)),
          L = i(a(70177)),
          D = i(a(46497)),
          U = i(a(33091)),
          B = i(a(67034)),
          F = i(a(28597)),
          W = i(a(10170)),
          H = i(a(29726)),
          z = i(a(10466)),
          q = i(a(399)),
          Y = i(a(41153)),
          V = i(a(63794)),
          J = a(96921),
          K = a(29266),
          $ = i(a(56849)),
          G = a(36465),
          Z = i(a(83671)),
          Q = i(a(97076)),
          X = i(a(46947)),
          ee = a(95304),
          te = i(a(86251)),
          ae = a(16554),
          ne = i(a(74770));
        t.OnboardingSteps = [
          {
            disableBeacon: !0,
            target: "#api-key-settings-panel",
            content: s.default.createElement(
              s.default.Fragment,
              null,
              s.default.createElement(
                p.default,
                { paragraph: !0 },
                s.default.createElement(
                  "b",
                  null,
                  "Thanks for trying Obsidian Web!",
                ),
              ),
              s.default.createElement(
                p.default,
                { paragraph: !0 },
                "To get started, you will need to give Obsidian Web some information from",
                " ",
                s.default.createElement(
                  "a",
                  {
                    target: "_blank",
                    href: "https://obsidian.md/plugins?id=obsidian-local-rest-api",
                  },
                  "Obsidian Local REST API",
                ),
                "'s settings so it can connect to your notes.",
              ),
            ),
          },
          {
            disableBeacon: !0,
            target: "#templates-section",
            content: s.default.createElement(
              p.default,
              { paragraph: !0 },
              'After that, you can set up as many "Templates" as you would like. These templates are used for transforming the content shown on the page you are currently visiting into the content you would like to add to your notes.',
            ),
          },
          {
            disableBeacon: !0,
            target: "#protip-section",
            content: s.default.createElement(
              p.default,
              { paragraph: !0 },
              "If you're curious about other ideas around how Obsidian Web can be used to improve your workflow, you might want to check out the wiki and discussions linked at the bottom of the page.",
            ),
          },
          {
            disableBeacon: !0,
            onboardingVersion: "3.2",
            skipDuringInitialOnboarding: !0,
            target: "#automatically-display-matches-section",
            content: s.default.createElement(
              p.default,
              { paragraph: !0 },
              s.default.createElement("b", null, "New in 3.2: "),
              "You can now have a message shown when the URL you are currently visiting has associated notes.",
            ),
          },
          {
            disableBeacon: !0,
            onboardingVersion: "3.2",
            skipDuringInitialOnboarding: !0,
            target: "#hover-messages-toggle",
            content: s.default.createElement(
              p.default,
              { paragraph: !0 },
              s.default.createElement("b", null, "New in 3.2: "),
              "You can now see when links you are hovering your mouse over have associated notes, too.",
            ),
          },
          {
            disableBeacon: !0,
            onboardingVersion: "3.2",
            target: "#bug-report-button",
            content: s.default.createElement(
              s.default.Fragment,
              null,
              s.default.createElement(
                p.default,
                { paragraph: !0 },
                "Have you found something that isn't working? Click on this button to see how you can report a bug.",
              ),
              s.default.createElement(
                p.default,
                { paragraph: !0 },
                "Please keep in mind that the people working on this project are doing so as volunteers, and that those volunteers could just as easily be having a beer on a beach somewhere instead of making free tools like this. Being thorough in your report and polite goes a long way!",
              ),
            ),
          },
        ];
        const le = "https://127.0.0.1:27124/";
        (u.default.render(
          s.default.createElement(
            s.default.StrictMode,
            null,
            s.default.createElement(
              ({ sandbox: e }) => {
                const [a, n] = (0, s.useState)(!1),
                  [l, o] = (0, s.useState)(),
                  [i, u] = (0, s.useState)(),
                  [oe, re] = (0, s.useState)(),
                  [ie, se] = (0, s.useState)(),
                  [ue, de] = (0, s.useState)(!1),
                  [ce, fe] = (0, s.useState)(!1),
                  [me, he] = (0, s.useState)(),
                  [ge, pe] = (0, s.useState)(() => () => null),
                  [be, ve] = (0, s.useState)(""),
                  [Ee, ye] = (0, s.useState)(le),
                  [we, Se] = (0, s.useState)(le),
                  [ke, Oe] = (0, s.useState)(new URL(le)),
                  [_e, Ce] = (0, s.useState)(null),
                  [Pe, Te] = (0, s.useState)(""),
                  [Ne, Ie] = (0, s.useState)(!1),
                  [Me, je] = (0, s.useState)(),
                  [xe, Re] = (0, s.useState)(!1),
                  [Ae, Le] = (0, s.useState)(!1),
                  [De, Ue] = (0, s.useState)(!1),
                  [Be, Fe] = (0, s.useState)(!1),
                  [We, He] = (0, s.useState)(J.DefaultSearchMatchTemplate),
                  [ze, qe] = (0, s.useState)(!1),
                  [Ye, Ve] = (0, s.useState)(J.DefaultSearchMatchTemplate),
                  [Je, Ke] = (0, s.useState)("never"),
                  [$e, Ge] = (0, s.useState)(),
                  [Ze, Qe] = (0, s.useState)([]),
                  [Xe, et] = (0, s.useState)(!1),
                  [tt, at] = (0, s.useState)(!1),
                  [nt, lt] = (0, s.useState)(""), [autoSubmit, setAutoSubmit] = (0, s.useState)(!0),
                  [ot, rt] = (0, s.useState)([]),
                  it = (0, s.useMemo)(c.detect, []);
                ((0, s.useEffect)(() => {
                  (a &&
                    (chrome.storage.local.set({ url: we, apiKey: Pe }), gt()),
                    (function () {
                      r(this, void 0, void 0, function* () {
                        if ((Ie(!1), "" === Pe))
                          je(
                            "A valid API key from Obsidian Local REST API is required.",
                          );
                        else {
                          let e;
                          try {
                            e = yield (0, ae.obsidianRequestVerify)(we, Pe, {
                              method: "get",
                            });
                          } catch (e) {
                            return void je(
                              `Unable to connect to Obsidian: ${e.message}. This error occurs when Obsidian Web does not have permission to access this hostname, or when Obsidian Local REST API is running in secure-only mode and your browser does not trust its certificate.  Make sure you have granted permission for this host, and either enable insecure mode from Obsidian Local REST API's settings panel, or see the settings panel for instructions regarding where to acquire the certificate you need to configure your browser to trust.`,
                            );
                          }
                          const t = e.data;
                          if (200 !== e.status)
                            return void je(
                              `Unable to connect to Obsidian: (Status Code ${e.status}) ${JSON.stringify(t)}.`,
                            );
                          if (
                            (u(t.versions.obsidian),
                              re(t.versions.self),
                              !t.authenticated)
                          )
                            return void je("Your API key was not accepted.");
                          (je(void 0), Ie(!0));
                        }
                        a && gt();
                      });
                    })());
                }, [Pe, we, _e]),
                  (0, s.useEffect)(() => {
                    a &&
                      (function () {
                        r(this, void 0, void 0, function* () {
                          const e = {
                            version: J.SyncSettingsVersion,
                            presets: Ze,
                            searchMatch: {
                              enabled: xe,
                              backgroundEnabled: Ae,
                              autoOpen: Je,
                              hoverEnabled: De,
                              mentions: { suggestionEnabled: Be, template: We },
                              direct: { suggestionEnabled: ze, template: Ye },
                            },
                            onboardedToVersion: nt, autoSubmit: autoSubmit,
                          };
                          (yield chrome.storage.sync.set(e), gt());
                        });
                      })();
                  }, [Ze, xe, Ae, ze, Ye, Be, We, De, Je, nt, autoSubmit]),
                  (0, s.useEffect)(() => {
                    !(function () {
                      r(this, void 0, void 0, function* () {
                        const e = yield (0, K.getSyncSettings)(
                          chrome.storage.sync,
                        ),
                          t = yield (0, K.getLocalSettings)(
                            chrome.storage.local,
                          );
                        (Se(t.url),
                          ye(t.url),
                          Te(t.apiKey),
                          Qe(e.presets),
                          Re(e.searchMatch.enabled),
                          Le(e.searchMatch.backgroundEnabled),
                          Ke(e.searchMatch.autoOpen),
                          qe(e.searchMatch.direct.suggestionEnabled),
                          Ve(e.searchMatch.direct.template),
                          Fe(e.searchMatch.mentions.suggestionEnabled),
                          He(e.searchMatch.mentions.template),
                          Ue(e.searchMatch.hoverEnabled),
                          lt(e.onboardedToVersion), setAutoSubmit(e.autoSubmit !== undefined ? e.autoSubmit : !0),
                          n(!0),
                          chrome.permissions.contains(
                            {
                              permissions: ["scripting"],
                              origins: ["http://*/*", "https://*/*"],
                            },
                            (e) => {
                              e || Ke("never");
                            },
                          ),
                          chrome.permissions.contains(
                            { permissions: ["tabs"] },
                            (e) => {
                              e || (Le(!1), Ke("never"));
                            },
                          ));
                      });
                    })();
                  }, []),
                  (0, s.useEffect)(() => {
                    !(function () {
                      r(this, void 0, void 0, function* () {
                        const e = yield (0, K.checkKeyboardShortcut)();
                        ve(e);
                      });
                    })();
                  }, []),
                  (0, s.useEffect)(() => {
                    ((0, K.checkHasHostPermission)(we).then((e) => {
                      Ce(e);
                    }),
                      Oe(new URL(we)));
                  }, [we]),
                  (0, s.useEffect)(() => {
                    !(function () {
                      r(this, void 0, void 0, function* () {
                        const e = yield fetch(
                          "https://api.github.com/repos/coddingtonbear/obsidian-local-rest-api/releases/latest",
                          { method: "GET", mode: "no-cors" },
                        );
                        if (200 === e.status) {
                          const t = yield e.json();
                          se(t.tag_name);
                        } else se(void 0);
                      });
                    })();
                  }, []),
                  (0, s.useEffect)(() => {
                    !xe && a && (ft(!1), mt(!1), qe(!1), Fe(!1));
                  }, [xe]),
                  (0, s.useEffect)(() => {
                    !Ae && a && ht("never");
                  }, [Ae]),
                  (0, s.useEffect)(() => {
                    a &&
                      rt(
                        t.OnboardingSteps.filter((e) => {
                          var t, a;
                          const n =
                            !nt ||
                            (0, d.default)(
                              null !== (t = e.onboardingVersion) &&
                                void 0 !== t
                                ? t
                                : "0.0",
                              nt,
                            ) > 0,
                            l =
                              null !== (a = e.skipDuringInitialOnboarding) &&
                              void 0 !== a &&
                              a &&
                              "" === nt;
                          return n && !l;
                        }),
                      );
                  }, [a, nt]));
                const st = (e, t) =>
                  r(void 0, void 0, void 0, function* () {
                    var a;
                    ct(
                      null !== (a = null != t ? t : e) && void 0 !== a
                        ? a
                        : null,
                      void 0 !== t,
                    );
                  }),
                  ut = (e, t, a) => {
                    (fe(t),
                      he(e),
                      pe(() => (e) => {
                        (a(e), dt());
                      }),
                      de(!0));
                  },
                  dt = () => {
                    (he(void 0), de(!1));
                  },
                  ct = (e, t) => {
                    if (null !== e) {
                      const a = Ze[e],
                        n = {
                          name: t ? `Copy of ${a.name}` : a.name,
                          urlTemplate: a.urlTemplate,
                          contentTemplate: a.contentTemplate,
                          headers: a.headers,
                          method: a.method,
                        };
                      ut(n, !0, (t) => {
                        var a, n;
                        const l = Ze.slice();
                        ((l[e] = Object.assign(Object.assign({}, t), {
                          name:
                            null !== (a = t.name) && void 0 !== a
                              ? a
                              : "Untitled",
                          urlTemplate:
                            null !== (n = t.urlTemplate) && void 0 !== n
                              ? n
                              : "/",
                        })),
                          Qe(l),
                          dt());
                      });
                    } else {
                      const e = {
                        name: "Untitled Preset",
                        urlTemplate: J.DefaultUrlTemplate,
                        contentTemplate: J.DefaultContentTemplate,
                        headers: J.DefaultHeaders,
                        method: J.DefaultMethod,
                      };
                      ut(e, !0, (e) => {
                        var t, a;
                        (Qe([
                          ...Ze,
                          Object.assign(Object.assign({}, e), {
                            name:
                              null !== (t = e.name) && void 0 !== t
                                ? t
                                : "Untitled",
                            urlTemplate:
                              null !== (a = e.urlTemplate) && void 0 !== a
                                ? a
                                : "/",
                          }),
                        ]),
                          dt());
                      });
                    }
                  },
                  ft = (e) => {
                    e
                      ? chrome.permissions.request(
                        { permissions: ["tabs"] },
                        (t) => {
                          t && Le(e);
                        },
                      )
                      : chrome.permissions.remove(
                        { permissions: ["tabs"] },
                        () => {
                          Le(e);
                        },
                      );
                  },
                  mt = (e) => {
                    e
                      ? chrome.permissions.request(
                        { origins: ["http://*/*", "https://*/*"] },
                        (e) => {
                          e && Ue(!0);
                        },
                      )
                      : "never" === Je
                        ? chrome.permissions.remove(
                          { origins: ["http://*/*", "https://*/*"] },
                          () => {
                            Ue(!1);
                          },
                        )
                        : Ue(!1);
                  },
                  ht = (e) => {
                    "never" === e
                      ? De
                        ? Ke("never")
                        : chrome.permissions.remove(
                          { origins: ["http://*/*", "https://*/*"] },
                          () => {
                            Ke("never");
                          },
                        )
                      : chrome.permissions.request(
                        { origins: ["http://*/*", "https://*/*"] },
                        (t) => {
                          t && Ke(e);
                        },
                      );
                  },
                  gt = () => {
                    o({
                      severity: "success",
                      title: "Success",
                      message: "Options saved",
                    });
                  };
                return s.default.createElement(
                  m.default,
                  { theme: G.PurpleTheme },
                  ot.length > 0 &&
                  s.default.createElement(f.default, {
                    steps: ot,
                    continuous: !0,
                    showProgress: !0,
                    showSkipButton: !0,
                    scrollToFirstStep: !0,
                    callback: (e) => {
                      -1 !==
                        [f.STATUS.FINISHED, f.STATUS.SKIPPED].indexOf(
                          e.status,
                        ) && lt(J.CurrentMaxOnboardingVersion);
                    },
                  }),
                  s.default.createElement(
                    O.default,
                    { className: "options-container" },
                    s.default.createElement(
                      "div",
                      { className: "options-header" },
                      s.default.createElement(
                        "div",
                        { className: "left" },
                        s.default.createElement("img", { src: "./icon48.png" }),
                      ),
                      s.default.createElement(
                        "h1",
                        null,
                        "Obsidian Web Settings",
                      ),
                      s.default.createElement(
                        "div",
                        { className: "right" },
                        s.default.createElement(
                          "div",
                          null,
                          s.default.createElement(
                            _.default,
                            {
                              title: "Import Settings as JSON",
                              "aria-label": "import settings as JSON",
                              onClick: () =>
                                r(void 0, void 0, void 0, function* () {
                                  const e =
                                    window.document.createElement("input");
                                  ((e.type = "file"),
                                    (e.onchange = (e) => {
                                      if (!e || !e.target) return;
                                      const t = e.target.files;
                                      if (!t) return;
                                      const a = t[0],
                                        n = new FileReader();
                                      (n.readAsText(a, "UTF-8"),
                                        (n.onload = (e) =>
                                          r(
                                            void 0,
                                            void 0,
                                            void 0,
                                            function* () {
                                              if (!e.target) return;
                                              const t = e.target.result,
                                                a = JSON.parse(t);
                                              !a ||
                                                !a.sync ||
                                                (0, d.default)(
                                                  a.sync.version,
                                                  J.SyncSettingsVersion,
                                                ) > 0 ||
                                                !a.local ||
                                                (0, d.default)(
                                                  a.local.version,
                                                  J.LocalSettingsVersion,
                                                ) > 0
                                                ? (alert(
                                                  "Could not parse configuration file!  See console for details.",
                                                ),
                                                  console.error(
                                                    "Could not parse configuration file!",
                                                    a,
                                                  ))
                                                : (yield chrome.storage.sync.clear(),
                                                  yield chrome.storage.sync.set(
                                                    a.sync,
                                                  ),
                                                  yield chrome.storage.local.clear(),
                                                  yield chrome.storage.local.set(
                                                    a.local,
                                                  ),
                                                  alert(
                                                    "Settings imported successfully!",
                                                  ),
                                                  window.location.reload());
                                            },
                                          )));
                                    }),
                                    e.click());
                                }),
                            },
                            s.default.createElement(z.default, {
                              fontSize: "small",
                            }),
                          ),
                          s.default.createElement(
                            _.default,
                            {
                              title: "Export Settings as JSON",
                              "aria-label": "export settings as JSON",
                              onClick: () =>
                                r(void 0, void 0, void 0, function* () {
                                  const e = yield (0, K.getSyncSettings)(
                                    chrome.storage.sync,
                                  ),
                                    t = yield (0, K.getLocalSettings)(
                                      chrome.storage.local,
                                    ),
                                    a = new Blob(
                                      [
                                        JSON.stringify(
                                          { sync: e, local: t },
                                          null,
                                          2,
                                        ),
                                      ],
                                      { type: "application/json" },
                                    ),
                                    n = window.document.createElement("a");
                                  ((n.href = window.URL.createObjectURL(a)),
                                    (n.download =
                                      "obsidian-local-rest-api.settings.json"),
                                    document.body.appendChild(n),
                                    n.click(),
                                    document.body.removeChild(n));
                                }),
                            },
                            s.default.createElement(q.default, {
                              fontSize: "small",
                            }),
                          ),
                          s.default.createElement(
                            _.default,
                            {
                              title: "Schedule a one-on-one",
                              id: "schedule-discovery-call",
                              "aria-label": "schedule a one-on-one",
                              onClick: () => et(!0),
                            },
                            s.default.createElement(V.default, {
                              fontSize: "small",
                            }),
                          ),
                          s.default.createElement(
                            _.default,
                            {
                              id: "bug-report-button",
                              title: "Are you having trouble? Report a bug.",
                              "aria-label": "report a bug",
                              color: "error",
                              onClick: () => at(!0),
                            },
                            s.default.createElement(Y.default, {
                              fontSize: "small",
                            }),
                          ),
                        ),
                      ),
                    ),
                    it &&
                    "chrome" !== it.name &&
                    s.default.createElement(X.default, null),
                    s.default.createElement(
                      "div",
                      { className: "option-panel" },
                      s.default.createElement(
                        "div",
                        { id: "api-key-settings-panel" },
                        s.default.createElement(
                          p.default,
                          { paragraph: !0 },
                          "Obsidian Web integrates with Obsidian via the interface provided by the",
                          " ",
                          s.default.createElement(
                            "a",
                            {
                              href: "https://github.com/coddingtonbear/obsidian-local-rest-api",
                              target: "_blank",
                            },
                            "Local REST API",
                          ),
                          " ",
                          "plugin. Before beginning to use this, you will want to install and enable that plugin from within Obsidian.",
                        ),
                        s.default.createElement(
                          "div",
                          { className: "option" },
                          s.default.createElement(
                            "div",
                            { className: "option-value host" },
                            s.default.createElement(g.default, {
                              label: "API URL",
                              className: "auth-field",
                              onBlur: () => {
                                (Se(Ee),
                                  (0, K.checkHasHostPermission)(Ee).then(
                                    (e) => {
                                      (Ce(e), e || Ge(Ee));
                                    },
                                  ));
                              },
                              onChange: (e) => ye(e.target.value),
                              value: Ee,
                              helperText:
                                "API URL on which Obsidian Local REST API is running (usually 'https://127.0.0.1:27124/').",
                            }),
                            s.default.createElement(
                              "div",
                              { className: "validation-icon" },
                              !_e &&
                              s.default.createElement(A.default, {
                                className: "action-icon",
                                color: "error",
                                fontSize: "large",
                                titleAccess:
                                  "Missing permissions.  Click to grant.",
                                onClick: () => Ge(we),
                              }),
                            ),
                          ),
                        ),
                        s.default.createElement(
                          "div",
                          { className: "option" },
                          s.default.createElement(
                            "div",
                            { className: "option-value api-key" },
                            s.default.createElement(g.default, {
                              label: "API Key",
                              className: "auth-field",
                              value: Pe,
                              helperText:
                                "You can find your API key in the 'Local REST API' section of your settings in Obsidian.",
                              onChange: (e) => Te(e.target.value),
                            }),
                            s.default.createElement(
                              "div",
                              { className: "validation-icon" },
                              Ne &&
                              s.default.createElement(
                                s.default.Fragment,
                                null,
                                "http:" === ke.protocol &&
                                s.default.createElement(
                                  s.default.Fragment,
                                  null,
                                  "127.0.0.1" === ke.hostname ||
                                    "localhost" === ke.hostname
                                    ? s.default.createElement(x.default, {
                                      color: "info",
                                      fontSize: "large",
                                      titleAccess:
                                        "Connected to a local Obsidian instance via HTTP.",
                                    })
                                    : s.default.createElement(R.default, {
                                      color: "warning",
                                      fontSize: "large",
                                      titleAccess:
                                        "Connected to a remote Obsidian instance via HTTP. This is unsafe and it is strongly recommended that you attempt to configure HTTPS!",
                                    }),
                                ),
                                "https:" === ke.protocol &&
                                s.default.createElement(j.default, {
                                  color: "success",
                                  fontSize: "large",
                                  titleAccess:
                                    "Connected to Obsidian via HTTPS.",
                                }),
                              ),
                              a &&
                              Me &&
                              s.default.createElement(A.default, {
                                color: "error",
                                fontSize: "large",
                                className: "action-icon",
                                onClick: () => {
                                  const e = Pe;
                                  (Te(""),
                                    setTimeout(() => {
                                      Te(e);
                                    }, 1));
                                },
                                titleAccess:
                                  "Could not connect to the API. Click to retry.",
                              }),
                            ),
                          ),
                          a &&
                          Me &&
                          s.default.createElement(
                            "div",
                            { className: "option-value" },
                            s.default.createElement(
                              b.default,
                              { severity: "error" },
                              Me,
                            ),
                          ),
                          a &&
                          !_e &&
                          s.default.createElement(
                            "div",
                            { className: "option-value" },
                            s.default.createElement(
                              b.default,
                              { severity: "error" },
                              "This browser extension does not have permission to access Obsidian Local REST API at ",
                              s.default.createElement("code", null, Ee),
                              ".",
                              s.default.createElement(
                                h.default,
                                { onClick: () => Ge(Ee) },
                                "Grant Permissions",
                              ),
                            ),
                          ),
                          a &&
                          oe &&
                          ie &&
                          (0, d.default)(oe, ie) < 0 &&
                          s.default.createElement(
                            s.default.Fragment,
                            null,
                            s.default.createElement(
                              "div",
                              { className: "option-value" },
                              s.default.createElement(
                                b.default,
                                { severity: "warning" },
                                s.default.createElement(
                                  "strong",
                                  null,
                                  "Your install of Obsidian Local REST API is out-of-date and missing the latest capabilities.",
                                ),
                                " ",
                                "In Obsidian you have version ",
                                oe,
                                " installed, but version ",
                                ie,
                                ' is available. Some features may not work correctly as a result. Please go to the "Community Plugins" section of your settings in Obsidian to update the "Obsidian Local REST API" plugin to the latest version.',
                              ),
                            ),
                          ),
                        ),
                      ),
                      s.default.createElement(
                        "div",
                        { className: "option" },
                        s.default.createElement(
                          "h2",
                          null,
                          "Keyboard Shortcut",
                        ),
                        be
                          ? s.default.createElement(
                            p.default,
                            { paragraph: !0 },
                            "You can launch Obsidian Web by pressing",
                            " ",
                            s.default.createElement("code", null, be),
                            ". If you would like to select a different shortcut, you can do so via",
                            " ",
                            s.default.createElement(
                              "a",
                              {
                                href: "#",
                                onClick: (e) => {
                                  (chrome.tabs.create({
                                    url: "chrome://extensions/shortcuts",
                                  }),
                                    e.preventDefault());
                                },
                              },
                              "Chrome's shortcut settings",
                            ),
                            ".",
                          )
                          : s.default.createElement(
                            p.default,
                            { paragraph: !0 },
                            "No keyboard shortcut is currently configured. If you would like to select a shortcut, you can do so via",
                            " ",
                            s.default.createElement(
                              "a",
                              {
                                href: "#",
                                onClick: (e) => {
                                  (chrome.tabs.create({
                                    url: "chrome://extensions/shortcuts",
                                  }),
                                    e.preventDefault());
                                },
                              },
                              "Chrome's shortcut settings",
                            ),
                            ".",
                          ),
                      ),
                      s.default.createElement(
                        "div",
                        { className: "option" },
                        s.default.createElement("h2", null, "Auto Submit"),
                        s.default.createElement(
                          p.default,
                          { paragraph: !0 },
                          "Automatically submit the clipped content to Obsidian when the extension is opened."
                        ),
                        s.default.createElement(
                          N.default,
                          null,
                          s.default.createElement(T.default, {
                            control: s.default.createElement(P.default, {
                              onChange: (e) => {
                                setAutoSubmit(e.target.checked);
                              },
                              checked: autoSubmit,
                            }),
                            label: "Enable Auto-Submit",
                          })
                        )
                      ),
                      s.default.createElement(
                        "div",
                        { className: "option" },
                        s.default.createElement("h2", null, "Note Recall"),
                        s.default.createElement(
                          p.default,
                          { paragraph: !0 },
                          "Have you been to this page before? Maybe you already have notes about it. Enabling this feature will let this extension search your notes for references to the URL you are visiting.",
                        ),
                        s.default.createElement(
                          N.default,
                          null,
                          s.default.createElement(T.default, {
                            control: s.default.createElement(P.default, {
                              onChange: (e) => {
                                Re(e.target.checked);
                              },
                              checked: xe,
                            }),
                            label: s.default.createElement(
                              s.default.Fragment,
                              null,
                              s.default.createElement(
                                "b",
                                null,
                                "Search for previous notes about this page when you activate the extension?",
                              ),
                              " ",
                              "If enabled,",
                              " ",
                              s.default.createElement(
                                te.default,
                                { target: "Page Notes" },
                                "Page Notes",
                              ),
                              " for the URL you are currently visiting, and pages on which you've mentioned the URL you are visiting will be shown to you in the dialog when you activate the extension.",
                            ),
                          }),
                        ),
                        s.default.createElement(
                          N.default,
                          null,
                          s.default.createElement(T.default, {
                            id: "hover-messages-toggle",
                            control: s.default.createElement(P.default, {
                              onChange: (e) => mt(e.target.checked),
                              disabled: !xe,
                              checked: De,
                            }),
                            label: s.default.createElement(
                              s.default.Fragment,
                              null,
                              s.default.createElement(
                                "b",
                                null,
                                "Search for previous notes about linked pages when you hover over links?",
                                " ",
                                s.default.createElement(
                                  te.default,
                                  { target: "Hover Messages" },
                                  "(docs)",
                                ),
                              ),
                              " ",
                              "If enabled, a tooltip will be displayed when hovering over links targeting pages you have created",
                              " ",
                              s.default.createElement(
                                te.default,
                                { target: "Page Notes" },
                                "Page Notes",
                              ),
                              " for or have mentioned in a note. The displayed message can be customized using ",
                              s.default.createElement(
                                "code",
                                null,
                                "web-message",
                              ),
                              " and other frontmatter fields.",
                              s.default.createElement(I.default, {
                                size: "small",
                                label: "Requires extra permissions",
                              }),
                            ),
                          }),
                        ),
                        s.default.createElement(
                          N.default,
                          null,
                          s.default.createElement(T.default, {
                            control: s.default.createElement(P.default, {
                              onChange: (e) => ft(e.target.checked),
                              disabled: !xe,
                              checked: Ae,
                            }),
                            label: s.default.createElement(
                              s.default.Fragment,
                              null,
                              s.default.createElement(
                                "b",
                                null,
                                "Search for previous notes about this page in the background?",
                                " ",
                                s.default.createElement(
                                  te.default,
                                  { target: "Extension Badge Messages" },
                                  "(docs)",
                                ),
                              ),
                              " ",
                              "If enabled,",
                              " ",
                              s.default.createElement(
                                te.default,
                                { target: "Page Notes" },
                                "Page Notes",
                              ),
                              " for the URL you are currently visiting, and pages on which you've mentioned the URL you are visiting will be searched for as you browse. If a matching note is found, a badge will be shown on the extension icon.",
                              s.default.createElement(I.default, {
                                size: "small",
                                label: "Requires extra permissions",
                              }),
                            ),
                          }),
                        ),
                        s.default.createElement(
                          O.default,
                          {
                            className: "paper-option-panel",
                            id: "automatically-display-matches-section",
                          },
                          s.default.createElement(
                            "h3",
                            null,
                            "Automatically Display Matches",
                            " ",
                            s.default.createElement(
                              te.default,
                              { target: "Automatic Match Display" },
                              "(docs)",
                            ),
                          ),
                          s.default.createElement(
                            p.default,
                            { paragraph: !0 },
                            "Do you want to be shown a message when the URL you are visiting has a ",
                            s.default.createElement(
                              te.default,
                              { target: "Page Notes" },
                              "Page Note",
                            ),
                            " or has been mentioned in a note? You can configure conditions in which the dialog will be opened automatically to let you know when you have been to this URL before. This feature requires that background searches be enabled.",
                            s.default.createElement(I.default, {
                              size: "small",
                              label: "Requires extra permissions",
                            }),
                          ),
                          s.default.createElement(
                            p.default,
                            { paragraph: !0 },
                            s.default.createElement(
                              ee.FormControl,
                              { fullWidth: !0 },
                              s.default.createElement(
                                ee.Select,
                                {
                                  onChange: (e) => ht(e.target.value),
                                  value: Je,
                                  disabled: !Ae,
                                  label: "",
                                },
                                s.default.createElement(
                                  ee.MenuItem,
                                  { value: "never" },
                                  "Never open the dialog automatically",
                                ),
                                s.default.createElement(
                                  ee.MenuItem,
                                  { value: "direct-message" },
                                  "Open the dialog automatically when a Page Note was found for the current URL, and a `web-message` was set.",
                                ),
                                s.default.createElement(
                                  ee.MenuItem,
                                  { value: "direct" },
                                  "Open the dialog automatically when a Page Note was found for the current URL.",
                                ),
                                s.default.createElement(
                                  ee.MenuItem,
                                  { value: "mention" },
                                  "Open the dialog automatically when either a Page Note was found for the current URL or the current URL was mentioned in a note.",
                                ),
                              ),
                            ),
                          ),
                        ),
                        s.default.createElement(
                          O.default,
                          { className: "paper-option-panel" },
                          s.default.createElement(
                            "h3",
                            null,
                            "Template Suggestions",
                          ),
                          s.default.createElement(
                            N.default,
                            null,
                            s.default.createElement(T.default, {
                              control: s.default.createElement(P.default, {
                                onChange: (e) => qe(e.target.checked),
                                disabled: !xe,
                                checked: ze,
                              }),
                              label: s.default.createElement(
                                s.default.Fragment,
                                null,
                                s.default.createElement(
                                  "b",
                                  null,
                                  "Suggest a template when a",
                                  " ",
                                  s.default.createElement(
                                    te.default,
                                    { target: "Page Notes" },
                                    "Page Note",
                                  ),
                                  " for the current URL is found?",
                                ),
                                " ",
                                "When the URL of the page you are visiting has been found to have a",
                                " ",
                                s.default.createElement(
                                  te.default,
                                  { target: "Page Notes" },
                                  "Page Note",
                                ),
                                ", suggest a template for updating the existing note? This feature requires that you have enabled search features.",
                              ),
                            }),
                            s.default.createElement(
                              h.default,
                              {
                                disabled: !ze,
                                onClick: () => {
                                  ut(Ye, !1, (e) => {
                                    Ve(e);
                                  });
                                },
                                variant: "outlined",
                              },
                              "Configure Template to use for Page Notes",
                            ),
                          ),
                          s.default.createElement(
                            N.default,
                            null,
                            s.default.createElement(T.default, {
                              control: s.default.createElement(P.default, {
                                onChange: (e) => Fe(e.target.checked),
                                disabled: !xe,
                                checked: Be,
                              }),
                              label: s.default.createElement(
                                s.default.Fragment,
                                null,
                                s.default.createElement(
                                  "b",
                                  null,
                                  "Suggest a template when a note mentioning this URL is found?",
                                ),
                                " ",
                                "When the URL of the page you are visiting has been found in the content of a note in your vault, suggest a template for updating the existing note? This feature requires that you enable search features.",
                              ),
                            }),
                            s.default.createElement(
                              h.default,
                              {
                                disabled: !Be,
                                onClick: () => {
                                  ut(We, !1, (e) => {
                                    He(e);
                                  });
                                },
                                variant: "outlined",
                              },
                              "Configure Template to use for Mentions",
                            ),
                          ),
                        ),
                      ),
                      s.default.createElement(
                        "div",
                        { className: "option", id: "templates-section" },
                        s.default.createElement(
                          "h2",
                          null,
                          "Templates",
                          " ",
                          s.default.createElement(
                            te.default,
                            { target: "Understanding Templates" },
                            "(docs)",
                          ),
                        ),
                        s.default.createElement(
                          p.default,
                          { paragraph: !0 },
                          "You can configure multiple templates for use when inserting content into Obsidian. Each template describes how to convert information about the current tab into content for insertion into your notes.",
                        ),
                        s.default.createElement(
                          "div",
                          { className: "option-value" },
                          s.default.createElement(
                            w.default,
                            { component: O.default },
                            s.default.createElement(
                              v.default,
                              null,
                              s.default.createElement(
                                S.default,
                                null,
                                s.default.createElement(
                                  k.default,
                                  null,
                                  s.default.createElement(y.default, null),
                                  s.default.createElement(
                                    y.default,
                                    null,
                                    "Name",
                                  ),
                                  s.default.createElement(
                                    y.default,
                                    { align: "right" },
                                    "Options",
                                  ),
                                ),
                              ),
                              s.default.createElement(
                                E.default,
                                null,
                                Ze.map((e, t) =>
                                  s.default.createElement(
                                    k.default,
                                    { key: e.name + t },
                                    s.default.createElement(
                                      y.default,
                                      null,
                                      0 === t &&
                                      s.default.createElement(U.default, {
                                        fontSize: "small",
                                        titleAccess: "Default",
                                      }),
                                    ),
                                    s.default.createElement(
                                      y.default,
                                      { component: "th", scope: "row" },
                                      e.name,
                                    ),
                                    s.default.createElement(
                                      y.default,
                                      { align: "right" },
                                      0 !== t &&
                                      s.default.createElement(
                                        _.default,
                                        {
                                          title: "Make Default",
                                          "aria-label": "make default",
                                          onClick: () => {
                                            ((e) => {
                                              const t = [
                                                Ze[e],
                                                ...Ze.slice(0, e),
                                                ...Ze.slice(e + 1),
                                              ];
                                              Qe(t);
                                            })(t);
                                          },
                                        },
                                        s.default.createElement(
                                          D.default,
                                          null,
                                        ),
                                      ),
                                      s.default.createElement(
                                        _.default,
                                        {
                                          title: "Edit",
                                          "aria-label": "edit",
                                          onClick: () => {
                                            st(t);
                                          },
                                        },
                                        s.default.createElement(
                                          F.default,
                                          null,
                                        ),
                                      ),
                                      s.default.createElement(
                                        _.default,
                                        {
                                          title: "Duplicate",
                                          "aria-label": "duplicate",
                                          onClick: () => {
                                            st(null, t);
                                          },
                                        },
                                        s.default.createElement(
                                          L.default,
                                          null,
                                        ),
                                      ),
                                      Ze.length > 1 &&
                                      s.default.createElement(
                                        _.default,
                                        {
                                          title: "Delete",
                                          "aria-label": "delete",
                                          onClick: () => {
                                            ((e) => {
                                              const t = [
                                                ...Ze.slice(0, e),
                                                ...Ze.slice(e + 1),
                                              ];
                                              Qe(t);
                                            })(t);
                                          },
                                        },
                                        s.default.createElement(
                                          B.default,
                                          null,
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                                s.default.createElement(
                                  k.default,
                                  { key: "new" },
                                  s.default.createElement(y.default, null),
                                  s.default.createElement(y.default, {
                                    component: "th",
                                    scope: "row",
                                  }),
                                  s.default.createElement(
                                    y.default,
                                    { align: "right" },
                                    s.default.createElement(
                                      _.default,
                                      {
                                        onClick: () => {
                                          Qe([
                                            ...Ze,
                                            ...J.DefaultSyncSettings.presets,
                                          ]);
                                        },
                                      },
                                      s.default.createElement(H.default, {
                                        titleAccess:
                                          "Restore default templates",
                                      }),
                                    ),
                                    s.default.createElement(
                                      _.default,
                                      { onClick: () => st(null) },
                                      s.default.createElement(W.default, {
                                        titleAccess: "Create new template",
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                      s.default.createElement(
                        O.default,
                        { className: "protip", id: "protip-section" },
                        s.default.createElement(
                          p.default,
                          { paragraph: !0 },
                          s.default.createElement("strong", null, "Protip:"),
                          " Looking for ideas about how you can use this plugin to improve your workflow; have a look at the",
                          " ",
                          s.default.createElement(
                            "a",
                            {
                              href: "https://github.com/coddingtonbear/obsidian-web/wiki",
                              target: "_blank",
                            },
                            "Wiki",
                          ),
                          " ",
                          "and",
                          " ",
                          s.default.createElement(
                            "a",
                            {
                              href: "https://github.com/coddingtonbear/obsidian-web/discussions",
                              target: "_blank",
                            },
                            "Discussions",
                          ),
                          " ",
                          "for tips.",
                        ),
                      ),
                      s.default.createElement(
                        M.default,
                        {
                          open: Boolean(l),
                          autoHideDuration: 5e3,
                          onClose: () => o(void 0),
                        },
                        s.default.createElement(
                          "div",
                          null,
                          l && s.default.createElement($.default, { value: l }),
                        ),
                      ),
                    ),
                  ),
                  s.default.createElement(Q.default, {
                    open: tt,
                    onClose: () => at(!1),
                    onExportBugReportData: (e, t, a) =>
                      r(void 0, void 0, void 0, function* () {
                        const n = new Date(),
                          l = new Date(n.getTime() - 9e5),
                          o = yield (0, K.getBackgroundErrorLog)(),
                          r = new Blob(
                            [
                              JSON.stringify(
                                {
                                  meta: {
                                    date: new Date().toISOString(),
                                    export: { logs: e, configuration: t },
                                    version:
                                      chrome.runtime.getManifest().version,
                                    userAgent: window.navigator.userAgent,
                                  },
                                  logEntries: e
                                    ? o.filter((e) => new Date(e.date) > l)
                                    : void 0,
                                  configuration: t
                                    ? {
                                      host: {
                                        apiKeyOk: Ne,
                                        apiKeyError: Me,
                                        hasHostPermission: _e,
                                        apiUrl: we,
                                      },
                                      search: {
                                        enabled: xe,
                                        backgroundEnabled: Ae,
                                        autoOpen: Je,
                                        hoverEnabled: De,
                                        mention: {
                                          enabled: Be,
                                          template: We,
                                        },
                                        direct: { enabled: ze, template: Ye },
                                      },
                                      presets: Ze,
                                    }
                                    : void 0,
                                  versionInfo: a
                                    ? { plugin: oe, obsidian: i }
                                    : void 0,
                                },
                                null,
                                2,
                              ),
                            ],
                            { type: "application/json" },
                          ),
                          s = window.document.createElement("a");
                        ((s.href = window.URL.createObjectURL(r)),
                          (s.download =
                            "obsidian-local-rest-api.bug_report.json"),
                          document.body.appendChild(s),
                          s.click(),
                          document.body.removeChild(s));
                      }),
                  }),
                  s.default.createElement(
                    C.default,
                    {
                      open: void 0 !== $e,
                      onClose: () => {
                        Ge(void 0);
                      },
                    },
                    s.default.createElement(
                      O.default,
                      { elevation: 3, className: "permission-modal" },
                      s.default.createElement(
                        "div",
                        { className: "modal-content" },
                        s.default.createElement(
                          p.default,
                          { paragraph: !0 },
                          "Obsidian Web needs your permission before it can interact with Obsidian's API on '",
                          $e,
                          "'.",
                        ),
                      ),
                      s.default.createElement(
                        "div",
                        { className: "submit" },
                        s.default.createElement(
                          h.default,
                          { variant: "outlined", onClick: () => Ge(void 0) },
                          "Cancel",
                        ),
                        $e &&
                        s.default.createElement(
                          h.default,
                          {
                            variant: "contained",
                            onClick: () => {
                              (0, K.requestHostPermission)($e).then((e) => {
                                (Ce(e), e && Ge(void 0));
                              });
                            },
                          },
                          "Grant Permissions",
                        ),
                      ),
                    ),
                  ),
                  s.default.createElement(ne.default, {
                    open: Xe,
                    onClose: () => et(!1),
                  }),
                  e &&
                  me &&
                  s.default.createElement(Z.default, {
                    open: ue,
                    sandbox: e,
                    isAdhocSelectedTemplate: ce,
                    name: me.name,
                    method: me.method,
                    urlTemplate: me.urlTemplate,
                    headers: me.headers,
                    contentTemplate: null == me ? void 0 : me.contentTemplate,
                    onSave: ge,
                    onClose: dt,
                  }),
                );
              },
              { sandbox: document.getElementById("handlebars-sandbox") },
            ),
          ),
          document.getElementById("root"),
        ),
          window.addEventListener("message", K.compileTemplateCallback, {
            signal: K.compileTemplateCallbackController.signal,
          }));
      },
    },
    l = {};
  function o(e) {
    var t = l[e];
    if (void 0 !== t) return t.exports;
    var a = (l[e] = { exports: {} });
    return (n[e].call(a.exports, a, a.exports, o), a.exports);
  }
  ((o.m = n),
    (e = []),
    (o.O = (t, a, n, l) => {
      if (!a) {
        var r = 1 / 0;
        for (d = 0; d < e.length; d++) {
          for (var [a, n, l] = e[d], i = !0, s = 0; s < a.length; s++)
            (!1 & l || r >= l) && Object.keys(o.O).every((e) => o.O[e](a[s]))
              ? a.splice(s--, 1)
              : ((i = !1), l < r && (r = l));
          if (i) {
            e.splice(d--, 1);
            var u = n();
            void 0 !== u && (t = u);
          }
        }
        return t;
      }
      l = l || 0;
      for (var d = e.length; d > 0 && e[d - 1][2] > l; d--) e[d] = e[d - 1];
      e[d] = [a, n, l];
    }),
    (o.n = (e) => {
      var t = e && e.__esModule ? () => e.default : () => e;
      return (o.d(t, { a: t }), t);
    }),
    (a = Object.getPrototypeOf
      ? (e) => Object.getPrototypeOf(e)
      : (e) => e.__proto__),
    (o.t = function (e, n) {
      if ((1 & n && (e = this(e)), 8 & n)) return e;
      if ("object" == typeof e && e) {
        if (4 & n && e.__esModule) return e;
        if (16 & n && "function" == typeof e.then) return e;
      }
      var l = Object.create(null);
      o.r(l);
      var r = {};
      t = t || [null, a({}), a([]), a(a)];
      for (var i = 2 & n && e; "object" == typeof i && !~t.indexOf(i); i = a(i))
        Object.getOwnPropertyNames(i).forEach((t) => (r[t] = () => e[t]));
      return ((r.default = () => e), o.d(l, r), l);
    }),
    (o.d = (e, t) => {
      for (var a in t)
        o.o(t, a) &&
          !o.o(e, a) &&
          Object.defineProperty(e, a, { enumerable: !0, get: t[a] });
    }),
    (o.g = (function () {
      if ("object" == typeof globalThis) return globalThis;
      try {
        return this || new Function("return this")();
      } catch (e) {
        if ("object" == typeof window) return window;
      }
    })()),
    (o.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (o.r = (e) => {
      ("undefined" != typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 }));
    }),
    (o.j = 575),
    (() => {
      var e = { 575: 0 };
      o.O.j = (t) => 0 === e[t];
      var t = (t, a) => {
        var n,
          l,
          [r, i, s] = a,
          u = 0;
        if (r.some((t) => 0 !== e[t])) {
          for (n in i) o.o(i, n) && (o.m[n] = i[n]);
          if (s) var d = s(o);
        }
        for (t && t(a); u < r.length; u++)
          ((l = r[u]), o.o(e, l) && e[l] && e[l][0](), (e[l] = 0));
        return o.O(d);
      },
        a = (self.webpackChunkobsidian_web =
          self.webpackChunkobsidian_web || []);
      (a.forEach(t.bind(null, 0)), (a.push = t.bind(null, a.push.bind(a))));
    })());
  var r = o.O(void 0, [121], () => o(49102));
  r = o.O(r);
})();
