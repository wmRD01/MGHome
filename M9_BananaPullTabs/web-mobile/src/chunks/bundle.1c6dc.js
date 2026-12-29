System.register([], function(_export, _context) { return { execute: function () {
System.register("chunks:///_virtual/cjs-loader.mjs", [], function (exports) {
  return {
    execute: function () {
      var CjsLoader = /*#__PURE__*/function () {
        function CjsLoader() {
          this._registry = {};
          this._moduleCache = {};
        }

        /**
         * Defines a CommonJS module.
         * @param id Module ID.
         * @param factory The factory.
         * @param resolveMap An object or a function returning object which records the module specifier resolve result.
         * The later is called as "deferred resolve map" and would be invocated right before CommonJS code execution.
         */
        var _proto = CjsLoader.prototype;
        _proto.define = function define(id, factory, resolveMap) {
          this._registry[id] = {
            factory: factory,
            resolveMap: resolveMap
          };
        }

        /**
         * Requires a CommonJS module.
         * @param id Module ID.
         * @returns The module's `module.exports`.
         */;
        _proto.require = function require(id) {
          return this._require(id);
        };
        _proto.throwInvalidWrapper = function throwInvalidWrapper(requestTarget, from) {
          throw new Error("Module '" + requestTarget + "' imported from '" + from + "' is expected be an ESM-wrapped CommonJS module but it doesn't.");
        };
        _proto._require = function _require(id, parent) {
          var cachedModule = this._moduleCache[id];
          if (cachedModule) {
            return cachedModule.exports;
          }
          var module = {
            id: id,
            exports: {}
          };
          this._moduleCache[id] = module;
          this._tryModuleLoad(module, id);
          return module.exports;
        };
        _proto._resolve = function _resolve(specifier, parent) {
          return this._resolveFromInfos(specifier, parent) || this._throwUnresolved(specifier, parent);
        };
        _proto._resolveFromInfos = function _resolveFromInfos(specifier, parent) {
          var _cjsInfos$parent$reso, _cjsInfos$parent;
          if (specifier in cjsInfos) {
            return specifier;
          }
          if (!parent) {
            return;
          }
          return (_cjsInfos$parent$reso = (_cjsInfos$parent = cjsInfos[parent]) == null ? void 0 : _cjsInfos$parent.resolveCache[specifier]) != null ? _cjsInfos$parent$reso : undefined;
        };
        _proto._tryModuleLoad = function _tryModuleLoad(module, id) {
          var threw = true;
          try {
            this._load(module, id);
            threw = false;
          } finally {
            if (threw) {
              delete this._moduleCache[id];
            }
          }
        };
        _proto._load = function _load(module, id) {
          var _this$_loadWrapper = this._loadWrapper(id),
            factory = _this$_loadWrapper.factory,
            resolveMap = _this$_loadWrapper.resolveMap;
          var vendorRequire = this._createRequire(module);
          var require = resolveMap ? this._createRequireWithResolveMap(typeof resolveMap === 'function' ? resolveMap() : resolveMap, vendorRequire) : vendorRequire;
          factory(module.exports, require, module);
        };
        _proto._loadWrapper = function _loadWrapper(id) {
          if (id in this._registry) {
            return this._registry[id];
          } else {
            return this._loadHostProvidedModules(id);
          }
        };
        _proto._loadHostProvidedModules = function _loadHostProvidedModules(id) {
          return {
            factory: function factory(_exports, _require, module) {
              if (typeof require === 'undefined') {
                throw new Error("Current environment does not provide a require() for requiring '" + id + "'.");
              }
              try {
                module.exports = require(id);
              } catch (err) {
                throw new Error("Exception thrown when calling host defined require('" + id + "').", {
                  cause: err
                });
              }
            }
          };
        };
        _proto._createRequire = function _createRequire(module) {
          var _this = this;
          return function (specifier) {
            return _this._require(specifier, module);
          };
        };
        _proto._createRequireWithResolveMap = function _createRequireWithResolveMap(requireMap, originalRequire) {
          return function (specifier) {
            var resolved = requireMap[specifier];
            if (resolved) {
              return originalRequire(resolved);
            } else {
              throw new Error('Unresolved specifier ' + specifier);
            }
          };
        };
        _proto._throwUnresolved = function _throwUnresolved(specifier, parentUrl) {
          throw new Error("Unable to resolve " + specifier + " from " + parent + ".");
        };
        return CjsLoader;
      }();
      var loader = exports('default', new CjsLoader());
    }
  };
});

System.register("chunks:///_virtual/cocos.js", ['./rollupPluginModLoBabelHelpers.js'], function (exports) {
  var _extends, _createForOfIteratorHelperLoose;
  return {
    setters: [function (module) {
      _extends = module.extends;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }],
    execute: function () {
      // node_modules/nanoid/index.browser.js
      var random = function random(bytes) {
        return crypto.getRandomValues(new Uint8Array(bytes));
      };
      var customRandom = function customRandom(alphabet, defaultSize, getRandom) {
        var safeByteCutoff = 256 - 256 % alphabet.length;
        if (safeByteCutoff === 256) {
          var mask = alphabet.length - 1;
          return function (size) {
            if (size === void 0) {
              size = defaultSize;
            }
            if (!size) return "";
            var id = "";
            while (true) {
              var bytes = getRandom(size);
              var j = size;
              while (j--) {
                id += alphabet[bytes[j] & mask];
                if (id.length >= size) return id;
              }
            }
          };
        }
        var step = Math.ceil(1.6 * 256 * defaultSize / safeByteCutoff);
        return function (size) {
          if (size === void 0) {
            size = defaultSize;
          }
          if (!size) return "";
          var id = "";
          while (true) {
            var bytes = getRandom(step);
            var j = step;
            while (j--) {
              if (bytes[j] < safeByteCutoff) {
                id += alphabet[bytes[j] % alphabet.length];
                if (id.length >= size) return id;
              }
            }
          }
        };
      };
      var customAlphabet = function customAlphabet(alphabet, size) {
        if (size === void 0) {
          size = 21;
        }
        return customRandom(alphabet, size | 0, random);
      };

      // src/protocol.ts
      var E_GAME_BRIDGE_CHANNEL = "bms1g-eGames";
      var E_GAME_BRIDGE_PROTOCOL_VERSION = 2;
      var E_GAME_ID_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
      var E_GAME_ID_LENGTH = 21;
      var createBase62NanoId = customAlphabet(E_GAME_ID_ALPHABET, E_GAME_ID_LENGTH);
      var eGameIdPattern = new RegExp("^[" + E_GAME_ID_ALPHABET + "]{" + E_GAME_ID_LENGTH + "}$");
      var createEGameMessageId = function createEGameMessageId() {
        return createBase62NanoId();
      };
      var createEGameIsoTimestamp = function createEGameIsoTimestamp(date) {
        if (date === void 0) {
          date = /* @__PURE__ */new Date();
        }
        return date.toISOString();
      };
      var isEGameId = function isEGameId(value) {
        return typeof value === "string" && eGameIdPattern.test(value);
      };
      var isEGameIsoTimestamp = function isEGameIsoTimestamp(value) {
        if (typeof value !== "string") return false;
        try {
          return new Date(value).toISOString() === value;
        } catch (_unused) {
          return false;
        }
      };
      var mabOutcomes = ["GoldMine", "SilverMine", "Banana"];
      var maeOutcomes = [{
        element: "Gold",
        ballColor: "Gold"
      }, {
        element: "Wood",
        ballColor: "Green"
      }, {
        element: "Water",
        ballColor: "Blue"
      }, {
        element: "Fire",
        ballColor: "Red"
      }, {
        element: "Earth",
        ballColor: "Silver"
      }];
      var magCups = ["Left", "Middle", "Right"];
      var mahChestTypes = ["Diamond", "Gold", "Silver", "Copper", "Mimic"];
      var maiSymbols = ["Symbol_1", "Symbol_2", "Symbol_3", "Symbol_4", "Symbol_5", "Symbol_6", "Symbol_7"];
      var displayResults = ["WIN", "TIE", "LOSE"];
      var isObjectRecord = function isObjectRecord(value) {
        return typeof value === "object" && value !== null && !Array.isArray(value);
      };
      var isFiniteNumber = function isFiniteNumber(value) {
        return typeof value === "number" && Number.isFinite(value);
      };
      var isPositiveInteger = function isPositiveInteger(value) {
        return isFiniteNumber(value) && Number.isSafeInteger(value) && value > 0;
      };
      var isEGameMacDie = function isEGameMacDie(value) {
        return isPositiveInteger(value) && value <= 6;
      };
      var isEGameMadRank = function isEGameMadRank(value) {
        return isPositiveInteger(value) && value <= 13;
      };
      var isEGameMadSuit = function isEGameMadSuit(value) {
        return value === "Spade" || value === "Heart";
      };
      var isNonEmptyString = function isNonEmptyString(value) {
        return typeof value === "string" && value.trim().length > 0;
      };
      var createTypeValidator = function createTypeValidator(expectedDescription, isValid) {
        return function (value, path) {
          return isValid(value) ? null : path + " must be " + expectedDescription;
        };
      };
      var validateString = createTypeValidator("a string", function (value) {
        return typeof value === "string";
      });
      var validateBoolean = createTypeValidator("a boolean", function (value) {
        return typeof value === "boolean";
      });
      var validateFiniteNumber = createTypeValidator("a finite number", isFiniteNumber);
      var validatePositiveFiniteNumber = createTypeValidator("a positive finite number", function (value) {
        return isFiniteNumber(value) && value > 0;
      });
      var validateEGameIdValue = createTypeValidator("a valid EGame ID", isEGameId);
      var validateObject = function validateObject(value, path, validator) {
        if (!isObjectRecord(value)) return path + " must be an object";
        return validator(value, path);
      };
      var validateFields = function validateFields(value, path, validators) {
        for (var _i = 0, _Object$entries = Object.entries(validators); _i < _Object$entries.length; _i++) {
          var _Object$entries$_i = _Object$entries[_i],
            field = _Object$entries$_i[0],
            validator = _Object$entries$_i[1];
          var error = validator(value[field], path + "." + field);
          if (error) return error;
        }
        return null;
      };
      var createObjectValidator = function createObjectValidator(validators) {
        return function (value, path) {
          return validateObject(value, path, function (record) {
            return validateFields(record, path, validators);
          });
        };
      };
      var createOptionalValidator = function createOptionalValidator(validator) {
        return function (value, path) {
          return value === void 0 ? null : validator(value, path);
        };
      };
      var createArrayValidator = function createArrayValidator(itemValidator, validateLength) {
        return function (value, path) {
          if (!Array.isArray(value)) return path + " must be an array";
          var lengthError = validateLength == null ? void 0 : validateLength(value.length, path);
          if (lengthError) return lengthError;
          for (var _iterator = _createForOfIteratorHelperLoose(value.entries()), _step; !(_step = _iterator()).done;) {
            var _step$value = _step.value,
              index = _step$value[0],
              item = _step$value[1];
            var itemError = itemValidator(item, path + "[" + index + "]");
            if (itemError) return itemError;
          }
          return null;
        };
      };
      var invalidMessage = function invalidMessage(reason, detail) {
        return {
          kind: "invalid",
          reason: reason,
          detail: detail
        };
      };
      var validateMessageEnvelope = function validateMessageEnvelope(data, expectedSender) {
        if (!isObjectRecord(data)) {
          return invalidMessage("dataNotObject" /* DataNotObject */, "Message data must be an object");
        }
        if (data.channel !== E_GAME_BRIDGE_CHANNEL || data.sender !== expectedSender) {
          return invalidMessage("invalidChannelOrSender" /* InvalidChannelOrSender */, "Expected channel \"" + E_GAME_BRIDGE_CHANNEL + "\" and sender \"" + expectedSender + "\"");
        }
        if (!isPositiveInteger(data.protocolVersion)) {
          return invalidMessage("invalidProtocolVersion" /* InvalidProtocolVersion */, "protocolVersion must be a positive integer");
        }
        if (data.protocolVersion !== E_GAME_BRIDGE_PROTOCOL_VERSION) {
          return {
            kind: "protocolMismatch"
          };
        }
        if (typeof data.type !== "string") {
          return invalidMessage("invalidEnvelopeFields" /* InvalidEnvelopeFields */, "type must be a string");
        }
        if (!isEGameId(data.messageId)) {
          return invalidMessage("invalidEnvelopeFields" /* InvalidEnvelopeFields */, "messageId must be a valid EGame ID");
        }
        if (!isEGameIsoTimestamp(data.sentAt)) {
          return invalidMessage("invalidEnvelopeFields" /* InvalidEnvelopeFields */, "sentAt must be a canonical UTC ISO 8601 timestamp");
        }
        return {
          kind: "valid",
          message: data
        };
      };
      var validatePingPongPayload = createObjectValidator({
        pingId: validateEGameIdValue
      });
      var validatePlayerBalance = createObjectValidator({
        amount: validateFiniteNumber,
        currency: validateString
      });
      var validatePlayerSettings = createObjectValidator({
        backgroundMusicVolume: validateFiniteNumber,
        soundEffectsVolume: validateFiniteNumber,
        language: validateString
      });
      var isOutcomeOdds = function isOutcomeOdds(value) {
        if (isFiniteNumber(value)) return value >= 0;
        return isObjectRecord(value) && isFiniteNumber(value.min) && isFiniteNumber(value.max) && value.min >= 0 && value.min < value.max;
      };
      var validateOutcomeOdds = function validateOutcomeOdds(value, path) {
        return validateObject(value, path, function (outcomes) {
          if (Object.prototype.toString.call(outcomes) !== "[object Object]") return path + " must be an outcome map";
          for (var _i2 = 0, _Object$entries2 = Object.entries(outcomes); _i2 < _Object$entries2.length; _i2++) {
            var _Object$entries2$_i = _Object$entries2[_i2],
              outcome = _Object$entries2$_i[0],
              odds = _Object$entries2$_i[1];
            if (!isNonEmptyString(outcome)) return path + " must use non-empty outcome keys";
            if (!isOutcomeOdds(odds)) return path + "." + outcome + " must be a non-negative multiplier or a range with 0 <= min < max";
          }
          return null;
        });
      };
      var validateBetAreaConfig = createObjectValidator({
        areaName: validateString,
        minBet: validateFiniteNumber,
        maxBet: validateFiniteNumber,
        odds: validateFiniteNumber,
        outcomeOdds: createOptionalValidator(validateOutcomeOdds)
      });
      var validateBetAreaConfigs = createArrayValidator(validateBetAreaConfig);
      var validateHostInitPayload = createObjectValidator({
        sessionId: validateEGameIdValue,
        balance: validatePlayerBalance,
        betAreas: validateBetAreaConfigs,
        playerSettings: validatePlayerSettings
      });
      var validateBalanceUpdatedPayload = createObjectValidator({
        sessionId: validateEGameIdValue,
        balance: validatePlayerBalance
      });
      var validatePlayerSettingsUpdatedPayload = createObjectValidator({
        sessionId: validateEGameIdValue,
        playerSettings: validatePlayerSettings
      });
      var E_GAME_BET_MAX_ITEMS = 100;
      var validateMaaResult = createObjectValidator({
        winFlag: validateString,
        robotChoice: validateString
      });
      var validateMabResult = createObjectValidator({
        outcome: createTypeValidator(mabOutcomes.join(" or "), function (value) {
          return mabOutcomes.some(function (outcome) {
            return outcome === value;
          });
        })
      });
      var validateMacDie = createTypeValidator("an integer from 1 to 6", isEGameMacDie);
      var validateMacResult = createObjectValidator({
        playerDie: validateMacDie,
        dealerDie: validateMacDie
      });
      var validateMadRank = createTypeValidator("an integer from 1 to 13", isEGameMadRank);
      var validateSuit = createTypeValidator("Spade or Heart", isEGameMadSuit);
      var validateMadResult = createObjectValidator({
        selectedSuit: validateSuit,
        spadeRank: validateMadRank,
        heartRank: validateMadRank
      });
      var validateMaeResult = function validateMaeResult(value, path) {
        return validateObject(value, path, function (_ref) {
          var element = _ref.element,
            ballColor = _ref.ballColor;
          var outcome = maeOutcomes.find(function (item) {
            return item.element === element;
          });
          if (!outcome) return path + ".element must be Gold, Wood, Water, Fire or Earth";
          return ballColor === outcome.ballColor ? null : path + ".ballColor must be " + outcome.ballColor;
        });
      };
      var validateMafResult = createObjectValidator({
        selectedSuit: validateSuit,
        winningSuit: validateSuit
      });
      var validateMagCup = createTypeValidator(magCups.join(" or "), function (value) {
        return magCups.some(function (cup) {
          return cup === value;
        });
      });
      var validateMagResult = createObjectValidator({
        selectedCup: validateMagCup,
        ballCup: validateMagCup
      });
      var validateMahResult = createObjectValidator({
        chestType: createTypeValidator(mahChestTypes.join(" or "), function (value) {
          return mahChestTypes.some(function (type) {
            return type === value;
          });
        })
      });
      var validateMaiSymbol = createTypeValidator("Symbol_1 through Symbol_7", function (value) {
        return maiSymbols.some(function (symbol) {
          return symbol === value;
        });
      });
      var validateMaiLineNumber = createTypeValidator("an integer from 1 to 3", function (value) {
        return isPositiveInteger(value) && value <= 3;
      });
      var validateMaiDimension = function validateMaiDimension(length, path) {
        return length === 3 ? null : path + " must contain exactly 3 items";
      };
      var validateMaiWinningLine = createObjectValidator({
        line: validateMaiLineNumber,
        symbol: validateMaiSymbol,
        sameSymbolLineCount: validateMaiLineNumber,
        odds: validatePositiveFiniteNumber,
        winPoint: createTypeValidator("a non-negative finite number", function (value) {
          return isFiniteNumber(value) && value >= 0;
        })
      });
      var validateMaiResult = createObjectValidator({
        rows: createArrayValidator(createArrayValidator(validateMaiSymbol, validateMaiDimension), validateMaiDimension),
        lineBetPoint: validatePositiveFiniteNumber,
        winningLines: createArrayValidator(validateMaiWinningLine, function (length, path) {
          return length > 3 ? path + " must not contain more than 3 winning lines" : null;
        })
      });
      var validateDisplayResult = createTypeValidator(displayResults.join(" or "), function (value) {
        return displayResults.some(function (result) {
          return result === value;
        });
      });
      var validateBetResult = createObjectValidator({
        gameType: validateString,
        areaName: validateString,
        odds: validateFiniteNumber,
        betPoint: validateFiniteNumber,
        validBetPoint: validateFiniteNumber,
        winPoint: validateFiniteNumber,
        winLosePoint: validateFiniteNumber,
        displayResult: createOptionalValidator(validateDisplayResult),
        maaResult: createOptionalValidator(validateMaaResult),
        mabResult: createOptionalValidator(validateMabResult),
        macResult: createOptionalValidator(validateMacResult),
        madResult: createOptionalValidator(validateMadResult),
        maeResult: createOptionalValidator(validateMaeResult),
        mafResult: createOptionalValidator(validateMafResult),
        magResult: createOptionalValidator(validateMagResult),
        mahResult: createOptionalValidator(validateMahResult),
        maiResult: createOptionalValidator(validateMaiResult)
      });
      var validateBetResults = createArrayValidator(validateBetResult, function (length, path) {
        return length > E_GAME_BET_MAX_ITEMS ? path + " must not contain more than " + E_GAME_BET_MAX_ITEMS + " items" : null;
      });
      var validateBetReferencePayload = createObjectValidator({
        sessionId: validateEGameIdValue,
        requestMessageId: validateEGameIdValue
      });
      var validateBetResultPayload = function validateBetResultPayload(payload, path) {
        return validateObject(payload, path, function (record) {
          var commonFieldError = validateFields(record, path, {
            sessionId: validateEGameIdValue,
            requestMessageId: validateEGameIdValue,
            isSuccess: validateBoolean
          });
          if (commonFieldError) return commonFieldError;
          if (!record.isSuccess) {
            return "results" in record ? path + ".results must be omitted when isSuccess is false" : null;
          }
          return validateBetResults(record.results, path + ".results");
        });
      };
      var HOST_MESSAGE_VALIDATORS = {
        "host.init": function hostInit(message) {
          return validateHostInitPayload(message.payload, "host.init.payload");
        },
        "host.balanceUpdated": function hostBalanceUpdated(message) {
          return validateBalanceUpdatedPayload(message.payload, "host.balanceUpdated.payload");
        },
        "host.playerSettingsUpdated": function hostPlayerSettingsUpdated(message) {
          return validatePlayerSettingsUpdatedPayload(message.payload, "host.playerSettingsUpdated.payload");
        },
        "host.betResult": function hostBetResult(message) {
          return validateBetResultPayload(message.payload, "host.betResult.payload");
        },
        "host.betResultUnavailable": function hostBetResultUnavailable(message) {
          return validateBetReferencePayload(message.payload, "host.betResultUnavailable.payload");
        },
        "host.ping": function hostPing(message) {
          return validatePingPongPayload(message.payload, "host.ping.payload");
        }
      };
      var isSupportedMessageType = function isSupportedMessageType(validators, value) {
        return Object.keys(validators).includes(value);
      };
      var validateMessage = function validateMessage(data, expectedSender, validators) {
        var envelopeValidation = validateMessageEnvelope(data, expectedSender);
        if (envelopeValidation.kind !== "valid") return envelopeValidation;
        var message = envelopeValidation.message;
        if (!isSupportedMessageType(validators, message.type)) {
          return invalidMessage("unsupportedType" /* UnsupportedType */, "Unsupported message type \"" + message.type + "\"");
        }
        var payloadError = validators[message.type](message);
        if (payloadError) {
          return invalidMessage("invalidPayload" /* InvalidPayload */, payloadError);
        }
        return {
          kind: "valid",
          message: message
        };
      };
      var validateHostMessage = function validateHostMessage(data) {
        return validateMessage(data, "host", HOST_MESSAGE_VALIDATORS);
      };

      // src/bridge.ts
      var INCOMING_MESSAGE_RATE_LIMIT = 100;
      var INCOMING_MESSAGE_RATE_INTERVAL_MS = 1e3;
      var RECEIVED_MESSAGE_ID_LIMIT = 1e3;
      var getMessageContext = function getMessageContext(data) {
        if (typeof data !== "object" || data === null) return {};
        var payload = "payload" in data && typeof data.payload === "object" && data.payload !== null ? data.payload : {};
        return {
          messageType: "type" in data && typeof data.type === "string" ? data.type : void 0,
          messageId: "messageId" in data && typeof data.messageId === "string" ? data.messageId : void 0,
          protocolVersion: "protocolVersion" in data && typeof data.protocolVersion === "number" ? data.protocolVersion : void 0,
          sessionId: "sessionId" in payload && typeof payload.sessionId === "string" ? payload.sessionId : void 0,
          pingId: "pingId" in payload && typeof payload.pingId === "string" ? payload.pingId : void 0,
          requestMessageId: "requestMessageId" in payload && typeof payload.requestMessageId === "string" ? payload.requestMessageId : void 0
        };
      };
      var assertTargetOrigin = function assertTargetOrigin(targetOrigin) {
        if (targetOrigin === "*") throw new Error('EGame Bridge targetOrigin cannot be "*"');
        var normalizedOrigin;
        try {
          normalizedOrigin = new URL(targetOrigin).origin;
        } catch (_unused2) {
          throw new Error("EGame Bridge targetOrigin must be a valid absolute origin");
        }
        if (normalizedOrigin !== targetOrigin) {
          throw new Error("EGame Bridge targetOrigin must not contain a path, query, or hash");
        }
      };
      var createEGameBridgeCore = function createEGameBridgeCore(_ref2) {
        var sender = _ref2.sender,
          targetOrigin = _ref2.targetOrigin,
          getTargetWindow = _ref2.getTargetWindow,
          validateMessage2 = _ref2.validateMessage,
          onRejectedMessage = _ref2.onRejectedMessage,
          onHandlerError = _ref2.onHandlerError,
          logger = _ref2.logger;
        assertTargetOrigin(targetOrigin);
        var messageHandlers = /* @__PURE__ */new Map();
        var receivedMessageIds = /* @__PURE__ */new Set();
        var incomingMessageTimestamps = [];
        var isDisposed = false;
        var log = function log(level, message, details) {
          try {
            if (logger) logger[level](message, details);else if (level === "error") console.error("[EGame Bridge] " + message, details);
          } catch (_unused3) {}
        };
        var reportRejectedMessage = function reportRejectedMessage(failure, data) {
          log("warn", "message.rejected", _extends({}, getMessageContext(data), failure, {
            expectedProtocolVersion: E_GAME_BRIDGE_PROTOCOL_VERSION
          }));
          try {
            void Promise.resolve(onRejectedMessage == null ? void 0 : onRejectedMessage(failure))["catch"](function (error) {
              log("error", "onRejectedMessage callback failed", error);
            });
          } catch (error) {
            log("error", "onRejectedMessage callback failed", error);
          }
        };
        var reportHandlerError = function reportHandlerError(context) {
          if (!onHandlerError) {
            log("error", context.message.type + " handler failed", context.error);
            return;
          }
          try {
            void Promise.resolve(onHandlerError(context))["catch"](function (error) {
              log("error", "onHandlerError callback failed", error);
            });
          } catch (error) {
            log("error", "onHandlerError callback failed", error);
          }
        };
        var isIncomingMessageRateLimitExceeded = function isIncomingMessageRateLimitExceeded() {
          var now = Date.now();
          var intervalStart = now - INCOMING_MESSAGE_RATE_INTERVAL_MS;
          while (incomingMessageTimestamps[0] !== void 0 && incomingMessageTimestamps[0] <= intervalStart) {
            incomingMessageTimestamps.shift();
          }
          if (incomingMessageTimestamps.length >= INCOMING_MESSAGE_RATE_LIMIT) return true;
          incomingMessageTimestamps.push(now);
          return false;
        };
        var hasReceivedMessage = function hasReceivedMessage(message) {
          if (receivedMessageIds.has(message.messageId)) return true;
          receivedMessageIds.add(message.messageId);
          if (receivedMessageIds.size > RECEIVED_MESSAGE_ID_LIMIT) {
            var oldestMessageId = receivedMessageIds.values().next().value;
            if (oldestMessageId !== void 0) receivedMessageIds["delete"](oldestMessageId);
          }
          return false;
        };
        var handleWindowMessage = function handleWindowMessage(event) {
          var _messageHandlers$get;
          var targetWindow = getTargetWindow();
          var data = event.data;
          if (targetWindow === null || event.origin !== targetOrigin || event.source !== targetWindow) {
            var isBridgeMessage = typeof data === "object" && data !== null && "channel" in data && data.channel === E_GAME_BRIDGE_CHANNEL;
            if (targetWindow !== null && event.source === targetWindow || isBridgeMessage) {
              log("warn", "message.sourceRejected", _extends({}, getMessageContext(data), {
                expectedOrigin: targetOrigin,
                actualOrigin: event.origin,
                hasTargetWindow: targetWindow !== null,
                isExpectedSource: targetWindow !== null && event.source === targetWindow
              }));
            }
            return;
          }
          if (isIncomingMessageRateLimitExceeded()) {
            reportRejectedMessage({
              kind: "invalid",
              reason: "rateLimitExceeded" /* RateLimitExceeded */,
              detail: "More than " + INCOMING_MESSAGE_RATE_LIMIT + " messages were received within one second"
            }, data);
            return;
          }
          var validationResult = validateMessage2(data);
          if (validationResult.kind !== "valid") {
            reportRejectedMessage(validationResult, data);
            return;
          }
          if (hasReceivedMessage(validationResult.message)) {
            reportRejectedMessage({
              kind: "invalid",
              reason: "duplicateMessageId" /* DuplicateMessageId */,
              detail: "Duplicate messageId \"" + validationResult.message.messageId + "\""
            }, data);
            return;
          }
          log("debug", "message.received", getMessageContext(validationResult.message));
          (_messageHandlers$get = messageHandlers.get(validationResult.message.type)) == null || _messageHandlers$get.forEach(function (handler) {
            try {
              void Promise.resolve(handler(validationResult.message))["catch"](function (error) {
                reportHandlerError({
                  error: error,
                  message: validationResult.message
                });
              });
            } catch (error) {
              reportHandlerError({
                error: error,
                message: validationResult.message
              });
            }
          });
        };
        window.addEventListener("message", handleWindowMessage);
        var onMessage = function onMessage(messageType, handler) {
          var _messageHandlers$get2;
          if (isDisposed) throw new Error("EGame Bridge has been disposed");
          var handlers = (_messageHandlers$get2 = messageHandlers.get(messageType)) != null ? _messageHandlers$get2 : /* @__PURE__ */new Set();
          var storedHandler = handler;
          handlers.add(storedHandler);
          messageHandlers.set(messageType, handlers);
          return function () {
            handlers["delete"](storedHandler);
            if (handlers.size === 0) messageHandlers["delete"](messageType);
          };
        };
        var sendMessage = function sendMessage(messageType) {
          if (isDisposed) throw new Error("EGame Bridge has been disposed");
          var targetWindow = getTargetWindow();
          if (targetWindow === null) {
            log("warn", "message.sendSkipped", {
              messageType: messageType,
              reason: "targetWindowUnavailable"
            });
            return null;
          }
          var message = _extends({
            channel: E_GAME_BRIDGE_CHANNEL,
            protocolVersion: E_GAME_BRIDGE_PROTOCOL_VERSION,
            sender: sender,
            type: messageType,
            messageId: createEGameMessageId(),
            sentAt: createEGameIsoTimestamp()
          }, (arguments.length <= 1 ? 0 : arguments.length - 1) > 0 ? {
            payload: arguments.length <= 1 ? undefined : arguments[1]
          } : {});
          targetWindow.postMessage(message, targetOrigin);
          log("debug", "message.posted", _extends({}, getMessageContext(message), {
            targetOrigin: targetOrigin
          }));
          return message;
        };
        var dispose = function dispose() {
          if (isDisposed) return;
          isDisposed = true;
          window.removeEventListener("message", handleWindowMessage);
          messageHandlers.clear();
          receivedMessageIds.clear();
          incomingMessageTimestamps.length = 0;
        };
        return {
          onMessage: onMessage,
          sendMessage: sendMessage,
          dispose: dispose
        };
      };

      // src/cocos.ts
      var createCocosEGameBridge = exports('createCocosEGameBridge', function createCocosEGameBridge(_ref3) {
        var targetOrigin = _ref3.targetOrigin,
          onRejectedMessage = _ref3.onRejectedMessage,
          onHandlerError = _ref3.onHandlerError;
        var bridge = createEGameBridgeCore({
          sender: "cocos",
          getTargetWindow: function getTargetWindow() {
            return window.parent;
          },
          targetOrigin: targetOrigin,
          validateMessage: validateHostMessage,
          onRejectedMessage: onRejectedMessage,
          onHandlerError: onHandlerError
        });
        return {
          onHostMessage: bridge.onMessage,
          sendMessage: bridge.sendMessage,
          dispose: bridge.dispose
        };
      });
    }
  };
});

System.register("chunks:///_virtual/env", [], function (exports) {
  return {
    execute: function () {
      var DEV = exports('DEV', false);
    }
  };
});

System.register("chunks:///_virtual/index2.js", ['./rollupPluginModLoBabelHelpers.js'], function (exports) {
  var _createForOfIteratorHelperLoose;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }],
    execute: function () {
      // node_modules/nanoid/index.browser.js
      var random = function random(bytes) {
        return crypto.getRandomValues(new Uint8Array(bytes));
      };
      var customRandom = function customRandom(alphabet, defaultSize, getRandom) {
        var safeByteCutoff = 256 - 256 % alphabet.length;
        if (safeByteCutoff === 256) {
          var mask = alphabet.length - 1;
          return function (size) {
            if (size === void 0) {
              size = defaultSize;
            }
            if (!size) return "";
            var id = "";
            while (true) {
              var bytes = getRandom(size);
              var j = size;
              while (j--) {
                id += alphabet[bytes[j] & mask];
                if (id.length >= size) return id;
              }
            }
          };
        }
        var step = Math.ceil(1.6 * 256 * defaultSize / safeByteCutoff);
        return function (size) {
          if (size === void 0) {
            size = defaultSize;
          }
          if (!size) return "";
          var id = "";
          while (true) {
            var bytes = getRandom(step);
            var j = step;
            while (j--) {
              if (bytes[j] < safeByteCutoff) {
                id += alphabet[bytes[j] % alphabet.length];
                if (id.length >= size) return id;
              }
            }
          }
        };
      };
      var customAlphabet = function customAlphabet(alphabet, size) {
        if (size === void 0) {
          size = 21;
        }
        return customRandom(alphabet, size | 0, random);
      };

      // src/protocol.ts
      var E_GAME_BRIDGE_CHANNEL = exports('E_GAME_BRIDGE_CHANNEL', "bms1g-eGames");
      var E_GAME_BRIDGE_PROTOCOL_VERSION = exports('E_GAME_BRIDGE_PROTOCOL_VERSION', 2);
      var E_GAME_ID_ALPHABET = exports('E_GAME_ID_ALPHABET', "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz");
      var E_GAME_ID_LENGTH = exports('E_GAME_ID_LENGTH', 21);
      var createBase62NanoId = customAlphabet(E_GAME_ID_ALPHABET, E_GAME_ID_LENGTH);
      var eGameIdPattern = new RegExp("^[" + E_GAME_ID_ALPHABET + "]{" + E_GAME_ID_LENGTH + "}$");
      var createEGameMessageId = exports('createEGameMessageId', function createEGameMessageId() {
        return createBase62NanoId();
      });
      var createEGamePingId = exports('createEGamePingId', function createEGamePingId() {
        return createBase62NanoId();
      });
      var createEGameSessionId = exports('createEGameSessionId', function createEGameSessionId() {
        return createBase62NanoId();
      });
      var createEGameIsoTimestamp = exports('createEGameIsoTimestamp', function createEGameIsoTimestamp(date) {
        if (date === void 0) {
          date = /* @__PURE__ */new Date();
        }
        return date.toISOString();
      });
      var isEGameId = exports('isEGameId', function isEGameId(value) {
        return typeof value === "string" && eGameIdPattern.test(value);
      });
      var isEGameIsoTimestamp = exports('isEGameIsoTimestamp', function isEGameIsoTimestamp(value) {
        if (typeof value !== "string") return false;
        try {
          return new Date(value).toISOString() === value;
        } catch (_unused) {
          return false;
        }
      });
      var mabOutcomes = ["GoldMine", "SilverMine", "Banana"];
      var maeOutcomes = [{
        element: "Gold",
        ballColor: "Gold"
      }, {
        element: "Wood",
        ballColor: "Green"
      }, {
        element: "Water",
        ballColor: "Blue"
      }, {
        element: "Fire",
        ballColor: "Red"
      }, {
        element: "Earth",
        ballColor: "Silver"
      }];
      var magCups = ["Left", "Middle", "Right"];
      var mahChestTypes = ["Diamond", "Gold", "Silver", "Copper", "Mimic"];
      var maiSymbols = ["Symbol_1", "Symbol_2", "Symbol_3", "Symbol_4", "Symbol_5", "Symbol_6", "Symbol_7"];
      var displayResults = ["WIN", "TIE", "LOSE"];
      var EGameMessageInvalidReason = exports('EGameMessageInvalidReason', /* @__PURE__ */function (EGameMessageInvalidReason2) {
        EGameMessageInvalidReason2["DataNotObject"] = "dataNotObject";
        EGameMessageInvalidReason2["InvalidChannelOrSender"] = "invalidChannelOrSender";
        EGameMessageInvalidReason2["InvalidProtocolVersion"] = "invalidProtocolVersion";
        EGameMessageInvalidReason2["InvalidEnvelopeFields"] = "invalidEnvelopeFields";
        EGameMessageInvalidReason2["UnsupportedType"] = "unsupportedType";
        EGameMessageInvalidReason2["InvalidPayload"] = "invalidPayload";
        EGameMessageInvalidReason2["DuplicateMessageId"] = "duplicateMessageId";
        EGameMessageInvalidReason2["RateLimitExceeded"] = "rateLimitExceeded";
        return EGameMessageInvalidReason2;
      }(EGameMessageInvalidReason || {}));
      var isObjectRecord = function isObjectRecord(value) {
        return typeof value === "object" && value !== null && !Array.isArray(value);
      };
      var isFiniteNumber = function isFiniteNumber(value) {
        return typeof value === "number" && Number.isFinite(value);
      };
      var isPositiveInteger = function isPositiveInteger(value) {
        return isFiniteNumber(value) && Number.isSafeInteger(value) && value > 0;
      };
      var isEGameMacDie = exports('isEGameMacDie', function isEGameMacDie(value) {
        return isPositiveInteger(value) && value <= 6;
      });
      var isEGameMadRank = exports('isEGameMadRank', function isEGameMadRank(value) {
        return isPositiveInteger(value) && value <= 13;
      });
      var isEGameMadSuit = exports('isEGameMadSuit', function isEGameMadSuit(value) {
        return value === "Spade" || value === "Heart";
      });
      var isNonEmptyString = function isNonEmptyString(value) {
        return typeof value === "string" && value.trim().length > 0;
      };
      var hasPayloadProperty = function hasPayloadProperty(message) {
        return "payload" in message;
      };
      var createTypeValidator = function createTypeValidator(expectedDescription, isValid) {
        return function (value, path) {
          return isValid(value) ? null : path + " must be " + expectedDescription;
        };
      };
      var validateString = createTypeValidator("a string", function (value) {
        return typeof value === "string";
      });
      var validateNonEmptyString = createTypeValidator("a non-empty string", isNonEmptyString);
      var validateBoolean = createTypeValidator("a boolean", function (value) {
        return typeof value === "boolean";
      });
      var validateFiniteNumber = createTypeValidator("a finite number", isFiniteNumber);
      var validatePositiveFiniteNumber = createTypeValidator("a positive finite number", function (value) {
        return isFiniteNumber(value) && value > 0;
      });
      var validateEGameIdValue = createTypeValidator("a valid EGame ID", isEGameId);
      var validateObject = function validateObject(value, path, validator) {
        if (!isObjectRecord(value)) return path + " must be an object";
        return validator(value, path);
      };
      var validateFields = function validateFields(value, path, validators) {
        for (var _i = 0, _Object$entries = Object.entries(validators); _i < _Object$entries.length; _i++) {
          var _Object$entries$_i = _Object$entries[_i],
            field = _Object$entries$_i[0],
            validator = _Object$entries$_i[1];
          var error = validator(value[field], path + "." + field);
          if (error) return error;
        }
        return null;
      };
      var createObjectValidator = function createObjectValidator(validators) {
        return function (value, path) {
          return validateObject(value, path, function (record) {
            return validateFields(record, path, validators);
          });
        };
      };
      var createOptionalValidator = function createOptionalValidator(validator) {
        return function (value, path) {
          return value === void 0 ? null : validator(value, path);
        };
      };
      var createArrayValidator = function createArrayValidator(itemValidator, validateLength) {
        return function (value, path) {
          if (!Array.isArray(value)) return path + " must be an array";
          var lengthError = validateLength == null ? void 0 : validateLength(value.length, path);
          if (lengthError) return lengthError;
          for (var _iterator = _createForOfIteratorHelperLoose(value.entries()), _step; !(_step = _iterator()).done;) {
            var _step$value = _step.value,
              index = _step$value[0],
              item = _step$value[1];
            var itemError = itemValidator(item, path + "[" + index + "]");
            if (itemError) return itemError;
          }
          return null;
        };
      };
      var invalidMessage = function invalidMessage(reason, detail) {
        return {
          kind: "invalid",
          reason: reason,
          detail: detail
        };
      };
      var validateMessageEnvelope = function validateMessageEnvelope(data, expectedSender) {
        if (!isObjectRecord(data)) {
          return invalidMessage("dataNotObject" /* DataNotObject */, "Message data must be an object");
        }
        if (data.channel !== E_GAME_BRIDGE_CHANNEL || data.sender !== expectedSender) {
          return invalidMessage("invalidChannelOrSender" /* InvalidChannelOrSender */, "Expected channel \"" + E_GAME_BRIDGE_CHANNEL + "\" and sender \"" + expectedSender + "\"");
        }
        if (!isPositiveInteger(data.protocolVersion)) {
          return invalidMessage("invalidProtocolVersion" /* InvalidProtocolVersion */, "protocolVersion must be a positive integer");
        }
        if (data.protocolVersion !== E_GAME_BRIDGE_PROTOCOL_VERSION) {
          return {
            kind: "protocolMismatch"
          };
        }
        if (typeof data.type !== "string") {
          return invalidMessage("invalidEnvelopeFields" /* InvalidEnvelopeFields */, "type must be a string");
        }
        if (!isEGameId(data.messageId)) {
          return invalidMessage("invalidEnvelopeFields" /* InvalidEnvelopeFields */, "messageId must be a valid EGame ID");
        }
        if (!isEGameIsoTimestamp(data.sentAt)) {
          return invalidMessage("invalidEnvelopeFields" /* InvalidEnvelopeFields */, "sentAt must be a canonical UTC ISO 8601 timestamp");
        }
        return {
          kind: "valid",
          message: data
        };
      };
      var validateSessionPayload = createObjectValidator({
        sessionId: validateEGameIdValue
      });
      var validatePingPongPayload = createObjectValidator({
        pingId: validateEGameIdValue
      });
      var validatePlayerBalance = createObjectValidator({
        amount: validateFiniteNumber,
        currency: validateString
      });
      var validatePlayerSettings = createObjectValidator({
        backgroundMusicVolume: validateFiniteNumber,
        soundEffectsVolume: validateFiniteNumber,
        language: validateString
      });
      var isOutcomeOdds = function isOutcomeOdds(value) {
        if (isFiniteNumber(value)) return value >= 0;
        return isObjectRecord(value) && isFiniteNumber(value.min) && isFiniteNumber(value.max) && value.min >= 0 && value.min < value.max;
      };
      var validateOutcomeOdds = function validateOutcomeOdds(value, path) {
        return validateObject(value, path, function (outcomes) {
          if (Object.prototype.toString.call(outcomes) !== "[object Object]") return path + " must be an outcome map";
          for (var _i2 = 0, _Object$entries2 = Object.entries(outcomes); _i2 < _Object$entries2.length; _i2++) {
            var _Object$entries2$_i = _Object$entries2[_i2],
              outcome = _Object$entries2$_i[0],
              odds = _Object$entries2$_i[1];
            if (!isNonEmptyString(outcome)) return path + " must use non-empty outcome keys";
            if (!isOutcomeOdds(odds)) return path + "." + outcome + " must be a non-negative multiplier or a range with 0 <= min < max";
          }
          return null;
        });
      };
      var validateBetAreaConfig = createObjectValidator({
        areaName: validateString,
        minBet: validateFiniteNumber,
        maxBet: validateFiniteNumber,
        odds: validateFiniteNumber,
        outcomeOdds: createOptionalValidator(validateOutcomeOdds)
      });
      var validateBetAreaConfigs = createArrayValidator(validateBetAreaConfig);
      var validateHostInitPayload = createObjectValidator({
        sessionId: validateEGameIdValue,
        balance: validatePlayerBalance,
        betAreas: validateBetAreaConfigs,
        playerSettings: validatePlayerSettings
      });
      var validateBalanceUpdatedPayload = createObjectValidator({
        sessionId: validateEGameIdValue,
        balance: validatePlayerBalance
      });
      var validatePlayerSettingsUpdatedPayload = createObjectValidator({
        sessionId: validateEGameIdValue,
        playerSettings: validatePlayerSettings
      });
      var E_GAME_BET_MIN_ITEMS = 1;
      var E_GAME_BET_MAX_ITEMS = 100;
      var validateBetItem = createObjectValidator({
        areaName: validateNonEmptyString,
        betPoint: validatePositiveFiniteNumber
      });
      var validateMaaResult = createObjectValidator({
        winFlag: validateString,
        robotChoice: validateString
      });
      var validateMabResult = createObjectValidator({
        outcome: createTypeValidator(mabOutcomes.join(" or "), function (value) {
          return mabOutcomes.some(function (outcome) {
            return outcome === value;
          });
        })
      });
      var validateMacDie = createTypeValidator("an integer from 1 to 6", isEGameMacDie);
      var validateMacResult = createObjectValidator({
        playerDie: validateMacDie,
        dealerDie: validateMacDie
      });
      var validateMadRank = createTypeValidator("an integer from 1 to 13", isEGameMadRank);
      var validateSuit = createTypeValidator("Spade or Heart", isEGameMadSuit);
      var validateMadResult = createObjectValidator({
        selectedSuit: validateSuit,
        spadeRank: validateMadRank,
        heartRank: validateMadRank
      });
      var validateMaeResult = function validateMaeResult(value, path) {
        return validateObject(value, path, function (_ref) {
          var element = _ref.element,
            ballColor = _ref.ballColor;
          var outcome = maeOutcomes.find(function (item) {
            return item.element === element;
          });
          if (!outcome) return path + ".element must be Gold, Wood, Water, Fire or Earth";
          return ballColor === outcome.ballColor ? null : path + ".ballColor must be " + outcome.ballColor;
        });
      };
      var validateMafResult = createObjectValidator({
        selectedSuit: validateSuit,
        winningSuit: validateSuit
      });
      var validateMagCup = createTypeValidator(magCups.join(" or "), function (value) {
        return magCups.some(function (cup) {
          return cup === value;
        });
      });
      var validateMagResult = createObjectValidator({
        selectedCup: validateMagCup,
        ballCup: validateMagCup
      });
      var validateMahResult = createObjectValidator({
        chestType: createTypeValidator(mahChestTypes.join(" or "), function (value) {
          return mahChestTypes.some(function (type) {
            return type === value;
          });
        })
      });
      var validateMaiSymbol = createTypeValidator("Symbol_1 through Symbol_7", function (value) {
        return maiSymbols.some(function (symbol) {
          return symbol === value;
        });
      });
      var validateMaiLineNumber = createTypeValidator("an integer from 1 to 3", function (value) {
        return isPositiveInteger(value) && value <= 3;
      });
      var validateMaiDimension = function validateMaiDimension(length, path) {
        return length === 3 ? null : path + " must contain exactly 3 items";
      };
      var validateMaiWinningLine = createObjectValidator({
        line: validateMaiLineNumber,
        symbol: validateMaiSymbol,
        sameSymbolLineCount: validateMaiLineNumber,
        odds: validatePositiveFiniteNumber,
        winPoint: createTypeValidator("a non-negative finite number", function (value) {
          return isFiniteNumber(value) && value >= 0;
        })
      });
      var validateMaiResult = createObjectValidator({
        rows: createArrayValidator(createArrayValidator(validateMaiSymbol, validateMaiDimension), validateMaiDimension),
        lineBetPoint: validatePositiveFiniteNumber,
        winningLines: createArrayValidator(validateMaiWinningLine, function (length, path) {
          return length > 3 ? path + " must not contain more than 3 winning lines" : null;
        })
      });
      var validateDisplayResult = createTypeValidator(displayResults.join(" or "), function (value) {
        return displayResults.some(function (result) {
          return result === value;
        });
      });
      var validateBetResult = createObjectValidator({
        gameType: validateString,
        areaName: validateString,
        odds: validateFiniteNumber,
        betPoint: validateFiniteNumber,
        validBetPoint: validateFiniteNumber,
        winPoint: validateFiniteNumber,
        winLosePoint: validateFiniteNumber,
        displayResult: createOptionalValidator(validateDisplayResult),
        maaResult: createOptionalValidator(validateMaaResult),
        mabResult: createOptionalValidator(validateMabResult),
        macResult: createOptionalValidator(validateMacResult),
        madResult: createOptionalValidator(validateMadResult),
        maeResult: createOptionalValidator(validateMaeResult),
        mafResult: createOptionalValidator(validateMafResult),
        magResult: createOptionalValidator(validateMagResult),
        mahResult: createOptionalValidator(validateMahResult),
        maiResult: createOptionalValidator(validateMaiResult)
      });
      var validateBetItems = createArrayValidator(validateBetItem, function (length, path) {
        return length < E_GAME_BET_MIN_ITEMS || length > E_GAME_BET_MAX_ITEMS ? path + " must contain between " + E_GAME_BET_MIN_ITEMS + " and " + E_GAME_BET_MAX_ITEMS + " items" : null;
      });
      var validateBetResults = createArrayValidator(validateBetResult, function (length, path) {
        return length > E_GAME_BET_MAX_ITEMS ? path + " must not contain more than " + E_GAME_BET_MAX_ITEMS + " items" : null;
      });
      var validateBetRequestPayload = createObjectValidator({
        sessionId: validateEGameIdValue,
        items: validateBetItems
      });
      var validateBetReferencePayload = createObjectValidator({
        sessionId: validateEGameIdValue,
        requestMessageId: validateEGameIdValue
      });
      var validateBetResultPayload = function validateBetResultPayload(payload, path) {
        return validateObject(payload, path, function (record) {
          var commonFieldError = validateFields(record, path, {
            sessionId: validateEGameIdValue,
            requestMessageId: validateEGameIdValue,
            isSuccess: validateBoolean
          });
          if (commonFieldError) return commonFieldError;
          if (!record.isSuccess) {
            return "results" in record ? path + ".results must be omitted when isSuccess is false" : null;
          }
          return validateBetResults(record.results, path + ".results");
        });
      };
      var HOST_MESSAGE_VALIDATORS = {
        "host.init": function hostInit(message) {
          return validateHostInitPayload(message.payload, "host.init.payload");
        },
        "host.balanceUpdated": function hostBalanceUpdated(message) {
          return validateBalanceUpdatedPayload(message.payload, "host.balanceUpdated.payload");
        },
        "host.playerSettingsUpdated": function hostPlayerSettingsUpdated(message) {
          return validatePlayerSettingsUpdatedPayload(message.payload, "host.playerSettingsUpdated.payload");
        },
        "host.betResult": function hostBetResult(message) {
          return validateBetResultPayload(message.payload, "host.betResult.payload");
        },
        "host.betResultUnavailable": function hostBetResultUnavailable(message) {
          return validateBetReferencePayload(message.payload, "host.betResultUnavailable.payload");
        },
        "host.ping": function hostPing(message) {
          return validatePingPongPayload(message.payload, "host.ping.payload");
        }
      };
      var COCOS_MESSAGE_VALIDATORS = {
        "cocos.ready": function cocosReady(message) {
          return hasPayloadProperty(message) ? "cocos.ready.payload must be omitted" : null;
        },
        "cocos.initialized": function cocosInitialized(message) {
          return validateSessionPayload(message.payload, "cocos.initialized.payload");
        },
        "cocos.toggleQuickBet": function cocosToggleQuickBet(message) {
          return validateSessionPayload(message.payload, "cocos.toggleQuickBet.payload");
        },
        "cocos.bet": function cocosBet(message) {
          return validateBetRequestPayload(message.payload, "cocos.bet.payload");
        },
        "cocos.betResultPresented": function cocosBetResultPresented(message) {
          return validateBetReferencePayload(message.payload, "cocos.betResultPresented.payload");
        },
        "cocos.pong": function cocosPong(message) {
          return validatePingPongPayload(message.payload, "cocos.pong.payload");
        }
      };
      var isSupportedMessageType = function isSupportedMessageType(validators, value) {
        return Object.keys(validators).includes(value);
      };
      var validateMessage = function validateMessage(data, expectedSender, validators) {
        var envelopeValidation = validateMessageEnvelope(data, expectedSender);
        if (envelopeValidation.kind !== "valid") return envelopeValidation;
        var message = envelopeValidation.message;
        if (!isSupportedMessageType(validators, message.type)) {
          return invalidMessage("unsupportedType" /* UnsupportedType */, "Unsupported message type \"" + message.type + "\"");
        }
        var payloadError = validators[message.type](message);
        if (payloadError) {
          return invalidMessage("invalidPayload" /* InvalidPayload */, payloadError);
        }
        return {
          kind: "valid",
          message: message
        };
      };
      var validateHostMessage = exports('validateHostMessage', function validateHostMessage(data) {
        return validateMessage(data, "host", HOST_MESSAGE_VALIDATORS);
      });
      var validateCocosMessage = exports('validateCocosMessage', function validateCocosMessage(data) {
        return validateMessage(data, "cocos", COCOS_MESSAGE_VALIDATORS);
      });
    }
  };
});

System.register("chunks:///_virtual/rollupPluginModLoBabelHelpers.js", [], function (exports) {
  return {
    execute: function () {
      exports({
        AsyncGenerator: _AsyncGenerator,
        OverloadYield: _OverloadYield,
        applyDecoratedDescriptor: _applyDecoratedDescriptor,
        arrayLikeToArray: _arrayLikeToArray,
        assertThisInitialized: _assertThisInitialized,
        asyncIterator: _asyncIterator,
        asyncToGenerator: _asyncToGenerator,
        construct: _construct,
        createClass: _createClass,
        createForOfIteratorHelperLoose: _createForOfIteratorHelperLoose,
        extends: _extends,
        getPrototypeOf: _getPrototypeOf,
        inheritsLoose: _inheritsLoose,
        initializerDefineProperty: _initializerDefineProperty,
        isNativeFunction: _isNativeFunction,
        isNativeReflectConstruct: _isNativeReflectConstruct,
        regeneratorRuntime: _regeneratorRuntime,
        setPrototypeOf: _setPrototypeOf,
        toPrimitive: _toPrimitive,
        toPropertyKey: _toPropertyKey,
        unsupportedIterableToArray: _unsupportedIterableToArray,
        wrapAsyncGenerator: _wrapAsyncGenerator,
        wrapNativeSuper: _wrapNativeSuper
      });
      function _AsyncGenerator(e) {
        var r, t;
        function resume(r, t) {
          try {
            var n = e[r](t),
              o = n.value,
              u = o instanceof _OverloadYield;
            Promise.resolve(u ? o.v : o).then(function (t) {
              if (u) {
                var i = "return" === r ? "return" : "next";
                if (!o.k || t.done) return resume(i, t);
                t = e[i](t).value;
              }
              settle(n.done ? "return" : "normal", t);
            }, function (e) {
              resume("throw", e);
            });
          } catch (e) {
            settle("throw", e);
          }
        }
        function settle(e, n) {
          switch (e) {
            case "return":
              r.resolve({
                value: n,
                done: !0
              });
              break;
            case "throw":
              r.reject(n);
              break;
            default:
              r.resolve({
                value: n,
                done: !1
              });
          }
          (r = r.next) ? resume(r.key, r.arg) : t = null;
        }
        this._invoke = function (e, n) {
          return new Promise(function (o, u) {
            var i = {
              key: e,
              arg: n,
              resolve: o,
              reject: u,
              next: null
            };
            t ? t = t.next = i : (r = t = i, resume(e, n));
          });
        }, "function" != typeof e.return && (this.return = void 0);
      }
      _AsyncGenerator.prototype["function" == typeof Symbol && Symbol.asyncIterator || "@@asyncIterator"] = function () {
        return this;
      }, _AsyncGenerator.prototype.next = function (e) {
        return this._invoke("next", e);
      }, _AsyncGenerator.prototype.throw = function (e) {
        return this._invoke("throw", e);
      }, _AsyncGenerator.prototype.return = function (e) {
        return this._invoke("return", e);
      };
      function _OverloadYield(t, e) {
        this.v = t, this.k = e;
      }
      function _asyncIterator(r) {
        var n,
          t,
          o,
          e = 2;
        for ("undefined" != typeof Symbol && (t = Symbol.asyncIterator, o = Symbol.iterator); e--;) {
          if (t && null != (n = r[t])) return n.call(r);
          if (o && null != (n = r[o])) return new AsyncFromSyncIterator(n.call(r));
          t = "@@asyncIterator", o = "@@iterator";
        }
        throw new TypeError("Object is not async iterable");
      }
      function AsyncFromSyncIterator(r) {
        function AsyncFromSyncIteratorContinuation(r) {
          if (Object(r) !== r) return Promise.reject(new TypeError(r + " is not an object."));
          var n = r.done;
          return Promise.resolve(r.value).then(function (r) {
            return {
              value: r,
              done: n
            };
          });
        }
        return AsyncFromSyncIterator = function (r) {
          this.s = r, this.n = r.next;
        }, AsyncFromSyncIterator.prototype = {
          s: null,
          n: null,
          next: function () {
            return AsyncFromSyncIteratorContinuation(this.n.apply(this.s, arguments));
          },
          return: function (r) {
            var n = this.s.return;
            return void 0 === n ? Promise.resolve({
              value: r,
              done: !0
            }) : AsyncFromSyncIteratorContinuation(n.apply(this.s, arguments));
          },
          throw: function (r) {
            var n = this.s.return;
            return void 0 === n ? Promise.reject(r) : AsyncFromSyncIteratorContinuation(n.apply(this.s, arguments));
          }
        }, new AsyncFromSyncIterator(r);
      }
      function _regeneratorRuntime() {
        /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */
        _regeneratorRuntime = exports('regeneratorRuntime', function () {
          return e;
        });
        var t,
          e = {},
          r = Object.prototype,
          n = r.hasOwnProperty,
          o = Object.defineProperty || function (t, e, r) {
            t[e] = r.value;
          },
          i = "function" == typeof Symbol ? Symbol : {},
          a = i.iterator || "@@iterator",
          c = i.asyncIterator || "@@asyncIterator",
          u = i.toStringTag || "@@toStringTag";
        function define(t, e, r) {
          return Object.defineProperty(t, e, {
            value: r,
            enumerable: !0,
            configurable: !0,
            writable: !0
          }), t[e];
        }
        try {
          define({}, "");
        } catch (t) {
          define = function (t, e, r) {
            return t[e] = r;
          };
        }
        function wrap(t, e, r, n) {
          var i = e && e.prototype instanceof Generator ? e : Generator,
            a = Object.create(i.prototype),
            c = new Context(n || []);
          return o(a, "_invoke", {
            value: makeInvokeMethod(t, r, c)
          }), a;
        }
        function tryCatch(t, e, r) {
          try {
            return {
              type: "normal",
              arg: t.call(e, r)
            };
          } catch (t) {
            return {
              type: "throw",
              arg: t
            };
          }
        }
        e.wrap = wrap;
        var h = "suspendedStart",
          l = "suspendedYield",
          f = "executing",
          s = "completed",
          y = {};
        function Generator() {}
        function GeneratorFunction() {}
        function GeneratorFunctionPrototype() {}
        var p = {};
        define(p, a, function () {
          return this;
        });
        var d = Object.getPrototypeOf,
          v = d && d(d(values([])));
        v && v !== r && n.call(v, a) && (p = v);
        var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p);
        function defineIteratorMethods(t) {
          ["next", "throw", "return"].forEach(function (e) {
            define(t, e, function (t) {
              return this._invoke(e, t);
            });
          });
        }
        function AsyncIterator(t, e) {
          function invoke(r, o, i, a) {
            var c = tryCatch(t[r], t, o);
            if ("throw" !== c.type) {
              var u = c.arg,
                h = u.value;
              return h && "object" == typeof h && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) {
                invoke("next", t, i, a);
              }, function (t) {
                invoke("throw", t, i, a);
              }) : e.resolve(h).then(function (t) {
                u.value = t, i(u);
              }, function (t) {
                return invoke("throw", t, i, a);
              });
            }
            a(c.arg);
          }
          var r;
          o(this, "_invoke", {
            value: function (t, n) {
              function callInvokeWithMethodAndArg() {
                return new e(function (e, r) {
                  invoke(t, n, e, r);
                });
              }
              return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg();
            }
          });
        }
        function makeInvokeMethod(e, r, n) {
          var o = h;
          return function (i, a) {
            if (o === f) throw new Error("Generator is already running");
            if (o === s) {
              if ("throw" === i) throw a;
              return {
                value: t,
                done: !0
              };
            }
            for (n.method = i, n.arg = a;;) {
              var c = n.delegate;
              if (c) {
                var u = maybeInvokeDelegate(c, n);
                if (u) {
                  if (u === y) continue;
                  return u;
                }
              }
              if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) {
                if (o === h) throw o = s, n.arg;
                n.dispatchException(n.arg);
              } else "return" === n.method && n.abrupt("return", n.arg);
              o = f;
              var p = tryCatch(e, r, n);
              if ("normal" === p.type) {
                if (o = n.done ? s : l, p.arg === y) continue;
                return {
                  value: p.arg,
                  done: n.done
                };
              }
              "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg);
            }
          };
        }
        function maybeInvokeDelegate(e, r) {
          var n = r.method,
            o = e.iterator[n];
          if (o === t) return r.delegate = null, "throw" === n && e.iterator.return && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y;
          var i = tryCatch(o, e.iterator, r.arg);
          if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y;
          var a = i.arg;
          return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y);
        }
        function pushTryEntry(t) {
          var e = {
            tryLoc: t[0]
          };
          1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e);
        }
        function resetTryEntry(t) {
          var e = t.completion || {};
          e.type = "normal", delete e.arg, t.completion = e;
        }
        function Context(t) {
          this.tryEntries = [{
            tryLoc: "root"
          }], t.forEach(pushTryEntry, this), this.reset(!0);
        }
        function values(e) {
          if (e || "" === e) {
            var r = e[a];
            if (r) return r.call(e);
            if ("function" == typeof e.next) return e;
            if (!isNaN(e.length)) {
              var o = -1,
                i = function next() {
                  for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next;
                  return next.value = t, next.done = !0, next;
                };
              return i.next = i;
            }
          }
          throw new TypeError(typeof e + " is not iterable");
        }
        return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", {
          value: GeneratorFunctionPrototype,
          configurable: !0
        }), o(GeneratorFunctionPrototype, "constructor", {
          value: GeneratorFunction,
          configurable: !0
        }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) {
          var e = "function" == typeof t && t.constructor;
          return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name));
        }, e.mark = function (t) {
          return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t;
        }, e.awrap = function (t) {
          return {
            __await: t
          };
        }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () {
          return this;
        }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) {
          void 0 === i && (i = Promise);
          var a = new AsyncIterator(wrap(t, r, n, o), i);
          return e.isGeneratorFunction(r) ? a : a.next().then(function (t) {
            return t.done ? t.value : a.next();
          });
        }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () {
          return this;
        }), define(g, "toString", function () {
          return "[object Generator]";
        }), e.keys = function (t) {
          var e = Object(t),
            r = [];
          for (var n in e) r.push(n);
          return r.reverse(), function next() {
            for (; r.length;) {
              var t = r.pop();
              if (t in e) return next.value = t, next.done = !1, next;
            }
            return next.done = !0, next;
          };
        }, e.values = values, Context.prototype = {
          constructor: Context,
          reset: function (e) {
            if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t);
          },
          stop: function () {
            this.done = !0;
            var t = this.tryEntries[0].completion;
            if ("throw" === t.type) throw t.arg;
            return this.rval;
          },
          dispatchException: function (e) {
            if (this.done) throw e;
            var r = this;
            function handle(n, o) {
              return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o;
            }
            for (var o = this.tryEntries.length - 1; o >= 0; --o) {
              var i = this.tryEntries[o],
                a = i.completion;
              if ("root" === i.tryLoc) return handle("end");
              if (i.tryLoc <= this.prev) {
                var c = n.call(i, "catchLoc"),
                  u = n.call(i, "finallyLoc");
                if (c && u) {
                  if (this.prev < i.catchLoc) return handle(i.catchLoc, !0);
                  if (this.prev < i.finallyLoc) return handle(i.finallyLoc);
                } else if (c) {
                  if (this.prev < i.catchLoc) return handle(i.catchLoc, !0);
                } else {
                  if (!u) throw new Error("try statement without catch or finally");
                  if (this.prev < i.finallyLoc) return handle(i.finallyLoc);
                }
              }
            }
          },
          abrupt: function (t, e) {
            for (var r = this.tryEntries.length - 1; r >= 0; --r) {
              var o = this.tryEntries[r];
              if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
                var i = o;
                break;
              }
            }
            i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null);
            var a = i ? i.completion : {};
            return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a);
          },
          complete: function (t, e) {
            if ("throw" === t.type) throw t.arg;
            return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y;
          },
          finish: function (t) {
            for (var e = this.tryEntries.length - 1; e >= 0; --e) {
              var r = this.tryEntries[e];
              if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y;
            }
          },
          catch: function (t) {
            for (var e = this.tryEntries.length - 1; e >= 0; --e) {
              var r = this.tryEntries[e];
              if (r.tryLoc === t) {
                var n = r.completion;
                if ("throw" === n.type) {
                  var o = n.arg;
                  resetTryEntry(r);
                }
                return o;
              }
            }
            throw new Error("illegal catch attempt");
          },
          delegateYield: function (e, r, n) {
            return this.delegate = {
              iterator: values(e),
              resultName: r,
              nextLoc: n
            }, "next" === this.method && (this.arg = t), y;
          }
        }, e;
      }
      function _wrapAsyncGenerator(fn) {
        return function () {
          return new _AsyncGenerator(fn.apply(this, arguments));
        };
      }
      function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
        try {
          var info = gen[key](arg);
          var value = info.value;
        } catch (error) {
          reject(error);
          return;
        }
        if (info.done) {
          resolve(value);
        } else {
          Promise.resolve(value).then(_next, _throw);
        }
      }
      function _asyncToGenerator(fn) {
        return function () {
          var self = this,
            args = arguments;
          return new Promise(function (resolve, reject) {
            var gen = fn.apply(self, args);
            function _next(value) {
              asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
            }
            function _throw(err) {
              asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
            }
            _next(undefined);
          });
        };
      }
      function _defineProperties(target, props) {
        for (var i = 0; i < props.length; i++) {
          var descriptor = props[i];
          descriptor.enumerable = descriptor.enumerable || false;
          descriptor.configurable = true;
          if ("value" in descriptor) descriptor.writable = true;
          Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
        }
      }
      function _createClass(Constructor, protoProps, staticProps) {
        if (protoProps) _defineProperties(Constructor.prototype, protoProps);
        if (staticProps) _defineProperties(Constructor, staticProps);
        Object.defineProperty(Constructor, "prototype", {
          writable: false
        });
        return Constructor;
      }
      function _extends() {
        _extends = exports('extends', Object.assign ? Object.assign.bind() : function (target) {
          for (var i = 1; i < arguments.length; i++) {
            var source = arguments[i];
            for (var key in source) {
              if (Object.prototype.hasOwnProperty.call(source, key)) {
                target[key] = source[key];
              }
            }
          }
          return target;
        });
        return _extends.apply(this, arguments);
      }
      function _inheritsLoose(subClass, superClass) {
        subClass.prototype = Object.create(superClass.prototype);
        subClass.prototype.constructor = subClass;
        _setPrototypeOf(subClass, superClass);
      }
      function _getPrototypeOf(o) {
        _getPrototypeOf = exports('getPrototypeOf', Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) {
          return o.__proto__ || Object.getPrototypeOf(o);
        });
        return _getPrototypeOf(o);
      }
      function _setPrototypeOf(o, p) {
        _setPrototypeOf = exports('setPrototypeOf', Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) {
          o.__proto__ = p;
          return o;
        });
        return _setPrototypeOf(o, p);
      }
      function _isNativeReflectConstruct() {
        if (typeof Reflect === "undefined" || !Reflect.construct) return false;
        if (Reflect.construct.sham) return false;
        if (typeof Proxy === "function") return true;
        try {
          Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
          return true;
        } catch (e) {
          return false;
        }
      }
      function _construct(Parent, args, Class) {
        if (_isNativeReflectConstruct()) {
          _construct = exports('construct', Reflect.construct.bind());
        } else {
          _construct = exports('construct', function _construct(Parent, args, Class) {
            var a = [null];
            a.push.apply(a, args);
            var Constructor = Function.bind.apply(Parent, a);
            var instance = new Constructor();
            if (Class) _setPrototypeOf(instance, Class.prototype);
            return instance;
          });
        }
        return _construct.apply(null, arguments);
      }
      function _isNativeFunction(fn) {
        return Function.toString.call(fn).indexOf("[native code]") !== -1;
      }
      function _wrapNativeSuper(Class) {
        var _cache = typeof Map === "function" ? new Map() : undefined;
        _wrapNativeSuper = exports('wrapNativeSuper', function _wrapNativeSuper(Class) {
          if (Class === null || !_isNativeFunction(Class)) return Class;
          if (typeof Class !== "function") {
            throw new TypeError("Super expression must either be null or a function");
          }
          if (typeof _cache !== "undefined") {
            if (_cache.has(Class)) return _cache.get(Class);
            _cache.set(Class, Wrapper);
          }
          function Wrapper() {
            return _construct(Class, arguments, _getPrototypeOf(this).constructor);
          }
          Wrapper.prototype = Object.create(Class.prototype, {
            constructor: {
              value: Wrapper,
              enumerable: false,
              writable: true,
              configurable: true
            }
          });
          return _setPrototypeOf(Wrapper, Class);
        });
        return _wrapNativeSuper(Class);
      }
      function _assertThisInitialized(self) {
        if (self === void 0) {
          throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        }
        return self;
      }
      function _unsupportedIterableToArray(o, minLen) {
        if (!o) return;
        if (typeof o === "string") return _arrayLikeToArray(o, minLen);
        var n = Object.prototype.toString.call(o).slice(8, -1);
        if (n === "Object" && o.constructor) n = o.constructor.name;
        if (n === "Map" || n === "Set") return Array.from(o);
        if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
      }
      function _arrayLikeToArray(arr, len) {
        if (len == null || len > arr.length) len = arr.length;
        for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
        return arr2;
      }
      function _createForOfIteratorHelperLoose(o, allowArrayLike) {
        var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"];
        if (it) return (it = it.call(o)).next.bind(it);
        if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") {
          if (it) o = it;
          var i = 0;
          return function () {
            if (i >= o.length) return {
              done: true
            };
            return {
              done: false,
              value: o[i++]
            };
          };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      function _toPrimitive(input, hint) {
        if (typeof input !== "object" || input === null) return input;
        var prim = input[Symbol.toPrimitive];
        if (prim !== undefined) {
          var res = prim.call(input, hint || "default");
          if (typeof res !== "object") return res;
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return (hint === "string" ? String : Number)(input);
      }
      function _toPropertyKey(arg) {
        var key = _toPrimitive(arg, "string");
        return typeof key === "symbol" ? key : String(key);
      }
      function _initializerDefineProperty(target, property, descriptor, context) {
        if (!descriptor) return;
        Object.defineProperty(target, property, {
          enumerable: descriptor.enumerable,
          configurable: descriptor.configurable,
          writable: descriptor.writable,
          value: descriptor.initializer ? descriptor.initializer.call(context) : void 0
        });
      }
      function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) {
        var desc = {};
        Object.keys(descriptor).forEach(function (key) {
          desc[key] = descriptor[key];
        });
        desc.enumerable = !!desc.enumerable;
        desc.configurable = !!desc.configurable;
        if ('value' in desc || desc.initializer) {
          desc.writable = true;
        }
        desc = decorators.slice().reverse().reduce(function (desc, decorator) {
          return decorator(target, property, desc) || desc;
        }, desc);
        if (context && desc.initializer !== void 0) {
          desc.value = desc.initializer ? desc.initializer.call(context) : void 0;
          desc.initializer = undefined;
        }
        if (desc.initializer === void 0) {
          Object.defineProperty(target, property, desc);
          desc = null;
        }
        return desc;
      }
    }
  };
});

} }; });