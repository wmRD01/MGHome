System.register([], function (_export, _context) {
  "use strict";

  var cc, Application;
  function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
  function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  return {
    setters: [],
    execute: function () {
      // 由遊戲的 application.ejs 引入，在 Web 入口匯入 cc 前安裝。
      (function armEngineRetry() {
        if (typeof window === 'undefined' || typeof document === 'undefined') return;
        var loader = window.System;
        if (!loader || typeof loader.instantiate !== 'function' || typeof loader.resolve !== 'function' || !Object.isExtensible(loader) || Object.prototype.hasOwnProperty.call(loader, 'instantiate')) return;

        // 部署入口使用 <base href="版本/">。讓 SystemJS 自己解析該版 cc 的完整 URL。
        var entry, directory;
        try {
          entry = loader.resolve('cc');
          directory = new URL('./cocos-js/', document.baseURI);
        } catch (_) {
          return;
        }
        var prefix = directory.href;
        if (directory.origin !== window.location.origin || !/^https?:$/.test(directory.protocol) || typeof entry !== 'string' || entry.indexOf(prefix) !== 0 || !/^cc(?:\.[A-Za-z0-9_-]+)?\.js$/.test(entry.slice(prefix.length))) return;
        var original = loader.instantiate;
        loader.instantiate = function engineOnce(url, parent) {
          var _this = this;
          if (parent !== entry || typeof url !== 'string' || url.indexOf(prefix) !== 0 || !/^_virtual_cc-[A-Za-z0-9_-]+\.js$/.test(url.slice(prefix.length))) {
            return original.apply(this, arguments);
          }

          // 命中就還原繼承的 loader。原 URL 仍是 SystemJS 模組識別，只有重取時換下載 URL。
          if (loader.instantiate === engineOnce) delete loader.instantiate;
          var first = original.apply(this, arguments);
          if (!first || typeof first["catch"] !== 'function') return first;
          return first["catch"](function (error) {
            // 瀏覽器只把 script 載入失敗交給 SystemJS，不能靠 JS 判讀 Chrome 的 net:: 字串。
            if (!error || !/\(SystemJS https:\/\/git\.io\/JvFET#3\)$/.test(error.message)) {
              throw error;
            }
            var retry = new URL(url);
            retry.searchParams.set('cc_retry', String(Date.now()));
            console.warn('[Cocos startup] 引擎腳本載入失敗，重取一次', retry.pathname);
            return original.call(_this, retry.href, parent);
          });
        };
      })();
      _export("Application", Application = /*#__PURE__*/function () {
        function Application() {
          _classCallCheck(this, Application);
          this.settingsPath = 'src/settings.53eb4.json';
          this.showFPS = false;
        }
        _createClass(Application, [{
          key: "init",
          value: function init(engine) {
            cc = engine;
            cc.game.onPostBaseInitDelegate.add(this.onPostInitBase.bind(this));
            cc.game.onPostSubsystemInitDelegate.add(this.onPostSystemInit.bind(this));
          }
        }, {
          key: "onPostInitBase",
          value: function onPostInitBase() {
            // cc.settings.overrideSettings('assets', 'server', '');
            // do custom logic
          }
        }, {
          key: "onPostSystemInit",
          value: function onPostSystemInit() {
            // do custom logic
          }
        }, {
          key: "start",
          value: function start() {
            return cc.game.init({
              debugMode: false ? cc.DebugMode.INFO : cc.DebugMode.ERROR,
              settingsPath: this.settingsPath,
              overrideSettings: {
                screen: {
                  exactFitScreen: false
                },
                // assets: {
                //      preloadBundles: [{ bundle: 'main', version: 'xxx' }],
                // }
                profiling: {
                  showFPS: this.showFPS
                }
              }
            }).then(function () {
              return cc.game.run();
            });
          }
        }]);
        return Application;
      }());
    }
  };
});