var co = { exports: {} }, Qu = {};
var Wh;
function Ny() {
  if (Wh) return Qu;
  Wh = 1;
  var i = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.fragment");
  function r(s, m, h) {
    var g = null;
    if (h !== void 0 && (g = "" + h), m.key !== void 0 && (g = "" + m.key), "key" in m) {
      h = {};
      for (var S in m)
        S !== "key" && (h[S] = m[S]);
    } else h = m;
    return m = h.ref, {
      $$typeof: i,
      type: s,
      key: g,
      ref: m !== void 0 ? m : null,
      props: h
    };
  }
  return Qu.Fragment = o, Qu.jsx = r, Qu.jsxs = r, Qu;
}
var Ih;
function xy() {
  return Ih || (Ih = 1, co.exports = Ny()), co.exports;
}
var d = xy(), so = { exports: {} }, ht = {};
var Ph;
function My() {
  if (Ph) return ht;
  Ph = 1;
  var i = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.portal"), r = /* @__PURE__ */ Symbol.for("react.fragment"), s = /* @__PURE__ */ Symbol.for("react.strict_mode"), m = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.consumer"), g = /* @__PURE__ */ Symbol.for("react.context"), S = /* @__PURE__ */ Symbol.for("react.forward_ref"), A = /* @__PURE__ */ Symbol.for("react.suspense"), M = /* @__PURE__ */ Symbol.for("react.memo"), _ = /* @__PURE__ */ Symbol.for("react.lazy"), v = /* @__PURE__ */ Symbol.for("react.activity"), j = /* @__PURE__ */ Symbol.for("react.view_transition"), U = Symbol.iterator;
  function Q(b) {
    return b === null || typeof b != "object" ? null : (b = U && b[U] || b["@@iterator"], typeof b == "function" ? b : null);
  }
  var L = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, F = Object.assign, rt = {};
  function G(b, R, V) {
    this.props = b, this.context = R, this.refs = rt, this.updater = V || L;
  }
  G.prototype.isReactComponent = {}, G.prototype.setState = function(b, R) {
    if (typeof b != "object" && typeof b != "function" && b != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, b, R, "setState");
  }, G.prototype.forceUpdate = function(b) {
    this.updater.enqueueForceUpdate(this, b, "forceUpdate");
  };
  function Z() {
  }
  Z.prototype = G.prototype;
  function Ot(b, R, V) {
    this.props = b, this.context = R, this.refs = rt, this.updater = V || L;
  }
  var ct = Ot.prototype = new Z();
  ct.constructor = Ot, F(ct, G.prototype), ct.isPureReactComponent = !0;
  var Yt = Array.isArray;
  function J() {
  }
  var mt = { H: null, A: null, T: null, S: null }, Ft = Object.prototype.hasOwnProperty;
  function Vt(b, R, V) {
    var P = V.ref;
    return {
      $$typeof: i,
      type: b,
      key: R,
      ref: P !== void 0 ? P : null,
      props: V
    };
  }
  function at(b, R) {
    return Vt(b.type, R, b.props);
  }
  function ot(b) {
    return typeof b == "object" && b !== null && b.$$typeof === i;
  }
  function st(b) {
    var R = { "=": "=0", ":": "=2" };
    return "$" + b.replace(/[=:]/g, function(V) {
      return R[V];
    });
  }
  var St = /\/+/g;
  function qt(b, R) {
    return typeof b == "object" && b !== null && b.key != null ? st("" + b.key) : R.toString(36);
  }
  function Y(b) {
    switch (b.status) {
      case "fulfilled":
        return b.value;
      case "rejected":
        throw b.reason;
      default:
        switch (typeof b.status == "string" ? b.then(J, J) : (b.status = "pending", b.then(
          function(R) {
            b.status === "pending" && (b.status = "fulfilled", b.value = R);
          },
          function(R) {
            b.status === "pending" && (b.status = "rejected", b.reason = R);
          }
        )), b.status) {
          case "fulfilled":
            return b.value;
          case "rejected":
            throw b.reason;
        }
    }
    throw b;
  }
  function et(b, R, V, P, vt) {
    var yt = typeof b;
    (yt === "undefined" || yt === "boolean") && (b = null);
    var _t = !1;
    if (b === null) _t = !0;
    else
      switch (yt) {
        case "bigint":
        case "string":
        case "number":
          _t = !0;
          break;
        case "object":
          switch (b.$$typeof) {
            case i:
            case o:
              _t = !0;
              break;
            case _:
              return _t = b._init, et(
                _t(b._payload),
                R,
                V,
                P,
                vt
              );
          }
      }
    if (_t)
      return vt = vt(b), _t = P === "" ? "." + qt(b, 0) : P, Yt(vt) ? (V = "", _t != null && (V = _t.replace(St, "$&/") + "/"), et(vt, R, V, "", function(Qt) {
        return Qt;
      })) : vt != null && (ot(vt) && (vt = at(
        vt,
        V + (vt.key == null || b && b.key === vt.key ? "" : ("" + vt.key).replace(
          St,
          "$&/"
        ) + "/") + _t
      )), R.push(vt)), 1;
    _t = 0;
    var $ = P === "" ? "." : P + ":";
    if (Yt(b))
      for (var lt = 0; lt < b.length; lt++)
        P = b[lt], yt = $ + qt(P, lt), _t += et(
          P,
          R,
          V,
          yt,
          vt
        );
    else if (lt = Q(b), typeof lt == "function")
      for (b = lt.call(b), lt = 0; !(P = b.next()).done; )
        P = P.value, yt = $ + qt(P, lt++), _t += et(
          P,
          R,
          V,
          yt,
          vt
        );
    else if (yt === "object") {
      if (typeof b.then == "function")
        return et(
          Y(b),
          R,
          V,
          P,
          vt
        );
      throw R = String(b), Error(
        "Objects are not valid as a React child (found: " + (R === "[object Object]" ? "object with keys {" + Object.keys(b).join(", ") + "}" : R) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return _t;
  }
  function I(b, R, V) {
    if (b == null) return b;
    var P = [], vt = 0;
    return et(b, P, "", "", function(yt) {
      return R.call(V, yt, vt++);
    }), P;
  }
  function gt(b) {
    if (b._status === -1) {
      var R = b._result, V = R();
      V.then(
        function(P) {
          (b._status === 0 || b._status === -1) && (b._status = 1, b._result = P, V.status === void 0 && (V.status = "fulfilled", V.value = P));
        },
        function(P) {
          (b._status === 0 || b._status === -1) && (b._status = 2, b._result = P, V.status === void 0 && (V.status = "rejected", V.reason = P));
        }
      ), b._status === -1 && (b._status = 0, b._result = V);
    }
    if (b._status === 1) return b._result.default;
    throw b._result;
  }
  var dt = typeof reportError == "function" ? reportError : function(b) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var R = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof b == "object" && b !== null && typeof b.message == "string" ? String(b.message) : String(b),
        error: b
      });
      if (!window.dispatchEvent(R)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", b);
      return;
    }
    console.error(b);
  };
  function Bt(b) {
    var R = mt.T, V = {};
    V.types = R !== null ? R.types : null, mt.T = V;
    try {
      var P = b(), vt = mt.S;
      vt !== null && vt(V, P), typeof P == "object" && P !== null && typeof P.then == "function" && P.then(J, dt);
    } catch (yt) {
      dt(yt);
    } finally {
      R !== null && V.types !== null && (R.types = V.types), mt.T = R;
    }
  }
  function Ct(b) {
    var R = mt.T;
    if (R !== null) {
      var V = R.types;
      V === null ? R.types = [b] : V.indexOf(b) === -1 && V.push(b);
    } else Bt(Ct.bind(null, b));
  }
  var W = {
    map: I,
    forEach: function(b, R, V) {
      I(
        b,
        function() {
          R.apply(this, arguments);
        },
        V
      );
    },
    count: function(b) {
      var R = 0;
      return I(b, function() {
        R++;
      }), R;
    },
    toArray: function(b) {
      return I(b, function(R) {
        return R;
      }) || [];
    },
    only: function(b) {
      if (!ot(b))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return b;
    }
  };
  return ht.Activity = v, ht.Children = W, ht.Component = G, ht.Fragment = r, ht.Profiler = m, ht.PureComponent = Ot, ht.StrictMode = s, ht.Suspense = A, ht.ViewTransition = j, ht.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = mt, ht.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(b) {
      return mt.H.useMemoCache(b);
    }
  }, ht.addTransitionType = Ct, ht.cache = function(b) {
    return function() {
      return b.apply(null, arguments);
    };
  }, ht.cacheSignal = function() {
    return null;
  }, ht.cloneElement = function(b, R, V) {
    if (b == null)
      throw Error(
        "The argument must be a React element, but you passed " + b + "."
      );
    var P = F({}, b.props), vt = b.key;
    if (R != null)
      for (yt in R.key !== void 0 && (vt = "" + R.key), R)
        !Ft.call(R, yt) || yt === "key" || yt === "__self" || yt === "__source" || yt === "ref" && R.ref === void 0 || (P[yt] = R[yt]);
    var yt = arguments.length - 2;
    if (yt === 1) P.children = V;
    else if (1 < yt) {
      for (var _t = Array(yt), $ = 0; $ < yt; $++)
        _t[$] = arguments[$ + 2];
      P.children = _t;
    }
    return Vt(b.type, vt, P);
  }, ht.createContext = function(b) {
    return b = {
      $$typeof: g,
      _currentValue: b,
      _currentValue2: b,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, b.Provider = b, b.Consumer = {
      $$typeof: h,
      _context: b
    }, b;
  }, ht.createElement = function(b, R, V) {
    var P, vt = {}, yt = null;
    if (R != null)
      for (P in R.key !== void 0 && (yt = "" + R.key), R)
        Ft.call(R, P) && P !== "key" && P !== "__self" && P !== "__source" && (vt[P] = R[P]);
    var _t = arguments.length - 2;
    if (_t === 1) vt.children = V;
    else if (1 < _t) {
      for (var $ = Array(_t), lt = 0; lt < _t; lt++)
        $[lt] = arguments[lt + 2];
      vt.children = $;
    }
    if (b && b.defaultProps)
      for (P in _t = b.defaultProps, _t)
        vt[P] === void 0 && (vt[P] = _t[P]);
    return Vt(b, yt, vt);
  }, ht.createRef = function() {
    return { current: null };
  }, ht.forwardRef = function(b) {
    return { $$typeof: S, render: b };
  }, ht.isValidElement = ot, ht.lazy = function(b) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: b },
      _init: gt
    };
  }, ht.memo = function(b, R) {
    return {
      $$typeof: M,
      type: b,
      compare: R === void 0 ? null : R
    };
  }, ht.startTransition = Bt, ht.unstable_useCacheRefresh = function() {
    return mt.H.useCacheRefresh();
  }, ht.use = function(b) {
    return mt.H.use(b);
  }, ht.useActionState = function(b, R, V) {
    return mt.H.useActionState(b, R, V);
  }, ht.useCallback = function(b, R) {
    return mt.H.useCallback(b, R);
  }, ht.useContext = function(b) {
    return mt.H.useContext(b);
  }, ht.useDebugValue = function() {
  }, ht.useDeferredValue = function(b, R) {
    return mt.H.useDeferredValue(b, R);
  }, ht.useEffect = function(b, R) {
    return mt.H.useEffect(b, R);
  }, ht.useEffectEvent = function(b) {
    return mt.H.useEffectEvent(b);
  }, ht.useId = function() {
    return mt.H.useId();
  }, ht.useImperativeHandle = function(b, R, V) {
    return mt.H.useImperativeHandle(b, R, V);
  }, ht.useInsertionEffect = function(b, R) {
    return mt.H.useInsertionEffect(b, R);
  }, ht.useLayoutEffect = function(b, R) {
    return mt.H.useLayoutEffect(b, R);
  }, ht.useMemo = function(b, R) {
    return mt.H.useMemo(b, R);
  }, ht.useOptimistic = function(b, R) {
    return mt.H.useOptimistic(b, R);
  }, ht.useReducer = function(b, R, V) {
    return mt.H.useReducer(b, R, V);
  }, ht.useRef = function(b) {
    return mt.H.useRef(b);
  }, ht.useState = function(b) {
    return mt.H.useState(b);
  }, ht.useSyncExternalStore = function(b, R, V) {
    return mt.H.useSyncExternalStore(
      b,
      R,
      V
    );
  }, ht.useTransition = function() {
    return mt.H.useTransition();
  }, ht.version = "19.3.0", ht;
}
var t0;
function Mo() {
  return t0 || (t0 = 1, so.exports = My()), so.exports;
}
var D = Mo(), ro = { exports: {} }, Zu = {}, oo = { exports: {} }, fo = {};
var e0;
function Oy() {
  return e0 || (e0 = 1, (function(i) {
    function o(Y, et) {
      var I = Y.length;
      Y.push(et);
      t: for (; 0 < I; ) {
        var gt = I - 1 >>> 1, dt = Y[gt];
        if (0 < m(dt, et))
          Y[gt] = et, Y[I] = dt, I = gt;
        else break t;
      }
    }
    function r(Y) {
      return Y.length === 0 ? null : Y[0];
    }
    function s(Y) {
      if (Y.length === 0) return null;
      var et = Y[0], I = Y.pop();
      if (I !== et) {
        Y[0] = I;
        t: for (var gt = 0, dt = Y.length, Bt = dt >>> 1; gt < Bt; ) {
          var Ct = 2 * (gt + 1) - 1, W = Y[Ct], b = Ct + 1, R = Y[b];
          if (0 > m(W, I))
            b < dt && 0 > m(R, W) ? (Y[gt] = R, Y[b] = I, gt = b) : (Y[gt] = W, Y[Ct] = I, gt = Ct);
          else if (b < dt && 0 > m(R, I))
            Y[gt] = R, Y[b] = I, gt = b;
          else break t;
        }
      }
      return et;
    }
    function m(Y, et) {
      var I = Y.sortIndex - et.sortIndex;
      return I !== 0 ? I : Y.id - et.id;
    }
    if (i.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      i.unstable_now = function() {
        return h.now();
      };
    } else {
      var g = Date, S = g.now();
      i.unstable_now = function() {
        return g.now() - S;
      };
    }
    var A = [], M = [], _ = 1, v = null, j = 3, U = !1, Q = !1, L = !1, F = !1, rt = typeof setTimeout == "function" ? setTimeout : null, G = typeof clearTimeout == "function" ? clearTimeout : null, Z = typeof setImmediate < "u" ? setImmediate : null;
    function Ot(Y) {
      for (var et = r(M); et !== null; ) {
        if (et.callback === null) s(M);
        else if (et.startTime <= Y)
          s(M), et.sortIndex = et.expirationTime, o(A, et);
        else break;
        et = r(M);
      }
    }
    function ct(Y) {
      if (L = !1, Ot(Y), !Q)
        if (r(A) !== null)
          Q = !0, Yt || (Yt = !0, ot());
        else {
          var et = r(M);
          et !== null && qt(ct, et.startTime - Y);
        }
    }
    var Yt = !1, J = -1, mt = 5, Ft = -1;
    function Vt() {
      return F ? !0 : !(i.unstable_now() - Ft < mt);
    }
    function at() {
      if (F = !1, Yt) {
        var Y = i.unstable_now();
        Ft = Y;
        var et = !0;
        try {
          t: {
            Q = !1, L && (L = !1, G(J), J = -1), U = !0;
            var I = j;
            try {
              e: {
                for (Ot(Y), v = r(A); v !== null && !(v.expirationTime > Y && Vt()); ) {
                  var gt = v.callback;
                  if (typeof gt == "function") {
                    v.callback = null, j = v.priorityLevel;
                    var dt = gt(
                      v.expirationTime <= Y
                    );
                    if (Y = i.unstable_now(), typeof dt == "function") {
                      v.callback = dt, Ot(Y), et = !0;
                      break e;
                    }
                    v === r(A) && s(A), Ot(Y);
                  } else s(A);
                  v = r(A);
                }
                if (v !== null) et = !0;
                else {
                  var Bt = r(M);
                  Bt !== null && qt(
                    ct,
                    Bt.startTime - Y
                  ), et = !1;
                }
              }
              break t;
            } finally {
              v = null, j = I, U = !1;
            }
            et = void 0;
          }
        } finally {
          et ? ot() : Yt = !1;
        }
      }
    }
    var ot;
    if (typeof Z == "function")
      ot = function() {
        Z(at);
      };
    else if (typeof MessageChannel < "u") {
      var st = new MessageChannel(), St = st.port2;
      st.port1.onmessage = at, ot = function() {
        St.postMessage(null);
      };
    } else
      ot = function() {
        rt(at, 0);
      };
    function qt(Y, et) {
      J = rt(function() {
        Y(i.unstable_now());
      }, et);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(Y) {
      Y.callback = null;
    }, i.unstable_forceFrameRate = function(Y) {
      0 > Y || 125 < Y ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : mt = 0 < Y ? Math.floor(1e3 / Y) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, i.unstable_next = function(Y) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var et = 3;
          break;
        default:
          et = j;
      }
      var I = j;
      j = et;
      try {
        return Y();
      } finally {
        j = I;
      }
    }, i.unstable_requestPaint = function() {
      F = !0;
    }, i.unstable_runWithPriority = function(Y, et) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Y = 3;
      }
      var I = j;
      j = Y;
      try {
        return et();
      } finally {
        j = I;
      }
    }, i.unstable_scheduleCallback = function(Y, et, I) {
      var gt = i.unstable_now();
      switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? gt + I : gt) : I = gt, Y) {
        case 1:
          var dt = -1;
          break;
        case 2:
          dt = 250;
          break;
        case 5:
          dt = 1073741823;
          break;
        case 4:
          dt = 1e4;
          break;
        default:
          dt = 5e3;
      }
      return dt = I + dt, Y = {
        id: _++,
        callback: et,
        priorityLevel: Y,
        startTime: I,
        expirationTime: dt,
        sortIndex: -1
      }, I > gt ? (Y.sortIndex = I, o(M, Y), r(A) === null && Y === r(M) && (L ? (G(J), J = -1) : L = !0, qt(ct, I - gt))) : (Y.sortIndex = dt, o(A, Y), Q || U || (Q = !0, Yt || (Yt = !0, ot()))), Y;
    }, i.unstable_shouldYield = Vt, i.unstable_wrapCallback = function(Y) {
      var et = j;
      return function() {
        var I = j;
        j = et;
        try {
          return Y.apply(this, arguments);
        } finally {
          j = I;
        }
      };
    };
  })(fo)), fo;
}
var l0;
function Cy() {
  return l0 || (l0 = 1, oo.exports = Oy()), oo.exports;
}
var mo = { exports: {} }, ze = {};
var a0;
function zy() {
  if (a0) return ze;
  a0 = 1;
  var i = Mo();
  function o(_) {
    var v = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        v += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + _ + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var s = {
    d: {
      f: r,
      r: function() {
        throw Error(o(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, m = /* @__PURE__ */ Symbol.for("react.portal"), h = /* @__PURE__ */ Symbol.for("react.recoverable"), g = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function S(_, v, j) {
    var U = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: m,
      key: U == null ? null : U === g ? g : "" + U,
      children: _,
      containerInfo: v,
      implementation: j
    };
  }
  var A = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function M(_, v) {
    if (_ === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return ze.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, ze.browser = function(_) {
    return { $$typeof: h, _reason: _ };
  }, ze.createPortal = function(_, v) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(o(299));
    return S(_, v, null, j);
  }, ze.flushSync = function(_) {
    var v = A.T, j = s.p;
    try {
      if (A.T = null, s.p = 2, _) return _();
    } finally {
      A.T = v, s.p = j, s.d.f();
    }
  }, ze.preconnect = function(_, v) {
    typeof _ == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, s.d.C(_, v));
  }, ze.prefetchDNS = function(_) {
    typeof _ == "string" && s.d.D(_);
  }, ze.preinit = function(_, v) {
    if (typeof _ == "string" && v && typeof v.as == "string") {
      var j = v.as, U = M(j, v.crossOrigin), Q = typeof v.integrity == "string" ? v.integrity : void 0, L = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      j === "style" ? s.d.S(
        _,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: U,
          integrity: Q,
          fetchPriority: L
        }
      ) : j === "script" && s.d.X(_, {
        crossOrigin: U,
        integrity: Q,
        fetchPriority: L,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, ze.preinitModule = function(_, v) {
    if (typeof _ == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var j = M(
            v.as,
            v.crossOrigin
          );
          s.d.M(_, {
            crossOrigin: j,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && s.d.M(_);
  }, ze.preload = function(_, v) {
    if (typeof _ == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var j = v.as, U = M(j, v.crossOrigin);
      s.d.L(_, j, {
        crossOrigin: U,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, ze.preloadModule = function(_, v) {
    if (typeof _ == "string")
      if (v) {
        var j = M(v.as, v.crossOrigin);
        s.d.m(_, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: j,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else s.d.m(_);
  }, ze.requestFormReset = function(_) {
    s.d.r(_);
  }, ze.unstable_batchedUpdates = function(_, v) {
    return _(v);
  }, ze.useFormState = function(_, v, j) {
    return A.H.useFormState(_, v, j);
  }, ze.useFormStatus = function() {
    return A.H.useHostTransitionStatus();
  }, ze.version = "19.3.0", ze;
}
var n0;
function Ay() {
  if (n0) return mo.exports;
  n0 = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (o) {
        console.error(o);
      }
  }
  return i(), mo.exports = zy(), mo.exports;
}
var u0;
function jy() {
  if (u0) return Zu;
  u0 = 1;
  var i = Cy(), o = Mo(), r = Ay();
  function s(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function m(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function h(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function g(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function S(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function A(t) {
    if (h(t) !== t)
      throw Error(s(188));
  }
  function M(t) {
    var e = t.alternate;
    if (!e) {
      if (e = h(t), e === null) throw Error(s(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return A(n), t;
          if (u === a) return A(n), e;
          u = u.sibling;
        }
        throw Error(s(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var c = !1, f = n.child; f; ) {
          if (f === l) {
            c = !0, l = n, a = u;
            break;
          }
          if (f === a) {
            c = !0, a = n, l = u;
            break;
          }
          f = f.sibling;
        }
        if (!c) {
          for (f = u.child; f; ) {
            if (f === l) {
              c = !0, l = u, a = n;
              break;
            }
            if (f === a) {
              c = !0, a = u, l = n;
              break;
            }
            f = f.sibling;
          }
          if (!c) throw Error(s(189));
        }
      }
      if (l.alternate !== a) throw Error(s(190));
    }
    if (l.tag !== 3) throw Error(s(188));
    return l.stateNode.current === l ? t : e;
  }
  function _(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = _(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function v(t, e, l, a, n, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && v(
        t.child,
        e,
        l,
        a,
        n,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function j(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function U(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function Q(t) {
    var e = [null, null], l = j(t);
    return l === null || L(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function L(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && L(
        t,
        e,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function F(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(s(559));
    }
  }
  var rt = null, G = null;
  function Z(t, e, l) {
    return t === l ? !0 : t === e ? (rt = t, !0) : !1;
  }
  function Ot(t, e, l) {
    return t === l ? (G = t, !1) : t === e ? (G !== null && (rt = t), !0) : !1;
  }
  function ct(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Yt(t, e, l) {
    for (var a = 0, n = t; n; n = l(n)) a++;
    n = 0;
    for (var u = e; u; u = l(u)) n++;
    for (; 0 < a - n; ) t = l(t), a--;
    for (; 0 < n - a; ) e = l(e), n--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var J = Object.assign, mt = /* @__PURE__ */ Symbol.for("react.element"), Ft = /* @__PURE__ */ Symbol.for("react.transitional.element"), Vt = /* @__PURE__ */ Symbol.for("react.portal"), at = /* @__PURE__ */ Symbol.for("react.fragment"), ot = /* @__PURE__ */ Symbol.for("react.strict_mode"), st = /* @__PURE__ */ Symbol.for("react.profiler"), St = /* @__PURE__ */ Symbol.for("react.consumer"), qt = /* @__PURE__ */ Symbol.for("react.context"), Y = /* @__PURE__ */ Symbol.for("react.forward_ref"), et = /* @__PURE__ */ Symbol.for("react.suspense"), I = /* @__PURE__ */ Symbol.for("react.suspense_list"), gt = /* @__PURE__ */ Symbol.for("react.memo"), dt = /* @__PURE__ */ Symbol.for("react.lazy"), Bt = /* @__PURE__ */ Symbol.for("react.activity"), Ct = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), W = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), b = /* @__PURE__ */ Symbol.for("react.view_transition"), R = /* @__PURE__ */ Symbol.for("react.recoverable"), V = Symbol.iterator;
  function P(t) {
    return t === null || typeof t != "object" ? null : (t = V && t[V] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var vt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function yt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === vt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case at:
        return "Fragment";
      case st:
        return "Profiler";
      case ot:
        return "StrictMode";
      case et:
        return "Suspense";
      case I:
        return "SuspenseList";
      case Bt:
        return "Activity";
      case b:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Vt:
          return "Portal";
        case qt:
          return t.displayName || "Context";
        case St:
          return (t._context.displayName || "Context") + ".Consumer";
        case Y:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case gt:
          return e = t.displayName || null, e !== null ? e : yt(t.type) || "Memo";
        case dt:
          e = t._payload, t = t._init;
          try {
            return yt(t(e));
          } catch {
          }
      }
    return null;
  }
  var _t = Array.isArray, $ = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, lt = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Qt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, It = [], re = -1;
  function ae(t) {
    return { current: t };
  }
  function Rt(t) {
    0 > re || (t.current = It[re], It[re] = null, re--);
  }
  function zt(t, e) {
    re++, It[re] = t.current, t.current = e;
  }
  var q = ae(null), ut = ae(null), Nt = ae(null), ie = ae(null);
  function Ht(t, e) {
    switch (zt(Nt, e), zt(ut, t), zt(q, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? ih(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = ih(e), t = ch(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    Rt(q), zt(q, t);
  }
  function xt() {
    Rt(q), Rt(ut), Rt(Nt);
  }
  function jl(t) {
    var e = t.memoizedState;
    e !== null && (Qn._currentValue = e.memoizedState, zt(ie, t)), e = q.current;
    var l = ch(e, t.type);
    e !== l && (zt(ut, t), zt(q, l));
  }
  function tl(t) {
    ut.current === t && (Rt(q), Rt(ut)), ie.current === t && (Rt(ie), Qn._currentValue = Qt);
  }
  var wl, Oa;
  function De(t) {
    if (wl === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        wl = e && e[1] || "", Oa = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + wl + t + Oa;
  }
  var Ca = !1;
  function ol(t, e) {
    if (!t || Ca) return "";
    Ca = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var H = function() {
                throw Error();
              };
              if (Object.defineProperty(H.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(H, []);
                } catch (X) {
                  var E = X;
                }
                Reflect.construct(t, [], H);
              } else {
                try {
                  H.call();
                } catch (X) {
                  E = X;
                }
                H = !1;
                try {
                  var C = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), H = !0, new t();
                } finally {
                  H && (C !== void 0 ? Object.defineProperty(t.prototype, "props", C) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (X) {
                E = X;
              }
              (H = t()) && typeof H.catch == "function" && H.catch(function() {
              });
            }
          } catch (X) {
            if (X && E && typeof X.stack == "string")
              return [X.stack, E.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), c = u[0], f = u[1];
      if (c && f) {
        var y = c.split(`
`), N = f.split(`
`);
        for (n = a = 0; a < y.length && !y[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < N.length && !N[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === y.length || n === N.length)
          for (a = y.length - 1, n = N.length - 1; 1 <= a && 0 <= n && y[a] !== N[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (y[a] !== N[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || y[a] !== N[n]) {
                  var z = `
` + y[a].replace(" at new ", " at ");
                  return t.displayName && z.includes("<anonymous>") && (z = z.replace("<anonymous>", t.displayName)), z;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Ca = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? De(l) : "";
  }
  function Fn(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return De(t.type);
      case 16:
        return De("Lazy");
      case 13:
        return t.child !== e && e !== null ? De("Suspense Fallback") : De("Suspense");
      case 19:
        return De("SuspenseList");
      case 0:
      case 15:
        return ol(t.type, !1);
      case 11:
        return ol(t.type.render, !1);
      case 1:
        return ol(t.type, !0);
      case 31:
        return De("Activity");
      case 30:
        return De("ViewTransition");
      default:
        return "";
    }
  }
  function $l(t) {
    try {
      var e = "", l = null;
      do
        e += Fn(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var w = Object.prototype.hasOwnProperty, it = i.unstable_scheduleCallback, At = i.unstable_cancelCallback, Ae = i.unstable_shouldYield, ne = i.unstable_requestPaint, Zt = i.unstable_now, je = i.unstable_getCurrentPriorityLevel, ve = i.unstable_ImmediatePriority, kl = i.unstable_UserBlockingPriority, Fl = i.unstable_NormalPriority, Rc = i.unstable_LowPriority, Wu = i.unstable_IdlePriority, x = i.log, K = i.unstable_setDisableYieldValue, Tt = null, Et = null;
  function Ee(t) {
    if (typeof x == "function" && K(t), Et && typeof Et.setStrictMode == "function")
      try {
        Et.setStrictMode(Tt, t);
      } catch {
      }
  }
  var ge = Math.clz32 ? Math.clz32 : H0, Wn = Math.log, B0 = Math.LN2;
  function H0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Wn(t) / B0 | 0) | 0;
  }
  var Iu = 256, Pu = 262144, ti = 4194304;
  function za(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function ei(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~u, a !== 0 ? n = za(a) : (c &= f, c !== 0 ? n = za(c) : l || (l = f & ~t, l !== 0 && (n = za(l))))) : (f = a & ~u, f !== 0 ? n = za(f) : c !== 0 ? n = za(c) : l || (l = a & ~t, l !== 0 && (n = za(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function In(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function jo(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - ge(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function L0(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function wo() {
    var t = ti;
    return ti <<= 1, (ti & 62914560) === 0 && (ti = 4194304), t;
  }
  function Dc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Pn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Y0(t, e, l, a, n, u) {
    var c = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var f = t.entanglements, y = t.expirationTimes, N = t.hiddenUpdates;
    for (l = c & ~l; 0 < l; ) {
      var z = 31 - ge(l), H = 1 << z;
      f[z] = 0, y[z] = -1;
      var E = N[z];
      if (E !== null)
        for (N[z] = null, z = 0; z < E.length; z++) {
          var C = E[z];
          C !== null && (C.lane &= -536870913);
        }
      l &= ~H;
    }
    a !== 0 && Ro(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(c & ~e));
  }
  function Ro(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - ge(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function Do(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - ge(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function Uo(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : Uc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function Uc(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Bc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Bo() {
    var t = lt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Qh(t.type));
  }
  function Ho(t, e) {
    var l = lt.p;
    try {
      return lt.p = t, e();
    } finally {
      lt.p = l;
    }
  }
  var Rl = Math.random().toString(36).slice(2), Te = "__reactFiber$" + Rl, Ye = "__reactProps$" + Rl, an = "__reactContainer$" + Rl, Lo = "__reactEvents$" + Rl, q0 = "__reactListeners$" + Rl, G0 = "__reactHandles$" + Rl, Yo = "__reactResources$" + Rl, tu = "__reactMarker$" + Rl, li = "__reactLoad$" + Rl;
  function ai(t) {
    delete t[Te], delete t[Ye], delete t[q0], delete t[G0];
  }
  function Aa(t) {
    var e;
    if (e = t[Te]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[an] || l[Te]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Nh(t); t !== null; ) {
            if (l = t[Te]) return l;
            t = Nh(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function nn(t) {
    if (t = t[Te] || t[an]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function eu(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(s(33));
  }
  function un(t) {
    var e = t[Yo];
    return e || (e = t[Yo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function be(t) {
    t[tu] = !0;
  }
  function qo(t) {
    t[li] = void 0;
  }
  var Go = /* @__PURE__ */ new Set(), Xo = {};
  function ja(t, e) {
    cn(t, e), cn(t + "Capture", e);
  }
  function cn(t, e) {
    for (Xo[t] = e, t = 0; t < e.length; t++)
      Go.add(e[t]);
  }
  var X0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Vo = {}, Qo = {};
  function V0(t) {
    return w.call(Qo, t) ? !0 : w.call(Vo, t) ? !1 : X0.test(t) ? Qo[t] = !0 : (Vo[t] = !0, !1);
  }
  var Gt = !1;
  function Zo() {
    var t = Gt;
    return Gt = !1, t;
  }
  function ni(t, e, l) {
    if (V0(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function ui(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function Dl(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, a);
    }
  }
  function Ze(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Ko(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Q0(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(c) {
          l = "" + c, u.call(this, c);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(c) {
          l = "" + c;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function Hc(t) {
    if (!t._valueTracker) {
      var e = Ko(t) ? "checked" : "value";
      t._valueTracker = Q0(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Jo(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = Ko(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var Z0 = /[\n"\\]/g;
  function el(t) {
    return t.replace(
      Z0,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Lc(t, e, l, a, n, u, c, f) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), e != null ? c === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ze(e)) : t.value !== "" + Ze(e) && (t.value = "" + Ze(e)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), e != null ? c === "number" && t.value == e ? Yc(t, Ze(t.value)) : Yc(t, Ze(e)) : l != null ? Yc(t, Ze(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.name = "" + Ze(f) : t.removeAttribute("name");
  }
  function $o(t, e, l, a, n, u, c, f) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        Hc(t);
        return;
      }
      l = l != null ? "" + Ze(l) : "", e = e != null ? "" + Ze(e) : l, f || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = f ? t.checked : !!a, t.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), Hc(t);
  }
  function Yc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function sn(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Ze(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function ko(t, e, l) {
    if (e != null && (e = "" + Ze(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ze(l) : "";
  }
  function Fo(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(s(92));
        if (_t(a)) {
          if (1 < a.length) throw Error(s(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = Ze(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), Hc(t);
  }
  function rn(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var K0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Wo(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || K0.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Io(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(s(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Gt = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Wo(t, n, a), Gt = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && Wo(t, u, e[u]);
  }
  function qc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var J0 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), $0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ii(t) {
    return $0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function pl() {
  }
  var Gc = null;
  function Xc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var on = null, fn = null;
  function Po(t) {
    var e = nn(t);
    if (e && (t = e.stateNode)) {
      var l = t[Ye] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Lc(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + el(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[Ye] || null;
                if (!n) throw Error(s(90));
                Lc(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              a = l[e], a.form === t.form && Jo(a);
          }
          break t;
        case "textarea":
          ko(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && sn(t, !!l.multiple, e, !1);
      }
    }
  }
  var Vc = !1;
  function tf(t, e, l) {
    if (Vc) return t(e, l);
    Vc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (Vc = !1, (on !== null || fn !== null) && (ic(), on && (e = on, t = fn, fn = on = null, Po(e), t)))
        for (e = 0; e < t.length; e++) Po(t[e]);
    }
  }
  function lu(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[Ye] || null;
    if (a === null) return null;
    l = a[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        s(231, e, typeof l)
      );
    return l;
  }
  var Ul = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Qc = !1;
  if (Ul)
    try {
      var au = {};
      Object.defineProperty(au, "passive", {
        get: function() {
          Qc = !0;
        }
      }), window.addEventListener("test", au, au), window.removeEventListener("test", au, au);
    } catch {
      Qc = !1;
    }
  var Wl = null, Zc = null, ci = null;
  function ef() {
    if (ci) return ci;
    var t, e = Zc, l = e.length, a, n = "value" in Wl ? Wl.value : Wl.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var c = l - t;
    for (a = 1; a <= c && e[l - a] === n[u - a]; a++) ;
    return ci = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function si(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function ri() {
    return !0;
  }
  function lf() {
    return !1;
  }
  function Ue(t) {
    function e(l, a, n, u, c) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = c, this.currentTarget = null;
      for (var f in t)
        t.hasOwnProperty(f) && (l = t[f], this[f] = l ? l(u) : u[f]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? ri : lf, this.isPropagationStopped = lf, this;
    }
    return J(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = ri);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = ri);
      },
      persist: function() {
      },
      isPersistent: ri
    }), e;
  }
  var Il = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, oi = Ue(Il), nu = J({}, Il, { view: 0, detail: 0 }), k0 = Ue(nu), Kc, Jc, uu, fi = J({}, nu, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: kc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== uu && (uu && t.type === "mousemove" ? (Kc = t.screenX - uu.screenX, Jc = t.screenY - uu.screenY) : Jc = Kc = 0, uu = t), Kc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Jc;
    }
  }), af = Ue(fi), F0 = J({}, fi, { dataTransfer: 0 }), W0 = Ue(F0), I0 = J({}, nu, { relatedTarget: 0 }), $c = Ue(I0), P0 = J({}, Il, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), tv = Ue(P0), ev = J({}, Il, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), lv = Ue(ev), av = J({}, Il, { data: 0 }), nf = Ue(av), nv = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, uv = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, iv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function cv(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = iv[t]) ? !!e[t] : !1;
  }
  function kc() {
    return cv;
  }
  var sv = J({}, nu, {
    key: function(t) {
      if (t.key) {
        var e = nv[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = si(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? uv[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: kc,
    charCode: function(t) {
      return t.type === "keypress" ? si(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? si(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), rv = Ue(sv), ov = J({}, fi, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), uf = Ue(ov), fv = J({}, Il, { submitter: 0 }), dv = Ue(fv), mv = J({}, nu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: kc
  }), hv = Ue(mv), vv = J({}, Il, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), gv = Ue(vv), yv = J({}, fi, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), bv = Ue(yv), pv = J({}, Il, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Sv = Ue(pv), _v = [9, 13, 27, 32], Fc = Ul && "CompositionEvent" in window, iu = null;
  Ul && "documentMode" in document && (iu = document.documentMode);
  var Ev = Ul && "TextEvent" in window && !iu, cf = Ul && (!Fc || iu && 8 < iu && 11 >= iu), sf = " ", rf = !1;
  function of(t, e) {
    switch (t) {
      case "keyup":
        return _v.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function ff(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var dn = !1;
  function Tv(t, e) {
    switch (t) {
      case "compositionend":
        return ff(e);
      case "keypress":
        return e.which !== 32 ? null : (rf = !0, sf);
      case "textInput":
        return t = e.data, t === sf && rf ? null : t;
      default:
        return null;
    }
  }
  function Nv(t, e) {
    if (dn)
      return t === "compositionend" || !Fc && of(t, e) ? (t = ef(), ci = Zc = Wl = null, dn = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return cf && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var xv = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function df(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!xv[t.type] : e === "textarea";
  }
  function mf(t, e, l, a) {
    on ? fn ? fn.push(a) : fn = [a] : on = a, e = dc(e, "onChange"), 0 < e.length && (l = new oi(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var cu = null, su = null;
  function Mv(t) {
    th(t, 0);
  }
  function di(t) {
    var e = eu(t);
    if (Jo(e)) return t;
  }
  function hf(t, e) {
    if (t === "change") return e;
  }
  var vf = !1;
  if (Ul) {
    var Wc;
    if (Ul) {
      var Ic = "oninput" in document;
      if (!Ic) {
        var gf = document.createElement("div");
        gf.setAttribute("oninput", "return;"), Ic = typeof gf.oninput == "function";
      }
      Wc = Ic;
    } else Wc = !1;
    vf = Wc && (!document.documentMode || 9 < document.documentMode);
  }
  function yf() {
    cu && (cu.detachEvent("onpropertychange", bf), su = cu = null);
  }
  function bf(t) {
    if (t.propertyName === "value" && di(su)) {
      var e = [];
      mf(
        e,
        su,
        t,
        Xc(t)
      ), tf(Mv, e);
    }
  }
  function Ov(t, e, l) {
    t === "focusin" ? (yf(), cu = e, su = l, cu.attachEvent("onpropertychange", bf)) : t === "focusout" && yf();
  }
  function Cv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return di(su);
  }
  function zv(t, e) {
    if (t === "click") return di(e);
  }
  function Av(t, e) {
    if (t === "input" || t === "change")
      return di(e);
  }
  function jv(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Ke = typeof Object.is == "function" ? Object.is : jv;
  function ru(t, e) {
    if (Ke(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!w.call(e, n) || !Ke(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function Pc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function pf(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Sf(t, e) {
    var l = pf(t);
    t = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = t + l.textContent.length, t <= e && a >= e)
          return { node: l, offset: e - t };
        t = a;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = pf(l);
    }
  }
  function _f(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? _f(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Ef(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Pc(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Pc(t.document);
    }
    return e;
  }
  function ts(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var wv = Ul && "documentMode" in document && 11 >= document.documentMode, mn = null, es = null, ou = null, ls = !1;
  function Tf(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    ls || mn == null || mn !== Pc(a) || (a = mn, "selectionStart" in a && ts(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), ou && ru(ou, a) || (ou = a, a = dc(es, "onSelect"), 0 < a.length && (e = new oi(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = mn)));
  }
  function wa(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var hn = {
    animationend: wa("Animation", "AnimationEnd"),
    animationiteration: wa("Animation", "AnimationIteration"),
    animationstart: wa("Animation", "AnimationStart"),
    transitionrun: wa("Transition", "TransitionRun"),
    transitionstart: wa("Transition", "TransitionStart"),
    transitioncancel: wa("Transition", "TransitionCancel"),
    transitionend: wa("Transition", "TransitionEnd")
  }, as = {}, Nf = {};
  Ul && (Nf = document.createElement("div").style, "AnimationEvent" in window || (delete hn.animationend.animation, delete hn.animationiteration.animation, delete hn.animationstart.animation), "TransitionEvent" in window || delete hn.transitionend.transition);
  function Ra(t) {
    if (as[t]) return as[t];
    if (!hn[t]) return t;
    var e = hn[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Nf)
        return as[t] = e[l];
    return t;
  }
  var xf = Ra("animationend"), Mf = Ra("animationiteration"), Of = Ra("animationstart"), Rv = Ra("transitionrun"), Dv = Ra("transitionstart"), Uv = Ra("transitioncancel"), Cf = Ra("transitionend"), zf = /* @__PURE__ */ new Map(), ns = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  ns.push("scrollEnd");
  function fl(t, e) {
    zf.set(t, e), ja(e, [t]);
  }
  var Bv = 0;
  function Bl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = vl.identifierPrefix;
    var l = Bv++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function Af(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = Dn;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = t[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          e = e == null ? n : e + (" " + n);
        }
      }
    return e ?? t.default;
  }
  function Hl(t, e) {
    return t = Af(t), e = Af(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var mi = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, ll = [], vn = 0, us = 0;
  function hi() {
    for (var t = vn, e = us = vn = 0; e < t; ) {
      var l = ll[e];
      ll[e++] = null;
      var a = ll[e];
      ll[e++] = null;
      var n = ll[e];
      ll[e++] = null;
      var u = ll[e];
      if (ll[e++] = null, a !== null && n !== null) {
        var c = a.pending;
        c === null ? n.next = n : (n.next = c.next, c.next = n), a.pending = n;
      }
      u !== 0 && jf(l, n, u);
    }
  }
  function vi(t, e, l, a) {
    ll[vn++] = t, ll[vn++] = e, ll[vn++] = l, ll[vn++] = a, us |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function is(t, e, l, a) {
    return vi(t, e, l, a), gi(t);
  }
  function Da(t, e) {
    return vi(t, null, null, e), gi(t);
  }
  function jf(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - ge(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function gi(t) {
    if (50 < wu)
      throw wu = 0, uc = null, Error(s(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var gn = {};
  function Hv(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function qe(t, e, l, a) {
    return new Hv(t, e, l, a);
  }
  function cs(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Ll(t, e) {
    var l = t.alternate;
    return l === null ? (l = qe(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function wf(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function yi(t, e, l, a, n, u) {
    var c = 0;
    if (a = t, typeof a == "function") cs(a) && (c = 1);
    else if (typeof a == "string")
      c = fy(
        t,
        l,
        q.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case Bt:
          return t = qe(31, l, e, n), t.elementType = Bt, t.lanes = u, t;
        case at:
          return Ua(l.children, n, u, e);
        case ot:
          c = 8, n |= 24;
          break;
        case st:
          return t = qe(12, l, e, n | 2), t.elementType = st, t.lanes = u, t;
        case et:
          return t = qe(13, l, e, n), t.elementType = et, t.lanes = u, t;
        case I:
          return t = qe(19, l, e, n), t.elementType = I, t.lanes = u, t;
        case Ct:
        case b:
          return t = n | 32, t = qe(30, l, e, t), t.elementType = b, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case qt:
                c = 10;
                break t;
              case St:
                c = 9;
                break t;
              case Y:
                c = 11;
                break t;
              case gt:
                c = 14;
                break t;
              case dt:
                c = 16, a = null;
                break t;
            }
          c = 29, l = Error(
            s(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = qe(c, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function Ua(t, e, l, a) {
    return t = qe(7, t, a, e), t.lanes = l, t;
  }
  function ss(t, e, l) {
    return t = qe(6, t, null, e), t.lanes = l, t;
  }
  function Rf(t) {
    var e = qe(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function rs(t, e, l) {
    return e = qe(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var Df = /* @__PURE__ */ new WeakMap();
  function al(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Df.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: $l(e)
      }, Df.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: $l(e)
    };
  }
  var yn = [], bn = 0, bi = null, fu = 0, nl = [], ul = 0, Pl = null, Sl = 1, _l = "";
  function Yl(t, e) {
    yn[bn++] = fu, yn[bn++] = bi, bi = t, fu = e;
  }
  function Uf(t, e, l) {
    nl[ul++] = Sl, nl[ul++] = _l, nl[ul++] = Pl, Pl = t;
    var a = Sl;
    t = _l;
    var n = 32 - ge(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - ge(e) + n;
    if (30 < u) {
      var c = n - n % 5;
      u = (a & (1 << c) - 1).toString(32), a >>= c, n -= c, Sl = 1 << 32 - ge(e) + n | l << n | a, _l = u + t;
    } else
      Sl = 1 << u | l << n | a, _l = t;
  }
  function pi(t) {
    t.return !== null && (Yl(t, 1), Uf(t, 1, 0));
  }
  function os(t) {
    for (; t === bi; )
      bi = yn[--bn], yn[bn] = null, fu = yn[--bn], yn[bn] = null;
    for (; t === Pl; )
      Pl = nl[--ul], nl[ul] = null, _l = nl[--ul], nl[ul] = null, Sl = nl[--ul], nl[ul] = null;
  }
  function Bf(t, e) {
    nl[ul++] = Sl, nl[ul++] = _l, nl[ul++] = Pl, Sl = e.id, _l = e.overflow, Pl = t;
  }
  var pe = null, te = null, Mt = !1, ta = null, il = !1, fs = Error(s(519));
  function ea(t) {
    var e = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw du(al(e, t)), fs;
  }
  function Hf(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[Te] = t, e[Ye] = a, l) {
      case "dialog":
        wt("cancel", e), wt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        wt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Du.length; l++)
          wt(Du[l], e);
        break;
      case "source":
        wt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        wt("error", e), wt("load", e);
        break;
      case "details":
        wt("toggle", e);
        break;
      case "input":
        wt("invalid", e), $o(
          e,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        wt("invalid", e);
        break;
      case "textarea":
        wt("invalid", e), Fo(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || nh(e.textContent, l) ? (a.popover != null && (wt("beforetoggle", e), wt("toggle", e)), a.onScroll != null && wt("scroll", e), a.onScrollEnd != null && wt("scrollend", e), a.onClick != null && (e.onclick = pl), e = !0) : e = !1, e || ea(t, !0);
  }
  function Si(t) {
    for (pe = t.return; pe; )
      switch (pe.tag) {
        case 5:
        case 31:
        case 13:
          il = !1;
          return;
        case 27:
        case 3:
          il = !0;
          return;
        default:
          pe = pe.return;
      }
  }
  function pn(t) {
    if (t !== pe) return !1;
    if (!Mt) return Si(t), Mt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Gr(t.type, t.memoizedProps)), l = !l), l && te && ea(t), Si(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(317));
      te = Th(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(317));
      te = Th(t);
    } else
      e === 27 ? (e = te, ya(t.type) ? (t = Fr, Fr = null, te = t) : te = e) : te = pe ? sl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Ba() {
    te = pe = null, Mt = !1;
  }
  function ds() {
    var t = ta;
    return t !== null && (Ve === null ? Ve = t : Ve.push.apply(
      Ve,
      t
    ), ta = null), t;
  }
  function du(t) {
    ta === null ? ta = [t] : ta.push(t);
  }
  var ms = ae(null), Ha = null, ql = null;
  function la(t, e, l) {
    zt(ms, e._currentValue), e._currentValue = l;
  }
  function Gl(t) {
    t._currentValue = ms.current, Rt(ms);
  }
  function _i(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function hs(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var c = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var f = u;
          u = n;
          for (var y = 0; y < e.length; y++)
            if (f.context === e[y]) {
              u.lanes |= l, f = u.alternate, f !== null && (f.lanes |= l), _i(
                u.return,
                l,
                t
              ), a || (c = null);
              break t;
            }
          u = f.next;
        }
      } else if (n.tag === 18) {
        if (c = n.return, c === null) throw Error(s(341));
        c.lanes |= l, u = c.alternate, u !== null && (u.lanes |= l), _i(c, l, t), c = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, c = n.alternate, c !== null && (c.lanes |= l), _i(
          n.return,
          l,
          t
        ), c = n.child, c = c !== null ? c.sibling : null) : c = n.child;
      if (c !== null) c.return = n;
      else
        for (c = n; c !== null; ) {
          if (c === t) {
            c = null;
            break;
          }
          if (n = c.sibling, n !== null) {
            n.return = c.return, c = n;
            break;
          }
          c = c.return;
        }
      n = c;
    }
  }
  function La(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var c = n.alternate;
        if (c === null) throw Error(s(387));
        if (c = c.memoizedProps, c !== null) {
          var f = n.type;
          Ke(n.pendingProps.value, c.value) || (t !== null ? t.push(f) : t = [f]);
        }
      } else if (n === ie.current) {
        if (c = n.alternate, c === null) throw Error(s(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(Qn) : t = [Qn]);
      }
      n = n.return;
    }
    return t !== null && hs(
      e,
      t,
      l,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Ei(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ke(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Ya(t) {
    Ha = t, ql = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Ne(t) {
    return Lf(Ha, t);
  }
  function Ti(t, e) {
    return Ha === null && Ya(t), Lf(t, e);
  }
  function Lf(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, ql === null) {
      if (t === null) throw Error(s(308));
      ql = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else ql = ql.next = e;
    return l;
  }
  var Lv = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, Yv = i.unstable_scheduleCallback, qv = i.unstable_NormalPriority, fe = {
    $$typeof: qt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function vs() {
    return {
      controller: new Lv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function mu(t) {
    t.refCount--, t.refCount === 0 && Yv(qv, function() {
      t.controller.abort();
    });
  }
  function Yf(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var hu = null;
  function Gv(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var vu = null, gs = 0, qa = 0, Sn = null;
  function Xv(t, e) {
    if (vu === null) {
      var l = vu = [];
      gs = 0, qa = wr(), Sn = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return gs++, e.then(qf, qf), e;
  }
  function qf() {
    if (--gs === 0 && (hu = null, vu !== null)) {
      Sn !== null && (Sn.status = "fulfilled");
      var t = vu;
      vu = null, qa = 0, Sn = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Vv(t, e) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var n = 0; n < l.length; n++) (0, l[n])(e);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var Gf = $.S;
  $.S = function(t, e) {
    if (Rm = Zt(), typeof e == "object" && e !== null && typeof e.then == "function" && Xv(t, e), hu !== null)
      for (var l = Ln; l !== null; )
        Yf(l, hu), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = Ln; a !== null; )
        Yf(a, l), a = a.next;
      if (qa !== 0) {
        a = hu, a === null && (a = hu = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    Gf !== null && Gf(t, e);
  };
  var Ga = ae(null);
  function ys() {
    var t = Ga.current;
    return t !== null ? t : Pt.pooledCache;
  }
  function Ni(t, e) {
    e === null ? zt(Ga, Ga.current) : zt(Ga, e.pool);
  }
  function Xf() {
    var t = ys();
    return t === null ? null : { parent: fe._currentValue, pool: t };
  }
  var _n = Error(s(460)), bs = Error(s(474)), xi = Error(s(542)), Mi = { then: function() {
  } };
  function Vf(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Qf(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(pl, pl), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Kf(t), t === void 0 && !("reason" in e) ? Error(s(600)) : t;
      default:
        if (typeof e.status == "string") e.then(pl, pl);
        else {
          if (t = Pt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(s(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Kf(t), t;
        }
        throw Va = e, _n;
    }
  }
  function Xa(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Va = l, _n) : l;
    }
  }
  var Va = null;
  function Zf() {
    if (Va === null) throw Error(s(459));
    var t = Va;
    return Va = null, t;
  }
  function Kf(t) {
    if (t === _n || t === xi)
      throw Error(s(483));
  }
  var En = null, gu = 0;
  function Oi(t) {
    var e = gu;
    return gu += 1, En === null && (En = []), Qf(En, t, e);
  }
  function aa(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Ci(t, e) {
    throw e.$$typeof === mt ? Error(s(525)) : (t = Object.prototype.toString.call(e), Error(
      s(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Jf(t) {
    function e(T, p) {
      if (t) {
        var O = T.deletions;
        O === null ? (T.deletions = [p], T.flags |= 16) : O.push(p);
      }
    }
    function l(T, p) {
      if (!t) return null;
      for (; p !== null; )
        e(T, p), p = p.sibling;
      return null;
    }
    function a(T) {
      for (var p = /* @__PURE__ */ new Map(); T !== null; )
        T.key === null ? p.set(T.index, T) : p.set(T.key, T), T = T.sibling;
      return p;
    }
    function n(T, p) {
      return T = Ll(T, p), T.index = 0, T.sibling = null, T;
    }
    function u(T, p, O) {
      return T.index = O, t ? (O = T.alternate, O !== null ? (O = O.index, O < p ? (T.flags |= 2, p) : O) : (T.flags |= 134217730, p)) : (T.flags |= 1048576, p);
    }
    function c(T) {
      return t && T.alternate === null && (T.flags |= 134217730), T;
    }
    function f(T, p, O, B) {
      return p === null || p.tag !== 6 ? (p = ss(O, T.mode, B), p.return = T, p) : (p = n(p, O), p.return = T, p);
    }
    function y(T, p, O, B) {
      var k = O.type;
      return k === at ? (T = z(
        T,
        p,
        O.props.children,
        B,
        O.key
      ), aa(T, O), T) : p !== null && (p.elementType === k || typeof k == "object" && k !== null && k.$$typeof === dt && Xa(k) === p.type) ? (p = n(p, O.props), aa(p, O), p.return = T, p) : (p = yi(
        O.type,
        O.key,
        O.props,
        null,
        T.mode,
        B
      ), aa(p, O), p.return = T, p);
    }
    function N(T, p, O, B) {
      return p === null || p.tag !== 4 || p.stateNode.containerInfo !== O.containerInfo || p.stateNode.implementation !== O.implementation ? (p = rs(O, T.mode, B), p.return = T, p) : (p = n(p, O.children || []), p.return = T, p);
    }
    function z(T, p, O, B, k) {
      return p === null || p.tag !== 7 ? (p = Ua(
        O,
        T.mode,
        B,
        k
      ), p.return = T, p) : (p = n(p, O), p.return = T, p);
    }
    function H(T, p, O) {
      if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint")
        return p = ss(
          "" + p,
          T.mode,
          O
        ), p.return = T, p;
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case Ft:
            return O = yi(
              p.type,
              p.key,
              p.props,
              null,
              T.mode,
              O
            ), aa(O, p), O.return = T, O;
          case Vt:
            return p = rs(
              p,
              T.mode,
              O
            ), p.return = T, p;
          case dt:
            return p = Xa(p), H(T, p, O);
        }
        if (_t(p) || P(p))
          return p = Ua(
            p,
            T.mode,
            O,
            null
          ), p.return = T, p;
        if (typeof p.then == "function")
          return H(T, Oi(p), O);
        if (p.$$typeof === qt)
          return H(
            T,
            Ti(T, p),
            O
          );
        Ci(T, p);
      }
      return null;
    }
    function E(T, p, O, B) {
      var k = p !== null ? p.key : null;
      if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint")
        return k !== null ? null : f(T, p, "" + O, B);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case Ft:
            return O.key === k ? y(T, p, O, B) : null;
          case Vt:
            return O.key === k ? N(T, p, O, B) : null;
          case dt:
            return O = Xa(O), E(T, p, O, B);
        }
        if (_t(O) || P(O))
          return k !== null ? null : z(T, p, O, B, null);
        if (typeof O.then == "function")
          return E(
            T,
            p,
            Oi(O),
            B
          );
        if (O.$$typeof === qt)
          return E(
            T,
            p,
            Ti(T, O),
            B
          );
        Ci(T, O);
      }
      return null;
    }
    function C(T, p, O, B, k) {
      if (typeof B == "string" && B !== "" || typeof B == "number" || typeof B == "bigint")
        return T = T.get(O) || null, f(p, T, "" + B, k);
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case Ft:
            return T = T.get(
              B.key === null ? O : B.key
            ) || null, y(p, T, B, k);
          case Vt:
            return T = T.get(
              B.key === null ? O : B.key
            ) || null, N(p, T, B, k);
          case dt:
            return B = Xa(B), C(
              T,
              p,
              O,
              B,
              k
            );
        }
        if (_t(B) || P(B))
          return T = T.get(O) || null, z(p, T, B, k, null);
        if (typeof B.then == "function")
          return C(
            T,
            p,
            O,
            Oi(B),
            k
          );
        if (B.$$typeof === qt)
          return C(
            T,
            p,
            O,
            Ti(p, B),
            k
          );
        Ci(p, B);
      }
      return null;
    }
    function X(T, p, O, B) {
      for (var k = null, Ut = null, nt = p, ft = p = 0, he = null; nt !== null && ft < O.length; ft++) {
        nt.index > ft ? (he = nt, nt = null) : he = nt.sibling;
        var Lt = E(
          T,
          nt,
          O[ft],
          B
        );
        if (Lt === null) {
          nt === null && (nt = he);
          break;
        }
        t && nt && Lt.alternate === null && e(T, nt), p = u(Lt, p, ft), Ut === null ? k = Lt : Ut.sibling = Lt, Ut = Lt, nt = he;
      }
      if (ft === O.length)
        return l(T, nt), Mt && Yl(T, ft), k;
      if (nt === null) {
        for (; ft < O.length; ft++)
          nt = H(T, O[ft], B), nt !== null && (p = u(
            nt,
            p,
            ft
          ), Ut === null ? k = nt : Ut.sibling = nt, Ut = nt);
        return Mt && Yl(T, ft), k;
      }
      for (nt = a(nt); ft < O.length; ft++)
        he = C(
          nt,
          T,
          ft,
          O[ft],
          B
        ), he !== null && (t && (Lt = he.alternate, Lt !== null && nt.delete(Lt.key === null ? ft : Lt.key)), p = u(
          he,
          p,
          ft
        ), Ut === null ? k = he : Ut.sibling = he, Ut = he);
      return t && nt.forEach(function(Ea) {
        return e(T, Ea);
      }), Mt && Yl(T, ft), k;
    }
    function tt(T, p, O, B) {
      if (O == null) throw Error(s(151));
      for (var k = null, Ut = null, nt = p, ft = p = 0, he = null, Lt = O.next(); nt !== null && !Lt.done; ft++, Lt = O.next()) {
        nt.index > ft ? (he = nt, nt = null) : he = nt.sibling;
        var Ea = E(T, nt, Lt.value, B);
        if (Ea === null) {
          nt === null && (nt = he);
          break;
        }
        t && nt && Ea.alternate === null && e(T, nt), p = u(Ea, p, ft), Ut === null ? k = Ea : Ut.sibling = Ea, Ut = Ea, nt = he;
      }
      if (Lt.done)
        return l(T, nt), Mt && Yl(T, ft), k;
      if (nt === null) {
        for (; !Lt.done; ft++, Lt = O.next())
          Lt = H(T, Lt.value, B), Lt !== null && (p = u(Lt, p, ft), Ut === null ? k = Lt : Ut.sibling = Lt, Ut = Lt);
        return Mt && Yl(T, ft), k;
      }
      for (nt = a(nt); !Lt.done; ft++, Lt = O.next())
        Lt = C(nt, T, ft, Lt.value, B), Lt !== null && (t && (he = Lt.alternate, he !== null && nt.delete(
          he.key === null ? ft : he.key
        )), p = u(Lt, p, ft), Ut === null ? k = Lt : Ut.sibling = Lt, Ut = Lt);
      return t && nt.forEach(function(Ty) {
        return e(T, Ty);
      }), Mt && Yl(T, ft), k;
    }
    function pt(T, p, O, B) {
      if (typeof O == "object" && O !== null && O.type === at && O.key === null && O.props.ref === void 0 && (O = O.props.children), typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case Ft:
            t: {
              for (var k = O.key; p !== null; ) {
                if (p.key === k) {
                  if (k = O.type, k === at) {
                    if (p.tag === 7) {
                      l(
                        T,
                        p.sibling
                      ), B = n(
                        p,
                        O.props.children
                      ), aa(B, O), B.return = T, T = B;
                      break t;
                    }
                  } else if (p.elementType === k || typeof k == "object" && k !== null && k.$$typeof === dt && Xa(k) === p.type) {
                    l(
                      T,
                      p.sibling
                    ), B = n(p, O.props), aa(B, O), B.return = T, T = B;
                    break t;
                  }
                  l(T, p);
                  break;
                } else e(T, p);
                p = p.sibling;
              }
              O.type === at ? (B = Ua(
                O.props.children,
                T.mode,
                B,
                O.key
              ), aa(B, O), B.return = T, T = B) : (B = yi(
                O.type,
                O.key,
                O.props,
                null,
                T.mode,
                B
              ), aa(B, O), B.return = T, T = B);
            }
            return c(T);
          case Vt:
            t: {
              for (k = O.key; p !== null; ) {
                if (p.key === k)
                  if (p.tag === 4 && p.stateNode.containerInfo === O.containerInfo && p.stateNode.implementation === O.implementation) {
                    l(
                      T,
                      p.sibling
                    ), B = n(p, O.children || []), B.return = T, T = B;
                    break t;
                  } else {
                    l(T, p);
                    break;
                  }
                else e(T, p);
                p = p.sibling;
              }
              B = rs(O, T.mode, B), B.return = T, T = B;
            }
            return c(T);
          case dt:
            return O = Xa(O), pt(
              T,
              p,
              O,
              B
            );
        }
        if (_t(O))
          return X(
            T,
            p,
            O,
            B
          );
        if (P(O)) {
          if (k = P(O), typeof k != "function") throw Error(s(150));
          return O = k.call(O), tt(
            T,
            p,
            O,
            B
          );
        }
        if (typeof O.then == "function")
          return pt(
            T,
            p,
            Oi(O),
            B
          );
        if (O.$$typeof === qt)
          return pt(
            T,
            p,
            Ti(T, O),
            B
          );
        Ci(T, O);
      }
      return typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint" ? (O = "" + O, p !== null && p.tag === 6 ? (l(T, p.sibling), B = n(p, O), B.return = T, T = B) : (l(T, p), B = ss(O, T.mode, B), B.return = T, T = B), c(T)) : l(T, p);
    }
    return function(T, p, O, B) {
      try {
        gu = 0;
        var k = pt(
          T,
          p,
          O,
          B
        );
        return En = null, k;
      } catch (nt) {
        if (nt === _n || nt === xi) throw nt;
        var Ut = qe(29, nt, null, T.mode);
        return Ut.lanes = B, Ut.return = T, Ut;
      }
    };
  }
  var Qa = Jf(!0), $f = Jf(!1), na = !1;
  function ps(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Ss(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function ua(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ia(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Xt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = gi(t), jf(t, null, l), e;
    }
    return vi(t, a, e, l), gi(t);
  }
  function yu(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, Do(t, l);
    }
  }
  function _s(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var c = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = c : u = u.next = c, l = l.next;
        } while (l !== null);
        u === null ? n = u = e : u = u.next = e;
      } else n = u = e;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var Es = !1;
  function bu() {
    if (Es) {
      var t = Sn;
      if (t !== null) throw t;
    }
  }
  function pu(t, e, l, a) {
    Es = !1;
    var n = t.updateQueue;
    na = !1;
    var u = n.firstBaseUpdate, c = n.lastBaseUpdate, f = n.shared.pending;
    if (f !== null) {
      n.shared.pending = null;
      var y = f, N = y.next;
      y.next = null, c === null ? u = N : c.next = N, c = y;
      var z = t.alternate;
      z !== null && (z = z.updateQueue, f = z.lastBaseUpdate, f !== c && (f === null ? z.firstBaseUpdate = N : f.next = N, z.lastBaseUpdate = y));
    }
    if (u !== null) {
      var H = n.baseState;
      c = 0, z = N = y = null, f = u;
      do {
        var E = f.lane & -536870913, C = E !== f.lane;
        if (C ? (Dt & E) === E : (a & E) === E) {
          E !== 0 && E === qa && (Es = !0), z !== null && (z = z.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          t: {
            var X = t, tt = f;
            E = e;
            var pt = l;
            switch (tt.tag) {
              case 1:
                if (X = tt.payload, typeof X == "function") {
                  H = X.call(pt, H, E);
                  break t;
                }
                H = X;
                break t;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = tt.payload, E = typeof X == "function" ? X.call(pt, H, E) : X, E == null) break t;
                H = J({}, H, E);
                break t;
              case 2:
                na = !0;
            }
          }
          E = f.callback, E !== null && (t.flags |= 64, C && (t.flags |= 8192), C = n.callbacks, C === null ? n.callbacks = [E] : C.push(E));
        } else
          C = {
            lane: E,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, z === null ? (N = z = C, y = H) : z = z.next = C, c |= E;
        if (f = f.next, f === null) {
          if (f = n.shared.pending, f === null)
            break;
          C = f, f = C.next, C.next = null, n.lastBaseUpdate = C, n.shared.pending = null;
        }
      } while (!0);
      z === null && (y = H), n.baseState = y, n.firstBaseUpdate = N, n.lastBaseUpdate = z, u === null && (n.shared.lanes = 0), ma |= c, t.lanes = c, t.memoizedState = H;
    }
  }
  function kf(t, e) {
    if (typeof t != "function")
      throw Error(s(191, t));
    t.call(e);
  }
  function Ff(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        kf(l[t], e);
  }
  var ca = ae(null), zi = ae(0);
  function Wf(t, e) {
    t = Kl, zt(zi, t), zt(ca, e), Kl = t | e.baseLanes;
  }
  function Ts() {
    zt(zi, Kl), zt(ca, ca.current);
  }
  function Ns() {
    Kl = zi.current, Rt(ca), Rt(zi);
  }
  var xe = ae(null), we = null;
  function sa(t) {
    var e = t.alternate;
    zt(Me, Me.current & 1), zt(xe, t), we === null && (e === null || ca.current !== null || e.memoizedState !== null) && (we = t);
  }
  function xs(t) {
    zt(Me, Me.current), zt(xe, t), we === null && (we = t);
  }
  function If(t) {
    t.tag === 22 ? (zt(Me, Me.current), zt(xe, t), we === null && (we = t)) : ra();
  }
  function ra() {
    zt(Me, Me.current), zt(xe, xe.current);
  }
  function Je(t) {
    Rt(xe), we === t && (we = null), Rt(Me);
  }
  var Me = ae(0);
  function Su(t, e) {
    zt(xe, xe.current), zt(Me, e);
  }
  function Ms(t) {
    Rt(Me), Rt(xe), we === t && (we = null);
  }
  function Ai(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || $r(l) || kr(l)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Xl = 0, bt = null, Wt = null, de = null, ji = !1, Tn = !1, Za = !1, wi = 0, _u = 0, Nn = null, Qv = 0;
  function ce() {
    throw Error(s(321));
  }
  function Os(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Ke(t[l], e[l])) return !1;
    return !0;
  }
  function Cs(t, e, l, a, n, u) {
    return Xl = u, bt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, $.H = t === null || t.memoizedState === null ? Ud : Bd, Za = !1, u = l(a, n), Za = !1, Tn && (u = td(
      e,
      l,
      a,
      n
    )), Pf(t), u;
  }
  function Pf(t) {
    $.H = Yi;
    var e = Wt !== null && Wt.next !== null;
    if (Xl = 0, de = Wt = bt = null, ji = !1, _u = 0, Nn = null, e) throw Error(s(300));
    t === null || me || (t = t.dependencies, t !== null && Ei(t) && (me = !0));
  }
  function td(t, e, l, a) {
    bt = t;
    var n = 0;
    do {
      if (Tn && (Nn = null), _u = 0, Tn = !1, 25 <= n) throw Error(s(301));
      if (n += 1, de = Wt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      $.H = Iv, u = e(l, a);
    } while (Tn);
    return u;
  }
  function Zv() {
    var t = $.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Eu(e) : e, t = t.useState()[0], (Wt !== null ? Wt.memoizedState : null) !== t && (bt.flags |= 1024), e;
  }
  function zs() {
    var t = wi !== 0;
    return wi = 0, t;
  }
  function As(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function js(t) {
    if (ji) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      ji = !1;
    }
    Xl = 0, de = Wt = bt = null, Tn = !1, _u = wi = 0, Nn = null;
  }
  function Be() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return de === null ? bt.memoizedState = de = t : de = de.next = t, de;
  }
  function oe() {
    if (Wt === null) {
      var t = bt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Wt.next;
    var e = de === null ? bt.memoizedState : de.next;
    if (e !== null)
      de = e, Wt = t;
    else {
      if (t === null)
        throw bt.alternate === null ? Error(s(467)) : Error(s(310));
      Wt = t, t = {
        memoizedState: Wt.memoizedState,
        baseState: Wt.baseState,
        baseQueue: Wt.baseQueue,
        queue: Wt.queue,
        next: null
      }, de === null ? bt.memoizedState = de = t : de = de.next = t;
    }
    return de;
  }
  function Ri() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Eu(t) {
    var e = _u;
    return _u += 1, Nn === null && (Nn = []), t = Qf(Nn, t, e), e = bt, (de === null ? e.memoizedState : de.next) === null && (e = e.alternate, $.H = e === null || e.memoizedState === null ? Ud : Bd), t;
  }
  function Di(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Eu(t);
      if (t.$$typeof === R) return;
      if (t.$$typeof === qt) return Ne(t);
    }
    throw Error(s(438, String(t)));
  }
  function ws(t) {
    var e = null, l = bt.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = bt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = Ri(), bt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = W;
    return e.index++, l;
  }
  function Vl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Ui(t) {
    var e = oe();
    return Rs(e, Wt, t);
  }
  function Rs(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(s(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var c = n.next;
        n.next = u.next, u.next = c;
      }
      e.baseQueue = n = u, a.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      e = n.next;
      var f = c = null, y = null, N = e, z = !1;
      do {
        var H = N.lane & -536870913;
        if (H !== N.lane ? (Dt & H) === H : (Xl & H) === H) {
          var E = N.revertLane;
          if (E === 0)
            y !== null && (y = y.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), H === qa && (z = !0);
          else if ((Xl & E) === E) {
            N = N.next, E === qa && (z = !0);
            continue;
          } else
            H = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, y === null ? (f = y = H, c = u) : y = y.next = H, bt.lanes |= E, ma |= E;
          H = N.action, Za && l(u, H), u = N.hasEagerState ? N.eagerState : l(u, H);
        } else
          E = {
            lane: H,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, y === null ? (f = y = E, c = u) : y = y.next = E, bt.lanes |= H, ma |= H;
        N = N.next;
      } while (N !== null && N !== e);
      if (y === null ? c = u : y.next = f, !Ke(u, t.memoizedState) && (me = !0, z && (l = Sn, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = c, t.baseQueue = y, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function Ds(t) {
    var e = oe(), l = e.queue;
    if (l === null) throw Error(s(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var c = n = n.next;
      do
        u = t(u, c.action), c = c.next;
      while (c !== n);
      Ke(u, e.memoizedState) || (me = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function ed(t, e, l) {
    var a = bt, n = oe(), u = Mt;
    if (u) {
      if (l === void 0) throw Error(s(407));
      l = l();
    } else l = e();
    var c = !Ke(
      (Wt || n).memoizedState,
      l
    );
    if (c && (n.memoizedState = l, me = !0), n = n.queue, Hs(nd.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || c || de !== null && (de.memoizedState.tag & 1) !== 0, xn(
      t ? 9 : 8,
      { destroy: void 0 },
      ad.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Pt === null) throw Error(s(349));
      u || (Xl & 127) !== 0 || ld(a, e, l);
    }
    return l;
  }
  function ld(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = bt.updateQueue, e === null ? (e = Ri(), bt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function ad(t, e, l, a) {
    e.value = l, e.getSnapshot = a, ud(e) && id(t);
  }
  function nd(t, e, l) {
    return l(function() {
      ud(e) && id(t);
    });
  }
  function ud(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Ke(t, l);
    } catch {
      return !0;
    }
  }
  function id(t) {
    var e = Da(t, 2);
    e !== null && Qe(e, t, 2);
  }
  function Us(t) {
    var e = Be();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), Za) {
        Ee(!0);
        try {
          l();
        } finally {
          Ee(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Vl,
      lastRenderedState: t
    }, e;
  }
  function cd(t, e, l, a) {
    return t.baseState = l, Rs(
      t,
      Wt,
      typeof a == "function" ? a : Vl
    );
  }
  function Kv(t, e, l, a, n) {
    if (Li(t)) throw Error(s(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          u.listeners.push(c);
        }
      };
      $.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, sd(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function sd(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = $.T, c = {};
      c.types = u !== null ? u.types : null, $.T = c;
      try {
        var f = l(n, a), y = $.S;
        y !== null && y(c, f), rd(t, e, f);
      } catch (N) {
        Bs(t, e, N);
      } finally {
        u !== null && c.types !== null && (u.types = c.types), $.T = u;
      }
    } else
      try {
        u = l(n, a), rd(t, e, u);
      } catch (N) {
        Bs(t, e, N);
      }
  }
  function rd(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        od(t, e, a);
      },
      function(a) {
        return Bs(t, e, a);
      }
    ) : od(t, e, l);
  }
  function od(t, e, l) {
    e.status = "fulfilled", e.value = l, fd(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, sd(t, l)));
  }
  function Bs(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, fd(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function fd(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function dd(t, e) {
    return e;
  }
  function md(t, e) {
    if (Mt) {
      var l = Pt.formState;
      if (l !== null) {
        t: {
          var a = bt;
          if (Mt) {
            if (te) {
              e: {
                for (var n = te, u = il; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (n = sl(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                te = sl(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            ea(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = Be(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: dd,
      lastRenderedState: e
    }, l.queue = a, l = wd.bind(
      null,
      bt,
      a
    ), a.dispatch = l, a = Us(!1), u = Xs.bind(
      null,
      bt,
      !1,
      a.queue
    ), a = Be(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = Kv.bind(
      null,
      bt,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function hd(t) {
    var e = oe();
    return vd(e, Wt, t);
  }
  function vd(t, e, l) {
    if (e = Rs(
      t,
      e,
      dd
    )[0], t = Ui(Vl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Eu(e);
      } catch (c) {
        throw c === _n ? xi : c;
      }
    else a = e;
    e = oe();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (bt.flags |= 2048, xn(
      9,
      { destroy: void 0 },
      Jv.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function Jv(t, e) {
    t.action = e;
  }
  function gd(t) {
    var e = oe(), l = Wt;
    if (l !== null)
      return vd(e, l, t);
    oe(), e = e.memoizedState, l = oe();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function xn(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = bt.updateQueue, e === null && (e = Ri(), bt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function yd() {
    return oe().memoizedState;
  }
  function Bi(t, e, l, a) {
    var n = Be();
    bt.flags |= t, n.memoizedState = xn(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Hi(t, e, l, a) {
    var n = oe();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Wt !== null && a !== null && Os(a, Wt.memoizedState.deps) ? n.memoizedState = xn(e, u, l, a) : (bt.flags |= t, n.memoizedState = xn(
      1 | e,
      u,
      l,
      a
    ));
  }
  function bd(t, e) {
    Bi(8390656, 8, t, e);
  }
  function Hs(t, e) {
    Hi(2048, 8, t, e);
  }
  function $v(t) {
    bt.flags |= 4;
    var e = bt.updateQueue;
    if (e === null)
      e = Ri(), bt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function pd(t) {
    var e = oe().memoizedState;
    return $v({ ref: e, nextImpl: t }), function() {
      if ((Xt & 2) !== 0) throw Error(s(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Sd(t, e) {
    return Hi(4, 2, t, e);
  }
  function _d(t, e) {
    return Hi(4, 4, t, e);
  }
  function Ed(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function Td(t, e, l) {
    l = l != null ? l.concat([t]) : null, Hi(4, 4, Ed.bind(null, e, t), l);
  }
  function Ls() {
  }
  function Nd(t, e) {
    var l = oe();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && Os(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function xd(t, e) {
    var l = oe();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && Os(e, a[1]))
      return a[0];
    if (a = t(), Za) {
      Ee(!0);
      try {
        t();
      } finally {
        Ee(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function Ys(t, e, l) {
    return l === void 0 || (Xl & 1073741824) !== 0 && (Dt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = Um(), bt.lanes |= t, ma |= t, l);
  }
  function Md(t, e, l, a) {
    return Ke(l, e) ? l : ca.current !== null ? (t = Ys(t, l, a), Ke(t, e) || (me = !0), t) : (Xl & 106) === 0 || (Xl & 1073741824) !== 0 && (Dt & 261930) === 0 ? (me = !0, t.memoizedState = l) : (t = Um(), bt.lanes |= t, ma |= t, e);
  }
  function Od(t, e, l, a, n) {
    var u = lt.p;
    lt.p = u !== 0 && 8 > u ? u : 8;
    var c = $.T, f = {};
    f.types = c !== null ? c.types : null, $.T = f, Xs(t, !1, e, l);
    try {
      var y = n(), N = $.S;
      if (N !== null && N(f, y), y !== null && typeof y == "object" && typeof y.then == "function") {
        var z = Vv(
          y,
          a
        );
        Tu(
          t,
          e,
          z,
          We(t)
        );
      } else
        Tu(
          t,
          e,
          a,
          We(t)
        );
    } catch (H) {
      Tu(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: H },
        We()
      );
    } finally {
      lt.p = u, c !== null && f.types !== null && (c.types = f.types), $.T = c;
    }
  }
  function kv() {
  }
  function qs(t, e, l, a) {
    if (t.tag !== 5) throw Error(s(476));
    var n = Cd(t).queue;
    Od(
      t,
      n,
      e,
      Qt,
      l === null ? kv : function() {
        return zd(t), l(a);
      }
    );
  }
  function Cd(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Qt,
      baseState: Qt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Vl,
        lastRenderedState: Qt
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Vl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function zd(t) {
    var e = Cd(t);
    e.next === null && (e = t.alternate.memoizedState), Tu(
      t,
      e.next.queue,
      {},
      We()
    );
  }
  function Gs() {
    return Ne(Qn);
  }
  function Ad() {
    return oe().memoizedState;
  }
  function jd() {
    return oe().memoizedState;
  }
  function Fv(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = We();
          t = ua(l);
          var a = ia(e, t, l);
          a !== null && (Qe(a, e, l), yu(a, e, l)), e = { cache: vs() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Wv(t, e, l) {
    var a = We();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Li(t) ? Rd(e, l) : (l = is(t, e, l, a), l !== null && (Qe(l, t, a), Dd(l, e, a)));
  }
  function wd(t, e, l) {
    var a = We();
    Tu(t, e, l, a);
  }
  function Tu(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Li(t)) Rd(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var c = e.lastRenderedState, f = u(c, l);
          if (n.hasEagerState = !0, n.eagerState = f, Ke(f, c))
            return vi(t, e, n, 0), Pt === null && hi(), !1;
        } catch {
        }
      if (l = is(t, e, n, a), l !== null)
        return Qe(l, t, a), Dd(l, e, a), !0;
    }
    return !1;
  }
  function Xs(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: wr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Li(t)) {
      if (e) throw Error(s(479));
    } else
      e = is(
        t,
        l,
        a,
        2
      ), e !== null && Qe(e, t, 2);
  }
  function Li(t) {
    var e = t.alternate;
    return t === bt || e !== null && e === bt;
  }
  function Rd(t, e) {
    Tn = ji = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function Dd(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, Do(t, l);
    }
  }
  var Yi = {
    readContext: Ne,
    use: Di,
    useCallback: ce,
    useContext: ce,
    useEffect: ce,
    useImperativeHandle: ce,
    useLayoutEffect: ce,
    useInsertionEffect: ce,
    useMemo: ce,
    useReducer: ce,
    useRef: ce,
    useState: ce,
    useDebugValue: ce,
    useDeferredValue: ce,
    useTransition: ce,
    useSyncExternalStore: ce,
    useId: ce,
    useHostTransitionStatus: ce,
    useFormState: ce,
    useActionState: ce,
    useOptimistic: ce,
    useMemoCache: ce,
    useCacheRefresh: ce,
    useEffectEvent: ce
  }, Ud = {
    readContext: Ne,
    use: Di,
    useCallback: function(t, e) {
      return Be().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Ne,
    useEffect: bd,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, Bi(
        4194308,
        4,
        Ed.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return Bi(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Bi(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = Be();
      e = e === void 0 ? null : e;
      var a = t();
      if (Za) {
        Ee(!0);
        try {
          t();
        } finally {
          Ee(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = Be();
      if (l !== void 0) {
        var n = l(e);
        if (Za) {
          Ee(!0);
          try {
            l(e);
          } finally {
            Ee(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = Wv.bind(
        null,
        bt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = Be();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Us(t);
      var e = t.queue, l = wd.bind(null, bt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: Ls,
    useDeferredValue: function(t, e) {
      var l = Be();
      return Ys(l, t, e);
    },
    useTransition: function() {
      var t = Us(!1);
      return t = Od.bind(
        null,
        bt,
        t.queue,
        !0,
        !1
      ), Be().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = bt, n = Be();
      if (Mt) {
        if (l === void 0)
          throw Error(s(407));
        l = l();
      } else {
        if (l = e(), Pt === null)
          throw Error(s(349));
        (Dt & 127) !== 0 || ld(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, bd(nd.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, xn(
        9,
        { destroy: void 0 },
        ad.bind(
          null,
          a,
          u,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = Be(), e = Pt.identifierPrefix;
      if (Mt) {
        var l = _l, a = Sl;
        l = (a & ~(1 << 32 - ge(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = wi++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Qv++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Gs,
    useFormState: md,
    useActionState: md,
    useOptimistic: function(t) {
      var e = Be();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Xs.bind(
        null,
        bt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: ws,
    useCacheRefresh: function() {
      return Be().memoizedState = Fv.bind(
        null,
        bt
      );
    },
    useEffectEvent: function(t) {
      var e = Be(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Xt & 2) !== 0)
          throw Error(s(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Bd = {
    readContext: Ne,
    use: Di,
    useCallback: Nd,
    useContext: Ne,
    useEffect: Hs,
    useImperativeHandle: Td,
    useInsertionEffect: Sd,
    useLayoutEffect: _d,
    useMemo: xd,
    useReducer: Ui,
    useRef: yd,
    useState: function() {
      return Ui(Vl);
    },
    useDebugValue: Ls,
    useDeferredValue: function(t, e) {
      var l = oe();
      return Md(
        l,
        Wt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Ui(Vl)[0], e = oe().memoizedState;
      return [
        typeof t == "boolean" ? t : Eu(t),
        e
      ];
    },
    useSyncExternalStore: ed,
    useId: Ad,
    useHostTransitionStatus: Gs,
    useFormState: hd,
    useActionState: hd,
    useOptimistic: function(t, e) {
      var l = oe();
      return cd(l, Wt, t, e);
    },
    useMemoCache: ws,
    useCacheRefresh: jd,
    useEffectEvent: pd
  }, Iv = {
    readContext: Ne,
    use: Di,
    useCallback: Nd,
    useContext: Ne,
    useEffect: Hs,
    useImperativeHandle: Td,
    useInsertionEffect: Sd,
    useLayoutEffect: _d,
    useMemo: xd,
    useReducer: Ds,
    useRef: yd,
    useState: function() {
      return Ds(Vl);
    },
    useDebugValue: Ls,
    useDeferredValue: function(t, e) {
      var l = oe();
      return Wt === null ? Ys(l, t, e) : Md(
        l,
        Wt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Ds(Vl)[0], e = oe().memoizedState;
      return [
        typeof t == "boolean" ? t : Eu(t),
        e
      ];
    },
    useSyncExternalStore: ed,
    useId: Ad,
    useHostTransitionStatus: Gs,
    useFormState: gd,
    useActionState: gd,
    useOptimistic: function(t, e) {
      var l = oe();
      return Wt !== null ? cd(l, Wt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: ws,
    useCacheRefresh: jd,
    useEffectEvent: pd
  };
  function Vs(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : J({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Qs = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = We(), n = ua(a);
      n.payload = e, l != null && (n.callback = l), e = ia(t, n, a), e !== null && (Qe(e, t, a), yu(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = We(), n = ua(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = ia(t, n, a), e !== null && (Qe(e, t, a), yu(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = We(), a = ua(l);
      a.tag = 2, e != null && (a.callback = e), e = ia(t, a, l), e !== null && (Qe(e, t, l), yu(e, t, l));
    }
  };
  function Hd(t, e, l, a, n, u, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, c) : e.prototype && e.prototype.isPureReactComponent ? !ru(l, a) || !ru(n, u) : !0;
  }
  function Ld(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && Qs.enqueueReplaceState(e, e.state, null);
  }
  function Ka(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = J({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function Yd(t) {
    mi(t);
  }
  function qd(t) {
    console.error(t);
  }
  function Gd(t) {
    mi(t);
  }
  function qi(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Xd(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Zs(t, e, l) {
    return l = ua(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      qi(t, e);
    }, l;
  }
  function Vd(t) {
    return t = ua(t), t.tag = 3, t;
  }
  function Qd(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        Xd(e, l, a);
      };
    }
    var c = l.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      Xd(e, l, a), typeof n != "function" && (ha === null ? ha = /* @__PURE__ */ new Set([this]) : ha.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function Pv(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && La(
        e,
        l,
        n,
        !0
      ), l = xe.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return we === null ? cc() : l.alternate === null && se === 0 && (se = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Mi ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), zr(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Mi ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), zr(t, a, n)), !1;
        }
        throw Error(s(435, l.tag));
      }
      return zr(t, a, n), cc(), !1;
    }
    if (Mt)
      return e = xe.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== fs && (t = Error(s(422), { cause: a }), du(al(t, l)))) : (a !== fs && (e = Error(s(423), {
        cause: a
      }), du(
        al(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = al(a, l), n = Zs(
        t.stateNode,
        a,
        n
      ), _s(t, n), se !== 4 && (se = 2)), !1;
    var u = Error(s(520), { cause: a });
    if (u = al(u, l), ju === null ? ju = [u] : ju.push(u), se !== 4 && (se = 2), e === null) return !0;
    a = al(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Zs(l.stateNode, a, t), _s(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (ha === null || !ha.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Vd(n), Qd(
              n,
              t,
              l,
              a
            ), _s(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Ks = Error(s(461)), me = !1;
  function ye(t, e, l, a) {
    e.child = t === null ? $f(e, null, l, a) : Qa(
      e,
      t.child,
      l,
      a
    );
  }
  function Zd(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var c = {};
      for (var f in a)
        f !== "ref" && (c[f] = a[f]);
    } else c = a;
    return Ya(e), a = Cs(
      t,
      e,
      l,
      c,
      u,
      n
    ), f = zs(), t !== null && !me ? (As(t, e, n), Ql(t, e, n)) : (Mt && f && pi(e), e.flags |= 1, ye(t, e, a, n), e.child);
  }
  function Kd(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !cs(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, Jd(
        t,
        e,
        u,
        a,
        n
      )) : (t = yi(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !tr(t, n)) {
      var c = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : ru, l(c, a) && t.ref === e.ref)
        return Ql(t, e, n);
    }
    return e.flags |= 1, t = Ll(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Jd(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (ru(u, a) && t.ref === e.ref)
        if (me = !1, e.pendingProps = a = u, tr(t, n))
          (t.flags & 131072) !== 0 && (me = !0);
        else
          return e.lanes = t.lanes, Ql(t, e, n);
    }
    return Js(
      t,
      e,
      l,
      a,
      n
    );
  }
  function $d(t, e, l, a) {
    var n = a.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, t !== null) {
          for (a = e.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, e.child = null;
        return kd(
          t,
          e,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Ni(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? Wf(e, u) : Ts(), If(e);
      else
        return a = e.lanes = 536870912, kd(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (Ni(e, u.cachePool), Wf(e, u), ra(), e.memoizedState = null) : (t !== null && Ni(e, null), Ts(), ra());
    return ye(t, e, n, l), e.child;
  }
  function Nu(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function kd(t, e, l, a, n) {
    var u = ys();
    return u = u === null ? null : { parent: fe._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && Ni(e, null), Ts(), If(e), t !== null && La(t, e, a, !0), e.childLanes = n, null;
  }
  function Gi(t, e) {
    return e = Xi(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Fd(t, e, l) {
    return Qa(e, t.child, null, l), t = Gi(e, e.pendingProps), t.flags |= 2, Je(e), e.memoizedState = null, t;
  }
  function tg(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (Mt) {
        if (a.mode === "hidden")
          return t = Gi(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Nu(null, t);
        if (xs(e), (t = te) ? (t = Eh(
          t,
          il
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Pl !== null ? { id: Sl, overflow: _l } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Rf(t), l.return = e, e.child = l, pe = e, te = null)) : t = null, t === null) throw ea(e);
        return e.lanes = 536870912, null;
      }
      return Gi(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var c = u.dehydrated;
      if (xs(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = Fd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(s(558));
      else if (me || La(t, e, l, !1), n = (l & t.childLanes) !== 0, me || n) {
        if (ca.current === null) {
          if (a = Pt, a !== null && (c = Uo(a, l), c !== 0 && c !== u.retryLane))
            throw u.retryLane = c, Da(t, c), Qe(a, t, c), Ks;
          cc();
        }
        e = Fd(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, te = sl(c.nextSibling), pe = e, Mt = !0, ta = null, il = !1, t !== null && Bf(e, t), e = Gi(e, a), e.flags |= 134221824;
      return e;
    }
    return t = Ll(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Mn(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(s(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Js(t, e, l, a, n) {
    return Ya(e), l = Cs(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = zs(), t !== null && !me ? (As(t, e, n), Ql(t, e, n)) : (Mt && a && pi(e), e.flags |= 1, ye(t, e, l, n), e.child);
  }
  function Wd(t, e, l, a, n, u) {
    return Ya(e), e.updateQueue = null, l = td(
      e,
      a,
      l,
      n
    ), Pf(t), a = zs(), t !== null && !me ? (As(t, e, u), Ql(t, e, u)) : (Mt && a && pi(e), e.flags |= 1, ye(t, e, l, u), e.child);
  }
  function Id(t, e, l, a, n) {
    if (Ya(e), e.stateNode === null) {
      var u = gn, c = l.contextType;
      typeof c == "object" && c !== null && (u = Ne(c)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Qs, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, ps(e), c = l.contextType, u.context = typeof c == "object" && c !== null ? Ne(c) : gn, u.state = e.memoizedState, c = l.getDerivedStateFromProps, typeof c == "function" && (Vs(
        e,
        l,
        c,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (c = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), c !== u.state && Qs.enqueueReplaceState(u, u.state, null), pu(e, a, u, n), bu(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var f = e.memoizedProps, y = Ka(l, f);
      u.props = y;
      var N = u.context, z = l.contextType;
      c = gn, typeof z == "object" && z !== null && (c = Ne(z));
      var H = l.getDerivedStateFromProps;
      z = typeof H == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = e.pendingProps !== f, z || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || N !== c) && Ld(
        e,
        u,
        a,
        c
      ), na = !1;
      var E = e.memoizedState;
      u.state = E, pu(e, a, u, n), bu(), N = e.memoizedState, f || E !== N || na ? (typeof H == "function" && (Vs(
        e,
        l,
        H,
        a
      ), N = e.memoizedState), (y = na || Hd(
        e,
        l,
        y,
        a,
        E,
        N,
        c
      )) ? (z || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = N), u.props = a, u.state = N, u.context = c, a = y) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Ss(t, e), c = e.memoizedProps, z = Ka(l, c), u.props = z, H = e.pendingProps, E = u.context, N = l.contextType, y = gn, typeof N == "object" && N !== null && (y = Ne(N)), f = l.getDerivedStateFromProps, (N = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c !== H || E !== y) && Ld(
        e,
        u,
        a,
        y
      ), na = !1, E = e.memoizedState, u.state = E, pu(e, a, u, n), bu();
      var C = e.memoizedState;
      c !== H || E !== C || na || t !== null && t.dependencies !== null && Ei(t.dependencies) ? (typeof f == "function" && (Vs(
        e,
        l,
        f,
        a
      ), C = e.memoizedState), (z = na || Hd(
        e,
        l,
        z,
        a,
        E,
        C,
        y
      ) || t !== null && t.dependencies !== null && Ei(t.dependencies)) ? (N || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, C, y), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        C,
        y
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && E === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && E === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = C), u.props = a, u.state = C, u.context = y, a = z) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && E === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && E === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, Mn(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = Qa(
      e,
      t.child,
      null,
      n
    ), e.child = Qa(
      e,
      null,
      l,
      n
    )) : ye(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = Ql(
      t,
      e,
      n
    ), t;
  }
  function Pd(t, e, l, a) {
    return Ba(), e.flags |= 256, ye(t, e, l, a), e.child;
  }
  var $s = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ks(t) {
    return { baseLanes: t, cachePool: Xf() };
  }
  function Fs(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Fe), t;
  }
  function tm(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, c;
    if ((c = u) || (c = t !== null && t.memoizedState === null ? !1 : (Me.current & 2) !== 0), c && (n = !0, e.flags &= -129), c = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (Mt) {
        if (n ? sa(e) : ra(), (t = te) ? (t = Eh(
          t,
          il
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Pl !== null ? { id: Sl, overflow: _l } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Rf(t), l.return = e, e.child = l, pe = e, te = null)) : t = null, t === null) throw ea(e);
        return kr(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (ra(), n = e.mode, u = Xi(
        { mode: "hidden", children: u },
        n
      ), a = Ua(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = ks(l), a.childLanes = Fs(
        t,
        c,
        l
      ), e.memoizedState = $s, Nu(null, a)) : (sa(e), Ws(e, u));
    }
    var f = t.memoizedState;
    if (f !== null) {
      var y = f.dehydrated;
      if (y !== null)
        return eg(
          t,
          e,
          u,
          c,
          a,
          y,
          f,
          l
        );
    }
    return n ? (ra(), n = a.fallback, u = e.mode, f = t.child, y = f.sibling, a = Ll(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, y !== null ? n = Ll(y, n) : (n = Ua(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Nu(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = ks(l) : (u = n.cachePool, u !== null ? (f = fe._currentValue, u = u.parent !== f ? { parent: f, pool: f } : u) : u = Xf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = Fs(
      t,
      c,
      l
    ), e.memoizedState = $s, Nu(t.child, a)) : (sa(e), l = t.child, t = l.sibling, l = Ll(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (c = e.deletions, c === null ? (e.deletions = [t], e.flags |= 16) : c.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Ws(t, e) {
    return e = Xi(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Xi(t, e) {
    return t = qe(22, t, null, e), t.lanes = 0, t;
  }
  function Vi(t, e, l) {
    return Qa(e, t.child, null, l), t = Ws(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function eg(t, e, l, a, n, u, c, f) {
    if (l)
      return e.flags & 256 ? (sa(e), e.flags &= -257, Vi(
        t,
        e,
        f
      )) : e.memoizedState !== null ? (ra(), e.child = t.child, e.flags |= 128, null) : (ra(), u = n.fallback, c = e.mode, n = Xi(
        { mode: "visible", children: n.children },
        c
      ), u = Ua(
        u,
        c,
        f,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, Qa(e, t.child, null, f), n = e.child, n.memoizedState = ks(f), n.childLanes = Fs(
        t,
        a,
        f
      ), e.memoizedState = $s, Nu(null, n));
    if (sa(e), kr(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var y = a.dgst;
      return a = y, a !== "" && (n = Error(s(419)), n.stack = "", n.digest = a, du({ value: n, source: null, stack: null })), Vi(
        t,
        e,
        f
      );
    }
    if (me || La(t, e, f, !1), a = (f & t.childLanes) !== 0, me || a) {
      if (ca.current !== null)
        return Vi(
          t,
          e,
          f
        );
      if (a = Pt, a !== null && (n = Uo(
        a,
        f
      ), n !== 0 && n !== c.retryLane))
        throw c.retryLane = n, Da(t, n), Qe(a, t, n), Ks;
      return $r(u) || cc(), Vi(
        t,
        e,
        f
      );
    }
    return $r(u) ? (e.flags |= 192, e.child = t.child, null) : (t = c.treeContext, te = sl(u.nextSibling), pe = e, Mt = !0, ta = null, il = !1, t !== null && Bf(e, t), e = Ws(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function em(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), _i(t.return, e, l);
  }
  function lm(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && Ai(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function Qi(t, e, l, a, n, u) {
    var c = t.memoizedState;
    c === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (c.isBackwards = e, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = l, c.tailMode = n, c.treeForkCount = u);
  }
  function Is(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Ps(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var c = Me.current;
    if (e.flags & 128)
      return Su(e, c), null;
    var f = (c & 2) !== 0;
    if (f ? (c = c & 1 | 2, e.flags |= 128) : c &= 1, Su(e, c), n === "backwards" && t !== null ? (Is(t), ye(t, e, a, l), Is(t)) : ye(t, e, a, l), a = Mt ? fu : 0, !f && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && em(t, l, e);
        else if (t.tag === 19)
          em(t, l, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (n) {
      case "backwards":
        l = lm(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, Is(e)), Qi(
          e,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && Ai(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        Qi(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        Qi(
          e,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = lm(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), Qi(
          e,
          !1,
          n,
          l,
          u,
          a
        );
    }
    return e.child;
  }
  function am(t, e, l) {
    var a = e.pendingProps;
    return la(e, e.type, a.value), ye(t, e, a.children, l), e.child;
  }
  function Ql(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), ma |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (La(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(s(153));
    if (e.child !== null) {
      for (t = e.child, l = Ll(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = Ll(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function tr(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Ei(t)));
  }
  function lg(t, e, l) {
    switch (e.tag) {
      case 3:
        Ht(e, e.stateNode.containerInfo), la(e, fe, t.memoizedState.cache), Ba();
        break;
      case 27:
      case 5:
        jl(e);
        break;
      case 4:
        Ht(e, e.stateNode.containerInfo);
        break;
      case 10:
        la(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, xs(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return sa(e), e.flags |= 128, null;
          a = La(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? tm(t, e, l) : (sa(e), t = Ql(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        sa(e);
        break;
      case 19:
        if (e.flags & 128)
          return Ps(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (La(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return Ps(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Su(e, Me.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, $d(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        la(e, fe, t.memoizedState.cache);
    }
    return Ql(t, e, l);
  }
  function nm(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        me = !0;
      else {
        if (!tr(t, l) && (e.flags & 128) === 0)
          return me = !1, lg(
            t,
            e,
            l
          );
        me = (t.flags & 131072) !== 0;
      }
    else
      me = !1, Mt && (e.flags & 1048576) !== 0 && Uf(e, fu, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = Xa(e.elementType), e.type = t, typeof t == "function")
            cs(t) ? (a = Ka(t, a), e.tag = 1, e = Id(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = Js(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === Y) {
                e.tag = 11, e = Zd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === gt) {
                e.tag = 14, e = Kd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === qt) {
                e.tag = 10, e.type = t, e = am(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = yt(t) || t, Error(s(306, e, ""));
          }
        }
        return e;
      case 0:
        return Js(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = Ka(
          a,
          e.pendingProps
        ), Id(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (Ht(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(s(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, Ss(t, e), pu(e, a, null, l);
          var c = e.memoizedState;
          if (a = c.cache, la(e, fe, a), a !== u.cache && hs(
            e,
            [fe],
            l,
            !0
          ), bu(), a = c.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = Pd(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = al(
                Error(s(424)),
                e
              ), du(n), e = Pd(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, te = sl(t.firstChild), pe = e, Mt = !0, ta = null, il = !0, l = $f(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (Ba(), a === n) {
              e = Ql(
                t,
                e,
                l
              );
              break t;
            }
            ye(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Mn(t, e), t === null ? (l = zh(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : Mt || (e.stateNode = sh(
          e.type,
          e.pendingProps,
          Nt.current,
          e
        )) : e.memoizedState = zh(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return jl(e), t === null && Mt && (a = e.stateNode = xh(
          e.type,
          e.pendingProps,
          Nt.current
        ), pe = e, il = !0, n = te, ya(e.type) ? (Fr = n, te = sl(a.firstChild)) : te = n), ye(
          t,
          e,
          e.pendingProps.children,
          l
        ), Mn(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && Mt && ((n = a = te) && (a = Fg(
          a,
          e.type,
          e.pendingProps,
          il
        ), a !== null ? (e.stateNode = a, pe = e, te = sl(a.firstChild), il = !1, n = !0) : n = !1), n || ea(e)), jl(e), n = e.type, u = e.pendingProps, c = t !== null ? t.memoizedProps : null, a = u.children, Gr(n, u) ? a = null : c !== null && Gr(n, c) && (e.flags |= 32), e.memoizedState !== null && (n = Cs(
          t,
          e,
          Zv,
          null,
          null,
          l
        ), Qn._currentValue = n), Mn(t, e), ye(t, e, a, l), e.child;
      case 6:
        return t === null && Mt && ((t = l = te) && (l = Wg(
          l,
          e.pendingProps,
          il
        ), l !== null ? (e.stateNode = l, pe = e, te = null, t = !0) : t = !1), t || ea(e)), null;
      case 13:
        return tm(t, e, l);
      case 4:
        return Ht(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Qa(
          e,
          null,
          a,
          l
        ) : ye(t, e, a, l), e.child;
      case 11:
        return Zd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, Mn(t, e), ye(t, e, a, l), e.child;
      case 8:
        return ye(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return ye(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return am(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, Ya(e), n = Ne(n), a = a(n), e.flags |= 1, ye(t, e, a, l), e.child;
      case 14:
        return Kd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return Jd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Ps(t, e, l);
      case 31:
        return tg(t, e, l);
      case 22:
        return $d(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return Ya(e), a = Ne(fe), t === null ? (n = ys(), n === null && (n = Pt, u = vs(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, ps(e), la(e, fe, n)) : ((t.lanes & l) !== 0 && (Ss(t, e), pu(e, null, null, l), bu()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), la(e, fe, a)) : (a = u.cache, la(e, fe, a), a !== n.cache && hs(
          e,
          [fe],
          l,
          !0
        ))), ye(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : Mt && pi(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Mn(t, e), ye(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(s(156, e.tag));
  }
  function Zl(t) {
    t.flags |= 4;
  }
  function er(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? Rh(e, a) : Rh(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Ym()) t.flags |= 8192;
        else
          throw Va = Mi, bs;
    } else t.flags &= -16777217;
  }
  function um(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Dh(e))
      if (Ym()) t.flags |= 8192;
      else
        throw Va = Mi, bs;
  }
  function Zi(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? wo() : 536870912, t.lanes |= e, jn |= e);
  }
  function xu(t, e) {
    if (!Mt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function ee(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function ag(t, e, l) {
    var a = e.pendingProps;
    switch (os(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return ee(e), null;
      case 1:
        return ee(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Gl(fe), xt(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (pn(e) ? Zl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, ds())), ee(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (Zl(e), u !== null ? (ee(e), um(e, u)) : (ee(e), er(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (Zl(e), ee(e), um(e, u)) : (ee(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Zl(e), ee(e), er(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (tl(e), l = Nt.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Zl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(s(166));
            return ee(e), e.subtreeFlags &= -33554433, null;
          }
          t = q.current, pn(e) ? Hf(e) : (t = xh(n, a, l), e.stateNode = t, Zl(e));
        }
        return ee(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (tl(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Zl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(s(166));
            return ee(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = q.current, pn(e))
            Hf(e);
          else {
            var c = Bu(
              Nt.current
            );
            switch (u) {
              case 1:
                u = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = c.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? c.createElement(n, { is: a.is }) : c.createElement(n);
                }
            }
            u[Te] = e, u[Ye] = a;
            t: for (c = e.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                u.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === e) break t;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === e)
                  break t;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            e.stateNode = u;
            t: switch (Ce(u, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && Zl(e);
          }
        }
        return ee(e), e.subtreeFlags &= -33554433, er(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Zl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(s(166));
          if (t = Nt.current, pn(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = pe, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[Te] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || nh(t.nodeValue, l)), t || ea(e, !0);
          } else
            t = Bu(t).createTextNode(
              a
            ), t[Te] = e, e.stateNode = t;
        }
        return ee(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = pn(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(s(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(557));
              t[Te] = e;
            } else
              Ba(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            ee(e), t = !1;
          } else
            l = ds(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Je(e), e) : (Je(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(s(558));
        }
        return ee(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = pn(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(s(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(s(317));
              n[Te] = e;
            } else
              Ba(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            ee(e), n = !1;
          } else
            n = ds(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (Je(e), e) : (Je(e), null);
        }
        return Je(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Zi(e, e.updateQueue), ee(e), null);
      case 4:
        return xt(), t === null && Br(e.stateNode.containerInfo), e.flags |= 67108864, ee(e), null;
      case 10:
        return Gl(e.type), ee(e), null;
      case 19:
        if (Ms(e), a = e.memoizedState, a === null) return ee(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) xu(a, !1);
          else {
            if (se !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Ai(t), u !== null) {
                  for (e.flags |= 128, xu(a, !1), t = u.updateQueue, e.updateQueue = t, Zi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    wf(l, t), l = l.sibling;
                  return Su(
                    e,
                    Me.current & 1 | 2
                  ), Mt && Yl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Zt() > ac && (e.flags |= 128, n = !0, xu(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Ai(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, Zi(e, t), xu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !Mt)
                return ee(e), null;
            } else
              2 * Zt() - a.renderingStartTime > ac && l !== 536870912 && (e.flags |= 128, n = !0, xu(a, !1), e.lanes = 4194304);
          a.isBackwards ? (u.sibling = e.child, e.child = u) : (t = a.last, t !== null ? t.sibling = u : e.child = u, a.last = u);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (l = t; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Zt(), t.sibling = null, u = Me.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || Mt ? Su(e, u) : (l = u, zt(xe, e), zt(Me, l), we === null && (we = e)), Mt && Yl(e, a.treeForkCount), t;
        }
        return ee(e), null;
      case 22:
      case 23:
        return Je(e), Ns(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (ee(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : ee(e), l = e.updateQueue, l !== null && Zi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && Rt(Ga), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Gl(fe), ee(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, ee(e), null;
    }
    throw Error(s(156, e.tag));
  }
  function ng(t, e) {
    switch (os(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Gl(fe), xt(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return tl(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Je(e), e.alternate === null)
            throw Error(s(340));
          Ba();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Je(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(s(340));
          Ba();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Ms(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return xt(), null;
      case 10:
        return Gl(e.type), null;
      case 22:
      case 23:
        return Je(e), Ns(), t !== null && Rt(Ga), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Gl(fe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function im(t, e) {
    switch (os(e), e.tag) {
      case 3:
        Gl(fe), xt();
        break;
      case 26:
      case 27:
      case 5:
        tl(e);
        break;
      case 4:
        xt();
        break;
      case 31:
        e.memoizedState !== null && Je(e);
        break;
      case 13:
        Je(e);
        break;
      case 19:
        Ms(e);
        break;
      case 10:
        Gl(e.type);
        break;
      case 22:
      case 23:
        Je(e), Ns(), t !== null && Rt(Ga);
        break;
      case 24:
        Gl(fe);
    }
  }
  function Mu(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create, c = l.inst;
            a = u(), c.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (f) {
      $t(e, e.return, f);
    }
  }
  function oa(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var c = a.inst, f = c.destroy;
            if (f !== void 0) {
              c.destroy = void 0, n = e;
              var y = l, N = f;
              try {
                N();
              } catch (z) {
                $t(
                  n,
                  y,
                  z
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (z) {
      $t(e, e.return, z);
    }
  }
  function cm(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Ff(e, l);
      } catch (a) {
        $t(t, t.return, a);
      }
    }
  }
  function sm(t, e, l) {
    l.props = Ka(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      $t(t, e, a);
    }
  }
  function El(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var n = t.stateNode, u = Bl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = vh(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var c = new Ie(t);
              v(
                t.child,
                !1,
                $g,
                c,
                void 0,
                void 0
              ), t.stateNode = c;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(a) : l.current = a;
      }
    } catch (f) {
      $t(t, e, f);
    }
  }
  function Oe(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          $t(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          $t(t, e, n);
        }
      else l.current = null;
  }
  function Ki(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        _h(
          t.stateNode,
          e[l]
        );
  }
  function rm(t) {
    for (var e = t.return; e !== null && (ar(e) && _h(t.stateNode, e.stateNode), !lr(e)); )
      e = e.return;
  }
  function Ou(t) {
    for (var e = t.return; e !== null && (ar(e) && kg(t.stateNode, e.stateNode), !lr(e)); )
      e = e.return;
  }
  function lr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function ar(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function nr(t) {
    var e = t.type, l = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      $t(t, t.return, n);
    }
  }
  function ur(t, e, l) {
    try {
      var a = t.stateNode;
      Ag(a, t.type, l, e), a[Ye] = e;
    } catch (n) {
      $t(t, t.return, n);
    }
  }
  function om(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ya(t.type) || t.tag === 4;
  }
  function ir(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || om(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ya(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function cr(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = pl)), Ki(t, a), Gt = !0;
    else if (n !== 4 && (n === 27 && (Ki(t, a), a = null, ya(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (cr(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        cr(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function Ji(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), Ki(t, a), Gt = !0;
    else if (n !== 4 && (n === 27 && (Ki(t, a), a = null, ya(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (Ji(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Ji(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function fm(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      Ce(e, a, l), e[Te] = t, e[Ye] = l;
    } catch (u) {
      $t(t, t.return, u);
    }
  }
  var $i = !1, $e = null;
  function dm(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && ($i = !0);
  }
  var Tl = null;
  function mm() {
    var t = Tl;
    return Tl = null, t;
  }
  var Ge = 0;
  function On(t, e, l, a, n) {
    return Ge = 0, hm(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function hm(t, e, l, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (a !== null) {
          var f = Qr(c);
          a.push(f), f.view && (u = !0);
        } else
          u || Qr(c).view && (u = !0);
        $i = !0, mh(
          c,
          Ge === 0 ? e : e + "_" + Ge,
          l
        ), Ge++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || hm(
        t.child,
        e,
        l,
        a,
        n
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function Nl(t, e) {
    for (; t !== null; )
      t.tag === 5 ? hh(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Nl(
        t.child,
        e
      )), t = t.sibling;
  }
  function ki(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (ki(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(s(544));
          var l = e.name;
          e = Hl(e.default, e.share), e !== "none" && (On(
            t,
            l,
            e,
            null,
            !1
          ) || Nl(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function sr(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = Bl(a, l), u = Hl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? On(t, n, u, null, !1) ? (ki(t), l.paired || e || Un(t, a.onEnter)) : Nl(t.child, !1) : ki(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        sr(t, e), t = t.sibling;
    else ki(t);
  }
  function rr(t) {
    if ($e !== null && $e.size !== 0) {
      var e = $e;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var u = Hl(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (On(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, Un(t, l.onShare)) : Nl(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            rr(t);
          }
          t = t.sibling;
        }
    }
  }
  function or(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = Bl(e, t.stateNode), a = $e !== null ? $e.get(l) : void 0, n = Hl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (On(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, $e.delete(l), Un(t, e.onShare)) : Un(t, e.onExit) : Nl(t.child, !1)), $e !== null && rr(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        or(t), t = t.sibling;
    else
      $e !== null && rr(t);
  }
  function vm(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = Bl(e, t.stateNode);
        e = Hl(e.default, e.update), t.flags &= -5, e !== "none" && On(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && vm(t);
      t = t.sibling;
    }
  }
  function fr(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, Nl(t.child, !1));
          }
          fr(t);
        }
        t = t.sibling;
      }
  }
  function Fi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Nl(t.child, !1), fr(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Fi(t), t = t.sibling;
    else fr(t);
  }
  function gm(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Nl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && gm(t), t = t.sibling;
  }
  function dr(t, e, l, a, n, u, c) {
    for (var f = !1; e !== null; ) {
      if (e.tag === 5) {
        var y = e.stateNode;
        if (u !== null && Ge < u.length) {
          var N = u[Ge], z = Qr(y);
          (N.view || z.view) && (f = !0);
          var H;
          if (H = (t.flags & 4) === 0)
            if (z.clip) H = !0;
            else {
              H = N.rect;
              var E = z.rect;
              H = H.y !== E.y || H.x !== E.x || H.height !== E.height || H.width !== E.width;
            }
          H && (t.flags |= 4), z.abs ? z = !N.abs : (N = N.rect, z = z.rect, z = N.height !== z.height || N.width !== z.width), z && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && mh(
          y,
          Ge === 0 ? l : l + "_" + Ge,
          n
        ), f && (t.flags & 4) !== 0 || (Tl === null && (Tl = []), Tl.push(
          y,
          Ge === 0 ? a : a + "_" + Ge,
          e.memoizedProps
        )), Ge++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c ? t.flags |= e.flags & 32 : dr(
        t,
        e.child,
        l,
        a,
        n,
        u,
        c
      ) && (f = !0));
      e = e.sibling;
    }
    return f;
  }
  function ym(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = Bl(l, a), u = Hl(l.default, l.update), c;
        c = t.memoizedState, t.memoizedState = null, a = t;
        var f = t.child;
        Ge = 0, n = dr(
          a,
          f,
          n,
          n,
          u,
          c,
          !1
        ), (t.flags & 4) !== 0 && n && Un(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && ym(t);
      t = t.sibling;
    }
  }
  var Se = !1, Kt = !1, xl = !1, mr = !1, bm = typeof WeakSet == "function" ? WeakSet : Set, _e = null, Ml = !1, Cu = !1, Wi = !1, hr = !1;
  function ug(t, e, l) {
    if (t = t.containerInfo, Yr = Zn, t = Ef(t), ts(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var u = n.anchorOffset, c = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break t;
            }
            var f = 0, y = -1, N = -1, z = 0, H = 0, E = t, C = null;
            e: for (; ; ) {
              for (var X; E !== a || u !== 0 && E.nodeType !== 3 || (y = f + u), E !== c || n !== 0 && E.nodeType !== 3 || (N = f + n), E.nodeType === 3 && (f += E.nodeValue.length), (X = E.firstChild) !== null; )
                C = E, E = X;
              for (; ; ) {
                if (E === t) break e;
                if (C === a && ++z === u && (y = f), C === c && ++H === n && (N = f), (X = E.nextSibling) !== null) break;
                E = C, C = E.parentNode;
              }
              E = X;
            }
            a = y === -1 || N === -1 ? null : { start: y, end: N };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (qr = { focusedElem: t, selectionRange: a }, Zn = !1, l = (l & 335544064) === l, _e = e, e = l ? 9270 : 1024; _e !== null; ) {
      if (t = _e, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && or(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && dm(t), Ii(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && or(a), Ii(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && dm(t), Ii(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, _e = a) : (l && vm(t), Ii(l));
      }
    }
    $e = null;
  }
  function Ii(t) {
    for (; _e !== null; ) {
      var e = _e, l = t, a = e.alternate, n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var u = e.stateNode;
            try {
              var c = Ka(
                e.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                c,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (f) {
              $t(e, e.return, f);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              Jr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Jr(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && a !== null && (l = Bl(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = Hl(n.default, n.update), n !== "none" && On(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(s(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, _e = a;
        break;
      }
      _e = e.return;
    }
  }
  function pm(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Ol(t, l), a & 4 && Mu(5, l);
        break;
      case 1:
        if (Ol(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (c) {
              $t(l, l.return, c);
            }
          else {
            var n = Ka(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                n,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              $t(
                l,
                l.return,
                c
              );
            }
          }
        a & 64 && cm(l), a & 512 && El(l, l.return);
        break;
      case 3:
        if (Ol(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            Ff(t, e);
          } catch (c) {
            $t(l, l.return, c);
          }
        }
        break;
      case 27:
        e === null && a & 4 && fm(l);
      case 26:
      case 5:
        Ol(t, l), e === null && a & 4 && nr(l), a & 512 && El(l, l.return);
        break;
      case 12:
        Ol(t, l);
        break;
      case 31:
        Ol(t, l), a & 4 && Tm(t, l);
        break;
      case 13:
        Ol(t, l), a & 4 && Nm(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = yg.bind(
          null,
          l
        ), Ig(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || Se, !a) {
          var u = e !== null && e.memoizedState !== null || Kt;
          e = Se, n = Kt, Se = a, (Kt = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), hl(
            t,
            l,
            a
          )) : Ol(t, l), Se = e, Kt = n;
        }
        break;
      case 30:
        Ol(t, l), a & 512 && El(l, l.return);
        break;
      case 7:
        a & 512 && El(l, l.return);
      default:
        Ol(t, l);
    }
  }
  function vr(t, e) {
    for (t = t.child; t !== null; )
      Sm(t, e), t = t.sibling;
  }
  function Sm(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, u = t.memoizedProps.style, c = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (y) {
          $t(t, t.return, y);
        }
        gr(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Gt = !0;
        } catch (y) {
          $t(t, t.return, y);
        }
        break;
      case 18:
        try {
          var f = t.stateNode;
          e ? dh(f, !0) : dh(t.stateNode, !1);
        } catch (y) {
          $t(t, t.return, y);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && vr(t, e);
        break;
      default:
        vr(t, e);
    }
  }
  function gr(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Sm(l, a);
              break t;
            case 22:
              l.memoizedState === null && gr(l, a);
              break t;
            default:
              gr(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function _m(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, _m(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && ai(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var le = null, Xe = !1;
  function dl(t, e, l) {
    for (l = l.child; l !== null; )
      Em(t, e, l), l = l.sibling;
  }
  function Em(t, e, l) {
    if (Et && typeof Et.onCommitFiberUnmount == "function")
      try {
        Et.onCommitFiberUnmount(Tt, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Kt || Oe(l, e), dl(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Kt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Kt || Oe(l, e), Ou(l);
        var a = le, n = Xe;
        ya(l.type) && (le = l.stateNode, Xe = !1), dl(
          t,
          e,
          l
        ), Mh(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), le = a, Xe = n;
        break;
      case 5:
        Kt || Oe(l, e), Ou(l);
      case 6:
        if (l.tag === 6 && Ou(l), a = le, n = Xe, le = null, dl(
          t,
          e,
          l
        ), le = a, Xe = n, le !== null)
          if (Xe)
            try {
              (le.nodeType === 9 ? le.body : le.nodeName === "HTML" ? le.ownerDocument.body : le).removeChild(l.stateNode), Gt = !0;
            } catch (u) {
              $t(
                l,
                e,
                u
              );
            }
          else
            try {
              le.removeChild(l.stateNode), Gt = !0;
            } catch (u) {
              $t(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        le !== null && (Xe ? (t = le, fh(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), Kn(t)) : fh(le, l.stateNode));
        break;
      case 4:
        a = le, n = Xe, le = l.stateNode.containerInfo, Xe = !0, dl(
          t,
          e,
          l
        ), le = a, Xe = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        oa(2, l, e), Kt || oa(4, l, e), dl(
          t,
          e,
          l
        );
        break;
      case 1:
        Kt || (Oe(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && sm(
          l,
          e,
          a
        )), dl(
          t,
          e,
          l
        );
        break;
      case 21:
        dl(
          t,
          e,
          l
        );
        break;
      case 22:
        Kt = (a = Kt) || l.memoizedState !== null, dl(
          t,
          e,
          l
        ), Kt = a;
        break;
      case 30:
        Oe(l, e), dl(
          t,
          e,
          l
        );
        break;
      case 7:
        Kt || Oe(l, e), dl(
          t,
          e,
          l
        );
        break;
      default:
        dl(
          t,
          e,
          l
        );
    }
  }
  function Tm(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Kn(t);
      } catch (l) {
        $t(e, e.return, l);
      }
    }
  }
  function Nm(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Kn(t);
      } catch (l) {
        $t(e, e.return, l);
      }
  }
  function ig(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new bm()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new bm()), e;
      default:
        throw Error(s(435, t.tag));
    }
  }
  function Pi(t, e) {
    var l = ig(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = bg.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function He(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], c = t, f = e, y = f;
        t: for (; y !== null; ) {
          switch (y.tag) {
            case 27:
              if (ya(y.type)) {
                le = y.stateNode, Xe = !1;
                break t;
              }
              break;
            case 5:
              le = y.stateNode, Xe = !1;
              break t;
            case 3:
            case 4:
              le = y.stateNode.containerInfo, Xe = !0;
              break t;
          }
          y = y.return;
        }
        if (le === null) throw Error(s(160));
        Em(c, f, u), le = null, Xe = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        xm(e, t, l), e = e.sibling;
  }
  var ml = null;
  function xm(t, e, l) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var c = a[u];
            c.ref.impl = c.nextImpl;
          }
        He(e, t, l), Le(t), n & 4 && (oa(3, t, t.return), Mu(3, t), oa(5, t, t.return));
        break;
      case 1:
        He(e, t, l), Le(t), n & 512 && (Kt || a === null || Oe(a, a.return)), n & 64 && Se && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = ml, He(e, t, l), Le(t), n & 512 && (Kt || a === null || Oe(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (Se)
                  t.stateNode = sh(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, n = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[tu] || a[Te] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), Ce(a, e, l), a[Te] = t, be(a), e = a;
                        break t;
                      case "link":
                        if (u = wh(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (a = u[c], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              u.splice(c, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), Ce(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = wh(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (a = u[c], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              u.splice(c, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), Ce(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(s(468, e));
                    }
                    a[Te] = t, be(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                Se || to(u, t.type, t.stateNode);
            else
              t.stateNode = jh(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || Kt || e.parentNode.removeChild(e)) : n.count--, l === null ? Se || to(u, t.type, t.stateNode) : jh(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && ur(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        He(e, t, l), Le(t), n & 512 && (Kt || a === null || Oe(a, a.return)), a !== null && n & 4 && ur(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = xl, xl = !1, He(e, t, l), xl = u, Le(t), n & 512 && (Kt || a === null || Oe(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            rn(e, ""), Gt = !0;
          } catch (z) {
            $t(t, t.return, z);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, ur(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (mr = !0);
        break;
      case 6:
        if (He(e, t, l), Le(t), n & 4) {
          if (t.stateNode === null)
            throw Error(s(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, Gt = !0;
          } catch (z) {
            $t(t, t.return, z);
          }
        }
        break;
      case 3:
        if (Gt = !1, hc = null, u = ml, ml = Hu(e.containerInfo), He(e, t, l), ml = u, Le(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Kn(e.containerInfo);
          } catch (z) {
            $t(t, t.return, z);
          }
        mr && (mr = !1, Mm(t)), Gt = !1;
        break;
      case 4:
        n = xl, xl = Se, a = Zo(), u = ml, ml = Hu(
          t.stateNode.containerInfo
        ), He(e, t, l), Le(t), ml = u, Gt && Cu && (Wi = !0), Gt = a, xl = n;
        break;
      case 12:
        He(e, t, l), Le(t);
        break;
      case 31:
        He(e, t, l), Le(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Pi(t, e)));
        break;
      case 13:
        He(e, t, l), Le(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (lc = Zt()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Pi(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var f = Se, y = Kt, N = xl;
        Se = f || u, xl = N || u, Kt = y || c, He(e, t, l), Kt = y, xl = N, Se = f, Le(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || c || Se || Kt || (e = c || Kt, l = Se, a = Kt, Se = u || Se, Kt = e, fa(t, 2), Se = l, Kt = a), !u && xl || vr(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Pi(t, l))));
        break;
      case 19:
        He(e, t, l), Le(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Pi(t, e)));
        break;
      case 30:
        n & 512 && (Kt || a === null || Oe(a, a.return)), n = Zo(), u = Cu, c = (l & 335544064) === l, f = t.memoizedProps, Cu = c && Hl(
          f.default,
          f.update
        ) !== "none", He(e, t, l), Le(t), c && a !== null && Gt && (t.flags |= 4), Cu = u, Gt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Kt || a === null || Oe(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        He(e, t, l), Le(t);
    }
  }
  function Le(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (om(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (ar(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (lr(n)) break;
          n = n.return;
        }
        var c = a;
        if (l == null) throw Error(s(160));
        switch (l.tag) {
          case 27:
            var f = l.stateNode, y = ir(t);
            Ji(
              t,
              y,
              f,
              c
            );
            break;
          case 5:
            var N = l.stateNode;
            l.flags & 32 && (rn(N, ""), l.flags &= -33);
            var z = ir(t);
            Ji(
              t,
              z,
              N,
              c
            );
            break;
          case 3:
          case 4:
            var H = l.stateNode.containerInfo, E = ir(t);
            cr(
              t,
              E,
              H,
              c
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (C) {
        $t(t, t.return, C);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Mm(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Mm(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Zn = !0, e.reset(), Zn = !1), t = t.sibling;
      }
  }
  function Cn(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Om(e, t), e = e.sibling;
    else ym(e);
  }
  function Om(t, e) {
    var l = t.alternate;
    if (l === null) sr(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (hr = Ml = !1, mm(), Cn(e, t), !Ml && !Wi) {
            if (t = Tl, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                hh(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), hr = !0;
          }
          Tl = null;
          break;
        case 5:
          Cn(e, t);
          break;
        case 4:
          a = Ml, Ml = !1, Cn(e, t), Ml && (Wi = !0), Ml = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? sr(t, !1) : Cn(e, t));
          break;
        case 30:
          a = Ml, n = mm(), Ml = !1, Cn(e, t), Ml && (t.flags |= 4);
          var u = t.memoizedProps, c = t.stateNode;
          e = Bl(u, c), c = Bl(l.memoizedProps, c);
          var f = Hl(u.default, u.update);
          f === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, Ge = 0, e = dr(
            t,
            l,
            e,
            c,
            f,
            u,
            !0
          ), Ge !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (Un(
            t,
            t.memoizedProps.onUpdate
          ), Tl = n) : n !== null && (n.push.apply(n, Tl), Tl = n), Ml = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Cn(e, t);
      }
  }
  function Ol(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        pm(t, e.alternate, e), e = e.sibling;
  }
  function fa(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          oa(4, l, l.return), fa(
            l,
            a
          );
          break;
        case 1:
          Oe(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && sm(
            l,
            l.return,
            n
          ), fa(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Mh(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          Oe(l, l.return), l.tag !== 5 && l.tag !== 27 || Ou(l), fa(
            l,
            a
          );
          break;
        case 6:
          Ou(l);
          break;
        case 26:
          Oe(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Kt || n.parentNode.removeChild(n), fa(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && fa(
            l,
            a
          );
          break;
        case 30:
          Oe(l, l.return), fa(
            l,
            a
          );
          break;
        case 7:
          Oe(l, l.return);
        default:
          fa(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function hl(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, c = u.flags, f = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          hl(
            n,
            u,
            l
          ), Mu(4, u);
          break;
        case 1:
          if (hl(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (z) {
              $t(a, a.return, z);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var y = a.stateNode;
            try {
              var N = n.shared.hiddenCallbacks;
              if (N !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < N.length; n++)
                  kf(N[n], y);
            } catch (z) {
              $t(a, a.return, z);
            }
          }
          f && c & 64 && cm(u), El(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && fm(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || rm(u), hl(
            n,
            u,
            l
          ), f && a === null && c & 4 && nr(u), El(u, u.return);
          break;
        case 6:
          rm(u);
          break;
        case 26:
          y = u.stateNode, u.memoizedState !== null || y === null || Se || to(
            Hu(y.ownerDocument),
            u.type,
            y
          ), hl(
            n,
            u,
            l
          ), f && a === null && c & 4 && nr(u), El(u, u.return);
          break;
        case 12:
          hl(
            n,
            u,
            l
          );
          break;
        case 31:
          hl(
            n,
            u,
            l
          ), f && c & 4 && Tm(n, u);
          break;
        case 13:
          hl(
            n,
            u,
            l
          ), f && c & 4 && Nm(n, u);
          break;
        case 22:
          u.memoizedState === null && hl(
            n,
            u,
            l
          ), El(u, u.return);
          break;
        case 30:
          hl(
            n,
            u,
            l
          ), El(u, u.return);
          break;
        case 7:
          El(u, u.return);
        default:
          hl(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function yr(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && mu(l));
  }
  function br(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && mu(t));
  }
  function cl(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Cm(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && gm(e);
  }
  function Cm(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && Fi(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        cl(
          t,
          e,
          l,
          a
        ), u & 2048 && Mu(9, e);
        break;
      case 1:
        cl(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        cl(
          t,
          e,
          l,
          a
        ), n && hr && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && mu(u)));
        break;
      case 12:
        if (u & 2048) {
          cl(
            t,
            e,
            l,
            a
          ), u = e.stateNode;
          try {
            var c = e.memoizedProps, f = c.id, y = c.onPostCommit;
            typeof y == "function" && y(
              f,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (N) {
            $t(e, e.return, N);
          }
        } else
          cl(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        cl(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        cl(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = e.stateNode, f = e.alternate, e.memoizedState !== null ? (n && f !== null && f.memoizedState === null && Fi(f), c._visibility & 2 ? cl(
          t,
          e,
          l,
          a
        ) : zu(
          t,
          e
        )) : (n && f !== null && f.memoizedState !== null && Fi(e), c._visibility & 2 ? cl(
          t,
          e,
          l,
          a
        ) : (c._visibility |= 2, zn(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && yr(f, e);
        break;
      case 24:
        cl(
          t,
          e,
          l,
          a
        ), u & 2048 && br(e.alternate, e);
        break;
      case 30:
        n && (u = e.alternate, u !== null && (Nl(u.child, !0), Nl(e.child, !0))), cl(
          t,
          e,
          l,
          a
        );
        break;
      default:
        cl(
          t,
          e,
          l,
          a
        );
    }
  }
  function zn(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, c = e, f = l, y = a, N = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          zn(
            u,
            c,
            f,
            y,
            n
          ), Mu(8, c);
          break;
        case 23:
          break;
        case 22:
          var z = c.stateNode;
          c.memoizedState !== null ? z._visibility & 2 ? zn(
            u,
            c,
            f,
            y,
            n
          ) : zu(
            u,
            c
          ) : (z._visibility |= 2, zn(
            u,
            c,
            f,
            y,
            n
          )), n && N & 2048 && yr(
            c.alternate,
            c
          );
          break;
        case 24:
          zn(
            u,
            c,
            f,
            y,
            n
          ), n && N & 2048 && br(c.alternate, c);
          break;
        default:
          zn(
            u,
            c,
            f,
            y,
            n
          );
      }
      e = e.sibling;
    }
  }
  function zu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            zu(l, a), n & 2048 && yr(
              a.alternate,
              a
            );
            break;
          case 24:
            zu(l, a), n & 2048 && br(a.alternate, a);
            break;
          default:
            zu(l, a);
        }
        e = e.sibling;
      }
  }
  var Ja = 8192;
  function $a(t, e, l) {
    if (t.subtreeFlags & Ja)
      for (t = t.child; t !== null; )
        zm(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function zm(t, e, l) {
    switch (t.tag) {
      case 26:
        $a(
          t,
          e,
          l
        ), t.flags & Ja && (t.memoizedState !== null ? dy(
          l,
          ml,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Bh(l, t)));
        break;
      case 5:
        $a(
          t,
          e,
          l
        ), t.flags & Ja && (t = t.stateNode, (e & 335544128) === e && Bh(l, t));
        break;
      case 3:
      case 4:
        var a = ml;
        ml = Hu(t.stateNode.containerInfo), $a(
          t,
          e,
          l
        ), ml = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Ja, Ja = 16777216, $a(
          t,
          e,
          l
        ), Ja = a) : $a(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & Ja) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, $e === null && ($e = /* @__PURE__ */ new Map()), $e.set(a, n);
        }
        $a(
          t,
          e,
          l
        );
        break;
      default:
        $a(
          t,
          e,
          l
        );
    }
  }
  function Am(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function Au(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          _e = a, wm(
            a,
            t
          );
        }
      Am(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        jm(t), t = t.sibling;
  }
  function jm(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Au(t), t.flags & 2048 && oa(9, t, t.return);
        break;
      case 3:
        Au(t);
        break;
      case 12:
        Au(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, tc(t)) : Au(t);
        break;
      default:
        Au(t);
    }
  }
  function tc(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          _e = a, wm(
            a,
            t
          );
        }
      Am(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          oa(8, e, e.return), tc(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, tc(e));
          break;
        default:
          tc(e);
      }
      t = t.sibling;
    }
  }
  function wm(t, e) {
    for (; _e !== null; ) {
      var l = _e;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          oa(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          mu(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, _e = a;
      else
        t: for (l = t; _e !== null; ) {
          a = _e;
          var n = a.sibling, u = a.return;
          if (_m(a), a === l) {
            _e = null;
            break t;
          }
          if (n !== null) {
            n.return = u, _e = n;
            break t;
          }
          _e = u;
        }
    }
  }
  var cg = {
    getCacheForType: function(t) {
      var e = Ne(fe), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return Ne(fe).controller.signal;
    }
  }, sg = typeof WeakMap == "function" ? WeakMap : Map, Xt = 0, Pt = null, jt = null, Dt = 0, Jt = 0, ke = null, da = !1, An = !1, pr = !1, Kl = 0, se = 0, ma = 0, ka = 0, ec = 0, Fe = 0, jn = 0, ju = null, Ve = null, Sr = !1, lc = 0, Rm = 0, ac = 1 / 0, nc = null, ha = null, ue = 0, vl = null, Fa = null, Cl = 0, _r = 0, Er = null, Dm = null, wn = null, Rn = null, Dn = null, wu = 0, uc = null;
  function We() {
    return (Xt & 2) !== 0 && Dt !== 0 ? Dt & -Dt : $.T !== null ? wr() : Bo();
  }
  function Um() {
    if (Fe === 0)
      if ((Dt & 536870912) === 0 || Mt) {
        var t = Pu;
        Pu <<= 1, (Pu & 3932160) === 0 && (Pu = 262144), Fe = t;
      } else Fe = 536870912;
    return t = xe.current, t !== null && (t.flags |= 32), Fe;
  }
  function Un(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = vh(
        Bl(t.memoizedProps, l)
      )), Rn === null && (Rn = []), Rn.push(e.bind(null, a));
    }
  }
  function Qe(t, e, l) {
    (t === Pt && (Jt === 2 || Jt === 9) || t.cancelPendingCommit !== null) && (Bn(t, 0), va(
      t,
      Dt,
      Fe,
      !1
    )), Pn(t, l), ((Xt & 2) === 0 || t !== Pt) && (t === Pt && ((Xt & 2) === 0 && (ka |= l), se === 4 && va(
      t,
      Dt,
      Fe,
      !1
    )), zl(t));
  }
  function Bm(t, e, l) {
    if ((Xt & 6) !== 0) throw Error(s(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || In(t, e), n = a ? fg(t, e) : Nr(t, e, !0), u = a;
    do {
      if (n === 0) {
        An && !a && va(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !rg(l)) {
          n = Nr(t, e, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var c = 0;
          else
            c = t.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            e = c;
            t: {
              var f = t;
              n = ju;
              var y = f.current.memoizedState.isDehydrated;
              if (y && (Bn(f, c).flags |= 256), c = Nr(
                f,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (pr && !y) {
                  f.errorRecoveryDisabledLanes |= u, ka |= u, n = 4;
                  break t;
                }
                u = Ve, Ve = n, u !== null && (Ve === null ? Ve = u : Ve.push.apply(
                  Ve,
                  u
                ));
              }
              n = c;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Bn(t, 0), va(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              va(
                a,
                e,
                Fe,
                !da
              );
              break t;
            case 2:
              Ve = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((e & 62914560) === e && (n = lc + 300 - Zt(), 10 < n)) {
            if (va(
              a,
              e,
              Fe,
              !da
            ), ei(a, 0, !0) !== 0) break t;
            Cl = e, a.timeoutHandle = Vr(
              Hm.bind(
                null,
                a,
                l,
                Ve,
                nc,
                Sr,
                e,
                Fe,
                ka,
                jn,
                da,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          Hm(
            a,
            l,
            Ve,
            nc,
            Sr,
            e,
            Fe,
            ka,
            jn,
            da,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    zl(t);
  }
  function Hm(t, e, l, a, n, u, c, f, y, N, z, H, E, C) {
    t.timeoutHandle = -1;
    var X = e.subtreeFlags, tt = (u & 335544064) === u;
    if (H = null, (tt || X & 8192 || (X & 16785408) === 16785408) && (H = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: pl
    }, $e = null, zm(
      e,
      u,
      H
    ), tt && (X = H, tt = t.containerInfo, tt = (tt.nodeType === 9 ? tt : tt.ownerDocument).__reactViewTransition, tt != null && (X.count++, X.waitingForViewTransition = !0, X = qu.bind(X), tt.finished.then(X, X))), X = (u & 62914560) === u ? lc - Zt() : (u & 4194048) === u ? Rm - Zt() : 0, X = my(
      H,
      X
    ), X !== null)) {
      Cl = u, t.cancelPendingCommit = X(
        Zm.bind(
          null,
          t,
          e,
          u,
          l,
          a,
          n,
          c,
          f,
          y,
          N,
          z,
          H,
          null,
          E,
          C
        )
      ), va(t, u, c, !N);
      return;
    }
    Zm(
      t,
      e,
      u,
      l,
      a,
      n,
      c,
      f,
      y,
      N,
      z,
      H
    );
  }
  function rg(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Ke(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function va(t, e, l, a) {
    e = jo(t, e), e &= ~ec, e &= ~ka, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - ge(n), c = 1 << u;
      a[u] = -1, n &= ~c;
    }
    l !== 0 && Ro(t, l, e);
  }
  function ic() {
    return (Xt & 6) === 0 ? (Ru(0), !1) : !0;
  }
  function Tr() {
    if (jt !== null) {
      if (Jt === 0)
        var t = jt.return;
      else
        t = jt, ql = Ha = null, js(t), En = null, gu = 0, t = jt;
      for (; t !== null; )
        im(t.alternate, t), t = t.return;
      jt = null;
    }
  }
  function Bn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, Rg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), Cl = 0, Tr(), Pt = t, jt = l = Ll(t.current, null), Dt = e, Jt = 0, ke = null, da = !1, An = In(t, e), pr = !1, jn = Fe = ec = ka = ma = se = 0, Ve = ju = null, Sr = !1, Kl = jo(t, e), hi(), l;
  }
  function Lm(t, e) {
    bt = null, $.H = Yi, e === _n || e === xi ? (e = Zf(), Jt = 3) : e === bs ? (e = Zf(), Jt = 4) : Jt = e === Ks ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, ke = e, jt === null && (se = 1, qi(
      t,
      al(e, t.current)
    ));
  }
  function Ym() {
    var t = xe.current;
    return t === null ? !0 : (Dt & 4194048) === Dt ? we === null : (Dt & 62914560) === Dt || (Dt & 536870912) !== 0 ? t === we : !1;
  }
  function qm() {
    var t = $.H;
    return $.H = Yi, t === null ? Yi : t;
  }
  function Gm() {
    var t = $.A;
    return $.A = cg, t;
  }
  function cc() {
    se = 4, da || (Dt & 4194048) !== Dt && xe.current !== null || (An = !0), (ma & 134217727) === 0 && (ka & 134217727) === 0 || Pt === null || va(
      Pt,
      Dt,
      Fe,
      !1
    );
  }
  function Nr(t, e, l) {
    var a = Xt;
    Xt |= 2;
    var n = qm(), u = Gm();
    (Pt !== t || Dt !== e) && (nc = null, Bn(t, e)), e = !1;
    var c = se;
    t: do
      try {
        if (Jt !== 0 && jt !== null) {
          var f = jt, y = ke;
          switch (Jt) {
            case 8:
              Tr(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              xe.current === null && (e = !0);
              var N = Jt;
              if (Jt = 0, ke = null, Hn(t, f, y, N), l && An) {
                c = 0;
                break t;
              }
              break;
            default:
              N = Jt, Jt = 0, ke = null, Hn(t, f, y, N);
          }
        }
        og(), c = se;
        break;
      } catch (z) {
        Lm(t, z);
      }
    while (!0);
    return e && t.shellSuspendCounter++, ql = Ha = null, Xt = a, $.H = n, $.A = u, jt === null && (Pt = null, Dt = 0, hi()), c;
  }
  function og() {
    for (; jt !== null; ) Xm(jt);
  }
  function fg(t, e) {
    var l = Xt;
    Xt |= 2;
    var a = qm(), n = Gm();
    Pt !== t || Dt !== e ? (nc = null, ac = Zt() + 500, Bn(t, e)) : An = In(
      t,
      e
    );
    t: do
      try {
        if (Jt !== 0 && jt !== null) {
          e = jt;
          var u = ke;
          e: switch (Jt) {
            case 1:
              Jt = 0, ke = null, Hn(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (Vf(u)) {
                Jt = 0, ke = null, Vm(e);
                break;
              }
              e = function() {
                Jt !== 2 && Jt !== 9 || Pt !== t || (Jt = 7), zl(t);
              }, u.then(e, e);
              break t;
            case 3:
              Jt = 7;
              break t;
            case 4:
              Jt = 5;
              break t;
            case 7:
              Vf(u) ? (Jt = 0, ke = null, Vm(e)) : (Jt = 0, ke = null, Hn(t, e, u, 7));
              break;
            case 5:
              var c = null;
              switch (jt.tag) {
                case 26:
                  c = jt.memoizedState;
                case 5:
                case 27:
                  var f = jt;
                  if (c ? Dh(c) : f.stateNode.complete) {
                    Jt = 0, ke = null;
                    var y = f.sibling;
                    if (y !== null) jt = y;
                    else {
                      var N = f.return;
                      N !== null ? (jt = N, sc(N)) : jt = null;
                    }
                    break e;
                  }
              }
              Jt = 0, ke = null, Hn(t, e, u, 5);
              break;
            case 6:
              Jt = 0, ke = null, Hn(t, e, u, 6);
              break;
            case 8:
              Tr(), se = 6;
              break t;
            default:
              throw Error(s(462));
          }
        }
        dg();
        break;
      } catch (z) {
        Lm(t, z);
      }
    while (!0);
    return ql = Ha = null, $.H = a, $.A = n, Xt = l, jt !== null ? 0 : (Pt = null, Dt = 0, hi(), se);
  }
  function dg() {
    for (; jt !== null && !Ae(); )
      Xm(jt);
  }
  function Xm(t) {
    var e = nm(t.alternate, t, Kl);
    t.memoizedProps = t.pendingProps, e === null ? sc(t) : jt = e;
  }
  function Vm(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Wd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Dt
        );
        break;
      case 11:
        e = Wd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Dt
        );
        break;
      case 5:
        js(e);
        var a = e;
        a === pe && (Mt ? (Si(a), a.tag === 5 && a.stateNode != null && (te = a.stateNode)) : (Si(a), Mt = !0));
      default:
        im(l, e), e = jt = wf(e, Kl), e = nm(l, e, Kl);
    }
    t.memoizedProps = t.pendingProps, e === null ? sc(t) : jt = e;
  }
  function Hn(t, e, l, a) {
    ql = Ha = null, js(e), En = null, gu = 0;
    var n = e.return;
    try {
      if (Pv(
        t,
        n,
        e,
        l,
        Dt
      )) {
        se = 1, qi(
          t,
          al(l, t.current)
        ), jt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw jt = n, u;
      se = 1, qi(
        t,
        al(l, t.current)
      ), jt = null;
      return;
    }
    e.flags & 32768 ? (Mt || a === 1 ? t = !0 : An || (Dt & 536870912) !== 0 ? t = !1 : (da = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = xe.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Qm(e, t)) : sc(e);
  }
  function sc(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Qm(
          e,
          da
        );
        return;
      }
      t = e.return;
      var l = ag(
        e.alternate,
        e,
        Kl
      );
      if (l !== null) {
        jt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        jt = e;
        return;
      }
      jt = e = t;
    } while (e !== null);
    se === 0 && (se = 5);
  }
  function Qm(t, e) {
    do {
      var l = ng(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, jt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        jt = t;
        return;
      }
      jt = t = l;
    } while (t !== null);
    se = 6, jt = null;
  }
  function Zm(t, e, l, a, n, u, c, f, y, N, z, H) {
    t.cancelPendingCommit = null;
    do
      rc();
    while (ue !== 0);
    if ((Xt & 6) !== 0) throw Error(s(327));
    if (e !== null) {
      if (e === t.current) throw Error(s(177));
      t === Pt && (jt = Pt = null, Dt = 0), Fa = e, vl = t, Cl = l, Er = n, Dm = a, mg(
        t,
        e,
        l,
        c,
        f,
        y,
        H
      );
    }
  }
  function mg(t, e, l, a, n, u, c) {
    var f = e.lanes | e.childLanes;
    if (_r = f, f |= us, Y0(
      t,
      l,
      f,
      a,
      n,
      u
    ), Rn = null, (l & 335544064) === l ? (Dn = Gv(t), a = 10262) : (Dn = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, pg(Fl, function() {
      return Cr(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), $i = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = $.T, $.T = null, n = lt.p, lt.p = 2, u = Xt, Xt |= 4;
      try {
        ug(t, e, l);
      } finally {
        Xt = u, lt.p = n, $.T = a;
      }
    }
    ue = 1, $i ? wn = Yg(
      c,
      t.containerInfo,
      Dn,
      xr,
      Mr,
      vg,
      Or,
      Cr,
      hg
    ) : (xr(), Mr(), Or());
  }
  function hg(t) {
    if (ue !== 0) {
      var e = vl.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function vg() {
    ue === 3 && (ue = 0, Om(Fa, vl), ue = 4);
  }
  function xr() {
    if (ue === 1) {
      ue = 0;
      var t = vl, e = Fa, l = Cl, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = $.T, $.T = null;
        var n = lt.p;
        lt.p = 2;
        var u = Xt;
        Xt |= 4;
        try {
          Cu = Wi = !1, xm(e, t, l), l = qr;
          var c = Ef(t.containerInfo), f = l.focusedElem, y = l.selectionRange;
          if (c !== f && f && f.ownerDocument && _f(
            f.ownerDocument.documentElement,
            f
          )) {
            if (y !== null && ts(f)) {
              var N = y.start, z = y.end;
              if (z === void 0 && (z = N), "selectionStart" in f)
                f.selectionStart = N, f.selectionEnd = Math.min(
                  z,
                  f.value.length
                );
              else {
                var H = f.ownerDocument || document, E = H && H.defaultView || window;
                if (E.getSelection) {
                  var C = E.getSelection(), X = f.textContent.length, tt = Math.min(y.start, X), pt = y.end === void 0 ? tt : Math.min(y.end, X);
                  !C.extend && tt > pt && (c = pt, pt = tt, tt = c);
                  var T = Sf(
                    f,
                    tt
                  ), p = Sf(
                    f,
                    pt
                  );
                  if (T && p && (C.rangeCount !== 1 || C.anchorNode !== T.node || C.anchorOffset !== T.offset || C.focusNode !== p.node || C.focusOffset !== p.offset)) {
                    var O = H.createRange();
                    O.setStart(T.node, T.offset), C.removeAllRanges(), tt > pt ? (C.addRange(O), C.extend(p.node, p.offset)) : (O.setEnd(p.node, p.offset), C.addRange(O));
                  }
                }
              }
            }
            for (H = [], C = f; C = C.parentNode; )
              C.nodeType === 1 && H.push({
                element: C,
                left: C.scrollLeft,
                top: C.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < H.length; f++) {
              var B = H[f];
              B.element.scrollLeft = B.left, B.element.scrollTop = B.top;
            }
          }
          Zn = !!Yr, qr = Yr = null;
        } finally {
          Xt = u, lt.p = n, $.T = a;
        }
      }
      t.current = e, ue = 2;
    }
  }
  function Mr() {
    if (ue === 2) {
      ue = 0;
      var t = vl, e = Fa, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = $.T, $.T = null;
        var a = lt.p;
        lt.p = 2;
        var n = Xt;
        Xt |= 4;
        try {
          pm(t, e.alternate, e);
        } finally {
          Xt = n, lt.p = a, $.T = l;
        }
      }
      ue = 3;
    }
  }
  function Or() {
    if (ue === 4 || ue === 3) {
      ue = 0;
      var t = wn;
      wn = null, ne();
      var e = vl, l = Fa, a = Cl, n = Dm, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? ue = 5 : (ue = 0, Fa = vl = null, Km(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (ha = null), Bc(a), l = l.stateNode, Et && typeof Et.onCommitFiberRoot == "function")
        try {
          Et.onCommitFiberRoot(
            Tt,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = $.T, u = lt.p, lt.p = 2, $.T = null;
        try {
          for (var c = e.onRecoverableError, f = 0; f < n.length; f++) {
            var y = n[f];
            c(y.value, {
              componentStack: y.stack
            });
          }
        } finally {
          $.T = l, lt.p = u;
        }
      }
      if (n = Rn, c = Dn, Dn = null, n !== null && (Rn = null, c === null && (c = []), t !== null))
        for (y = 0; y < n.length; y++)
          l = (0, n[y])(
            c
          ), l !== void 0 && t.finished.finally(l);
      (Cl & 3) !== 0 && rc(), zl(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === uc ? wu++ : (wu = 0, uc = e) : (wu = 0, uc = null), Ru(0);
    }
  }
  function Km(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, mu(e)));
  }
  function rc() {
    return wn !== null && (wn.skipTransition(), wn = null), xr(), Mr(), Or(), Cr();
  }
  function Cr() {
    if (ue !== 5) return !1;
    var t = vl, e = _r;
    _r = 0;
    var l = Bc(Cl), a = $.T, n = lt.p;
    try {
      lt.p = 32 > l ? 32 : l, $.T = null, l = Er, Er = null;
      var u = vl, c = Cl;
      if (ue = 0, Fa = vl = null, Cl = 0, (Xt & 6) !== 0) throw Error(s(331));
      var f = Xt;
      if (Xt |= 4, jm(u.current), Cm(
        u,
        u.current,
        c,
        l
      ), Xt = f, Ru(0, !1), Et && typeof Et.onPostCommitFiberRoot == "function")
        try {
          Et.onPostCommitFiberRoot(Tt, u);
        } catch {
        }
      return !0;
    } finally {
      lt.p = n, $.T = a, Km(t, e);
    }
  }
  function Jm(t, e, l) {
    e = al(l, e), e = Zs(t.stateNode, e, 2), t = ia(t, e, 2), t !== null && (Pn(t, 2), zl(t));
  }
  function $t(t, e, l) {
    if (t.tag === 3)
      Jm(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Jm(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ha === null || !ha.has(a))) {
            t = al(l, t), l = Vd(2), a = ia(e, l, 2), a !== null && (Qd(
              l,
              a,
              e,
              t
            ), Pn(a, 2), zl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function zr(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new sg();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (pr = !0, n.add(l), t = gg.bind(null, t, e, l), e.then(t, t));
  }
  function gg(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Pt === t && (Dt & l) === l && ((se === 4 || se === 3 && (Dt & 62914560) === Dt && 300 > Zt() - lc) && (Xt & 2) === 0 ? Bn(t, 0) : ec |= l, jn === Dt && (jn = 0)), zl(t);
  }
  function $m(t, e) {
    e === 0 && (e = wo()), t = Da(t, e), t !== null && (Pn(t, e), zl(t));
  }
  function yg(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), $m(t, l);
  }
  function bg(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(s(314));
    }
    a !== null && a.delete(e), $m(t, l);
  }
  function pg(t, e) {
    return it(t, e);
  }
  var Ln = null, Yn = null, Ar = !1, oc = !1, jr = !1, ga = 0;
  function zl(t) {
    t !== Yn && t.next === null && (Yn === null ? Ln = Yn = t : Yn = Yn.next = t), oc = !0, Ar || (Ar = !0, _g());
  }
  function Ru(t, e) {
    if (!jr && oc) {
      jr = !0;
      do
        for (var l = !1, a = Ln; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var c = a.suspendedLanes, f = a.pingedLanes;
              u = (1 << 31 - ge(42 | t) + 1) - 1, u &= n & ~(c & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Im(a, u));
          } else
            u = Dt, u = ei(
              a,
              a === Pt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || In(a, u) || (l = !0, Im(a, u));
          a = a.next;
        }
      while (l);
      jr = !1;
    }
  }
  function Sg() {
    km();
  }
  function km() {
    oc = Ar = !1;
    var t = 0;
    ga !== 0 && wg() && (t = ga);
    for (var e = Zt(), l = null, a = Ln; a !== null; ) {
      var n = a.next, u = Fm(a, e);
      u === 0 ? (a.next = null, l === null ? Ln = n : l.next = n, n === null && (Yn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (oc = !0)), a = n;
    }
    ue !== 0 && ue !== 5 || Ru(t), ga !== 0 && (ga = 0);
  }
  function Fm(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var c = 31 - ge(u), f = 1 << c, y = n[c];
      y === -1 ? ((f & l) === 0 || (f & a) !== 0) && (n[c] = L0(f, e)) : y <= e && (t.expiredLanes |= f), u &= ~f;
    }
    if (e = Pt, l = Dt, l = ei(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (Jt === 2 || Jt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && At(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || In(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && At(a), Bc(l)) {
        case 2:
        case 8:
          l = kl;
          break;
        case 32:
          l = Fl;
          break;
        case 268435456:
          l = Wu;
          break;
        default:
          l = Fl;
      }
      return a = Wm.bind(null, t), l = it(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && At(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Wm(t, e) {
    if (ue !== 0 && ue !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (rc() && t.callbackNode !== l)
      return null;
    var a = Dt;
    return a = ei(
      t,
      t === Pt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Bm(t, a, e), Fm(t, Zt()), t.callbackNode != null && t.callbackNode === l ? Wm.bind(null, t) : null);
  }
  function Im(t, e) {
    if (rc()) return null;
    Bm(t, e, !0);
  }
  function _g() {
    Dg(function() {
      (Xt & 6) !== 0 ? it(
        ve,
        Sg
      ) : km();
    });
  }
  function wr() {
    if (ga === 0) {
      var t = qa;
      t === 0 && (t = Iu, Iu <<= 1, (Iu & 261888) === 0 && (Iu = 256)), ga = t;
    }
    return ga;
  }
  function Pm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : ii(t);
  }
  function Eg(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = Pm(
        (n[Ye] || null).action
      ), c = a.submitter;
      c && (e = (e = c[Ye] || null) ? Pm(e.formAction) : c.getAttribute("formAction"), e !== null && (u = e, c = null));
      var f = new oi(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (ga !== 0) {
                  var y = new FormData(n, c);
                  qs(
                    l,
                    {
                      pending: !0,
                      data: y,
                      method: n.method,
                      action: u
                    },
                    null,
                    y
                  );
                }
              } else
                typeof u == "function" && (f.preventDefault(), y = new FormData(n, c), qs(
                  l,
                  {
                    pending: !0,
                    data: y,
                    method: n.method,
                    action: u
                  },
                  u,
                  y
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var Rr = 0; Rr < ns.length; Rr++) {
    var Dr = ns[Rr], Tg = Dr.toLowerCase(), Ng = Dr[0].toUpperCase() + Dr.slice(1);
    fl(
      Tg,
      "on" + Ng
    );
  }
  fl(xf, "onAnimationEnd"), fl(Mf, "onAnimationIteration"), fl(Of, "onAnimationStart"), fl("dblclick", "onDoubleClick"), fl("focusin", "onFocus"), fl("focusout", "onBlur"), fl(Rv, "onTransitionRun"), fl(Dv, "onTransitionStart"), fl(Uv, "onTransitionCancel"), fl(Cf, "onTransitionEnd"), cn("onMouseEnter", ["mouseout", "mouseover"]), cn("onMouseLeave", ["mouseout", "mouseover"]), cn("onPointerEnter", ["pointerout", "pointerover"]), cn("onPointerLeave", ["pointerout", "pointerover"]), ja(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ja(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ja("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ja(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ja(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ja(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Du = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), xg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Du)
  );
  function th(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var c = a.length - 1; 0 <= c; c--) {
            var f = a[c], y = f.instance, N = f.currentTarget;
            if (f = f.listener, y !== u && n.isPropagationStopped())
              break t;
            u = f, n.currentTarget = N;
            try {
              u(n);
            } catch (z) {
              mi(z);
            }
            n.currentTarget = null, u = y;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (f = a[c], y = f.instance, N = f.currentTarget, f = f.listener, y !== u && n.isPropagationStopped())
              break t;
            u = f, n.currentTarget = N;
            try {
              u(n);
            } catch (z) {
              mi(z);
            }
            n.currentTarget = null, u = y;
          }
      }
    }
  }
  function wt(t, e) {
    var l = e[Lo];
    l === void 0 && (l = e[Lo] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (eh(e, t, 2, !1), l.add(a));
  }
  function Ur(t, e, l) {
    var a = 0;
    e && (a |= 4), eh(
      l,
      t,
      a,
      e
    );
  }
  var fc = "_reactListening" + Math.random().toString(36).slice(2);
  function Br(t) {
    if (!t[fc]) {
      t[fc] = !0, Go.forEach(function(l) {
        l !== "selectionchange" && (xg.has(l) || Ur(l, !1, t), Ur(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[fc] || (e[fc] = !0, Ur("selectionchange", !1, e));
    }
  }
  function eh(t, e, l, a) {
    switch (Qh(e)) {
      case 2:
        var n = yy;
        break;
      case 8:
        n = by;
        break;
      default:
        n = lo;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !Qc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function Hr(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var f = a.stateNode.containerInfo;
          if (f === n) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var y = c.tag;
              if ((y === 3 || y === 4) && c.stateNode.containerInfo === n)
                return;
              c = c.return;
            }
          for (; f !== null; ) {
            if (c = Aa(f), c === null) return;
            if (y = c.tag, y === 5 || y === 6 || y === 26 || y === 27) {
              a = u = c;
              continue t;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    tf(function() {
      var N = u, z = Xc(l), H = [];
      t: {
        var E = zf.get(t);
        if (E !== void 0) {
          var C = oi, X = t;
          switch (t) {
            case "keypress":
              if (si(l) === 0) break t;
            case "keydown":
            case "keyup":
              C = rv;
              break;
            case "focusin":
              X = "focus", C = $c;
              break;
            case "focusout":
              X = "blur", C = $c;
              break;
            case "beforeblur":
            case "afterblur":
              C = $c;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              C = af;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = W0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = hv;
              break;
            case xf:
            case Mf:
            case Of:
              C = tv;
              break;
            case Cf:
              C = gv;
              break;
            case "scroll":
            case "scrollend":
              C = k0;
              break;
            case "wheel":
              C = bv;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = lv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = uf;
              break;
            case "submit":
              C = dv;
              break;
            case "toggle":
            case "beforetoggle":
              C = Sv;
          }
          var tt = (e & 4) !== 0, pt = !tt && (t === "scroll" || t === "scrollend"), T = tt ? E !== null ? E + "Capture" : null : E;
          tt = [];
          for (var p = N, O; p !== null; ) {
            var B = p;
            if (O = B.stateNode, B = B.tag, B !== 5 && B !== 26 && B !== 27 || O === null || T === null || (B = lu(p, T), B != null && tt.push(
              Uu(p, B, O)
            )), pt) break;
            p = p.return;
          }
          0 < tt.length && (E = new C(
            E,
            X,
            null,
            l,
            z
          ), H.push({ event: E, listeners: tt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (C = t === "mouseover" || t === "pointerover", E = t === "mouseout" || t === "pointerout", C && l !== Gc && (X = l.relatedTarget || l.fromElement) && (Aa(X) || X[an]))
            break t;
          (E || C) && (X = z.window === z ? z : (C = z.ownerDocument) ? C.defaultView || C.parentWindow : window, E ? (C = l.relatedTarget || l.toElement, E = N, C = C ? Aa(C) : null, C !== null && (pt = h(C), tt = C.tag, C !== pt || tt !== 5 && tt !== 27 && tt !== 6) && (C = null)) : (E = null, C = N), E !== C && (tt = af, B = "onMouseLeave", T = "onMouseEnter", p = "mouse", (t === "pointerout" || t === "pointerover") && (tt = uf, B = "onPointerLeave", T = "onPointerEnter", p = "pointer"), pt = E == null ? X : eu(E), O = C == null ? X : eu(C), X = new tt(
            B,
            p + "leave",
            E,
            l,
            z
          ), X.target = pt, X.relatedTarget = O, B = null, Aa(z) === N && (tt = new tt(
            T,
            p + "enter",
            C,
            l,
            z
          ), tt.target = O, tt.relatedTarget = pt, B = tt), pt = B, tt = E && C ? Yt(
            E,
            C,
            Mg
          ) : null, E !== null && lh(
            H,
            X,
            E,
            tt,
            !1
          ), C !== null && pt !== null && lh(
            H,
            pt,
            C,
            tt,
            !0
          )));
        }
        t: {
          if (E = N ? eu(N) : window, C = E.nodeName && E.nodeName.toLowerCase(), C === "select" || C === "input" && E.type === "file")
            var k = hf;
          else if (df(E))
            if (vf)
              k = Av;
            else {
              k = Cv;
              var Ut = Ov;
            }
          else
            C = E.nodeName, !C || C.toLowerCase() !== "input" || E.type !== "checkbox" && E.type !== "radio" ? N && qc(N.elementType) && (k = hf) : k = zv;
          if (k && (k = k(t, N))) {
            mf(
              H,
              k,
              l,
              z
            );
            break t;
          }
          Ut && Ut(t, E, N);
        }
        switch (Ut = N ? eu(N) : window, t) {
          case "focusin":
            (df(Ut) || Ut.contentEditable === "true") && (mn = Ut, es = N, ou = null);
            break;
          case "focusout":
            ou = es = mn = null;
            break;
          case "mousedown":
            ls = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ls = !1, Tf(H, l, z);
            break;
          case "selectionchange":
            if (wv) break;
          case "keydown":
          case "keyup":
            Tf(H, l, z);
        }
        var nt;
        if (Fc)
          t: {
            switch (t) {
              case "compositionstart":
                var ft = "onCompositionStart";
                break t;
              case "compositionend":
                ft = "onCompositionEnd";
                break t;
              case "compositionupdate":
                ft = "onCompositionUpdate";
                break t;
            }
            ft = void 0;
          }
        else
          dn ? of(t, l) && (ft = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (ft = "onCompositionStart");
        ft && (cf && l.locale !== "ko" && (dn || ft !== "onCompositionStart" ? ft === "onCompositionEnd" && dn && (nt = ef()) : (Wl = z, Zc = "value" in Wl ? Wl.value : Wl.textContent, dn = !0)), Ut = dc(N, ft), 0 < Ut.length && (ft = new nf(
          ft,
          t,
          null,
          l,
          z
        ), H.push({ event: ft, listeners: Ut }), nt ? ft.data = nt : (nt = ff(l), nt !== null && (ft.data = nt)))), (nt = Ev ? Tv(t, l) : Nv(t, l)) && (ft = dc(N, "onBeforeInput"), 0 < ft.length && (Ut = new nf(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          z
        ), H.push({
          event: Ut,
          listeners: ft
        }), Ut.data = nt)), Eg(
          H,
          t,
          N,
          l,
          z
        );
      }
      th(H, e);
    });
  }
  function Uu(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function dc(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = lu(t, l), n != null && a.unshift(
        Uu(t, n, u)
      ), n = lu(t, e), n != null && a.push(
        Uu(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function Mg(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function lh(t, e, l, a, n) {
    for (var u = e._reactName, c = []; l !== null && l !== a; ) {
      var f = l, y = f.alternate, N = f.stateNode;
      if (f = f.tag, y !== null && y === a) break;
      f !== 5 && f !== 26 && f !== 27 || N === null || (y = N, n ? (N = lu(l, u), N != null && c.unshift(
        Uu(l, N, y)
      )) : n || (N = lu(l, u), N != null && c.push(
        Uu(l, N, y)
      ))), l = l.return;
    }
    c.length !== 0 && t.push({ event: e, listeners: c });
  }
  var Og = /\r\n?/g, Cg = /\u0000|\uFFFD/g;
  function ah(t) {
    return (typeof t == "string" ? t : "" + t).replace(Og, `
`).replace(Cg, "");
  }
  function nh(t, e) {
    return e = ah(e), ah(t) === e;
  }
  function kt(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || rn(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && rn(t, "" + a);
        else return;
        break;
      case "className":
        ui(t, "class", a);
        break;
      case "tabIndex":
        ui(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ui(t, l, a);
        break;
      case "style":
        Io(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          ui(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = ii(a), t.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (l === "formAction" ? (e !== "input" && kt(t, e, "name", n.name, n, null), kt(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), kt(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), kt(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (kt(t, e, "encType", n.encType, n, null), kt(t, e, "method", n.method, n, null), kt(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = ii(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = pl);
        return;
      case "onScroll":
        a != null && wt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && wt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(s(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = ii(a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(l) : t.setAttribute(l, a);
        break;
      case "popover":
        wt("beforetoggle", t), wt("toggle", t), ni(t, "popover", a);
        break;
      case "xlinkActuate":
        Dl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Dl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Dl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Dl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Dl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Dl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Dl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Dl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Dl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        ni(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = J0.get(l) || l, ni(t, l, a);
        else return;
    }
    Gt = !0;
  }
  function Lr(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        Io(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(s(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") rn(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          rn(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && wt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && wt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = pl);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Xo.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[Ye] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            Gt = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : ni(t, l, a);
          }
        return;
    }
    Gt = !0;
  }
  function Ce(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        wt("error", t), wt("load", t);
        var a = !1, n = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var c = l[u];
            if (c != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, e));
                default:
                  kt(t, e, u, c, l, null);
              }
          }
        n && kt(t, e, "srcSet", l.srcSet, l, null), a && kt(t, e, "src", l.src, l, null);
        return;
      case "input":
        wt("invalid", t);
        var f = u = c = n = null, y = null, N = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var z = l[a];
            if (z != null)
              switch (a) {
                case "name":
                  n = z;
                  break;
                case "type":
                  c = z;
                  break;
                case "checked":
                  y = z;
                  break;
                case "defaultChecked":
                  N = z;
                  break;
                case "value":
                  u = z;
                  break;
                case "defaultValue":
                  f = z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (z != null)
                    throw Error(s(137, e));
                  break;
                default:
                  kt(t, e, a, z, l, null);
              }
          }
        $o(
          t,
          u,
          f,
          y,
          N,
          c,
          n,
          !1
        );
        return;
      case "select":
        wt("invalid", t), a = c = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (f = l[n], f != null))
            switch (n) {
              case "value":
                u = f;
                break;
              case "defaultValue":
                c = f;
                break;
              case "multiple":
                a = f;
              default:
                kt(t, e, n, f, l, null);
            }
        e = u, l = c, t.multiple = !!a, e != null ? sn(t, !!a, e, !1) : l != null && sn(t, !!a, l, !0);
        return;
      case "textarea":
        wt("invalid", t), u = n = a = null;
        for (c in l)
          if (l.hasOwnProperty(c) && (f = l[c], f != null))
            switch (c) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                n = f;
                break;
              case "children":
                u = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(s(91));
                break;
              default:
                kt(t, e, c, f, l, null);
            }
        Fo(t, a, n, u);
        return;
      case "option":
        for (y in l)
          l.hasOwnProperty(y) && (a = l[y], a != null) && (y === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : kt(t, e, y, a, l, null));
        return;
      case "dialog":
        wt("beforetoggle", t), wt("toggle", t), wt("cancel", t), wt("close", t);
        break;
      case "iframe":
      case "object":
        wt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Du.length; a++)
          wt(Du[a], t);
        break;
      case "image":
        wt("error", t), wt("load", t);
        break;
      case "details":
        wt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        wt("error", t), wt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (N in l)
          if (l.hasOwnProperty(N) && (a = l[N], a != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, e));
              default:
                kt(t, e, N, a, l, null);
            }
        return;
      default:
        if (qc(e)) {
          for (z in l)
            l.hasOwnProperty(z) && (a = l[z], a !== void 0 && Lr(
              t,
              e,
              z,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (f in l)
      l.hasOwnProperty(f) && (a = l[f], a != null && kt(t, e, f, a, l, null));
  }
  var zg = {};
  function Ag(t, e, l, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, u = null, c = null, f = null, y = null, N = null, z = null;
        for (C in l) {
          var H = l[C];
          if (l.hasOwnProperty(C) && H != null)
            switch (C) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                y = H;
              default:
                a.hasOwnProperty(C) || kt(t, e, C, null, a, H);
            }
        }
        for (var E in a) {
          var C = a[E];
          if (H = l[E], a.hasOwnProperty(E) && (C != null || H != null))
            switch (E) {
              case "type":
                C !== H && (Gt = !0), u = C;
                break;
              case "name":
                C !== H && (Gt = !0), n = C;
                break;
              case "checked":
                C !== H && (Gt = !0), N = C;
                break;
              case "defaultChecked":
                C !== H && (Gt = !0), z = C;
                break;
              case "value":
                C !== H && (Gt = !0), c = C;
                break;
              case "defaultValue":
                C !== H && (Gt = !0), f = C;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null)
                  throw Error(s(137, e));
                break;
              default:
                C !== H && kt(
                  t,
                  e,
                  E,
                  C,
                  a,
                  H
                );
            }
        }
        Lc(
          t,
          c,
          f,
          y,
          N,
          z,
          u,
          n
        );
        return;
      case "select":
        C = c = f = E = null;
        for (u in l)
          if (y = l[u], l.hasOwnProperty(u) && y != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                C = y;
              default:
                a.hasOwnProperty(u) || kt(
                  t,
                  e,
                  u,
                  null,
                  a,
                  y
                );
            }
        for (n in a)
          if (u = a[n], y = l[n], a.hasOwnProperty(n) && (u != null || y != null))
            switch (n) {
              case "value":
                u !== y && (Gt = !0), E = u;
                break;
              case "defaultValue":
                u !== y && (Gt = !0), f = u;
                break;
              case "multiple":
                u !== y && (Gt = !0), c = u;
              default:
                u !== y && kt(
                  t,
                  e,
                  n,
                  u,
                  a,
                  y
                );
            }
        e = f, l = c, a = C, E != null ? sn(t, !!l, E, !1) : !!a != !!l && (e != null ? sn(t, !!l, e, !0) : sn(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        C = E = null;
        for (f in l)
          if (n = l[f], l.hasOwnProperty(f) && n != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                kt(t, e, f, null, a, n);
            }
        for (c in a)
          if (n = a[c], u = l[c], a.hasOwnProperty(c) && (n != null || u != null))
            switch (c) {
              case "value":
                n !== u && (Gt = !0), E = n;
                break;
              case "defaultValue":
                n !== u && (Gt = !0), C = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(s(91));
                break;
              default:
                n !== u && kt(t, e, c, n, a, u);
            }
        ko(t, E, C);
        return;
      case "option":
        for (var X in l)
          E = l[X], l.hasOwnProperty(X) && E != null && !a.hasOwnProperty(X) && (X === "selected" ? t.selected = !1 : kt(
            t,
            e,
            X,
            null,
            a,
            E
          ));
        for (y in a)
          E = a[y], C = l[y], a.hasOwnProperty(y) && E !== C && (E != null || C != null) && (y === "selected" ? (E !== C && (Gt = !0), t.selected = E && typeof E != "function" && typeof E != "symbol") : kt(
            t,
            e,
            y,
            E,
            a,
            C
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var tt in l)
          E = l[tt], l.hasOwnProperty(tt) && E != null && !a.hasOwnProperty(tt) && kt(t, e, tt, null, a, E);
        for (N in a)
          if (E = a[N], C = l[N], a.hasOwnProperty(N) && E !== C && (E != null || C != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(s(137, e));
                break;
              default:
                kt(
                  t,
                  e,
                  N,
                  E,
                  a,
                  C
                );
            }
        return;
      default:
        if (qc(e)) {
          for (var pt in l)
            E = l[pt], l.hasOwnProperty(pt) && E !== void 0 && !a.hasOwnProperty(pt) && Lr(
              t,
              e,
              pt,
              void 0,
              a,
              E
            );
          for (z in a)
            E = a[z], C = l[z], !a.hasOwnProperty(z) || E === C || E === void 0 && C === void 0 || Lr(
              t,
              e,
              z,
              E,
              a,
              C
            );
          return;
        }
    }
    for (var T in l)
      E = l[T], l.hasOwnProperty(T) && E != null && !a.hasOwnProperty(T) && kt(t, e, T, null, a, E);
    for (H in a)
      E = a[H], C = l[H], !a.hasOwnProperty(H) || E === C || E == null && C == null || kt(t, e, H, E, a, C);
  }
  function uh(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function jg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, c = n.initiatorType, f = n.duration;
        if (u && f && uh(c)) {
          for (c = 0, f = n.responseEnd, a += 1; a < l.length; a++) {
            var y = l[a], N = y.startTime;
            if (N > f) break;
            var z = y.transferSize, H = y.initiatorType;
            z && uh(H) && (y = y.responseEnd, c += z * (y < f ? 1 : (f - N) / (y - N)));
          }
          if (--a, e += 8 * (u + c) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Yr = null, qr = null;
  function Bu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function ih(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ch(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function sh(t, e, l, a) {
    return l = Bu(
      l
    ).createElement(t), l[Te] = a, l[Ye] = e, Ce(l, t, e), be(l), l;
  }
  function Gr(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Xr = null;
  function wg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Xr ? !1 : (Xr = t, !0) : (Xr = null, !1);
  }
  var Vr = typeof setTimeout == "function" ? setTimeout : void 0, Rg = typeof clearTimeout == "function" ? clearTimeout : void 0, rh = typeof Promise == "function" ? Promise : void 0, oh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Vr, Dg = typeof queueMicrotask == "function" ? queueMicrotask : typeof rh < "u" ? function(t) {
    return rh.resolve(null).then(t).catch(Ug);
  } : Vr;
  function Ug(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ya(t) {
    return t === "head";
  }
  function fh(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), Kn(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Wr(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Wr(l);
          for (var u = l.firstChild; u; ) {
            var c = u.nextSibling, f = u.nodeName;
            u[tu] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = c;
          }
        } else
          l === "body" && Wr(t.ownerDocument.body);
      l = n;
    } while (l);
    Kn(e);
  }
  function dh(t, e) {
    var l = t;
    t = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = a;
    } while (l);
  }
  function mh(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var n = a = 0; n < e.length; n++) {
          var u = e[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function hh(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function Bg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Qr(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return Bg(e, l, t);
  }
  function Hg(t) {
    return t.documentElement.clientHeight;
  }
  function Lg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Yg(t, e, l, a, n, u, c, f, y) {
    var N = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var z = N.startViewTransition({
        update: function() {
          var E = N.defaultView, C = E.navigation && E.navigation.transition, X = N.fonts.status;
          a();
          var tt = [];
          if (X === "loaded" && (Hg(N), N.fonts.status === "loading" && tt.push(N.fonts.ready)), X = tt.length, t !== null)
            for (var pt = t.suspenseyImages, T = 0, p = 0; p < pt.length; p++) {
              var O = pt[p];
              if (!O.complete) {
                var B = O.getBoundingClientRect();
                if (0 < B.bottom && 0 < B.right && B.top < E.innerHeight && B.left < E.innerWidth) {
                  if (T += Uh(O), T > vc) {
                    tt.length = X;
                    break;
                  }
                  O = new Promise(
                    Lg.bind(O)
                  ), tt.push(O);
                }
              }
            }
          if (0 < tt.length)
            return E = Promise.race([
              Promise.all(tt),
              new Promise(function(k) {
                return setTimeout(k, 500);
              })
            ]).then(n, n), (C ? Promise.allSettled([C.finished, E]) : E).then(u, u);
          if (n(), C)
            return C.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      N.__reactViewTransition = z;
      var H = [];
      return z.ready.then(
        function() {
          for (var E = N.documentElement.getAnimations({
            subtree: !0
          }), C = 0; C < E.length; C++) {
            var X = E[C], tt = X.effect, pt = tt.pseudoElement;
            if (pt != null && pt.startsWith("::view-transition")) {
              H.push(X), X = tt.getKeyframes();
              for (var T = pt = void 0, p = !0, O = 0; O < X.length; O++) {
                var B = X[O], k = B.width;
                if (pt === void 0) pt = k;
                else if (pt !== k) {
                  p = !1;
                  break;
                }
                if (k = B.height, T === void 0) T = k;
                else if (T !== k) {
                  p = !1;
                  break;
                }
                delete B.width, delete B.height, B.transform === "none" && delete B.transform;
              }
              p && pt !== void 0 && T !== void 0 && (tt.setKeyframes(X), p = getComputedStyle(
                tt.target,
                tt.pseudoElement
              ), p.width !== pt || p.height !== T) && (p = X[0], p.width = pt, p.height = T, p = X[X.length - 1], p.width = pt, p.height = T, tt.setKeyframes(X));
            }
          }
          c();
        },
        function(E) {
          N.__reactViewTransition === z && (N.__reactViewTransition = null);
          try {
            typeof E == "object" && E !== null && E.name === "InvalidStateError" && (E.message === "View transition was skipped because document visibility state is hidden." || E.message === "Skipping view transition because document visibility state has become hidden." || E.message === "Skipping view transition because viewport size changed." || E.message === "Transition was aborted because of invalid state") && (E = null), E !== null && y(E);
          } finally {
            a(), n(), c();
          }
        }
      ), z.finished.finally(function() {
        for (var E = 0; E < H.length; E++)
          H[E].cancel();
        N.__reactViewTransition === z && (N.__reactViewTransition = null), f();
      }), z;
    } catch {
      return a(), n(), c(), null;
    }
  }
  function Wa(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Wa.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : J({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Wa.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, Wa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function vh(t) {
    return {
      name: t,
      group: new Wa("group", t),
      imagePair: new Wa("image-pair", t),
      old: new Wa("old", t),
      new: new Wa("new", t)
    };
  }
  function Ie(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Ie.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (yh(u, t, e, l) === -1) {
        var c = this, f = e;
        l != null && typeof l != "boolean" && l.once === !0 && (f = function(y) {
          c.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, y) : e.handleEvent(y);
        }), a !== null && (n = c.removeEventListener.bind(
          c,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = qn(l), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: f,
          cleanup: n
        }), v(
          this._fragmentFiber.child,
          !1,
          qg,
          t,
          f,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function qg(t, e, l, a) {
    return F(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Ie.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = yh(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var u = n.cleanup;
      n = qn(n.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        Gg,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function Gg(t, e, l, a) {
    return F(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function qn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function gh(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function yh(t, e, l, a) {
    if (t.length === 0) return -1;
    a = gh(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && gh(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Ie.prototype.dispatchEvent = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = F(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            qn(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            qn(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Ie.prototype.focus = function(t) {
    v(
      this._fragmentFiber.child,
      !0,
      bh,
      t,
      void 0,
      void 0
    );
  };
  function bh(t, e) {
    return t.tag === 6 ? !1 : (t = F(t), Pg(t, e));
  }
  Ie.prototype.focusLast = function(t) {
    var e = [];
    v(
      this._fragmentFiber.child,
      !0,
      Zr,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !bh(e[l], t); l--) ;
  };
  function Zr(t, e) {
    return e.push(t), !1;
  }
  Ie.prototype.blur = function() {
    var t = j(
      this._fragmentFiber
    );
    t !== null && (t = F(t), t = Bu(t).activeElement, t !== null && v(
      this._fragmentFiber.child,
      !1,
      Xg,
      t,
      void 0,
      void 0
    ));
  };
  function Xg(t, e) {
    return t.tag === 6 ? !1 : (t = F(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Ie.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), v(
      this._fragmentFiber.child,
      !1,
      Vg,
      t,
      void 0,
      void 0
    );
  };
  function Vg(t, e) {
    return t.tag === 6 || (t = F(t), e.observe(t)), !1;
  }
  Ie.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), v(
        this._fragmentFiber.child,
        !1,
        Qg,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < gl.length; l++) {
        var a = gl[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : gl[e++] = a;
      }
      gl.length = e;
    }
  };
  function Qg(t, e) {
    return t.tag === 6 || (t = F(t), e.unobserve(t)), !1;
  }
  var gl = [], Kr = !1;
  function Zg(t, e, l) {
    gl.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Kr || (Kr = !0, ty(function() {
      Kr = !1;
      var a = gl;
      gl = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Ie.prototype.getClientRects = function() {
    var t = [];
    return v(
      this._fragmentFiber.child,
      !1,
      Kg,
      t,
      void 0,
      void 0
    ), t;
  };
  function Kg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = F(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Ie.prototype.getRootNode = function(t) {
    var e = j(
      this._fragmentFiber
    );
    return e === null ? this : F(e).getRootNode(t);
  }, Ie.prototype.compareDocumentPosition = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    v(
      this._fragmentFiber.child,
      !1,
      Zr,
      l,
      void 0,
      void 0
    );
    var a = F(e);
    if (l.length === 0) {
      if (l = a, U(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (l = e);
      }
      e = this._fragmentFiber;
      var n = a = l.compareDocumentPosition(t);
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = Q(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = F(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = F(l[0]), n = F(l[l.length - 1]);
    var u = U(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = e.compareDocumentPosition(t), f = n.compareDocumentPosition(t), y = c & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && u && c & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || y || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Jg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Jg(t, e, l, a, n) {
    var u = Aa(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              l = !0;
              break t;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      t: {
        for (u = e, e = j(e); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== e && u.alternate !== e)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = Yt(
      l,
      u,
      ct
    ), e === null ? e = !1 : (v(
      e,
      !0,
      Z,
      u,
      l
    ), u = rt, rt = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = Yt(
      a,
      u,
      ct
    ), e === null ? e = !1 : (v(
      e,
      !0,
      Ot,
      u,
      a
    ), u = rt, G = rt = null, e = u !== null)), e) : !1;
  }
  function ph(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Ie.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(s(566));
    var e = [];
    v(
      this._fragmentFiber.child,
      !1,
      Zr,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = Q(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || j(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = F(a), ph(t, l);
        return;
      }
      if (a = F(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = F(n), ph(n, l)) : F(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function $g(t, e) {
    return t = F(t), Sh(t, e), !1;
  }
  function Sh(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function _h(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          qn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var c = 0, f = 0; f < gl.length; f++) {
        var y = gl[f];
        (y.fragmentInstance !== e || y.observer !== u || y.instance !== t) && (gl[c++] = y);
      }
      gl.length = c, u.observe(t);
    }), Sh(t, e));
  }
  function kg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          qn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? Zg(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Jr(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Jr(l), ai(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function Fg(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[tu])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = sl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Wg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = sl(t.nextSibling), t === null)) return null;
    return t;
  }
  function Eh(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = sl(t.nextSibling), t === null)) return null;
    return t;
  }
  function $r(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function kr(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Ig(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var a = function() {
        e(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function sl(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Fr = null;
  function Th(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return sl(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Nh(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Pg(t, e) {
    function l() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function ty(t) {
    oh(function() {
      oh(function(e) {
        return t(e);
      });
    });
  }
  function xh(t, e, l) {
    switch (e = Bu(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(s(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(s(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(s(454));
        return t;
      default:
        throw Error(s(451));
    }
  }
  function Mh(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && kt(t, e, a, null, zg, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === pl && (t.onclick = null), ai(t);
  }
  function Wr(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    ai(t);
  }
  var rl = /* @__PURE__ */ new Map(), Oh = /* @__PURE__ */ new Set();
  function Hu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Jl = lt.d;
  lt.d = {
    f: ey,
    r: ly,
    D: ay,
    C: ny,
    L: uy,
    m: iy,
    X: sy,
    S: cy,
    M: ry
  };
  function ey() {
    var t = Jl.f(), e = ic();
    return t || e;
  }
  function ly(t) {
    var e = nn(t);
    e !== null && e.tag === 5 && e.type === "form" ? zd(e) : Jl.r(t);
  }
  var Gn = typeof document > "u" ? null : document;
  function Ch(t, e, l) {
    var a = Gn;
    if (a && typeof e == "string" && e) {
      var n = el(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Oh.has(n) || (Oh.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), Ce(e, "link", t), be(e), a.head.appendChild(e)));
    }
  }
  function ay(t) {
    Jl.D(t), Ch("dns-prefetch", t, null);
  }
  function ny(t, e) {
    Jl.C(t, e), Ch("preconnect", t, e);
  }
  function uy(t, e, l) {
    Jl.L(t, e, l);
    var a = Gn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + el(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + el(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + el(
        l.imageSizes
      ) + '"]')) : n += '[href="' + el(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = Xn(t);
          break;
        case "script":
          u = Vn(t);
      }
      if (!(rl.has(u) || (t = J(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), rl.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(Lu(u)) || e === "script" && a.querySelector(Yu(u))))) {
        var c = a.createElement("link");
        Ce(c, "link", t), e === "style" && (c[li] = !0, c.onload = c.onerror = function() {
          qo(c);
        }), be(c), a.head.appendChild(c);
      }
    }
  }
  function iy(t, e) {
    Jl.m(t, e);
    var l = Gn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + el(a) + '"][href="' + el(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Vn(t);
      }
      if (!rl.has(u) && (t = J({ rel: "modulepreload", href: t }, e), rl.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Yu(u)))
              return;
        }
        a = l.createElement("link"), Ce(a, "link", t), be(a), l.head.appendChild(a);
      }
    }
  }
  function cy(t, e, l) {
    Jl.S(t, e, l);
    var a = Gn;
    if (a && t) {
      var n = un(a).hoistableStyles, u = Xn(t);
      e = e || "default";
      var c = n.get(u);
      if (!c) {
        var f = { loading: 0, preload: null };
        if (c = a.querySelector(
          Lu(u)
        ))
          f.loading = 5;
        else {
          t = J(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = rl.get(u)) && Ir(t, l);
          var y = c = a.createElement("link");
          be(y), Ce(y, "link", t), y._p = new Promise(function(N, z) {
            y.onload = N, y.onerror = z;
          }), y.addEventListener("load", function() {
            f.loading |= 1;
          }), y.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, mc(c, e, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: f
        }, n.set(u, c);
      }
    }
  }
  function sy(t, e) {
    Jl.X(t, e);
    var l = Gn;
    if (l && t) {
      var a = un(l).hoistableScripts, n = Vn(t), u = a.get(n);
      u || (u = l.querySelector(Yu(n)), u || (t = J({ src: t, async: !0 }, e), (e = rl.get(n)) && Pr(t, e), u = l.createElement("script"), be(u), Ce(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function ry(t, e) {
    Jl.M(t, e);
    var l = Gn;
    if (l && t) {
      var a = un(l).hoistableScripts, n = Vn(t), u = a.get(n);
      u || (u = l.querySelector(Yu(n)), u || (t = J({ src: t, async: !0, type: "module" }, e), (e = rl.get(n)) && Pr(t, e), u = l.createElement("script"), be(u), Ce(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function zh(t, e, l, a) {
    var n = (n = Nt.current) ? Hu(n) : null;
    if (!n) throw Error(s(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Xn(l.href), e = un(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = Xn(l.href);
          var u = un(
            n
          ).hoistableStyles, c = u.get(t);
          if (c || (n = n.ownerDocument || n, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, c), (u = n.querySelector(
            Lu(t)
          )) ? u._p || (c.instance = u, c.state.loading = 5) : (u = rl.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, rl.set(t, u)), oy(
            n,
            t,
            u,
            c.state
          ))), e && a === null)
            throw Error(s(528, ""));
          return c;
        }
        if (e && a !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = Vn(l), e = un(
          n
        ).hoistableScripts, a = e.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(s(444, t));
    }
  }
  function Xn(t) {
    return 'href="' + el(t) + '"';
  }
  function Lu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Ah(t) {
    return J({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function oy(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[li] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[li] = !0, e.onload = e.onerror = qo.bind(null, e), Ce(e, "link", l), be(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Vn(t) {
    return '[src="' + el(t) + '"]';
  }
  function Yu(t) {
    return "script[async]" + t;
  }
  function jh(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + el(l.href) + '"]'
          );
          if (a)
            return e.instance = a, be(a), a;
          var n = J({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), be(a), Ce(a, "style", n), mc(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = Xn(l.href);
          var u = t.querySelector(
            Lu(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, be(u), u;
          a = Ah(l), (n = rl.get(n)) && Ir(a, n), u = (t.ownerDocument || t).createElement("link"), be(u);
          var c = u;
          return c._p = new Promise(function(f, y) {
            c.onload = f, c.onerror = y;
          }), Ce(u, "link", a), e.state.loading |= 4, mc(u, l.precedence, t), e.instance = u;
        case "script":
          return u = Vn(l.src), (n = t.querySelector(
            Yu(u)
          )) ? (e.instance = n, be(n), n) : (a = l, (n = rl.get(u)) && (a = J({}, l), Pr(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), be(n), Ce(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(s(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, mc(a, l.precedence, t));
    return e.instance;
  }
  function mc(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, c = 0; c < a.length; c++) {
      var f = a[c];
      if (f.dataset.precedence === e) u = f;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function Ir(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Pr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var hc = null;
  function wh(t, e, l) {
    if (hc === null) {
      var a = /* @__PURE__ */ new Map(), n = hc = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = hc, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[tu] || u[Te] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = u.getAttribute(e) || "";
        c = t + c;
        var f = a.get(c);
        f ? f.push(u) : a.set(c, [u]);
      }
    }
    return a;
  }
  function to(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function fy(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function Rh(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function Dh(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Uh(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Bh(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Uh(e), t.suspenseyImages.push(e)), t = hy.bind(t), e.decode().then(t, t));
  }
  function dy(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = Xn(a.href), u = e.querySelector(
          Lu(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = qu.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, be(u);
          return;
        }
        u = e.ownerDocument || e, a = Ah(a), (n = rl.get(n)) && Ir(a, n), u = u.createElement("link"), be(u);
        var c = u;
        c._p = new Promise(function(f, y) {
          c.onload = f, c.onerror = y;
        }), Ce(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = qu.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var vc = 0;
  function my(t, e) {
    return t.stylesheets && t.count === 0 && yc(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && yc(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && vc === 0 && (vc = 62500 * jg());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && yc(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > vc ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function Hh(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) yc(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function qu() {
    this.count--, Hh(this);
  }
  function hy() {
    this.imgCount--, Hh(this);
  }
  var gc = null;
  function yc(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, gc = /* @__PURE__ */ new Map(), e.forEach(vy, t), gc = null, qu.call(t));
  }
  function vy(t, e) {
    if (!(e.state.loading & 4)) {
      var l = gc.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), gc.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var c = n[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (l.set(c.dataset.precedence, c), a = c);
        }
        a && l.set(null, a);
      }
      n = e.instance, c = n.getAttribute("data-precedence"), u = l.get(c) || a, u === a && l.set(null, n), l.set(c, n), this.count++, a = qu.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Qn = {
    $$typeof: qt,
    Provider: null,
    Consumer: null,
    _currentValue: Qt,
    _currentValue2: Qt,
    _threadCount: 0
  };
  function gy(t, e, l, a, n, u, c, f, y) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Dc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Dc(0), this.hiddenUpdates = Dc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = y, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Lh(t, e, l, a, n, u, c, f, y, N, z, H) {
    return t = new gy(
      t,
      e,
      l,
      c,
      y,
      N,
      z,
      H,
      f
    ), e = 1, u === !0 && (e |= 24), u = qe(3, null, null, e), t.current = u, u.stateNode = t, e = vs(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, ps(u), t;
  }
  function Yh(t) {
    return t ? (t = gn, t) : gn;
  }
  function qh(t, e, l, a, n, u) {
    n = Yh(n), a.context === null ? a.context = n : a.pendingContext = n, a = ua(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = ia(t, a, e), l !== null && (Qe(l, t, e), yu(l, t, e));
  }
  function Gh(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function eo(t, e) {
    Gh(t, e), (t = t.alternate) && Gh(t, e);
  }
  function Xh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Da(t, 67108864);
      e !== null && Qe(e, t, 67108864), eo(t, 67108864);
    }
  }
  function Vh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = We();
      e = Uc(e);
      var l = Da(t, e);
      l !== null && Qe(l, t, e), eo(t, e);
    }
  }
  var Zn = !0;
  function yy(t, e, l, a) {
    var n = $.T;
    $.T = null;
    var u = lt.p;
    try {
      lt.p = 2, lo(t, e, l, a);
    } finally {
      lt.p = u, $.T = n;
    }
  }
  function by(t, e, l, a) {
    var n = $.T;
    $.T = null;
    var u = lt.p;
    try {
      lt.p = 8, lo(t, e, l, a);
    } finally {
      lt.p = u, $.T = n;
    }
  }
  function lo(t, e, l, a) {
    if (Zn) {
      var n = ao(a);
      if (n === null)
        Hr(
          t,
          e,
          a,
          bc,
          l
        ), Zh(t, a);
      else if (Sy(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (Zh(t, a), e & 4 && -1 < py.indexOf(t)) {
        for (; n !== null; ) {
          var u = nn(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var c = za(u.pendingLanes);
                  if (c !== 0) {
                    var f = u;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; c; ) {
                      var y = 1 << 31 - ge(c);
                      f.entanglements[1] |= y, c &= ~y;
                    }
                    zl(u), (Xt & 6) === 0 && (ac = Zt() + 500, Ru(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = Da(u, 2), f !== null && Qe(f, u, 2), ic(), eo(u, 2);
            }
          if (u = ao(a), u === null && Hr(
            t,
            e,
            a,
            bc,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        Hr(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function ao(t) {
    return t = Xc(t), no(t);
  }
  var bc = null;
  function no(t) {
    if (bc = null, t = Aa(t), t !== null) {
      var e = h(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = g(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = S(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return bc = t, null;
  }
  function Qh(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (je()) {
          case ve:
            return 2;
          case kl:
            return 8;
          case Fl:
          case Rc:
            return 32;
          case Wu:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var uo = !1, ba = null, pa = null, Sa = null, Gu = /* @__PURE__ */ new Map(), Xu = /* @__PURE__ */ new Map(), _a = [], py = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Zh(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        ba = null;
        break;
      case "dragenter":
      case "dragleave":
        pa = null;
        break;
      case "mouseover":
      case "mouseout":
        Sa = null;
        break;
      case "pointerover":
      case "pointerout":
        Gu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Xu.delete(e.pointerId);
    }
  }
  function Vu(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = nn(e), e !== null && Xh(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function Sy(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return ba = Vu(
          ba,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return pa = Vu(
          pa,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Sa = Vu(
          Sa,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return Gu.set(
          u,
          Vu(
            Gu.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, Xu.set(
          u,
          Vu(
            Xu.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function Kh(t) {
    var e = Aa(t.target);
    if (e !== null) {
      var l = h(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = g(l), e !== null) {
            t.blockedOn = e, Ho(t.priority, function() {
              Vh(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = S(l), e !== null) {
            t.blockedOn = e, Ho(t.priority, function() {
              Vh(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function pc(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = ao(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Gc = a, l.target.dispatchEvent(a), Gc = null;
      } else
        return e = nn(l), e !== null && Xh(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function Jh(t, e, l) {
    pc(t) && l.delete(e);
  }
  function _y() {
    uo = !1, ba !== null && pc(ba) && (ba = null), pa !== null && pc(pa) && (pa = null), Sa !== null && pc(Sa) && (Sa = null), Gu.forEach(Jh), Xu.forEach(Jh);
  }
  function Sc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, uo || (uo = !0, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      _y
    )));
  }
  var _c = null;
  function $h(t) {
    _c !== t && (_c = t, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      function() {
        _c === t && (_c = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (no(a || l) === null)
              continue;
            break;
          }
          var u = nn(l);
          u !== null && (t.splice(e, 3), e -= 3, qs(
            u,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function Kn(t) {
    function e(y) {
      return Sc(y, t);
    }
    ba !== null && Sc(ba, t), pa !== null && Sc(pa, t), Sa !== null && Sc(Sa, t), Gu.forEach(e), Xu.forEach(e);
    for (var l = 0; l < _a.length; l++) {
      var a = _a[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < _a.length && (l = _a[0], l.blockedOn === null); )
      Kh(l), l.blockedOn === null && _a.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], c = n[Ye] || null;
        if (typeof u == "function")
          c || $h(l);
        else if (c) {
          var f = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, c = u[Ye] || null)
              f = c.formAction;
            else if (no(n) !== null) continue;
          } else f = c.action;
          typeof f == "function" ? l[a + 1] = f : (l.splice(a, 3), a -= 3), $h(l);
        }
      }
  }
  function kh() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(c) {
            return n = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), n !== null && (n(), n = null);
      };
    }
  }
  function io(t) {
    this._internalRoot = t;
  }
  Ec.prototype.render = io.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(s(409));
    var l = e.current, a = We();
    qh(l, a, t, e, null, null);
  }, Ec.prototype.unmount = io.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      qh(t.current, 2, null, t, null, null), ic(), e[an] = null;
    }
  };
  function Ec(t) {
    this._internalRoot = t;
  }
  Ec.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Bo();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < _a.length && e !== 0 && e < _a[l].priority; l++) ;
      _a.splice(l, 0, t), l === 0 && Kh(t);
    }
  };
  var Fh = o.version;
  if (Fh !== "19.3.0")
    throw Error(
      s(
        527,
        Fh,
        "19.3.0"
      )
    );
  lt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(s(188)) : (t = Object.keys(t).join(","), Error(s(268, t)));
    return t = M(e), t = t !== null ? _(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Ey = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: $,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Tc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Tc.isDisabled && Tc.supportsFiber)
      try {
        Tt = Tc.inject(
          Ey
        ), Et = Tc;
      } catch {
      }
  }
  return Zu.createRoot = function(t, e) {
    if (!m(t)) throw Error(s(299));
    var l = !1, a = "", n = Yd, u = qd, c = Gd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError)), e = Lh(
      t,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      u,
      c,
      kh
    ), t[an] = e.current, Br(t), new io(e);
  }, Zu.hydrateRoot = function(t, e, l) {
    if (!m(t)) throw Error(s(299));
    var a = !1, n = "", u = Yd, c = qd, f = Gd, y = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (c = l.onCaughtError), l.onRecoverableError !== void 0 && (f = l.onRecoverableError), l.formState !== void 0 && (y = l.formState)), e = Lh(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      y,
      u,
      c,
      f,
      kh
    ), e.context = Yh(null), l = e.current, a = We(), a = Uc(a), n = ua(a), n.callback = null, ia(l, n, a), l = a, e.current.lanes = l, Pn(e, l), zl(e), t[an] = e.current, Br(t), new Ec(e);
  }, Zu.version = "19.3.0", Zu;
}
var i0;
function wy() {
  if (i0) return ro.exports;
  i0 = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (o) {
        console.error(o);
      }
  }
  return i(), ro.exports = jy(), ro.exports;
}
var Ry = wy();
function b0(i, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1 / 0, s = i.filter((g) => Number.isFinite(g.start) && g.start >= 0 && g.start < r).slice().sort((g, S) => g.start - S.start);
  let m = r;
  const h = new Array(s.length);
  for (let g = s.length - 1; g >= 0; g -= 1)
    g + 1 < s.length && s[g + 1].start > s[g].start && (m = s[g + 1].start), h[g] = m;
  return s.flatMap((g, S) => {
    const A = h[S], M = Math.min(g.end ?? A, r);
    return !Number.isFinite(M) || M <= g.start ? [] : [{
      start: g.start,
      end: M,
      text: g.label ?? "",
      ..."id" in g && typeof g.id == "string" ? { id: g.id } : {}
    }];
  });
}
function Dy(i, o, r, s) {
  return !Number.isFinite(r) || r < 0 ? [] : b0(i, s).flatMap((m) => {
    if (!(m.start <= r && r < m.end) || !m.text.trim()) return [];
    const h = o.filter((g) => !Number.isFinite(g.start) || !Number.isFinite(g.end) || g.end <= g.start ? !1 : m.id && g.lineId !== void 0 ? g.lineId === m.id : g.start >= m.start && g.end <= m.end).slice().sort((g, S) => g.start - S.start).map((g) => ({
      text: g.label ?? "",
      start: g.start,
      end: g.end,
      active: g.start <= r && r < g.end
    })).filter((g) => g.text.trim());
    return [{ text: m.text, words: h }];
  });
}
const Mc = 180, p0 = 128, S0 = 640;
function Ku(i, o = 144) {
  return Math.max(p0, Math.min(
    S0,
    Number.isFinite(i) ? Math.round(i) : o
  ));
}
function _0(i, o, r) {
  return o ? r ? i : "waveform" : "spectrogram";
}
function Uy(i, o, r) {
  return Number.isFinite(i) ? i * (o === 1 ? 16 : o === 2 ? r : 1) : 0;
}
function By(i, o) {
  return Math.max(0, Math.min(Mc, i - Math.max(-240, Math.min(240, o)) * 0.08));
}
function Hy(i, o) {
  return Ku(i * Math.exp(-Math.max(-240, Math.min(240, o)) * 2e-3));
}
function c0(i, o, r) {
  return Math.max(0, i * o - r);
}
function Na(i) {
  if (!i.id || !Number.isSafeInteger(i.startSample) || !Number.isSafeInteger(i.endSample) || !Number.isFinite(i.sampleRate) || i.sampleRate <= 0 || i.startSample < 0 || i.endSample <= i.startSample)
    throw new RangeError("A loop needs an id, valid sample rate and increasing integer sample bounds");
  return {
    start: i.startSample / i.sampleRate,
    end: i.endSample / i.sampleRate,
    duration: (i.endSample - i.startSample) / i.sampleRate
  };
}
function Ly(i, o = 0) {
  const r = /* @__PURE__ */ new Set();
  return i.filter((s) => {
    try {
      const m = Na(s);
      return r.has(s.id) || o > 0 && m.end > o + 0.02 ? !1 : (r.add(s.id), !0);
    } catch {
      return !1;
    }
  });
}
function bo(i, o, r) {
  const s = r - o;
  return !Number.isFinite(i) || s <= 0 ? o : o + ((i - o) % s + s) % s;
}
class Yy {
  constructor(o = () => new AudioContext()) {
    this.createContext = o;
  }
  createContext;
  context = null;
  node = null;
  generation = 0;
  abort = null;
  cache = null;
  anchor = 0;
  offset = 0;
  start = 0;
  length = 1;
  stoppedTime = 0;
  get playing() {
    return this.node !== null;
  }
  get currentTime() {
    if (!this.node || !this.context) return this.stoppedTime;
    const o = Math.max(0, this.context.currentTime - this.anchor);
    return this.start + (this.offset + o) % this.length;
  }
  pause() {
    return this.stoppedTime = this.currentTime, this.generation += 1, this.abort?.abort(), this.abort = null, this.node && (this.node.stop(), this.node.disconnect(), this.node = null), this.stoppedTime;
  }
  async play(o, r, s, m = "same-origin") {
    const h = Na(o);
    this.pause();
    const g = this.generation;
    this.context ??= this.createContext();
    const S = this.context, A = S.resume();
    A.catch(() => {
    });
    const M = o.audioSrc || r, _ = JSON.stringify([M, o.startSample, o.endSample, o.sampleRate]);
    try {
      let v = this.cache?.url === _ ? this.cache.buffer : null;
      if (!v) {
        const F = new AbortController();
        this.abort = F;
        const rt = await fetch(M, { signal: F.signal, credentials: m });
        if (!rt.ok) throw new Error(`Could not load loop audio (HTTP ${rt.status})`);
        const G = 128 * 1024 * 1024;
        if (Number(rt.headers.get("Content-Length")) > G) throw new Error("Loop audio exceeds 128 MiB");
        const Z = await rt.arrayBuffer();
        if (Z.byteLength > G) throw new Error("Loop audio exceeds 128 MiB");
        if (v = await S.decodeAudioData(Z), g !== this.generation) return !1;
        this.cache = { url: _, buffer: v };
      }
      if (await A, g !== this.generation) return !1;
      const j = o.audioSrc ? 0 : h.start, U = j + h.duration, Q = Math.max(2 / v.sampleRate, 2e-3);
      if (!Number.isFinite(v.duration) || v.duration <= j || U > v.duration + Q || o.audioSrc && Math.abs(v.duration - h.duration) > Q)
        throw new Error("Loop audio duration does not match the reported sample boundaries");
      const L = S.createBufferSource();
      return L.buffer = v, L.loop = !0, L.loopStart = j, L.loopEnd = Math.min(U, v.duration), L.connect(S.destination), this.start = h.start, this.length = L.loopEnd - j, this.offset = bo(s, h.start, h.start + this.length) - h.start, this.anchor = S.currentTime, L.start(this.anchor, j + this.offset), this.node = L, !0;
    } catch (v) {
      if (g !== this.generation) return !1;
      throw v;
    } finally {
      A.catch(() => {
      });
    }
  }
  dispose() {
    this.pause(), this.cache = null;
    const o = this.context;
    this.context = null, o && o.close().catch(() => {
    });
  }
}
function xa(i, o, r) {
  return Math.min(r, Math.max(o, i));
}
function Ma(i) {
  const o = Math.max(0, Number(i) || 0), r = Math.floor(o / 60), s = Math.floor(o % 60), m = Math.floor((o - Math.floor(o)) * 1e3);
  return `${String(r).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(m).padStart(3, "0")}`;
}
function E0(i) {
  const o = [0.1, 0.25, 0.5, 1, 2, 5, 10, 15, 30, 60, 120, 300, 600];
  return o.find((r) => r * i >= 70) ?? o[o.length - 1];
}
function qy(i, o, r, s, m) {
  if (m <= 0 || s <= 0) return { start: 0, end: 0 };
  const h = Math.max(0, i - r), g = Math.max(0, i + o - r), S = xa(h / s, 0, m), A = xa(g / s, S, m);
  return { start: S, end: A };
}
function s0(i, o) {
  if (typeof i != "number" || !Number.isFinite(i)) throw new RangeError(`${o} must be finite`);
  return i;
}
function Gy(i, o) {
  const r = o * i.source_audio.sample_rate, s = i.beats;
  let m = 0, h = s.length;
  for (; m < h; ) {
    const g = m + h >>> 1;
    s[g].frame <= r ? m = g + 1 : h = g;
  }
  return Math.max(0, Math.min(s.length - 2, m - 1));
}
function T0(i, o, r = 0.15) {
  if (s0(o, "source seconds"), s0(r, "tolerance") < 0 || r > 60) throw new RangeError("Invalid snap tolerance");
  let s, m;
  if (i.mode === "fixed")
    s = Math.round((o - i.firstBeatSeconds) * i.bpm / 60), m = i.firstBeatSeconds + s * 60 / i.bpm;
  else {
    const g = i.beats, S = i.source_audio.sample_rate, A = Gy(i, o), M = [g[A], g[A + 1]].reduce((_, v) => Math.abs(_.frame / S - o) <= Math.abs(v.frame / S - o) ? _ : v);
    s = M.beat - i.origin_beat, m = M.frame / S;
  }
  const h = o - m;
  return {
    beat: s,
    time: m,
    errorSeconds: h,
    errorMilliseconds: h * 1e3,
    withinTolerance: Math.abs(h) <= r,
    mode: i.mode
  };
}
function Xy(i, o, r, s = 2e3) {
  if (!(Number.isFinite(o) && Number.isFinite(r) && r > o)) return [];
  const m = Math.max(1, Math.min(2e3, Math.floor(s)));
  if (i.mode === "variable") {
    const _ = i.beats.filter((j) => j.frame / i.source_audio.sample_rate >= o && j.frame / i.source_audio.sample_rate <= r), v = Math.max(1, Math.ceil(_.length / m));
    return _.filter((j, U) => U % v === 0).map((j) => ({
      time: j.frame / i.source_audio.sample_rate,
      label: `Observed beat ${j.beat}`,
      emphasis: j.beat === i.origin_beat
    }));
  }
  const h = Math.max(Math.ceil((o - i.firstBeatSeconds) * i.bpm / 60), Math.ceil(-i.firstBeatSeconds * i.bpm / 60)), g = Math.floor((r - i.firstBeatSeconds) * i.bpm / 60), S = Math.max(0, g - h + 1), A = Math.max(1, Math.ceil(S / m)), M = [];
  for (let _ = h; _ <= g && M.length < m; _ += A) M.push({
    time: i.firstBeatSeconds + _ * 60 / i.bpm,
    label: `Fixed-BPM grid beat ${_} (not detected)`,
    emphasis: _ === 0
  });
  return M;
}
function r0(i, o, r, s) {
  if (!Number.isFinite(r) || !Number.isFinite(s.duration) || s.duration <= 0) throw new RangeError("Invalid timing edit timebase");
  const m = Math.max(0, s.bounds?.start ?? 0, s.previousEnd ?? 0), h = Math.min(s.duration, s.bounds?.end ?? s.duration, s.nextStart ?? s.duration);
  if (h < m) throw new RangeError("No space between neighbouring timing items");
  const g = s.minimumDuration ?? 0;
  if (g < 0) throw new RangeError("minimumDuration must be nonnegative");
  let S = Math.min(h, Math.max(m, r));
  if (s.snap && s.clock) {
    const _ = T0(s.clock, S, s.toleranceSeconds ?? 0.15);
    _.withinTolerance && (S = Math.min(h, Math.max(m, _.time)));
  }
  const A = i.end !== void 0 && Number.isFinite(i.end), M = A ? Number(i.end) - i.start : 0;
  if (o === "move") {
    const _ = Math.max(m, Math.min(Math.max(m, h - M), S));
    return A ? { ...i, start: _, end: _ + M } : { ...i, start: _ };
  }
  if (o === "start") {
    const _ = A ? i.end - g : h;
    if (_ < m) throw new RangeError("No valid start fits within the parent bounds");
    return { ...i, start: Math.min(S, _) };
  }
  if (!A) throw new RangeError("This event has no editable end");
  if (i.start + g > h) throw new RangeError("No valid end fits inside the parent bounds");
  return { ...i, end: Math.max(i.start + g, S) };
}
function o0(i, o, r) {
  const s = i.parentId ? r.parents?.find((S) => S.id === i.parentId) : null, m = o.filter((S) => S.id !== i.id && (S.parentId ?? "") === (i.parentId ?? "")).sort((S, A) => S.start - A.start), h = m.filter((S) => S.start <= i.start).slice(-1)[0], g = m.find((S) => S.start > i.start);
  return {
    duration: r.duration,
    bounds: s ? { start: s.start, end: s.end } : void 0,
    previousEnd: h ? h.end ?? h.start : void 0,
    nextStart: g?.start,
    clock: r.clock,
    snap: r.snap,
    toleranceSeconds: r.toleranceSeconds,
    minimumDuration: 1e-3
  };
}
function Vy(i) {
  const { items: o, kind: r, duration: s, clock: m, selectedId: h, onSelect: g, onEdit: S } = i, A = i.editable === !0 && typeof S == "function", [M, _] = D.useState(null), v = D.useRef(null), j = D.useRef(null), U = (G) => `${Math.max(0, Math.min(100, G * 100 / Math.max(s, 1e-9)))}%`;
  function Q(G, Z, Ot) {
    if (!A || G.button !== 0) return;
    const ct = G.currentTarget.closest(".rts-track");
    if (!ct) return;
    const Yt = ct.getBoundingClientRect().width;
    !Number.isFinite(Yt) || Yt <= 0 || (v.current = { id: Z.id, edge: Ot, x: G.clientX, origin: Z, width: Yt }, j.current = Z, G.currentTarget.setPointerCapture(G.pointerId), G.stopPropagation(), G.preventDefault(), g?.(Z.id));
  }
  function L(G) {
    const Z = v.current;
    if (!Z || !A) return;
    const Ot = (Z.edge === "end" ? Z.origin.end ?? Z.origin.start : Z.origin.start) + (G.clientX - Z.x) * s / Z.width;
    try {
      j.current = r0(Z.origin, Z.edge, Ot, o0(Z.origin, o, i)), _(j.current);
    } catch {
    }
    G.stopPropagation();
  }
  function F(G, Z = !1) {
    const Ot = v.current;
    Ot && (v.current = null, !Z && j.current && S && (j.current.start !== Ot.origin.start || j.current.end !== Ot.origin.end) && S(j.current), j.current = null, _(null), G.stopPropagation());
  }
  function rt(G, Z, Ot) {
    if (!A || G.key !== "ArrowLeft" && G.key !== "ArrowRight") return;
    G.preventDefault(), G.stopPropagation();
    const ct = (G.key === "ArrowRight" ? 1 : -1) * (G.shiftKey ? 1e-3 : 0.01), Yt = Ot === "end" ? Z.end ?? Z.start : Z.start;
    try {
      S?.(r0(Z, Ot, Yt + ct, o0(Z, o, i)));
    } catch {
    }
  }
  return /* @__PURE__ */ d.jsx("div", { className: `rts-editable-timing rts-timing-${r}`, role: "group", "aria-label": `${r} timings`, children: o.filter((G) => Number.isFinite(G.start) && G.start >= 0 && G.start <= s).map((G) => {
    const Z = M?.id === G.id ? M : G, Ot = Z.end !== void 0 ? Math.max(0.1, (Z.end - Z.start) * 100 / s) : 0.12, ct = m ? T0(m, Z.start, i.toleranceSeconds ?? 0.15) : null, Yt = `${G.label} at ${Ma(Z.start)}${ct ? `, ${ct.withinTolerance ? "near" : "off"} ${ct.mode} beat ${ct.beat}, signed gap ${ct.errorMilliseconds.toFixed(1)} ms` : ""}`;
    return /* @__PURE__ */ d.jsxs(
      "div",
      {
        className: `rts-timing-region ${h === G.id ? "is-selected" : ""} ${G.className ?? ""}`,
        style: { left: U(Z.start), width: `${Ot}%` },
        children: [
          /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              className: `rts-timing-handle rts-timing-main ${ct?.withinTolerance ? "is-matched" : ""}`,
              "aria-label": `Move ${Yt}`,
              title: Yt,
              "aria-pressed": h === G.id,
              onClick: (J) => {
                J.stopPropagation(), g?.(G.id);
              },
              onPointerDown: (J) => Q(J, G, "move"),
              onPointerMove: L,
              onPointerUp: F,
              onPointerCancel: (J) => F(J, !0),
              onKeyDown: (J) => rt(J, G, "move"),
              children: G.label
            }
          ),
          A && Z.end !== void 0 && /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              className: "rts-timing-end",
              "aria-label": `Resize end of ${G.label}`,
              title: "Resize end · arrows: 10 ms, Shift: 1 ms",
              onPointerDown: (J) => Q(J, G, "end"),
              onPointerMove: L,
              onPointerUp: F,
              onPointerCancel: (J) => F(J, !0),
              onKeyDown: (J) => rt(J, G, "end")
            }
          ),
          A && Z.end !== void 0 && /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              className: "rts-timing-start",
              "aria-label": `Resize start of ${G.label}`,
              title: "Resize start · arrows: 10 ms, Shift: 1 ms",
              onPointerDown: (J) => Q(J, G, "start"),
              onPointerMove: L,
              onPointerUp: F,
              onPointerCancel: (J) => F(J, !0),
              onKeyDown: (J) => rt(J, G, "start")
            }
          )
        ]
      },
      G.id
    );
  }) });
}
function po(i, o) {
  return `${xa(i / Math.max(o, 1e-9), 0, 1) * 100}%`;
}
function N0(i, o, r, s = 0.08) {
  const m = Number.isFinite(o) && Number(o) > i ? Number(o) : i + 0.5;
  return `${Math.max(s, (m - i) / Math.max(r, 1e-9) * 100)}%`;
}
function Qy({ min: i, max: o, colour: r = "#79c0ff" }) {
  const s = D.useRef(null);
  return D.useEffect(() => {
    const m = s.current;
    if (!m) return;
    const h = Math.max(1, Math.min(i.length, o.length));
    m.width = h, m.height = 180;
    const g = m.getContext("2d");
    if (!g) return;
    g.clearRect(0, 0, h, m.height), g.strokeStyle = r, g.lineWidth = 1, g.beginPath();
    const S = m.height / 2, A = m.height * 0.46;
    for (let M = 0; M < h; M += 1) {
      const _ = M + 0.5;
      g.moveTo(_, S - (Number(o[M]) || 0) * A), g.lineTo(_, S - (Number(i[M]) || 0) * A);
    }
    g.stroke();
  }, [r, o, i]), /* @__PURE__ */ d.jsx("canvas", { ref: s, className: "rts-waveform", "aria-hidden": "true" });
}
function Zy({ rows: i }) {
  const o = D.useRef(null);
  return D.useEffect(() => {
    const r = o.current, s = i.filter((S) => S.length > 0);
    if (!r || !s.length) return;
    const m = Math.max(...s.map((S) => S.length));
    r.width = Math.min(4096, s.length), r.height = Math.min(256, m);
    const h = r.getContext("2d");
    if (!h) return;
    const g = h.createImageData(r.width, r.height);
    for (let S = 0; S < r.width; S += 1) {
      const A = Math.min(s.length - 1, Math.floor(S * s.length / r.width)), M = s[A], _ = Math.max(1e-9, ...M.map((v) => Number(v) || 0));
      for (let v = 0; v < r.height; v += 1) {
        const j = Math.min(M.length - 1, Math.floor((r.height - 1 - v) * M.length / r.height)), U = xa((Number(M[j]) || 0) / _, 0, 1), Q = (v * r.width + S) * 4;
        g.data[Q] = Math.round(40 + 180 * U), g.data[Q + 1] = Math.round(35 + 110 * U), g.data[Q + 2] = Math.round(80 + 170 * U), g.data[Q + 3] = 255;
      }
    }
    h.putImageData(g, 0, 0);
  }, [i]), /* @__PURE__ */ d.jsx("canvas", { ref: o, className: "rts-matrix", "aria-hidden": "true" });
}
function Ky({ items: i, duration: o }) {
  const r = i.filter((h) => Number.isFinite(h.value) && h.value > 0);
  if (!r.length) return null;
  const s = Math.log2(Math.max(20, Math.min(...r.map((h) => h.value)))), m = Math.log2(Math.max(100, ...r.map((h) => h.value)));
  return r.map((h, g) => {
    const S = (Math.log2(h.value) - s) / Math.max(0.01, m - s);
    return /* @__PURE__ */ d.jsx(
      "span",
      {
        className: `rts-note ${h.className ?? ""}`,
        style: { left: po(h.start, o), width: N0(h.start, h.end ?? h.start + 0.12, o, 0.04), top: `${8 + (1 - S) * 72}px` },
        title: h.title ?? `${h.label ?? `${h.value.toFixed(1)} Hz`} · ${Ma(h.start)}`
      },
      `${h.start}-${g}`
    );
  });
}
function So({ content: i, duration: o }) {
  switch (i.type) {
    case "waveform":
      return /* @__PURE__ */ d.jsx(Qy, { ...i });
    case "image":
      return /* @__PURE__ */ d.jsx("img", { className: `rts-image ${i.className ?? ""}`, src: i.src, alt: i.alt });
    case "markers":
      return /* @__PURE__ */ d.jsx(d.Fragment, { children: i.items.map((r, s) => /* @__PURE__ */ d.jsx(
        "span",
        {
          className: `rts-marker ${r.emphasis ? "rts-marker-emphasis" : ""} ${r.className ?? ""}`,
          style: { left: po(r.time, o) },
          title: r.label
        },
        `${r.time}-${s}`
      )) });
    case "blocks":
      return /* @__PURE__ */ d.jsx(d.Fragment, { children: i.items.map((r, s) => /* @__PURE__ */ d.jsx(
        "span",
        {
          className: `rts-block ${r.className ?? ""}`,
          style: { left: po(r.start, o), width: N0(r.start, r.end, o) },
          title: r.title ?? `${r.label ?? ""} · ${Ma(r.start)}${r.end ? ` — ${Ma(r.end)}` : ""}`,
          children: r.label
        },
        `${r.start}-${s}`
      )) });
    case "notes":
      return /* @__PURE__ */ d.jsx(Ky, { items: i.items, duration: o });
    case "curve": {
      const r = i.points.filter((S) => Number.isFinite(S.time) && Number.isFinite(S.value));
      if (!r.length) return null;
      const s = r.map((S) => S.value), m = Math.min(...s), h = Math.max(...s), g = r.map((S) => {
        const A = S.time / Math.max(o, 1e-9) * 2e3, M = 180 - (S.value - m) / Math.max(1e-9, h - m) * 168 - 6;
        return `${A.toFixed(2)},${M.toFixed(2)}`;
      }).join(" ");
      return /* @__PURE__ */ d.jsx("svg", { className: "rts-curve", viewBox: "0 0 2000 180", preserveAspectRatio: "none", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx("polyline", { fill: "none", stroke: i.colour ?? "#7ee787", strokeWidth: "2", vectorEffect: "non-scaling-stroke", points: g }) });
    }
    case "matrix":
      return /* @__PURE__ */ d.jsx(Zy, { ...i });
    case "summary":
      return /* @__PURE__ */ d.jsx("div", { className: "rts-summary", children: i.items.map((r, s) => /* @__PURE__ */ d.jsxs("span", { className: "rts-summary-item", children: [
        /* @__PURE__ */ d.jsxs("strong", { children: [
          r.label,
          ": "
        ] }),
        r.value
      ] }, `${r.label}-${s}`)) });
    case "artifact":
      return /* @__PURE__ */ d.jsxs("div", { className: "rts-artifact", children: [
        /* @__PURE__ */ d.jsx("span", { children: i.note }),
        i.href && /* @__PURE__ */ d.jsx("a", { href: i.href, target: "_blank", rel: "noopener noreferrer", children: i.linkLabel ?? "open" })
      ] });
    case "text":
      return /* @__PURE__ */ d.jsx("div", { className: "rts-text", children: i.text });
    case "timing":
      return /* @__PURE__ */ d.jsx(Vy, { ...i, duration: o });
    case "custom":
      return /* @__PURE__ */ d.jsx(d.Fragment, { children: i.node });
  }
}
function Jy({ content: i, duration: o, view: r }) {
  const s = _0(r, !!i.waveform, !!i.spectrogram);
  return /* @__PURE__ */ d.jsxs("div", { className: `rts-audio-layers rts-audio-${s}`, "data-audio-view": s, children: [
    i.spectrogram && s !== "waveform" && /* @__PURE__ */ d.jsx("div", { className: "rts-audio-spectrum", children: /* @__PURE__ */ d.jsx(So, { content: { type: "image", ...i.spectrogram }, duration: o }) }),
    i.waveform && s !== "spectrogram" && /* @__PURE__ */ d.jsx("div", { className: "rts-audio-envelope", children: /* @__PURE__ */ d.jsx(So, { content: { type: "waveform", ...i.waveform, colour: s === "both" ? "#e6fff7" : i.waveform.colour }, duration: o }) }),
    !i.waveform && !i.spectrogram && /* @__PURE__ */ d.jsx("span", { className: "rts-meta", children: "Waiting for audio analysis" })
  ] });
}
function $y({ config: i, lanes: o, time: r, duration: s, playing: m }) {
  const h = o.filter((L) => L.content.type === "timing" && L.content.kind === "line"), [g, S] = D.useState(null), A = h.find((L) => L.id === (i.laneId ?? g)) ?? (i.laneId === void 0 && g === null ? h[0] : void 0), M = i.items ?? (A?.content.type === "timing" ? A.content.items : []), _ = D.useMemo(() => b0(M, s), [M, s]), v = D.useMemo(
    () => Dy(M, i.words ?? [], r, s),
    [M, i.words, r, s]
  ), [j, U] = D.useState(), Q = i.artworkSrc && j !== i.artworkSrc;
  return /* @__PURE__ */ d.jsxs("aside", { className: "rts-audition", "aria-label": "Lyric timing audition", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "rts-audition-heading", children: [
      /* @__PURE__ */ d.jsx("strong", { children: "Lyric timing audition" }),
      i.audioLabel && /* @__PURE__ */ d.jsx("span", { className: "rts-audition-source", children: i.audioLabel }),
      i.items === void 0 && i.laneId === void 0 && h.length > 1 && /* @__PURE__ */ d.jsxs("label", { children: [
        "Lyrics ",
        /* @__PURE__ */ d.jsxs(
          "select",
          {
            "aria-label": "Audition lyric lane",
            value: A?.id ?? "",
            onChange: (L) => S(L.target.value),
            children: [
              !A && /* @__PURE__ */ d.jsx("option", { value: "", children: "Choose lyric lane" }),
              h.map((L) => /* @__PURE__ */ d.jsx("option", { value: L.id, children: typeof L.title == "string" ? L.title : L.id }, L.id))
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "rts-audition-cover", children: [
      Q ? /* @__PURE__ */ d.jsx(
        "img",
        {
          src: i.artworkSrc,
          alt: i.artworkAlt ?? "Cover artwork",
          onError: () => U(i.artworkSrc)
        }
      ) : /* @__PURE__ */ d.jsx("span", { className: "rts-audition-no-art", children: "Cover artwork unavailable" }),
      /* @__PURE__ */ d.jsx("div", { className: "rts-audition-subtitles", "aria-label": "Timed lyrics", "aria-live": "off", children: v.map((L, F) => /* @__PURE__ */ d.jsx("span", { className: "rts-audition-line", children: L.words.length ? L.words.map((rt, G) => /* @__PURE__ */ d.jsx(
        "span",
        {
          className: `rts-audition-word${rt.active ? " is-active" : ""}`,
          "aria-current": rt.active ? "true" : void 0,
          children: rt.text
        },
        `${rt.start}:${rt.end}:${G}`
      )) : L.text }, F)) })
    ] }),
    /* @__PURE__ */ d.jsx("output", { className: "rts-audition-status", "aria-live": "off", children: _.some((L) => L.text.trim()) ? v.length ? m ? "Playing · timed lyrics" : "Paused · current lyrics" : "No lyric at this position" : "No timed lyrics available" })
  ] });
}
function ky(i, o, r, s, m = "same-origin") {
  const [h, g] = D.useState(0), [S, A] = D.useState(!1), [M, _] = D.useState(!1), [v, j] = D.useState(""), U = D.useRef(!1), Q = D.useRef("media"), L = D.useRef(null), F = D.useRef(0), rt = D.useRef({ audioSrc: o, activeLoop: r, onError: s, credentials: m });
  rt.current = { audioSrc: o, activeLoop: r, onError: s, credentials: m };
  const G = D.useCallback(() => Q.current === "loop" ? L.current?.currentTime ?? 0 : i.current?.currentTime ?? 0, [i]), Z = D.useCallback(() => {
    const at = G();
    return F.current += 1, U.current = !1, L.current?.pause(), i.current?.pause(), _(!1), A(!1), g(at), at;
  }, [i, G]), Ot = D.useCallback((at) => {
    Z(), j(at instanceof Error ? at.message : String(at)), rt.current.onError?.(at);
  }, [Z]), ct = D.useCallback(async (at) => {
    Z();
    const ot = F.current;
    U.current = !0, _(!0), j("");
    const { activeLoop: st, audioSrc: St, credentials: qt } = rt.current;
    try {
      if (st) {
        if (Q.current = "loop", L.current ??= new Yy(), !await L.current.play(st, St, at, qt)) return;
      } else {
        Q.current = "media";
        const Y = i.current;
        if (!Y) return;
        Y.currentTime = Math.max(0, at), await Y.play();
      }
      if (ot !== F.current) return;
      g(G()), _(!1), A(!0);
    } catch (Y) {
      ot === F.current && Ot(Y);
    }
  }, [i, Ot, Z, G]), Yt = D.useCallback((at) => {
    const ot = rt.current.activeLoop;
    if (ot) {
      const st = Na(ot);
      at = bo(at, st.start, st.end);
    }
    U.current ? ct(at) : (Z(), Q.current = "media", i.current && (i.current.currentTime = at), g(at));
  }, [i, Z, ct]), J = D.useCallback((at) => {
    const ot = rt.current.activeLoop;
    if (ot) {
      const st = Na(ot);
      at = bo(at, st.start, st.end);
    }
    ct(at);
  }, [ct]), mt = D.useCallback(() => {
    if (U.current) {
      Z();
      return;
    }
    let at = G();
    const ot = rt.current.activeLoop;
    if (ot) {
      const st = Na(ot);
      (at < st.start || at >= st.end) && (at = st.start);
    }
    ct(at);
  }, [Z, ct, G]);
  D.useEffect(() => (Z(), Q.current = "media", g(0), j(""), L.current?.dispose(), L.current = null, () => {
    F.current += 1, U.current = !1, L.current?.dispose(), L.current = null, i.current?.pause();
  }), [o, i, Z]);
  const Ft = r ? JSON.stringify([r.id, r.startSample, r.endSample, r.sampleRate, r.audioSrc]) : "";
  D.useEffect(() => {
    const at = U.current;
    let ot = Z();
    const st = rt.current.activeLoop;
    st && (ot = Na(st).start), Q.current = "media", i.current && (i.current.currentTime = ot), g(ot), at && ct(ot);
  }, [Ft, i, Z, ct]), D.useEffect(() => {
    if (!S) return;
    let at = 0;
    const ot = () => {
      g(G()), at = requestAnimationFrame(ot);
    };
    return at = requestAnimationFrame(ot), () => cancelAnimationFrame(at);
  }, [S, G]);
  const Vt = D.useCallback(() => {
    Q.current === "media" && Z();
  }, [Z]);
  return { time: h, playing: S, loading: M, error: v, toggle: mt, seek: Yt, seekAndPlay: J, ended: Vt, fail: Ot };
}
function f0(i) {
  return i instanceof Element && !!i.closest(
    "input, textarea, select, button, a, [contenteditable=true], [role=textbox]"
  );
}
function Fy(i, o) {
  if (i <= 0 || o <= 0) return [];
  const r = E0(o) / 5, s = [];
  for (let m = 0; m * r <= i + 1e-6; m += 1)
    s.push({
      time: m * r,
      major: m % 5 === 0
    });
  return s;
}
function Wy(i, o) {
  const r = Math.round(i * 1e3), s = Math.floor(r / 1e3), m = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  return E0(o) < 1 ? `${m}.${String(r % 1e3).padStart(3, "0")}` : m;
}
function Iy({
  audioSrc: i,
  lyricAudition: o,
  loops: r = [],
  onLoopSelect: s,
  onLoopEnabledChange: m,
  lanes: h,
  title: g = "Audio timeline",
  subtitle: S,
  duration: A = 0,
  grid: M = [],
  beatClock: _ = null,
  showBeatGrid: v = !1,
  headerEnd: j,
  footer: U,
  className: Q = "",
  labelWidth: L = 230,
  initialZoom: F = 20,
  laneControls: rt = !1,
  wheelNavigation: G = !1,
  followPlayheadByDefault: Z = !0,
  preload: Ot = "metadata",
  crossOrigin: ct,
  onDurationChange: Yt,
  onTimeChange: J,
  onWindowChange: mt,
  onPlaybackError: Ft
}) {
  const Vt = D.useRef(null), [at, ot] = D.useState(o?.enabledByDefault ?? !0), st = D.useRef(null), [St, qt] = D.useState(Math.max(0, A)), [Y, et] = D.useState(null), [I, gt] = D.useState(!1), dt = D.useMemo(() => Ly(r, St), [r, St]), Bt = dt.find((w) => w.id === Y) ?? null, Ct = ky(
    Vt,
    i,
    I ? Bt : null,
    Ft,
    ct === "use-credentials" ? "include" : "same-origin"
  ), W = Ct.time, b = Ct.playing, R = Bt ? Na(Bt) : null, V = (w) => {
    et(w), s?.(dt.find((it) => it.id === w) ?? null);
  }, P = (w) => {
    gt(w), m?.(w);
  };
  D.useEffect(() => {
    Y && !dt.some((w) => w.id === Y) && (et(null), gt(!1), s?.(null), m?.(!1));
  }, [Y, dt, s, m]), D.useEffect(() => {
    et(null), gt(!1), qt(Math.max(0, A));
  }, [i]);
  const [vt, yt] = D.useState(Z), [_t, $] = D.useState(F), [lt, Qt] = D.useState({}), [It, re] = D.useState({}), ae = D.useRef(F), Rt = D.useRef(null), zt = D.useRef(() => {
  });
  D.useEffect(() => {
    Qt({}), re({});
  }, [i]);
  const [q, ut] = D.useState(0), [Nt, ie] = D.useState({ start: 0, end: 0 });
  D.useEffect(() => {
    A > 0 && qt(A);
  }, [A]), D.useEffect(() => {
    const w = (it) => {
      it.code !== "Space" || it.repeat || it.ctrlKey || it.metaKey || it.altKey || f0(it.target) || (it.preventDefault(), Ct.toggle());
    };
    return document.addEventListener("keydown", w), () => document.removeEventListener("keydown", w);
  }, [Ct.toggle]), D.useEffect(() => {
    const w = st.current;
    if (!w) return;
    const it = () => ut(w.clientWidth);
    it();
    const At = new ResizeObserver(it);
    return At.observe(w), () => At.disconnect();
  }, []);
  const Ht = St > 0 ? Math.max(0.4, Math.max(320, q - L - 16) / St) : 0.4, xt = Math.max(Ht, Ht * Math.pow(2, _t / 18));
  D.useLayoutEffect(() => {
    if (ae.current = _t, Rt.current && st.current) {
      const { time: w, pointer: it } = Rt.current;
      st.current.scrollLeft = c0(w, xt, it), Rt.current = null;
    }
  }, [_t, xt]), D.useEffect(() => {
    const w = st.current;
    if (!w || !G) return;
    const it = (At) => zt.current(At);
    return w.addEventListener("wheel", it, { passive: !1 }), () => w.removeEventListener("wheel", it);
  }, [G]);
  const jl = Math.max(1, St * xt), tl = D.useMemo(() => Fy(St, xt), [St, xt]), wl = D.useMemo(() => _ && v ? Xy(_, 0, St, 2e3).map((w) => ({
    time: w.time,
    emphasis: w.emphasis,
    label: w.label,
    className: `rts-beat-grid-${_.mode}`
  })) : [], [_, v, St]), Oa = [...M, ...wl], De = D.useCallback(() => {
    const w = st.current;
    if (!w) return;
    const it = qy(
      w.scrollLeft + L,
      Math.max(0, w.clientWidth - L),
      L,
      xt,
      St
    );
    ie(it), mt?.(it);
  }, [St, L, mt, xt]);
  D.useEffect(() => {
    De();
  }, [De, q]), D.useEffect(() => {
    J?.(W);
    const w = st.current;
    if (!w || !vt || !b) return;
    const it = L + W * xt, At = w.scrollLeft + w.clientWidth, Ae = Math.min(180, w.clientWidth * 0.2);
    it > At - Ae ? w.scrollLeft = Math.max(0, it - w.clientWidth + Ae) : it < w.scrollLeft + L && (w.scrollLeft = Math.max(0, it - L - Ae));
  }, [W, vt, b, L, J, xt]);
  const Ca = (w) => {
    if (St <= 0 || w.target.closest(".rts-label, a, button, input, select, textarea")) return;
    const it = st.current, At = Vt.current;
    if (!it || !At) return;
    const Ae = it.getBoundingClientRect(), ne = w.clientX - Ae.left + it.scrollLeft - L;
    if (ne < 0) return;
    const Zt = xa(ne / xt, 0, St);
    w.target.closest(".rts-ruler-track") ? Ct.seekAndPlay(Zt) : Ct.seek(Zt);
  }, ol = (w, it) => {
    const At = st.current;
    if (w = xa(w, 0, Mc), w !== ae.current) {
      if (At) {
        const Ae = Math.max(1, At.clientWidth - L), ne = it === void 0 ? Ae / 2 : xa(it - At.getBoundingClientRect().left - L, 0, Ae), Zt = Rt.current, je = Ht * Math.pow(2, ae.current / 18), ve = Zt ? c0(Zt.time, je, Zt.pointer) : At.scrollLeft;
        Rt.current = { time: (ve + ne) / je, pointer: ne };
      }
      ae.current = w, $(w);
    }
  };
  zt.current = (w) => {
    const it = st.current, At = w.target instanceof Element ? w.target : null;
    if (!it || !At || At.closest("input, select, textarea, button, [contenteditable=true]")) return;
    const Ae = Math.abs(w.deltaX) > Math.abs(w.deltaY) ? w.deltaX : w.deltaY, ne = Uy(Ae, w.deltaMode, it.clientWidth - L);
    if (ne)
      if (w.ctrlKey || w.metaKey) {
        if (St <= 0) return;
        w.preventDefault(), w.stopPropagation(), yt(!1), ol(By(ae.current, ne), w.clientX);
      } else if (w.altKey) {
        const Zt = At.closest("[data-lane-id]")?.dataset.laneId, je = h.find((ve) => ve.id === Zt);
        if (!rt || !je) return;
        w.preventDefault(), w.stopPropagation(), Qt((ve) => ({
          ...ve,
          [je.id]: Hy(ve[je.id] ?? Ku(je.height), ne)
        }));
      } else
        w.preventDefault(), w.stopPropagation(), w.shiftKey ? it.scrollTop += ne : (yt(!1), it.scrollLeft += ne);
  };
  const Fn = () => {
    if (!R || !st.current) return;
    const w = Math.max(320, q - L - 16) / (R.duration * 1.1), it = xa(18 * Math.log2(w / Ht), 0, Mc);
    Rt.current = null, ae.current = it, $(it);
    const At = Ht * Math.pow(2, it / 18);
    requestAnimationFrame(() => {
      st.current && (st.current.scrollLeft = Math.max(0, (R.start - R.duration * 0.05) * At));
    });
  }, $l = () => {
    const w = Number(Vt.current?.duration) || 0;
    Number.isFinite(w) && w > 0 && (qt(w), Yt?.(w));
  };
  return /* @__PURE__ */ d.jsxs(
    "section",
    {
      className: `rts-sequence ${rt ? "rts-display-controls" : ""} ${Q}`,
      style: { "--rts-label-width": `${L}px`, "--rts-track-width": `${jl}px` },
      children: [
        /* @__PURE__ */ d.jsxs("header", { className: "rts-toolbar", children: [
          /* @__PURE__ */ d.jsxs("div", { className: "rts-ident", children: [
            /* @__PURE__ */ d.jsx("strong", { children: g }),
            S && /* @__PURE__ */ d.jsx("span", { children: S })
          ] }),
          /* @__PURE__ */ d.jsxs("div", { className: "rts-transport", "aria-label": "Timeline playback controls", children: [
            /* @__PURE__ */ d.jsx("button", { type: "button", className: "rts-button rts-play", onClick: Ct.toggle, "aria-label": b || Ct.loading ? "Pause" : "Play", children: Ct.loading ? "…" : b ? "❚❚" : "▶" }),
            /* @__PURE__ */ d.jsxs("output", { className: "rts-time", "aria-live": "off", children: [
              Ma(W),
              " / ",
              Ma(St)
            ] }),
            /* @__PURE__ */ d.jsx("button", { type: "button", className: "rts-button", onClick: () => ol(0), children: "Fit" }),
            /* @__PURE__ */ d.jsxs("label", { className: "rts-control", children: [
              /* @__PURE__ */ d.jsx("span", { children: "Zoom" }),
              /* @__PURE__ */ d.jsx("input", { "aria-label": "Timeline zoom", type: "range", min: "0", max: Mc, value: _t, onChange: (w) => ol(Number(w.target.value)) })
            ] }),
            /* @__PURE__ */ d.jsxs("label", { className: "rts-control", children: [
              /* @__PURE__ */ d.jsx("input", { type: "checkbox", checked: vt, onChange: (w) => yt(w.target.checked) }),
              /* @__PURE__ */ d.jsx("span", { children: "Follow" })
            ] }),
            o && /* @__PURE__ */ d.jsxs("label", { className: "rts-control rts-audition-toggle", children: [
              /* @__PURE__ */ d.jsx(
                "input",
                {
                  type: "checkbox",
                  "aria-label": "Audition lyrics",
                  checked: at,
                  onChange: (w) => ot(w.target.checked)
                }
              ),
              /* @__PURE__ */ d.jsx("span", { children: "Audition lyrics" })
            ] })
          ] }),
          /* @__PURE__ */ d.jsx("div", { className: "rts-header-end", children: j }),
          dt.length > 0 && /* @__PURE__ */ d.jsxs("div", { className: "rts-loop-controls", "aria-label": "Loop controls", children: [
            /* @__PURE__ */ d.jsxs("label", { children: [
              "Loop ",
              /* @__PURE__ */ d.jsxs("select", { "aria-label": "Select loop", value: Y ?? "", onChange: (w) => V(w.target.value), children: [
                /* @__PURE__ */ d.jsx("option", { value: "", children: "Choose a loop…" }),
                dt.map((w) => /* @__PURE__ */ d.jsx("option", { value: w.id, children: w.label || w.id }, w.id))
              ] })
            ] }),
            /* @__PURE__ */ d.jsxs("label", { children: [
              /* @__PURE__ */ d.jsx("input", { type: "checkbox", "aria-label": "Enable loop", disabled: !Bt, checked: I && !!Bt, onChange: (w) => P(w.target.checked) }),
              "Enable loop"
            ] }),
            /* @__PURE__ */ d.jsx("button", { type: "button", className: "rts-button", disabled: !Bt, onClick: Fn, children: "Zoom to loop" }),
            Bt && /* @__PURE__ */ d.jsxs("output", { children: [
              Bt.startSample.toLocaleString(),
              " → ",
              Bt.endSample.toLocaleString(),
              " samples (end exclusive) · ",
              Bt.sampleRate.toLocaleString(),
              " Hz"
            ] }),
            Bt?.downloadUrl && /* @__PURE__ */ d.jsx("a", { href: Bt.downloadUrl, download: !0, children: "Download loop WAV" }),
            /* @__PURE__ */ d.jsx("span", { className: "rts-loop-status", role: "status", children: Ct.loading ? "Loading loop…" : I && Bt ? "Loop enabled · Play repeats selection" : "Full-song playback" })
          ] }),
          Ct.error && /* @__PURE__ */ d.jsx("div", { role: "alert", className: "rts-loop-error", children: Ct.error })
        ] }),
        /* @__PURE__ */ d.jsx(
          "audio",
          {
            ref: Vt,
            src: i,
            preload: Ot,
            crossOrigin: ct,
            onLoadedMetadata: $l,
            onEnded: Ct.ended,
            onError: () => Ct.fail(new Error(Vt.current?.error?.message || "Audio playback failed"))
          }
        ),
        /* @__PURE__ */ d.jsxs("div", { className: `rts-workspace ${o && at ? "rts-with-audition" : ""}`, children: [
          /* @__PURE__ */ d.jsx(
            "div",
            {
              ref: st,
              className: "rts-scroller",
              tabIndex: 0,
              "aria-label": "Timeline editor",
              onPointerDown: (w) => {
                f0(w.target) || w.currentTarget.focus({ preventScroll: !0 });
              },
              onScroll: De,
              onClick: Ca,
              children: /* @__PURE__ */ d.jsxs("div", { className: "rts-inner", children: [
                /* @__PURE__ */ d.jsxs("div", { className: "rts-ruler-row", children: [
                  /* @__PURE__ */ d.jsx("div", { className: "rts-label rts-ruler-label", children: "TIME" }),
                  /* @__PURE__ */ d.jsx("div", { className: "rts-ruler-track", title: "Click a time to seek and play", "aria-label": "Timeline ruler. Click a time to seek and play.", children: tl.map((w) => /* @__PURE__ */ d.jsx("span", { className: `rts-tick ${w.major ? "rts-tick-major" : ""}`, style: { left: `${w.time * xt}px` }, children: w.major && /* @__PURE__ */ d.jsx("span", { className: "rts-tick-label", children: Wy(w.time, xt) }) }, w.time)) })
                ] }),
                dt.length > 0 && /* @__PURE__ */ d.jsxs("div", { className: "rts-lane rts-lane-loops", children: [
                  /* @__PURE__ */ d.jsxs("div", { className: "rts-label", children: [
                    /* @__PURE__ */ d.jsx("div", { className: "rts-title", children: "LOOPS" }),
                    /* @__PURE__ */ d.jsx("div", { className: "rts-meta", children: "Select a region, enable, then Play" })
                  ] }),
                  /* @__PURE__ */ d.jsx("div", { className: "rts-track", children: dt.map((w) => {
                    const it = Na(w);
                    return /* @__PURE__ */ d.jsx(
                      "button",
                      {
                        type: "button",
                        className: "rts-loop-region",
                        "aria-pressed": Y === w.id,
                        "aria-label": `Select ${w.label || w.id}`,
                        onClick: () => V(w.id),
                        title: `${w.label || w.id}: [${w.startSample}, ${w.endSample}) at ${w.sampleRate} Hz`,
                        style: { left: `${it.start * xt}px`, width: `${it.duration * xt}px` },
                        children: w.label || w.id
                      },
                      w.id
                    );
                  }) })
                ] }),
                R && /* @__PURE__ */ d.jsx(
                  "div",
                  {
                    className: `rts-loop-shade ${I ? "" : "is-disabled"}`,
                    "aria-hidden": "true",
                    style: { left: `${L + R.start * xt}px`, width: `${R.duration * xt}px` }
                  }
                ),
                /* @__PURE__ */ d.jsx("div", { className: "rts-lanes", children: h.map((w) => {
                  const it = w.content, At = it.type === "audio" ? it : null, Ae = It[w.id] ?? At?.view ?? "both", ne = At ? _0(Ae, !!At.waveform, !!At.spectrogram) : "both", Zt = rt ? lt[w.id] ?? Ku(w.height) : w.height, je = typeof w.title == "string" ? w.title : w.id;
                  return /* @__PURE__ */ d.jsxs(
                    "div",
                    {
                      "data-lane-id": w.id,
                      className: `rts-lane rts-lane-${w.kind ?? "default"} ${w.className ?? ""}`,
                      style: Zt ? { "--rts-lane-height": `${Zt}px` } : void 0,
                      children: [
                        /* @__PURE__ */ d.jsxs("div", { className: "rts-label", children: [
                          /* @__PURE__ */ d.jsx("div", { className: "rts-title", children: w.title }),
                          w.meta && /* @__PURE__ */ d.jsx("div", { className: "rts-meta", children: w.meta }),
                          rt && /* @__PURE__ */ d.jsxs("div", { className: "rts-lane-controls", children: [
                            At && /* @__PURE__ */ d.jsxs("label", { children: [
                              "View ",
                              /* @__PURE__ */ d.jsxs(
                                "select",
                                {
                                  "aria-label": `View for ${je}`,
                                  value: ne,
                                  onChange: (ve) => re((kl) => ({ ...kl, [w.id]: ve.target.value })),
                                  children: [
                                    /* @__PURE__ */ d.jsx("option", { value: "waveform", disabled: !At.waveform, children: "Waveform" }),
                                    /* @__PURE__ */ d.jsx("option", { value: "spectrogram", disabled: !At.spectrogram, children: "Spectrogram" }),
                                    /* @__PURE__ */ d.jsx("option", { value: "both", disabled: !At.waveform || !At.spectrogram, children: "Both" })
                                  ]
                                }
                              )
                            ] }),
                            /* @__PURE__ */ d.jsxs("label", { children: [
                              "Height ",
                              /* @__PURE__ */ d.jsx(
                                "input",
                                {
                                  type: "range",
                                  min: p0,
                                  max: S0,
                                  step: "1",
                                  "aria-label": `Height for ${je}`,
                                  value: Zt,
                                  onChange: (ve) => Qt((kl) => ({ ...kl, [w.id]: Ku(Number(ve.target.value)) }))
                                }
                              ),
                              /* @__PURE__ */ d.jsxs("output", { children: [
                                Zt,
                                "px"
                              ] })
                            ] }),
                            /* @__PURE__ */ d.jsx(
                              "button",
                              {
                                type: "button",
                                className: "rts-height-reset",
                                "aria-label": `Reset height for ${je}`,
                                onClick: () => Qt((ve) => ({ ...ve, [w.id]: Ku(w.height) })),
                                children: "Reset height"
                              }
                            )
                          ] })
                        ] }),
                        /* @__PURE__ */ d.jsx("div", { className: "rts-track", children: At ? /* @__PURE__ */ d.jsx(Jy, { content: At, duration: St, view: ne }) : /* @__PURE__ */ d.jsx(So, { content: it, duration: St }) })
                      ]
                    },
                    w.id
                  );
                }) }),
                Oa.length > 0 && /* @__PURE__ */ d.jsx("div", { className: "rts-grid", "aria-hidden": "true", children: Oa.map((w, it) => /* @__PURE__ */ d.jsx("span", { className: `rts-grid-line ${w.emphasis ? "rts-grid-line-emphasis" : ""} ${w.className ?? ""}`, style: { left: `${w.time * xt}px` } }, `${w.time}-${it}`)) }),
                /* @__PURE__ */ d.jsx("div", { className: "rts-playhead", style: { left: `${L + W * xt}px` }, "aria-hidden": "true" })
              ] })
            }
          ),
          o && at && /* @__PURE__ */ d.jsx(
            $y,
            {
              config: o,
              lanes: h,
              time: W,
              duration: St,
              playing: b
            }
          )
        ] }),
        /* @__PURE__ */ d.jsxs("footer", { className: "rts-footer", children: [
          /* @__PURE__ */ d.jsxs("div", { children: [
            U,
            /* @__PURE__ */ d.jsxs("div", { className: "rts-navigation-help", children: [
              "Space: play/pause · Ruler click: seek and play",
              G && /* @__PURE__ */ d.jsx(d.Fragment, { children: " · Wheel: time · Ctrl/⌘ + wheel: time zoom · Alt + wheel: channel height · Shift + wheel: channel scroll" })
            ] })
          ] }),
          /* @__PURE__ */ d.jsxs("output", { className: "rts-window", children: [
            Ma(Nt.start),
            " — ",
            Ma(Nt.end)
          ] })
        ] })
      ]
    }
  );
}
function Py(i, o = null) {
  return o !== null ? o : (Array.isArray(i?.lyric_timing) ? i.lyric_timing : []).flatMap((r) => {
    if (r.start === null || r.start === void 0 || r.start === "") return [];
    const s = Number(r.start);
    if (!Number.isFinite(s) || s < 0) return [];
    const m = { start: s, label: String(r.text ?? "") };
    return r.end !== null && r.end !== void 0 && r.end !== "" && (m.end = Number(r.end)), [m];
  });
}
function tb(i) {
  const o = Number(i?.sample_rate);
  return !Number.isFinite(o) || o <= 0 || !Array.isArray(i?.words) ? [] : i.words.flatMap((r) => {
    const s = Number(r.start_frame) / o, m = Number(r.end_frame) / o, h = String(r.word ?? "").trim();
    return !r.id || !r.line_id || !h || !Number.isFinite(s) || !Number.isFinite(m) || m <= s ? [] : [{ id: String(r.id), lineId: String(r.line_id), start: s, end: m, label: h }];
  });
}
function eb(i, o) {
  return i.filter((r) => typeof r.audioSrc == "string" && r.audioSrc && (r.id === "__source__" || Number.isFinite(r.duration) && o > 0 && Math.abs(r.duration - o) <= 0.05)).slice().sort((r, s) => r.id === "__source__" ? -1 : s.id === "__source__" ? 1 : r.id.localeCompare(s.id));
}
function lb(i, o) {
  return o ? i : i.map(({ audioSrc: r, downloadUrl: s, ...m }) => m);
}
const ho = /\.(wav|flac|mp3|ogg|opus|m4a|aif|aiff)$/i;
function d0(i) {
  return i === "__source__" || i.startsWith("input/") ? "master" : i.startsWith("stems/") ? i.slice(6).replace(ho, "") : i.startsWith("speech/") && ho.test(i) ? i.replace(ho, "") : null;
}
function ab(i) {
  const o = /* @__PURE__ */ new Map(), r = [], s = /* @__PURE__ */ new Map();
  for (const h of i) for (const g of Array.isArray(h.sourceMap) ? h.sourceMap : [])
    if (typeof g?.audio == "string" && typeof g.data == "string") {
      const S = d0(g.audio.replace(/\\/g, "/"));
      S && (s.set(g.data.replace(/\\/g, "/"), S), typeof g.png == "string" && s.set(g.png.replace(/\\/g, "/"), S));
    }
  const m = (h) => (o.has(h) || o.set(h, { key: h }), o.get(h));
  for (const h of i) {
    const g = (h.id?.replace(/^file:/, "") || "").replace(/\\/g, "/"), S = d0(g), A = g.startsWith("spectrograms/") ? s.get(g) || g.slice(13).replace(/\.(npz|png)$/i, "") : null;
    if (S && (h.content?.type === "waveform" || h.content?.type === "artifact")) {
      const M = m(S);
      (!M.audio || h.id === "__source__") && (M.audio = h);
    } else A && g.endsWith(".npz") && h.content?.type === "image" ? m(A).spectrum = h : A && g.endsWith(".png") && h.content?.type === "image" ? m(A).png = h : r.push(h);
  }
  for (const h of o.values()) {
    if (!h.audio && !h.spectrum) {
      h.png && r.push(h.png);
      continue;
    }
    const g = h.audio || h.spectrum, S = h.audio?.content?.type === "waveform" ? h.audio.content : null, A = h.audio?.content?.type === "artifact" ? h.audio.content.note : null;
    r.push({
      ...g,
      id: h.key === "master" ? "__source__" : `audio:${h.key}`,
      title: h.key === "master" ? "MASTER · uploaded source" : h.key.replace(/\//g, " · ").replace(/_/g, " "),
      kind: "audio",
      height: 160,
      meta: A || (S && h.spectrum ? "waveform + aligned spectrogram" : S ? "waveform · spectrogram pending" : "spectrogram · waveform pending"),
      content: {
        type: "audio",
        view: "both",
        waveform: S ? { min: S.min, max: S.max, colour: S.colour } : void 0,
        spectrogram: h.spectrum ? { src: h.spectrum.content.src, alt: h.spectrum.content.alt } : void 0
      }
    }), !h.spectrum && h.png && r.push(h.png);
  }
  return r;
}
const _o = (i) => typeof i == "number" && Number.isFinite(i) && i > 0, nb = { canonical: "Canonical", combined: "Consensus · observed tempo", combined_family: "Consensus · canonical tempo family", combined_fit: "Consensus · fitted constant grid" };
function m0(i, o, r, s) {
  if (!_o(i) || !Number.isFinite(o) || o < 0 || !Number.isFinite(r) || r <= 0) return [];
  const m = Math.max(0, Math.floor((r - o) * i / 60 + 1e-9) + 1), h = Math.max(1, Math.ceil(m / 25e3));
  return Array.from({ length: Math.ceil(m / h) }, (g, S) => {
    const A = S * h;
    return {
      time: o + A * 60 / i,
      emphasis: A === 0,
      label: `${s === "original" ? "Original" : "Aligned"} beat ${A + 1}${A === 0 && s === "aligned" ? " · pip 0" : ""}`,
      className: `stemlab-grid-${s}`
    };
  });
}
function ub(i, o, r, s = "canonical", m = "consensus") {
  const h = i?.schema === "stemlab.beat-offsets.v1" && i.pips_per_beat === 64;
  let g = h ? (i.bpm_bases || []).filter((U) => U.status === "available" && _o(U.bpm)) : [];
  !g.length && _o(o) && (g = [{ id: "canonical", bpm: o }]);
  const S = g.find((U) => U.id === s) || g.find((U) => U.id === "combined_fit") || g[0] || null, A = h ? (i.analyses || []).filter((U) => U.status === "available") : [], M = A.find((U) => U.analysis_id === m) || A.find((U) => U.kind === "consensus") || A[0] || null, _ = S && M ? i.comparisons?.find((U) => U.status === "available" && U.bpm_basis === S.id && U.analysis_id === M.analysis_id) : null, v = S ? m0(S.bpm, 0, r, "original") : [], j = _ && Number.isFinite(_.beat_zero_seconds) ? m0(_.bpm, _.beat_zero_seconds, r, "aligned") : [];
  return {
    bases: g.map((U) => ({ ...U, label: `${nb[U.id] || U.id}${U.multiplier ? ` ×${U.multiplier}` : ""} · ${U.bpm.toFixed(4)} BPM` })),
    basis: S,
    analysis: M,
    analyses: A,
    row: _,
    original: v,
    aligned: j,
    thinned: !!S && Math.floor(r * S.bpm / 60) + 1 > 25e3,
    grid: [...v, ...j].sort((U, Q) => U.time - Q.time)
  };
}
function ib({ comparison: i, onBasis: o, onAnalysis: r }) {
  const { bases: s, basis: m, analyses: h, analysis: g, row: S, thinned: A } = i;
  return /* @__PURE__ */ d.jsxs("section", { className: "stemlab-beat-offset-controls", "aria-label": "BPM grid comparison", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "stemlab-beat-offset-selectors", children: [
      /* @__PURE__ */ d.jsxs("label", { children: [
        "BPM grid ",
        /* @__PURE__ */ d.jsxs("select", { "aria-label": "BPM grid basis", value: m?.id || "", onChange: (M) => o(M.target.value), disabled: !s.length, children: [
          !s.length && /* @__PURE__ */ d.jsx("option", { value: "", children: "BPM unavailable" }),
          s.map((M) => /* @__PURE__ */ d.jsx("option", { value: M.id, children: M.label }, M.id))
        ] })
      ] }),
      /* @__PURE__ */ d.jsxs("label", { children: [
        "First beat from ",
        /* @__PURE__ */ d.jsxs("select", { "aria-label": "First beat analysis", value: g?.analysis_id || "", onChange: (M) => r(M.target.value), disabled: !h.length, children: [
          !h.length && /* @__PURE__ */ d.jsx("option", { value: "", children: "Detected beat unavailable" }),
          h.map((M) => /* @__PURE__ */ d.jsx("option", { value: M.analysis_id, children: M.analysis_id }, M.analysis_id))
        ] })
      ] })
    ] }),
    /* @__PURE__ */ d.jsxs("p", { className: "stemlab-grid-legend", children: [
      /* @__PURE__ */ d.jsx("span", { className: "stemlab-legend-original", children: "Original grid · source time 0" }),
      /* @__PURE__ */ d.jsx("span", { className: "stemlab-legend-aligned", children: "Offset grid · detected first beat = pip 0" })
    ] }),
    /* @__PURE__ */ d.jsx("output", { "aria-live": "polite", "data-testid": "beat-offset-value", children: S ? `${S.offset_pips.toFixed(6)} pips · first detected beat ${S.first_beat_seconds.toFixed(6)}s · nearest whole offset ${S.integer_offset_pips} pips (${(S.integer_residual_seconds * 1e3).toFixed(3)} ms residual)` : "Waiting for usable beat evidence; no aligned grid is inferred." }),
    g?.constant_grid_fit && /* @__PURE__ */ d.jsxs("p", { className: "small", children: [
      "Selected detector fit: ",
      g.constant_grid_fit.proposed_bpm.toFixed(4),
      " BPM · 95% beat error ",
      g.constant_grid_fit.p95_absolute_beat_error_ms.toFixed(3),
      " ms · grade ",
      g.constant_grid_fit.precision_grade,
      ".",
      m?.fit ? ` Consensus grid fit grade: ${m.fit.precision_grade}.` : ""
    ] }),
    /* @__PURE__ */ d.jsxs("p", { className: "small", children: [
      "Half- and double-time readings are normal. Observed beats stay in their own lanes; tempo-family options compare ×½ / ×1 / ×2 interpretations. Constant grids and detector phases remain estimates.",
      A ? " Dense grids are thinned for display only." : ""
    ] })
  ] });
}
const cb = "stemlab.beat-timeline.v1", ku = 64, Al = (i) => Number.isSafeInteger(i);
function Oc(i) {
  if (!i || i.schema !== cb || i.pips_per_beat !== ku || !Number.isSafeInteger(i.source_audio?.sample_rate) || i.source_audio.sample_rate < 1 || !Number.isSafeInteger(i.source_audio?.num_frames) || i.source_audio.num_frames < 2 || !/^[0-9a-f]{64}$/.test(i.source_audio?.sha256 || "") || !/^[0-9a-f]{64}$/.test(i.consensus_sha256 || "") || !Array.isArray(i.beats) || i.beats.length < 2 || i.beats.length > 25e3 || !Al(i.origin_beat)) throw new Error("Not a valid source-bound StemLab beat timeline");
  const o = { beat: -1, frame: -1 };
  for (const r of i.beats) {
    if (!Al(r.beat) || !Al(r.frame) || r.beat <= o.beat || r.frame <= o.frame || r.frame >= i.source_audio.num_frames || !["consensus", "corrected", "manual"].includes(r.source) || r.reference_frame !== null && (!Al(r.reference_frame) || r.reference_frame < 0 || r.reference_frame >= i.source_audio.num_frames) || r.source === "consensus" && r.frame !== r.reference_frame || r.source === "manual" && r.reference_frame !== null)
      throw new Error("Beat indices and source sample frames must increase; original consensus timestamps stay immutable");
    o.beat = r.beat, o.frame = r.frame;
  }
  if (!i.beats.some((r) => r.beat === i.origin_beat)) throw new Error("Beat 1 must identify a real anchor");
  return i;
}
const en = (i) => ({ ...i, beats: i.beats.map((o) => ({ ...o })) }), ln = (i) => Oc(i), sb = (i, o) => i.beats[o].frame / i.source_audio.sample_rate, kn = (i, o) => o < 0 || o + 1 >= i.beats.length ? null : 60 * i.source_audio.sample_rate * (i.beats[o + 1].beat - i.beats[o].beat) / (i.beats[o + 1].frame - i.beats[o].frame), x0 = (i, o) => Math.round(o * i.source_audio.sample_rate);
function h0(i, o, r) {
  const s = en(i);
  if (!Al(o) || o < 0 || o >= s.beats.length) throw new Error("Select a beat");
  const m = x0(s, r), h = s.beats[o - 1]?.frame ?? -1, g = s.beats[o + 1]?.frame ?? s.source_audio.num_frames;
  if (!Al(m) || m <= h || m >= g) throw new Error("Beat must remain between its neighbours");
  const S = s.beats[o];
  return S.frame = m, S.source = m === S.reference_frame ? "consensus" : S.reference_frame === null ? "manual" : "corrected", ln(s);
}
function rb(i, o, r) {
  if (!Number.isFinite(r) || r <= 0 || r > 1200) throw new Error("BPM must be 0..1200");
  const s = en(i);
  if (!Al(o) || o < 0 || o + 1 >= s.beats.length) throw new Error("Choose an interval");
  const m = s.beats[o], h = s.beats[o + 1], g = Math.round(60 * (h.beat - m.beat) * s.source_audio.sample_rate / r);
  if (g < 1) throw new Error("BPM exceeds available sample precision");
  const S = m.frame + g - h.frame;
  for (let A = o + 1; A < s.beats.length; A++) {
    const M = s.beats[A];
    M.frame += S, M.source = M.reference_frame === null ? "manual" : M.frame === M.reference_frame ? "consensus" : "corrected";
  }
  return ln(s);
}
function ob(i, o) {
  if (!Number.isFinite(o) || Math.abs(o) > 1e5) throw new Error("Phase shift is out of bounds");
  const r = en(i), s = kn(r, 0), m = Math.round(o / ku * (60 / s) * r.source_audio.sample_rate);
  for (const h of r.beats)
    h.frame += m, h.source = h.reference_frame === null ? "manual" : h.frame === h.reference_frame ? "consensus" : "corrected";
  return ln(r);
}
function v0(i, o) {
  const r = en(i), s = x0(r, o);
  if (!Al(s) || s < 0 || s >= r.source_audio.num_frames) throw new Error("Beat outside source");
  let m = r.beats.findIndex((M) => M.frame > s);
  if (m < 0 && (m = r.beats.length), m === 0 || m === r.beats.length || r.beats[m - 1].frame === s)
    throw new Error("Insert between two existing anchors; use the timeline selection to move end beats");
  const h = r.beats[m - 1], g = r.beats[m], S = g.beat - h.beat > 1, A = h.beat + 1;
  if (!S) {
    r.origin_beat >= g.beat && (r.origin_beat += 1);
    for (let M = m; M < r.beats.length; M++) r.beats[M].beat += 1;
  }
  return r.beats.splice(m, 0, { beat: A, frame: s, source: "manual", reference_frame: null }), ln(r);
}
function fb(i, o) {
  const r = en(i);
  if (!Al(o) || o < 0 || o >= r.beats.length || r.beats.length <= 2)
    throw new Error("Keep at least two beat anchors");
  const [s] = r.beats.splice(o, 1);
  return s.beat === r.origin_beat && (r.origin_beat = r.beats[Math.min(o, r.beats.length - 1)].beat), ln(r);
}
function db(i, o) {
  const r = en(i);
  if (!Al(o) || o < 0 || o >= r.beats.length) throw new Error("Select Beat 1");
  return r.origin_beat = r.beats[o].beat, ln(r);
}
function mb(i) {
  const o = en(i);
  for (const r of o.beats) r.reference_frame !== null && (r.frame = r.reference_frame, r.source = "consensus");
  return ln(o);
}
function hb(i) {
  const o = kn(i, 0), r = i.beats.find((s) => s.beat === i.origin_beat);
  return i.beats.map((s) => ({
    time: s.frame / i.source_audio.sample_rate,
    value: ku * (s.beat - i.origin_beat) - (s.frame - r.frame) * o * ku / (i.source_audio.sample_rate * 60)
  }));
}
function vb(i, o, r = 3e3) {
  if (!i?.beats?.length) return [];
  const s = i.source_audio.sample_rate, m = Number.isFinite(o?.start) ? o.start : 0, h = Number.isFinite(o?.end) && o.end > m ? o.end : Number.MAX_VALUE, g = i.beats.filter((A) => A.frame / s >= m - 0.05 && A.frame / s <= h + 0.05), S = Math.max(1, Math.ceil(g.length / r));
  return g.filter((A, M) => M % S === 0).map((A) => ({
    time: A.frame / s,
    emphasis: A.beat === i.origin_beat,
    label: `Corrected beat ${A.beat} · native pip ${(A.beat - i.origin_beat) * ku}`,
    className: "stemlab-grid-corrected"
  }));
}
const $u = 20, Eo = 400, M0 = (i, o, r) => Math.max(o, Math.min(r, i)), g0 = (i) => 100 * (1 - Math.log(M0(i, $u, Eo) / $u) / Math.log(Eo / $u)), gb = (i, o) => $u * (Eo / $u) ** M0(1 - (i - o.top) / o.height, 0, 1);
async function vo(i, o = "GET", r) {
  const s = await fetch(
    `/api/${i}/beat-timeline${o === "POST" ? "/preview" : ""}`,
    { method: o, headers: { "Content-Type": "application/json" }, body: r === void 0 ? void 0 : JSON.stringify(r), cache: "no-store" }
  ), m = await s.json().catch(() => ({}));
  if (!s.ok) throw new Error(m.detail || `Beat timeline HTTP ${s.status}`);
  return m;
}
function yb({ map: i, duration: o, visible: r, selected: s, onSelect: m, onEdit: h, onInsert: g }) {
  const S = i.source_audio.sample_rate, M = i.beats.map((v, j) => ({ row: v, i: j })).filter(({ row: v }) => {
    const j = v.frame / S;
    return j >= r.start - 0.1 && j <= r.end + 0.1;
  }), _ = Math.max(1, Math.ceil(M.length / 2e3));
  return /* @__PURE__ */ d.jsx(
    "div",
    {
      className: "stemlab-beatmap-track",
      "aria-label": "Editable sample-accurate beat anchors",
      onDoubleClick: (v) => {
        if (v.target !== v.currentTarget) return;
        const j = v.currentTarget.getBoundingClientRect();
        g((v.clientX - j.left) / j.width * o), v.stopPropagation();
      },
      children: M.filter((v, j) => j % _ === 0).map(({ row: v, i: j }) => /* @__PURE__ */ d.jsx(
        "button",
        {
          type: "button",
          className: `stemlab-beatmap-anchor ${v.source} ${s === j ? "selected" : ""} ${v.beat === i.origin_beat ? "origin" : ""}`,
          "aria-label": `Beat ${v.beat}, ${sb(i, j).toFixed(6)} seconds, ${v.source}; drag or use arrow keys`,
          "aria-pressed": s === j,
          title: `Beat ${v.beat}: frame ${v.frame} · ${(v.frame / S).toFixed(6)} s · ${v.source}${v.reference_frame === null ? "" : ` · reference ${v.reference_frame}`}`,
          style: { left: `${v.frame / (S * Math.max(o, 1e-9)) * 100}%` },
          onPointerDown: (U) => {
            U.currentTarget.setPointerCapture(U.pointerId), m(j), U.stopPropagation();
          },
          onPointerMove: (U) => {
            if (!U.currentTarget.hasPointerCapture(U.pointerId)) return;
            const Q = U.currentTarget.parentElement.getBoundingClientRect();
            h(j, (U.clientX - Q.left) / Q.width * o), U.stopPropagation();
          },
          onPointerUp: (U) => {
            U.currentTarget.releasePointerCapture(U.pointerId), U.stopPropagation();
          },
          onClick: (U) => {
            m(j), U.stopPropagation();
          },
          onKeyDown: (U) => {
            if (U.key !== "ArrowLeft" && U.key !== "ArrowRight") return;
            U.preventDefault(), U.stopPropagation();
            const Q = U.shiftKey ? Math.max(1, Math.round(S / 1e3)) : 1;
            h(j, (v.frame + (U.key === "ArrowLeft" ? -Q : Q)) / S);
          },
          children: /* @__PURE__ */ d.jsx("span", { children: v.beat === i.origin_beat ? "1" : "" })
        },
        v.beat
      ))
    }
  );
}
function bb({ map: i, duration: o, visible: r, selected: s, onSelect: m, onTempo: h }) {
  const g = i.source_audio.sample_rate, S = i.beats.slice(0, -1).map((_, v) => ({
    i: v,
    start: _.frame / g,
    end: i.beats[v + 1].frame / g,
    bpm: kn(i, v)
  })).filter((_) => _.end >= r.start && _.start <= r.end), A = Math.max(1, Math.ceil(S.length / 1800)), M = S.filter((_, v) => v % A === 0);
  return /* @__PURE__ */ d.jsxs("div", { className: "stemlab-beatmap-tempo", "aria-label": "Editable local BPM envelope", children: [
    /* @__PURE__ */ d.jsx("svg", { className: "stemlab-beatmap-tempo-line", viewBox: "0 0 1000 100", preserveAspectRatio: "none", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx(
      "polyline",
      {
        points: M.map((_) => `${(_.start + _.end) / 2 / Math.max(o, 1e-9) * 1e3},${g0(_.bpm)}`).join(" "),
        fill: "none",
        stroke: "#f4d76e",
        strokeWidth: "1.5",
        vectorEffect: "non-scaling-stroke"
      }
    ) }),
    /* @__PURE__ */ d.jsxs("div", { className: "stemlab-beatmap-extent", "aria-hidden": "true", children: [
      "400 BPM",
      /* @__PURE__ */ d.jsx("br", {}),
      "20 BPM"
    ] }),
    M.map((_) => /* @__PURE__ */ d.jsx(
      "button",
      {
        type: "button",
        className: `stemlab-beatmap-tempo-node ${s === _.i ? "selected" : ""}`,
        style: { left: `${(_.start + _.end) / 2 / Math.max(o, 1e-9) * 100}%`, top: `${g0(_.bpm)}%` },
        title: `Interval ${_.i} → ${_.i + 1}: ${_.bpm.toFixed(3)} BPM · drag vertically to change local tempo`,
        "aria-label": `BPM envelope interval ${_.i}: ${_.bpm.toFixed(3)} BPM`,
        "aria-pressed": s === _.i,
        onPointerDown: (v) => {
          v.currentTarget.setPointerCapture(v.pointerId), m(_.i), v.stopPropagation();
        },
        onPointerMove: (v) => {
          if (!v.currentTarget.hasPointerCapture(v.pointerId)) return;
          const j = v.currentTarget.parentElement.getBoundingClientRect();
          h(_.i, gb(v.clientY, j)), v.stopPropagation();
        },
        onPointerUp: (v) => {
          v.currentTarget.releasePointerCapture(v.pointerId), v.stopPropagation();
        },
        onClick: (v) => {
          m(_.i), v.stopPropagation();
        },
        onKeyDown: (v) => {
          v.key !== "ArrowUp" && v.key !== "ArrowDown" || (v.preventDefault(), v.stopPropagation(), h(_.i, Math.max(0.01, _.bpm + (v.key === "ArrowUp" ? 1 : -1) * (v.shiftKey ? 0.01 : 1))));
        },
        children: _.bpm.toFixed(1)
      },
      _.i
    ))
  ] });
}
function pb(i, o, r = !0) {
  const [s, m] = D.useState(null), [h, g] = D.useState(!1), [S, A] = D.useState(null), [M, _] = D.useState(!1), [v, j] = D.useState(!1), [U, Q] = D.useState(!0), [L, F] = D.useState(0), [rt, G] = D.useState({ start: 0, end: 1 / 0 }), [Z, Ot] = D.useState(!1), [ct, Yt] = D.useState(!0), [J, mt] = D.useState(""), [Ft, Vt] = D.useState("0"), [at, ot] = D.useState(""), [st, St] = D.useState(!1), [qt, Y] = D.useState([]), [et, I] = D.useState([]), gt = D.useRef(null), dt = D.useRef(0), Bt = D.useRef(null);
  Bt.current = s;
  const Ct = D.useCallback(async (q = !1) => {
    if (!(M && !q && !window.confirm("Discard unsaved beat edits and reload the saved map?")))
      try {
        const ut = await vo(i);
        if (!ut.available) {
          j(!1);
          return;
        }
        Oc(ut.map), m(ut.map), j(!0), g(ut.saved), A(ut.revision), _(!1), Y([]), I([]), F(0), mt(kn(ut.map, 0)?.toFixed(3) || ""), ot(ut.saved ? "Loaded saved beat corrections" : "Prepared an editable proposal at exact consensus sample frames");
      } catch (ut) {
        ut.message.includes("HTTP 404") && !Bt.current ? Q(!1) : ot(ut.message);
      }
  }, [i, M]);
  D.useEffect(() => {
    if (!r) return;
    let q = !0;
    const ut = async () => {
      q && await Ct(!0);
    };
    ut();
    const Nt = window.setInterval(() => {
      q && !Bt.current && ut();
    }, 5e3);
    return () => {
      q = !1, window.clearInterval(Nt);
    };
  }, [i]);
  const W = D.useCallback((q) => {
    try {
      const ut = Bt.current;
      if (!ut) return;
      const Nt = q(ut);
      ut.review_status === "artist_confirmed" && Nt.review_status === "artist_confirmed" && (Nt.beats !== ut.beats || Nt.origin_beat !== ut.origin_beat) && (Nt.review_status = "estimated"), Oc(Nt), m(Nt), _(!0), Y((ie) => [...ie.slice(-59), ut]), I([]), ot("Unsaved beat-map edits · original consensus unchanged");
    } catch (ut) {
      ot(ut.message);
    }
  }, []), b = () => {
    qt.length && (I((q) => [...q.slice(-59), s]), m(qt.at(-1)), Y((q) => q.slice(0, -1)), _(!0));
  }, R = () => {
    et.length && (Y((q) => [...q.slice(-59), s]), m(et.at(-1)), I((q) => q.slice(0, -1)), _(!0));
  }, V = (q) => {
    F(q), mt(kn(Bt.current, q)?.toFixed(3) || "");
  }, P = async (q) => {
    const ut = await vo(i, "POST", q);
    return Oc(ut), ut;
  }, vt = async () => {
    if (s) {
      St(!0);
      try {
        const q = await vo(i, "PUT", { map: s, expected_revision: S });
        m(q.map), g(!0), A(q.revision), _(!1), Y([]), I([]), ot("Beat corrections saved separately from the consensus detections");
      } catch (q) {
        ot(q.message);
      } finally {
        St(!1);
      }
    }
  }, yt = async (q) => {
    if (s) {
      St(!0);
      try {
        const ut = await P(s), Nt = JSON.stringify(ut, null, 2);
        if (q === "copy")
          await navigator.clipboard.writeText(Nt), ot("Copied one complete beat-timeline JSON value with Beat 1 and pip phase synchronisation");
        else {
          const ie = new Blob([Nt + `
`], { type: "application/json" }), Ht = URL.createObjectURL(ie), xt = document.createElement("a");
          xt.href = Ht, xt.download = `stemlab-beat-timeline-${i.slice(0, 12)}.json`, document.body.appendChild(xt), xt.click(), xt.remove(), URL.revokeObjectURL(Ht), ot("Exported a single source-bound beat-timeline JSON file");
        }
      } catch (ut) {
        ot(ut.message);
      } finally {
        St(!1);
      }
    }
  }, _t = async (q) => {
    const ut = q.target.files?.[0];
    if (q.target.value = "", !!ut) {
      if (ut.size > 32 * 1024 * 1024) {
        ot("Import limited to 32 MiB");
        return;
      }
      St(!0);
      try {
        const Nt = JSON.parse(await ut.text()), ie = await P(Nt);
        m(ie), _(!0), Y((Ht) => s ? [...Ht.slice(-59), s] : Ht), I([]), ot("Imported and validated: review changes before saving. Original consensus unchanged.");
      } catch (Nt) {
        ot(Nt.message);
      } finally {
        St(!1);
      }
    }
  }, $ = (q, ut) => W((Nt) => rb(Nt, q, ut)), lt = () => W((q) => mb(q)), Qt = s && Z && o > 0 ? [
    {
      id: "corrected:anchors",
      title: "Corrected beats",
      kind: "beatmap",
      height: 80,
      meta: "Drag to place · arrows: 1 sample · Shift: 1 ms · double-click empty space to insert",
      content: { type: "custom", node: /* @__PURE__ */ d.jsx(
        yb,
        {
          map: s,
          duration: o,
          visible: rt,
          selected: L,
          onSelect: V,
          onEdit: (q, ut) => W((Nt) => h0(Nt, q, ut)),
          onInsert: (q) => W((ut) => v0(ut, q))
        }
      ) }
    },
    {
      id: "corrected:tempo",
      title: "BPM envelope",
      kind: "beatmap",
      height: 110,
      meta: "Actual interval tempo · drag vertically to change BPM (later beats follow)",
      content: { type: "custom", node: /* @__PURE__ */ d.jsx(
        bb,
        {
          map: s,
          duration: o,
          visible: rt,
          selected: L,
          onSelect: V,
          onTempo: $
        }
      ) }
    },
    {
      id: "corrected:phase",
      title: "Phase CV",
      kind: "beatmap",
      height: 80,
      meta: "Relative pips vs the opening tempo · visible irregular drift",
      content: { type: "curve", points: hb(s).filter((q, ut) => ut % Math.max(1, Math.ceil(s.beats.length / 4e3)) === 0), colour: "#ecb7fd" }
    }
  ] : [], It = s && ct ? vb(s, rt) : [], re = s?.beats?.[Math.min(L, s.beats.length - 1)], ae = s?.source_audio?.sample_rate || 1, Rt = s && L < s.beats.length - 1 ? kn(s, L) : null, zt = /* @__PURE__ */ d.jsxs("section", { className: "stemlab-beatmap-panel", "aria-label": "Editable variable tempo and Beat 1 phase", children: [
    /* @__PURE__ */ d.jsxs("header", { children: [
      /* @__PURE__ */ d.jsx("strong", { children: "Beat correction · variable BPM & phase" }),
      s && /* @__PURE__ */ d.jsxs("span", { children: [
        s.beats.length.toLocaleString(),
        " anchors · ",
        h ? "saved" : "consensus draft",
        M ? " · unsaved changes" : ""
      ] }),
      /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => Ot((q) => !q), children: Z ? "Hide editor" : "Show editor" })
    ] }),
    Z && s && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      /* @__PURE__ */ d.jsx("p", { children: "Default = exact saved consensus beat placements. Change individual source-frame anchors, drag BPM envelope nodes, or shift global phase. This does not modify detector evidence or source audio." }),
      /* @__PURE__ */ d.jsxs("div", { className: "stemlab-beatmap-fields", children: [
        /* @__PURE__ */ d.jsxs("label", { children: [
          "Selected beat # ",
          /* @__PURE__ */ d.jsx(
            "input",
            {
              "aria-label": "Selected beat number",
              type: "number",
              min: "0",
              step: "1",
              value: re?.beat ?? 0,
              onChange: (q) => {
                const ut = s.beats.findIndex((Nt) => Nt.beat === Number(q.target.value));
                ut >= 0 && V(ut);
              }
            }
          )
        ] }),
        /* @__PURE__ */ d.jsxs("output", { children: [
          "Frame ",
          re?.frame ?? 0,
          " · ",
          re ? (re.frame / ae).toFixed(6) : "0",
          "s"
        ] }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          "Local BPM ",
          /* @__PURE__ */ d.jsx(
            "input",
            {
              "aria-label": "Selected interval BPM",
              type: "number",
              min: "0.01",
              max: "1200",
              step: "0.001",
              value: J,
              onChange: (q) => mt(q.target.value),
              onKeyDown: (q) => {
                q.key === "Enter" && $(L, Number(J));
              }
            }
          )
        ] }),
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: L >= s.beats.length - 1, onClick: () => $(L, Number(J)), children: "Apply BPM" }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          "Phase shift (pips) ",
          /* @__PURE__ */ d.jsx(
            "input",
            {
              "aria-label": "Global phase shift pips",
              type: "number",
              step: "0.25",
              value: Ft,
              onChange: (q) => Vt(q.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => W((q) => ob(q, Number(Ft))), children: "Shift all beats" })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "stemlab-beatmap-actions", children: [
        /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => W((q) => h0(q, L, dt.current)), children: "Place selected at playhead" }),
        /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => W((q) => v0(q, dt.current)), children: "Insert at playhead" }),
        /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => W((q) => db(q, L)), children: "Set selected as Beat 1" }),
        /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => W((q) => fb(q, L)), children: "Delete selected" }),
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: !qt.length, onClick: b, children: "Undo" }),
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: !et.length, onClick: R, children: "Redo" }),
        /* @__PURE__ */ d.jsx("button", { type: "button", onClick: lt, children: "Match consensus beats" }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          /* @__PURE__ */ d.jsx("input", { type: "checkbox", checked: ct, onChange: (q) => Yt(q.target.checked) }),
          "Corrected grid"
        ] }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          /* @__PURE__ */ d.jsx(
            "input",
            {
              type: "checkbox",
              checked: s.review_status === "artist_confirmed",
              onChange: (q) => W((ut) => ({ ...ut, review_status: q.target.checked ? "artist_confirmed" : "estimated" }))
            }
          ),
          "Artist-reviewed Beat 1 / phase"
        ] })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "stemlab-beatmap-export", children: [
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: st || !M, onClick: vt, children: "Save corrections" }),
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: st, onClick: () => yt("download"), children: "Export Beat 1 + full beat timeline JSON" }),
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: st, onClick: () => yt("copy"), children: "Copy JSON value" }),
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: st, onClick: () => gt.current?.click(), children: "Import JSON" }),
        /* @__PURE__ */ d.jsx("input", { ref: gt, type: "file", accept: ".json,application/json", hidden: !0, onChange: _t }),
        /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => Ct(), children: "Reload saved/consensus" })
      ] }),
      /* @__PURE__ */ d.jsxs("small", { children: [
        "Current local BPM: ",
        Rt?.toFixed(3) ?? "last anchor",
        " · original consensus matches remain labelled separately. Native timebase: 64 pips/beat, imported DanceMoves clocks use 16 ticks/beat. DanceMoves supports optional beat-timeline.v1 variable playback where its new consumer is installed; beat-alignment.v1 remains a separate fixed-tempo format."
      ] })
    ] }),
    !v && Z && /* @__PURE__ */ d.jsx("p", { children: "Waiting for an available consensus beat list (and exact master audio). No timing is invented." }),
    at && /* @__PURE__ */ d.jsx("output", { role: "status", className: "stemlab-beatmap-status", children: at })
  ] });
  return {
    map: s,
    revision: S,
    saved: h,
    ready: v,
    dirty: M,
    lanes: Qt,
    grid: It,
    panel: U ? zt : null,
    onWindowChange: G,
    onTimeChange: (q) => {
      dt.current = q;
    }
  };
}
const To = Object.freeze(["SECTION", "ENTRY", "DROP", "BREAK"]), Ju = Object.freeze([
  "INTRO",
  "VOCAL INTRO",
  "VERSE",
  "PRE-CHORUS",
  "CHORUS",
  "POST-CHORUS",
  "BUILD",
  "DROP",
  "FINAL DROP",
  "POST-DROP",
  "BRIDGE",
  "BREAK",
  "BREAKDOWN",
  "SPOKEN BREAKDOWN",
  "INSTRUMENTAL",
  "INTERLUDE",
  "SOLO",
  "HOOK",
  "REFRAIN",
  "MIDDLE EIGHT",
  "OUTRO"
]), Pa = (i, o) => Math.round(Number(i) * o);
function Sb(i, { warningTicks: o = 5, severeTicks: r = 3, ticksPerBeat: s = 16 } = {}) {
  if (!i || i.clock_mode !== "fixed") return [];
  const m = Number(i.sample_rate), h = Number(i.fixed_clock?.bpm);
  if (!Number.isFinite(m) || m <= 0 || !Number.isFinite(h) || h <= 0) return [];
  const g = new Map(i.lines.map((M) => [M.id, M])), S = /* @__PURE__ */ new Map();
  for (const M of i.words)
    S.has(M.line_id) || S.set(M.line_id, []), S.get(M.line_id).push(M);
  const A = [];
  for (const [M, _] of S) {
    _.sort((v, j) => v.start_frame - j.start_frame);
    for (let v = 1; v < _.length; v++) {
      const j = _[v - 1], U = _[v], Q = (U.start_frame - j.start_frame) / m, L = Q * h / 60 * s;
      L >= o || A.push({
        lineId: M,
        line: g.get(M)?.text || M,
        fromId: j.id,
        toId: U.id,
        fromWord: j.word,
        toWord: U.word,
        seconds: Q,
        ticks: L,
        severity: L < r ? "severe" : "warning"
      });
    }
  }
  return A;
}
function Oo(i, o) {
  const r = String(i).trim().toUpperCase(), s = String(o).trim().toUpperCase().replace(/ +/g, " ");
  if (!To.includes(r)) throw new Error("Cue type must be SECTION, ENTRY, DROP or BREAK");
  const m = /^([A-Z][A-Z -]*?)(?: ([1-9][0-9]{0,2}|A|B|FINAL))?$/.exec(s);
  if (!m || !Ju.includes(m[1]) || s.length > 64)
    throw new Error("Use a standard section (INTRO, VERSE 1, CHORUS, BUILD 1, DROP 1, OUTRO, etc.)");
  return { type: r, section: s, label: `[${r}: ${s}]` };
}
const Co = (i) => ({ ...i, lines: i.lines.map((o) => ({ ...o })), words: i.words.map((o) => ({ ...o })), cues: i.cues.map((o) => ({ ...o })), fixed_clock: { ...i.fixed_clock } });
function $n(i, o, r, s) {
  if (!Number.isSafeInteger(i) || i < o || i > r) throw new Error(`${s} cannot cross its parent, another event or source duration`);
  return i;
}
function _b(i, o = "start_frame") {
  return i.every((r, s) => s === 0 || r[o] >= i[s - 1][o]);
}
function Eb(i, o, r) {
  const s = Co(i), m = i.sample_rate, h = i.num_frames;
  if (!Number.isSafeInteger(m) || !Number.isSafeInteger(h) || m < 1 || h < 2) throw new Error("Invalid source-frame metadata");
  if (o === "cue") {
    const g = s.cues.findIndex((_) => _.id === r.id);
    if (g < 0) throw new Error("Cue not found");
    const S = s.cues[g], A = Oo(r.type ?? S.type, r.section ?? S.section), M = $n(Pa(r.start, m), 0, h - 1, "Cue");
    if (s.cues[g] = { ...s.cues[g], frame: M, type: A.type, section: A.section }, !_b(s.cues, "frame")) throw new Error("Cue movement must preserve chronological order");
  } else if (o === "line") {
    const g = s.lines.findIndex((j) => j.id === r.id);
    if (g < 0) throw new Error("Lyric line not found");
    const S = s.lines[g], A = $n(Pa(r.start, m), 0, h - 1, "Line"), M = $n(Pa(r.end, m), A + 1, h, "Line");
    if (g > 0 && A < s.lines[g - 1].end_frame || g + 1 < s.lines.length && M > s.lines[g + 1].start_frame)
      throw new Error("Lyric line cannot cross neighbouring line bounds");
    s.lines[g] = { ...S, start_frame: A, end_frame: M };
    const _ = A - S.start_frame, v = M - A === S.end_frame - S.start_frame;
    for (const j of s.words) if (j.line_id === S.id && (v && (j.start_frame += _, j.end_frame += _), j.start_frame < A || j.end_frame > M))
      throw new Error("Line edit would cut off a word; adjust its words first");
  } else if (o === "word") {
    const g = s.words.findIndex((U) => U.id === r.id);
    if (g < 0) throw new Error("Word not found");
    const S = s.words[g], A = s.lines.find((U) => U.id === S.line_id);
    if (!A) throw new Error("Word parent line missing");
    const M = $n(Pa(r.start, m), A.start_frame, A.end_frame - 1, "Word"), _ = $n(Pa(r.end, m), M + 1, A.end_frame, "Word"), v = s.words.filter((U) => U.line_id === S.line_id), j = v.findIndex((U) => U.id === S.id);
    if (j > 0 && M < v[j - 1].end_frame || j + 1 < v.length && _ > v[j + 1].start_frame)
      throw new Error("Word cannot overlap a neighbour within the same lyric line");
    s.words[g] = { ...S, start_frame: M, end_frame: _ };
  } else throw new Error("Expected line, word or cue edit");
  return s.review_status = "draft", s;
}
function Tb(i, o, r, s = {}) {
  const m = Co(i), h = i.sample_rate, g = $n(Pa(r, h), 0, i.num_frames - 1, "Playhead"), S = new Set([...i.lines, ...i.words, ...i.cues].map((_) => _.id)), A = { line: "line", word: "word", cue: "cue" }[o];
  if (!A) throw new Error("Unknown timing track");
  let M;
  for (let _ = 1; _ <= 1e5 && (M = `${A}-edit-${_}`, !!S.has(M)); _++)
    ;
  if (S.has(M)) throw new Error("Too many events");
  if (o === "cue") {
    const { type: _, section: v } = Oo(s.type || "SECTION", s.section || "INTRO");
    m.cues.push({ id: M, frame: g, type: _, section: v }), m.cues.sort((j, U) => j.frame - U.frame);
  } else if (o === "line") {
    const _ = String(s.text || "").trim();
    if (!_) throw new Error("Type lyric text before adding a line");
    const v = i.lines.find((Q) => Q.start_frame > g), j = [...i.lines].reverse().find((Q) => Q.start_frame <= g);
    if (j && g < j.end_frame) throw new Error("Playhead is inside an existing line");
    const U = Math.min(i.num_frames, v?.start_frame ?? i.num_frames, g + Math.round(h * 2));
    if (U <= g) throw new Error("No room for a new line");
    m.lines.push({ id: M, start_frame: g, end_frame: U, text: _ }), m.lines.sort((Q, L) => Q.start_frame - L.start_frame);
  } else {
    const _ = m.lines.find((F) => F.id === s.lineId);
    if (!_) throw new Error("Select a lyric line before adding its word");
    const v = String(s.word || "").trim();
    if (!v) throw new Error("Type word text before adding a word");
    if (g < _.start_frame || g >= _.end_frame) throw new Error("Playhead must be within selected lyric line");
    const j = m.words.filter((F) => F.line_id === _.id), U = j.find((F) => F.start_frame > g), Q = [...j].reverse().find((F) => F.start_frame <= g);
    if (Q && Q.end_frame > g) throw new Error("Playhead is already within another word");
    const L = Math.min(_.end_frame, U?.start_frame ?? _.end_frame, g + Math.round(h * 0.25));
    if (L <= g) throw new Error("No room within the selected lyric line");
    m.words.push({ id: M, line_id: _.id, start_frame: g, end_frame: L, word: v }), m.words.sort((F, rt) => F.start_frame - rt.start_frame);
  }
  return m.review_status = "draft", m;
}
function Nb(i, o, r) {
  const s = Co(i), m = { line: "lines", word: "words", cue: "cues" }[o];
  if (!m) throw new Error("Invalid track");
  if (o === "line" && s.words.some((h) => h.line_id === r)) throw new Error("Delete or reassign words before deleting their line");
  return s[m] = s[m].filter((h) => h.id !== r), s.review_status = "draft", s;
}
class xb {
  constructor() {
    this.reset(null);
  }
  reset(o) {
    this.entries = [{ document: o, label: "Starting state", changes: [] }], this.index = 0, this.saved = o;
  }
  get current() {
    return this.entries[this.index].document;
  }
  get dirty() {
    return this.current !== this.saved;
  }
  get canUndo() {
    return this.index > 0;
  }
  get canRedo() {
    return this.index + 1 < this.entries.length;
  }
  record(o, r) {
    if (o === this.current) return !1;
    const s = Mb(this.current, o);
    return s.length ? (this.entries.splice(this.index + 1, 1 / 0, { document: o, label: r ?? s[0], changes: s }), this.entries.length > 61 && (this.entries.shift(), this.entries[0] = { document: this.entries[0].document, label: "Earliest retained state", changes: [] }), this.index = this.entries.length - 1, !0) : !1;
  }
  step(o) {
    return o !== -1 && o !== 1 || (o < 0 ? !this.canUndo : !this.canRedo) ? !1 : (this.index += o, !0);
  }
  markSaved(o) {
    this.entries[this.index].document = o, this.saved = o;
  }
}
const go = { lines: "Line", words: "Word", cues: "Cue" };
function Nc(i) {
  return i === void 0 ? "(absent)" : JSON.stringify(i);
}
function Mb(i, o) {
  const r = [];
  function s(m, h, g) {
    if (h !== g)
      if (h && g && typeof h == "object" && typeof g == "object" && !Array.isArray(h) && !Array.isArray(g))
        for (const S of /* @__PURE__ */ new Set([...Object.keys(h), ...Object.keys(g)]))
          s(m ? m + " · " + S : S, h[S], g[S]);
      else Nc(h) !== Nc(g) && r.push(m + ": " + Nc(h) + " → " + Nc(g));
  }
  for (const m of /* @__PURE__ */ new Set([...Object.keys(i), ...Object.keys(o)])) {
    if (!go[m]) {
      s(m, i[m], o[m]);
      continue;
    }
    const h = new Map(i[m].map((M) => [M.id, M])), g = new Map(o[m].map((M) => [M.id, M]));
    for (const M of /* @__PURE__ */ new Set([...h.keys(), ...g.keys()])) {
      const _ = h.get(M), v = g.get(M), j = v ?? _, U = j.text ?? j.word ?? j.section;
      s(go[m] + " " + M + (U ? " (" + U + ")" : ""), _, v);
    }
    const S = [...h.keys()].filter((M) => g.has(M)), A = [...g.keys()].filter((M) => h.has(M));
    s(go[m] + " order", S, A);
  }
  return r;
}
const xc = async (i, o = "GET", r = null, s = "") => {
  const m = await fetch(`/api/${i}/song-timing${s}`, {
    method: o,
    headers: r ? { "Content-Type": "application/json" } : void 0,
    body: r ? JSON.stringify(r) : void 0,
    cache: "no-store"
  }), h = await m.json();
  if (!m.ok) throw new Error(h.detail || `Timing edits HTTP ${m.status}`);
  return h;
}, y0 = (i, o) => i / o, Jn = (i, o) => `stemlab-${o.slice(0, 12)}-${i}`;
function Ob(i, o, r) {
  const s = new Blob([i], { type: r });
  return { url: URL.createObjectURL(s), name: o, mime: r, bytes: s.size };
}
function Cb(i) {
  const o = document.createElement("a");
  o.href = i.url, o.download = i.name, document.body.appendChild(o), o.click(), o.remove();
}
function zb(i, o, r, s = !0) {
  const [m, h] = D.useState(null), [g, S] = D.useState(!1), [A, M] = D.useState(null), [_, v] = D.useState(!1), [j, U] = D.useState(!1), [Q, L] = D.useState(!0), [F, rt] = D.useState("all"), [G, Z] = D.useState({ kind: "line", id: null }), [Ot, ct] = D.useState(""), [Yt, J] = D.useState(!1), [mt, Ft] = D.useState(0.15), [Vt, at] = D.useState(!1), [ot, st] = D.useState({ start: 0, end: 1 / 0 }), [St, qt] = D.useState(""), [Y, et] = D.useState(""), [I, gt] = D.useState("SECTION"), [dt, Bt] = D.useState("INTRO"), [Ct, W] = D.useState("lines"), [b, R] = D.useState("bundle"), [V, P] = D.useState(null), vt = D.useRef(null), yt = D.useRef(0), _t = D.useRef(null), $ = D.useRef(null), lt = D.useRef(i), Qt = D.useRef(!1);
  $.current || ($.current = new xb());
  const It = $.current, re = D.useCallback(() => {
    h(It.current), v(It.dirty);
  }, [It]), ae = D.useCallback(async (x = !1) => {
    if (!(!x && It.current && _ && !window.confirm("Discard unsaved song timing changes?")) && !Qt.current) {
      Qt.current = !0, U(!0);
      try {
        const K = await xc(i);
        if (!K.available) {
          ct(K.reason || "Waiting for exact source audio");
          return;
        }
        if (lt.current !== i) return;
        It.reset(K.document), re(), S(K.saved), M(K.revision), Z({ kind: "line", id: K.document.lines[0]?.id ?? null }), ct(K.warnings?.join(" · ") || "Song timing loaded · source evidence unchanged");
      } catch (K) {
        ct(K.message);
      } finally {
        lt.current === i && (Qt.current = !1, U(!1));
      }
    }
  }, [i, _]);
  D.useEffect(() => {
    if (!s) return;
    lt.current = i, Qt.current = !1, It.reset(null), h(null), M(null), v(!1), Z({ kind: "line", id: null }), ae(!0);
    const x = window.setInterval(() => {
      !It.current && !Qt.current && ae(!0);
    }, 5e3);
    return () => {
      window.clearInterval(x), lt.current = null;
    };
  }, [i]), D.useEffect(() => () => {
    V?.url && URL.revokeObjectURL(V.url);
  }, [V?.url]);
  const Rt = D.useCallback((x) => {
    try {
      const K = It.current;
      if (!K || Qt.current) return;
      const Tt = x(K);
      if (!It.record(Tt)) return;
      re(), ct("Unsaved song timing edits · original evidence preserved");
    } catch (K) {
      ct(K.message);
    }
  }, []), zt = D.useCallback((x) => Qt.current || !It.step(x) ? !1 : (re(), ct(x < 0 ? "Undid timing edit" : "Redid timing edit"), !0), [re, It]);
  D.useEffect(() => {
    if (!s || !Q) return;
    const x = (K) => {
      if (K.defaultPrevented || K.isComposing || K.altKey || K.ctrlKey === K.metaKey) return;
      const Tt = K.target;
      if (Tt instanceof HTMLElement) {
        if (Tt.isContentEditable || Tt.closest('textarea, input:not([type]), input[type="text"], input[type="number"], input[type="search"]')) return;
        const Ee = Tt.closest("dialog");
        if (Ee && Ee !== vt.current) return;
      }
      const Et = K.key.toLowerCase();
      Et === "z" && zt(K.shiftKey ? 1 : -1) && K.preventDefault(), Et === "y" && K.ctrlKey && !K.shiftKey && zt(1) && K.preventDefault();
    };
    return document.addEventListener("keydown", x), () => document.removeEventListener("keydown", x);
  }, [s, Q, zt]);
  const q = m?.sample_rate || 1, ut = m ? m.num_frames / q : Math.max(0, o), Nt = m?.lines.find((x) => x.id === (G.kind === "line" ? G.id : m?.words.find((K) => K.id === G.id)?.line_id)) ?? m?.lines[0] ?? null, ie = G.kind, Ht = m?.[ie === "line" ? "lines" : ie === "word" ? "words" : "cues"].find((x) => x.id === G.id) ?? null, xt = !!(r?.map?.beats?.length && r?.map?.source_audio?.sha256 === i), jl = r?.revision ?? null, tl = m?.clock_mode === "variable", wl = D.useMemo(() => m ? m.clock_mode === "variable" ? xt ? { ...r.map, mode: "variable" } : null : { mode: "fixed", bpm: m.fixed_clock.bpm, firstBeatSeconds: m.fixed_clock.first_beat_frame / q } : null, [m, xt, r?.map, q]), Oa = (x) => {
    Rt((K) => ({ ...K, clock_mode: x, beat_revision: x === "variable" ? jl : null, review_status: "draft" }));
  }, De = (x, K) => Rt((Tt) => ({ ...Tt, fixed_clock: { ...Tt.fixed_clock, [x]: K }, review_status: "draft" })), Ca = (x, K) => Rt((Tt) => Eb(Tt, x, K)), ol = (x) => Rt((K) => Tb(K, x, yt.current, {
    text: St,
    word: Y,
    lineId: Nt?.id,
    type: I,
    section: dt
  })), Fn = (x, K, Tt) => Rt((Et) => {
    if (!Tt.trim() || /\r|\n|[\x00-\x1f]/.test(Tt)) throw new Error("Text must be nonempty, without newlines");
    const Ee = x === "line" ? "lines" : "words", ge = x === "line" ? "text" : "word";
    return { ...Et, [Ee]: Et[Ee].map((Wn) => Wn.id === K ? { ...Wn, [ge]: Tt.trim() } : Wn), review_status: "draft" };
  }), $l = (x, K, Tt) => Rt((Et) => {
    const Ee = Oo(K, Tt);
    return { ...Et, cues: Et.cues.map((ge) => ge.id === x ? { ...ge, type: Ee.type, section: Ee.section } : ge), review_status: "draft" };
  }), w = async () => {
    if (m) {
      U(!0), Qt.current = !0;
      try {
        if (tl && (r?.dirty || !xt)) throw new Error("Save/reload the corrected beat map first; an enabled variable clock must refer to the current real beat map");
        const x = await xc(i, "PUT", { document: m, expected_revision: A });
        if (lt.current !== i) return;
        It.markSaved(x.document), re(), M(x.revision), S(!0), ct("Saved exact source-frame corrections · original canonical, cue and ASR files unchanged");
      } catch (x) {
        ct(x.message);
      } finally {
        lt.current === i && (U(!1), Qt.current = !1);
      }
    }
  }, it = async () => {
    if (m) {
      U(!0), Qt.current = !0;
      try {
        if (tl && (r?.dirty || !xt)) throw new Error("Save and verify the exact beat map before exporting variable-clock timing");
        const x = await xc(i, "POST", { document: m }, "/preview");
        if (b === "combined" && x.combined_lrc == null)
          throw new Error(x.combined_lrc_error || "Combined LRC is unavailable for these lyrics");
        const K = {
          bundle: [JSON.stringify(x, null, 2) + `
`, Jn("timing-bundle", i) + ".json", "application/json"],
          combined: [x.combined_lrc, Jn("line-and-word", i) + ".lrc", "text/plain;charset=utf-8"],
          lines: [x.line_lrc, Jn("lines", i) + ".lrc", "text/plain;charset=utf-8"],
          words: [x.word_tsv, Jn("words", i) + ".tsv", "text/tab-separated-values;charset=utf-8"],
          wordjson: [JSON.stringify(x.word_json, null, 2) + `
`, Jn("words", i) + ".json", "application/json"],
          cues: [x.cue_lrc, Jn("cues", i) + ".lrc", "text/plain;charset=utf-8"]
        }, Tt = Ob(...K[b]);
        P(Tt), Cb(Tt), ct(`Download started: ${Tt.name} (${Tt.bytes.toLocaleString()} bytes) · use the ready link below if the browser hid or blocked the automatic download`);
      } catch (x) {
        ct(x.message);
      } finally {
        lt.current === i && (U(!1), Qt.current = !1);
      }
    }
  }, At = async (x) => {
    const K = x.target.files?.[0];
    if (x.target.value = "", !K || !m) return;
    if (K.size > 1048576) {
      ct("Timing import limited to 1 MiB");
      return;
    }
    const Tt = K.name.split(".").at(-1).toLowerCase();
    U(!0), Qt.current = !0;
    try {
      const Et = await xc(i, "POST", { document: m, kind: Ct, format: Tt, text: await K.text() }, "/import");
      if (lt.current !== i) return;
      It.record(Et.document, `Imported ${K.name}`), re(), Ct === "combined" ? (Z({ kind: "line", id: Et.document.lines[0]?.id ?? null }), rt("all"), R("combined"), ct(`Imported ${Et.document.lines.length} lines and ${Et.document.words.length} words. Use Save source-frame corrections to keep this draft.`)) : ct(`Imported ${Ct} for review; not saved until Save corrections`);
    } catch (Et) {
      ct(Et.message);
    } finally {
      lt.current === i && (U(!1), Qt.current = !1);
    }
  }, Ae = (x) => {
    const K = x.start_frame ?? x.frame, Tt = x.end_frame ?? K;
    return K / q <= ot.end + 0.01 && Tt / q >= ot.start - 0.01;
  }, ne = D.useMemo(() => Sb(m), [m]), Zt = D.useMemo(() => new Map(ne.map((x) => [x.toId, x.severity])), [ne]), je = (x, K) => ({
    id: x.id,
    label: K === "cue" ? `[${x.type}: ${x.section}]` : K === "word" ? x.word : x.text,
    ...K === "cue" ? { type: x.type, section: x.section } : {},
    start: y0(x.start_frame ?? x.frame, q),
    ...K === "cue" ? {} : { end: y0(x.end_frame, q) },
    ...K === "word" ? { parentId: x.line_id, className: Zt.has(x.id) ? `stemlab-short-transition-${Zt.get(x.id)}` : "" } : {}
  }), ve = m?.lines || [], kl = F === "all" ? m?.words || [] : (m?.words || []).filter((x) => x.line_id === Nt?.id), Fl = (x, K, Tt = null) => ({
    id: `timing:${x}`,
    kind: `timing-${x}`,
    title: x === "line" ? "Lyric lines · editable" : x === "word" ? F === "all" ? "Words · all lyrics" : `Words · ${Nt?.text || "select a line"}` : "Cue sections · editable",
    meta: `${K.length} ${x} events · drag or arrow to adjust · ${wl?.mode || "no clock"} match`,
    height: x === "word" ? 88 : 94,
    content: {
      type: "timing",
      kind: x,
      clock: wl,
      editable: !0,
      snap: Yt,
      toleranceSeconds: mt,
      items: K.filter(Ae).slice(0, 1600).map((Et) => je(Et, x)),
      parents: Tt ? Tt.map((Et) => ({ id: Et.id, start: Et.start_frame / q, end: Et.end_frame / q })) : void 0,
      selectedId: G.kind === x ? G.id : null,
      onSelect: (Et) => Z({ kind: x, id: Et }),
      onEdit: (Et) => Ca(x, Et)
    }
  }), Rc = m && Q ? [
    Fl("line", ve),
    Fl("word", kl, ve),
    Fl("cue", m.cues)
  ] : [], Wu = /* @__PURE__ */ d.jsxs("section", { className: "stemlab-timing-panel", "aria-label": "Editable lyric, word and cue timing", children: [
    /* @__PURE__ */ d.jsxs("header", { children: [
      /* @__PURE__ */ d.jsx("strong", { children: "Lyric timing audition & correction" }),
      /* @__PURE__ */ d.jsx("span", { children: m ? `${m.lines.length} lines · ${m.words.length} words · ${m.cues.length} cues · ${_ ? "unsaved" : "saved/seeded"}` : "Awaiting master" }),
      /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => L((x) => !x), children: Q ? "Hide timing editor" : "Show timing editor" })
    ] }),
    Q && m && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      /* @__PURE__ */ d.jsx("p", { children: "All words are visible by default. Switch to the selected line for a less crowded editing view. Line, word and cue edits are kept in a separate source-bound document. Cue names must follow the established [SECTION: VERSE 1] / [DROP: CHORUS 1] convention." }),
      /* @__PURE__ */ d.jsxs("div", { className: "stemlab-timing-fields", children: [
        /* @__PURE__ */ d.jsxs("label", { children: [
          "Timing clock ",
          /* @__PURE__ */ d.jsxs("select", { "aria-label": "Timing clock", value: m.clock_mode, onChange: (x) => Oa(x.target.value), children: [
            /* @__PURE__ */ d.jsx("option", { value: "fixed", children: "Fixed BPM + Beat 1 offset" }),
            /* @__PURE__ */ d.jsx("option", { value: "variable", disabled: !xt, children: "Corrected variable BPM beat map" })
          ] })
        ] }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          "Fixed BPM ",
          /* @__PURE__ */ d.jsx(
            "input",
            {
              type: "number",
              min: "20",
              max: "400",
              step: ".001",
              value: m.fixed_clock.bpm,
              onChange: (x) => De("bpm", Number(x.target.value))
            }
          )
        ] }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          "Fixed Beat 1 (seconds) ",
          /* @__PURE__ */ d.jsx(
            "input",
            {
              type: "number",
              min: "0",
              max: ut,
              step: ".001",
              value: m.fixed_clock.first_beat_frame / q,
              onChange: (x) => De("first_beat_frame", Pa(x.target.value, q))
            }
          )
        ] }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          /* @__PURE__ */ d.jsx("input", { type: "checkbox", checked: Yt, onChange: (x) => J(x.target.checked) }),
          "Snap near real/fixed beats"
        ] }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          "Snap tolerance (ms) ",
          /* @__PURE__ */ d.jsx(
            "input",
            {
              type: "number",
              min: "0",
              max: "1000",
              step: "10",
              value: Math.round(mt * 1e3),
              onChange: (x) => Ft(Math.max(0, Math.min(1, Number(x.target.value) / 1e3)))
            }
          )
        ] }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          /* @__PURE__ */ d.jsx("input", { type: "checkbox", checked: Vt, onChange: (x) => at(x.target.checked) }),
          "Beat grid overlay"
        ] }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          "Word lane ",
          /* @__PURE__ */ d.jsxs("select", { "aria-label": "Word lane scope", value: F, onChange: (x) => rt(x.target.value), children: [
            /* @__PURE__ */ d.jsx("option", { value: "all", children: "All words" }),
            /* @__PURE__ */ d.jsx("option", { value: "selected", children: "Selected line only" })
          ] })
        ] })
      ] }),
      ne.length > 0 && /* @__PURE__ */ d.jsxs("details", { className: "stemlab-timing-diagnostics", open: !0, children: [
        /* @__PURE__ */ d.jsxs("summary", { children: [
          ne.length,
          " unusually short word transition",
          ne.length === 1 ? "" : "s",
          " to audition"
        ] }),
        /* @__PURE__ */ d.jsx("p", { children: "Orange is below five 16th-beat ticks; red is below three. These are review flags, not automatic timing changes." }),
        /* @__PURE__ */ d.jsx("ul", { children: ne.map((x) => /* @__PURE__ */ d.jsxs("li", { children: [
          /* @__PURE__ */ d.jsxs("button", { type: "button", onClick: () => {
            Z({ kind: "word", id: x.toId }), rt("selected");
          }, children: [
            x.line,
            ": ",
            x.fromWord,
            " → ",
            x.toWord
          ] }),
          " ",
          /* @__PURE__ */ d.jsx("strong", { children: x.severity }),
          " · ",
          x.ticks.toFixed(2),
          " ticks · ",
          x.seconds.toFixed(3),
          "s"
        ] }, `${x.fromId}:${x.toId}`)) })
      ] }),
      tl && !xt && /* @__PURE__ */ d.jsx("p", { role: "alert", children: "Variable BPM is selected but its source-bound beat map is unavailable; no silent fixed-BPM downgrade." }),
      tl && r?.dirty && /* @__PURE__ */ d.jsx("p", { role: "alert", children: "Save the beat-map corrections before saving/exporting lyric and cue timing changes." }),
      tl && xt && m.beat_revision !== jl && /* @__PURE__ */ d.jsxs("p", { role: "alert", children: [
        "The saved beat-map revision has changed. Review its timing, then explicitly rebind these lyrics and cues to that revision. ",
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: r.dirty, onClick: () => Rt((x) => ({ ...x, beat_revision: jl, review_status: "draft" })), children: "Rebind to reviewed beat-map revision" })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "stemlab-timing-fields", children: [
        /* @__PURE__ */ d.jsxs("label", { children: [
          "Selected line ",
          /* @__PURE__ */ d.jsxs("select", { "aria-label": "Selected lyric line", value: Nt?.id || "", onChange: (x) => Z({ kind: "line", id: x.target.value }), children: [
            /* @__PURE__ */ d.jsx("option", { value: "", children: "Choose line" }),
            m.lines.map((x) => /* @__PURE__ */ d.jsx("option", { value: x.id, children: x.text.slice(0, 75) }, x.id))
          ] })
        ] }),
        Ht && ie !== "cue" && /* @__PURE__ */ d.jsxs("label", { children: [
          ie === "line" ? "Line text" : "Word text",
          /* @__PURE__ */ d.jsx(
            "input",
            {
              "aria-label": "Selected text",
              value: ie === "line" ? Ht.text : Ht.word,
              onChange: (x) => Fn(ie, Ht.id, x.target.value)
            }
          )
        ] }),
        Ht && ie === "cue" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
          /* @__PURE__ */ d.jsxs("label", { children: [
            "Cue type ",
            /* @__PURE__ */ d.jsx("select", { value: Ht.type, onChange: (x) => $l(Ht.id, x.target.value, Ht.section), children: To.map((x) => /* @__PURE__ */ d.jsx("option", { value: x, children: x }, x)) })
          ] }),
          /* @__PURE__ */ d.jsxs("label", { children: [
            "Standard section ",
            /* @__PURE__ */ d.jsx(
              "select",
              {
                value: Ju.find((x) => Ht.section === x || Ht.section.startsWith(x + " ")) || "INTRO",
                onChange: (x) => $l(Ht.id, Ht.type, x.target.value),
                children: Ju.map((x) => /* @__PURE__ */ d.jsx("option", { value: x, children: x }, x))
              }
            )
          ] }),
          /* @__PURE__ */ d.jsxs("label", { children: [
            "Section number / suffix ",
            /* @__PURE__ */ d.jsxs(
              "select",
              {
                "aria-label": "Cue section suffix",
                value: Ht.section.match(/ (\d+|A|B|FINAL)$/)?.[1] || "",
                onChange: (x) => {
                  const K = Ju.find((Tt) => Ht.section === Tt || Ht.section.startsWith(Tt + " ")) || "INTRO";
                  $l(Ht.id, Ht.type, K + (x.target.value ? " " + x.target.value : ""));
                },
                children: [
                  /* @__PURE__ */ d.jsx("option", { value: "", children: "None" }),
                  Array.from({ length: 64 }, (x, K) => String(K + 1)).concat(["A", "B", "FINAL"]).map((x) => /* @__PURE__ */ d.jsx("option", { value: x, children: x }, x))
                ]
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "stemlab-timing-fields", children: [
        /* @__PURE__ */ d.jsxs("label", { children: [
          "New line text ",
          /* @__PURE__ */ d.jsx("input", { value: St, placeholder: "Lyrics line", onChange: (x) => qt(x.target.value) })
        ] }),
        /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => ol("line"), children: "Add line at playhead" }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          "New word ",
          /* @__PURE__ */ d.jsx("input", { value: Y, placeholder: "Single word", onChange: (x) => et(x.target.value) })
        ] }),
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: !Nt, onClick: () => ol("word"), children: "Add word inside selected line" })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "stemlab-timing-fields", children: [
        /* @__PURE__ */ d.jsxs("label", { children: [
          "New cue type ",
          /* @__PURE__ */ d.jsx("select", { value: I, onChange: (x) => gt(x.target.value), children: To.map((x) => /* @__PURE__ */ d.jsx("option", { children: x }, x)) })
        ] }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          "Section ",
          /* @__PURE__ */ d.jsx("select", { value: dt, onChange: (x) => Bt(x.target.value), children: Ju.map((x) => /* @__PURE__ */ d.jsx("option", { children: x }, x)) })
        ] }),
        /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => ol("cue"), children: "Add cue at playhead" }),
        /* @__PURE__ */ d.jsxs("button", { type: "button", disabled: !Ht, onClick: () => Rt((x) => Nb(x, ie, G.id)), children: [
          "Delete selected ",
          ie
        ] }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          /* @__PURE__ */ d.jsx("input", { type: "checkbox", checked: m.review_status === "artist_confirmed", onChange: (x) => Rt((K) => ({ ...K, review_status: x.target.checked ? "artist_confirmed" : "draft" })) }),
          "Artist-reviewed timing"
        ] })
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "stemlab-timing-actions", children: [
        /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => vt.current.showModal(), children: "Show edit history" }),
        /* @__PURE__ */ d.jsxs("dialog", { ref: vt, "aria-label": "Timing edit history", className: "stemlab-history", children: [
          /* @__PURE__ */ d.jsx("h3", { children: "Timing edit history" }),
          /* @__PURE__ */ d.jsx("ol", { children: It.entries.map((x, K) => /* @__PURE__ */ d.jsxs("li", { "aria-current": K === It.index ? "step" : void 0, children: [
            /* @__PURE__ */ d.jsx("strong", { children: x.label }),
            K === It.index ? " · Current step" : "",
            x.document === It.saved ? " · Saved or loaded state" : "",
            x.changes.length > 0 && /* @__PURE__ */ d.jsxs("details", { children: [
              /* @__PURE__ */ d.jsxs("summary", { children: [
                "Changed fields (",
                x.changes.length,
                ")"
              ] }),
              /* @__PURE__ */ d.jsx("ul", { children: x.changes.map((Tt, Et) => /* @__PURE__ */ d.jsx("li", { children: Tt }, Et)) })
            ] })
          ] }, K)) }),
          /* @__PURE__ */ d.jsx("button", { type: "button", autoFocus: !0, onClick: () => vt.current.close(), children: "Close history" })
        ] }),
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: j || !It.canUndo, "aria-keyshortcuts": "Control+Z Meta+Z", onClick: () => zt(-1), children: "Undo timing edit" }),
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: j || !It.canRedo, "aria-keyshortcuts": "Control+Y Control+Shift+Z Meta+Shift+Z", onClick: () => zt(1), children: "Redo timing edit" }),
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: j || !_, onClick: w, children: "Save source-frame corrections" }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          "Export format ",
          /* @__PURE__ */ d.jsxs("select", { value: b, onChange: (x) => R(x.target.value), children: [
            /* @__PURE__ */ d.jsx("option", { value: "bundle", children: "Complete JSON bundle" }),
            /* @__PURE__ */ d.jsx("option", { value: "combined", children: "Combined line and word LRC" }),
            /* @__PURE__ */ d.jsx("option", { value: "lines", children: "Line LRC" }),
            /* @__PURE__ */ d.jsx("option", { value: "words", children: "Word TSV" }),
            /* @__PURE__ */ d.jsx("option", { value: "wordjson", children: "Word JSON" }),
            /* @__PURE__ */ d.jsx("option", { value: "cues", children: "Named cue LRC" })
          ] })
        ] }),
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: j, onClick: it, children: "Download selected format" }),
        V && /* @__PURE__ */ d.jsxs("a", { className: "stemlab-download-ready", href: V.url, download: V.name, children: [
          "Download ready: ",
          V.name
        ] }),
        /* @__PURE__ */ d.jsxs("label", { children: [
          "Import track ",
          /* @__PURE__ */ d.jsxs("select", { value: Ct, onChange: (x) => W(x.target.value), children: [
            /* @__PURE__ */ d.jsx("option", { value: "lines", children: "Per-line LRC" }),
            /* @__PURE__ */ d.jsx("option", { value: "combined", children: "Combined line and word LRC" }),
            /* @__PURE__ */ d.jsx("option", { value: "words", children: "Per-word LRC/TSV/JSON" }),
            /* @__PURE__ */ d.jsx("option", { value: "cues", children: "Section-cue LRC" })
          ] })
        ] }),
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: j, onClick: () => _t.current?.click(), children: "Choose timing file" }),
        /* @__PURE__ */ d.jsx("input", { ref: _t, type: "file", hidden: !0, accept: Ct === "words" ? ".lrc,.tsv,.json" : Ct === "combined" ? ".lrc,.alrc" : ".lrc", onChange: At }),
        /* @__PURE__ */ d.jsx("button", { type: "button", disabled: j, onClick: () => ae(), children: "Reload saved" })
      ] }),
      /* @__PURE__ */ d.jsx("small", { children: "Word positions must stay inside their lyric line. An off-grid word/cue is preserved until you explicitly drag or enable nearby-beat snapping. Pips=64/beat, DanceMoves ticks=16/beat. LRC/TSV exports round timestamps; the JSON retains native frames." })
    ] }),
    Q && !m && /* @__PURE__ */ d.jsx("p", { children: "Waiting for decoded source audio; no lyric or cue times are invented." }),
    Ot && /* @__PURE__ */ d.jsx("output", { role: "status", className: "stemlab-timing-status", children: Ot })
  ] });
  return {
    clock: wl,
    lanes: Rc,
    panel: Wu,
    gridVisible: Vt,
    lyricItems: m ? ve.map((x) => je(x, "line")) : null,
    lyricWords: m ? tb(m) : null,
    onWindowChange: st,
    onTimeChange: (x) => {
      yt.current = x;
    }
  };
}
function Ab(i, o) {
  if (!i || i.schema !== "stemlab.loops.v1") return [];
  const r = i.sample_rate;
  return !Number.isSafeInteger(r) || r <= 0 ? [] : (i.loops || []).flatMap((s) => {
    if (!/^(verse|chorus)-\d+-\d+$/.test(s.id) || !Number.isSafeInteger(s.start_sample) || !Number.isSafeInteger(s.end_sample) || s.start_sample < 0 || s.end_sample <= s.start_sample || s.end_sample > i.source_frames) return [];
    const m = encodeURIComponent(`${i.source_sha256}:${s.start_sample}:${s.end_sample}`);
    return [{
      id: s.id,
      label: `${s.section_label} · ${s.bars} bar${s.bars === 1 ? "" : "s"}`,
      startSample: s.start_sample,
      endSample: s.end_sample,
      sampleRate: r,
      // Exact native-rate PCM excerpt, computed read-only whether or not --export-loops was used.
      audioSrc: `/api/${o}/loops/${encodeURIComponent(s.id)}/audio?v=${m}`,
      downloadUrl: s.file && /^audio\/[a-zA-Z0-9._-]+\.wav$/.test(s.file) ? `/${o}/deep/loops/${s.file.split("/").map(encodeURIComponent).join("/")}` : void 0
    }];
  });
}
function jb(i) {
  const [o, r] = D.useState({ report: null, error: "" });
  D.useEffect(() => {
    let m = !0, h, g = "";
    const S = new AbortController();
    r({ report: null, error: "" });
    const A = async () => {
      try {
        const M = await fetch(`/${i}/deep/loops/loops.json`, {
          cache: "no-store",
          signal: S.signal
        });
        if (!m) return;
        if (M.status === 404)
          g = "", r({ report: null, error: "" });
        else {
          if (!M.ok) throw new Error(`Loop report: HTTP ${M.status}`);
          const _ = await M.json();
          if (_.schema === "stemlab.loop-availability.v1" && _.status === "not-analysed") {
            r({ report: null, error: "", note: _.reason });
            return;
          }
          if (_.schema !== "stemlab.loops.v1") throw new Error("Unsupported loop report schema");
          const v = JSON.stringify(_);
          m && v !== g && (r({ report: _, error: "" }), g = v);
        }
      } catch (M) {
        m && M.name !== "AbortError" && (g = "", r({ report: null, error: M.message }));
      } finally {
        m && (h = window.setTimeout(A, 2500));
      }
    };
    return A(), () => {
      m = !1, S.abort(), window.clearTimeout(h);
    };
  }, [i]);
  const s = D.useMemo(() => Ab(o.report, i), [o.report, i]);
  return { ...o, loops: s };
}
function wb({ state: i, hash: o }) {
  const r = i.report;
  return i.error ? /* @__PURE__ */ d.jsx("p", { role: "alert", className: "stemlab-loop-summary", children: i.error }) : i.note ? /* @__PURE__ */ d.jsx("p", { className: "stemlab-loop-summary", children: i.note }) : r ? /* @__PURE__ */ d.jsxs("details", { className: "stemlab-loop-summary", open: r.unresolved_sections.length > 0, children: [
    /* @__PURE__ */ d.jsxs("summary", { children: [
      r.loop_count,
      " loop(s) · ",
      r.unresolved_sections.length,
      " unresolved section(s) · ",
      /* @__PURE__ */ d.jsx("a", { href: `/${o}/deep/loops/loops.json`, target: "_blank", rel: "noopener", children: "Sample report" })
    ] }),
    /* @__PURE__ */ d.jsx("p", { children: "Choose a loop region or use the Loop selector, tick Enable loop, then press Play. Previewing writes no files." }),
    r.unresolved_sections.map((s) => /* @__PURE__ */ d.jsxs("p", { children: [
      /* @__PURE__ */ d.jsxs("strong", { children: [
        s.label,
        ":"
      ] }),
      " ",
      s.reason
    ] }, s.index))
  ] }) : /* @__PURE__ */ d.jsxs("p", { className: "stemlab-loop-summary", children: [
    "No loop report yet. New analyses discover loops automatically; for existing results run ",
    /* @__PURE__ */ d.jsx("code", { children: "stemlab loops RESULTS_DIR" }),
    "."
  ] });
}
const Re = (i) => document.querySelector(i), Rb = Re("#uploadView"), zo = Re("#timelineView"), tn = Re("#dropZone"), Fu = Re("#fileInput"), O0 = Re("#chooseButton"), C0 = Re("#uploadProgressWrap"), Cc = Re("#uploadProgress"), zc = Re("#uploadLabel"), Ta = Re("#connectionBadge"), z0 = Re("#canonicalBpm"), A0 = Re("#canonicalLyrics"), j0 = Re("#canonicalTiming"), No = Re("#knownInfoStatus"), Db = Re("#loadArcadiansReference"), Ub = Re("#loadArcadiansHero"), Bb = Array.from(zo.children), Ao = document.createElement("div");
Ao.id = "timelineRoot";
zo.replaceChildren(Ao);
for (const i of Bb) i.remove();
const Hb = Ry.createRoot(Ao), Lb = /* @__PURE__ */ new Set(["wav", "flac", "mp3", "ogg", "opus", "m4a", "aif", "aiff"]);
let xo = {};
function Yb(i) {
  const o = String(i).split("/").pop() || "", r = o.lastIndexOf(".");
  return r >= 0 ? o.slice(r + 1).toLowerCase() : "";
}
function yl(i) {
  return String(i).replace(/^stems\//, "").replace(/^spectrograms\//, "").replace(/^vamp\/data\//, "Vamp · ").replace(/^beats\//, "Beats · ").replace(/^speech\//, "Speech · ").replace(/^deep\//, "Deep · ").replace(/[_-]+/g, " ");
}
function wc(i, o) {
  return `/${i}/${o.split("/").map(encodeURIComponent).join("/")}`;
}
function Ac(i, o, r = "Generated analysis artifact") {
  return { type: "artifact", note: r, href: o === "__source__" ? `/api/${i}/source` : wc(i, o) };
}
async function Pe(i, o) {
  const r = await fetch(wc(i, o), { cache: "no-store" });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}
function bl(i, o = 2, r = "") {
  const s = Number(i);
  return Number.isFinite(s) ? `${s.toFixed(o)}${r}` : "—";
}
function Ia(i, o, r, s, m = "feature") {
  const h = s.filter(([, g]) => g != null && g !== "");
  return {
    id: i,
    title: o,
    meta: r,
    kind: m,
    content: {
      type: "summary",
      items: (h.length ? h : [["status", "analysis available"]]).map(([g, S]) => ({ label: g, value: S }))
    }
  };
}
function jc(i) {
  return (i || []).flatMap((o) => {
    const r = Number(o.start);
    if (!Number.isFinite(r)) return [];
    const s = Number(o.end);
    return [{
      start: r,
      end: Number.isFinite(s) && s > r ? s : r + 0.5,
      label: o.label || o.text || o.values?.[0] || ""
    }];
  });
}
function qb(i) {
  const o = Array.isArray(i.events) ? i.events : [];
  switch (String(i.kind || "")) {
    case "curve":
      return { type: "curve", points: o.flatMap((r) => {
        const s = Number(r.start), m = Number(r.values?.[0]);
        return Number.isFinite(s) && Number.isFinite(m) && m > 0 ? [{ time: s, value: m }] : [];
      }) };
    case "matrix":
      return { type: "matrix", rows: o.map((r) => r.values || []).filter((r) => r.length) };
    case "notes":
      return { type: "notes", items: o.flatMap((r) => {
        const s = Number(r.values?.[0]), m = Number(r.start);
        if (!Number.isFinite(s) || s <= 0 || !Number.isFinite(m)) return [];
        const h = Number(r.end);
        return [{ start: m, end: Number.isFinite(h) && h > m ? h : m + 0.12, value: s, label: r.label }];
      }) };
    case "segments":
      return { type: "blocks", items: jc(o) };
    case "events":
      return { type: "markers", items: o.flatMap((r) => Number.isFinite(Number(r.start)) ? [{ time: Number(r.start) }] : []) };
    default:
      return { type: "artifact", note: o[0]?.label || o[0]?.values?.join(", ") || i.title || "analysis" };
  }
}
async function w0(i, o, r, s, m) {
  const h = new URLSearchParams({ path: m, points: "12000" }), g = await fetch(`/api/${i}/waveform?${h}`);
  if (!g.ok) return { id: o, title: r, meta: s, kind: "artifact", content: Ac(i, m, `waveform unavailable (${g.status})`) };
  const S = await g.json();
  return {
    id: o,
    title: r,
    meta: s,
    kind: "waveform",
    content: { type: "waveform", min: S.min || [], max: S.max || [] },
    duration: Number(S.duration_seconds) || 0,
    audioSrc: m === "__source__" ? `/api/${i}/source` : wc(i, m)
  };
}
async function Gb(i, o) {
  const r = o.path, s = `file:${r}`, m = Yb(r);
  if (r === "canonical.json" || r.startsWith("deep/loops/")) return null;
  if (Lb.has(m)) return w0(i, s, yl(r), "audio waveform", r);
  if (r.startsWith("spectrograms/") && m === "npz") {
    const h = new URLSearchParams({ path: r, max_width: "8192", max_height: "768" });
    return { id: s, title: yl(r), meta: "spectrogram data · exact song timeline", kind: "spectrogram", content: { type: "image", src: `/api/${i}/spectrogram?${h}`, alt: `${yl(r)} spectrogram` } };
  }
  if (r.startsWith("spectrograms/") && m === "png")
    return { id: s, title: yl(r), meta: "rendered spectrogram PNG", kind: "image", content: { type: "image", src: wc(i, r), alt: `${yl(r)} rendered spectrogram` } };
  try {
    if (r === "analysis.json") {
      const h = await Pe(i, r);
      return {
        id: s,
        title: yl(r),
        meta: "analysis provenance",
        kind: "artifact",
        sourceMap: h.spectrograms || [],
        content: Ac(i, r)
      };
    }
    if (r.startsWith("deep/midi/") && r.endsWith("/notes.json")) {
      const h = await Pe(i, r);
      return {
        id: s,
        title: `MIDI · ${h.source_stem || yl(r)}`,
        meta: `${h.model_title || h.model || "Transcription"} · ${h.note_count || 0} inferred notes · original audio clock`,
        kind: "midi-notes",
        content: { type: "notes", items: (h.notes || []).map((g) => ({
          start: g.start,
          end: g.end,
          value: g.midi_pitch,
          label: `MIDI ${g.midi_pitch} · velocity ${g.velocity}`
        })) }
      };
    }
    if (r.startsWith("beats/") && m === "json") {
      const h = await Pe(i, r), g = new Set((h.downbeats || []).map((S) => Number(S).toFixed(3)));
      return { id: s, title: yl(r), meta: "beat / downbeat events", kind: "events", content: { type: "markers", items: (h.beats || []).flatMap((S) => {
        const A = Number(S);
        return Number.isFinite(A) ? [{ time: A, emphasis: g.has(A.toFixed(3)), label: g.has(A.toFixed(3)) ? "Downbeat" : "Beat" }] : [];
      }) } };
    }
    if (r.startsWith("vamp/data/") && m === "json") {
      const h = await Pe(i, r);
      return { id: s, title: yl(r), meta: "Vamp feature analysis", kind: "feature", content: qb(h) };
    }
    if (r === "speech/whisper.json") {
      const h = await Pe(i, r);
      return { id: s, title: "Speech · Whisper words", meta: "word-aligned transcript", kind: "words", content: { type: "blocks", items: (h.words || []).flatMap((g) => {
        const S = Number(g.start), A = Number(g.end);
        return Number.isFinite(S) ? [{ start: S, end: Number.isFinite(A) ? Math.max(S + 0.03, A) : S + 0.03, label: String(g.word || "").trim() }] : [];
      }) } };
    }
    if (r === "deep/structure/structure.json" || r === "deep/song_map/song_map.json") {
      const h = await Pe(i, r), g = r.includes("song_map");
      return { id: s, title: g ? "Deep · song map" : "Deep · functional structure", meta: g ? "section-level sonic / rhythm / harmony / lyric fusion" : "All-In-One · functional song sections", kind: "deep-structure", content: { type: "blocks", items: jc(g ? h.sections : h.segments) } };
    }
    if (r === "deep/harmony/harmony.json") {
      const h = await Pe(i, r), g = h.chords?.collapsed_progression || [];
      return g.length ? { id: s, title: "Deep · harmony", meta: "collapsed chord progression + key evidence", kind: "deep-harmony", content: { type: "blocks", items: jc(g) } } : Ia(s, "Deep · harmony", "collapsed chord progression + key evidence", [["key", h.vamp_key || h.independent_key_candidates_from_nnls_chroma?.[0]?.key || "—"], ["tuning", h.tuning_hz ? `${Number(h.tuning_hz).toFixed(1)} Hz` : "—"]], "deep-harmony");
    }
    if (r === "deep/lyrics/lyrics.json") {
      const h = await Pe(i, r), g = (h.lines || []).filter((S) => Number.isFinite(Number(S.start)) && Number.isFinite(Number(S.end)));
      return g.length ? { id: s, title: "Deep · rhyme & prosody", meta: "phonetic rhyme, repetition and delivery", kind: "deep-lyrics", content: { type: "blocks", items: jc(g) } } : Ia(s, "Deep · rhyme & prosody", "phonetic rhyme, repetition and delivery", [["rhyme scheme", h.rhyme?.scheme || "—"], ["lines", h.line_count ?? "—"], ["words", h.word_count ?? "—"]], "deep-lyrics");
    }
    if (r === "deep/sonic/sonic.json") {
      const h = await Pe(i, r);
      return Ia(s, "Deep · sonic profile", "loudness · dynamics · timbre · stereo", [["LUFS", bl(h.loudness?.integrated_lufs_bs1770, 1)], ["crest", bl(h.loudness?.crest_factor_db, 1, " dB")], ["RMS range", bl(h.loudness?.short_term_rms_range_db_p95_p10, 1, " dB")], ["centroid", bl(h.timbre?.spectral_centroid_hz_mean, 0, " Hz")], ["stereo corr", bl(h.stereo?.left_right_correlation, 2)]]);
    }
    if (r === "deep/rhythm/rhythm.json") {
      const h = await Pe(i, r);
      return Ia(s, "Deep · groove", "meter · stability · swing · syncopation evidence", [["tempo", bl(h.tempo?.median_bpm, 2, " BPM")], ["meter", h.meter?.estimated_beats_per_bar ? `${h.meter.estimated_beats_per_bar}/4-ish` : "—"], ["swing", bl(h.groove?.swing_ratio_long_to_short, 2, ":1")], ["offbeat energy", bl(h.groove?.offbeat_onset_energy_ratio, 3)], ["onsets/s", bl(h.groove?.onset_density_per_second, 2)]]);
    }
    if (r === "deep/semantic_text/semantic_text.json") {
      const h = await Pe(i, r);
      return Ia(s, "Deep · lyric semantics", "sentence embedding theme similarities · not probabilities", (h.theme_similarity || []).slice(0, 7).map((g) => [g.theme, bl(g.similarity, 3)]));
    }
    if (r === "deep/semantic_audio/semantic_audio.json") {
      const h = await Pe(i, r), g = Object.entries(h.prompt_sets || {}).flatMap(([S, A]) => (A || []).slice(0, 2).map((M) => [`${S}: ${M.prompt}`, bl(M.similarity, 3)]));
      return Ia(s, "Deep · audio semantics", "MuQ-MuLan zero-shot similarities · CC-BY-NC weights", g);
    }
    if (r === "deep/summary.json") {
      const h = await Pe(i, r), g = Object.entries(h.analyses || {}).map(([S, A]) => [S, A.available ? "ready" : "unavailable"]);
      return (h.errors || []).length && g.push(["errors", h.errors.length]), Ia(s, "Deep · analysis summary", "cross-domain action inventory", g);
    }
  } catch (h) {
    return { id: s, title: yl(r), meta: "analysis artifact", kind: "artifact", content: Ac(i, r, h.message) };
  }
  return { id: s, title: yl(r), meta: `${m || "file"} · ${Number(o.bytes || 0).toLocaleString()} bytes`, kind: "artifact", content: Ac(i, r) };
}
function Xb(i) {
  const o = [];
  i?.lyrics && o.push({ id: "canonical:lyrics", title: "Canonical lyrics", meta: "known reference text", kind: "canonical-lyrics", height: 104, content: { type: "text", text: i.lyrics } });
  const r = Array.isArray(i?.lyric_timing) ? i.lyric_timing : [];
  return r.length && o.push({ id: "canonical:timing", title: "Canonical lyric timing", meta: `${r.length} timed lyric event${r.length === 1 ? "" : "s"}`, kind: "canonical-timing", height: 104, content: { type: "blocks", items: r.flatMap((s) => {
    const m = Number(s.start), h = Number(s.end);
    return Number.isFinite(m) && m >= 0 ? [{ start: m, end: Number.isFinite(h) && h > m ? h : m + 0.75, label: String(s.text || ""), className: "stemlab-canonical-lyric" }] : [];
  }) } }), { lanes: o };
}
function Vb({ lines: i }) {
  return /* @__PURE__ */ d.jsxs("details", { open: !0, className: "stemlab-log", children: [
    /* @__PURE__ */ d.jsx("summary", { children: "Analysis log" }),
    /* @__PURE__ */ d.jsx("div", { className: "log", children: i.map((o, r) => /* @__PURE__ */ d.jsxs("div", { className: o.stream === "stderr" ? "stderr" : "stdout", children: [
      "[",
      o.stream,
      "] ",
      o.text
    ] }, r)) })
  ] });
}
function Qb({ hash: i, filename: o }) {
  const r = jb(i), [s, m] = D.useState([]), [h, g] = D.useState("__source__"), [S, A] = D.useState(0), M = !window.__stemlabStatic, _ = pb(i, S, M), v = zb(i, S, _, M), [j, U] = D.useState({ state: "submitted" }), [Q, L] = D.useState({ bpm: null, lyrics: null, lyric_timing: [] }), [F, rt] = D.useState(null), [G, Z] = D.useState("canonical"), [Ot, ct] = D.useState("consensus"), [Yt, J] = D.useState([]), mt = D.useRef(/* @__PURE__ */ new Set()), Ft = D.useCallback((W, b) => {
    b && J((R) => [...R.slice(-799), { stream: W === "stderr" ? "stderr" : "stdout", text: b }]);
  }, []), Vt = D.useCallback(async (W) => {
    if (!W?.path || mt.current.has(W.path)) return;
    mt.current.add(W.path);
    const b = await Gb(i, W);
    b && (b.duration && A((R) => R || b.duration), m((R) => R.some((V) => V.id === b.id) ? R : [...R, b]));
  }, [i]), at = D.useCallback(async () => {
    const W = await fetch(`/api/${i}/timeline`, { cache: "no-store" });
    if (!W.ok) return;
    const b = await W.json();
    U(b.status || { state: "submitted" }), b.duration_seconds && A(Number(b.duration_seconds)), b.canonical && L(b.canonical), rt(b.beat_offsets || null);
    for (const R of b.files || []) Vt(R);
  }, [Vt, i]);
  D.useEffect(() => {
    mt.current = /* @__PURE__ */ new Set(), m([]), g("__source__"), rt(null), Z("canonical"), ct("consensus"), w0(i, "__source__", "MASTER · uploaded source", o, "__source__").then((R) => {
      R.duration && A(R.duration), m((V) => [R, ...V.filter((P) => P.id !== R.id)]);
    }).catch((R) => Ft("stderr", R.message)), at();
    const W = window.setInterval(() => {
      at();
    }, 2500);
    let b = null;
    return typeof window.io == "function" ? (b = window.io({ path: "/socket.io" }), b.on("connect", () => {
      Ta.textContent = "live", Ta.classList.remove("muted"), b.emit("subscribe", { hash: i });
    }), b.on("disconnect", () => {
      Ta.textContent = "reconnecting", Ta.classList.add("muted");
    }), b.on("process_output", (R) => Ft(R.stream || "stdout", R.line || "")), b.on("process_history", (R) => {
      for (const V of R.stdout || []) Ft("stdout", V);
      for (const V of R.stderr || []) Ft("stderr", V);
    }), b.on("new_file", (R) => {
      Vt(R);
    }), b.on("job_status", (R) => {
      U(R.status || {}), at();
    }), b.on("canonical_metadata", (R) => {
      R?.canonical && L(R.canonical);
    }), b.on("job_timeout", (R) => Ft("stderr", `Job timeout: ${R.message || "analysis exceeded timeout"}`))) : window.__stemlabStatic ? (Ta.textContent = "static", Ta.classList.add("muted")) : (Ta.textContent = "polling", Ta.classList.add("muted"), Ft("stderr", "Socket.IO browser client unavailable; timeline inventory polling remains active.")), () => {
      window.clearInterval(W), b?.disconnect();
    };
  }, [Vt, Ft, o, i, at]);
  const ot = D.useMemo(() => Xb(Q), [Q]), st = D.useMemo(() => ub(F, Q.bpm, S, G, Ot), [F, Q.bpm, S, G, Ot]), St = (W) => W.id === "__source__" ? 0 : W.kind === "deep-structure" ? 10 : W.kind === "events" ? 20 : W.kind === "audio" ? 1 : W.kind === "spectrogram" ? 30 : W.kind === "waveform" ? 40 : 90, qt = D.useMemo(() => ab(s), [s]), et = [...st.basis ? [
    { id: "canonical:bpm", title: "BPM grid · original", meta: `${st.basis.bpm.toFixed(4)} BPM · source time 0`, kind: "canonical-bpm", height: 74, content: { type: "markers", items: st.original } },
    { id: "bpm:aligned", title: "BPM grid · offset", meta: st.row ? `${st.row.offset_pips.toFixed(6)} pips · ${st.analysis.analysis_id}` : "Waiting for detected first beat", kind: "canonical-bpm", height: 74, content: { type: "markers", items: st.aligned } }
  ] : [], ..._.lanes, ...v.lanes, ...ot.lanes, ...[...qt].sort((W, b) => St(W) - St(b) || W.id.localeCompare(b.id))], I = eb(s, S), gt = I.find((W) => W.id === h), dt = !gt || gt.id === "__source__", Bt = window.__stemlabStatic ? window.__stemlabStatic.artworkUrl : Q.cover_art_url, Ct = j.state || "submitted";
  return /* @__PURE__ */ d.jsx(
    Iy,
    {
      className: "stemlab-timeline",
      laneControls: !0,
      wheelNavigation: !0,
      audioSrc: gt?.audioSrc || `/api/${i}/source`,
      lyricAudition: {
        artworkSrc: Bt,
        artworkAlt: `${Q.title || o} cover artwork`,
        audioLabel: gt?.title || "MASTER · uploaded source",
        items: Py(Q, v.lyricItems ?? window.__stemlabStatic?.lyricItems ?? null),
        words: v.lyricWords ?? window.__stemlabStatic?.lyricWords ?? []
      },
      duration: S,
      title: Q.title || o,
      subtitle: i,
      loops: lb(r.loops, dt),
      lanes: et,
      grid: [...st.grid, ..._.grid],
      beatClock: v.clock,
      showBeatGrid: v.gridVisible,
      onDurationChange: A,
      onWindowChange: (W) => {
        _.onWindowChange(W), v.onWindowChange(W);
      },
      onTimeChange: (W) => {
        _.onTimeChange(W), v.onTimeChange(W);
      },
      onPlaybackError: (W) => Ft("stderr", W instanceof Error ? W.message : String(W)),
      headerEnd: /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
        /* @__PURE__ */ d.jsxs("label", { className: "small stemlab-audition-channel", children: [
          "Audio channel ",
          /* @__PURE__ */ d.jsxs(
            "select",
            {
              "aria-label": "Audio channel",
              value: gt?.id || "__source__",
              onChange: (W) => g(W.target.value),
              children: [
                !I.length && /* @__PURE__ */ d.jsx("option", { value: "__source__", children: "MASTER · uploaded source" }),
                I.map((W) => /* @__PURE__ */ d.jsx("option", { value: W.id, children: W.title }, W.id))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ d.jsx("span", { className: `badge ${Ct}`, children: Ct }),
        /* @__PURE__ */ d.jsxs("span", { className: "small", children: [
          et.length,
          " lane",
          et.length === 1 ? "" : "s"
        ] })
      ] }),
      footer: /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
        /* @__PURE__ */ d.jsx(ib, { comparison: st, onBasis: Z, onAnalysis: ct }),
        M && _.panel,
        M && v.panel,
        /* @__PURE__ */ d.jsx(wb, { state: r, hash: i }),
        /* @__PURE__ */ d.jsx(Vb, { lines: Yt }),
        /* @__PURE__ */ d.jsx("span", { className: "dock-links", children: /* @__PURE__ */ d.jsx("a", { href: "https://kieransimkin.co.uk/my-songs/", target: "_blank", rel: "noopener", children: "Kieran Simkin · My Songs ↗" }) })
      ] })
    }
  );
}
function Zb() {
  const i = z0?.value?.trim() || "", o = A0?.value || "", r = j0?.value || "";
  return { ...xo, bpm: i ? Number(i) : null, lyrics: o.trim() || null, lyric_timing: r.trim() || [] };
}
function Kb(i) {
  return Number.isFinite(Number(i.bpm)) || !!i.lyrics || !!(typeof i.lyric_timing == "string" && i.lyric_timing.trim()) || !!(Array.isArray(i.lyric_timing) && i.lyric_timing.length);
}
async function Jb(i) {
  const o = Zb();
  if (!Kb(o)) return;
  const r = await fetch(`/api/${i}/canonical`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(o) }), s = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(s.detail || `Could not save canonical metadata (${r.status})`);
  No.textContent = "Known information saved with this song hash.";
}
function $b(i) {
  return new Promise((o, r) => {
    const s = new XMLHttpRequest();
    s.open("PUT", `/upload/${encodeURIComponent(i.name)}`), s.setRequestHeader("Content-Type", i.type || "application/octet-stream"), s.upload.onprogress = (m) => {
      C0.classList.remove("hidden");
      const h = m.lengthComputable ? m.loaded / m.total : 0;
      Cc.style.width = `${Math.round(h * 100)}%`, zc.textContent = m.lengthComputable ? `${Math.round(h * 100)}% · ${(m.loaded / 1048576).toFixed(1)} / ${(m.total / 1048576).toFixed(1)} MiB` : `${(m.loaded / 1048576).toFixed(1)} MiB uploaded`;
    }, s.onerror = () => r(new Error("Upload failed")), s.onload = () => {
      let m = {};
      try {
        m = JSON.parse(s.responseText);
      } catch {
      }
      s.status < 200 || s.status >= 300 ? r(new Error(m.detail || `Upload failed (${s.status})`)) : o(m);
    }, s.send(i);
  });
}
async function R0(i, o) {
  Rb.classList.add("hidden"), zo.classList.remove("hidden"), Hb.render(/* @__PURE__ */ d.jsx(Qb, { hash: i, filename: o || "uploaded audio" }, i));
}
async function D0(i) {
  if (i) {
    Cc.style.width = "0%", zc.textContent = `Uploading ${i.name}`, C0.classList.remove("hidden");
    try {
      const o = await $b(i);
      Cc.style.width = "100%", zc.textContent = "Upload complete · attaching to analysis", await Jb(o.hash), await R0(o.hash, o.filename || i.name);
    } catch (o) {
      zc.textContent = o.message, Cc.style.width = "0%";
    }
  }
}
async function U0(i) {
  i?.preventDefault(), i?.stopPropagation();
  try {
    const o = await fetch("/assets/arcadians-reference.json", { cache: "no-store" });
    if (!o.ok) throw new Error(`Could not load Arcadians reference (${o.status})`);
    const r = await o.json();
    xo = {};
    for (const s of ["title", "artist", "release_date", "isrc", "upc", "website", "my_songs_url", "epk_url", "cover_art_url", "source_url", "sections"])
      r[s] !== void 0 && r[s] !== null && (xo[s] = r[s]);
    z0.value = r.bpm ?? "", A0.value = r.lyrics ?? "", j0.value = Array.isArray(r.lyric_timing) && r.lyric_timing.length ? JSON.stringify(r.lyric_timing, null, 2) : "", Re(".known-info").open = !0, No.textContent = r.lyric_timing?.length ? `Loaded ${r.title || "Arcadians"}: canonical release metadata, sections, ${r.bpm} BPM, lyrics and timing.` : `Loaded ${r.title || "Arcadians"} canonical reference metadata.`;
  } catch (o) {
    No.textContent = o.message;
  }
}
O0.addEventListener("click", (i) => {
  i.stopPropagation(), Fu.click();
});
Fu.addEventListener("change", () => {
  D0(Fu.files?.[0]);
});
tn.addEventListener("click", (i) => {
  i.target !== O0 && !i.target.closest(".known-info") && Fu.click();
});
tn.addEventListener("keydown", (i) => {
  (i.key === "Enter" || i.key === " ") && Fu.click();
});
for (const i of ["dragenter", "dragover"]) tn.addEventListener(i, (o) => {
  o.preventDefault(), tn.classList.add("dragging");
});
for (const i of ["dragleave", "drop"]) tn.addEventListener(i, (o) => {
  o.preventDefault(), tn.classList.remove("dragging");
});
tn.addEventListener("drop", (i) => {
  D0(i.dataTransfer?.files?.[0]);
});
Db?.addEventListener("click", U0);
Ub?.addEventListener("click", U0);
const yo = new URLSearchParams(location.search).get("hash");
yo && /^[0-9a-f]{64}$/i.test(yo) && R0(yo.toLowerCase(), "Existing analysis");
export {
  Ma as formatTimelineTime
};
