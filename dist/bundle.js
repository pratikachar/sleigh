(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // phaser-shim.cjs
  var require_phaser_shim = __commonJS({
    "phaser-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context, once) {
        this.fn = fn;
        this.context = context;
        this.once = once || false;
      }
      function addListener(emitter, event, fn, context, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
        else emitter._events[evt] = [emitter._events[evt], listener];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context) {
        return addListener(this, event, fn, context, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context) {
        return addListener(this, event, fn, context, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
    }
  });

  // ../../../../../Desktop/myapp/sleigh/src/main.ts
  var import_phaser2 = __toESM(require_phaser_shim());

  // ../../../../../Desktop/myapp/sleigh/src/scenes/GameScene.ts
  var import_phaser = __toESM(require_phaser_shim());

  // node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // node_modules/@pillowfort/web-kit/platform.ts
  var HOST_STORAGE_TIMEOUT_MS = 2e3;
  var timedOutStorages = /* @__PURE__ */ new WeakSet();
  function getPillowfort() {
    return globalThis.pillowfort;
  }
  function callHostStorage(storage, fn) {
    if (timedOutStorages.has(storage)) {
      return Promise.reject(new Error("Host storage timed out"));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        timedOutStorages.add(storage);
        console.warn(
          "[web-kit] host storage timed out; falling back to localStorage for this session."
        );
        reject(new Error("Host storage timed out"));
      }, HOST_STORAGE_TIMEOUT_MS);
      Promise.resolve().then(fn).then(
        (value) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            resolve(value);
          }
        },
        (err) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            reject(err);
          }
        }
      );
    });
  }
  function readLocalStorage(key, defaultValue) {
    try {
      const raw = globalThis.localStorage?.getItem(key);
      if (raw === null || raw === void 0) return defaultValue;
      return JSON.parse(raw);
    } catch {
      return defaultValue;
    }
  }
  function writeLocalStorage(key, value) {
    try {
      if (value === void 0) {
        globalThis.localStorage?.removeItem(key);
        return;
      }
      const serialized = JSON.stringify(value);
      if (serialized !== void 0) {
        globalThis.localStorage?.setItem(key, serialized);
      }
    } catch {
    }
  }
  async function loadState(key, defaultValue) {
    const storage = getPillowfort()?.storage;
    if (storage?.get) {
      try {
        const value = await callHostStorage(
          storage,
          () => storage.get(key, defaultValue)
        );
        return value === null || value === void 0 ? defaultValue : value;
      } catch {
      }
    }
    return readLocalStorage(key, defaultValue);
  }
  async function saveState(key, value) {
    const storage = getPillowfort()?.storage;
    if (storage?.set) {
      try {
        return await callHostStorage(storage, () => storage.set(key, value));
      } catch {
      }
    }
    writeLocalStorage(key, value);
    return value;
  }
  function mirrorAutoSaveToLocalStorage(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      writeLocalStorage(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      for (const [k, v] of Object.entries(data)) {
        if (v !== void 0) writeLocalStorage(k, v);
      }
    }
  }
  async function persistAutoSaveResult(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      await saveState(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      await Promise.all(
        Object.entries(data).filter(([, v]) => v !== void 0).map(([k, v]) => saveState(k, v))
      );
    }
  }
  function registerAutoSave(callback, options = {}) {
    const storage = getPillowfort()?.storage;
    if (storage?.onAutoSave && !timedOutStorages.has(storage)) {
      return storage.onAutoSave(async (reason) => {
        const data = await callback(reason);
        if (timedOutStorages.has(storage)) {
          await persistAutoSaveResult(data, options);
          return void 0;
        }
        mirrorAutoSaveToLocalStorage(data, options);
        return data;
      }, options);
    }
    let disposed = false;
    const run = async (reason) => {
      if (disposed) return;
      try {
        const data = await callback(reason);
        await persistAutoSaveResult(data, options);
      } catch (error) {
        console.error("[web-kit] auto-save:", error);
      }
    };
    const abort = new AbortController();
    const listenerOpts = { signal: abort.signal };
    const doc = globalThis.document;
    const win = globalThis.window;
    doc?.addEventListener(
      "visibilitychange",
      () => {
        if (doc?.visibilityState === "hidden") void run("visibilitychange");
      },
      listenerOpts
    );
    win?.addEventListener("pagehide", () => void run("pagehide"), listenerOpts);
    const rawInterval = options.intervalMs ?? 1e4;
    let timer = null;
    if (Number.isFinite(rawInterval) && rawInterval > 0) {
      const clampedMs = Math.max(1e3, rawInterval);
      timer = setInterval(() => void run("interval"), clampedMs);
    }
    return () => {
      disposed = true;
      abort.abort();
      if (timer !== null) clearInterval(timer);
    };
  }

  // node_modules/@pillowfort/web-kit/audio.ts
  function clamp01(v) {
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
  }
  async function readSavedMute(key) {
    const val = await loadState(key, null);
    return typeof val === "boolean" ? val : null;
  }
  function writeSavedMute(key, muted) {
    void saveState(key, muted);
  }
  function createAudio(options = {}) {
    let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
    let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
    let muted = Boolean(options.muted ?? false);
    const muteStorageKey = options.muteStorageKey;
    const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
    const now = options.now ?? (() => performance.now());
    let ctx = null;
    let masterGain = null;
    let bgmGain = null;
    let sfxGain = null;
    let disposed = false;
    let muteExplicitlySet = false;
    const rawBytes = /* @__PURE__ */ new Map();
    const decoded = /* @__PURE__ */ new Map();
    const pendingLoads = /* @__PURE__ */ new Map();
    const registeredKeys = /* @__PURE__ */ new Set();
    const pendingDecodes = /* @__PURE__ */ new Map();
    const lastSfxAt = /* @__PURE__ */ new Map();
    let currentBgm = null;
    let pendingBgm = null;
    let loadingBgmKey = null;
    let bgmGeneration = 0;
    if (muteStorageKey) {
      void readSavedMute(muteStorageKey).then((saved) => {
        if (!disposed && !muteExplicitlySet && saved !== null) {
          muted = saved;
          syncGains();
        }
      });
    }
    function syncGains() {
      if (masterGain) masterGain.gain.value = muted ? 0 : 1;
      if (bgmGain) bgmGain.gain.value = bgmVolume;
      if (sfxGain) sfxGain.gain.value = sfxVolume;
    }
    function ensureContext() {
      if (disposed) return null;
      if (ctx) return ctx;
      const ctor = options.createContext ?? (() => {
        const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
        if (!AudioCtx) throw new Error("AudioContext unavailable");
        return new AudioCtx();
      });
      try {
        ctx = ctor();
        masterGain = ctx.createGain();
        bgmGain = ctx.createGain();
        sfxGain = ctx.createGain();
        bgmGain.connect(masterGain);
        sfxGain.connect(masterGain);
        masterGain.connect(ctx.destination);
        syncGains();
        return ctx;
      } catch {
        ctx = null;
        return null;
      }
    }
    async function fetchBytes(url) {
      try {
        const res = await fetch(String(url));
        if (!res.ok) return null;
        return await res.arrayBuffer();
      } catch {
        return null;
      }
    }
    async function resolveBuffer(keyOrUrl) {
      if (disposed) return null;
      const cached = decoded.get(keyOrUrl);
      if (cached) return cached;
      const inflight = pendingDecodes.get(keyOrUrl);
      if (inflight) return inflight;
      const task = (async () => {
        try {
          const pendingLoad = pendingLoads.get(keyOrUrl);
          if (pendingLoad) {
            await pendingLoad;
            if (disposed) return null;
            const afterLoad = decoded.get(keyOrUrl);
            if (afterLoad) return afterLoad;
          }
          const audioCtx = ensureContext();
          if (!audioCtx) return null;
          let bytes = rawBytes.get(keyOrUrl);
          if (!bytes) {
            if (registeredKeys.has(keyOrUrl)) return null;
            const fetched = await fetchBytes(keyOrUrl);
            if (!fetched || disposed) return null;
            bytes = fetched;
          }
          const buf = await audioCtx.decodeAudioData(bytes.slice(0));
          if (disposed) return null;
          rawBytes.delete(keyOrUrl);
          decoded.set(keyOrUrl, buf);
          return buf;
        } catch {
          rawBytes.delete(keyOrUrl);
          return null;
        } finally {
          pendingDecodes.delete(keyOrUrl);
        }
      })();
      pendingDecodes.set(keyOrUrl, task);
      return task;
    }
    function stopBgm(fadeMs = 0) {
      bgmGeneration++;
      pendingBgm = null;
      loadingBgmKey = null;
      if (!currentBgm) return;
      const active = currentBgm;
      currentBgm = null;
      try {
        if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          active.gain.gain.cancelScheduledValues?.(t);
          active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
          active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
          active.source.stop(t + fadeMs / 1e3);
        } else {
          active.source.stop();
        }
      } catch {
      }
    }
    function startBgmNow(key, opts, gen) {
      loadingBgmKey = key;
      void resolveBuffer(key).then((buffer) => {
        if (gen === bgmGeneration && loadingBgmKey === key) {
          loadingBgmKey = null;
        }
        if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
          return;
        }
        if (ctx.state === "suspended") {
          pendingBgm = { key, opts };
          return;
        }
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        const targetVol = clamp01(opts.volume ?? 1);
        source.buffer = buffer;
        source.loop = opts.loop ?? true;
        source.connect(gain);
        gain.connect(bgmGain);
        const fadeMs = Math.max(0, opts.fadeMs ?? 0);
        if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          gain.gain.setValueAtTime?.(0, t);
          gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
        } else {
          gain.gain.value = targetVol;
        }
        source.onended = () => {
          if (currentBgm?.source === source) {
            currentBgm = null;
          }
        };
        source.start();
        currentBgm = { key, source, gain };
      });
    }
    function playBgm(keyOrUrl, opts = {}) {
      if (disposed) return;
      if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
      stopBgm(opts.fadeMs ?? 0);
      const gen = ++bgmGeneration;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended") {
        pendingBgm = { key: keyOrUrl, opts };
        return;
      }
      startBgmNow(keyOrUrl, opts, gen);
    }
    async function unlock() {
      if (disposed) return;
      const audioCtx = ensureContext();
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") {
        try {
          await audioCtx.resume();
        } catch {
          return;
        }
      }
      if (audioCtx.state === "running") {
        abort.abort();
        if (pendingBgm && !disposed) {
          const { key, opts } = pendingBgm;
          pendingBgm = null;
          startBgmNow(key, opts, bgmGeneration);
        }
      }
    }
    const abort = new AbortController();
    const win = globalThis.window;
    if (win?.addEventListener) {
      const onGesture = () => {
        void unlock();
      };
      win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
      win.addEventListener("keydown", onGesture, { signal: abort.signal });
    }
    return {
      get context() {
        return ctx;
      },
      get bgmGain() {
        return bgmGain;
      },
      get sfxGain() {
        return sfxGain;
      },
      unlock,
      async load(tracks) {
        if (disposed) return { loaded: [], failed: Object.keys(tracks) };
        const loaded = [];
        const failed = [];
        await Promise.all(
          Object.entries(tracks).map(([key, url]) => {
            registeredKeys.add(key);
            const task = (async () => {
              const bytes = await fetchBytes(url);
              if (!bytes || disposed) {
                failed.push(key);
                return;
              }
              if (ctx) {
                try {
                  const buf = await ctx.decodeAudioData(bytes.slice(0));
                  if (disposed) {
                    failed.push(key);
                    return;
                  }
                  decoded.set(key, buf);
                  loaded.push(key);
                  return;
                } catch {
                  failed.push(key);
                  return;
                }
              }
              rawBytes.set(key, bytes);
              loaded.push(key);
            })();
            const tracked = task.finally(() => {
              if (pendingLoads.get(key) === tracked) {
                pendingLoads.delete(key);
              }
            });
            pendingLoads.set(key, tracked);
            return tracked;
          })
        );
        return { loaded, failed };
      },
      playBgm,
      stopBgm,
      playSfx(keyOrUrl, opts = {}) {
        if (disposed || muted) return;
        const audioCtx = ensureContext();
        if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
        const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
        const t = now();
        const prev = lastSfxAt.get(keyOrUrl);
        if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
        lastSfxAt.set(keyOrUrl, t);
        void resolveBuffer(keyOrUrl).then((buffer) => {
          if (disposed || muted || !buffer || !ctx || !sfxGain) return;
          const source = ctx.createBufferSource();
          const gain = ctx.createGain();
          source.buffer = buffer;
          const baseRate = opts.rate ?? 1;
          const jitter = opts.jitter ?? 0;
          if (source.playbackRate) {
            source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
          }
          gain.gain.value = clamp01(opts.volume ?? 1);
          source.connect(gain);
          gain.connect(sfxGain);
          source.start();
        });
      },
      setMuted(next) {
        muteExplicitlySet = true;
        muted = Boolean(next);
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      },
      toggleMute() {
        muteExplicitlySet = true;
        muted = !muted;
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
        return muted;
      },
      isMuted: () => muted,
      setBgmVolume(volume) {
        bgmVolume = clamp01(volume);
        syncGains();
      },
      setSfxVolume(volume) {
        sfxVolume = clamp01(volume);
        syncGains();
      },
      dispose() {
        disposed = true;
        stopBgm();
        abort.abort();
        const toClose = ctx;
        ctx = null;
        masterGain = null;
        bgmGain = null;
        sfxGain = null;
        void toClose?.close?.().catch(() => {
        });
      }
    };
  }

  // ../../../../../Desktop/myapp/sleigh/src/audio.ts
  var FestiveAudio = class {
    constructor() {
      __publicField(this, "manager");
      __publicField(this, "bgmLoaded", false);
      __publicField(this, "bgmStarted", false);
      this.manager = createAudio({
        bgmVolume: 0.42,
        sfxVolume: 0.72,
        muteStorageKey: "sleigh_dash_muted",
        defaultSfxMinGapMs: 35
      });
    }
    async preload() {
      try {
        const res = await this.manager.load({
          bgm: "assets/audio/bgm_festive.mp3"
        });
        this.bgmLoaded = res.loaded.includes("bgm");
      } catch {
        this.bgmLoaded = false;
      }
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (this.bgmLoaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.42, fadeMs: 600 });
      }
    }
    isMuted() {
      return this.manager.isMuted();
    }
    toggleMute() {
      this.manager.unlock();
      this.manager.toggleMute();
      if (!this.manager.isMuted() && this.bgmLoaded && !this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.42, fadeMs: 400 });
      }
      return this.manager.isMuted();
    }
    getCtxAndBus() {
      if (this.manager.isMuted()) return null;
      const ctx = this.manager.context;
      const bus = this.manager.sfxGain;
      if (!ctx || !bus || ctx.state !== "running") return null;
      return { ctx, bus };
    }
    playBellTone(ctx, bus, freq, startTime, duration, gainPeak, type = "triangle") {
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(freq * 2, startTime);
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.28, startTime);
      gain.gain.setValueAtTime(1e-4, startTime);
      gain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.012);
      gain.gain.exponentialRampToValueAtTime(1e-4, startTime + duration);
      osc.connect(gain);
      osc2.connect(g2);
      g2.connect(gain);
      gain.connect(bus);
      osc.start(startTime);
      osc2.start(startTime);
      osc.stop(startTime + duration + 0.02);
      osc2.stop(startTime + duration + 0.02);
    }
    getNoiseBuffer(ctx, durationSec) {
      const bufSize = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
      const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buffer;
    }
    /**
     * Synthesizes a crisp cluster of metallic sleigh bells (jingle shake):
     * high-frequency inharmonic bell partials + bright metallic rattle transient.
     */
    playJingleShake(ctx, bus, startTime, intensity = 1, pitchScale = 1) {
      const partials = [2793.83, 3520, 4186.01, 5274.04];
      for (let i = 0; i < partials.length; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t0 = startTime + i * 8e-3;
        const dur = 0.09 + i * 0.015;
        osc.type = i % 2 === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(partials[i] * pitchScale * (0.985 + Math.random() * 0.03), t0);
        const peak = (0.045 - i * 7e-3) * intensity;
        gain.gain.setValueAtTime(1e-4, t0);
        gain.gain.linearRampToValueAtTime(Math.max(4e-3, peak), t0 + 5e-3);
        gain.gain.exponentialRampToValueAtTime(1e-4, t0 + dur);
        osc.connect(gain);
        gain.connect(bus);
        osc.start(t0);
        osc.stop(t0 + dur + 0.015);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = this.getNoiseBuffer(ctx, 0.075);
      const hp = ctx.createBiquadFilter();
      hp.type = "bandpass";
      hp.frequency.setValueAtTime(6200 * pitchScale, startTime);
      hp.Q.setValueAtTime(2.8, startTime);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(1e-4, startTime);
      nGain.gain.linearRampToValueAtTime(0.075 * intensity, startTime + 6e-3);
      nGain.gain.exponentialRampToValueAtTime(1e-4, startTime + 0.07);
      noise.connect(hp);
      hp.connect(nGain);
      nGain.connect(bus);
      noise.start(startTime);
      noise.stop(startTime + 0.08);
    }
    playDrop() {
      const ab = this.getCtxAndBus();
      if (!ab) return;
      const { ctx, bus } = ab;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.14);
      gain.gain.setValueAtTime(1e-4, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.014);
      gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.16);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.18);
      this.playBellTone(ctx, bus, 1567.98, now, 0.11, 0.075, "sine");
      this.playBellTone(ctx, bus, 2093, now + 0.032, 0.12, 0.065, "sine");
      this.playJingleShake(ctx, bus, now + 0.01, 0.65, 1.05);
    }
    playDeliver(combo) {
      const ab = this.getCtxAndBus();
      if (!ab) return;
      const { ctx, bus } = ab;
      const now = ctx.currentTime;
      const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
      const idx = Math.min(Math.max(0, combo - 1), scale.length - 1);
      const root = scale[idx];
      const pitchBoost = 1 + Math.min(combo - 1, 6) * 0.045;
      this.playJingleShake(ctx, bus, now, 0.95, pitchBoost);
      this.playJingleShake(ctx, bus, now + 0.085, 0.78, pitchBoost * 1.08);
      this.playBellTone(ctx, bus, root, now, 0.3, 0.19, "triangle");
      this.playBellTone(ctx, bus, root * 1.25, now + 0.06, 0.32, 0.16, "triangle");
      if (combo >= 2) {
        this.playBellTone(ctx, bus, root * 1.5, now + 0.12, 0.36, 0.17, "triangle");
      }
      if (combo >= 4) {
        this.playBellTone(ctx, bus, root * 2, now + 0.18, 0.42, 0.15, "sine");
        this.playJingleShake(ctx, bus, now + 0.17, 0.85, pitchBoost * 1.15);
      }
    }
    playMiss() {
      const ab = this.getCtxAndBus();
      if (!ab) return;
      const { ctx, bus } = ab;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.15);
      gain.gain.setValueAtTime(1e-4, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.16);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.18);
    }
    playHit() {
      const ab = this.getCtxAndBus();
      if (!ab) return;
      const { ctx, bus } = ab;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.24);
      gain.gain.setValueAtTime(1e-4, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.26);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.28);
      const noise = ctx.createBufferSource();
      noise.buffer = this.getNoiseBuffer(ctx, 0.14);
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.16, now);
      nGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.14);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(bus);
      noise.start(now);
    }
    playShieldBash() {
      const ab = this.getCtxAndBus();
      if (!ab) return;
      const { ctx, bus } = ab;
      const now = ctx.currentTime;
      this.playBellTone(ctx, bus, 880, now, 0.2, 0.18, "sine");
      this.playBellTone(ctx, bus, 1318.5, now + 0.05, 0.24, 0.16, "triangle");
      this.playJingleShake(ctx, bus, now + 0.02, 0.7, 1.1);
    }
    playPowerUp(type) {
      const ab = this.getCtxAndBus();
      if (!ab) return;
      const { ctx, bus } = ab;
      const now = ctx.currentTime;
      const notes = type === "shield" ? [523.25, 659.25, 783.99, 1046.5, 1318.51] : [587.33, 739.99, 880, 1174.66, 1479.98];
      notes.forEach((f, i) => {
        this.playBellTone(ctx, bus, f, now + i * 0.052, 0.28, 0.16, "triangle");
      });
      this.playJingleShake(ctx, bus, now + 0.02, 0.85, 0.96);
      this.playJingleShake(ctx, bus, now + 0.12, 0.95, 1.08);
      this.playJingleShake(ctx, bus, now + 0.22, 0.8, 1.18);
    }
    playTurboBoost() {
      const ab = this.getCtxAndBus();
      if (!ab) return;
      const { ctx, bus } = ab;
      const now = ctx.currentTime;
      const noise = ctx.createBufferSource();
      noise.buffer = this.getNoiseBuffer(ctx, 0.42);
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(340, now);
      filter.frequency.exponentialRampToValueAtTime(2800, now + 0.22);
      filter.frequency.exponentialRampToValueAtTime(900, now + 0.4);
      filter.Q.setValueAtTime(1.6, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(1e-3, now);
      nGain.gain.linearRampToValueAtTime(0.26, now + 0.05);
      nGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.42);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(bus);
      noise.start(now);
      const sweep = ctx.createOscillator();
      const sGain = ctx.createGain();
      sweep.type = "sawtooth";
      sweep.frequency.setValueAtTime(180, now);
      sweep.frequency.exponentialRampToValueAtTime(740, now + 0.2);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(1600, now);
      sGain.gain.setValueAtTime(1e-3, now);
      sGain.gain.linearRampToValueAtTime(0.12, now + 0.03);
      sGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.26);
      sweep.connect(lp);
      lp.connect(sGain);
      sGain.connect(bus);
      sweep.start(now);
      sweep.stop(now + 0.28);
      this.playJingleShake(ctx, bus, now, 1.1, 1);
      this.playJingleShake(ctx, bus, now + 0.08, 1.05, 1.12);
      this.playJingleShake(ctx, bus, now + 0.16, 0.95, 1.24);
      this.playBellTone(ctx, bus, 783.99, now, 0.22, 0.15, "triangle");
      this.playBellTone(ctx, bus, 1046.5, now + 0.06, 0.26, 0.17, "triangle");
      this.playBellTone(ctx, bus, 1567.98, now + 0.12, 0.3, 0.15, "sine");
    }
    playTurboSmash() {
      const ab = this.getCtxAndBus();
      if (!ab) return;
      const { ctx, bus } = ab;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(64, now + 0.16);
      gain.gain.setValueAtTime(1e-3, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.18);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.2);
      const noise = ctx.createBufferSource();
      noise.buffer = this.getNoiseBuffer(ctx, 0.16);
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(2400, now);
      bp.Q.setValueAtTime(1.4, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.2, now);
      nGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.15);
      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(bus);
      noise.start(now);
      this.playBellTone(ctx, bus, 1046.5, now + 0.02, 0.22, 0.15, "triangle");
      this.playBellTone(ctx, bus, 1567.98, now + 0.06, 0.26, 0.14, "sine");
      this.playJingleShake(ctx, bus, now + 0.02, 0.9, 1.15);
    }
    playWindGust() {
      const ab = this.getCtxAndBus();
      if (!ab) return;
      const { ctx, bus } = ab;
      const now = ctx.currentTime;
      const noise = ctx.createBufferSource();
      noise.buffer = this.getNoiseBuffer(ctx, 0.36);
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(650, now);
      filter.frequency.exponentialRampToValueAtTime(1650, now + 0.18);
      filter.frequency.exponentialRampToValueAtTime(520, now + 0.35);
      filter.Q.setValueAtTime(3.2, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(1e-4, now);
      nGain.gain.linearRampToValueAtTime(0.11, now + 0.07);
      nGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.35);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(bus);
      noise.start(now);
    }
    playMilestoneFanfare() {
      const ab = this.getCtxAndBus();
      if (!ab) return;
      const { ctx, bus } = ab;
      const now = ctx.currentTime;
      const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
      fanfare.forEach((freq, i) => {
        const t = now + i * 0.075;
        this.playBellTone(ctx, bus, freq, t, 0.36 + i * 0.04, 0.19, i >= 4 ? "sine" : "triangle");
      });
      const chordTime = now + 0.42;
      this.playBellTone(ctx, bus, 523.25, chordTime, 0.55, 0.14, "triangle");
      this.playBellTone(ctx, bus, 783.99, chordTime, 0.55, 0.14, "triangle");
      this.playBellTone(ctx, bus, 1046.5, chordTime, 0.62, 0.17, "sine");
      this.playJingleShake(ctx, bus, now + 0.02, 1, 1);
      this.playJingleShake(ctx, bus, now + 0.18, 1.05, 1.12);
      this.playJingleShake(ctx, bus, now + 0.36, 1.15, 1.22);
    }
    playElfChime() {
      const ab = this.getCtxAndBus();
      if (!ab) return;
      const { ctx, bus } = ab;
      const now = ctx.currentTime;
      this.playBellTone(ctx, bus, 1174.66, now, 0.14, 0.12, "sine");
      this.playBellTone(ctx, bus, 1567.98, now + 0.045, 0.18, 0.13, "sine");
      this.playBellTone(ctx, bus, 2093, now + 0.095, 0.22, 0.1, "triangle");
      this.playJingleShake(ctx, bus, now + 0.02, 0.55, 1.25);
    }
    playUiClick() {
      const ab = this.getCtxAndBus();
      if (!ab) return;
      const { ctx, bus } = ab;
      this.playBellTone(ctx, bus, 987.77, ctx.currentTime, 0.12, 0.12, "triangle");
    }
    playGameOver() {
      const ab = this.getCtxAndBus();
      if (!ab) return;
      const { ctx, bus } = ab;
      const now = ctx.currentTime;
      const notes = [659.25, 587.33, 523.25, 392];
      notes.forEach((f, i) => {
        this.playBellTone(ctx, bus, f, now + i * 0.13, 0.36, 0.16, "triangle");
      });
    }
  };
  var festiveAudio = new FestiveAudio();

  // ../../../../../Desktop/myapp/sleigh/src/storage.ts
  var HIGH_SCORE_KEY = "sleigh_dash_high_score";
  var cachedHighScore = 0;
  async function initHighScore() {
    try {
      const raw = await loadState(HIGH_SCORE_KEY, 0);
      cachedHighScore = Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 0;
    } catch {
      cachedHighScore = 0;
    }
    return cachedHighScore;
  }
  function getCachedHighScore() {
    return cachedHighScore;
  }
  async function persistHighScore(score) {
    const clean = Number.isFinite(score) ? Math.max(0, Math.floor(score)) : 0;
    if (clean > cachedHighScore) {
      cachedHighScore = clean;
      try {
        await saveState(HIGH_SCORE_KEY, cachedHighScore);
      } catch {
      }
      return true;
    }
    return false;
  }
  function setupAutoSave(getScore) {
    return registerAutoSave(
      () => {
        const current = Math.max(cachedHighScore, Math.floor(getScore()));
        cachedHighScore = current;
        return { [HIGH_SCORE_KEY]: current };
      },
      { intervalMs: 12e3 }
    );
  }

  // ../../../../../Desktop/myapp/sleigh/src/scenes/GameScene.ts
  var gameEvents = new eventemitter3_default();
  var CHIMNEY_OFFSETS = {
    a: { dx: 337 - 256, dy: 196 - 512 },
    // +81, -316
    b: { dx: 211 - 256, dy: 222 - 512 }
    // -45, -290
  };
  var GameScene = class extends import_phaser.default.Scene {
    constructor() {
      super("GameScene");
      __publicField(this, "TURBO_DURATION", 2.6);
      __publicField(this, "TURBO_RECHARGE_PER_SEC", 10.5);
      // Viewport & responsive metrics
      __publicField(this, "viewW", 1280);
      __publicField(this, "viewH", 720);
      __publicField(this, "s", 1);
      // uniform world scale factor
      __publicField(this, "groundY", 700);
      __publicField(this, "sleighX", 220);
      __publicField(this, "currentSleighX", 220);
      __publicField(this, "minSleighY", 100);
      __publicField(this, "maxSleighY", 500);
      // Game state
      __publicField(this, "screen", "title");
      __publicField(this, "score", 0);
      __publicField(this, "highScore", 0);
      __publicField(this, "combo", 1);
      __publicField(this, "maxCombo", 1);
      __publicField(this, "lives", 3);
      __publicField(this, "giftsDelivered", 0);
      __publicField(this, "distance", 0);
      __publicField(this, "baseScrollSpeed", 235);
      __publicField(this, "scrollSpeed", 235);
      __publicField(this, "elapsedRun", 0);
      // Player sleigh state
      __publicField(this, "sleigh");
      __publicField(this, "sleighLanternGlow");
      __publicField(this, "turboAura");
      __publicField(this, "shieldBubble");
      __publicField(this, "speedLinesGfx");
      __publicField(this, "fxGfx");
      __publicField(this, "sleighY", 260);
      __publicField(this, "sleighVy", 0);
      __publicField(this, "sleighDashOffsetX", 0);
      __publicField(this, "sleighWindOffsetX", 0);
      __publicField(this, "invulnTimer", 0);
      __publicField(this, "hitFlashTimer", 0);
      __publicField(this, "dropCooldown", 0);
      __publicField(this, "shieldRemaining", 0);
      __publicField(this, "multiRemaining", 0);
      __publicField(this, "turboCharge", 100);
      __publicField(this, "turboRemaining", 0);
      __publicField(this, "turboGraceTimer", 0);
      __publicField(this, "hazardsSmashed", 0);
      __publicField(this, "milestonesReached", 0);
      __publicField(this, "elfAssists", 0);
      __publicField(this, "activeWind", null);
      __publicField(this, "windAudioCooldown", 0);
      __publicField(this, "trailTimer", 0);
      __publicField(this, "afterimageTimer", 0);
      // Input state
      __publicField(this, "keys");
      __publicField(this, "pointerDown", false);
      __publicField(this, "pointerStartX", 0);
      __publicField(this, "pointerStartY", 0);
      __publicField(this, "pointerMoved", false);
      __publicField(this, "pointerTargetY", null);
      __publicField(this, "pointerIsTouch", false);
      __publicField(this, "prevGamepadDrop", false);
      __publicField(this, "prevGamepadTurbo", false);
      // Background layers
      __publicField(this, "skyTile");
      __publicField(this, "hillsFarTile");
      __publicField(this, "hillsNearTile");
      __publicField(this, "snowGround");
      __publicField(this, "moon");
      __publicField(this, "stars", []);
      __publicField(this, "snowflakes", []);
      // Entities
      __publicField(this, "cottages", []);
      __publicField(this, "gifts", []);
      __publicField(this, "hazards", []);
      __publicField(this, "powerups", []);
      __publicField(this, "particles", []);
      __publicField(this, "speedLines", []);
      __publicField(this, "shockwaves", []);
      __publicField(this, "turboAfterimages", []);
      __publicField(this, "helperElves", []);
      // Spawners
      __publicField(this, "nextCottageX", 0);
      __publicField(this, "hazardSpawnTimer", 2);
      __publicField(this, "hazardSpawnCount", 0);
      __publicField(this, "powerupSpawnTimer", 9.5);
      __publicField(this, "lastHazardY", 250);
      __publicField(this, "simClock", 0);
      // In-canvas HUD
      __publicField(this, "hudContainer");
      __publicField(this, "hudPlateLeft");
      __publicField(this, "hudPlateCenter");
      __publicField(this, "heartIcons", []);
      __publicField(this, "scoreLabel");
      __publicField(this, "bestLabel");
      __publicField(this, "comboBadge");
      __publicField(this, "powerupBarBg");
      __publicField(this, "powerupBarText");
      __publicField(this, "turboBarBg");
      __publicField(this, "turboBarText");
      __publicField(this, "turboBarX", 18);
      __publicField(this, "turboBarY", 76);
      __publicField(this, "turboBarW", 132);
      // Milestone celebration banner
      __publicField(this, "milestoneBannerContainer");
      __publicField(this, "milestoneBannerBg");
      __publicField(this, "milestoneBannerTitle");
      __publicField(this, "milestoneBannerSub");
      __publicField(this, "milestoneTween", null);
      __publicField(this, "milestoneHideTimer", null);
      // Lifecycle
      __publicField(this, "unsubscribeAutoSave", null);
    }
    preload() {
      const onProgress = (value) => gameEvents.emit("load:progress", value);
      this.load.on(import_phaser.default.Loader.Events.PROGRESS, onProgress);
      this.load.once(import_phaser.default.Loader.Events.COMPLETE, () => {
        this.load.off(import_phaser.default.Loader.Events.PROGRESS, onProgress);
        gameEvents.emit("load:progress", 1);
      });
      this.load.image("sky_night", "assets/backgrounds/sky_night.png");
      this.load.image("hills_far", "assets/backgrounds/hills_far.png");
      this.load.image("hills_near", "assets/backgrounds/hills_near.png");
      this.load.image("sleigh", "assets/sprites/sleigh.png");
      this.load.image("helper_elf_a", "assets/sprites/helper_elf_a.png");
      this.load.image("helper_elf_b", "assets/sprites/helper_elf_b.png");
      this.load.image("gift_red", "assets/sprites/gift_red.png");
      this.load.image("gift_green", "assets/sprites/gift_green.png");
      this.load.image("cottage_a", "assets/sprites/cottage_a.png");
      this.load.image("cottage_b", "assets/sprites/cottage_b.png");
      this.load.image("hazard_spire", "assets/sprites/hazard_spire.png");
      this.load.image("hazard_balloon", "assets/sprites/hazard_balloon.png");
      this.load.image("hazard_squall", "assets/sprites/hazard_squall.png");
      this.load.image("powerup_shield", "assets/sprites/powerup_shield.png");
      this.load.image("powerup_multi", "assets/sprites/powerup_multi.png");
    }
    create() {
      this.cottages = [];
      this.gifts = [];
      this.hazards = [];
      this.powerups = [];
      this.particles = [];
      this.speedLines = [];
      this.shockwaves = [];
      this.turboAfterimages = [];
      this.helperElves = [];
      this.stars = [];
      this.snowflakes = [];
      this.heartIcons = [];
      this.pointerDown = false;
      this.pointerTargetY = null;
      this.score = 0;
      this.combo = 1;
      this.maxCombo = 1;
      this.lives = 3;
      this.giftsDelivered = 0;
      this.distance = 0;
      this.elapsedRun = 0;
      this.baseScrollSpeed = 235;
      this.scrollSpeed = this.baseScrollSpeed;
      this.sleighVy = 0;
      this.sleighDashOffsetX = 0;
      this.sleighWindOffsetX = 0;
      this.invulnTimer = 0;
      this.hitFlashTimer = 0;
      this.dropCooldown = 0;
      this.shieldRemaining = 0;
      this.multiRemaining = 0;
      this.turboCharge = 100;
      this.turboRemaining = 0;
      this.turboGraceTimer = 0;
      this.hazardsSmashed = 0;
      this.milestonesReached = 0;
      this.elfAssists = 0;
      this.activeWind = null;
      this.windAudioCooldown = 0;
      this.afterimageTimer = 0;
      this.hazardSpawnCount = 0;
      this.milestoneTween = null;
      this.milestoneHideTimer = null;
      this.highScore = getCachedHighScore();
      this.createProceduralTextures();
      this.createEnvironment();
      this.createPlayer();
      this.createHud();
      this.setupInput();
      this.handleResize(this.scale.gameSize);
      this.scale.on("resize", this.handleResize, this);
      this.seedInitialCottages();
      this.setScreen("title");
      this.unsubscribeAutoSave = setupAutoSave(() => this.score);
      this.events.once(import_phaser.default.Scenes.Events.SHUTDOWN, () => {
        this.scale.off("resize", this.handleResize, this);
        if (this.unsubscribeAutoSave) {
          this.unsubscribeAutoSave();
          this.unsubscribeAutoSave = null;
        }
      });
      gameEvents.emit("scene:ready");
    }
    createProceduralTextures() {
      if (!this.textures.exists("tex_sparkle")) {
        const g = this.make.graphics({ x: 0, y: 0 });
        g.fillStyle(16777215, 1);
        g.beginPath();
        g.moveTo(16, 1);
        g.lineTo(19, 13);
        g.lineTo(31, 16);
        g.lineTo(19, 19);
        g.lineTo(16, 31);
        g.lineTo(13, 19);
        g.lineTo(1, 16);
        g.lineTo(13, 13);
        g.closePath();
        g.fillPath();
        g.generateTexture("tex_sparkle", 32, 32);
        g.destroy();
      }
      if (!this.textures.exists("tex_snow")) {
        const c = this.textures.createCanvas("tex_snow", 16, 16);
        if (c) {
          const ctx = c.getContext();
          const grad = ctx.createRadialGradient(8, 8, 1, 8, 8, 7.5);
          grad.addColorStop(0, "rgba(255,255,255,1)");
          grad.addColorStop(0.55, "rgba(235,248,255,0.8)");
          grad.addColorStop(1, "rgba(235,248,255,0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 16, 16);
          c.refresh();
        }
      }
      if (!this.textures.exists("tex_smoke")) {
        const c = this.textures.createCanvas("tex_smoke", 32, 32);
        if (c) {
          const ctx = c.getContext();
          const grad = ctx.createRadialGradient(16, 16, 3, 16, 16, 15);
          grad.addColorStop(0, "rgba(240,246,255,0.72)");
          grad.addColorStop(0.6, "rgba(210,224,245,0.35)");
          grad.addColorStop(1, "rgba(210,224,245,0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 32, 32);
          c.refresh();
        }
      }
      if (!this.textures.exists("tex_glow")) {
        const c = this.textures.createCanvas("tex_glow", 128, 128);
        if (c) {
          const ctx = c.getContext();
          const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
          grad.addColorStop(0, "rgba(255,244,190,0.95)");
          grad.addColorStop(0.35, "rgba(255,204,88,0.55)");
          grad.addColorStop(0.7, "rgba(255,168,42,0.16)");
          grad.addColorStop(1, "rgba(255,168,42,0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 128, 128);
          c.refresh();
        }
      }
      if (!this.textures.exists("tex_moon")) {
        const c = this.textures.createCanvas("tex_moon", 128, 128);
        if (c) {
          const ctx = c.getContext();
          const halo = ctx.createRadialGradient(64, 64, 24, 64, 64, 62);
          halo.addColorStop(0, "rgba(255,246,204,0.38)");
          halo.addColorStop(1, "rgba(255,246,204,0)");
          ctx.fillStyle = halo;
          ctx.fillRect(0, 0, 128, 128);
          const tmp = document.createElement("canvas");
          tmp.width = 128;
          tmp.height = 128;
          const tctx = tmp.getContext("2d");
          if (tctx) {
            tctx.fillStyle = "#fff5cc";
            tctx.beginPath();
            tctx.arc(64, 64, 34, 0, Math.PI * 2);
            tctx.fill();
            tctx.globalCompositeOperation = "destination-out";
            tctx.beginPath();
            tctx.arc(79, 55, 29, 0, Math.PI * 2);
            tctx.fill();
            ctx.drawImage(tmp, 0, 0);
          }
          c.refresh();
        }
      }
      const drawHeart = (key, fill, stroke) => {
        if (this.textures.exists(key)) return;
        const c = this.textures.createCanvas(key, 36, 36);
        if (!c) return;
        const ctx = c.getContext();
        ctx.save();
        ctx.translate(18, 19);
        ctx.beginPath();
        ctx.moveTo(0, 11);
        ctx.bezierCurveTo(-15, 2, -16, -12, -7, -13);
        ctx.bezierCurveTo(-2, -13.5, 0, -9, 0, -7);
        ctx.bezierCurveTo(0, -9, 2, -13.5, 7, -13);
        ctx.bezierCurveTo(16, -12, 15, 2, 0, 11);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = stroke;
        ctx.stroke();
        ctx.restore();
        c.refresh();
      };
      drawHeart("tex_heart_full", "#ff4757", "#ffe0a3");
      drawHeart("tex_heart_empty", "rgba(255,255,255,0.14)", "rgba(255,255,255,0.35)");
      if (!this.textures.exists("tex_chevron")) {
        const c = this.textures.createCanvas("tex_chevron", 36, 36);
        if (c) {
          const ctx = c.getContext();
          ctx.beginPath();
          ctx.moveTo(6, 8);
          ctx.lineTo(30, 8);
          ctx.lineTo(18, 28);
          ctx.closePath();
          ctx.fillStyle = "#ffd85e";
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = "#7a3e00";
          ctx.stroke();
          c.refresh();
        }
      }
      if (!this.textures.exists("tex_streak")) {
        const c = this.textures.createCanvas("tex_streak", 64, 16);
        if (c) {
          const ctx = c.getContext();
          const grad = ctx.createLinearGradient(0, 8, 64, 8);
          grad.addColorStop(0, "rgba(255,190,48,0)");
          grad.addColorStop(0.35, "rgba(255,214,96,0.75)");
          grad.addColorStop(0.75, "rgba(255,250,224,0.98)");
          grad.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(32, 8, 30, 4.5, 0, 0, Math.PI * 2);
          ctx.fill();
          c.refresh();
        }
      }
      if (!this.textures.exists("tex_stardust")) {
        const c = this.textures.createCanvas("tex_stardust", 24, 24);
        if (c) {
          const ctx = c.getContext();
          const grad = ctx.createRadialGradient(12, 12, 1, 12, 12, 11);
          grad.addColorStop(0, "rgba(255,255,255,1)");
          grad.addColorStop(0.38, "rgba(255,224,112,0.88)");
          grad.addColorStop(0.75, "rgba(255,168,38,0.32)");
          grad.addColorStop(1, "rgba(255,168,38,0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 24, 24);
          c.refresh();
        }
      }
      if (!this.textures.exists("tex_confetti")) {
        const c = this.textures.createCanvas("tex_confetti", 14, 9);
        if (c) {
          const ctx = c.getContext();
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(1, 1, 12, 7);
          c.refresh();
        }
      }
    }
    createEnvironment() {
      this.skyTile = this.add.tileSprite(0, 0, 1280, 720, "sky_night").setOrigin(0, 0).setDepth(0);
      for (let i = 0; i < 42; i++) {
        const rx = Math.random();
        const ry = 0.04 + Math.random() * 0.48;
        const star = this.add.image(rx * this.viewW, ry * this.viewH, "tex_sparkle").setDepth(1).setTint(i % 4 === 0 ? 16771494 : 16777215).setScale(0.14 + Math.random() * 0.24);
        this.stars.push({
          sprite: star,
          rx,
          ry,
          phase: Math.random() * Math.PI * 2,
          speed: 1.5 + Math.random() * 2.5,
          baseAlpha: 0.45 + Math.random() * 0.5
        });
      }
      this.moon = this.add.image(1080, 118, "tex_moon").setDepth(2).setAlpha(0.95);
      this.hillsFarTile = this.add.tileSprite(0, 0, 1280, 720, "hills_far").setOrigin(0, 1).setDepth(3);
      this.hillsNearTile = this.add.tileSprite(0, 0, 1280, 720, "hills_near").setOrigin(0, 1).setDepth(4);
      this.snowGround = this.add.rectangle(0, 720, 1280, 28, 15266815, 1).setOrigin(0, 1).setDepth(5);
      for (let i = 0; i < 48; i++) {
        const depthScale = 0.35 + Math.random() * 0.75;
        const flake = this.add.image(Math.random() * 1280, Math.random() * 720, "tex_snow").setDepth(22).setScale(depthScale).setAlpha(0.35 + depthScale * 0.5);
        this.snowflakes.push({
          sprite: flake,
          speedY: 28 + depthScale * 54,
          speedX: 20 + depthScale * 48,
          swayAmp: 12 + Math.random() * 20,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    createPlayer() {
      this.sleighLanternGlow = this.add.image(this.sleighX, this.sleighY, "tex_glow").setDepth(17).setBlendMode(import_phaser.default.BlendModes.ADD).setAlpha(0.62);
      this.turboAura = this.add.graphics().setDepth(17);
      this.sleigh = this.add.image(this.sleighX, this.sleighY, "sleigh").setOrigin(0.5, 0.5).setDepth(18);
      this.createHelperElves();
      this.shieldBubble = this.add.graphics().setDepth(19);
      this.fxGfx = this.add.graphics().setDepth(20);
      this.speedLinesGfx = this.add.graphics().setDepth(21);
    }
    createHelperElves() {
      const configs = [
        { key: "helper_elf_a", offsetX: -78, offsetY: -34, phase: 0.4, cooldown: 1.8, tint: 10223574 },
        { key: "helper_elf_b", offsetX: -98, offsetY: 26, phase: 3.1, cooldown: 4.2, tint: 16770186 }
      ];
      for (const cfg of configs) {
        const startX = this.sleighX + cfg.offsetX * this.s;
        const startY = this.sleighY + cfg.offsetY * this.s;
        const glow = this.add.image(startX, startY, "tex_glow").setDepth(16).setBlendMode(import_phaser.default.BlendModes.ADD).setTint(cfg.tint).setAlpha(0.42).setScale(0.42 * this.s);
        const sprite = this.add.image(startX, startY, cfg.key).setOrigin(0.5, 0.5).setDepth(17).setScale(0.175 * this.s);
        this.helperElves.push({
          sprite,
          glow,
          textureKey: cfg.key,
          offsetX: cfg.offsetX,
          offsetY: cfg.offsetY,
          phase: cfg.phase,
          x: startX,
          y: startY,
          vx: 0,
          vy: 0,
          state: "formation",
          cooldown: cfg.cooldown,
          trailTimer: 0.08,
          targetGift: null,
          targetPowerUp: null,
          targetCottage: null
        });
      }
    }
    createHud() {
      this.hudContainer = this.add.container(0, 0).setDepth(30);
      this.hudPlateLeft = this.add.graphics();
      this.hudPlateCenter = this.add.graphics();
      this.hudContainer.add([this.hudPlateLeft, this.hudPlateCenter]);
      for (let i = 0; i < 3; i++) {
        const heart = this.add.image(0, 0, "tex_heart_full").setOrigin(0.5, 0.5);
        this.heartIcons.push(heart);
        this.hudContainer.add(heart);
      }
      this.scoreLabel = this.add.text(0, 0, "0", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "28px",
        color: "#fff8e6",
        stroke: "#162544",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5);
      this.bestLabel = this.add.text(0, 0, "BEST 0", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "13px",
        color: "#ffd466",
        stroke: "#0d1a33",
        strokeThickness: 3
      }).setOrigin(0.5, 0.5);
      this.comboBadge = this.add.text(0, 0, "COMBO x1", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "20px",
        color: "#ffd466",
        stroke: "#5e2300",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5);
      this.powerupBarBg = this.add.graphics();
      this.powerupBarText = this.add.text(0, 0, "", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "15px",
        color: "#ffffff",
        stroke: "#0b1630",
        strokeThickness: 3
      }).setOrigin(0.5, 0.5);
      this.turboBarBg = this.add.graphics();
      this.turboBarText = this.add.text(0, 0, "TURBO READY!", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "13px",
        color: "#fff8e6",
        stroke: "#0b1630",
        strokeThickness: 3
      }).setOrigin(0.5, 0.5);
      this.hudContainer.add([
        this.scoreLabel,
        this.bestLabel,
        this.comboBadge,
        this.powerupBarBg,
        this.powerupBarText,
        this.turboBarBg,
        this.turboBarText
      ]);
      this.hudContainer.setScrollFactor(0, 0, true);
      this.createMilestoneBanner();
    }
    createMilestoneBanner() {
      this.milestoneBannerContainer = this.add.container(0, 0).setDepth(28);
      this.milestoneBannerBg = this.add.graphics();
      this.milestoneBannerTitle = this.add.text(0, -10, "10 GIFTS DELIVERED!", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "28px",
        color: "#fff9de",
        stroke: "#7a191c",
        strokeThickness: 6
      }).setOrigin(0.5, 0.5);
      this.milestoneBannerSub = this.add.text(0, 18, "HOORAY! HOLIDAY CHEER!  +250", {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: "16px",
        color: "#ffd466",
        stroke: "#162544",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5);
      this.milestoneBannerContainer.add([
        this.milestoneBannerBg,
        this.milestoneBannerTitle,
        this.milestoneBannerSub
      ]);
      this.milestoneBannerContainer.setScrollFactor(0, 0, true);
      this.milestoneBannerContainer.setVisible(false).setAlpha(0);
    }
    setupInput() {
      const kb = this.input.keyboard;
      if (kb) {
        this.keys = {
          up: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.UP),
          down: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.DOWN),
          w: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W),
          s: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.S),
          space: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE),
          shift: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SHIFT)
        };
        kb.on("keydown-SPACE", () => {
          if (this.screen === "playing") {
            this.dropGift();
          }
        });
        kb.on("keydown-SHIFT", () => {
          if (this.screen === "playing") {
            this.activateTurbo();
          }
        });
        kb.on("keydown-E", () => {
          if (this.screen === "playing") {
            this.activateTurbo();
          }
        });
        kb.on("keydown-RIGHT", () => {
          if (this.screen === "playing") {
            this.activateTurbo();
          }
        });
      }
      this.input.on("pointerdown", (pointer) => {
        if (this.screen !== "playing") return;
        festiveAudio.unlockAndStartBgm();
        const mouseBtn = pointer.event?.button;
        if (!pointer.wasTouch && (pointer.rightButtonDown() || mouseBtn === 2)) {
          this.activateTurbo();
          return;
        }
        this.pointerDown = true;
        this.pointerStartX = pointer.x;
        this.pointerStartY = pointer.y;
        this.pointerMoved = false;
        this.pointerIsTouch = pointer.wasTouch || pointer.event?.pointerType === "touch";
        if (this.pointerIsTouch) {
          this.pointerTargetY = import_phaser.default.Math.Clamp(pointer.y, this.minSleighY, this.maxSleighY);
        } else {
          this.dropGift();
        }
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.pointerDown || this.screen !== "playing") return;
        const dist = import_phaser.default.Math.Distance.Between(
          this.pointerStartX,
          this.pointerStartY,
          pointer.x,
          pointer.y
        );
        if (dist > 10) {
          this.pointerMoved = true;
        }
        if (this.pointerIsTouch) {
          this.pointerTargetY = import_phaser.default.Math.Clamp(pointer.y, this.minSleighY, this.maxSleighY);
        }
      });
      this.input.on("pointerup", () => {
        if (this.pointerDown && this.pointerIsTouch && !this.pointerMoved && this.screen === "playing") {
          this.dropGift();
        }
        this.pointerDown = false;
        this.pointerTargetY = null;
      });
    }
    handleResize(gameSize) {
      const w = Math.max(320, gameSize.width);
      const h = Math.max(320, gameSize.height);
      this.viewW = w;
      this.viewH = h;
      this.cameras.main.setViewport(0, 0, w, h);
      this.s = import_phaser.default.Math.Clamp(Math.min(w / 980, h / 640), 0.5, 1.12);
      this.groundY = h - Math.round(10 * this.s);
      this.sleighX = import_phaser.default.Math.Clamp(w * 0.21, 70 * this.s, 250);
      this.minSleighY = Math.max(82, Math.round(h * 0.145));
      this.maxSleighY = Math.max(this.minSleighY + 90, this.groundY - Math.round(168 * this.s));
      this.sleighY = import_phaser.default.Math.Clamp(this.sleighY, this.minSleighY, this.maxSleighY);
      const skyScale = Math.max(h / 1024, w / 2048);
      this.skyTile.setPosition(0, 0).setSize(w, h).setTileScale(skyScale, skyScale);
      const farH = Math.round(h * 0.62);
      const farScale = farH / 1024;
      this.hillsFarTile.setPosition(0, this.groundY + Math.round(18 * this.s)).setSize(w, farH).setTileScale(farScale, farScale);
      const nearH = Math.round(h * 0.44);
      const nearScale = nearH / 1024;
      this.hillsNearTile.setPosition(0, this.groundY + Math.round(14 * this.s)).setSize(w, nearH).setTileScale(nearScale, nearScale);
      this.snowGround.setPosition(0, h).setSize(w, Math.round(22 * this.s));
      this.moon.setPosition(w - Math.max(88, w * 0.14), Math.max(76, h * 0.17)).setScale(0.75 * this.s + 0.2);
      for (const st of this.stars) {
        st.sprite.setPosition(st.rx * w, st.ry * h);
      }
      const sleighScale = 0.29 * this.s;
      this.currentSleighX = this.sleighX + this.sleighDashOffsetX + this.sleighWindOffsetX;
      this.sleigh.setPosition(this.currentSleighX, this.sleighY).setScale(sleighScale);
      this.sleighLanternGlow.setScale(0.85 * this.s);
      for (const elf of this.helperElves) {
        elf.sprite.setScale(0.175 * this.s);
        elf.glow.setScale(0.42 * this.s);
        if (elf.state === "formation") {
          elf.x = this.currentSleighX + elf.offsetX * this.s;
          elf.y = this.sleighY + elf.offsetY * this.s;
          elf.sprite.setPosition(elf.x, elf.y);
          elf.glow.setPosition(elf.x, elf.y);
        }
      }
      for (const c of this.cottages) {
        c.baseScale = 0.34 * this.s;
        c.sprite.setScale(c.baseScale).setY(this.groundY);
        this.syncCottageAccessories(c);
      }
      this.layoutHud();
    }
    layoutHud() {
      const w = this.viewW;
      const compact = w < 560;
      const topY = compact ? 34 : 38;
      const plateH = compact ? 42 : 50;
      const leftX = compact ? 14 : 18;
      const leftW = compact ? 114 : 138;
      this.hudPlateLeft.clear();
      this.hudPlateLeft.fillStyle(726576, 0.8);
      this.hudPlateLeft.lineStyle(2, 16766054, 0.55);
      this.hudPlateLeft.fillRoundedRect(leftX, topY - plateH / 2, leftW, plateH, 14);
      this.hudPlateLeft.strokeRoundedRect(leftX, topY - plateH / 2, leftW, plateH, 14);
      const heartSpacing = compact ? 32 : 38;
      const heartStartX = leftX + leftW / 2 - heartSpacing;
      const heartScale = compact ? 0.72 : 0.86;
      for (let i = 0; i < 3; i++) {
        this.heartIcons[i].setPosition(heartStartX + i * heartSpacing, topY).setScale(heartScale);
      }
      this.turboBarX = leftX;
      this.turboBarW = leftW;
      this.turboBarY = topY + plateH / 2 + (compact ? 16 : 19);
      this.turboBarText.setFontSize(compact ? "11.5px" : "13px").setPosition(leftX + leftW / 2, this.turboBarY);
      const rightReserve = 72;
      const availCenterX = (leftX + leftW + (w - rightReserve)) * 0.5;
      const centerW = compact ? Math.min(182, w - leftW - rightReserve - 26) : 228;
      const centerX = import_phaser.default.Math.Clamp(
        availCenterX,
        leftX + leftW + centerW / 2 + 8,
        w - rightReserve - centerW / 2 - 6
      );
      this.hudPlateCenter.clear();
      this.hudPlateCenter.fillStyle(726576, 0.8);
      this.hudPlateCenter.lineStyle(2, 16766054, 0.55);
      this.hudPlateCenter.fillRoundedRect(centerX - centerW / 2, topY - plateH / 2, centerW, plateH, 14);
      this.hudPlateCenter.strokeRoundedRect(centerX - centerW / 2, topY - plateH / 2, centerW, plateH, 14);
      this.scoreLabel.setFontSize(compact ? "22px" : "27px").setPosition(centerX, topY - (compact ? 6 : 7));
      this.bestLabel.setFontSize(compact ? "11px" : "12.5px").setPosition(centerX, topY + (compact ? 12 : 14));
      this.comboBadge.setFontSize(compact ? "17px" : "21px").setPosition(centerX, topY + plateH / 2 + 16);
      this.powerupBarText.setPosition(centerX, topY + plateH / 2 + 44);
      if (this.milestoneBannerContainer) {
        const bannerY = Math.max(128, Math.round(this.viewH * 0.24));
        this.milestoneBannerContainer.setPosition(w * 0.5, bannerY);
      }
    }
    refreshHud() {
      for (let i = 0; i < 3; i++) {
        this.heartIcons[i].setTexture(i < this.lives ? "tex_heart_full" : "tex_heart_empty");
      }
      this.scoreLabel.setText(this.score.toLocaleString());
      this.bestLabel.setText(`BEST ${Math.max(this.highScore, this.score).toLocaleString()}`);
      if (this.combo >= 2) {
        this.comboBadge.setVisible(true);
        this.comboBadge.setText(`COMBO x${this.combo}!`);
        this.comboBadge.setColor(this.combo >= 5 ? "#ff9f43" : "#ffd466");
      } else {
        this.comboBadge.setVisible(false);
      }
      this.turboBarBg.clear();
      if (this.screen === "playing") {
        const bx = this.turboBarX;
        const by = this.turboBarY;
        const bw = this.turboBarW;
        const bh = 22;
        const turboActive = this.turboRemaining > 0;
        const ratio = turboActive ? import_phaser.default.Math.Clamp(this.turboRemaining / this.TURBO_DURATION, 0, 1) : import_phaser.default.Math.Clamp(this.turboCharge / 100, 0, 1);
        const isReady = !turboActive && this.turboCharge >= 100;
        const fillCol = turboActive ? 16743209 : isReady ? 16762941 : 14256683;
        const borderCol = turboActive ? 10221311 : isReady ? 16771205 : 16766054;
        const borderAlpha = turboActive || isReady ? 0.95 : 0.48;
        this.turboBarBg.fillStyle(726576, 0.85);
        this.turboBarBg.fillRoundedRect(bx, by - bh / 2, bw, bh, 10);
        if (ratio > 0.02) {
          const pulseAlpha = isReady ? 0.8 + Math.sin(this.simClock * 8) * 0.18 : 0.88;
          this.turboBarBg.fillStyle(fillCol, pulseAlpha);
          this.turboBarBg.fillRoundedRect(
            bx + 2,
            by - bh / 2 + 2,
            Math.max(8, (bw - 4) * ratio),
            bh - 4,
            8
          );
        }
        this.turboBarBg.lineStyle(1.6, borderCol, borderAlpha);
        this.turboBarBg.strokeRoundedRect(bx, by - bh / 2, bw, bh, 10);
        this.turboBarText.setVisible(true);
        if (turboActive) {
          this.turboBarText.setText(`TURBO ${this.turboRemaining.toFixed(1)}s`).setColor("#ffffff");
        } else if (isReady) {
          this.turboBarText.setText("TURBO READY!").setColor("#fff8d6");
        } else {
          this.turboBarText.setText(`TURBO ${Math.floor(this.turboCharge)}%`).setColor("#d7e8ff");
        }
        gameEvents.emit("turbo:hud", {
          charge: this.turboCharge,
          active: turboActive,
          remaining: this.turboRemaining,
          maxDuration: this.TURBO_DURATION
        });
      } else {
        this.turboBarText.setVisible(false);
      }
      this.powerupBarBg.clear();
      const activeShield = this.shieldRemaining > 0;
      const activeMulti = this.multiRemaining > 0;
      if (this.screen === "playing" && (activeShield || activeMulti)) {
        const cx = this.powerupBarText.x;
        const cy = this.powerupBarText.y;
        const barW = 166;
        const barH = 22;
        const ratio = activeShield ? import_phaser.default.Math.Clamp(this.shieldRemaining / 7.5, 0, 1) : import_phaser.default.Math.Clamp(this.multiRemaining / 8.5, 0, 1);
        const fillCol = activeShield ? 4572415 : 16758832;
        const label = activeShield ? `STAR SHIELD ${this.shieldRemaining.toFixed(1)}s` : `MULTI-GIFT ${this.multiRemaining.toFixed(1)}s`;
        this.powerupBarBg.fillStyle(726576, 0.85);
        this.powerupBarBg.fillRoundedRect(cx - barW / 2, cy - barH / 2, barW, barH, 10);
        this.powerupBarBg.fillStyle(fillCol, 0.85);
        this.powerupBarBg.fillRoundedRect(
          cx - barW / 2 + 2,
          cy - barH / 2 + 2,
          Math.max(8, (barW - 4) * ratio),
          barH - 4,
          8
        );
        this.powerupBarBg.lineStyle(1.5, 16777215, 0.5);
        this.powerupBarBg.strokeRoundedRect(cx - barW / 2, cy - barH / 2, barW, barH, 10);
        this.powerupBarText.setVisible(true).setText(label);
      } else {
        this.powerupBarText.setVisible(false);
      }
    }
    setScreen(next) {
      this.screen = next;
      this.hudContainer.setVisible(next === "playing");
      if (next !== "playing") {
        this.hideMilestoneBannerImmediate();
      }
      this.refreshHud();
      gameEvents.emit("screen:change", next);
    }
    hideMilestoneBannerImmediate() {
      if (this.milestoneTween) {
        this.milestoneTween.stop();
        this.milestoneTween = null;
      }
      if (this.milestoneHideTimer) {
        this.milestoneHideTimer.remove(false);
        this.milestoneHideTimer = null;
      }
      if (this.milestoneBannerContainer) {
        this.milestoneBannerContainer.setVisible(false).setAlpha(0);
      }
    }
    startNewRun() {
      festiveAudio.unlockAndStartBgm();
      festiveAudio.playUiClick();
      for (const g of this.gifts) g.sprite.destroy();
      this.gifts = [];
      for (const h of this.hazards) {
        h.sprite?.destroy();
        h.vfx?.destroy();
      }
      this.hazards = [];
      for (const p of this.powerups) {
        p.sprite.destroy();
        p.glow.destroy();
      }
      this.powerups = [];
      for (const pt of this.particles) pt.sprite.destroy();
      this.particles = [];
      for (const ai of this.turboAfterimages) ai.sprite.destroy();
      this.turboAfterimages = [];
      this.speedLines = [];
      this.shockwaves = [];
      for (const c of this.cottages) {
        c.sprite.destroy();
        c.glow?.destroy();
        c.chevron?.destroy();
      }
      this.cottages = [];
      this.score = 0;
      this.combo = 1;
      this.maxCombo = 1;
      this.lives = 3;
      this.giftsDelivered = 0;
      this.distance = 0;
      this.elapsedRun = 0;
      this.baseScrollSpeed = 235;
      this.scrollSpeed = this.baseScrollSpeed;
      this.sleighY = import_phaser.default.Math.Linear(this.minSleighY, this.maxSleighY, 0.38);
      this.sleighVy = 0;
      this.sleighDashOffsetX = 0;
      this.sleighWindOffsetX = 0;
      this.currentSleighX = this.sleighX;
      this.invulnTimer = 0;
      this.hitFlashTimer = 0;
      this.dropCooldown = 0;
      this.shieldRemaining = 0;
      this.multiRemaining = 0;
      this.turboCharge = 100;
      this.turboRemaining = 0;
      this.turboGraceTimer = 0;
      this.hazardsSmashed = 0;
      this.milestonesReached = 0;
      this.elfAssists = 0;
      this.activeWind = null;
      this.windAudioCooldown = 0;
      this.afterimageTimer = 0;
      this.hazardSpawnTimer = 1.9;
      this.hazardSpawnCount = 0;
      this.powerupSpawnTimer = 9;
      this.sleigh.setPosition(this.currentSleighX, this.sleighY).setRotation(0).setAlpha(1);
      this.sleigh.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
      this.shieldBubble.clear();
      this.turboAura.clear();
      this.speedLinesGfx.clear();
      this.fxGfx.clear();
      this.hideMilestoneBannerImmediate();
      const initialCooldowns = [1.8, 4.2];
      this.helperElves.forEach((elf, idx) => {
        elf.state = "formation";
        elf.cooldown = initialCooldowns[idx % initialCooldowns.length];
        elf.targetGift = null;
        elf.targetPowerUp = null;
        elf.targetCottage = null;
        elf.vx = 0;
        elf.vy = 0;
        elf.x = this.currentSleighX + elf.offsetX * this.s;
        elf.y = this.sleighY + elf.offsetY * this.s;
        elf.sprite.setPosition(elf.x, elf.y).setRotation(0).setFlipX(false).setScale(0.175 * this.s);
        elf.glow.setPosition(elf.x, elf.y).setScale(0.42 * this.s);
      });
      this.seedInitialCottages();
      this.setScreen("playing");
    }
    seedInitialCottages() {
      this.nextCottageX = Math.round(140 * this.s);
      while (this.nextCottageX < this.viewW + 320 * this.s) {
        this.spawnCottage(this.nextCottageX, this.nextCottageX > this.sleighX + 120 * this.s);
        this.nextCottageX += Math.round((270 + Math.random() * 140) * this.s);
      }
    }
    spawnCottage(x, allowTarget) {
      const variant = Math.random() < 0.5 ? "a" : "b";
      const baseScale = 0.34 * this.s;
      const sprite = this.add.image(x, this.groundY, variant === "a" ? "cottage_a" : "cottage_b").setOrigin(0.5, 1).setScale(baseScale).setDepth(10);
      const hasTarget = allowTarget && Math.random() < 0.82;
      let glow = null;
      let chevron = null;
      if (hasTarget) {
        glow = this.add.image(x, this.groundY, "tex_glow").setDepth(11).setBlendMode(import_phaser.default.BlendModes.ADD).setScale(0.75 * this.s).setAlpha(0.8);
        chevron = this.add.image(x, this.groundY, "tex_chevron").setDepth(13).setScale(0.62 * this.s);
      }
      const entity = {
        sprite,
        variant,
        hasTarget,
        delivered: false,
        glow,
        chevron,
        smokeTimer: Math.random() * 0.5,
        baseScale
      };
      this.syncCottageAccessories(entity);
      this.cottages.push(entity);
    }
    getChimneyMouth(c) {
      const off = CHIMNEY_OFFSETS[c.variant];
      return {
        x: c.sprite.x + off.dx * c.baseScale,
        y: c.sprite.y + off.dy * c.baseScale
      };
    }
    syncCottageAccessories(c) {
      const mouth = this.getChimneyMouth(c);
      if (c.glow) {
        const pulse = 0.72 + Math.sin(this.simClock * 5.2 + c.sprite.x * 0.02) * 0.2;
        c.glow.setPosition(mouth.x, mouth.y - 4 * this.s).setScale(0.8 * this.s * pulse);
      }
      if (c.chevron) {
        const bob = Math.sin(this.simClock * 6 + c.sprite.x * 0.03) * 6 * this.s;
        c.chevron.setPosition(mouth.x, mouth.y - 38 * this.s + bob);
      }
    }
    dropGift() {
      if (this.screen !== "playing" || this.dropCooldown > 0) return;
      this.dropCooldown = 0.17;
      festiveAudio.playDrop();
      const spawnX = this.sleigh.x - 12 * this.s;
      const spawnY = this.sleigh.y + 14 * this.s;
      const forwardBase = this.scrollSpeed * 0.36;
      const spreads = this.multiRemaining > 0 ? [-95 * this.s, 0, 95 * this.s] : [0];
      for (let i = 0; i < spreads.length; i++) {
        const key = (this.giftsDelivered + i + Math.floor(Math.random() * 2)) % 2 === 0 ? "gift_red" : "gift_green";
        const spr = this.add.image(spawnX, spawnY, key).setDepth(16).setScale(0.145 * this.s);
        this.gifts.push({
          sprite: spr,
          vx: forwardBase + spreads[i],
          vy: 50 * this.s,
          rotSpeed: (Math.random() < 0.5 ? -1 : 1) * (2.2 + Math.random() * 2.2),
          active: true
        });
      }
      this.tweens.add({
        targets: this.sleigh,
        scaleX: 0.29 * this.s * 1.07,
        scaleY: 0.29 * this.s * 0.93,
        duration: 75,
        yoyo: true,
        ease: "Sine.easeOut"
      });
    }
    activateTurbo() {
      if (this.screen !== "playing" || this.turboRemaining > 0 || this.turboCharge < 100) {
        return false;
      }
      festiveAudio.unlockAndStartBgm();
      this.turboCharge = 0;
      this.turboRemaining = this.TURBO_DURATION;
      this.turboGraceTimer = 0;
      this.sleighWindOffsetX = 0;
      this.afterimageTimer = 0;
      festiveAudio.playTurboBoost();
      navigator.vibrate?.(25);
      this.cameras.main.shake(130, 6e-3);
      this.spawnBurst(
        this.currentSleighX - 18 * this.s,
        this.sleighY,
        26,
        [16766054, 16756276, 16775382, 16777215],
        235
      );
      this.shockwaves.push({
        x: this.currentSleighX,
        y: this.sleighY,
        radius: 16 * this.s,
        maxRadius: 108 * this.s,
        life: 0,
        maxLife: 0.36,
        color: 16766054
      });
      this.spawnFloatingText(
        this.currentSleighX + 20 * this.s,
        this.sleighY - 46 * this.s,
        "REINDEER TURBO!",
        "#ffe27a",
        24
      );
      for (let i = 0; i < 24; i++) {
        const roll = Math.random();
        this.speedLines.push({
          x: Math.random() * this.viewW,
          y: Math.random() * (this.groundY - 20 * this.s),
          len: (110 + Math.random() * 190) * this.s,
          speed: (1450 + Math.random() * 780) * this.s,
          alpha: 0.3 + Math.random() * 0.48,
          color: roll < 0.55 ? 16766054 : roll < 0.8 ? 16774863 : 16755251,
          thickness: (1.8 + Math.random() * 2.6) * this.s
        });
      }
      this.refreshHud();
      return true;
    }
    spawnHazard() {
      this.hazardSpawnCount += 1;
      let type;
      if (this.hazardSpawnCount === 2) {
        type = "squall";
      } else if (this.hazardSpawnCount === 3) {
        type = "wind";
      } else {
        const roll = Math.random();
        if (roll < 0.22) type = "spire";
        else if (roll < 0.46) type = "balloon";
        else if (roll < 0.73) type = "squall";
        else type = "wind";
      }
      const spawnX = this.viewW + 120 * this.s;
      const skySpan = Math.max(80, this.maxSleighY - this.minSleighY);
      if (type === "spire") {
        const spr = this.add.image(spawnX, this.groundY + 8 * this.s, "hazard_spire").setOrigin(0.5, 1).setScale(0.46 * this.s).setDepth(15);
        this.hazards.push({
          sprite: spr,
          type,
          x: spawnX,
          y: spr.y,
          baseY: spr.y,
          phase: 0,
          bobAmp: 0,
          speedMult: 1,
          hitRadiusX: 32 * this.s,
          hitRadiusY: 82 * this.s,
          offsetY: -96 * this.s
        });
      } else if (type === "balloon") {
        let y = this.minSleighY + skySpan * (0.14 + Math.random() * 0.62);
        if (Math.abs(y - this.lastHazardY) < 70 * this.s) {
          y = this.minSleighY + skySpan * (y > this.minSleighY + skySpan * 0.5 ? 0.2 : 0.72);
        }
        this.lastHazardY = y;
        const spr = this.add.image(spawnX, y, "hazard_balloon").setOrigin(0.5, 0.5).setScale(0.28 * this.s).setDepth(15);
        this.hazards.push({
          sprite: spr,
          type,
          x: spawnX,
          y,
          baseY: y,
          phase: Math.random() * Math.PI * 2,
          bobAmp: 16 * this.s,
          speedMult: 1.06,
          hitRadiusX: 25 * this.s,
          hitRadiusY: 36 * this.s,
          offsetY: 0
        });
      } else if (type === "squall") {
        let y = this.minSleighY + skySpan * (0.18 + Math.random() * 0.64);
        if (Math.abs(y - this.lastHazardY) < 70 * this.s) {
          y = this.minSleighY + skySpan * (y > this.minSleighY + skySpan * 0.5 ? 0.22 : 0.74);
        }
        this.lastHazardY = y;
        const vfx = this.add.graphics().setDepth(14);
        const spr = this.add.image(spawnX, y, "hazard_squall").setOrigin(0.5, 0.5).setScale(0.34 * this.s).setDepth(15);
        this.hazards.push({
          sprite: spr,
          vfx,
          type,
          x: spawnX,
          y,
          baseY: y,
          phase: Math.random() * Math.PI * 2,
          bobAmp: 24 * this.s,
          speedMult: 1.12,
          hitRadiusX: 28 * this.s,
          hitRadiusY: 28 * this.s,
          offsetY: 0,
          vortexRadius: 118 * this.s,
          spinDir: Math.random() < 0.5 ? 1 : -1,
          buffetNotified: false,
          frostTimer: 0
        });
      } else {
        const dirs = ["up", "down", "back"];
        const windDir = dirs[Math.floor(Math.random() * dirs.length)];
        let y;
        if (windDir === "up") {
          y = this.minSleighY + skySpan * (0.48 + Math.random() * 0.34);
        } else if (windDir === "down") {
          y = this.minSleighY + skySpan * (0.18 + Math.random() * 0.34);
        } else {
          y = this.minSleighY + skySpan * (0.24 + Math.random() * 0.52);
        }
        this.lastHazardY = y;
        const vfx = this.add.graphics().setDepth(14);
        const isBack = windDir === "back";
        this.hazards.push({
          sprite: null,
          vfx,
          type: "wind",
          x: spawnX + 35 * this.s,
          y,
          baseY: y,
          phase: Math.random() * Math.PI * 2,
          bobAmp: 0,
          speedMult: isBack ? 1.24 : 1.05,
          hitRadiusX: (isBack ? 92 : 56) * this.s,
          hitRadiusY: (isBack ? 52 : 90) * this.s,
          offsetY: 0,
          windDir,
          buffetNotified: false,
          frostTimer: 0
        });
      }
    }
    spawnPowerUp() {
      const type = Math.random() < 0.5 ? "shield" : "multi";
      const skySpan = Math.max(80, this.maxSleighY - this.minSleighY);
      const y = this.minSleighY + skySpan * (0.2 + Math.random() * 0.55);
      const x = this.viewW + 80 * this.s;
      const glow = this.add.image(x, y, "tex_glow").setDepth(14).setBlendMode(import_phaser.default.BlendModes.ADD).setScale(0.75 * this.s).setTint(type === "shield" ? 7135487 : 16766054).setAlpha(0.75);
      const sprite = this.add.image(x, y, type === "shield" ? "powerup_shield" : "powerup_multi").setDepth(15).setScale(0.24 * this.s);
      this.powerups.push({
        sprite,
        glow,
        type,
        baseY: y,
        phase: Math.random() * Math.PI * 2
      });
    }
    spawnBurst(x, y, count, colors, speed = 150) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (0.35 + Math.random() * 0.85) * speed * this.s;
        const tint = colors[i % colors.length];
        const spr = this.add.image(x, y, "tex_sparkle").setDepth(20).setTint(tint).setBlendMode(import_phaser.default.BlendModes.ADD).setScale((0.35 + Math.random() * 0.45) * this.s);
        this.particles.push({
          sprite: spr,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 35 * this.s,
          life: 0,
          maxLife: 0.45 + Math.random() * 0.35,
          startScale: spr.scaleX,
          endScale: 0.04,
          gravity: 220 * this.s,
          spin: (Math.random() - 0.5) * 6
        });
      }
    }
    spawnSmokePuff(x, y) {
      const spr = this.add.image(x, y, "tex_smoke").setDepth(11).setScale(0.45 * this.s).setAlpha(0.55);
      this.particles.push({
        sprite: spr,
        vx: -this.scrollSpeed * 0.32 + (Math.random() - 0.5) * 18,
        vy: -(28 + Math.random() * 22) * this.s,
        life: 0,
        maxLife: 1.05 + Math.random() * 0.45,
        startScale: 0.42 * this.s,
        endScale: 1.25 * this.s,
        gravity: -8 * this.s,
        spin: 0
      });
    }
    spawnFloatingText(x, y, text, color = "#ffd466", fontSize = 24) {
      const txt = this.add.text(x, y, text, {
        fontFamily: "LilitaOne, sans-serif",
        fontSize: `${Math.round(fontSize * Math.max(0.75, this.s))}px`,
        color,
        stroke: "#162544",
        strokeThickness: 5
      }).setOrigin(0.5, 0.5).setDepth(25);
      this.tweens.add({
        targets: txt,
        y: y - 54 * this.s,
        alpha: 0,
        scaleX: 1.15,
        scaleY: 1.15,
        duration: 850,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(dt);
    }
    stepSimulation(dt) {
      this.simClock += dt;
      const turboActive = this.screen === "playing" && this.turboRemaining > 0;
      const speedMult = turboActive ? 1.92 : 1;
      const effectiveSpeed = this.screen === "playing" ? this.scrollSpeed * speedMult * this.s : 95 * this.s;
      this.skyTile.tilePositionX += effectiveSpeed * 0.06 * dt;
      this.hillsFarTile.tilePositionX += effectiveSpeed * 0.22 * dt;
      this.hillsNearTile.tilePositionX += effectiveSpeed * 0.52 * dt;
      for (const st of this.stars) {
        st.sprite.setAlpha(
          st.baseAlpha * (0.55 + 0.45 * Math.sin(this.simClock * st.speed + st.phase))
        );
      }
      const snowExtraX = this.activeWind === "back" ? 160 * this.s : 0;
      const snowExtraY = this.activeWind === "up" ? -120 * this.s : this.activeWind === "down" ? 120 * this.s : 0;
      for (const fl of this.snowflakes) {
        fl.sprite.y += (fl.speedY + snowExtraY) * dt;
        fl.sprite.x -= (fl.speedX + effectiveSpeed * 0.18 + snowExtraX) * dt;
        fl.sprite.x += Math.sin(this.simClock * 2 + fl.phase) * fl.swayAmp * dt;
        if (fl.sprite.y > this.viewH + 10) {
          fl.sprite.y = -10;
          fl.sprite.x = Math.random() * (this.viewW + 120);
        } else if (fl.sprite.y < -14) {
          fl.sprite.y = this.viewH + 6;
          fl.sprite.x = Math.random() * (this.viewW + 120);
        }
        if (fl.sprite.x < -12) {
          fl.sprite.x = this.viewW + 12;
        }
      }
      this.updateCottages(dt, effectiveSpeed);
      this.updateParticles(dt);
      this.updateTurboAfterimages(dt, effectiveSpeed, turboActive);
      this.updateShockwaves(dt);
      this.updateSpeedLines(dt, turboActive);
      if (this.screen !== "playing") {
        this.turboAura.clear();
        if (this.screen === "title") {
          const hoverY = import_phaser.default.Math.Linear(this.minSleighY, this.maxSleighY, 0.34) + Math.sin(this.simClock * 2.4) * 14 * this.s;
          this.sleighY = hoverY;
          this.currentSleighX = this.sleighX;
          this.sleigh.setPosition(this.currentSleighX, this.sleighY);
          this.sleigh.setRotation(Math.cos(this.simClock * 2.4) * 0.05);
          this.sleighLanternGlow.setPosition(this.currentSleighX + 44 * this.s, this.sleighY - 12 * this.s).setScale(0.85 * this.s).setAlpha(0.62).clearTint();
          this.emitSleighTrail(dt);
          this.updateHelperElves(dt, effectiveSpeed, false);
        }
        return;
      }
      this.elapsedRun += dt;
      this.distance += effectiveSpeed * dt;
      const difficulty = Math.min(1, this.elapsedRun / 115 + this.score / 18e3);
      this.scrollSpeed = this.baseScrollSpeed + difficulty * 185;
      if (this.dropCooldown > 0) this.dropCooldown -= dt;
      if (this.invulnTimer > 0) this.invulnTimer -= dt;
      if (this.turboGraceTimer > 0) this.turboGraceTimer -= dt;
      if (this.windAudioCooldown > 0) this.windAudioCooldown -= dt;
      if (this.shieldRemaining > 0) this.shieldRemaining = Math.max(0, this.shieldRemaining - dt);
      if (this.multiRemaining > 0) this.multiRemaining = Math.max(0, this.multiRemaining - dt);
      if (this.turboRemaining > 0) {
        this.turboRemaining -= dt;
        if (this.turboRemaining <= 0) {
          this.turboRemaining = 0;
          this.turboGraceTimer = 0.35;
        }
      } else {
        this.turboCharge = Math.min(100, this.turboCharge + this.TURBO_RECHARGE_PER_SEC * dt);
      }
      const targetDashX = this.turboRemaining > 0 ? 86 * this.s : 0;
      this.sleighDashOffsetX = import_phaser.default.Math.Linear(
        this.sleighDashOffsetX,
        targetDashX,
        Math.min(1, dt * (this.turboRemaining > 0 ? 9 : 5))
      );
      if (this.turboRemaining > 0) {
        this.sleighWindOffsetX = import_phaser.default.Math.Linear(this.sleighWindOffsetX, 0, Math.min(1, dt * 12));
      } else if (this.activeWind !== "back") {
        this.sleighWindOffsetX = import_phaser.default.Math.Linear(this.sleighWindOffsetX, 0, Math.min(1, dt * 4.5));
      }
      this.currentSleighX = this.sleighX + this.sleighDashOffsetX + this.sleighWindOffsetX;
      if (this.hitFlashTimer > 0) {
        this.hitFlashTimer -= dt;
        if (this.hitFlashTimer <= 0) {
          this.sleigh.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
        }
      }
      if (this.turboRemaining > 0) {
        this.sleigh.setAlpha(1);
      } else if (this.invulnTimer > 0) {
        this.sleigh.setAlpha(Math.sin(this.simClock * 28) > 0 ? 1 : 0.38);
      } else {
        this.sleigh.setAlpha(1);
      }
      this.updatePlayerSteering(dt);
      this.emitSleighTrail(dt);
      this.drawTurboAura();
      this.drawShieldBubble();
      this.updateGifts(dt, effectiveSpeed);
      this.hazardSpawnTimer -= dt;
      if (this.hazardSpawnTimer <= 0) {
        this.spawnHazard();
        const minGap = import_phaser.default.Math.Linear(1.8, 0.92, difficulty);
        const maxGap = import_phaser.default.Math.Linear(2.55, 1.42, difficulty);
        this.hazardSpawnTimer = minGap + Math.random() * (maxGap - minGap);
      }
      this.updateHazards(dt, effectiveSpeed);
      this.powerupSpawnTimer -= dt;
      if (this.powerupSpawnTimer <= 0) {
        this.spawnPowerUp();
        this.powerupSpawnTimer = 11 + Math.random() * 5.5;
      }
      this.updatePowerUps(dt, effectiveSpeed);
      this.updateHelperElves(dt, effectiveSpeed, turboActive);
      this.refreshHud();
    }
    updatePlayerSteering(dt) {
      let moveDir = 0;
      if (this.keys) {
        if (this.keys.up.isDown || this.keys.w.isDown) moveDir -= 1;
        if (this.keys.down.isDown || this.keys.s.isDown) moveDir += 1;
      }
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (let i = 0; i < pads.length; i++) {
        const gp = pads[i];
        if (!gp) continue;
        const axisY = gp.axes[1] ?? 0;
        if (Math.abs(axisY) > 0.18) {
          moveDir = import_phaser.default.Math.Clamp(axisY, -1, 1);
        } else {
          if (gp.buttons[12]?.pressed) moveDir = -1;
          if (gp.buttons[13]?.pressed) moveDir = 1;
        }
        const dropPressed = Boolean(
          gp.buttons[0]?.pressed || gp.buttons[2]?.pressed || gp.buttons[5]?.pressed
        );
        if (dropPressed && !this.prevGamepadDrop) {
          this.dropGift();
        }
        this.prevGamepadDrop = dropPressed;
        const turboPressed = Boolean(
          gp.buttons[1]?.pressed || gp.buttons[3]?.pressed || gp.buttons[4]?.pressed || gp.buttons[6]?.pressed || gp.buttons[7]?.pressed
        );
        if (turboPressed && !this.prevGamepadTurbo) {
          this.activateTurbo();
        }
        this.prevGamepadTurbo = turboPressed;
        break;
      }
      const maxSpeed = (this.turboRemaining > 0 ? 500 : 430) * this.s;
      if (this.pointerTargetY !== null) {
        const diff = this.pointerTargetY - this.sleighY;
        const desiredVy = import_phaser.default.Math.Clamp(diff * 10, -maxSpeed * 1.25, maxSpeed * 1.25);
        this.sleighVy = import_phaser.default.Math.Linear(this.sleighVy, desiredVy, Math.min(1, dt * 16));
      } else if (moveDir !== 0) {
        const targetVy = moveDir * maxSpeed;
        this.sleighVy = import_phaser.default.Math.Linear(this.sleighVy, targetVy, Math.min(1, dt * 12));
      } else {
        this.sleighVy *= Math.pow(12e-4, dt);
        if (Math.abs(this.sleighVy) < 2) this.sleighVy = 0;
      }
      this.sleighY += this.sleighVy * dt;
      if (this.sleighY < this.minSleighY) {
        this.sleighY = this.minSleighY;
        if (this.sleighVy < 0) this.sleighVy = 0;
      } else if (this.sleighY > this.maxSleighY) {
        this.sleighY = this.maxSleighY;
        if (this.sleighVy > 0) this.sleighVy = 0;
      }
      this.sleigh.setPosition(this.currentSleighX, this.sleighY);
      const targetRot = import_phaser.default.Math.Clamp(this.sleighVy / Math.max(1, maxSpeed) * 0.24, -0.25, 0.25);
      this.sleigh.setRotation(import_phaser.default.Math.Linear(this.sleigh.rotation, targetRot, Math.min(1, dt * 14)));
      const lanternGlowScale = this.turboRemaining > 0 ? 1.56 * this.s : 0.85 * this.s;
      const lanternGlowAlpha = this.turboRemaining > 0 ? 0.96 : 0.62;
      this.sleighLanternGlow.setPosition(
        this.currentSleighX + 44 * this.s,
        this.sleighY - 10 * this.s + this.sleigh.rotation * 45 * this.s
      ).setScale(lanternGlowScale).setAlpha(lanternGlowAlpha);
      if (this.turboRemaining > 0) {
        this.sleighLanternGlow.setTint(16760379);
      } else {
        this.sleighLanternGlow.clearTint();
      }
    }
    emitSleighTrail(dt) {
      this.trailTimer -= dt;
      if (this.trailTimer > 0) return;
      const isTurbo = this.screen === "playing" && this.turboRemaining > 0;
      this.trailTimer = isTurbo ? 0.012 : 0.032;
      if (this.particles.length > 260) return;
      if (isTurbo) {
        const goldPalette = [16766054, 16755243, 16775382, 16777215, 16760379];
        for (let i = 0; i < 2; i++) {
          const tint2 = goldPalette[Math.floor(Math.random() * goldPalette.length)];
          const spr2 = this.add.image(
            this.currentSleighX - (36 + Math.random() * 22) * this.s,
            this.sleighY + (Math.random() - 0.5) * 40 * this.s,
            "tex_sparkle"
          ).setDepth(17).setBlendMode(import_phaser.default.BlendModes.ADD).setTint(tint2).setScale((0.4 + Math.random() * 0.44) * this.s);
          this.particles.push({
            sprite: spr2,
            vx: -this.scrollSpeed * (1.55 + Math.random() * 0.55) * this.s,
            vy: (Math.random() - 0.5) * 64 * this.s,
            life: 0,
            maxLife: 0.36 + Math.random() * 0.24,
            startScale: spr2.scaleX,
            endScale: 0.03,
            gravity: 0,
            spin: (Math.random() < 0.5 ? -1 : 1) * (6 + Math.random() * 6)
          });
        }
        const dustSpr = this.add.image(
          this.currentSleighX - (30 + Math.random() * 24) * this.s,
          this.sleighY + (Math.random() - 0.5) * 32 * this.s,
          "tex_stardust"
        ).setDepth(17).setBlendMode(import_phaser.default.BlendModes.ADD).setTint(Math.random() < 0.65 ? 16766054 : 16752430).setScale((0.55 + Math.random() * 0.45) * this.s);
        this.particles.push({
          sprite: dustSpr,
          vx: -this.scrollSpeed * (1.25 + Math.random() * 0.4) * this.s,
          vy: (Math.random() - 0.5) * 42 * this.s,
          life: 0,
          maxLife: 0.42 + Math.random() * 0.2,
          startScale: dustSpr.scaleX,
          endScale: 0.05,
          gravity: 0,
          spin: 0,
          baseAlpha: 0.9
        });
        const streakSpr = this.add.image(
          this.currentSleighX - (42 + Math.random() * 20) * this.s,
          this.sleighY + (Math.random() - 0.5) * 36 * this.s,
          "tex_streak"
        ).setDepth(17).setBlendMode(import_phaser.default.BlendModes.ADD).setTint(Math.random() < 0.5 ? 16770180 : 16757560).setScale((0.75 + Math.random() * 0.7) * this.s, (0.45 + Math.random() * 0.4) * this.s);
        this.particles.push({
          sprite: streakSpr,
          vx: -this.scrollSpeed * (2.15 + Math.random() * 0.6) * this.s,
          vy: (Math.random() - 0.5) * 18 * this.s,
          life: 0,
          maxLife: 0.22 + Math.random() * 0.14,
          startScale: streakSpr.scaleX,
          endScale: 0.25 * this.s,
          gravity: 0,
          spin: 0,
          baseAlpha: 0.88
        });
        return;
      }
      const tint = this.shieldRemaining > 0 ? 7398911 : Math.random() < 0.65 ? 16767334 : 16777215;
      const spr = this.add.image(
        this.currentSleighX - 46 * this.s + (Math.random() - 0.5) * 14 * this.s,
        this.sleighY + 12 * this.s + (Math.random() - 0.5) * 14 * this.s,
        "tex_sparkle"
      ).setDepth(17).setBlendMode(import_phaser.default.BlendModes.ADD).setTint(tint).setScale((0.26 + Math.random() * 0.24) * this.s);
      this.particles.push({
        sprite: spr,
        vx: -this.scrollSpeed * 0.55 * this.s,
        vy: (Math.random() - 0.5) * 26 * this.s,
        life: 0,
        maxLife: 0.42 + Math.random() * 0.2,
        startScale: spr.scaleX,
        endScale: 0.02,
        gravity: 10 * this.s,
        spin: 3
      });
    }
    updateTurboAfterimages(dt, effectiveSpeed, turboActive) {
      if (turboActive) {
        this.afterimageTimer -= dt;
        if (this.afterimageTimer <= 0 && this.turboAfterimages.length < 10) {
          this.afterimageTimer = 0.032;
          const ghost = this.add.image(this.currentSleighX - 6 * this.s, this.sleighY, "sleigh").setOrigin(0.5, 0.5).setDepth(17).setRotation(this.sleigh.rotation).setScale(this.sleigh.scaleX * 1.07, this.sleigh.scaleY * 0.96).setBlendMode(import_phaser.default.BlendModes.ADD).setTint(this.turboAfterimages.length % 2 === 0 ? 16766054 : 16754470).setAlpha(0.46);
          this.turboAfterimages.push({
            sprite: ghost,
            life: 0,
            maxLife: 0.25,
            startAlpha: 0.46,
            vx: -effectiveSpeed * 0.48
          });
        }
      }
      for (let i = this.turboAfterimages.length - 1; i >= 0; i--) {
        const ai = this.turboAfterimages[i];
        ai.life += dt;
        if (ai.life >= ai.maxLife) {
          ai.sprite.destroy();
          this.turboAfterimages.splice(i, 1);
          continue;
        }
        const t = ai.life / ai.maxLife;
        ai.sprite.x += ai.vx * dt;
        ai.sprite.setAlpha(ai.startAlpha * (1 - t) * (1 - t));
        ai.sprite.scaleX += dt * 0.14 * this.s;
      }
    }
    drawTurboAura() {
      this.turboAura.clear();
      if (this.turboRemaining <= 0) return;
      const pulse = 1 + Math.sin(this.simClock * 24) * 0.08;
      const cx = this.currentSleighX;
      const cy = this.sleighY;
      const tailLen = 195 * this.s * pulse;
      this.turboAura.fillStyle(16755243, 0.2);
      this.turboAura.beginPath();
      this.turboAura.moveTo(cx - 10 * this.s, cy - 28 * this.s);
      this.turboAura.lineTo(cx - tailLen, cy - 6 * this.s);
      this.turboAura.lineTo(cx - tailLen, cy + 6 * this.s);
      this.turboAura.lineTo(cx - 10 * this.s, cy + 28 * this.s);
      this.turboAura.closePath();
      this.turboAura.fillPath();
      this.turboAura.fillStyle(16773288, 0.22);
      this.turboAura.beginPath();
      this.turboAura.moveTo(cx - 4 * this.s, cy - 15 * this.s);
      this.turboAura.lineTo(cx - tailLen * 0.78, cy - 2 * this.s);
      this.turboAura.lineTo(cx - tailLen * 0.78, cy + 2 * this.s);
      this.turboAura.lineTo(cx - 4 * this.s, cy + 15 * this.s);
      this.turboAura.closePath();
      this.turboAura.fillPath();
      this.turboAura.fillStyle(16755243, 0.24);
      this.turboAura.fillEllipse(cx + 8 * this.s, cy, 186 * this.s * pulse, 80 * this.s * pulse);
      this.turboAura.fillStyle(16771205, 0.3);
      this.turboAura.fillEllipse(cx + 18 * this.s, cy, 138 * this.s * pulse, 54 * this.s * pulse);
      this.turboAura.lineStyle(3.4 * this.s, 16774592, 0.88);
      this.turboAura.beginPath();
      this.turboAura.moveTo(cx - 60 * this.s, cy - 31 * this.s * pulse);
      this.turboAura.lineTo(cx + 78 * this.s * pulse, cy);
      this.turboAura.lineTo(cx - 60 * this.s, cy + 31 * this.s * pulse);
      this.turboAura.strokePath();
      this.turboAura.lineStyle(2.2 * this.s, 16766054, 0.72);
      this.turboAura.beginPath();
      this.turboAura.moveTo(cx - 44 * this.s, cy - 22 * this.s * pulse);
      this.turboAura.lineTo(cx + 90 * this.s * pulse, cy);
      this.turboAura.lineTo(cx - 44 * this.s, cy + 22 * this.s * pulse);
      this.turboAura.strokePath();
    }
    drawShieldBubble() {
      this.shieldBubble.clear();
      if (this.shieldRemaining <= 0) return;
      const pulse = 1 + Math.sin(this.simClock * 8) * 0.05;
      const rx = 74 * this.s * pulse;
      const ry = 48 * this.s * pulse;
      this.shieldBubble.lineStyle(3 * this.s, 8448255, 0.85);
      this.shieldBubble.fillStyle(4572415, 0.16);
      this.shieldBubble.fillEllipse(this.currentSleighX, this.sleighY, rx * 2, ry * 2);
      this.shieldBubble.strokeEllipse(this.currentSleighX, this.sleighY, rx * 2, ry * 2);
    }
    updateSpeedLines(dt, turboActive) {
      this.speedLinesGfx.clear();
      if (turboActive) {
        const edgeH = Math.round(28 * this.s);
        const edgeAlpha = 0.1 + Math.sin(this.simClock * 18) * 0.03;
        this.speedLinesGfx.fillStyle(16763213, edgeAlpha);
        this.speedLinesGfx.fillRect(0, 0, this.viewW, edgeH);
        this.speedLinesGfx.fillRect(0, this.viewH - edgeH, this.viewW, edgeH);
        if (this.speedLines.length < 40) {
          for (let i = 0; i < 4; i++) {
            const roll = Math.random();
            this.speedLines.push({
              x: this.viewW + Math.random() * 140,
              y: Math.random() * (this.groundY - 16 * this.s),
              len: (105 + Math.random() * 200) * this.s,
              speed: (1450 + Math.random() * 820) * this.s,
              alpha: 0.26 + Math.random() * 0.5,
              color: roll < 0.5 ? 16766054 : roll < 0.78 ? 16775388 : roll < 0.9 ? 16754470 : 13497343,
              thickness: (1.8 + Math.random() * 2.8) * this.s
            });
          }
        }
      }
      for (let i = this.speedLines.length - 1; i >= 0; i--) {
        const ln = this.speedLines[i];
        ln.x -= ln.speed * dt;
        if (!turboActive) {
          ln.alpha -= dt * 2.4;
        }
        if (ln.x + ln.len < -24 || ln.alpha <= 0.02) {
          this.speedLines.splice(i, 1);
          continue;
        }
        this.speedLinesGfx.lineStyle(ln.thickness, ln.color, ln.alpha);
        this.speedLinesGfx.beginPath();
        this.speedLinesGfx.moveTo(ln.x, ln.y);
        this.speedLinesGfx.lineTo(ln.x + ln.len, ln.y);
        this.speedLinesGfx.strokePath();
      }
    }
    updateShockwaves(dt) {
      this.fxGfx.clear();
      for (let i = this.shockwaves.length - 1; i >= 0; i--) {
        const sw = this.shockwaves[i];
        sw.life += dt;
        if (sw.life >= sw.maxLife) {
          this.shockwaves.splice(i, 1);
          continue;
        }
        const t = sw.life / sw.maxLife;
        const r = import_phaser.default.Math.Linear(sw.radius, sw.maxRadius, 1 - Math.pow(1 - t, 3));
        const alpha = (1 - t) * 0.9;
        this.fxGfx.lineStyle((4.5 - t * 3) * this.s, sw.color, alpha);
        this.fxGfx.strokeCircle(sw.x, sw.y, r);
      }
    }
    updateCottages(dt, effectiveSpeed) {
      let rightmostX = -999;
      for (let i = this.cottages.length - 1; i >= 0; i--) {
        const c = this.cottages[i];
        c.sprite.x -= effectiveSpeed * dt;
        this.syncCottageAccessories(c);
        c.smokeTimer -= dt;
        if (c.smokeTimer <= 0) {
          c.smokeTimer = c.hasTarget && !c.delivered ? 0.38 + Math.random() * 0.25 : 0.75 + Math.random() * 0.5;
          const mouth = this.getChimneyMouth(c);
          this.spawnSmokePuff(mouth.x, mouth.y - 6 * this.s);
        }
        if (c.sprite.x > rightmostX) rightmostX = c.sprite.x;
        if (c.sprite.x < -220 * this.s) {
          c.sprite.destroy();
          c.glow?.destroy();
          c.chevron?.destroy();
          this.cottages.splice(i, 1);
        }
      }
      if (rightmostX < this.viewW + 180 * this.s) {
        const gap = (265 + Math.random() * 145) * this.s;
        this.spawnCottage(Math.max(this.viewW + 120 * this.s, rightmostX + gap), true);
      }
    }
    updateGifts(dt, effectiveSpeed) {
      const gravity = 560 * this.s;
      for (let i = this.gifts.length - 1; i >= 0; i--) {
        const g = this.gifts[i];
        if (g.elfCarried) {
          g.sprite.rotation += g.rotSpeed * 0.5 * dt;
          continue;
        }
        g.vy += gravity * dt;
        if (this.shieldRemaining > 0) {
          let bestMouth = null;
          let bestDist = 175 * this.s;
          for (const c of this.cottages) {
            if (!c.hasTarget || c.delivered) continue;
            const m = this.getChimneyMouth(c);
            const d = import_phaser.default.Math.Distance.Between(g.sprite.x, g.sprite.y, m.x, m.y);
            if (d < bestDist) {
              bestDist = d;
              bestMouth = m;
            }
          }
          if (bestMouth) {
            g.sprite.x = import_phaser.default.Math.Linear(g.sprite.x, bestMouth.x, Math.min(1, dt * 7));
          }
        }
        g.sprite.x += (g.vx - effectiveSpeed * 0.55) * dt;
        g.sprite.y += g.vy * dt;
        g.sprite.rotation += g.rotSpeed * dt;
        let delivered = false;
        for (const c of this.cottages) {
          if (!c.hasTarget || c.delivered) continue;
          const mouth = this.getChimneyMouth(c);
          const dx = Math.abs(g.sprite.x - mouth.x);
          const dy = Math.abs(g.sprite.y - mouth.y);
          if (dx <= 44 * this.s && dy <= 34 * this.s) {
            this.handleGiftDelivered(c, mouth.x, mouth.y);
            delivered = true;
            break;
          }
        }
        if (delivered) {
          g.active = false;
          g.sprite.destroy();
          this.gifts.splice(i, 1);
          continue;
        }
        if (g.sprite.y >= this.groundY - 6 * this.s) {
          this.spawnBurst(g.sprite.x, this.groundY - 6 * this.s, 7, [16777215, 13428991], 85);
          if (this.combo > 1) {
            this.spawnFloatingText(g.sprite.x, this.groundY - 34 * this.s, "STREAK LOST", "#ff9aa2", 16);
          }
          this.combo = 1;
          festiveAudio.playMiss();
          g.active = false;
          g.sprite.destroy();
          this.gifts.splice(i, 1);
        } else if (g.sprite.x < -80 || g.sprite.x > this.viewW + 120) {
          g.active = false;
          g.sprite.destroy();
          this.gifts.splice(i, 1);
        }
      }
    }
    handleGiftDelivered(c, mx, my) {
      c.delivered = true;
      c.glow?.destroy();
      c.glow = null;
      c.chevron?.destroy();
      c.chevron = null;
      const points = 100 * this.combo;
      this.score += points;
      this.giftsDelivered += 1;
      this.combo += 1;
      if (this.combo > this.maxCombo) this.maxCombo = this.combo;
      if (this.turboRemaining <= 0) {
        this.turboCharge = Math.min(100, this.turboCharge + 18);
      }
      if (this.score > this.highScore) {
        this.highScore = this.score;
        void persistHighScore(this.highScore);
      }
      festiveAudio.playDeliver(this.combo - 1);
      this.tweens.add({
        targets: c.sprite,
        scaleX: c.baseScale * 1.14,
        scaleY: c.baseScale * 0.87,
        duration: 90,
        yoyo: true,
        ease: "Back.easeOut"
      });
      this.spawnBurst(mx, my - 6 * this.s, 18, [16766054, 16735842, 5631940, 16777215], 175);
      this.spawnFloatingText(mx, my - 24 * this.s, `+${points}`, "#fff4a3", 24);
      if (this.combo - 1 >= 2) {
        this.spawnFloatingText(mx, my - 56 * this.s, `COMBO x${this.combo - 1}!`, "#ff9f43", 22);
      }
      for (let k = 0; k < 3; k++) {
        this.spawnSmokePuff(mx + (k - 1) * 8 * this.s, my - 10 * this.s);
      }
      if (this.giftsDelivered > 0 && this.giftsDelivered % 10 === 0) {
        this.triggerMilestoneCelebration(this.giftsDelivered);
      }
    }
    triggerMilestoneCelebration(count) {
      this.milestonesReached += 1;
      const milestoneBonus = 250;
      this.score += milestoneBonus;
      if (this.score > this.highScore) {
        this.highScore = this.score;
        void persistHighScore(this.highScore);
      }
      const tierIndex = Math.floor(count / 10) - 1;
      const titles = [
        `${count} GIFTS DELIVERED!`,
        `${count} GIFTS! HOLIDAY HERO!`,
        `${count} GIFTS! NORTH POLE STAR!`,
        `${count} GIFTS! FESTIVE LEGEND!`
      ];
      const subtitles = [
        `HOORAY! HOLIDAY CHEER!  +${milestoneBonus}`,
        `SLEIGH CREW CHEERS!  +${milestoneBonus}`,
        `WINTER VILLAGE CELEBRATES!  +${milestoneBonus}`,
        `UNSTOPPABLE HOLIDAY MAGIC!  +${milestoneBonus}`
      ];
      const titleText = titles[tierIndex % titles.length];
      const subText = subtitles[tierIndex % subtitles.length];
      festiveAudio.playMilestoneFanfare();
      navigator.vibrate?.([20, 40, 25]);
      const compact = this.viewW < 560;
      this.milestoneBannerTitle.setFontSize(compact ? "20px" : "28px").setText(titleText).setPosition(0, compact ? -9 : -11);
      this.milestoneBannerSub.setFontSize(compact ? "12.5px" : "15.5px").setText(subText).setPosition(0, compact ? 13 : 17);
      const plaqueW = Math.min(
        this.viewW - 32,
        Math.max(this.milestoneBannerTitle.width, this.milestoneBannerSub.width) + (compact ? 42 : 68)
      );
      const plaqueH = compact ? 62 : 76;
      this.milestoneBannerBg.clear();
      this.milestoneBannerBg.fillStyle(16766054, 0.22);
      this.milestoneBannerBg.fillRoundedRect(-plaqueW / 2 - 6, -plaqueH / 2 - 6, plaqueW + 12, plaqueH + 12, 22);
      this.milestoneBannerBg.fillStyle(10362660, 0.94);
      this.milestoneBannerBg.fillRoundedRect(-plaqueW / 2, -plaqueH / 2, plaqueW, plaqueH, 18);
      this.milestoneBannerBg.lineStyle(3, 16766054, 0.95);
      this.milestoneBannerBg.strokeRoundedRect(-plaqueW / 2, -plaqueH / 2, plaqueW, plaqueH, 18);
      this.hideMilestoneBannerImmediate();
      const baseY = Math.max(128, Math.round(this.viewH * 0.24));
      this.milestoneBannerContainer.setPosition(this.viewW * 0.5, baseY + 18).setScale(0.45).setAlpha(0).setVisible(true);
      this.milestoneTween = this.tweens.add({
        targets: this.milestoneBannerContainer,
        y: baseY,
        scaleX: 1,
        scaleY: 1,
        alpha: 1,
        duration: 360,
        ease: "Back.easeOut"
      });
      this.milestoneHideTimer = this.time.delayedCall(2150, () => {
        if (!this.milestoneBannerContainer) return;
        this.milestoneTween = this.tweens.add({
          targets: this.milestoneBannerContainer,
          y: baseY - 26,
          alpha: 0,
          scaleX: 0.92,
          scaleY: 0.92,
          duration: 420,
          ease: "Cubic.easeIn",
          onComplete: () => {
            this.milestoneBannerContainer.setVisible(false);
          }
        });
      });
      this.spawnMilestoneConfetti();
      this.shockwaves.push({
        x: this.currentSleighX,
        y: this.sleighY,
        radius: 18 * this.s,
        maxRadius: 130 * this.s,
        life: 0,
        maxLife: 0.5,
        color: 16766054
      });
    }
    spawnMilestoneConfetti() {
      const confettiColors = [16729943, 3069299, 16766054, 7398911, 16777215, 16744118];
      const bannerY = Math.max(128, Math.round(this.viewH * 0.24));
      for (let i = 0; i < 42; i++) {
        const fromBanner = i < 22;
        const sx = fromBanner ? this.viewW * 0.5 + (Math.random() - 0.5) * Math.min(340, this.viewW * 0.65) : Math.random() * this.viewW;
        const sy = fromBanner ? bannerY + (Math.random() - 0.5) * 32 : 20 + Math.random() * 60;
        const isStar = i % 4 === 0;
        const tint = confettiColors[i % confettiColors.length];
        const spr = this.add.image(sx, sy, isStar ? "tex_sparkle" : "tex_confetti").setDepth(27).setTint(tint).setScale((isStar ? 0.45 + Math.random() * 0.45 : 0.75 + Math.random() * 0.65) * this.s);
        if (isStar) {
          spr.setBlendMode(import_phaser.default.BlendModes.ADD);
        }
        this.particles.push({
          sprite: spr,
          vx: (Math.random() - 0.5) * (fromBanner ? 240 : 120) * this.s,
          vy: (fromBanner ? -110 - Math.random() * 110 : 40 + Math.random() * 90) * this.s,
          life: 0,
          maxLife: 1.55 + Math.random() * 0.9,
          startScale: spr.scaleX,
          endScale: spr.scaleX * 0.6,
          gravity: 210 * this.s,
          spin: (Math.random() < 0.5 ? -1 : 1) * (5 + Math.random() * 8),
          drag: 0.975,
          swayAmp: (38 + Math.random() * 44) * this.s,
          swayFreq: 4 + Math.random() * 3.5,
          phase: Math.random() * Math.PI * 2,
          baseAlpha: 1
        });
      }
    }
    findNearestTargetCottage(x, y) {
      let best = null;
      let bestDist = Infinity;
      for (const c of this.cottages) {
        if (!c.hasTarget || c.delivered) continue;
        if (c.sprite.x < 32 * this.s || c.sprite.x > this.viewW - 24 * this.s) continue;
        const mouth = this.getChimneyMouth(c);
        const d = import_phaser.default.Math.Distance.Between(x, y, mouth.x, mouth.y);
        if (d < bestDist) {
          bestDist = d;
          best = c;
        }
      }
      return best;
    }
    findMissedGiftForElf() {
      for (const g of this.gifts) {
        if (!g.active || g.elfClaimed || g.elfCarried) continue;
        if (g.vy < 75 * this.s) continue;
        if (g.sprite.y < this.groundY - 195 * this.s || g.sprite.y > this.groundY - 16 * this.s) {
          continue;
        }
        if (g.sprite.x < 24 * this.s || g.sprite.x > this.viewW - 40 * this.s) continue;
        const nearestCottage = this.findNearestTargetCottage(g.sprite.x, g.sprite.y);
        if (!nearestCottage) continue;
        const mouth = this.getChimneyMouth(nearestCottage);
        const dx = Math.abs(g.sprite.x - mouth.x);
        const dy = g.sprite.y - mouth.y;
        const aboutToMiss = dx > 48 * this.s || dy > 16 * this.s;
        if (aboutToMiss && dx < 320 * this.s) {
          return { gift: g, cottage: nearestCottage };
        }
      }
      return null;
    }
    findPowerUpForElf() {
      for (const p of this.powerups) {
        if (p.elfClaimed) continue;
        if (p.sprite.x < 36 * this.s || p.sprite.x > this.viewW - 44 * this.s) continue;
        const dy = Math.abs(p.sprite.y - this.sleighY);
        const dx = p.sprite.x - this.currentSleighX;
        const isDistantVertical = dx > 40 * this.s && dx < this.viewW * 0.62 && dy > 95 * this.s;
        const isSlippingPast = dx <= 40 * this.s && dx > -95 * this.s && dy > 45 * this.s;
        if (isDistantVertical || isSlippingPast) {
          return p;
        }
      }
      return null;
    }
    updateHelperElves(dt, effectiveSpeed, turboActive) {
      const baseScale = 0.175 * this.s;
      for (const elf of this.helperElves) {
        const formationX = this.currentSleighX + (elf.offsetX - (turboActive ? 22 : 0)) * this.s;
        const bob = Math.sin(this.simClock * 4.6 + elf.phase) * 10 * this.s;
        const formationY = import_phaser.default.Math.Clamp(
          this.sleighY + elf.offsetY * this.s + bob,
          this.minSleighY - 12 * this.s,
          this.maxSleighY + 18 * this.s
        );
        if (this.screen !== "playing") {
          elf.x = import_phaser.default.Math.Linear(elf.x, formationX, Math.min(1, dt * 8));
          elf.y = import_phaser.default.Math.Linear(elf.y, formationY, Math.min(1, dt * 8));
          elf.sprite.setPosition(elf.x, elf.y).setScale(baseScale, baseScale * (1 + Math.sin(this.simClock * 14 + elf.phase) * 0.04)).setRotation(Math.cos(this.simClock * 4.6 + elf.phase) * 0.09).setFlipX(false);
          elf.glow.setPosition(elf.x, elf.y).setScale(0.42 * this.s);
          continue;
        }
        if (elf.cooldown > 0) {
          elf.cooldown = Math.max(0, elf.cooldown - dt);
        }
        let desiredX = formationX;
        let desiredY = formationY;
        let moveSpeed = 520 * this.s;
        if (elf.state === "formation") {
          const prevX = elf.x;
          const prevY = elf.y;
          elf.x = import_phaser.default.Math.Linear(elf.x, formationX, Math.min(1, dt * 7.5));
          elf.y = import_phaser.default.Math.Linear(elf.y, formationY, Math.min(1, dt * 7.5));
          elf.vx = (elf.x - prevX) / Math.max(1e-3, dt);
          elf.vy = (elf.y - prevY) / Math.max(1e-3, dt);
          if (elf.cooldown <= 0) {
            const missed = this.findMissedGiftForElf();
            if (missed) {
              missed.gift.elfClaimed = true;
              elf.targetGift = missed.gift;
              elf.targetCottage = missed.cottage;
              elf.state = "catching_gift";
              festiveAudio.playElfChime();
              this.spawnBurst(elf.x, elf.y, 8, [10223574, 16766054, 16777215], 110);
            } else {
              const p = this.findPowerUpForElf();
              if (p) {
                p.elfClaimed = true;
                elf.targetPowerUp = p;
                elf.state = "fetching_powerup";
                festiveAudio.playElfChime();
                this.spawnBurst(elf.x, elf.y, 8, [7398911, 16766054, 16777215], 110);
              }
            }
          }
        } else if (elf.state === "catching_gift") {
          const g = elf.targetGift;
          if (!g || !g.active || !this.gifts.includes(g)) {
            elf.targetGift = null;
            elf.targetCottage = null;
            elf.state = "returning";
          } else {
            desiredX = g.sprite.x;
            desiredY = g.sprite.y;
            moveSpeed = 820 * this.s;
            const dist = import_phaser.default.Math.Distance.Between(elf.x, elf.y, desiredX, desiredY);
            if (dist < 85 * this.s && g.sprite.y > this.groundY - 42 * this.s) {
              g.vy = Math.min(g.vy, 20 * this.s);
            }
            if (dist <= 38 * this.s) {
              g.elfCarried = true;
              g.vx = 0;
              g.vy = 0;
              this.spawnBurst(g.sprite.x, g.sprite.y, 12, [10223574, 16766054, 16777215], 140);
              this.spawnFloatingText(elf.x, elf.y - 24 * this.s, "ELF SAVE!", "#9bffd6", 18);
              festiveAudio.playElfChime();
              const target = this.findNearestTargetCottage(elf.x, elf.y);
              if (target) {
                elf.targetCottage = target;
                elf.state = "delivering_gift";
              } else {
                g.active = false;
                const gIdx = this.gifts.indexOf(g);
                if (gIdx !== -1) this.gifts.splice(gIdx, 1);
                g.sprite.destroy();
                elf.targetGift = null;
                elf.targetCottage = null;
                elf.cooldown = 4.5;
                elf.state = "returning";
              }
            } else {
              this.steerElfToward(elf, desiredX, desiredY, moveSpeed, dt);
            }
          }
        } else if (elf.state === "delivering_gift") {
          const g = elf.targetGift;
          let c = elf.targetCottage;
          if (!g || !g.active || !this.gifts.includes(g)) {
            elf.targetGift = null;
            elf.targetCottage = null;
            elf.state = "returning";
          } else {
            if (!c || c.delivered || !this.cottages.includes(c)) {
              c = this.findNearestTargetCottage(elf.x, elf.y);
              elf.targetCottage = c;
            }
            if (!c) {
              g.elfCarried = false;
              g.elfClaimed = false;
              elf.targetGift = null;
              elf.cooldown = 4;
              elf.state = "returning";
            } else {
              const mouth = this.getChimneyMouth(c);
              desiredX = mouth.x;
              desiredY = mouth.y - 12 * this.s;
              moveSpeed = Math.max(860 * this.s, effectiveSpeed * 1.45);
              this.steerElfToward(elf, desiredX, desiredY, moveSpeed, dt);
              const facingDir = elf.vx < -30 ? -1 : 1;
              g.sprite.setPosition(elf.x + facingDir * 16 * this.s, elf.y + 8 * this.s);
              const dist = import_phaser.default.Math.Distance.Between(elf.x, elf.y, desiredX, desiredY);
              if (dist <= 34 * this.s) {
                this.handleGiftDelivered(c, mouth.x, mouth.y);
                this.elfAssists += 1;
                this.spawnBurst(mouth.x, mouth.y - 10 * this.s, 14, [10223574, 16766054, 16777215], 165);
                g.active = false;
                const gIdx = this.gifts.indexOf(g);
                if (gIdx !== -1) this.gifts.splice(gIdx, 1);
                g.sprite.destroy();
                elf.targetGift = null;
                elf.targetCottage = null;
                elf.cooldown = 6.5;
                elf.state = "returning";
              }
            }
          }
        } else if (elf.state === "fetching_powerup") {
          const p = elf.targetPowerUp;
          const pIdx = p ? this.powerups.indexOf(p) : -1;
          if (!p || pIdx === -1) {
            elf.targetPowerUp = null;
            elf.state = "returning";
          } else {
            desiredX = p.sprite.x;
            desiredY = p.sprite.y;
            moveSpeed = 790 * this.s;
            this.steerElfToward(elf, desiredX, desiredY, moveSpeed, dt);
            const dist = import_phaser.default.Math.Distance.Between(elf.x, elf.y, desiredX, desiredY);
            if (dist <= 40 * this.s) {
              this.collectPowerUp(p, pIdx, true);
              this.elfAssists += 1;
              elf.targetPowerUp = null;
              elf.cooldown = 6.5;
              elf.state = "returning";
            }
          }
        } else if (elf.state === "returning") {
          moveSpeed = 700 * this.s;
          this.steerElfToward(elf, formationX, formationY, moveSpeed, dt);
          const dist = import_phaser.default.Math.Distance.Between(elf.x, elf.y, formationX, formationY);
          if (dist <= 24 * this.s) {
            elf.state = "formation";
          }
        }
        const isDarting = elf.state !== "formation";
        const flutter = 1 + Math.sin(this.simClock * (isDarting ? 24 : 14) + elf.phase) * 0.06;
        const flipLeft = isDarting && elf.vx < -40;
        const tilt = import_phaser.default.Math.Clamp(elf.vy / (650 * this.s), -0.32, 0.32) * (flipLeft ? -1 : 1);
        elf.sprite.setPosition(elf.x, elf.y).setScale(baseScale, baseScale * flutter).setFlipX(flipLeft).setRotation(import_phaser.default.Math.Linear(elf.sprite.rotation, tilt, Math.min(1, dt * 14)));
        elf.glow.setPosition(elf.x, elf.y).setScale((isDarting || turboActive ? 0.56 : 0.4) * this.s).setAlpha(isDarting || turboActive ? 0.65 : 0.38);
        elf.trailTimer -= dt;
        if (elf.trailTimer <= 0 && this.particles.length < 260) {
          elf.trailTimer = isDarting ? 0.025 : turboActive ? 0.04 : 0.11;
          const spr = this.add.image(
            elf.x - (flipLeft ? -14 : 14) * this.s,
            elf.y + (Math.random() - 0.5) * 10 * this.s,
            "tex_sparkle"
          ).setDepth(16).setBlendMode(import_phaser.default.BlendModes.ADD).setTint(turboActive ? 16766054 : elf.textureKey === "helper_elf_a" ? 10223574 : 16770186).setScale(((isDarting ? 0.28 : 0.18) + Math.random() * 0.16) * this.s);
          this.particles.push({
            sprite: spr,
            vx: -effectiveSpeed * 0.35 + (Math.random() - 0.5) * 28 * this.s,
            vy: (Math.random() - 0.5) * 28 * this.s,
            life: 0,
            maxLife: isDarting ? 0.32 : 0.28,
            startScale: spr.scaleX,
            endScale: 0.02,
            gravity: 0,
            spin: 5
          });
        }
      }
    }
    steerElfToward(elf, tx, ty, speed, dt) {
      const dx = tx - elf.x;
      const dy = ty - elf.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 1e-3) return;
      const step = Math.min(dist, speed * dt);
      const nx = dx / dist;
      const ny = dy / dist;
      elf.vx = nx * speed;
      elf.vy = ny * speed;
      elf.x += nx * step;
      elf.y += ny * step;
    }
    drawSquallVortex(h) {
      const g = h.vfx;
      if (!g) return;
      g.clear();
      const r = h.vortexRadius ?? 118 * this.s;
      const spin = this.simClock * 4.2 * (h.spinDir ?? 1) + h.phase;
      g.fillStyle(10217471, 0.11);
      g.fillCircle(h.x, h.y, r);
      g.lineStyle(2 * this.s, 13103871, 0.38);
      g.strokeCircle(h.x, h.y, r);
      for (let k = 0; k < 3; k++) {
        const a0 = spin + k * Math.PI * 2 / 3;
        g.lineStyle(3.2 * this.s, k === 0 ? 16777215 : 9168127, 0.65);
        g.beginPath();
        g.arc(h.x, h.y, r * 0.78, a0, a0 + 1.15, false);
        g.strokePath();
        g.lineStyle(2.4 * this.s, 15399167, 0.55);
        g.beginPath();
        g.arc(h.x, h.y, r * 0.48, a0 + 0.5, a0 + 1.85, false);
        g.strokePath();
      }
    }
    drawIcyWind(h) {
      const g = h.vfx;
      if (!g) return;
      g.clear();
      const dir = h.windDir ?? "back";
      const rx = h.hitRadiusX;
      const ry = h.hitRadiusY;
      const x0 = h.x - rx;
      const y0 = h.y - ry;
      const w = rx * 2;
      const hgt = ry * 2;
      g.fillStyle(7001343, 0.16);
      g.fillRoundedRect(x0, y0, w, hgt, 18 * this.s);
      g.lineStyle(2 * this.s, 12120575, 0.45);
      g.strokeRoundedRect(x0, y0, w, hgt, 18 * this.s);
      const phase = (this.simClock * 2.6 + h.phase) % 1;
      if (dir === "up" || dir === "down") {
        const sign = dir === "up" ? -1 : 1;
        for (let i = 0; i < 5; i++) {
          const sx = x0 + (i + 0.5) / 5 * w;
          const t = (phase + i * 0.21) % 1;
          const sy = dir === "up" ? y0 + hgt - t * hgt : y0 + t * hgt;
          const streakLen = 30 * this.s;
          g.lineStyle(2.4 * this.s, i % 2 === 0 ? 16777215 : 9169407, 0.72 * Math.sin(t * Math.PI));
          g.beginPath();
          g.moveTo(sx, sy);
          g.lineTo(sx, sy + sign * streakLen);
          g.strokePath();
        }
        for (let c = 0; c < 3; c++) {
          const t = (phase + c / 3) % 1;
          const cy = dir === "up" ? y0 + hgt - 14 * this.s - t * (hgt - 28 * this.s) : y0 + 14 * this.s + t * (hgt - 28 * this.s);
          const alpha = 0.85 * Math.sin(t * Math.PI);
          const chevW = 16 * this.s;
          const chevH = 10 * this.s * sign;
          g.lineStyle(3.2 * this.s, 15268863, alpha);
          g.beginPath();
          g.moveTo(h.x - chevW, cy - chevH);
          g.lineTo(h.x, cy + chevH * 0.4);
          g.lineTo(h.x + chevW, cy - chevH);
          g.strokePath();
        }
      } else {
        for (let i = 0; i < 5; i++) {
          const sy = y0 + (i + 0.5) / 5 * hgt;
          const t = (phase + i * 0.19) % 1;
          const sx = x0 + w - t * w;
          const streakLen = 36 * this.s;
          g.lineStyle(2.4 * this.s, i % 2 === 0 ? 16777215 : 9169407, 0.75 * Math.sin(t * Math.PI));
          g.beginPath();
          g.moveTo(sx, sy);
          g.lineTo(sx - streakLen, sy);
          g.strokePath();
        }
        for (let c = 0; c < 3; c++) {
          const t = (phase + c / 3) % 1;
          const cx = x0 + w - 16 * this.s - t * (w - 32 * this.s);
          const alpha = 0.88 * Math.sin(t * Math.PI);
          const chevW = 10 * this.s;
          const chevH = 15 * this.s;
          g.lineStyle(3.2 * this.s, 15268863, alpha);
          g.beginPath();
          g.moveTo(cx + chevW, h.y - chevH);
          g.lineTo(cx - chevW * 0.4, h.y);
          g.lineTo(cx + chevW, h.y + chevH);
          g.strokePath();
        }
      }
    }
    destroyHazard(h, idx) {
      h.sprite?.destroy();
      h.vfx?.destroy();
      this.hazards.splice(idx, 1);
    }
    smashHazard(h, idx, hx, hy) {
      this.hazardsSmashed += 1;
      const bonus = 100;
      this.score += bonus;
      if (this.score > this.highScore) {
        this.highScore = this.score;
        void persistHighScore(this.highScore);
      }
      const label = h.type === "wind" ? `+${bonus} WIND SMASH!` : `+${bonus} TURBO SMASH!`;
      this.spawnBurst(hx, hy, 22, [16769658, 16752430, 10221311, 16777215], 230);
      this.shockwaves.push({
        x: hx,
        y: hy,
        radius: 14 * this.s,
        maxRadius: 92 * this.s,
        life: 0,
        maxLife: 0.32,
        color: 16769658
      });
      this.spawnFloatingText(hx, hy - 22 * this.s, label, "#ffe27a", 23);
      this.cameras.main.shake(110, 7e-3);
      festiveAudio.playTurboSmash();
      navigator.vibrate?.(20);
      this.destroyHazard(h, idx);
    }
    updateHazards(dt, effectiveSpeed) {
      const sleighRx = 46 * this.s;
      const sleighRy = 22 * this.s;
      this.activeWind = null;
      for (let i = this.hazards.length - 1; i >= 0; i--) {
        const h = this.hazards[i];
        h.x -= effectiveSpeed * h.speedMult * dt;
        if (h.bobAmp > 0) {
          h.y = h.baseY + Math.sin(this.simClock * 2.5 + h.phase) * h.bobAmp;
        }
        if (h.sprite) {
          h.sprite.setPosition(h.x, h.y);
        }
        if (h.type === "squall") {
          if (h.sprite) {
            h.sprite.rotation += (h.spinDir ?? 1) * 5.2 * dt;
          }
          this.drawSquallVortex(h);
          h.frostTimer = (h.frostTimer ?? 0) - dt;
          if (h.frostTimer <= 0) {
            h.frostTimer = 0.09;
            const ang = Math.random() * Math.PI * 2;
            const rad = (h.vortexRadius ?? 110 * this.s) * (0.45 + Math.random() * 0.45);
            const spr = this.add.image(h.x + Math.cos(ang) * rad, h.y + Math.sin(ang) * rad, "tex_snow").setDepth(16).setTint(14087935).setScale((0.55 + Math.random() * 0.45) * this.s);
            this.particles.push({
              sprite: spr,
              vx: -Math.sin(ang) * 90 * (h.spinDir ?? 1) * this.s - effectiveSpeed * 0.4,
              vy: Math.cos(ang) * 90 * (h.spinDir ?? 1) * this.s,
              life: 0,
              maxLife: 0.45,
              startScale: spr.scaleX,
              endScale: 0.08,
              gravity: 0,
              spin: 4
            });
          }
        } else if (h.type === "wind") {
          this.drawIcyWind(h);
          h.frostTimer = (h.frostTimer ?? 0) - dt;
          if (h.frostTimer <= 0) {
            h.frostTimer = 0.07;
            const px = h.x + (Math.random() * 2 - 1) * h.hitRadiusX * 0.8;
            const py = h.y + (Math.random() * 2 - 1) * h.hitRadiusY * 0.8;
            const spr = this.add.image(px, py, "tex_snow").setDepth(16).setTint(12120575).setScale((0.45 + Math.random() * 0.4) * this.s);
            const wvx = h.windDir === "back" ? -360 * this.s : -effectiveSpeed * 0.6;
            const wvy = h.windDir === "up" ? -260 * this.s : h.windDir === "down" ? 260 * this.s : (Math.random() - 0.5) * 40;
            this.particles.push({
              sprite: spr,
              vx: wvx,
              vy: wvy,
              life: 0,
              maxLife: 0.38,
              startScale: spr.scaleX,
              endScale: 0.05,
              gravity: 0,
              spin: 0
            });
          }
        }
        const hx = h.x;
        const hy = h.y + h.offsetY;
        const dx = Math.abs(this.currentSleighX - hx);
        const dy = Math.abs(this.sleighY - hy);
        if (h.type === "wind") {
          if (dx < sleighRx + h.hitRadiusX && dy < sleighRy + h.hitRadiusY) {
            if (this.turboRemaining > 0) {
              this.smashHazard(h, i, hx, hy);
              continue;
            } else if (this.shieldRemaining > 0) {
              this.score += 50;
              this.spawnBurst(hx, hy, 16, [7398911, 16777215, 16766054], 185);
              this.spawnFloatingText(hx, hy - 20 * this.s, "+50 SHIELD!", "#80e8ff", 21);
              festiveAudio.playShieldBash();
              this.destroyHazard(h, i);
              continue;
            } else {
              const dir = h.windDir ?? "back";
              this.activeWind = dir;
              if (dir === "up") {
                this.sleighVy -= 720 * this.s * dt;
              } else if (dir === "down") {
                this.sleighVy += 720 * this.s * dt;
              } else {
                this.sleighWindOffsetX = Math.max(-64 * this.s, this.sleighWindOffsetX - 210 * this.s * dt);
                this.sleighVy += Math.sin(this.simClock * 18) * 180 * this.s * dt;
              }
              if (!h.buffetNotified) {
                h.buffetNotified = true;
                const callout = dir === "up" ? "ICY UPDRAFT!" : dir === "down" ? "ICY DOWNDRAFT!" : "ICY HEADWIND!";
                this.spawnFloatingText(this.currentSleighX, this.sleighY - 40 * this.s, callout, "#9bf6ff", 19);
              }
              if (this.windAudioCooldown <= 0) {
                festiveAudio.playWindGust();
                this.windAudioCooldown = 0.65;
              }
            }
          }
          if (h.x < -190 * this.s) {
            this.destroyHazard(h, i);
          }
          continue;
        }
        if (h.type === "squall") {
          const vortexR = h.vortexRadius ?? 118 * this.s;
          const dist = import_phaser.default.Math.Distance.Between(this.currentSleighX, this.sleighY, hx, hy);
          if (this.turboRemaining > 0 && dist < vortexR * 0.72) {
            this.smashHazard(h, i, hx, hy);
            continue;
          }
          if (dist < vortexR && this.shieldRemaining <= 0 && this.turboRemaining <= 0) {
            const pullStrength = (1 - dist / vortexR) * 560 * this.s;
            const dirY = hy > this.sleighY ? 1 : -1;
            const swirlTurbulence = Math.sin(this.simClock * 15 + h.phase) * 380 * this.s;
            this.sleighVy += (dirY * pullStrength + swirlTurbulence) * dt;
            this.sleigh.rotation += Math.sin(this.simClock * 20) * 0.04;
            if (!h.buffetNotified) {
              h.buffetNotified = true;
              this.spawnFloatingText(this.currentSleighX, this.sleighY - 40 * this.s, "SNOW SQUALL!", "#c7f2ff", 19);
            }
            if (this.windAudioCooldown <= 0) {
              festiveAudio.playWindGust();
              this.windAudioCooldown = 0.65;
            }
          }
        }
        if (dx < sleighRx + h.hitRadiusX && dy < sleighRy + h.hitRadiusY) {
          if (this.turboRemaining > 0) {
            this.smashHazard(h, i, hx, hy);
            continue;
          } else if (this.shieldRemaining > 0) {
            this.score += 50;
            this.spawnBurst(hx, hy, 16, [7398911, 16777215, 16766054], 185);
            this.spawnFloatingText(hx, hy - 20 * this.s, "+50 SHIELD!", "#80e8ff", 21);
            festiveAudio.playShieldBash();
            this.destroyHazard(h, i);
            continue;
          } else if (this.invulnTimer <= 0 && this.turboGraceTimer <= 0) {
            this.handlePlayerHit(hx, hy);
            this.destroyHazard(h, i);
            continue;
          }
        }
        if (h.x < -160 * this.s) {
          this.destroyHazard(h, i);
        }
      }
    }
    handlePlayerHit(hx, hy) {
      this.lives = Math.max(0, this.lives - 1);
      this.combo = 1;
      this.invulnTimer = 1.65;
      this.hitFlashTimer = 0.24;
      this.sleigh.setTint(16739179).setTintMode(import_phaser.default.TintModes.FILL);
      this.cameras.main.shake(200, 0.011);
      this.spawnBurst(
        (this.currentSleighX + hx) * 0.5,
        (this.sleighY + hy) * 0.5,
        18,
        [10086143, 16777215, 16739179],
        190
      );
      festiveAudio.playHit();
      navigator.vibrate?.(35);
      this.refreshHud();
      if (this.lives <= 0) {
        void this.triggerGameOver();
      }
    }
    collectPowerUp(p, idx, byElf) {
      const px = p.sprite.x;
      const py = p.sprite.y;
      if (p.type === "shield") {
        this.shieldRemaining = 7.5;
        this.spawnFloatingText(
          px,
          py - 16 * this.s,
          byElf ? "ELF SHIELD!" : "STAR SHIELD!",
          "#80e8ff",
          24
        );
        this.spawnBurst(px, py, 20, [7398911, 16766054, 16777215], 175);
      } else {
        this.multiRemaining = 8.5;
        this.spawnFloatingText(
          px,
          py - 16 * this.s,
          byElf ? "ELF MULTI-GIFT!" : "MULTI-GIFT x3!",
          "#ffd466",
          24
        );
        this.spawnBurst(px, py, 20, [16766054, 16735842, 5631940], 175);
      }
      if (this.turboRemaining <= 0) {
        this.turboCharge = Math.min(100, this.turboCharge + 25);
      }
      festiveAudio.playPowerUp(p.type);
      if (byElf) {
        festiveAudio.playElfChime();
      }
      navigator.vibrate?.(15);
      p.sprite.destroy();
      p.glow.destroy();
      this.powerups.splice(idx, 1);
    }
    updatePowerUps(dt, effectiveSpeed) {
      const collectRadius = 56 * this.s;
      for (let i = this.powerups.length - 1; i >= 0; i--) {
        const p = this.powerups[i];
        p.sprite.x -= effectiveSpeed * 0.88 * dt;
        const py = p.baseY + Math.sin(this.simClock * 3.6 + p.phase) * 14 * this.s;
        p.sprite.y = py;
        p.glow.setPosition(p.sprite.x, py);
        p.glow.setScale((0.72 + Math.sin(this.simClock * 6 + p.phase) * 0.14) * this.s);
        if (this.shieldRemaining > 0) {
          const d = import_phaser.default.Math.Distance.Between(this.currentSleighX, this.sleighY, p.sprite.x, py);
          if (d < 170 * this.s) {
            p.sprite.x = import_phaser.default.Math.Linear(p.sprite.x, this.currentSleighX, Math.min(1, dt * 6));
            p.baseY = import_phaser.default.Math.Linear(p.baseY, this.sleighY, Math.min(1, dt * 6));
          }
        }
        const dist = import_phaser.default.Math.Distance.Between(this.currentSleighX, this.sleighY, p.sprite.x, p.sprite.y);
        if (dist <= collectRadius) {
          this.collectPowerUp(p, i, false);
          continue;
        }
        if (p.sprite.x < -100 * this.s) {
          p.sprite.destroy();
          p.glow.destroy();
          this.powerups.splice(i, 1);
        }
      }
    }
    updateParticles(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.life += dt;
        if (pt.life >= pt.maxLife) {
          pt.sprite.destroy();
          this.particles.splice(i, 1);
          continue;
        }
        const t = pt.life / pt.maxLife;
        if (pt.drag) {
          const damp = Math.pow(pt.drag, dt * 60);
          pt.vx *= damp;
        }
        pt.vy += pt.gravity * dt;
        const swayX = pt.swayAmp && pt.swayFreq ? Math.sin(this.simClock * pt.swayFreq + (pt.phase ?? 0)) * pt.swayAmp * dt : 0;
        pt.sprite.x += pt.vx * dt + swayX;
        pt.sprite.y += pt.vy * dt;
        pt.sprite.rotation += pt.spin * dt;
        const sc = import_phaser.default.Math.Linear(pt.startScale, pt.endScale, t);
        if (pt.sprite.texture.key === "tex_streak") {
          pt.sprite.setScale(sc, pt.sprite.scaleY * (1 - dt * 1.4));
        } else {
          pt.sprite.setScale(sc);
        }
        pt.sprite.setAlpha((pt.baseAlpha ?? 1) * (1 - t));
      }
    }
    async triggerGameOver() {
      this.setScreen("gameover");
      festiveAudio.playGameOver();
      const isNewBest = await persistHighScore(this.score);
      this.highScore = Math.max(this.highScore, getCachedHighScore(), this.score);
      const stats = {
        score: this.score,
        highScore: this.highScore,
        isNewBest,
        giftsDelivered: this.giftsDelivered,
        maxCombo: this.maxCombo
      };
      gameEvents.emit("game:over", stats);
    }
    getStateSnapshot() {
      return {
        screen: this.screen,
        score: this.score,
        highScore: Math.max(this.highScore, this.score),
        combo: this.combo,
        maxCombo: this.maxCombo,
        lives: this.lives,
        giftsDelivered: this.giftsDelivered,
        distance: Math.round(this.distance),
        speed: Math.round(this.scrollSpeed * (this.turboRemaining > 0 ? 1.92 : 1)),
        shieldRemaining: Number(this.shieldRemaining.toFixed(2)),
        multiRemaining: Number(this.multiRemaining.toFixed(2)),
        turboCharge: Math.round(this.turboCharge),
        turboRemaining: Number(this.turboRemaining.toFixed(2)),
        turboActive: this.turboRemaining > 0,
        hazardsSmashed: this.hazardsSmashed,
        milestonesReached: this.milestonesReached,
        elfAssists: this.elfAssists,
        activeWind: this.activeWind,
        player: {
          x: Math.round(this.currentSleighX),
          y: Math.round(this.sleighY),
          vy: Math.round(this.sleighVy)
        }
      };
    }
  };

  // ../../../../../Desktop/myapp/sleigh/src/pwa.ts
  var deferredPrompt = null;
  var installUiBound = false;
  function isStandaloneDisplay() {
    const standaloneMedia = window.matchMedia?.("(display-mode: standalone)").matches ?? false;
    const navigatorStandalone = navigator.standalone === true;
    return standaloneMedia || navigatorStandalone;
  }
  function isAppleMobile() {
    const ua = navigator.userAgent || "";
    const iosDevice = /iPad|iPhone|iPod/.test(ua);
    const iPadDesktopUa = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    return iosDevice || iPadDesktopUa;
  }
  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    const register = () => {
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).catch(() => {
      });
    };
    if (document.readyState === "complete") {
      register();
    } else {
      window.addEventListener("load", register, { once: true });
    }
  }
  function setupInstallUi() {
    if (installUiBound) return;
    const installBtn = document.getElementById("install-btn");
    const modal = document.getElementById("install-modal");
    const closeBtn = document.getElementById("install-modal-close");
    const iOSSteps = document.getElementById("install-steps-ios");
    const genericSteps = document.getElementById("install-steps-generic");
    const modalLead = document.getElementById("install-modal-lead");
    if (!installBtn || !modal || !closeBtn) return;
    installUiBound = true;
    const appleMobile = isAppleMobile();
    if (iOSSteps) iOSSteps.hidden = !appleMobile;
    if (genericSteps) genericSteps.hidden = appleMobile;
    if (modalLead && appleMobile) {
      modalLead.textContent = "Add Sleigh Dash to your Home Screen to play full-screen, even offline.";
    }
    const syncInstalledState = () => {
      const installed = isStandaloneDisplay();
      installBtn.hidden = installed;
      if (installed) {
        closeModal();
      }
    };
    let lastFocus = null;
    function openModal() {
      lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      modal.hidden = false;
      requestAnimationFrame(() => modal.classList.add("open"));
      closeBtn.focus({ preventScroll: true });
    }
    function closeModal() {
      if (modal.hidden) return;
      modal.classList.remove("open");
      window.setTimeout(() => {
        if (!modal.classList.contains("open")) modal.hidden = true;
      }, 180);
      lastFocus?.focus({ preventScroll: true });
    }
    installBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      if (isStandaloneDisplay()) {
        installBtn.hidden = true;
        return;
      }
      if (deferredPrompt) {
        const promptEvent = deferredPrompt;
        deferredPrompt = null;
        installBtn.classList.remove("prompt-ready");
        try {
          await promptEvent.prompt();
          const choice = await promptEvent.userChoice;
          if (choice.outcome === "accepted") {
            installBtn.hidden = true;
          }
        } catch {
          openModal();
        }
        return;
      }
      openModal();
    });
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeModal();
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    window.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape" && !modal.hidden) {
          e.preventDefault();
          closeModal();
        }
      },
      true
    );
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.classList.add("prompt-ready");
      installBtn.hidden = false;
    });
    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      installBtn.classList.remove("prompt-ready");
      installBtn.hidden = true;
      closeModal();
    });
    window.matchMedia?.("(display-mode: standalone)").addEventListener?.("change", syncInstalledState);
    syncInstalledState();
  }
  function setupPwa() {
    registerServiceWorker();
    setupInstallUi();
  }

  // ../../../../../Desktop/myapp/sleigh/src/main.ts
  var LOADER_TIPS = [
    "Wrapping gifts for the village\u2026",
    "Hitching up the reindeer\u2026",
    "Polishing the sleigh runners\u2026",
    "Lighting the village chimneys\u2026",
    "Charging the reindeer turbo boost\u2026"
  ];
  var LOADER_STAGES = [
    { min: 0, label: "Loading the winter village\u2026" },
    { min: 0.08, label: "Wrapping the gifts\u2026" },
    { min: 0.3, label: "Hitching up the reindeer\u2026" },
    { min: 0.58, label: "Lighting village chimneys\u2026" },
    { min: 0.84, label: "Charging the turbo boost\u2026" },
    { min: 1, label: "Ready for takeoff!" }
  ];
  function enableTileSpriteHardwareRepeat(game) {
    const nodes = game.renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser2.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser2.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
      submitter._renderOptions.wrapFrame = !hwRepeat;
      if (hwRepeat) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  async function boot() {
    setupPwa();
    const loaderEl = document.getElementById("loader-screen");
    const loaderTrack = document.getElementById("loader-track");
    const loaderLabel = document.getElementById("loader-label");
    const loaderPercent = document.getElementById("loader-percent");
    const loaderTip = document.getElementById("loader-tip");
    const BOOT_PROGRESS = 0.08;
    let assetProgress = 0;
    let audioReady = false;
    let sceneReady = false;
    let loaderFinished = false;
    let loaderTipIndex = 0;
    let tipTimer = null;
    let tipSwapTimer = null;
    const computeLoaderProgress = () => {
      if (sceneReady && audioReady && assetProgress >= 1) return 1;
      const raw = BOOT_PROGRESS + assetProgress * 0.72 + (audioReady ? 0.09 : 0) + (sceneReady ? 0.11 : 0);
      return Math.min(0.99, raw);
    };
    const paintLoader = () => {
      const p = computeLoaderProgress();
      const pct = Math.round(p * 100);
      loaderEl?.classList.add("has-progress");
      loaderTrack?.classList.add("has-progress");
      loaderTrack?.style.setProperty("--load", p.toFixed(4));
      loaderTrack?.setAttribute("aria-valuenow", String(pct));
      if (loaderPercent) loaderPercent.textContent = `${pct}%`;
      if (loaderLabel) {
        let label = LOADER_STAGES[0].label;
        for (const stage of LOADER_STAGES) {
          if (p >= stage.min) label = stage.label;
        }
        loaderLabel.textContent = label;
      }
      if (p >= 1 && !loaderFinished) {
        loaderFinished = true;
        if (tipTimer !== null) window.clearInterval(tipTimer);
        if (tipSwapTimer !== null) window.clearTimeout(tipSwapTimer);
        if (loaderTip) {
          loaderTip.textContent = "All aboard \u2014 merry dashing!";
          loaderTip.style.opacity = "1";
        }
        window.setTimeout(() => {
          loaderEl?.classList.add("done");
          loaderEl?.setAttribute("aria-hidden", "true");
          window.setTimeout(() => loaderEl?.remove(), 700);
        }, 420);
      }
    };
    if (loaderTip) {
      tipTimer = window.setInterval(() => {
        if (loaderFinished) return;
        loaderTipIndex = (loaderTipIndex + 1) % LOADER_TIPS.length;
        loaderTip.style.opacity = "0";
        tipSwapTimer = window.setTimeout(() => {
          if (loaderFinished) return;
          loaderTip.textContent = LOADER_TIPS[loaderTipIndex];
          loaderTip.style.opacity = "1";
        }, 220);
      }, 2300);
    }
    gameEvents.on("load:progress", (value) => {
      if (typeof value !== "number" || !Number.isFinite(value)) return;
      assetProgress = Math.max(assetProgress, Math.max(0, Math.min(1, value)));
      paintLoader();
    });
    try {
      await document.fonts.ready;
    } catch {
    }
    const initialBest = await initHighScore();
    paintLoader();
    const markAudioReady = () => {
      if (audioReady) return;
      audioReady = true;
      paintLoader();
    };
    void festiveAudio.preload().then(markAudioReady, markAudioReady);
    window.setTimeout(markAudioReady, 5e3);
    const titlePanel = document.getElementById("title-panel");
    const gameoverPanel = document.getElementById("gameover-panel");
    const playBtn = document.getElementById("play-btn");
    const replayBtn = document.getElementById("replay-btn");
    const muteBtn = document.getElementById("mute-btn");
    const iconOn = document.getElementById("icon-sound-on");
    const iconOff = document.getElementById("icon-sound-off");
    const touchDropBtn = document.getElementById("touch-drop-btn");
    const turboBtn = document.getElementById("turbo-btn");
    const turboBtnFill = document.getElementById("turbo-btn-fill");
    const turboBtnLabel = document.getElementById("turbo-btn-label");
    const turboBtnSub = document.getElementById("turbo-btn-sub");
    const titleBest = document.getElementById("title-best");
    const hintSteer = document.getElementById("hint-steer");
    const hintDrop = document.getElementById("hint-drop");
    const hintTurbo = document.getElementById("hint-turbo");
    const goScore = document.getElementById("go-score");
    const goBest = document.getElementById("go-best");
    const goGifts = document.getElementById("go-gifts");
    const goCombo = document.getElementById("go-combo");
    const newBestBanner = document.getElementById("new-best-banner");
    titleBest.textContent = `Best Score: ${initialBest.toLocaleString()}`;
    let isCoarse = window.matchMedia?.("(pointer: coarse)").matches || "ontouchstart" in window;
    const updateControlCopy = () => {
      turboBtn.classList.toggle("touch-mode", isCoarse);
      if (isCoarse) {
        hintSteer.textContent = "Drag Up / Down";
        hintDrop.textContent = "Tap DROP Button";
        hintTurbo.textContent = "Tap TURBO Button";
      } else {
        hintSteer.textContent = "W / S or \u2191 / \u2193";
        hintDrop.textContent = "SPACE or Click";
        hintTurbo.textContent = "SHIFT / R-Click";
      }
    };
    updateControlCopy();
    window.addEventListener(
      "touchstart",
      () => {
        if (!isCoarse) {
          isCoarse = true;
          updateControlCopy();
        }
      },
      { passive: true }
    );
    const syncMuteIcon = () => {
      const muted = festiveAudio.isMuted();
      iconOn.style.display = muted ? "none" : "block";
      iconOff.style.display = muted ? "block" : "none";
    };
    syncMuteIcon();
    muteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      festiveAudio.toggleMute();
      syncMuteIcon();
    });
    const sceneInstance = new GameScene();
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#0b1630",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: "100%",
        height: "100%"
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        powerPreference: "high-performance"
      },
      callbacks: {
        postBoot: enableTileSpriteHardwareRepeat
      },
      scene: [sceneInstance]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    game.canvas?.addEventListener("contextmenu", (e) => {
      e.preventDefault();
    });
    gameEvents.on("scene:ready", () => {
      sceneReady = true;
      playBtn.disabled = false;
      titleBest.textContent = `Best Score: ${getCachedHighScore().toLocaleString()}`;
      paintLoader();
    });
    gameEvents.on("screen:change", (screen) => {
      titlePanel.classList.toggle("active", screen === "title");
      gameoverPanel.classList.toggle("active", screen === "gameover");
      touchDropBtn.classList.toggle("visible", screen === "playing" && isCoarse);
      turboBtn.classList.toggle("visible", screen === "playing");
    });
    gameEvents.on(
      "turbo:hud",
      (info) => {
        const pct = info.active ? Math.max(0, Math.min(100, info.remaining / info.maxDuration * 100)) : Math.max(0, Math.min(100, info.charge));
        const ready = !info.active && info.charge >= 100;
        turboBtn.classList.toggle("ready", ready);
        turboBtn.classList.toggle("active", info.active);
        turboBtnFill.style.width = `${pct.toFixed(0)}%`;
        if (info.active) {
          turboBtnLabel.textContent = "BOOST!";
          turboBtnSub.textContent = `${info.remaining.toFixed(1)}s`;
        } else if (ready) {
          turboBtnLabel.textContent = "TURBO";
          turboBtnSub.textContent = isCoarse ? "READY!" : "SHIFT";
        } else {
          turboBtnLabel.textContent = "TURBO";
          turboBtnSub.textContent = `${Math.floor(info.charge)}%`;
        }
      }
    );
    gameEvents.on("game:over", (stats) => {
      goScore.textContent = stats.score.toLocaleString();
      goBest.textContent = stats.highScore.toLocaleString();
      goGifts.textContent = stats.giftsDelivered.toLocaleString();
      goCombo.textContent = `x${stats.maxCombo}`;
      newBestBanner.classList.toggle("visible", stats.isNewBest);
    });
    const handleStart = () => {
      if (!sceneReady) return;
      sceneInstance.startNewRun();
    };
    playBtn.addEventListener("click", handleStart);
    replayBtn.addEventListener("click", handleStart);
    window.addEventListener("keydown", (e) => {
      if (e.code === "Enter" && sceneReady) {
        const state = sceneInstance.getStateSnapshot();
        if (state.screen === "title" || state.screen === "gameover") {
          e.preventDefault();
          sceneInstance.startNewRun();
        }
      }
    });
    touchDropBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      sceneInstance.dropGift();
    });
    turboBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      sceneInstance.activateTurbo();
    });
    window.game = {
      get state() {
        return sceneInstance.getStateSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds / (1 / 60)));
        const stepDt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sceneInstance.stepSimulation(stepDt);
        }
      },
      pause() {
        game.scene.pause("GameScene");
      },
      resume() {
        game.scene.resume("GameScene");
      },
      startGame() {
        if (sceneReady) sceneInstance.startNewRun();
      },
      restartGame() {
        if (sceneReady) sceneInstance.startNewRun();
      },
      dropGift() {
        sceneInstance.dropGift();
      },
      activateTurbo() {
        return sceneInstance.activateTurbo();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vLi4vQXBwRGF0YS9Mb2NhbC9UZW1wL29wZW5jb2RlL3NsZWlnaC1idWlsZC9waGFzZXItc2hpbS5janMiLCAiLi4vLi4vLi4vLi4vQXBwRGF0YS9Mb2NhbC9UZW1wL29wZW5jb2RlL3NsZWlnaC1idWlsZC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvc2NlbmVzL0dhbWVTY2VuZS50cyIsICIuLi8uLi8uLi8uLi9BcHBEYXRhL0xvY2FsL1RlbXAvb3BlbmNvZGUvc2xlaWdoLWJ1aWxkL25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi8uLi8uLi8uLi9BcHBEYXRhL0xvY2FsL1RlbXAvb3BlbmNvZGUvc2xlaWdoLWJ1aWxkL25vZGVfbW9kdWxlcy9AcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uLy4uLy4uL0FwcERhdGEvTG9jYWwvVGVtcC9vcGVuY29kZS9zbGVpZ2gtYnVpbGQvbm9kZV9tb2R1bGVzL0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zdG9yYWdlLnRzIiwgIi4uL3NyYy9wd2EudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEdhbWVTY2VuZSwgZ2FtZUV2ZW50cyB9IGZyb20gJy4vc2NlbmVzL0dhbWVTY2VuZSc7XG5pbXBvcnQgeyBmZXN0aXZlQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IGluaXRIaWdoU2NvcmUsIGdldENhY2hlZEhpZ2hTY29yZSB9IGZyb20gJy4vc3RvcmFnZSc7XG5pbXBvcnQgeyBzZXR1cFB3YSB9IGZyb20gJy4vcHdhJztcbmltcG9ydCB0eXBlIHsgR2FtZU92ZXJTdGF0cywgR2FtZVNjcmVlbiB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBMT0FERVJfVElQUyA9IFtcbiAgJ1dyYXBwaW5nIGdpZnRzIGZvciB0aGUgdmlsbGFnZVx1MjAyNicsXG4gICdIaXRjaGluZyB1cCB0aGUgcmVpbmRlZXJcdTIwMjYnLFxuICAnUG9saXNoaW5nIHRoZSBzbGVpZ2ggcnVubmVyc1x1MjAyNicsXG4gICdMaWdodGluZyB0aGUgdmlsbGFnZSBjaGltbmV5c1x1MjAyNicsXG4gICdDaGFyZ2luZyB0aGUgcmVpbmRlZXIgdHVyYm8gYm9vc3RcdTIwMjYnLFxuXTtcblxuY29uc3QgTE9BREVSX1NUQUdFUzogQXJyYXk8eyBtaW46IG51bWJlcjsgbGFiZWw6IHN0cmluZyB9PiA9IFtcbiAgeyBtaW46IDAsIGxhYmVsOiAnTG9hZGluZyB0aGUgd2ludGVyIHZpbGxhZ2VcdTIwMjYnIH0sXG4gIHsgbWluOiAwLjA4LCBsYWJlbDogJ1dyYXBwaW5nIHRoZSBnaWZ0c1x1MjAyNicgfSxcbiAgeyBtaW46IDAuMywgbGFiZWw6ICdIaXRjaGluZyB1cCB0aGUgcmVpbmRlZXJcdTIwMjYnIH0sXG4gIHsgbWluOiAwLjU4LCBsYWJlbDogJ0xpZ2h0aW5nIHZpbGxhZ2UgY2hpbW5leXNcdTIwMjYnIH0sXG4gIHsgbWluOiAwLjg0LCBsYWJlbDogJ0NoYXJnaW5nIHRoZSB0dXJibyBib29zdFx1MjAyNicgfSxcbiAgeyBtaW46IDEsIGxhYmVsOiAnUmVhZHkgZm9yIHRha2VvZmYhJyB9LFxuXTtcblxuZnVuY3Rpb24gZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWU6IFBoYXNlci5HYW1lKTogdm9pZCB7XG4gIGNvbnN0IG5vZGVzID0gKGdhbWUucmVuZGVyZXIgYXMgdW5rbm93biBhcyB7IHJlbmRlck5vZGVzPzogeyBnZXROb2RlPzogKGs6IHN0cmluZykgPT4gYW55IH0gfSk/LnJlbmRlck5vZGVzO1xuICBjb25zdCBzdWJtaXR0ZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdTdWJtaXR0ZXJUaWxlU3ByaXRlJyk7XG4gIGNvbnN0IHRleHR1cmVyID0gbm9kZXM/LmdldE5vZGU/LignVGV4dHVyZXJUaWxlU3ByaXRlJyk7XG4gIGlmICghc3VibWl0dGVyIHx8ICF0ZXh0dXJlciB8fCB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkKSByZXR1cm47XG4gIHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQgPSB0cnVlO1xuICBjb25zdCBvcmlnUnVuID0gdGV4dHVyZXIucnVuO1xuICB0ZXh0dXJlci5ydW4gPSBmdW5jdGlvbiAodGhpczogYW55LCBjdHg6IGFueSwgZ286IGFueSwgZWw6IGFueSkge1xuICAgIG9yaWdSdW4uY2FsbCh0aGlzLCBjdHgsIGdvLCBlbCk7XG4gICAgY29uc3QgZiA9IHRoaXMuZnJhbWU7XG4gICAgY29uc3QgZ2xUZXggPSBmPy5zb3VyY2U/LmdsVGV4dHVyZTtcbiAgICBjb25zdCBod1JlcGVhdCA9XG4gICAgICAhZ28uaXNDcm9wcGVkICYmXG4gICAgICBnbFRleD8ud3JhcFMgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGdsVGV4Py53cmFwVCA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZi51MCA9PT0gMCAmJlxuICAgICAgZi52MCA9PT0gMSAmJlxuICAgICAgZi51MSA9PT0gMSAmJlxuICAgICAgZi52MSA9PT0gMDtcbiAgICBzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMud3JhcEZyYW1lID0gIWh3UmVwZWF0O1xuICAgIGlmIChod1JlcGVhdCkge1xuICAgICAgY29uc3QgcSA9IHRoaXMudXZNYXRyaXgucXVhZDtcbiAgICAgIHFbMV0gPSAxIC0gcVsxXTtcbiAgICAgIHFbM10gPSAxIC0gcVszXTtcbiAgICAgIHFbNV0gPSAxIC0gcVs1XTtcbiAgICAgIHFbN10gPSAxIC0gcVs3XTtcbiAgICB9XG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIHNldHVwUHdhKCk7XG5cbiAgLy8gRmVzdGl2ZSBsb2FkaW5nIG92ZXJsYXkgc2hvd24gdW50aWwgZm9udHMsIHNwcml0ZXMgJiBhdWRpbyBhcmUgcmVhZHlcbiAgY29uc3QgbG9hZGVyRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbG9hZGVyLXNjcmVlbicpO1xuICBjb25zdCBsb2FkZXJUcmFjayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsb2FkZXItdHJhY2snKTtcbiAgY29uc3QgbG9hZGVyTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbG9hZGVyLWxhYmVsJyk7XG4gIGNvbnN0IGxvYWRlclBlcmNlbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbG9hZGVyLXBlcmNlbnQnKTtcbiAgY29uc3QgbG9hZGVyVGlwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xvYWRlci10aXAnKTtcblxuICBjb25zdCBCT09UX1BST0dSRVNTID0gMC4wODtcbiAgbGV0IGFzc2V0UHJvZ3Jlc3MgPSAwO1xuICBsZXQgYXVkaW9SZWFkeSA9IGZhbHNlO1xuICBsZXQgc2NlbmVSZWFkeSA9IGZhbHNlO1xuICBsZXQgbG9hZGVyRmluaXNoZWQgPSBmYWxzZTtcbiAgbGV0IGxvYWRlclRpcEluZGV4ID0gMDtcbiAgbGV0IHRpcFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgbGV0IHRpcFN3YXBUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3QgY29tcHV0ZUxvYWRlclByb2dyZXNzID0gKCk6IG51bWJlciA9PiB7XG4gICAgaWYgKHNjZW5lUmVhZHkgJiYgYXVkaW9SZWFkeSAmJiBhc3NldFByb2dyZXNzID49IDEpIHJldHVybiAxO1xuICAgIGNvbnN0IHJhdyA9IEJPT1RfUFJPR1JFU1MgKyBhc3NldFByb2dyZXNzICogMC43MiArIChhdWRpb1JlYWR5ID8gMC4wOSA6IDApICsgKHNjZW5lUmVhZHkgPyAwLjExIDogMCk7XG4gICAgcmV0dXJuIE1hdGgubWluKDAuOTksIHJhdyk7XG4gIH07XG5cbiAgY29uc3QgcGFpbnRMb2FkZXIgPSAoKTogdm9pZCA9PiB7XG4gICAgY29uc3QgcCA9IGNvbXB1dGVMb2FkZXJQcm9ncmVzcygpO1xuICAgIGNvbnN0IHBjdCA9IE1hdGgucm91bmQocCAqIDEwMCk7XG4gICAgbG9hZGVyRWw/LmNsYXNzTGlzdC5hZGQoJ2hhcy1wcm9ncmVzcycpO1xuICAgIGxvYWRlclRyYWNrPy5jbGFzc0xpc3QuYWRkKCdoYXMtcHJvZ3Jlc3MnKTtcbiAgICBsb2FkZXJUcmFjaz8uc3R5bGUuc2V0UHJvcGVydHkoJy0tbG9hZCcsIHAudG9GaXhlZCg0KSk7XG4gICAgbG9hZGVyVHJhY2s/LnNldEF0dHJpYnV0ZSgnYXJpYS12YWx1ZW5vdycsIFN0cmluZyhwY3QpKTtcbiAgICBpZiAobG9hZGVyUGVyY2VudCkgbG9hZGVyUGVyY2VudC50ZXh0Q29udGVudCA9IGAke3BjdH0lYDtcbiAgICBpZiAobG9hZGVyTGFiZWwpIHtcbiAgICAgIGxldCBsYWJlbCA9IExPQURFUl9TVEFHRVNbMF0ubGFiZWw7XG4gICAgICBmb3IgKGNvbnN0IHN0YWdlIG9mIExPQURFUl9TVEFHRVMpIHtcbiAgICAgICAgaWYgKHAgPj0gc3RhZ2UubWluKSBsYWJlbCA9IHN0YWdlLmxhYmVsO1xuICAgICAgfVxuICAgICAgbG9hZGVyTGFiZWwudGV4dENvbnRlbnQgPSBsYWJlbDtcbiAgICB9XG4gICAgaWYgKHAgPj0gMSAmJiAhbG9hZGVyRmluaXNoZWQpIHtcbiAgICAgIGxvYWRlckZpbmlzaGVkID0gdHJ1ZTtcbiAgICAgIGlmICh0aXBUaW1lciAhPT0gbnVsbCkgd2luZG93LmNsZWFySW50ZXJ2YWwodGlwVGltZXIpO1xuICAgICAgaWYgKHRpcFN3YXBUaW1lciAhPT0gbnVsbCkgd2luZG93LmNsZWFyVGltZW91dCh0aXBTd2FwVGltZXIpO1xuICAgICAgaWYgKGxvYWRlclRpcCkge1xuICAgICAgICBsb2FkZXJUaXAudGV4dENvbnRlbnQgPSAnQWxsIGFib2FyZCBcdTIwMTQgbWVycnkgZGFzaGluZyEnO1xuICAgICAgICBsb2FkZXJUaXAuc3R5bGUub3BhY2l0eSA9ICcxJztcbiAgICAgIH1cbiAgICAgIHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgbG9hZGVyRWw/LmNsYXNzTGlzdC5hZGQoJ2RvbmUnKTtcbiAgICAgICAgbG9hZGVyRWw/LnNldEF0dHJpYnV0ZSgnYXJpYS1oaWRkZW4nLCAndHJ1ZScpO1xuICAgICAgICB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiBsb2FkZXJFbD8ucmVtb3ZlKCksIDcwMCk7XG4gICAgICB9LCA0MjApO1xuICAgIH1cbiAgfTtcblxuICBpZiAobG9hZGVyVGlwKSB7XG4gICAgdGlwVGltZXIgPSB3aW5kb3cuc2V0SW50ZXJ2YWwoKCkgPT4ge1xuICAgICAgaWYgKGxvYWRlckZpbmlzaGVkKSByZXR1cm47XG4gICAgICBsb2FkZXJUaXBJbmRleCA9IChsb2FkZXJUaXBJbmRleCArIDEpICUgTE9BREVSX1RJUFMubGVuZ3RoO1xuICAgICAgbG9hZGVyVGlwLnN0eWxlLm9wYWNpdHkgPSAnMCc7XG4gICAgICB0aXBTd2FwVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIGlmIChsb2FkZXJGaW5pc2hlZCkgcmV0dXJuO1xuICAgICAgICBsb2FkZXJUaXAudGV4dENvbnRlbnQgPSBMT0FERVJfVElQU1tsb2FkZXJUaXBJbmRleF07XG4gICAgICAgIGxvYWRlclRpcC5zdHlsZS5vcGFjaXR5ID0gJzEnO1xuICAgICAgfSwgMjIwKTtcbiAgICB9LCAyMzAwKTtcbiAgfVxuXG4gIGdhbWVFdmVudHMub24oJ2xvYWQ6cHJvZ3Jlc3MnLCAodmFsdWU6IG51bWJlcikgPT4ge1xuICAgIGlmICh0eXBlb2YgdmFsdWUgIT09ICdudW1iZXInIHx8ICFOdW1iZXIuaXNGaW5pdGUodmFsdWUpKSByZXR1cm47XG4gICAgYXNzZXRQcm9ncmVzcyA9IE1hdGgubWF4KGFzc2V0UHJvZ3Jlc3MsIE1hdGgubWF4KDAsIE1hdGgubWluKDEsIHZhbHVlKSkpO1xuICAgIHBhaW50TG9hZGVyKCk7XG4gIH0pO1xuXG4gIC8vIFdhaXQgZm9yIGJ1bmRsZWQgT0ZMIGZvbnRzIGJlZm9yZSBjcmVhdGluZyBjYW52YXMgdGV4dFxuICB0cnkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9IGNhdGNoIHtcbiAgICAvLyBjb250aW51ZSB3aXRoIGZhbGxiYWNrXG4gIH1cblxuICBjb25zdCBpbml0aWFsQmVzdCA9IGF3YWl0IGluaXRIaWdoU2NvcmUoKTtcbiAgcGFpbnRMb2FkZXIoKTtcblxuICBjb25zdCBtYXJrQXVkaW9SZWFkeSA9ICgpID0+IHtcbiAgICBpZiAoYXVkaW9SZWFkeSkgcmV0dXJuO1xuICAgIGF1ZGlvUmVhZHkgPSB0cnVlO1xuICAgIHBhaW50TG9hZGVyKCk7XG4gIH07XG4gIHZvaWQgZmVzdGl2ZUF1ZGlvLnByZWxvYWQoKS50aGVuKG1hcmtBdWRpb1JlYWR5LCBtYXJrQXVkaW9SZWFkeSk7XG4gIHdpbmRvdy5zZXRUaW1lb3V0KG1hcmtBdWRpb1JlYWR5LCA1MDAwKTtcblxuICAvLyBET00gZWxlbWVudHNcbiAgY29uc3QgdGl0bGVQYW5lbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1wYW5lbCcpIGFzIEhUTUxFbGVtZW50O1xuICBjb25zdCBnYW1lb3ZlclBhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLXBhbmVsJykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IHBsYXlCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGxheS1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgY29uc3QgcmVwbGF5QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlcGxheS1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgY29uc3QgbXV0ZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtdXRlLWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBjb25zdCBpY29uT24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaWNvbi1zb3VuZC1vbicpIGFzIEhUTUxFbGVtZW50O1xuICBjb25zdCBpY29uT2ZmID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ljb24tc291bmQtb2ZmJykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IHRvdWNoRHJvcEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3VjaC1kcm9wLWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBjb25zdCB0dXJib0J0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXJiby1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgY29uc3QgdHVyYm9CdG5GaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1cmJvLWJ0bi1maWxsJykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IHR1cmJvQnRuTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHVyYm8tYnRuLWxhYmVsJykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IHR1cmJvQnRuU3ViID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1cmJvLWJ0bi1zdWInKSBhcyBIVE1MRWxlbWVudDtcbiAgY29uc3QgdGl0bGVCZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLWJlc3QnKSBhcyBIVE1MRWxlbWVudDtcbiAgY29uc3QgaGludFN0ZWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hpbnQtc3RlZXInKSBhcyBIVE1MRWxlbWVudDtcbiAgY29uc3QgaGludERyb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGludC1kcm9wJykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IGhpbnRUdXJibyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdoaW50LXR1cmJvJykgYXMgSFRNTEVsZW1lbnQ7XG5cbiAgY29uc3QgZ29TY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby1zY29yZScpIGFzIEhUTUxFbGVtZW50O1xuICBjb25zdCBnb0Jlc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tYmVzdCcpIGFzIEhUTUxFbGVtZW50O1xuICBjb25zdCBnb0dpZnRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLWdpZnRzJykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IGdvQ29tYm8gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tY29tYm8nKSBhcyBIVE1MRWxlbWVudDtcbiAgY29uc3QgbmV3QmVzdEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCduZXctYmVzdC1iYW5uZXInKSBhcyBIVE1MRWxlbWVudDtcblxuICB0aXRsZUJlc3QudGV4dENvbnRlbnQgPSBgQmVzdCBTY29yZTogJHtpbml0aWFsQmVzdC50b0xvY2FsZVN0cmluZygpfWA7XG5cbiAgLy8gRGV2aWNlLWF3YXJlIGNvbnRyb2wgaGludHNcbiAgbGV0IGlzQ29hcnNlID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzIHx8ICdvbnRvdWNoc3RhcnQnIGluIHdpbmRvdztcbiAgY29uc3QgdXBkYXRlQ29udHJvbENvcHkgPSAoKSA9PiB7XG4gICAgdHVyYm9CdG4uY2xhc3NMaXN0LnRvZ2dsZSgndG91Y2gtbW9kZScsIGlzQ29hcnNlKTtcbiAgICBpZiAoaXNDb2Fyc2UpIHtcbiAgICAgIGhpbnRTdGVlci50ZXh0Q29udGVudCA9ICdEcmFnIFVwIC8gRG93bic7XG4gICAgICBoaW50RHJvcC50ZXh0Q29udGVudCA9ICdUYXAgRFJPUCBCdXR0b24nO1xuICAgICAgaGludFR1cmJvLnRleHRDb250ZW50ID0gJ1RhcCBUVVJCTyBCdXR0b24nO1xuICAgIH0gZWxzZSB7XG4gICAgICBoaW50U3RlZXIudGV4dENvbnRlbnQgPSAnVyAvIFMgb3IgXHUyMTkxIC8gXHUyMTkzJztcbiAgICAgIGhpbnREcm9wLnRleHRDb250ZW50ID0gJ1NQQUNFIG9yIENsaWNrJztcbiAgICAgIGhpbnRUdXJiby50ZXh0Q29udGVudCA9ICdTSElGVCAvIFItQ2xpY2snO1xuICAgIH1cbiAgfTtcbiAgdXBkYXRlQ29udHJvbENvcHkoKTtcblxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndG91Y2hzdGFydCcsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKCFpc0NvYXJzZSkge1xuICAgICAgICBpc0NvYXJzZSA9IHRydWU7XG4gICAgICAgIHVwZGF0ZUNvbnRyb2xDb3B5KCk7XG4gICAgICB9XG4gICAgfSxcbiAgICB7IHBhc3NpdmU6IHRydWUgfSxcbiAgKTtcblxuICBjb25zdCBzeW5jTXV0ZUljb24gPSAoKSA9PiB7XG4gICAgY29uc3QgbXV0ZWQgPSBmZXN0aXZlQXVkaW8uaXNNdXRlZCgpO1xuICAgIGljb25Pbi5zdHlsZS5kaXNwbGF5ID0gbXV0ZWQgPyAnbm9uZScgOiAnYmxvY2snO1xuICAgIGljb25PZmYuc3R5bGUuZGlzcGxheSA9IG11dGVkID8gJ2Jsb2NrJyA6ICdub25lJztcbiAgfTtcbiAgc3luY011dGVJY29uKCk7XG5cbiAgbXV0ZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICBmZXN0aXZlQXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHN5bmNNdXRlSWNvbigpO1xuICB9KTtcblxuICAvLyBCb290IFBoYXNlciA0IEdhbWVcbiAgY29uc3Qgc2NlbmVJbnN0YW5jZSA9IG5ldyBHYW1lU2NlbmUoKTtcbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1yb290JyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzBiMTYzMCcsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogJzEwMCUnLFxuICAgICAgaGVpZ2h0OiAnMTAwJScsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICAgIHBvd2VyUHJlZmVyZW5jZTogJ2hpZ2gtcGVyZm9ybWFuY2UnLFxuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0LFxuICAgIH0sXG4gICAgc2NlbmU6IFtzY2VuZUluc3RhbmNlXSxcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5ICYgc3VwcHJlc3MgY2FudmFzIHJpZ2h0LWNsaWNrIG1lbnUgZm9yIFR1cmJvIEJvb3N0XG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gIH0pO1xuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignY29udGV4dG1lbnUnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgZ2FtZUV2ZW50cy5vbignc2NlbmU6cmVhZHknLCAoKSA9PiB7XG4gICAgc2NlbmVSZWFkeSA9IHRydWU7XG4gICAgcGxheUJ0bi5kaXNhYmxlZCA9IGZhbHNlO1xuICAgIHRpdGxlQmVzdC50ZXh0Q29udGVudCA9IGBCZXN0IFNjb3JlOiAke2dldENhY2hlZEhpZ2hTY29yZSgpLnRvTG9jYWxlU3RyaW5nKCl9YDtcbiAgICBwYWludExvYWRlcigpO1xuICB9KTtcblxuICBnYW1lRXZlbnRzLm9uKCdzY3JlZW46Y2hhbmdlJywgKHNjcmVlbjogR2FtZVNjcmVlbikgPT4ge1xuICAgIHRpdGxlUGFuZWwuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc2NyZWVuID09PSAndGl0bGUnKTtcbiAgICBnYW1lb3ZlclBhbmVsLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNjcmVlbiA9PT0gJ2dhbWVvdmVyJyk7XG4gICAgdG91Y2hEcm9wQnRuLmNsYXNzTGlzdC50b2dnbGUoJ3Zpc2libGUnLCBzY3JlZW4gPT09ICdwbGF5aW5nJyAmJiBpc0NvYXJzZSk7XG4gICAgdHVyYm9CdG4uY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHNjcmVlbiA9PT0gJ3BsYXlpbmcnKTtcbiAgfSk7XG5cbiAgZ2FtZUV2ZW50cy5vbihcbiAgICAndHVyYm86aHVkJyxcbiAgICAoaW5mbzogeyBjaGFyZ2U6IG51bWJlcjsgYWN0aXZlOiBib29sZWFuOyByZW1haW5pbmc6IG51bWJlcjsgbWF4RHVyYXRpb246IG51bWJlciB9KSA9PiB7XG4gICAgICBjb25zdCBwY3QgPSBpbmZvLmFjdGl2ZVxuICAgICAgICA/IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgKGluZm8ucmVtYWluaW5nIC8gaW5mby5tYXhEdXJhdGlvbikgKiAxMDApKVxuICAgICAgICA6IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgaW5mby5jaGFyZ2UpKTtcbiAgICAgIGNvbnN0IHJlYWR5ID0gIWluZm8uYWN0aXZlICYmIGluZm8uY2hhcmdlID49IDEwMDtcbiAgICAgIHR1cmJvQnRuLmNsYXNzTGlzdC50b2dnbGUoJ3JlYWR5JywgcmVhZHkpO1xuICAgICAgdHVyYm9CdG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgaW5mby5hY3RpdmUpO1xuICAgICAgdHVyYm9CdG5GaWxsLnN0eWxlLndpZHRoID0gYCR7cGN0LnRvRml4ZWQoMCl9JWA7XG5cbiAgICAgIGlmIChpbmZvLmFjdGl2ZSkge1xuICAgICAgICB0dXJib0J0bkxhYmVsLnRleHRDb250ZW50ID0gJ0JPT1NUISc7XG4gICAgICAgIHR1cmJvQnRuU3ViLnRleHRDb250ZW50ID0gYCR7aW5mby5yZW1haW5pbmcudG9GaXhlZCgxKX1zYDtcbiAgICAgIH0gZWxzZSBpZiAocmVhZHkpIHtcbiAgICAgICAgdHVyYm9CdG5MYWJlbC50ZXh0Q29udGVudCA9ICdUVVJCTyc7XG4gICAgICAgIHR1cmJvQnRuU3ViLnRleHRDb250ZW50ID0gaXNDb2Fyc2UgPyAnUkVBRFkhJyA6ICdTSElGVCc7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0dXJib0J0bkxhYmVsLnRleHRDb250ZW50ID0gJ1RVUkJPJztcbiAgICAgICAgdHVyYm9CdG5TdWIudGV4dENvbnRlbnQgPSBgJHtNYXRoLmZsb29yKGluZm8uY2hhcmdlKX0lYDtcbiAgICAgIH1cbiAgICB9LFxuICApO1xuXG4gIGdhbWVFdmVudHMub24oJ2dhbWU6b3ZlcicsIChzdGF0czogR2FtZU92ZXJTdGF0cykgPT4ge1xuICAgIGdvU2NvcmUudGV4dENvbnRlbnQgPSBzdGF0cy5zY29yZS50b0xvY2FsZVN0cmluZygpO1xuICAgIGdvQmVzdC50ZXh0Q29udGVudCA9IHN0YXRzLmhpZ2hTY29yZS50b0xvY2FsZVN0cmluZygpO1xuICAgIGdvR2lmdHMudGV4dENvbnRlbnQgPSBzdGF0cy5naWZ0c0RlbGl2ZXJlZC50b0xvY2FsZVN0cmluZygpO1xuICAgIGdvQ29tYm8udGV4dENvbnRlbnQgPSBgeCR7c3RhdHMubWF4Q29tYm99YDtcbiAgICBuZXdCZXN0QmFubmVyLmNsYXNzTGlzdC50b2dnbGUoJ3Zpc2libGUnLCBzdGF0cy5pc05ld0Jlc3QpO1xuICB9KTtcblxuICBjb25zdCBoYW5kbGVTdGFydCA9ICgpID0+IHtcbiAgICBpZiAoIXNjZW5lUmVhZHkpIHJldHVybjtcbiAgICBzY2VuZUluc3RhbmNlLnN0YXJ0TmV3UnVuKCk7XG4gIH07XG5cbiAgcGxheUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGhhbmRsZVN0YXJ0KTtcbiAgcmVwbGF5QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgaGFuZGxlU3RhcnQpO1xuXG4gIC8vIEVudGVyIG9uIHRpdGxlIG9yIGdhbWVvdmVyIHN0YXJ0cyBpbW1lZGlhdGVseVxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgaWYgKGUuY29kZSA9PT0gJ0VudGVyJyAmJiBzY2VuZVJlYWR5KSB7XG4gICAgICBjb25zdCBzdGF0ZSA9IHNjZW5lSW5zdGFuY2UuZ2V0U3RhdGVTbmFwc2hvdCgpO1xuICAgICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJyB8fCBzdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBzY2VuZUluc3RhbmNlLnN0YXJ0TmV3UnVuKCk7XG4gICAgICB9XG4gICAgfVxuICB9KTtcblxuICAvLyBEZWRpY2F0ZWQgbW9iaWxlIERyb3AgR2lmdCBidXR0b25cbiAgdG91Y2hEcm9wQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICBzY2VuZUluc3RhbmNlLmRyb3BHaWZ0KCk7XG4gIH0pO1xuXG4gIC8vIERlZGljYXRlZCBSZWluZGVlciBUdXJibyBCb29zdCBidXR0b24gKHRvdWNoICYgbW91c2UpXG4gIHR1cmJvQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICBzY2VuZUluc3RhbmNlLmFjdGl2YXRlVHVyYm8oKTtcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgZGVidWcvc3RhdGUgaGFuZGxlIGZvciBhdXRvbWF0ZWQgcGxheXRlc3RzXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzY2VuZUluc3RhbmNlLmdldFN0YXRlU25hcHNob3QoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzIC8gKDEgLyA2MCkpKTtcbiAgICAgIGNvbnN0IHN0ZXBEdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzY2VuZUluc3RhbmNlLnN0ZXBTaW11bGF0aW9uKHN0ZXBEdCk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIGdhbWUuc2NlbmUucGF1c2UoJ0dhbWVTY2VuZScpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgZ2FtZS5zY2VuZS5yZXN1bWUoJ0dhbWVTY2VuZScpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgaWYgKHNjZW5lUmVhZHkpIHNjZW5lSW5zdGFuY2Uuc3RhcnROZXdSdW4oKTtcbiAgICB9LFxuICAgIHJlc3RhcnRHYW1lKCkge1xuICAgICAgaWYgKHNjZW5lUmVhZHkpIHNjZW5lSW5zdGFuY2Uuc3RhcnROZXdSdW4oKTtcbiAgICB9LFxuICAgIGRyb3BHaWZ0KCkge1xuICAgICAgc2NlbmVJbnN0YW5jZS5kcm9wR2lmdCgpO1xuICAgIH0sXG4gICAgYWN0aXZhdGVUdXJibygpIHtcbiAgICAgIHJldHVybiBzY2VuZUluc3RhbmNlLmFjdGl2YXRlVHVyYm8oKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgZmVzdGl2ZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgZ2V0Q2FjaGVkSGlnaFNjb3JlLCBwZXJzaXN0SGlnaFNjb3JlLCBzZXR1cEF1dG9TYXZlIH0gZnJvbSAnLi4vc3RvcmFnZSc7XG5pbXBvcnQgdHlwZSB7XG4gIEdhbWVPdmVyU3RhdHMsXG4gIEdhbWVTY3JlZW4sXG4gIEdhbWVTdGF0ZVNuYXBzaG90LFxuICBIYXphcmRUeXBlLFxuICBQb3dlclVwVHlwZSxcbiAgV2luZERpcmVjdGlvbixcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgQ290dGFnZUVudGl0eSB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICB2YXJpYW50OiAnYScgfCAnYic7XG4gIGhhc1RhcmdldDogYm9vbGVhbjtcbiAgZGVsaXZlcmVkOiBib29sZWFuO1xuICBnbG93OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2UgfCBudWxsO1xuICBjaGV2cm9uOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2UgfCBudWxsO1xuICBzbW9rZVRpbWVyOiBudW1iZXI7XG4gIGJhc2VTY2FsZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgR2lmdEVudGl0eSB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICByb3RTcGVlZDogbnVtYmVyO1xuICBhY3RpdmU6IGJvb2xlYW47XG4gIGVsZkNsYWltZWQ/OiBib29sZWFuO1xuICBlbGZDYXJyaWVkPzogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIEhhemFyZEVudGl0eSB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlIHwgbnVsbDtcbiAgdmZ4PzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICB0eXBlOiBIYXphcmRUeXBlO1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgYmFzZVk6IG51bWJlcjtcbiAgcGhhc2U6IG51bWJlcjtcbiAgYm9iQW1wOiBudW1iZXI7XG4gIHNwZWVkTXVsdDogbnVtYmVyO1xuICBoaXRSYWRpdXNYOiBudW1iZXI7XG4gIGhpdFJhZGl1c1k6IG51bWJlcjtcbiAgb2Zmc2V0WTogbnVtYmVyO1xuICB3aW5kRGlyPzogV2luZERpcmVjdGlvbjtcbiAgdm9ydGV4UmFkaXVzPzogbnVtYmVyO1xuICBzcGluRGlyPzogbnVtYmVyO1xuICBidWZmZXROb3RpZmllZD86IGJvb2xlYW47XG4gIGZyb3N0VGltZXI/OiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBTcGVlZExpbmUge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgbGVuOiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG4gIGFscGhhOiBudW1iZXI7XG4gIGNvbG9yOiBudW1iZXI7XG4gIHRoaWNrbmVzczogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgVHVyYm9BZnRlcmltYWdlIHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xuICBzdGFydEFscGhhOiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG59XG5cbnR5cGUgSGVscGVyRWxmU3RhdGUgPVxuICB8ICdmb3JtYXRpb24nXG4gIHwgJ2ZldGNoaW5nX3Bvd2VydXAnXG4gIHwgJ2NhdGNoaW5nX2dpZnQnXG4gIHwgJ2RlbGl2ZXJpbmdfZ2lmdCdcbiAgfCAncmV0dXJuaW5nJztcblxuaW50ZXJmYWNlIEhlbHBlckVsZkVudGl0eSB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBnbG93OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHRleHR1cmVLZXk6IHN0cmluZztcbiAgb2Zmc2V0WDogbnVtYmVyO1xuICBvZmZzZXRZOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBzdGF0ZTogSGVscGVyRWxmU3RhdGU7XG4gIGNvb2xkb3duOiBudW1iZXI7XG4gIHRyYWlsVGltZXI6IG51bWJlcjtcbiAgdGFyZ2V0R2lmdDogR2lmdEVudGl0eSB8IG51bGw7XG4gIHRhcmdldFBvd2VyVXA6IFBvd2VyVXBFbnRpdHkgfCBudWxsO1xuICB0YXJnZXRDb3R0YWdlOiBDb3R0YWdlRW50aXR5IHwgbnVsbDtcbn1cblxuaW50ZXJmYWNlIFNob2Nrd2F2ZVJpbmcge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgcmFkaXVzOiBudW1iZXI7XG4gIG1heFJhZGl1czogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbiAgY29sb3I6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFBvd2VyVXBFbnRpdHkge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgZ2xvdzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICB0eXBlOiBQb3dlclVwVHlwZTtcbiAgYmFzZVk6IG51bWJlcjtcbiAgcGhhc2U6IG51bWJlcjtcbiAgZWxmQ2xhaW1lZD86IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBQYXJ0aWNsZURvdCB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbiAgc3RhcnRTY2FsZTogbnVtYmVyO1xuICBlbmRTY2FsZTogbnVtYmVyO1xuICBncmF2aXR5OiBudW1iZXI7XG4gIHNwaW46IG51bWJlcjtcbiAgZHJhZz86IG51bWJlcjtcbiAgc3dheUFtcD86IG51bWJlcjtcbiAgc3dheUZyZXE/OiBudW1iZXI7XG4gIHBoYXNlPzogbnVtYmVyO1xuICBiYXNlQWxwaGE/OiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBTbm93Rmxha2Uge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgc3BlZWRZOiBudW1iZXI7XG4gIHNwZWVkWDogbnVtYmVyO1xuICBzd2F5QW1wOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBTdGFyRG90IHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHJ4OiBudW1iZXI7XG4gIHJ5OiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG4gIGJhc2VBbHBoYTogbnVtYmVyO1xufVxuXG5leHBvcnQgY29uc3QgZ2FtZUV2ZW50cyA9IG5ldyBFdmVudEVtaXR0ZXIoKTtcblxuLy8gRXhhY3QgY2hpbW5leSBtb3V0aCBjb29yZGluYXRlcyBpbiA1MTJ4NTEyIGNvdHRhZ2Ugc3ByaXRlcyAocmVsYXRpdmUgdG8gYm90dG9tLWNlbnRlciBvcmlnaW4gMC41LCAxLjApXG5jb25zdCBDSElNTkVZX09GRlNFVFMgPSB7XG4gIGE6IHsgZHg6IDMzNyAtIDI1NiwgZHk6IDE5NiAtIDUxMiB9LCAvLyArODEsIC0zMTZcbiAgYjogeyBkeDogMjExIC0gMjU2LCBkeTogMjIyIC0gNTEyIH0sIC8vIC00NSwgLTI5MFxufTtcblxuZXhwb3J0IGNsYXNzIEdhbWVTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgcmVhZG9ubHkgVFVSQk9fRFVSQVRJT04gPSAyLjY7XG4gIHByaXZhdGUgcmVhZG9ubHkgVFVSQk9fUkVDSEFSR0VfUEVSX1NFQyA9IDEwLjU7XG5cbiAgLy8gVmlld3BvcnQgJiByZXNwb25zaXZlIG1ldHJpY3NcbiAgcHJpdmF0ZSB2aWV3VyA9IDEyODA7XG4gIHByaXZhdGUgdmlld0ggPSA3MjA7XG4gIHByaXZhdGUgcyA9IDE7IC8vIHVuaWZvcm0gd29ybGQgc2NhbGUgZmFjdG9yXG4gIHByaXZhdGUgZ3JvdW5kWSA9IDcwMDtcbiAgcHJpdmF0ZSBzbGVpZ2hYID0gMjIwO1xuICBwcml2YXRlIGN1cnJlbnRTbGVpZ2hYID0gMjIwO1xuICBwcml2YXRlIG1pblNsZWlnaFkgPSAxMDA7XG4gIHByaXZhdGUgbWF4U2xlaWdoWSA9IDUwMDtcblxuICAvLyBHYW1lIHN0YXRlXG4gIHByaXZhdGUgc2NyZWVuOiBHYW1lU2NyZWVuID0gJ3RpdGxlJztcbiAgcHJpdmF0ZSBzY29yZSA9IDA7XG4gIHByaXZhdGUgaGlnaFNjb3JlID0gMDtcbiAgcHJpdmF0ZSBjb21ibyA9IDE7XG4gIHByaXZhdGUgbWF4Q29tYm8gPSAxO1xuICBwcml2YXRlIGxpdmVzID0gMztcbiAgcHJpdmF0ZSBnaWZ0c0RlbGl2ZXJlZCA9IDA7XG4gIHByaXZhdGUgZGlzdGFuY2UgPSAwO1xuICBwcml2YXRlIGJhc2VTY3JvbGxTcGVlZCA9IDIzNTtcbiAgcHJpdmF0ZSBzY3JvbGxTcGVlZCA9IDIzNTtcbiAgcHJpdmF0ZSBlbGFwc2VkUnVuID0gMDtcblxuICAvLyBQbGF5ZXIgc2xlaWdoIHN0YXRlXG4gIHByaXZhdGUgc2xlaWdoITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHNsZWlnaExhbnRlcm5HbG93ITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHR1cmJvQXVyYSE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzaGllbGRCdWJibGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc3BlZWRMaW5lc0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBmeEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzbGVpZ2hZID0gMjYwO1xuICBwcml2YXRlIHNsZWlnaFZ5ID0gMDtcbiAgcHJpdmF0ZSBzbGVpZ2hEYXNoT2Zmc2V0WCA9IDA7XG4gIHByaXZhdGUgc2xlaWdoV2luZE9mZnNldFggPSAwO1xuICBwcml2YXRlIGludnVsblRpbWVyID0gMDtcbiAgcHJpdmF0ZSBoaXRGbGFzaFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBkcm9wQ29vbGRvd24gPSAwO1xuICBwcml2YXRlIHNoaWVsZFJlbWFpbmluZyA9IDA7XG4gIHByaXZhdGUgbXVsdGlSZW1haW5pbmcgPSAwO1xuICBwcml2YXRlIHR1cmJvQ2hhcmdlID0gMTAwO1xuICBwcml2YXRlIHR1cmJvUmVtYWluaW5nID0gMDtcbiAgcHJpdmF0ZSB0dXJib0dyYWNlVGltZXIgPSAwO1xuICBwcml2YXRlIGhhemFyZHNTbWFzaGVkID0gMDtcbiAgcHJpdmF0ZSBtaWxlc3RvbmVzUmVhY2hlZCA9IDA7XG4gIHByaXZhdGUgZWxmQXNzaXN0cyA9IDA7XG4gIHByaXZhdGUgYWN0aXZlV2luZDogV2luZERpcmVjdGlvbiB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHdpbmRBdWRpb0Nvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSB0cmFpbFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBhZnRlcmltYWdlVGltZXIgPSAwO1xuXG4gIC8vIElucHV0IHN0YXRlXG4gIHByaXZhdGUga2V5cyE6IHtcbiAgICB1cDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBkb3duOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHc6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgczogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBzcGFjZTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBzaGlmdDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgfTtcbiAgcHJpdmF0ZSBwb2ludGVyRG93biA9IGZhbHNlO1xuICBwcml2YXRlIHBvaW50ZXJTdGFydFggPSAwO1xuICBwcml2YXRlIHBvaW50ZXJTdGFydFkgPSAwO1xuICBwcml2YXRlIHBvaW50ZXJNb3ZlZCA9IGZhbHNlO1xuICBwcml2YXRlIHBvaW50ZXJUYXJnZXRZOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwb2ludGVySXNUb3VjaCA9IGZhbHNlO1xuICBwcml2YXRlIHByZXZHYW1lcGFkRHJvcCA9IGZhbHNlO1xuICBwcml2YXRlIHByZXZHYW1lcGFkVHVyYm8gPSBmYWxzZTtcblxuICAvLyBCYWNrZ3JvdW5kIGxheWVyc1xuICBwcml2YXRlIHNreVRpbGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSBoaWxsc0ZhclRpbGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSBoaWxsc05lYXJUaWxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgc25vd0dyb3VuZCE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgbW9vbiE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBzdGFyczogU3RhckRvdFtdID0gW107XG4gIHByaXZhdGUgc25vd2ZsYWtlczogU25vd0ZsYWtlW10gPSBbXTtcblxuICAvLyBFbnRpdGllc1xuICBwcml2YXRlIGNvdHRhZ2VzOiBDb3R0YWdlRW50aXR5W10gPSBbXTtcbiAgcHJpdmF0ZSBnaWZ0czogR2lmdEVudGl0eVtdID0gW107XG4gIHByaXZhdGUgaGF6YXJkczogSGF6YXJkRW50aXR5W10gPSBbXTtcbiAgcHJpdmF0ZSBwb3dlcnVwczogUG93ZXJVcEVudGl0eVtdID0gW107XG4gIHByaXZhdGUgcGFydGljbGVzOiBQYXJ0aWNsZURvdFtdID0gW107XG4gIHByaXZhdGUgc3BlZWRMaW5lczogU3BlZWRMaW5lW10gPSBbXTtcbiAgcHJpdmF0ZSBzaG9ja3dhdmVzOiBTaG9ja3dhdmVSaW5nW10gPSBbXTtcbiAgcHJpdmF0ZSB0dXJib0FmdGVyaW1hZ2VzOiBUdXJib0FmdGVyaW1hZ2VbXSA9IFtdO1xuICBwcml2YXRlIGhlbHBlckVsdmVzOiBIZWxwZXJFbGZFbnRpdHlbXSA9IFtdO1xuXG4gIC8vIFNwYXduZXJzXG4gIHByaXZhdGUgbmV4dENvdHRhZ2VYID0gMDtcbiAgcHJpdmF0ZSBoYXphcmRTcGF3blRpbWVyID0gMi4wO1xuICBwcml2YXRlIGhhemFyZFNwYXduQ291bnQgPSAwO1xuICBwcml2YXRlIHBvd2VydXBTcGF3blRpbWVyID0gOS41O1xuICBwcml2YXRlIGxhc3RIYXphcmRZID0gMjUwO1xuICBwcml2YXRlIHNpbUNsb2NrID0gMDtcblxuICAvLyBJbi1jYW52YXMgSFVEXG4gIHByaXZhdGUgaHVkQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBodWRQbGF0ZUxlZnQhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgaHVkUGxhdGVDZW50ZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgaGVhcnRJY29uczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcbiAgcHJpdmF0ZSBzY29yZUxhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgYmVzdExhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgY29tYm9CYWRnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHBvd2VydXBCYXJCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBwb3dlcnVwQmFyVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHR1cmJvQmFyQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdHVyYm9CYXJUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgdHVyYm9CYXJYID0gMTg7XG4gIHByaXZhdGUgdHVyYm9CYXJZID0gNzY7XG4gIHByaXZhdGUgdHVyYm9CYXJXID0gMTMyO1xuXG4gIC8vIE1pbGVzdG9uZSBjZWxlYnJhdGlvbiBiYW5uZXJcbiAgcHJpdmF0ZSBtaWxlc3RvbmVCYW5uZXJDb250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIG1pbGVzdG9uZUJhbm5lckJnITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIG1pbGVzdG9uZUJhbm5lclRpdGxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgbWlsZXN0b25lQmFubmVyU3ViITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgbWlsZXN0b25lVHdlZW46IFBoYXNlci5Ud2VlbnMuVHdlZW4gfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBtaWxlc3RvbmVIaWRlVGltZXI6IFBoYXNlci5UaW1lLlRpbWVyRXZlbnQgfCBudWxsID0gbnVsbDtcblxuICAvLyBMaWZlY3ljbGVcbiAgcHJpdmF0ZSB1bnN1YnNjcmliZUF1dG9TYXZlOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcignR2FtZVNjZW5lJyk7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICBjb25zdCBvblByb2dyZXNzID0gKHZhbHVlOiBudW1iZXIpID0+IGdhbWVFdmVudHMuZW1pdCgnbG9hZDpwcm9ncmVzcycsIHZhbHVlKTtcbiAgICB0aGlzLmxvYWQub24oUGhhc2VyLkxvYWRlci5FdmVudHMuUFJPR1JFU1MsIG9uUHJvZ3Jlc3MpO1xuICAgIHRoaXMubG9hZC5vbmNlKFBoYXNlci5Mb2FkZXIuRXZlbnRzLkNPTVBMRVRFLCAoKSA9PiB7XG4gICAgICB0aGlzLmxvYWQub2ZmKFBoYXNlci5Mb2FkZXIuRXZlbnRzLlBST0dSRVNTLCBvblByb2dyZXNzKTtcbiAgICAgIGdhbWVFdmVudHMuZW1pdCgnbG9hZDpwcm9ncmVzcycsIDEpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5sb2FkLmltYWdlKCdza3lfbmlnaHQnLCAnYXNzZXRzL2JhY2tncm91bmRzL3NreV9uaWdodC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hpbGxzX2ZhcicsICdhc3NldHMvYmFja2dyb3VuZHMvaGlsbHNfZmFyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaGlsbHNfbmVhcicsICdhc3NldHMvYmFja2dyb3VuZHMvaGlsbHNfbmVhci5wbmcnKTtcblxuICAgIHRoaXMubG9hZC5pbWFnZSgnc2xlaWdoJywgJ2Fzc2V0cy9zcHJpdGVzL3NsZWlnaC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hlbHBlcl9lbGZfYScsICdhc3NldHMvc3ByaXRlcy9oZWxwZXJfZWxmX2EucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdoZWxwZXJfZWxmX2InLCAnYXNzZXRzL3Nwcml0ZXMvaGVscGVyX2VsZl9iLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ2lmdF9yZWQnLCAnYXNzZXRzL3Nwcml0ZXMvZ2lmdF9yZWQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdnaWZ0X2dyZWVuJywgJ2Fzc2V0cy9zcHJpdGVzL2dpZnRfZ3JlZW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb3R0YWdlX2EnLCAnYXNzZXRzL3Nwcml0ZXMvY290dGFnZV9hLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY290dGFnZV9iJywgJ2Fzc2V0cy9zcHJpdGVzL2NvdHRhZ2VfYi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hhemFyZF9zcGlyZScsICdhc3NldHMvc3ByaXRlcy9oYXphcmRfc3BpcmUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdoYXphcmRfYmFsbG9vbicsICdhc3NldHMvc3ByaXRlcy9oYXphcmRfYmFsbG9vbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hhemFyZF9zcXVhbGwnLCAnYXNzZXRzL3Nwcml0ZXMvaGF6YXJkX3NxdWFsbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Bvd2VydXBfc2hpZWxkJywgJ2Fzc2V0cy9zcHJpdGVzL3Bvd2VydXBfc2hpZWxkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncG93ZXJ1cF9tdWx0aScsICdhc3NldHMvc3ByaXRlcy9wb3dlcnVwX211bHRpLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICAvLyBSZXNldCBwZXItcnVuIGNvbnRhaW5lcnMgJiBmbGFncyAoc2luZ2xldG9uIHNjZW5lIHNhZmVndWFyZClcbiAgICB0aGlzLmNvdHRhZ2VzID0gW107XG4gICAgdGhpcy5naWZ0cyA9IFtdO1xuICAgIHRoaXMuaGF6YXJkcyA9IFtdO1xuICAgIHRoaXMucG93ZXJ1cHMgPSBbXTtcbiAgICB0aGlzLnBhcnRpY2xlcyA9IFtdO1xuICAgIHRoaXMuc3BlZWRMaW5lcyA9IFtdO1xuICAgIHRoaXMuc2hvY2t3YXZlcyA9IFtdO1xuICAgIHRoaXMudHVyYm9BZnRlcmltYWdlcyA9IFtdO1xuICAgIHRoaXMuaGVscGVyRWx2ZXMgPSBbXTtcbiAgICB0aGlzLnN0YXJzID0gW107XG4gICAgdGhpcy5zbm93Zmxha2VzID0gW107XG4gICAgdGhpcy5oZWFydEljb25zID0gW107XG4gICAgdGhpcy5wb2ludGVyRG93biA9IGZhbHNlO1xuICAgIHRoaXMucG9pbnRlclRhcmdldFkgPSBudWxsO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuY29tYm8gPSAxO1xuICAgIHRoaXMubWF4Q29tYm8gPSAxO1xuICAgIHRoaXMubGl2ZXMgPSAzO1xuICAgIHRoaXMuZ2lmdHNEZWxpdmVyZWQgPSAwO1xuICAgIHRoaXMuZGlzdGFuY2UgPSAwO1xuICAgIHRoaXMuZWxhcHNlZFJ1biA9IDA7XG4gICAgdGhpcy5iYXNlU2Nyb2xsU3BlZWQgPSAyMzU7XG4gICAgdGhpcy5zY3JvbGxTcGVlZCA9IHRoaXMuYmFzZVNjcm9sbFNwZWVkO1xuICAgIHRoaXMuc2xlaWdoVnkgPSAwO1xuICAgIHRoaXMuc2xlaWdoRGFzaE9mZnNldFggPSAwO1xuICAgIHRoaXMuc2xlaWdoV2luZE9mZnNldFggPSAwO1xuICAgIHRoaXMuaW52dWxuVGltZXIgPSAwO1xuICAgIHRoaXMuaGl0Rmxhc2hUaW1lciA9IDA7XG4gICAgdGhpcy5kcm9wQ29vbGRvd24gPSAwO1xuICAgIHRoaXMuc2hpZWxkUmVtYWluaW5nID0gMDtcbiAgICB0aGlzLm11bHRpUmVtYWluaW5nID0gMDtcbiAgICB0aGlzLnR1cmJvQ2hhcmdlID0gMTAwO1xuICAgIHRoaXMudHVyYm9SZW1haW5pbmcgPSAwO1xuICAgIHRoaXMudHVyYm9HcmFjZVRpbWVyID0gMDtcbiAgICB0aGlzLmhhemFyZHNTbWFzaGVkID0gMDtcbiAgICB0aGlzLm1pbGVzdG9uZXNSZWFjaGVkID0gMDtcbiAgICB0aGlzLmVsZkFzc2lzdHMgPSAwO1xuICAgIHRoaXMuYWN0aXZlV2luZCA9IG51bGw7XG4gICAgdGhpcy53aW5kQXVkaW9Db29sZG93biA9IDA7XG4gICAgdGhpcy5hZnRlcmltYWdlVGltZXIgPSAwO1xuICAgIHRoaXMuaGF6YXJkU3Bhd25Db3VudCA9IDA7XG4gICAgdGhpcy5taWxlc3RvbmVUd2VlbiA9IG51bGw7XG4gICAgdGhpcy5taWxlc3RvbmVIaWRlVGltZXIgPSBudWxsO1xuICAgIHRoaXMuaGlnaFNjb3JlID0gZ2V0Q2FjaGVkSGlnaFNjb3JlKCk7XG5cbiAgICB0aGlzLmNyZWF0ZVByb2NlZHVyYWxUZXh0dXJlcygpO1xuICAgIHRoaXMuY3JlYXRlRW52aXJvbm1lbnQoKTtcbiAgICB0aGlzLmNyZWF0ZVBsYXllcigpO1xuICAgIHRoaXMuY3JlYXRlSHVkKCk7XG4gICAgdGhpcy5zZXR1cElucHV0KCk7XG5cbiAgICB0aGlzLmhhbmRsZVJlc2l6ZSh0aGlzLnNjYWxlLmdhbWVTaXplKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmhhbmRsZVJlc2l6ZSwgdGhpcyk7XG5cbiAgICAvLyBQb3B1bGF0ZSBpbml0aWFsIGNvenkgY290dGFnZXMgZm9yIHRoZSBsaXZlIHRpdGxlIGJhY2tkcm9wXG4gICAgdGhpcy5zZWVkSW5pdGlhbENvdHRhZ2VzKCk7XG4gICAgdGhpcy5zZXRTY3JlZW4oJ3RpdGxlJyk7XG5cbiAgICB0aGlzLnVuc3Vic2NyaWJlQXV0b1NhdmUgPSBzZXR1cEF1dG9TYXZlKCgpID0+IHRoaXMuc2NvcmUpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZShQaGFzZXIuU2NlbmVzLkV2ZW50cy5TSFVURE9XTiwgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMuaGFuZGxlUmVzaXplLCB0aGlzKTtcbiAgICAgIGlmICh0aGlzLnVuc3Vic2NyaWJlQXV0b1NhdmUpIHtcbiAgICAgICAgdGhpcy51bnN1YnNjcmliZUF1dG9TYXZlKCk7XG4gICAgICAgIHRoaXMudW5zdWJzY3JpYmVBdXRvU2F2ZSA9IG51bGw7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBnYW1lRXZlbnRzLmVtaXQoJ3NjZW5lOnJlYWR5Jyk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVByb2NlZHVyYWxUZXh0dXJlcygpOiB2b2lkIHtcbiAgICAvLyAxLiBHb2xkZW4gNC1wb2ludCBzcGFya2xlXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygndGV4X3NwYXJrbGUnKSkge1xuICAgICAgY29uc3QgZyA9IHRoaXMubWFrZS5ncmFwaGljcyh7IHg6IDAsIHk6IDAgfSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZmZmZiwgMSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oMTYsIDEpO1xuICAgICAgZy5saW5lVG8oMTksIDEzKTtcbiAgICAgIGcubGluZVRvKDMxLCAxNik7XG4gICAgICBnLmxpbmVUbygxOSwgMTkpO1xuICAgICAgZy5saW5lVG8oMTYsIDMxKTtcbiAgICAgIGcubGluZVRvKDEzLCAxOSk7XG4gICAgICBnLmxpbmVUbygxLCAxNik7XG4gICAgICBnLmxpbmVUbygxMywgMTMpO1xuICAgICAgZy5jbG9zZVBhdGgoKTtcbiAgICAgIGcuZmlsbFBhdGgoKTtcbiAgICAgIGcuZ2VuZXJhdGVUZXh0dXJlKCd0ZXhfc3BhcmtsZScsIDMyLCAzMik7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICAvLyAyLiBTb2Z0IHNub3dmbGFrZSBkb3RcbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCd0ZXhfc25vdycpKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy50ZXh0dXJlcy5jcmVhdGVDYW52YXMoJ3RleF9zbm93JywgMTYsIDE2KTtcbiAgICAgIGlmIChjKSB7XG4gICAgICAgIGNvbnN0IGN0eCA9IGMuZ2V0Q29udGV4dCgpO1xuICAgICAgICBjb25zdCBncmFkID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KDgsIDgsIDEsIDgsIDgsIDcuNSk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAsICdyZ2JhKDI1NSwyNTUsMjU1LDEpJyk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAuNTUsICdyZ2JhKDIzNSwyNDgsMjU1LDAuOCknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMjM1LDI0OCwyNTUsMCknKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGdyYWQ7XG4gICAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCAxNiwgMTYpO1xuICAgICAgICBjLnJlZnJlc2goKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAzLiBDaGltbmV5IHNtb2tlIHB1ZmZcbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCd0ZXhfc21va2UnKSkge1xuICAgICAgY29uc3QgYyA9IHRoaXMudGV4dHVyZXMuY3JlYXRlQ2FudmFzKCd0ZXhfc21va2UnLCAzMiwgMzIpO1xuICAgICAgaWYgKGMpIHtcbiAgICAgICAgY29uc3QgY3R4ID0gYy5nZXRDb250ZXh0KCk7XG4gICAgICAgIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoMTYsIDE2LCAzLCAxNiwgMTYsIDE1KTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjQwLDI0NiwyNTUsMC43MiknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMC42LCAncmdiYSgyMTAsMjI0LDI0NSwwLjM1KScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgyMTAsMjI0LDI0NSwwKScpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIDMyLCAzMik7XG4gICAgICAgIGMucmVmcmVzaCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIFJhZGlhbCB3YXJtIGdsb3cgaGFsb1xuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3RleF9nbG93JykpIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLnRleHR1cmVzLmNyZWF0ZUNhbnZhcygndGV4X2dsb3cnLCAxMjgsIDEyOCk7XG4gICAgICBpZiAoYykge1xuICAgICAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoKTtcbiAgICAgICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCg2NCwgNjQsIDQsIDY0LCA2NCwgNjIpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyNTUsMjQ0LDE5MCwwLjk1KScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLjM1LCAncmdiYSgyNTUsMjA0LDg4LDAuNTUpJyk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAuNywgJ3JnYmEoMjU1LDE2OCw0MiwwLjE2KScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgyNTUsMTY4LDQyLDApJyk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBncmFkO1xuICAgICAgICBjdHguZmlsbFJlY3QoMCwgMCwgMTI4LCAxMjgpO1xuICAgICAgICBjLnJlZnJlc2goKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA1LiBDcmVzY2VudCBtb29uXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygndGV4X21vb24nKSkge1xuICAgICAgY29uc3QgYyA9IHRoaXMudGV4dHVyZXMuY3JlYXRlQ2FudmFzKCd0ZXhfbW9vbicsIDEyOCwgMTI4KTtcbiAgICAgIGlmIChjKSB7XG4gICAgICAgIGNvbnN0IGN0eCA9IGMuZ2V0Q29udGV4dCgpO1xuICAgICAgICAvLyBTb2Z0IG91dGVyIGhhbG9cbiAgICAgICAgY29uc3QgaGFsbyA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCg2NCwgNjQsIDI0LCA2NCwgNjQsIDYyKTtcbiAgICAgICAgaGFsby5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjU1LDI0NiwyMDQsMC4zOCknKTtcbiAgICAgICAgaGFsby5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMjU1LDI0NiwyMDQsMCknKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGhhbG87XG4gICAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCAxMjgsIDEyOCk7XG5cbiAgICAgICAgLy8gQ3Jlc2NlbnQgYm9keSB2aWEgY29tcG9zaXRlXG4gICAgICAgIGNvbnN0IHRtcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2NhbnZhcycpO1xuICAgICAgICB0bXAud2lkdGggPSAxMjg7XG4gICAgICAgIHRtcC5oZWlnaHQgPSAxMjg7XG4gICAgICAgIGNvbnN0IHRjdHggPSB0bXAuZ2V0Q29udGV4dCgnMmQnKTtcbiAgICAgICAgaWYgKHRjdHgpIHtcbiAgICAgICAgICB0Y3R4LmZpbGxTdHlsZSA9ICcjZmZmNWNjJztcbiAgICAgICAgICB0Y3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICAgIHRjdHguYXJjKDY0LCA2NCwgMzQsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgICB0Y3R4LmZpbGwoKTtcbiAgICAgICAgICB0Y3R4Lmdsb2JhbENvbXBvc2l0ZU9wZXJhdGlvbiA9ICdkZXN0aW5hdGlvbi1vdXQnO1xuICAgICAgICAgIHRjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgICAgdGN0eC5hcmMoNzksIDU1LCAyOSwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICAgIHRjdHguZmlsbCgpO1xuICAgICAgICAgIGN0eC5kcmF3SW1hZ2UodG1wLCAwLCAwKTtcbiAgICAgICAgfVxuICAgICAgICBjLnJlZnJlc2goKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA2LiBSdWJ5IGhlYXJ0cyAoZnVsbCAmIGVtcHR5KVxuICAgIGNvbnN0IGRyYXdIZWFydCA9IChrZXk6IHN0cmluZywgZmlsbDogc3RyaW5nLCBzdHJva2U6IHN0cmluZykgPT4ge1xuICAgICAgaWYgKHRoaXMudGV4dHVyZXMuZXhpc3RzKGtleSkpIHJldHVybjtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLnRleHR1cmVzLmNyZWF0ZUNhbnZhcyhrZXksIDM2LCAzNik7XG4gICAgICBpZiAoIWMpIHJldHVybjtcbiAgICAgIGNvbnN0IGN0eCA9IGMuZ2V0Q29udGV4dCgpO1xuICAgICAgY3R4LnNhdmUoKTtcbiAgICAgIGN0eC50cmFuc2xhdGUoMTgsIDE5KTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oMCwgMTEpO1xuICAgICAgY3R4LmJlemllckN1cnZlVG8oLTE1LCAyLCAtMTYsIC0xMiwgLTcsIC0xMyk7XG4gICAgICBjdHguYmV6aWVyQ3VydmVUbygtMiwgLTEzLjUsIDAsIC05LCAwLCAtNyk7XG4gICAgICBjdHguYmV6aWVyQ3VydmVUbygwLCAtOSwgMiwgLTEzLjUsIDcsIC0xMyk7XG4gICAgICBjdHguYmV6aWVyQ3VydmVUbygxNiwgLTEyLCAxNSwgMiwgMCwgMTEpO1xuICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGZpbGw7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDIuNDtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IHN0cm9rZTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgICBjLnJlZnJlc2goKTtcbiAgICB9O1xuICAgIGRyYXdIZWFydCgndGV4X2hlYXJ0X2Z1bGwnLCAnI2ZmNDc1NycsICcjZmZlMGEzJyk7XG4gICAgZHJhd0hlYXJ0KCd0ZXhfaGVhcnRfZW1wdHknLCAncmdiYSgyNTUsMjU1LDI1NSwwLjE0KScsICdyZ2JhKDI1NSwyNTUsMjU1LDAuMzUpJyk7XG5cbiAgICAvLyA3LiBDaGltbmV5IHRhcmdldCBkb3dud2FyZCBjaGV2cm9uXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygndGV4X2NoZXZyb24nKSkge1xuICAgICAgY29uc3QgYyA9IHRoaXMudGV4dHVyZXMuY3JlYXRlQ2FudmFzKCd0ZXhfY2hldnJvbicsIDM2LCAzNik7XG4gICAgICBpZiAoYykge1xuICAgICAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoKTtcbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICBjdHgubW92ZVRvKDYsIDgpO1xuICAgICAgICBjdHgubGluZVRvKDMwLCA4KTtcbiAgICAgICAgY3R4LmxpbmVUbygxOCwgMjgpO1xuICAgICAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2ZmZDg1ZSc7XG4gICAgICAgIGN0eC5maWxsKCk7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSAzO1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzdhM2UwMCc7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgICAgYy5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gOC4gR29sZGVuIG1vdGlvbi1zdHJlYWsgcGFydGljbGUgZm9yIFR1cmJvIEJvb3N0IHRyYWlsXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygndGV4X3N0cmVhaycpKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy50ZXh0dXJlcy5jcmVhdGVDYW52YXMoJ3RleF9zdHJlYWsnLCA2NCwgMTYpO1xuICAgICAgaWYgKGMpIHtcbiAgICAgICAgY29uc3QgY3R4ID0gYy5nZXRDb250ZXh0KCk7XG4gICAgICAgIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlTGluZWFyR3JhZGllbnQoMCwgOCwgNjQsIDgpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyNTUsMTkwLDQ4LDApJyk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAuMzUsICdyZ2JhKDI1NSwyMTQsOTYsMC43NSknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMC43NSwgJ3JnYmEoMjU1LDI1MCwyMjQsMC45OCknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMjU1LDI1NSwyNTUsMCknKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGdyYWQ7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4LmVsbGlwc2UoMzIsIDgsIDMwLCA0LjUsIDAsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgY3R4LmZpbGwoKTtcbiAgICAgICAgYy5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gOS4gU29mdCBnbG93aW5nIHN0YXJkdXN0IG9yYlxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3RleF9zdGFyZHVzdCcpKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy50ZXh0dXJlcy5jcmVhdGVDYW52YXMoJ3RleF9zdGFyZHVzdCcsIDI0LCAyNCk7XG4gICAgICBpZiAoYykge1xuICAgICAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoKTtcbiAgICAgICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCgxMiwgMTIsIDEsIDEyLCAxMiwgMTEpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyNTUsMjU1LDI1NSwxKScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLjM4LCAncmdiYSgyNTUsMjI0LDExMiwwLjg4KScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLjc1LCAncmdiYSgyNTUsMTY4LDM4LDAuMzIpJyk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDI1NSwxNjgsMzgsMCknKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGdyYWQ7XG4gICAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCAyNCwgMjQpO1xuICAgICAgICBjLnJlZnJlc2goKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAxMC4gQ3Jpc3AgZmVzdGl2ZSBjb25mZXR0aSByaWJib24gcmVjdGFuZ2xlXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygndGV4X2NvbmZldHRpJykpIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLnRleHR1cmVzLmNyZWF0ZUNhbnZhcygndGV4X2NvbmZldHRpJywgMTQsIDkpO1xuICAgICAgaWYgKGMpIHtcbiAgICAgICAgY29uc3QgY3R4ID0gYy5nZXRDb250ZXh0KCk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSAnI2ZmZmZmZic7XG4gICAgICAgIGN0eC5maWxsUmVjdCgxLCAxLCAxMiwgNyk7XG4gICAgICAgIGMucmVmcmVzaCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlRW52aXJvbm1lbnQoKTogdm9pZCB7XG4gICAgdGhpcy5za3lUaWxlID0gdGhpcy5hZGQudGlsZVNwcml0ZSgwLCAwLCAxMjgwLCA3MjAsICdza3lfbmlnaHQnKS5zZXRPcmlnaW4oMCwgMCkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBUd2lua2xpbmcgc3RhcnMgYWNyb3NzIHVwcGVyIDU1JSBvZiBza3lcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQyOyBpKyspIHtcbiAgICAgIGNvbnN0IHJ4ID0gTWF0aC5yYW5kb20oKTtcbiAgICAgIGNvbnN0IHJ5ID0gMC4wNCArIE1hdGgucmFuZG9tKCkgKiAwLjQ4O1xuICAgICAgY29uc3Qgc3RhciA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShyeCAqIHRoaXMudmlld1csIHJ5ICogdGhpcy52aWV3SCwgJ3RleF9zcGFya2xlJylcbiAgICAgICAgLnNldERlcHRoKDEpXG4gICAgICAgIC5zZXRUaW50KGkgJSA0ID09PSAwID8gMHhmZmU5YTYgOiAweGZmZmZmZilcbiAgICAgICAgLnNldFNjYWxlKDAuMTQgKyBNYXRoLnJhbmRvbSgpICogMC4yNCk7XG4gICAgICB0aGlzLnN0YXJzLnB1c2goe1xuICAgICAgICBzcHJpdGU6IHN0YXIsXG4gICAgICAgIHJ4LFxuICAgICAgICByeSxcbiAgICAgICAgcGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgICAgc3BlZWQ6IDEuNSArIE1hdGgucmFuZG9tKCkgKiAyLjUsXG4gICAgICAgIGJhc2VBbHBoYTogMC40NSArIE1hdGgucmFuZG9tKCkgKiAwLjUsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBHbG93aW5nIGNyZXNjZW50IG1vb25cbiAgICB0aGlzLm1vb24gPSB0aGlzLmFkZC5pbWFnZSgxMDgwLCAxMTgsICd0ZXhfbW9vbicpLnNldERlcHRoKDIpLnNldEFscGhhKDAuOTUpO1xuXG4gICAgLy8gUGFyYWxsYXggaGlsbHNcbiAgICB0aGlzLmhpbGxzRmFyVGlsZSA9IHRoaXMuYWRkLnRpbGVTcHJpdGUoMCwgMCwgMTI4MCwgNzIwLCAnaGlsbHNfZmFyJykuc2V0T3JpZ2luKDAsIDEpLnNldERlcHRoKDMpO1xuICAgIHRoaXMuaGlsbHNOZWFyVGlsZSA9IHRoaXMuYWRkLnRpbGVTcHJpdGUoMCwgMCwgMTI4MCwgNzIwLCAnaGlsbHNfbmVhcicpLnNldE9yaWdpbigwLCAxKS5zZXREZXB0aCg0KTtcblxuICAgIC8vIFN1YnRsZSBzbm93YmFuayBiYXNlIHN0cmlwIGF0IHZlcnkgYm90dG9tXG4gICAgdGhpcy5zbm93R3JvdW5kID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgNzIwLCAxMjgwLCAyOCwgMHhlOGYzZmYsIDEpXG4gICAgICAuc2V0T3JpZ2luKDAsIDEpXG4gICAgICAuc2V0RGVwdGgoNSk7XG5cbiAgICAvLyBGYWxsaW5nIHNub3dmbGFrZXNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ4OyBpKyspIHtcbiAgICAgIGNvbnN0IGRlcHRoU2NhbGUgPSAwLjM1ICsgTWF0aC5yYW5kb20oKSAqIDAuNzU7XG4gICAgICBjb25zdCBmbGFrZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShNYXRoLnJhbmRvbSgpICogMTI4MCwgTWF0aC5yYW5kb20oKSAqIDcyMCwgJ3RleF9zbm93JylcbiAgICAgICAgLnNldERlcHRoKDIyKVxuICAgICAgICAuc2V0U2NhbGUoZGVwdGhTY2FsZSlcbiAgICAgICAgLnNldEFscGhhKDAuMzUgKyBkZXB0aFNjYWxlICogMC41KTtcbiAgICAgIHRoaXMuc25vd2ZsYWtlcy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBmbGFrZSxcbiAgICAgICAgc3BlZWRZOiAyOCArIGRlcHRoU2NhbGUgKiA1NCxcbiAgICAgICAgc3BlZWRYOiAyMCArIGRlcHRoU2NhbGUgKiA0OCxcbiAgICAgICAgc3dheUFtcDogMTIgKyBNYXRoLnJhbmRvbSgpICogMjAsXG4gICAgICAgIHBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVBsYXllcigpOiB2b2lkIHtcbiAgICB0aGlzLnNsZWlnaExhbnRlcm5HbG93ID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh0aGlzLnNsZWlnaFgsIHRoaXMuc2xlaWdoWSwgJ3RleF9nbG93JylcbiAgICAgIC5zZXREZXB0aCgxNylcbiAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgLnNldEFscGhhKDAuNjIpO1xuXG4gICAgdGhpcy50dXJib0F1cmEgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE3KTtcblxuICAgIHRoaXMuc2xlaWdoID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh0aGlzLnNsZWlnaFgsIHRoaXMuc2xlaWdoWSwgJ3NsZWlnaCcpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDE4KTtcblxuICAgIHRoaXMuY3JlYXRlSGVscGVyRWx2ZXMoKTtcblxuICAgIHRoaXMuc2hpZWxkQnViYmxlID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxOSk7XG4gICAgdGhpcy5meEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjApO1xuICAgIHRoaXMuc3BlZWRMaW5lc0dmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjEpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVIZWxwZXJFbHZlcygpOiB2b2lkIHtcbiAgICBjb25zdCBjb25maWdzID0gW1xuICAgICAgeyBrZXk6ICdoZWxwZXJfZWxmX2EnLCBvZmZzZXRYOiAtNzgsIG9mZnNldFk6IC0zNCwgcGhhc2U6IDAuNCwgY29vbGRvd246IDEuOCwgdGludDogMHg5YmZmZDYgfSxcbiAgICAgIHsga2V5OiAnaGVscGVyX2VsZl9iJywgb2Zmc2V0WDogLTk4LCBvZmZzZXRZOiAyNiwgcGhhc2U6IDMuMSwgY29vbGRvd246IDQuMiwgdGludDogMHhmZmU0OGEgfSxcbiAgICBdO1xuXG4gICAgZm9yIChjb25zdCBjZmcgb2YgY29uZmlncykge1xuICAgICAgY29uc3Qgc3RhcnRYID0gdGhpcy5zbGVpZ2hYICsgY2ZnLm9mZnNldFggKiB0aGlzLnM7XG4gICAgICBjb25zdCBzdGFydFkgPSB0aGlzLnNsZWlnaFkgKyBjZmcub2Zmc2V0WSAqIHRoaXMucztcblxuICAgICAgY29uc3QgZ2xvdyA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShzdGFydFgsIHN0YXJ0WSwgJ3RleF9nbG93JylcbiAgICAgICAgLnNldERlcHRoKDE2KVxuICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgLnNldFRpbnQoY2ZnLnRpbnQpXG4gICAgICAgIC5zZXRBbHBoYSgwLjQyKVxuICAgICAgICAuc2V0U2NhbGUoMC40MiAqIHRoaXMucyk7XG5cbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShzdGFydFgsIHN0YXJ0WSwgY2ZnLmtleSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldERlcHRoKDE3KVxuICAgICAgICAuc2V0U2NhbGUoMC4xNzUgKiB0aGlzLnMpO1xuXG4gICAgICB0aGlzLmhlbHBlckVsdmVzLnB1c2goe1xuICAgICAgICBzcHJpdGUsXG4gICAgICAgIGdsb3csXG4gICAgICAgIHRleHR1cmVLZXk6IGNmZy5rZXksXG4gICAgICAgIG9mZnNldFg6IGNmZy5vZmZzZXRYLFxuICAgICAgICBvZmZzZXRZOiBjZmcub2Zmc2V0WSxcbiAgICAgICAgcGhhc2U6IGNmZy5waGFzZSxcbiAgICAgICAgeDogc3RhcnRYLFxuICAgICAgICB5OiBzdGFydFksXG4gICAgICAgIHZ4OiAwLFxuICAgICAgICB2eTogMCxcbiAgICAgICAgc3RhdGU6ICdmb3JtYXRpb24nLFxuICAgICAgICBjb29sZG93bjogY2ZnLmNvb2xkb3duLFxuICAgICAgICB0cmFpbFRpbWVyOiAwLjA4LFxuICAgICAgICB0YXJnZXRHaWZ0OiBudWxsLFxuICAgICAgICB0YXJnZXRQb3dlclVwOiBudWxsLFxuICAgICAgICB0YXJnZXRDb3R0YWdlOiBudWxsLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVIdWQoKTogdm9pZCB7XG4gICAgdGhpcy5odWRDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMzApO1xuXG4gICAgdGhpcy5odWRQbGF0ZUxlZnQgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuaHVkUGxhdGVDZW50ZXIgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuaHVkQ29udGFpbmVyLmFkZChbdGhpcy5odWRQbGF0ZUxlZnQsIHRoaXMuaHVkUGxhdGVDZW50ZXJdKTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICBjb25zdCBoZWFydCA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICd0ZXhfaGVhcnRfZnVsbCcpLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgICB0aGlzLmhlYXJ0SWNvbnMucHVzaChoZWFydCk7XG4gICAgICB0aGlzLmh1ZENvbnRhaW5lci5hZGQoaGVhcnQpO1xuICAgIH1cblxuICAgIHRoaXMuc2NvcmVMYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnMCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjhweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjhlNicsXG4gICAgICAgIHN0cm9rZTogJyMxNjI1NDQnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICB0aGlzLmJlc3RMYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnQkVTVCAwJywge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBjb2xvcjogJyNmZmQ0NjYnLFxuICAgICAgICBzdHJva2U6ICcjMGQxYTMzJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgdGhpcy5jb21ib0JhZGdlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdDT01CTyB4MScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjBweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZDQ2NicsXG4gICAgICAgIHN0cm9rZTogJyM1ZTIzMDAnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICB0aGlzLnBvd2VydXBCYXJCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5wb3dlcnVwQmFyVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgc3Ryb2tlOiAnIzBiMTYzMCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIHRoaXMudHVyYm9CYXJCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy50dXJib0JhclRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1RVUkJPIFJFQURZIScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjhlNicsXG4gICAgICAgIHN0cm9rZTogJyMwYjE2MzAnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICB0aGlzLmh1ZENvbnRhaW5lci5hZGQoW1xuICAgICAgdGhpcy5zY29yZUxhYmVsLFxuICAgICAgdGhpcy5iZXN0TGFiZWwsXG4gICAgICB0aGlzLmNvbWJvQmFkZ2UsXG4gICAgICB0aGlzLnBvd2VydXBCYXJCZyxcbiAgICAgIHRoaXMucG93ZXJ1cEJhclRleHQsXG4gICAgICB0aGlzLnR1cmJvQmFyQmcsXG4gICAgICB0aGlzLnR1cmJvQmFyVGV4dCxcbiAgICBdKTtcbiAgICB0aGlzLmh1ZENvbnRhaW5lci5zZXRTY3JvbGxGYWN0b3IoMCwgMCwgdHJ1ZSk7XG5cbiAgICB0aGlzLmNyZWF0ZU1pbGVzdG9uZUJhbm5lcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVNaWxlc3RvbmVCYW5uZXIoKTogdm9pZCB7XG4gICAgdGhpcy5taWxlc3RvbmVCYW5uZXJDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMjgpO1xuICAgIHRoaXMubWlsZXN0b25lQmFubmVyQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuXG4gICAgdGhpcy5taWxlc3RvbmVCYW5uZXJUaXRsZSA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAtMTAsICcxMCBHSUZUUyBERUxJVkVSRUQhJywge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyOHB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmOWRlJyxcbiAgICAgICAgc3Ryb2tlOiAnIzdhMTkxYycsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNixcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIHRoaXMubWlsZXN0b25lQmFubmVyU3ViID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDE4LCAnSE9PUkFZISBIT0xJREFZIENIRUVSISAgKzI1MCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTZweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZDQ2NicsXG4gICAgICAgIHN0cm9rZTogJyMxNjI1NDQnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICB0aGlzLm1pbGVzdG9uZUJhbm5lckNvbnRhaW5lci5hZGQoW1xuICAgICAgdGhpcy5taWxlc3RvbmVCYW5uZXJCZyxcbiAgICAgIHRoaXMubWlsZXN0b25lQmFubmVyVGl0bGUsXG4gICAgICB0aGlzLm1pbGVzdG9uZUJhbm5lclN1YixcbiAgICBdKTtcbiAgICB0aGlzLm1pbGVzdG9uZUJhbm5lckNvbnRhaW5lci5zZXRTY3JvbGxGYWN0b3IoMCwgMCwgdHJ1ZSk7XG4gICAgdGhpcy5taWxlc3RvbmVCYW5uZXJDb250YWluZXIuc2V0VmlzaWJsZShmYWxzZSkuc2V0QWxwaGEoMCk7XG4gIH1cblxuICBwcml2YXRlIHNldHVwSW5wdXQoKTogdm9pZCB7XG4gICAgY29uc3Qga2IgPSB0aGlzLmlucHV0LmtleWJvYXJkO1xuICAgIGlmIChrYikge1xuICAgICAgdGhpcy5rZXlzID0ge1xuICAgICAgICB1cDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5VUCksXG4gICAgICAgIGRvd246IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRE9XTiksXG4gICAgICAgIHc6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVyksXG4gICAgICAgIHM6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuUyksXG4gICAgICAgIHNwYWNlOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlNQQUNFKSxcbiAgICAgICAgc2hpZnQ6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuU0hJRlQpLFxuICAgICAgfTtcbiAgICAgIGtiLm9uKCdrZXlkb3duLVNQQUNFJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICAgIHRoaXMuZHJvcEdpZnQoKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBrYi5vbigna2V5ZG93bi1TSElGVCcsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgICB0aGlzLmFjdGl2YXRlVHVyYm8oKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBrYi5vbigna2V5ZG93bi1FJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICAgIHRoaXMuYWN0aXZhdGVUdXJibygpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIGtiLm9uKCdrZXlkb3duLVJJR0hUJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICAgIHRoaXMuYWN0aXZhdGVUdXJibygpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGZlc3RpdmVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgbW91c2VCdG4gPSAocG9pbnRlci5ldmVudCBhcyBNb3VzZUV2ZW50IHwgdW5kZWZpbmVkKT8uYnV0dG9uO1xuICAgICAgaWYgKCFwb2ludGVyLndhc1RvdWNoICYmIChwb2ludGVyLnJpZ2h0QnV0dG9uRG93bigpIHx8IG1vdXNlQnRuID09PSAyKSkge1xuICAgICAgICB0aGlzLmFjdGl2YXRlVHVyYm8oKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICB0aGlzLnBvaW50ZXJEb3duID0gdHJ1ZTtcbiAgICAgIHRoaXMucG9pbnRlclN0YXJ0WCA9IHBvaW50ZXIueDtcbiAgICAgIHRoaXMucG9pbnRlclN0YXJ0WSA9IHBvaW50ZXIueTtcbiAgICAgIHRoaXMucG9pbnRlck1vdmVkID0gZmFsc2U7XG4gICAgICB0aGlzLnBvaW50ZXJJc1RvdWNoID1cbiAgICAgICAgcG9pbnRlci53YXNUb3VjaCB8fFxuICAgICAgICAocG9pbnRlci5ldmVudCBhcyBQb2ludGVyRXZlbnQgfCB1bmRlZmluZWQpPy5wb2ludGVyVHlwZSA9PT0gJ3RvdWNoJztcblxuICAgICAgaWYgKHRoaXMucG9pbnRlcklzVG91Y2gpIHtcbiAgICAgICAgdGhpcy5wb2ludGVyVGFyZ2V0WSA9IFBoYXNlci5NYXRoLkNsYW1wKHBvaW50ZXIueSwgdGhpcy5taW5TbGVpZ2hZLCB0aGlzLm1heFNsZWlnaFkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gRGVza3RvcCBsZWZ0IG1vdXNlIGNsaWNrIGRyb3BzIGEgZ2lmdCBpbW1lZGlhdGVseVxuICAgICAgICB0aGlzLmRyb3BHaWZ0KCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCF0aGlzLnBvaW50ZXJEb3duIHx8IHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKFxuICAgICAgICB0aGlzLnBvaW50ZXJTdGFydFgsXG4gICAgICAgIHRoaXMucG9pbnRlclN0YXJ0WSxcbiAgICAgICAgcG9pbnRlci54LFxuICAgICAgICBwb2ludGVyLnksXG4gICAgICApO1xuICAgICAgaWYgKGRpc3QgPiAxMCkge1xuICAgICAgICB0aGlzLnBvaW50ZXJNb3ZlZCA9IHRydWU7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5wb2ludGVySXNUb3VjaCkge1xuICAgICAgICB0aGlzLnBvaW50ZXJUYXJnZXRZID0gUGhhc2VyLk1hdGguQ2xhbXAocG9pbnRlci55LCB0aGlzLm1pblNsZWlnaFksIHRoaXMubWF4U2xlaWdoWSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVydXAnLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5wb2ludGVyRG93biAmJiB0aGlzLnBvaW50ZXJJc1RvdWNoICYmICF0aGlzLnBvaW50ZXJNb3ZlZCAmJiB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIC8vIFF1aWNrIHRhcCBvbiBza3kgYWxzbyBkcm9wcyBhIGdpZnRcbiAgICAgICAgdGhpcy5kcm9wR2lmdCgpO1xuICAgICAgfVxuICAgICAgdGhpcy5wb2ludGVyRG93biA9IGZhbHNlO1xuICAgICAgdGhpcy5wb2ludGVyVGFyZ2V0WSA9IG51bGw7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVJlc2l6ZShnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSBNYXRoLm1heCgzMjAsIGdhbWVTaXplLndpZHRoKTtcbiAgICBjb25zdCBoID0gTWF0aC5tYXgoMzIwLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIHRoaXMudmlld1cgPSB3O1xuICAgIHRoaXMudmlld0ggPSBoO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldFZpZXdwb3J0KDAsIDAsIHcsIGgpO1xuXG4gICAgLy8gUmVzcG9uc2l2ZSBzY2FsZSBmYWN0b3IgdGhhdCB3b3JrcyBhY3Jvc3MgMTI4MHg3MjAsIDgyMHg2MDAsIDg0NHgzOTAsIGFuZCAzOTB4ODQ0XG4gICAgdGhpcy5zID0gUGhhc2VyLk1hdGguQ2xhbXAoTWF0aC5taW4odyAvIDk4MCwgaCAvIDY0MCksIDAuNSwgMS4xMik7XG4gICAgdGhpcy5ncm91bmRZID0gaCAtIE1hdGgucm91bmQoMTAgKiB0aGlzLnMpO1xuICAgIHRoaXMuc2xlaWdoWCA9IFBoYXNlci5NYXRoLkNsYW1wKHcgKiAwLjIxLCA3MCAqIHRoaXMucywgMjUwKTtcbiAgICB0aGlzLm1pblNsZWlnaFkgPSBNYXRoLm1heCg4MiwgTWF0aC5yb3VuZChoICogMC4xNDUpKTtcbiAgICB0aGlzLm1heFNsZWlnaFkgPSBNYXRoLm1heCh0aGlzLm1pblNsZWlnaFkgKyA5MCwgdGhpcy5ncm91bmRZIC0gTWF0aC5yb3VuZCgxNjggKiB0aGlzLnMpKTtcbiAgICB0aGlzLnNsZWlnaFkgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnNsZWlnaFksIHRoaXMubWluU2xlaWdoWSwgdGhpcy5tYXhTbGVpZ2hZKTtcblxuICAgIC8vIFJlc2l6ZSBiYWNrZ3JvdW5kIFRpbGVTcHJpdGVzIHByZXNlcnZpbmcgYXNwZWN0IHJhdGlvIGNsZWFubHlcbiAgICBjb25zdCBza3lTY2FsZSA9IE1hdGgubWF4KGggLyAxMDI0LCB3IC8gMjA0OCk7XG4gICAgdGhpcy5za3lUaWxlLnNldFBvc2l0aW9uKDAsIDApLnNldFNpemUodywgaCkuc2V0VGlsZVNjYWxlKHNreVNjYWxlLCBza3lTY2FsZSk7XG5cbiAgICBjb25zdCBmYXJIID0gTWF0aC5yb3VuZChoICogMC42Mik7XG4gICAgY29uc3QgZmFyU2NhbGUgPSBmYXJIIC8gMTAyNDtcbiAgICB0aGlzLmhpbGxzRmFyVGlsZVxuICAgICAgLnNldFBvc2l0aW9uKDAsIHRoaXMuZ3JvdW5kWSArIE1hdGgucm91bmQoMTggKiB0aGlzLnMpKVxuICAgICAgLnNldFNpemUodywgZmFySClcbiAgICAgIC5zZXRUaWxlU2NhbGUoZmFyU2NhbGUsIGZhclNjYWxlKTtcblxuICAgIGNvbnN0IG5lYXJIID0gTWF0aC5yb3VuZChoICogMC40NCk7XG4gICAgY29uc3QgbmVhclNjYWxlID0gbmVhckggLyAxMDI0O1xuICAgIHRoaXMuaGlsbHNOZWFyVGlsZVxuICAgICAgLnNldFBvc2l0aW9uKDAsIHRoaXMuZ3JvdW5kWSArIE1hdGgucm91bmQoMTQgKiB0aGlzLnMpKVxuICAgICAgLnNldFNpemUodywgbmVhckgpXG4gICAgICAuc2V0VGlsZVNjYWxlKG5lYXJTY2FsZSwgbmVhclNjYWxlKTtcblxuICAgIHRoaXMuc25vd0dyb3VuZC5zZXRQb3NpdGlvbigwLCBoKS5zZXRTaXplKHcsIE1hdGgucm91bmQoMjIgKiB0aGlzLnMpKTtcblxuICAgIC8vIFJlcG9zaXRpb24gbW9vbiAmIHN0YXJzXG4gICAgdGhpcy5tb29uXG4gICAgICAuc2V0UG9zaXRpb24odyAtIE1hdGgubWF4KDg4LCB3ICogMC4xNCksIE1hdGgubWF4KDc2LCBoICogMC4xNykpXG4gICAgICAuc2V0U2NhbGUoMC43NSAqIHRoaXMucyArIDAuMik7XG5cbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhcnMpIHtcbiAgICAgIHN0LnNwcml0ZS5zZXRQb3NpdGlvbihzdC5yeCAqIHcsIHN0LnJ5ICogaCk7XG4gICAgfVxuXG4gICAgLy8gUmVzaXplIHNsZWlnaCAmIGhlbHBlciBlbHZlc1xuICAgIGNvbnN0IHNsZWlnaFNjYWxlID0gMC4yOSAqIHRoaXMucztcbiAgICB0aGlzLmN1cnJlbnRTbGVpZ2hYID0gdGhpcy5zbGVpZ2hYICsgdGhpcy5zbGVpZ2hEYXNoT2Zmc2V0WCArIHRoaXMuc2xlaWdoV2luZE9mZnNldFg7XG4gICAgdGhpcy5zbGVpZ2guc2V0UG9zaXRpb24odGhpcy5jdXJyZW50U2xlaWdoWCwgdGhpcy5zbGVpZ2hZKS5zZXRTY2FsZShzbGVpZ2hTY2FsZSk7XG4gICAgdGhpcy5zbGVpZ2hMYW50ZXJuR2xvdy5zZXRTY2FsZSgwLjg1ICogdGhpcy5zKTtcblxuICAgIGZvciAoY29uc3QgZWxmIG9mIHRoaXMuaGVscGVyRWx2ZXMpIHtcbiAgICAgIGVsZi5zcHJpdGUuc2V0U2NhbGUoMC4xNzUgKiB0aGlzLnMpO1xuICAgICAgZWxmLmdsb3cuc2V0U2NhbGUoMC40MiAqIHRoaXMucyk7XG4gICAgICBpZiAoZWxmLnN0YXRlID09PSAnZm9ybWF0aW9uJykge1xuICAgICAgICBlbGYueCA9IHRoaXMuY3VycmVudFNsZWlnaFggKyBlbGYub2Zmc2V0WCAqIHRoaXMucztcbiAgICAgICAgZWxmLnkgPSB0aGlzLnNsZWlnaFkgKyBlbGYub2Zmc2V0WSAqIHRoaXMucztcbiAgICAgICAgZWxmLnNwcml0ZS5zZXRQb3NpdGlvbihlbGYueCwgZWxmLnkpO1xuICAgICAgICBlbGYuZ2xvdy5zZXRQb3NpdGlvbihlbGYueCwgZWxmLnkpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFJlc2NhbGUgZXhpc3RpbmcgY290dGFnZXMgdG8gZ3JvdW5kXG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY290dGFnZXMpIHtcbiAgICAgIGMuYmFzZVNjYWxlID0gMC4zNCAqIHRoaXMucztcbiAgICAgIGMuc3ByaXRlLnNldFNjYWxlKGMuYmFzZVNjYWxlKS5zZXRZKHRoaXMuZ3JvdW5kWSk7XG4gICAgICB0aGlzLnN5bmNDb3R0YWdlQWNjZXNzb3JpZXMoYyk7XG4gICAgfVxuXG4gICAgdGhpcy5sYXlvdXRIdWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0SHVkKCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnZpZXdXO1xuICAgIGNvbnN0IGNvbXBhY3QgPSB3IDwgNTYwO1xuICAgIGNvbnN0IHRvcFkgPSBjb21wYWN0ID8gMzQgOiAzODtcbiAgICBjb25zdCBwbGF0ZUggPSBjb21wYWN0ID8gNDIgOiA1MDtcblxuICAgIC8vIExlZnQgcGxhdGU6IEhlYXJ0cyAoY2xlYXIgb2YgdG9wLWxlZnQgc2FmZSBtYXJnaW4pXG4gICAgY29uc3QgbGVmdFggPSBjb21wYWN0ID8gMTQgOiAxODtcbiAgICBjb25zdCBsZWZ0VyA9IGNvbXBhY3QgPyAxMTQgOiAxMzg7XG4gICAgdGhpcy5odWRQbGF0ZUxlZnQuY2xlYXIoKTtcbiAgICB0aGlzLmh1ZFBsYXRlTGVmdC5maWxsU3R5bGUoMHgwYjE2MzAsIDAuOCk7XG4gICAgdGhpcy5odWRQbGF0ZUxlZnQubGluZVN0eWxlKDIsIDB4ZmZkNDY2LCAwLjU1KTtcbiAgICB0aGlzLmh1ZFBsYXRlTGVmdC5maWxsUm91bmRlZFJlY3QobGVmdFgsIHRvcFkgLSBwbGF0ZUggLyAyLCBsZWZ0VywgcGxhdGVILCAxNCk7XG4gICAgdGhpcy5odWRQbGF0ZUxlZnQuc3Ryb2tlUm91bmRlZFJlY3QobGVmdFgsIHRvcFkgLSBwbGF0ZUggLyAyLCBsZWZ0VywgcGxhdGVILCAxNCk7XG5cbiAgICBjb25zdCBoZWFydFNwYWNpbmcgPSBjb21wYWN0ID8gMzIgOiAzODtcbiAgICBjb25zdCBoZWFydFN0YXJ0WCA9IGxlZnRYICsgbGVmdFcgLyAyIC0gaGVhcnRTcGFjaW5nO1xuICAgIGNvbnN0IGhlYXJ0U2NhbGUgPSBjb21wYWN0ID8gMC43MiA6IDAuODY7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICAgIHRoaXMuaGVhcnRJY29uc1tpXS5zZXRQb3NpdGlvbihoZWFydFN0YXJ0WCArIGkgKiBoZWFydFNwYWNpbmcsIHRvcFkpLnNldFNjYWxlKGhlYXJ0U2NhbGUpO1xuICAgIH1cblxuICAgIC8vIFR1cmJvIEJvb3N0IG1ldGVyIHNpdHMgY2xlYW5seSBkaXJlY3RseSBiZW5lYXRoIHRoZSBsZWZ0IEhlYXJ0cyBwbGF0ZVxuICAgIHRoaXMudHVyYm9CYXJYID0gbGVmdFg7XG4gICAgdGhpcy50dXJib0JhclcgPSBsZWZ0VztcbiAgICB0aGlzLnR1cmJvQmFyWSA9IHRvcFkgKyBwbGF0ZUggLyAyICsgKGNvbXBhY3QgPyAxNiA6IDE5KTtcbiAgICB0aGlzLnR1cmJvQmFyVGV4dFxuICAgICAgLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMTEuNXB4JyA6ICcxM3B4JylcbiAgICAgIC5zZXRQb3NpdGlvbihsZWZ0WCArIGxlZnRXIC8gMiwgdGhpcy50dXJib0JhclkpO1xuXG4gICAgLy8gQ2VudGVyIHBsYXRlOiBTY29yZSArIEJlc3QgKGxlYXZpbmcgNzJweCBvbiByaWdodCBmb3IgTXV0ZSBidXR0b24pXG4gICAgY29uc3QgcmlnaHRSZXNlcnZlID0gNzI7XG4gICAgY29uc3QgYXZhaWxDZW50ZXJYID0gKGxlZnRYICsgbGVmdFcgKyAodyAtIHJpZ2h0UmVzZXJ2ZSkpICogMC41O1xuICAgIGNvbnN0IGNlbnRlclcgPSBjb21wYWN0ID8gTWF0aC5taW4oMTgyLCB3IC0gbGVmdFcgLSByaWdodFJlc2VydmUgLSAyNikgOiAyMjg7XG4gICAgY29uc3QgY2VudGVyWCA9IFBoYXNlci5NYXRoLkNsYW1wKFxuICAgICAgYXZhaWxDZW50ZXJYLFxuICAgICAgbGVmdFggKyBsZWZ0VyArIGNlbnRlclcgLyAyICsgOCxcbiAgICAgIHcgLSByaWdodFJlc2VydmUgLSBjZW50ZXJXIC8gMiAtIDYsXG4gICAgKTtcblxuICAgIHRoaXMuaHVkUGxhdGVDZW50ZXIuY2xlYXIoKTtcbiAgICB0aGlzLmh1ZFBsYXRlQ2VudGVyLmZpbGxTdHlsZSgweDBiMTYzMCwgMC44KTtcbiAgICB0aGlzLmh1ZFBsYXRlQ2VudGVyLmxpbmVTdHlsZSgyLCAweGZmZDQ2NiwgMC41NSk7XG4gICAgdGhpcy5odWRQbGF0ZUNlbnRlci5maWxsUm91bmRlZFJlY3QoY2VudGVyWCAtIGNlbnRlclcgLyAyLCB0b3BZIC0gcGxhdGVIIC8gMiwgY2VudGVyVywgcGxhdGVILCAxNCk7XG4gICAgdGhpcy5odWRQbGF0ZUNlbnRlci5zdHJva2VSb3VuZGVkUmVjdChjZW50ZXJYIC0gY2VudGVyVyAvIDIsIHRvcFkgLSBwbGF0ZUggLyAyLCBjZW50ZXJXLCBwbGF0ZUgsIDE0KTtcblxuICAgIHRoaXMuc2NvcmVMYWJlbFxuICAgICAgLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMjJweCcgOiAnMjdweCcpXG4gICAgICAuc2V0UG9zaXRpb24oY2VudGVyWCwgdG9wWSAtIChjb21wYWN0ID8gNiA6IDcpKTtcbiAgICB0aGlzLmJlc3RMYWJlbFxuICAgICAgLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMTFweCcgOiAnMTIuNXB4JylcbiAgICAgIC5zZXRQb3NpdGlvbihjZW50ZXJYLCB0b3BZICsgKGNvbXBhY3QgPyAxMiA6IDE0KSk7XG5cbiAgICAvLyBDb21ibyBiYWRnZSBzaXRzIGRpcmVjdGx5IGJlbG93IHRoZSBjZW50ZXIgcGxhdGVcbiAgICB0aGlzLmNvbWJvQmFkZ2VcbiAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzE3cHgnIDogJzIxcHgnKVxuICAgICAgLnNldFBvc2l0aW9uKGNlbnRlclgsIHRvcFkgKyBwbGF0ZUggLyAyICsgMTYpO1xuXG4gICAgLy8gUG93ZXItdXAgaW5kaWNhdG9yIGJhciBzaXRzIGJlbG93IGNvbWJvIGJhZGdlXG4gICAgdGhpcy5wb3dlcnVwQmFyVGV4dC5zZXRQb3NpdGlvbihjZW50ZXJYLCB0b3BZICsgcGxhdGVIIC8gMiArIDQ0KTtcblxuICAgIC8vIE1pbGVzdG9uZSBiYW5uZXIgcG9zaXRpb25lZCBpbiB1cHBlci1taWQgc2t5IGNsZWFyIG9mIHRvcCBIVURcbiAgICBpZiAodGhpcy5taWxlc3RvbmVCYW5uZXJDb250YWluZXIpIHtcbiAgICAgIGNvbnN0IGJhbm5lclkgPSBNYXRoLm1heCgxMjgsIE1hdGgucm91bmQodGhpcy52aWV3SCAqIDAuMjQpKTtcbiAgICAgIHRoaXMubWlsZXN0b25lQmFubmVyQ29udGFpbmVyLnNldFBvc2l0aW9uKHcgKiAwLjUsIGJhbm5lclkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaEh1ZCgpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgICAgdGhpcy5oZWFydEljb25zW2ldLnNldFRleHR1cmUoaSA8IHRoaXMubGl2ZXMgPyAndGV4X2hlYXJ0X2Z1bGwnIDogJ3RleF9oZWFydF9lbXB0eScpO1xuICAgIH1cbiAgICB0aGlzLnNjb3JlTGFiZWwuc2V0VGV4dCh0aGlzLnNjb3JlLnRvTG9jYWxlU3RyaW5nKCkpO1xuICAgIHRoaXMuYmVzdExhYmVsLnNldFRleHQoYEJFU1QgJHtNYXRoLm1heCh0aGlzLmhpZ2hTY29yZSwgdGhpcy5zY29yZSkudG9Mb2NhbGVTdHJpbmcoKX1gKTtcblxuICAgIGlmICh0aGlzLmNvbWJvID49IDIpIHtcbiAgICAgIHRoaXMuY29tYm9CYWRnZS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdGhpcy5jb21ib0JhZGdlLnNldFRleHQoYENPTUJPIHgke3RoaXMuY29tYm99IWApO1xuICAgICAgdGhpcy5jb21ib0JhZGdlLnNldENvbG9yKHRoaXMuY29tYm8gPj0gNSA/ICcjZmY5ZjQzJyA6ICcjZmZkNDY2Jyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY29tYm9CYWRnZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG5cbiAgICAvLyBSZWluZGVlciBUdXJibyBCb29zdCBiYXIgKHRvcC1sZWZ0LCB1bmRlciBoZWFydHMpXG4gICAgdGhpcy50dXJib0JhckJnLmNsZWFyKCk7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIGNvbnN0IGJ4ID0gdGhpcy50dXJib0Jhclg7XG4gICAgICBjb25zdCBieSA9IHRoaXMudHVyYm9CYXJZO1xuICAgICAgY29uc3QgYncgPSB0aGlzLnR1cmJvQmFyVztcbiAgICAgIGNvbnN0IGJoID0gMjI7XG4gICAgICBjb25zdCB0dXJib0FjdGl2ZSA9IHRoaXMudHVyYm9SZW1haW5pbmcgPiAwO1xuICAgICAgY29uc3QgcmF0aW8gPSB0dXJib0FjdGl2ZVxuICAgICAgICA/IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMudHVyYm9SZW1haW5pbmcgLyB0aGlzLlRVUkJPX0RVUkFUSU9OLCAwLCAxKVxuICAgICAgICA6IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMudHVyYm9DaGFyZ2UgLyAxMDAsIDAsIDEpO1xuICAgICAgY29uc3QgaXNSZWFkeSA9ICF0dXJib0FjdGl2ZSAmJiB0aGlzLnR1cmJvQ2hhcmdlID49IDEwMDtcblxuICAgICAgY29uc3QgZmlsbENvbCA9IHR1cmJvQWN0aXZlID8gMHhmZjdiMjkgOiBpc1JlYWR5ID8gMHhmZmM4M2QgOiAweGQ5OGEyYjtcbiAgICAgIGNvbnN0IGJvcmRlckNvbCA9IHR1cmJvQWN0aXZlID8gMHg5YmY2ZmYgOiBpc1JlYWR5ID8gMHhmZmU4ODUgOiAweGZmZDQ2NjtcbiAgICAgIGNvbnN0IGJvcmRlckFscGhhID0gdHVyYm9BY3RpdmUgfHwgaXNSZWFkeSA/IDAuOTUgOiAwLjQ4O1xuXG4gICAgICB0aGlzLnR1cmJvQmFyQmcuZmlsbFN0eWxlKDB4MGIxNjMwLCAwLjg1KTtcbiAgICAgIHRoaXMudHVyYm9CYXJCZy5maWxsUm91bmRlZFJlY3QoYngsIGJ5IC0gYmggLyAyLCBidywgYmgsIDEwKTtcbiAgICAgIGlmIChyYXRpbyA+IDAuMDIpIHtcbiAgICAgICAgY29uc3QgcHVsc2VBbHBoYSA9IGlzUmVhZHkgPyAwLjggKyBNYXRoLnNpbih0aGlzLnNpbUNsb2NrICogOCkgKiAwLjE4IDogMC44ODtcbiAgICAgICAgdGhpcy50dXJib0JhckJnLmZpbGxTdHlsZShmaWxsQ29sLCBwdWxzZUFscGhhKTtcbiAgICAgICAgdGhpcy50dXJib0JhckJnLmZpbGxSb3VuZGVkUmVjdChcbiAgICAgICAgICBieCArIDIsXG4gICAgICAgICAgYnkgLSBiaCAvIDIgKyAyLFxuICAgICAgICAgIE1hdGgubWF4KDgsIChidyAtIDQpICogcmF0aW8pLFxuICAgICAgICAgIGJoIC0gNCxcbiAgICAgICAgICA4LFxuICAgICAgICApO1xuICAgICAgfVxuICAgICAgdGhpcy50dXJib0JhckJnLmxpbmVTdHlsZSgxLjYsIGJvcmRlckNvbCwgYm9yZGVyQWxwaGEpO1xuICAgICAgdGhpcy50dXJib0JhckJnLnN0cm9rZVJvdW5kZWRSZWN0KGJ4LCBieSAtIGJoIC8gMiwgYncsIGJoLCAxMCk7XG5cbiAgICAgIHRoaXMudHVyYm9CYXJUZXh0LnNldFZpc2libGUodHJ1ZSk7XG4gICAgICBpZiAodHVyYm9BY3RpdmUpIHtcbiAgICAgICAgdGhpcy50dXJib0JhclRleHQuc2V0VGV4dChgVFVSQk8gJHt0aGlzLnR1cmJvUmVtYWluaW5nLnRvRml4ZWQoMSl9c2ApLnNldENvbG9yKCcjZmZmZmZmJyk7XG4gICAgICB9IGVsc2UgaWYgKGlzUmVhZHkpIHtcbiAgICAgICAgdGhpcy50dXJib0JhclRleHQuc2V0VGV4dCgnVFVSQk8gUkVBRFkhJykuc2V0Q29sb3IoJyNmZmY4ZDYnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMudHVyYm9CYXJUZXh0LnNldFRleHQoYFRVUkJPICR7TWF0aC5mbG9vcih0aGlzLnR1cmJvQ2hhcmdlKX0lYCkuc2V0Q29sb3IoJyNkN2U4ZmYnKTtcbiAgICAgIH1cblxuICAgICAgZ2FtZUV2ZW50cy5lbWl0KCd0dXJibzpodWQnLCB7XG4gICAgICAgIGNoYXJnZTogdGhpcy50dXJib0NoYXJnZSxcbiAgICAgICAgYWN0aXZlOiB0dXJib0FjdGl2ZSxcbiAgICAgICAgcmVtYWluaW5nOiB0aGlzLnR1cmJvUmVtYWluaW5nLFxuICAgICAgICBtYXhEdXJhdGlvbjogdGhpcy5UVVJCT19EVVJBVElPTixcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnR1cmJvQmFyVGV4dC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG5cbiAgICAvLyBQb3dlci11cCBiYXJcbiAgICB0aGlzLnBvd2VydXBCYXJCZy5jbGVhcigpO1xuICAgIGNvbnN0IGFjdGl2ZVNoaWVsZCA9IHRoaXMuc2hpZWxkUmVtYWluaW5nID4gMDtcbiAgICBjb25zdCBhY3RpdmVNdWx0aSA9IHRoaXMubXVsdGlSZW1haW5pbmcgPiAwO1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIChhY3RpdmVTaGllbGQgfHwgYWN0aXZlTXVsdGkpKSB7XG4gICAgICBjb25zdCBjeCA9IHRoaXMucG93ZXJ1cEJhclRleHQueDtcbiAgICAgIGNvbnN0IGN5ID0gdGhpcy5wb3dlcnVwQmFyVGV4dC55O1xuICAgICAgY29uc3QgYmFyVyA9IDE2NjtcbiAgICAgIGNvbnN0IGJhckggPSAyMjtcbiAgICAgIGNvbnN0IHJhdGlvID0gYWN0aXZlU2hpZWxkXG4gICAgICAgID8gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5zaGllbGRSZW1haW5pbmcgLyA3LjUsIDAsIDEpXG4gICAgICAgIDogUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5tdWx0aVJlbWFpbmluZyAvIDguNSwgMCwgMSk7XG4gICAgICBjb25zdCBmaWxsQ29sID0gYWN0aXZlU2hpZWxkID8gMHg0NWM0ZmYgOiAweGZmYjgzMDtcbiAgICAgIGNvbnN0IGxhYmVsID0gYWN0aXZlU2hpZWxkXG4gICAgICAgID8gYFNUQVIgU0hJRUxEICR7dGhpcy5zaGllbGRSZW1haW5pbmcudG9GaXhlZCgxKX1zYFxuICAgICAgICA6IGBNVUxUSS1HSUZUICR7dGhpcy5tdWx0aVJlbWFpbmluZy50b0ZpeGVkKDEpfXNgO1xuXG4gICAgICB0aGlzLnBvd2VydXBCYXJCZy5maWxsU3R5bGUoMHgwYjE2MzAsIDAuODUpO1xuICAgICAgdGhpcy5wb3dlcnVwQmFyQmcuZmlsbFJvdW5kZWRSZWN0KGN4IC0gYmFyVyAvIDIsIGN5IC0gYmFySCAvIDIsIGJhclcsIGJhckgsIDEwKTtcbiAgICAgIHRoaXMucG93ZXJ1cEJhckJnLmZpbGxTdHlsZShmaWxsQ29sLCAwLjg1KTtcbiAgICAgIHRoaXMucG93ZXJ1cEJhckJnLmZpbGxSb3VuZGVkUmVjdChcbiAgICAgICAgY3ggLSBiYXJXIC8gMiArIDIsXG4gICAgICAgIGN5IC0gYmFySCAvIDIgKyAyLFxuICAgICAgICBNYXRoLm1heCg4LCAoYmFyVyAtIDQpICogcmF0aW8pLFxuICAgICAgICBiYXJIIC0gNCxcbiAgICAgICAgOCxcbiAgICAgICk7XG4gICAgICB0aGlzLnBvd2VydXBCYXJCZy5saW5lU3R5bGUoMS41LCAweGZmZmZmZiwgMC41KTtcbiAgICAgIHRoaXMucG93ZXJ1cEJhckJnLnN0cm9rZVJvdW5kZWRSZWN0KGN4IC0gYmFyVyAvIDIsIGN5IC0gYmFySCAvIDIsIGJhclcsIGJhckgsIDEwKTtcblxuICAgICAgdGhpcy5wb3dlcnVwQmFyVGV4dC5zZXRWaXNpYmxlKHRydWUpLnNldFRleHQobGFiZWwpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnBvd2VydXBCYXJUZXh0LnNldFZpc2libGUoZmFsc2UpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2V0U2NyZWVuKG5leHQ6IEdhbWVTY3JlZW4pOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9IG5leHQ7XG4gICAgdGhpcy5odWRDb250YWluZXIuc2V0VmlzaWJsZShuZXh0ID09PSAncGxheWluZycpO1xuICAgIGlmIChuZXh0ICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuaGlkZU1pbGVzdG9uZUJhbm5lckltbWVkaWF0ZSgpO1xuICAgIH1cbiAgICB0aGlzLnJlZnJlc2hIdWQoKTtcbiAgICBnYW1lRXZlbnRzLmVtaXQoJ3NjcmVlbjpjaGFuZ2UnLCBuZXh0KTtcbiAgfVxuXG4gIHByaXZhdGUgaGlkZU1pbGVzdG9uZUJhbm5lckltbWVkaWF0ZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5taWxlc3RvbmVUd2Vlbikge1xuICAgICAgdGhpcy5taWxlc3RvbmVUd2Vlbi5zdG9wKCk7XG4gICAgICB0aGlzLm1pbGVzdG9uZVR3ZWVuID0gbnVsbDtcbiAgICB9XG4gICAgaWYgKHRoaXMubWlsZXN0b25lSGlkZVRpbWVyKSB7XG4gICAgICB0aGlzLm1pbGVzdG9uZUhpZGVUaW1lci5yZW1vdmUoZmFsc2UpO1xuICAgICAgdGhpcy5taWxlc3RvbmVIaWRlVGltZXIgPSBudWxsO1xuICAgIH1cbiAgICBpZiAodGhpcy5taWxlc3RvbmVCYW5uZXJDb250YWluZXIpIHtcbiAgICAgIHRoaXMubWlsZXN0b25lQmFubmVyQ29udGFpbmVyLnNldFZpc2libGUoZmFsc2UpLnNldEFscGhhKDApO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld1J1bigpOiB2b2lkIHtcbiAgICBmZXN0aXZlQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBmZXN0aXZlQXVkaW8ucGxheVVpQ2xpY2soKTtcblxuICAgIC8vIENsZWFyIGR5bmFtaWMgZW50aXRpZXNcbiAgICBmb3IgKGNvbnN0IGcgb2YgdGhpcy5naWZ0cykgZy5zcHJpdGUuZGVzdHJveSgpO1xuICAgIHRoaXMuZ2lmdHMgPSBbXTtcbiAgICBmb3IgKGNvbnN0IGggb2YgdGhpcy5oYXphcmRzKSB7XG4gICAgICBoLnNwcml0ZT8uZGVzdHJveSgpO1xuICAgICAgaC52Zng/LmRlc3Ryb3koKTtcbiAgICB9XG4gICAgdGhpcy5oYXphcmRzID0gW107XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucG93ZXJ1cHMpIHtcbiAgICAgIHAuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgIHAuZ2xvdy5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMucG93ZXJ1cHMgPSBbXTtcbiAgICBmb3IgKGNvbnN0IHB0IG9mIHRoaXMucGFydGljbGVzKSBwdC5zcHJpdGUuZGVzdHJveSgpO1xuICAgIHRoaXMucGFydGljbGVzID0gW107XG4gICAgZm9yIChjb25zdCBhaSBvZiB0aGlzLnR1cmJvQWZ0ZXJpbWFnZXMpIGFpLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgdGhpcy50dXJib0FmdGVyaW1hZ2VzID0gW107XG4gICAgdGhpcy5zcGVlZExpbmVzID0gW107XG4gICAgdGhpcy5zaG9ja3dhdmVzID0gW107XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY290dGFnZXMpIHtcbiAgICAgIGMuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgIGMuZ2xvdz8uZGVzdHJveSgpO1xuICAgICAgYy5jaGV2cm9uPy5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMuY290dGFnZXMgPSBbXTtcblxuICAgIC8vIFJlc2V0IHJ1biBzdGF0ZVxuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuY29tYm8gPSAxO1xuICAgIHRoaXMubWF4Q29tYm8gPSAxO1xuICAgIHRoaXMubGl2ZXMgPSAzO1xuICAgIHRoaXMuZ2lmdHNEZWxpdmVyZWQgPSAwO1xuICAgIHRoaXMuZGlzdGFuY2UgPSAwO1xuICAgIHRoaXMuZWxhcHNlZFJ1biA9IDA7XG4gICAgdGhpcy5iYXNlU2Nyb2xsU3BlZWQgPSAyMzU7XG4gICAgdGhpcy5zY3JvbGxTcGVlZCA9IHRoaXMuYmFzZVNjcm9sbFNwZWVkO1xuXG4gICAgdGhpcy5zbGVpZ2hZID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMubWluU2xlaWdoWSwgdGhpcy5tYXhTbGVpZ2hZLCAwLjM4KTtcbiAgICB0aGlzLnNsZWlnaFZ5ID0gMDtcbiAgICB0aGlzLnNsZWlnaERhc2hPZmZzZXRYID0gMDtcbiAgICB0aGlzLnNsZWlnaFdpbmRPZmZzZXRYID0gMDtcbiAgICB0aGlzLmN1cnJlbnRTbGVpZ2hYID0gdGhpcy5zbGVpZ2hYO1xuICAgIHRoaXMuaW52dWxuVGltZXIgPSAwO1xuICAgIHRoaXMuaGl0Rmxhc2hUaW1lciA9IDA7XG4gICAgdGhpcy5kcm9wQ29vbGRvd24gPSAwO1xuICAgIHRoaXMuc2hpZWxkUmVtYWluaW5nID0gMDtcbiAgICB0aGlzLm11bHRpUmVtYWluaW5nID0gMDtcbiAgICB0aGlzLnR1cmJvQ2hhcmdlID0gMTAwO1xuICAgIHRoaXMudHVyYm9SZW1haW5pbmcgPSAwO1xuICAgIHRoaXMudHVyYm9HcmFjZVRpbWVyID0gMDtcbiAgICB0aGlzLmhhemFyZHNTbWFzaGVkID0gMDtcbiAgICB0aGlzLm1pbGVzdG9uZXNSZWFjaGVkID0gMDtcbiAgICB0aGlzLmVsZkFzc2lzdHMgPSAwO1xuICAgIHRoaXMuYWN0aXZlV2luZCA9IG51bGw7XG4gICAgdGhpcy53aW5kQXVkaW9Db29sZG93biA9IDA7XG4gICAgdGhpcy5hZnRlcmltYWdlVGltZXIgPSAwO1xuICAgIHRoaXMuaGF6YXJkU3Bhd25UaW1lciA9IDEuOTtcbiAgICB0aGlzLmhhemFyZFNwYXduQ291bnQgPSAwO1xuICAgIHRoaXMucG93ZXJ1cFNwYXduVGltZXIgPSA5LjA7XG5cbiAgICB0aGlzLnNsZWlnaC5zZXRQb3NpdGlvbih0aGlzLmN1cnJlbnRTbGVpZ2hYLCB0aGlzLnNsZWlnaFkpLnNldFJvdGF0aW9uKDApLnNldEFscGhhKDEpO1xuICAgIHRoaXMuc2xlaWdoLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgIHRoaXMuc2hpZWxkQnViYmxlLmNsZWFyKCk7XG4gICAgdGhpcy50dXJib0F1cmEuY2xlYXIoKTtcbiAgICB0aGlzLnNwZWVkTGluZXNHZnguY2xlYXIoKTtcbiAgICB0aGlzLmZ4R2Z4LmNsZWFyKCk7XG4gICAgdGhpcy5oaWRlTWlsZXN0b25lQmFubmVySW1tZWRpYXRlKCk7XG5cbiAgICAvLyBSZXNldCBoZWxwZXIgZWx2ZXMgdG8gZm9ybWF0aW9uIGJlaGluZCB0aGUgc2xlaWdoXG4gICAgY29uc3QgaW5pdGlhbENvb2xkb3ducyA9IFsxLjgsIDQuMl07XG4gICAgdGhpcy5oZWxwZXJFbHZlcy5mb3JFYWNoKChlbGYsIGlkeCkgPT4ge1xuICAgICAgZWxmLnN0YXRlID0gJ2Zvcm1hdGlvbic7XG4gICAgICBlbGYuY29vbGRvd24gPSBpbml0aWFsQ29vbGRvd25zW2lkeCAlIGluaXRpYWxDb29sZG93bnMubGVuZ3RoXTtcbiAgICAgIGVsZi50YXJnZXRHaWZ0ID0gbnVsbDtcbiAgICAgIGVsZi50YXJnZXRQb3dlclVwID0gbnVsbDtcbiAgICAgIGVsZi50YXJnZXRDb3R0YWdlID0gbnVsbDtcbiAgICAgIGVsZi52eCA9IDA7XG4gICAgICBlbGYudnkgPSAwO1xuICAgICAgZWxmLnggPSB0aGlzLmN1cnJlbnRTbGVpZ2hYICsgZWxmLm9mZnNldFggKiB0aGlzLnM7XG4gICAgICBlbGYueSA9IHRoaXMuc2xlaWdoWSArIGVsZi5vZmZzZXRZICogdGhpcy5zO1xuICAgICAgZWxmLnNwcml0ZS5zZXRQb3NpdGlvbihlbGYueCwgZWxmLnkpLnNldFJvdGF0aW9uKDApLnNldEZsaXBYKGZhbHNlKS5zZXRTY2FsZSgwLjE3NSAqIHRoaXMucyk7XG4gICAgICBlbGYuZ2xvdy5zZXRQb3NpdGlvbihlbGYueCwgZWxmLnkpLnNldFNjYWxlKDAuNDIgKiB0aGlzLnMpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zZWVkSW5pdGlhbENvdHRhZ2VzKCk7XG4gICAgdGhpcy5zZXRTY3JlZW4oJ3BsYXlpbmcnKTtcbiAgfVxuXG4gIHByaXZhdGUgc2VlZEluaXRpYWxDb3R0YWdlcygpOiB2b2lkIHtcbiAgICB0aGlzLm5leHRDb3R0YWdlWCA9IE1hdGgucm91bmQoMTQwICogdGhpcy5zKTtcbiAgICB3aGlsZSAodGhpcy5uZXh0Q290dGFnZVggPCB0aGlzLnZpZXdXICsgMzIwICogdGhpcy5zKSB7XG4gICAgICB0aGlzLnNwYXduQ290dGFnZSh0aGlzLm5leHRDb3R0YWdlWCwgdGhpcy5uZXh0Q290dGFnZVggPiB0aGlzLnNsZWlnaFggKyAxMjAgKiB0aGlzLnMpO1xuICAgICAgdGhpcy5uZXh0Q290dGFnZVggKz0gTWF0aC5yb3VuZCgoMjcwICsgTWF0aC5yYW5kb20oKSAqIDE0MCkgKiB0aGlzLnMpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Db3R0YWdlKHg6IG51bWJlciwgYWxsb3dUYXJnZXQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCB2YXJpYW50OiAnYScgfCAnYicgPSBNYXRoLnJhbmRvbSgpIDwgMC41ID8gJ2EnIDogJ2InO1xuICAgIGNvbnN0IGJhc2VTY2FsZSA9IDAuMzQgKiB0aGlzLnM7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh4LCB0aGlzLmdyb3VuZFksIHZhcmlhbnQgPT09ICdhJyA/ICdjb3R0YWdlX2EnIDogJ2NvdHRhZ2VfYicpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgIC5zZXRTY2FsZShiYXNlU2NhbGUpXG4gICAgICAuc2V0RGVwdGgoMTApO1xuXG4gICAgY29uc3QgaGFzVGFyZ2V0ID0gYWxsb3dUYXJnZXQgJiYgTWF0aC5yYW5kb20oKSA8IDAuODI7XG4gICAgbGV0IGdsb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB8IG51bGwgPSBudWxsO1xuICAgIGxldCBjaGV2cm9uOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2UgfCBudWxsID0gbnVsbDtcblxuICAgIGlmIChoYXNUYXJnZXQpIHtcbiAgICAgIGdsb3cgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoeCwgdGhpcy5ncm91bmRZLCAndGV4X2dsb3cnKVxuICAgICAgICAuc2V0RGVwdGgoMTEpXG4gICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgICAuc2V0U2NhbGUoMC43NSAqIHRoaXMucylcbiAgICAgICAgLnNldEFscGhhKDAuOCk7XG5cbiAgICAgIGNoZXZyb24gPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoeCwgdGhpcy5ncm91bmRZLCAndGV4X2NoZXZyb24nKVxuICAgICAgICAuc2V0RGVwdGgoMTMpXG4gICAgICAgIC5zZXRTY2FsZSgwLjYyICogdGhpcy5zKTtcbiAgICB9XG5cbiAgICBjb25zdCBlbnRpdHk6IENvdHRhZ2VFbnRpdHkgPSB7XG4gICAgICBzcHJpdGUsXG4gICAgICB2YXJpYW50LFxuICAgICAgaGFzVGFyZ2V0LFxuICAgICAgZGVsaXZlcmVkOiBmYWxzZSxcbiAgICAgIGdsb3csXG4gICAgICBjaGV2cm9uLFxuICAgICAgc21va2VUaW1lcjogTWF0aC5yYW5kb20oKSAqIDAuNSxcbiAgICAgIGJhc2VTY2FsZSxcbiAgICB9O1xuICAgIHRoaXMuc3luY0NvdHRhZ2VBY2Nlc3NvcmllcyhlbnRpdHkpO1xuICAgIHRoaXMuY290dGFnZXMucHVzaChlbnRpdHkpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRDaGltbmV5TW91dGgoYzogQ290dGFnZUVudGl0eSk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgY29uc3Qgb2ZmID0gQ0hJTU5FWV9PRkZTRVRTW2MudmFyaWFudF07XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IGMuc3ByaXRlLnggKyBvZmYuZHggKiBjLmJhc2VTY2FsZSxcbiAgICAgIHk6IGMuc3ByaXRlLnkgKyBvZmYuZHkgKiBjLmJhc2VTY2FsZSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jQ290dGFnZUFjY2Vzc29yaWVzKGM6IENvdHRhZ2VFbnRpdHkpOiB2b2lkIHtcbiAgICBjb25zdCBtb3V0aCA9IHRoaXMuZ2V0Q2hpbW5leU1vdXRoKGMpO1xuICAgIGlmIChjLmdsb3cpIHtcbiAgICAgIGNvbnN0IHB1bHNlID0gMC43MiArIE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiA1LjIgKyBjLnNwcml0ZS54ICogMC4wMikgKiAwLjI7XG4gICAgICBjLmdsb3cuc2V0UG9zaXRpb24obW91dGgueCwgbW91dGgueSAtIDQgKiB0aGlzLnMpLnNldFNjYWxlKDAuOCAqIHRoaXMucyAqIHB1bHNlKTtcbiAgICB9XG4gICAgaWYgKGMuY2hldnJvbikge1xuICAgICAgY29uc3QgYm9iID0gTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIDYgKyBjLnNwcml0ZS54ICogMC4wMykgKiA2ICogdGhpcy5zO1xuICAgICAgYy5jaGV2cm9uLnNldFBvc2l0aW9uKG1vdXRoLngsIG1vdXRoLnkgLSAzOCAqIHRoaXMucyArIGJvYik7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGRyb3BHaWZ0KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuZHJvcENvb2xkb3duID4gMCkgcmV0dXJuO1xuICAgIHRoaXMuZHJvcENvb2xkb3duID0gMC4xNztcbiAgICBmZXN0aXZlQXVkaW8ucGxheURyb3AoKTtcblxuICAgIGNvbnN0IHNwYXduWCA9IHRoaXMuc2xlaWdoLnggLSAxMiAqIHRoaXMucztcbiAgICBjb25zdCBzcGF3blkgPSB0aGlzLnNsZWlnaC55ICsgMTQgKiB0aGlzLnM7XG4gICAgY29uc3QgZm9yd2FyZEJhc2UgPSB0aGlzLnNjcm9sbFNwZWVkICogMC4zNjtcblxuICAgIGNvbnN0IHNwcmVhZHMgPSB0aGlzLm11bHRpUmVtYWluaW5nID4gMCA/IFstOTUgKiB0aGlzLnMsIDAsIDk1ICogdGhpcy5zXSA6IFswXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHNwcmVhZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IGtleSA9ICh0aGlzLmdpZnRzRGVsaXZlcmVkICsgaSArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDIpKSAlIDIgPT09IDAgPyAnZ2lmdF9yZWQnIDogJ2dpZnRfZ3JlZW4nO1xuICAgICAgY29uc3Qgc3ByID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHNwYXduWCwgc3Bhd25ZLCBrZXkpXG4gICAgICAgIC5zZXREZXB0aCgxNilcbiAgICAgICAgLnNldFNjYWxlKDAuMTQ1ICogdGhpcy5zKTtcblxuICAgICAgdGhpcy5naWZ0cy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBzcHIsXG4gICAgICAgIHZ4OiBmb3J3YXJkQmFzZSArIHNwcmVhZHNbaV0sXG4gICAgICAgIHZ5OiA1MCAqIHRoaXMucyxcbiAgICAgICAgcm90U3BlZWQ6IChNYXRoLnJhbmRvbSgpIDwgMC41ID8gLTEgOiAxKSAqICgyLjIgKyBNYXRoLnJhbmRvbSgpICogMi4yKSxcbiAgICAgICAgYWN0aXZlOiB0cnVlLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIHNsZWlnaCBwb3Agb24gZHJvcFxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnNsZWlnaCxcbiAgICAgIHNjYWxlWDogMC4yOSAqIHRoaXMucyAqIDEuMDcsXG4gICAgICBzY2FsZVk6IDAuMjkgKiB0aGlzLnMgKiAwLjkzLFxuICAgICAgZHVyYXRpb246IDc1LFxuICAgICAgeW95bzogdHJ1ZSxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VPdXQnLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFjdGl2YXRlVHVyYm8oKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy50dXJib1JlbWFpbmluZyA+IDAgfHwgdGhpcy50dXJib0NoYXJnZSA8IDEwMCkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIGZlc3RpdmVBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMudHVyYm9DaGFyZ2UgPSAwO1xuICAgIHRoaXMudHVyYm9SZW1haW5pbmcgPSB0aGlzLlRVUkJPX0RVUkFUSU9OO1xuICAgIHRoaXMudHVyYm9HcmFjZVRpbWVyID0gMDtcbiAgICB0aGlzLnNsZWlnaFdpbmRPZmZzZXRYID0gMDtcbiAgICB0aGlzLmFmdGVyaW1hZ2VUaW1lciA9IDA7XG5cbiAgICBmZXN0aXZlQXVkaW8ucGxheVR1cmJvQm9vc3QoKTtcbiAgICBuYXZpZ2F0b3IudmlicmF0ZT8uKDI1KTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxMzAsIDAuMDA2KTtcblxuICAgIC8vIFJpY2ggZ29sZGVuIGJ1cnN0ICYgc2hvY2t3YXZlIG9uIGFjdGl2YXRpb25cbiAgICB0aGlzLnNwYXduQnVyc3QoXG4gICAgICB0aGlzLmN1cnJlbnRTbGVpZ2hYIC0gMTggKiB0aGlzLnMsXG4gICAgICB0aGlzLnNsZWlnaFksXG4gICAgICAyNixcbiAgICAgIFsweGZmZDQ2NiwgMHhmZmFlMzQsIDB4ZmZmOGQ2LCAweGZmZmZmZl0sXG4gICAgICAyMzUsXG4gICAgKTtcbiAgICB0aGlzLnNob2Nrd2F2ZXMucHVzaCh7XG4gICAgICB4OiB0aGlzLmN1cnJlbnRTbGVpZ2hYLFxuICAgICAgeTogdGhpcy5zbGVpZ2hZLFxuICAgICAgcmFkaXVzOiAxNiAqIHRoaXMucyxcbiAgICAgIG1heFJhZGl1czogMTA4ICogdGhpcy5zLFxuICAgICAgbGlmZTogMCxcbiAgICAgIG1heExpZmU6IDAuMzYsXG4gICAgICBjb2xvcjogMHhmZmQ0NjYsXG4gICAgfSk7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChcbiAgICAgIHRoaXMuY3VycmVudFNsZWlnaFggKyAyMCAqIHRoaXMucyxcbiAgICAgIHRoaXMuc2xlaWdoWSAtIDQ2ICogdGhpcy5zLFxuICAgICAgJ1JFSU5ERUVSIFRVUkJPIScsXG4gICAgICAnI2ZmZTI3YScsXG4gICAgICAyNCxcbiAgICApO1xuXG4gICAgLy8gU2VlZCBpbW1lZGlhdGUgZ29sZGVuICYgbW90aW9uLWJsdXIgc3BlZWQgbGluZXMgYWNyb3NzIHRoZSB2aWV3cG9ydFxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjQ7IGkrKykge1xuICAgICAgY29uc3Qgcm9sbCA9IE1hdGgucmFuZG9tKCk7XG4gICAgICB0aGlzLnNwZWVkTGluZXMucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCkgKiB0aGlzLnZpZXdXLFxuICAgICAgICB5OiBNYXRoLnJhbmRvbSgpICogKHRoaXMuZ3JvdW5kWSAtIDIwICogdGhpcy5zKSxcbiAgICAgICAgbGVuOiAoMTEwICsgTWF0aC5yYW5kb20oKSAqIDE5MCkgKiB0aGlzLnMsXG4gICAgICAgIHNwZWVkOiAoMTQ1MCArIE1hdGgucmFuZG9tKCkgKiA3ODApICogdGhpcy5zLFxuICAgICAgICBhbHBoYTogMC4zICsgTWF0aC5yYW5kb20oKSAqIDAuNDgsXG4gICAgICAgIGNvbG9yOiByb2xsIDwgMC41NSA/IDB4ZmZkNDY2IDogcm9sbCA8IDAuOCA/IDB4ZmZmNmNmIDogMHhmZmFhMzMsXG4gICAgICAgIHRoaWNrbmVzczogKDEuOCArIE1hdGgucmFuZG9tKCkgKiAyLjYpICogdGhpcy5zLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5yZWZyZXNoSHVkKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHNwYXduSGF6YXJkKCk6IHZvaWQge1xuICAgIHRoaXMuaGF6YXJkU3Bhd25Db3VudCArPSAxO1xuICAgIGxldCB0eXBlOiBIYXphcmRUeXBlO1xuICAgIC8vIEd1YXJhbnRlZSBlYXJseSBleHBvc3VyZSB0byBuZXcgd2VhdGhlciBoYXphcmRzIHdoaWxlIGtlZXBpbmcgcnVucyB2YXJpZWRcbiAgICBpZiAodGhpcy5oYXphcmRTcGF3bkNvdW50ID09PSAyKSB7XG4gICAgICB0eXBlID0gJ3NxdWFsbCc7XG4gICAgfSBlbHNlIGlmICh0aGlzLmhhemFyZFNwYXduQ291bnQgPT09IDMpIHtcbiAgICAgIHR5cGUgPSAnd2luZCc7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHJvbGwgPSBNYXRoLnJhbmRvbSgpO1xuICAgICAgaWYgKHJvbGwgPCAwLjIyKSB0eXBlID0gJ3NwaXJlJztcbiAgICAgIGVsc2UgaWYgKHJvbGwgPCAwLjQ2KSB0eXBlID0gJ2JhbGxvb24nO1xuICAgICAgZWxzZSBpZiAocm9sbCA8IDAuNzMpIHR5cGUgPSAnc3F1YWxsJztcbiAgICAgIGVsc2UgdHlwZSA9ICd3aW5kJztcbiAgICB9XG5cbiAgICBjb25zdCBzcGF3blggPSB0aGlzLnZpZXdXICsgMTIwICogdGhpcy5zO1xuICAgIGNvbnN0IHNreVNwYW4gPSBNYXRoLm1heCg4MCwgdGhpcy5tYXhTbGVpZ2hZIC0gdGhpcy5taW5TbGVpZ2hZKTtcblxuICAgIGlmICh0eXBlID09PSAnc3BpcmUnKSB7XG4gICAgICBjb25zdCBzcHIgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2Uoc3Bhd25YLCB0aGlzLmdyb3VuZFkgKyA4ICogdGhpcy5zLCAnaGF6YXJkX3NwaXJlJylcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAgIC5zZXRTY2FsZSgwLjQ2ICogdGhpcy5zKVxuICAgICAgICAuc2V0RGVwdGgoMTUpO1xuXG4gICAgICB0aGlzLmhhemFyZHMucHVzaCh7XG4gICAgICAgIHNwcml0ZTogc3ByLFxuICAgICAgICB0eXBlLFxuICAgICAgICB4OiBzcGF3blgsXG4gICAgICAgIHk6IHNwci55LFxuICAgICAgICBiYXNlWTogc3ByLnksXG4gICAgICAgIHBoYXNlOiAwLFxuICAgICAgICBib2JBbXA6IDAsXG4gICAgICAgIHNwZWVkTXVsdDogMS4wLFxuICAgICAgICBoaXRSYWRpdXNYOiAzMiAqIHRoaXMucyxcbiAgICAgICAgaGl0UmFkaXVzWTogODIgKiB0aGlzLnMsXG4gICAgICAgIG9mZnNldFk6IC05NiAqIHRoaXMucyxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gJ2JhbGxvb24nKSB7XG4gICAgICAvLyBQaWNrIGFuIGFsdGl0dWRlIGF3YXkgZnJvbSBsYXN0SGF6YXJkWSB0byBrZWVwIGZsaWdodCBsYW5lcyBmYWlyXG4gICAgICBsZXQgeSA9IHRoaXMubWluU2xlaWdoWSArIHNreVNwYW4gKiAoMC4xNCArIE1hdGgucmFuZG9tKCkgKiAwLjYyKTtcbiAgICAgIGlmIChNYXRoLmFicyh5IC0gdGhpcy5sYXN0SGF6YXJkWSkgPCA3MCAqIHRoaXMucykge1xuICAgICAgICB5ID0gdGhpcy5taW5TbGVpZ2hZICsgc2t5U3BhbiAqICh5ID4gdGhpcy5taW5TbGVpZ2hZICsgc2t5U3BhbiAqIDAuNSA/IDAuMiA6IDAuNzIpO1xuICAgICAgfVxuICAgICAgdGhpcy5sYXN0SGF6YXJkWSA9IHk7XG5cbiAgICAgIGNvbnN0IHNwciA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShzcGF3blgsIHksICdoYXphcmRfYmFsbG9vbicpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXRTY2FsZSgwLjI4ICogdGhpcy5zKVxuICAgICAgICAuc2V0RGVwdGgoMTUpO1xuXG4gICAgICB0aGlzLmhhemFyZHMucHVzaCh7XG4gICAgICAgIHNwcml0ZTogc3ByLFxuICAgICAgICB0eXBlLFxuICAgICAgICB4OiBzcGF3blgsXG4gICAgICAgIHksXG4gICAgICAgIGJhc2VZOiB5LFxuICAgICAgICBwaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgICAgICBib2JBbXA6IDE2ICogdGhpcy5zLFxuICAgICAgICBzcGVlZE11bHQ6IDEuMDYsXG4gICAgICAgIGhpdFJhZGl1c1g6IDI1ICogdGhpcy5zLFxuICAgICAgICBoaXRSYWRpdXNZOiAzNiAqIHRoaXMucyxcbiAgICAgICAgb2Zmc2V0WTogMCxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gJ3NxdWFsbCcpIHtcbiAgICAgIGxldCB5ID0gdGhpcy5taW5TbGVpZ2hZICsgc2t5U3BhbiAqICgwLjE4ICsgTWF0aC5yYW5kb20oKSAqIDAuNjQpO1xuICAgICAgaWYgKE1hdGguYWJzKHkgLSB0aGlzLmxhc3RIYXphcmRZKSA8IDcwICogdGhpcy5zKSB7XG4gICAgICAgIHkgPSB0aGlzLm1pblNsZWlnaFkgKyBza3lTcGFuICogKHkgPiB0aGlzLm1pblNsZWlnaFkgKyBza3lTcGFuICogMC41ID8gMC4yMiA6IDAuNzQpO1xuICAgICAgfVxuICAgICAgdGhpcy5sYXN0SGF6YXJkWSA9IHk7XG5cbiAgICAgIGNvbnN0IHZmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTQpO1xuICAgICAgY29uc3Qgc3ByID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHNwYXduWCwgeSwgJ2hhemFyZF9zcXVhbGwnKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgICAuc2V0U2NhbGUoMC4zNCAqIHRoaXMucylcbiAgICAgICAgLnNldERlcHRoKDE1KTtcblxuICAgICAgdGhpcy5oYXphcmRzLnB1c2goe1xuICAgICAgICBzcHJpdGU6IHNwcixcbiAgICAgICAgdmZ4LFxuICAgICAgICB0eXBlLFxuICAgICAgICB4OiBzcGF3blgsXG4gICAgICAgIHksXG4gICAgICAgIGJhc2VZOiB5LFxuICAgICAgICBwaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgICAgICBib2JBbXA6IDI0ICogdGhpcy5zLFxuICAgICAgICBzcGVlZE11bHQ6IDEuMTIsXG4gICAgICAgIGhpdFJhZGl1c1g6IDI4ICogdGhpcy5zLFxuICAgICAgICBoaXRSYWRpdXNZOiAyOCAqIHRoaXMucyxcbiAgICAgICAgb2Zmc2V0WTogMCxcbiAgICAgICAgdm9ydGV4UmFkaXVzOiAxMTggKiB0aGlzLnMsXG4gICAgICAgIHNwaW5EaXI6IE1hdGgucmFuZG9tKCkgPCAwLjUgPyAxIDogLTEsXG4gICAgICAgIGJ1ZmZldE5vdGlmaWVkOiBmYWxzZSxcbiAgICAgICAgZnJvc3RUaW1lcjogMCxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBEaXJlY3Rpb25hbCBpY3kgd2luZCBndXN0ICgndXAnLCAnZG93bicsIG9yICdiYWNrJylcbiAgICAgIGNvbnN0IGRpcnM6IFdpbmREaXJlY3Rpb25bXSA9IFsndXAnLCAnZG93bicsICdiYWNrJ107XG4gICAgICBjb25zdCB3aW5kRGlyID0gZGlyc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBkaXJzLmxlbmd0aCldO1xuICAgICAgbGV0IHk6IG51bWJlcjtcbiAgICAgIGlmICh3aW5kRGlyID09PSAndXAnKSB7XG4gICAgICAgIHkgPSB0aGlzLm1pblNsZWlnaFkgKyBza3lTcGFuICogKDAuNDggKyBNYXRoLnJhbmRvbSgpICogMC4zNCk7XG4gICAgICB9IGVsc2UgaWYgKHdpbmREaXIgPT09ICdkb3duJykge1xuICAgICAgICB5ID0gdGhpcy5taW5TbGVpZ2hZICsgc2t5U3BhbiAqICgwLjE4ICsgTWF0aC5yYW5kb20oKSAqIDAuMzQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgeSA9IHRoaXMubWluU2xlaWdoWSArIHNreVNwYW4gKiAoMC4yNCArIE1hdGgucmFuZG9tKCkgKiAwLjUyKTtcbiAgICAgIH1cbiAgICAgIHRoaXMubGFzdEhhemFyZFkgPSB5O1xuXG4gICAgICBjb25zdCB2ZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE0KTtcbiAgICAgIGNvbnN0IGlzQmFjayA9IHdpbmREaXIgPT09ICdiYWNrJztcblxuICAgICAgdGhpcy5oYXphcmRzLnB1c2goe1xuICAgICAgICBzcHJpdGU6IG51bGwsXG4gICAgICAgIHZmeCxcbiAgICAgICAgdHlwZTogJ3dpbmQnLFxuICAgICAgICB4OiBzcGF3blggKyAzNSAqIHRoaXMucyxcbiAgICAgICAgeSxcbiAgICAgICAgYmFzZVk6IHksXG4gICAgICAgIHBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICAgIGJvYkFtcDogMCxcbiAgICAgICAgc3BlZWRNdWx0OiBpc0JhY2sgPyAxLjI0IDogMS4wNSxcbiAgICAgICAgaGl0UmFkaXVzWDogKGlzQmFjayA/IDkyIDogNTYpICogdGhpcy5zLFxuICAgICAgICBoaXRSYWRpdXNZOiAoaXNCYWNrID8gNTIgOiA5MCkgKiB0aGlzLnMsXG4gICAgICAgIG9mZnNldFk6IDAsXG4gICAgICAgIHdpbmREaXIsXG4gICAgICAgIGJ1ZmZldE5vdGlmaWVkOiBmYWxzZSxcbiAgICAgICAgZnJvc3RUaW1lcjogMCxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Qb3dlclVwKCk6IHZvaWQge1xuICAgIGNvbnN0IHR5cGU6IFBvd2VyVXBUeXBlID0gTWF0aC5yYW5kb20oKSA8IDAuNSA/ICdzaGllbGQnIDogJ211bHRpJztcbiAgICBjb25zdCBza3lTcGFuID0gTWF0aC5tYXgoODAsIHRoaXMubWF4U2xlaWdoWSAtIHRoaXMubWluU2xlaWdoWSk7XG4gICAgY29uc3QgeSA9IHRoaXMubWluU2xlaWdoWSArIHNreVNwYW4gKiAoMC4yICsgTWF0aC5yYW5kb20oKSAqIDAuNTUpO1xuICAgIGNvbnN0IHggPSB0aGlzLnZpZXdXICsgODAgKiB0aGlzLnM7XG5cbiAgICBjb25zdCBnbG93ID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh4LCB5LCAndGV4X2dsb3cnKVxuICAgICAgLnNldERlcHRoKDE0KVxuICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpXG4gICAgICAuc2V0U2NhbGUoMC43NSAqIHRoaXMucylcbiAgICAgIC5zZXRUaW50KHR5cGUgPT09ICdzaGllbGQnID8gMHg2Y2UwZmYgOiAweGZmZDQ2NilcbiAgICAgIC5zZXRBbHBoYSgwLjc1KTtcblxuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoeCwgeSwgdHlwZSA9PT0gJ3NoaWVsZCcgPyAncG93ZXJ1cF9zaGllbGQnIDogJ3Bvd2VydXBfbXVsdGknKVxuICAgICAgLnNldERlcHRoKDE1KVxuICAgICAgLnNldFNjYWxlKDAuMjQgKiB0aGlzLnMpO1xuXG4gICAgdGhpcy5wb3dlcnVwcy5wdXNoKHtcbiAgICAgIHNwcml0ZSxcbiAgICAgIGdsb3csXG4gICAgICB0eXBlLFxuICAgICAgYmFzZVk6IHksXG4gICAgICBwaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkJ1cnN0KHg6IG51bWJlciwgeTogbnVtYmVyLCBjb3VudDogbnVtYmVyLCBjb2xvcnM6IG51bWJlcltdLCBzcGVlZCA9IDE1MCk6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgYW5nID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgY29uc3Qgc3BkID0gKDAuMzUgKyBNYXRoLnJhbmRvbSgpICogMC44NSkgKiBzcGVlZCAqIHRoaXMucztcbiAgICAgIGNvbnN0IHRpbnQgPSBjb2xvcnNbaSAlIGNvbG9ycy5sZW5ndGhdO1xuICAgICAgY29uc3Qgc3ByID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHgsIHksICd0ZXhfc3BhcmtsZScpXG4gICAgICAgIC5zZXREZXB0aCgyMClcbiAgICAgICAgLnNldFRpbnQodGludClcbiAgICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpXG4gICAgICAgIC5zZXRTY2FsZSgoMC4zNSArIE1hdGgucmFuZG9tKCkgKiAwLjQ1KSAqIHRoaXMucyk7XG5cbiAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICBzcHJpdGU6IHNwcixcbiAgICAgICAgdng6IE1hdGguY29zKGFuZykgKiBzcGQsXG4gICAgICAgIHZ5OiBNYXRoLnNpbihhbmcpICogc3BkIC0gMzUgKiB0aGlzLnMsXG4gICAgICAgIGxpZmU6IDAsXG4gICAgICAgIG1heExpZmU6IDAuNDUgKyBNYXRoLnJhbmRvbSgpICogMC4zNSxcbiAgICAgICAgc3RhcnRTY2FsZTogc3ByLnNjYWxlWCxcbiAgICAgICAgZW5kU2NhbGU6IDAuMDQsXG4gICAgICAgIGdyYXZpdHk6IDIyMCAqIHRoaXMucyxcbiAgICAgICAgc3BpbjogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNixcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TbW9rZVB1ZmYoeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzcHIgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKHgsIHksICd0ZXhfc21va2UnKVxuICAgICAgLnNldERlcHRoKDExKVxuICAgICAgLnNldFNjYWxlKDAuNDUgKiB0aGlzLnMpXG4gICAgICAuc2V0QWxwaGEoMC41NSk7XG5cbiAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgIHNwcml0ZTogc3ByLFxuICAgICAgdng6IC10aGlzLnNjcm9sbFNwZWVkICogMC4zMiArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDE4LFxuICAgICAgdnk6IC0oMjggKyBNYXRoLnJhbmRvbSgpICogMjIpICogdGhpcy5zLFxuICAgICAgbGlmZTogMCxcbiAgICAgIG1heExpZmU6IDEuMDUgKyBNYXRoLnJhbmRvbSgpICogMC40NSxcbiAgICAgIHN0YXJ0U2NhbGU6IDAuNDIgKiB0aGlzLnMsXG4gICAgICBlbmRTY2FsZTogMS4yNSAqIHRoaXMucyxcbiAgICAgIGdyYXZpdHk6IC04ICogdGhpcy5zLFxuICAgICAgc3BpbjogMCxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ1RleHQoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZywgY29sb3IgPSAnI2ZmZDQ2NicsIGZvbnRTaXplID0gMjQpOiB2b2lkIHtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnTGlsaXRhT25lLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6IGAke01hdGgucm91bmQoZm9udFNpemUgKiBNYXRoLm1heCgwLjc1LCB0aGlzLnMpKX1weGAsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMTYyNTQ0JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA1LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMjUpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IHkgLSA1NCAqIHRoaXMucyxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgc2NhbGVYOiAxLjE1LFxuICAgICAgc2NhbGVZOiAxLjE1LFxuICAgICAgZHVyYXRpb246IDg1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5zdGVwU2ltdWxhdGlvbihkdCk7XG4gIH1cblxuICBwdWJsaWMgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc2ltQ2xvY2sgKz0gZHQ7XG5cbiAgICBjb25zdCB0dXJib0FjdGl2ZSA9IHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgdGhpcy50dXJib1JlbWFpbmluZyA+IDA7XG4gICAgY29uc3Qgc3BlZWRNdWx0ID0gdHVyYm9BY3RpdmUgPyAxLjkyIDogMS4wO1xuXG4gICAgLy8gR2VudGxlIHNjcm9sbCBzcGVlZCBldmVuIG9uIHRpdGxlL2dhbWVvdmVyIGZvciBsaXZpbmcgd29ybGQgYmFja2Ryb3BcbiAgICBjb25zdCBlZmZlY3RpdmVTcGVlZCA9XG4gICAgICB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnXG4gICAgICAgID8gdGhpcy5zY3JvbGxTcGVlZCAqIHNwZWVkTXVsdCAqIHRoaXMuc1xuICAgICAgICA6IDk1ICogdGhpcy5zO1xuXG4gICAgLy8gU2Nyb2xsIHBhcmFsbGF4IGJhY2tncm91bmRzXG4gICAgdGhpcy5za3lUaWxlLnRpbGVQb3NpdGlvblggKz0gZWZmZWN0aXZlU3BlZWQgKiAwLjA2ICogZHQ7XG4gICAgdGhpcy5oaWxsc0ZhclRpbGUudGlsZVBvc2l0aW9uWCArPSBlZmZlY3RpdmVTcGVlZCAqIDAuMjIgKiBkdDtcbiAgICB0aGlzLmhpbGxzTmVhclRpbGUudGlsZVBvc2l0aW9uWCArPSBlZmZlY3RpdmVTcGVlZCAqIDAuNTIgKiBkdDtcblxuICAgIC8vIFR3aW5rbGUgc3RhcnNcbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhcnMpIHtcbiAgICAgIHN0LnNwcml0ZS5zZXRBbHBoYShcbiAgICAgICAgc3QuYmFzZUFscGhhICogKDAuNTUgKyAwLjQ1ICogTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIHN0LnNwZWVkICsgc3QucGhhc2UpKSxcbiAgICAgICk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIGZhbGxpbmcgc25vdyAoc3RyZWFrcyBmYXN0ZXIgZHVyaW5nIFR1cmJvIG9yIEhlYWR3aW5kKVxuICAgIGNvbnN0IHNub3dFeHRyYVggPSB0aGlzLmFjdGl2ZVdpbmQgPT09ICdiYWNrJyA/IDE2MCAqIHRoaXMucyA6IDA7XG4gICAgY29uc3Qgc25vd0V4dHJhWSA9XG4gICAgICB0aGlzLmFjdGl2ZVdpbmQgPT09ICd1cCcgPyAtMTIwICogdGhpcy5zIDogdGhpcy5hY3RpdmVXaW5kID09PSAnZG93bicgPyAxMjAgKiB0aGlzLnMgOiAwO1xuICAgIGZvciAoY29uc3QgZmwgb2YgdGhpcy5zbm93Zmxha2VzKSB7XG4gICAgICBmbC5zcHJpdGUueSArPSAoZmwuc3BlZWRZICsgc25vd0V4dHJhWSkgKiBkdDtcbiAgICAgIGZsLnNwcml0ZS54IC09IChmbC5zcGVlZFggKyBlZmZlY3RpdmVTcGVlZCAqIDAuMTggKyBzbm93RXh0cmFYKSAqIGR0O1xuICAgICAgZmwuc3ByaXRlLnggKz0gTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIDIgKyBmbC5waGFzZSkgKiBmbC5zd2F5QW1wICogZHQ7XG4gICAgICBpZiAoZmwuc3ByaXRlLnkgPiB0aGlzLnZpZXdIICsgMTApIHtcbiAgICAgICAgZmwuc3ByaXRlLnkgPSAtMTA7XG4gICAgICAgIGZsLnNwcml0ZS54ID0gTWF0aC5yYW5kb20oKSAqICh0aGlzLnZpZXdXICsgMTIwKTtcbiAgICAgIH0gZWxzZSBpZiAoZmwuc3ByaXRlLnkgPCAtMTQpIHtcbiAgICAgICAgZmwuc3ByaXRlLnkgPSB0aGlzLnZpZXdIICsgNjtcbiAgICAgICAgZmwuc3ByaXRlLnggPSBNYXRoLnJhbmRvbSgpICogKHRoaXMudmlld1cgKyAxMjApO1xuICAgICAgfVxuICAgICAgaWYgKGZsLnNwcml0ZS54IDwgLTEyKSB7XG4gICAgICAgIGZsLnNwcml0ZS54ID0gdGhpcy52aWV3VyArIDEyO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBjb3R0YWdlcyBvbiBhbGwgc2NyZWVucyBzbyB2aWxsYWdlIHN0YXlzIGFsaXZlXG4gICAgdGhpcy51cGRhdGVDb3R0YWdlcyhkdCwgZWZmZWN0aXZlU3BlZWQpO1xuXG4gICAgLy8gVXBkYXRlIHBhcnRpY2xlcywgYWZ0ZXJpbWFnZXMgJiBzaG9ja3dhdmVzXG4gICAgdGhpcy51cGRhdGVQYXJ0aWNsZXMoZHQpO1xuICAgIHRoaXMudXBkYXRlVHVyYm9BZnRlcmltYWdlcyhkdCwgZWZmZWN0aXZlU3BlZWQsIHR1cmJvQWN0aXZlKTtcbiAgICB0aGlzLnVwZGF0ZVNob2Nrd2F2ZXMoZHQpO1xuICAgIHRoaXMudXBkYXRlU3BlZWRMaW5lcyhkdCwgdHVyYm9BY3RpdmUpO1xuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMudHVyYm9BdXJhLmNsZWFyKCk7XG4gICAgICAvLyBHZW50bGUgaWRsZSBob3ZlciBmb3Igc2xlaWdoICYgaGVscGVyIGVsdmVzIG9uIHRpdGxlIHNjcmVlblxuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgIGNvbnN0IGhvdmVyWSA9XG4gICAgICAgICAgUGhhc2VyLk1hdGguTGluZWFyKHRoaXMubWluU2xlaWdoWSwgdGhpcy5tYXhTbGVpZ2hZLCAwLjM0KSArXG4gICAgICAgICAgTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIDIuNCkgKiAxNCAqIHRoaXMucztcbiAgICAgICAgdGhpcy5zbGVpZ2hZID0gaG92ZXJZO1xuICAgICAgICB0aGlzLmN1cnJlbnRTbGVpZ2hYID0gdGhpcy5zbGVpZ2hYO1xuICAgICAgICB0aGlzLnNsZWlnaC5zZXRQb3NpdGlvbih0aGlzLmN1cnJlbnRTbGVpZ2hYLCB0aGlzLnNsZWlnaFkpO1xuICAgICAgICB0aGlzLnNsZWlnaC5zZXRSb3RhdGlvbihNYXRoLmNvcyh0aGlzLnNpbUNsb2NrICogMi40KSAqIDAuMDUpO1xuICAgICAgICB0aGlzLnNsZWlnaExhbnRlcm5HbG93XG4gICAgICAgICAgLnNldFBvc2l0aW9uKHRoaXMuY3VycmVudFNsZWlnaFggKyA0NCAqIHRoaXMucywgdGhpcy5zbGVpZ2hZIC0gMTIgKiB0aGlzLnMpXG4gICAgICAgICAgLnNldFNjYWxlKDAuODUgKiB0aGlzLnMpXG4gICAgICAgICAgLnNldEFscGhhKDAuNjIpXG4gICAgICAgICAgLmNsZWFyVGludCgpO1xuICAgICAgICB0aGlzLmVtaXRTbGVpZ2hUcmFpbChkdCk7XG4gICAgICAgIHRoaXMudXBkYXRlSGVscGVyRWx2ZXMoZHQsIGVmZmVjdGl2ZVNwZWVkLCBmYWxzZSk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gLS0tIEFDVElWRSBHQU1FUExBWSAtLS1cbiAgICB0aGlzLmVsYXBzZWRSdW4gKz0gZHQ7XG4gICAgdGhpcy5kaXN0YW5jZSArPSBlZmZlY3RpdmVTcGVlZCAqIGR0O1xuICAgIC8vIFNtb290aCBzcGVlZCBwcm9ncmVzc2lvbiBvdmVyIHRpbWUgKyBzY29yZVxuICAgIGNvbnN0IGRpZmZpY3VsdHkgPSBNYXRoLm1pbigxLCB0aGlzLmVsYXBzZWRSdW4gLyAxMTUgKyB0aGlzLnNjb3JlIC8gMTgwMDApO1xuICAgIHRoaXMuc2Nyb2xsU3BlZWQgPSB0aGlzLmJhc2VTY3JvbGxTcGVlZCArIGRpZmZpY3VsdHkgKiAxODU7XG5cbiAgICBpZiAodGhpcy5kcm9wQ29vbGRvd24gPiAwKSB0aGlzLmRyb3BDb29sZG93biAtPSBkdDtcbiAgICBpZiAodGhpcy5pbnZ1bG5UaW1lciA+IDApIHRoaXMuaW52dWxuVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMudHVyYm9HcmFjZVRpbWVyID4gMCkgdGhpcy50dXJib0dyYWNlVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMud2luZEF1ZGlvQ29vbGRvd24gPiAwKSB0aGlzLndpbmRBdWRpb0Nvb2xkb3duIC09IGR0O1xuICAgIGlmICh0aGlzLnNoaWVsZFJlbWFpbmluZyA+IDApIHRoaXMuc2hpZWxkUmVtYWluaW5nID0gTWF0aC5tYXgoMCwgdGhpcy5zaGllbGRSZW1haW5pbmcgLSBkdCk7XG4gICAgaWYgKHRoaXMubXVsdGlSZW1haW5pbmcgPiAwKSB0aGlzLm11bHRpUmVtYWluaW5nID0gTWF0aC5tYXgoMCwgdGhpcy5tdWx0aVJlbWFpbmluZyAtIGR0KTtcblxuICAgIC8vIFJlaW5kZWVyIFR1cmJvIEJvb3N0IHRpbWVyICYgcGFzc2l2ZSByZWNoYXJnZVxuICAgIGlmICh0aGlzLnR1cmJvUmVtYWluaW5nID4gMCkge1xuICAgICAgdGhpcy50dXJib1JlbWFpbmluZyAtPSBkdDtcbiAgICAgIGlmICh0aGlzLnR1cmJvUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgdGhpcy50dXJib1JlbWFpbmluZyA9IDA7XG4gICAgICAgIHRoaXMudHVyYm9HcmFjZVRpbWVyID0gMC4zNTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50dXJib0NoYXJnZSA9IE1hdGgubWluKDEwMCwgdGhpcy50dXJib0NoYXJnZSArIHRoaXMuVFVSQk9fUkVDSEFSR0VfUEVSX1NFQyAqIGR0KTtcbiAgICB9XG5cbiAgICAvLyBIb3Jpem9udGFsIHNsZWlnaCBvZmZzZXRzIChmb3J3YXJkIHN1cmdlIGR1cmluZyBUdXJibywgYmFja3dhcmQgcHVzaCBkdXJpbmcgSGVhZHdpbmQpXG4gICAgY29uc3QgdGFyZ2V0RGFzaFggPSB0aGlzLnR1cmJvUmVtYWluaW5nID4gMCA/IDg2ICogdGhpcy5zIDogMDtcbiAgICB0aGlzLnNsZWlnaERhc2hPZmZzZXRYID0gUGhhc2VyLk1hdGguTGluZWFyKFxuICAgICAgdGhpcy5zbGVpZ2hEYXNoT2Zmc2V0WCxcbiAgICAgIHRhcmdldERhc2hYLFxuICAgICAgTWF0aC5taW4oMSwgZHQgKiAodGhpcy50dXJib1JlbWFpbmluZyA+IDAgPyA5IDogNSkpLFxuICAgICk7XG4gICAgaWYgKHRoaXMudHVyYm9SZW1haW5pbmcgPiAwKSB7XG4gICAgICB0aGlzLnNsZWlnaFdpbmRPZmZzZXRYID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMuc2xlaWdoV2luZE9mZnNldFgsIDAsIE1hdGgubWluKDEsIGR0ICogMTIpKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuYWN0aXZlV2luZCAhPT0gJ2JhY2snKSB7XG4gICAgICB0aGlzLnNsZWlnaFdpbmRPZmZzZXRYID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMuc2xlaWdoV2luZE9mZnNldFgsIDAsIE1hdGgubWluKDEsIGR0ICogNC41KSk7XG4gICAgfVxuICAgIHRoaXMuY3VycmVudFNsZWlnaFggPSB0aGlzLnNsZWlnaFggKyB0aGlzLnNsZWlnaERhc2hPZmZzZXRYICsgdGhpcy5zbGVpZ2hXaW5kT2Zmc2V0WDtcblxuICAgIGlmICh0aGlzLmhpdEZsYXNoVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmhpdEZsYXNoVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5oaXRGbGFzaFRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5zbGVpZ2guY2xlYXJUaW50KCkuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5NVUxUSVBMWSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU2xlaWdoIGJsaW5rIGR1cmluZyBpbnZ1bG5lcmFiaWxpdHkgKHNvbGlkIGdvbGRlbiBnbG93IGR1cmluZyBUdXJibylcbiAgICBpZiAodGhpcy50dXJib1JlbWFpbmluZyA+IDApIHtcbiAgICAgIHRoaXMuc2xlaWdoLnNldEFscGhhKDEpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5pbnZ1bG5UaW1lciA+IDApIHtcbiAgICAgIHRoaXMuc2xlaWdoLnNldEFscGhhKE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiAyOCkgPiAwID8gMSA6IDAuMzgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNsZWlnaC5zZXRBbHBoYSgxKTtcbiAgICB9XG5cbiAgICAvLyBTdGVlcmluZyBpbnB1dCAoa2V5Ym9hcmQgKyBnYW1lcGFkICsgdG91Y2ggZHJhZylcbiAgICB0aGlzLnVwZGF0ZVBsYXllclN0ZWVyaW5nKGR0KTtcbiAgICB0aGlzLmVtaXRTbGVpZ2hUcmFpbChkdCk7XG4gICAgdGhpcy5kcmF3VHVyYm9BdXJhKCk7XG4gICAgdGhpcy5kcmF3U2hpZWxkQnViYmxlKCk7XG5cbiAgICAvLyBVcGRhdGUgZmFsbGluZyBnaWZ0cyAmIGNoaW1uZXkgc2NvcmluZ1xuICAgIHRoaXMudXBkYXRlR2lmdHMoZHQsIGVmZmVjdGl2ZVNwZWVkKTtcblxuICAgIC8vIFNwYXduICYgdXBkYXRlIGhhemFyZHMgKHNwaXJlcywgYmFsbG9vbnMsIHN3aXJsaW5nIHNxdWFsbHMsIGljeSB3aW5kcylcbiAgICB0aGlzLmhhemFyZFNwYXduVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMuaGF6YXJkU3Bhd25UaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLnNwYXduSGF6YXJkKCk7XG4gICAgICBjb25zdCBtaW5HYXAgPSBQaGFzZXIuTWF0aC5MaW5lYXIoMS44LCAwLjkyLCBkaWZmaWN1bHR5KTtcbiAgICAgIGNvbnN0IG1heEdhcCA9IFBoYXNlci5NYXRoLkxpbmVhcigyLjU1LCAxLjQyLCBkaWZmaWN1bHR5KTtcbiAgICAgIHRoaXMuaGF6YXJkU3Bhd25UaW1lciA9IG1pbkdhcCArIE1hdGgucmFuZG9tKCkgKiAobWF4R2FwIC0gbWluR2FwKTtcbiAgICB9XG4gICAgdGhpcy51cGRhdGVIYXphcmRzKGR0LCBlZmZlY3RpdmVTcGVlZCk7XG5cbiAgICAvLyBTcGF3biAmIHVwZGF0ZSBwb3dlci11cHNcbiAgICB0aGlzLnBvd2VydXBTcGF3blRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLnBvd2VydXBTcGF3blRpbWVyIDw9IDApIHtcbiAgICAgIHRoaXMuc3Bhd25Qb3dlclVwKCk7XG4gICAgICB0aGlzLnBvd2VydXBTcGF3blRpbWVyID0gMTEgKyBNYXRoLnJhbmRvbSgpICogNS41O1xuICAgIH1cbiAgICB0aGlzLnVwZGF0ZVBvd2VyVXBzKGR0LCBlZmZlY3RpdmVTcGVlZCk7XG5cbiAgICAvLyBVcGRhdGUgZmx5aW5nIGhlbHBlciBlbHZlcyAoZm9ybWF0aW9uICsgZ2lmdCByZXNjdWUgKyBkaXN0YW50IHBvd2VyLXVwIGZldGNoKVxuICAgIHRoaXMudXBkYXRlSGVscGVyRWx2ZXMoZHQsIGVmZmVjdGl2ZVNwZWVkLCB0dXJib0FjdGl2ZSk7XG5cbiAgICB0aGlzLnJlZnJlc2hIdWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUGxheWVyU3RlZXJpbmcoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGxldCBtb3ZlRGlyID0gMDtcblxuICAgIGlmICh0aGlzLmtleXMpIHtcbiAgICAgIGlmICh0aGlzLmtleXMudXAuaXNEb3duIHx8IHRoaXMua2V5cy53LmlzRG93bikgbW92ZURpciAtPSAxO1xuICAgICAgaWYgKHRoaXMua2V5cy5kb3duLmlzRG93biB8fCB0aGlzLmtleXMucy5pc0Rvd24pIG1vdmVEaXIgKz0gMTtcbiAgICB9XG5cbiAgICAvLyBIYXJkd2FyZSBnYW1lcGFkIHN1cHBvcnRcbiAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzID8gbmF2aWdhdG9yLmdldEdhbWVwYWRzKCkgOiBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHBhZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IGdwID0gcGFkc1tpXTtcbiAgICAgIGlmICghZ3ApIGNvbnRpbnVlO1xuICAgICAgY29uc3QgYXhpc1kgPSBncC5heGVzWzFdID8/IDA7XG4gICAgICBpZiAoTWF0aC5hYnMoYXhpc1kpID4gMC4xOCkge1xuICAgICAgICBtb3ZlRGlyID0gUGhhc2VyLk1hdGguQ2xhbXAoYXhpc1ksIC0xLCAxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGlmIChncC5idXR0b25zWzEyXT8ucHJlc3NlZCkgbW92ZURpciA9IC0xO1xuICAgICAgICBpZiAoZ3AuYnV0dG9uc1sxM10/LnByZXNzZWQpIG1vdmVEaXIgPSAxO1xuICAgICAgfVxuICAgICAgY29uc3QgZHJvcFByZXNzZWQgPSBCb29sZWFuKFxuICAgICAgICBncC5idXR0b25zWzBdPy5wcmVzc2VkIHx8IGdwLmJ1dHRvbnNbMl0/LnByZXNzZWQgfHwgZ3AuYnV0dG9uc1s1XT8ucHJlc3NlZCxcbiAgICAgICk7XG4gICAgICBpZiAoZHJvcFByZXNzZWQgJiYgIXRoaXMucHJldkdhbWVwYWREcm9wKSB7XG4gICAgICAgIHRoaXMuZHJvcEdpZnQoKTtcbiAgICAgIH1cbiAgICAgIHRoaXMucHJldkdhbWVwYWREcm9wID0gZHJvcFByZXNzZWQ7XG5cbiAgICAgIGNvbnN0IHR1cmJvUHJlc3NlZCA9IEJvb2xlYW4oXG4gICAgICAgIGdwLmJ1dHRvbnNbMV0/LnByZXNzZWQgfHxcbiAgICAgICAgICBncC5idXR0b25zWzNdPy5wcmVzc2VkIHx8XG4gICAgICAgICAgZ3AuYnV0dG9uc1s0XT8ucHJlc3NlZCB8fFxuICAgICAgICAgIGdwLmJ1dHRvbnNbNl0/LnByZXNzZWQgfHxcbiAgICAgICAgICBncC5idXR0b25zWzddPy5wcmVzc2VkLFxuICAgICAgKTtcbiAgICAgIGlmICh0dXJib1ByZXNzZWQgJiYgIXRoaXMucHJldkdhbWVwYWRUdXJibykge1xuICAgICAgICB0aGlzLmFjdGl2YXRlVHVyYm8oKTtcbiAgICAgIH1cbiAgICAgIHRoaXMucHJldkdhbWVwYWRUdXJibyA9IHR1cmJvUHJlc3NlZDtcbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGNvbnN0IG1heFNwZWVkID0gKHRoaXMudHVyYm9SZW1haW5pbmcgPiAwID8gNTAwIDogNDMwKSAqIHRoaXMucztcbiAgICBpZiAodGhpcy5wb2ludGVyVGFyZ2V0WSAhPT0gbnVsbCkge1xuICAgICAgY29uc3QgZGlmZiA9IHRoaXMucG9pbnRlclRhcmdldFkgLSB0aGlzLnNsZWlnaFk7XG4gICAgICBjb25zdCBkZXNpcmVkVnkgPSBQaGFzZXIuTWF0aC5DbGFtcChkaWZmICogMTAsIC1tYXhTcGVlZCAqIDEuMjUsIG1heFNwZWVkICogMS4yNSk7XG4gICAgICB0aGlzLnNsZWlnaFZ5ID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMuc2xlaWdoVnksIGRlc2lyZWRWeSwgTWF0aC5taW4oMSwgZHQgKiAxNikpO1xuICAgIH0gZWxzZSBpZiAobW92ZURpciAhPT0gMCkge1xuICAgICAgY29uc3QgdGFyZ2V0VnkgPSBtb3ZlRGlyICogbWF4U3BlZWQ7XG4gICAgICB0aGlzLnNsZWlnaFZ5ID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMuc2xlaWdoVnksIHRhcmdldFZ5LCBNYXRoLm1pbigxLCBkdCAqIDEyKSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2xlaWdoVnkgKj0gTWF0aC5wb3coMC4wMDEyLCBkdCk7XG4gICAgICBpZiAoTWF0aC5hYnModGhpcy5zbGVpZ2hWeSkgPCAyKSB0aGlzLnNsZWlnaFZ5ID0gMDtcbiAgICB9XG5cbiAgICB0aGlzLnNsZWlnaFkgKz0gdGhpcy5zbGVpZ2hWeSAqIGR0O1xuICAgIGlmICh0aGlzLnNsZWlnaFkgPCB0aGlzLm1pblNsZWlnaFkpIHtcbiAgICAgIHRoaXMuc2xlaWdoWSA9IHRoaXMubWluU2xlaWdoWTtcbiAgICAgIGlmICh0aGlzLnNsZWlnaFZ5IDwgMCkgdGhpcy5zbGVpZ2hWeSA9IDA7XG4gICAgfSBlbHNlIGlmICh0aGlzLnNsZWlnaFkgPiB0aGlzLm1heFNsZWlnaFkpIHtcbiAgICAgIHRoaXMuc2xlaWdoWSA9IHRoaXMubWF4U2xlaWdoWTtcbiAgICAgIGlmICh0aGlzLnNsZWlnaFZ5ID4gMCkgdGhpcy5zbGVpZ2hWeSA9IDA7XG4gICAgfVxuXG4gICAgdGhpcy5zbGVpZ2guc2V0UG9zaXRpb24odGhpcy5jdXJyZW50U2xlaWdoWCwgdGhpcy5zbGVpZ2hZKTtcbiAgICBjb25zdCB0YXJnZXRSb3QgPSBQaGFzZXIuTWF0aC5DbGFtcCgodGhpcy5zbGVpZ2hWeSAvIE1hdGgubWF4KDEsIG1heFNwZWVkKSkgKiAwLjI0LCAtMC4yNSwgMC4yNSk7XG4gICAgdGhpcy5zbGVpZ2guc2V0Um90YXRpb24oUGhhc2VyLk1hdGguTGluZWFyKHRoaXMuc2xlaWdoLnJvdGF0aW9uLCB0YXJnZXRSb3QsIE1hdGgubWluKDEsIGR0ICogMTQpKSk7XG5cbiAgICBjb25zdCBsYW50ZXJuR2xvd1NjYWxlID0gdGhpcy50dXJib1JlbWFpbmluZyA+IDAgPyAxLjU2ICogdGhpcy5zIDogMC44NSAqIHRoaXMucztcbiAgICBjb25zdCBsYW50ZXJuR2xvd0FscGhhID0gdGhpcy50dXJib1JlbWFpbmluZyA+IDAgPyAwLjk2IDogMC42MjtcbiAgICB0aGlzLnNsZWlnaExhbnRlcm5HbG93XG4gICAgICAuc2V0UG9zaXRpb24oXG4gICAgICAgIHRoaXMuY3VycmVudFNsZWlnaFggKyA0NCAqIHRoaXMucyxcbiAgICAgICAgdGhpcy5zbGVpZ2hZIC0gMTAgKiB0aGlzLnMgKyB0aGlzLnNsZWlnaC5yb3RhdGlvbiAqIDQ1ICogdGhpcy5zLFxuICAgICAgKVxuICAgICAgLnNldFNjYWxlKGxhbnRlcm5HbG93U2NhbGUpXG4gICAgICAuc2V0QWxwaGEobGFudGVybkdsb3dBbHBoYSk7XG4gICAgaWYgKHRoaXMudHVyYm9SZW1haW5pbmcgPiAwKSB7XG4gICAgICB0aGlzLnNsZWlnaExhbnRlcm5HbG93LnNldFRpbnQoMHhmZmJlM2IpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNsZWlnaExhbnRlcm5HbG93LmNsZWFyVGludCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZW1pdFNsZWlnaFRyYWlsKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnRyYWlsVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMudHJhaWxUaW1lciA+IDApIHJldHVybjtcblxuICAgIGNvbnN0IGlzVHVyYm8gPSB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMudHVyYm9SZW1haW5pbmcgPiAwO1xuICAgIHRoaXMudHJhaWxUaW1lciA9IGlzVHVyYm8gPyAwLjAxMiA6IDAuMDMyO1xuXG4gICAgaWYgKHRoaXMucGFydGljbGVzLmxlbmd0aCA+IDI2MCkgcmV0dXJuO1xuXG4gICAgaWYgKGlzVHVyYm8pIHtcbiAgICAgIGNvbnN0IGdvbGRQYWxldHRlID0gWzB4ZmZkNDY2LCAweGZmYWEyYiwgMHhmZmY4ZDYsIDB4ZmZmZmZmLCAweGZmYmUzYl07XG5cbiAgICAgIC8vIDEuIFNwYXJrbGluZyBnb2xkZW4vYW1iZXIvd2hpdGUgc3RhciBwYXJ0aWNsZXNcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHRpbnQgPSBnb2xkUGFsZXR0ZVtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBnb2xkUGFsZXR0ZS5sZW5ndGgpXTtcbiAgICAgICAgY29uc3Qgc3ByID0gdGhpcy5hZGRcbiAgICAgICAgICAuaW1hZ2UoXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRTbGVpZ2hYIC0gKDM2ICsgTWF0aC5yYW5kb20oKSAqIDIyKSAqIHRoaXMucyxcbiAgICAgICAgICAgIHRoaXMuc2xlaWdoWSArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDQwICogdGhpcy5zLFxuICAgICAgICAgICAgJ3RleF9zcGFya2xlJyxcbiAgICAgICAgICApXG4gICAgICAgICAgLnNldERlcHRoKDE3KVxuICAgICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgICAgIC5zZXRUaW50KHRpbnQpXG4gICAgICAgICAgLnNldFNjYWxlKCgwLjQgKyBNYXRoLnJhbmRvbSgpICogMC40NCkgKiB0aGlzLnMpO1xuXG4gICAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICAgIHNwcml0ZTogc3ByLFxuICAgICAgICAgIHZ4OiAtdGhpcy5zY3JvbGxTcGVlZCAqICgxLjU1ICsgTWF0aC5yYW5kb20oKSAqIDAuNTUpICogdGhpcy5zLFxuICAgICAgICAgIHZ5OiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA2NCAqIHRoaXMucyxcbiAgICAgICAgICBsaWZlOiAwLFxuICAgICAgICAgIG1heExpZmU6IDAuMzYgKyBNYXRoLnJhbmRvbSgpICogMC4yNCxcbiAgICAgICAgICBzdGFydFNjYWxlOiBzcHIuc2NhbGVYLFxuICAgICAgICAgIGVuZFNjYWxlOiAwLjAzLFxuICAgICAgICAgIGdyYXZpdHk6IDAsXG4gICAgICAgICAgc3BpbjogKE1hdGgucmFuZG9tKCkgPCAwLjUgPyAtMSA6IDEpICogKDYgKyBNYXRoLnJhbmRvbSgpICogNiksXG4gICAgICAgIH0pO1xuICAgICAgfVxuXG4gICAgICAvLyAyLiBHbG93aW5nIGdvbGRlbiBzdGFyZHVzdCBvcmJzXG4gICAgICBjb25zdCBkdXN0U3ByID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKFxuICAgICAgICAgIHRoaXMuY3VycmVudFNsZWlnaFggLSAoMzAgKyBNYXRoLnJhbmRvbSgpICogMjQpICogdGhpcy5zLFxuICAgICAgICAgIHRoaXMuc2xlaWdoWSArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDMyICogdGhpcy5zLFxuICAgICAgICAgICd0ZXhfc3RhcmR1c3QnLFxuICAgICAgICApXG4gICAgICAgIC5zZXREZXB0aCgxNylcbiAgICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpXG4gICAgICAgIC5zZXRUaW50KE1hdGgucmFuZG9tKCkgPCAwLjY1ID8gMHhmZmQ0NjYgOiAweGZmOWYyZSlcbiAgICAgICAgLnNldFNjYWxlKCgwLjU1ICsgTWF0aC5yYW5kb20oKSAqIDAuNDUpICogdGhpcy5zKTtcblxuICAgICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIHNwcml0ZTogZHVzdFNwcixcbiAgICAgICAgdng6IC10aGlzLnNjcm9sbFNwZWVkICogKDEuMjUgKyBNYXRoLnJhbmRvbSgpICogMC40KSAqIHRoaXMucyxcbiAgICAgICAgdnk6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDQyICogdGhpcy5zLFxuICAgICAgICBsaWZlOiAwLFxuICAgICAgICBtYXhMaWZlOiAwLjQyICsgTWF0aC5yYW5kb20oKSAqIDAuMixcbiAgICAgICAgc3RhcnRTY2FsZTogZHVzdFNwci5zY2FsZVgsXG4gICAgICAgIGVuZFNjYWxlOiAwLjA1LFxuICAgICAgICBncmF2aXR5OiAwLFxuICAgICAgICBzcGluOiAwLFxuICAgICAgICBiYXNlQWxwaGE6IDAuOSxcbiAgICAgIH0pO1xuXG4gICAgICAvLyAzLiBFbG9uZ2F0ZWQgaGlnaC1zcGVlZCBnb2xkZW4gc3RyZWFrIHBhcnRpY2xlc1xuICAgICAgY29uc3Qgc3RyZWFrU3ByID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKFxuICAgICAgICAgIHRoaXMuY3VycmVudFNsZWlnaFggLSAoNDIgKyBNYXRoLnJhbmRvbSgpICogMjApICogdGhpcy5zLFxuICAgICAgICAgIHRoaXMuc2xlaWdoWSArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDM2ICogdGhpcy5zLFxuICAgICAgICAgICd0ZXhfc3RyZWFrJyxcbiAgICAgICAgKVxuICAgICAgICAuc2V0RGVwdGgoMTcpXG4gICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgICAuc2V0VGludChNYXRoLnJhbmRvbSgpIDwgMC41ID8gMHhmZmU0ODQgOiAweGZmYjMzOClcbiAgICAgICAgLnNldFNjYWxlKCgwLjc1ICsgTWF0aC5yYW5kb20oKSAqIDAuNykgKiB0aGlzLnMsICgwLjQ1ICsgTWF0aC5yYW5kb20oKSAqIDAuNCkgKiB0aGlzLnMpO1xuXG4gICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBzdHJlYWtTcHIsXG4gICAgICAgIHZ4OiAtdGhpcy5zY3JvbGxTcGVlZCAqICgyLjE1ICsgTWF0aC5yYW5kb20oKSAqIDAuNikgKiB0aGlzLnMsXG4gICAgICAgIHZ5OiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxOCAqIHRoaXMucyxcbiAgICAgICAgbGlmZTogMCxcbiAgICAgICAgbWF4TGlmZTogMC4yMiArIE1hdGgucmFuZG9tKCkgKiAwLjE0LFxuICAgICAgICBzdGFydFNjYWxlOiBzdHJlYWtTcHIuc2NhbGVYLFxuICAgICAgICBlbmRTY2FsZTogMC4yNSAqIHRoaXMucyxcbiAgICAgICAgZ3Jhdml0eTogMCxcbiAgICAgICAgc3BpbjogMCxcbiAgICAgICAgYmFzZUFscGhhOiAwLjg4LFxuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gTm9ybWFsIGZlc3RpdmUgc3BhcmtsZSB0cmFpbFxuICAgIGNvbnN0IHRpbnQgPVxuICAgICAgdGhpcy5zaGllbGRSZW1haW5pbmcgPiAwID8gMHg3MGU1ZmYgOiBNYXRoLnJhbmRvbSgpIDwgMC42NSA/IDB4ZmZkOTY2IDogMHhmZmZmZmY7XG5cbiAgICBjb25zdCBzcHIgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKFxuICAgICAgICB0aGlzLmN1cnJlbnRTbGVpZ2hYIC0gNDYgKiB0aGlzLnMgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxNCAqIHRoaXMucyxcbiAgICAgICAgdGhpcy5zbGVpZ2hZICsgMTIgKiB0aGlzLnMgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxNCAqIHRoaXMucyxcbiAgICAgICAgJ3RleF9zcGFya2xlJyxcbiAgICAgIClcbiAgICAgIC5zZXREZXB0aCgxNylcbiAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgLnNldFRpbnQodGludClcbiAgICAgIC5zZXRTY2FsZSgoMC4yNiArIE1hdGgucmFuZG9tKCkgKiAwLjI0KSAqIHRoaXMucyk7XG5cbiAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgIHNwcml0ZTogc3ByLFxuICAgICAgdng6IC10aGlzLnNjcm9sbFNwZWVkICogMC41NSAqIHRoaXMucyxcbiAgICAgIHZ5OiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAyNiAqIHRoaXMucyxcbiAgICAgIGxpZmU6IDAsXG4gICAgICBtYXhMaWZlOiAwLjQyICsgTWF0aC5yYW5kb20oKSAqIDAuMixcbiAgICAgIHN0YXJ0U2NhbGU6IHNwci5zY2FsZVgsXG4gICAgICBlbmRTY2FsZTogMC4wMixcbiAgICAgIGdyYXZpdHk6IDEwICogdGhpcy5zLFxuICAgICAgc3BpbjogMyxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlVHVyYm9BZnRlcmltYWdlcyhkdDogbnVtYmVyLCBlZmZlY3RpdmVTcGVlZDogbnVtYmVyLCB0dXJib0FjdGl2ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIGlmICh0dXJib0FjdGl2ZSkge1xuICAgICAgdGhpcy5hZnRlcmltYWdlVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5hZnRlcmltYWdlVGltZXIgPD0gMCAmJiB0aGlzLnR1cmJvQWZ0ZXJpbWFnZXMubGVuZ3RoIDwgMTApIHtcbiAgICAgICAgdGhpcy5hZnRlcmltYWdlVGltZXIgPSAwLjAzMjtcbiAgICAgICAgY29uc3QgZ2hvc3QgPSB0aGlzLmFkZFxuICAgICAgICAgIC5pbWFnZSh0aGlzLmN1cnJlbnRTbGVpZ2hYIC0gNiAqIHRoaXMucywgdGhpcy5zbGVpZ2hZLCAnc2xlaWdoJylcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgICAgIC5zZXREZXB0aCgxNylcbiAgICAgICAgICAuc2V0Um90YXRpb24odGhpcy5zbGVpZ2gucm90YXRpb24pXG4gICAgICAgICAgLnNldFNjYWxlKHRoaXMuc2xlaWdoLnNjYWxlWCAqIDEuMDcsIHRoaXMuc2xlaWdoLnNjYWxlWSAqIDAuOTYpXG4gICAgICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpXG4gICAgICAgICAgLnNldFRpbnQodGhpcy50dXJib0FmdGVyaW1hZ2VzLmxlbmd0aCAlIDIgPT09IDAgPyAweGZmZDQ2NiA6IDB4ZmZhNzI2KVxuICAgICAgICAgIC5zZXRBbHBoYSgwLjQ2KTtcblxuICAgICAgICB0aGlzLnR1cmJvQWZ0ZXJpbWFnZXMucHVzaCh7XG4gICAgICAgICAgc3ByaXRlOiBnaG9zdCxcbiAgICAgICAgICBsaWZlOiAwLFxuICAgICAgICAgIG1heExpZmU6IDAuMjUsXG4gICAgICAgICAgc3RhcnRBbHBoYTogMC40NixcbiAgICAgICAgICB2eDogLWVmZmVjdGl2ZVNwZWVkICogMC40OCxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMudHVyYm9BZnRlcmltYWdlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgYWkgPSB0aGlzLnR1cmJvQWZ0ZXJpbWFnZXNbaV07XG4gICAgICBhaS5saWZlICs9IGR0O1xuICAgICAgaWYgKGFpLmxpZmUgPj0gYWkubWF4TGlmZSkge1xuICAgICAgICBhaS5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnR1cmJvQWZ0ZXJpbWFnZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHQgPSBhaS5saWZlIC8gYWkubWF4TGlmZTtcbiAgICAgIGFpLnNwcml0ZS54ICs9IGFpLnZ4ICogZHQ7XG4gICAgICBhaS5zcHJpdGUuc2V0QWxwaGEoYWkuc3RhcnRBbHBoYSAqICgxIC0gdCkgKiAoMSAtIHQpKTtcbiAgICAgIGFpLnNwcml0ZS5zY2FsZVggKz0gZHQgKiAwLjE0ICogdGhpcy5zO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1R1cmJvQXVyYSgpOiB2b2lkIHtcbiAgICB0aGlzLnR1cmJvQXVyYS5jbGVhcigpO1xuICAgIGlmICh0aGlzLnR1cmJvUmVtYWluaW5nIDw9IDApIHJldHVybjtcblxuICAgIGNvbnN0IHB1bHNlID0gMSArIE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiAyNCkgKiAwLjA4O1xuICAgIGNvbnN0IGN4ID0gdGhpcy5jdXJyZW50U2xlaWdoWDtcbiAgICBjb25zdCBjeSA9IHRoaXMuc2xlaWdoWTtcblxuICAgIC8vIFRhcGVyaW5nIGdvbGRlbiBtb3Rpb24tYmx1ciBzbGlwc3RyZWFtIHJpYmJvbnMgdHJhaWxpbmcgYmVoaW5kIHNsZWlnaFxuICAgIGNvbnN0IHRhaWxMZW4gPSAxOTUgKiB0aGlzLnMgKiBwdWxzZTtcbiAgICB0aGlzLnR1cmJvQXVyYS5maWxsU3R5bGUoMHhmZmFhMmIsIDAuMik7XG4gICAgdGhpcy50dXJib0F1cmEuYmVnaW5QYXRoKCk7XG4gICAgdGhpcy50dXJib0F1cmEubW92ZVRvKGN4IC0gMTAgKiB0aGlzLnMsIGN5IC0gMjggKiB0aGlzLnMpO1xuICAgIHRoaXMudHVyYm9BdXJhLmxpbmVUbyhjeCAtIHRhaWxMZW4sIGN5IC0gNiAqIHRoaXMucyk7XG4gICAgdGhpcy50dXJib0F1cmEubGluZVRvKGN4IC0gdGFpbExlbiwgY3kgKyA2ICogdGhpcy5zKTtcbiAgICB0aGlzLnR1cmJvQXVyYS5saW5lVG8oY3ggLSAxMCAqIHRoaXMucywgY3kgKyAyOCAqIHRoaXMucyk7XG4gICAgdGhpcy50dXJib0F1cmEuY2xvc2VQYXRoKCk7XG4gICAgdGhpcy50dXJib0F1cmEuZmlsbFBhdGgoKTtcblxuICAgIHRoaXMudHVyYm9BdXJhLmZpbGxTdHlsZSgweGZmZjBhOCwgMC4yMik7XG4gICAgdGhpcy50dXJib0F1cmEuYmVnaW5QYXRoKCk7XG4gICAgdGhpcy50dXJib0F1cmEubW92ZVRvKGN4IC0gNCAqIHRoaXMucywgY3kgLSAxNSAqIHRoaXMucyk7XG4gICAgdGhpcy50dXJib0F1cmEubGluZVRvKGN4IC0gdGFpbExlbiAqIDAuNzgsIGN5IC0gMiAqIHRoaXMucyk7XG4gICAgdGhpcy50dXJib0F1cmEubGluZVRvKGN4IC0gdGFpbExlbiAqIDAuNzgsIGN5ICsgMiAqIHRoaXMucyk7XG4gICAgdGhpcy50dXJib0F1cmEubGluZVRvKGN4IC0gNCAqIHRoaXMucywgY3kgKyAxNSAqIHRoaXMucyk7XG4gICAgdGhpcy50dXJib0F1cmEuY2xvc2VQYXRoKCk7XG4gICAgdGhpcy50dXJib0F1cmEuZmlsbFBhdGgoKTtcblxuICAgIC8vIEJsYXppbmcgZ29sZGVuIHNsaXBzdHJlYW0gYXVyYSBhcm91bmQgcmVpbmRlZXIgJiBzbGVpZ2hcbiAgICB0aGlzLnR1cmJvQXVyYS5maWxsU3R5bGUoMHhmZmFhMmIsIDAuMjQpO1xuICAgIHRoaXMudHVyYm9BdXJhLmZpbGxFbGxpcHNlKGN4ICsgOCAqIHRoaXMucywgY3ksIDE4NiAqIHRoaXMucyAqIHB1bHNlLCA4MCAqIHRoaXMucyAqIHB1bHNlKTtcbiAgICB0aGlzLnR1cmJvQXVyYS5maWxsU3R5bGUoMHhmZmU4ODUsIDAuMyk7XG4gICAgdGhpcy50dXJib0F1cmEuZmlsbEVsbGlwc2UoY3ggKyAxOCAqIHRoaXMucywgY3ksIDEzOCAqIHRoaXMucyAqIHB1bHNlLCA1NCAqIHRoaXMucyAqIHB1bHNlKTtcblxuICAgIC8vIEFlcm9keW5hbWljIG5vc2Ugc2hvY2stY29uZSBzdHJlYWtzXG4gICAgdGhpcy50dXJib0F1cmEubGluZVN0eWxlKDMuNCAqIHRoaXMucywgMHhmZmY1YzAsIDAuODgpO1xuICAgIHRoaXMudHVyYm9BdXJhLmJlZ2luUGF0aCgpO1xuICAgIHRoaXMudHVyYm9BdXJhLm1vdmVUbyhjeCAtIDYwICogdGhpcy5zLCBjeSAtIDMxICogdGhpcy5zICogcHVsc2UpO1xuICAgIHRoaXMudHVyYm9BdXJhLmxpbmVUbyhjeCArIDc4ICogdGhpcy5zICogcHVsc2UsIGN5KTtcbiAgICB0aGlzLnR1cmJvQXVyYS5saW5lVG8oY3ggLSA2MCAqIHRoaXMucywgY3kgKyAzMSAqIHRoaXMucyAqIHB1bHNlKTtcbiAgICB0aGlzLnR1cmJvQXVyYS5zdHJva2VQYXRoKCk7XG5cbiAgICB0aGlzLnR1cmJvQXVyYS5saW5lU3R5bGUoMi4yICogdGhpcy5zLCAweGZmZDQ2NiwgMC43Mik7XG4gICAgdGhpcy50dXJib0F1cmEuYmVnaW5QYXRoKCk7XG4gICAgdGhpcy50dXJib0F1cmEubW92ZVRvKGN4IC0gNDQgKiB0aGlzLnMsIGN5IC0gMjIgKiB0aGlzLnMgKiBwdWxzZSk7XG4gICAgdGhpcy50dXJib0F1cmEubGluZVRvKGN4ICsgOTAgKiB0aGlzLnMgKiBwdWxzZSwgY3kpO1xuICAgIHRoaXMudHVyYm9BdXJhLmxpbmVUbyhjeCAtIDQ0ICogdGhpcy5zLCBjeSArIDIyICogdGhpcy5zICogcHVsc2UpO1xuICAgIHRoaXMudHVyYm9BdXJhLnN0cm9rZVBhdGgoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1NoaWVsZEJ1YmJsZSgpOiB2b2lkIHtcbiAgICB0aGlzLnNoaWVsZEJ1YmJsZS5jbGVhcigpO1xuICAgIGlmICh0aGlzLnNoaWVsZFJlbWFpbmluZyA8PSAwKSByZXR1cm47XG4gICAgY29uc3QgcHVsc2UgPSAxICsgTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIDgpICogMC4wNTtcbiAgICBjb25zdCByeCA9IDc0ICogdGhpcy5zICogcHVsc2U7XG4gICAgY29uc3QgcnkgPSA0OCAqIHRoaXMucyAqIHB1bHNlO1xuICAgIHRoaXMuc2hpZWxkQnViYmxlLmxpbmVTdHlsZSgzICogdGhpcy5zLCAweDgwZThmZiwgMC44NSk7XG4gICAgdGhpcy5zaGllbGRCdWJibGUuZmlsbFN0eWxlKDB4NDVjNGZmLCAwLjE2KTtcbiAgICB0aGlzLnNoaWVsZEJ1YmJsZS5maWxsRWxsaXBzZSh0aGlzLmN1cnJlbnRTbGVpZ2hYLCB0aGlzLnNsZWlnaFksIHJ4ICogMiwgcnkgKiAyKTtcbiAgICB0aGlzLnNoaWVsZEJ1YmJsZS5zdHJva2VFbGxpcHNlKHRoaXMuY3VycmVudFNsZWlnaFgsIHRoaXMuc2xlaWdoWSwgcnggKiAyLCByeSAqIDIpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVTcGVlZExpbmVzKGR0OiBudW1iZXIsIHR1cmJvQWN0aXZlOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zcGVlZExpbmVzR2Z4LmNsZWFyKCk7XG5cbiAgICBpZiAodHVyYm9BY3RpdmUpIHtcbiAgICAgIC8vIFN1YnRsZSBnb2xkZW4gbW90aW9uLWJsdXIgc3BlZWQgd2FzaCBhbG9uZyB0b3AgJiBib3R0b20gdmlld3BvcnQgZWRnZXNcbiAgICAgIGNvbnN0IGVkZ2VIID0gTWF0aC5yb3VuZCgyOCAqIHRoaXMucyk7XG4gICAgICBjb25zdCBlZGdlQWxwaGEgPSAwLjEgKyBNYXRoLnNpbih0aGlzLnNpbUNsb2NrICogMTgpICogMC4wMztcbiAgICAgIHRoaXMuc3BlZWRMaW5lc0dmeC5maWxsU3R5bGUoMHhmZmM5NGQsIGVkZ2VBbHBoYSk7XG4gICAgICB0aGlzLnNwZWVkTGluZXNHZnguZmlsbFJlY3QoMCwgMCwgdGhpcy52aWV3VywgZWRnZUgpO1xuICAgICAgdGhpcy5zcGVlZExpbmVzR2Z4LmZpbGxSZWN0KDAsIHRoaXMudmlld0ggLSBlZGdlSCwgdGhpcy52aWV3VywgZWRnZUgpO1xuXG4gICAgICBpZiAodGhpcy5zcGVlZExpbmVzLmxlbmd0aCA8IDQwKSB7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICAgICAgY29uc3Qgcm9sbCA9IE1hdGgucmFuZG9tKCk7XG4gICAgICAgICAgdGhpcy5zcGVlZExpbmVzLnB1c2goe1xuICAgICAgICAgICAgeDogdGhpcy52aWV3VyArIE1hdGgucmFuZG9tKCkgKiAxNDAsXG4gICAgICAgICAgICB5OiBNYXRoLnJhbmRvbSgpICogKHRoaXMuZ3JvdW5kWSAtIDE2ICogdGhpcy5zKSxcbiAgICAgICAgICAgIGxlbjogKDEwNSArIE1hdGgucmFuZG9tKCkgKiAyMDApICogdGhpcy5zLFxuICAgICAgICAgICAgc3BlZWQ6ICgxNDUwICsgTWF0aC5yYW5kb20oKSAqIDgyMCkgKiB0aGlzLnMsXG4gICAgICAgICAgICBhbHBoYTogMC4yNiArIE1hdGgucmFuZG9tKCkgKiAwLjUsXG4gICAgICAgICAgICBjb2xvcjogcm9sbCA8IDAuNSA/IDB4ZmZkNDY2IDogcm9sbCA8IDAuNzggPyAweGZmZjhkYyA6IHJvbGwgPCAwLjkgPyAweGZmYTcyNiA6IDB4Y2RmM2ZmLFxuICAgICAgICAgICAgdGhpY2tuZXNzOiAoMS44ICsgTWF0aC5yYW5kb20oKSAqIDIuOCkgKiB0aGlzLnMsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5zcGVlZExpbmVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBsbiA9IHRoaXMuc3BlZWRMaW5lc1tpXTtcbiAgICAgIGxuLnggLT0gbG4uc3BlZWQgKiBkdDtcbiAgICAgIGlmICghdHVyYm9BY3RpdmUpIHtcbiAgICAgICAgbG4uYWxwaGEgLT0gZHQgKiAyLjQ7XG4gICAgICB9XG4gICAgICBpZiAobG4ueCArIGxuLmxlbiA8IC0yNCB8fCBsbi5hbHBoYSA8PSAwLjAyKSB7XG4gICAgICAgIHRoaXMuc3BlZWRMaW5lcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgdGhpcy5zcGVlZExpbmVzR2Z4LmxpbmVTdHlsZShsbi50aGlja25lc3MsIGxuLmNvbG9yLCBsbi5hbHBoYSk7XG4gICAgICB0aGlzLnNwZWVkTGluZXNHZnguYmVnaW5QYXRoKCk7XG4gICAgICB0aGlzLnNwZWVkTGluZXNHZngubW92ZVRvKGxuLngsIGxuLnkpO1xuICAgICAgdGhpcy5zcGVlZExpbmVzR2Z4LmxpbmVUbyhsbi54ICsgbG4ubGVuLCBsbi55KTtcbiAgICAgIHRoaXMuc3BlZWRMaW5lc0dmeC5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVTaG9ja3dhdmVzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmZ4R2Z4LmNsZWFyKCk7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMuc2hvY2t3YXZlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3Qgc3cgPSB0aGlzLnNob2Nrd2F2ZXNbaV07XG4gICAgICBzdy5saWZlICs9IGR0O1xuICAgICAgaWYgKHN3LmxpZmUgPj0gc3cubWF4TGlmZSkge1xuICAgICAgICB0aGlzLnNob2Nrd2F2ZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHQgPSBzdy5saWZlIC8gc3cubWF4TGlmZTtcbiAgICAgIGNvbnN0IHIgPSBQaGFzZXIuTWF0aC5MaW5lYXIoc3cucmFkaXVzLCBzdy5tYXhSYWRpdXMsIDEgLSBNYXRoLnBvdygxIC0gdCwgMykpO1xuICAgICAgY29uc3QgYWxwaGEgPSAoMSAtIHQpICogMC45O1xuICAgICAgdGhpcy5meEdmeC5saW5lU3R5bGUoKDQuNSAtIHQgKiAzKSAqIHRoaXMucywgc3cuY29sb3IsIGFscGhhKTtcbiAgICAgIHRoaXMuZnhHZnguc3Ryb2tlQ2lyY2xlKHN3LngsIHN3LnksIHIpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ290dGFnZXMoZHQ6IG51bWJlciwgZWZmZWN0aXZlU3BlZWQ6IG51bWJlcik6IHZvaWQge1xuICAgIGxldCByaWdodG1vc3RYID0gLTk5OTtcblxuICAgIGZvciAobGV0IGkgPSB0aGlzLmNvdHRhZ2VzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5jb3R0YWdlc1tpXTtcbiAgICAgIGMuc3ByaXRlLnggLT0gZWZmZWN0aXZlU3BlZWQgKiBkdDtcbiAgICAgIHRoaXMuc3luY0NvdHRhZ2VBY2Nlc3NvcmllcyhjKTtcblxuICAgICAgLy8gR2VudGxlIGNoaW1uZXkgc21va2UgcHVmZnNcbiAgICAgIGMuc21va2VUaW1lciAtPSBkdDtcbiAgICAgIGlmIChjLnNtb2tlVGltZXIgPD0gMCkge1xuICAgICAgICBjLnNtb2tlVGltZXIgPSBjLmhhc1RhcmdldCAmJiAhYy5kZWxpdmVyZWQgPyAwLjM4ICsgTWF0aC5yYW5kb20oKSAqIDAuMjUgOiAwLjc1ICsgTWF0aC5yYW5kb20oKSAqIDAuNTtcbiAgICAgICAgY29uc3QgbW91dGggPSB0aGlzLmdldENoaW1uZXlNb3V0aChjKTtcbiAgICAgICAgdGhpcy5zcGF3blNtb2tlUHVmZihtb3V0aC54LCBtb3V0aC55IC0gNiAqIHRoaXMucyk7XG4gICAgICB9XG5cbiAgICAgIGlmIChjLnNwcml0ZS54ID4gcmlnaHRtb3N0WCkgcmlnaHRtb3N0WCA9IGMuc3ByaXRlLng7XG5cbiAgICAgIGlmIChjLnNwcml0ZS54IDwgLTIyMCAqIHRoaXMucykge1xuICAgICAgICBjLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIGMuZ2xvdz8uZGVzdHJveSgpO1xuICAgICAgICBjLmNoZXZyb24/LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5jb3R0YWdlcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU3Bhd24gbmV3IGNvdHRhZ2VzIG9mZiB0aGUgcmlnaHQgZWRnZVxuICAgIGlmIChyaWdodG1vc3RYIDwgdGhpcy52aWV3VyArIDE4MCAqIHRoaXMucykge1xuICAgICAgY29uc3QgZ2FwID0gKDI2NSArIE1hdGgucmFuZG9tKCkgKiAxNDUpICogdGhpcy5zO1xuICAgICAgdGhpcy5zcGF3bkNvdHRhZ2UoTWF0aC5tYXgodGhpcy52aWV3VyArIDEyMCAqIHRoaXMucywgcmlnaHRtb3N0WCArIGdhcCksIHRydWUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlR2lmdHMoZHQ6IG51bWJlciwgZWZmZWN0aXZlU3BlZWQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGdyYXZpdHkgPSA1NjAgKiB0aGlzLnM7XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5naWZ0cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgZyA9IHRoaXMuZ2lmdHNbaV07XG5cbiAgICAgIC8vIEdpZnRzIGN1cnJlbnRseSBjYXJyaWVkIGJ5IGEgZmx5aW5nIGhlbHBlciBlbGYgYXJlIHN0ZWVyZWQgYnkgdGhlIGVsZlxuICAgICAgaWYgKGcuZWxmQ2FycmllZCkge1xuICAgICAgICBnLnNwcml0ZS5yb3RhdGlvbiArPSBnLnJvdFNwZWVkICogMC41ICogZHQ7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBnLnZ5ICs9IGdyYXZpdHkgKiBkdDtcblxuICAgICAgLy8gU3RhciBTaGllbGQgbWFnbmV0aXNtOiBnZW50bHkgY3VydmUgZmFsbGluZyBnaWZ0cyB0b3dhcmQgbmVhcmVzdCBhY3RpdmUgY2hpbW5leSFcbiAgICAgIGlmICh0aGlzLnNoaWVsZFJlbWFpbmluZyA+IDApIHtcbiAgICAgICAgbGV0IGJlc3RNb3V0aDogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG4gICAgICAgIGxldCBiZXN0RGlzdCA9IDE3NSAqIHRoaXMucztcbiAgICAgICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY290dGFnZXMpIHtcbiAgICAgICAgICBpZiAoIWMuaGFzVGFyZ2V0IHx8IGMuZGVsaXZlcmVkKSBjb250aW51ZTtcbiAgICAgICAgICBjb25zdCBtID0gdGhpcy5nZXRDaGltbmV5TW91dGgoYyk7XG4gICAgICAgICAgY29uc3QgZCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oZy5zcHJpdGUueCwgZy5zcHJpdGUueSwgbS54LCBtLnkpO1xuICAgICAgICAgIGlmIChkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgICAgIGJlc3RNb3V0aCA9IG07XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmIChiZXN0TW91dGgpIHtcbiAgICAgICAgICBnLnNwcml0ZS54ID0gUGhhc2VyLk1hdGguTGluZWFyKGcuc3ByaXRlLngsIGJlc3RNb3V0aC54LCBNYXRoLm1pbigxLCBkdCAqIDcpKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBnLnNwcml0ZS54ICs9IChnLnZ4IC0gZWZmZWN0aXZlU3BlZWQgKiAwLjU1KSAqIGR0O1xuICAgICAgZy5zcHJpdGUueSArPSBnLnZ5ICogZHQ7XG4gICAgICBnLnNwcml0ZS5yb3RhdGlvbiArPSBnLnJvdFNwZWVkICogZHQ7XG5cbiAgICAgIC8vIENoZWNrIGRlbGl2ZXJ5IGFnYWluc3QgYWN0aXZlIGNoaW1uZXlzXG4gICAgICBsZXQgZGVsaXZlcmVkID0gZmFsc2U7XG4gICAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jb3R0YWdlcykge1xuICAgICAgICBpZiAoIWMuaGFzVGFyZ2V0IHx8IGMuZGVsaXZlcmVkKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgbW91dGggPSB0aGlzLmdldENoaW1uZXlNb3V0aChjKTtcbiAgICAgICAgY29uc3QgZHggPSBNYXRoLmFicyhnLnNwcml0ZS54IC0gbW91dGgueCk7XG4gICAgICAgIGNvbnN0IGR5ID0gTWF0aC5hYnMoZy5zcHJpdGUueSAtIG1vdXRoLnkpO1xuICAgICAgICBpZiAoZHggPD0gNDQgKiB0aGlzLnMgJiYgZHkgPD0gMzQgKiB0aGlzLnMpIHtcbiAgICAgICAgICB0aGlzLmhhbmRsZUdpZnREZWxpdmVyZWQoYywgbW91dGgueCwgbW91dGgueSk7XG4gICAgICAgICAgZGVsaXZlcmVkID0gdHJ1ZTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoZGVsaXZlcmVkKSB7XG4gICAgICAgIGcuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIGcuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5naWZ0cy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICAvLyBNaXNzZWQgYW5kIGhpdCB0aGUgc25vd3kgZ3JvdW5kXG4gICAgICBpZiAoZy5zcHJpdGUueSA+PSB0aGlzLmdyb3VuZFkgLSA2ICogdGhpcy5zKSB7XG4gICAgICAgIHRoaXMuc3Bhd25CdXJzdChnLnNwcml0ZS54LCB0aGlzLmdyb3VuZFkgLSA2ICogdGhpcy5zLCA3LCBbMHhmZmZmZmYsIDB4Y2NlOGZmXSwgODUpO1xuICAgICAgICBpZiAodGhpcy5jb21ibyA+IDEpIHtcbiAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGcuc3ByaXRlLngsIHRoaXMuZ3JvdW5kWSAtIDM0ICogdGhpcy5zLCAnU1RSRUFLIExPU1QnLCAnI2ZmOWFhMicsIDE2KTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmNvbWJvID0gMTtcbiAgICAgICAgZmVzdGl2ZUF1ZGlvLnBsYXlNaXNzKCk7XG4gICAgICAgIGcuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIGcuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5naWZ0cy5zcGxpY2UoaSwgMSk7XG4gICAgICB9IGVsc2UgaWYgKGcuc3ByaXRlLnggPCAtODAgfHwgZy5zcHJpdGUueCA+IHRoaXMudmlld1cgKyAxMjApIHtcbiAgICAgICAgZy5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgZy5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmdpZnRzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUdpZnREZWxpdmVyZWQoYzogQ290dGFnZUVudGl0eSwgbXg6IG51bWJlciwgbXk6IG51bWJlcik6IHZvaWQge1xuICAgIGMuZGVsaXZlcmVkID0gdHJ1ZTtcbiAgICBjLmdsb3c/LmRlc3Ryb3koKTtcbiAgICBjLmdsb3cgPSBudWxsO1xuICAgIGMuY2hldnJvbj8uZGVzdHJveSgpO1xuICAgIGMuY2hldnJvbiA9IG51bGw7XG5cbiAgICBjb25zdCBwb2ludHMgPSAxMDAgKiB0aGlzLmNvbWJvO1xuICAgIHRoaXMuc2NvcmUgKz0gcG9pbnRzO1xuICAgIHRoaXMuZ2lmdHNEZWxpdmVyZWQgKz0gMTtcbiAgICB0aGlzLmNvbWJvICs9IDE7XG4gICAgaWYgKHRoaXMuY29tYm8gPiB0aGlzLm1heENvbWJvKSB0aGlzLm1heENvbWJvID0gdGhpcy5jb21ibztcblxuICAgIC8vIERlbGl2ZXJpbmcgZ2lmdHMgY2hhcmdlcyBSZWluZGVlciBUdXJibyBCb29zdCBmYXN0ZXIhXG4gICAgaWYgKHRoaXMudHVyYm9SZW1haW5pbmcgPD0gMCkge1xuICAgICAgdGhpcy50dXJib0NoYXJnZSA9IE1hdGgubWluKDEwMCwgdGhpcy50dXJib0NoYXJnZSArIDE4KTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY29yZSA+IHRoaXMuaGlnaFNjb3JlKSB7XG4gICAgICB0aGlzLmhpZ2hTY29yZSA9IHRoaXMuc2NvcmU7XG4gICAgICB2b2lkIHBlcnNpc3RIaWdoU2NvcmUodGhpcy5oaWdoU2NvcmUpO1xuICAgIH1cblxuICAgIGZlc3RpdmVBdWRpby5wbGF5RGVsaXZlcih0aGlzLmNvbWJvIC0gMSk7XG5cbiAgICAvLyBKdWljeSBjb3R0YWdlIHNxdWFzaC1hbmQtc3RyZXRjaCBwb3BcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogYy5zcHJpdGUsXG4gICAgICBzY2FsZVg6IGMuYmFzZVNjYWxlICogMS4xNCxcbiAgICAgIHNjYWxlWTogYy5iYXNlU2NhbGUgKiAwLjg3LFxuICAgICAgZHVyYXRpb246IDkwLFxuICAgICAgeW95bzogdHJ1ZSxcbiAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgIH0pO1xuXG4gICAgLy8gRmVzdGl2ZSBzcGFya2xlIGJ1cnN0ICsgZmxvYXRpbmcgc2NvcmUvY29tYm8gcG9wdXBzXG4gICAgdGhpcy5zcGF3bkJ1cnN0KG14LCBteSAtIDYgKiB0aGlzLnMsIDE4LCBbMHhmZmQ0NjYsIDB4ZmY1ZTYyLCAweDU1ZWZjNCwgMHhmZmZmZmZdLCAxNzUpO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQobXgsIG15IC0gMjQgKiB0aGlzLnMsIGArJHtwb2ludHN9YCwgJyNmZmY0YTMnLCAyNCk7XG4gICAgaWYgKHRoaXMuY29tYm8gLSAxID49IDIpIHtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQobXgsIG15IC0gNTYgKiB0aGlzLnMsIGBDT01CTyB4JHt0aGlzLmNvbWJvIC0gMX0hYCwgJyNmZjlmNDMnLCAyMik7XG4gICAgfVxuXG4gICAgLy8gRXh0cmEgaGFwcHkgY2hpbW5leSBzbW9rZSBwdWZmc1xuICAgIGZvciAobGV0IGsgPSAwOyBrIDwgMzsgaysrKSB7XG4gICAgICB0aGlzLnNwYXduU21va2VQdWZmKG14ICsgKGsgLSAxKSAqIDggKiB0aGlzLnMsIG15IC0gMTAgKiB0aGlzLnMpO1xuICAgIH1cblxuICAgIC8vIENlbGVicmF0ZSBldmVyeSAxMCBzdWNjZXNzZnVsIGdpZnQgZGVsaXZlcmllcyFcbiAgICBpZiAodGhpcy5naWZ0c0RlbGl2ZXJlZCA+IDAgJiYgdGhpcy5naWZ0c0RlbGl2ZXJlZCAlIDEwID09PSAwKSB7XG4gICAgICB0aGlzLnRyaWdnZXJNaWxlc3RvbmVDZWxlYnJhdGlvbih0aGlzLmdpZnRzRGVsaXZlcmVkKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJNaWxlc3RvbmVDZWxlYnJhdGlvbihjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5taWxlc3RvbmVzUmVhY2hlZCArPSAxO1xuXG4gICAgY29uc3QgbWlsZXN0b25lQm9udXMgPSAyNTA7XG4gICAgdGhpcy5zY29yZSArPSBtaWxlc3RvbmVCb251cztcbiAgICBpZiAodGhpcy5zY29yZSA+IHRoaXMuaGlnaFNjb3JlKSB7XG4gICAgICB0aGlzLmhpZ2hTY29yZSA9IHRoaXMuc2NvcmU7XG4gICAgICB2b2lkIHBlcnNpc3RIaWdoU2NvcmUodGhpcy5oaWdoU2NvcmUpO1xuICAgIH1cblxuICAgIGNvbnN0IHRpZXJJbmRleCA9IE1hdGguZmxvb3IoY291bnQgLyAxMCkgLSAxO1xuICAgIGNvbnN0IHRpdGxlcyA9IFtcbiAgICAgIGAke2NvdW50fSBHSUZUUyBERUxJVkVSRUQhYCxcbiAgICAgIGAke2NvdW50fSBHSUZUUyEgSE9MSURBWSBIRVJPIWAsXG4gICAgICBgJHtjb3VudH0gR0lGVFMhIE5PUlRIIFBPTEUgU1RBUiFgLFxuICAgICAgYCR7Y291bnR9IEdJRlRTISBGRVNUSVZFIExFR0VORCFgLFxuICAgIF07XG4gICAgY29uc3Qgc3VidGl0bGVzID0gW1xuICAgICAgYEhPT1JBWSEgSE9MSURBWSBDSEVFUiEgICske21pbGVzdG9uZUJvbnVzfWAsXG4gICAgICBgU0xFSUdIIENSRVcgQ0hFRVJTISAgKyR7bWlsZXN0b25lQm9udXN9YCxcbiAgICAgIGBXSU5URVIgVklMTEFHRSBDRUxFQlJBVEVTISAgKyR7bWlsZXN0b25lQm9udXN9YCxcbiAgICAgIGBVTlNUT1BQQUJMRSBIT0xJREFZIE1BR0lDISAgKyR7bWlsZXN0b25lQm9udXN9YCxcbiAgICBdO1xuICAgIGNvbnN0IHRpdGxlVGV4dCA9IHRpdGxlc1t0aWVySW5kZXggJSB0aXRsZXMubGVuZ3RoXTtcbiAgICBjb25zdCBzdWJUZXh0ID0gc3VidGl0bGVzW3RpZXJJbmRleCAlIHN1YnRpdGxlcy5sZW5ndGhdO1xuXG4gICAgZmVzdGl2ZUF1ZGlvLnBsYXlNaWxlc3RvbmVGYW5mYXJlKCk7XG4gICAgbmF2aWdhdG9yLnZpYnJhdGU/LihbMjAsIDQwLCAyNV0pO1xuXG4gICAgLy8gVXBkYXRlICYgZHJhdyBjZWxlYnJhdG9yeSBiYW5uZXIgcGxhcXVlXG4gICAgY29uc3QgY29tcGFjdCA9IHRoaXMudmlld1cgPCA1NjA7XG4gICAgdGhpcy5taWxlc3RvbmVCYW5uZXJUaXRsZVxuICAgICAgLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMjBweCcgOiAnMjhweCcpXG4gICAgICAuc2V0VGV4dCh0aXRsZVRleHQpXG4gICAgICAuc2V0UG9zaXRpb24oMCwgY29tcGFjdCA/IC05IDogLTExKTtcbiAgICB0aGlzLm1pbGVzdG9uZUJhbm5lclN1YlxuICAgICAgLnNldEZvbnRTaXplKGNvbXBhY3QgPyAnMTIuNXB4JyA6ICcxNS41cHgnKVxuICAgICAgLnNldFRleHQoc3ViVGV4dClcbiAgICAgIC5zZXRQb3NpdGlvbigwLCBjb21wYWN0ID8gMTMgOiAxNyk7XG5cbiAgICBjb25zdCBwbGFxdWVXID0gTWF0aC5taW4oXG4gICAgICB0aGlzLnZpZXdXIC0gMzIsXG4gICAgICBNYXRoLm1heCh0aGlzLm1pbGVzdG9uZUJhbm5lclRpdGxlLndpZHRoLCB0aGlzLm1pbGVzdG9uZUJhbm5lclN1Yi53aWR0aCkgKyAoY29tcGFjdCA/IDQyIDogNjgpLFxuICAgICk7XG4gICAgY29uc3QgcGxhcXVlSCA9IGNvbXBhY3QgPyA2MiA6IDc2O1xuXG4gICAgdGhpcy5taWxlc3RvbmVCYW5uZXJCZy5jbGVhcigpO1xuICAgIC8vIE91dGVyIHdhcm0gZ29sZGVuIGdsb3cgaGFsb1xuICAgIHRoaXMubWlsZXN0b25lQmFubmVyQmcuZmlsbFN0eWxlKDB4ZmZkNDY2LCAwLjIyKTtcbiAgICB0aGlzLm1pbGVzdG9uZUJhbm5lckJnLmZpbGxSb3VuZGVkUmVjdCgtcGxhcXVlVyAvIDIgLSA2LCAtcGxhcXVlSCAvIDIgLSA2LCBwbGFxdWVXICsgMTIsIHBsYXF1ZUggKyAxMiwgMjIpO1xuICAgIC8vIFJpY2ggZmVzdGl2ZSBjcmltc29uL25hdnkgYmFubmVyIGJvZHlcbiAgICB0aGlzLm1pbGVzdG9uZUJhbm5lckJnLmZpbGxTdHlsZSgweDllMWYyNCwgMC45NCk7XG4gICAgdGhpcy5taWxlc3RvbmVCYW5uZXJCZy5maWxsUm91bmRlZFJlY3QoLXBsYXF1ZVcgLyAyLCAtcGxhcXVlSCAvIDIsIHBsYXF1ZVcsIHBsYXF1ZUgsIDE4KTtcbiAgICAvLyBJbm5lciBzdWJ0bGUgZ29sZCB0cmltXG4gICAgdGhpcy5taWxlc3RvbmVCYW5uZXJCZy5saW5lU3R5bGUoMywgMHhmZmQ0NjYsIDAuOTUpO1xuICAgIHRoaXMubWlsZXN0b25lQmFubmVyQmcuc3Ryb2tlUm91bmRlZFJlY3QoLXBsYXF1ZVcgLyAyLCAtcGxhcXVlSCAvIDIsIHBsYXF1ZVcsIHBsYXF1ZUgsIDE4KTtcblxuICAgIC8vIFN0b3AgYW55IHByZXZpb3VzIG1pbGVzdG9uZSBhbmltYXRpb24gY2xlYW5seVxuICAgIHRoaXMuaGlkZU1pbGVzdG9uZUJhbm5lckltbWVkaWF0ZSgpO1xuXG4gICAgY29uc3QgYmFzZVkgPSBNYXRoLm1heCgxMjgsIE1hdGgucm91bmQodGhpcy52aWV3SCAqIDAuMjQpKTtcbiAgICB0aGlzLm1pbGVzdG9uZUJhbm5lckNvbnRhaW5lclxuICAgICAgLnNldFBvc2l0aW9uKHRoaXMudmlld1cgKiAwLjUsIGJhc2VZICsgMTgpXG4gICAgICAuc2V0U2NhbGUoMC40NSlcbiAgICAgIC5zZXRBbHBoYSgwKVxuICAgICAgLnNldFZpc2libGUodHJ1ZSk7XG5cbiAgICB0aGlzLm1pbGVzdG9uZVR3ZWVuID0gdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMubWlsZXN0b25lQmFubmVyQ29udGFpbmVyLFxuICAgICAgeTogYmFzZVksXG4gICAgICBzY2FsZVg6IDEsXG4gICAgICBzY2FsZVk6IDEsXG4gICAgICBhbHBoYTogMSxcbiAgICAgIGR1cmF0aW9uOiAzNjAsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICB9KTtcblxuICAgIHRoaXMubWlsZXN0b25lSGlkZVRpbWVyID0gdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDIxNTAsICgpID0+IHtcbiAgICAgIGlmICghdGhpcy5taWxlc3RvbmVCYW5uZXJDb250YWluZXIpIHJldHVybjtcbiAgICAgIHRoaXMubWlsZXN0b25lVHdlZW4gPSB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiB0aGlzLm1pbGVzdG9uZUJhbm5lckNvbnRhaW5lcixcbiAgICAgICAgeTogYmFzZVkgLSAyNixcbiAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgIHNjYWxlWDogMC45MixcbiAgICAgICAgc2NhbGVZOiAwLjkyLFxuICAgICAgICBkdXJhdGlvbjogNDIwLFxuICAgICAgICBlYXNlOiAnQ3ViaWMuZWFzZUluJyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICAgIHRoaXMubWlsZXN0b25lQmFubmVyQ29udGFpbmVyLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICB9LFxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBTY3JlZW4td2lkZSBmZXN0aXZlIGNvbmZldHRpLCBnb2xkZW4gc3RhcnMsIGFuZCBjZWxlYnJhdG9yeSBzaG9ja3dhdmVcbiAgICB0aGlzLnNwYXduTWlsZXN0b25lQ29uZmV0dGkoKTtcbiAgICB0aGlzLnNob2Nrd2F2ZXMucHVzaCh7XG4gICAgICB4OiB0aGlzLmN1cnJlbnRTbGVpZ2hYLFxuICAgICAgeTogdGhpcy5zbGVpZ2hZLFxuICAgICAgcmFkaXVzOiAxOCAqIHRoaXMucyxcbiAgICAgIG1heFJhZGl1czogMTMwICogdGhpcy5zLFxuICAgICAgbGlmZTogMCxcbiAgICAgIG1heExpZmU6IDAuNSxcbiAgICAgIGNvbG9yOiAweGZmZDQ2NixcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25NaWxlc3RvbmVDb25mZXR0aSgpOiB2b2lkIHtcbiAgICBjb25zdCBjb25mZXR0aUNvbG9ycyA9IFsweGZmNDc1NywgMHgyZWQ1NzMsIDB4ZmZkNDY2LCAweDcwZTVmZiwgMHhmZmZmZmYsIDB4ZmY3ZWI2XTtcbiAgICBjb25zdCBiYW5uZXJZID0gTWF0aC5tYXgoMTI4LCBNYXRoLnJvdW5kKHRoaXMudmlld0ggKiAwLjI0KSk7XG5cbiAgICAvLyBCdXJzdCBjb25mZXR0aSAmIHNwYXJrbGVzIGFyb3VuZCB0aGUgY2VsZWJyYXRvcnkgYmFubmVyIGFuZCBhY3Jvc3MgdGhlIHVwcGVyIHNreVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDI7IGkrKykge1xuICAgICAgY29uc3QgZnJvbUJhbm5lciA9IGkgPCAyMjtcbiAgICAgIGNvbnN0IHN4ID0gZnJvbUJhbm5lclxuICAgICAgICA/IHRoaXMudmlld1cgKiAwLjUgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiBNYXRoLm1pbigzNDAsIHRoaXMudmlld1cgKiAwLjY1KVxuICAgICAgICA6IE1hdGgucmFuZG9tKCkgKiB0aGlzLnZpZXdXO1xuICAgICAgY29uc3Qgc3kgPSBmcm9tQmFubmVyID8gYmFubmVyWSArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDMyIDogMjAgKyBNYXRoLnJhbmRvbSgpICogNjA7XG4gICAgICBjb25zdCBpc1N0YXIgPSBpICUgNCA9PT0gMDtcbiAgICAgIGNvbnN0IHRpbnQgPSBjb25mZXR0aUNvbG9yc1tpICUgY29uZmV0dGlDb2xvcnMubGVuZ3RoXTtcblxuICAgICAgY29uc3Qgc3ByID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHN4LCBzeSwgaXNTdGFyID8gJ3RleF9zcGFya2xlJyA6ICd0ZXhfY29uZmV0dGknKVxuICAgICAgICAuc2V0RGVwdGgoMjcpXG4gICAgICAgIC5zZXRUaW50KHRpbnQpXG4gICAgICAgIC5zZXRTY2FsZSgoaXNTdGFyID8gMC40NSArIE1hdGgucmFuZG9tKCkgKiAwLjQ1IDogMC43NSArIE1hdGgucmFuZG9tKCkgKiAwLjY1KSAqIHRoaXMucyk7XG5cbiAgICAgIGlmIChpc1N0YXIpIHtcbiAgICAgICAgc3ByLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpO1xuICAgICAgfVxuXG4gICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBzcHIsXG4gICAgICAgIHZ4OiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAoZnJvbUJhbm5lciA/IDI0MCA6IDEyMCkgKiB0aGlzLnMsXG4gICAgICAgIHZ5OiAoZnJvbUJhbm5lciA/IC0xMTAgLSBNYXRoLnJhbmRvbSgpICogMTEwIDogNDAgKyBNYXRoLnJhbmRvbSgpICogOTApICogdGhpcy5zLFxuICAgICAgICBsaWZlOiAwLFxuICAgICAgICBtYXhMaWZlOiAxLjU1ICsgTWF0aC5yYW5kb20oKSAqIDAuOSxcbiAgICAgICAgc3RhcnRTY2FsZTogc3ByLnNjYWxlWCxcbiAgICAgICAgZW5kU2NhbGU6IHNwci5zY2FsZVggKiAwLjYsXG4gICAgICAgIGdyYXZpdHk6IDIxMCAqIHRoaXMucyxcbiAgICAgICAgc3BpbjogKE1hdGgucmFuZG9tKCkgPCAwLjUgPyAtMSA6IDEpICogKDUgKyBNYXRoLnJhbmRvbSgpICogOCksXG4gICAgICAgIGRyYWc6IDAuOTc1LFxuICAgICAgICBzd2F5QW1wOiAoMzggKyBNYXRoLnJhbmRvbSgpICogNDQpICogdGhpcy5zLFxuICAgICAgICBzd2F5RnJlcTogNCArIE1hdGgucmFuZG9tKCkgKiAzLjUsXG4gICAgICAgIHBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICAgIGJhc2VBbHBoYTogMSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZmluZE5lYXJlc3RUYXJnZXRDb3R0YWdlKHg6IG51bWJlciwgeTogbnVtYmVyKTogQ290dGFnZUVudGl0eSB8IG51bGwge1xuICAgIGxldCBiZXN0OiBDb3R0YWdlRW50aXR5IHwgbnVsbCA9IG51bGw7XG4gICAgbGV0IGJlc3REaXN0ID0gSW5maW5pdHk7XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY290dGFnZXMpIHtcbiAgICAgIGlmICghYy5oYXNUYXJnZXQgfHwgYy5kZWxpdmVyZWQpIGNvbnRpbnVlO1xuICAgICAgaWYgKGMuc3ByaXRlLnggPCAzMiAqIHRoaXMucyB8fCBjLnNwcml0ZS54ID4gdGhpcy52aWV3VyAtIDI0ICogdGhpcy5zKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IG1vdXRoID0gdGhpcy5nZXRDaGltbmV5TW91dGgoYyk7XG4gICAgICBjb25zdCBkID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih4LCB5LCBtb3V0aC54LCBtb3V0aC55KTtcbiAgICAgIGlmIChkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgYmVzdERpc3QgPSBkO1xuICAgICAgICBiZXN0ID0gYztcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGJlc3Q7XG4gIH1cblxuICBwcml2YXRlIGZpbmRNaXNzZWRHaWZ0Rm9yRWxmKCk6IHsgZ2lmdDogR2lmdEVudGl0eTsgY290dGFnZTogQ290dGFnZUVudGl0eSB9IHwgbnVsbCB7XG4gICAgZm9yIChjb25zdCBnIG9mIHRoaXMuZ2lmdHMpIHtcbiAgICAgIGlmICghZy5hY3RpdmUgfHwgZy5lbGZDbGFpbWVkIHx8IGcuZWxmQ2FycmllZCkgY29udGludWU7XG4gICAgICBpZiAoZy52eSA8IDc1ICogdGhpcy5zKSBjb250aW51ZTtcbiAgICAgIGlmIChnLnNwcml0ZS55IDwgdGhpcy5ncm91bmRZIC0gMTk1ICogdGhpcy5zIHx8IGcuc3ByaXRlLnkgPiB0aGlzLmdyb3VuZFkgLSAxNiAqIHRoaXMucykge1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGlmIChnLnNwcml0ZS54IDwgMjQgKiB0aGlzLnMgfHwgZy5zcHJpdGUueCA+IHRoaXMudmlld1cgLSA0MCAqIHRoaXMucykgY29udGludWU7XG5cbiAgICAgIGNvbnN0IG5lYXJlc3RDb3R0YWdlID0gdGhpcy5maW5kTmVhcmVzdFRhcmdldENvdHRhZ2UoZy5zcHJpdGUueCwgZy5zcHJpdGUueSk7XG4gICAgICBpZiAoIW5lYXJlc3RDb3R0YWdlKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgbW91dGggPSB0aGlzLmdldENoaW1uZXlNb3V0aChuZWFyZXN0Q290dGFnZSk7XG4gICAgICBjb25zdCBkeCA9IE1hdGguYWJzKGcuc3ByaXRlLnggLSBtb3V0aC54KTtcbiAgICAgIGNvbnN0IGR5ID0gZy5zcHJpdGUueSAtIG1vdXRoLnk7XG5cbiAgICAgIC8vIEdpZnQgaXMgYWJvdXQgdG8gbWlzcyBpZiBpdCdzIGhvcml6b250YWxseSB3aWRlIG9mIHRoZSBjaGltbmV5IG9yIGhhcyBkcm9wcGVkIHBhc3QgbW91dGggbGV2ZWxcbiAgICAgIGNvbnN0IGFib3V0VG9NaXNzID0gZHggPiA0OCAqIHRoaXMucyB8fCBkeSA+IDE2ICogdGhpcy5zO1xuICAgICAgaWYgKGFib3V0VG9NaXNzICYmIGR4IDwgMzIwICogdGhpcy5zKSB7XG4gICAgICAgIHJldHVybiB7IGdpZnQ6IGcsIGNvdHRhZ2U6IG5lYXJlc3RDb3R0YWdlIH07XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kUG93ZXJVcEZvckVsZigpOiBQb3dlclVwRW50aXR5IHwgbnVsbCB7XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucG93ZXJ1cHMpIHtcbiAgICAgIGlmIChwLmVsZkNsYWltZWQpIGNvbnRpbnVlO1xuICAgICAgaWYgKHAuc3ByaXRlLnggPCAzNiAqIHRoaXMucyB8fCBwLnNwcml0ZS54ID4gdGhpcy52aWV3VyAtIDQ0ICogdGhpcy5zKSBjb250aW51ZTtcblxuICAgICAgY29uc3QgZHkgPSBNYXRoLmFicyhwLnNwcml0ZS55IC0gdGhpcy5zbGVpZ2hZKTtcbiAgICAgIGNvbnN0IGR4ID0gcC5zcHJpdGUueCAtIHRoaXMuY3VycmVudFNsZWlnaFg7XG4gICAgICAvLyBUYXJnZXQgZGlzdGFudCBwb3dlci11cHMgaGlnaC9sb3cgYXdheSBmcm9tIHNsZWlnaCwgb3Igb25lcyBhYm91dCB0byBzbGlwIHBhc3QgdGhlIHNsZWlnaFxuICAgICAgY29uc3QgaXNEaXN0YW50VmVydGljYWwgPSBkeCA+IDQwICogdGhpcy5zICYmIGR4IDwgdGhpcy52aWV3VyAqIDAuNjIgJiYgZHkgPiA5NSAqIHRoaXMucztcbiAgICAgIGNvbnN0IGlzU2xpcHBpbmdQYXN0ID0gZHggPD0gNDAgKiB0aGlzLnMgJiYgZHggPiAtOTUgKiB0aGlzLnMgJiYgZHkgPiA0NSAqIHRoaXMucztcbiAgICAgIGlmIChpc0Rpc3RhbnRWZXJ0aWNhbCB8fCBpc1NsaXBwaW5nUGFzdCkge1xuICAgICAgICByZXR1cm4gcDtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUhlbHBlckVsdmVzKGR0OiBudW1iZXIsIGVmZmVjdGl2ZVNwZWVkOiBudW1iZXIsIHR1cmJvQWN0aXZlOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgYmFzZVNjYWxlID0gMC4xNzUgKiB0aGlzLnM7XG5cbiAgICBmb3IgKGNvbnN0IGVsZiBvZiB0aGlzLmhlbHBlckVsdmVzKSB7XG4gICAgICBjb25zdCBmb3JtYXRpb25YID1cbiAgICAgICAgdGhpcy5jdXJyZW50U2xlaWdoWCArIChlbGYub2Zmc2V0WCAtICh0dXJib0FjdGl2ZSA/IDIyIDogMCkpICogdGhpcy5zO1xuICAgICAgY29uc3QgYm9iID0gTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIDQuNiArIGVsZi5waGFzZSkgKiAxMCAqIHRoaXMucztcbiAgICAgIGNvbnN0IGZvcm1hdGlvblkgPSBQaGFzZXIuTWF0aC5DbGFtcChcbiAgICAgICAgdGhpcy5zbGVpZ2hZICsgZWxmLm9mZnNldFkgKiB0aGlzLnMgKyBib2IsXG4gICAgICAgIHRoaXMubWluU2xlaWdoWSAtIDEyICogdGhpcy5zLFxuICAgICAgICB0aGlzLm1heFNsZWlnaFkgKyAxOCAqIHRoaXMucyxcbiAgICAgICk7XG5cbiAgICAgIC8vIE9uIHRpdGxlIHNjcmVlbiwgZWx2ZXMgc2ltcGx5IGNydWlzZSBpbiBib3VuY3kgZm9ybWF0aW9uIGJlaGluZCB0aGUgc2xlaWdoXG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgICBlbGYueCA9IFBoYXNlci5NYXRoLkxpbmVhcihlbGYueCwgZm9ybWF0aW9uWCwgTWF0aC5taW4oMSwgZHQgKiA4KSk7XG4gICAgICAgIGVsZi55ID0gUGhhc2VyLk1hdGguTGluZWFyKGVsZi55LCBmb3JtYXRpb25ZLCBNYXRoLm1pbigxLCBkdCAqIDgpKTtcbiAgICAgICAgZWxmLnNwcml0ZVxuICAgICAgICAgIC5zZXRQb3NpdGlvbihlbGYueCwgZWxmLnkpXG4gICAgICAgICAgLnNldFNjYWxlKGJhc2VTY2FsZSwgYmFzZVNjYWxlICogKDEgKyBNYXRoLnNpbih0aGlzLnNpbUNsb2NrICogMTQgKyBlbGYucGhhc2UpICogMC4wNCkpXG4gICAgICAgICAgLnNldFJvdGF0aW9uKE1hdGguY29zKHRoaXMuc2ltQ2xvY2sgKiA0LjYgKyBlbGYucGhhc2UpICogMC4wOSlcbiAgICAgICAgICAuc2V0RmxpcFgoZmFsc2UpO1xuICAgICAgICBlbGYuZ2xvdy5zZXRQb3NpdGlvbihlbGYueCwgZWxmLnkpLnNldFNjYWxlKDAuNDIgKiB0aGlzLnMpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgaWYgKGVsZi5jb29sZG93biA+IDApIHtcbiAgICAgICAgZWxmLmNvb2xkb3duID0gTWF0aC5tYXgoMCwgZWxmLmNvb2xkb3duIC0gZHQpO1xuICAgICAgfVxuXG4gICAgICBsZXQgZGVzaXJlZFggPSBmb3JtYXRpb25YO1xuICAgICAgbGV0IGRlc2lyZWRZID0gZm9ybWF0aW9uWTtcbiAgICAgIGxldCBtb3ZlU3BlZWQgPSA1MjAgKiB0aGlzLnM7XG5cbiAgICAgIGlmIChlbGYuc3RhdGUgPT09ICdmb3JtYXRpb24nKSB7XG4gICAgICAgIC8vIFNwcmluZy1mb2xsb3cgc21vb3RobHkgaW4gYm91bmN5IGZvcm1hdGlvblxuICAgICAgICBjb25zdCBwcmV2WCA9IGVsZi54O1xuICAgICAgICBjb25zdCBwcmV2WSA9IGVsZi55O1xuICAgICAgICBlbGYueCA9IFBoYXNlci5NYXRoLkxpbmVhcihlbGYueCwgZm9ybWF0aW9uWCwgTWF0aC5taW4oMSwgZHQgKiA3LjUpKTtcbiAgICAgICAgZWxmLnkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoZWxmLnksIGZvcm1hdGlvblksIE1hdGgubWluKDEsIGR0ICogNy41KSk7XG4gICAgICAgIGVsZi52eCA9IChlbGYueCAtIHByZXZYKSAvIE1hdGgubWF4KDAuMDAxLCBkdCk7XG4gICAgICAgIGVsZi52eSA9IChlbGYueSAtIHByZXZZKSAvIE1hdGgubWF4KDAuMDAxLCBkdCk7XG5cbiAgICAgICAgLy8gV2hlbiByZWFkeSwgY2hlY2sgZm9yIGEgbWlzc2VkIGdpZnQgdG8gcmVzY3VlIG9yIGEgZGlzdGFudCBwb3dlci11cCB0byBmZXRjaFxuICAgICAgICBpZiAoZWxmLmNvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICBjb25zdCBtaXNzZWQgPSB0aGlzLmZpbmRNaXNzZWRHaWZ0Rm9yRWxmKCk7XG4gICAgICAgICAgaWYgKG1pc3NlZCkge1xuICAgICAgICAgICAgbWlzc2VkLmdpZnQuZWxmQ2xhaW1lZCA9IHRydWU7XG4gICAgICAgICAgICBlbGYudGFyZ2V0R2lmdCA9IG1pc3NlZC5naWZ0O1xuICAgICAgICAgICAgZWxmLnRhcmdldENvdHRhZ2UgPSBtaXNzZWQuY290dGFnZTtcbiAgICAgICAgICAgIGVsZi5zdGF0ZSA9ICdjYXRjaGluZ19naWZ0JztcbiAgICAgICAgICAgIGZlc3RpdmVBdWRpby5wbGF5RWxmQ2hpbWUoKTtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25CdXJzdChlbGYueCwgZWxmLnksIDgsIFsweDliZmZkNiwgMHhmZmQ0NjYsIDB4ZmZmZmZmXSwgMTEwKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc3QgcCA9IHRoaXMuZmluZFBvd2VyVXBGb3JFbGYoKTtcbiAgICAgICAgICAgIGlmIChwKSB7XG4gICAgICAgICAgICAgIHAuZWxmQ2xhaW1lZCA9IHRydWU7XG4gICAgICAgICAgICAgIGVsZi50YXJnZXRQb3dlclVwID0gcDtcbiAgICAgICAgICAgICAgZWxmLnN0YXRlID0gJ2ZldGNoaW5nX3Bvd2VydXAnO1xuICAgICAgICAgICAgICBmZXN0aXZlQXVkaW8ucGxheUVsZkNoaW1lKCk7XG4gICAgICAgICAgICAgIHRoaXMuc3Bhd25CdXJzdChlbGYueCwgZWxmLnksIDgsIFsweDcwZTVmZiwgMHhmZmQ0NjYsIDB4ZmZmZmZmXSwgMTEwKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZWxmLnN0YXRlID09PSAnY2F0Y2hpbmdfZ2lmdCcpIHtcbiAgICAgICAgY29uc3QgZyA9IGVsZi50YXJnZXRHaWZ0O1xuICAgICAgICBpZiAoIWcgfHwgIWcuYWN0aXZlIHx8ICF0aGlzLmdpZnRzLmluY2x1ZGVzKGcpKSB7XG4gICAgICAgICAgZWxmLnRhcmdldEdpZnQgPSBudWxsO1xuICAgICAgICAgIGVsZi50YXJnZXRDb3R0YWdlID0gbnVsbDtcbiAgICAgICAgICBlbGYuc3RhdGUgPSAncmV0dXJuaW5nJztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBkZXNpcmVkWCA9IGcuc3ByaXRlLng7XG4gICAgICAgICAgZGVzaXJlZFkgPSBnLnNwcml0ZS55O1xuICAgICAgICAgIG1vdmVTcGVlZCA9IDgyMCAqIHRoaXMucztcbiAgICAgICAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihlbGYueCwgZWxmLnksIGRlc2lyZWRYLCBkZXNpcmVkWSk7XG5cbiAgICAgICAgICAvLyBDdXNoaW9uIHRoZSBnaWZ0J3MgZmFsbCBzbGlnaHRseSB3aGVuIHRoZSBlbGYgaXMgY2xvc2luZyBpbiBmb3IgdGhlIGNhdGNoXG4gICAgICAgICAgaWYgKGRpc3QgPCA4NSAqIHRoaXMucyAmJiBnLnNwcml0ZS55ID4gdGhpcy5ncm91bmRZIC0gNDIgKiB0aGlzLnMpIHtcbiAgICAgICAgICAgIGcudnkgPSBNYXRoLm1pbihnLnZ5LCAyMCAqIHRoaXMucyk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgaWYgKGRpc3QgPD0gMzggKiB0aGlzLnMpIHtcbiAgICAgICAgICAgIGcuZWxmQ2FycmllZCA9IHRydWU7XG4gICAgICAgICAgICBnLnZ4ID0gMDtcbiAgICAgICAgICAgIGcudnkgPSAwO1xuICAgICAgICAgICAgdGhpcy5zcGF3bkJ1cnN0KGcuc3ByaXRlLngsIGcuc3ByaXRlLnksIDEyLCBbMHg5YmZmZDYsIDB4ZmZkNDY2LCAweGZmZmZmZl0sIDE0MCk7XG4gICAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGVsZi54LCBlbGYueSAtIDI0ICogdGhpcy5zLCAnRUxGIFNBVkUhJywgJyM5YmZmZDYnLCAxOCk7XG4gICAgICAgICAgICBmZXN0aXZlQXVkaW8ucGxheUVsZkNoaW1lKCk7XG5cbiAgICAgICAgICAgIC8vIFJlZnJlc2ggbmVhcmVzdCB0YXJnZXQgY2hpbW5leVxuICAgICAgICAgICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5maW5kTmVhcmVzdFRhcmdldENvdHRhZ2UoZWxmLngsIGVsZi55KTtcbiAgICAgICAgICAgIGlmICh0YXJnZXQpIHtcbiAgICAgICAgICAgICAgZWxmLnRhcmdldENvdHRhZ2UgPSB0YXJnZXQ7XG4gICAgICAgICAgICAgIGVsZi5zdGF0ZSA9ICdkZWxpdmVyaW5nX2dpZnQnO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgLy8gTm8gdGFyZ2V0IGNoaW1uZXkgbGVmdDogc3BhcmtsZSBwb3AgJiByZXR1cm5cbiAgICAgICAgICAgICAgZy5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgY29uc3QgZ0lkeCA9IHRoaXMuZ2lmdHMuaW5kZXhPZihnKTtcbiAgICAgICAgICAgICAgaWYgKGdJZHggIT09IC0xKSB0aGlzLmdpZnRzLnNwbGljZShnSWR4LCAxKTtcbiAgICAgICAgICAgICAgZy5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICAgICAgICBlbGYudGFyZ2V0R2lmdCA9IG51bGw7XG4gICAgICAgICAgICAgIGVsZi50YXJnZXRDb3R0YWdlID0gbnVsbDtcbiAgICAgICAgICAgICAgZWxmLmNvb2xkb3duID0gNC41O1xuICAgICAgICAgICAgICBlbGYuc3RhdGUgPSAncmV0dXJuaW5nJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5zdGVlckVsZlRvd2FyZChlbGYsIGRlc2lyZWRYLCBkZXNpcmVkWSwgbW92ZVNwZWVkLCBkdCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGVsZi5zdGF0ZSA9PT0gJ2RlbGl2ZXJpbmdfZ2lmdCcpIHtcbiAgICAgICAgY29uc3QgZyA9IGVsZi50YXJnZXRHaWZ0O1xuICAgICAgICBsZXQgYyA9IGVsZi50YXJnZXRDb3R0YWdlO1xuICAgICAgICBpZiAoIWcgfHwgIWcuYWN0aXZlIHx8ICF0aGlzLmdpZnRzLmluY2x1ZGVzKGcpKSB7XG4gICAgICAgICAgZWxmLnRhcmdldEdpZnQgPSBudWxsO1xuICAgICAgICAgIGVsZi50YXJnZXRDb3R0YWdlID0gbnVsbDtcbiAgICAgICAgICBlbGYuc3RhdGUgPSAncmV0dXJuaW5nJztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpZiAoIWMgfHwgYy5kZWxpdmVyZWQgfHwgIXRoaXMuY290dGFnZXMuaW5jbHVkZXMoYykpIHtcbiAgICAgICAgICAgIGMgPSB0aGlzLmZpbmROZWFyZXN0VGFyZ2V0Q290dGFnZShlbGYueCwgZWxmLnkpO1xuICAgICAgICAgICAgZWxmLnRhcmdldENvdHRhZ2UgPSBjO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoIWMpIHtcbiAgICAgICAgICAgIGcuZWxmQ2FycmllZCA9IGZhbHNlO1xuICAgICAgICAgICAgZy5lbGZDbGFpbWVkID0gZmFsc2U7XG4gICAgICAgICAgICBlbGYudGFyZ2V0R2lmdCA9IG51bGw7XG4gICAgICAgICAgICBlbGYuY29vbGRvd24gPSA0LjA7XG4gICAgICAgICAgICBlbGYuc3RhdGUgPSAncmV0dXJuaW5nJztcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc3QgbW91dGggPSB0aGlzLmdldENoaW1uZXlNb3V0aChjKTtcbiAgICAgICAgICAgIGRlc2lyZWRYID0gbW91dGgueDtcbiAgICAgICAgICAgIGRlc2lyZWRZID0gbW91dGgueSAtIDEyICogdGhpcy5zO1xuICAgICAgICAgICAgbW92ZVNwZWVkID0gTWF0aC5tYXgoODYwICogdGhpcy5zLCBlZmZlY3RpdmVTcGVlZCAqIDEuNDUpO1xuICAgICAgICAgICAgdGhpcy5zdGVlckVsZlRvd2FyZChlbGYsIGRlc2lyZWRYLCBkZXNpcmVkWSwgbW92ZVNwZWVkLCBkdCk7XG5cbiAgICAgICAgICAgIC8vIEtlZXAgY2FycmllZCBnaWZ0IHR1Y2tlZCByaWdodCBpbiBmcm9udCBvZiB0aGUgZWxmXG4gICAgICAgICAgICBjb25zdCBmYWNpbmdEaXIgPSBlbGYudnggPCAtMzAgPyAtMSA6IDE7XG4gICAgICAgICAgICBnLnNwcml0ZS5zZXRQb3NpdGlvbihlbGYueCArIGZhY2luZ0RpciAqIDE2ICogdGhpcy5zLCBlbGYueSArIDggKiB0aGlzLnMpO1xuXG4gICAgICAgICAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihlbGYueCwgZWxmLnksIGRlc2lyZWRYLCBkZXNpcmVkWSk7XG4gICAgICAgICAgICBpZiAoZGlzdCA8PSAzNCAqIHRoaXMucykge1xuICAgICAgICAgICAgICB0aGlzLmhhbmRsZUdpZnREZWxpdmVyZWQoYywgbW91dGgueCwgbW91dGgueSk7XG4gICAgICAgICAgICAgIHRoaXMuZWxmQXNzaXN0cyArPSAxO1xuICAgICAgICAgICAgICB0aGlzLnNwYXduQnVyc3QobW91dGgueCwgbW91dGgueSAtIDEwICogdGhpcy5zLCAxNCwgWzB4OWJmZmQ2LCAweGZmZDQ2NiwgMHhmZmZmZmZdLCAxNjUpO1xuICAgICAgICAgICAgICBnLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgICBjb25zdCBnSWR4ID0gdGhpcy5naWZ0cy5pbmRleE9mKGcpO1xuICAgICAgICAgICAgICBpZiAoZ0lkeCAhPT0gLTEpIHRoaXMuZ2lmdHMuc3BsaWNlKGdJZHgsIDEpO1xuICAgICAgICAgICAgICBnLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgICAgICAgIGVsZi50YXJnZXRHaWZ0ID0gbnVsbDtcbiAgICAgICAgICAgICAgZWxmLnRhcmdldENvdHRhZ2UgPSBudWxsO1xuICAgICAgICAgICAgICBlbGYuY29vbGRvd24gPSA2LjU7XG4gICAgICAgICAgICAgIGVsZi5zdGF0ZSA9ICdyZXR1cm5pbmcnO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChlbGYuc3RhdGUgPT09ICdmZXRjaGluZ19wb3dlcnVwJykge1xuICAgICAgICBjb25zdCBwID0gZWxmLnRhcmdldFBvd2VyVXA7XG4gICAgICAgIGNvbnN0IHBJZHggPSBwID8gdGhpcy5wb3dlcnVwcy5pbmRleE9mKHApIDogLTE7XG4gICAgICAgIGlmICghcCB8fCBwSWR4ID09PSAtMSkge1xuICAgICAgICAgIGVsZi50YXJnZXRQb3dlclVwID0gbnVsbDtcbiAgICAgICAgICBlbGYuc3RhdGUgPSAncmV0dXJuaW5nJztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBkZXNpcmVkWCA9IHAuc3ByaXRlLng7XG4gICAgICAgICAgZGVzaXJlZFkgPSBwLnNwcml0ZS55O1xuICAgICAgICAgIG1vdmVTcGVlZCA9IDc5MCAqIHRoaXMucztcbiAgICAgICAgICB0aGlzLnN0ZWVyRWxmVG93YXJkKGVsZiwgZGVzaXJlZFgsIGRlc2lyZWRZLCBtb3ZlU3BlZWQsIGR0KTtcblxuICAgICAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKGVsZi54LCBlbGYueSwgZGVzaXJlZFgsIGRlc2lyZWRZKTtcbiAgICAgICAgICBpZiAoZGlzdCA8PSA0MCAqIHRoaXMucykge1xuICAgICAgICAgICAgdGhpcy5jb2xsZWN0UG93ZXJVcChwLCBwSWR4LCB0cnVlKTtcbiAgICAgICAgICAgIHRoaXMuZWxmQXNzaXN0cyArPSAxO1xuICAgICAgICAgICAgZWxmLnRhcmdldFBvd2VyVXAgPSBudWxsO1xuICAgICAgICAgICAgZWxmLmNvb2xkb3duID0gNi41O1xuICAgICAgICAgICAgZWxmLnN0YXRlID0gJ3JldHVybmluZyc7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGVsZi5zdGF0ZSA9PT0gJ3JldHVybmluZycpIHtcbiAgICAgICAgbW92ZVNwZWVkID0gNzAwICogdGhpcy5zO1xuICAgICAgICB0aGlzLnN0ZWVyRWxmVG93YXJkKGVsZiwgZm9ybWF0aW9uWCwgZm9ybWF0aW9uWSwgbW92ZVNwZWVkLCBkdCk7XG4gICAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKGVsZi54LCBlbGYueSwgZm9ybWF0aW9uWCwgZm9ybWF0aW9uWSk7XG4gICAgICAgIGlmIChkaXN0IDw9IDI0ICogdGhpcy5zKSB7XG4gICAgICAgICAgZWxmLnN0YXRlID0gJ2Zvcm1hdGlvbic7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gU3luYyBlbGYgc3ByaXRlIHZpc3VhbHMsIHBsYXlmdWwgd2luZyBmbHV0dGVyICYgZmFpcnktZHVzdCB0cmFpbFxuICAgICAgY29uc3QgaXNEYXJ0aW5nID0gZWxmLnN0YXRlICE9PSAnZm9ybWF0aW9uJztcbiAgICAgIGNvbnN0IGZsdXR0ZXIgPSAxICsgTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIChpc0RhcnRpbmcgPyAyNCA6IDE0KSArIGVsZi5waGFzZSkgKiAwLjA2O1xuICAgICAgY29uc3QgZmxpcExlZnQgPSBpc0RhcnRpbmcgJiYgZWxmLnZ4IDwgLTQwO1xuICAgICAgY29uc3QgdGlsdCA9IFBoYXNlci5NYXRoLkNsYW1wKGVsZi52eSAvICg2NTAgKiB0aGlzLnMpLCAtMC4zMiwgMC4zMikgKiAoZmxpcExlZnQgPyAtMSA6IDEpO1xuXG4gICAgICBlbGYuc3ByaXRlXG4gICAgICAgIC5zZXRQb3NpdGlvbihlbGYueCwgZWxmLnkpXG4gICAgICAgIC5zZXRTY2FsZShiYXNlU2NhbGUsIGJhc2VTY2FsZSAqIGZsdXR0ZXIpXG4gICAgICAgIC5zZXRGbGlwWChmbGlwTGVmdClcbiAgICAgICAgLnNldFJvdGF0aW9uKFBoYXNlci5NYXRoLkxpbmVhcihlbGYuc3ByaXRlLnJvdGF0aW9uLCB0aWx0LCBNYXRoLm1pbigxLCBkdCAqIDE0KSkpO1xuXG4gICAgICBlbGYuZ2xvd1xuICAgICAgICAuc2V0UG9zaXRpb24oZWxmLngsIGVsZi55KVxuICAgICAgICAuc2V0U2NhbGUoKGlzRGFydGluZyB8fCB0dXJib0FjdGl2ZSA/IDAuNTYgOiAwLjQpICogdGhpcy5zKVxuICAgICAgICAuc2V0QWxwaGEoaXNEYXJ0aW5nIHx8IHR1cmJvQWN0aXZlID8gMC42NSA6IDAuMzgpO1xuXG4gICAgICAvLyBDdXRlIGZhaXJ5LWR1c3Qgc3BhcmtsZXMgYmVoaW5kIGhlbHBlciBlbGZcbiAgICAgIGVsZi50cmFpbFRpbWVyIC09IGR0O1xuICAgICAgaWYgKGVsZi50cmFpbFRpbWVyIDw9IDAgJiYgdGhpcy5wYXJ0aWNsZXMubGVuZ3RoIDwgMjYwKSB7XG4gICAgICAgIGVsZi50cmFpbFRpbWVyID0gaXNEYXJ0aW5nID8gMC4wMjUgOiB0dXJib0FjdGl2ZSA/IDAuMDQgOiAwLjExO1xuICAgICAgICBjb25zdCBzcHIgPSB0aGlzLmFkZFxuICAgICAgICAgIC5pbWFnZShcbiAgICAgICAgICAgIGVsZi54IC0gKGZsaXBMZWZ0ID8gLTE0IDogMTQpICogdGhpcy5zLFxuICAgICAgICAgICAgZWxmLnkgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxMCAqIHRoaXMucyxcbiAgICAgICAgICAgICd0ZXhfc3BhcmtsZScsXG4gICAgICAgICAgKVxuICAgICAgICAgIC5zZXREZXB0aCgxNilcbiAgICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgICAuc2V0VGludCh0dXJib0FjdGl2ZSA/IDB4ZmZkNDY2IDogZWxmLnRleHR1cmVLZXkgPT09ICdoZWxwZXJfZWxmX2EnID8gMHg5YmZmZDYgOiAweGZmZTQ4YSlcbiAgICAgICAgICAuc2V0U2NhbGUoKChpc0RhcnRpbmcgPyAwLjI4IDogMC4xOCkgKyBNYXRoLnJhbmRvbSgpICogMC4xNikgKiB0aGlzLnMpO1xuXG4gICAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICAgIHNwcml0ZTogc3ByLFxuICAgICAgICAgIHZ4OiAtZWZmZWN0aXZlU3BlZWQgKiAwLjM1ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMjggKiB0aGlzLnMsXG4gICAgICAgICAgdnk6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDI4ICogdGhpcy5zLFxuICAgICAgICAgIGxpZmU6IDAsXG4gICAgICAgICAgbWF4TGlmZTogaXNEYXJ0aW5nID8gMC4zMiA6IDAuMjgsXG4gICAgICAgICAgc3RhcnRTY2FsZTogc3ByLnNjYWxlWCxcbiAgICAgICAgICBlbmRTY2FsZTogMC4wMixcbiAgICAgICAgICBncmF2aXR5OiAwLFxuICAgICAgICAgIHNwaW46IDUsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RlZXJFbGZUb3dhcmQoXG4gICAgZWxmOiBIZWxwZXJFbGZFbnRpdHksXG4gICAgdHg6IG51bWJlcixcbiAgICB0eTogbnVtYmVyLFxuICAgIHNwZWVkOiBudW1iZXIsXG4gICAgZHQ6IG51bWJlcixcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgZHggPSB0eCAtIGVsZi54O1xuICAgIGNvbnN0IGR5ID0gdHkgLSBlbGYueTtcbiAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgIGlmIChkaXN0IDwgMC4wMDEpIHJldHVybjtcbiAgICBjb25zdCBzdGVwID0gTWF0aC5taW4oZGlzdCwgc3BlZWQgKiBkdCk7XG4gICAgY29uc3QgbnggPSBkeCAvIGRpc3Q7XG4gICAgY29uc3QgbnkgPSBkeSAvIGRpc3Q7XG4gICAgZWxmLnZ4ID0gbnggKiBzcGVlZDtcbiAgICBlbGYudnkgPSBueSAqIHNwZWVkO1xuICAgIGVsZi54ICs9IG54ICogc3RlcDtcbiAgICBlbGYueSArPSBueSAqIHN0ZXA7XG4gIH1cblxuICBwcml2YXRlIGRyYXdTcXVhbGxWb3J0ZXgoaDogSGF6YXJkRW50aXR5KTogdm9pZCB7XG4gICAgY29uc3QgZyA9IGgudmZ4O1xuICAgIGlmICghZykgcmV0dXJuO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIGNvbnN0IHIgPSBoLnZvcnRleFJhZGl1cyA/PyAxMTggKiB0aGlzLnM7XG4gICAgY29uc3Qgc3BpbiA9IHRoaXMuc2ltQ2xvY2sgKiA0LjIgKiAoaC5zcGluRGlyID8/IDEpICsgaC5waGFzZTtcblxuICAgIC8vIFNvZnQgZnJvc3R5IGF1cmEgZmlsbCBpbmRpY2F0aW5nIHRoZSBwdWxsL2J1ZmZldCB6b25lXG4gICAgZy5maWxsU3R5bGUoMHg5YmU3ZmYsIDAuMTEpO1xuICAgIGcuZmlsbENpcmNsZShoLngsIGgueSwgcik7XG4gICAgZy5saW5lU3R5bGUoMiAqIHRoaXMucywgMHhjN2YyZmYsIDAuMzgpO1xuICAgIGcuc3Ryb2tlQ2lyY2xlKGgueCwgaC55LCByKTtcblxuICAgIC8vIFRocmVlIHJvdGF0aW5nIHN3aXJsaW5nIHdpbmQgYXJjc1xuICAgIGZvciAobGV0IGsgPSAwOyBrIDwgMzsgaysrKSB7XG4gICAgICBjb25zdCBhMCA9IHNwaW4gKyAoayAqIE1hdGguUEkgKiAyKSAvIDM7XG4gICAgICBnLmxpbmVTdHlsZSgzLjIgKiB0aGlzLnMsIGsgPT09IDAgPyAweGZmZmZmZiA6IDB4OGJlNGZmLCAwLjY1KTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLmFyYyhoLngsIGgueSwgciAqIDAuNzgsIGEwLCBhMCArIDEuMTUsIGZhbHNlKTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICBnLmxpbmVTdHlsZSgyLjQgKiB0aGlzLnMsIDB4ZWFmOGZmLCAwLjU1KTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLmFyYyhoLngsIGgueSwgciAqIDAuNDgsIGEwICsgMC41LCBhMCArIDEuODUsIGZhbHNlKTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0ljeVdpbmQoaDogSGF6YXJkRW50aXR5KTogdm9pZCB7XG4gICAgY29uc3QgZyA9IGgudmZ4O1xuICAgIGlmICghZykgcmV0dXJuO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIGNvbnN0IGRpciA9IGgud2luZERpciA/PyAnYmFjayc7XG4gICAgY29uc3QgcnggPSBoLmhpdFJhZGl1c1g7XG4gICAgY29uc3QgcnkgPSBoLmhpdFJhZGl1c1k7XG4gICAgY29uc3QgeDAgPSBoLnggLSByeDtcbiAgICBjb25zdCB5MCA9IGgueSAtIHJ5O1xuICAgIGNvbnN0IHcgPSByeCAqIDI7XG4gICAgY29uc3QgaGd0ID0gcnkgKiAyO1xuXG4gICAgLy8gVHJhbnNsdWNlbnQgaWN5LWN5YW4gd2luZCBjb3JyaWRvciBiYWNrZHJvcFxuICAgIGcuZmlsbFN0eWxlKDB4NmFkNGZmLCAwLjE2KTtcbiAgICBnLmZpbGxSb3VuZGVkUmVjdCh4MCwgeTAsIHcsIGhndCwgMTggKiB0aGlzLnMpO1xuICAgIGcubGluZVN0eWxlKDIgKiB0aGlzLnMsIDB4YjhmMWZmLCAwLjQ1KTtcbiAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KHgwLCB5MCwgdywgaGd0LCAxOCAqIHRoaXMucyk7XG5cbiAgICAvLyBBbmltYXRlZCBibG93aW5nIGZyb3N0IHN0cmVha3MgJiBkaXJlY3Rpb25hbCBjaGV2cm9uc1xuICAgIGNvbnN0IHBoYXNlID0gKHRoaXMuc2ltQ2xvY2sgKiAyLjYgKyBoLnBoYXNlKSAlIDE7XG4gICAgaWYgKGRpciA9PT0gJ3VwJyB8fCBkaXIgPT09ICdkb3duJykge1xuICAgICAgY29uc3Qgc2lnbiA9IGRpciA9PT0gJ3VwJyA/IC0xIDogMTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNTsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHN4ID0geDAgKyAoKGkgKyAwLjUpIC8gNSkgKiB3O1xuICAgICAgICBjb25zdCB0ID0gKHBoYXNlICsgaSAqIDAuMjEpICUgMTtcbiAgICAgICAgY29uc3Qgc3kgPSBkaXIgPT09ICd1cCcgPyB5MCArIGhndCAtIHQgKiBoZ3QgOiB5MCArIHQgKiBoZ3Q7XG4gICAgICAgIGNvbnN0IHN0cmVha0xlbiA9IDMwICogdGhpcy5zO1xuICAgICAgICBnLmxpbmVTdHlsZSgyLjQgKiB0aGlzLnMsIGkgJSAyID09PSAwID8gMHhmZmZmZmYgOiAweDhiZTlmZiwgMC43MiAqIE1hdGguc2luKHQgKiBNYXRoLlBJKSk7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGcubW92ZVRvKHN4LCBzeSk7XG4gICAgICAgIGcubGluZVRvKHN4LCBzeSArIHNpZ24gKiBzdHJlYWtMZW4pO1xuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICAgIC8vIFRocmVlIGdsb3dpbmcgZGlyZWN0aW9uYWwgY2hldnJvbnNcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgMzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHQgPSAocGhhc2UgKyBjIC8gMykgJSAxO1xuICAgICAgICBjb25zdCBjeSA9IGRpciA9PT0gJ3VwJyA/IHkwICsgaGd0IC0gMTQgKiB0aGlzLnMgLSB0ICogKGhndCAtIDI4ICogdGhpcy5zKSA6IHkwICsgMTQgKiB0aGlzLnMgKyB0ICogKGhndCAtIDI4ICogdGhpcy5zKTtcbiAgICAgICAgY29uc3QgYWxwaGEgPSAwLjg1ICogTWF0aC5zaW4odCAqIE1hdGguUEkpO1xuICAgICAgICBjb25zdCBjaGV2VyA9IDE2ICogdGhpcy5zO1xuICAgICAgICBjb25zdCBjaGV2SCA9IDEwICogdGhpcy5zICogc2lnbjtcbiAgICAgICAgZy5saW5lU3R5bGUoMy4yICogdGhpcy5zLCAweGU4ZmJmZiwgYWxwaGEpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhoLnggLSBjaGV2VywgY3kgLSBjaGV2SCk7XG4gICAgICAgIGcubGluZVRvKGgueCwgY3kgKyBjaGV2SCAqIDAuNCk7XG4gICAgICAgIGcubGluZVRvKGgueCArIGNoZXZXLCBjeSAtIGNoZXZIKTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vICdiYWNrJyBoZWFkd2luZCBqZXQgYmxvd2luZyBzdHJvbmdseSByaWdodC10by1sZWZ0XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDU7IGkrKykge1xuICAgICAgICBjb25zdCBzeSA9IHkwICsgKChpICsgMC41KSAvIDUpICogaGd0O1xuICAgICAgICBjb25zdCB0ID0gKHBoYXNlICsgaSAqIDAuMTkpICUgMTtcbiAgICAgICAgY29uc3Qgc3ggPSB4MCArIHcgLSB0ICogdztcbiAgICAgICAgY29uc3Qgc3RyZWFrTGVuID0gMzYgKiB0aGlzLnM7XG4gICAgICAgIGcubGluZVN0eWxlKDIuNCAqIHRoaXMucywgaSAlIDIgPT09IDAgPyAweGZmZmZmZiA6IDB4OGJlOWZmLCAwLjc1ICogTWF0aC5zaW4odCAqIE1hdGguUEkpKTtcbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgZy5tb3ZlVG8oc3gsIHN5KTtcbiAgICAgICAgZy5saW5lVG8oc3ggLSBzdHJlYWtMZW4sIHN5KTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgICAvLyBUaHJlZSBsZWZ0d2FyZCBjaGV2cm9uc1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCAzOyBjKyspIHtcbiAgICAgICAgY29uc3QgdCA9IChwaGFzZSArIGMgLyAzKSAlIDE7XG4gICAgICAgIGNvbnN0IGN4ID0geDAgKyB3IC0gMTYgKiB0aGlzLnMgLSB0ICogKHcgLSAzMiAqIHRoaXMucyk7XG4gICAgICAgIGNvbnN0IGFscGhhID0gMC44OCAqIE1hdGguc2luKHQgKiBNYXRoLlBJKTtcbiAgICAgICAgY29uc3QgY2hldlcgPSAxMCAqIHRoaXMucztcbiAgICAgICAgY29uc3QgY2hldkggPSAxNSAqIHRoaXMucztcbiAgICAgICAgZy5saW5lU3R5bGUoMy4yICogdGhpcy5zLCAweGU4ZmJmZiwgYWxwaGEpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhjeCArIGNoZXZXLCBoLnkgLSBjaGV2SCk7XG4gICAgICAgIGcubGluZVRvKGN4IC0gY2hldlcgKiAwLjQsIGgueSk7XG4gICAgICAgIGcubGluZVRvKGN4ICsgY2hldlcsIGgueSArIGNoZXZIKTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkZXN0cm95SGF6YXJkKGg6IEhhemFyZEVudGl0eSwgaWR4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBoLnNwcml0ZT8uZGVzdHJveSgpO1xuICAgIGgudmZ4Py5kZXN0cm95KCk7XG4gICAgdGhpcy5oYXphcmRzLnNwbGljZShpZHgsIDEpO1xuICB9XG5cbiAgcHJpdmF0ZSBzbWFzaEhhemFyZChoOiBIYXphcmRFbnRpdHksIGlkeDogbnVtYmVyLCBoeDogbnVtYmVyLCBoeTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5oYXphcmRzU21hc2hlZCArPSAxO1xuICAgIGNvbnN0IGJvbnVzID0gMTAwO1xuICAgIHRoaXMuc2NvcmUgKz0gYm9udXM7XG4gICAgaWYgKHRoaXMuc2NvcmUgPiB0aGlzLmhpZ2hTY29yZSkge1xuICAgICAgdGhpcy5oaWdoU2NvcmUgPSB0aGlzLnNjb3JlO1xuICAgICAgdm9pZCBwZXJzaXN0SGlnaFNjb3JlKHRoaXMuaGlnaFNjb3JlKTtcbiAgICB9XG5cbiAgICBjb25zdCBsYWJlbCA9IGgudHlwZSA9PT0gJ3dpbmQnID8gYCske2JvbnVzfSBXSU5EIFNNQVNIIWAgOiBgKyR7Ym9udXN9IFRVUkJPIFNNQVNIIWA7XG4gICAgdGhpcy5zcGF3bkJ1cnN0KGh4LCBoeSwgMjIsIFsweGZmZTI3YSwgMHhmZjlmMmUsIDB4OWJmNmZmLCAweGZmZmZmZl0sIDIzMCk7XG4gICAgdGhpcy5zaG9ja3dhdmVzLnB1c2goe1xuICAgICAgeDogaHgsXG4gICAgICB5OiBoeSxcbiAgICAgIHJhZGl1czogMTQgKiB0aGlzLnMsXG4gICAgICBtYXhSYWRpdXM6IDkyICogdGhpcy5zLFxuICAgICAgbGlmZTogMCxcbiAgICAgIG1heExpZmU6IDAuMzIsXG4gICAgICBjb2xvcjogMHhmZmUyN2EsXG4gICAgfSk7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChoeCwgaHkgLSAyMiAqIHRoaXMucywgbGFiZWwsICcjZmZlMjdhJywgMjMpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDExMCwgMC4wMDcpO1xuICAgIGZlc3RpdmVBdWRpby5wbGF5VHVyYm9TbWFzaCgpO1xuICAgIG5hdmlnYXRvci52aWJyYXRlPy4oMjApO1xuXG4gICAgdGhpcy5kZXN0cm95SGF6YXJkKGgsIGlkeCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUhhemFyZHMoZHQ6IG51bWJlciwgZWZmZWN0aXZlU3BlZWQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNsZWlnaFJ4ID0gNDYgKiB0aGlzLnM7XG4gICAgY29uc3Qgc2xlaWdoUnkgPSAyMiAqIHRoaXMucztcbiAgICB0aGlzLmFjdGl2ZVdpbmQgPSBudWxsO1xuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuaGF6YXJkcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgaCA9IHRoaXMuaGF6YXJkc1tpXTtcbiAgICAgIGgueCAtPSBlZmZlY3RpdmVTcGVlZCAqIGguc3BlZWRNdWx0ICogZHQ7XG5cbiAgICAgIGlmIChoLmJvYkFtcCA+IDApIHtcbiAgICAgICAgaC55ID0gaC5iYXNlWSArIE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiAyLjUgKyBoLnBoYXNlKSAqIGguYm9iQW1wO1xuICAgICAgfVxuXG4gICAgICBpZiAoaC5zcHJpdGUpIHtcbiAgICAgICAgaC5zcHJpdGUuc2V0UG9zaXRpb24oaC54LCBoLnkpO1xuICAgICAgfVxuXG4gICAgICBpZiAoaC50eXBlID09PSAnc3F1YWxsJykge1xuICAgICAgICBpZiAoaC5zcHJpdGUpIHtcbiAgICAgICAgICBoLnNwcml0ZS5yb3RhdGlvbiArPSAoaC5zcGluRGlyID8/IDEpICogNS4yICogZHQ7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5kcmF3U3F1YWxsVm9ydGV4KGgpO1xuXG4gICAgICAgIC8vIEVtaXQgb3JiaXRpbmcgZnJvc3QgZmxha2UgYXJvdW5kIHZvcnRleFxuICAgICAgICBoLmZyb3N0VGltZXIgPSAoaC5mcm9zdFRpbWVyID8/IDApIC0gZHQ7XG4gICAgICAgIGlmIChoLmZyb3N0VGltZXIgPD0gMCkge1xuICAgICAgICAgIGguZnJvc3RUaW1lciA9IDAuMDk7XG4gICAgICAgICAgY29uc3QgYW5nID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgICAgIGNvbnN0IHJhZCA9IChoLnZvcnRleFJhZGl1cyA/PyAxMTAgKiB0aGlzLnMpICogKDAuNDUgKyBNYXRoLnJhbmRvbSgpICogMC40NSk7XG4gICAgICAgICAgY29uc3Qgc3ByID0gdGhpcy5hZGRcbiAgICAgICAgICAgIC5pbWFnZShoLnggKyBNYXRoLmNvcyhhbmcpICogcmFkLCBoLnkgKyBNYXRoLnNpbihhbmcpICogcmFkLCAndGV4X3Nub3cnKVxuICAgICAgICAgICAgLnNldERlcHRoKDE2KVxuICAgICAgICAgICAgLnNldFRpbnQoMHhkNmY2ZmYpXG4gICAgICAgICAgICAuc2V0U2NhbGUoKDAuNTUgKyBNYXRoLnJhbmRvbSgpICogMC40NSkgKiB0aGlzLnMpO1xuICAgICAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICAgICAgc3ByaXRlOiBzcHIsXG4gICAgICAgICAgICB2eDogLU1hdGguc2luKGFuZykgKiA5MCAqIChoLnNwaW5EaXIgPz8gMSkgKiB0aGlzLnMgLSBlZmZlY3RpdmVTcGVlZCAqIDAuNCxcbiAgICAgICAgICAgIHZ5OiBNYXRoLmNvcyhhbmcpICogOTAgKiAoaC5zcGluRGlyID8/IDEpICogdGhpcy5zLFxuICAgICAgICAgICAgbGlmZTogMCxcbiAgICAgICAgICAgIG1heExpZmU6IDAuNDUsXG4gICAgICAgICAgICBzdGFydFNjYWxlOiBzcHIuc2NhbGVYLFxuICAgICAgICAgICAgZW5kU2NhbGU6IDAuMDgsXG4gICAgICAgICAgICBncmF2aXR5OiAwLFxuICAgICAgICAgICAgc3BpbjogNCxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChoLnR5cGUgPT09ICd3aW5kJykge1xuICAgICAgICB0aGlzLmRyYXdJY3lXaW5kKGgpO1xuXG4gICAgICAgIC8vIEVtaXQgc3VidGxlIGRpcmVjdGlvbmFsIGZyb3N0IHBhcnRpY2xlcyBpbnNpZGUgdGhlIHdpbmQgY29ycmlkb3JcbiAgICAgICAgaC5mcm9zdFRpbWVyID0gKGguZnJvc3RUaW1lciA/PyAwKSAtIGR0O1xuICAgICAgICBpZiAoaC5mcm9zdFRpbWVyIDw9IDApIHtcbiAgICAgICAgICBoLmZyb3N0VGltZXIgPSAwLjA3O1xuICAgICAgICAgIGNvbnN0IHB4ID0gaC54ICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBoLmhpdFJhZGl1c1ggKiAwLjg7XG4gICAgICAgICAgY29uc3QgcHkgPSBoLnkgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGguaGl0UmFkaXVzWSAqIDAuODtcbiAgICAgICAgICBjb25zdCBzcHIgPSB0aGlzLmFkZFxuICAgICAgICAgICAgLmltYWdlKHB4LCBweSwgJ3RleF9zbm93JylcbiAgICAgICAgICAgIC5zZXREZXB0aCgxNilcbiAgICAgICAgICAgIC5zZXRUaW50KDB4YjhmMWZmKVxuICAgICAgICAgICAgLnNldFNjYWxlKCgwLjQ1ICsgTWF0aC5yYW5kb20oKSAqIDAuNCkgKiB0aGlzLnMpO1xuICAgICAgICAgIGNvbnN0IHd2eCA9IGgud2luZERpciA9PT0gJ2JhY2snID8gLTM2MCAqIHRoaXMucyA6IC1lZmZlY3RpdmVTcGVlZCAqIDAuNjtcbiAgICAgICAgICBjb25zdCB3dnkgPVxuICAgICAgICAgICAgaC53aW5kRGlyID09PSAndXAnID8gLTI2MCAqIHRoaXMucyA6IGgud2luZERpciA9PT0gJ2Rvd24nID8gMjYwICogdGhpcy5zIDogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNDA7XG4gICAgICAgICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgICAgICBzcHJpdGU6IHNwcixcbiAgICAgICAgICAgIHZ4OiB3dngsXG4gICAgICAgICAgICB2eTogd3Z5LFxuICAgICAgICAgICAgbGlmZTogMCxcbiAgICAgICAgICAgIG1heExpZmU6IDAuMzgsXG4gICAgICAgICAgICBzdGFydFNjYWxlOiBzcHIuc2NhbGVYLFxuICAgICAgICAgICAgZW5kU2NhbGU6IDAuMDUsXG4gICAgICAgICAgICBncmF2aXR5OiAwLFxuICAgICAgICAgICAgc3BpbjogMCxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBjb25zdCBoeCA9IGgueDtcbiAgICAgIGNvbnN0IGh5ID0gaC55ICsgaC5vZmZzZXRZO1xuICAgICAgY29uc3QgZHggPSBNYXRoLmFicyh0aGlzLmN1cnJlbnRTbGVpZ2hYIC0gaHgpO1xuICAgICAgY29uc3QgZHkgPSBNYXRoLmFicyh0aGlzLnNsZWlnaFkgLSBoeSk7XG5cbiAgICAgIC8vIC0tLSBJQ1kgV0lORCBHVVNUIElOVEVSQUNUSU9OIC0tLVxuICAgICAgaWYgKGgudHlwZSA9PT0gJ3dpbmQnKSB7XG4gICAgICAgIGlmIChkeCA8IHNsZWlnaFJ4ICsgaC5oaXRSYWRpdXNYICYmIGR5IDwgc2xlaWdoUnkgKyBoLmhpdFJhZGl1c1kpIHtcbiAgICAgICAgICBpZiAodGhpcy50dXJib1JlbWFpbmluZyA+IDApIHtcbiAgICAgICAgICAgIHRoaXMuc21hc2hIYXphcmQoaCwgaSwgaHgsIGh5KTtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgIH0gZWxzZSBpZiAodGhpcy5zaGllbGRSZW1haW5pbmcgPiAwKSB7XG4gICAgICAgICAgICB0aGlzLnNjb3JlICs9IDUwO1xuICAgICAgICAgICAgdGhpcy5zcGF3bkJ1cnN0KGh4LCBoeSwgMTYsIFsweDcwZTVmZiwgMHhmZmZmZmYsIDB4ZmZkNDY2XSwgMTg1KTtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoaHgsIGh5IC0gMjAgKiB0aGlzLnMsICcrNTAgU0hJRUxEIScsICcjODBlOGZmJywgMjEpO1xuICAgICAgICAgICAgZmVzdGl2ZUF1ZGlvLnBsYXlTaGllbGRCYXNoKCk7XG4gICAgICAgICAgICB0aGlzLmRlc3Ryb3lIYXphcmQoaCwgaSk7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uc3QgZGlyID0gaC53aW5kRGlyID8/ICdiYWNrJztcbiAgICAgICAgICAgIHRoaXMuYWN0aXZlV2luZCA9IGRpcjtcbiAgICAgICAgICAgIGlmIChkaXIgPT09ICd1cCcpIHtcbiAgICAgICAgICAgICAgdGhpcy5zbGVpZ2hWeSAtPSA3MjAgKiB0aGlzLnMgKiBkdDtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZGlyID09PSAnZG93bicpIHtcbiAgICAgICAgICAgICAgdGhpcy5zbGVpZ2hWeSArPSA3MjAgKiB0aGlzLnMgKiBkdDtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIHRoaXMuc2xlaWdoV2luZE9mZnNldFggPSBNYXRoLm1heCgtNjQgKiB0aGlzLnMsIHRoaXMuc2xlaWdoV2luZE9mZnNldFggLSAyMTAgKiB0aGlzLnMgKiBkdCk7XG4gICAgICAgICAgICAgIHRoaXMuc2xlaWdoVnkgKz0gTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIDE4KSAqIDE4MCAqIHRoaXMucyAqIGR0O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKCFoLmJ1ZmZldE5vdGlmaWVkKSB7XG4gICAgICAgICAgICAgIGguYnVmZmV0Tm90aWZpZWQgPSB0cnVlO1xuICAgICAgICAgICAgICBjb25zdCBjYWxsb3V0ID1cbiAgICAgICAgICAgICAgICBkaXIgPT09ICd1cCcgPyAnSUNZIFVQRFJBRlQhJyA6IGRpciA9PT0gJ2Rvd24nID8gJ0lDWSBET1dORFJBRlQhJyA6ICdJQ1kgSEVBRFdJTkQhJztcbiAgICAgICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCh0aGlzLmN1cnJlbnRTbGVpZ2hYLCB0aGlzLnNsZWlnaFkgLSA0MCAqIHRoaXMucywgY2FsbG91dCwgJyM5YmY2ZmYnLCAxOSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodGhpcy53aW5kQXVkaW9Db29sZG93biA8PSAwKSB7XG4gICAgICAgICAgICAgIGZlc3RpdmVBdWRpby5wbGF5V2luZEd1c3QoKTtcbiAgICAgICAgICAgICAgdGhpcy53aW5kQXVkaW9Db29sZG93biA9IDAuNjU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGgueCA8IC0xOTAgKiB0aGlzLnMpIHtcbiAgICAgICAgICB0aGlzLmRlc3Ryb3lIYXphcmQoaCwgaSk7XG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIC8vIC0tLSBTV0lSTElORyBTTk9XIFNRVUFMTCBPVVRFUiBWT1JURVggRklFTEQgLS0tXG4gICAgICBpZiAoaC50eXBlID09PSAnc3F1YWxsJykge1xuICAgICAgICBjb25zdCB2b3J0ZXhSID0gaC52b3J0ZXhSYWRpdXMgPz8gMTE4ICogdGhpcy5zO1xuICAgICAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih0aGlzLmN1cnJlbnRTbGVpZ2hYLCB0aGlzLnNsZWlnaFksIGh4LCBoeSk7XG4gICAgICAgIGlmICh0aGlzLnR1cmJvUmVtYWluaW5nID4gMCAmJiBkaXN0IDwgdm9ydGV4UiAqIDAuNzIpIHtcbiAgICAgICAgICB0aGlzLnNtYXNoSGF6YXJkKGgsIGksIGh4LCBoeSk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGRpc3QgPCB2b3J0ZXhSICYmIHRoaXMuc2hpZWxkUmVtYWluaW5nIDw9IDAgJiYgdGhpcy50dXJib1JlbWFpbmluZyA8PSAwKSB7XG4gICAgICAgICAgY29uc3QgcHVsbFN0cmVuZ3RoID0gKDEgLSBkaXN0IC8gdm9ydGV4UikgKiA1NjAgKiB0aGlzLnM7XG4gICAgICAgICAgY29uc3QgZGlyWSA9IGh5ID4gdGhpcy5zbGVpZ2hZID8gMSA6IC0xO1xuICAgICAgICAgIGNvbnN0IHN3aXJsVHVyYnVsZW5jZSA9IE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiAxNSArIGgucGhhc2UpICogMzgwICogdGhpcy5zO1xuICAgICAgICAgIHRoaXMuc2xlaWdoVnkgKz0gKGRpclkgKiBwdWxsU3RyZW5ndGggKyBzd2lybFR1cmJ1bGVuY2UpICogZHQ7XG4gICAgICAgICAgdGhpcy5zbGVpZ2gucm90YXRpb24gKz0gTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIDIwKSAqIDAuMDQ7XG4gICAgICAgICAgaWYgKCFoLmJ1ZmZldE5vdGlmaWVkKSB7XG4gICAgICAgICAgICBoLmJ1ZmZldE5vdGlmaWVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQodGhpcy5jdXJyZW50U2xlaWdoWCwgdGhpcy5zbGVpZ2hZIC0gNDAgKiB0aGlzLnMsICdTTk9XIFNRVUFMTCEnLCAnI2M3ZjJmZicsIDE5KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKHRoaXMud2luZEF1ZGlvQ29vbGRvd24gPD0gMCkge1xuICAgICAgICAgICAgZmVzdGl2ZUF1ZGlvLnBsYXlXaW5kR3VzdCgpO1xuICAgICAgICAgICAgdGhpcy53aW5kQXVkaW9Db29sZG93biA9IDAuNjU7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIC0tLSBDT1JFIEhBWkFSRCBDT0xMSVNJT04gKFNQSVJFLCBCQUxMT09OLCBTUVVBTEwgQ09SRSkgLS0tXG4gICAgICBpZiAoZHggPCBzbGVpZ2hSeCArIGguaGl0UmFkaXVzWCAmJiBkeSA8IHNsZWlnaFJ5ICsgaC5oaXRSYWRpdXNZKSB7XG4gICAgICAgIGlmICh0aGlzLnR1cmJvUmVtYWluaW5nID4gMCkge1xuICAgICAgICAgIHRoaXMuc21hc2hIYXphcmQoaCwgaSwgaHgsIGh5KTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfSBlbHNlIGlmICh0aGlzLnNoaWVsZFJlbWFpbmluZyA+IDApIHtcbiAgICAgICAgICAvLyBTaGllbGQgYmFzaCFcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDUwO1xuICAgICAgICAgIHRoaXMuc3Bhd25CdXJzdChoeCwgaHksIDE2LCBbMHg3MGU1ZmYsIDB4ZmZmZmZmLCAweGZmZDQ2Nl0sIDE4NSk7XG4gICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChoeCwgaHkgLSAyMCAqIHRoaXMucywgJys1MCBTSElFTEQhJywgJyM4MGU4ZmYnLCAyMSk7XG4gICAgICAgICAgZmVzdGl2ZUF1ZGlvLnBsYXlTaGllbGRCYXNoKCk7XG4gICAgICAgICAgdGhpcy5kZXN0cm95SGF6YXJkKGgsIGkpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuaW52dWxuVGltZXIgPD0gMCAmJiB0aGlzLnR1cmJvR3JhY2VUaW1lciA8PSAwKSB7XG4gICAgICAgICAgdGhpcy5oYW5kbGVQbGF5ZXJIaXQoaHgsIGh5KTtcbiAgICAgICAgICB0aGlzLmRlc3Ryb3lIYXphcmQoaCwgaSk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKGgueCA8IC0xNjAgKiB0aGlzLnMpIHtcbiAgICAgICAgdGhpcy5kZXN0cm95SGF6YXJkKGgsIGkpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlUGxheWVySGl0KGh4OiBudW1iZXIsIGh5OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmxpdmVzID0gTWF0aC5tYXgoMCwgdGhpcy5saXZlcyAtIDEpO1xuICAgIHRoaXMuY29tYm8gPSAxO1xuICAgIHRoaXMuaW52dWxuVGltZXIgPSAxLjY1O1xuICAgIHRoaXMuaGl0Rmxhc2hUaW1lciA9IDAuMjQ7XG5cbiAgICAvLyBQaGFzZXIgNCBmaWxsIHRpbnQgc2FmZWd1YXJkXG4gICAgdGhpcy5zbGVpZ2guc2V0VGludCgweGZmNmI2Yikuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5GSUxMKTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgyMDAsIDAuMDExKTtcbiAgICB0aGlzLnNwYXduQnVyc3QoXG4gICAgICAodGhpcy5jdXJyZW50U2xlaWdoWCArIGh4KSAqIDAuNSxcbiAgICAgICh0aGlzLnNsZWlnaFkgKyBoeSkgKiAwLjUsXG4gICAgICAxOCxcbiAgICAgIFsweDk5ZTZmZiwgMHhmZmZmZmYsIDB4ZmY2YjZiXSxcbiAgICAgIDE5MCxcbiAgICApO1xuICAgIGZlc3RpdmVBdWRpby5wbGF5SGl0KCk7XG4gICAgbmF2aWdhdG9yLnZpYnJhdGU/LigzNSk7XG5cbiAgICB0aGlzLnJlZnJlc2hIdWQoKTtcblxuICAgIGlmICh0aGlzLmxpdmVzIDw9IDApIHtcbiAgICAgIHZvaWQgdGhpcy50cmlnZ2VyR2FtZU92ZXIoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNvbGxlY3RQb3dlclVwKHA6IFBvd2VyVXBFbnRpdHksIGlkeDogbnVtYmVyLCBieUVsZjogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHB4ID0gcC5zcHJpdGUueDtcbiAgICBjb25zdCBweSA9IHAuc3ByaXRlLnk7XG4gICAgaWYgKHAudHlwZSA9PT0gJ3NoaWVsZCcpIHtcbiAgICAgIHRoaXMuc2hpZWxkUmVtYWluaW5nID0gNy41O1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChcbiAgICAgICAgcHgsXG4gICAgICAgIHB5IC0gMTYgKiB0aGlzLnMsXG4gICAgICAgIGJ5RWxmID8gJ0VMRiBTSElFTEQhJyA6ICdTVEFSIFNISUVMRCEnLFxuICAgICAgICAnIzgwZThmZicsXG4gICAgICAgIDI0LFxuICAgICAgKTtcbiAgICAgIHRoaXMuc3Bhd25CdXJzdChweCwgcHksIDIwLCBbMHg3MGU1ZmYsIDB4ZmZkNDY2LCAweGZmZmZmZl0sIDE3NSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubXVsdGlSZW1haW5pbmcgPSA4LjU7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KFxuICAgICAgICBweCxcbiAgICAgICAgcHkgLSAxNiAqIHRoaXMucyxcbiAgICAgICAgYnlFbGYgPyAnRUxGIE1VTFRJLUdJRlQhJyA6ICdNVUxUSS1HSUZUIHgzIScsXG4gICAgICAgICcjZmZkNDY2JyxcbiAgICAgICAgMjQsXG4gICAgICApO1xuICAgICAgdGhpcy5zcGF3bkJ1cnN0KHB4LCBweSwgMjAsIFsweGZmZDQ2NiwgMHhmZjVlNjIsIDB4NTVlZmM0XSwgMTc1KTtcbiAgICB9XG5cbiAgICAvLyBQb3dlci11cHMgYWxzbyB0b3AgdXAgVHVyYm8gY2hhcmdlIVxuICAgIGlmICh0aGlzLnR1cmJvUmVtYWluaW5nIDw9IDApIHtcbiAgICAgIHRoaXMudHVyYm9DaGFyZ2UgPSBNYXRoLm1pbigxMDAsIHRoaXMudHVyYm9DaGFyZ2UgKyAyNSk7XG4gICAgfVxuICAgIGZlc3RpdmVBdWRpby5wbGF5UG93ZXJVcChwLnR5cGUpO1xuICAgIGlmIChieUVsZikge1xuICAgICAgZmVzdGl2ZUF1ZGlvLnBsYXlFbGZDaGltZSgpO1xuICAgIH1cbiAgICBuYXZpZ2F0b3IudmlicmF0ZT8uKDE1KTtcblxuICAgIHAuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICBwLmdsb3cuZGVzdHJveSgpO1xuICAgIHRoaXMucG93ZXJ1cHMuc3BsaWNlKGlkeCwgMSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBvd2VyVXBzKGR0OiBudW1iZXIsIGVmZmVjdGl2ZVNwZWVkOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjb2xsZWN0UmFkaXVzID0gNTYgKiB0aGlzLnM7XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5wb3dlcnVwcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcCA9IHRoaXMucG93ZXJ1cHNbaV07XG4gICAgICBwLnNwcml0ZS54IC09IGVmZmVjdGl2ZVNwZWVkICogMC44OCAqIGR0O1xuICAgICAgY29uc3QgcHkgPSBwLmJhc2VZICsgTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIDMuNiArIHAucGhhc2UpICogMTQgKiB0aGlzLnM7XG4gICAgICBwLnNwcml0ZS55ID0gcHk7XG4gICAgICBwLmdsb3cuc2V0UG9zaXRpb24ocC5zcHJpdGUueCwgcHkpO1xuICAgICAgcC5nbG93LnNldFNjYWxlKCgwLjcyICsgTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIDYgKyBwLnBoYXNlKSAqIDAuMTQpICogdGhpcy5zKTtcblxuICAgICAgLy8gU2xpZ2h0IG1hZ25ldCBwdWxsIHRvd2FyZCBzbGVpZ2ggd2hlbiBTdGFyIFNoaWVsZCBpcyBhY3RpdmVcbiAgICAgIGlmICh0aGlzLnNoaWVsZFJlbWFpbmluZyA+IDApIHtcbiAgICAgICAgY29uc3QgZCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4odGhpcy5jdXJyZW50U2xlaWdoWCwgdGhpcy5zbGVpZ2hZLCBwLnNwcml0ZS54LCBweSk7XG4gICAgICAgIGlmIChkIDwgMTcwICogdGhpcy5zKSB7XG4gICAgICAgICAgcC5zcHJpdGUueCA9IFBoYXNlci5NYXRoLkxpbmVhcihwLnNwcml0ZS54LCB0aGlzLmN1cnJlbnRTbGVpZ2hYLCBNYXRoLm1pbigxLCBkdCAqIDYpKTtcbiAgICAgICAgICBwLmJhc2VZID0gUGhhc2VyLk1hdGguTGluZWFyKHAuYmFzZVksIHRoaXMuc2xlaWdoWSwgTWF0aC5taW4oMSwgZHQgKiA2KSk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4odGhpcy5jdXJyZW50U2xlaWdoWCwgdGhpcy5zbGVpZ2hZLCBwLnNwcml0ZS54LCBwLnNwcml0ZS55KTtcbiAgICAgIGlmIChkaXN0IDw9IGNvbGxlY3RSYWRpdXMpIHtcbiAgICAgICAgdGhpcy5jb2xsZWN0UG93ZXJVcChwLCBpLCBmYWxzZSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBpZiAocC5zcHJpdGUueCA8IC0xMDAgKiB0aGlzLnMpIHtcbiAgICAgICAgcC5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICBwLmdsb3cuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnBvd2VydXBzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBhcnRpY2xlcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMucGFydGljbGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwdCA9IHRoaXMucGFydGljbGVzW2ldO1xuICAgICAgcHQubGlmZSArPSBkdDtcbiAgICAgIGlmIChwdC5saWZlID49IHB0Lm1heExpZmUpIHtcbiAgICAgICAgcHQuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5wYXJ0aWNsZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHQgPSBwdC5saWZlIC8gcHQubWF4TGlmZTtcbiAgICAgIGlmIChwdC5kcmFnKSB7XG4gICAgICAgIGNvbnN0IGRhbXAgPSBNYXRoLnBvdyhwdC5kcmFnLCBkdCAqIDYwKTtcbiAgICAgICAgcHQudnggKj0gZGFtcDtcbiAgICAgIH1cbiAgICAgIHB0LnZ5ICs9IHB0LmdyYXZpdHkgKiBkdDtcbiAgICAgIGNvbnN0IHN3YXlYID1cbiAgICAgICAgcHQuc3dheUFtcCAmJiBwdC5zd2F5RnJlcVxuICAgICAgICAgID8gTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIHB0LnN3YXlGcmVxICsgKHB0LnBoYXNlID8/IDApKSAqIHB0LnN3YXlBbXAgKiBkdFxuICAgICAgICAgIDogMDtcbiAgICAgIHB0LnNwcml0ZS54ICs9IHB0LnZ4ICogZHQgKyBzd2F5WDtcbiAgICAgIHB0LnNwcml0ZS55ICs9IHB0LnZ5ICogZHQ7XG4gICAgICBwdC5zcHJpdGUucm90YXRpb24gKz0gcHQuc3BpbiAqIGR0O1xuICAgICAgY29uc3Qgc2MgPSBQaGFzZXIuTWF0aC5MaW5lYXIocHQuc3RhcnRTY2FsZSwgcHQuZW5kU2NhbGUsIHQpO1xuICAgICAgaWYgKHB0LnNwcml0ZS50ZXh0dXJlLmtleSA9PT0gJ3RleF9zdHJlYWsnKSB7XG4gICAgICAgIHB0LnNwcml0ZS5zZXRTY2FsZShzYywgcHQuc3ByaXRlLnNjYWxlWSAqICgxIC0gZHQgKiAxLjQpKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHB0LnNwcml0ZS5zZXRTY2FsZShzYyk7XG4gICAgICB9XG4gICAgICBwdC5zcHJpdGUuc2V0QWxwaGEoKHB0LmJhc2VBbHBoYSA/PyAxKSAqICgxIC0gdCkpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgdHJpZ2dlckdhbWVPdmVyKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRoaXMuc2V0U2NyZWVuKCdnYW1lb3ZlcicpO1xuICAgIGZlc3RpdmVBdWRpby5wbGF5R2FtZU92ZXIoKTtcblxuICAgIGNvbnN0IGlzTmV3QmVzdCA9IGF3YWl0IHBlcnNpc3RIaWdoU2NvcmUodGhpcy5zY29yZSk7XG4gICAgdGhpcy5oaWdoU2NvcmUgPSBNYXRoLm1heCh0aGlzLmhpZ2hTY29yZSwgZ2V0Q2FjaGVkSGlnaFNjb3JlKCksIHRoaXMuc2NvcmUpO1xuXG4gICAgY29uc3Qgc3RhdHM6IEdhbWVPdmVyU3RhdHMgPSB7XG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIGhpZ2hTY29yZTogdGhpcy5oaWdoU2NvcmUsXG4gICAgICBpc05ld0Jlc3QsXG4gICAgICBnaWZ0c0RlbGl2ZXJlZDogdGhpcy5naWZ0c0RlbGl2ZXJlZCxcbiAgICAgIG1heENvbWJvOiB0aGlzLm1heENvbWJvLFxuICAgIH07XG4gICAgZ2FtZUV2ZW50cy5lbWl0KCdnYW1lOm92ZXInLCBzdGF0cyk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U3RhdGVTbmFwc2hvdCgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIGhpZ2hTY29yZTogTWF0aC5tYXgodGhpcy5oaWdoU2NvcmUsIHRoaXMuc2NvcmUpLFxuICAgICAgY29tYm86IHRoaXMuY29tYm8sXG4gICAgICBtYXhDb21ibzogdGhpcy5tYXhDb21ibyxcbiAgICAgIGxpdmVzOiB0aGlzLmxpdmVzLFxuICAgICAgZ2lmdHNEZWxpdmVyZWQ6IHRoaXMuZ2lmdHNEZWxpdmVyZWQsXG4gICAgICBkaXN0YW5jZTogTWF0aC5yb3VuZCh0aGlzLmRpc3RhbmNlKSxcbiAgICAgIHNwZWVkOiBNYXRoLnJvdW5kKHRoaXMuc2Nyb2xsU3BlZWQgKiAodGhpcy50dXJib1JlbWFpbmluZyA+IDAgPyAxLjkyIDogMSkpLFxuICAgICAgc2hpZWxkUmVtYWluaW5nOiBOdW1iZXIodGhpcy5zaGllbGRSZW1haW5pbmcudG9GaXhlZCgyKSksXG4gICAgICBtdWx0aVJlbWFpbmluZzogTnVtYmVyKHRoaXMubXVsdGlSZW1haW5pbmcudG9GaXhlZCgyKSksXG4gICAgICB0dXJib0NoYXJnZTogTWF0aC5yb3VuZCh0aGlzLnR1cmJvQ2hhcmdlKSxcbiAgICAgIHR1cmJvUmVtYWluaW5nOiBOdW1iZXIodGhpcy50dXJib1JlbWFpbmluZy50b0ZpeGVkKDIpKSxcbiAgICAgIHR1cmJvQWN0aXZlOiB0aGlzLnR1cmJvUmVtYWluaW5nID4gMCxcbiAgICAgIGhhemFyZHNTbWFzaGVkOiB0aGlzLmhhemFyZHNTbWFzaGVkLFxuICAgICAgbWlsZXN0b25lc1JlYWNoZWQ6IHRoaXMubWlsZXN0b25lc1JlYWNoZWQsXG4gICAgICBlbGZBc3Npc3RzOiB0aGlzLmVsZkFzc2lzdHMsXG4gICAgICBhY3RpdmVXaW5kOiB0aGlzLmFjdGl2ZVdpbmQsXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgeDogTWF0aC5yb3VuZCh0aGlzLmN1cnJlbnRTbGVpZ2hYKSxcbiAgICAgICAgeTogTWF0aC5yb3VuZCh0aGlzLnNsZWlnaFkpLFxuICAgICAgICB2eTogTWF0aC5yb3VuZCh0aGlzLnNsZWlnaFZ5KSxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcbmltcG9ydCB0eXBlIHsgUG93ZXJVcFR5cGUgfSBmcm9tICcuL3R5cGVzJztcblxuY2xhc3MgRmVzdGl2ZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtYW5hZ2VyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgYmdtTG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC40MixcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnc2xlaWdoX2Rhc2hfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiAzNSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZCh7XG4gICAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21fZmVzdGl2ZS5tcDMnLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmJnbUxvYWRlZCA9IHJlcy5sb2FkZWQuaW5jbHVkZXMoJ2JnbScpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgdGhpcy5iZ21Mb2FkZWQgPSBmYWxzZTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGlmICh0aGlzLmJnbUxvYWRlZCAmJiAhdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tYW5hZ2VyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjQyLCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICAgIGlmICghdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKSAmJiB0aGlzLmJnbUxvYWRlZCAmJiAhdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tYW5hZ2VyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjQyLCBmYWRlTXM6IDQwMCB9KTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBwcml2YXRlIGdldEN0eEFuZEJ1cygpOiB7IGN0eDogQXVkaW9Db250ZXh0OyBidXM6IEdhaW5Ob2RlIH0gfCBudWxsIHtcbiAgICBpZiAodGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKSkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5tYW5hZ2VyLmNvbnRleHQ7XG4gICAgY29uc3QgYnVzID0gdGhpcy5tYW5hZ2VyLnNmeEdhaW47XG4gICAgaWYgKCFjdHggfHwgIWJ1cyB8fCBjdHguc3RhdGUgIT09ICdydW5uaW5nJykgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIHsgY3R4LCBidXMgfTtcbiAgfVxuXG4gIHByaXZhdGUgcGxheUJlbGxUb25lKFxuICAgIGN0eDogQXVkaW9Db250ZXh0LFxuICAgIGJ1czogR2Fpbk5vZGUsXG4gICAgZnJlcTogbnVtYmVyLFxuICAgIHN0YXJ0VGltZTogbnVtYmVyLFxuICAgIGR1cmF0aW9uOiBudW1iZXIsXG4gICAgZ2FpblBlYWs6IG51bWJlcixcbiAgICB0eXBlOiBPc2NpbGxhdG9yVHlwZSA9ICd0cmlhbmdsZScsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3Qgb3NjMiA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG5cbiAgICBvc2MudHlwZSA9IHR5cGU7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCBzdGFydFRpbWUpO1xuXG4gICAgb3NjMi50eXBlID0gJ3NpbmUnO1xuICAgIG9zYzIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEgKiAyLCBzdGFydFRpbWUpO1xuXG4gICAgY29uc3QgZzIgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGcyLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4yOCwgc3RhcnRUaW1lKTtcblxuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMDEsIHN0YXJ0VGltZSk7XG4gICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKGdhaW5QZWFrLCBzdGFydFRpbWUgKyAwLjAxMik7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDAxLCBzdGFydFRpbWUgKyBkdXJhdGlvbik7XG5cbiAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICBvc2MyLmNvbm5lY3QoZzIpO1xuICAgIGcyLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KGJ1cyk7XG5cbiAgICBvc2Muc3RhcnQoc3RhcnRUaW1lKTtcbiAgICBvc2MyLnN0YXJ0KHN0YXJ0VGltZSk7XG4gICAgb3NjLnN0b3Aoc3RhcnRUaW1lICsgZHVyYXRpb24gKyAwLjAyKTtcbiAgICBvc2MyLnN0b3Aoc3RhcnRUaW1lICsgZHVyYXRpb24gKyAwLjAyKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0Tm9pc2VCdWZmZXIoY3R4OiBBdWRpb0NvbnRleHQsIGR1cmF0aW9uU2VjOiBudW1iZXIpOiBBdWRpb0J1ZmZlciB7XG4gICAgY29uc3QgYnVmU2l6ZSA9IE1hdGgubWF4KDEsIE1hdGguZmxvb3IoY3R4LnNhbXBsZVJhdGUgKiBkdXJhdGlvblNlYykpO1xuICAgIGNvbnN0IGJ1ZmZlciA9IGN0eC5jcmVhdGVCdWZmZXIoMSwgYnVmU2l6ZSwgY3R4LnNhbXBsZVJhdGUpO1xuICAgIGNvbnN0IGRhdGEgPSBidWZmZXIuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBidWZTaXplOyBpKyspIHtcbiAgICAgIGRhdGFbaV0gPSBNYXRoLnJhbmRvbSgpICogMiAtIDE7XG4gICAgfVxuICAgIHJldHVybiBidWZmZXI7XG4gIH1cblxuICAvKipcbiAgICogU3ludGhlc2l6ZXMgYSBjcmlzcCBjbHVzdGVyIG9mIG1ldGFsbGljIHNsZWlnaCBiZWxscyAoamluZ2xlIHNoYWtlKTpcbiAgICogaGlnaC1mcmVxdWVuY3kgaW5oYXJtb25pYyBiZWxsIHBhcnRpYWxzICsgYnJpZ2h0IG1ldGFsbGljIHJhdHRsZSB0cmFuc2llbnQuXG4gICAqL1xuICBwcml2YXRlIHBsYXlKaW5nbGVTaGFrZShcbiAgICBjdHg6IEF1ZGlvQ29udGV4dCxcbiAgICBidXM6IEdhaW5Ob2RlLFxuICAgIHN0YXJ0VGltZTogbnVtYmVyLFxuICAgIGludGVuc2l0eSA9IDEuMCxcbiAgICBwaXRjaFNjYWxlID0gMS4wLFxuICApOiB2b2lkIHtcbiAgICBjb25zdCBwYXJ0aWFscyA9IFsyNzkzLjgzLCAzNTIwLjAsIDQxODYuMDEsIDUyNzQuMDRdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcGFydGlhbHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHQwID0gc3RhcnRUaW1lICsgaSAqIDAuMDA4O1xuICAgICAgY29uc3QgZHVyID0gMC4wOSArIGkgKiAwLjAxNTtcbiAgICAgIG9zYy50eXBlID0gaSAlIDIgPT09IDAgPyAnc2luZScgOiAndHJpYW5nbGUnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShwYXJ0aWFsc1tpXSAqIHBpdGNoU2NhbGUgKiAoMC45ODUgKyBNYXRoLnJhbmRvbSgpICogMC4wMyksIHQwKTtcblxuICAgICAgY29uc3QgcGVhayA9ICgwLjA0NSAtIGkgKiAwLjAwNykgKiBpbnRlbnNpdHk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDAxLCB0MCk7XG4gICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoTWF0aC5tYXgoMC4wMDQsIHBlYWspLCB0MCArIDAuMDA1KTtcbiAgICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwMSwgdDAgKyBkdXIpO1xuXG4gICAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChidXMpO1xuICAgICAgb3NjLnN0YXJ0KHQwKTtcbiAgICAgIG9zYy5zdG9wKHQwICsgZHVyICsgMC4wMTUpO1xuICAgIH1cblxuICAgIC8vIE1ldGFsbGljIHJhdHRsZSBzaGltbWVyIHZpYSBoaWdoLXBhc3NlZCBub2lzZSBidXJzdFxuICAgIGNvbnN0IG5vaXNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgIG5vaXNlLmJ1ZmZlciA9IHRoaXMuZ2V0Tm9pc2VCdWZmZXIoY3R4LCAwLjA3NSk7XG4gICAgY29uc3QgaHAgPSBjdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgaHAudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgaHAuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDYyMDAgKiBwaXRjaFNjYWxlLCBzdGFydFRpbWUpO1xuICAgIGhwLlEuc2V0VmFsdWVBdFRpbWUoMi44LCBzdGFydFRpbWUpO1xuXG4gICAgY29uc3QgbkdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG5HYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDAxLCBzdGFydFRpbWUpO1xuICAgIG5HYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC4wNzUgKiBpbnRlbnNpdHksIHN0YXJ0VGltZSArIDAuMDA2KTtcbiAgICBuR2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDAxLCBzdGFydFRpbWUgKyAwLjA3KTtcblxuICAgIG5vaXNlLmNvbm5lY3QoaHApO1xuICAgIGhwLmNvbm5lY3QobkdhaW4pO1xuICAgIG5HYWluLmNvbm5lY3QoYnVzKTtcbiAgICBub2lzZS5zdGFydChzdGFydFRpbWUpO1xuICAgIG5vaXNlLnN0b3Aoc3RhcnRUaW1lICsgMC4wOCk7XG4gIH1cblxuICBwdWJsaWMgcGxheURyb3AoKTogdm9pZCB7XG4gICAgY29uc3QgYWIgPSB0aGlzLmdldEN0eEFuZEJ1cygpO1xuICAgIGlmICghYWIpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgYnVzIH0gPSBhYjtcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICAvLyBTb2Z0IGRvd253YXJkIGFpcnkgd2hvb3NoXG4gICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDU0MCwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMjEwLCBub3cgKyAwLjE0KTtcbiAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDAxLCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjEyLCBub3cgKyAwLjAxNCk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDAxLCBub3cgKyAwLjE2KTtcbiAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICBnYWluLmNvbm5lY3QoYnVzKTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAwLjE4KTtcblxuICAgIC8vIExpZ2h0IGRvdWJsZSBzbGVpZ2gtYmVsbCBjaGltZS9qaW5nbGVcbiAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgMTU2Ny45OCwgbm93LCAwLjExLCAwLjA3NSwgJ3NpbmUnKTtcbiAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgMjA5My4wLCBub3cgKyAwLjAzMiwgMC4xMiwgMC4wNjUsICdzaW5lJyk7XG4gICAgdGhpcy5wbGF5SmluZ2xlU2hha2UoY3R4LCBidXMsIG5vdyArIDAuMDEsIDAuNjUsIDEuMDUpO1xuICB9XG5cbiAgcHVibGljIHBsYXlEZWxpdmVyKGNvbWJvOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBhYiA9IHRoaXMuZ2V0Q3R4QW5kQnVzKCk7XG4gICAgaWYgKCFhYikgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBidXMgfSA9IGFiO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcblxuICAgIC8vIFBlbnRhdG9uaWMgZmVzdGl2ZSBjaGltZSBhc2NlbmRpbmcgd2l0aCBjb21ib1xuICAgIGNvbnN0IHNjYWxlID0gWzUyMy4yNSwgNTg3LjMzLCA2NTkuMjUsIDc4My45OSwgODgwLjAsIDEwNDYuNSwgMTE3NC42NiwgMTMxOC41MV07XG4gICAgY29uc3QgaWR4ID0gTWF0aC5taW4oTWF0aC5tYXgoMCwgY29tYm8gLSAxKSwgc2NhbGUubGVuZ3RoIC0gMSk7XG4gICAgY29uc3Qgcm9vdCA9IHNjYWxlW2lkeF07XG4gICAgY29uc3QgcGl0Y2hCb29zdCA9IDEgKyBNYXRoLm1pbihjb21ibyAtIDEsIDYpICogMC4wNDU7XG5cbiAgICAvLyBGZXN0aXZlIHNsZWlnaC1iZWxsIGRvdWJsZSBqaW5nbGVcbiAgICB0aGlzLnBsYXlKaW5nbGVTaGFrZShjdHgsIGJ1cywgbm93LCAwLjk1LCBwaXRjaEJvb3N0KTtcbiAgICB0aGlzLnBsYXlKaW5nbGVTaGFrZShjdHgsIGJ1cywgbm93ICsgMC4wODUsIDAuNzgsIHBpdGNoQm9vc3QgKiAxLjA4KTtcblxuICAgIC8vIFdhcm0gcmVzb25hbnQgY2hvcmQgY2hpbWVcbiAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgcm9vdCwgbm93LCAwLjMsIDAuMTksICd0cmlhbmdsZScpO1xuICAgIHRoaXMucGxheUJlbGxUb25lKGN0eCwgYnVzLCByb290ICogMS4yNSwgbm93ICsgMC4wNiwgMC4zMiwgMC4xNiwgJ3RyaWFuZ2xlJyk7XG5cbiAgICAvLyBFeHRyYSBmYW5mYXJlIHRyaWFkICYgc3BhcmtsZSBiZWxscyBvbiBjb21ibyBtaWxlc3RvbmVzXG4gICAgaWYgKGNvbWJvID49IDIpIHtcbiAgICAgIHRoaXMucGxheUJlbGxUb25lKGN0eCwgYnVzLCByb290ICogMS41LCBub3cgKyAwLjEyLCAwLjM2LCAwLjE3LCAndHJpYW5nbGUnKTtcbiAgICB9XG4gICAgaWYgKGNvbWJvID49IDQpIHtcbiAgICAgIHRoaXMucGxheUJlbGxUb25lKGN0eCwgYnVzLCByb290ICogMiwgbm93ICsgMC4xOCwgMC40MiwgMC4xNSwgJ3NpbmUnKTtcbiAgICAgIHRoaXMucGxheUppbmdsZVNoYWtlKGN0eCwgYnVzLCBub3cgKyAwLjE3LCAwLjg1LCBwaXRjaEJvb3N0ICogMS4xNSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlNaXNzKCk6IHZvaWQge1xuICAgIGNvbnN0IGFiID0gdGhpcy5nZXRDdHhBbmRCdXMoKTtcbiAgICBpZiAoIWFiKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIGJ1cyB9ID0gYWI7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxOTAsIG5vdyk7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDk1LCBub3cgKyAwLjE1KTtcbiAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDAxLCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjE1LCBub3cgKyAwLjAxKTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDEsIG5vdyArIDAuMTYpO1xuICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChidXMpO1xuICAgIG9zYy5zdGFydChub3cpO1xuICAgIG9zYy5zdG9wKG5vdyArIDAuMTgpO1xuICB9XG5cbiAgcHVibGljIHBsYXlIaXQoKTogdm9pZCB7XG4gICAgY29uc3QgYWIgPSB0aGlzLmdldEN0eEFuZEJ1cygpO1xuICAgIGlmICghYWIpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgYnVzIH0gPSBhYjtcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICAvLyBMb3cgaW1wYWN0IGJ1bXBcbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDE2MCwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoNDgsIG5vdyArIDAuMjQpO1xuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMDEsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMjQsIG5vdyArIDAuMDEpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwMSwgbm93ICsgMC4yNik7XG4gICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KGJ1cyk7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC4yOCk7XG5cbiAgICAvLyBJY3kgbm9pc2UgYnVyc3RcbiAgICBjb25zdCBub2lzZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICBub2lzZS5idWZmZXIgPSB0aGlzLmdldE5vaXNlQnVmZmVyKGN0eCwgMC4xNCk7XG4gICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGZpbHRlci50eXBlID0gJ2JhbmRwYXNzJztcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDE0MDAsIG5vdyk7XG4gICAgY29uc3QgbkdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG5HYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xNiwgbm93KTtcbiAgICBuR2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMTQpO1xuICAgIG5vaXNlLmNvbm5lY3QoZmlsdGVyKTtcbiAgICBmaWx0ZXIuY29ubmVjdChuR2Fpbik7XG4gICAgbkdhaW4uY29ubmVjdChidXMpO1xuICAgIG5vaXNlLnN0YXJ0KG5vdyk7XG4gIH1cblxuICBwdWJsaWMgcGxheVNoaWVsZEJhc2goKTogdm9pZCB7XG4gICAgY29uc3QgYWIgPSB0aGlzLmdldEN0eEFuZEJ1cygpO1xuICAgIGlmICghYWIpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgYnVzIH0gPSBhYjtcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIDg4MCwgbm93LCAwLjIsIDAuMTgsICdzaW5lJyk7XG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIDEzMTguNSwgbm93ICsgMC4wNSwgMC4yNCwgMC4xNiwgJ3RyaWFuZ2xlJyk7XG4gICAgdGhpcy5wbGF5SmluZ2xlU2hha2UoY3R4LCBidXMsIG5vdyArIDAuMDIsIDAuNywgMS4xKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5UG93ZXJVcCh0eXBlOiBQb3dlclVwVHlwZSk6IHZvaWQge1xuICAgIGNvbnN0IGFiID0gdGhpcy5nZXRDdHhBbmRCdXMoKTtcbiAgICBpZiAoIWFiKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIGJ1cyB9ID0gYWI7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IG5vdGVzID1cbiAgICAgIHR5cGUgPT09ICdzaGllbGQnXG4gICAgICAgID8gWzUyMy4yNSwgNjU5LjI1LCA3ODMuOTksIDEwNDYuNSwgMTMxOC41MV1cbiAgICAgICAgOiBbNTg3LjMzLCA3MzkuOTksIDg4MC4wLCAxMTc0LjY2LCAxNDc5Ljk4XTtcbiAgICBub3Rlcy5mb3JFYWNoKChmLCBpKSA9PiB7XG4gICAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgZiwgbm93ICsgaSAqIDAuMDUyLCAwLjI4LCAwLjE2LCAndHJpYW5nbGUnKTtcbiAgICB9KTtcbiAgICAvLyBTaGltbWVyaW5nIGFzY2VuZGluZyBzbGVpZ2gtYmVsbCBqaW5nbGUgYnVyc3RzXG4gICAgdGhpcy5wbGF5SmluZ2xlU2hha2UoY3R4LCBidXMsIG5vdyArIDAuMDIsIDAuODUsIDAuOTYpO1xuICAgIHRoaXMucGxheUppbmdsZVNoYWtlKGN0eCwgYnVzLCBub3cgKyAwLjEyLCAwLjk1LCAxLjA4KTtcbiAgICB0aGlzLnBsYXlKaW5nbGVTaGFrZShjdHgsIGJ1cywgbm93ICsgMC4yMiwgMC44LCAxLjE4KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5VHVyYm9Cb29zdCgpOiB2b2lkIHtcbiAgICBjb25zdCBhYiA9IHRoaXMuZ2V0Q3R4QW5kQnVzKCk7XG4gICAgaWYgKCFhYikgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBidXMgfSA9IGFiO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcblxuICAgIC8vIFB1bmNoeSByaXNpbmcgYWVyb2R5bmFtaWMgd2hvb3NoXG4gICAgY29uc3Qgbm9pc2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgbm9pc2UuYnVmZmVyID0gdGhpcy5nZXROb2lzZUJ1ZmZlcihjdHgsIDAuNDIpO1xuICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBmaWx0ZXIudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgzNDAsIG5vdyk7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDI4MDAsIG5vdyArIDAuMjIpO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg5MDAsIG5vdyArIDAuNCk7XG4gICAgZmlsdGVyLlEuc2V0VmFsdWVBdFRpbWUoMS42LCBub3cpO1xuXG4gICAgY29uc3QgbkdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG5HYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIG5vdyk7XG4gICAgbkdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjI2LCBub3cgKyAwLjA1KTtcbiAgICBuR2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDAxLCBub3cgKyAwLjQyKTtcblxuICAgIG5vaXNlLmNvbm5lY3QoZmlsdGVyKTtcbiAgICBmaWx0ZXIuY29ubmVjdChuR2Fpbik7XG4gICAgbkdhaW4uY29ubmVjdChidXMpO1xuICAgIG5vaXNlLnN0YXJ0KG5vdyk7XG5cbiAgICAvLyBSaXNpbmcgcG93ZXIgc3dlZXBcbiAgICBjb25zdCBzd2VlcCA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3Qgc0dhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIHN3ZWVwLnR5cGUgPSAnc2F3dG9vdGgnO1xuICAgIHN3ZWVwLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxODAsIG5vdyk7XG4gICAgc3dlZXAuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoNzQwLCBub3cgKyAwLjIpO1xuICAgIGNvbnN0IGxwID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGxwLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgbHAuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDE2MDAsIG5vdyk7XG4gICAgc0dhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgbm93KTtcbiAgICBzR2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMTIsIG5vdyArIDAuMDMpO1xuICAgIHNHYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDEsIG5vdyArIDAuMjYpO1xuICAgIHN3ZWVwLmNvbm5lY3QobHApO1xuICAgIGxwLmNvbm5lY3Qoc0dhaW4pO1xuICAgIHNHYWluLmNvbm5lY3QoYnVzKTtcbiAgICBzd2VlcC5zdGFydChub3cpO1xuICAgIHN3ZWVwLnN0b3Aobm93ICsgMC4yOCk7XG5cbiAgICAvLyBFbmVyZ2V0aWMgc2xlaWdoLWJlbGwgZGFzaCBqaW5nbGUgZmFuZmFyZVxuICAgIHRoaXMucGxheUppbmdsZVNoYWtlKGN0eCwgYnVzLCBub3csIDEuMSwgMS4wKTtcbiAgICB0aGlzLnBsYXlKaW5nbGVTaGFrZShjdHgsIGJ1cywgbm93ICsgMC4wOCwgMS4wNSwgMS4xMik7XG4gICAgdGhpcy5wbGF5SmluZ2xlU2hha2UoY3R4LCBidXMsIG5vdyArIDAuMTYsIDAuOTUsIDEuMjQpO1xuICAgIHRoaXMucGxheUJlbGxUb25lKGN0eCwgYnVzLCA3ODMuOTksIG5vdywgMC4yMiwgMC4xNSwgJ3RyaWFuZ2xlJyk7XG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIDEwNDYuNSwgbm93ICsgMC4wNiwgMC4yNiwgMC4xNywgJ3RyaWFuZ2xlJyk7XG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIDE1NjcuOTgsIG5vdyArIDAuMTIsIDAuMywgMC4xNSwgJ3NpbmUnKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5VHVyYm9TbWFzaCgpOiB2b2lkIHtcbiAgICBjb25zdCBhYiA9IHRoaXMuZ2V0Q3R4QW5kQnVzKCk7XG4gICAgaWYgKCFhYikgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBidXMgfSA9IGFiO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcblxuICAgIC8vIFB1bmNoeSBzbWFzaCB0aHVkXG4gICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgyMjAsIG5vdyk7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDY0LCBub3cgKyAwLjE2KTtcbiAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMjQsIG5vdyArIDAuMDEpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwMSwgbm93ICsgMC4xOCk7XG4gICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KGJ1cyk7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC4yKTtcblxuICAgIC8vIENyaXNwIGljeSBjcnVuY2ggYnVyc3RcbiAgICBjb25zdCBub2lzZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICBub2lzZS5idWZmZXIgPSB0aGlzLmdldE5vaXNlQnVmZmVyKGN0eCwgMC4xNik7XG4gICAgY29uc3QgYnAgPSBjdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgYnAudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgYnAuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDI0MDAsIG5vdyk7XG4gICAgYnAuUS5zZXRWYWx1ZUF0VGltZSgxLjQsIG5vdyk7XG4gICAgY29uc3QgbkdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG5HYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4yLCBub3cpO1xuICAgIG5HYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDEsIG5vdyArIDAuMTUpO1xuICAgIG5vaXNlLmNvbm5lY3QoYnApO1xuICAgIGJwLmNvbm5lY3QobkdhaW4pO1xuICAgIG5HYWluLmNvbm5lY3QoYnVzKTtcbiAgICBub2lzZS5zdGFydChub3cpO1xuXG4gICAgLy8gVmljdG9yaW91cyBicmlnaHQgc2xlaWdoLWJlbGwgY2hpbWVcbiAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgMTA0Ni41LCBub3cgKyAwLjAyLCAwLjIyLCAwLjE1LCAndHJpYW5nbGUnKTtcbiAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgMTU2Ny45OCwgbm93ICsgMC4wNiwgMC4yNiwgMC4xNCwgJ3NpbmUnKTtcbiAgICB0aGlzLnBsYXlKaW5nbGVTaGFrZShjdHgsIGJ1cywgbm93ICsgMC4wMiwgMC45LCAxLjE1KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5V2luZEd1c3QoKTogdm9pZCB7XG4gICAgY29uc3QgYWIgPSB0aGlzLmdldEN0eEFuZEJ1cygpO1xuICAgIGlmICghYWIpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgYnVzIH0gPSBhYjtcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICBjb25zdCBub2lzZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICBub2lzZS5idWZmZXIgPSB0aGlzLmdldE5vaXNlQnVmZmVyKGN0eCwgMC4zNik7XG4gICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGZpbHRlci50eXBlID0gJ2JhbmRwYXNzJztcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDY1MCwgbm93KTtcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMTY1MCwgbm93ICsgMC4xOCk7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDUyMCwgbm93ICsgMC4zNSk7XG4gICAgZmlsdGVyLlEuc2V0VmFsdWVBdFRpbWUoMy4yLCBub3cpO1xuXG4gICAgY29uc3QgbkdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG5HYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDAxLCBub3cpO1xuICAgIG5HYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC4xMSwgbm93ICsgMC4wNyk7XG4gICAgbkdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwMSwgbm93ICsgMC4zNSk7XG5cbiAgICBub2lzZS5jb25uZWN0KGZpbHRlcik7XG4gICAgZmlsdGVyLmNvbm5lY3QobkdhaW4pO1xuICAgIG5HYWluLmNvbm5lY3QoYnVzKTtcbiAgICBub2lzZS5zdGFydChub3cpO1xuICB9XG5cbiAgcHVibGljIHBsYXlNaWxlc3RvbmVGYW5mYXJlKCk6IHZvaWQge1xuICAgIGNvbnN0IGFiID0gdGhpcy5nZXRDdHhBbmRCdXMoKTtcbiAgICBpZiAoIWFiKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIGJ1cyB9ID0gYWI7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgLy8gSm95ZnVsIGFzY2VuZGluZyBob2xpZGF5IGNoaW1lIGZhbmZhcmUgKEM1IC0+IEU1IC0+IEc1IC0+IEM2IC0+IEU2IC0+IEc2KVxuICAgIGNvbnN0IGZhbmZhcmUgPSBbNTIzLjI1LCA2NTkuMjUsIDc4My45OSwgMTA0Ni41LCAxMzE4LjUxLCAxNTY3Ljk4XTtcbiAgICBmYW5mYXJlLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgIGNvbnN0IHQgPSBub3cgKyBpICogMC4wNzU7XG4gICAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgZnJlcSwgdCwgMC4zNiArIGkgKiAwLjA0LCAwLjE5LCBpID49IDQgPyAnc2luZScgOiAndHJpYW5nbGUnKTtcbiAgICB9KTtcblxuICAgIC8vIFdhcm0gY2VsZWJyYXRvcnkgY2hvcmQgc3dlbGwgb24gdGhlIHBlYWtcbiAgICBjb25zdCBjaG9yZFRpbWUgPSBub3cgKyAwLjQyO1xuICAgIHRoaXMucGxheUJlbGxUb25lKGN0eCwgYnVzLCA1MjMuMjUsIGNob3JkVGltZSwgMC41NSwgMC4xNCwgJ3RyaWFuZ2xlJyk7XG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIDc4My45OSwgY2hvcmRUaW1lLCAwLjU1LCAwLjE0LCAndHJpYW5nbGUnKTtcbiAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgMTA0Ni41LCBjaG9yZFRpbWUsIDAuNjIsIDAuMTcsICdzaW5lJyk7XG5cbiAgICAvLyBTcGFya2xpbmcgc2xlaWdoLWJlbGwgamluZ2xlIGJ1cnN0c1xuICAgIHRoaXMucGxheUppbmdsZVNoYWtlKGN0eCwgYnVzLCBub3cgKyAwLjAyLCAxLjAsIDEuMCk7XG4gICAgdGhpcy5wbGF5SmluZ2xlU2hha2UoY3R4LCBidXMsIG5vdyArIDAuMTgsIDEuMDUsIDEuMTIpO1xuICAgIHRoaXMucGxheUppbmdsZVNoYWtlKGN0eCwgYnVzLCBub3cgKyAwLjM2LCAxLjE1LCAxLjIyKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5RWxmQ2hpbWUoKTogdm9pZCB7XG4gICAgY29uc3QgYWIgPSB0aGlzLmdldEN0eEFuZEJ1cygpO1xuICAgIGlmICghYWIpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgYnVzIH0gPSBhYjtcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICAvLyBMaWdodCwgY3V0ZSB0d2lua2xpbmcgZmFpcnktZWxmIGNoaW1lXG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIDExNzQuNjYsIG5vdywgMC4xNCwgMC4xMiwgJ3NpbmUnKTtcbiAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgMTU2Ny45OCwgbm93ICsgMC4wNDUsIDAuMTgsIDAuMTMsICdzaW5lJyk7XG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIDIwOTMuMCwgbm93ICsgMC4wOTUsIDAuMjIsIDAuMSwgJ3RyaWFuZ2xlJyk7XG4gICAgdGhpcy5wbGF5SmluZ2xlU2hha2UoY3R4LCBidXMsIG5vdyArIDAuMDIsIDAuNTUsIDEuMjUpO1xuICB9XG5cbiAgcHVibGljIHBsYXlVaUNsaWNrKCk6IHZvaWQge1xuICAgIGNvbnN0IGFiID0gdGhpcy5nZXRDdHhBbmRCdXMoKTtcbiAgICBpZiAoIWFiKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIGJ1cyB9ID0gYWI7XG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIDk4Ny43NywgY3R4LmN1cnJlbnRUaW1lLCAwLjEyLCAwLjEyLCAndHJpYW5nbGUnKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5R2FtZU92ZXIoKTogdm9pZCB7XG4gICAgY29uc3QgYWIgPSB0aGlzLmdldEN0eEFuZEJ1cygpO1xuICAgIGlmICghYWIpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgYnVzIH0gPSBhYjtcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgY29uc3Qgbm90ZXMgPSBbNjU5LjI1LCA1ODcuMzMsIDUyMy4yNSwgMzkyLjBdO1xuICAgIG5vdGVzLmZvckVhY2goKGYsIGkpID0+IHtcbiAgICAgIHRoaXMucGxheUJlbGxUb25lKGN0eCwgYnVzLCBmLCBub3cgKyBpICogMC4xMywgMC4zNiwgMC4xNiwgJ3RyaWFuZ2xlJyk7XG4gICAgfSk7XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IGZlc3RpdmVBdWRpbyA9IG5ldyBGZXN0aXZlQXVkaW8oKTtcbiIsICJpbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSwgcmVnaXN0ZXJBdXRvU2F2ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG5jb25zdCBISUdIX1NDT1JFX0tFWSA9ICdzbGVpZ2hfZGFzaF9oaWdoX3Njb3JlJztcblxubGV0IGNhY2hlZEhpZ2hTY29yZSA9IDA7XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBpbml0SGlnaFNjb3JlKCk6IFByb21pc2U8bnVtYmVyPiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gYXdhaXQgbG9hZFN0YXRlPG51bWJlcj4oSElHSF9TQ09SRV9LRVksIDApO1xuICAgIGNhY2hlZEhpZ2hTY29yZSA9IE51bWJlci5pc0Zpbml0ZShyYXcpICYmIHJhdyA+IDAgPyBNYXRoLmZsb29yKHJhdykgOiAwO1xuICB9IGNhdGNoIHtcbiAgICBjYWNoZWRIaWdoU2NvcmUgPSAwO1xuICB9XG4gIHJldHVybiBjYWNoZWRIaWdoU2NvcmU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRDYWNoZWRIaWdoU2NvcmUoKTogbnVtYmVyIHtcbiAgcmV0dXJuIGNhY2hlZEhpZ2hTY29yZTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RIaWdoU2NvcmUoc2NvcmU6IG51bWJlcik6IFByb21pc2U8Ym9vbGVhbj4ge1xuICBjb25zdCBjbGVhbiA9IE51bWJlci5pc0Zpbml0ZShzY29yZSkgPyBNYXRoLm1heCgwLCBNYXRoLmZsb29yKHNjb3JlKSkgOiAwO1xuICBpZiAoY2xlYW4gPiBjYWNoZWRIaWdoU2NvcmUpIHtcbiAgICBjYWNoZWRIaWdoU2NvcmUgPSBjbGVhbjtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgc2F2ZVN0YXRlKEhJR0hfU0NPUkVfS0VZLCBjYWNoZWRIaWdoU2NvcmUpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlIHN0b3JhZ2UgZXJyb3JzIGluIHJlc3RyaWN0ZWQgZW52aXJvbm1lbnRzXG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIHJldHVybiBmYWxzZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldHVwQXV0b1NhdmUoZ2V0U2NvcmU6ICgpID0+IG51bWJlcik6ICgpID0+IHZvaWQge1xuICByZXR1cm4gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgICAoKSA9PiB7XG4gICAgICBjb25zdCBjdXJyZW50ID0gTWF0aC5tYXgoY2FjaGVkSGlnaFNjb3JlLCBNYXRoLmZsb29yKGdldFNjb3JlKCkpKTtcbiAgICAgIGNhY2hlZEhpZ2hTY29yZSA9IGN1cnJlbnQ7XG4gICAgICByZXR1cm4geyBbSElHSF9TQ09SRV9LRVldOiBjdXJyZW50IH07XG4gICAgfSxcbiAgICB7IGludGVydmFsTXM6IDEyMDAwIH0sXG4gICk7XG59XG4iLCAiaW50ZXJmYWNlIEJlZm9yZUluc3RhbGxQcm9tcHRFdmVudCBleHRlbmRzIEV2ZW50IHtcbiAgcmVhZG9ubHkgcGxhdGZvcm1zOiBzdHJpbmdbXTtcbiAgcmVhZG9ubHkgdXNlckNob2ljZTogUHJvbWlzZTx7IG91dGNvbWU6ICdhY2NlcHRlZCcgfCAnZGlzbWlzc2VkJzsgcGxhdGZvcm06IHN0cmluZyB9PjtcbiAgcHJvbXB0KCk6IFByb21pc2U8dm9pZD47XG59XG5cbmxldCBkZWZlcnJlZFByb21wdDogQmVmb3JlSW5zdGFsbFByb21wdEV2ZW50IHwgbnVsbCA9IG51bGw7XG5sZXQgaW5zdGFsbFVpQm91bmQgPSBmYWxzZTtcblxuZnVuY3Rpb24gaXNTdGFuZGFsb25lRGlzcGxheSgpOiBib29sZWFuIHtcbiAgY29uc3Qgc3RhbmRhbG9uZU1lZGlhID0gd2luZG93Lm1hdGNoTWVkaWE/LignKGRpc3BsYXktbW9kZTogc3RhbmRhbG9uZSknKS5tYXRjaGVzID8/IGZhbHNlO1xuICBjb25zdCBuYXZpZ2F0b3JTdGFuZGFsb25lID1cbiAgICAobmF2aWdhdG9yIGFzIE5hdmlnYXRvciAmIHsgc3RhbmRhbG9uZT86IGJvb2xlYW4gfSkuc3RhbmRhbG9uZSA9PT0gdHJ1ZTtcbiAgcmV0dXJuIHN0YW5kYWxvbmVNZWRpYSB8fCBuYXZpZ2F0b3JTdGFuZGFsb25lO1xufVxuXG5mdW5jdGlvbiBpc0FwcGxlTW9iaWxlKCk6IGJvb2xlYW4ge1xuICBjb25zdCB1YSA9IG5hdmlnYXRvci51c2VyQWdlbnQgfHwgJyc7XG4gIGNvbnN0IGlvc0RldmljZSA9IC9pUGFkfGlQaG9uZXxpUG9kLy50ZXN0KHVhKTtcbiAgY29uc3QgaVBhZERlc2t0b3BVYSA9IG5hdmlnYXRvci5wbGF0Zm9ybSA9PT0gJ01hY0ludGVsJyAmJiBuYXZpZ2F0b3IubWF4VG91Y2hQb2ludHMgPiAxO1xuICByZXR1cm4gaW9zRGV2aWNlIHx8IGlQYWREZXNrdG9wVWE7XG59XG5cbmZ1bmN0aW9uIHJlZ2lzdGVyU2VydmljZVdvcmtlcigpOiB2b2lkIHtcbiAgaWYgKCEoJ3NlcnZpY2VXb3JrZXInIGluIG5hdmlnYXRvcikpIHJldHVybjtcblxuICBjb25zdCByZWdpc3RlciA9ICgpID0+IHtcbiAgICBuYXZpZ2F0b3Iuc2VydmljZVdvcmtlclxuICAgICAgLnJlZ2lzdGVyKCdzdy5qcycsIHsgdXBkYXRlVmlhQ2FjaGU6ICdub25lJyB9KVxuICAgICAgLmNhdGNoKCgpID0+IHtcbiAgICAgICAgLy8gU2VydmljZSB3b3JrZXJzIHJlcXVpcmUgSFRUUFMvbG9jYWxob3N0IGFuZCBtYXkgYmUgYmxvY2tlZCBpbiBlbWJlZGRlZCB2aWV3c1xuICAgICAgfSk7XG4gIH07XG5cbiAgaWYgKGRvY3VtZW50LnJlYWR5U3RhdGUgPT09ICdjb21wbGV0ZScpIHtcbiAgICByZWdpc3RlcigpO1xuICB9IGVsc2Uge1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdsb2FkJywgcmVnaXN0ZXIsIHsgb25jZTogdHJ1ZSB9KTtcbiAgfVxufVxuXG5mdW5jdGlvbiBzZXR1cEluc3RhbGxVaSgpOiB2b2lkIHtcbiAgaWYgKGluc3RhbGxVaUJvdW5kKSByZXR1cm47XG4gIGNvbnN0IGluc3RhbGxCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zdGFsbC1idG4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudCB8IG51bGw7XG4gIGNvbnN0IG1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3RhbGwtbW9kYWwnKSBhcyBIVE1MRWxlbWVudCB8IG51bGw7XG4gIGNvbnN0IGNsb3NlQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3RhbGwtbW9kYWwtY2xvc2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudCB8IG51bGw7XG4gIGNvbnN0IGlPU1N0ZXBzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3RhbGwtc3RlcHMtaW9zJykgYXMgSFRNTEVsZW1lbnQgfCBudWxsO1xuICBjb25zdCBnZW5lcmljU3RlcHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zdGFsbC1zdGVwcy1nZW5lcmljJykgYXMgSFRNTEVsZW1lbnQgfCBudWxsO1xuICBjb25zdCBtb2RhbExlYWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zdGFsbC1tb2RhbC1sZWFkJykgYXMgSFRNTEVsZW1lbnQgfCBudWxsO1xuXG4gIGlmICghaW5zdGFsbEJ0biB8fCAhbW9kYWwgfHwgIWNsb3NlQnRuKSByZXR1cm47XG4gIGluc3RhbGxVaUJvdW5kID0gdHJ1ZTtcblxuICBjb25zdCBhcHBsZU1vYmlsZSA9IGlzQXBwbGVNb2JpbGUoKTtcbiAgaWYgKGlPU1N0ZXBzKSBpT1NTdGVwcy5oaWRkZW4gPSAhYXBwbGVNb2JpbGU7XG4gIGlmIChnZW5lcmljU3RlcHMpIGdlbmVyaWNTdGVwcy5oaWRkZW4gPSBhcHBsZU1vYmlsZTtcbiAgaWYgKG1vZGFsTGVhZCAmJiBhcHBsZU1vYmlsZSkge1xuICAgIG1vZGFsTGVhZC50ZXh0Q29udGVudCA9ICdBZGQgU2xlaWdoIERhc2ggdG8geW91ciBIb21lIFNjcmVlbiB0byBwbGF5IGZ1bGwtc2NyZWVuLCBldmVuIG9mZmxpbmUuJztcbiAgfVxuXG4gIGNvbnN0IHN5bmNJbnN0YWxsZWRTdGF0ZSA9ICgpID0+IHtcbiAgICBjb25zdCBpbnN0YWxsZWQgPSBpc1N0YW5kYWxvbmVEaXNwbGF5KCk7XG4gICAgaW5zdGFsbEJ0bi5oaWRkZW4gPSBpbnN0YWxsZWQ7XG4gICAgaWYgKGluc3RhbGxlZCkge1xuICAgICAgY2xvc2VNb2RhbCgpO1xuICAgIH1cbiAgfTtcblxuICBsZXQgbGFzdEZvY3VzOiBIVE1MRWxlbWVudCB8IG51bGwgPSBudWxsO1xuXG4gIGZ1bmN0aW9uIG9wZW5Nb2RhbCgpOiB2b2lkIHtcbiAgICBsYXN0Rm9jdXMgPSBkb2N1bWVudC5hY3RpdmVFbGVtZW50IGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgPyBkb2N1bWVudC5hY3RpdmVFbGVtZW50IDogbnVsbDtcbiAgICBtb2RhbCEuaGlkZGVuID0gZmFsc2U7XG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IG1vZGFsIS5jbGFzc0xpc3QuYWRkKCdvcGVuJykpO1xuICAgIGNsb3NlQnRuIS5mb2N1cyh7IHByZXZlbnRTY3JvbGw6IHRydWUgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBjbG9zZU1vZGFsKCk6IHZvaWQge1xuICAgIGlmIChtb2RhbCEuaGlkZGVuKSByZXR1cm47XG4gICAgbW9kYWwhLmNsYXNzTGlzdC5yZW1vdmUoJ29wZW4nKTtcbiAgICB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoIW1vZGFsIS5jbGFzc0xpc3QuY29udGFpbnMoJ29wZW4nKSkgbW9kYWwhLmhpZGRlbiA9IHRydWU7XG4gICAgfSwgMTgwKTtcbiAgICBsYXN0Rm9jdXM/LmZvY3VzKHsgcHJldmVudFNjcm9sbDogdHJ1ZSB9KTtcbiAgfVxuXG4gIGluc3RhbGxCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBhc3luYyAoZSkgPT4ge1xuICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgaWYgKGlzU3RhbmRhbG9uZURpc3BsYXkoKSkge1xuICAgICAgaW5zdGFsbEJ0bi5oaWRkZW4gPSB0cnVlO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChkZWZlcnJlZFByb21wdCkge1xuICAgICAgY29uc3QgcHJvbXB0RXZlbnQgPSBkZWZlcnJlZFByb21wdDtcbiAgICAgIGRlZmVycmVkUHJvbXB0ID0gbnVsbDtcbiAgICAgIGluc3RhbGxCdG4uY2xhc3NMaXN0LnJlbW92ZSgncHJvbXB0LXJlYWR5Jyk7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBwcm9tcHRFdmVudC5wcm9tcHQoKTtcbiAgICAgICAgY29uc3QgY2hvaWNlID0gYXdhaXQgcHJvbXB0RXZlbnQudXNlckNob2ljZTtcbiAgICAgICAgaWYgKGNob2ljZS5vdXRjb21lID09PSAnYWNjZXB0ZWQnKSB7XG4gICAgICAgICAgaW5zdGFsbEJ0bi5oaWRkZW4gPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgb3Blbk1vZGFsKCk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgb3Blbk1vZGFsKCk7XG4gIH0pO1xuXG4gIGNsb3NlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgIGNsb3NlTW9kYWwoKTtcbiAgfSk7XG5cbiAgbW9kYWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgIGlmIChlLnRhcmdldCA9PT0gbW9kYWwpIGNsb3NlTW9kYWwoKTtcbiAgfSk7XG5cbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ2tleWRvd24nLFxuICAgIChlKSA9PiB7XG4gICAgICBpZiAoZS5rZXkgPT09ICdFc2NhcGUnICYmICFtb2RhbC5oaWRkZW4pIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBjbG9zZU1vZGFsKCk7XG4gICAgICB9XG4gICAgfSxcbiAgICB0cnVlLFxuICApO1xuXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdiZWZvcmVpbnN0YWxscHJvbXB0JywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgZGVmZXJyZWRQcm9tcHQgPSBlIGFzIEJlZm9yZUluc3RhbGxQcm9tcHRFdmVudDtcbiAgICBpbnN0YWxsQnRuLmNsYXNzTGlzdC5hZGQoJ3Byb21wdC1yZWFkeScpO1xuICAgIGluc3RhbGxCdG4uaGlkZGVuID0gZmFsc2U7XG4gIH0pO1xuXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdhcHBpbnN0YWxsZWQnLCAoKSA9PiB7XG4gICAgZGVmZXJyZWRQcm9tcHQgPSBudWxsO1xuICAgIGluc3RhbGxCdG4uY2xhc3NMaXN0LnJlbW92ZSgncHJvbXB0LXJlYWR5Jyk7XG4gICAgaW5zdGFsbEJ0bi5oaWRkZW4gPSB0cnVlO1xuICAgIGNsb3NlTW9kYWwoKTtcbiAgfSk7XG5cbiAgd2luZG93Lm1hdGNoTWVkaWE/LignKGRpc3BsYXktbW9kZTogc3RhbmRhbG9uZSknKS5hZGRFdmVudExpc3RlbmVyPy4oJ2NoYW5nZScsIHN5bmNJbnN0YWxsZWRTdGF0ZSk7XG5cbiAgLy8gVGhlIGluc3RhbGwgYnV0dG9uIGxpdmVzIGluIHRoZSBtYWluIG1lbnU7IGtlZXAgaXQgaGlkZGVuIHdoZW4gbGF1bmNoZWQgYXMgYW4gaW5zdGFsbGVkIGFwcC5cbiAgc3luY0luc3RhbGxlZFN0YXRlKCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXR1cFB3YSgpOiB2b2lkIHtcbiAgcmVnaXN0ZXJTZXJ2aWNlV29ya2VyKCk7XG4gIHNldHVwSW5zdGFsbFVpKCk7XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFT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ZSxNQUFNO0FBQUEsUUFDckM7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRO0FBQ04sYUFBSyxNQUFNLE1BQU0sV0FBVztBQUFBLE1BQzlCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsYUFBSyxNQUFNLE9BQU8sV0FBVztBQUFBLE1BQy9CO0FBQUEsTUFDQSxZQUFZO0FBQ1YsWUFBSSxXQUFZLGVBQWMsWUFBWTtBQUFBLE1BQzVDO0FBQUEsTUFDQSxjQUFjO0FBQ1osWUFBSSxXQUFZLGVBQWMsWUFBWTtBQUFBLE1BQzVDO0FBQUEsTUFDQSxXQUFXO0FBQ1Qsc0JBQWMsU0FBUztBQUFBLE1BQ3pCO0FBQUEsTUFDQSxnQkFBZ0I7QUFDZCxlQUFPLGNBQWMsY0FBYztBQUFBLE1BQ3JDO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLEtBQUs7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiLCAidGludCIsICJzcHIiLCAiUGhhc2VyIl0KfQo=
