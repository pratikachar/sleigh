(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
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

  // ../tmp/pf-build-phaser-shim-QfQioJ/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-QfQioJ/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // ../home/sandbox/node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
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

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/scenes/GameScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // ../opt/pillowfort/web-kit/platform.ts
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

  // ../opt/pillowfort/web-kit/audio.ts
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

  // src/audio.ts
  var FestiveAudio = class {
    manager;
    bgmLoaded = false;
    bgmStarted = false;
    constructor() {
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

  // src/storage.ts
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

  // src/scenes/GameScene.ts
  var gameEvents = new eventemitter3_default();
  var CHIMNEY_OFFSETS = {
    a: { dx: 337 - 256, dy: 196 - 512 },
    // +81, -316
    b: { dx: 211 - 256, dy: 222 - 512 }
    // -45, -290
  };
  var GameScene = class extends import_phaser.default.Scene {
    TURBO_DURATION = 2.6;
    TURBO_RECHARGE_PER_SEC = 10.5;
    // Viewport & responsive metrics
    viewW = 1280;
    viewH = 720;
    s = 1;
    // uniform world scale factor
    groundY = 700;
    sleighX = 220;
    currentSleighX = 220;
    minSleighY = 100;
    maxSleighY = 500;
    // Game state
    screen = "title";
    score = 0;
    highScore = 0;
    combo = 1;
    maxCombo = 1;
    lives = 3;
    giftsDelivered = 0;
    distance = 0;
    baseScrollSpeed = 235;
    scrollSpeed = 235;
    elapsedRun = 0;
    // Player sleigh state
    sleigh;
    sleighLanternGlow;
    turboAura;
    shieldBubble;
    speedLinesGfx;
    fxGfx;
    sleighY = 260;
    sleighVy = 0;
    sleighDashOffsetX = 0;
    sleighWindOffsetX = 0;
    invulnTimer = 0;
    hitFlashTimer = 0;
    dropCooldown = 0;
    shieldRemaining = 0;
    multiRemaining = 0;
    turboCharge = 100;
    turboRemaining = 0;
    turboGraceTimer = 0;
    hazardsSmashed = 0;
    milestonesReached = 0;
    elfAssists = 0;
    activeWind = null;
    windAudioCooldown = 0;
    trailTimer = 0;
    afterimageTimer = 0;
    // Input state
    keys;
    pointerDown = false;
    pointerStartX = 0;
    pointerStartY = 0;
    pointerMoved = false;
    pointerTargetY = null;
    pointerIsTouch = false;
    prevGamepadDrop = false;
    prevGamepadTurbo = false;
    // Background layers
    skyTile;
    hillsFarTile;
    hillsNearTile;
    snowGround;
    moon;
    stars = [];
    snowflakes = [];
    // Entities
    cottages = [];
    gifts = [];
    hazards = [];
    powerups = [];
    particles = [];
    speedLines = [];
    shockwaves = [];
    turboAfterimages = [];
    helperElves = [];
    // Spawners
    nextCottageX = 0;
    hazardSpawnTimer = 2;
    hazardSpawnCount = 0;
    powerupSpawnTimer = 9.5;
    lastHazardY = 250;
    simClock = 0;
    // In-canvas HUD
    hudContainer;
    hudPlateLeft;
    hudPlateCenter;
    heartIcons = [];
    scoreLabel;
    bestLabel;
    comboBadge;
    powerupBarBg;
    powerupBarText;
    turboBarBg;
    turboBarText;
    turboBarX = 18;
    turboBarY = 76;
    turboBarW = 132;
    // Milestone celebration banner
    milestoneBannerContainer;
    milestoneBannerBg;
    milestoneBannerTitle;
    milestoneBannerSub;
    milestoneTween = null;
    milestoneHideTimer = null;
    // Lifecycle
    unsubscribeAutoSave = null;
    constructor() {
      super("GameScene");
    }
    preload() {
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

  // src/main.ts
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
    try {
      await document.fonts.ready;
    } catch {
    }
    const initialBest = await initHighScore();
    void festiveAudio.preload();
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
    let sceneReady = false;
    gameEvents.on("scene:ready", () => {
      sceneReady = true;
      playBtn.disabled = false;
      titleBest.textContent = `Best Score: ${getCachedHighScore().toLocaleString()}`;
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVFmUWlvSi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvc2NlbmVzL0dhbWVTY2VuZS50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3N0b3JhZ2UudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEdhbWVTY2VuZSwgZ2FtZUV2ZW50cyB9IGZyb20gJy4vc2NlbmVzL0dhbWVTY2VuZSc7XG5pbXBvcnQgeyBmZXN0aXZlQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IGluaXRIaWdoU2NvcmUsIGdldENhY2hlZEhpZ2hTY29yZSB9IGZyb20gJy4vc3RvcmFnZSc7XG5pbXBvcnQgdHlwZSB7IEdhbWVPdmVyU3RhdHMsIEdhbWVTY3JlZW4gfSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWU6IFBoYXNlci5HYW1lKTogdm9pZCB7XG4gIGNvbnN0IG5vZGVzID0gKGdhbWUucmVuZGVyZXIgYXMgdW5rbm93biBhcyB7IHJlbmRlck5vZGVzPzogeyBnZXROb2RlPzogKGs6IHN0cmluZykgPT4gYW55IH0gfSk/LnJlbmRlck5vZGVzO1xuICBjb25zdCBzdWJtaXR0ZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdTdWJtaXR0ZXJUaWxlU3ByaXRlJyk7XG4gIGNvbnN0IHRleHR1cmVyID0gbm9kZXM/LmdldE5vZGU/LignVGV4dHVyZXJUaWxlU3ByaXRlJyk7XG4gIGlmICghc3VibWl0dGVyIHx8ICF0ZXh0dXJlciB8fCB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkKSByZXR1cm47XG4gIHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQgPSB0cnVlO1xuICBjb25zdCBvcmlnUnVuID0gdGV4dHVyZXIucnVuO1xuICB0ZXh0dXJlci5ydW4gPSBmdW5jdGlvbiAodGhpczogYW55LCBjdHg6IGFueSwgZ286IGFueSwgZWw6IGFueSkge1xuICAgIG9yaWdSdW4uY2FsbCh0aGlzLCBjdHgsIGdvLCBlbCk7XG4gICAgY29uc3QgZiA9IHRoaXMuZnJhbWU7XG4gICAgY29uc3QgZ2xUZXggPSBmPy5zb3VyY2U/LmdsVGV4dHVyZTtcbiAgICBjb25zdCBod1JlcGVhdCA9XG4gICAgICAhZ28uaXNDcm9wcGVkICYmXG4gICAgICBnbFRleD8ud3JhcFMgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGdsVGV4Py53cmFwVCA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZi51MCA9PT0gMCAmJlxuICAgICAgZi52MCA9PT0gMSAmJlxuICAgICAgZi51MSA9PT0gMSAmJlxuICAgICAgZi52MSA9PT0gMDtcbiAgICBzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMud3JhcEZyYW1lID0gIWh3UmVwZWF0O1xuICAgIGlmIChod1JlcGVhdCkge1xuICAgICAgY29uc3QgcSA9IHRoaXMudXZNYXRyaXgucXVhZDtcbiAgICAgIHFbMV0gPSAxIC0gcVsxXTtcbiAgICAgIHFbM10gPSAxIC0gcVszXTtcbiAgICAgIHFbNV0gPSAxIC0gcVs1XTtcbiAgICAgIHFbN10gPSAxIC0gcVs3XTtcbiAgICB9XG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgZm9yIGJ1bmRsZWQgT0ZMIGZvbnRzIGJlZm9yZSBjcmVhdGluZyBjYW52YXMgdGV4dFxuICB0cnkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9IGNhdGNoIHtcbiAgICAvLyBjb250aW51ZSB3aXRoIGZhbGxiYWNrXG4gIH1cblxuICBjb25zdCBpbml0aWFsQmVzdCA9IGF3YWl0IGluaXRIaWdoU2NvcmUoKTtcbiAgdm9pZCBmZXN0aXZlQXVkaW8ucHJlbG9hZCgpO1xuXG4gIC8vIERPTSBlbGVtZW50c1xuICBjb25zdCB0aXRsZVBhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLXBhbmVsJykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IGdhbWVvdmVyUGFuZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItcGFuZWwnKSBhcyBIVE1MRWxlbWVudDtcbiAgY29uc3QgcGxheUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwbGF5LWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBjb25zdCByZXBsYXlCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwbGF5LWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBjb25zdCBtdXRlQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ211dGUtYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIGNvbnN0IGljb25PbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpY29uLXNvdW5kLW9uJykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IGljb25PZmYgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaWNvbi1zb3VuZC1vZmYnKSBhcyBIVE1MRWxlbWVudDtcbiAgY29uc3QgdG91Y2hEcm9wQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvdWNoLWRyb3AtYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIGNvbnN0IHR1cmJvQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1cmJvLWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBjb25zdCB0dXJib0J0bkZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHVyYm8tYnRuLWZpbGwnKSBhcyBIVE1MRWxlbWVudDtcbiAgY29uc3QgdHVyYm9CdG5MYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXJiby1idG4tbGFiZWwnKSBhcyBIVE1MRWxlbWVudDtcbiAgY29uc3QgdHVyYm9CdG5TdWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHVyYm8tYnRuLXN1YicpIGFzIEhUTUxFbGVtZW50O1xuICBjb25zdCB0aXRsZUJlc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtYmVzdCcpIGFzIEhUTUxFbGVtZW50O1xuICBjb25zdCBoaW50U3RlZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGludC1zdGVlcicpIGFzIEhUTUxFbGVtZW50O1xuICBjb25zdCBoaW50RHJvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdoaW50LWRyb3AnKSBhcyBIVE1MRWxlbWVudDtcbiAgY29uc3QgaGludFR1cmJvID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hpbnQtdHVyYm8nKSBhcyBIVE1MRWxlbWVudDtcblxuICBjb25zdCBnb1Njb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLXNjb3JlJykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IGdvQmVzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby1iZXN0JykgYXMgSFRNTEVsZW1lbnQ7XG4gIGNvbnN0IGdvR2lmdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tZ2lmdHMnKSBhcyBIVE1MRWxlbWVudDtcbiAgY29uc3QgZ29Db21ibyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby1jb21ibycpIGFzIEhUTUxFbGVtZW50O1xuICBjb25zdCBuZXdCZXN0QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ25ldy1iZXN0LWJhbm5lcicpIGFzIEhUTUxFbGVtZW50O1xuXG4gIHRpdGxlQmVzdC50ZXh0Q29udGVudCA9IGBCZXN0IFNjb3JlOiAke2luaXRpYWxCZXN0LnRvTG9jYWxlU3RyaW5nKCl9YDtcblxuICAvLyBEZXZpY2UtYXdhcmUgY29udHJvbCBoaW50c1xuICBsZXQgaXNDb2Fyc2UgPSB3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXMgfHwgJ29udG91Y2hzdGFydCcgaW4gd2luZG93O1xuICBjb25zdCB1cGRhdGVDb250cm9sQ29weSA9ICgpID0+IHtcbiAgICB0dXJib0J0bi5jbGFzc0xpc3QudG9nZ2xlKCd0b3VjaC1tb2RlJywgaXNDb2Fyc2UpO1xuICAgIGlmIChpc0NvYXJzZSkge1xuICAgICAgaGludFN0ZWVyLnRleHRDb250ZW50ID0gJ0RyYWcgVXAgLyBEb3duJztcbiAgICAgIGhpbnREcm9wLnRleHRDb250ZW50ID0gJ1RhcCBEUk9QIEJ1dHRvbic7XG4gICAgICBoaW50VHVyYm8udGV4dENvbnRlbnQgPSAnVGFwIFRVUkJPIEJ1dHRvbic7XG4gICAgfSBlbHNlIHtcbiAgICAgIGhpbnRTdGVlci50ZXh0Q29udGVudCA9ICdXIC8gUyBvciBcdTIxOTEgLyBcdTIxOTMnO1xuICAgICAgaGludERyb3AudGV4dENvbnRlbnQgPSAnU1BBQ0Ugb3IgQ2xpY2snO1xuICAgICAgaGludFR1cmJvLnRleHRDb250ZW50ID0gJ1NISUZUIC8gUi1DbGljayc7XG4gICAgfVxuICB9O1xuICB1cGRhdGVDb250cm9sQ29weSgpO1xuXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd0b3VjaHN0YXJ0JyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoIWlzQ29hcnNlKSB7XG4gICAgICAgIGlzQ29hcnNlID0gdHJ1ZTtcbiAgICAgICAgdXBkYXRlQ29udHJvbENvcHkoKTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHsgcGFzc2l2ZTogdHJ1ZSB9LFxuICApO1xuXG4gIGNvbnN0IHN5bmNNdXRlSWNvbiA9ICgpID0+IHtcbiAgICBjb25zdCBtdXRlZCA9IGZlc3RpdmVBdWRpby5pc011dGVkKCk7XG4gICAgaWNvbk9uLnN0eWxlLmRpc3BsYXkgPSBtdXRlZCA/ICdub25lJyA6ICdibG9jayc7XG4gICAgaWNvbk9mZi5zdHlsZS5kaXNwbGF5ID0gbXV0ZWQgPyAnYmxvY2snIDogJ25vbmUnO1xuICB9O1xuICBzeW5jTXV0ZUljb24oKTtcblxuICBtdXRlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgIGZlc3RpdmVBdWRpby50b2dnbGVNdXRlKCk7XG4gICAgc3luY011dGVJY29uKCk7XG4gIH0pO1xuXG4gIC8vIEJvb3QgUGhhc2VyIDQgR2FtZVxuICBjb25zdCBzY2VuZUluc3RhbmNlID0gbmV3IEdhbWVTY2VuZSgpO1xuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLXJvb3QnLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMGIxNjMwJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIHdpZHRoOiAnMTAwJScsXG4gICAgICBoZWlnaHQ6ICcxMDAlJyxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgICAgcG93ZXJQcmVmZXJlbmNlOiAnaGlnaC1wZXJmb3JtYW5jZScsXG4gICAgfSxcbiAgICBjYWxsYmFja3M6IHtcbiAgICAgIHBvc3RCb290OiBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQsXG4gICAgfSxcbiAgICBzY2VuZTogW3NjZW5lSW5zdGFuY2VdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHkgJiBzdXBwcmVzcyBjYW52YXMgcmlnaHQtY2xpY2sgbWVudSBmb3IgVHVyYm8gQm9vc3RcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCdjb250ZXh0bWVudScsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICBsZXQgc2NlbmVSZWFkeSA9IGZhbHNlO1xuXG4gIGdhbWVFdmVudHMub24oJ3NjZW5lOnJlYWR5JywgKCkgPT4ge1xuICAgIHNjZW5lUmVhZHkgPSB0cnVlO1xuICAgIHBsYXlCdG4uZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB0aXRsZUJlc3QudGV4dENvbnRlbnQgPSBgQmVzdCBTY29yZTogJHtnZXRDYWNoZWRIaWdoU2NvcmUoKS50b0xvY2FsZVN0cmluZygpfWA7XG4gIH0pO1xuXG4gIGdhbWVFdmVudHMub24oJ3NjcmVlbjpjaGFuZ2UnLCAoc2NyZWVuOiBHYW1lU2NyZWVuKSA9PiB7XG4gICAgdGl0bGVQYW5lbC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzY3JlZW4gPT09ICd0aXRsZScpO1xuICAgIGdhbWVvdmVyUGFuZWwuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc2NyZWVuID09PSAnZ2FtZW92ZXInKTtcbiAgICB0b3VjaERyb3BCdG4uY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIGlzQ29hcnNlKTtcbiAgICB0dXJib0J0bi5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgc2NyZWVuID09PSAncGxheWluZycpO1xuICB9KTtcblxuICBnYW1lRXZlbnRzLm9uKFxuICAgICd0dXJibzpodWQnLFxuICAgIChpbmZvOiB7IGNoYXJnZTogbnVtYmVyOyBhY3RpdmU6IGJvb2xlYW47IHJlbWFpbmluZzogbnVtYmVyOyBtYXhEdXJhdGlvbjogbnVtYmVyIH0pID0+IHtcbiAgICAgIGNvbnN0IHBjdCA9IGluZm8uYWN0aXZlXG4gICAgICAgID8gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCAoaW5mby5yZW1haW5pbmcgLyBpbmZvLm1heER1cmF0aW9uKSAqIDEwMCkpXG4gICAgICAgIDogTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBpbmZvLmNoYXJnZSkpO1xuICAgICAgY29uc3QgcmVhZHkgPSAhaW5mby5hY3RpdmUgJiYgaW5mby5jaGFyZ2UgPj0gMTAwO1xuICAgICAgdHVyYm9CdG4uY2xhc3NMaXN0LnRvZ2dsZSgncmVhZHknLCByZWFkeSk7XG4gICAgICB0dXJib0J0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBpbmZvLmFjdGl2ZSk7XG4gICAgICB0dXJib0J0bkZpbGwuc3R5bGUud2lkdGggPSBgJHtwY3QudG9GaXhlZCgwKX0lYDtcblxuICAgICAgaWYgKGluZm8uYWN0aXZlKSB7XG4gICAgICAgIHR1cmJvQnRuTGFiZWwudGV4dENvbnRlbnQgPSAnQk9PU1QhJztcbiAgICAgICAgdHVyYm9CdG5TdWIudGV4dENvbnRlbnQgPSBgJHtpbmZvLnJlbWFpbmluZy50b0ZpeGVkKDEpfXNgO1xuICAgICAgfSBlbHNlIGlmIChyZWFkeSkge1xuICAgICAgICB0dXJib0J0bkxhYmVsLnRleHRDb250ZW50ID0gJ1RVUkJPJztcbiAgICAgICAgdHVyYm9CdG5TdWIudGV4dENvbnRlbnQgPSBpc0NvYXJzZSA/ICdSRUFEWSEnIDogJ1NISUZUJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHR1cmJvQnRuTGFiZWwudGV4dENvbnRlbnQgPSAnVFVSQk8nO1xuICAgICAgICB0dXJib0J0blN1Yi50ZXh0Q29udGVudCA9IGAke01hdGguZmxvb3IoaW5mby5jaGFyZ2UpfSVgO1xuICAgICAgfVxuICAgIH0sXG4gICk7XG5cbiAgZ2FtZUV2ZW50cy5vbignZ2FtZTpvdmVyJywgKHN0YXRzOiBHYW1lT3ZlclN0YXRzKSA9PiB7XG4gICAgZ29TY29yZS50ZXh0Q29udGVudCA9IHN0YXRzLnNjb3JlLnRvTG9jYWxlU3RyaW5nKCk7XG4gICAgZ29CZXN0LnRleHRDb250ZW50ID0gc3RhdHMuaGlnaFNjb3JlLnRvTG9jYWxlU3RyaW5nKCk7XG4gICAgZ29HaWZ0cy50ZXh0Q29udGVudCA9IHN0YXRzLmdpZnRzRGVsaXZlcmVkLnRvTG9jYWxlU3RyaW5nKCk7XG4gICAgZ29Db21iby50ZXh0Q29udGVudCA9IGB4JHtzdGF0cy5tYXhDb21ib31gO1xuICAgIG5ld0Jlc3RCYW5uZXIuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHN0YXRzLmlzTmV3QmVzdCk7XG4gIH0pO1xuXG4gIGNvbnN0IGhhbmRsZVN0YXJ0ID0gKCkgPT4ge1xuICAgIGlmICghc2NlbmVSZWFkeSkgcmV0dXJuO1xuICAgIHNjZW5lSW5zdGFuY2Uuc3RhcnROZXdSdW4oKTtcbiAgfTtcblxuICBwbGF5QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgaGFuZGxlU3RhcnQpO1xuICByZXBsYXlCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBoYW5kbGVTdGFydCk7XG5cbiAgLy8gRW50ZXIgb24gdGl0bGUgb3IgZ2FtZW92ZXIgc3RhcnRzIGltbWVkaWF0ZWx5XG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICBpZiAoZS5jb2RlID09PSAnRW50ZXInICYmIHNjZW5lUmVhZHkpIHtcbiAgICAgIGNvbnN0IHN0YXRlID0gc2NlbmVJbnN0YW5jZS5nZXRTdGF0ZVNuYXBzaG90KCk7XG4gICAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAndGl0bGUnIHx8IHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHNjZW5lSW5zdGFuY2Uuc3RhcnROZXdSdW4oKTtcbiAgICAgIH1cbiAgICB9XG4gIH0pO1xuXG4gIC8vIERlZGljYXRlZCBtb2JpbGUgRHJvcCBHaWZ0IGJ1dHRvblxuICB0b3VjaERyb3BCdG4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgIHNjZW5lSW5zdGFuY2UuZHJvcEdpZnQoKTtcbiAgfSk7XG5cbiAgLy8gRGVkaWNhdGVkIFJlaW5kZWVyIFR1cmJvIEJvb3N0IGJ1dHRvbiAodG91Y2ggJiBtb3VzZSlcbiAgdHVyYm9CdG4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgIHNjZW5lSW5zdGFuY2UuYWN0aXZhdGVUdXJibygpO1xuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBkZWJ1Zy9zdGF0ZSBoYW5kbGUgZm9yIGF1dG9tYXRlZCBwbGF5dGVzdHNcbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNjZW5lSW5zdGFuY2UuZ2V0U3RhdGVTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgLyAoMSAvIDYwKSkpO1xuICAgICAgY29uc3Qgc3RlcER0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNjZW5lSW5zdGFuY2Uuc3RlcFNpbXVsYXRpb24oc3RlcER0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgZ2FtZS5zY2VuZS5wYXVzZSgnR2FtZVNjZW5lJyk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBnYW1lLnNjZW5lLnJlc3VtZSgnR2FtZVNjZW5lJyk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoKSB7XG4gICAgICBpZiAoc2NlbmVSZWFkeSkgc2NlbmVJbnN0YW5jZS5zdGFydE5ld1J1bigpO1xuICAgIH0sXG4gICAgcmVzdGFydEdhbWUoKSB7XG4gICAgICBpZiAoc2NlbmVSZWFkeSkgc2NlbmVJbnN0YW5jZS5zdGFydE5ld1J1bigpO1xuICAgIH0sXG4gICAgZHJvcEdpZnQoKSB7XG4gICAgICBzY2VuZUluc3RhbmNlLmRyb3BHaWZ0KCk7XG4gICAgfSxcbiAgICBhY3RpdmF0ZVR1cmJvKCkge1xuICAgICAgcmV0dXJuIHNjZW5lSW5zdGFuY2UuYWN0aXZhdGVUdXJibygpO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBmZXN0aXZlQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBnZXRDYWNoZWRIaWdoU2NvcmUsIHBlcnNpc3RIaWdoU2NvcmUsIHNldHVwQXV0b1NhdmUgfSBmcm9tICcuLi9zdG9yYWdlJztcbmltcG9ydCB0eXBlIHtcbiAgR2FtZU92ZXJTdGF0cyxcbiAgR2FtZVNjcmVlbixcbiAgR2FtZVN0YXRlU25hcHNob3QsXG4gIEhhemFyZFR5cGUsXG4gIFBvd2VyVXBUeXBlLFxuICBXaW5kRGlyZWN0aW9uLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBDb3R0YWdlRW50aXR5IHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHZhcmlhbnQ6ICdhJyB8ICdiJztcbiAgaGFzVGFyZ2V0OiBib29sZWFuO1xuICBkZWxpdmVyZWQ6IGJvb2xlYW47XG4gIGdsb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB8IG51bGw7XG4gIGNoZXZyb246IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB8IG51bGw7XG4gIHNtb2tlVGltZXI6IG51bWJlcjtcbiAgYmFzZVNjYWxlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBHaWZ0RW50aXR5IHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHJvdFNwZWVkOiBudW1iZXI7XG4gIGFjdGl2ZTogYm9vbGVhbjtcbiAgZWxmQ2xhaW1lZD86IGJvb2xlYW47XG4gIGVsZkNhcnJpZWQ/OiBib29sZWFuO1xufVxuXG5pbnRlcmZhY2UgSGF6YXJkRW50aXR5IHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2UgfCBudWxsO1xuICB2Zng/OiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHR5cGU6IEhhemFyZFR5cGU7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBiYXNlWTogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xuICBib2JBbXA6IG51bWJlcjtcbiAgc3BlZWRNdWx0OiBudW1iZXI7XG4gIGhpdFJhZGl1c1g6IG51bWJlcjtcbiAgaGl0UmFkaXVzWTogbnVtYmVyO1xuICBvZmZzZXRZOiBudW1iZXI7XG4gIHdpbmREaXI/OiBXaW5kRGlyZWN0aW9uO1xuICB2b3J0ZXhSYWRpdXM/OiBudW1iZXI7XG4gIHNwaW5EaXI/OiBudW1iZXI7XG4gIGJ1ZmZldE5vdGlmaWVkPzogYm9vbGVhbjtcbiAgZnJvc3RUaW1lcj86IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFNwZWVkTGluZSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBsZW46IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgYWxwaGE6IG51bWJlcjtcbiAgY29sb3I6IG51bWJlcjtcbiAgdGhpY2tuZXNzOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBUdXJib0FmdGVyaW1hZ2Uge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG4gIHN0YXJ0QWxwaGE6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbn1cblxudHlwZSBIZWxwZXJFbGZTdGF0ZSA9XG4gIHwgJ2Zvcm1hdGlvbidcbiAgfCAnZmV0Y2hpbmdfcG93ZXJ1cCdcbiAgfCAnY2F0Y2hpbmdfZ2lmdCdcbiAgfCAnZGVsaXZlcmluZ19naWZ0J1xuICB8ICdyZXR1cm5pbmcnO1xuXG5pbnRlcmZhY2UgSGVscGVyRWxmRW50aXR5IHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGdsb3c6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgdGV4dHVyZUtleTogc3RyaW5nO1xuICBvZmZzZXRYOiBudW1iZXI7XG4gIG9mZnNldFk6IG51bWJlcjtcbiAgcGhhc2U6IG51bWJlcjtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHN0YXRlOiBIZWxwZXJFbGZTdGF0ZTtcbiAgY29vbGRvd246IG51bWJlcjtcbiAgdHJhaWxUaW1lcjogbnVtYmVyO1xuICB0YXJnZXRHaWZ0OiBHaWZ0RW50aXR5IHwgbnVsbDtcbiAgdGFyZ2V0UG93ZXJVcDogUG93ZXJVcEVudGl0eSB8IG51bGw7XG4gIHRhcmdldENvdHRhZ2U6IENvdHRhZ2VFbnRpdHkgfCBudWxsO1xufVxuXG5pbnRlcmZhY2UgU2hvY2t3YXZlUmluZyB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICByYWRpdXM6IG51bWJlcjtcbiAgbWF4UmFkaXVzOiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xuICBjb2xvcjogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgUG93ZXJVcEVudGl0eSB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBnbG93OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHR5cGU6IFBvd2VyVXBUeXBlO1xuICBiYXNlWTogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xuICBlbGZDbGFpbWVkPzogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIFBhcnRpY2xlRG90IHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xuICBzdGFydFNjYWxlOiBudW1iZXI7XG4gIGVuZFNjYWxlOiBudW1iZXI7XG4gIGdyYXZpdHk6IG51bWJlcjtcbiAgc3BpbjogbnVtYmVyO1xuICBkcmFnPzogbnVtYmVyO1xuICBzd2F5QW1wPzogbnVtYmVyO1xuICBzd2F5RnJlcT86IG51bWJlcjtcbiAgcGhhc2U/OiBudW1iZXI7XG4gIGJhc2VBbHBoYT86IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFNub3dGbGFrZSB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBzcGVlZFk6IG51bWJlcjtcbiAgc3BlZWRYOiBudW1iZXI7XG4gIHN3YXlBbXA6IG51bWJlcjtcbiAgcGhhc2U6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFN0YXJEb3Qge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcng6IG51bWJlcjtcbiAgcnk6IG51bWJlcjtcbiAgcGhhc2U6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgYmFzZUFscGhhOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBnYW1lRXZlbnRzID0gbmV3IEV2ZW50RW1pdHRlcigpO1xuXG4vLyBFeGFjdCBjaGltbmV5IG1vdXRoIGNvb3JkaW5hdGVzIGluIDUxMng1MTIgY290dGFnZSBzcHJpdGVzIChyZWxhdGl2ZSB0byBib3R0b20tY2VudGVyIG9yaWdpbiAwLjUsIDEuMClcbmNvbnN0IENISU1ORVlfT0ZGU0VUUyA9IHtcbiAgYTogeyBkeDogMzM3IC0gMjU2LCBkeTogMTk2IC0gNTEyIH0sIC8vICs4MSwgLTMxNlxuICBiOiB7IGR4OiAyMTEgLSAyNTYsIGR5OiAyMjIgLSA1MTIgfSwgLy8gLTQ1LCAtMjkwXG59O1xuXG5leHBvcnQgY2xhc3MgR2FtZVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSByZWFkb25seSBUVVJCT19EVVJBVElPTiA9IDIuNjtcbiAgcHJpdmF0ZSByZWFkb25seSBUVVJCT19SRUNIQVJHRV9QRVJfU0VDID0gMTAuNTtcblxuICAvLyBWaWV3cG9ydCAmIHJlc3BvbnNpdmUgbWV0cmljc1xuICBwcml2YXRlIHZpZXdXID0gMTI4MDtcbiAgcHJpdmF0ZSB2aWV3SCA9IDcyMDtcbiAgcHJpdmF0ZSBzID0gMTsgLy8gdW5pZm9ybSB3b3JsZCBzY2FsZSBmYWN0b3JcbiAgcHJpdmF0ZSBncm91bmRZID0gNzAwO1xuICBwcml2YXRlIHNsZWlnaFggPSAyMjA7XG4gIHByaXZhdGUgY3VycmVudFNsZWlnaFggPSAyMjA7XG4gIHByaXZhdGUgbWluU2xlaWdoWSA9IDEwMDtcbiAgcHJpdmF0ZSBtYXhTbGVpZ2hZID0gNTAwO1xuXG4gIC8vIEdhbWUgc3RhdGVcbiAgcHJpdmF0ZSBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwcml2YXRlIHNjb3JlID0gMDtcbiAgcHJpdmF0ZSBoaWdoU2NvcmUgPSAwO1xuICBwcml2YXRlIGNvbWJvID0gMTtcbiAgcHJpdmF0ZSBtYXhDb21ibyA9IDE7XG4gIHByaXZhdGUgbGl2ZXMgPSAzO1xuICBwcml2YXRlIGdpZnRzRGVsaXZlcmVkID0gMDtcbiAgcHJpdmF0ZSBkaXN0YW5jZSA9IDA7XG4gIHByaXZhdGUgYmFzZVNjcm9sbFNwZWVkID0gMjM1O1xuICBwcml2YXRlIHNjcm9sbFNwZWVkID0gMjM1O1xuICBwcml2YXRlIGVsYXBzZWRSdW4gPSAwO1xuXG4gIC8vIFBsYXllciBzbGVpZ2ggc3RhdGVcbiAgcHJpdmF0ZSBzbGVpZ2ghOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgc2xlaWdoTGFudGVybkdsb3chOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgdHVyYm9BdXJhITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNoaWVsZEJ1YmJsZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzcGVlZExpbmVzR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZ4R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNsZWlnaFkgPSAyNjA7XG4gIHByaXZhdGUgc2xlaWdoVnkgPSAwO1xuICBwcml2YXRlIHNsZWlnaERhc2hPZmZzZXRYID0gMDtcbiAgcHJpdmF0ZSBzbGVpZ2hXaW5kT2Zmc2V0WCA9IDA7XG4gIHByaXZhdGUgaW52dWxuVGltZXIgPSAwO1xuICBwcml2YXRlIGhpdEZsYXNoVGltZXIgPSAwO1xuICBwcml2YXRlIGRyb3BDb29sZG93biA9IDA7XG4gIHByaXZhdGUgc2hpZWxkUmVtYWluaW5nID0gMDtcbiAgcHJpdmF0ZSBtdWx0aVJlbWFpbmluZyA9IDA7XG4gIHByaXZhdGUgdHVyYm9DaGFyZ2UgPSAxMDA7XG4gIHByaXZhdGUgdHVyYm9SZW1haW5pbmcgPSAwO1xuICBwcml2YXRlIHR1cmJvR3JhY2VUaW1lciA9IDA7XG4gIHByaXZhdGUgaGF6YXJkc1NtYXNoZWQgPSAwO1xuICBwcml2YXRlIG1pbGVzdG9uZXNSZWFjaGVkID0gMDtcbiAgcHJpdmF0ZSBlbGZBc3Npc3RzID0gMDtcbiAgcHJpdmF0ZSBhY3RpdmVXaW5kOiBXaW5kRGlyZWN0aW9uIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgd2luZEF1ZGlvQ29vbGRvd24gPSAwO1xuICBwcml2YXRlIHRyYWlsVGltZXIgPSAwO1xuICBwcml2YXRlIGFmdGVyaW1hZ2VUaW1lciA9IDA7XG5cbiAgLy8gSW5wdXQgc3RhdGVcbiAgcHJpdmF0ZSBrZXlzIToge1xuICAgIHVwOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGRvd246IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgdzogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBzOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHNwYWNlOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHNoaWZ0OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICB9O1xuICBwcml2YXRlIHBvaW50ZXJEb3duID0gZmFsc2U7XG4gIHByaXZhdGUgcG9pbnRlclN0YXJ0WCA9IDA7XG4gIHByaXZhdGUgcG9pbnRlclN0YXJ0WSA9IDA7XG4gIHByaXZhdGUgcG9pbnRlck1vdmVkID0gZmFsc2U7XG4gIHByaXZhdGUgcG9pbnRlclRhcmdldFk6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBvaW50ZXJJc1RvdWNoID0gZmFsc2U7XG4gIHByaXZhdGUgcHJldkdhbWVwYWREcm9wID0gZmFsc2U7XG4gIHByaXZhdGUgcHJldkdhbWVwYWRUdXJibyA9IGZhbHNlO1xuXG4gIC8vIEJhY2tncm91bmQgbGF5ZXJzXG4gIHByaXZhdGUgc2t5VGlsZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlO1xuICBwcml2YXRlIGhpbGxzRmFyVGlsZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlO1xuICBwcml2YXRlIGhpbGxzTmVhclRpbGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSBzbm93R3JvdW5kITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBtb29uITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHN0YXJzOiBTdGFyRG90W10gPSBbXTtcbiAgcHJpdmF0ZSBzbm93Zmxha2VzOiBTbm93Rmxha2VbXSA9IFtdO1xuXG4gIC8vIEVudGl0aWVzXG4gIHByaXZhdGUgY290dGFnZXM6IENvdHRhZ2VFbnRpdHlbXSA9IFtdO1xuICBwcml2YXRlIGdpZnRzOiBHaWZ0RW50aXR5W10gPSBbXTtcbiAgcHJpdmF0ZSBoYXphcmRzOiBIYXphcmRFbnRpdHlbXSA9IFtdO1xuICBwcml2YXRlIHBvd2VydXBzOiBQb3dlclVwRW50aXR5W10gPSBbXTtcbiAgcHJpdmF0ZSBwYXJ0aWNsZXM6IFBhcnRpY2xlRG90W10gPSBbXTtcbiAgcHJpdmF0ZSBzcGVlZExpbmVzOiBTcGVlZExpbmVbXSA9IFtdO1xuICBwcml2YXRlIHNob2Nrd2F2ZXM6IFNob2Nrd2F2ZVJpbmdbXSA9IFtdO1xuICBwcml2YXRlIHR1cmJvQWZ0ZXJpbWFnZXM6IFR1cmJvQWZ0ZXJpbWFnZVtdID0gW107XG4gIHByaXZhdGUgaGVscGVyRWx2ZXM6IEhlbHBlckVsZkVudGl0eVtdID0gW107XG5cbiAgLy8gU3Bhd25lcnNcbiAgcHJpdmF0ZSBuZXh0Q290dGFnZVggPSAwO1xuICBwcml2YXRlIGhhemFyZFNwYXduVGltZXIgPSAyLjA7XG4gIHByaXZhdGUgaGF6YXJkU3Bhd25Db3VudCA9IDA7XG4gIHByaXZhdGUgcG93ZXJ1cFNwYXduVGltZXIgPSA5LjU7XG4gIHByaXZhdGUgbGFzdEhhemFyZFkgPSAyNTA7XG4gIHByaXZhdGUgc2ltQ2xvY2sgPSAwO1xuXG4gIC8vIEluLWNhbnZhcyBIVURcbiAgcHJpdmF0ZSBodWRDb250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGh1ZFBsYXRlTGVmdCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBodWRQbGF0ZUNlbnRlciE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBoZWFydEljb25zOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuICBwcml2YXRlIHNjb3JlTGFiZWwhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBiZXN0TGFiZWwhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBjb21ib0JhZGdlITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgcG93ZXJ1cEJhckJnITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHBvd2VydXBCYXJUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgdHVyYm9CYXJCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB0dXJib0JhclRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSB0dXJib0JhclggPSAxODtcbiAgcHJpdmF0ZSB0dXJib0JhclkgPSA3NjtcbiAgcHJpdmF0ZSB0dXJib0JhclcgPSAxMzI7XG5cbiAgLy8gTWlsZXN0b25lIGNlbGVicmF0aW9uIGJhbm5lclxuICBwcml2YXRlIG1pbGVzdG9uZUJhbm5lckNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgbWlsZXN0b25lQmFubmVyQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgbWlsZXN0b25lQmFubmVyVGl0bGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBtaWxlc3RvbmVCYW5uZXJTdWIhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBtaWxlc3RvbmVUd2VlbjogUGhhc2VyLlR3ZWVucy5Ud2VlbiB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG1pbGVzdG9uZUhpZGVUaW1lcjogUGhhc2VyLlRpbWUuVGltZXJFdmVudCB8IG51bGwgPSBudWxsO1xuXG4gIC8vIExpZmVjeWNsZVxuICBwcml2YXRlIHVuc3Vic2NyaWJlQXV0b1NhdmU6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdHYW1lU2NlbmUnKTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2t5X25pZ2h0JywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9za3lfbmlnaHQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdoaWxsc19mYXInLCAnYXNzZXRzL2JhY2tncm91bmRzL2hpbGxzX2Zhci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hpbGxzX25lYXInLCAnYXNzZXRzL2JhY2tncm91bmRzL2hpbGxzX25lYXIucG5nJyk7XG5cbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NsZWlnaCcsICdhc3NldHMvc3ByaXRlcy9zbGVpZ2gucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdoZWxwZXJfZWxmX2EnLCAnYXNzZXRzL3Nwcml0ZXMvaGVscGVyX2VsZl9hLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaGVscGVyX2VsZl9iJywgJ2Fzc2V0cy9zcHJpdGVzL2hlbHBlcl9lbGZfYi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2dpZnRfcmVkJywgJ2Fzc2V0cy9zcHJpdGVzL2dpZnRfcmVkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ2lmdF9ncmVlbicsICdhc3NldHMvc3ByaXRlcy9naWZ0X2dyZWVuLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY290dGFnZV9hJywgJ2Fzc2V0cy9zcHJpdGVzL2NvdHRhZ2VfYS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NvdHRhZ2VfYicsICdhc3NldHMvc3ByaXRlcy9jb3R0YWdlX2IucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdoYXphcmRfc3BpcmUnLCAnYXNzZXRzL3Nwcml0ZXMvaGF6YXJkX3NwaXJlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaGF6YXJkX2JhbGxvb24nLCAnYXNzZXRzL3Nwcml0ZXMvaGF6YXJkX2JhbGxvb24ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdoYXphcmRfc3F1YWxsJywgJ2Fzc2V0cy9zcHJpdGVzL2hhemFyZF9zcXVhbGwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwb3dlcnVwX3NoaWVsZCcsICdhc3NldHMvc3ByaXRlcy9wb3dlcnVwX3NoaWVsZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Bvd2VydXBfbXVsdGknLCAnYXNzZXRzL3Nwcml0ZXMvcG93ZXJ1cF9tdWx0aS5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgLy8gUmVzZXQgcGVyLXJ1biBjb250YWluZXJzICYgZmxhZ3MgKHNpbmdsZXRvbiBzY2VuZSBzYWZlZ3VhcmQpXG4gICAgdGhpcy5jb3R0YWdlcyA9IFtdO1xuICAgIHRoaXMuZ2lmdHMgPSBbXTtcbiAgICB0aGlzLmhhemFyZHMgPSBbXTtcbiAgICB0aGlzLnBvd2VydXBzID0gW107XG4gICAgdGhpcy5wYXJ0aWNsZXMgPSBbXTtcbiAgICB0aGlzLnNwZWVkTGluZXMgPSBbXTtcbiAgICB0aGlzLnNob2Nrd2F2ZXMgPSBbXTtcbiAgICB0aGlzLnR1cmJvQWZ0ZXJpbWFnZXMgPSBbXTtcbiAgICB0aGlzLmhlbHBlckVsdmVzID0gW107XG4gICAgdGhpcy5zdGFycyA9IFtdO1xuICAgIHRoaXMuc25vd2ZsYWtlcyA9IFtdO1xuICAgIHRoaXMuaGVhcnRJY29ucyA9IFtdO1xuICAgIHRoaXMucG9pbnRlckRvd24gPSBmYWxzZTtcbiAgICB0aGlzLnBvaW50ZXJUYXJnZXRZID0gbnVsbDtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLmNvbWJvID0gMTtcbiAgICB0aGlzLm1heENvbWJvID0gMTtcbiAgICB0aGlzLmxpdmVzID0gMztcbiAgICB0aGlzLmdpZnRzRGVsaXZlcmVkID0gMDtcbiAgICB0aGlzLmRpc3RhbmNlID0gMDtcbiAgICB0aGlzLmVsYXBzZWRSdW4gPSAwO1xuICAgIHRoaXMuYmFzZVNjcm9sbFNwZWVkID0gMjM1O1xuICAgIHRoaXMuc2Nyb2xsU3BlZWQgPSB0aGlzLmJhc2VTY3JvbGxTcGVlZDtcbiAgICB0aGlzLnNsZWlnaFZ5ID0gMDtcbiAgICB0aGlzLnNsZWlnaERhc2hPZmZzZXRYID0gMDtcbiAgICB0aGlzLnNsZWlnaFdpbmRPZmZzZXRYID0gMDtcbiAgICB0aGlzLmludnVsblRpbWVyID0gMDtcbiAgICB0aGlzLmhpdEZsYXNoVGltZXIgPSAwO1xuICAgIHRoaXMuZHJvcENvb2xkb3duID0gMDtcbiAgICB0aGlzLnNoaWVsZFJlbWFpbmluZyA9IDA7XG4gICAgdGhpcy5tdWx0aVJlbWFpbmluZyA9IDA7XG4gICAgdGhpcy50dXJib0NoYXJnZSA9IDEwMDtcbiAgICB0aGlzLnR1cmJvUmVtYWluaW5nID0gMDtcbiAgICB0aGlzLnR1cmJvR3JhY2VUaW1lciA9IDA7XG4gICAgdGhpcy5oYXphcmRzU21hc2hlZCA9IDA7XG4gICAgdGhpcy5taWxlc3RvbmVzUmVhY2hlZCA9IDA7XG4gICAgdGhpcy5lbGZBc3Npc3RzID0gMDtcbiAgICB0aGlzLmFjdGl2ZVdpbmQgPSBudWxsO1xuICAgIHRoaXMud2luZEF1ZGlvQ29vbGRvd24gPSAwO1xuICAgIHRoaXMuYWZ0ZXJpbWFnZVRpbWVyID0gMDtcbiAgICB0aGlzLmhhemFyZFNwYXduQ291bnQgPSAwO1xuICAgIHRoaXMubWlsZXN0b25lVHdlZW4gPSBudWxsO1xuICAgIHRoaXMubWlsZXN0b25lSGlkZVRpbWVyID0gbnVsbDtcbiAgICB0aGlzLmhpZ2hTY29yZSA9IGdldENhY2hlZEhpZ2hTY29yZSgpO1xuXG4gICAgdGhpcy5jcmVhdGVQcm9jZWR1cmFsVGV4dHVyZXMoKTtcbiAgICB0aGlzLmNyZWF0ZUVudmlyb25tZW50KCk7XG4gICAgdGhpcy5jcmVhdGVQbGF5ZXIoKTtcbiAgICB0aGlzLmNyZWF0ZUh1ZCgpO1xuICAgIHRoaXMuc2V0dXBJbnB1dCgpO1xuXG4gICAgdGhpcy5oYW5kbGVSZXNpemUodGhpcy5zY2FsZS5nYW1lU2l6ZSk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5oYW5kbGVSZXNpemUsIHRoaXMpO1xuXG4gICAgLy8gUG9wdWxhdGUgaW5pdGlhbCBjb3p5IGNvdHRhZ2VzIGZvciB0aGUgbGl2ZSB0aXRsZSBiYWNrZHJvcFxuICAgIHRoaXMuc2VlZEluaXRpYWxDb3R0YWdlcygpO1xuICAgIHRoaXMuc2V0U2NyZWVuKCd0aXRsZScpO1xuXG4gICAgdGhpcy51bnN1YnNjcmliZUF1dG9TYXZlID0gc2V0dXBBdXRvU2F2ZSgoKSA9PiB0aGlzLnNjb3JlKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoUGhhc2VyLlNjZW5lcy5FdmVudHMuU0hVVERPV04sICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmhhbmRsZVJlc2l6ZSwgdGhpcyk7XG4gICAgICBpZiAodGhpcy51bnN1YnNjcmliZUF1dG9TYXZlKSB7XG4gICAgICAgIHRoaXMudW5zdWJzY3JpYmVBdXRvU2F2ZSgpO1xuICAgICAgICB0aGlzLnVuc3Vic2NyaWJlQXV0b1NhdmUgPSBudWxsO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgZ2FtZUV2ZW50cy5lbWl0KCdzY2VuZTpyZWFkeScpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVQcm9jZWR1cmFsVGV4dHVyZXMoKTogdm9pZCB7XG4gICAgLy8gMS4gR29sZGVuIDQtcG9pbnQgc3BhcmtsZVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3RleF9zcGFya2xlJykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLm1ha2UuZ3JhcGhpY3MoeyB4OiAwLCB5OiAwIH0pO1xuICAgICAgZy5maWxsU3R5bGUoMHhmZmZmZmYsIDEpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKDE2LCAxKTtcbiAgICAgIGcubGluZVRvKDE5LCAxMyk7XG4gICAgICBnLmxpbmVUbygzMSwgMTYpO1xuICAgICAgZy5saW5lVG8oMTksIDE5KTtcbiAgICAgIGcubGluZVRvKDE2LCAzMSk7XG4gICAgICBnLmxpbmVUbygxMywgMTkpO1xuICAgICAgZy5saW5lVG8oMSwgMTYpO1xuICAgICAgZy5saW5lVG8oMTMsIDEzKTtcbiAgICAgIGcuY2xvc2VQYXRoKCk7XG4gICAgICBnLmZpbGxQYXRoKCk7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgndGV4X3NwYXJrbGUnLCAzMiwgMzIpO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuXG4gICAgLy8gMi4gU29mdCBzbm93Zmxha2UgZG90XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygndGV4X3Nub3cnKSkge1xuICAgICAgY29uc3QgYyA9IHRoaXMudGV4dHVyZXMuY3JlYXRlQ2FudmFzKCd0ZXhfc25vdycsIDE2LCAxNik7XG4gICAgICBpZiAoYykge1xuICAgICAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoKTtcbiAgICAgICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCg4LCA4LCAxLCA4LCA4LCA3LjUpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyNTUsMjU1LDI1NSwxKScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLjU1LCAncmdiYSgyMzUsMjQ4LDI1NSwwLjgpJyk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDIzNSwyNDgsMjU1LDApJyk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBncmFkO1xuICAgICAgICBjdHguZmlsbFJlY3QoMCwgMCwgMTYsIDE2KTtcbiAgICAgICAgYy5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMy4gQ2hpbW5leSBzbW9rZSBwdWZmXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygndGV4X3Ntb2tlJykpIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLnRleHR1cmVzLmNyZWF0ZUNhbnZhcygndGV4X3Ntb2tlJywgMzIsIDMyKTtcbiAgICAgIGlmIChjKSB7XG4gICAgICAgIGNvbnN0IGN0eCA9IGMuZ2V0Q29udGV4dCgpO1xuICAgICAgICBjb25zdCBncmFkID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KDE2LCAxNiwgMywgMTYsIDE2LCAxNSk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAsICdyZ2JhKDI0MCwyNDYsMjU1LDAuNzIpJyk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAuNiwgJ3JnYmEoMjEwLDIyNCwyNDUsMC4zNSknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMjEwLDIyNCwyNDUsMCknKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9IGdyYWQ7XG4gICAgICAgIGN0eC5maWxsUmVjdCgwLCAwLCAzMiwgMzIpO1xuICAgICAgICBjLnJlZnJlc2goKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA0LiBSYWRpYWwgd2FybSBnbG93IGhhbG9cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCd0ZXhfZ2xvdycpKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy50ZXh0dXJlcy5jcmVhdGVDYW52YXMoJ3RleF9nbG93JywgMTI4LCAxMjgpO1xuICAgICAgaWYgKGMpIHtcbiAgICAgICAgY29uc3QgY3R4ID0gYy5nZXRDb250ZXh0KCk7XG4gICAgICAgIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoNjQsIDY0LCA0LCA2NCwgNjQsIDYyKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjU1LDI0NCwxOTAsMC45NSknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMC4zNSwgJ3JnYmEoMjU1LDIwNCw4OCwwLjU1KScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLjcsICdyZ2JhKDI1NSwxNjgsNDIsMC4xNiknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMjU1LDE2OCw0MiwwKScpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIDEyOCwgMTI4KTtcbiAgICAgICAgYy5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNS4gQ3Jlc2NlbnQgbW9vblxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3RleF9tb29uJykpIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLnRleHR1cmVzLmNyZWF0ZUNhbnZhcygndGV4X21vb24nLCAxMjgsIDEyOCk7XG4gICAgICBpZiAoYykge1xuICAgICAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoKTtcbiAgICAgICAgLy8gU29mdCBvdXRlciBoYWxvXG4gICAgICAgIGNvbnN0IGhhbG8gPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoNjQsIDY0LCAyNCwgNjQsIDY0LCA2Mik7XG4gICAgICAgIGhhbG8uYWRkQ29sb3JTdG9wKDAsICdyZ2JhKDI1NSwyNDYsMjA0LDAuMzgpJyk7XG4gICAgICAgIGhhbG8uYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDI1NSwyNDYsMjA0LDApJyk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBoYWxvO1xuICAgICAgICBjdHguZmlsbFJlY3QoMCwgMCwgMTI4LCAxMjgpO1xuXG4gICAgICAgIC8vIENyZXNjZW50IGJvZHkgdmlhIGNvbXBvc2l0ZVxuICAgICAgICBjb25zdCB0bXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKTtcbiAgICAgICAgdG1wLndpZHRoID0gMTI4O1xuICAgICAgICB0bXAuaGVpZ2h0ID0gMTI4O1xuICAgICAgICBjb25zdCB0Y3R4ID0gdG1wLmdldENvbnRleHQoJzJkJyk7XG4gICAgICAgIGlmICh0Y3R4KSB7XG4gICAgICAgICAgdGN0eC5maWxsU3R5bGUgPSAnI2ZmZjVjYyc7XG4gICAgICAgICAgdGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgICB0Y3R4LmFyYyg2NCwgNjQsIDM0LCAwLCBNYXRoLlBJICogMik7XG4gICAgICAgICAgdGN0eC5maWxsKCk7XG4gICAgICAgICAgdGN0eC5nbG9iYWxDb21wb3NpdGVPcGVyYXRpb24gPSAnZGVzdGluYXRpb24tb3V0JztcbiAgICAgICAgICB0Y3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICAgIHRjdHguYXJjKDc5LCA1NSwgMjksIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgICB0Y3R4LmZpbGwoKTtcbiAgICAgICAgICBjdHguZHJhd0ltYWdlKHRtcCwgMCwgMCk7XG4gICAgICAgIH1cbiAgICAgICAgYy5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNi4gUnVieSBoZWFydHMgKGZ1bGwgJiBlbXB0eSlcbiAgICBjb25zdCBkcmF3SGVhcnQgPSAoa2V5OiBzdHJpbmcsIGZpbGw6IHN0cmluZywgc3Ryb2tlOiBzdHJpbmcpID0+IHtcbiAgICAgIGlmICh0aGlzLnRleHR1cmVzLmV4aXN0cyhrZXkpKSByZXR1cm47XG4gICAgICBjb25zdCBjID0gdGhpcy50ZXh0dXJlcy5jcmVhdGVDYW52YXMoa2V5LCAzNiwgMzYpO1xuICAgICAgaWYgKCFjKSByZXR1cm47XG4gICAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoKTtcbiAgICAgIGN0eC5zYXZlKCk7XG4gICAgICBjdHgudHJhbnNsYXRlKDE4LCAxOSk7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKDAsIDExKTtcbiAgICAgIGN0eC5iZXppZXJDdXJ2ZVRvKC0xNSwgMiwgLTE2LCAtMTIsIC03LCAtMTMpO1xuICAgICAgY3R4LmJlemllckN1cnZlVG8oLTIsIC0xMy41LCAwLCAtOSwgMCwgLTcpO1xuICAgICAgY3R4LmJlemllckN1cnZlVG8oMCwgLTksIDIsIC0xMy41LCA3LCAtMTMpO1xuICAgICAgY3R4LmJlemllckN1cnZlVG8oMTYsIC0xMiwgMTUsIDIsIDAsIDExKTtcbiAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBmaWxsO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyLjQ7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSBzdHJva2U7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgICAgYy5yZWZyZXNoKCk7XG4gICAgfTtcbiAgICBkcmF3SGVhcnQoJ3RleF9oZWFydF9mdWxsJywgJyNmZjQ3NTcnLCAnI2ZmZTBhMycpO1xuICAgIGRyYXdIZWFydCgndGV4X2hlYXJ0X2VtcHR5JywgJ3JnYmEoMjU1LDI1NSwyNTUsMC4xNCknLCAncmdiYSgyNTUsMjU1LDI1NSwwLjM1KScpO1xuXG4gICAgLy8gNy4gQ2hpbW5leSB0YXJnZXQgZG93bndhcmQgY2hldnJvblxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3RleF9jaGV2cm9uJykpIHtcbiAgICAgIGNvbnN0IGMgPSB0aGlzLnRleHR1cmVzLmNyZWF0ZUNhbnZhcygndGV4X2NoZXZyb24nLCAzNiwgMzYpO1xuICAgICAgaWYgKGMpIHtcbiAgICAgICAgY29uc3QgY3R4ID0gYy5nZXRDb250ZXh0KCk7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4Lm1vdmVUbyg2LCA4KTtcbiAgICAgICAgY3R4LmxpbmVUbygzMCwgOCk7XG4gICAgICAgIGN0eC5saW5lVG8oMTgsIDI4KTtcbiAgICAgICAgY3R4LmNsb3NlUGF0aCgpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gJyNmZmQ4NWUnO1xuICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyM3YTNlMDAnO1xuICAgICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICAgIGMucmVmcmVzaCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDguIEdvbGRlbiBtb3Rpb24tc3RyZWFrIHBhcnRpY2xlIGZvciBUdXJibyBCb29zdCB0cmFpbFxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3RleF9zdHJlYWsnKSkge1xuICAgICAgY29uc3QgYyA9IHRoaXMudGV4dHVyZXMuY3JlYXRlQ2FudmFzKCd0ZXhfc3RyZWFrJywgNjQsIDE2KTtcbiAgICAgIGlmIChjKSB7XG4gICAgICAgIGNvbnN0IGN0eCA9IGMuZ2V0Q29udGV4dCgpO1xuICAgICAgICBjb25zdCBncmFkID0gY3R4LmNyZWF0ZUxpbmVhckdyYWRpZW50KDAsIDgsIDY0LCA4KTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjU1LDE5MCw0OCwwKScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgwLjM1LCAncmdiYSgyNTUsMjE0LDk2LDAuNzUpJyk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAuNzUsICdyZ2JhKDI1NSwyNTAsMjI0LDAuOTgpJyk7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDI1NSwyNTUsMjU1LDApJyk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBncmFkO1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5lbGxpcHNlKDMyLCA4LCAzMCwgNC41LCAwLCAwLCBNYXRoLlBJICogMik7XG4gICAgICAgIGN0eC5maWxsKCk7XG4gICAgICAgIGMucmVmcmVzaCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDkuIFNvZnQgZ2xvd2luZyBzdGFyZHVzdCBvcmJcbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCd0ZXhfc3RhcmR1c3QnKSkge1xuICAgICAgY29uc3QgYyA9IHRoaXMudGV4dHVyZXMuY3JlYXRlQ2FudmFzKCd0ZXhfc3RhcmR1c3QnLCAyNCwgMjQpO1xuICAgICAgaWYgKGMpIHtcbiAgICAgICAgY29uc3QgY3R4ID0gYy5nZXRDb250ZXh0KCk7XG4gICAgICAgIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoMTIsIDEyLCAxLCAxMiwgMTIsIDExKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjU1LDI1NSwyNTUsMSknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMC4zOCwgJ3JnYmEoMjU1LDIyNCwxMTIsMC44OCknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMC43NSwgJ3JnYmEoMjU1LDE2OCwzOCwwLjMyKScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgyNTUsMTY4LDM4LDApJyk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSBncmFkO1xuICAgICAgICBjdHguZmlsbFJlY3QoMCwgMCwgMjQsIDI0KTtcbiAgICAgICAgYy5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMTAuIENyaXNwIGZlc3RpdmUgY29uZmV0dGkgcmliYm9uIHJlY3RhbmdsZVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3RleF9jb25mZXR0aScpKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy50ZXh0dXJlcy5jcmVhdGVDYW52YXMoJ3RleF9jb25mZXR0aScsIDE0LCA5KTtcbiAgICAgIGlmIChjKSB7XG4gICAgICAgIGNvbnN0IGN0eCA9IGMuZ2V0Q29udGV4dCgpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gJyNmZmZmZmYnO1xuICAgICAgICBjdHguZmlsbFJlY3QoMSwgMSwgMTIsIDcpO1xuICAgICAgICBjLnJlZnJlc2goKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUVudmlyb25tZW50KCk6IHZvaWQge1xuICAgIHRoaXMuc2t5VGlsZSA9IHRoaXMuYWRkLnRpbGVTcHJpdGUoMCwgMCwgMTI4MCwgNzIwLCAnc2t5X25pZ2h0Jykuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDApO1xuXG4gICAgLy8gVHdpbmtsaW5nIHN0YXJzIGFjcm9zcyB1cHBlciA1NSUgb2Ygc2t5XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0MjsgaSsrKSB7XG4gICAgICBjb25zdCByeCA9IE1hdGgucmFuZG9tKCk7XG4gICAgICBjb25zdCByeSA9IDAuMDQgKyBNYXRoLnJhbmRvbSgpICogMC40ODtcbiAgICAgIGNvbnN0IHN0YXIgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UocnggKiB0aGlzLnZpZXdXLCByeSAqIHRoaXMudmlld0gsICd0ZXhfc3BhcmtsZScpXG4gICAgICAgIC5zZXREZXB0aCgxKVxuICAgICAgICAuc2V0VGludChpICUgNCA9PT0gMCA/IDB4ZmZlOWE2IDogMHhmZmZmZmYpXG4gICAgICAgIC5zZXRTY2FsZSgwLjE0ICsgTWF0aC5yYW5kb20oKSAqIDAuMjQpO1xuICAgICAgdGhpcy5zdGFycy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBzdGFyLFxuICAgICAgICByeCxcbiAgICAgICAgcnksXG4gICAgICAgIHBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICAgIHNwZWVkOiAxLjUgKyBNYXRoLnJhbmRvbSgpICogMi41LFxuICAgICAgICBiYXNlQWxwaGE6IDAuNDUgKyBNYXRoLnJhbmRvbSgpICogMC41LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gR2xvd2luZyBjcmVzY2VudCBtb29uXG4gICAgdGhpcy5tb29uID0gdGhpcy5hZGQuaW1hZ2UoMTA4MCwgMTE4LCAndGV4X21vb24nKS5zZXREZXB0aCgyKS5zZXRBbHBoYSgwLjk1KTtcblxuICAgIC8vIFBhcmFsbGF4IGhpbGxzXG4gICAgdGhpcy5oaWxsc0ZhclRpbGUgPSB0aGlzLmFkZC50aWxlU3ByaXRlKDAsIDAsIDEyODAsIDcyMCwgJ2hpbGxzX2ZhcicpLnNldE9yaWdpbigwLCAxKS5zZXREZXB0aCgzKTtcbiAgICB0aGlzLmhpbGxzTmVhclRpbGUgPSB0aGlzLmFkZC50aWxlU3ByaXRlKDAsIDAsIDEyODAsIDcyMCwgJ2hpbGxzX25lYXInKS5zZXRPcmlnaW4oMCwgMSkuc2V0RGVwdGgoNCk7XG5cbiAgICAvLyBTdWJ0bGUgc25vd2JhbmsgYmFzZSBzdHJpcCBhdCB2ZXJ5IGJvdHRvbVxuICAgIHRoaXMuc25vd0dyb3VuZCA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDcyMCwgMTI4MCwgMjgsIDB4ZThmM2ZmLCAxKVxuICAgICAgLnNldE9yaWdpbigwLCAxKVxuICAgICAgLnNldERlcHRoKDUpO1xuXG4gICAgLy8gRmFsbGluZyBzbm93Zmxha2VzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA0ODsgaSsrKSB7XG4gICAgICBjb25zdCBkZXB0aFNjYWxlID0gMC4zNSArIE1hdGgucmFuZG9tKCkgKiAwLjc1O1xuICAgICAgY29uc3QgZmxha2UgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoTWF0aC5yYW5kb20oKSAqIDEyODAsIE1hdGgucmFuZG9tKCkgKiA3MjAsICd0ZXhfc25vdycpXG4gICAgICAgIC5zZXREZXB0aCgyMilcbiAgICAgICAgLnNldFNjYWxlKGRlcHRoU2NhbGUpXG4gICAgICAgIC5zZXRBbHBoYSgwLjM1ICsgZGVwdGhTY2FsZSAqIDAuNSk7XG4gICAgICB0aGlzLnNub3dmbGFrZXMucHVzaCh7XG4gICAgICAgIHNwcml0ZTogZmxha2UsXG4gICAgICAgIHNwZWVkWTogMjggKyBkZXB0aFNjYWxlICogNTQsXG4gICAgICAgIHNwZWVkWDogMjAgKyBkZXB0aFNjYWxlICogNDgsXG4gICAgICAgIHN3YXlBbXA6IDEyICsgTWF0aC5yYW5kb20oKSAqIDIwLFxuICAgICAgICBwaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVQbGF5ZXIoKTogdm9pZCB7XG4gICAgdGhpcy5zbGVpZ2hMYW50ZXJuR2xvdyA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UodGhpcy5zbGVpZ2hYLCB0aGlzLnNsZWlnaFksICd0ZXhfZ2xvdycpXG4gICAgICAuc2V0RGVwdGgoMTcpXG4gICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgIC5zZXRBbHBoYSgwLjYyKTtcblxuICAgIHRoaXMudHVyYm9BdXJhID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNyk7XG5cbiAgICB0aGlzLnNsZWlnaCA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UodGhpcy5zbGVpZ2hYLCB0aGlzLnNsZWlnaFksICdzbGVpZ2gnKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCgxOCk7XG5cbiAgICB0aGlzLmNyZWF0ZUhlbHBlckVsdmVzKCk7XG5cbiAgICB0aGlzLnNoaWVsZEJ1YmJsZSA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTkpO1xuICAgIHRoaXMuZnhHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIwKTtcbiAgICB0aGlzLnNwZWVkTGluZXNHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIxKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSGVscGVyRWx2ZXMoKTogdm9pZCB7XG4gICAgY29uc3QgY29uZmlncyA9IFtcbiAgICAgIHsga2V5OiAnaGVscGVyX2VsZl9hJywgb2Zmc2V0WDogLTc4LCBvZmZzZXRZOiAtMzQsIHBoYXNlOiAwLjQsIGNvb2xkb3duOiAxLjgsIHRpbnQ6IDB4OWJmZmQ2IH0sXG4gICAgICB7IGtleTogJ2hlbHBlcl9lbGZfYicsIG9mZnNldFg6IC05OCwgb2Zmc2V0WTogMjYsIHBoYXNlOiAzLjEsIGNvb2xkb3duOiA0LjIsIHRpbnQ6IDB4ZmZlNDhhIH0sXG4gICAgXTtcblxuICAgIGZvciAoY29uc3QgY2ZnIG9mIGNvbmZpZ3MpIHtcbiAgICAgIGNvbnN0IHN0YXJ0WCA9IHRoaXMuc2xlaWdoWCArIGNmZy5vZmZzZXRYICogdGhpcy5zO1xuICAgICAgY29uc3Qgc3RhcnRZID0gdGhpcy5zbGVpZ2hZICsgY2ZnLm9mZnNldFkgKiB0aGlzLnM7XG5cbiAgICAgIGNvbnN0IGdsb3cgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2Uoc3RhcnRYLCBzdGFydFksICd0ZXhfZ2xvdycpXG4gICAgICAgIC5zZXREZXB0aCgxNilcbiAgICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpXG4gICAgICAgIC5zZXRUaW50KGNmZy50aW50KVxuICAgICAgICAuc2V0QWxwaGEoMC40MilcbiAgICAgICAgLnNldFNjYWxlKDAuNDIgKiB0aGlzLnMpO1xuXG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2Uoc3RhcnRYLCBzdGFydFksIGNmZy5rZXkpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgIC5zZXREZXB0aCgxNylcbiAgICAgICAgLnNldFNjYWxlKDAuMTc1ICogdGhpcy5zKTtcblxuICAgICAgdGhpcy5oZWxwZXJFbHZlcy5wdXNoKHtcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICBnbG93LFxuICAgICAgICB0ZXh0dXJlS2V5OiBjZmcua2V5LFxuICAgICAgICBvZmZzZXRYOiBjZmcub2Zmc2V0WCxcbiAgICAgICAgb2Zmc2V0WTogY2ZnLm9mZnNldFksXG4gICAgICAgIHBoYXNlOiBjZmcucGhhc2UsXG4gICAgICAgIHg6IHN0YXJ0WCxcbiAgICAgICAgeTogc3RhcnRZLFxuICAgICAgICB2eDogMCxcbiAgICAgICAgdnk6IDAsXG4gICAgICAgIHN0YXRlOiAnZm9ybWF0aW9uJyxcbiAgICAgICAgY29vbGRvd246IGNmZy5jb29sZG93bixcbiAgICAgICAgdHJhaWxUaW1lcjogMC4wOCxcbiAgICAgICAgdGFyZ2V0R2lmdDogbnVsbCxcbiAgICAgICAgdGFyZ2V0UG93ZXJVcDogbnVsbCxcbiAgICAgICAgdGFyZ2V0Q290dGFnZTogbnVsbCxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSHVkKCk6IHZvaWQge1xuICAgIHRoaXMuaHVkQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDMwKTtcblxuICAgIHRoaXMuaHVkUGxhdGVMZWZ0ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLmh1ZFBsYXRlQ2VudGVyID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLmh1ZENvbnRhaW5lci5hZGQoW3RoaXMuaHVkUGxhdGVMZWZ0LCB0aGlzLmh1ZFBsYXRlQ2VudGVyXSk7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgICAgY29uc3QgaGVhcnQgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAndGV4X2hlYXJ0X2Z1bGwnKS5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgICAgdGhpcy5oZWFydEljb25zLnB1c2goaGVhcnQpO1xuICAgICAgdGhpcy5odWRDb250YWluZXIuYWRkKGhlYXJ0KTtcbiAgICB9XG5cbiAgICB0aGlzLnNjb3JlTGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJzAnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzI4cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmY4ZTYnLFxuICAgICAgICBzdHJva2U6ICcjMTYyNTQ0JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgdGhpcy5iZXN0TGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ0JFU1QgMCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgY29sb3I6ICcjZmZkNDY2JyxcbiAgICAgICAgc3Ryb2tlOiAnIzBkMWEzMycsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIHRoaXMuY29tYm9CYWRnZSA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnQ09NQk8geDEnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzIwcHgnLFxuICAgICAgICBjb2xvcjogJyNmZmQ0NjYnLFxuICAgICAgICBzdHJva2U6ICcjNWUyMzAwJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgdGhpcy5wb3dlcnVwQmFyQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMucG93ZXJ1cEJhclRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgIHN0cm9rZTogJyMwYjE2MzAnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICB0aGlzLnR1cmJvQmFyQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMudHVyYm9CYXJUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdUVVJCTyBSRUFEWSEnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBjb2xvcjogJyNmZmY4ZTYnLFxuICAgICAgICBzdHJva2U6ICcjMGIxNjMwJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgdGhpcy5odWRDb250YWluZXIuYWRkKFtcbiAgICAgIHRoaXMuc2NvcmVMYWJlbCxcbiAgICAgIHRoaXMuYmVzdExhYmVsLFxuICAgICAgdGhpcy5jb21ib0JhZGdlLFxuICAgICAgdGhpcy5wb3dlcnVwQmFyQmcsXG4gICAgICB0aGlzLnBvd2VydXBCYXJUZXh0LFxuICAgICAgdGhpcy50dXJib0JhckJnLFxuICAgICAgdGhpcy50dXJib0JhclRleHQsXG4gICAgXSk7XG4gICAgdGhpcy5odWRDb250YWluZXIuc2V0U2Nyb2xsRmFjdG9yKDAsIDAsIHRydWUpO1xuXG4gICAgdGhpcy5jcmVhdGVNaWxlc3RvbmVCYW5uZXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlTWlsZXN0b25lQmFubmVyKCk6IHZvaWQge1xuICAgIHRoaXMubWlsZXN0b25lQmFubmVyQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDI4KTtcbiAgICB0aGlzLm1pbGVzdG9uZUJhbm5lckJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcblxuICAgIHRoaXMubWlsZXN0b25lQmFubmVyVGl0bGUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTEwLCAnMTAgR0lGVFMgREVMSVZFUkVEIScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjhweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjlkZScsXG4gICAgICAgIHN0cm9rZTogJyM3YTE5MWMnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDYsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICB0aGlzLm1pbGVzdG9uZUJhbm5lclN1YiA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAxOCwgJ0hPT1JBWSEgSE9MSURBWSBDSEVFUiEgICsyNTAnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdMaWxpdGFPbmUsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmQ0NjYnLFxuICAgICAgICBzdHJva2U6ICcjMTYyNTQ0JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgdGhpcy5taWxlc3RvbmVCYW5uZXJDb250YWluZXIuYWRkKFtcbiAgICAgIHRoaXMubWlsZXN0b25lQmFubmVyQmcsXG4gICAgICB0aGlzLm1pbGVzdG9uZUJhbm5lclRpdGxlLFxuICAgICAgdGhpcy5taWxlc3RvbmVCYW5uZXJTdWIsXG4gICAgXSk7XG4gICAgdGhpcy5taWxlc3RvbmVCYW5uZXJDb250YWluZXIuc2V0U2Nyb2xsRmFjdG9yKDAsIDAsIHRydWUpO1xuICAgIHRoaXMubWlsZXN0b25lQmFubmVyQ29udGFpbmVyLnNldFZpc2libGUoZmFsc2UpLnNldEFscGhhKDApO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXR1cElucHV0KCk6IHZvaWQge1xuICAgIGNvbnN0IGtiID0gdGhpcy5pbnB1dC5rZXlib2FyZDtcbiAgICBpZiAoa2IpIHtcbiAgICAgIHRoaXMua2V5cyA9IHtcbiAgICAgICAgdXA6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVVApLFxuICAgICAgICBkb3duOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkRPV04pLFxuICAgICAgICB3OiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlcpLFxuICAgICAgICBzOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlMpLFxuICAgICAgICBzcGFjZToga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TUEFDRSksXG4gICAgICAgIHNoaWZ0OiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlNISUZUKSxcbiAgICAgIH07XG4gICAgICBrYi5vbigna2V5ZG93bi1TUEFDRScsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgICB0aGlzLmRyb3BHaWZ0KCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAga2Iub24oJ2tleWRvd24tU0hJRlQnLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgICAgdGhpcy5hY3RpdmF0ZVR1cmJvKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAga2Iub24oJ2tleWRvd24tRScsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgICB0aGlzLmFjdGl2YXRlVHVyYm8oKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBrYi5vbigna2V5ZG93bi1SSUdIVCcsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgICB0aGlzLmFjdGl2YXRlVHVyYm8oKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBmZXN0aXZlQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IG1vdXNlQnRuID0gKHBvaW50ZXIuZXZlbnQgYXMgTW91c2VFdmVudCB8IHVuZGVmaW5lZCk/LmJ1dHRvbjtcbiAgICAgIGlmICghcG9pbnRlci53YXNUb3VjaCAmJiAocG9pbnRlci5yaWdodEJ1dHRvbkRvd24oKSB8fCBtb3VzZUJ0biA9PT0gMikpIHtcbiAgICAgICAgdGhpcy5hY3RpdmF0ZVR1cmJvKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgdGhpcy5wb2ludGVyRG93biA9IHRydWU7XG4gICAgICB0aGlzLnBvaW50ZXJTdGFydFggPSBwb2ludGVyLng7XG4gICAgICB0aGlzLnBvaW50ZXJTdGFydFkgPSBwb2ludGVyLnk7XG4gICAgICB0aGlzLnBvaW50ZXJNb3ZlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5wb2ludGVySXNUb3VjaCA9XG4gICAgICAgIHBvaW50ZXIud2FzVG91Y2ggfHxcbiAgICAgICAgKHBvaW50ZXIuZXZlbnQgYXMgUG9pbnRlckV2ZW50IHwgdW5kZWZpbmVkKT8ucG9pbnRlclR5cGUgPT09ICd0b3VjaCc7XG5cbiAgICAgIGlmICh0aGlzLnBvaW50ZXJJc1RvdWNoKSB7XG4gICAgICAgIHRoaXMucG9pbnRlclRhcmdldFkgPSBQaGFzZXIuTWF0aC5DbGFtcChwb2ludGVyLnksIHRoaXMubWluU2xlaWdoWSwgdGhpcy5tYXhTbGVpZ2hZKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIERlc2t0b3AgbGVmdCBtb3VzZSBjbGljayBkcm9wcyBhIGdpZnQgaW1tZWRpYXRlbHlcbiAgICAgICAgdGhpcy5kcm9wR2lmdCgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5wb2ludGVyRG93biB8fCB0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihcbiAgICAgICAgdGhpcy5wb2ludGVyU3RhcnRYLFxuICAgICAgICB0aGlzLnBvaW50ZXJTdGFydFksXG4gICAgICAgIHBvaW50ZXIueCxcbiAgICAgICAgcG9pbnRlci55LFxuICAgICAgKTtcbiAgICAgIGlmIChkaXN0ID4gMTApIHtcbiAgICAgICAgdGhpcy5wb2ludGVyTW92ZWQgPSB0cnVlO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMucG9pbnRlcklzVG91Y2gpIHtcbiAgICAgICAgdGhpcy5wb2ludGVyVGFyZ2V0WSA9IFBoYXNlci5NYXRoLkNsYW1wKHBvaW50ZXIueSwgdGhpcy5taW5TbGVpZ2hZLCB0aGlzLm1heFNsZWlnaFkpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucG9pbnRlckRvd24gJiYgdGhpcy5wb2ludGVySXNUb3VjaCAmJiAhdGhpcy5wb2ludGVyTW92ZWQgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICAvLyBRdWljayB0YXAgb24gc2t5IGFsc28gZHJvcHMgYSBnaWZ0XG4gICAgICAgIHRoaXMuZHJvcEdpZnQoKTtcbiAgICAgIH1cbiAgICAgIHRoaXMucG9pbnRlckRvd24gPSBmYWxzZTtcbiAgICAgIHRoaXMucG9pbnRlclRhcmdldFkgPSBudWxsO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVSZXNpemUoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gTWF0aC5tYXgoMzIwLCBnYW1lU2l6ZS53aWR0aCk7XG4gICAgY29uc3QgaCA9IE1hdGgubWF4KDMyMCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB0aGlzLnZpZXdXID0gdztcbiAgICB0aGlzLnZpZXdIID0gaDtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRWaWV3cG9ydCgwLCAwLCB3LCBoKTtcblxuICAgIC8vIFJlc3BvbnNpdmUgc2NhbGUgZmFjdG9yIHRoYXQgd29ya3MgYWNyb3NzIDEyODB4NzIwLCA4MjB4NjAwLCA4NDR4MzkwLCBhbmQgMzkweDg0NFxuICAgIHRoaXMucyA9IFBoYXNlci5NYXRoLkNsYW1wKE1hdGgubWluKHcgLyA5ODAsIGggLyA2NDApLCAwLjUsIDEuMTIpO1xuICAgIHRoaXMuZ3JvdW5kWSA9IGggLSBNYXRoLnJvdW5kKDEwICogdGhpcy5zKTtcbiAgICB0aGlzLnNsZWlnaFggPSBQaGFzZXIuTWF0aC5DbGFtcCh3ICogMC4yMSwgNzAgKiB0aGlzLnMsIDI1MCk7XG4gICAgdGhpcy5taW5TbGVpZ2hZID0gTWF0aC5tYXgoODIsIE1hdGgucm91bmQoaCAqIDAuMTQ1KSk7XG4gICAgdGhpcy5tYXhTbGVpZ2hZID0gTWF0aC5tYXgodGhpcy5taW5TbGVpZ2hZICsgOTAsIHRoaXMuZ3JvdW5kWSAtIE1hdGgucm91bmQoMTY4ICogdGhpcy5zKSk7XG4gICAgdGhpcy5zbGVpZ2hZID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5zbGVpZ2hZLCB0aGlzLm1pblNsZWlnaFksIHRoaXMubWF4U2xlaWdoWSk7XG5cbiAgICAvLyBSZXNpemUgYmFja2dyb3VuZCBUaWxlU3ByaXRlcyBwcmVzZXJ2aW5nIGFzcGVjdCByYXRpbyBjbGVhbmx5XG4gICAgY29uc3Qgc2t5U2NhbGUgPSBNYXRoLm1heChoIC8gMTAyNCwgdyAvIDIwNDgpO1xuICAgIHRoaXMuc2t5VGlsZS5zZXRQb3NpdGlvbigwLCAwKS5zZXRTaXplKHcsIGgpLnNldFRpbGVTY2FsZShza3lTY2FsZSwgc2t5U2NhbGUpO1xuXG4gICAgY29uc3QgZmFySCA9IE1hdGgucm91bmQoaCAqIDAuNjIpO1xuICAgIGNvbnN0IGZhclNjYWxlID0gZmFySCAvIDEwMjQ7XG4gICAgdGhpcy5oaWxsc0ZhclRpbGVcbiAgICAgIC5zZXRQb3NpdGlvbigwLCB0aGlzLmdyb3VuZFkgKyBNYXRoLnJvdW5kKDE4ICogdGhpcy5zKSlcbiAgICAgIC5zZXRTaXplKHcsIGZhckgpXG4gICAgICAuc2V0VGlsZVNjYWxlKGZhclNjYWxlLCBmYXJTY2FsZSk7XG5cbiAgICBjb25zdCBuZWFySCA9IE1hdGgucm91bmQoaCAqIDAuNDQpO1xuICAgIGNvbnN0IG5lYXJTY2FsZSA9IG5lYXJIIC8gMTAyNDtcbiAgICB0aGlzLmhpbGxzTmVhclRpbGVcbiAgICAgIC5zZXRQb3NpdGlvbigwLCB0aGlzLmdyb3VuZFkgKyBNYXRoLnJvdW5kKDE0ICogdGhpcy5zKSlcbiAgICAgIC5zZXRTaXplKHcsIG5lYXJIKVxuICAgICAgLnNldFRpbGVTY2FsZShuZWFyU2NhbGUsIG5lYXJTY2FsZSk7XG5cbiAgICB0aGlzLnNub3dHcm91bmQuc2V0UG9zaXRpb24oMCwgaCkuc2V0U2l6ZSh3LCBNYXRoLnJvdW5kKDIyICogdGhpcy5zKSk7XG5cbiAgICAvLyBSZXBvc2l0aW9uIG1vb24gJiBzdGFyc1xuICAgIHRoaXMubW9vblxuICAgICAgLnNldFBvc2l0aW9uKHcgLSBNYXRoLm1heCg4OCwgdyAqIDAuMTQpLCBNYXRoLm1heCg3NiwgaCAqIDAuMTcpKVxuICAgICAgLnNldFNjYWxlKDAuNzUgKiB0aGlzLnMgKyAwLjIpO1xuXG4gICAgZm9yIChjb25zdCBzdCBvZiB0aGlzLnN0YXJzKSB7XG4gICAgICBzdC5zcHJpdGUuc2V0UG9zaXRpb24oc3QucnggKiB3LCBzdC5yeSAqIGgpO1xuICAgIH1cblxuICAgIC8vIFJlc2l6ZSBzbGVpZ2ggJiBoZWxwZXIgZWx2ZXNcbiAgICBjb25zdCBzbGVpZ2hTY2FsZSA9IDAuMjkgKiB0aGlzLnM7XG4gICAgdGhpcy5jdXJyZW50U2xlaWdoWCA9IHRoaXMuc2xlaWdoWCArIHRoaXMuc2xlaWdoRGFzaE9mZnNldFggKyB0aGlzLnNsZWlnaFdpbmRPZmZzZXRYO1xuICAgIHRoaXMuc2xlaWdoLnNldFBvc2l0aW9uKHRoaXMuY3VycmVudFNsZWlnaFgsIHRoaXMuc2xlaWdoWSkuc2V0U2NhbGUoc2xlaWdoU2NhbGUpO1xuICAgIHRoaXMuc2xlaWdoTGFudGVybkdsb3cuc2V0U2NhbGUoMC44NSAqIHRoaXMucyk7XG5cbiAgICBmb3IgKGNvbnN0IGVsZiBvZiB0aGlzLmhlbHBlckVsdmVzKSB7XG4gICAgICBlbGYuc3ByaXRlLnNldFNjYWxlKDAuMTc1ICogdGhpcy5zKTtcbiAgICAgIGVsZi5nbG93LnNldFNjYWxlKDAuNDIgKiB0aGlzLnMpO1xuICAgICAgaWYgKGVsZi5zdGF0ZSA9PT0gJ2Zvcm1hdGlvbicpIHtcbiAgICAgICAgZWxmLnggPSB0aGlzLmN1cnJlbnRTbGVpZ2hYICsgZWxmLm9mZnNldFggKiB0aGlzLnM7XG4gICAgICAgIGVsZi55ID0gdGhpcy5zbGVpZ2hZICsgZWxmLm9mZnNldFkgKiB0aGlzLnM7XG4gICAgICAgIGVsZi5zcHJpdGUuc2V0UG9zaXRpb24oZWxmLngsIGVsZi55KTtcbiAgICAgICAgZWxmLmdsb3cuc2V0UG9zaXRpb24oZWxmLngsIGVsZi55KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBSZXNjYWxlIGV4aXN0aW5nIGNvdHRhZ2VzIHRvIGdyb3VuZFxuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNvdHRhZ2VzKSB7XG4gICAgICBjLmJhc2VTY2FsZSA9IDAuMzQgKiB0aGlzLnM7XG4gICAgICBjLnNwcml0ZS5zZXRTY2FsZShjLmJhc2VTY2FsZSkuc2V0WSh0aGlzLmdyb3VuZFkpO1xuICAgICAgdGhpcy5zeW5jQ290dGFnZUFjY2Vzc29yaWVzKGMpO1xuICAgIH1cblxuICAgIHRoaXMubGF5b3V0SHVkKCk7XG4gIH1cblxuICBwcml2YXRlIGxheW91dEh1ZCgpOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gdGhpcy52aWV3VztcbiAgICBjb25zdCBjb21wYWN0ID0gdyA8IDU2MDtcbiAgICBjb25zdCB0b3BZID0gY29tcGFjdCA/IDM0IDogMzg7XG4gICAgY29uc3QgcGxhdGVIID0gY29tcGFjdCA/IDQyIDogNTA7XG5cbiAgICAvLyBMZWZ0IHBsYXRlOiBIZWFydHMgKGNsZWFyIG9mIHRvcC1sZWZ0IHNhZmUgbWFyZ2luKVxuICAgIGNvbnN0IGxlZnRYID0gY29tcGFjdCA/IDE0IDogMTg7XG4gICAgY29uc3QgbGVmdFcgPSBjb21wYWN0ID8gMTE0IDogMTM4O1xuICAgIHRoaXMuaHVkUGxhdGVMZWZ0LmNsZWFyKCk7XG4gICAgdGhpcy5odWRQbGF0ZUxlZnQuZmlsbFN0eWxlKDB4MGIxNjMwLCAwLjgpO1xuICAgIHRoaXMuaHVkUGxhdGVMZWZ0LmxpbmVTdHlsZSgyLCAweGZmZDQ2NiwgMC41NSk7XG4gICAgdGhpcy5odWRQbGF0ZUxlZnQuZmlsbFJvdW5kZWRSZWN0KGxlZnRYLCB0b3BZIC0gcGxhdGVIIC8gMiwgbGVmdFcsIHBsYXRlSCwgMTQpO1xuICAgIHRoaXMuaHVkUGxhdGVMZWZ0LnN0cm9rZVJvdW5kZWRSZWN0KGxlZnRYLCB0b3BZIC0gcGxhdGVIIC8gMiwgbGVmdFcsIHBsYXRlSCwgMTQpO1xuXG4gICAgY29uc3QgaGVhcnRTcGFjaW5nID0gY29tcGFjdCA/IDMyIDogMzg7XG4gICAgY29uc3QgaGVhcnRTdGFydFggPSBsZWZ0WCArIGxlZnRXIC8gMiAtIGhlYXJ0U3BhY2luZztcbiAgICBjb25zdCBoZWFydFNjYWxlID0gY29tcGFjdCA/IDAuNzIgOiAwLjg2O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICB0aGlzLmhlYXJ0SWNvbnNbaV0uc2V0UG9zaXRpb24oaGVhcnRTdGFydFggKyBpICogaGVhcnRTcGFjaW5nLCB0b3BZKS5zZXRTY2FsZShoZWFydFNjYWxlKTtcbiAgICB9XG5cbiAgICAvLyBUdXJibyBCb29zdCBtZXRlciBzaXRzIGNsZWFubHkgZGlyZWN0bHkgYmVuZWF0aCB0aGUgbGVmdCBIZWFydHMgcGxhdGVcbiAgICB0aGlzLnR1cmJvQmFyWCA9IGxlZnRYO1xuICAgIHRoaXMudHVyYm9CYXJXID0gbGVmdFc7XG4gICAgdGhpcy50dXJib0JhclkgPSB0b3BZICsgcGxhdGVIIC8gMiArIChjb21wYWN0ID8gMTYgOiAxOSk7XG4gICAgdGhpcy50dXJib0JhclRleHRcbiAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzExLjVweCcgOiAnMTNweCcpXG4gICAgICAuc2V0UG9zaXRpb24obGVmdFggKyBsZWZ0VyAvIDIsIHRoaXMudHVyYm9CYXJZKTtcblxuICAgIC8vIENlbnRlciBwbGF0ZTogU2NvcmUgKyBCZXN0IChsZWF2aW5nIDcycHggb24gcmlnaHQgZm9yIE11dGUgYnV0dG9uKVxuICAgIGNvbnN0IHJpZ2h0UmVzZXJ2ZSA9IDcyO1xuICAgIGNvbnN0IGF2YWlsQ2VudGVyWCA9IChsZWZ0WCArIGxlZnRXICsgKHcgLSByaWdodFJlc2VydmUpKSAqIDAuNTtcbiAgICBjb25zdCBjZW50ZXJXID0gY29tcGFjdCA/IE1hdGgubWluKDE4MiwgdyAtIGxlZnRXIC0gcmlnaHRSZXNlcnZlIC0gMjYpIDogMjI4O1xuICAgIGNvbnN0IGNlbnRlclggPSBQaGFzZXIuTWF0aC5DbGFtcChcbiAgICAgIGF2YWlsQ2VudGVyWCxcbiAgICAgIGxlZnRYICsgbGVmdFcgKyBjZW50ZXJXIC8gMiArIDgsXG4gICAgICB3IC0gcmlnaHRSZXNlcnZlIC0gY2VudGVyVyAvIDIgLSA2LFxuICAgICk7XG5cbiAgICB0aGlzLmh1ZFBsYXRlQ2VudGVyLmNsZWFyKCk7XG4gICAgdGhpcy5odWRQbGF0ZUNlbnRlci5maWxsU3R5bGUoMHgwYjE2MzAsIDAuOCk7XG4gICAgdGhpcy5odWRQbGF0ZUNlbnRlci5saW5lU3R5bGUoMiwgMHhmZmQ0NjYsIDAuNTUpO1xuICAgIHRoaXMuaHVkUGxhdGVDZW50ZXIuZmlsbFJvdW5kZWRSZWN0KGNlbnRlclggLSBjZW50ZXJXIC8gMiwgdG9wWSAtIHBsYXRlSCAvIDIsIGNlbnRlclcsIHBsYXRlSCwgMTQpO1xuICAgIHRoaXMuaHVkUGxhdGVDZW50ZXIuc3Ryb2tlUm91bmRlZFJlY3QoY2VudGVyWCAtIGNlbnRlclcgLyAyLCB0b3BZIC0gcGxhdGVIIC8gMiwgY2VudGVyVywgcGxhdGVILCAxNCk7XG5cbiAgICB0aGlzLnNjb3JlTGFiZWxcbiAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzIycHgnIDogJzI3cHgnKVxuICAgICAgLnNldFBvc2l0aW9uKGNlbnRlclgsIHRvcFkgLSAoY29tcGFjdCA/IDYgOiA3KSk7XG4gICAgdGhpcy5iZXN0TGFiZWxcbiAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzExcHgnIDogJzEyLjVweCcpXG4gICAgICAuc2V0UG9zaXRpb24oY2VudGVyWCwgdG9wWSArIChjb21wYWN0ID8gMTIgOiAxNCkpO1xuXG4gICAgLy8gQ29tYm8gYmFkZ2Ugc2l0cyBkaXJlY3RseSBiZWxvdyB0aGUgY2VudGVyIHBsYXRlXG4gICAgdGhpcy5jb21ib0JhZGdlXG4gICAgICAuc2V0Rm9udFNpemUoY29tcGFjdCA/ICcxN3B4JyA6ICcyMXB4JylcbiAgICAgIC5zZXRQb3NpdGlvbihjZW50ZXJYLCB0b3BZICsgcGxhdGVIIC8gMiArIDE2KTtcblxuICAgIC8vIFBvd2VyLXVwIGluZGljYXRvciBiYXIgc2l0cyBiZWxvdyBjb21ibyBiYWRnZVxuICAgIHRoaXMucG93ZXJ1cEJhclRleHQuc2V0UG9zaXRpb24oY2VudGVyWCwgdG9wWSArIHBsYXRlSCAvIDIgKyA0NCk7XG5cbiAgICAvLyBNaWxlc3RvbmUgYmFubmVyIHBvc2l0aW9uZWQgaW4gdXBwZXItbWlkIHNreSBjbGVhciBvZiB0b3AgSFVEXG4gICAgaWYgKHRoaXMubWlsZXN0b25lQmFubmVyQ29udGFpbmVyKSB7XG4gICAgICBjb25zdCBiYW5uZXJZID0gTWF0aC5tYXgoMTI4LCBNYXRoLnJvdW5kKHRoaXMudmlld0ggKiAwLjI0KSk7XG4gICAgICB0aGlzLm1pbGVzdG9uZUJhbm5lckNvbnRhaW5lci5zZXRQb3NpdGlvbih3ICogMC41LCBiYW5uZXJZKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hIdWQoKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICAgIHRoaXMuaGVhcnRJY29uc1tpXS5zZXRUZXh0dXJlKGkgPCB0aGlzLmxpdmVzID8gJ3RleF9oZWFydF9mdWxsJyA6ICd0ZXhfaGVhcnRfZW1wdHknKTtcbiAgICB9XG4gICAgdGhpcy5zY29yZUxhYmVsLnNldFRleHQodGhpcy5zY29yZS50b0xvY2FsZVN0cmluZygpKTtcbiAgICB0aGlzLmJlc3RMYWJlbC5zZXRUZXh0KGBCRVNUICR7TWF0aC5tYXgodGhpcy5oaWdoU2NvcmUsIHRoaXMuc2NvcmUpLnRvTG9jYWxlU3RyaW5nKCl9YCk7XG5cbiAgICBpZiAodGhpcy5jb21ibyA+PSAyKSB7XG4gICAgICB0aGlzLmNvbWJvQmFkZ2Uuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIHRoaXMuY29tYm9CYWRnZS5zZXRUZXh0KGBDT01CTyB4JHt0aGlzLmNvbWJvfSFgKTtcbiAgICAgIHRoaXMuY29tYm9CYWRnZS5zZXRDb2xvcih0aGlzLmNvbWJvID49IDUgPyAnI2ZmOWY0MycgOiAnI2ZmZDQ2NicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNvbWJvQmFkZ2Uuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgfVxuXG4gICAgLy8gUmVpbmRlZXIgVHVyYm8gQm9vc3QgYmFyICh0b3AtbGVmdCwgdW5kZXIgaGVhcnRzKVxuICAgIHRoaXMudHVyYm9CYXJCZy5jbGVhcigpO1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBjb25zdCBieCA9IHRoaXMudHVyYm9CYXJYO1xuICAgICAgY29uc3QgYnkgPSB0aGlzLnR1cmJvQmFyWTtcbiAgICAgIGNvbnN0IGJ3ID0gdGhpcy50dXJib0Jhclc7XG4gICAgICBjb25zdCBiaCA9IDIyO1xuICAgICAgY29uc3QgdHVyYm9BY3RpdmUgPSB0aGlzLnR1cmJvUmVtYWluaW5nID4gMDtcbiAgICAgIGNvbnN0IHJhdGlvID0gdHVyYm9BY3RpdmVcbiAgICAgICAgPyBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnR1cmJvUmVtYWluaW5nIC8gdGhpcy5UVVJCT19EVVJBVElPTiwgMCwgMSlcbiAgICAgICAgOiBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnR1cmJvQ2hhcmdlIC8gMTAwLCAwLCAxKTtcbiAgICAgIGNvbnN0IGlzUmVhZHkgPSAhdHVyYm9BY3RpdmUgJiYgdGhpcy50dXJib0NoYXJnZSA+PSAxMDA7XG5cbiAgICAgIGNvbnN0IGZpbGxDb2wgPSB0dXJib0FjdGl2ZSA/IDB4ZmY3YjI5IDogaXNSZWFkeSA/IDB4ZmZjODNkIDogMHhkOThhMmI7XG4gICAgICBjb25zdCBib3JkZXJDb2wgPSB0dXJib0FjdGl2ZSA/IDB4OWJmNmZmIDogaXNSZWFkeSA/IDB4ZmZlODg1IDogMHhmZmQ0NjY7XG4gICAgICBjb25zdCBib3JkZXJBbHBoYSA9IHR1cmJvQWN0aXZlIHx8IGlzUmVhZHkgPyAwLjk1IDogMC40ODtcblxuICAgICAgdGhpcy50dXJib0JhckJnLmZpbGxTdHlsZSgweDBiMTYzMCwgMC44NSk7XG4gICAgICB0aGlzLnR1cmJvQmFyQmcuZmlsbFJvdW5kZWRSZWN0KGJ4LCBieSAtIGJoIC8gMiwgYncsIGJoLCAxMCk7XG4gICAgICBpZiAocmF0aW8gPiAwLjAyKSB7XG4gICAgICAgIGNvbnN0IHB1bHNlQWxwaGEgPSBpc1JlYWR5ID8gMC44ICsgTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIDgpICogMC4xOCA6IDAuODg7XG4gICAgICAgIHRoaXMudHVyYm9CYXJCZy5maWxsU3R5bGUoZmlsbENvbCwgcHVsc2VBbHBoYSk7XG4gICAgICAgIHRoaXMudHVyYm9CYXJCZy5maWxsUm91bmRlZFJlY3QoXG4gICAgICAgICAgYnggKyAyLFxuICAgICAgICAgIGJ5IC0gYmggLyAyICsgMixcbiAgICAgICAgICBNYXRoLm1heCg4LCAoYncgLSA0KSAqIHJhdGlvKSxcbiAgICAgICAgICBiaCAtIDQsXG4gICAgICAgICAgOCxcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICAgIHRoaXMudHVyYm9CYXJCZy5saW5lU3R5bGUoMS42LCBib3JkZXJDb2wsIGJvcmRlckFscGhhKTtcbiAgICAgIHRoaXMudHVyYm9CYXJCZy5zdHJva2VSb3VuZGVkUmVjdChieCwgYnkgLSBiaCAvIDIsIGJ3LCBiaCwgMTApO1xuXG4gICAgICB0aGlzLnR1cmJvQmFyVGV4dC5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgaWYgKHR1cmJvQWN0aXZlKSB7XG4gICAgICAgIHRoaXMudHVyYm9CYXJUZXh0LnNldFRleHQoYFRVUkJPICR7dGhpcy50dXJib1JlbWFpbmluZy50b0ZpeGVkKDEpfXNgKS5zZXRDb2xvcignI2ZmZmZmZicpO1xuICAgICAgfSBlbHNlIGlmIChpc1JlYWR5KSB7XG4gICAgICAgIHRoaXMudHVyYm9CYXJUZXh0LnNldFRleHQoJ1RVUkJPIFJFQURZIScpLnNldENvbG9yKCcjZmZmOGQ2Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnR1cmJvQmFyVGV4dC5zZXRUZXh0KGBUVVJCTyAke01hdGguZmxvb3IodGhpcy50dXJib0NoYXJnZSl9JWApLnNldENvbG9yKCcjZDdlOGZmJyk7XG4gICAgICB9XG5cbiAgICAgIGdhbWVFdmVudHMuZW1pdCgndHVyYm86aHVkJywge1xuICAgICAgICBjaGFyZ2U6IHRoaXMudHVyYm9DaGFyZ2UsXG4gICAgICAgIGFjdGl2ZTogdHVyYm9BY3RpdmUsXG4gICAgICAgIHJlbWFpbmluZzogdGhpcy50dXJib1JlbWFpbmluZyxcbiAgICAgICAgbWF4RHVyYXRpb246IHRoaXMuVFVSQk9fRFVSQVRJT04sXG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50dXJib0JhclRleHQuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgfVxuXG4gICAgLy8gUG93ZXItdXAgYmFyXG4gICAgdGhpcy5wb3dlcnVwQmFyQmcuY2xlYXIoKTtcbiAgICBjb25zdCBhY3RpdmVTaGllbGQgPSB0aGlzLnNoaWVsZFJlbWFpbmluZyA+IDA7XG4gICAgY29uc3QgYWN0aXZlTXVsdGkgPSB0aGlzLm11bHRpUmVtYWluaW5nID4gMDtcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAoYWN0aXZlU2hpZWxkIHx8IGFjdGl2ZU11bHRpKSkge1xuICAgICAgY29uc3QgY3ggPSB0aGlzLnBvd2VydXBCYXJUZXh0Lng7XG4gICAgICBjb25zdCBjeSA9IHRoaXMucG93ZXJ1cEJhclRleHQueTtcbiAgICAgIGNvbnN0IGJhclcgPSAxNjY7XG4gICAgICBjb25zdCBiYXJIID0gMjI7XG4gICAgICBjb25zdCByYXRpbyA9IGFjdGl2ZVNoaWVsZFxuICAgICAgICA/IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMuc2hpZWxkUmVtYWluaW5nIC8gNy41LCAwLCAxKVxuICAgICAgICA6IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMubXVsdGlSZW1haW5pbmcgLyA4LjUsIDAsIDEpO1xuICAgICAgY29uc3QgZmlsbENvbCA9IGFjdGl2ZVNoaWVsZCA/IDB4NDVjNGZmIDogMHhmZmI4MzA7XG4gICAgICBjb25zdCBsYWJlbCA9IGFjdGl2ZVNoaWVsZFxuICAgICAgICA/IGBTVEFSIFNISUVMRCAke3RoaXMuc2hpZWxkUmVtYWluaW5nLnRvRml4ZWQoMSl9c2BcbiAgICAgICAgOiBgTVVMVEktR0lGVCAke3RoaXMubXVsdGlSZW1haW5pbmcudG9GaXhlZCgxKX1zYDtcblxuICAgICAgdGhpcy5wb3dlcnVwQmFyQmcuZmlsbFN0eWxlKDB4MGIxNjMwLCAwLjg1KTtcbiAgICAgIHRoaXMucG93ZXJ1cEJhckJnLmZpbGxSb3VuZGVkUmVjdChjeCAtIGJhclcgLyAyLCBjeSAtIGJhckggLyAyLCBiYXJXLCBiYXJILCAxMCk7XG4gICAgICB0aGlzLnBvd2VydXBCYXJCZy5maWxsU3R5bGUoZmlsbENvbCwgMC44NSk7XG4gICAgICB0aGlzLnBvd2VydXBCYXJCZy5maWxsUm91bmRlZFJlY3QoXG4gICAgICAgIGN4IC0gYmFyVyAvIDIgKyAyLFxuICAgICAgICBjeSAtIGJhckggLyAyICsgMixcbiAgICAgICAgTWF0aC5tYXgoOCwgKGJhclcgLSA0KSAqIHJhdGlvKSxcbiAgICAgICAgYmFySCAtIDQsXG4gICAgICAgIDgsXG4gICAgICApO1xuICAgICAgdGhpcy5wb3dlcnVwQmFyQmcubGluZVN0eWxlKDEuNSwgMHhmZmZmZmYsIDAuNSk7XG4gICAgICB0aGlzLnBvd2VydXBCYXJCZy5zdHJva2VSb3VuZGVkUmVjdChjeCAtIGJhclcgLyAyLCBjeSAtIGJhckggLyAyLCBiYXJXLCBiYXJILCAxMCk7XG5cbiAgICAgIHRoaXMucG93ZXJ1cEJhclRleHQuc2V0VmlzaWJsZSh0cnVlKS5zZXRUZXh0KGxhYmVsKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wb3dlcnVwQmFyVGV4dC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNldFNjcmVlbihuZXh0OiBHYW1lU2NyZWVuKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSBuZXh0O1xuICAgIHRoaXMuaHVkQ29udGFpbmVyLnNldFZpc2libGUobmV4dCA9PT0gJ3BsYXlpbmcnKTtcbiAgICBpZiAobmV4dCAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLmhpZGVNaWxlc3RvbmVCYW5uZXJJbW1lZGlhdGUoKTtcbiAgICB9XG4gICAgdGhpcy5yZWZyZXNoSHVkKCk7XG4gICAgZ2FtZUV2ZW50cy5lbWl0KCdzY3JlZW46Y2hhbmdlJywgbmV4dCk7XG4gIH1cblxuICBwcml2YXRlIGhpZGVNaWxlc3RvbmVCYW5uZXJJbW1lZGlhdGUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubWlsZXN0b25lVHdlZW4pIHtcbiAgICAgIHRoaXMubWlsZXN0b25lVHdlZW4uc3RvcCgpO1xuICAgICAgdGhpcy5taWxlc3RvbmVUd2VlbiA9IG51bGw7XG4gICAgfVxuICAgIGlmICh0aGlzLm1pbGVzdG9uZUhpZGVUaW1lcikge1xuICAgICAgdGhpcy5taWxlc3RvbmVIaWRlVGltZXIucmVtb3ZlKGZhbHNlKTtcbiAgICAgIHRoaXMubWlsZXN0b25lSGlkZVRpbWVyID0gbnVsbDtcbiAgICB9XG4gICAgaWYgKHRoaXMubWlsZXN0b25lQmFubmVyQ29udGFpbmVyKSB7XG4gICAgICB0aGlzLm1pbGVzdG9uZUJhbm5lckNvbnRhaW5lci5zZXRWaXNpYmxlKGZhbHNlKS5zZXRBbHBoYSgwKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc3RhcnROZXdSdW4oKTogdm9pZCB7XG4gICAgZmVzdGl2ZUF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgZmVzdGl2ZUF1ZGlvLnBsYXlVaUNsaWNrKCk7XG5cbiAgICAvLyBDbGVhciBkeW5hbWljIGVudGl0aWVzXG4gICAgZm9yIChjb25zdCBnIG9mIHRoaXMuZ2lmdHMpIGcuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICB0aGlzLmdpZnRzID0gW107XG4gICAgZm9yIChjb25zdCBoIG9mIHRoaXMuaGF6YXJkcykge1xuICAgICAgaC5zcHJpdGU/LmRlc3Ryb3koKTtcbiAgICAgIGgudmZ4Py5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMuaGF6YXJkcyA9IFtdO1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBvd2VydXBzKSB7XG4gICAgICBwLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICBwLmdsb3cuZGVzdHJveSgpO1xuICAgIH1cbiAgICB0aGlzLnBvd2VydXBzID0gW107XG4gICAgZm9yIChjb25zdCBwdCBvZiB0aGlzLnBhcnRpY2xlcykgcHQuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICB0aGlzLnBhcnRpY2xlcyA9IFtdO1xuICAgIGZvciAoY29uc3QgYWkgb2YgdGhpcy50dXJib0FmdGVyaW1hZ2VzKSBhaS5zcHJpdGUuZGVzdHJveSgpO1xuICAgIHRoaXMudHVyYm9BZnRlcmltYWdlcyA9IFtdO1xuICAgIHRoaXMuc3BlZWRMaW5lcyA9IFtdO1xuICAgIHRoaXMuc2hvY2t3YXZlcyA9IFtdO1xuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNvdHRhZ2VzKSB7XG4gICAgICBjLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICBjLmdsb3c/LmRlc3Ryb3koKTtcbiAgICAgIGMuY2hldnJvbj8uZGVzdHJveSgpO1xuICAgIH1cbiAgICB0aGlzLmNvdHRhZ2VzID0gW107XG5cbiAgICAvLyBSZXNldCBydW4gc3RhdGVcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLmNvbWJvID0gMTtcbiAgICB0aGlzLm1heENvbWJvID0gMTtcbiAgICB0aGlzLmxpdmVzID0gMztcbiAgICB0aGlzLmdpZnRzRGVsaXZlcmVkID0gMDtcbiAgICB0aGlzLmRpc3RhbmNlID0gMDtcbiAgICB0aGlzLmVsYXBzZWRSdW4gPSAwO1xuICAgIHRoaXMuYmFzZVNjcm9sbFNwZWVkID0gMjM1O1xuICAgIHRoaXMuc2Nyb2xsU3BlZWQgPSB0aGlzLmJhc2VTY3JvbGxTcGVlZDtcblxuICAgIHRoaXMuc2xlaWdoWSA9IFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLm1pblNsZWlnaFksIHRoaXMubWF4U2xlaWdoWSwgMC4zOCk7XG4gICAgdGhpcy5zbGVpZ2hWeSA9IDA7XG4gICAgdGhpcy5zbGVpZ2hEYXNoT2Zmc2V0WCA9IDA7XG4gICAgdGhpcy5zbGVpZ2hXaW5kT2Zmc2V0WCA9IDA7XG4gICAgdGhpcy5jdXJyZW50U2xlaWdoWCA9IHRoaXMuc2xlaWdoWDtcbiAgICB0aGlzLmludnVsblRpbWVyID0gMDtcbiAgICB0aGlzLmhpdEZsYXNoVGltZXIgPSAwO1xuICAgIHRoaXMuZHJvcENvb2xkb3duID0gMDtcbiAgICB0aGlzLnNoaWVsZFJlbWFpbmluZyA9IDA7XG4gICAgdGhpcy5tdWx0aVJlbWFpbmluZyA9IDA7XG4gICAgdGhpcy50dXJib0NoYXJnZSA9IDEwMDtcbiAgICB0aGlzLnR1cmJvUmVtYWluaW5nID0gMDtcbiAgICB0aGlzLnR1cmJvR3JhY2VUaW1lciA9IDA7XG4gICAgdGhpcy5oYXphcmRzU21hc2hlZCA9IDA7XG4gICAgdGhpcy5taWxlc3RvbmVzUmVhY2hlZCA9IDA7XG4gICAgdGhpcy5lbGZBc3Npc3RzID0gMDtcbiAgICB0aGlzLmFjdGl2ZVdpbmQgPSBudWxsO1xuICAgIHRoaXMud2luZEF1ZGlvQ29vbGRvd24gPSAwO1xuICAgIHRoaXMuYWZ0ZXJpbWFnZVRpbWVyID0gMDtcbiAgICB0aGlzLmhhemFyZFNwYXduVGltZXIgPSAxLjk7XG4gICAgdGhpcy5oYXphcmRTcGF3bkNvdW50ID0gMDtcbiAgICB0aGlzLnBvd2VydXBTcGF3blRpbWVyID0gOS4wO1xuXG4gICAgdGhpcy5zbGVpZ2guc2V0UG9zaXRpb24odGhpcy5jdXJyZW50U2xlaWdoWCwgdGhpcy5zbGVpZ2hZKS5zZXRSb3RhdGlvbigwKS5zZXRBbHBoYSgxKTtcbiAgICB0aGlzLnNsZWlnaC5jbGVhclRpbnQoKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLk1VTFRJUExZKTtcbiAgICB0aGlzLnNoaWVsZEJ1YmJsZS5jbGVhcigpO1xuICAgIHRoaXMudHVyYm9BdXJhLmNsZWFyKCk7XG4gICAgdGhpcy5zcGVlZExpbmVzR2Z4LmNsZWFyKCk7XG4gICAgdGhpcy5meEdmeC5jbGVhcigpO1xuICAgIHRoaXMuaGlkZU1pbGVzdG9uZUJhbm5lckltbWVkaWF0ZSgpO1xuXG4gICAgLy8gUmVzZXQgaGVscGVyIGVsdmVzIHRvIGZvcm1hdGlvbiBiZWhpbmQgdGhlIHNsZWlnaFxuICAgIGNvbnN0IGluaXRpYWxDb29sZG93bnMgPSBbMS44LCA0LjJdO1xuICAgIHRoaXMuaGVscGVyRWx2ZXMuZm9yRWFjaCgoZWxmLCBpZHgpID0+IHtcbiAgICAgIGVsZi5zdGF0ZSA9ICdmb3JtYXRpb24nO1xuICAgICAgZWxmLmNvb2xkb3duID0gaW5pdGlhbENvb2xkb3duc1tpZHggJSBpbml0aWFsQ29vbGRvd25zLmxlbmd0aF07XG4gICAgICBlbGYudGFyZ2V0R2lmdCA9IG51bGw7XG4gICAgICBlbGYudGFyZ2V0UG93ZXJVcCA9IG51bGw7XG4gICAgICBlbGYudGFyZ2V0Q290dGFnZSA9IG51bGw7XG4gICAgICBlbGYudnggPSAwO1xuICAgICAgZWxmLnZ5ID0gMDtcbiAgICAgIGVsZi54ID0gdGhpcy5jdXJyZW50U2xlaWdoWCArIGVsZi5vZmZzZXRYICogdGhpcy5zO1xuICAgICAgZWxmLnkgPSB0aGlzLnNsZWlnaFkgKyBlbGYub2Zmc2V0WSAqIHRoaXMucztcbiAgICAgIGVsZi5zcHJpdGUuc2V0UG9zaXRpb24oZWxmLngsIGVsZi55KS5zZXRSb3RhdGlvbigwKS5zZXRGbGlwWChmYWxzZSkuc2V0U2NhbGUoMC4xNzUgKiB0aGlzLnMpO1xuICAgICAgZWxmLmdsb3cuc2V0UG9zaXRpb24oZWxmLngsIGVsZi55KS5zZXRTY2FsZSgwLjQyICogdGhpcy5zKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2VlZEluaXRpYWxDb3R0YWdlcygpO1xuICAgIHRoaXMuc2V0U2NyZWVuKCdwbGF5aW5nJyk7XG4gIH1cblxuICBwcml2YXRlIHNlZWRJbml0aWFsQ290dGFnZXMoKTogdm9pZCB7XG4gICAgdGhpcy5uZXh0Q290dGFnZVggPSBNYXRoLnJvdW5kKDE0MCAqIHRoaXMucyk7XG4gICAgd2hpbGUgKHRoaXMubmV4dENvdHRhZ2VYIDwgdGhpcy52aWV3VyArIDMyMCAqIHRoaXMucykge1xuICAgICAgdGhpcy5zcGF3bkNvdHRhZ2UodGhpcy5uZXh0Q290dGFnZVgsIHRoaXMubmV4dENvdHRhZ2VYID4gdGhpcy5zbGVpZ2hYICsgMTIwICogdGhpcy5zKTtcbiAgICAgIHRoaXMubmV4dENvdHRhZ2VYICs9IE1hdGgucm91bmQoKDI3MCArIE1hdGgucmFuZG9tKCkgKiAxNDApICogdGhpcy5zKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduQ290dGFnZSh4OiBudW1iZXIsIGFsbG93VGFyZ2V0OiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgdmFyaWFudDogJ2EnIHwgJ2InID0gTWF0aC5yYW5kb20oKSA8IDAuNSA/ICdhJyA6ICdiJztcbiAgICBjb25zdCBiYXNlU2NhbGUgPSAwLjM0ICogdGhpcy5zO1xuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoeCwgdGhpcy5ncm91bmRZLCB2YXJpYW50ID09PSAnYScgPyAnY290dGFnZV9hJyA6ICdjb3R0YWdlX2InKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAuc2V0U2NhbGUoYmFzZVNjYWxlKVxuICAgICAgLnNldERlcHRoKDEwKTtcblxuICAgIGNvbnN0IGhhc1RhcmdldCA9IGFsbG93VGFyZ2V0ICYmIE1hdGgucmFuZG9tKCkgPCAwLjgyO1xuICAgIGxldCBnbG93OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2UgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgY2hldnJvbjogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlIHwgbnVsbCA9IG51bGw7XG5cbiAgICBpZiAoaGFzVGFyZ2V0KSB7XG4gICAgICBnbG93ID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHgsIHRoaXMuZ3JvdW5kWSwgJ3RleF9nbG93JylcbiAgICAgICAgLnNldERlcHRoKDExKVxuICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgLnNldFNjYWxlKDAuNzUgKiB0aGlzLnMpXG4gICAgICAgIC5zZXRBbHBoYSgwLjgpO1xuXG4gICAgICBjaGV2cm9uID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHgsIHRoaXMuZ3JvdW5kWSwgJ3RleF9jaGV2cm9uJylcbiAgICAgICAgLnNldERlcHRoKDEzKVxuICAgICAgICAuc2V0U2NhbGUoMC42MiAqIHRoaXMucyk7XG4gICAgfVxuXG4gICAgY29uc3QgZW50aXR5OiBDb3R0YWdlRW50aXR5ID0ge1xuICAgICAgc3ByaXRlLFxuICAgICAgdmFyaWFudCxcbiAgICAgIGhhc1RhcmdldCxcbiAgICAgIGRlbGl2ZXJlZDogZmFsc2UsXG4gICAgICBnbG93LFxuICAgICAgY2hldnJvbixcbiAgICAgIHNtb2tlVGltZXI6IE1hdGgucmFuZG9tKCkgKiAwLjUsXG4gICAgICBiYXNlU2NhbGUsXG4gICAgfTtcbiAgICB0aGlzLnN5bmNDb3R0YWdlQWNjZXNzb3JpZXMoZW50aXR5KTtcbiAgICB0aGlzLmNvdHRhZ2VzLnB1c2goZW50aXR5KTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0Q2hpbW5leU1vdXRoKGM6IENvdHRhZ2VFbnRpdHkpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IG9mZiA9IENISU1ORVlfT0ZGU0VUU1tjLnZhcmlhbnRdO1xuICAgIHJldHVybiB7XG4gICAgICB4OiBjLnNwcml0ZS54ICsgb2ZmLmR4ICogYy5iYXNlU2NhbGUsXG4gICAgICB5OiBjLnNwcml0ZS55ICsgb2ZmLmR5ICogYy5iYXNlU2NhbGUsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0NvdHRhZ2VBY2Nlc3NvcmllcyhjOiBDb3R0YWdlRW50aXR5KTogdm9pZCB7XG4gICAgY29uc3QgbW91dGggPSB0aGlzLmdldENoaW1uZXlNb3V0aChjKTtcbiAgICBpZiAoYy5nbG93KSB7XG4gICAgICBjb25zdCBwdWxzZSA9IDAuNzIgKyBNYXRoLnNpbih0aGlzLnNpbUNsb2NrICogNS4yICsgYy5zcHJpdGUueCAqIDAuMDIpICogMC4yO1xuICAgICAgYy5nbG93LnNldFBvc2l0aW9uKG1vdXRoLngsIG1vdXRoLnkgLSA0ICogdGhpcy5zKS5zZXRTY2FsZSgwLjggKiB0aGlzLnMgKiBwdWxzZSk7XG4gICAgfVxuICAgIGlmIChjLmNoZXZyb24pIHtcbiAgICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiA2ICsgYy5zcHJpdGUueCAqIDAuMDMpICogNiAqIHRoaXMucztcbiAgICAgIGMuY2hldnJvbi5zZXRQb3NpdGlvbihtb3V0aC54LCBtb3V0aC55IC0gMzggKiB0aGlzLnMgKyBib2IpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBkcm9wR2lmdCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmRyb3BDb29sZG93biA+IDApIHJldHVybjtcbiAgICB0aGlzLmRyb3BDb29sZG93biA9IDAuMTc7XG4gICAgZmVzdGl2ZUF1ZGlvLnBsYXlEcm9wKCk7XG5cbiAgICBjb25zdCBzcGF3blggPSB0aGlzLnNsZWlnaC54IC0gMTIgKiB0aGlzLnM7XG4gICAgY29uc3Qgc3Bhd25ZID0gdGhpcy5zbGVpZ2gueSArIDE0ICogdGhpcy5zO1xuICAgIGNvbnN0IGZvcndhcmRCYXNlID0gdGhpcy5zY3JvbGxTcGVlZCAqIDAuMzY7XG5cbiAgICBjb25zdCBzcHJlYWRzID0gdGhpcy5tdWx0aVJlbWFpbmluZyA+IDAgPyBbLTk1ICogdGhpcy5zLCAwLCA5NSAqIHRoaXMuc10gOiBbMF07XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzcHJlYWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBrZXkgPSAodGhpcy5naWZ0c0RlbGl2ZXJlZCArIGkgKyBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAyKSkgJSAyID09PSAwID8gJ2dpZnRfcmVkJyA6ICdnaWZ0X2dyZWVuJztcbiAgICAgIGNvbnN0IHNwciA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShzcGF3blgsIHNwYXduWSwga2V5KVxuICAgICAgICAuc2V0RGVwdGgoMTYpXG4gICAgICAgIC5zZXRTY2FsZSgwLjE0NSAqIHRoaXMucyk7XG5cbiAgICAgIHRoaXMuZ2lmdHMucHVzaCh7XG4gICAgICAgIHNwcml0ZTogc3ByLFxuICAgICAgICB2eDogZm9yd2FyZEJhc2UgKyBzcHJlYWRzW2ldLFxuICAgICAgICB2eTogNTAgKiB0aGlzLnMsXG4gICAgICAgIHJvdFNwZWVkOiAoTWF0aC5yYW5kb20oKSA8IDAuNSA/IC0xIDogMSkgKiAoMi4yICsgTWF0aC5yYW5kb20oKSAqIDIuMiksXG4gICAgICAgIGFjdGl2ZTogdHJ1ZSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIFN1YnRsZSBzbGVpZ2ggcG9wIG9uIGRyb3BcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdGhpcy5zbGVpZ2gsXG4gICAgICBzY2FsZVg6IDAuMjkgKiB0aGlzLnMgKiAxLjA3LFxuICAgICAgc2NhbGVZOiAwLjI5ICogdGhpcy5zICogMC45MyxcbiAgICAgIGR1cmF0aW9uOiA3NSxcbiAgICAgIHlveW86IHRydWUsXG4gICAgICBlYXNlOiAnU2luZS5lYXNlT3V0JyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhY3RpdmF0ZVR1cmJvKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMudHVyYm9SZW1haW5pbmcgPiAwIHx8IHRoaXMudHVyYm9DaGFyZ2UgPCAxMDApIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICBmZXN0aXZlQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB0aGlzLnR1cmJvQ2hhcmdlID0gMDtcbiAgICB0aGlzLnR1cmJvUmVtYWluaW5nID0gdGhpcy5UVVJCT19EVVJBVElPTjtcbiAgICB0aGlzLnR1cmJvR3JhY2VUaW1lciA9IDA7XG4gICAgdGhpcy5zbGVpZ2hXaW5kT2Zmc2V0WCA9IDA7XG4gICAgdGhpcy5hZnRlcmltYWdlVGltZXIgPSAwO1xuXG4gICAgZmVzdGl2ZUF1ZGlvLnBsYXlUdXJib0Jvb3N0KCk7XG4gICAgbmF2aWdhdG9yLnZpYnJhdGU/LigyNSk7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTMwLCAwLjAwNik7XG5cbiAgICAvLyBSaWNoIGdvbGRlbiBidXJzdCAmIHNob2Nrd2F2ZSBvbiBhY3RpdmF0aW9uXG4gICAgdGhpcy5zcGF3bkJ1cnN0KFxuICAgICAgdGhpcy5jdXJyZW50U2xlaWdoWCAtIDE4ICogdGhpcy5zLFxuICAgICAgdGhpcy5zbGVpZ2hZLFxuICAgICAgMjYsXG4gICAgICBbMHhmZmQ0NjYsIDB4ZmZhZTM0LCAweGZmZjhkNiwgMHhmZmZmZmZdLFxuICAgICAgMjM1LFxuICAgICk7XG4gICAgdGhpcy5zaG9ja3dhdmVzLnB1c2goe1xuICAgICAgeDogdGhpcy5jdXJyZW50U2xlaWdoWCxcbiAgICAgIHk6IHRoaXMuc2xlaWdoWSxcbiAgICAgIHJhZGl1czogMTYgKiB0aGlzLnMsXG4gICAgICBtYXhSYWRpdXM6IDEwOCAqIHRoaXMucyxcbiAgICAgIGxpZmU6IDAsXG4gICAgICBtYXhMaWZlOiAwLjM2LFxuICAgICAgY29sb3I6IDB4ZmZkNDY2LFxuICAgIH0pO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoXG4gICAgICB0aGlzLmN1cnJlbnRTbGVpZ2hYICsgMjAgKiB0aGlzLnMsXG4gICAgICB0aGlzLnNsZWlnaFkgLSA0NiAqIHRoaXMucyxcbiAgICAgICdSRUlOREVFUiBUVVJCTyEnLFxuICAgICAgJyNmZmUyN2EnLFxuICAgICAgMjQsXG4gICAgKTtcblxuICAgIC8vIFNlZWQgaW1tZWRpYXRlIGdvbGRlbiAmIG1vdGlvbi1ibHVyIHNwZWVkIGxpbmVzIGFjcm9zcyB0aGUgdmlld3BvcnRcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI0OyBpKyspIHtcbiAgICAgIGNvbnN0IHJvbGwgPSBNYXRoLnJhbmRvbSgpO1xuICAgICAgdGhpcy5zcGVlZExpbmVzLnB1c2goe1xuICAgICAgICB4OiBNYXRoLnJhbmRvbSgpICogdGhpcy52aWV3VyxcbiAgICAgICAgeTogTWF0aC5yYW5kb20oKSAqICh0aGlzLmdyb3VuZFkgLSAyMCAqIHRoaXMucyksXG4gICAgICAgIGxlbjogKDExMCArIE1hdGgucmFuZG9tKCkgKiAxOTApICogdGhpcy5zLFxuICAgICAgICBzcGVlZDogKDE0NTAgKyBNYXRoLnJhbmRvbSgpICogNzgwKSAqIHRoaXMucyxcbiAgICAgICAgYWxwaGE6IDAuMyArIE1hdGgucmFuZG9tKCkgKiAwLjQ4LFxuICAgICAgICBjb2xvcjogcm9sbCA8IDAuNTUgPyAweGZmZDQ2NiA6IHJvbGwgPCAwLjggPyAweGZmZjZjZiA6IDB4ZmZhYTMzLFxuICAgICAgICB0aGlja25lc3M6ICgxLjggKyBNYXRoLnJhbmRvbSgpICogMi42KSAqIHRoaXMucyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMucmVmcmVzaEh1ZCgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkhhemFyZCgpOiB2b2lkIHtcbiAgICB0aGlzLmhhemFyZFNwYXduQ291bnQgKz0gMTtcbiAgICBsZXQgdHlwZTogSGF6YXJkVHlwZTtcbiAgICAvLyBHdWFyYW50ZWUgZWFybHkgZXhwb3N1cmUgdG8gbmV3IHdlYXRoZXIgaGF6YXJkcyB3aGlsZSBrZWVwaW5nIHJ1bnMgdmFyaWVkXG4gICAgaWYgKHRoaXMuaGF6YXJkU3Bhd25Db3VudCA9PT0gMikge1xuICAgICAgdHlwZSA9ICdzcXVhbGwnO1xuICAgIH0gZWxzZSBpZiAodGhpcy5oYXphcmRTcGF3bkNvdW50ID09PSAzKSB7XG4gICAgICB0eXBlID0gJ3dpbmQnO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCByb2xsID0gTWF0aC5yYW5kb20oKTtcbiAgICAgIGlmIChyb2xsIDwgMC4yMikgdHlwZSA9ICdzcGlyZSc7XG4gICAgICBlbHNlIGlmIChyb2xsIDwgMC40NikgdHlwZSA9ICdiYWxsb29uJztcbiAgICAgIGVsc2UgaWYgKHJvbGwgPCAwLjczKSB0eXBlID0gJ3NxdWFsbCc7XG4gICAgICBlbHNlIHR5cGUgPSAnd2luZCc7XG4gICAgfVxuXG4gICAgY29uc3Qgc3Bhd25YID0gdGhpcy52aWV3VyArIDEyMCAqIHRoaXMucztcbiAgICBjb25zdCBza3lTcGFuID0gTWF0aC5tYXgoODAsIHRoaXMubWF4U2xlaWdoWSAtIHRoaXMubWluU2xlaWdoWSk7XG5cbiAgICBpZiAodHlwZSA9PT0gJ3NwaXJlJykge1xuICAgICAgY29uc3Qgc3ByID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHNwYXduWCwgdGhpcy5ncm91bmRZICsgOCAqIHRoaXMucywgJ2hhemFyZF9zcGlyZScpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgICAuc2V0U2NhbGUoMC40NiAqIHRoaXMucylcbiAgICAgICAgLnNldERlcHRoKDE1KTtcblxuICAgICAgdGhpcy5oYXphcmRzLnB1c2goe1xuICAgICAgICBzcHJpdGU6IHNwcixcbiAgICAgICAgdHlwZSxcbiAgICAgICAgeDogc3Bhd25YLFxuICAgICAgICB5OiBzcHIueSxcbiAgICAgICAgYmFzZVk6IHNwci55LFxuICAgICAgICBwaGFzZTogMCxcbiAgICAgICAgYm9iQW1wOiAwLFxuICAgICAgICBzcGVlZE11bHQ6IDEuMCxcbiAgICAgICAgaGl0UmFkaXVzWDogMzIgKiB0aGlzLnMsXG4gICAgICAgIGhpdFJhZGl1c1k6IDgyICogdGhpcy5zLFxuICAgICAgICBvZmZzZXRZOiAtOTYgKiB0aGlzLnMsXG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09ICdiYWxsb29uJykge1xuICAgICAgLy8gUGljayBhbiBhbHRpdHVkZSBhd2F5IGZyb20gbGFzdEhhemFyZFkgdG8ga2VlcCBmbGlnaHQgbGFuZXMgZmFpclxuICAgICAgbGV0IHkgPSB0aGlzLm1pblNsZWlnaFkgKyBza3lTcGFuICogKDAuMTQgKyBNYXRoLnJhbmRvbSgpICogMC42Mik7XG4gICAgICBpZiAoTWF0aC5hYnMoeSAtIHRoaXMubGFzdEhhemFyZFkpIDwgNzAgKiB0aGlzLnMpIHtcbiAgICAgICAgeSA9IHRoaXMubWluU2xlaWdoWSArIHNreVNwYW4gKiAoeSA+IHRoaXMubWluU2xlaWdoWSArIHNreVNwYW4gKiAwLjUgPyAwLjIgOiAwLjcyKTtcbiAgICAgIH1cbiAgICAgIHRoaXMubGFzdEhhemFyZFkgPSB5O1xuXG4gICAgICBjb25zdCBzcHIgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2Uoc3Bhd25YLCB5LCAnaGF6YXJkX2JhbGxvb24nKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgICAuc2V0U2NhbGUoMC4yOCAqIHRoaXMucylcbiAgICAgICAgLnNldERlcHRoKDE1KTtcblxuICAgICAgdGhpcy5oYXphcmRzLnB1c2goe1xuICAgICAgICBzcHJpdGU6IHNwcixcbiAgICAgICAgdHlwZSxcbiAgICAgICAgeDogc3Bhd25YLFxuICAgICAgICB5LFxuICAgICAgICBiYXNlWTogeSxcbiAgICAgICAgcGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgICAgYm9iQW1wOiAxNiAqIHRoaXMucyxcbiAgICAgICAgc3BlZWRNdWx0OiAxLjA2LFxuICAgICAgICBoaXRSYWRpdXNYOiAyNSAqIHRoaXMucyxcbiAgICAgICAgaGl0UmFkaXVzWTogMzYgKiB0aGlzLnMsXG4gICAgICAgIG9mZnNldFk6IDAsXG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09ICdzcXVhbGwnKSB7XG4gICAgICBsZXQgeSA9IHRoaXMubWluU2xlaWdoWSArIHNreVNwYW4gKiAoMC4xOCArIE1hdGgucmFuZG9tKCkgKiAwLjY0KTtcbiAgICAgIGlmIChNYXRoLmFicyh5IC0gdGhpcy5sYXN0SGF6YXJkWSkgPCA3MCAqIHRoaXMucykge1xuICAgICAgICB5ID0gdGhpcy5taW5TbGVpZ2hZICsgc2t5U3BhbiAqICh5ID4gdGhpcy5taW5TbGVpZ2hZICsgc2t5U3BhbiAqIDAuNSA/IDAuMjIgOiAwLjc0KTtcbiAgICAgIH1cbiAgICAgIHRoaXMubGFzdEhhemFyZFkgPSB5O1xuXG4gICAgICBjb25zdCB2ZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE0KTtcbiAgICAgIGNvbnN0IHNwciA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShzcGF3blgsIHksICdoYXphcmRfc3F1YWxsJylcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldFNjYWxlKDAuMzQgKiB0aGlzLnMpXG4gICAgICAgIC5zZXREZXB0aCgxNSk7XG5cbiAgICAgIHRoaXMuaGF6YXJkcy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBzcHIsXG4gICAgICAgIHZmeCxcbiAgICAgICAgdHlwZSxcbiAgICAgICAgeDogc3Bhd25YLFxuICAgICAgICB5LFxuICAgICAgICBiYXNlWTogeSxcbiAgICAgICAgcGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgICAgYm9iQW1wOiAyNCAqIHRoaXMucyxcbiAgICAgICAgc3BlZWRNdWx0OiAxLjEyLFxuICAgICAgICBoaXRSYWRpdXNYOiAyOCAqIHRoaXMucyxcbiAgICAgICAgaGl0UmFkaXVzWTogMjggKiB0aGlzLnMsXG4gICAgICAgIG9mZnNldFk6IDAsXG4gICAgICAgIHZvcnRleFJhZGl1czogMTE4ICogdGhpcy5zLFxuICAgICAgICBzcGluRGlyOiBNYXRoLnJhbmRvbSgpIDwgMC41ID8gMSA6IC0xLFxuICAgICAgICBidWZmZXROb3RpZmllZDogZmFsc2UsXG4gICAgICAgIGZyb3N0VGltZXI6IDAsXG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gRGlyZWN0aW9uYWwgaWN5IHdpbmQgZ3VzdCAoJ3VwJywgJ2Rvd24nLCBvciAnYmFjaycpXG4gICAgICBjb25zdCBkaXJzOiBXaW5kRGlyZWN0aW9uW10gPSBbJ3VwJywgJ2Rvd24nLCAnYmFjayddO1xuICAgICAgY29uc3Qgd2luZERpciA9IGRpcnNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogZGlycy5sZW5ndGgpXTtcbiAgICAgIGxldCB5OiBudW1iZXI7XG4gICAgICBpZiAod2luZERpciA9PT0gJ3VwJykge1xuICAgICAgICB5ID0gdGhpcy5taW5TbGVpZ2hZICsgc2t5U3BhbiAqICgwLjQ4ICsgTWF0aC5yYW5kb20oKSAqIDAuMzQpO1xuICAgICAgfSBlbHNlIGlmICh3aW5kRGlyID09PSAnZG93bicpIHtcbiAgICAgICAgeSA9IHRoaXMubWluU2xlaWdoWSArIHNreVNwYW4gKiAoMC4xOCArIE1hdGgucmFuZG9tKCkgKiAwLjM0KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHkgPSB0aGlzLm1pblNsZWlnaFkgKyBza3lTcGFuICogKDAuMjQgKyBNYXRoLnJhbmRvbSgpICogMC41Mik7XG4gICAgICB9XG4gICAgICB0aGlzLmxhc3RIYXphcmRZID0geTtcblxuICAgICAgY29uc3QgdmZ4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNCk7XG4gICAgICBjb25zdCBpc0JhY2sgPSB3aW5kRGlyID09PSAnYmFjayc7XG5cbiAgICAgIHRoaXMuaGF6YXJkcy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBudWxsLFxuICAgICAgICB2ZngsXG4gICAgICAgIHR5cGU6ICd3aW5kJyxcbiAgICAgICAgeDogc3Bhd25YICsgMzUgKiB0aGlzLnMsXG4gICAgICAgIHksXG4gICAgICAgIGJhc2VZOiB5LFxuICAgICAgICBwaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgICAgICBib2JBbXA6IDAsXG4gICAgICAgIHNwZWVkTXVsdDogaXNCYWNrID8gMS4yNCA6IDEuMDUsXG4gICAgICAgIGhpdFJhZGl1c1g6IChpc0JhY2sgPyA5MiA6IDU2KSAqIHRoaXMucyxcbiAgICAgICAgaGl0UmFkaXVzWTogKGlzQmFjayA/IDUyIDogOTApICogdGhpcy5zLFxuICAgICAgICBvZmZzZXRZOiAwLFxuICAgICAgICB3aW5kRGlyLFxuICAgICAgICBidWZmZXROb3RpZmllZDogZmFsc2UsXG4gICAgICAgIGZyb3N0VGltZXI6IDAsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduUG93ZXJVcCgpOiB2b2lkIHtcbiAgICBjb25zdCB0eXBlOiBQb3dlclVwVHlwZSA9IE1hdGgucmFuZG9tKCkgPCAwLjUgPyAnc2hpZWxkJyA6ICdtdWx0aSc7XG4gICAgY29uc3Qgc2t5U3BhbiA9IE1hdGgubWF4KDgwLCB0aGlzLm1heFNsZWlnaFkgLSB0aGlzLm1pblNsZWlnaFkpO1xuICAgIGNvbnN0IHkgPSB0aGlzLm1pblNsZWlnaFkgKyBza3lTcGFuICogKDAuMiArIE1hdGgucmFuZG9tKCkgKiAwLjU1KTtcbiAgICBjb25zdCB4ID0gdGhpcy52aWV3VyArIDgwICogdGhpcy5zO1xuXG4gICAgY29uc3QgZ2xvdyA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoeCwgeSwgJ3RleF9nbG93JylcbiAgICAgIC5zZXREZXB0aCgxNClcbiAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgLnNldFNjYWxlKDAuNzUgKiB0aGlzLnMpXG4gICAgICAuc2V0VGludCh0eXBlID09PSAnc2hpZWxkJyA/IDB4NmNlMGZmIDogMHhmZmQ0NjYpXG4gICAgICAuc2V0QWxwaGEoMC43NSk7XG5cbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKHgsIHksIHR5cGUgPT09ICdzaGllbGQnID8gJ3Bvd2VydXBfc2hpZWxkJyA6ICdwb3dlcnVwX211bHRpJylcbiAgICAgIC5zZXREZXB0aCgxNSlcbiAgICAgIC5zZXRTY2FsZSgwLjI0ICogdGhpcy5zKTtcblxuICAgIHRoaXMucG93ZXJ1cHMucHVzaCh7XG4gICAgICBzcHJpdGUsXG4gICAgICBnbG93LFxuICAgICAgdHlwZSxcbiAgICAgIGJhc2VZOiB5LFxuICAgICAgcGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25CdXJzdCh4OiBudW1iZXIsIHk6IG51bWJlciwgY291bnQ6IG51bWJlciwgY29sb3JzOiBudW1iZXJbXSwgc3BlZWQgPSAxNTApOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZyA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICAgIGNvbnN0IHNwZCA9ICgwLjM1ICsgTWF0aC5yYW5kb20oKSAqIDAuODUpICogc3BlZWQgKiB0aGlzLnM7XG4gICAgICBjb25zdCB0aW50ID0gY29sb3JzW2kgJSBjb2xvcnMubGVuZ3RoXTtcbiAgICAgIGNvbnN0IHNwciA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSh4LCB5LCAndGV4X3NwYXJrbGUnKVxuICAgICAgICAuc2V0RGVwdGgoMjApXG4gICAgICAgIC5zZXRUaW50KHRpbnQpXG4gICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgICAuc2V0U2NhbGUoKDAuMzUgKyBNYXRoLnJhbmRvbSgpICogMC40NSkgKiB0aGlzLnMpO1xuXG4gICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBzcHIsXG4gICAgICAgIHZ4OiBNYXRoLmNvcyhhbmcpICogc3BkLFxuICAgICAgICB2eTogTWF0aC5zaW4oYW5nKSAqIHNwZCAtIDM1ICogdGhpcy5zLFxuICAgICAgICBsaWZlOiAwLFxuICAgICAgICBtYXhMaWZlOiAwLjQ1ICsgTWF0aC5yYW5kb20oKSAqIDAuMzUsXG4gICAgICAgIHN0YXJ0U2NhbGU6IHNwci5zY2FsZVgsXG4gICAgICAgIGVuZFNjYWxlOiAwLjA0LFxuICAgICAgICBncmF2aXR5OiAyMjAgKiB0aGlzLnMsXG4gICAgICAgIHNwaW46IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDYsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduU21va2VQdWZmKHg6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc3ByID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh4LCB5LCAndGV4X3Ntb2tlJylcbiAgICAgIC5zZXREZXB0aCgxMSlcbiAgICAgIC5zZXRTY2FsZSgwLjQ1ICogdGhpcy5zKVxuICAgICAgLnNldEFscGhhKDAuNTUpO1xuXG4gICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICBzcHJpdGU6IHNwcixcbiAgICAgIHZ4OiAtdGhpcy5zY3JvbGxTcGVlZCAqIDAuMzIgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxOCxcbiAgICAgIHZ5OiAtKDI4ICsgTWF0aC5yYW5kb20oKSAqIDIyKSAqIHRoaXMucyxcbiAgICAgIGxpZmU6IDAsXG4gICAgICBtYXhMaWZlOiAxLjA1ICsgTWF0aC5yYW5kb20oKSAqIDAuNDUsXG4gICAgICBzdGFydFNjYWxlOiAwLjQyICogdGhpcy5zLFxuICAgICAgZW5kU2NhbGU6IDEuMjUgKiB0aGlzLnMsXG4gICAgICBncmF2aXR5OiAtOCAqIHRoaXMucyxcbiAgICAgIHNwaW46IDAsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KHg6IG51bWJlciwgeTogbnVtYmVyLCB0ZXh0OiBzdHJpbmcsIGNvbG9yID0gJyNmZmQ0NjYnLCBmb250U2l6ZSA9IDI0KTogdm9pZCB7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIHRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0xpbGl0YU9uZSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiBgJHtNYXRoLnJvdW5kKGZvbnRTaXplICogTWF0aC5tYXgoMC43NSwgdGhpcy5zKSl9cHhgLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzE2MjU0NCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDI1KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiB5IC0gNTQgKiB0aGlzLnMsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIHNjYWxlWDogMS4xNSxcbiAgICAgIHNjYWxlWTogMS4xNSxcbiAgICAgIGR1cmF0aW9uOiA4NTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0eHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMDUpO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICB9XG5cbiAgcHVibGljIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnNpbUNsb2NrICs9IGR0O1xuXG4gICAgY29uc3QgdHVyYm9BY3RpdmUgPSB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHRoaXMudHVyYm9SZW1haW5pbmcgPiAwO1xuICAgIGNvbnN0IHNwZWVkTXVsdCA9IHR1cmJvQWN0aXZlID8gMS45MiA6IDEuMDtcblxuICAgIC8vIEdlbnRsZSBzY3JvbGwgc3BlZWQgZXZlbiBvbiB0aXRsZS9nYW1lb3ZlciBmb3IgbGl2aW5nIHdvcmxkIGJhY2tkcm9wXG4gICAgY29uc3QgZWZmZWN0aXZlU3BlZWQgPVxuICAgICAgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJ1xuICAgICAgICA/IHRoaXMuc2Nyb2xsU3BlZWQgKiBzcGVlZE11bHQgKiB0aGlzLnNcbiAgICAgICAgOiA5NSAqIHRoaXMucztcblxuICAgIC8vIFNjcm9sbCBwYXJhbGxheCBiYWNrZ3JvdW5kc1xuICAgIHRoaXMuc2t5VGlsZS50aWxlUG9zaXRpb25YICs9IGVmZmVjdGl2ZVNwZWVkICogMC4wNiAqIGR0O1xuICAgIHRoaXMuaGlsbHNGYXJUaWxlLnRpbGVQb3NpdGlvblggKz0gZWZmZWN0aXZlU3BlZWQgKiAwLjIyICogZHQ7XG4gICAgdGhpcy5oaWxsc05lYXJUaWxlLnRpbGVQb3NpdGlvblggKz0gZWZmZWN0aXZlU3BlZWQgKiAwLjUyICogZHQ7XG5cbiAgICAvLyBUd2lua2xlIHN0YXJzXG4gICAgZm9yIChjb25zdCBzdCBvZiB0aGlzLnN0YXJzKSB7XG4gICAgICBzdC5zcHJpdGUuc2V0QWxwaGEoXG4gICAgICAgIHN0LmJhc2VBbHBoYSAqICgwLjU1ICsgMC40NSAqIE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiBzdC5zcGVlZCArIHN0LnBoYXNlKSksXG4gICAgICApO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBmYWxsaW5nIHNub3cgKHN0cmVha3MgZmFzdGVyIGR1cmluZyBUdXJibyBvciBIZWFkd2luZClcbiAgICBjb25zdCBzbm93RXh0cmFYID0gdGhpcy5hY3RpdmVXaW5kID09PSAnYmFjaycgPyAxNjAgKiB0aGlzLnMgOiAwO1xuICAgIGNvbnN0IHNub3dFeHRyYVkgPVxuICAgICAgdGhpcy5hY3RpdmVXaW5kID09PSAndXAnID8gLTEyMCAqIHRoaXMucyA6IHRoaXMuYWN0aXZlV2luZCA9PT0gJ2Rvd24nID8gMTIwICogdGhpcy5zIDogMDtcbiAgICBmb3IgKGNvbnN0IGZsIG9mIHRoaXMuc25vd2ZsYWtlcykge1xuICAgICAgZmwuc3ByaXRlLnkgKz0gKGZsLnNwZWVkWSArIHNub3dFeHRyYVkpICogZHQ7XG4gICAgICBmbC5zcHJpdGUueCAtPSAoZmwuc3BlZWRYICsgZWZmZWN0aXZlU3BlZWQgKiAwLjE4ICsgc25vd0V4dHJhWCkgKiBkdDtcbiAgICAgIGZsLnNwcml0ZS54ICs9IE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiAyICsgZmwucGhhc2UpICogZmwuc3dheUFtcCAqIGR0O1xuICAgICAgaWYgKGZsLnNwcml0ZS55ID4gdGhpcy52aWV3SCArIDEwKSB7XG4gICAgICAgIGZsLnNwcml0ZS55ID0gLTEwO1xuICAgICAgICBmbC5zcHJpdGUueCA9IE1hdGgucmFuZG9tKCkgKiAodGhpcy52aWV3VyArIDEyMCk7XG4gICAgICB9IGVsc2UgaWYgKGZsLnNwcml0ZS55IDwgLTE0KSB7XG4gICAgICAgIGZsLnNwcml0ZS55ID0gdGhpcy52aWV3SCArIDY7XG4gICAgICAgIGZsLnNwcml0ZS54ID0gTWF0aC5yYW5kb20oKSAqICh0aGlzLnZpZXdXICsgMTIwKTtcbiAgICAgIH1cbiAgICAgIGlmIChmbC5zcHJpdGUueCA8IC0xMikge1xuICAgICAgICBmbC5zcHJpdGUueCA9IHRoaXMudmlld1cgKyAxMjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgY290dGFnZXMgb24gYWxsIHNjcmVlbnMgc28gdmlsbGFnZSBzdGF5cyBhbGl2ZVxuICAgIHRoaXMudXBkYXRlQ290dGFnZXMoZHQsIGVmZmVjdGl2ZVNwZWVkKTtcblxuICAgIC8vIFVwZGF0ZSBwYXJ0aWNsZXMsIGFmdGVyaW1hZ2VzICYgc2hvY2t3YXZlc1xuICAgIHRoaXMudXBkYXRlUGFydGljbGVzKGR0KTtcbiAgICB0aGlzLnVwZGF0ZVR1cmJvQWZ0ZXJpbWFnZXMoZHQsIGVmZmVjdGl2ZVNwZWVkLCB0dXJib0FjdGl2ZSk7XG4gICAgdGhpcy51cGRhdGVTaG9ja3dhdmVzKGR0KTtcbiAgICB0aGlzLnVwZGF0ZVNwZWVkTGluZXMoZHQsIHR1cmJvQWN0aXZlKTtcblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnR1cmJvQXVyYS5jbGVhcigpO1xuICAgICAgLy8gR2VudGxlIGlkbGUgaG92ZXIgZm9yIHNsZWlnaCAmIGhlbHBlciBlbHZlcyBvbiB0aXRsZSBzY3JlZW5cbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgICBjb25zdCBob3ZlclkgPVxuICAgICAgICAgIFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLm1pblNsZWlnaFksIHRoaXMubWF4U2xlaWdoWSwgMC4zNCkgK1xuICAgICAgICAgIE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiAyLjQpICogMTQgKiB0aGlzLnM7XG4gICAgICAgIHRoaXMuc2xlaWdoWSA9IGhvdmVyWTtcbiAgICAgICAgdGhpcy5jdXJyZW50U2xlaWdoWCA9IHRoaXMuc2xlaWdoWDtcbiAgICAgICAgdGhpcy5zbGVpZ2guc2V0UG9zaXRpb24odGhpcy5jdXJyZW50U2xlaWdoWCwgdGhpcy5zbGVpZ2hZKTtcbiAgICAgICAgdGhpcy5zbGVpZ2guc2V0Um90YXRpb24oTWF0aC5jb3ModGhpcy5zaW1DbG9jayAqIDIuNCkgKiAwLjA1KTtcbiAgICAgICAgdGhpcy5zbGVpZ2hMYW50ZXJuR2xvd1xuICAgICAgICAgIC5zZXRQb3NpdGlvbih0aGlzLmN1cnJlbnRTbGVpZ2hYICsgNDQgKiB0aGlzLnMsIHRoaXMuc2xlaWdoWSAtIDEyICogdGhpcy5zKVxuICAgICAgICAgIC5zZXRTY2FsZSgwLjg1ICogdGhpcy5zKVxuICAgICAgICAgIC5zZXRBbHBoYSgwLjYyKVxuICAgICAgICAgIC5jbGVhclRpbnQoKTtcbiAgICAgICAgdGhpcy5lbWl0U2xlaWdoVHJhaWwoZHQpO1xuICAgICAgICB0aGlzLnVwZGF0ZUhlbHBlckVsdmVzKGR0LCBlZmZlY3RpdmVTcGVlZCwgZmFsc2UpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIC0tLSBBQ1RJVkUgR0FNRVBMQVkgLS0tXG4gICAgdGhpcy5lbGFwc2VkUnVuICs9IGR0O1xuICAgIHRoaXMuZGlzdGFuY2UgKz0gZWZmZWN0aXZlU3BlZWQgKiBkdDtcbiAgICAvLyBTbW9vdGggc3BlZWQgcHJvZ3Jlc3Npb24gb3ZlciB0aW1lICsgc2NvcmVcbiAgICBjb25zdCBkaWZmaWN1bHR5ID0gTWF0aC5taW4oMSwgdGhpcy5lbGFwc2VkUnVuIC8gMTE1ICsgdGhpcy5zY29yZSAvIDE4MDAwKTtcbiAgICB0aGlzLnNjcm9sbFNwZWVkID0gdGhpcy5iYXNlU2Nyb2xsU3BlZWQgKyBkaWZmaWN1bHR5ICogMTg1O1xuXG4gICAgaWYgKHRoaXMuZHJvcENvb2xkb3duID4gMCkgdGhpcy5kcm9wQ29vbGRvd24gLT0gZHQ7XG4gICAgaWYgKHRoaXMuaW52dWxuVGltZXIgPiAwKSB0aGlzLmludnVsblRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLnR1cmJvR3JhY2VUaW1lciA+IDApIHRoaXMudHVyYm9HcmFjZVRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLndpbmRBdWRpb0Nvb2xkb3duID4gMCkgdGhpcy53aW5kQXVkaW9Db29sZG93biAtPSBkdDtcbiAgICBpZiAodGhpcy5zaGllbGRSZW1haW5pbmcgPiAwKSB0aGlzLnNoaWVsZFJlbWFpbmluZyA9IE1hdGgubWF4KDAsIHRoaXMuc2hpZWxkUmVtYWluaW5nIC0gZHQpO1xuICAgIGlmICh0aGlzLm11bHRpUmVtYWluaW5nID4gMCkgdGhpcy5tdWx0aVJlbWFpbmluZyA9IE1hdGgubWF4KDAsIHRoaXMubXVsdGlSZW1haW5pbmcgLSBkdCk7XG5cbiAgICAvLyBSZWluZGVlciBUdXJibyBCb29zdCB0aW1lciAmIHBhc3NpdmUgcmVjaGFyZ2VcbiAgICBpZiAodGhpcy50dXJib1JlbWFpbmluZyA+IDApIHtcbiAgICAgIHRoaXMudHVyYm9SZW1haW5pbmcgLT0gZHQ7XG4gICAgICBpZiAodGhpcy50dXJib1JlbWFpbmluZyA8PSAwKSB7XG4gICAgICAgIHRoaXMudHVyYm9SZW1haW5pbmcgPSAwO1xuICAgICAgICB0aGlzLnR1cmJvR3JhY2VUaW1lciA9IDAuMzU7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudHVyYm9DaGFyZ2UgPSBNYXRoLm1pbigxMDAsIHRoaXMudHVyYm9DaGFyZ2UgKyB0aGlzLlRVUkJPX1JFQ0hBUkdFX1BFUl9TRUMgKiBkdCk7XG4gICAgfVxuXG4gICAgLy8gSG9yaXpvbnRhbCBzbGVpZ2ggb2Zmc2V0cyAoZm9yd2FyZCBzdXJnZSBkdXJpbmcgVHVyYm8sIGJhY2t3YXJkIHB1c2ggZHVyaW5nIEhlYWR3aW5kKVxuICAgIGNvbnN0IHRhcmdldERhc2hYID0gdGhpcy50dXJib1JlbWFpbmluZyA+IDAgPyA4NiAqIHRoaXMucyA6IDA7XG4gICAgdGhpcy5zbGVpZ2hEYXNoT2Zmc2V0WCA9IFBoYXNlci5NYXRoLkxpbmVhcihcbiAgICAgIHRoaXMuc2xlaWdoRGFzaE9mZnNldFgsXG4gICAgICB0YXJnZXREYXNoWCxcbiAgICAgIE1hdGgubWluKDEsIGR0ICogKHRoaXMudHVyYm9SZW1haW5pbmcgPiAwID8gOSA6IDUpKSxcbiAgICApO1xuICAgIGlmICh0aGlzLnR1cmJvUmVtYWluaW5nID4gMCkge1xuICAgICAgdGhpcy5zbGVpZ2hXaW5kT2Zmc2V0WCA9IFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLnNsZWlnaFdpbmRPZmZzZXRYLCAwLCBNYXRoLm1pbigxLCBkdCAqIDEyKSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmFjdGl2ZVdpbmQgIT09ICdiYWNrJykge1xuICAgICAgdGhpcy5zbGVpZ2hXaW5kT2Zmc2V0WCA9IFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLnNsZWlnaFdpbmRPZmZzZXRYLCAwLCBNYXRoLm1pbigxLCBkdCAqIDQuNSkpO1xuICAgIH1cbiAgICB0aGlzLmN1cnJlbnRTbGVpZ2hYID0gdGhpcy5zbGVpZ2hYICsgdGhpcy5zbGVpZ2hEYXNoT2Zmc2V0WCArIHRoaXMuc2xlaWdoV2luZE9mZnNldFg7XG5cbiAgICBpZiAodGhpcy5oaXRGbGFzaFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5oaXRGbGFzaFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuaGl0Rmxhc2hUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuc2xlaWdoLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNsZWlnaCBibGluayBkdXJpbmcgaW52dWxuZXJhYmlsaXR5IChzb2xpZCBnb2xkZW4gZ2xvdyBkdXJpbmcgVHVyYm8pXG4gICAgaWYgKHRoaXMudHVyYm9SZW1haW5pbmcgPiAwKSB7XG4gICAgICB0aGlzLnNsZWlnaC5zZXRBbHBoYSgxKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuaW52dWxuVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLnNsZWlnaC5zZXRBbHBoYShNYXRoLnNpbih0aGlzLnNpbUNsb2NrICogMjgpID4gMCA/IDEgOiAwLjM4KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zbGVpZ2guc2V0QWxwaGEoMSk7XG4gICAgfVxuXG4gICAgLy8gU3RlZXJpbmcgaW5wdXQgKGtleWJvYXJkICsgZ2FtZXBhZCArIHRvdWNoIGRyYWcpXG4gICAgdGhpcy51cGRhdGVQbGF5ZXJTdGVlcmluZyhkdCk7XG4gICAgdGhpcy5lbWl0U2xlaWdoVHJhaWwoZHQpO1xuICAgIHRoaXMuZHJhd1R1cmJvQXVyYSgpO1xuICAgIHRoaXMuZHJhd1NoaWVsZEJ1YmJsZSgpO1xuXG4gICAgLy8gVXBkYXRlIGZhbGxpbmcgZ2lmdHMgJiBjaGltbmV5IHNjb3JpbmdcbiAgICB0aGlzLnVwZGF0ZUdpZnRzKGR0LCBlZmZlY3RpdmVTcGVlZCk7XG5cbiAgICAvLyBTcGF3biAmIHVwZGF0ZSBoYXphcmRzIChzcGlyZXMsIGJhbGxvb25zLCBzd2lybGluZyBzcXVhbGxzLCBpY3kgd2luZHMpXG4gICAgdGhpcy5oYXphcmRTcGF3blRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLmhhemFyZFNwYXduVGltZXIgPD0gMCkge1xuICAgICAgdGhpcy5zcGF3bkhhemFyZCgpO1xuICAgICAgY29uc3QgbWluR2FwID0gUGhhc2VyLk1hdGguTGluZWFyKDEuOCwgMC45MiwgZGlmZmljdWx0eSk7XG4gICAgICBjb25zdCBtYXhHYXAgPSBQaGFzZXIuTWF0aC5MaW5lYXIoMi41NSwgMS40MiwgZGlmZmljdWx0eSk7XG4gICAgICB0aGlzLmhhemFyZFNwYXduVGltZXIgPSBtaW5HYXAgKyBNYXRoLnJhbmRvbSgpICogKG1heEdhcCAtIG1pbkdhcCk7XG4gICAgfVxuICAgIHRoaXMudXBkYXRlSGF6YXJkcyhkdCwgZWZmZWN0aXZlU3BlZWQpO1xuXG4gICAgLy8gU3Bhd24gJiB1cGRhdGUgcG93ZXItdXBzXG4gICAgdGhpcy5wb3dlcnVwU3Bhd25UaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy5wb3dlcnVwU3Bhd25UaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLnNwYXduUG93ZXJVcCgpO1xuICAgICAgdGhpcy5wb3dlcnVwU3Bhd25UaW1lciA9IDExICsgTWF0aC5yYW5kb20oKSAqIDUuNTtcbiAgICB9XG4gICAgdGhpcy51cGRhdGVQb3dlclVwcyhkdCwgZWZmZWN0aXZlU3BlZWQpO1xuXG4gICAgLy8gVXBkYXRlIGZseWluZyBoZWxwZXIgZWx2ZXMgKGZvcm1hdGlvbiArIGdpZnQgcmVzY3VlICsgZGlzdGFudCBwb3dlci11cCBmZXRjaClcbiAgICB0aGlzLnVwZGF0ZUhlbHBlckVsdmVzKGR0LCBlZmZlY3RpdmVTcGVlZCwgdHVyYm9BY3RpdmUpO1xuXG4gICAgdGhpcy5yZWZyZXNoSHVkKCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBsYXllclN0ZWVyaW5nKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBsZXQgbW92ZURpciA9IDA7XG5cbiAgICBpZiAodGhpcy5rZXlzKSB7XG4gICAgICBpZiAodGhpcy5rZXlzLnVwLmlzRG93biB8fCB0aGlzLmtleXMudy5pc0Rvd24pIG1vdmVEaXIgLT0gMTtcbiAgICAgIGlmICh0aGlzLmtleXMuZG93bi5pc0Rvd24gfHwgdGhpcy5rZXlzLnMuaXNEb3duKSBtb3ZlRGlyICs9IDE7XG4gICAgfVxuXG4gICAgLy8gSGFyZHdhcmUgZ2FtZXBhZCBzdXBwb3J0XG4gICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcyA/IG5hdmlnYXRvci5nZXRHYW1lcGFkcygpIDogW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBwYWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBncCA9IHBhZHNbaV07XG4gICAgICBpZiAoIWdwKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGF4aXNZID0gZ3AuYXhlc1sxXSA/PyAwO1xuICAgICAgaWYgKE1hdGguYWJzKGF4aXNZKSA+IDAuMTgpIHtcbiAgICAgICAgbW92ZURpciA9IFBoYXNlci5NYXRoLkNsYW1wKGF4aXNZLCAtMSwgMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBpZiAoZ3AuYnV0dG9uc1sxMl0/LnByZXNzZWQpIG1vdmVEaXIgPSAtMTtcbiAgICAgICAgaWYgKGdwLmJ1dHRvbnNbMTNdPy5wcmVzc2VkKSBtb3ZlRGlyID0gMTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGRyb3BQcmVzc2VkID0gQm9vbGVhbihcbiAgICAgICAgZ3AuYnV0dG9uc1swXT8ucHJlc3NlZCB8fCBncC5idXR0b25zWzJdPy5wcmVzc2VkIHx8IGdwLmJ1dHRvbnNbNV0/LnByZXNzZWQsXG4gICAgICApO1xuICAgICAgaWYgKGRyb3BQcmVzc2VkICYmICF0aGlzLnByZXZHYW1lcGFkRHJvcCkge1xuICAgICAgICB0aGlzLmRyb3BHaWZ0KCk7XG4gICAgICB9XG4gICAgICB0aGlzLnByZXZHYW1lcGFkRHJvcCA9IGRyb3BQcmVzc2VkO1xuXG4gICAgICBjb25zdCB0dXJib1ByZXNzZWQgPSBCb29sZWFuKFxuICAgICAgICBncC5idXR0b25zWzFdPy5wcmVzc2VkIHx8XG4gICAgICAgICAgZ3AuYnV0dG9uc1szXT8ucHJlc3NlZCB8fFxuICAgICAgICAgIGdwLmJ1dHRvbnNbNF0/LnByZXNzZWQgfHxcbiAgICAgICAgICBncC5idXR0b25zWzZdPy5wcmVzc2VkIHx8XG4gICAgICAgICAgZ3AuYnV0dG9uc1s3XT8ucHJlc3NlZCxcbiAgICAgICk7XG4gICAgICBpZiAodHVyYm9QcmVzc2VkICYmICF0aGlzLnByZXZHYW1lcGFkVHVyYm8pIHtcbiAgICAgICAgdGhpcy5hY3RpdmF0ZVR1cmJvKCk7XG4gICAgICB9XG4gICAgICB0aGlzLnByZXZHYW1lcGFkVHVyYm8gPSB0dXJib1ByZXNzZWQ7XG4gICAgICBicmVhaztcbiAgICB9XG5cbiAgICBjb25zdCBtYXhTcGVlZCA9ICh0aGlzLnR1cmJvUmVtYWluaW5nID4gMCA/IDUwMCA6IDQzMCkgKiB0aGlzLnM7XG4gICAgaWYgKHRoaXMucG9pbnRlclRhcmdldFkgIT09IG51bGwpIHtcbiAgICAgIGNvbnN0IGRpZmYgPSB0aGlzLnBvaW50ZXJUYXJnZXRZIC0gdGhpcy5zbGVpZ2hZO1xuICAgICAgY29uc3QgZGVzaXJlZFZ5ID0gUGhhc2VyLk1hdGguQ2xhbXAoZGlmZiAqIDEwLCAtbWF4U3BlZWQgKiAxLjI1LCBtYXhTcGVlZCAqIDEuMjUpO1xuICAgICAgdGhpcy5zbGVpZ2hWeSA9IFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLnNsZWlnaFZ5LCBkZXNpcmVkVnksIE1hdGgubWluKDEsIGR0ICogMTYpKTtcbiAgICB9IGVsc2UgaWYgKG1vdmVEaXIgIT09IDApIHtcbiAgICAgIGNvbnN0IHRhcmdldFZ5ID0gbW92ZURpciAqIG1heFNwZWVkO1xuICAgICAgdGhpcy5zbGVpZ2hWeSA9IFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLnNsZWlnaFZ5LCB0YXJnZXRWeSwgTWF0aC5taW4oMSwgZHQgKiAxMikpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNsZWlnaFZ5ICo9IE1hdGgucG93KDAuMDAxMiwgZHQpO1xuICAgICAgaWYgKE1hdGguYWJzKHRoaXMuc2xlaWdoVnkpIDwgMikgdGhpcy5zbGVpZ2hWeSA9IDA7XG4gICAgfVxuXG4gICAgdGhpcy5zbGVpZ2hZICs9IHRoaXMuc2xlaWdoVnkgKiBkdDtcbiAgICBpZiAodGhpcy5zbGVpZ2hZIDwgdGhpcy5taW5TbGVpZ2hZKSB7XG4gICAgICB0aGlzLnNsZWlnaFkgPSB0aGlzLm1pblNsZWlnaFk7XG4gICAgICBpZiAodGhpcy5zbGVpZ2hWeSA8IDApIHRoaXMuc2xlaWdoVnkgPSAwO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zbGVpZ2hZID4gdGhpcy5tYXhTbGVpZ2hZKSB7XG4gICAgICB0aGlzLnNsZWlnaFkgPSB0aGlzLm1heFNsZWlnaFk7XG4gICAgICBpZiAodGhpcy5zbGVpZ2hWeSA+IDApIHRoaXMuc2xlaWdoVnkgPSAwO1xuICAgIH1cblxuICAgIHRoaXMuc2xlaWdoLnNldFBvc2l0aW9uKHRoaXMuY3VycmVudFNsZWlnaFgsIHRoaXMuc2xlaWdoWSk7XG4gICAgY29uc3QgdGFyZ2V0Um90ID0gUGhhc2VyLk1hdGguQ2xhbXAoKHRoaXMuc2xlaWdoVnkgLyBNYXRoLm1heCgxLCBtYXhTcGVlZCkpICogMC4yNCwgLTAuMjUsIDAuMjUpO1xuICAgIHRoaXMuc2xlaWdoLnNldFJvdGF0aW9uKFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLnNsZWlnaC5yb3RhdGlvbiwgdGFyZ2V0Um90LCBNYXRoLm1pbigxLCBkdCAqIDE0KSkpO1xuXG4gICAgY29uc3QgbGFudGVybkdsb3dTY2FsZSA9IHRoaXMudHVyYm9SZW1haW5pbmcgPiAwID8gMS41NiAqIHRoaXMucyA6IDAuODUgKiB0aGlzLnM7XG4gICAgY29uc3QgbGFudGVybkdsb3dBbHBoYSA9IHRoaXMudHVyYm9SZW1haW5pbmcgPiAwID8gMC45NiA6IDAuNjI7XG4gICAgdGhpcy5zbGVpZ2hMYW50ZXJuR2xvd1xuICAgICAgLnNldFBvc2l0aW9uKFxuICAgICAgICB0aGlzLmN1cnJlbnRTbGVpZ2hYICsgNDQgKiB0aGlzLnMsXG4gICAgICAgIHRoaXMuc2xlaWdoWSAtIDEwICogdGhpcy5zICsgdGhpcy5zbGVpZ2gucm90YXRpb24gKiA0NSAqIHRoaXMucyxcbiAgICAgIClcbiAgICAgIC5zZXRTY2FsZShsYW50ZXJuR2xvd1NjYWxlKVxuICAgICAgLnNldEFscGhhKGxhbnRlcm5HbG93QWxwaGEpO1xuICAgIGlmICh0aGlzLnR1cmJvUmVtYWluaW5nID4gMCkge1xuICAgICAgdGhpcy5zbGVpZ2hMYW50ZXJuR2xvdy5zZXRUaW50KDB4ZmZiZTNiKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zbGVpZ2hMYW50ZXJuR2xvdy5jbGVhclRpbnQoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGVtaXRTbGVpZ2hUcmFpbChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy50cmFpbFRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLnRyYWlsVGltZXIgPiAwKSByZXR1cm47XG5cbiAgICBjb25zdCBpc1R1cmJvID0gdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLnR1cmJvUmVtYWluaW5nID4gMDtcbiAgICB0aGlzLnRyYWlsVGltZXIgPSBpc1R1cmJvID8gMC4wMTIgOiAwLjAzMjtcblxuICAgIGlmICh0aGlzLnBhcnRpY2xlcy5sZW5ndGggPiAyNjApIHJldHVybjtcblxuICAgIGlmIChpc1R1cmJvKSB7XG4gICAgICBjb25zdCBnb2xkUGFsZXR0ZSA9IFsweGZmZDQ2NiwgMHhmZmFhMmIsIDB4ZmZmOGQ2LCAweGZmZmZmZiwgMHhmZmJlM2JdO1xuXG4gICAgICAvLyAxLiBTcGFya2xpbmcgZ29sZGVuL2FtYmVyL3doaXRlIHN0YXIgcGFydGljbGVzXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI7IGkrKykge1xuICAgICAgICBjb25zdCB0aW50ID0gZ29sZFBhbGV0dGVbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogZ29sZFBhbGV0dGUubGVuZ3RoKV07XG4gICAgICAgIGNvbnN0IHNwciA9IHRoaXMuYWRkXG4gICAgICAgICAgLmltYWdlKFxuICAgICAgICAgICAgdGhpcy5jdXJyZW50U2xlaWdoWCAtICgzNiArIE1hdGgucmFuZG9tKCkgKiAyMikgKiB0aGlzLnMsXG4gICAgICAgICAgICB0aGlzLnNsZWlnaFkgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA0MCAqIHRoaXMucyxcbiAgICAgICAgICAgICd0ZXhfc3BhcmtsZScsXG4gICAgICAgICAgKVxuICAgICAgICAgIC5zZXREZXB0aCgxNylcbiAgICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgICAuc2V0VGludCh0aW50KVxuICAgICAgICAgIC5zZXRTY2FsZSgoMC40ICsgTWF0aC5yYW5kb20oKSAqIDAuNDQpICogdGhpcy5zKTtcblxuICAgICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgICBzcHJpdGU6IHNwcixcbiAgICAgICAgICB2eDogLXRoaXMuc2Nyb2xsU3BlZWQgKiAoMS41NSArIE1hdGgucmFuZG9tKCkgKiAwLjU1KSAqIHRoaXMucyxcbiAgICAgICAgICB2eTogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNjQgKiB0aGlzLnMsXG4gICAgICAgICAgbGlmZTogMCxcbiAgICAgICAgICBtYXhMaWZlOiAwLjM2ICsgTWF0aC5yYW5kb20oKSAqIDAuMjQsXG4gICAgICAgICAgc3RhcnRTY2FsZTogc3ByLnNjYWxlWCxcbiAgICAgICAgICBlbmRTY2FsZTogMC4wMyxcbiAgICAgICAgICBncmF2aXR5OiAwLFxuICAgICAgICAgIHNwaW46IChNYXRoLnJhbmRvbSgpIDwgMC41ID8gLTEgOiAxKSAqICg2ICsgTWF0aC5yYW5kb20oKSAqIDYpLFxuICAgICAgICB9KTtcbiAgICAgIH1cblxuICAgICAgLy8gMi4gR2xvd2luZyBnb2xkZW4gc3RhcmR1c3Qgb3Jic1xuICAgICAgY29uc3QgZHVzdFNwciA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShcbiAgICAgICAgICB0aGlzLmN1cnJlbnRTbGVpZ2hYIC0gKDMwICsgTWF0aC5yYW5kb20oKSAqIDI0KSAqIHRoaXMucyxcbiAgICAgICAgICB0aGlzLnNsZWlnaFkgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAzMiAqIHRoaXMucyxcbiAgICAgICAgICAndGV4X3N0YXJkdXN0JyxcbiAgICAgICAgKVxuICAgICAgICAuc2V0RGVwdGgoMTcpXG4gICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgICAuc2V0VGludChNYXRoLnJhbmRvbSgpIDwgMC42NSA/IDB4ZmZkNDY2IDogMHhmZjlmMmUpXG4gICAgICAgIC5zZXRTY2FsZSgoMC41NSArIE1hdGgucmFuZG9tKCkgKiAwLjQ1KSAqIHRoaXMucyk7XG5cbiAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICBzcHJpdGU6IGR1c3RTcHIsXG4gICAgICAgIHZ4OiAtdGhpcy5zY3JvbGxTcGVlZCAqICgxLjI1ICsgTWF0aC5yYW5kb20oKSAqIDAuNCkgKiB0aGlzLnMsXG4gICAgICAgIHZ5OiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiA0MiAqIHRoaXMucyxcbiAgICAgICAgbGlmZTogMCxcbiAgICAgICAgbWF4TGlmZTogMC40MiArIE1hdGgucmFuZG9tKCkgKiAwLjIsXG4gICAgICAgIHN0YXJ0U2NhbGU6IGR1c3RTcHIuc2NhbGVYLFxuICAgICAgICBlbmRTY2FsZTogMC4wNSxcbiAgICAgICAgZ3Jhdml0eTogMCxcbiAgICAgICAgc3BpbjogMCxcbiAgICAgICAgYmFzZUFscGhhOiAwLjksXG4gICAgICB9KTtcblxuICAgICAgLy8gMy4gRWxvbmdhdGVkIGhpZ2gtc3BlZWQgZ29sZGVuIHN0cmVhayBwYXJ0aWNsZXNcbiAgICAgIGNvbnN0IHN0cmVha1NwciA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShcbiAgICAgICAgICB0aGlzLmN1cnJlbnRTbGVpZ2hYIC0gKDQyICsgTWF0aC5yYW5kb20oKSAqIDIwKSAqIHRoaXMucyxcbiAgICAgICAgICB0aGlzLnNsZWlnaFkgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAzNiAqIHRoaXMucyxcbiAgICAgICAgICAndGV4X3N0cmVhaycsXG4gICAgICAgIClcbiAgICAgICAgLnNldERlcHRoKDE3KVxuICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgLnNldFRpbnQoTWF0aC5yYW5kb20oKSA8IDAuNSA/IDB4ZmZlNDg0IDogMHhmZmIzMzgpXG4gICAgICAgIC5zZXRTY2FsZSgoMC43NSArIE1hdGgucmFuZG9tKCkgKiAwLjcpICogdGhpcy5zLCAoMC40NSArIE1hdGgucmFuZG9tKCkgKiAwLjQpICogdGhpcy5zKTtcblxuICAgICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIHNwcml0ZTogc3RyZWFrU3ByLFxuICAgICAgICB2eDogLXRoaXMuc2Nyb2xsU3BlZWQgKiAoMi4xNSArIE1hdGgucmFuZG9tKCkgKiAwLjYpICogdGhpcy5zLFxuICAgICAgICB2eTogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTggKiB0aGlzLnMsXG4gICAgICAgIGxpZmU6IDAsXG4gICAgICAgIG1heExpZmU6IDAuMjIgKyBNYXRoLnJhbmRvbSgpICogMC4xNCxcbiAgICAgICAgc3RhcnRTY2FsZTogc3RyZWFrU3ByLnNjYWxlWCxcbiAgICAgICAgZW5kU2NhbGU6IDAuMjUgKiB0aGlzLnMsXG4gICAgICAgIGdyYXZpdHk6IDAsXG4gICAgICAgIHNwaW46IDAsXG4gICAgICAgIGJhc2VBbHBoYTogMC44OCxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIE5vcm1hbCBmZXN0aXZlIHNwYXJrbGUgdHJhaWxcbiAgICBjb25zdCB0aW50ID1cbiAgICAgIHRoaXMuc2hpZWxkUmVtYWluaW5nID4gMCA/IDB4NzBlNWZmIDogTWF0aC5yYW5kb20oKSA8IDAuNjUgPyAweGZmZDk2NiA6IDB4ZmZmZmZmO1xuXG4gICAgY29uc3Qgc3ByID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShcbiAgICAgICAgdGhpcy5jdXJyZW50U2xlaWdoWCAtIDQ2ICogdGhpcy5zICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTQgKiB0aGlzLnMsXG4gICAgICAgIHRoaXMuc2xlaWdoWSArIDEyICogdGhpcy5zICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTQgKiB0aGlzLnMsXG4gICAgICAgICd0ZXhfc3BhcmtsZScsXG4gICAgICApXG4gICAgICAuc2V0RGVwdGgoMTcpXG4gICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgIC5zZXRUaW50KHRpbnQpXG4gICAgICAuc2V0U2NhbGUoKDAuMjYgKyBNYXRoLnJhbmRvbSgpICogMC4yNCkgKiB0aGlzLnMpO1xuXG4gICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICBzcHJpdGU6IHNwcixcbiAgICAgIHZ4OiAtdGhpcy5zY3JvbGxTcGVlZCAqIDAuNTUgKiB0aGlzLnMsXG4gICAgICB2eTogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMjYgKiB0aGlzLnMsXG4gICAgICBsaWZlOiAwLFxuICAgICAgbWF4TGlmZTogMC40MiArIE1hdGgucmFuZG9tKCkgKiAwLjIsXG4gICAgICBzdGFydFNjYWxlOiBzcHIuc2NhbGVYLFxuICAgICAgZW5kU2NhbGU6IDAuMDIsXG4gICAgICBncmF2aXR5OiAxMCAqIHRoaXMucyxcbiAgICAgIHNwaW46IDMsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVR1cmJvQWZ0ZXJpbWFnZXMoZHQ6IG51bWJlciwgZWZmZWN0aXZlU3BlZWQ6IG51bWJlciwgdHVyYm9BY3RpdmU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAodHVyYm9BY3RpdmUpIHtcbiAgICAgIHRoaXMuYWZ0ZXJpbWFnZVRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuYWZ0ZXJpbWFnZVRpbWVyIDw9IDAgJiYgdGhpcy50dXJib0FmdGVyaW1hZ2VzLmxlbmd0aCA8IDEwKSB7XG4gICAgICAgIHRoaXMuYWZ0ZXJpbWFnZVRpbWVyID0gMC4wMzI7XG4gICAgICAgIGNvbnN0IGdob3N0ID0gdGhpcy5hZGRcbiAgICAgICAgICAuaW1hZ2UodGhpcy5jdXJyZW50U2xlaWdoWCAtIDYgKiB0aGlzLnMsIHRoaXMuc2xlaWdoWSwgJ3NsZWlnaCcpXG4gICAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgICAuc2V0RGVwdGgoMTcpXG4gICAgICAgICAgLnNldFJvdGF0aW9uKHRoaXMuc2xlaWdoLnJvdGF0aW9uKVxuICAgICAgICAgIC5zZXRTY2FsZSh0aGlzLnNsZWlnaC5zY2FsZVggKiAxLjA3LCB0aGlzLnNsZWlnaC5zY2FsZVkgKiAwLjk2KVxuICAgICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgICAgIC5zZXRUaW50KHRoaXMudHVyYm9BZnRlcmltYWdlcy5sZW5ndGggJSAyID09PSAwID8gMHhmZmQ0NjYgOiAweGZmYTcyNilcbiAgICAgICAgICAuc2V0QWxwaGEoMC40Nik7XG5cbiAgICAgICAgdGhpcy50dXJib0FmdGVyaW1hZ2VzLnB1c2goe1xuICAgICAgICAgIHNwcml0ZTogZ2hvc3QsXG4gICAgICAgICAgbGlmZTogMCxcbiAgICAgICAgICBtYXhMaWZlOiAwLjI1LFxuICAgICAgICAgIHN0YXJ0QWxwaGE6IDAuNDYsXG4gICAgICAgICAgdng6IC1lZmZlY3RpdmVTcGVlZCAqIDAuNDgsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAobGV0IGkgPSB0aGlzLnR1cmJvQWZ0ZXJpbWFnZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGFpID0gdGhpcy50dXJib0FmdGVyaW1hZ2VzW2ldO1xuICAgICAgYWkubGlmZSArPSBkdDtcbiAgICAgIGlmIChhaS5saWZlID49IGFpLm1heExpZmUpIHtcbiAgICAgICAgYWkuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy50dXJib0FmdGVyaW1hZ2VzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBjb25zdCB0ID0gYWkubGlmZSAvIGFpLm1heExpZmU7XG4gICAgICBhaS5zcHJpdGUueCArPSBhaS52eCAqIGR0O1xuICAgICAgYWkuc3ByaXRlLnNldEFscGhhKGFpLnN0YXJ0QWxwaGEgKiAoMSAtIHQpICogKDEgLSB0KSk7XG4gICAgICBhaS5zcHJpdGUuc2NhbGVYICs9IGR0ICogMC4xNCAqIHRoaXMucztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdUdXJib0F1cmEoKTogdm9pZCB7XG4gICAgdGhpcy50dXJib0F1cmEuY2xlYXIoKTtcbiAgICBpZiAodGhpcy50dXJib1JlbWFpbmluZyA8PSAwKSByZXR1cm47XG5cbiAgICBjb25zdCBwdWxzZSA9IDEgKyBNYXRoLnNpbih0aGlzLnNpbUNsb2NrICogMjQpICogMC4wODtcbiAgICBjb25zdCBjeCA9IHRoaXMuY3VycmVudFNsZWlnaFg7XG4gICAgY29uc3QgY3kgPSB0aGlzLnNsZWlnaFk7XG5cbiAgICAvLyBUYXBlcmluZyBnb2xkZW4gbW90aW9uLWJsdXIgc2xpcHN0cmVhbSByaWJib25zIHRyYWlsaW5nIGJlaGluZCBzbGVpZ2hcbiAgICBjb25zdCB0YWlsTGVuID0gMTk1ICogdGhpcy5zICogcHVsc2U7XG4gICAgdGhpcy50dXJib0F1cmEuZmlsbFN0eWxlKDB4ZmZhYTJiLCAwLjIpO1xuICAgIHRoaXMudHVyYm9BdXJhLmJlZ2luUGF0aCgpO1xuICAgIHRoaXMudHVyYm9BdXJhLm1vdmVUbyhjeCAtIDEwICogdGhpcy5zLCBjeSAtIDI4ICogdGhpcy5zKTtcbiAgICB0aGlzLnR1cmJvQXVyYS5saW5lVG8oY3ggLSB0YWlsTGVuLCBjeSAtIDYgKiB0aGlzLnMpO1xuICAgIHRoaXMudHVyYm9BdXJhLmxpbmVUbyhjeCAtIHRhaWxMZW4sIGN5ICsgNiAqIHRoaXMucyk7XG4gICAgdGhpcy50dXJib0F1cmEubGluZVRvKGN4IC0gMTAgKiB0aGlzLnMsIGN5ICsgMjggKiB0aGlzLnMpO1xuICAgIHRoaXMudHVyYm9BdXJhLmNsb3NlUGF0aCgpO1xuICAgIHRoaXMudHVyYm9BdXJhLmZpbGxQYXRoKCk7XG5cbiAgICB0aGlzLnR1cmJvQXVyYS5maWxsU3R5bGUoMHhmZmYwYTgsIDAuMjIpO1xuICAgIHRoaXMudHVyYm9BdXJhLmJlZ2luUGF0aCgpO1xuICAgIHRoaXMudHVyYm9BdXJhLm1vdmVUbyhjeCAtIDQgKiB0aGlzLnMsIGN5IC0gMTUgKiB0aGlzLnMpO1xuICAgIHRoaXMudHVyYm9BdXJhLmxpbmVUbyhjeCAtIHRhaWxMZW4gKiAwLjc4LCBjeSAtIDIgKiB0aGlzLnMpO1xuICAgIHRoaXMudHVyYm9BdXJhLmxpbmVUbyhjeCAtIHRhaWxMZW4gKiAwLjc4LCBjeSArIDIgKiB0aGlzLnMpO1xuICAgIHRoaXMudHVyYm9BdXJhLmxpbmVUbyhjeCAtIDQgKiB0aGlzLnMsIGN5ICsgMTUgKiB0aGlzLnMpO1xuICAgIHRoaXMudHVyYm9BdXJhLmNsb3NlUGF0aCgpO1xuICAgIHRoaXMudHVyYm9BdXJhLmZpbGxQYXRoKCk7XG5cbiAgICAvLyBCbGF6aW5nIGdvbGRlbiBzbGlwc3RyZWFtIGF1cmEgYXJvdW5kIHJlaW5kZWVyICYgc2xlaWdoXG4gICAgdGhpcy50dXJib0F1cmEuZmlsbFN0eWxlKDB4ZmZhYTJiLCAwLjI0KTtcbiAgICB0aGlzLnR1cmJvQXVyYS5maWxsRWxsaXBzZShjeCArIDggKiB0aGlzLnMsIGN5LCAxODYgKiB0aGlzLnMgKiBwdWxzZSwgODAgKiB0aGlzLnMgKiBwdWxzZSk7XG4gICAgdGhpcy50dXJib0F1cmEuZmlsbFN0eWxlKDB4ZmZlODg1LCAwLjMpO1xuICAgIHRoaXMudHVyYm9BdXJhLmZpbGxFbGxpcHNlKGN4ICsgMTggKiB0aGlzLnMsIGN5LCAxMzggKiB0aGlzLnMgKiBwdWxzZSwgNTQgKiB0aGlzLnMgKiBwdWxzZSk7XG5cbiAgICAvLyBBZXJvZHluYW1pYyBub3NlIHNob2NrLWNvbmUgc3RyZWFrc1xuICAgIHRoaXMudHVyYm9BdXJhLmxpbmVTdHlsZSgzLjQgKiB0aGlzLnMsIDB4ZmZmNWMwLCAwLjg4KTtcbiAgICB0aGlzLnR1cmJvQXVyYS5iZWdpblBhdGgoKTtcbiAgICB0aGlzLnR1cmJvQXVyYS5tb3ZlVG8oY3ggLSA2MCAqIHRoaXMucywgY3kgLSAzMSAqIHRoaXMucyAqIHB1bHNlKTtcbiAgICB0aGlzLnR1cmJvQXVyYS5saW5lVG8oY3ggKyA3OCAqIHRoaXMucyAqIHB1bHNlLCBjeSk7XG4gICAgdGhpcy50dXJib0F1cmEubGluZVRvKGN4IC0gNjAgKiB0aGlzLnMsIGN5ICsgMzEgKiB0aGlzLnMgKiBwdWxzZSk7XG4gICAgdGhpcy50dXJib0F1cmEuc3Ryb2tlUGF0aCgpO1xuXG4gICAgdGhpcy50dXJib0F1cmEubGluZVN0eWxlKDIuMiAqIHRoaXMucywgMHhmZmQ0NjYsIDAuNzIpO1xuICAgIHRoaXMudHVyYm9BdXJhLmJlZ2luUGF0aCgpO1xuICAgIHRoaXMudHVyYm9BdXJhLm1vdmVUbyhjeCAtIDQ0ICogdGhpcy5zLCBjeSAtIDIyICogdGhpcy5zICogcHVsc2UpO1xuICAgIHRoaXMudHVyYm9BdXJhLmxpbmVUbyhjeCArIDkwICogdGhpcy5zICogcHVsc2UsIGN5KTtcbiAgICB0aGlzLnR1cmJvQXVyYS5saW5lVG8oY3ggLSA0NCAqIHRoaXMucywgY3kgKyAyMiAqIHRoaXMucyAqIHB1bHNlKTtcbiAgICB0aGlzLnR1cmJvQXVyYS5zdHJva2VQYXRoKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdTaGllbGRCdWJibGUoKTogdm9pZCB7XG4gICAgdGhpcy5zaGllbGRCdWJibGUuY2xlYXIoKTtcbiAgICBpZiAodGhpcy5zaGllbGRSZW1haW5pbmcgPD0gMCkgcmV0dXJuO1xuICAgIGNvbnN0IHB1bHNlID0gMSArIE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiA4KSAqIDAuMDU7XG4gICAgY29uc3QgcnggPSA3NCAqIHRoaXMucyAqIHB1bHNlO1xuICAgIGNvbnN0IHJ5ID0gNDggKiB0aGlzLnMgKiBwdWxzZTtcbiAgICB0aGlzLnNoaWVsZEJ1YmJsZS5saW5lU3R5bGUoMyAqIHRoaXMucywgMHg4MGU4ZmYsIDAuODUpO1xuICAgIHRoaXMuc2hpZWxkQnViYmxlLmZpbGxTdHlsZSgweDQ1YzRmZiwgMC4xNik7XG4gICAgdGhpcy5zaGllbGRCdWJibGUuZmlsbEVsbGlwc2UodGhpcy5jdXJyZW50U2xlaWdoWCwgdGhpcy5zbGVpZ2hZLCByeCAqIDIsIHJ5ICogMik7XG4gICAgdGhpcy5zaGllbGRCdWJibGUuc3Ryb2tlRWxsaXBzZSh0aGlzLmN1cnJlbnRTbGVpZ2hYLCB0aGlzLnNsZWlnaFksIHJ4ICogMiwgcnkgKiAyKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU3BlZWRMaW5lcyhkdDogbnVtYmVyLCB0dXJib0FjdGl2ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc3BlZWRMaW5lc0dmeC5jbGVhcigpO1xuXG4gICAgaWYgKHR1cmJvQWN0aXZlKSB7XG4gICAgICAvLyBTdWJ0bGUgZ29sZGVuIG1vdGlvbi1ibHVyIHNwZWVkIHdhc2ggYWxvbmcgdG9wICYgYm90dG9tIHZpZXdwb3J0IGVkZ2VzXG4gICAgICBjb25zdCBlZGdlSCA9IE1hdGgucm91bmQoMjggKiB0aGlzLnMpO1xuICAgICAgY29uc3QgZWRnZUFscGhhID0gMC4xICsgTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIDE4KSAqIDAuMDM7XG4gICAgICB0aGlzLnNwZWVkTGluZXNHZnguZmlsbFN0eWxlKDB4ZmZjOTRkLCBlZGdlQWxwaGEpO1xuICAgICAgdGhpcy5zcGVlZExpbmVzR2Z4LmZpbGxSZWN0KDAsIDAsIHRoaXMudmlld1csIGVkZ2VIKTtcbiAgICAgIHRoaXMuc3BlZWRMaW5lc0dmeC5maWxsUmVjdCgwLCB0aGlzLnZpZXdIIC0gZWRnZUgsIHRoaXMudmlld1csIGVkZ2VIKTtcblxuICAgICAgaWYgKHRoaXMuc3BlZWRMaW5lcy5sZW5ndGggPCA0MCkge1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgICAgIGNvbnN0IHJvbGwgPSBNYXRoLnJhbmRvbSgpO1xuICAgICAgICAgIHRoaXMuc3BlZWRMaW5lcy5wdXNoKHtcbiAgICAgICAgICAgIHg6IHRoaXMudmlld1cgKyBNYXRoLnJhbmRvbSgpICogMTQwLFxuICAgICAgICAgICAgeTogTWF0aC5yYW5kb20oKSAqICh0aGlzLmdyb3VuZFkgLSAxNiAqIHRoaXMucyksXG4gICAgICAgICAgICBsZW46ICgxMDUgKyBNYXRoLnJhbmRvbSgpICogMjAwKSAqIHRoaXMucyxcbiAgICAgICAgICAgIHNwZWVkOiAoMTQ1MCArIE1hdGgucmFuZG9tKCkgKiA4MjApICogdGhpcy5zLFxuICAgICAgICAgICAgYWxwaGE6IDAuMjYgKyBNYXRoLnJhbmRvbSgpICogMC41LFxuICAgICAgICAgICAgY29sb3I6IHJvbGwgPCAwLjUgPyAweGZmZDQ2NiA6IHJvbGwgPCAwLjc4ID8gMHhmZmY4ZGMgOiByb2xsIDwgMC45ID8gMHhmZmE3MjYgOiAweGNkZjNmZixcbiAgICAgICAgICAgIHRoaWNrbmVzczogKDEuOCArIE1hdGgucmFuZG9tKCkgKiAyLjgpICogdGhpcy5zLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuc3BlZWRMaW5lcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgbG4gPSB0aGlzLnNwZWVkTGluZXNbaV07XG4gICAgICBsbi54IC09IGxuLnNwZWVkICogZHQ7XG4gICAgICBpZiAoIXR1cmJvQWN0aXZlKSB7XG4gICAgICAgIGxuLmFscGhhIC09IGR0ICogMi40O1xuICAgICAgfVxuICAgICAgaWYgKGxuLnggKyBsbi5sZW4gPCAtMjQgfHwgbG4uYWxwaGEgPD0gMC4wMikge1xuICAgICAgICB0aGlzLnNwZWVkTGluZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3BlZWRMaW5lc0dmeC5saW5lU3R5bGUobG4udGhpY2tuZXNzLCBsbi5jb2xvciwgbG4uYWxwaGEpO1xuICAgICAgdGhpcy5zcGVlZExpbmVzR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5zcGVlZExpbmVzR2Z4Lm1vdmVUbyhsbi54LCBsbi55KTtcbiAgICAgIHRoaXMuc3BlZWRMaW5lc0dmeC5saW5lVG8obG4ueCArIGxuLmxlbiwgbG4ueSk7XG4gICAgICB0aGlzLnNwZWVkTGluZXNHZnguc3Ryb2tlUGF0aCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU2hvY2t3YXZlcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5meEdmeC5jbGVhcigpO1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnNob2Nrd2F2ZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHN3ID0gdGhpcy5zaG9ja3dhdmVzW2ldO1xuICAgICAgc3cubGlmZSArPSBkdDtcbiAgICAgIGlmIChzdy5saWZlID49IHN3Lm1heExpZmUpIHtcbiAgICAgICAgdGhpcy5zaG9ja3dhdmVzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBjb25zdCB0ID0gc3cubGlmZSAvIHN3Lm1heExpZmU7XG4gICAgICBjb25zdCByID0gUGhhc2VyLk1hdGguTGluZWFyKHN3LnJhZGl1cywgc3cubWF4UmFkaXVzLCAxIC0gTWF0aC5wb3coMSAtIHQsIDMpKTtcbiAgICAgIGNvbnN0IGFscGhhID0gKDEgLSB0KSAqIDAuOTtcbiAgICAgIHRoaXMuZnhHZngubGluZVN0eWxlKCg0LjUgLSB0ICogMykgKiB0aGlzLnMsIHN3LmNvbG9yLCBhbHBoYSk7XG4gICAgICB0aGlzLmZ4R2Z4LnN0cm9rZUNpcmNsZShzdy54LCBzdy55LCByKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNvdHRhZ2VzKGR0OiBudW1iZXIsIGVmZmVjdGl2ZVNwZWVkOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsZXQgcmlnaHRtb3N0WCA9IC05OTk7XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5jb3R0YWdlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgYyA9IHRoaXMuY290dGFnZXNbaV07XG4gICAgICBjLnNwcml0ZS54IC09IGVmZmVjdGl2ZVNwZWVkICogZHQ7XG4gICAgICB0aGlzLnN5bmNDb3R0YWdlQWNjZXNzb3JpZXMoYyk7XG5cbiAgICAgIC8vIEdlbnRsZSBjaGltbmV5IHNtb2tlIHB1ZmZzXG4gICAgICBjLnNtb2tlVGltZXIgLT0gZHQ7XG4gICAgICBpZiAoYy5zbW9rZVRpbWVyIDw9IDApIHtcbiAgICAgICAgYy5zbW9rZVRpbWVyID0gYy5oYXNUYXJnZXQgJiYgIWMuZGVsaXZlcmVkID8gMC4zOCArIE1hdGgucmFuZG9tKCkgKiAwLjI1IDogMC43NSArIE1hdGgucmFuZG9tKCkgKiAwLjU7XG4gICAgICAgIGNvbnN0IG1vdXRoID0gdGhpcy5nZXRDaGltbmV5TW91dGgoYyk7XG4gICAgICAgIHRoaXMuc3Bhd25TbW9rZVB1ZmYobW91dGgueCwgbW91dGgueSAtIDYgKiB0aGlzLnMpO1xuICAgICAgfVxuXG4gICAgICBpZiAoYy5zcHJpdGUueCA+IHJpZ2h0bW9zdFgpIHJpZ2h0bW9zdFggPSBjLnNwcml0ZS54O1xuXG4gICAgICBpZiAoYy5zcHJpdGUueCA8IC0yMjAgKiB0aGlzLnMpIHtcbiAgICAgICAgYy5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICBjLmdsb3c/LmRlc3Ryb3koKTtcbiAgICAgICAgYy5jaGV2cm9uPy5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuY290dGFnZXMuc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNwYXduIG5ldyBjb3R0YWdlcyBvZmYgdGhlIHJpZ2h0IGVkZ2VcbiAgICBpZiAocmlnaHRtb3N0WCA8IHRoaXMudmlld1cgKyAxODAgKiB0aGlzLnMpIHtcbiAgICAgIGNvbnN0IGdhcCA9ICgyNjUgKyBNYXRoLnJhbmRvbSgpICogMTQ1KSAqIHRoaXMucztcbiAgICAgIHRoaXMuc3Bhd25Db3R0YWdlKE1hdGgubWF4KHRoaXMudmlld1cgKyAxMjAgKiB0aGlzLnMsIHJpZ2h0bW9zdFggKyBnYXApLCB0cnVlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUdpZnRzKGR0OiBudW1iZXIsIGVmZmVjdGl2ZVNwZWVkOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBncmF2aXR5ID0gNTYwICogdGhpcy5zO1xuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuZ2lmdHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmdpZnRzW2ldO1xuXG4gICAgICAvLyBHaWZ0cyBjdXJyZW50bHkgY2FycmllZCBieSBhIGZseWluZyBoZWxwZXIgZWxmIGFyZSBzdGVlcmVkIGJ5IHRoZSBlbGZcbiAgICAgIGlmIChnLmVsZkNhcnJpZWQpIHtcbiAgICAgICAgZy5zcHJpdGUucm90YXRpb24gKz0gZy5yb3RTcGVlZCAqIDAuNSAqIGR0O1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgZy52eSArPSBncmF2aXR5ICogZHQ7XG5cbiAgICAgIC8vIFN0YXIgU2hpZWxkIG1hZ25ldGlzbTogZ2VudGx5IGN1cnZlIGZhbGxpbmcgZ2lmdHMgdG93YXJkIG5lYXJlc3QgYWN0aXZlIGNoaW1uZXkhXG4gICAgICBpZiAodGhpcy5zaGllbGRSZW1haW5pbmcgPiAwKSB7XG4gICAgICAgIGxldCBiZXN0TW91dGg6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB8IG51bGwgPSBudWxsO1xuICAgICAgICBsZXQgYmVzdERpc3QgPSAxNzUgKiB0aGlzLnM7XG4gICAgICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNvdHRhZ2VzKSB7XG4gICAgICAgICAgaWYgKCFjLmhhc1RhcmdldCB8fCBjLmRlbGl2ZXJlZCkgY29udGludWU7XG4gICAgICAgICAgY29uc3QgbSA9IHRoaXMuZ2V0Q2hpbW5leU1vdXRoKGMpO1xuICAgICAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKGcuc3ByaXRlLngsIGcuc3ByaXRlLnksIG0ueCwgbS55KTtcbiAgICAgICAgICBpZiAoZCA8IGJlc3REaXN0KSB7XG4gICAgICAgICAgICBiZXN0RGlzdCA9IGQ7XG4gICAgICAgICAgICBiZXN0TW91dGggPSBtO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAoYmVzdE1vdXRoKSB7XG4gICAgICAgICAgZy5zcHJpdGUueCA9IFBoYXNlci5NYXRoLkxpbmVhcihnLnNwcml0ZS54LCBiZXN0TW91dGgueCwgTWF0aC5taW4oMSwgZHQgKiA3KSk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgZy5zcHJpdGUueCArPSAoZy52eCAtIGVmZmVjdGl2ZVNwZWVkICogMC41NSkgKiBkdDtcbiAgICAgIGcuc3ByaXRlLnkgKz0gZy52eSAqIGR0O1xuICAgICAgZy5zcHJpdGUucm90YXRpb24gKz0gZy5yb3RTcGVlZCAqIGR0O1xuXG4gICAgICAvLyBDaGVjayBkZWxpdmVyeSBhZ2FpbnN0IGFjdGl2ZSBjaGltbmV5c1xuICAgICAgbGV0IGRlbGl2ZXJlZCA9IGZhbHNlO1xuICAgICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY290dGFnZXMpIHtcbiAgICAgICAgaWYgKCFjLmhhc1RhcmdldCB8fCBjLmRlbGl2ZXJlZCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IG1vdXRoID0gdGhpcy5nZXRDaGltbmV5TW91dGgoYyk7XG4gICAgICAgIGNvbnN0IGR4ID0gTWF0aC5hYnMoZy5zcHJpdGUueCAtIG1vdXRoLngpO1xuICAgICAgICBjb25zdCBkeSA9IE1hdGguYWJzKGcuc3ByaXRlLnkgLSBtb3V0aC55KTtcbiAgICAgICAgaWYgKGR4IDw9IDQ0ICogdGhpcy5zICYmIGR5IDw9IDM0ICogdGhpcy5zKSB7XG4gICAgICAgICAgdGhpcy5oYW5kbGVHaWZ0RGVsaXZlcmVkKGMsIG1vdXRoLngsIG1vdXRoLnkpO1xuICAgICAgICAgIGRlbGl2ZXJlZCA9IHRydWU7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKGRlbGl2ZXJlZCkge1xuICAgICAgICBnLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICBnLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuZ2lmdHMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgLy8gTWlzc2VkIGFuZCBoaXQgdGhlIHNub3d5IGdyb3VuZFxuICAgICAgaWYgKGcuc3ByaXRlLnkgPj0gdGhpcy5ncm91bmRZIC0gNiAqIHRoaXMucykge1xuICAgICAgICB0aGlzLnNwYXduQnVyc3QoZy5zcHJpdGUueCwgdGhpcy5ncm91bmRZIC0gNiAqIHRoaXMucywgNywgWzB4ZmZmZmZmLCAweGNjZThmZl0sIDg1KTtcbiAgICAgICAgaWYgKHRoaXMuY29tYm8gPiAxKSB7XG4gICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChnLnNwcml0ZS54LCB0aGlzLmdyb3VuZFkgLSAzNCAqIHRoaXMucywgJ1NUUkVBSyBMT1NUJywgJyNmZjlhYTInLCAxNik7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jb21ibyA9IDE7XG4gICAgICAgIGZlc3RpdmVBdWRpby5wbGF5TWlzcygpO1xuICAgICAgICBnLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICBnLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuZ2lmdHMuc3BsaWNlKGksIDEpO1xuICAgICAgfSBlbHNlIGlmIChnLnNwcml0ZS54IDwgLTgwIHx8IGcuc3ByaXRlLnggPiB0aGlzLnZpZXdXICsgMTIwKSB7XG4gICAgICAgIGcuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIGcuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5naWZ0cy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVHaWZ0RGVsaXZlcmVkKGM6IENvdHRhZ2VFbnRpdHksIG14OiBudW1iZXIsIG15OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjLmRlbGl2ZXJlZCA9IHRydWU7XG4gICAgYy5nbG93Py5kZXN0cm95KCk7XG4gICAgYy5nbG93ID0gbnVsbDtcbiAgICBjLmNoZXZyb24/LmRlc3Ryb3koKTtcbiAgICBjLmNoZXZyb24gPSBudWxsO1xuXG4gICAgY29uc3QgcG9pbnRzID0gMTAwICogdGhpcy5jb21ibztcbiAgICB0aGlzLnNjb3JlICs9IHBvaW50cztcbiAgICB0aGlzLmdpZnRzRGVsaXZlcmVkICs9IDE7XG4gICAgdGhpcy5jb21ibyArPSAxO1xuICAgIGlmICh0aGlzLmNvbWJvID4gdGhpcy5tYXhDb21ibykgdGhpcy5tYXhDb21ibyA9IHRoaXMuY29tYm87XG5cbiAgICAvLyBEZWxpdmVyaW5nIGdpZnRzIGNoYXJnZXMgUmVpbmRlZXIgVHVyYm8gQm9vc3QgZmFzdGVyIVxuICAgIGlmICh0aGlzLnR1cmJvUmVtYWluaW5nIDw9IDApIHtcbiAgICAgIHRoaXMudHVyYm9DaGFyZ2UgPSBNYXRoLm1pbigxMDAsIHRoaXMudHVyYm9DaGFyZ2UgKyAxOCk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NvcmUgPiB0aGlzLmhpZ2hTY29yZSkge1xuICAgICAgdGhpcy5oaWdoU2NvcmUgPSB0aGlzLnNjb3JlO1xuICAgICAgdm9pZCBwZXJzaXN0SGlnaFNjb3JlKHRoaXMuaGlnaFNjb3JlKTtcbiAgICB9XG5cbiAgICBmZXN0aXZlQXVkaW8ucGxheURlbGl2ZXIodGhpcy5jb21ibyAtIDEpO1xuXG4gICAgLy8gSnVpY3kgY290dGFnZSBzcXVhc2gtYW5kLXN0cmV0Y2ggcG9wXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGMuc3ByaXRlLFxuICAgICAgc2NhbGVYOiBjLmJhc2VTY2FsZSAqIDEuMTQsXG4gICAgICBzY2FsZVk6IGMuYmFzZVNjYWxlICogMC44NyxcbiAgICAgIGR1cmF0aW9uOiA5MCxcbiAgICAgIHlveW86IHRydWUsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICB9KTtcblxuICAgIC8vIEZlc3RpdmUgc3BhcmtsZSBidXJzdCArIGZsb2F0aW5nIHNjb3JlL2NvbWJvIHBvcHVwc1xuICAgIHRoaXMuc3Bhd25CdXJzdChteCwgbXkgLSA2ICogdGhpcy5zLCAxOCwgWzB4ZmZkNDY2LCAweGZmNWU2MiwgMHg1NWVmYzQsIDB4ZmZmZmZmXSwgMTc1KTtcbiAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KG14LCBteSAtIDI0ICogdGhpcy5zLCBgKyR7cG9pbnRzfWAsICcjZmZmNGEzJywgMjQpO1xuICAgIGlmICh0aGlzLmNvbWJvIC0gMSA+PSAyKSB7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KG14LCBteSAtIDU2ICogdGhpcy5zLCBgQ09NQk8geCR7dGhpcy5jb21ibyAtIDF9IWAsICcjZmY5ZjQzJywgMjIpO1xuICAgIH1cblxuICAgIC8vIEV4dHJhIGhhcHB5IGNoaW1uZXkgc21va2UgcHVmZnNcbiAgICBmb3IgKGxldCBrID0gMDsgayA8IDM7IGsrKykge1xuICAgICAgdGhpcy5zcGF3blNtb2tlUHVmZihteCArIChrIC0gMSkgKiA4ICogdGhpcy5zLCBteSAtIDEwICogdGhpcy5zKTtcbiAgICB9XG5cbiAgICAvLyBDZWxlYnJhdGUgZXZlcnkgMTAgc3VjY2Vzc2Z1bCBnaWZ0IGRlbGl2ZXJpZXMhXG4gICAgaWYgKHRoaXMuZ2lmdHNEZWxpdmVyZWQgPiAwICYmIHRoaXMuZ2lmdHNEZWxpdmVyZWQgJSAxMCA9PT0gMCkge1xuICAgICAgdGhpcy50cmlnZ2VyTWlsZXN0b25lQ2VsZWJyYXRpb24odGhpcy5naWZ0c0RlbGl2ZXJlZCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyTWlsZXN0b25lQ2VsZWJyYXRpb24oY291bnQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMubWlsZXN0b25lc1JlYWNoZWQgKz0gMTtcblxuICAgIGNvbnN0IG1pbGVzdG9uZUJvbnVzID0gMjUwO1xuICAgIHRoaXMuc2NvcmUgKz0gbWlsZXN0b25lQm9udXM7XG4gICAgaWYgKHRoaXMuc2NvcmUgPiB0aGlzLmhpZ2hTY29yZSkge1xuICAgICAgdGhpcy5oaWdoU2NvcmUgPSB0aGlzLnNjb3JlO1xuICAgICAgdm9pZCBwZXJzaXN0SGlnaFNjb3JlKHRoaXMuaGlnaFNjb3JlKTtcbiAgICB9XG5cbiAgICBjb25zdCB0aWVySW5kZXggPSBNYXRoLmZsb29yKGNvdW50IC8gMTApIC0gMTtcbiAgICBjb25zdCB0aXRsZXMgPSBbXG4gICAgICBgJHtjb3VudH0gR0lGVFMgREVMSVZFUkVEIWAsXG4gICAgICBgJHtjb3VudH0gR0lGVFMhIEhPTElEQVkgSEVSTyFgLFxuICAgICAgYCR7Y291bnR9IEdJRlRTISBOT1JUSCBQT0xFIFNUQVIhYCxcbiAgICAgIGAke2NvdW50fSBHSUZUUyEgRkVTVElWRSBMRUdFTkQhYCxcbiAgICBdO1xuICAgIGNvbnN0IHN1YnRpdGxlcyA9IFtcbiAgICAgIGBIT09SQVkhIEhPTElEQVkgQ0hFRVIhICArJHttaWxlc3RvbmVCb251c31gLFxuICAgICAgYFNMRUlHSCBDUkVXIENIRUVSUyEgICske21pbGVzdG9uZUJvbnVzfWAsXG4gICAgICBgV0lOVEVSIFZJTExBR0UgQ0VMRUJSQVRFUyEgICske21pbGVzdG9uZUJvbnVzfWAsXG4gICAgICBgVU5TVE9QUEFCTEUgSE9MSURBWSBNQUdJQyEgICske21pbGVzdG9uZUJvbnVzfWAsXG4gICAgXTtcbiAgICBjb25zdCB0aXRsZVRleHQgPSB0aXRsZXNbdGllckluZGV4ICUgdGl0bGVzLmxlbmd0aF07XG4gICAgY29uc3Qgc3ViVGV4dCA9IHN1YnRpdGxlc1t0aWVySW5kZXggJSBzdWJ0aXRsZXMubGVuZ3RoXTtcblxuICAgIGZlc3RpdmVBdWRpby5wbGF5TWlsZXN0b25lRmFuZmFyZSgpO1xuICAgIG5hdmlnYXRvci52aWJyYXRlPy4oWzIwLCA0MCwgMjVdKTtcblxuICAgIC8vIFVwZGF0ZSAmIGRyYXcgY2VsZWJyYXRvcnkgYmFubmVyIHBsYXF1ZVxuICAgIGNvbnN0IGNvbXBhY3QgPSB0aGlzLnZpZXdXIDwgNTYwO1xuICAgIHRoaXMubWlsZXN0b25lQmFubmVyVGl0bGVcbiAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzIwcHgnIDogJzI4cHgnKVxuICAgICAgLnNldFRleHQodGl0bGVUZXh0KVxuICAgICAgLnNldFBvc2l0aW9uKDAsIGNvbXBhY3QgPyAtOSA6IC0xMSk7XG4gICAgdGhpcy5taWxlc3RvbmVCYW5uZXJTdWJcbiAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzEyLjVweCcgOiAnMTUuNXB4JylcbiAgICAgIC5zZXRUZXh0KHN1YlRleHQpXG4gICAgICAuc2V0UG9zaXRpb24oMCwgY29tcGFjdCA/IDEzIDogMTcpO1xuXG4gICAgY29uc3QgcGxhcXVlVyA9IE1hdGgubWluKFxuICAgICAgdGhpcy52aWV3VyAtIDMyLFxuICAgICAgTWF0aC5tYXgodGhpcy5taWxlc3RvbmVCYW5uZXJUaXRsZS53aWR0aCwgdGhpcy5taWxlc3RvbmVCYW5uZXJTdWIud2lkdGgpICsgKGNvbXBhY3QgPyA0MiA6IDY4KSxcbiAgICApO1xuICAgIGNvbnN0IHBsYXF1ZUggPSBjb21wYWN0ID8gNjIgOiA3NjtcblxuICAgIHRoaXMubWlsZXN0b25lQmFubmVyQmcuY2xlYXIoKTtcbiAgICAvLyBPdXRlciB3YXJtIGdvbGRlbiBnbG93IGhhbG9cbiAgICB0aGlzLm1pbGVzdG9uZUJhbm5lckJnLmZpbGxTdHlsZSgweGZmZDQ2NiwgMC4yMik7XG4gICAgdGhpcy5taWxlc3RvbmVCYW5uZXJCZy5maWxsUm91bmRlZFJlY3QoLXBsYXF1ZVcgLyAyIC0gNiwgLXBsYXF1ZUggLyAyIC0gNiwgcGxhcXVlVyArIDEyLCBwbGFxdWVIICsgMTIsIDIyKTtcbiAgICAvLyBSaWNoIGZlc3RpdmUgY3JpbXNvbi9uYXZ5IGJhbm5lciBib2R5XG4gICAgdGhpcy5taWxlc3RvbmVCYW5uZXJCZy5maWxsU3R5bGUoMHg5ZTFmMjQsIDAuOTQpO1xuICAgIHRoaXMubWlsZXN0b25lQmFubmVyQmcuZmlsbFJvdW5kZWRSZWN0KC1wbGFxdWVXIC8gMiwgLXBsYXF1ZUggLyAyLCBwbGFxdWVXLCBwbGFxdWVILCAxOCk7XG4gICAgLy8gSW5uZXIgc3VidGxlIGdvbGQgdHJpbVxuICAgIHRoaXMubWlsZXN0b25lQmFubmVyQmcubGluZVN0eWxlKDMsIDB4ZmZkNDY2LCAwLjk1KTtcbiAgICB0aGlzLm1pbGVzdG9uZUJhbm5lckJnLnN0cm9rZVJvdW5kZWRSZWN0KC1wbGFxdWVXIC8gMiwgLXBsYXF1ZUggLyAyLCBwbGFxdWVXLCBwbGFxdWVILCAxOCk7XG5cbiAgICAvLyBTdG9wIGFueSBwcmV2aW91cyBtaWxlc3RvbmUgYW5pbWF0aW9uIGNsZWFubHlcbiAgICB0aGlzLmhpZGVNaWxlc3RvbmVCYW5uZXJJbW1lZGlhdGUoKTtcblxuICAgIGNvbnN0IGJhc2VZID0gTWF0aC5tYXgoMTI4LCBNYXRoLnJvdW5kKHRoaXMudmlld0ggKiAwLjI0KSk7XG4gICAgdGhpcy5taWxlc3RvbmVCYW5uZXJDb250YWluZXJcbiAgICAgIC5zZXRQb3NpdGlvbih0aGlzLnZpZXdXICogMC41LCBiYXNlWSArIDE4KVxuICAgICAgLnNldFNjYWxlKDAuNDUpXG4gICAgICAuc2V0QWxwaGEoMClcbiAgICAgIC5zZXRWaXNpYmxlKHRydWUpO1xuXG4gICAgdGhpcy5taWxlc3RvbmVUd2VlbiA9IHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLm1pbGVzdG9uZUJhbm5lckNvbnRhaW5lcixcbiAgICAgIHk6IGJhc2VZLFxuICAgICAgc2NhbGVYOiAxLFxuICAgICAgc2NhbGVZOiAxLFxuICAgICAgYWxwaGE6IDEsXG4gICAgICBkdXJhdGlvbjogMzYwLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgfSk7XG5cbiAgICB0aGlzLm1pbGVzdG9uZUhpZGVUaW1lciA9IHRoaXMudGltZS5kZWxheWVkQ2FsbCgyMTUwLCAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMubWlsZXN0b25lQmFubmVyQ29udGFpbmVyKSByZXR1cm47XG4gICAgICB0aGlzLm1pbGVzdG9uZVR3ZWVuID0gdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogdGhpcy5taWxlc3RvbmVCYW5uZXJDb250YWluZXIsXG4gICAgICAgIHk6IGJhc2VZIC0gMjYsXG4gICAgICAgIGFscGhhOiAwLFxuICAgICAgICBzY2FsZVg6IDAuOTIsXG4gICAgICAgIHNjYWxlWTogMC45MixcbiAgICAgICAgZHVyYXRpb246IDQyMCxcbiAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VJbicsXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLm1pbGVzdG9uZUJhbm5lckNvbnRhaW5lci5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgfSxcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gU2NyZWVuLXdpZGUgZmVzdGl2ZSBjb25mZXR0aSwgZ29sZGVuIHN0YXJzLCBhbmQgY2VsZWJyYXRvcnkgc2hvY2t3YXZlXG4gICAgdGhpcy5zcGF3bk1pbGVzdG9uZUNvbmZldHRpKCk7XG4gICAgdGhpcy5zaG9ja3dhdmVzLnB1c2goe1xuICAgICAgeDogdGhpcy5jdXJyZW50U2xlaWdoWCxcbiAgICAgIHk6IHRoaXMuc2xlaWdoWSxcbiAgICAgIHJhZGl1czogMTggKiB0aGlzLnMsXG4gICAgICBtYXhSYWRpdXM6IDEzMCAqIHRoaXMucyxcbiAgICAgIGxpZmU6IDAsXG4gICAgICBtYXhMaWZlOiAwLjUsXG4gICAgICBjb2xvcjogMHhmZmQ0NjYsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduTWlsZXN0b25lQ29uZmV0dGkoKTogdm9pZCB7XG4gICAgY29uc3QgY29uZmV0dGlDb2xvcnMgPSBbMHhmZjQ3NTcsIDB4MmVkNTczLCAweGZmZDQ2NiwgMHg3MGU1ZmYsIDB4ZmZmZmZmLCAweGZmN2ViNl07XG4gICAgY29uc3QgYmFubmVyWSA9IE1hdGgubWF4KDEyOCwgTWF0aC5yb3VuZCh0aGlzLnZpZXdIICogMC4yNCkpO1xuXG4gICAgLy8gQnVyc3QgY29uZmV0dGkgJiBzcGFya2xlcyBhcm91bmQgdGhlIGNlbGVicmF0b3J5IGJhbm5lciBhbmQgYWNyb3NzIHRoZSB1cHBlciBza3lcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQyOyBpKyspIHtcbiAgICAgIGNvbnN0IGZyb21CYW5uZXIgPSBpIDwgMjI7XG4gICAgICBjb25zdCBzeCA9IGZyb21CYW5uZXJcbiAgICAgICAgPyB0aGlzLnZpZXdXICogMC41ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogTWF0aC5taW4oMzQwLCB0aGlzLnZpZXdXICogMC42NSlcbiAgICAgICAgOiBNYXRoLnJhbmRvbSgpICogdGhpcy52aWV3VztcbiAgICAgIGNvbnN0IHN5ID0gZnJvbUJhbm5lciA/IGJhbm5lclkgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAzMiA6IDIwICsgTWF0aC5yYW5kb20oKSAqIDYwO1xuICAgICAgY29uc3QgaXNTdGFyID0gaSAlIDQgPT09IDA7XG4gICAgICBjb25zdCB0aW50ID0gY29uZmV0dGlDb2xvcnNbaSAlIGNvbmZldHRpQ29sb3JzLmxlbmd0aF07XG5cbiAgICAgIGNvbnN0IHNwciA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShzeCwgc3ksIGlzU3RhciA/ICd0ZXhfc3BhcmtsZScgOiAndGV4X2NvbmZldHRpJylcbiAgICAgICAgLnNldERlcHRoKDI3KVxuICAgICAgICAuc2V0VGludCh0aW50KVxuICAgICAgICAuc2V0U2NhbGUoKGlzU3RhciA/IDAuNDUgKyBNYXRoLnJhbmRvbSgpICogMC40NSA6IDAuNzUgKyBNYXRoLnJhbmRvbSgpICogMC42NSkgKiB0aGlzLnMpO1xuXG4gICAgICBpZiAoaXNTdGFyKSB7XG4gICAgICAgIHNwci5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKTtcbiAgICAgIH1cblxuICAgICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIHNwcml0ZTogc3ByLFxuICAgICAgICB2eDogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogKGZyb21CYW5uZXIgPyAyNDAgOiAxMjApICogdGhpcy5zLFxuICAgICAgICB2eTogKGZyb21CYW5uZXIgPyAtMTEwIC0gTWF0aC5yYW5kb20oKSAqIDExMCA6IDQwICsgTWF0aC5yYW5kb20oKSAqIDkwKSAqIHRoaXMucyxcbiAgICAgICAgbGlmZTogMCxcbiAgICAgICAgbWF4TGlmZTogMS41NSArIE1hdGgucmFuZG9tKCkgKiAwLjksXG4gICAgICAgIHN0YXJ0U2NhbGU6IHNwci5zY2FsZVgsXG4gICAgICAgIGVuZFNjYWxlOiBzcHIuc2NhbGVYICogMC42LFxuICAgICAgICBncmF2aXR5OiAyMTAgKiB0aGlzLnMsXG4gICAgICAgIHNwaW46IChNYXRoLnJhbmRvbSgpIDwgMC41ID8gLTEgOiAxKSAqICg1ICsgTWF0aC5yYW5kb20oKSAqIDgpLFxuICAgICAgICBkcmFnOiAwLjk3NSxcbiAgICAgICAgc3dheUFtcDogKDM4ICsgTWF0aC5yYW5kb20oKSAqIDQ0KSAqIHRoaXMucyxcbiAgICAgICAgc3dheUZyZXE6IDQgKyBNYXRoLnJhbmRvbSgpICogMy41LFxuICAgICAgICBwaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgICAgICBiYXNlQWxwaGE6IDEsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGZpbmROZWFyZXN0VGFyZ2V0Q290dGFnZSh4OiBudW1iZXIsIHk6IG51bWJlcik6IENvdHRhZ2VFbnRpdHkgfCBudWxsIHtcbiAgICBsZXQgYmVzdDogQ290dGFnZUVudGl0eSB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0RGlzdCA9IEluZmluaXR5O1xuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNvdHRhZ2VzKSB7XG4gICAgICBpZiAoIWMuaGFzVGFyZ2V0IHx8IGMuZGVsaXZlcmVkKSBjb250aW51ZTtcbiAgICAgIGlmIChjLnNwcml0ZS54IDwgMzIgKiB0aGlzLnMgfHwgYy5zcHJpdGUueCA+IHRoaXMudmlld1cgLSAyNCAqIHRoaXMucykgY29udGludWU7XG4gICAgICBjb25zdCBtb3V0aCA9IHRoaXMuZ2V0Q2hpbW5leU1vdXRoKGMpO1xuICAgICAgY29uc3QgZCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oeCwgeSwgbW91dGgueCwgbW91dGgueSk7XG4gICAgICBpZiAoZCA8IGJlc3REaXN0KSB7XG4gICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgYmVzdCA9IGM7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBiZXN0O1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kTWlzc2VkR2lmdEZvckVsZigpOiB7IGdpZnQ6IEdpZnRFbnRpdHk7IGNvdHRhZ2U6IENvdHRhZ2VFbnRpdHkgfSB8IG51bGwge1xuICAgIGZvciAoY29uc3QgZyBvZiB0aGlzLmdpZnRzKSB7XG4gICAgICBpZiAoIWcuYWN0aXZlIHx8IGcuZWxmQ2xhaW1lZCB8fCBnLmVsZkNhcnJpZWQpIGNvbnRpbnVlO1xuICAgICAgaWYgKGcudnkgPCA3NSAqIHRoaXMucykgY29udGludWU7XG4gICAgICBpZiAoZy5zcHJpdGUueSA8IHRoaXMuZ3JvdW5kWSAtIDE5NSAqIHRoaXMucyB8fCBnLnNwcml0ZS55ID4gdGhpcy5ncm91bmRZIC0gMTYgKiB0aGlzLnMpIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAoZy5zcHJpdGUueCA8IDI0ICogdGhpcy5zIHx8IGcuc3ByaXRlLnggPiB0aGlzLnZpZXdXIC0gNDAgKiB0aGlzLnMpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBuZWFyZXN0Q290dGFnZSA9IHRoaXMuZmluZE5lYXJlc3RUYXJnZXRDb3R0YWdlKGcuc3ByaXRlLngsIGcuc3ByaXRlLnkpO1xuICAgICAgaWYgKCFuZWFyZXN0Q290dGFnZSkgY29udGludWU7XG5cbiAgICAgIGNvbnN0IG1vdXRoID0gdGhpcy5nZXRDaGltbmV5TW91dGgobmVhcmVzdENvdHRhZ2UpO1xuICAgICAgY29uc3QgZHggPSBNYXRoLmFicyhnLnNwcml0ZS54IC0gbW91dGgueCk7XG4gICAgICBjb25zdCBkeSA9IGcuc3ByaXRlLnkgLSBtb3V0aC55O1xuXG4gICAgICAvLyBHaWZ0IGlzIGFib3V0IHRvIG1pc3MgaWYgaXQncyBob3Jpem9udGFsbHkgd2lkZSBvZiB0aGUgY2hpbW5leSBvciBoYXMgZHJvcHBlZCBwYXN0IG1vdXRoIGxldmVsXG4gICAgICBjb25zdCBhYm91dFRvTWlzcyA9IGR4ID4gNDggKiB0aGlzLnMgfHwgZHkgPiAxNiAqIHRoaXMucztcbiAgICAgIGlmIChhYm91dFRvTWlzcyAmJiBkeCA8IDMyMCAqIHRoaXMucykge1xuICAgICAgICByZXR1cm4geyBnaWZ0OiBnLCBjb3R0YWdlOiBuZWFyZXN0Q290dGFnZSB9O1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIHByaXZhdGUgZmluZFBvd2VyVXBGb3JFbGYoKTogUG93ZXJVcEVudGl0eSB8IG51bGwge1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBvd2VydXBzKSB7XG4gICAgICBpZiAocC5lbGZDbGFpbWVkKSBjb250aW51ZTtcbiAgICAgIGlmIChwLnNwcml0ZS54IDwgMzYgKiB0aGlzLnMgfHwgcC5zcHJpdGUueCA+IHRoaXMudmlld1cgLSA0NCAqIHRoaXMucykgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGR5ID0gTWF0aC5hYnMocC5zcHJpdGUueSAtIHRoaXMuc2xlaWdoWSk7XG4gICAgICBjb25zdCBkeCA9IHAuc3ByaXRlLnggLSB0aGlzLmN1cnJlbnRTbGVpZ2hYO1xuICAgICAgLy8gVGFyZ2V0IGRpc3RhbnQgcG93ZXItdXBzIGhpZ2gvbG93IGF3YXkgZnJvbSBzbGVpZ2gsIG9yIG9uZXMgYWJvdXQgdG8gc2xpcCBwYXN0IHRoZSBzbGVpZ2hcbiAgICAgIGNvbnN0IGlzRGlzdGFudFZlcnRpY2FsID0gZHggPiA0MCAqIHRoaXMucyAmJiBkeCA8IHRoaXMudmlld1cgKiAwLjYyICYmIGR5ID4gOTUgKiB0aGlzLnM7XG4gICAgICBjb25zdCBpc1NsaXBwaW5nUGFzdCA9IGR4IDw9IDQwICogdGhpcy5zICYmIGR4ID4gLTk1ICogdGhpcy5zICYmIGR5ID4gNDUgKiB0aGlzLnM7XG4gICAgICBpZiAoaXNEaXN0YW50VmVydGljYWwgfHwgaXNTbGlwcGluZ1Bhc3QpIHtcbiAgICAgICAgcmV0dXJuIHA7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVIZWxwZXJFbHZlcyhkdDogbnVtYmVyLCBlZmZlY3RpdmVTcGVlZDogbnVtYmVyLCB0dXJib0FjdGl2ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGJhc2VTY2FsZSA9IDAuMTc1ICogdGhpcy5zO1xuXG4gICAgZm9yIChjb25zdCBlbGYgb2YgdGhpcy5oZWxwZXJFbHZlcykge1xuICAgICAgY29uc3QgZm9ybWF0aW9uWCA9XG4gICAgICAgIHRoaXMuY3VycmVudFNsZWlnaFggKyAoZWxmLm9mZnNldFggLSAodHVyYm9BY3RpdmUgPyAyMiA6IDApKSAqIHRoaXMucztcbiAgICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiA0LjYgKyBlbGYucGhhc2UpICogMTAgKiB0aGlzLnM7XG4gICAgICBjb25zdCBmb3JtYXRpb25ZID0gUGhhc2VyLk1hdGguQ2xhbXAoXG4gICAgICAgIHRoaXMuc2xlaWdoWSArIGVsZi5vZmZzZXRZICogdGhpcy5zICsgYm9iLFxuICAgICAgICB0aGlzLm1pblNsZWlnaFkgLSAxMiAqIHRoaXMucyxcbiAgICAgICAgdGhpcy5tYXhTbGVpZ2hZICsgMTggKiB0aGlzLnMsXG4gICAgICApO1xuXG4gICAgICAvLyBPbiB0aXRsZSBzY3JlZW4sIGVsdmVzIHNpbXBseSBjcnVpc2UgaW4gYm91bmN5IGZvcm1hdGlvbiBiZWhpbmQgdGhlIHNsZWlnaFxuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgICAgZWxmLnggPSBQaGFzZXIuTWF0aC5MaW5lYXIoZWxmLngsIGZvcm1hdGlvblgsIE1hdGgubWluKDEsIGR0ICogOCkpO1xuICAgICAgICBlbGYueSA9IFBoYXNlci5NYXRoLkxpbmVhcihlbGYueSwgZm9ybWF0aW9uWSwgTWF0aC5taW4oMSwgZHQgKiA4KSk7XG4gICAgICAgIGVsZi5zcHJpdGVcbiAgICAgICAgICAuc2V0UG9zaXRpb24oZWxmLngsIGVsZi55KVxuICAgICAgICAgIC5zZXRTY2FsZShiYXNlU2NhbGUsIGJhc2VTY2FsZSAqICgxICsgTWF0aC5zaW4odGhpcy5zaW1DbG9jayAqIDE0ICsgZWxmLnBoYXNlKSAqIDAuMDQpKVxuICAgICAgICAgIC5zZXRSb3RhdGlvbihNYXRoLmNvcyh0aGlzLnNpbUNsb2NrICogNC42ICsgZWxmLnBoYXNlKSAqIDAuMDkpXG4gICAgICAgICAgLnNldEZsaXBYKGZhbHNlKTtcbiAgICAgICAgZWxmLmdsb3cuc2V0UG9zaXRpb24oZWxmLngsIGVsZi55KS5zZXRTY2FsZSgwLjQyICogdGhpcy5zKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGlmIChlbGYuY29vbGRvd24gPiAwKSB7XG4gICAgICAgIGVsZi5jb29sZG93biA9IE1hdGgubWF4KDAsIGVsZi5jb29sZG93biAtIGR0KTtcbiAgICAgIH1cblxuICAgICAgbGV0IGRlc2lyZWRYID0gZm9ybWF0aW9uWDtcbiAgICAgIGxldCBkZXNpcmVkWSA9IGZvcm1hdGlvblk7XG4gICAgICBsZXQgbW92ZVNwZWVkID0gNTIwICogdGhpcy5zO1xuXG4gICAgICBpZiAoZWxmLnN0YXRlID09PSAnZm9ybWF0aW9uJykge1xuICAgICAgICAvLyBTcHJpbmctZm9sbG93IHNtb290aGx5IGluIGJvdW5jeSBmb3JtYXRpb25cbiAgICAgICAgY29uc3QgcHJldlggPSBlbGYueDtcbiAgICAgICAgY29uc3QgcHJldlkgPSBlbGYueTtcbiAgICAgICAgZWxmLnggPSBQaGFzZXIuTWF0aC5MaW5lYXIoZWxmLngsIGZvcm1hdGlvblgsIE1hdGgubWluKDEsIGR0ICogNy41KSk7XG4gICAgICAgIGVsZi55ID0gUGhhc2VyLk1hdGguTGluZWFyKGVsZi55LCBmb3JtYXRpb25ZLCBNYXRoLm1pbigxLCBkdCAqIDcuNSkpO1xuICAgICAgICBlbGYudnggPSAoZWxmLnggLSBwcmV2WCkgLyBNYXRoLm1heCgwLjAwMSwgZHQpO1xuICAgICAgICBlbGYudnkgPSAoZWxmLnkgLSBwcmV2WSkgLyBNYXRoLm1heCgwLjAwMSwgZHQpO1xuXG4gICAgICAgIC8vIFdoZW4gcmVhZHksIGNoZWNrIGZvciBhIG1pc3NlZCBnaWZ0IHRvIHJlc2N1ZSBvciBhIGRpc3RhbnQgcG93ZXItdXAgdG8gZmV0Y2hcbiAgICAgICAgaWYgKGVsZi5jb29sZG93biA8PSAwKSB7XG4gICAgICAgICAgY29uc3QgbWlzc2VkID0gdGhpcy5maW5kTWlzc2VkR2lmdEZvckVsZigpO1xuICAgICAgICAgIGlmIChtaXNzZWQpIHtcbiAgICAgICAgICAgIG1pc3NlZC5naWZ0LmVsZkNsYWltZWQgPSB0cnVlO1xuICAgICAgICAgICAgZWxmLnRhcmdldEdpZnQgPSBtaXNzZWQuZ2lmdDtcbiAgICAgICAgICAgIGVsZi50YXJnZXRDb3R0YWdlID0gbWlzc2VkLmNvdHRhZ2U7XG4gICAgICAgICAgICBlbGYuc3RhdGUgPSAnY2F0Y2hpbmdfZ2lmdCc7XG4gICAgICAgICAgICBmZXN0aXZlQXVkaW8ucGxheUVsZkNoaW1lKCk7XG4gICAgICAgICAgICB0aGlzLnNwYXduQnVyc3QoZWxmLngsIGVsZi55LCA4LCBbMHg5YmZmZDYsIDB4ZmZkNDY2LCAweGZmZmZmZl0sIDExMCk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGNvbnN0IHAgPSB0aGlzLmZpbmRQb3dlclVwRm9yRWxmKCk7XG4gICAgICAgICAgICBpZiAocCkge1xuICAgICAgICAgICAgICBwLmVsZkNsYWltZWQgPSB0cnVlO1xuICAgICAgICAgICAgICBlbGYudGFyZ2V0UG93ZXJVcCA9IHA7XG4gICAgICAgICAgICAgIGVsZi5zdGF0ZSA9ICdmZXRjaGluZ19wb3dlcnVwJztcbiAgICAgICAgICAgICAgZmVzdGl2ZUF1ZGlvLnBsYXlFbGZDaGltZSgpO1xuICAgICAgICAgICAgICB0aGlzLnNwYXduQnVyc3QoZWxmLngsIGVsZi55LCA4LCBbMHg3MGU1ZmYsIDB4ZmZkNDY2LCAweGZmZmZmZl0sIDExMCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGVsZi5zdGF0ZSA9PT0gJ2NhdGNoaW5nX2dpZnQnKSB7XG4gICAgICAgIGNvbnN0IGcgPSBlbGYudGFyZ2V0R2lmdDtcbiAgICAgICAgaWYgKCFnIHx8ICFnLmFjdGl2ZSB8fCAhdGhpcy5naWZ0cy5pbmNsdWRlcyhnKSkge1xuICAgICAgICAgIGVsZi50YXJnZXRHaWZ0ID0gbnVsbDtcbiAgICAgICAgICBlbGYudGFyZ2V0Q290dGFnZSA9IG51bGw7XG4gICAgICAgICAgZWxmLnN0YXRlID0gJ3JldHVybmluZyc7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgZGVzaXJlZFggPSBnLnNwcml0ZS54O1xuICAgICAgICAgIGRlc2lyZWRZID0gZy5zcHJpdGUueTtcbiAgICAgICAgICBtb3ZlU3BlZWQgPSA4MjAgKiB0aGlzLnM7XG4gICAgICAgICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oZWxmLngsIGVsZi55LCBkZXNpcmVkWCwgZGVzaXJlZFkpO1xuXG4gICAgICAgICAgLy8gQ3VzaGlvbiB0aGUgZ2lmdCdzIGZhbGwgc2xpZ2h0bHkgd2hlbiB0aGUgZWxmIGlzIGNsb3NpbmcgaW4gZm9yIHRoZSBjYXRjaFxuICAgICAgICAgIGlmIChkaXN0IDwgODUgKiB0aGlzLnMgJiYgZy5zcHJpdGUueSA+IHRoaXMuZ3JvdW5kWSAtIDQyICogdGhpcy5zKSB7XG4gICAgICAgICAgICBnLnZ5ID0gTWF0aC5taW4oZy52eSwgMjAgKiB0aGlzLnMpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmIChkaXN0IDw9IDM4ICogdGhpcy5zKSB7XG4gICAgICAgICAgICBnLmVsZkNhcnJpZWQgPSB0cnVlO1xuICAgICAgICAgICAgZy52eCA9IDA7XG4gICAgICAgICAgICBnLnZ5ID0gMDtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25CdXJzdChnLnNwcml0ZS54LCBnLnNwcml0ZS55LCAxMiwgWzB4OWJmZmQ2LCAweGZmZDQ2NiwgMHhmZmZmZmZdLCAxNDApO1xuICAgICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChlbGYueCwgZWxmLnkgLSAyNCAqIHRoaXMucywgJ0VMRiBTQVZFIScsICcjOWJmZmQ2JywgMTgpO1xuICAgICAgICAgICAgZmVzdGl2ZUF1ZGlvLnBsYXlFbGZDaGltZSgpO1xuXG4gICAgICAgICAgICAvLyBSZWZyZXNoIG5lYXJlc3QgdGFyZ2V0IGNoaW1uZXlcbiAgICAgICAgICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuZmluZE5lYXJlc3RUYXJnZXRDb3R0YWdlKGVsZi54LCBlbGYueSk7XG4gICAgICAgICAgICBpZiAodGFyZ2V0KSB7XG4gICAgICAgICAgICAgIGVsZi50YXJnZXRDb3R0YWdlID0gdGFyZ2V0O1xuICAgICAgICAgICAgICBlbGYuc3RhdGUgPSAnZGVsaXZlcmluZ19naWZ0JztcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIC8vIE5vIHRhcmdldCBjaGltbmV5IGxlZnQ6IHNwYXJrbGUgcG9wICYgcmV0dXJuXG4gICAgICAgICAgICAgIGcuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICAgIGNvbnN0IGdJZHggPSB0aGlzLmdpZnRzLmluZGV4T2YoZyk7XG4gICAgICAgICAgICAgIGlmIChnSWR4ICE9PSAtMSkgdGhpcy5naWZ0cy5zcGxpY2UoZ0lkeCwgMSk7XG4gICAgICAgICAgICAgIGcuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgICAgICAgZWxmLnRhcmdldEdpZnQgPSBudWxsO1xuICAgICAgICAgICAgICBlbGYudGFyZ2V0Q290dGFnZSA9IG51bGw7XG4gICAgICAgICAgICAgIGVsZi5jb29sZG93biA9IDQuNTtcbiAgICAgICAgICAgICAgZWxmLnN0YXRlID0gJ3JldHVybmluZyc7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuc3RlZXJFbGZUb3dhcmQoZWxmLCBkZXNpcmVkWCwgZGVzaXJlZFksIG1vdmVTcGVlZCwgZHQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChlbGYuc3RhdGUgPT09ICdkZWxpdmVyaW5nX2dpZnQnKSB7XG4gICAgICAgIGNvbnN0IGcgPSBlbGYudGFyZ2V0R2lmdDtcbiAgICAgICAgbGV0IGMgPSBlbGYudGFyZ2V0Q290dGFnZTtcbiAgICAgICAgaWYgKCFnIHx8ICFnLmFjdGl2ZSB8fCAhdGhpcy5naWZ0cy5pbmNsdWRlcyhnKSkge1xuICAgICAgICAgIGVsZi50YXJnZXRHaWZ0ID0gbnVsbDtcbiAgICAgICAgICBlbGYudGFyZ2V0Q290dGFnZSA9IG51bGw7XG4gICAgICAgICAgZWxmLnN0YXRlID0gJ3JldHVybmluZyc7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaWYgKCFjIHx8IGMuZGVsaXZlcmVkIHx8ICF0aGlzLmNvdHRhZ2VzLmluY2x1ZGVzKGMpKSB7XG4gICAgICAgICAgICBjID0gdGhpcy5maW5kTmVhcmVzdFRhcmdldENvdHRhZ2UoZWxmLngsIGVsZi55KTtcbiAgICAgICAgICAgIGVsZi50YXJnZXRDb3R0YWdlID0gYztcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKCFjKSB7XG4gICAgICAgICAgICBnLmVsZkNhcnJpZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIGcuZWxmQ2xhaW1lZCA9IGZhbHNlO1xuICAgICAgICAgICAgZWxmLnRhcmdldEdpZnQgPSBudWxsO1xuICAgICAgICAgICAgZWxmLmNvb2xkb3duID0gNC4wO1xuICAgICAgICAgICAgZWxmLnN0YXRlID0gJ3JldHVybmluZyc7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGNvbnN0IG1vdXRoID0gdGhpcy5nZXRDaGltbmV5TW91dGgoYyk7XG4gICAgICAgICAgICBkZXNpcmVkWCA9IG1vdXRoLng7XG4gICAgICAgICAgICBkZXNpcmVkWSA9IG1vdXRoLnkgLSAxMiAqIHRoaXMucztcbiAgICAgICAgICAgIG1vdmVTcGVlZCA9IE1hdGgubWF4KDg2MCAqIHRoaXMucywgZWZmZWN0aXZlU3BlZWQgKiAxLjQ1KTtcbiAgICAgICAgICAgIHRoaXMuc3RlZXJFbGZUb3dhcmQoZWxmLCBkZXNpcmVkWCwgZGVzaXJlZFksIG1vdmVTcGVlZCwgZHQpO1xuXG4gICAgICAgICAgICAvLyBLZWVwIGNhcnJpZWQgZ2lmdCB0dWNrZWQgcmlnaHQgaW4gZnJvbnQgb2YgdGhlIGVsZlxuICAgICAgICAgICAgY29uc3QgZmFjaW5nRGlyID0gZWxmLnZ4IDwgLTMwID8gLTEgOiAxO1xuICAgICAgICAgICAgZy5zcHJpdGUuc2V0UG9zaXRpb24oZWxmLnggKyBmYWNpbmdEaXIgKiAxNiAqIHRoaXMucywgZWxmLnkgKyA4ICogdGhpcy5zKTtcblxuICAgICAgICAgICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oZWxmLngsIGVsZi55LCBkZXNpcmVkWCwgZGVzaXJlZFkpO1xuICAgICAgICAgICAgaWYgKGRpc3QgPD0gMzQgKiB0aGlzLnMpIHtcbiAgICAgICAgICAgICAgdGhpcy5oYW5kbGVHaWZ0RGVsaXZlcmVkKGMsIG1vdXRoLngsIG1vdXRoLnkpO1xuICAgICAgICAgICAgICB0aGlzLmVsZkFzc2lzdHMgKz0gMTtcbiAgICAgICAgICAgICAgdGhpcy5zcGF3bkJ1cnN0KG1vdXRoLngsIG1vdXRoLnkgLSAxMCAqIHRoaXMucywgMTQsIFsweDliZmZkNiwgMHhmZmQ0NjYsIDB4ZmZmZmZmXSwgMTY1KTtcbiAgICAgICAgICAgICAgZy5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgY29uc3QgZ0lkeCA9IHRoaXMuZ2lmdHMuaW5kZXhPZihnKTtcbiAgICAgICAgICAgICAgaWYgKGdJZHggIT09IC0xKSB0aGlzLmdpZnRzLnNwbGljZShnSWR4LCAxKTtcbiAgICAgICAgICAgICAgZy5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICAgICAgICBlbGYudGFyZ2V0R2lmdCA9IG51bGw7XG4gICAgICAgICAgICAgIGVsZi50YXJnZXRDb3R0YWdlID0gbnVsbDtcbiAgICAgICAgICAgICAgZWxmLmNvb2xkb3duID0gNi41O1xuICAgICAgICAgICAgICBlbGYuc3RhdGUgPSAncmV0dXJuaW5nJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZWxmLnN0YXRlID09PSAnZmV0Y2hpbmdfcG93ZXJ1cCcpIHtcbiAgICAgICAgY29uc3QgcCA9IGVsZi50YXJnZXRQb3dlclVwO1xuICAgICAgICBjb25zdCBwSWR4ID0gcCA/IHRoaXMucG93ZXJ1cHMuaW5kZXhPZihwKSA6IC0xO1xuICAgICAgICBpZiAoIXAgfHwgcElkeCA9PT0gLTEpIHtcbiAgICAgICAgICBlbGYudGFyZ2V0UG93ZXJVcCA9IG51bGw7XG4gICAgICAgICAgZWxmLnN0YXRlID0gJ3JldHVybmluZyc7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgZGVzaXJlZFggPSBwLnNwcml0ZS54O1xuICAgICAgICAgIGRlc2lyZWRZID0gcC5zcHJpdGUueTtcbiAgICAgICAgICBtb3ZlU3BlZWQgPSA3OTAgKiB0aGlzLnM7XG4gICAgICAgICAgdGhpcy5zdGVlckVsZlRvd2FyZChlbGYsIGRlc2lyZWRYLCBkZXNpcmVkWSwgbW92ZVNwZWVkLCBkdCk7XG5cbiAgICAgICAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihlbGYueCwgZWxmLnksIGRlc2lyZWRYLCBkZXNpcmVkWSk7XG4gICAgICAgICAgaWYgKGRpc3QgPD0gNDAgKiB0aGlzLnMpIHtcbiAgICAgICAgICAgIHRoaXMuY29sbGVjdFBvd2VyVXAocCwgcElkeCwgdHJ1ZSk7XG4gICAgICAgICAgICB0aGlzLmVsZkFzc2lzdHMgKz0gMTtcbiAgICAgICAgICAgIGVsZi50YXJnZXRQb3dlclVwID0gbnVsbDtcbiAgICAgICAgICAgIGVsZi5jb29sZG93biA9IDYuNTtcbiAgICAgICAgICAgIGVsZi5zdGF0ZSA9ICdyZXR1cm5pbmcnO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChlbGYuc3RhdGUgPT09ICdyZXR1cm5pbmcnKSB7XG4gICAgICAgIG1vdmVTcGVlZCA9IDcwMCAqIHRoaXMucztcbiAgICAgICAgdGhpcy5zdGVlckVsZlRvd2FyZChlbGYsIGZvcm1hdGlvblgsIGZvcm1hdGlvblksIG1vdmVTcGVlZCwgZHQpO1xuICAgICAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihlbGYueCwgZWxmLnksIGZvcm1hdGlvblgsIGZvcm1hdGlvblkpO1xuICAgICAgICBpZiAoZGlzdCA8PSAyNCAqIHRoaXMucykge1xuICAgICAgICAgIGVsZi5zdGF0ZSA9ICdmb3JtYXRpb24nO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFN5bmMgZWxmIHNwcml0ZSB2aXN1YWxzLCBwbGF5ZnVsIHdpbmcgZmx1dHRlciAmIGZhaXJ5LWR1c3QgdHJhaWxcbiAgICAgIGNvbnN0IGlzRGFydGluZyA9IGVsZi5zdGF0ZSAhPT0gJ2Zvcm1hdGlvbic7XG4gICAgICBjb25zdCBmbHV0dGVyID0gMSArIE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiAoaXNEYXJ0aW5nID8gMjQgOiAxNCkgKyBlbGYucGhhc2UpICogMC4wNjtcbiAgICAgIGNvbnN0IGZsaXBMZWZ0ID0gaXNEYXJ0aW5nICYmIGVsZi52eCA8IC00MDtcbiAgICAgIGNvbnN0IHRpbHQgPSBQaGFzZXIuTWF0aC5DbGFtcChlbGYudnkgLyAoNjUwICogdGhpcy5zKSwgLTAuMzIsIDAuMzIpICogKGZsaXBMZWZ0ID8gLTEgOiAxKTtcblxuICAgICAgZWxmLnNwcml0ZVxuICAgICAgICAuc2V0UG9zaXRpb24oZWxmLngsIGVsZi55KVxuICAgICAgICAuc2V0U2NhbGUoYmFzZVNjYWxlLCBiYXNlU2NhbGUgKiBmbHV0dGVyKVxuICAgICAgICAuc2V0RmxpcFgoZmxpcExlZnQpXG4gICAgICAgIC5zZXRSb3RhdGlvbihQaGFzZXIuTWF0aC5MaW5lYXIoZWxmLnNwcml0ZS5yb3RhdGlvbiwgdGlsdCwgTWF0aC5taW4oMSwgZHQgKiAxNCkpKTtcblxuICAgICAgZWxmLmdsb3dcbiAgICAgICAgLnNldFBvc2l0aW9uKGVsZi54LCBlbGYueSlcbiAgICAgICAgLnNldFNjYWxlKChpc0RhcnRpbmcgfHwgdHVyYm9BY3RpdmUgPyAwLjU2IDogMC40KSAqIHRoaXMucylcbiAgICAgICAgLnNldEFscGhhKGlzRGFydGluZyB8fCB0dXJib0FjdGl2ZSA/IDAuNjUgOiAwLjM4KTtcblxuICAgICAgLy8gQ3V0ZSBmYWlyeS1kdXN0IHNwYXJrbGVzIGJlaGluZCBoZWxwZXIgZWxmXG4gICAgICBlbGYudHJhaWxUaW1lciAtPSBkdDtcbiAgICAgIGlmIChlbGYudHJhaWxUaW1lciA8PSAwICYmIHRoaXMucGFydGljbGVzLmxlbmd0aCA8IDI2MCkge1xuICAgICAgICBlbGYudHJhaWxUaW1lciA9IGlzRGFydGluZyA/IDAuMDI1IDogdHVyYm9BY3RpdmUgPyAwLjA0IDogMC4xMTtcbiAgICAgICAgY29uc3Qgc3ByID0gdGhpcy5hZGRcbiAgICAgICAgICAuaW1hZ2UoXG4gICAgICAgICAgICBlbGYueCAtIChmbGlwTGVmdCA/IC0xNCA6IDE0KSAqIHRoaXMucyxcbiAgICAgICAgICAgIGVsZi55ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTAgKiB0aGlzLnMsXG4gICAgICAgICAgICAndGV4X3NwYXJrbGUnLFxuICAgICAgICAgIClcbiAgICAgICAgICAuc2V0RGVwdGgoMTYpXG4gICAgICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpXG4gICAgICAgICAgLnNldFRpbnQodHVyYm9BY3RpdmUgPyAweGZmZDQ2NiA6IGVsZi50ZXh0dXJlS2V5ID09PSAnaGVscGVyX2VsZl9hJyA/IDB4OWJmZmQ2IDogMHhmZmU0OGEpXG4gICAgICAgICAgLnNldFNjYWxlKCgoaXNEYXJ0aW5nID8gMC4yOCA6IDAuMTgpICsgTWF0aC5yYW5kb20oKSAqIDAuMTYpICogdGhpcy5zKTtcblxuICAgICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgICBzcHJpdGU6IHNwcixcbiAgICAgICAgICB2eDogLWVmZmVjdGl2ZVNwZWVkICogMC4zNSArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDI4ICogdGhpcy5zLFxuICAgICAgICAgIHZ5OiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAyOCAqIHRoaXMucyxcbiAgICAgICAgICBsaWZlOiAwLFxuICAgICAgICAgIG1heExpZmU6IGlzRGFydGluZyA/IDAuMzIgOiAwLjI4LFxuICAgICAgICAgIHN0YXJ0U2NhbGU6IHNwci5zY2FsZVgsXG4gICAgICAgICAgZW5kU2NhbGU6IDAuMDIsXG4gICAgICAgICAgZ3Jhdml0eTogMCxcbiAgICAgICAgICBzcGluOiA1LFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0ZWVyRWxmVG93YXJkKFxuICAgIGVsZjogSGVscGVyRWxmRW50aXR5LFxuICAgIHR4OiBudW1iZXIsXG4gICAgdHk6IG51bWJlcixcbiAgICBzcGVlZDogbnVtYmVyLFxuICAgIGR0OiBudW1iZXIsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGR4ID0gdHggLSBlbGYueDtcbiAgICBjb25zdCBkeSA9IHR5IC0gZWxmLnk7XG4gICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICBpZiAoZGlzdCA8IDAuMDAxKSByZXR1cm47XG4gICAgY29uc3Qgc3RlcCA9IE1hdGgubWluKGRpc3QsIHNwZWVkICogZHQpO1xuICAgIGNvbnN0IG54ID0gZHggLyBkaXN0O1xuICAgIGNvbnN0IG55ID0gZHkgLyBkaXN0O1xuICAgIGVsZi52eCA9IG54ICogc3BlZWQ7XG4gICAgZWxmLnZ5ID0gbnkgKiBzcGVlZDtcbiAgICBlbGYueCArPSBueCAqIHN0ZXA7XG4gICAgZWxmLnkgKz0gbnkgKiBzdGVwO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3U3F1YWxsVm9ydGV4KGg6IEhhemFyZEVudGl0eSk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSBoLnZmeDtcbiAgICBpZiAoIWcpIHJldHVybjtcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBjb25zdCByID0gaC52b3J0ZXhSYWRpdXMgPz8gMTE4ICogdGhpcy5zO1xuICAgIGNvbnN0IHNwaW4gPSB0aGlzLnNpbUNsb2NrICogNC4yICogKGguc3BpbkRpciA/PyAxKSArIGgucGhhc2U7XG5cbiAgICAvLyBTb2Z0IGZyb3N0eSBhdXJhIGZpbGwgaW5kaWNhdGluZyB0aGUgcHVsbC9idWZmZXQgem9uZVxuICAgIGcuZmlsbFN0eWxlKDB4OWJlN2ZmLCAwLjExKTtcbiAgICBnLmZpbGxDaXJjbGUoaC54LCBoLnksIHIpO1xuICAgIGcubGluZVN0eWxlKDIgKiB0aGlzLnMsIDB4YzdmMmZmLCAwLjM4KTtcbiAgICBnLnN0cm9rZUNpcmNsZShoLngsIGgueSwgcik7XG5cbiAgICAvLyBUaHJlZSByb3RhdGluZyBzd2lybGluZyB3aW5kIGFyY3NcbiAgICBmb3IgKGxldCBrID0gMDsgayA8IDM7IGsrKykge1xuICAgICAgY29uc3QgYTAgPSBzcGluICsgKGsgKiBNYXRoLlBJICogMikgLyAzO1xuICAgICAgZy5saW5lU3R5bGUoMy4yICogdGhpcy5zLCBrID09PSAwID8gMHhmZmZmZmYgOiAweDhiZTRmZiwgMC42NSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5hcmMoaC54LCBoLnksIHIgKiAwLjc4LCBhMCwgYTAgKyAxLjE1LCBmYWxzZSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgZy5saW5lU3R5bGUoMi40ICogdGhpcy5zLCAweGVhZjhmZiwgMC41NSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5hcmMoaC54LCBoLnksIHIgKiAwLjQ4LCBhMCArIDAuNSwgYTAgKyAxLjg1LCBmYWxzZSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdJY3lXaW5kKGg6IEhhemFyZEVudGl0eSk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSBoLnZmeDtcbiAgICBpZiAoIWcpIHJldHVybjtcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBjb25zdCBkaXIgPSBoLndpbmREaXIgPz8gJ2JhY2snO1xuICAgIGNvbnN0IHJ4ID0gaC5oaXRSYWRpdXNYO1xuICAgIGNvbnN0IHJ5ID0gaC5oaXRSYWRpdXNZO1xuICAgIGNvbnN0IHgwID0gaC54IC0gcng7XG4gICAgY29uc3QgeTAgPSBoLnkgLSByeTtcbiAgICBjb25zdCB3ID0gcnggKiAyO1xuICAgIGNvbnN0IGhndCA9IHJ5ICogMjtcblxuICAgIC8vIFRyYW5zbHVjZW50IGljeS1jeWFuIHdpbmQgY29ycmlkb3IgYmFja2Ryb3BcbiAgICBnLmZpbGxTdHlsZSgweDZhZDRmZiwgMC4xNik7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoeDAsIHkwLCB3LCBoZ3QsIDE4ICogdGhpcy5zKTtcbiAgICBnLmxpbmVTdHlsZSgyICogdGhpcy5zLCAweGI4ZjFmZiwgMC40NSk7XG4gICAgZy5zdHJva2VSb3VuZGVkUmVjdCh4MCwgeTAsIHcsIGhndCwgMTggKiB0aGlzLnMpO1xuXG4gICAgLy8gQW5pbWF0ZWQgYmxvd2luZyBmcm9zdCBzdHJlYWtzICYgZGlyZWN0aW9uYWwgY2hldnJvbnNcbiAgICBjb25zdCBwaGFzZSA9ICh0aGlzLnNpbUNsb2NrICogMi42ICsgaC5waGFzZSkgJSAxO1xuICAgIGlmIChkaXIgPT09ICd1cCcgfHwgZGlyID09PSAnZG93bicpIHtcbiAgICAgIGNvbnN0IHNpZ24gPSBkaXIgPT09ICd1cCcgPyAtMSA6IDE7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDU7IGkrKykge1xuICAgICAgICBjb25zdCBzeCA9IHgwICsgKChpICsgMC41KSAvIDUpICogdztcbiAgICAgICAgY29uc3QgdCA9IChwaGFzZSArIGkgKiAwLjIxKSAlIDE7XG4gICAgICAgIGNvbnN0IHN5ID0gZGlyID09PSAndXAnID8geTAgKyBoZ3QgLSB0ICogaGd0IDogeTAgKyB0ICogaGd0O1xuICAgICAgICBjb25zdCBzdHJlYWtMZW4gPSAzMCAqIHRoaXMucztcbiAgICAgICAgZy5saW5lU3R5bGUoMi40ICogdGhpcy5zLCBpICUgMiA9PT0gMCA/IDB4ZmZmZmZmIDogMHg4YmU5ZmYsIDAuNzIgKiBNYXRoLnNpbih0ICogTWF0aC5QSSkpO1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhzeCwgc3kpO1xuICAgICAgICBnLmxpbmVUbyhzeCwgc3kgKyBzaWduICogc3RyZWFrTGVuKTtcbiAgICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgICAvLyBUaHJlZSBnbG93aW5nIGRpcmVjdGlvbmFsIGNoZXZyb25zXG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IDM7IGMrKykge1xuICAgICAgICBjb25zdCB0ID0gKHBoYXNlICsgYyAvIDMpICUgMTtcbiAgICAgICAgY29uc3QgY3kgPSBkaXIgPT09ICd1cCcgPyB5MCArIGhndCAtIDE0ICogdGhpcy5zIC0gdCAqIChoZ3QgLSAyOCAqIHRoaXMucykgOiB5MCArIDE0ICogdGhpcy5zICsgdCAqIChoZ3QgLSAyOCAqIHRoaXMucyk7XG4gICAgICAgIGNvbnN0IGFscGhhID0gMC44NSAqIE1hdGguc2luKHQgKiBNYXRoLlBJKTtcbiAgICAgICAgY29uc3QgY2hldlcgPSAxNiAqIHRoaXMucztcbiAgICAgICAgY29uc3QgY2hldkggPSAxMCAqIHRoaXMucyAqIHNpZ247XG4gICAgICAgIGcubGluZVN0eWxlKDMuMiAqIHRoaXMucywgMHhlOGZiZmYsIGFscGhhKTtcbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgZy5tb3ZlVG8oaC54IC0gY2hldlcsIGN5IC0gY2hldkgpO1xuICAgICAgICBnLmxpbmVUbyhoLngsIGN5ICsgY2hldkggKiAwLjQpO1xuICAgICAgICBnLmxpbmVUbyhoLnggKyBjaGV2VywgY3kgLSBjaGV2SCk7XG4gICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAvLyAnYmFjaycgaGVhZHdpbmQgamV0IGJsb3dpbmcgc3Ryb25nbHkgcmlnaHQtdG8tbGVmdFxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCA1OyBpKyspIHtcbiAgICAgICAgY29uc3Qgc3kgPSB5MCArICgoaSArIDAuNSkgLyA1KSAqIGhndDtcbiAgICAgICAgY29uc3QgdCA9IChwaGFzZSArIGkgKiAwLjE5KSAlIDE7XG4gICAgICAgIGNvbnN0IHN4ID0geDAgKyB3IC0gdCAqIHc7XG4gICAgICAgIGNvbnN0IHN0cmVha0xlbiA9IDM2ICogdGhpcy5zO1xuICAgICAgICBnLmxpbmVTdHlsZSgyLjQgKiB0aGlzLnMsIGkgJSAyID09PSAwID8gMHhmZmZmZmYgOiAweDhiZTlmZiwgMC43NSAqIE1hdGguc2luKHQgKiBNYXRoLlBJKSk7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGcubW92ZVRvKHN4LCBzeSk7XG4gICAgICAgIGcubGluZVRvKHN4IC0gc3RyZWFrTGVuLCBzeSk7XG4gICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgICAgLy8gVGhyZWUgbGVmdHdhcmQgY2hldnJvbnNcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgMzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHQgPSAocGhhc2UgKyBjIC8gMykgJSAxO1xuICAgICAgICBjb25zdCBjeCA9IHgwICsgdyAtIDE2ICogdGhpcy5zIC0gdCAqICh3IC0gMzIgKiB0aGlzLnMpO1xuICAgICAgICBjb25zdCBhbHBoYSA9IDAuODggKiBNYXRoLnNpbih0ICogTWF0aC5QSSk7XG4gICAgICAgIGNvbnN0IGNoZXZXID0gMTAgKiB0aGlzLnM7XG4gICAgICAgIGNvbnN0IGNoZXZIID0gMTUgKiB0aGlzLnM7XG4gICAgICAgIGcubGluZVN0eWxlKDMuMiAqIHRoaXMucywgMHhlOGZiZmYsIGFscGhhKTtcbiAgICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgICAgZy5tb3ZlVG8oY3ggKyBjaGV2VywgaC55IC0gY2hldkgpO1xuICAgICAgICBnLmxpbmVUbyhjeCAtIGNoZXZXICogMC40LCBoLnkpO1xuICAgICAgICBnLmxpbmVUbyhjeCArIGNoZXZXLCBoLnkgKyBjaGV2SCk7XG4gICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZGVzdHJveUhhemFyZChoOiBIYXphcmRFbnRpdHksIGlkeDogbnVtYmVyKTogdm9pZCB7XG4gICAgaC5zcHJpdGU/LmRlc3Ryb3koKTtcbiAgICBoLnZmeD8uZGVzdHJveSgpO1xuICAgIHRoaXMuaGF6YXJkcy5zcGxpY2UoaWR4LCAxKTtcbiAgfVxuXG4gIHByaXZhdGUgc21hc2hIYXphcmQoaDogSGF6YXJkRW50aXR5LCBpZHg6IG51bWJlciwgaHg6IG51bWJlciwgaHk6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuaGF6YXJkc1NtYXNoZWQgKz0gMTtcbiAgICBjb25zdCBib251cyA9IDEwMDtcbiAgICB0aGlzLnNjb3JlICs9IGJvbnVzO1xuICAgIGlmICh0aGlzLnNjb3JlID4gdGhpcy5oaWdoU2NvcmUpIHtcbiAgICAgIHRoaXMuaGlnaFNjb3JlID0gdGhpcy5zY29yZTtcbiAgICAgIHZvaWQgcGVyc2lzdEhpZ2hTY29yZSh0aGlzLmhpZ2hTY29yZSk7XG4gICAgfVxuXG4gICAgY29uc3QgbGFiZWwgPSBoLnR5cGUgPT09ICd3aW5kJyA/IGArJHtib251c30gV0lORCBTTUFTSCFgIDogYCske2JvbnVzfSBUVVJCTyBTTUFTSCFgO1xuICAgIHRoaXMuc3Bhd25CdXJzdChoeCwgaHksIDIyLCBbMHhmZmUyN2EsIDB4ZmY5ZjJlLCAweDliZjZmZiwgMHhmZmZmZmZdLCAyMzApO1xuICAgIHRoaXMuc2hvY2t3YXZlcy5wdXNoKHtcbiAgICAgIHg6IGh4LFxuICAgICAgeTogaHksXG4gICAgICByYWRpdXM6IDE0ICogdGhpcy5zLFxuICAgICAgbWF4UmFkaXVzOiA5MiAqIHRoaXMucyxcbiAgICAgIGxpZmU6IDAsXG4gICAgICBtYXhMaWZlOiAwLjMyLFxuICAgICAgY29sb3I6IDB4ZmZlMjdhLFxuICAgIH0pO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoaHgsIGh5IC0gMjIgKiB0aGlzLnMsIGxhYmVsLCAnI2ZmZTI3YScsIDIzKTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxMTAsIDAuMDA3KTtcbiAgICBmZXN0aXZlQXVkaW8ucGxheVR1cmJvU21hc2goKTtcbiAgICBuYXZpZ2F0b3IudmlicmF0ZT8uKDIwKTtcblxuICAgIHRoaXMuZGVzdHJveUhhemFyZChoLCBpZHgpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVIYXphcmRzKGR0OiBudW1iZXIsIGVmZmVjdGl2ZVNwZWVkOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzbGVpZ2hSeCA9IDQ2ICogdGhpcy5zO1xuICAgIGNvbnN0IHNsZWlnaFJ5ID0gMjIgKiB0aGlzLnM7XG4gICAgdGhpcy5hY3RpdmVXaW5kID0gbnVsbDtcblxuICAgIGZvciAobGV0IGkgPSB0aGlzLmhhemFyZHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGggPSB0aGlzLmhhemFyZHNbaV07XG4gICAgICBoLnggLT0gZWZmZWN0aXZlU3BlZWQgKiBoLnNwZWVkTXVsdCAqIGR0O1xuXG4gICAgICBpZiAoaC5ib2JBbXAgPiAwKSB7XG4gICAgICAgIGgueSA9IGguYmFzZVkgKyBNYXRoLnNpbih0aGlzLnNpbUNsb2NrICogMi41ICsgaC5waGFzZSkgKiBoLmJvYkFtcDtcbiAgICAgIH1cblxuICAgICAgaWYgKGguc3ByaXRlKSB7XG4gICAgICAgIGguc3ByaXRlLnNldFBvc2l0aW9uKGgueCwgaC55KTtcbiAgICAgIH1cblxuICAgICAgaWYgKGgudHlwZSA9PT0gJ3NxdWFsbCcpIHtcbiAgICAgICAgaWYgKGguc3ByaXRlKSB7XG4gICAgICAgICAgaC5zcHJpdGUucm90YXRpb24gKz0gKGguc3BpbkRpciA/PyAxKSAqIDUuMiAqIGR0O1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuZHJhd1NxdWFsbFZvcnRleChoKTtcblxuICAgICAgICAvLyBFbWl0IG9yYml0aW5nIGZyb3N0IGZsYWtlIGFyb3VuZCB2b3J0ZXhcbiAgICAgICAgaC5mcm9zdFRpbWVyID0gKGguZnJvc3RUaW1lciA/PyAwKSAtIGR0O1xuICAgICAgICBpZiAoaC5mcm9zdFRpbWVyIDw9IDApIHtcbiAgICAgICAgICBoLmZyb3N0VGltZXIgPSAwLjA5O1xuICAgICAgICAgIGNvbnN0IGFuZyA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICAgICAgICBjb25zdCByYWQgPSAoaC52b3J0ZXhSYWRpdXMgPz8gMTEwICogdGhpcy5zKSAqICgwLjQ1ICsgTWF0aC5yYW5kb20oKSAqIDAuNDUpO1xuICAgICAgICAgIGNvbnN0IHNwciA9IHRoaXMuYWRkXG4gICAgICAgICAgICAuaW1hZ2UoaC54ICsgTWF0aC5jb3MoYW5nKSAqIHJhZCwgaC55ICsgTWF0aC5zaW4oYW5nKSAqIHJhZCwgJ3RleF9zbm93JylcbiAgICAgICAgICAgIC5zZXREZXB0aCgxNilcbiAgICAgICAgICAgIC5zZXRUaW50KDB4ZDZmNmZmKVxuICAgICAgICAgICAgLnNldFNjYWxlKCgwLjU1ICsgTWF0aC5yYW5kb20oKSAqIDAuNDUpICogdGhpcy5zKTtcbiAgICAgICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgICAgIHNwcml0ZTogc3ByLFxuICAgICAgICAgICAgdng6IC1NYXRoLnNpbihhbmcpICogOTAgKiAoaC5zcGluRGlyID8/IDEpICogdGhpcy5zIC0gZWZmZWN0aXZlU3BlZWQgKiAwLjQsXG4gICAgICAgICAgICB2eTogTWF0aC5jb3MoYW5nKSAqIDkwICogKGguc3BpbkRpciA/PyAxKSAqIHRoaXMucyxcbiAgICAgICAgICAgIGxpZmU6IDAsXG4gICAgICAgICAgICBtYXhMaWZlOiAwLjQ1LFxuICAgICAgICAgICAgc3RhcnRTY2FsZTogc3ByLnNjYWxlWCxcbiAgICAgICAgICAgIGVuZFNjYWxlOiAwLjA4LFxuICAgICAgICAgICAgZ3Jhdml0eTogMCxcbiAgICAgICAgICAgIHNwaW46IDQsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoaC50eXBlID09PSAnd2luZCcpIHtcbiAgICAgICAgdGhpcy5kcmF3SWN5V2luZChoKTtcblxuICAgICAgICAvLyBFbWl0IHN1YnRsZSBkaXJlY3Rpb25hbCBmcm9zdCBwYXJ0aWNsZXMgaW5zaWRlIHRoZSB3aW5kIGNvcnJpZG9yXG4gICAgICAgIGguZnJvc3RUaW1lciA9IChoLmZyb3N0VGltZXIgPz8gMCkgLSBkdDtcbiAgICAgICAgaWYgKGguZnJvc3RUaW1lciA8PSAwKSB7XG4gICAgICAgICAgaC5mcm9zdFRpbWVyID0gMC4wNztcbiAgICAgICAgICBjb25zdCBweCA9IGgueCArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaC5oaXRSYWRpdXNYICogMC44O1xuICAgICAgICAgIGNvbnN0IHB5ID0gaC55ICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBoLmhpdFJhZGl1c1kgKiAwLjg7XG4gICAgICAgICAgY29uc3Qgc3ByID0gdGhpcy5hZGRcbiAgICAgICAgICAgIC5pbWFnZShweCwgcHksICd0ZXhfc25vdycpXG4gICAgICAgICAgICAuc2V0RGVwdGgoMTYpXG4gICAgICAgICAgICAuc2V0VGludCgweGI4ZjFmZilcbiAgICAgICAgICAgIC5zZXRTY2FsZSgoMC40NSArIE1hdGgucmFuZG9tKCkgKiAwLjQpICogdGhpcy5zKTtcbiAgICAgICAgICBjb25zdCB3dnggPSBoLndpbmREaXIgPT09ICdiYWNrJyA/IC0zNjAgKiB0aGlzLnMgOiAtZWZmZWN0aXZlU3BlZWQgKiAwLjY7XG4gICAgICAgICAgY29uc3Qgd3Z5ID1cbiAgICAgICAgICAgIGgud2luZERpciA9PT0gJ3VwJyA/IC0yNjAgKiB0aGlzLnMgOiBoLndpbmREaXIgPT09ICdkb3duJyA/IDI2MCAqIHRoaXMucyA6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDQwO1xuICAgICAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICAgICAgc3ByaXRlOiBzcHIsXG4gICAgICAgICAgICB2eDogd3Z4LFxuICAgICAgICAgICAgdnk6IHd2eSxcbiAgICAgICAgICAgIGxpZmU6IDAsXG4gICAgICAgICAgICBtYXhMaWZlOiAwLjM4LFxuICAgICAgICAgICAgc3RhcnRTY2FsZTogc3ByLnNjYWxlWCxcbiAgICAgICAgICAgIGVuZFNjYWxlOiAwLjA1LFxuICAgICAgICAgICAgZ3Jhdml0eTogMCxcbiAgICAgICAgICAgIHNwaW46IDAsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3QgaHggPSBoLng7XG4gICAgICBjb25zdCBoeSA9IGgueSArIGgub2Zmc2V0WTtcbiAgICAgIGNvbnN0IGR4ID0gTWF0aC5hYnModGhpcy5jdXJyZW50U2xlaWdoWCAtIGh4KTtcbiAgICAgIGNvbnN0IGR5ID0gTWF0aC5hYnModGhpcy5zbGVpZ2hZIC0gaHkpO1xuXG4gICAgICAvLyAtLS0gSUNZIFdJTkQgR1VTVCBJTlRFUkFDVElPTiAtLS1cbiAgICAgIGlmIChoLnR5cGUgPT09ICd3aW5kJykge1xuICAgICAgICBpZiAoZHggPCBzbGVpZ2hSeCArIGguaGl0UmFkaXVzWCAmJiBkeSA8IHNsZWlnaFJ5ICsgaC5oaXRSYWRpdXNZKSB7XG4gICAgICAgICAgaWYgKHRoaXMudHVyYm9SZW1haW5pbmcgPiAwKSB7XG4gICAgICAgICAgICB0aGlzLnNtYXNoSGF6YXJkKGgsIGksIGh4LCBoeSk7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICB9IGVsc2UgaWYgKHRoaXMuc2hpZWxkUmVtYWluaW5nID4gMCkge1xuICAgICAgICAgICAgdGhpcy5zY29yZSArPSA1MDtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25CdXJzdChoeCwgaHksIDE2LCBbMHg3MGU1ZmYsIDB4ZmZmZmZmLCAweGZmZDQ2Nl0sIDE4NSk7XG4gICAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGh4LCBoeSAtIDIwICogdGhpcy5zLCAnKzUwIFNISUVMRCEnLCAnIzgwZThmZicsIDIxKTtcbiAgICAgICAgICAgIGZlc3RpdmVBdWRpby5wbGF5U2hpZWxkQmFzaCgpO1xuICAgICAgICAgICAgdGhpcy5kZXN0cm95SGF6YXJkKGgsIGkpO1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGNvbnN0IGRpciA9IGgud2luZERpciA/PyAnYmFjayc7XG4gICAgICAgICAgICB0aGlzLmFjdGl2ZVdpbmQgPSBkaXI7XG4gICAgICAgICAgICBpZiAoZGlyID09PSAndXAnKSB7XG4gICAgICAgICAgICAgIHRoaXMuc2xlaWdoVnkgLT0gNzIwICogdGhpcy5zICogZHQ7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGRpciA9PT0gJ2Rvd24nKSB7XG4gICAgICAgICAgICAgIHRoaXMuc2xlaWdoVnkgKz0gNzIwICogdGhpcy5zICogZHQ7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICB0aGlzLnNsZWlnaFdpbmRPZmZzZXRYID0gTWF0aC5tYXgoLTY0ICogdGhpcy5zLCB0aGlzLnNsZWlnaFdpbmRPZmZzZXRYIC0gMjEwICogdGhpcy5zICogZHQpO1xuICAgICAgICAgICAgICB0aGlzLnNsZWlnaFZ5ICs9IE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiAxOCkgKiAxODAgKiB0aGlzLnMgKiBkdDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICghaC5idWZmZXROb3RpZmllZCkge1xuICAgICAgICAgICAgICBoLmJ1ZmZldE5vdGlmaWVkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgY29uc3QgY2FsbG91dCA9XG4gICAgICAgICAgICAgICAgZGlyID09PSAndXAnID8gJ0lDWSBVUERSQUZUIScgOiBkaXIgPT09ICdkb3duJyA/ICdJQ1kgRE9XTkRSQUZUIScgOiAnSUNZIEhFQURXSU5EISc7XG4gICAgICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQodGhpcy5jdXJyZW50U2xlaWdoWCwgdGhpcy5zbGVpZ2hZIC0gNDAgKiB0aGlzLnMsIGNhbGxvdXQsICcjOWJmNmZmJywgMTkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRoaXMud2luZEF1ZGlvQ29vbGRvd24gPD0gMCkge1xuICAgICAgICAgICAgICBmZXN0aXZlQXVkaW8ucGxheVdpbmRHdXN0KCk7XG4gICAgICAgICAgICAgIHRoaXMud2luZEF1ZGlvQ29vbGRvd24gPSAwLjY1O1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChoLnggPCAtMTkwICogdGhpcy5zKSB7XG4gICAgICAgICAgdGhpcy5kZXN0cm95SGF6YXJkKGgsIGkpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICAvLyAtLS0gU1dJUkxJTkcgU05PVyBTUVVBTEwgT1VURVIgVk9SVEVYIEZJRUxEIC0tLVxuICAgICAgaWYgKGgudHlwZSA9PT0gJ3NxdWFsbCcpIHtcbiAgICAgICAgY29uc3Qgdm9ydGV4UiA9IGgudm9ydGV4UmFkaXVzID8/IDExOCAqIHRoaXMucztcbiAgICAgICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4odGhpcy5jdXJyZW50U2xlaWdoWCwgdGhpcy5zbGVpZ2hZLCBoeCwgaHkpO1xuICAgICAgICBpZiAodGhpcy50dXJib1JlbWFpbmluZyA+IDAgJiYgZGlzdCA8IHZvcnRleFIgKiAwLjcyKSB7XG4gICAgICAgICAgdGhpcy5zbWFzaEhhemFyZChoLCBpLCBoeCwgaHkpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChkaXN0IDwgdm9ydGV4UiAmJiB0aGlzLnNoaWVsZFJlbWFpbmluZyA8PSAwICYmIHRoaXMudHVyYm9SZW1haW5pbmcgPD0gMCkge1xuICAgICAgICAgIGNvbnN0IHB1bGxTdHJlbmd0aCA9ICgxIC0gZGlzdCAvIHZvcnRleFIpICogNTYwICogdGhpcy5zO1xuICAgICAgICAgIGNvbnN0IGRpclkgPSBoeSA+IHRoaXMuc2xlaWdoWSA/IDEgOiAtMTtcbiAgICAgICAgICBjb25zdCBzd2lybFR1cmJ1bGVuY2UgPSBNYXRoLnNpbih0aGlzLnNpbUNsb2NrICogMTUgKyBoLnBoYXNlKSAqIDM4MCAqIHRoaXMucztcbiAgICAgICAgICB0aGlzLnNsZWlnaFZ5ICs9IChkaXJZICogcHVsbFN0cmVuZ3RoICsgc3dpcmxUdXJidWxlbmNlKSAqIGR0O1xuICAgICAgICAgIHRoaXMuc2xlaWdoLnJvdGF0aW9uICs9IE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiAyMCkgKiAwLjA0O1xuICAgICAgICAgIGlmICghaC5idWZmZXROb3RpZmllZCkge1xuICAgICAgICAgICAgaC5idWZmZXROb3RpZmllZCA9IHRydWU7XG4gICAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHRoaXMuY3VycmVudFNsZWlnaFgsIHRoaXMuc2xlaWdoWSAtIDQwICogdGhpcy5zLCAnU05PVyBTUVVBTEwhJywgJyNjN2YyZmYnLCAxOSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmICh0aGlzLndpbmRBdWRpb0Nvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICAgIGZlc3RpdmVBdWRpby5wbGF5V2luZEd1c3QoKTtcbiAgICAgICAgICAgIHRoaXMud2luZEF1ZGlvQ29vbGRvd24gPSAwLjY1O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyAtLS0gQ09SRSBIQVpBUkQgQ09MTElTSU9OIChTUElSRSwgQkFMTE9PTiwgU1FVQUxMIENPUkUpIC0tLVxuICAgICAgaWYgKGR4IDwgc2xlaWdoUnggKyBoLmhpdFJhZGl1c1ggJiYgZHkgPCBzbGVpZ2hSeSArIGguaGl0UmFkaXVzWSkge1xuICAgICAgICBpZiAodGhpcy50dXJib1JlbWFpbmluZyA+IDApIHtcbiAgICAgICAgICB0aGlzLnNtYXNoSGF6YXJkKGgsIGksIGh4LCBoeSk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5zaGllbGRSZW1haW5pbmcgPiAwKSB7XG4gICAgICAgICAgLy8gU2hpZWxkIGJhc2ghXG4gICAgICAgICAgdGhpcy5zY29yZSArPSA1MDtcbiAgICAgICAgICB0aGlzLnNwYXduQnVyc3QoaHgsIGh5LCAxNiwgWzB4NzBlNWZmLCAweGZmZmZmZiwgMHhmZmQ0NjZdLCAxODUpO1xuICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoaHgsIGh5IC0gMjAgKiB0aGlzLnMsICcrNTAgU0hJRUxEIScsICcjODBlOGZmJywgMjEpO1xuICAgICAgICAgIGZlc3RpdmVBdWRpby5wbGF5U2hpZWxkQmFzaCgpO1xuICAgICAgICAgIHRoaXMuZGVzdHJveUhhemFyZChoLCBpKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfSBlbHNlIGlmICh0aGlzLmludnVsblRpbWVyIDw9IDAgJiYgdGhpcy50dXJib0dyYWNlVGltZXIgPD0gMCkge1xuICAgICAgICAgIHRoaXMuaGFuZGxlUGxheWVySGl0KGh4LCBoeSk7XG4gICAgICAgICAgdGhpcy5kZXN0cm95SGF6YXJkKGgsIGkpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChoLnggPCAtMTYwICogdGhpcy5zKSB7XG4gICAgICAgIHRoaXMuZGVzdHJveUhhemFyZChoLCBpKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVBsYXllckhpdChoeDogbnVtYmVyLCBoeTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5saXZlcyA9IE1hdGgubWF4KDAsIHRoaXMubGl2ZXMgLSAxKTtcbiAgICB0aGlzLmNvbWJvID0gMTtcbiAgICB0aGlzLmludnVsblRpbWVyID0gMS42NTtcbiAgICB0aGlzLmhpdEZsYXNoVGltZXIgPSAwLjI0O1xuXG4gICAgLy8gUGhhc2VyIDQgZmlsbCB0aW50IHNhZmVndWFyZFxuICAgIHRoaXMuc2xlaWdoLnNldFRpbnQoMHhmZjZiNmIpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuRklMTCk7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjAwLCAwLjAxMSk7XG4gICAgdGhpcy5zcGF3bkJ1cnN0KFxuICAgICAgKHRoaXMuY3VycmVudFNsZWlnaFggKyBoeCkgKiAwLjUsXG4gICAgICAodGhpcy5zbGVpZ2hZICsgaHkpICogMC41LFxuICAgICAgMTgsXG4gICAgICBbMHg5OWU2ZmYsIDB4ZmZmZmZmLCAweGZmNmI2Yl0sXG4gICAgICAxOTAsXG4gICAgKTtcbiAgICBmZXN0aXZlQXVkaW8ucGxheUhpdCgpO1xuICAgIG5hdmlnYXRvci52aWJyYXRlPy4oMzUpO1xuXG4gICAgdGhpcy5yZWZyZXNoSHVkKCk7XG5cbiAgICBpZiAodGhpcy5saXZlcyA8PSAwKSB7XG4gICAgICB2b2lkIHRoaXMudHJpZ2dlckdhbWVPdmVyKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjb2xsZWN0UG93ZXJVcChwOiBQb3dlclVwRW50aXR5LCBpZHg6IG51bWJlciwgYnlFbGY6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBweCA9IHAuc3ByaXRlLng7XG4gICAgY29uc3QgcHkgPSBwLnNwcml0ZS55O1xuICAgIGlmIChwLnR5cGUgPT09ICdzaGllbGQnKSB7XG4gICAgICB0aGlzLnNoaWVsZFJlbWFpbmluZyA9IDcuNTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoXG4gICAgICAgIHB4LFxuICAgICAgICBweSAtIDE2ICogdGhpcy5zLFxuICAgICAgICBieUVsZiA/ICdFTEYgU0hJRUxEIScgOiAnU1RBUiBTSElFTEQhJyxcbiAgICAgICAgJyM4MGU4ZmYnLFxuICAgICAgICAyNCxcbiAgICAgICk7XG4gICAgICB0aGlzLnNwYXduQnVyc3QocHgsIHB5LCAyMCwgWzB4NzBlNWZmLCAweGZmZDQ2NiwgMHhmZmZmZmZdLCAxNzUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm11bHRpUmVtYWluaW5nID0gOC41O1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChcbiAgICAgICAgcHgsXG4gICAgICAgIHB5IC0gMTYgKiB0aGlzLnMsXG4gICAgICAgIGJ5RWxmID8gJ0VMRiBNVUxUSS1HSUZUIScgOiAnTVVMVEktR0lGVCB4MyEnLFxuICAgICAgICAnI2ZmZDQ2NicsXG4gICAgICAgIDI0LFxuICAgICAgKTtcbiAgICAgIHRoaXMuc3Bhd25CdXJzdChweCwgcHksIDIwLCBbMHhmZmQ0NjYsIDB4ZmY1ZTYyLCAweDU1ZWZjNF0sIDE3NSk7XG4gICAgfVxuXG4gICAgLy8gUG93ZXItdXBzIGFsc28gdG9wIHVwIFR1cmJvIGNoYXJnZSFcbiAgICBpZiAodGhpcy50dXJib1JlbWFpbmluZyA8PSAwKSB7XG4gICAgICB0aGlzLnR1cmJvQ2hhcmdlID0gTWF0aC5taW4oMTAwLCB0aGlzLnR1cmJvQ2hhcmdlICsgMjUpO1xuICAgIH1cbiAgICBmZXN0aXZlQXVkaW8ucGxheVBvd2VyVXAocC50eXBlKTtcbiAgICBpZiAoYnlFbGYpIHtcbiAgICAgIGZlc3RpdmVBdWRpby5wbGF5RWxmQ2hpbWUoKTtcbiAgICB9XG4gICAgbmF2aWdhdG9yLnZpYnJhdGU/LigxNSk7XG5cbiAgICBwLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgcC5nbG93LmRlc3Ryb3koKTtcbiAgICB0aGlzLnBvd2VydXBzLnNwbGljZShpZHgsIDEpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQb3dlclVwcyhkdDogbnVtYmVyLCBlZmZlY3RpdmVTcGVlZDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY29sbGVjdFJhZGl1cyA9IDU2ICogdGhpcy5zO1xuXG4gICAgZm9yIChsZXQgaSA9IHRoaXMucG93ZXJ1cHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnBvd2VydXBzW2ldO1xuICAgICAgcC5zcHJpdGUueCAtPSBlZmZlY3RpdmVTcGVlZCAqIDAuODggKiBkdDtcbiAgICAgIGNvbnN0IHB5ID0gcC5iYXNlWSArIE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiAzLjYgKyBwLnBoYXNlKSAqIDE0ICogdGhpcy5zO1xuICAgICAgcC5zcHJpdGUueSA9IHB5O1xuICAgICAgcC5nbG93LnNldFBvc2l0aW9uKHAuc3ByaXRlLngsIHB5KTtcbiAgICAgIHAuZ2xvdy5zZXRTY2FsZSgoMC43MiArIE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiA2ICsgcC5waGFzZSkgKiAwLjE0KSAqIHRoaXMucyk7XG5cbiAgICAgIC8vIFNsaWdodCBtYWduZXQgcHVsbCB0b3dhcmQgc2xlaWdoIHdoZW4gU3RhciBTaGllbGQgaXMgYWN0aXZlXG4gICAgICBpZiAodGhpcy5zaGllbGRSZW1haW5pbmcgPiAwKSB7XG4gICAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMuY3VycmVudFNsZWlnaFgsIHRoaXMuc2xlaWdoWSwgcC5zcHJpdGUueCwgcHkpO1xuICAgICAgICBpZiAoZCA8IDE3MCAqIHRoaXMucykge1xuICAgICAgICAgIHAuc3ByaXRlLnggPSBQaGFzZXIuTWF0aC5MaW5lYXIocC5zcHJpdGUueCwgdGhpcy5jdXJyZW50U2xlaWdoWCwgTWF0aC5taW4oMSwgZHQgKiA2KSk7XG4gICAgICAgICAgcC5iYXNlWSA9IFBoYXNlci5NYXRoLkxpbmVhcihwLmJhc2VZLCB0aGlzLnNsZWlnaFksIE1hdGgubWluKDEsIGR0ICogNikpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMuY3VycmVudFNsZWlnaFgsIHRoaXMuc2xlaWdoWSwgcC5zcHJpdGUueCwgcC5zcHJpdGUueSk7XG4gICAgICBpZiAoZGlzdCA8PSBjb2xsZWN0UmFkaXVzKSB7XG4gICAgICAgIHRoaXMuY29sbGVjdFBvd2VyVXAocCwgaSwgZmFsc2UpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgaWYgKHAuc3ByaXRlLnggPCAtMTAwICogdGhpcy5zKSB7XG4gICAgICAgIHAuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgcC5nbG93LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5wb3dlcnVwcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQYXJ0aWNsZXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnBhcnRpY2xlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcHQgPSB0aGlzLnBhcnRpY2xlc1tpXTtcbiAgICAgIHB0LmxpZmUgKz0gZHQ7XG4gICAgICBpZiAocHQubGlmZSA+PSBwdC5tYXhMaWZlKSB7XG4gICAgICAgIHB0LnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMucGFydGljbGVzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBjb25zdCB0ID0gcHQubGlmZSAvIHB0Lm1heExpZmU7XG4gICAgICBpZiAocHQuZHJhZykge1xuICAgICAgICBjb25zdCBkYW1wID0gTWF0aC5wb3cocHQuZHJhZywgZHQgKiA2MCk7XG4gICAgICAgIHB0LnZ4ICo9IGRhbXA7XG4gICAgICB9XG4gICAgICBwdC52eSArPSBwdC5ncmF2aXR5ICogZHQ7XG4gICAgICBjb25zdCBzd2F5WCA9XG4gICAgICAgIHB0LnN3YXlBbXAgJiYgcHQuc3dheUZyZXFcbiAgICAgICAgICA/IE1hdGguc2luKHRoaXMuc2ltQ2xvY2sgKiBwdC5zd2F5RnJlcSArIChwdC5waGFzZSA/PyAwKSkgKiBwdC5zd2F5QW1wICogZHRcbiAgICAgICAgICA6IDA7XG4gICAgICBwdC5zcHJpdGUueCArPSBwdC52eCAqIGR0ICsgc3dheVg7XG4gICAgICBwdC5zcHJpdGUueSArPSBwdC52eSAqIGR0O1xuICAgICAgcHQuc3ByaXRlLnJvdGF0aW9uICs9IHB0LnNwaW4gKiBkdDtcbiAgICAgIGNvbnN0IHNjID0gUGhhc2VyLk1hdGguTGluZWFyKHB0LnN0YXJ0U2NhbGUsIHB0LmVuZFNjYWxlLCB0KTtcbiAgICAgIGlmIChwdC5zcHJpdGUudGV4dHVyZS5rZXkgPT09ICd0ZXhfc3RyZWFrJykge1xuICAgICAgICBwdC5zcHJpdGUuc2V0U2NhbGUoc2MsIHB0LnNwcml0ZS5zY2FsZVkgKiAoMSAtIGR0ICogMS40KSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBwdC5zcHJpdGUuc2V0U2NhbGUoc2MpO1xuICAgICAgfVxuICAgICAgcHQuc3ByaXRlLnNldEFscGhhKChwdC5iYXNlQWxwaGEgPz8gMSkgKiAoMSAtIHQpKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFzeW5jIHRyaWdnZXJHYW1lT3ZlcigpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0aGlzLnNldFNjcmVlbignZ2FtZW92ZXInKTtcbiAgICBmZXN0aXZlQXVkaW8ucGxheUdhbWVPdmVyKCk7XG5cbiAgICBjb25zdCBpc05ld0Jlc3QgPSBhd2FpdCBwZXJzaXN0SGlnaFNjb3JlKHRoaXMuc2NvcmUpO1xuICAgIHRoaXMuaGlnaFNjb3JlID0gTWF0aC5tYXgodGhpcy5oaWdoU2NvcmUsIGdldENhY2hlZEhpZ2hTY29yZSgpLCB0aGlzLnNjb3JlKTtcblxuICAgIGNvbnN0IHN0YXRzOiBHYW1lT3ZlclN0YXRzID0ge1xuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBoaWdoU2NvcmU6IHRoaXMuaGlnaFNjb3JlLFxuICAgICAgaXNOZXdCZXN0LFxuICAgICAgZ2lmdHNEZWxpdmVyZWQ6IHRoaXMuZ2lmdHNEZWxpdmVyZWQsXG4gICAgICBtYXhDb21ibzogdGhpcy5tYXhDb21ibyxcbiAgICB9O1xuICAgIGdhbWVFdmVudHMuZW1pdCgnZ2FtZTpvdmVyJywgc3RhdHMpO1xuICB9XG5cbiAgcHVibGljIGdldFN0YXRlU25hcHNob3QoKTogR2FtZVN0YXRlU25hcHNob3Qge1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBoaWdoU2NvcmU6IE1hdGgubWF4KHRoaXMuaGlnaFNjb3JlLCB0aGlzLnNjb3JlKSxcbiAgICAgIGNvbWJvOiB0aGlzLmNvbWJvLFxuICAgICAgbWF4Q29tYm86IHRoaXMubWF4Q29tYm8sXG4gICAgICBsaXZlczogdGhpcy5saXZlcyxcbiAgICAgIGdpZnRzRGVsaXZlcmVkOiB0aGlzLmdpZnRzRGVsaXZlcmVkLFxuICAgICAgZGlzdGFuY2U6IE1hdGgucm91bmQodGhpcy5kaXN0YW5jZSksXG4gICAgICBzcGVlZDogTWF0aC5yb3VuZCh0aGlzLnNjcm9sbFNwZWVkICogKHRoaXMudHVyYm9SZW1haW5pbmcgPiAwID8gMS45MiA6IDEpKSxcbiAgICAgIHNoaWVsZFJlbWFpbmluZzogTnVtYmVyKHRoaXMuc2hpZWxkUmVtYWluaW5nLnRvRml4ZWQoMikpLFxuICAgICAgbXVsdGlSZW1haW5pbmc6IE51bWJlcih0aGlzLm11bHRpUmVtYWluaW5nLnRvRml4ZWQoMikpLFxuICAgICAgdHVyYm9DaGFyZ2U6IE1hdGgucm91bmQodGhpcy50dXJib0NoYXJnZSksXG4gICAgICB0dXJib1JlbWFpbmluZzogTnVtYmVyKHRoaXMudHVyYm9SZW1haW5pbmcudG9GaXhlZCgyKSksXG4gICAgICB0dXJib0FjdGl2ZTogdGhpcy50dXJib1JlbWFpbmluZyA+IDAsXG4gICAgICBoYXphcmRzU21hc2hlZDogdGhpcy5oYXphcmRzU21hc2hlZCxcbiAgICAgIG1pbGVzdG9uZXNSZWFjaGVkOiB0aGlzLm1pbGVzdG9uZXNSZWFjaGVkLFxuICAgICAgZWxmQXNzaXN0czogdGhpcy5lbGZBc3Npc3RzLFxuICAgICAgYWN0aXZlV2luZDogdGhpcy5hY3RpdmVXaW5kLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHg6IE1hdGgucm91bmQodGhpcy5jdXJyZW50U2xlaWdoWCksXG4gICAgICAgIHk6IE1hdGgucm91bmQodGhpcy5zbGVpZ2hZKSxcbiAgICAgICAgdnk6IE1hdGgucm91bmQodGhpcy5zbGVpZ2hWeSksXG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IFBvd2VyVXBUeXBlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNsYXNzIEZlc3RpdmVBdWRpbyB7XG4gIHByaXZhdGUgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGJnbUxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuNDIsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3NsZWlnaF9kYXNoX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogMzUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcmVzID0gYXdhaXQgdGhpcy5tYW5hZ2VyLmxvYWQoe1xuICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX2Zlc3RpdmUubXAzJyxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5iZ21Mb2FkZWQgPSByZXMubG9hZGVkLmluY2x1ZGVzKCdiZ20nKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHRoaXMuYmdtTG9hZGVkID0gZmFsc2U7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAodGhpcy5iZ21Mb2FkZWQgJiYgIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC40MiwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgdGhpcy5tYW5hZ2VyLnRvZ2dsZU11dGUoKTtcbiAgICBpZiAoIXRoaXMubWFuYWdlci5pc011dGVkKCkgJiYgdGhpcy5iZ21Mb2FkZWQgJiYgIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC40MiwgZmFkZU1zOiA0MDAgfSk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRDdHhBbmRCdXMoKTogeyBjdHg6IEF1ZGlvQ29udGV4dDsgYnVzOiBHYWluTm9kZSB9IHwgbnVsbCB7XG4gICAgaWYgKHRoaXMubWFuYWdlci5pc011dGVkKCkpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGN0eCA9IHRoaXMubWFuYWdlci5jb250ZXh0O1xuICAgIGNvbnN0IGJ1cyA9IHRoaXMubWFuYWdlci5zZnhHYWluO1xuICAgIGlmICghY3R4IHx8ICFidXMgfHwgY3R4LnN0YXRlICE9PSAncnVubmluZycpIHJldHVybiBudWxsO1xuICAgIHJldHVybiB7IGN0eCwgYnVzIH07XG4gIH1cblxuICBwcml2YXRlIHBsYXlCZWxsVG9uZShcbiAgICBjdHg6IEF1ZGlvQ29udGV4dCxcbiAgICBidXM6IEdhaW5Ob2RlLFxuICAgIGZyZXE6IG51bWJlcixcbiAgICBzdGFydFRpbWU6IG51bWJlcixcbiAgICBkdXJhdGlvbjogbnVtYmVyLFxuICAgIGdhaW5QZWFrOiBudW1iZXIsXG4gICAgdHlwZTogT3NjaWxsYXRvclR5cGUgPSAndHJpYW5nbGUnLFxuICApOiB2b2lkIHtcbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IG9zYzIgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuXG4gICAgb3NjLnR5cGUgPSB0eXBlO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSwgc3RhcnRUaW1lKTtcblxuICAgIG9zYzIudHlwZSA9ICdzaW5lJztcbiAgICBvc2MyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxICogMiwgc3RhcnRUaW1lKTtcblxuICAgIGNvbnN0IGcyID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBnMi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMjgsIHN0YXJ0VGltZSk7XG5cbiAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDAxLCBzdGFydFRpbWUpO1xuICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZShnYWluUGVhaywgc3RhcnRUaW1lICsgMC4wMTIpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwMSwgc3RhcnRUaW1lICsgZHVyYXRpb24pO1xuXG4gICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgb3NjMi5jb25uZWN0KGcyKTtcbiAgICBnMi5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChidXMpO1xuXG4gICAgb3NjLnN0YXJ0KHN0YXJ0VGltZSk7XG4gICAgb3NjMi5zdGFydChzdGFydFRpbWUpO1xuICAgIG9zYy5zdG9wKHN0YXJ0VGltZSArIGR1cmF0aW9uICsgMC4wMik7XG4gICAgb3NjMi5zdG9wKHN0YXJ0VGltZSArIGR1cmF0aW9uICsgMC4wMik7XG4gIH1cblxuICBwcml2YXRlIGdldE5vaXNlQnVmZmVyKGN0eDogQXVkaW9Db250ZXh0LCBkdXJhdGlvblNlYzogbnVtYmVyKTogQXVkaW9CdWZmZXIge1xuICAgIGNvbnN0IGJ1ZlNpemUgPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKGN0eC5zYW1wbGVSYXRlICogZHVyYXRpb25TZWMpKTtcbiAgICBjb25zdCBidWZmZXIgPSBjdHguY3JlYXRlQnVmZmVyKDEsIGJ1ZlNpemUsIGN0eC5zYW1wbGVSYXRlKTtcbiAgICBjb25zdCBkYXRhID0gYnVmZmVyLmdldENoYW5uZWxEYXRhKDApO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYnVmU2l6ZTsgaSsrKSB7XG4gICAgICBkYXRhW2ldID0gTWF0aC5yYW5kb20oKSAqIDIgLSAxO1xuICAgIH1cbiAgICByZXR1cm4gYnVmZmVyO1xuICB9XG5cbiAgLyoqXG4gICAqIFN5bnRoZXNpemVzIGEgY3Jpc3AgY2x1c3RlciBvZiBtZXRhbGxpYyBzbGVpZ2ggYmVsbHMgKGppbmdsZSBzaGFrZSk6XG4gICAqIGhpZ2gtZnJlcXVlbmN5IGluaGFybW9uaWMgYmVsbCBwYXJ0aWFscyArIGJyaWdodCBtZXRhbGxpYyByYXR0bGUgdHJhbnNpZW50LlxuICAgKi9cbiAgcHJpdmF0ZSBwbGF5SmluZ2xlU2hha2UoXG4gICAgY3R4OiBBdWRpb0NvbnRleHQsXG4gICAgYnVzOiBHYWluTm9kZSxcbiAgICBzdGFydFRpbWU6IG51bWJlcixcbiAgICBpbnRlbnNpdHkgPSAxLjAsXG4gICAgcGl0Y2hTY2FsZSA9IDEuMCxcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgcGFydGlhbHMgPSBbMjc5My44MywgMzUyMC4wLCA0MTg2LjAxLCA1Mjc0LjA0XTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHBhcnRpYWxzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0MCA9IHN0YXJ0VGltZSArIGkgKiAwLjAwODtcbiAgICAgIGNvbnN0IGR1ciA9IDAuMDkgKyBpICogMC4wMTU7XG4gICAgICBvc2MudHlwZSA9IGkgJSAyID09PSAwID8gJ3NpbmUnIDogJ3RyaWFuZ2xlJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUocGFydGlhbHNbaV0gKiBwaXRjaFNjYWxlICogKDAuOTg1ICsgTWF0aC5yYW5kb20oKSAqIDAuMDMpLCB0MCk7XG5cbiAgICAgIGNvbnN0IHBlYWsgPSAoMC4wNDUgLSBpICogMC4wMDcpICogaW50ZW5zaXR5O1xuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAwMSwgdDApO1xuICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKE1hdGgubWF4KDAuMDA0LCBwZWFrKSwgdDAgKyAwLjAwNSk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDEsIHQwICsgZHVyKTtcblxuICAgICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYnVzKTtcbiAgICAgIG9zYy5zdGFydCh0MCk7XG4gICAgICBvc2Muc3RvcCh0MCArIGR1ciArIDAuMDE1KTtcbiAgICB9XG5cbiAgICAvLyBNZXRhbGxpYyByYXR0bGUgc2hpbW1lciB2aWEgaGlnaC1wYXNzZWQgbm9pc2UgYnVyc3RcbiAgICBjb25zdCBub2lzZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICBub2lzZS5idWZmZXIgPSB0aGlzLmdldE5vaXNlQnVmZmVyKGN0eCwgMC4wNzUpO1xuICAgIGNvbnN0IGhwID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGhwLnR5cGUgPSAnYmFuZHBhc3MnO1xuICAgIGhwLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSg2MjAwICogcGl0Y2hTY2FsZSwgc3RhcnRUaW1lKTtcbiAgICBocC5RLnNldFZhbHVlQXRUaW1lKDIuOCwgc3RhcnRUaW1lKTtcblxuICAgIGNvbnN0IG5HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBuR2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAwMSwgc3RhcnRUaW1lKTtcbiAgICBuR2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMDc1ICogaW50ZW5zaXR5LCBzdGFydFRpbWUgKyAwLjAwNik7XG4gICAgbkdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwMSwgc3RhcnRUaW1lICsgMC4wNyk7XG5cbiAgICBub2lzZS5jb25uZWN0KGhwKTtcbiAgICBocC5jb25uZWN0KG5HYWluKTtcbiAgICBuR2Fpbi5jb25uZWN0KGJ1cyk7XG4gICAgbm9pc2Uuc3RhcnQoc3RhcnRUaW1lKTtcbiAgICBub2lzZS5zdG9wKHN0YXJ0VGltZSArIDAuMDgpO1xuICB9XG5cbiAgcHVibGljIHBsYXlEcm9wKCk6IHZvaWQge1xuICAgIGNvbnN0IGFiID0gdGhpcy5nZXRDdHhBbmRCdXMoKTtcbiAgICBpZiAoIWFiKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIGJ1cyB9ID0gYWI7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgLy8gU29mdCBkb3dud2FyZCBhaXJ5IHdob29zaFxuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSg1NDAsIG5vdyk7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDIxMCwgbm93ICsgMC4xNCk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAwMSwgbm93KTtcbiAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC4xMiwgbm93ICsgMC4wMTQpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwMSwgbm93ICsgMC4xNik7XG4gICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KGJ1cyk7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC4xOCk7XG5cbiAgICAvLyBMaWdodCBkb3VibGUgc2xlaWdoLWJlbGwgY2hpbWUvamluZ2xlXG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIDE1NjcuOTgsIG5vdywgMC4xMSwgMC4wNzUsICdzaW5lJyk7XG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIDIwOTMuMCwgbm93ICsgMC4wMzIsIDAuMTIsIDAuMDY1LCAnc2luZScpO1xuICAgIHRoaXMucGxheUppbmdsZVNoYWtlKGN0eCwgYnVzLCBub3cgKyAwLjAxLCAwLjY1LCAxLjA1KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5RGVsaXZlcihjb21ibzogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgYWIgPSB0aGlzLmdldEN0eEFuZEJ1cygpO1xuICAgIGlmICghYWIpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgYnVzIH0gPSBhYjtcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICAvLyBQZW50YXRvbmljIGZlc3RpdmUgY2hpbWUgYXNjZW5kaW5nIHdpdGggY29tYm9cbiAgICBjb25zdCBzY2FsZSA9IFs1MjMuMjUsIDU4Ny4zMywgNjU5LjI1LCA3ODMuOTksIDg4MC4wLCAxMDQ2LjUsIDExNzQuNjYsIDEzMTguNTFdO1xuICAgIGNvbnN0IGlkeCA9IE1hdGgubWluKE1hdGgubWF4KDAsIGNvbWJvIC0gMSksIHNjYWxlLmxlbmd0aCAtIDEpO1xuICAgIGNvbnN0IHJvb3QgPSBzY2FsZVtpZHhdO1xuICAgIGNvbnN0IHBpdGNoQm9vc3QgPSAxICsgTWF0aC5taW4oY29tYm8gLSAxLCA2KSAqIDAuMDQ1O1xuXG4gICAgLy8gRmVzdGl2ZSBzbGVpZ2gtYmVsbCBkb3VibGUgamluZ2xlXG4gICAgdGhpcy5wbGF5SmluZ2xlU2hha2UoY3R4LCBidXMsIG5vdywgMC45NSwgcGl0Y2hCb29zdCk7XG4gICAgdGhpcy5wbGF5SmluZ2xlU2hha2UoY3R4LCBidXMsIG5vdyArIDAuMDg1LCAwLjc4LCBwaXRjaEJvb3N0ICogMS4wOCk7XG5cbiAgICAvLyBXYXJtIHJlc29uYW50IGNob3JkIGNoaW1lXG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIHJvb3QsIG5vdywgMC4zLCAwLjE5LCAndHJpYW5nbGUnKTtcbiAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgcm9vdCAqIDEuMjUsIG5vdyArIDAuMDYsIDAuMzIsIDAuMTYsICd0cmlhbmdsZScpO1xuXG4gICAgLy8gRXh0cmEgZmFuZmFyZSB0cmlhZCAmIHNwYXJrbGUgYmVsbHMgb24gY29tYm8gbWlsZXN0b25lc1xuICAgIGlmIChjb21ibyA+PSAyKSB7XG4gICAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgcm9vdCAqIDEuNSwgbm93ICsgMC4xMiwgMC4zNiwgMC4xNywgJ3RyaWFuZ2xlJyk7XG4gICAgfVxuICAgIGlmIChjb21ibyA+PSA0KSB7XG4gICAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgcm9vdCAqIDIsIG5vdyArIDAuMTgsIDAuNDIsIDAuMTUsICdzaW5lJyk7XG4gICAgICB0aGlzLnBsYXlKaW5nbGVTaGFrZShjdHgsIGJ1cywgbm93ICsgMC4xNywgMC44NSwgcGl0Y2hCb29zdCAqIDEuMTUpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5TWlzcygpOiB2b2lkIHtcbiAgICBjb25zdCBhYiA9IHRoaXMuZ2V0Q3R4QW5kQnVzKCk7XG4gICAgaWYgKCFhYikgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBidXMgfSA9IGFiO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcblxuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTkwLCBub3cpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg5NSwgbm93ICsgMC4xNSk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAwMSwgbm93KTtcbiAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC4xNSwgbm93ICsgMC4wMSk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDAxLCBub3cgKyAwLjE2KTtcbiAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICBnYWluLmNvbm5lY3QoYnVzKTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAwLjE4KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5SGl0KCk6IHZvaWQge1xuICAgIGNvbnN0IGFiID0gdGhpcy5nZXRDdHhBbmRCdXMoKTtcbiAgICBpZiAoIWFiKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIGJ1cyB9ID0gYWI7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgLy8gTG93IGltcGFjdCBidW1wXG4gICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICdzYXd0b290aCc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxNjAsIG5vdyk7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDQ4LCBub3cgKyAwLjI0KTtcbiAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDAxLCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjI0LCBub3cgKyAwLjAxKTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDEsIG5vdyArIDAuMjYpO1xuICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChidXMpO1xuICAgIG9zYy5zdGFydChub3cpO1xuICAgIG9zYy5zdG9wKG5vdyArIDAuMjgpO1xuXG4gICAgLy8gSWN5IG5vaXNlIGJ1cnN0XG4gICAgY29uc3Qgbm9pc2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgbm9pc2UuYnVmZmVyID0gdGhpcy5nZXROb2lzZUJ1ZmZlcihjdHgsIDAuMTQpO1xuICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBmaWx0ZXIudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxNDAwLCBub3cpO1xuICAgIGNvbnN0IG5HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBuR2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTYsIG5vdyk7XG4gICAgbkdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjE0KTtcbiAgICBub2lzZS5jb25uZWN0KGZpbHRlcik7XG4gICAgZmlsdGVyLmNvbm5lY3QobkdhaW4pO1xuICAgIG5HYWluLmNvbm5lY3QoYnVzKTtcbiAgICBub2lzZS5zdGFydChub3cpO1xuICB9XG5cbiAgcHVibGljIHBsYXlTaGllbGRCYXNoKCk6IHZvaWQge1xuICAgIGNvbnN0IGFiID0gdGhpcy5nZXRDdHhBbmRCdXMoKTtcbiAgICBpZiAoIWFiKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIGJ1cyB9ID0gYWI7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIHRoaXMucGxheUJlbGxUb25lKGN0eCwgYnVzLCA4ODAsIG5vdywgMC4yLCAwLjE4LCAnc2luZScpO1xuICAgIHRoaXMucGxheUJlbGxUb25lKGN0eCwgYnVzLCAxMzE4LjUsIG5vdyArIDAuMDUsIDAuMjQsIDAuMTYsICd0cmlhbmdsZScpO1xuICAgIHRoaXMucGxheUppbmdsZVNoYWtlKGN0eCwgYnVzLCBub3cgKyAwLjAyLCAwLjcsIDEuMSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVBvd2VyVXAodHlwZTogUG93ZXJVcFR5cGUpOiB2b2lkIHtcbiAgICBjb25zdCBhYiA9IHRoaXMuZ2V0Q3R4QW5kQnVzKCk7XG4gICAgaWYgKCFhYikgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBidXMgfSA9IGFiO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBub3RlcyA9XG4gICAgICB0eXBlID09PSAnc2hpZWxkJ1xuICAgICAgICA/IFs1MjMuMjUsIDY1OS4yNSwgNzgzLjk5LCAxMDQ2LjUsIDEzMTguNTFdXG4gICAgICAgIDogWzU4Ny4zMywgNzM5Ljk5LCA4ODAuMCwgMTE3NC42NiwgMTQ3OS45OF07XG4gICAgbm90ZXMuZm9yRWFjaCgoZiwgaSkgPT4ge1xuICAgICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIGYsIG5vdyArIGkgKiAwLjA1MiwgMC4yOCwgMC4xNiwgJ3RyaWFuZ2xlJyk7XG4gICAgfSk7XG4gICAgLy8gU2hpbW1lcmluZyBhc2NlbmRpbmcgc2xlaWdoLWJlbGwgamluZ2xlIGJ1cnN0c1xuICAgIHRoaXMucGxheUppbmdsZVNoYWtlKGN0eCwgYnVzLCBub3cgKyAwLjAyLCAwLjg1LCAwLjk2KTtcbiAgICB0aGlzLnBsYXlKaW5nbGVTaGFrZShjdHgsIGJ1cywgbm93ICsgMC4xMiwgMC45NSwgMS4wOCk7XG4gICAgdGhpcy5wbGF5SmluZ2xlU2hha2UoY3R4LCBidXMsIG5vdyArIDAuMjIsIDAuOCwgMS4xOCk7XG4gIH1cblxuICBwdWJsaWMgcGxheVR1cmJvQm9vc3QoKTogdm9pZCB7XG4gICAgY29uc3QgYWIgPSB0aGlzLmdldEN0eEFuZEJ1cygpO1xuICAgIGlmICghYWIpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgYnVzIH0gPSBhYjtcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICAvLyBQdW5jaHkgcmlzaW5nIGFlcm9keW5hbWljIHdob29zaFxuICAgIGNvbnN0IG5vaXNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgIG5vaXNlLmJ1ZmZlciA9IHRoaXMuZ2V0Tm9pc2VCdWZmZXIoY3R4LCAwLjQyKTtcbiAgICBjb25zdCBmaWx0ZXIgPSBjdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgZmlsdGVyLnR5cGUgPSAnYmFuZHBhc3MnO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMzQwLCBub3cpO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgyODAwLCBub3cgKyAwLjIyKTtcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoOTAwLCBub3cgKyAwLjQpO1xuICAgIGZpbHRlci5RLnNldFZhbHVlQXRUaW1lKDEuNiwgbm93KTtcblxuICAgIGNvbnN0IG5HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBuR2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBub3cpO1xuICAgIG5HYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC4yNiwgbm93ICsgMC4wNSk7XG4gICAgbkdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwMSwgbm93ICsgMC40Mik7XG5cbiAgICBub2lzZS5jb25uZWN0KGZpbHRlcik7XG4gICAgZmlsdGVyLmNvbm5lY3QobkdhaW4pO1xuICAgIG5HYWluLmNvbm5lY3QoYnVzKTtcbiAgICBub2lzZS5zdGFydChub3cpO1xuXG4gICAgLy8gUmlzaW5nIHBvd2VyIHN3ZWVwXG4gICAgY29uc3Qgc3dlZXAgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IHNHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBzd2VlcC50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICBzd2VlcC5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTgwLCBub3cpO1xuICAgIHN3ZWVwLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDc0MCwgbm93ICsgMC4yKTtcbiAgICBjb25zdCBscCA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBscC50eXBlID0gJ2xvd3Bhc3MnO1xuICAgIGxwLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxNjAwLCBub3cpO1xuICAgIHNHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIG5vdyk7XG4gICAgc0dhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjEyLCBub3cgKyAwLjAzKTtcbiAgICBzR2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDAxLCBub3cgKyAwLjI2KTtcbiAgICBzd2VlcC5jb25uZWN0KGxwKTtcbiAgICBscC5jb25uZWN0KHNHYWluKTtcbiAgICBzR2Fpbi5jb25uZWN0KGJ1cyk7XG4gICAgc3dlZXAuc3RhcnQobm93KTtcbiAgICBzd2VlcC5zdG9wKG5vdyArIDAuMjgpO1xuXG4gICAgLy8gRW5lcmdldGljIHNsZWlnaC1iZWxsIGRhc2ggamluZ2xlIGZhbmZhcmVcbiAgICB0aGlzLnBsYXlKaW5nbGVTaGFrZShjdHgsIGJ1cywgbm93LCAxLjEsIDEuMCk7XG4gICAgdGhpcy5wbGF5SmluZ2xlU2hha2UoY3R4LCBidXMsIG5vdyArIDAuMDgsIDEuMDUsIDEuMTIpO1xuICAgIHRoaXMucGxheUppbmdsZVNoYWtlKGN0eCwgYnVzLCBub3cgKyAwLjE2LCAwLjk1LCAxLjI0KTtcbiAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgNzgzLjk5LCBub3csIDAuMjIsIDAuMTUsICd0cmlhbmdsZScpO1xuICAgIHRoaXMucGxheUJlbGxUb25lKGN0eCwgYnVzLCAxMDQ2LjUsIG5vdyArIDAuMDYsIDAuMjYsIDAuMTcsICd0cmlhbmdsZScpO1xuICAgIHRoaXMucGxheUJlbGxUb25lKGN0eCwgYnVzLCAxNTY3Ljk4LCBub3cgKyAwLjEyLCAwLjMsIDAuMTUsICdzaW5lJyk7XG4gIH1cblxuICBwdWJsaWMgcGxheVR1cmJvU21hc2goKTogdm9pZCB7XG4gICAgY29uc3QgYWIgPSB0aGlzLmdldEN0eEFuZEJ1cygpO1xuICAgIGlmICghYWIpIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgYnVzIH0gPSBhYjtcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICAvLyBQdW5jaHkgc21hc2ggdGh1ZFxuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMjIwLCBub3cpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg2NCwgbm93ICsgMC4xNik7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjI0LCBub3cgKyAwLjAxKTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDEsIG5vdyArIDAuMTgpO1xuICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChidXMpO1xuICAgIG9zYy5zdGFydChub3cpO1xuICAgIG9zYy5zdG9wKG5vdyArIDAuMik7XG5cbiAgICAvLyBDcmlzcCBpY3kgY3J1bmNoIGJ1cnN0XG4gICAgY29uc3Qgbm9pc2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgbm9pc2UuYnVmZmVyID0gdGhpcy5nZXROb2lzZUJ1ZmZlcihjdHgsIDAuMTYpO1xuICAgIGNvbnN0IGJwID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGJwLnR5cGUgPSAnYmFuZHBhc3MnO1xuICAgIGJwLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgyNDAwLCBub3cpO1xuICAgIGJwLlEuc2V0VmFsdWVBdFRpbWUoMS40LCBub3cpO1xuICAgIGNvbnN0IG5HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBuR2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMiwgbm93KTtcbiAgICBuR2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDAxLCBub3cgKyAwLjE1KTtcbiAgICBub2lzZS5jb25uZWN0KGJwKTtcbiAgICBicC5jb25uZWN0KG5HYWluKTtcbiAgICBuR2Fpbi5jb25uZWN0KGJ1cyk7XG4gICAgbm9pc2Uuc3RhcnQobm93KTtcblxuICAgIC8vIFZpY3RvcmlvdXMgYnJpZ2h0IHNsZWlnaC1iZWxsIGNoaW1lXG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIDEwNDYuNSwgbm93ICsgMC4wMiwgMC4yMiwgMC4xNSwgJ3RyaWFuZ2xlJyk7XG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIDE1NjcuOTgsIG5vdyArIDAuMDYsIDAuMjYsIDAuMTQsICdzaW5lJyk7XG4gICAgdGhpcy5wbGF5SmluZ2xlU2hha2UoY3R4LCBidXMsIG5vdyArIDAuMDIsIDAuOSwgMS4xNSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVdpbmRHdXN0KCk6IHZvaWQge1xuICAgIGNvbnN0IGFiID0gdGhpcy5nZXRDdHhBbmRCdXMoKTtcbiAgICBpZiAoIWFiKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIGJ1cyB9ID0gYWI7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgY29uc3Qgbm9pc2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgbm9pc2UuYnVmZmVyID0gdGhpcy5nZXROb2lzZUJ1ZmZlcihjdHgsIDAuMzYpO1xuICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBmaWx0ZXIudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSg2NTAsIG5vdyk7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDE2NTAsIG5vdyArIDAuMTgpO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg1MjAsIG5vdyArIDAuMzUpO1xuICAgIGZpbHRlci5RLnNldFZhbHVlQXRUaW1lKDMuMiwgbm93KTtcblxuICAgIGNvbnN0IG5HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBuR2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAwMSwgbm93KTtcbiAgICBuR2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMTEsIG5vdyArIDAuMDcpO1xuICAgIG5HYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDEsIG5vdyArIDAuMzUpO1xuXG4gICAgbm9pc2UuY29ubmVjdChmaWx0ZXIpO1xuICAgIGZpbHRlci5jb25uZWN0KG5HYWluKTtcbiAgICBuR2Fpbi5jb25uZWN0KGJ1cyk7XG4gICAgbm9pc2Uuc3RhcnQobm93KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5TWlsZXN0b25lRmFuZmFyZSgpOiB2b2lkIHtcbiAgICBjb25zdCBhYiA9IHRoaXMuZ2V0Q3R4QW5kQnVzKCk7XG4gICAgaWYgKCFhYikgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBidXMgfSA9IGFiO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcblxuICAgIC8vIEpveWZ1bCBhc2NlbmRpbmcgaG9saWRheSBjaGltZSBmYW5mYXJlIChDNSAtPiBFNSAtPiBHNSAtPiBDNiAtPiBFNiAtPiBHNilcbiAgICBjb25zdCBmYW5mYXJlID0gWzUyMy4yNSwgNjU5LjI1LCA3ODMuOTksIDEwNDYuNSwgMTMxOC41MSwgMTU2Ny45OF07XG4gICAgZmFuZmFyZS5mb3JFYWNoKChmcmVxLCBpKSA9PiB7XG4gICAgICBjb25zdCB0ID0gbm93ICsgaSAqIDAuMDc1O1xuICAgICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIGZyZXEsIHQsIDAuMzYgKyBpICogMC4wNCwgMC4xOSwgaSA+PSA0ID8gJ3NpbmUnIDogJ3RyaWFuZ2xlJyk7XG4gICAgfSk7XG5cbiAgICAvLyBXYXJtIGNlbGVicmF0b3J5IGNob3JkIHN3ZWxsIG9uIHRoZSBwZWFrXG4gICAgY29uc3QgY2hvcmRUaW1lID0gbm93ICsgMC40MjtcbiAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgNTIzLjI1LCBjaG9yZFRpbWUsIDAuNTUsIDAuMTQsICd0cmlhbmdsZScpO1xuICAgIHRoaXMucGxheUJlbGxUb25lKGN0eCwgYnVzLCA3ODMuOTksIGNob3JkVGltZSwgMC41NSwgMC4xNCwgJ3RyaWFuZ2xlJyk7XG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIDEwNDYuNSwgY2hvcmRUaW1lLCAwLjYyLCAwLjE3LCAnc2luZScpO1xuXG4gICAgLy8gU3BhcmtsaW5nIHNsZWlnaC1iZWxsIGppbmdsZSBidXJzdHNcbiAgICB0aGlzLnBsYXlKaW5nbGVTaGFrZShjdHgsIGJ1cywgbm93ICsgMC4wMiwgMS4wLCAxLjApO1xuICAgIHRoaXMucGxheUppbmdsZVNoYWtlKGN0eCwgYnVzLCBub3cgKyAwLjE4LCAxLjA1LCAxLjEyKTtcbiAgICB0aGlzLnBsYXlKaW5nbGVTaGFrZShjdHgsIGJ1cywgbm93ICsgMC4zNiwgMS4xNSwgMS4yMik7XG4gIH1cblxuICBwdWJsaWMgcGxheUVsZkNoaW1lKCk6IHZvaWQge1xuICAgIGNvbnN0IGFiID0gdGhpcy5nZXRDdHhBbmRCdXMoKTtcbiAgICBpZiAoIWFiKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIGJ1cyB9ID0gYWI7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgLy8gTGlnaHQsIGN1dGUgdHdpbmtsaW5nIGZhaXJ5LWVsZiBjaGltZVxuICAgIHRoaXMucGxheUJlbGxUb25lKGN0eCwgYnVzLCAxMTc0LjY2LCBub3csIDAuMTQsIDAuMTIsICdzaW5lJyk7XG4gICAgdGhpcy5wbGF5QmVsbFRvbmUoY3R4LCBidXMsIDE1NjcuOTgsIG5vdyArIDAuMDQ1LCAwLjE4LCAwLjEzLCAnc2luZScpO1xuICAgIHRoaXMucGxheUJlbGxUb25lKGN0eCwgYnVzLCAyMDkzLjAsIG5vdyArIDAuMDk1LCAwLjIyLCAwLjEsICd0cmlhbmdsZScpO1xuICAgIHRoaXMucGxheUppbmdsZVNoYWtlKGN0eCwgYnVzLCBub3cgKyAwLjAyLCAwLjU1LCAxLjI1KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5VWlDbGljaygpOiB2b2lkIHtcbiAgICBjb25zdCBhYiA9IHRoaXMuZ2V0Q3R4QW5kQnVzKCk7XG4gICAgaWYgKCFhYikgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBidXMgfSA9IGFiO1xuICAgIHRoaXMucGxheUJlbGxUb25lKGN0eCwgYnVzLCA5ODcuNzcsIGN0eC5jdXJyZW50VGltZSwgMC4xMiwgMC4xMiwgJ3RyaWFuZ2xlJyk7XG4gIH1cblxuICBwdWJsaWMgcGxheUdhbWVPdmVyKCk6IHZvaWQge1xuICAgIGNvbnN0IGFiID0gdGhpcy5nZXRDdHhBbmRCdXMoKTtcbiAgICBpZiAoIWFiKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIGJ1cyB9ID0gYWI7XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IG5vdGVzID0gWzY1OS4yNSwgNTg3LjMzLCA1MjMuMjUsIDM5Mi4wXTtcbiAgICBub3Rlcy5mb3JFYWNoKChmLCBpKSA9PiB7XG4gICAgICB0aGlzLnBsYXlCZWxsVG9uZShjdHgsIGJ1cywgZiwgbm93ICsgaSAqIDAuMTMsIDAuMzYsIDAuMTYsICd0cmlhbmdsZScpO1xuICAgIH0pO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBmZXN0aXZlQXVkaW8gPSBuZXcgRmVzdGl2ZUF1ZGlvKCk7XG4iLCAiaW1wb3J0IHsgbG9hZFN0YXRlLCBzYXZlU3RhdGUsIHJlZ2lzdGVyQXV0b1NhdmUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuY29uc3QgSElHSF9TQ09SRV9LRVkgPSAnc2xlaWdoX2Rhc2hfaGlnaF9zY29yZSc7XG5cbmxldCBjYWNoZWRIaWdoU2NvcmUgPSAwO1xuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gaW5pdEhpZ2hTY29yZSgpOiBQcm9taXNlPG51bWJlcj4ge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGF3YWl0IGxvYWRTdGF0ZTxudW1iZXI+KEhJR0hfU0NPUkVfS0VZLCAwKTtcbiAgICBjYWNoZWRIaWdoU2NvcmUgPSBOdW1iZXIuaXNGaW5pdGUocmF3KSAmJiByYXcgPiAwID8gTWF0aC5mbG9vcihyYXcpIDogMDtcbiAgfSBjYXRjaCB7XG4gICAgY2FjaGVkSGlnaFNjb3JlID0gMDtcbiAgfVxuICByZXR1cm4gY2FjaGVkSGlnaFNjb3JlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Q2FjaGVkSGlnaFNjb3JlKCk6IG51bWJlciB7XG4gIHJldHVybiBjYWNoZWRIaWdoU2NvcmU7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBwZXJzaXN0SGlnaFNjb3JlKHNjb3JlOiBudW1iZXIpOiBQcm9taXNlPGJvb2xlYW4+IHtcbiAgY29uc3QgY2xlYW4gPSBOdW1iZXIuaXNGaW5pdGUoc2NvcmUpID8gTWF0aC5tYXgoMCwgTWF0aC5mbG9vcihzY29yZSkpIDogMDtcbiAgaWYgKGNsZWFuID4gY2FjaGVkSGlnaFNjb3JlKSB7XG4gICAgY2FjaGVkSGlnaFNjb3JlID0gY2xlYW47XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHNhdmVTdGF0ZShISUdIX1NDT1JFX0tFWSwgY2FjaGVkSGlnaFNjb3JlKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZSBzdG9yYWdlIGVycm9ycyBpbiByZXN0cmljdGVkIGVudmlyb25tZW50c1xuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICByZXR1cm4gZmFsc2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXR1cEF1dG9TYXZlKGdldFNjb3JlOiAoKSA9PiBudW1iZXIpOiAoKSA9PiB2b2lkIHtcbiAgcmV0dXJuIHJlZ2lzdGVyQXV0b1NhdmUoXG4gICAgKCkgPT4ge1xuICAgICAgY29uc3QgY3VycmVudCA9IE1hdGgubWF4KGNhY2hlZEhpZ2hTY29yZSwgTWF0aC5mbG9vcihnZXRTY29yZSgpKSk7XG4gICAgICBjYWNoZWRIaWdoU2NvcmUgPSBjdXJyZW50O1xuICAgICAgcmV0dXJuIHsgW0hJR0hfU0NPUkVfS0VZXTogY3VycmVudCB9O1xuICAgIH0sXG4gICAgeyBpbnRlcnZhbE1zOiAxMjAwMCB9LFxuICApO1xufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FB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Q2pCLFFBQUUsZ0JBQWdCO0FBQ2xCLG9CQUFjLFNBQVM7QUFBQSxJQUN6QixDQUFDO0FBR0QsYUFBUyxpQkFBaUIsZUFBZSxDQUFDLE1BQU07QUFDOUMsUUFBRSxlQUFlO0FBQ2pCLFFBQUUsZ0JBQWdCO0FBQ2xCLG9CQUFjLGNBQWM7QUFBQSxJQUM5QixDQUFDO0FBR0QsV0FBTyxPQUFPO0FBQUEsTUFDWixJQUFJLFFBQVE7QUFDVixlQUFPLGNBQWMsaUJBQWlCO0FBQUEsTUFDeEM7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxXQUFXLElBQUksR0FBRyxDQUFDO0FBQ3hELGNBQU0sU0FBUyxVQUFVO0FBQ3pCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5Qix3QkFBYyxlQUFlLE1BQU07QUFBQSxRQUNyQztBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixhQUFLLE1BQU0sTUFBTSxXQUFXO0FBQUEsTUFDOUI7QUFBQSxNQUNBLFNBQVM7QUFDUCxhQUFLLE1BQU0sT0FBTyxXQUFXO0FBQUEsTUFDL0I7QUFBQSxNQUNBLFlBQVk7QUFDVixZQUFJLFdBQVksZUFBYyxZQUFZO0FBQUEsTUFDNUM7QUFBQSxNQUNBLGNBQWM7QUFDWixZQUFJLFdBQVksZUFBYyxZQUFZO0FBQUEsTUFDNUM7QUFBQSxNQUNBLFdBQVc7QUFDVCxzQkFBYyxTQUFTO0FBQUEsTUFDekI7QUFBQSxNQUNBLGdCQUFnQjtBQUNkLGVBQU8sY0FBYyxjQUFjO0FBQUEsTUFDckM7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJ0aW50IiwgInNwciIsICJQaGFzZXIiXQp9Cg==
