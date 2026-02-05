var Rx = Object.defineProperty;
var Bx = (e, t, r) => t in e ? Rx(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var W = (e, t, r) => Bx(e, typeof t != "symbol" ? t + "" : t, r);
import * as g from "react";
import Oe, { createContext as Ne, useState as ee, useEffect as se, useContext as He, forwardRef as re, useId as xi, useRef as Z, useCallback as Q, useImperativeHandle as ya, useMemo as bt, isValidElement as Wt, PureComponent as gc, useLayoutEffect as wt, cloneElement as Oi, createElement as ty, Children as zx, memo as ry, Component as Fx } from "react";
import { createPortal as ur } from "react-dom";
function bn(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var cu = { exports: {} }, Li = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gf;
function Wx() {
  if (Gf) return Li;
  Gf = 1;
  var e = Oe, t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), n = Object.prototype.hasOwnProperty, i = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, a = { key: !0, ref: !0, __self: !0, __source: !0 };
  function o(s, l, u) {
    var c, d = {}, f = null, h = null;
    u !== void 0 && (f = "" + u), l.key !== void 0 && (f = "" + l.key), l.ref !== void 0 && (h = l.ref);
    for (c in l) n.call(l, c) && !a.hasOwnProperty(c) && (d[c] = l[c]);
    if (s && s.defaultProps) for (c in l = s.defaultProps, l) d[c] === void 0 && (d[c] = l[c]);
    return { $$typeof: t, type: s, key: f, ref: h, props: d, _owner: i.current };
  }
  return Li.Fragment = r, Li.jsx = o, Li.jsxs = o, Li;
}
var Ri = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Hf;
function Kx() {
  return Hf || (Hf = 1, process.env.NODE_ENV !== "production" && function() {
    var e = Oe, t = Symbol.for("react.element"), r = Symbol.for("react.portal"), n = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.provider"), s = Symbol.for("react.context"), l = Symbol.for("react.forward_ref"), u = Symbol.for("react.suspense"), c = Symbol.for("react.suspense_list"), d = Symbol.for("react.memo"), f = Symbol.for("react.lazy"), h = Symbol.for("react.offscreen"), p = Symbol.iterator, v = "@@iterator";
    function m(A) {
      if (A === null || typeof A != "object")
        return null;
      var L = p && A[p] || A[v];
      return typeof L == "function" ? L : null;
    }
    var y = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function _(A) {
      {
        for (var L = arguments.length, K = new Array(L > 1 ? L - 1 : 0), te = 1; te < L; te++)
          K[te - 1] = arguments[te];
        O("error", A, K);
      }
    }
    function O(A, L, K) {
      {
        var te = y.ReactDebugCurrentFrame, me = te.getStackAddendum();
        me !== "" && (L += "%s", K = K.concat([me]));
        var Pe = K.map(function(ce) {
          return String(ce);
        });
        Pe.unshift("Warning: " + L), Function.prototype.apply.call(console[A], console, Pe);
      }
    }
    var b = !1, x = !1, w = !1, E = !1, S = !1, k;
    k = Symbol.for("react.module.reference");
    function C(A) {
      return !!(typeof A == "string" || typeof A == "function" || A === n || A === a || S || A === i || A === u || A === c || E || A === h || b || x || w || typeof A == "object" && A !== null && (A.$$typeof === f || A.$$typeof === d || A.$$typeof === o || A.$$typeof === s || A.$$typeof === l || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      A.$$typeof === k || A.getModuleId !== void 0));
    }
    function I(A, L, K) {
      var te = A.displayName;
      if (te)
        return te;
      var me = L.displayName || L.name || "";
      return me !== "" ? K + "(" + me + ")" : K;
    }
    function j(A) {
      return A.displayName || "Context";
    }
    function M(A) {
      if (A == null)
        return null;
      if (typeof A.tag == "number" && _("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof A == "function")
        return A.displayName || A.name || null;
      if (typeof A == "string")
        return A;
      switch (A) {
        case n:
          return "Fragment";
        case r:
          return "Portal";
        case a:
          return "Profiler";
        case i:
          return "StrictMode";
        case u:
          return "Suspense";
        case c:
          return "SuspenseList";
      }
      if (typeof A == "object")
        switch (A.$$typeof) {
          case s:
            var L = A;
            return j(L) + ".Consumer";
          case o:
            var K = A;
            return j(K._context) + ".Provider";
          case l:
            return I(A, A.render, "ForwardRef");
          case d:
            var te = A.displayName || null;
            return te !== null ? te : M(A.type) || "Memo";
          case f: {
            var me = A, Pe = me._payload, ce = me._init;
            try {
              return M(ce(Pe));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var $ = Object.assign, z = 0, Y, U, ie, q, R, J, ae;
    function be() {
    }
    be.__reactDisabledLog = !0;
    function Be() {
      {
        if (z === 0) {
          Y = console.log, U = console.info, ie = console.warn, q = console.error, R = console.group, J = console.groupCollapsed, ae = console.groupEnd;
          var A = {
            configurable: !0,
            enumerable: !0,
            value: be,
            writable: !0
          };
          Object.defineProperties(console, {
            info: A,
            log: A,
            warn: A,
            error: A,
            group: A,
            groupCollapsed: A,
            groupEnd: A
          });
        }
        z++;
      }
    }
    function $t() {
      {
        if (z--, z === 0) {
          var A = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: $({}, A, {
              value: Y
            }),
            info: $({}, A, {
              value: U
            }),
            warn: $({}, A, {
              value: ie
            }),
            error: $({}, A, {
              value: q
            }),
            group: $({}, A, {
              value: R
            }),
            groupCollapsed: $({}, A, {
              value: J
            }),
            groupEnd: $({}, A, {
              value: ae
            })
          });
        }
        z < 0 && _("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var Lt = y.ReactCurrentDispatcher, Ae;
    function Vt(A, L, K) {
      {
        if (Ae === void 0)
          try {
            throw Error();
          } catch (me) {
            var te = me.stack.trim().match(/\n( *(at )?)/);
            Ae = te && te[1] || "";
          }
        return `
` + Ae + A;
      }
    }
    var D = !1, X;
    {
      var ne = typeof WeakMap == "function" ? WeakMap : Map;
      X = new ne();
    }
    function N(A, L) {
      if (!A || D)
        return "";
      {
        var K = X.get(A);
        if (K !== void 0)
          return K;
      }
      var te;
      D = !0;
      var me = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var Pe;
      Pe = Lt.current, Lt.current = null, Be();
      try {
        if (L) {
          var ce = function() {
            throw Error();
          };
          if (Object.defineProperty(ce.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(ce, []);
            } catch (Ct) {
              te = Ct;
            }
            Reflect.construct(A, [], ce);
          } else {
            try {
              ce.call();
            } catch (Ct) {
              te = Ct;
            }
            A.call(ce.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (Ct) {
            te = Ct;
          }
          A();
        }
      } catch (Ct) {
        if (Ct && te && typeof Ct.stack == "string") {
          for (var le = Ct.stack.split(`
`), Ot = te.stack.split(`
`), qe = le.length - 1, tt = Ot.length - 1; qe >= 1 && tt >= 0 && le[qe] !== Ot[tt]; )
            tt--;
          for (; qe >= 1 && tt >= 0; qe--, tt--)
            if (le[qe] !== Ot[tt]) {
              if (qe !== 1 || tt !== 1)
                do
                  if (qe--, tt--, tt < 0 || le[qe] !== Ot[tt]) {
                    var Gt = `
` + le[qe].replace(" at new ", " at ");
                    return A.displayName && Gt.includes("<anonymous>") && (Gt = Gt.replace("<anonymous>", A.displayName)), typeof A == "function" && X.set(A, Gt), Gt;
                  }
                while (qe >= 1 && tt >= 0);
              break;
            }
        }
      } finally {
        D = !1, Lt.current = Pe, $t(), Error.prepareStackTrace = me;
      }
      var ri = A ? A.displayName || A.name : "", Sn = ri ? Vt(ri) : "";
      return typeof A == "function" && X.set(A, Sn), Sn;
    }
    function et(A, L, K) {
      return N(A, !1);
    }
    function B(A) {
      var L = A.prototype;
      return !!(L && L.isReactComponent);
    }
    function ze(A, L, K) {
      if (A == null)
        return "";
      if (typeof A == "function")
        return N(A, B(A));
      if (typeof A == "string")
        return Vt(A);
      switch (A) {
        case u:
          return Vt("Suspense");
        case c:
          return Vt("SuspenseList");
      }
      if (typeof A == "object")
        switch (A.$$typeof) {
          case l:
            return et(A.render);
          case d:
            return ze(A.type, L, K);
          case f: {
            var te = A, me = te._payload, Pe = te._init;
            try {
              return ze(Pe(me), L, K);
            } catch {
            }
          }
        }
      return "";
    }
    var Ce = Object.prototype.hasOwnProperty, Rt = {}, $i = y.ReactDebugCurrentFrame;
    function Va(A) {
      if (A) {
        var L = A._owner, K = ze(A.type, A._source, L ? L.type : null);
        $i.setExtraStackFrame(K);
      } else
        $i.setExtraStackFrame(null);
    }
    function vx(A, L, K, te, me) {
      {
        var Pe = Function.call.bind(Ce);
        for (var ce in A)
          if (Pe(A, ce)) {
            var le = void 0;
            try {
              if (typeof A[ce] != "function") {
                var Ot = Error((te || "React class") + ": " + K + " type `" + ce + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof A[ce] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw Ot.name = "Invariant Violation", Ot;
              }
              le = A[ce](L, ce, te, K, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (qe) {
              le = qe;
            }
            le && !(le instanceof Error) && (Va(me), _("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", te || "React class", K, ce, typeof le), Va(null)), le instanceof Error && !(le.message in Rt) && (Rt[le.message] = !0, Va(me), _("Failed %s type: %s", K, le.message), Va(null));
          }
      }
    }
    var yx = Array.isArray;
    function El(A) {
      return yx(A);
    }
    function gx(A) {
      {
        var L = typeof Symbol == "function" && Symbol.toStringTag, K = L && A[Symbol.toStringTag] || A.constructor.name || "Object";
        return K;
      }
    }
    function _x(A) {
      try {
        return If(A), !1;
      } catch {
        return !0;
      }
    }
    function If(A) {
      return "" + A;
    }
    function Mf(A) {
      if (_x(A))
        return _("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", gx(A)), If(A);
    }
    var Nf = y.ReactCurrentOwner, bx = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, $f, Lf;
    function wx(A) {
      if (Ce.call(A, "ref")) {
        var L = Object.getOwnPropertyDescriptor(A, "ref").get;
        if (L && L.isReactWarning)
          return !1;
      }
      return A.ref !== void 0;
    }
    function xx(A) {
      if (Ce.call(A, "key")) {
        var L = Object.getOwnPropertyDescriptor(A, "key").get;
        if (L && L.isReactWarning)
          return !1;
      }
      return A.key !== void 0;
    }
    function Ox(A, L) {
      typeof A.ref == "string" && Nf.current;
    }
    function Px(A, L) {
      {
        var K = function() {
          $f || ($f = !0, _("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", L));
        };
        K.isReactWarning = !0, Object.defineProperty(A, "key", {
          get: K,
          configurable: !0
        });
      }
    }
    function Ex(A, L) {
      {
        var K = function() {
          Lf || (Lf = !0, _("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", L));
        };
        K.isReactWarning = !0, Object.defineProperty(A, "ref", {
          get: K,
          configurable: !0
        });
      }
    }
    var Ax = function(A, L, K, te, me, Pe, ce) {
      var le = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: t,
        // Built-in properties that belong on the element
        type: A,
        key: L,
        ref: K,
        props: ce,
        // Record the component responsible for creating this element.
        _owner: Pe
      };
      return le._store = {}, Object.defineProperty(le._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(le, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: te
      }), Object.defineProperty(le, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: me
      }), Object.freeze && (Object.freeze(le.props), Object.freeze(le)), le;
    };
    function Sx(A, L, K, te, me) {
      {
        var Pe, ce = {}, le = null, Ot = null;
        K !== void 0 && (Mf(K), le = "" + K), xx(L) && (Mf(L.key), le = "" + L.key), wx(L) && (Ot = L.ref, Ox(L, me));
        for (Pe in L)
          Ce.call(L, Pe) && !bx.hasOwnProperty(Pe) && (ce[Pe] = L[Pe]);
        if (A && A.defaultProps) {
          var qe = A.defaultProps;
          for (Pe in qe)
            ce[Pe] === void 0 && (ce[Pe] = qe[Pe]);
        }
        if (le || Ot) {
          var tt = typeof A == "function" ? A.displayName || A.name || "Unknown" : A;
          le && Px(ce, tt), Ot && Ex(ce, tt);
        }
        return Ax(A, le, Ot, me, te, Nf.current, ce);
      }
    }
    var Al = y.ReactCurrentOwner, Rf = y.ReactDebugCurrentFrame;
    function ti(A) {
      if (A) {
        var L = A._owner, K = ze(A.type, A._source, L ? L.type : null);
        Rf.setExtraStackFrame(K);
      } else
        Rf.setExtraStackFrame(null);
    }
    var Sl;
    Sl = !1;
    function jl(A) {
      return typeof A == "object" && A !== null && A.$$typeof === t;
    }
    function Bf() {
      {
        if (Al.current) {
          var A = M(Al.current.type);
          if (A)
            return `

Check the render method of \`` + A + "`.";
        }
        return "";
      }
    }
    function jx(A) {
      return "";
    }
    var zf = {};
    function kx(A) {
      {
        var L = Bf();
        if (!L) {
          var K = typeof A == "string" ? A : A.displayName || A.name;
          K && (L = `

Check the top-level render call using <` + K + ">.");
        }
        return L;
      }
    }
    function Ff(A, L) {
      {
        if (!A._store || A._store.validated || A.key != null)
          return;
        A._store.validated = !0;
        var K = kx(L);
        if (zf[K])
          return;
        zf[K] = !0;
        var te = "";
        A && A._owner && A._owner !== Al.current && (te = " It was passed a child from " + M(A._owner.type) + "."), ti(A), _('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', K, te), ti(null);
      }
    }
    function Wf(A, L) {
      {
        if (typeof A != "object")
          return;
        if (El(A))
          for (var K = 0; K < A.length; K++) {
            var te = A[K];
            jl(te) && Ff(te, L);
          }
        else if (jl(A))
          A._store && (A._store.validated = !0);
        else if (A) {
          var me = m(A);
          if (typeof me == "function" && me !== A.entries)
            for (var Pe = me.call(A), ce; !(ce = Pe.next()).done; )
              jl(ce.value) && Ff(ce.value, L);
        }
      }
    }
    function Tx(A) {
      {
        var L = A.type;
        if (L == null || typeof L == "string")
          return;
        var K;
        if (typeof L == "function")
          K = L.propTypes;
        else if (typeof L == "object" && (L.$$typeof === l || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        L.$$typeof === d))
          K = L.propTypes;
        else
          return;
        if (K) {
          var te = M(L);
          vx(K, A.props, "prop", te, A);
        } else if (L.PropTypes !== void 0 && !Sl) {
          Sl = !0;
          var me = M(L);
          _("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", me || "Unknown");
        }
        typeof L.getDefaultProps == "function" && !L.getDefaultProps.isReactClassApproved && _("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function Cx(A) {
      {
        for (var L = Object.keys(A.props), K = 0; K < L.length; K++) {
          var te = L[K];
          if (te !== "children" && te !== "key") {
            ti(A), _("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", te), ti(null);
            break;
          }
        }
        A.ref !== null && (ti(A), _("Invalid attribute `ref` supplied to `React.Fragment`."), ti(null));
      }
    }
    var Kf = {};
    function Vf(A, L, K, te, me, Pe) {
      {
        var ce = C(A);
        if (!ce) {
          var le = "";
          (A === void 0 || typeof A == "object" && A !== null && Object.keys(A).length === 0) && (le += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var Ot = jx();
          Ot ? le += Ot : le += Bf();
          var qe;
          A === null ? qe = "null" : El(A) ? qe = "array" : A !== void 0 && A.$$typeof === t ? (qe = "<" + (M(A.type) || "Unknown") + " />", le = " Did you accidentally export a JSX literal instead of a component?") : qe = typeof A, _("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", qe, le);
        }
        var tt = Sx(A, L, K, me, Pe);
        if (tt == null)
          return tt;
        if (ce) {
          var Gt = L.children;
          if (Gt !== void 0)
            if (te)
              if (El(Gt)) {
                for (var ri = 0; ri < Gt.length; ri++)
                  Wf(Gt[ri], A);
                Object.freeze && Object.freeze(Gt);
              } else
                _("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              Wf(Gt, A);
        }
        if (Ce.call(L, "key")) {
          var Sn = M(A), Ct = Object.keys(L).filter(function(Lx) {
            return Lx !== "key";
          }), kl = Ct.length > 0 ? "{key: someKey, " + Ct.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!Kf[Sn + kl]) {
            var $x = Ct.length > 0 ? "{" + Ct.join(": ..., ") + ": ...}" : "{}";
            _(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, kl, Sn, $x, Sn), Kf[Sn + kl] = !0;
          }
        }
        return A === n ? Cx(tt) : Tx(tt), tt;
      }
    }
    function Dx(A, L, K) {
      return Vf(A, L, K, !0);
    }
    function Ix(A, L, K) {
      return Vf(A, L, K, !1);
    }
    var Mx = Ix, Nx = Dx;
    Ri.Fragment = n, Ri.jsx = Mx, Ri.jsxs = Nx;
  }()), Ri;
}
process.env.NODE_ENV === "production" ? cu.exports = Wx() : cu.exports = Kx();
var P = cu.exports;
const Vx = "ui-kit-theme", Yf = "ui-kit-mode", ny = Ne(
  void 0
);
function GY({
  defaultTheme: e = "default",
  defaultMode: t = "light",
  storageKey: r = Vx,
  children: n
}) {
  const [i, a] = ee(() => {
    if (r && typeof window < "u") {
      const f = localStorage.getItem(r);
      if (f && Gx(f))
        return f;
    }
    return e;
  }), [o, s] = ee(() => {
    if (r && typeof window < "u") {
      const f = localStorage.getItem(Yf);
      if (f && (f === "light" || f === "dark"))
        return f;
    }
    return t;
  });
  se(() => {
    const f = window.document.documentElement;
    f.removeAttribute("data-theme"), f.removeAttribute("data-mode"), f.setAttribute("data-theme", i), f.setAttribute("data-mode", o), r && (localStorage.setItem(r, i), localStorage.setItem(Yf, o));
  }, [i, o, r]);
  const d = {
    theme: i,
    mode: o,
    setTheme: (f) => {
      a(f);
    },
    setMode: (f) => {
      s(f);
    },
    toggleMode: () => {
      s((f) => f === "light" ? "dark" : "light");
    }
  };
  return /* @__PURE__ */ P.jsx(ny.Provider, { value: d, children: n });
}
function Gx(e) {
  return ["default", "fintech", "healthcare"].includes(e);
}
function HY() {
  const e = He(ny);
  if (e === void 0)
    throw new Error("useTheme must be used within a ThemeProvider");
  return e;
}
function G(...e) {
  const t = [];
  for (const r of e)
    if (r) {
      if (typeof r == "string" || typeof r == "number")
        t.push(String(r));
      else if (Array.isArray(r)) {
        const n = G(...r);
        n && t.push(n);
      } else if (typeof r == "object")
        for (const n in r)
          r[n] && t.push(n);
    }
  return t.join(" ");
}
const Hx = "Button-module__button___2ZuB7", Yx = "Button-module__button--primary___0eqDM", Ux = "Button-module__button--secondary___iK3TS", qx = "Button-module__button--outline___eVhnr", Xx = "Button-module__button--ghost___nktSD", Zx = "Button-module__button--sm___-XOLs", Qx = "Button-module__button--md___-GRga", Jx = "Button-module__button--lg___p-URz", eO = "Button-module__button--disabled___Ahfhc", tO = "Button-module__button--loading___lNyfH", rO = "Button-module__button--fullWidth___xQ-0K", nO = "Button-module__icon___-43u5", iO = "Button-module__content___EKXmF", aO = "Button-module__spinner___ZExvW", oO = "Button-module__spin___JvkZu", vr = {
  button: Hx,
  "button--primary": "Button-module__button--primary___0eqDM",
  buttonPrimary: Yx,
  "button--secondary": "Button-module__button--secondary___iK3TS",
  buttonSecondary: Ux,
  "button--outline": "Button-module__button--outline___eVhnr",
  buttonOutline: qx,
  "button--ghost": "Button-module__button--ghost___nktSD",
  buttonGhost: Xx,
  "button--sm": "Button-module__button--sm___-XOLs",
  buttonSm: Zx,
  "button--md": "Button-module__button--md___-GRga",
  buttonMd: Qx,
  "button--lg": "Button-module__button--lg___p-URz",
  buttonLg: Jx,
  "button--disabled": "Button-module__button--disabled___Ahfhc",
  buttonDisabled: eO,
  "button--loading": "Button-module__button--loading___lNyfH",
  buttonLoading: tO,
  "button--fullWidth": "Button-module__button--fullWidth___xQ-0K",
  buttonFullWidth: rO,
  icon: nO,
  content: iO,
  spinner: aO,
  spin: oO
}, sO = () => /* @__PURE__ */ P.jsx(
  "svg",
  {
    className: vr.spinner,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
    children: /* @__PURE__ */ P.jsx(
      "circle",
      {
        cx: "12",
        cy: "12",
        r: "10",
        stroke: "currentColor",
        strokeWidth: "3",
        strokeLinecap: "round",
        strokeDasharray: "31.4 31.4"
      }
    )
  }
), cn = re(
  ({
    children: e,
    variant: t = "primary",
    size: r = "md",
    disabled: n = !1,
    loading: i = !1,
    leftIcon: a,
    rightIcon: o,
    fullWidth: s = !1,
    ariaLabel: l,
    className: u,
    type: c = "button",
    onClick: d,
    ...f
  }, h) => {
    const p = n || i, v = (m) => {
      if (p) {
        m.preventDefault();
        return;
      }
      d == null || d(m);
    };
    return /* @__PURE__ */ P.jsxs(
      "button",
      {
        ref: h,
        type: c,
        disabled: p,
        "aria-disabled": p,
        "aria-busy": i,
        "aria-label": l,
        className: G(
          vr.button,
          vr[`button--${t}`],
          vr[`button--${r}`],
          p && vr["button--disabled"],
          i && vr["button--loading"],
          s && vr["button--fullWidth"],
          u
        ),
        onClick: v,
        ...f,
        children: [
          i && /* @__PURE__ */ P.jsx(sO, {}),
          !i && a && /* @__PURE__ */ P.jsx("span", { className: vr.icon, children: a }),
          /* @__PURE__ */ P.jsx("span", { className: vr.content, children: e }),
          !i && o && /* @__PURE__ */ P.jsx("span", { className: vr.icon, children: o })
        ]
      }
    );
  }
);
cn.displayName = "Button";
const lO = "Input-module__container___zLqel", uO = "Input-module__label___-OEBL", cO = "Input-module__required___CTss-", dO = "Input-module__inputWrapper___FIVsA", fO = "Input-module__input___WjT81", hO = "Input-module__iconLeft___KrUhI", pO = "Input-module__iconRight___Ssr47", mO = "Input-module__helperText___9eFmv", vO = "Input-module__errorMessage___rP4NL", Pt = {
  container: lO,
  "container--fullWidth": "Input-module__container--fullWidth___VB381",
  label: uO,
  required: cO,
  inputWrapper: dO,
  input: fO,
  "input--withLeftIcon": "Input-module__input--withLeftIcon___SOwx0",
  "input--withRightIcon": "Input-module__input--withRightIcon___QjpUR",
  "input--error": "Input-module__input--error___M6Mva",
  "input--success": "Input-module__input--success___ajDRK",
  "input--disabled": "Input-module__input--disabled___yhH6K",
  iconLeft: hO,
  iconRight: pO,
  helperText: mO,
  errorMessage: vO
}, _c = re(
  ({
    type: e = "text",
    label: t,
    helperText: r,
    errorMessage: n,
    error: i = !1,
    success: a = !1,
    disabled: o = !1,
    leftIcon: s,
    rightIcon: l,
    fullWidth: u = !0,
    className: c,
    id: d,
    ...f
  }, h) => {
    const p = xi(), v = d || p, m = `${v}-error`, y = `${v}-helper`, _ = i && n, O = _ ? m : r ? y : void 0;
    return /* @__PURE__ */ P.jsxs(
      "div",
      {
        className: G(
          Pt.container,
          u && Pt["container--fullWidth"],
          c
        ),
        children: [
          t && /* @__PURE__ */ P.jsxs("label", { htmlFor: v, className: Pt.label, children: [
            t,
            f.required && /* @__PURE__ */ P.jsx("span", { className: Pt.required, children: "*" })
          ] }),
          /* @__PURE__ */ P.jsxs("div", { className: Pt.inputWrapper, children: [
            s && /* @__PURE__ */ P.jsx("span", { className: Pt.iconLeft, children: s }),
            /* @__PURE__ */ P.jsx(
              "input",
              {
                ref: h,
                id: v,
                type: e,
                disabled: o,
                "aria-invalid": i,
                "aria-describedby": O,
                className: G(
                  Pt.input,
                  i && Pt["input--error"],
                  a && Pt["input--success"],
                  o && Pt["input--disabled"],
                  s && Pt["input--withLeftIcon"],
                  l && Pt["input--withRightIcon"]
                ),
                ...f
              }
            ),
            l && /* @__PURE__ */ P.jsx("span", { className: Pt.iconRight, children: l })
          ] }),
          _ && /* @__PURE__ */ P.jsx("span", { id: m, className: Pt.errorMessage, role: "alert", children: n }),
          !_ && r && /* @__PURE__ */ P.jsx("span", { id: y, className: Pt.helperText, children: r })
        ]
      }
    );
  }
);
_c.displayName = "Input";
const yO = "Card-module__card___Cb1o4", gO = "Card-module__card--elevated___ZHV--", _O = "Card-module__card--outlined___Rh-U5", bO = "Card-module__card--flat___OMB2b", wO = "Card-module__card--clickable___6VFMc", xO = "Card-module__header___PTXf2", OO = "Card-module__avatar___RCHDj", PO = "Card-module__headerContent___xy28Y", EO = "Card-module__action___O1AnC", AO = "Card-module__body___W441Z", SO = "Card-module__footer___Mu-JC", jO = "Card-module__footer--left___zi0gQ", kO = "Card-module__footer--center___kZCEX", TO = "Card-module__footer--right___38tUl", CO = "Card-module__footer--space-between___Pmvk1", xr = {
  card: yO,
  "card--elevated": "Card-module__card--elevated___ZHV--",
  cardElevated: gO,
  "card--outlined": "Card-module__card--outlined___Rh-U5",
  cardOutlined: _O,
  "card--flat": "Card-module__card--flat___OMB2b",
  cardFlat: bO,
  "card--clickable": "Card-module__card--clickable___6VFMc",
  cardClickable: wO,
  header: xO,
  avatar: OO,
  headerContent: PO,
  action: EO,
  body: AO,
  footer: SO,
  "footer--left": "Card-module__footer--left___zi0gQ",
  footerLeft: jO,
  "footer--center": "Card-module__footer--center___kZCEX",
  footerCenter: kO,
  "footer--right": "Card-module__footer--right___38tUl",
  footerRight: TO,
  "footer--space-between": "Card-module__footer--space-between___Pmvk1",
  footerSpaceBetween: CO
}, DO = re(
  ({
    children: e,
    variant: t = "elevated",
    clickable: r = !1,
    className: n,
    onClick: i,
    ...a
  }, o) => /* @__PURE__ */ P.jsx(
    "div",
    {
      ref: o,
      role: r ? "button" : void 0,
      tabIndex: r ? 0 : void 0,
      className: G(
        xr.card,
        xr[`card--${t}`],
        r && xr["card--clickable"],
        n
      ),
      onClick: i,
      onKeyDown: r ? (s) => {
        (s.key === "Enter" || s.key === " ") && (s.preventDefault(), i == null || i(s));
      } : void 0,
      ...a,
      children: e
    }
  )
);
DO.displayName = "Card";
const IO = re(
  ({ children: e, avatar: t, action: r, className: n, ...i }, a) => /* @__PURE__ */ P.jsxs("div", { ref: a, className: G(xr.header, n), ...i, children: [
    t && /* @__PURE__ */ P.jsx("div", { className: xr.avatar, children: t }),
    /* @__PURE__ */ P.jsx("div", { className: xr.headerContent, children: e }),
    r && /* @__PURE__ */ P.jsx("div", { className: xr.action, children: r })
  ] })
);
IO.displayName = "CardHeader";
const MO = re(
  ({ children: e, className: t, ...r }, n) => /* @__PURE__ */ P.jsx("div", { ref: n, className: G(xr.body, t), ...r, children: e })
);
MO.displayName = "CardBody";
const NO = re(
  ({ children: e, align: t = "left", className: r, ...n }, i) => /* @__PURE__ */ P.jsx(
    "div",
    {
      ref: i,
      className: G(xr.footer, xr[`footer--${t}`], r),
      ...n,
      children: e
    }
  )
);
NO.displayName = "CardFooter";
const $O = "Typography-module__heading___V2-XT", LO = "Typography-module__heading--xs___izJIn", RO = "Typography-module__heading--sm___-5H-a", BO = "Typography-module__heading--md___MpNp4", zO = "Typography-module__heading--lg___L379h", FO = "Typography-module__heading--xl___WXAyl", WO = "Typography-module__heading--2xl___y6u7-", KO = "Typography-module__heading--3xl___uHx0K", VO = "Typography-module__text___qid9f", GO = "Typography-module__text--xs___hqSbG", HO = "Typography-module__text--sm___qa45X", YO = "Typography-module__text--base___vimzG", UO = "Typography-module__text--lg___x25ZO", qO = "Typography-module__text--xl___Z-8x3", XO = "Typography-module__label___-CGg4", ZO = "Typography-module__required___-mkeB", QO = "Typography-module__weight--normal___gXl0f", JO = "Typography-module__weight--medium___YVH-N", e1 = "Typography-module__weight--semibold___iCP33", t1 = "Typography-module__weight--bold___xeeBH", r1 = "Typography-module__color--default___7UHZ6", n1 = "Typography-module__color--muted___HxWWw", i1 = "Typography-module__color--primary___9G-fF", a1 = "Typography-module__color--secondary___SnHmJ", o1 = "Typography-module__align--left___TvfW0", s1 = "Typography-module__align--center___FxDI9", l1 = "Typography-module__align--right___bnekm", Zt = {
  heading: $O,
  "heading--xs": "Typography-module__heading--xs___izJIn",
  headingXs: LO,
  "heading--sm": "Typography-module__heading--sm___-5H-a",
  headingSm: RO,
  "heading--md": "Typography-module__heading--md___MpNp4",
  headingMd: BO,
  "heading--lg": "Typography-module__heading--lg___L379h",
  headingLg: zO,
  "heading--xl": "Typography-module__heading--xl___WXAyl",
  headingXl: FO,
  "heading--2xl": "Typography-module__heading--2xl___y6u7-",
  heading2Xl: WO,
  "heading--3xl": "Typography-module__heading--3xl___uHx0K",
  heading3Xl: KO,
  text: VO,
  "text--xs": "Typography-module__text--xs___hqSbG",
  textXs: GO,
  "text--sm": "Typography-module__text--sm___qa45X",
  textSm: HO,
  "text--base": "Typography-module__text--base___vimzG",
  textBase: YO,
  "text--lg": "Typography-module__text--lg___x25ZO",
  textLg: UO,
  "text--xl": "Typography-module__text--xl___Z-8x3",
  textXl: qO,
  label: XO,
  required: ZO,
  "weight--normal": "Typography-module__weight--normal___gXl0f",
  weightNormal: QO,
  "weight--medium": "Typography-module__weight--medium___YVH-N",
  weightMedium: JO,
  "weight--semibold": "Typography-module__weight--semibold___iCP33",
  weightSemibold: e1,
  "weight--bold": "Typography-module__weight--bold___xeeBH",
  weightBold: t1,
  "color--default": "Typography-module__color--default___7UHZ6",
  colorDefault: r1,
  "color--muted": "Typography-module__color--muted___HxWWw",
  colorMuted: n1,
  "color--primary": "Typography-module__color--primary___9G-fF",
  colorPrimary: i1,
  "color--secondary": "Typography-module__color--secondary___SnHmJ",
  colorSecondary: a1,
  "align--left": "Typography-module__align--left___TvfW0",
  alignLeft: o1,
  "align--center": "Typography-module__align--center___FxDI9",
  alignCenter: s1,
  "align--right": "Typography-module__align--right___bnekm",
  alignRight: l1
}, u1 = re(
  ({
    children: e,
    level: t,
    size: r,
    weight: n = "bold",
    color: i = "default",
    align: a = "left",
    className: o,
    ...s
  }, l) => {
    const u = `h${t}`, c = r || c1(t);
    return /* @__PURE__ */ P.jsx(
      u,
      {
        ref: l,
        className: G(
          Zt.heading,
          Zt[`heading--${c}`],
          Zt[`weight--${n}`],
          Zt[`color--${i}`],
          Zt[`align--${a}`],
          o
        ),
        ...s,
        children: e
      }
    );
  }
);
u1.displayName = "Heading";
function c1(e) {
  return {
    1: "3xl",
    2: "2xl",
    3: "xl",
    4: "lg",
    5: "md",
    6: "sm"
  }[e] || "md";
}
const d1 = re(
  ({
    children: e,
    size: t = "base",
    weight: r = "normal",
    color: n = "default",
    align: i = "left",
    as: a = "p",
    className: o,
    ...s
  }, l) => /* @__PURE__ */ P.jsx(
    a,
    {
      ref: l,
      className: G(
        Zt.text,
        Zt[`text--${t}`],
        Zt[`weight--${r}`],
        Zt[`color--${n}`],
        Zt[`align--${i}`],
        o
      ),
      ...s,
      children: e
    }
  )
);
d1.displayName = "Text";
const f1 = re(
  ({ children: e, required: t = !1, className: r, ...n }, i) => /* @__PURE__ */ P.jsxs("label", { ref: i, className: G(Zt.label, r), ...n, children: [
    e,
    t && /* @__PURE__ */ P.jsx("span", { className: Zt.required, children: "*" })
  ] })
);
f1.displayName = "Label";
const h1 = "Select-module__container___a-BT8", p1 = "Select-module__label___Lmgos", m1 = "Select-module__required___PvDVJ", v1 = "Select-module__trigger___ECKfC", y1 = "Select-module__value___7CDNo", g1 = "Select-module__icons___i4qAH", _1 = "Select-module__chevron___PLUsh", b1 = "Select-module__clearButton___uhTpE", w1 = "Select-module__helperText___RJnFj", x1 = "Select-module__errorMessage___lCseN", O1 = "Select-module__dropdown___glgl4", P1 = "Select-module__listbox___fee5-", E1 = "Select-module__option___Hvo8n", A1 = "Select-module__optionIcon___Da6uZ", S1 = "Select-module__optionLabel___FGiUZ", j1 = "Select-module__checkIcon___Lpcrr", Se = {
  container: h1,
  "container--fullWidth": "Select-module__container--fullWidth___cI69t",
  label: p1,
  required: m1,
  trigger: v1,
  "trigger--open": "Select-module__trigger--open___MrkbA",
  "trigger--error": "Select-module__trigger--error___7kOO-",
  "trigger--disabled": "Select-module__trigger--disabled___lEV4t",
  value: y1,
  "value--placeholder": "Select-module__value--placeholder___8kU10",
  icons: g1,
  chevron: _1,
  "chevron--open": "Select-module__chevron--open___d59Fp",
  clearButton: b1,
  helperText: w1,
  errorMessage: x1,
  dropdown: O1,
  listbox: P1,
  option: E1,
  "option--disabled": "Select-module__option--disabled___IzFDz",
  "option--highlighted": "Select-module__option--highlighted___za26n",
  "option--selected": "Select-module__option--selected___weB2G",
  optionIcon: A1,
  optionLabel: S1,
  checkIcon: j1
}, k1 = ({ isOpen: e }) => /* @__PURE__ */ P.jsx(
  "svg",
  {
    className: G(Se.chevron, e && Se["chevron--open"]),
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
    children: /* @__PURE__ */ P.jsx(
      "path",
      {
        d: "M4 6L8 10L12 6",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    )
  }
), T1 = () => /* @__PURE__ */ P.jsx(
  "svg",
  {
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
    children: /* @__PURE__ */ P.jsx(
      "path",
      {
        d: "M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round"
      }
    )
  }
), C1 = ({
  options: e = [],
  value: t,
  defaultValue: r,
  onChange: n,
  label: i,
  placeholder: a = "Seleccionar...",
  helperText: o,
  errorMessage: s,
  error: l = !1,
  disabled: u = !1,
  required: c = !1,
  clearable: d = !1,
  fullWidth: f = !0,
  className: h,
  id: p,
  name: v
}) => {
  const m = xi(), y = p || m, _ = `${y}-listbox`, O = `${y}-label`, b = `${y}-helper`, x = `${y}-error`, [w, E] = ee(r), S = t !== void 0, k = S ? t : w, [C, I] = ee(!1), [j, M] = ee(-1), $ = Z(null), z = Z(null), Y = Z([]), [U, ie] = ee({ top: 0, left: 0, width: 0 }), q = e.find((D) => D.value === k), R = e.filter((D) => !D.disabled), J = Q(() => {
    if ($.current) {
      const D = $.current.getBoundingClientRect();
      ie({
        top: D.bottom + window.scrollY + 4,
        left: D.left + window.scrollX,
        width: D.width
      });
    }
  }, []), ae = Q(() => {
    if (u) return;
    J(), I(!0);
    const D = e.findIndex((X) => X.value === k);
    M(D >= 0 ? D : R.length > 0 ? e.indexOf(R[0]) : -1);
  }, [u, J, e, k, R]), be = Q(() => {
    var D;
    I(!1), M(-1), (D = $.current) == null || D.focus();
  }, []), Be = Q(
    (D) => {
      D.disabled || (S || E(D.value), n == null || n(D.value), be());
    },
    [S, n, be]
  ), $t = Q(
    (D) => {
      D.stopPropagation(), S || E(void 0), n == null || n("");
    },
    [S, n]
  );
  se(() => {
    if (!C) return;
    const D = (X) => {
      const ne = X.target;
      $.current && !$.current.contains(ne) && z.current && !z.current.contains(ne) && be();
    };
    return document.addEventListener("mousedown", D), () => document.removeEventListener("mousedown", D);
  }, [C, be]);
  const Lt = Q(
    (D) => {
      var X, ne;
      if (!u)
        switch (D.key) {
          case "Enter":
          case " ":
            if (D.preventDefault(), C && j >= 0) {
              const N = e[j];
              N && !N.disabled && Be(N);
            } else
              ae();
            break;
          case "ArrowDown":
            if (D.preventDefault(), !C)
              ae();
            else {
              let N = j;
              do
                N = (N + 1) % e.length;
              while ((X = e[N]) != null && X.disabled && N !== j);
              M(N);
            }
            break;
          case "ArrowUp":
            if (D.preventDefault(), !C)
              ae();
            else {
              let N = j;
              do
                N = N <= 0 ? e.length - 1 : N - 1;
              while ((ne = e[N]) != null && ne.disabled && N !== j);
              M(N);
            }
            break;
          case "Escape":
            C && (D.preventDefault(), be());
            break;
          case "Tab":
            C && be();
            break;
          case "Home":
            if (C) {
              D.preventDefault();
              const N = e.findIndex((et) => !et.disabled);
              N >= 0 && M(N);
            }
            break;
          case "End":
            if (C) {
              D.preventDefault();
              for (let N = e.length - 1; N >= 0; N--)
                if (!e[N].disabled) {
                  M(N);
                  break;
                }
            }
            break;
        }
    },
    [u, C, j, e, ae, be, Be]
  );
  se(() => {
    var D, X;
    C && j >= 0 && Y.current[j] && ((X = (D = Y.current[j]) == null ? void 0 : D.scrollIntoView) == null || X.call(D, { block: "nearest" }));
  }, [C, j]), se(() => {
    if (!C) return;
    const D = () => J();
    return window.addEventListener("scroll", D, !0), window.addEventListener("resize", D), () => {
      window.removeEventListener("scroll", D, !0), window.removeEventListener("resize", D);
    };
  }, [C, J]);
  const Ae = l || !!s, Vt = [Ae && x, o && b].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ P.jsxs("div", { className: G(Se.container, f && Se["container--fullWidth"], h), children: [
    i && /* @__PURE__ */ P.jsxs("label", { id: O, htmlFor: y, className: Se.label, children: [
      i,
      c && /* @__PURE__ */ P.jsx("span", { className: Se.required, children: "*" })
    ] }),
    /* @__PURE__ */ P.jsxs(
      "button",
      {
        ref: $,
        type: "button",
        id: y,
        name: v,
        role: "combobox",
        "aria-expanded": C,
        "aria-haspopup": "listbox",
        "aria-controls": _,
        "aria-labelledby": i ? O : void 0,
        "aria-describedby": Vt,
        "aria-invalid": Ae,
        "aria-required": c,
        disabled: u,
        className: G(
          Se.trigger,
          C && Se["trigger--open"],
          Ae && Se["trigger--error"],
          u && Se["trigger--disabled"]
        ),
        onClick: () => C ? be() : ae(),
        onKeyDown: Lt,
        children: [
          /* @__PURE__ */ P.jsx("span", { className: G(Se.value, !q && Se["value--placeholder"]), children: q ? /* @__PURE__ */ P.jsxs(P.Fragment, { children: [
            q.icon && /* @__PURE__ */ P.jsx("span", { className: Se.optionIcon, children: q.icon }),
            q.label
          ] }) : a }),
          /* @__PURE__ */ P.jsxs("span", { className: Se.icons, children: [
            d && q && !u && /* @__PURE__ */ P.jsx(
              "span",
              {
                role: "button",
                className: Se.clearButton,
                onClick: $t,
                "aria-label": "Limpiar selección",
                tabIndex: -1,
                children: /* @__PURE__ */ P.jsx(T1, {})
              }
            ),
            /* @__PURE__ */ P.jsx(k1, { isOpen: C })
          ] })
        ]
      }
    ),
    o && !Ae && /* @__PURE__ */ P.jsx("span", { id: b, className: Se.helperText, children: o }),
    Ae && /* @__PURE__ */ P.jsx("span", { id: x, className: Se.errorMessage, role: "alert", children: s || "Error" }),
    C && ur(
      /* @__PURE__ */ P.jsx(
        "div",
        {
          ref: z,
          className: Se.dropdown,
          style: {
            position: "absolute",
            top: U.top,
            left: U.left,
            width: U.width
          },
          children: /* @__PURE__ */ P.jsx("ul", { id: _, role: "listbox", "aria-labelledby": i ? O : void 0, className: Se.listbox, children: e.map((D, X) => /* @__PURE__ */ P.jsxs(
            "li",
            {
              ref: (ne) => Y.current[X] = ne,
              role: "option",
              "aria-selected": D.value === k,
              "aria-disabled": D.disabled,
              className: G(
                Se.option,
                D.value === k && Se["option--selected"],
                D.disabled && Se["option--disabled"],
                X === j && Se["option--highlighted"]
              ),
              onClick: () => Be(D),
              onMouseEnter: () => !D.disabled && M(X),
              children: [
                D.icon && /* @__PURE__ */ P.jsx("span", { className: Se.optionIcon, children: D.icon }),
                /* @__PURE__ */ P.jsx("span", { className: Se.optionLabel, children: D.label }),
                D.value === k && /* @__PURE__ */ P.jsx(
                  "svg",
                  {
                    className: Se.checkIcon,
                    width: "16",
                    height: "16",
                    viewBox: "0 0 16 16",
                    fill: "none",
                    "aria-hidden": "true",
                    children: /* @__PURE__ */ P.jsx(
                      "path",
                      {
                        d: "M13.5 4.5L6 12L2.5 8.5",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                      }
                    )
                  }
                )
              ]
            },
            D.value
          )) })
        }
      ),
      document.body
    )
  ] });
};
C1.displayName = "Select";
const D1 = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function I1(e, t) {
  se(() => {
    if (!t || !e.current) return;
    const r = e.current, n = r.querySelectorAll(D1);
    if (n.length === 0) return;
    const i = n[0], a = n[n.length - 1], o = document.activeElement;
    i == null || i.focus();
    const s = (l) => {
      l.key === "Tab" && (l.shiftKey && document.activeElement === i ? (l.preventDefault(), a == null || a.focus()) : !l.shiftKey && document.activeElement === a && (l.preventDefault(), i == null || i.focus()));
    };
    return r.addEventListener("keydown", s), () => {
      var l;
      r.removeEventListener("keydown", s), (l = o == null ? void 0 : o.focus) == null || l.call(o);
    };
  }, [e, t]);
}
function M1(e) {
  se(() => {
    if (!e) return;
    const t = document.body.style.overflow, r = document.body.style.paddingRight, n = window.innerWidth - document.documentElement.clientWidth;
    return document.body.style.overflow = "hidden", n > 0 && (document.body.style.paddingRight = `${n}px`), () => {
      document.body.style.overflow = t, document.body.style.paddingRight = r;
    };
  }, [e]);
}
function N1(e, t, r = !0) {
  const n = Q(t, [t]);
  se(() => {
    if (!r) return;
    const i = (a) => {
      const o = a.target;
      !e.current || e.current.contains(o) || n();
    };
    return document.addEventListener("mousedown", i), document.addEventListener("touchstart", i), () => {
      document.removeEventListener("mousedown", i), document.removeEventListener("touchstart", i);
    };
  }, [e, n, r]);
}
const $1 = "Modal-module__overlay___dd9h1", L1 = "Modal-module__fadeIn___8-yx3", R1 = "Modal-module__modal___aD7aP", B1 = "Modal-module__scaleIn___Fwl03", z1 = "Modal-module__sm___K5k3W", F1 = "Modal-module__md___gvyR7", W1 = "Modal-module__lg___BgB1a", K1 = "Modal-module__xl___MR-68", V1 = "Modal-module__full___z-yai", G1 = "Modal-module__header___ILG9i", H1 = "Modal-module__title___A5OeE", Y1 = "Modal-module__closeButton___3LpSf", U1 = "Modal-module__body___lVhql", q1 = "Modal-module__footer___rro2w", X1 = "Modal-module__align-left___wVZ4S", Z1 = "Modal-module__align-center___CSw68", Q1 = "Modal-module__align-right___1sblu", J1 = "Modal-module__align-space-between___-fvAw", zr = {
  overlay: $1,
  fadeIn: L1,
  modal: R1,
  scaleIn: B1,
  sm: z1,
  md: F1,
  lg: W1,
  xl: K1,
  full: V1,
  header: G1,
  title: H1,
  closeButton: Y1,
  body: U1,
  footer: q1,
  "align-left": "Modal-module__align-left___wVZ4S",
  alignLeft: X1,
  "align-center": "Modal-module__align-center___CSw68",
  alignCenter: Z1,
  "align-right": "Modal-module__align-right___1sblu",
  alignRight: Q1,
  "align-space-between": "Modal-module__align-space-between___-fvAw",
  alignSpaceBetween: J1
}, iy = Ne(null);
function eP() {
  const e = He(iy);
  if (!e)
    throw new Error("Modal compound components must be used within Modal");
  return e;
}
const YY = re(function({
  open: t,
  onOpenChange: r,
  size: n = "md",
  closeOnEsc: i = !0,
  closeOnOverlayClick: a = !0,
  preventScroll: o = !0,
  children: s,
  className: l
}, u) {
  const c = Z(null), d = u || c, f = xi(), h = () => r(!1);
  if (I1(d, t), M1(t && o), N1(d, h, t && a), se(() => {
    if (!t || !i) return;
    const v = (m) => {
      m.key === "Escape" && h();
    };
    return document.addEventListener("keydown", v), () => document.removeEventListener("keydown", v);
  }, [t, i]), !t) return null;
  const p = /* @__PURE__ */ P.jsx("div", { className: zr.overlay, "data-testid": "modal-overlay", children: /* @__PURE__ */ P.jsx(
    "div",
    {
      ref: d,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": f,
      className: G(zr.modal, zr[n], l),
      "data-testid": "modal",
      children: /* @__PURE__ */ P.jsx(iy.Provider, { value: { onClose: h, titleId: f }, children: s })
    }
  ) });
  return ur(p, document.body);
}), UY = re(
  function({ children: t, closeButton: r = !0, className: n }, i) {
    const { onClose: a, titleId: o } = eP();
    return /* @__PURE__ */ P.jsxs("div", { ref: i, className: G(zr.header, n), children: [
      /* @__PURE__ */ P.jsx("h2", { id: o, className: zr.title, children: t }),
      r && /* @__PURE__ */ P.jsx(
        "button",
        {
          type: "button",
          onClick: a,
          className: zr.closeButton,
          "aria-label": "Cerrar modal",
          children: /* @__PURE__ */ P.jsx(
            "svg",
            {
              width: "20",
              height: "20",
              viewBox: "0 0 20 20",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              "aria-hidden": "true",
              children: /* @__PURE__ */ P.jsx(
                "path",
                {
                  d: "M15 5L5 15M5 5L15 15",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                }
              )
            }
          )
        }
      )
    ] });
  }
), qY = re(
  function({ children: t, className: r }, n) {
    return /* @__PURE__ */ P.jsx("div", { ref: n, className: G(zr.body, r), children: t });
  }
), XY = re(
  function({ children: t, align: r = "right", className: n }, i) {
    return /* @__PURE__ */ P.jsx(
      "div",
      {
        ref: i,
        className: G(zr.footer, zr[`align-${r}`], n),
        children: t
      }
    );
  }
), tP = "Checkbox-module__container___aV9qz", rP = "Checkbox-module__disabled___x7-eg", nP = "Checkbox-module__checkboxWrapper___V7D-e", iP = "Checkbox-module__input___2kt-h", aP = "Checkbox-module__checkbox___lSeQj", oP = "Checkbox-module__checked___3yAq6", sP = "Checkbox-module__indeterminate___b-rvr", lP = "Checkbox-module__icon___-O7i6", uP = "Checkbox-module__label___cwRtI", fr = {
  container: tP,
  disabled: rP,
  checkboxWrapper: nP,
  input: iP,
  checkbox: aP,
  checked: oP,
  indeterminate: sP,
  icon: lP,
  label: uP
}, ZY = re(function({
  checked: t,
  defaultChecked: r = !1,
  onChange: n,
  indeterminate: i = !1,
  label: a,
  className: o,
  disabled: s = !1,
  id: l,
  ...u
}, c) {
  const d = xi(), f = l || d, h = Z(null), p = t !== void 0, [v, m] = ee(r), y = p ? t : v;
  se(() => {
    const b = h.current;
    b && (b.indeterminate = i);
  }, [i]), se(() => {
    c && (typeof c == "function" ? c(h.current) : c.current = h.current);
  }, [c]);
  const _ = (b) => {
    if (s) return;
    const x = b.target.checked;
    p || m(x), n == null || n(x);
  }, O = i ? "mixed" : y ? "true" : "false";
  return /* @__PURE__ */ P.jsxs(
    "label",
    {
      className: G(
        fr.container,
        s && fr.disabled,
        o
      ),
      htmlFor: f,
      children: [
        /* @__PURE__ */ P.jsxs("span", { className: fr.checkboxWrapper, children: [
          /* @__PURE__ */ P.jsx(
            "input",
            {
              ref: h,
              type: "checkbox",
              id: f,
              checked: y,
              onChange: _,
              disabled: s,
              "aria-checked": O,
              className: fr.input,
              ...u
            }
          ),
          /* @__PURE__ */ P.jsx(
            "span",
            {
              className: G(
                fr.checkbox,
                y && fr.checked,
                i && fr.indeterminate
              ),
              "aria-hidden": "true",
              children: i ? /* @__PURE__ */ P.jsx(
                "svg",
                {
                  className: fr.icon,
                  viewBox: "0 0 16 16",
                  fill: "none",
                  xmlns: "http://www.w3.org/2000/svg",
                  children: /* @__PURE__ */ P.jsx(
                    "path",
                    {
                      d: "M4 8H12",
                      stroke: "currentColor",
                      strokeWidth: "2",
                      strokeLinecap: "round"
                    }
                  )
                }
              ) : y ? /* @__PURE__ */ P.jsx(
                "svg",
                {
                  className: fr.icon,
                  viewBox: "0 0 16 16",
                  fill: "none",
                  xmlns: "http://www.w3.org/2000/svg",
                  children: /* @__PURE__ */ P.jsx(
                    "path",
                    {
                      d: "M3 8L6.5 11.5L13 5",
                      stroke: "currentColor",
                      strokeWidth: "2",
                      strokeLinecap: "round",
                      strokeLinejoin: "round"
                    }
                  )
                }
              ) : null
            }
          )
        ] }),
        a && /* @__PURE__ */ P.jsx("span", { className: fr.label, children: a })
      ]
    }
  );
}), cP = "Radio-module__group___oi329", dP = "Radio-module__vertical___WksGU", fP = "Radio-module__horizontal___1Ovgu", hP = "Radio-module__disabled___0-cna", pP = "Radio-module__container___AQxhk", mP = "Radio-module__radioWrapper___JkdHX", vP = "Radio-module__input___7R8ZN", yP = "Radio-module__radio___MfgN-", gP = "Radio-module__checked___bB6Ra", _P = "Radio-module__dot___P7ejP", bP = "Radio-module__dotIn___FP7uC", wP = "Radio-module__label___vAFIP", ir = {
  group: cP,
  vertical: dP,
  horizontal: fP,
  disabled: hP,
  container: pP,
  radioWrapper: mP,
  input: vP,
  radio: yP,
  checked: gP,
  dot: _P,
  dotIn: bP,
  label: wP
}, ay = Ne(null);
function xP() {
  const e = He(ay);
  if (!e)
    throw new Error("Radio must be used within RadioGroup");
  return e;
}
const QY = re(
  function({
    options: t,
    value: r,
    defaultValue: n = "",
    onChange: i,
    name: a,
    orientation: o = "vertical",
    disabled: s = !1,
    className: l
  }, u) {
    const c = Z(null), d = u || c, f = r !== void 0, [h, p] = ee(n), v = f ? r : h, m = (_) => {
      f || p(_), i == null || i(_);
    }, y = (_) => {
      var C;
      const O = t.filter((I) => !I.disabled && !s);
      if (O.length === 0) return;
      const b = O.findIndex((I) => I.value === v);
      let x = b;
      const w = o === "horizontal", E = w ? "ArrowRight" : "ArrowDown", S = w ? "ArrowLeft" : "ArrowUp";
      switch (_.key) {
        case E:
        case (w ? "ArrowDown" : "ArrowRight"):
          _.preventDefault(), x = b < O.length - 1 ? b + 1 : 0;
          break;
        case S:
        case (w ? "ArrowUp" : "ArrowLeft"):
          _.preventDefault(), x = b > 0 ? b - 1 : O.length - 1;
          break;
        default:
          return;
      }
      const k = O[x];
      if (k) {
        m(k.value);
        const I = (C = d.current) == null ? void 0 : C.querySelector(
          `input[value="${k.value}"]`
        );
        I == null || I.focus();
      }
    };
    return /* @__PURE__ */ P.jsx(
      ay.Provider,
      {
        value: { name: a, value: v, onChange: m, disabled: s, orientation: o },
        children: /* @__PURE__ */ P.jsx(
          "div",
          {
            ref: d,
            role: "radiogroup",
            "aria-orientation": o,
            className: G(
              ir.group,
              ir[o],
              s && ir.disabled,
              l
            ),
            onKeyDown: y,
            children: t.map((_) => /* @__PURE__ */ P.jsx(
              OP,
              {
                value: _.value,
                label: _.label,
                disabled: _.disabled
              },
              _.value
            ))
          }
        )
      }
    );
  }
), OP = re(function({ value: t, label: r, disabled: n = !1, className: i }, a) {
  const { name: o, value: s, onChange: l, disabled: u } = xP(), c = xi(), d = u || n, f = s === t, h = () => {
    d || l(t);
  };
  return /* @__PURE__ */ P.jsxs(
    "label",
    {
      className: G(ir.container, d && ir.disabled, i),
      htmlFor: c,
      children: [
        /* @__PURE__ */ P.jsxs("span", { className: ir.radioWrapper, children: [
          /* @__PURE__ */ P.jsx(
            "input",
            {
              ref: a,
              type: "radio",
              id: c,
              name: o,
              value: t,
              checked: f,
              onChange: h,
              disabled: d,
              role: "radio",
              "aria-checked": f,
              className: ir.input
            }
          ),
          /* @__PURE__ */ P.jsx(
            "span",
            {
              className: G(ir.radio, f && ir.checked),
              "aria-hidden": "true",
              children: f && /* @__PURE__ */ P.jsx("span", { className: ir.dot })
            }
          )
        ] }),
        /* @__PURE__ */ P.jsx("span", { className: ir.label, children: r })
      ]
    }
  );
}), PP = "Switch-module__container___JzxEt", EP = "Switch-module__disabled___2aZ0V", AP = "Switch-module__checked___uqoAc", SP = "Switch-module__sm___oj93S", jP = "Switch-module__md___I12zL", kP = "Switch-module__lg___PyTYQ", TP = "Switch-module__thumb___-FTeK", CP = "Switch-module__label___LrH7V", jn = {
  container: PP,
  disabled: EP,
  switch: "Switch-module__switch___hgdMu",
  checked: AP,
  sm: SP,
  md: jP,
  lg: kP,
  thumb: TP,
  label: CP
}, JY = re(function({
  checked: t,
  defaultChecked: r = !1,
  onChange: n,
  disabled: i = !1,
  label: a,
  size: o = "md",
  className: s
}, l) {
  const u = xi(), c = t !== void 0, [d, f] = ee(r), h = c ? t : d, p = () => {
    if (i) return;
    const m = !h;
    c || f(m), n == null || n(m);
  }, v = (m) => {
    (m.key === "Enter" || m.key === " ") && (m.preventDefault(), p());
  };
  return /* @__PURE__ */ P.jsxs("div", { className: G(jn.container, i && jn.disabled, s), children: [
    /* @__PURE__ */ P.jsx(
      "button",
      {
        ref: l,
        type: "button",
        role: "switch",
        id: u,
        "aria-checked": h,
        "aria-label": a || "Toggle",
        disabled: i,
        onClick: p,
        onKeyDown: v,
        className: G(
          jn.switch,
          jn[o],
          h && jn.checked
        ),
        children: /* @__PURE__ */ P.jsx("span", { className: jn.thumb, "aria-hidden": "true" })
      }
    ),
    a && /* @__PURE__ */ P.jsx("label", { htmlFor: u, className: jn.label, children: a })
  ] });
}), DP = "Badge-module__badge___RsuMz", IP = "Badge-module__sm___LYsCn", MP = "Badge-module__md___4Or8q", NP = "Badge-module__lg___Bseje", $P = "Badge-module__dot___i0c-G", LP = "Badge-module__solid___0Leug", RP = "Badge-module__primary___S0WCS", BP = "Badge-module__secondary___AhhB9", zP = "Badge-module__success___u9JiS", FP = "Badge-module__warning___nsGp-", WP = "Badge-module__error___fM7Q-", KP = "Badge-module__info___na6DQ", VP = "Badge-module__neutral___lulSm", GP = "Badge-module__outline___x06HL", HP = "Badge-module__soft___8LNH1", YP = "Badge-module__removeButton___RWTH9", Ir = {
  badge: DP,
  sm: IP,
  md: MP,
  lg: NP,
  dot: $P,
  solid: LP,
  primary: RP,
  secondary: BP,
  success: zP,
  warning: FP,
  error: WP,
  info: KP,
  neutral: VP,
  outline: GP,
  soft: HP,
  removeButton: YP
}, e5 = re(function({
  children: t,
  variant: r = "solid",
  color: n = "primary",
  size: i = "md",
  dot: a = !1,
  max: o,
  showZero: s = !1,
  removable: l = !1,
  onRemove: u,
  className: c
}, d) {
  let f = t;
  if (typeof t == "number") {
    if (t === 0 && !s)
      return null;
    o !== void 0 && t > o && (f = `${o}+`);
  }
  return a ? /* @__PURE__ */ P.jsx(
    "span",
    {
      ref: d,
      className: G(
        Ir.badge,
        Ir.dot,
        Ir[r],
        Ir[n],
        c
      ),
      "aria-hidden": "true"
    }
  ) : /* @__PURE__ */ P.jsxs(
    "span",
    {
      ref: d,
      className: G(
        Ir.badge,
        Ir[r],
        Ir[n],
        Ir[i],
        c
      ),
      children: [
        f,
        l && /* @__PURE__ */ P.jsx(
          "button",
          {
            type: "button",
            onClick: u,
            className: Ir.removeButton,
            "aria-label": "Remover",
            children: /* @__PURE__ */ P.jsx(
              "svg",
              {
                width: "12",
                height: "12",
                viewBox: "0 0 12 12",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                "aria-hidden": "true",
                children: /* @__PURE__ */ P.jsx(
                  "path",
                  {
                    d: "M9 3L3 9M3 3L9 9",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                  }
                )
              }
            )
          }
        )
      ]
    }
  );
}), UP = "Alert-module__alert___7cYyI", qP = "Alert-module__icon___Zg6SB", XP = "Alert-module__content___UXnmZ", ZP = "Alert-module__title___abGgF", QP = "Alert-module__description___pXPvw", JP = "Alert-module__closeButton___SOmrp", eE = "Alert-module__filled___1Qk82", tE = "Alert-module__success___1bzoB", rE = "Alert-module__warning___q-j1Q", nE = "Alert-module__error___xKhJP", iE = "Alert-module__info___9r3r1", aE = "Alert-module__outlined___1WvPb", oE = "Alert-module__soft___CWUDt", on = {
  alert: UP,
  icon: qP,
  content: XP,
  title: ZP,
  description: QP,
  closeButton: JP,
  filled: eE,
  success: tE,
  warning: rE,
  error: nE,
  info: iE,
  outlined: aE,
  soft: oE
}, sE = Ne(null), lE = {
  success: /* @__PURE__ */ P.jsx("svg", { viewBox: "0 0 20 20", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ P.jsx("path", { fillRule: "evenodd", d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z", clipRule: "evenodd" }) }),
  warning: /* @__PURE__ */ P.jsx("svg", { viewBox: "0 0 20 20", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ P.jsx("path", { fillRule: "evenodd", d: "M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z", clipRule: "evenodd" }) }),
  error: /* @__PURE__ */ P.jsx("svg", { viewBox: "0 0 20 20", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ P.jsx("path", { fillRule: "evenodd", d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z", clipRule: "evenodd" }) }),
  info: /* @__PURE__ */ P.jsx("svg", { viewBox: "0 0 20 20", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ P.jsx("path", { fillRule: "evenodd", d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z", clipRule: "evenodd" }) })
}, t5 = re(function({
  children: t,
  type: r = "info",
  variant: n = "soft",
  icon: i = !0,
  closable: a = !1,
  onClose: o,
  className: s
}, l) {
  const u = r === "error" ? "alert" : "status";
  let c = null;
  return i === !0 ? c = lE[r] : typeof i != "boolean" && (c = i), /* @__PURE__ */ P.jsx(sE.Provider, { value: { type: r }, children: /* @__PURE__ */ P.jsxs(
    "div",
    {
      ref: l,
      role: u,
      className: G(
        on.alert,
        on[n],
        on[r],
        s
      ),
      children: [
        c && /* @__PURE__ */ P.jsx("div", { className: on.icon, "aria-hidden": "true", children: c }),
        /* @__PURE__ */ P.jsx("div", { className: on.content, children: t }),
        a && /* @__PURE__ */ P.jsx(
          "button",
          {
            type: "button",
            onClick: o,
            className: on.closeButton,
            "aria-label": "Cerrar",
            children: /* @__PURE__ */ P.jsx(
              "svg",
              {
                width: "20",
                height: "20",
                viewBox: "0 0 20 20",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                "aria-hidden": "true",
                children: /* @__PURE__ */ P.jsx(
                  "path",
                  {
                    d: "M15 5L5 15M5 5L15 15",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                  }
                )
              }
            )
          }
        )
      ]
    }
  ) });
}), r5 = re(
  function({ children: t, className: r }, n) {
    return /* @__PURE__ */ P.jsx("div", { ref: n, className: G(on.title, r), children: t });
  }
), n5 = re(
  function({ children: t, className: r }, n) {
    return /* @__PURE__ */ P.jsx("div", { ref: n, className: G(on.description, r), children: t });
  }
), uE = "Toast-module__container___x4-Qm", cE = "Toast-module__top-left___XIFFW", dE = "Toast-module__top-center___WCYAg", fE = "Toast-module__top-right___R8IcT", hE = "Toast-module__bottom-left___pDUZg", pE = "Toast-module__bottom-center___nSmyW", mE = "Toast-module__bottom-right___9nPKO", vE = "Toast-module__toast___FLdHz", yE = "Toast-module__slideIn___JlXMd", gE = "Toast-module__content___U6Xwq", _E = "Toast-module__title___-H6R2", bE = "Toast-module__description___-QwfC", wE = "Toast-module__actions___9hJvG", xE = "Toast-module__actionButton___G8wLJ", OE = "Toast-module__closeButton___vGr7g", PE = "Toast-module__success___Oy694", EE = "Toast-module__warning___84GC8", AE = "Toast-module__error___hrQAA", SE = "Toast-module__info___eq5bQ", yr = {
  container: uE,
  "top-left": "Toast-module__top-left___XIFFW",
  topLeft: cE,
  "top-center": "Toast-module__top-center___WCYAg",
  topCenter: dE,
  "top-right": "Toast-module__top-right___R8IcT",
  topRight: fE,
  "bottom-left": "Toast-module__bottom-left___pDUZg",
  bottomLeft: hE,
  "bottom-center": "Toast-module__bottom-center___nSmyW",
  bottomCenter: pE,
  "bottom-right": "Toast-module__bottom-right___9nPKO",
  bottomRight: mE,
  toast: vE,
  slideIn: yE,
  content: gE,
  title: _E,
  description: bE,
  actions: wE,
  actionButton: xE,
  closeButton: OE,
  success: PE,
  warning: EE,
  error: AE,
  info: SE
}, oy = Ne(null);
function i5() {
  const e = He(oy);
  if (!e)
    throw new Error("useToast must be used within ToastProvider");
  return e;
}
const jE = ({
  id: e,
  title: t,
  description: r,
  type: n = "info",
  duration: i = 5e3,
  action: a,
  closable: o = !0,
  onDismiss: s
}) => {
  const l = Z();
  se(() => (i > 0 && (l.current = setTimeout(() => {
    s(e);
  }, i)), () => {
    l.current && clearTimeout(l.current);
  }), [e, i, s]);
  const u = () => {
    l.current && clearTimeout(l.current), s(e);
  };
  return /* @__PURE__ */ P.jsxs("div", { className: G(yr.toast, yr[n]), role: "status", "aria-live": "polite", children: [
    /* @__PURE__ */ P.jsxs("div", { className: yr.content, children: [
      t && /* @__PURE__ */ P.jsx("div", { className: yr.title, children: t }),
      r && /* @__PURE__ */ P.jsx("div", { className: yr.description, children: r })
    ] }),
    /* @__PURE__ */ P.jsxs("div", { className: yr.actions, children: [
      a && /* @__PURE__ */ P.jsx(
        "button",
        {
          type: "button",
          onClick: () => {
            a.onClick(), u();
          },
          className: yr.actionButton,
          children: a.label
        }
      ),
      o && /* @__PURE__ */ P.jsx(
        "button",
        {
          type: "button",
          onClick: u,
          className: yr.closeButton,
          "aria-label": "Cerrar",
          children: /* @__PURE__ */ P.jsx(
            "svg",
            {
              width: "16",
              height: "16",
              viewBox: "0 0 16 16",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              "aria-hidden": "true",
              children: /* @__PURE__ */ P.jsx(
                "path",
                {
                  d: "M12 4L4 12M4 4L12 12",
                  stroke: "currentColor",
                  strokeWidth: "1.5",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                }
              )
            }
          )
        }
      )
    ] })
  ] });
}, kE = ({ toasts: e, position: t, onDismiss: r }) => e.length === 0 ? null : ur(
  /* @__PURE__ */ P.jsx("div", { className: G(yr.container, yr[t || "top-right"]), children: e.map((n) => /* @__PURE__ */ P.jsx(jE, { ...n, onDismiss: r }, n.id)) }),
  document.body
), a5 = ({
  children: e,
  position: t = "top-right",
  maxToasts: r = 3
}) => {
  const [n, i] = ee([]), a = Z(0), o = Q(
    (u) => {
      const c = `toast-${a.current++}`;
      return i((d) => {
        let f = [
          ...d,
          {
            id: c,
            ...u,
            duration: u.duration ?? 5e3,
            closable: u.closable ?? !0,
            createdAt: Date.now()
          }
        ];
        return f.length > r && (f = f.slice(-r)), f;
      }), c;
    },
    [r]
  ), s = Q((u) => {
    i((c) => c.filter((d) => d.id !== u));
  }, []), l = Q(() => {
    i([]);
  }, []);
  return /* @__PURE__ */ P.jsxs(oy.Provider, { value: { toast: o, dismiss: s, dismissAll: l }, children: [
    e,
    /* @__PURE__ */ P.jsx(kE, { toasts: n, position: t, onDismiss: s })
  ] });
}, TE = "Grid-module__grid___h49fk", CE = "Grid-module__cols-1___2Sbp9", DE = "Grid-module__cols-2___HBTqH", IE = "Grid-module__cols-3___ifJfK", ME = "Grid-module__cols-4___FX3yW", NE = "Grid-module__cols-6___Baxo0", $E = "Grid-module__cols-12___6DD-0", LE = "Grid-module__autoFill___tRTFj", RE = "Grid-module__autoFit___zY9VZ", BE = "Grid-module__gap-0___6-VjP", zE = "Grid-module__gap-1___6xaJC", FE = "Grid-module__gap-2___vGPZZ", WE = "Grid-module__gap-3___kPBru", KE = "Grid-module__gap-4___bURyC", VE = "Grid-module__gap-6___nGIvF", GE = "Grid-module__gap-8___Vz86z", HE = "Grid-module__item___hwGjW", YE = "Grid-module__col-span-1___v-8Vp", UE = "Grid-module__col-span-2___92qrN", qE = "Grid-module__col-span-3___6dvEF", XE = "Grid-module__col-span-4___LW98o", ZE = "Grid-module__col-span-6___NjwY2", QE = "Grid-module__col-span-12___RJ5Ll", JE = "Grid-module__row-span-1___6I88Q", eA = "Grid-module__row-span-2___nC38T", tA = "Grid-module__row-span-3___hEApQ", rA = "Grid-module__row-span-4___05D8a", nA = "Grid-module__sm-cols-1___sAuS2", iA = "Grid-module__sm-cols-2___xsqYo", aA = "Grid-module__sm-cols-3___zZbIe", oA = "Grid-module__sm-cols-4___Bviv0", sA = "Grid-module__sm-cols-6___oIbV5", lA = "Grid-module__sm-cols-12___4VcXd", uA = "Grid-module__md-cols-1___5bAU8", cA = "Grid-module__md-cols-2___-GZDG", dA = "Grid-module__md-cols-3___h555X", fA = "Grid-module__md-cols-4___NniY1", hA = "Grid-module__md-cols-6___ijy1S", pA = "Grid-module__md-cols-12___QnfBv", mA = "Grid-module__lg-cols-1___xTQ-E", vA = "Grid-module__lg-cols-2___2rPT9", yA = "Grid-module__lg-cols-3___NfaGh", gA = "Grid-module__lg-cols-4___UAp5w", _A = "Grid-module__lg-cols-6___b4Zj-", bA = "Grid-module__lg-cols-12___WGpkM", wA = "Grid-module__xl-cols-1___-xomV", xA = "Grid-module__xl-cols-2___A6TSn", OA = "Grid-module__xl-cols-3___Xlz9g", PA = "Grid-module__xl-cols-4___CzFVY", EA = "Grid-module__xl-cols-6___7Qcd4", AA = "Grid-module__xl-cols-12___wAtXg", Xt = {
  grid: TE,
  "cols-1": "Grid-module__cols-1___2Sbp9",
  cols1: CE,
  "cols-2": "Grid-module__cols-2___HBTqH",
  cols2: DE,
  "cols-3": "Grid-module__cols-3___ifJfK",
  cols3: IE,
  "cols-4": "Grid-module__cols-4___FX3yW",
  cols4: ME,
  "cols-6": "Grid-module__cols-6___Baxo0",
  cols6: NE,
  "cols-12": "Grid-module__cols-12___6DD-0",
  cols12: $E,
  autoFill: LE,
  autoFit: RE,
  "gap-0": "Grid-module__gap-0___6-VjP",
  gap0: BE,
  "gap-1": "Grid-module__gap-1___6xaJC",
  gap1: zE,
  "gap-2": "Grid-module__gap-2___vGPZZ",
  gap2: FE,
  "gap-3": "Grid-module__gap-3___kPBru",
  gap3: WE,
  "gap-4": "Grid-module__gap-4___bURyC",
  gap4: KE,
  "gap-6": "Grid-module__gap-6___nGIvF",
  gap6: VE,
  "gap-8": "Grid-module__gap-8___Vz86z",
  gap8: GE,
  item: HE,
  "col-span-1": "Grid-module__col-span-1___v-8Vp",
  colSpan1: YE,
  "col-span-2": "Grid-module__col-span-2___92qrN",
  colSpan2: UE,
  "col-span-3": "Grid-module__col-span-3___6dvEF",
  colSpan3: qE,
  "col-span-4": "Grid-module__col-span-4___LW98o",
  colSpan4: XE,
  "col-span-6": "Grid-module__col-span-6___NjwY2",
  colSpan6: ZE,
  "col-span-12": "Grid-module__col-span-12___RJ5Ll",
  colSpan12: QE,
  "row-span-1": "Grid-module__row-span-1___6I88Q",
  rowSpan1: JE,
  "row-span-2": "Grid-module__row-span-2___nC38T",
  rowSpan2: eA,
  "row-span-3": "Grid-module__row-span-3___hEApQ",
  rowSpan3: tA,
  "row-span-4": "Grid-module__row-span-4___05D8a",
  rowSpan4: rA,
  "sm-cols-1": "Grid-module__sm-cols-1___sAuS2",
  smCols1: nA,
  "sm-cols-2": "Grid-module__sm-cols-2___xsqYo",
  smCols2: iA,
  "sm-cols-3": "Grid-module__sm-cols-3___zZbIe",
  smCols3: aA,
  "sm-cols-4": "Grid-module__sm-cols-4___Bviv0",
  smCols4: oA,
  "sm-cols-6": "Grid-module__sm-cols-6___oIbV5",
  smCols6: sA,
  "sm-cols-12": "Grid-module__sm-cols-12___4VcXd",
  smCols12: lA,
  "md-cols-1": "Grid-module__md-cols-1___5bAU8",
  mdCols1: uA,
  "md-cols-2": "Grid-module__md-cols-2___-GZDG",
  mdCols2: cA,
  "md-cols-3": "Grid-module__md-cols-3___h555X",
  mdCols3: dA,
  "md-cols-4": "Grid-module__md-cols-4___NniY1",
  mdCols4: fA,
  "md-cols-6": "Grid-module__md-cols-6___ijy1S",
  mdCols6: hA,
  "md-cols-12": "Grid-module__md-cols-12___QnfBv",
  mdCols12: pA,
  "lg-cols-1": "Grid-module__lg-cols-1___xTQ-E",
  lgCols1: mA,
  "lg-cols-2": "Grid-module__lg-cols-2___2rPT9",
  lgCols2: vA,
  "lg-cols-3": "Grid-module__lg-cols-3___NfaGh",
  lgCols3: yA,
  "lg-cols-4": "Grid-module__lg-cols-4___UAp5w",
  lgCols4: gA,
  "lg-cols-6": "Grid-module__lg-cols-6___b4Zj-",
  lgCols6: _A,
  "lg-cols-12": "Grid-module__lg-cols-12___WGpkM",
  lgCols12: bA,
  "xl-cols-1": "Grid-module__xl-cols-1___-xomV",
  xlCols1: wA,
  "xl-cols-2": "Grid-module__xl-cols-2___A6TSn",
  xlCols2: xA,
  "xl-cols-3": "Grid-module__xl-cols-3___Xlz9g",
  xlCols3: OA,
  "xl-cols-4": "Grid-module__xl-cols-4___CzFVY",
  xlCols4: PA,
  "xl-cols-6": "Grid-module__xl-cols-6___7Qcd4",
  xlCols6: EA,
  "xl-cols-12": "Grid-module__xl-cols-12___wAtXg",
  xlCols12: AA
}, o5 = re(function({ children: t, cols: r = 1, gap: n, responsive: i, autoFill: a, autoFit: o, className: s }, l) {
  return /* @__PURE__ */ P.jsx(
    "div",
    {
      ref: l,
      className: G(
        Xt.grid,
        !a && !o && Xt[`cols-${r}`],
        a && Xt.autoFill,
        o && Xt.autoFit,
        (i == null ? void 0 : i.sm) && Xt[`sm-cols-${i.sm}`],
        (i == null ? void 0 : i.md) && Xt[`md-cols-${i.md}`],
        (i == null ? void 0 : i.lg) && Xt[`lg-cols-${i.lg}`],
        (i == null ? void 0 : i.xl) && Xt[`xl-cols-${i.xl}`],
        n !== void 0 && Xt[`gap-${n}`],
        s
      ),
      children: t
    }
  );
}), s5 = re(function({ children: t, colSpan: r, rowSpan: n, className: i }, a) {
  return /* @__PURE__ */ P.jsx(
    "div",
    {
      ref: a,
      className: G(
        Xt.item,
        r !== void 0 && Xt[`col-span-${r}`],
        n !== void 0 && Xt[`row-span-${n}`],
        i
      ),
      children: t
    }
  );
}), SA = "Flex-module__flex___1d7dE", jA = "Flex-module__direction-row___8Nq-8", kA = "Flex-module__direction-column___kkxl5", TA = "Flex-module__direction-row-reverse___2LK5S", CA = "Flex-module__direction-column-reverse___YhBsx", DA = "Flex-module__justify-start___HCcHE", IA = "Flex-module__justify-center___0-Cqo", MA = "Flex-module__justify-end___7-XIl", NA = "Flex-module__justify-space-between___MHsnF", $A = "Flex-module__justify-space-around___iAJhD", LA = "Flex-module__justify-space-evenly___VWpAm", RA = "Flex-module__align-start___cOMV-", BA = "Flex-module__align-center___BO-Hm", zA = "Flex-module__align-end___5-MzN", FA = "Flex-module__align-stretch___F0gdE", WA = "Flex-module__align-baseline___6KpEJ", KA = "Flex-module__gap-0___mCY1u", VA = "Flex-module__gap-1___V9QsN", GA = "Flex-module__gap-2___diM8O", HA = "Flex-module__gap-3___4AbgK", YA = "Flex-module__gap-4___LU8OA", UA = "Flex-module__gap-6___j9sxS", qA = "Flex-module__gap-8___JNcvg", XA = "Flex-module__wrap___86xzZ", ni = {
  flex: SA,
  "direction-row": "Flex-module__direction-row___8Nq-8",
  directionRow: jA,
  "direction-column": "Flex-module__direction-column___kkxl5",
  directionColumn: kA,
  "direction-row-reverse": "Flex-module__direction-row-reverse___2LK5S",
  directionRowReverse: TA,
  "direction-column-reverse": "Flex-module__direction-column-reverse___YhBsx",
  directionColumnReverse: CA,
  "justify-start": "Flex-module__justify-start___HCcHE",
  justifyStart: DA,
  "justify-center": "Flex-module__justify-center___0-Cqo",
  justifyCenter: IA,
  "justify-end": "Flex-module__justify-end___7-XIl",
  justifyEnd: MA,
  "justify-space-between": "Flex-module__justify-space-between___MHsnF",
  justifySpaceBetween: NA,
  "justify-space-around": "Flex-module__justify-space-around___iAJhD",
  justifySpaceAround: $A,
  "justify-space-evenly": "Flex-module__justify-space-evenly___VWpAm",
  justifySpaceEvenly: LA,
  "align-start": "Flex-module__align-start___cOMV-",
  alignStart: RA,
  "align-center": "Flex-module__align-center___BO-Hm",
  alignCenter: BA,
  "align-end": "Flex-module__align-end___5-MzN",
  alignEnd: zA,
  "align-stretch": "Flex-module__align-stretch___F0gdE",
  alignStretch: FA,
  "align-baseline": "Flex-module__align-baseline___6KpEJ",
  alignBaseline: WA,
  "gap-0": "Flex-module__gap-0___mCY1u",
  gap0: KA,
  "gap-1": "Flex-module__gap-1___V9QsN",
  gap1: VA,
  "gap-2": "Flex-module__gap-2___diM8O",
  gap2: GA,
  "gap-3": "Flex-module__gap-3___4AbgK",
  gap3: HA,
  "gap-4": "Flex-module__gap-4___LU8OA",
  gap4: YA,
  "gap-6": "Flex-module__gap-6___j9sxS",
  gap6: UA,
  "gap-8": "Flex-module__gap-8___JNcvg",
  gap8: qA,
  wrap: XA
}, ZA = re(function({
  children: t,
  direction: r = "row",
  justify: n = "start",
  align: i = "stretch",
  gap: a,
  wrap: o = !1,
  className: s
}, l) {
  return /* @__PURE__ */ P.jsx(
    "div",
    {
      ref: l,
      className: G(
        ni.flex,
        ni[`direction-${r}`],
        ni[`justify-${n}`],
        ni[`align-${i}`],
        a !== void 0 && ni[`gap-${a}`],
        o && ni.wrap,
        s
      ),
      children: t
    }
  );
}), l5 = re(function({ children: t, justify: r, align: n, spacing: i, wrap: a, className: o, ...s }, l) {
  return /* @__PURE__ */ P.jsx(
    ZA,
    {
      ref: l,
      direction: "column",
      justify: r,
      align: n,
      gap: i,
      wrap: a,
      className: o,
      ...s,
      children: t
    }
  );
}), QA = "Tabs-module__tabs___QzIkz", JA = "Tabs-module__horizontal___mxguL", eS = "Tabs-module__vertical___W3hzW", tS = "Tabs-module__list___qRVME", rS = "Tabs-module__trigger___HkxiQ", nS = "Tabs-module__disabled___9wOLj", iS = "Tabs-module__underline___LcXNP", aS = "Tabs-module__active___PTNtG", oS = "Tabs-module__enclosed___zm52c", sS = "Tabs-module__soft___hEzhk", lS = "Tabs-module__content___A4evF", dn = {
  tabs: QA,
  horizontal: JA,
  vertical: eS,
  list: tS,
  trigger: rS,
  disabled: nS,
  underline: iS,
  active: aS,
  enclosed: oS,
  soft: sS,
  content: lS
}, sy = Ne(null);
function bc() {
  const e = He(sy);
  if (!e)
    throw new Error("Tabs compound components must be used within Tabs");
  return e;
}
const u5 = ({
  children: e,
  value: t,
  defaultValue: r = "",
  onChange: n,
  variant: i = "underline",
  orientation: a = "horizontal",
  className: o
}) => {
  const s = t !== void 0, [l, u] = ee(r), c = s ? t : l, d = (f) => {
    s || u(f), n == null || n(f);
  };
  return /* @__PURE__ */ P.jsx(sy.Provider, { value: { value: c, onChange: d, variant: i, orientation: a }, children: /* @__PURE__ */ P.jsx(
    "div",
    {
      className: G(
        dn.tabs,
        dn[a],
        o
      ),
      children: e
    }
  ) });
}, c5 = ({ children: e, className: t }) => {
  const { orientation: r } = bc();
  return /* @__PURE__ */ P.jsx(
    "div",
    {
      role: "tablist",
      "aria-orientation": r,
      className: G(dn.list, t),
      children: e
    }
  );
}, d5 = ({
  children: e,
  value: t,
  disabled: r = !1,
  className: n
}) => {
  const { value: i, onChange: a, orientation: o, variant: s } = bc(), l = i === t, u = (c) => {
    var h, p, v, m, y, _, O, b, x;
    if (r) return;
    const d = o === "horizontal", f = o === "vertical";
    if (d && (c.key === "ArrowLeft" || c.key === "ArrowRight") || f && (c.key === "ArrowUp" || c.key === "ArrowDown")) {
      c.preventDefault();
      const w = ((h = c.currentTarget.parentElement) == null ? void 0 : h.querySelectorAll('[role="tab"]')) || [], E = Array.from(w).indexOf(c.currentTarget);
      let S = E;
      c.key === "ArrowRight" || c.key === "ArrowDown" ? S = (E + 1) % w.length : S = (E - 1 + w.length) % w.length, (p = w[S]) == null || p.focus();
      const k = (v = w[S]) == null ? void 0 : v.getAttribute("data-value");
      k && a(k);
    }
    if (c.key === "Home") {
      c.preventDefault();
      const w = ((m = c.currentTarget.parentElement) == null ? void 0 : m.querySelectorAll('[role="tab"]')) || [];
      (y = w[0]) == null || y.focus();
      const E = (_ = w[0]) == null ? void 0 : _.getAttribute("data-value");
      E && a(E);
    }
    if (c.key === "End") {
      c.preventDefault();
      const w = ((O = c.currentTarget.parentElement) == null ? void 0 : O.querySelectorAll('[role="tab"]')) || [], E = w.length - 1;
      (b = w[E]) == null || b.focus();
      const S = (x = w[E]) == null ? void 0 : x.getAttribute("data-value");
      S && a(S);
    }
  };
  return /* @__PURE__ */ P.jsx(
    "button",
    {
      role: "tab",
      "aria-selected": l,
      "aria-controls": `tab-content-${t}`,
      "data-value": t,
      disabled: r,
      onKeyDown: u,
      onClick: () => !r && a(t),
      className: G(
        dn.trigger,
        dn[s],
        l && dn.active,
        r && dn.disabled,
        n
      ),
      children: e
    }
  );
}, f5 = ({
  children: e,
  value: t,
  lazy: r = !1,
  className: n
}) => {
  const { value: i } = bc(), [a, o] = Oe.useState(!r);
  if (Oe.useEffect(() => {
    i === t && !a && o(!0);
  }, [i, t, a]), r && !a) return null;
  const s = i === t;
  return /* @__PURE__ */ P.jsx(
    "div",
    {
      role: "tabpanel",
      id: `tab-content-${t}`,
      hidden: !s,
      className: G(dn.content, n),
      children: e
    }
  );
}, uS = "Accordion-module__accordion___LVhhv", cS = "Accordion-module__item___7ryVk", dS = "Accordion-module__disabled___x7TBB", fS = "Accordion-module__trigger___9BYFY", hS = "Accordion-module__triggerContent___tqrKZ", pS = "Accordion-module__chevron___i-HVZ", mS = "Accordion-module__open___98jLY", vS = "Accordion-module__content___PEM9t", Lr = {
  accordion: uS,
  item: cS,
  disabled: dS,
  trigger: fS,
  triggerContent: hS,
  chevron: pS,
  open: mS,
  content: vS
}, ly = Ne(null);
function uy() {
  const e = He(ly);
  if (!e)
    throw new Error("Accordion compound components must be used within Accordion");
  return e;
}
const h5 = ({
  children: e,
  value: t,
  defaultValue: r = "",
  onChange: n,
  type: i = "single",
  collapsible: a = !1,
  className: o
}) => {
  const s = t !== void 0, [l, u] = ee(r), c = s ? t : l, d = (h) => {
    let p;
    if (i === "single")
      p = a && c === h ? "" : h;
    else {
      const v = Array.isArray(c) ? c : [];
      p = v.includes(h) ? v.filter((m) => m !== h) : [...v, h];
    }
    s || u(p), n == null || n(p);
  }, f = (h) => {
    typeof h == "string" && d(h);
  };
  return /* @__PURE__ */ P.jsx(ly.Provider, { value: { value: c, onChange: f, type: i, collapsible: a }, children: /* @__PURE__ */ P.jsx("div", { className: G(Lr.accordion, o), children: e }) });
}, p5 = ({
  children: e,
  value: t,
  disabled: r = !1,
  className: n
}) => {
  const { value: i } = uy(), a = Array.isArray(i) ? i.includes(t) : i === t;
  return /* @__PURE__ */ P.jsx(
    "div",
    {
      className: G(
        Lr.item,
        a && Lr.open,
        r && Lr.disabled,
        n
      ),
      children: /* @__PURE__ */ P.jsx(cy.Provider, { value: { value: t, isOpen: a, disabled: r }, children: e })
    }
  );
}, cy = Ne(null);
function dy() {
  const e = He(cy);
  if (!e)
    throw new Error("AccordionTrigger/Content must be used within AccordionItem");
  return e;
}
const m5 = ({
  children: e,
  className: t
}) => {
  const { onChange: r } = uy(), { value: n, isOpen: i, disabled: a } = dy(), o = (s) => {
    var l, u, c, d, f, h;
    if (!a) {
      if ((s.key === "Enter" || s.key === " ") && (s.preventDefault(), r(n)), s.key === "ArrowDown") {
        s.preventDefault();
        const p = ((u = (l = s.currentTarget.parentElement) == null ? void 0 : l.parentElement) == null ? void 0 : u.querySelectorAll('[role="button"]')) || [], m = (Array.from(p).indexOf(s.currentTarget) + 1) % p.length;
        (c = p[m]) == null || c.focus();
      }
      if (s.key === "ArrowUp") {
        s.preventDefault();
        const p = ((f = (d = s.currentTarget.parentElement) == null ? void 0 : d.parentElement) == null ? void 0 : f.querySelectorAll('[role="button"]')) || [], m = (Array.from(p).indexOf(s.currentTarget) - 1 + p.length) % p.length;
        (h = p[m]) == null || h.focus();
      }
    }
  };
  return /* @__PURE__ */ P.jsxs(
    "button",
    {
      type: "button",
      role: "button",
      onClick: () => !a && r(n),
      onKeyDown: o,
      "aria-expanded": i,
      "aria-controls": `accordion-content-${n}`,
      disabled: a,
      className: G(Lr.trigger, t),
      children: [
        /* @__PURE__ */ P.jsx("span", { className: Lr.triggerContent, children: e }),
        /* @__PURE__ */ P.jsx("span", { className: G(Lr.chevron, i && Lr.open), "aria-hidden": "true", children: /* @__PURE__ */ P.jsx("svg", { viewBox: "0 0 20 20", fill: "currentColor", children: /* @__PURE__ */ P.jsx(
          "path",
          {
            fillRule: "evenodd",
            d: "M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z",
            clipRule: "evenodd"
          }
        ) }) })
      ]
    }
  );
}, v5 = ({
  children: e,
  className: t
}) => {
  const { value: r, isOpen: n } = dy();
  return n ? /* @__PURE__ */ P.jsx(
    "div",
    {
      id: `accordion-content-${r}`,
      role: "region",
      className: G(Lr.content, t),
      children: e
    }
  ) : null;
}, yS = "Tooltip-module__tooltip___UA7H9", gS = "Tooltip-module__fadeIn___Hyd9M", _S = "Tooltip-module__arrow___4zROk", bS = "Tooltip-module__top___m2tnn", wS = "Tooltip-module__bottom___9Twz4", xS = "Tooltip-module__left___UPdrG", OS = "Tooltip-module__right___CV--T", Tl = {
  tooltip: yS,
  fadeIn: gS,
  arrow: _S,
  top: bS,
  bottom: wS,
  left: xS,
  right: OS
}, PS = Oe.forwardRef(
  ({
    children: e,
    content: t,
    position: r = "top",
    arrow: n = !1,
    delay: i = 200,
    className: a
  }, o) => {
    const [s, l] = ee(!1), [u, c] = ee({ top: 0, left: 0 }), d = Z(null), f = Z(null), h = Z();
    ya(o, () => f.current);
    const p = () => {
      if (!d.current || !f.current) return;
      const x = d.current.getBoundingClientRect(), w = f.current.getBoundingClientRect(), E = 8;
      let S = 0, k = 0;
      switch (r) {
        case "top":
          S = x.top - w.height - E, k = x.left + x.width / 2 - w.width / 2;
          break;
        case "bottom":
          S = x.bottom + E, k = x.left + x.width / 2 - w.width / 2;
          break;
        case "left":
          S = x.top + x.height / 2 - w.height / 2, k = x.left - w.width - E;
          break;
        case "right":
          S = x.top + x.height / 2 - w.height / 2, k = x.right + E;
          break;
      }
      const C = 8;
      k < C && (k = C), k + w.width > window.innerWidth - C && (k = window.innerWidth - w.width - C), S < C && (S = C), S + w.height > window.innerHeight - C && (S = window.innerHeight - w.height - C), c({ top: S, left: k });
    }, v = () => {
      h.current = setTimeout(() => {
        l(!0);
      }, i);
    }, m = () => {
      h.current && clearTimeout(h.current), l(!1);
    }, y = () => {
      l(!0);
    }, _ = () => {
      l(!1);
    };
    se(() => {
      s && p();
    }, [s, r]), se(() => () => {
      h.current && clearTimeout(h.current);
    }, []);
    const O = Oe.cloneElement(e, {
      ref: d,
      onMouseEnter: v,
      onMouseLeave: m,
      onFocus: y,
      onBlur: _,
      "aria-describedby": s ? "tooltip" : void 0
    }), b = s ? ur(
      /* @__PURE__ */ P.jsxs(
        "div",
        {
          ref: f,
          id: "tooltip",
          role: "tooltip",
          className: G(Tl.tooltip, Tl[r], a),
          style: {
            top: `${u.top}px`,
            left: `${u.left}px`
          },
          children: [
            t,
            n && /* @__PURE__ */ P.jsx("div", { className: Tl.arrow })
          ]
        }
      ),
      document.body
    ) : null;
    return /* @__PURE__ */ P.jsxs(P.Fragment, { children: [
      O,
      b
    ] });
  }
);
PS.displayName = "Tooltip";
const ES = "Popover-module__popover___E9K9X", AS = "Popover-module__fadeIn___o3yPl", SS = "Popover-module__arrow___5A-0e", jS = "Popover-module__top___TYlrh", kS = "Popover-module__bottom___wGs70", TS = "Popover-module__left___h7fCr", CS = "Popover-module__right___--bJW", Cl = {
  popover: ES,
  fadeIn: AS,
  arrow: SS,
  top: jS,
  bottom: kS,
  left: TS,
  right: CS
}, DS = Oe.forwardRef(
  ({
    children: e,
    content: t,
    trigger: r = "click",
    open: n,
    onOpenChange: i,
    position: a = "bottom",
    arrow: o = !1,
    className: s
  }, l) => {
    const [u, c] = ee(!1), [d, f] = ee({ top: 0, left: 0 }), h = Z(null), p = Z(null), v = n !== void 0, m = v ? n : u;
    ya(l, () => p.current);
    const y = (S) => {
      v || c(S), i == null || i(S);
    }, _ = () => {
      if (!h.current || !p.current) return;
      const S = h.current.getBoundingClientRect(), k = p.current.getBoundingClientRect(), C = 8;
      let I = 0, j = 0;
      switch (a) {
        case "top":
          I = S.top - k.height - C, j = S.left + S.width / 2 - k.width / 2;
          break;
        case "bottom":
          I = S.bottom + C, j = S.left + S.width / 2 - k.width / 2;
          break;
        case "left":
          I = S.top + S.height / 2 - k.height / 2, j = S.left - k.width - C;
          break;
        case "right":
          I = S.top + S.height / 2 - k.height / 2, j = S.right + C;
          break;
      }
      const M = 8;
      j < M && (j = M), j + k.width > window.innerWidth - M && (j = window.innerWidth - k.width - M), I < M && (I = M), I + k.height > window.innerHeight - M && (I = window.innerHeight - k.height - M), f({ top: I, left: j });
    }, O = () => {
      r === "click" && y(!m);
    }, b = () => {
      r === "hover" && y(!0);
    }, x = () => {
      r === "hover" && y(!1);
    };
    se(() => {
      if (!m || r === "manual") return;
      const S = (C) => {
        h.current && !h.current.contains(C.target) && p.current && !p.current.contains(C.target) && y(!1);
      }, k = (C) => {
        C.key === "Escape" && y(!1);
      };
      return document.addEventListener("mousedown", S), document.addEventListener("keydown", k), () => {
        document.removeEventListener("mousedown", S), document.removeEventListener("keydown", k);
      };
    }, [m, r]), se(() => {
      m && _();
    }, [m, a]);
    const w = Oe.cloneElement(e, {
      ref: h,
      onClick: O,
      onMouseEnter: b,
      onMouseLeave: x
    }), E = m ? ur(
      /* @__PURE__ */ P.jsxs(
        "div",
        {
          ref: p,
          role: "dialog",
          "aria-label": "Popover",
          className: G(Cl.popover, Cl[a], s),
          style: {
            top: `${d.top}px`,
            left: `${d.left}px`
          },
          onMouseEnter: b,
          onMouseLeave: x,
          children: [
            t,
            o && /* @__PURE__ */ P.jsx("div", { className: Cl.arrow })
          ]
        }
      ),
      document.body
    ) : null;
    return /* @__PURE__ */ P.jsxs(P.Fragment, { children: [
      w,
      E
    ] });
  }
);
DS.displayName = "Popover";
function fy(e, t, r) {
  function n(s, l) {
    if (s._zod || Object.defineProperty(s, "_zod", {
      value: {
        def: l,
        constr: o,
        traits: /* @__PURE__ */ new Set()
      },
      enumerable: !1
    }), s._zod.traits.has(e))
      return;
    s._zod.traits.add(e), t(s, l);
    const u = o.prototype, c = Object.keys(u);
    for (let d = 0; d < c.length; d++) {
      const f = c[d];
      f in s || (s[f] = u[f].bind(s));
    }
  }
  const i = (r == null ? void 0 : r.Parent) ?? Object;
  class a extends i {
  }
  Object.defineProperty(a, "name", { value: e });
  function o(s) {
    var l;
    const u = r != null && r.Parent ? new a() : this;
    n(u, s), (l = u._zod).deferred ?? (l.deferred = []);
    for (const c of u._zod.deferred)
      c();
    return u;
  }
  return Object.defineProperty(o, "init", { value: n }), Object.defineProperty(o, Symbol.hasInstance, {
    value: (s) => {
      var l, u;
      return r != null && r.Parent && s instanceof r.Parent ? !0 : (u = (l = s == null ? void 0 : s._zod) == null ? void 0 : l.traits) == null ? void 0 : u.has(e);
    }
  }), Object.defineProperty(o, "name", { value: e }), o;
}
function du(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
const IS = (e, t) => {
  e.name = "$ZodError", Object.defineProperty(e, "_zod", {
    value: e._zod,
    enumerable: !1
  }), Object.defineProperty(e, "issues", {
    value: t,
    enumerable: !1
  }), e.message = JSON.stringify(t, du, 2), Object.defineProperty(e, "toString", {
    value: () => e.message,
    enumerable: !1
  });
}, MS = fy("$ZodError", IS);
function NS(e, t = (r) => r.message) {
  const r = {}, n = [];
  for (const i of e.issues)
    i.path.length > 0 ? (r[i.path[0]] = r[i.path[0]] || [], r[i.path[0]].push(t(i))) : n.push(t(i));
  return { formErrors: n, fieldErrors: r };
}
function $S(e, t = (r) => r.message) {
  const r = { _errors: [] }, n = (i) => {
    for (const a of i.issues)
      if (a.code === "invalid_union" && a.errors.length)
        a.errors.map((o) => n({ issues: o }));
      else if (a.code === "invalid_key")
        n({ issues: a.issues });
      else if (a.code === "invalid_element")
        n({ issues: a.issues });
      else if (a.path.length === 0)
        r._errors.push(t(a));
      else {
        let o = r, s = 0;
        for (; s < a.path.length; ) {
          const l = a.path[s];
          s === a.path.length - 1 ? (o[l] = o[l] || { _errors: [] }, o[l]._errors.push(t(a))) : o[l] = o[l] || { _errors: [] }, o = o[l], s++;
        }
      }
  };
  return n(e), r;
}
var Uf;
class LS {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(t, ...r) {
    const n = r[0];
    return this._map.set(t, n), n && typeof n == "object" && "id" in n && this._idmap.set(n.id, t), this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(t) {
    const r = this._map.get(t);
    return r && typeof r == "object" && "id" in r && this._idmap.delete(r.id), this._map.delete(t), this;
  }
  get(t) {
    const r = t._zod.parent;
    if (r) {
      const n = { ...this.get(r) ?? {} };
      delete n.id;
      const i = { ...n, ...this._map.get(t) };
      return Object.keys(i).length ? i : void 0;
    }
    return this._map.get(t);
  }
  has(t) {
    return this._map.has(t);
  }
}
function RS() {
  return new LS();
}
(Uf = globalThis).__zod_globalRegistry ?? (Uf.__zod_globalRegistry = RS());
const BS = (e, t) => {
  MS.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
    format: {
      value: (r) => $S(e, r)
      // enumerable: false,
    },
    flatten: {
      value: (r) => NS(e, r)
      // enumerable: false,
    },
    addIssue: {
      value: (r) => {
        e.issues.push(r), e.message = JSON.stringify(e.issues, du, 2);
      }
      // enumerable: false,
    },
    addIssues: {
      value: (r) => {
        e.issues.push(...r), e.message = JSON.stringify(e.issues, du, 2);
      }
      // enumerable: false,
    },
    isEmpty: {
      get() {
        return e.issues.length === 0;
      }
      // enumerable: false,
    }
  });
}, qf = fy("ZodError", BS), hy = Ne(void 0), zS = Oe.forwardRef(
  ({
    children: e,
    onSubmit: t,
    initialValues: r = {},
    validationSchema: n,
    validateOnChange: i = !0,
    validateOnBlur: a = !0,
    validateOnSubmit: o = !0
  }, s) => {
    const [l, u] = ee(r), [c, d] = ee({}), [f, h] = ee({}), [p, v] = ee(!1), m = Object.keys(l).some((j) => l[j] !== r[j]), y = Object.keys(c).length === 0, _ = Q(
      async (j, M) => {
        var $, z;
        if (n)
          try {
            const Y = ($ = n.pick) == null ? void 0 : $.call(n, { [j]: !0 });
            Y && await Y.parseAsync({ [j]: M });
            return;
          } catch (Y) {
            if (Y instanceof qf) {
              const U = Y.errors || Y.issues;
              return ((z = U == null ? void 0 : U[0]) == null ? void 0 : z.message) || "Validation error";
            }
            return "Validation error";
          }
      },
      [n]
    ), O = Q(async () => {
      if (!n) return {};
      try {
        return await n.parseAsync(l), {};
      } catch (j) {
        if (j instanceof qf) {
          const M = {}, $ = j.errors || j.issues;
          return $ == null || $.forEach((z) => {
            var U;
            const Y = ((U = z.path) == null ? void 0 : U.join(".")) || "unknown";
            M[Y] = z.message;
          }), M;
        }
        return {};
      }
    }, [n, l]), b = Q(
      async (j, M) => {
        if (u(($) => ({ ...$, [j]: M })), i) {
          const $ = await _(j, M);
          d((z) => {
            const Y = { ...z };
            return $ ? Y[j] = $ : delete Y[j], Y;
          });
        }
      },
      [i, _]
    ), x = Q(
      async (j) => {
        if (h((M) => ({ ...M, [j]: !0 })), a) {
          const M = await _(j, l[j]);
          d(($) => {
            const z = { ...$ };
            return M ? z[j] = M : delete z[j], z;
          });
        }
      },
      [a, _, l]
    ), w = Q((j, M) => {
      u(($) => ({ ...$, [j]: M }));
    }, []), E = Q((j, M) => {
      d(($) => ({ ...$, [j]: M }));
    }, []), S = Q((j, M) => {
      h(($) => ({ ...$, [j]: M }));
    }, []), k = Q(() => {
      u(r), d({}), h({});
    }, [r]), C = Q(
      async (j) => {
        if (j.preventDefault(), o) {
          const M = await O();
          if (d(M), Object.keys(M).length > 0)
            return;
        }
        v(!0);
        try {
          await t(l);
        } finally {
          v(!1);
        }
      },
      [o, O, t, l]
    ), I = {
      values: l,
      errors: c,
      touched: f,
      isValid: y,
      isSubmitting: p,
      isDirty: m,
      handleChange: b,
      handleBlur: x,
      setFieldValue: w,
      setFieldError: E,
      setFieldTouched: S,
      reset: k
    };
    return /* @__PURE__ */ P.jsx(hy.Provider, { value: I, children: /* @__PURE__ */ P.jsx("form", { ref: s, onSubmit: C, noValidate: !0, children: e }) });
  }
);
zS.displayName = "Form";
const FS = () => {
  const e = He(hy);
  if (!e)
    throw new Error("useFormContext must be used within a Form component");
  return e;
}, y5 = ({ name: e, children: t }) => {
  const { values: r, errors: n, touched: i, handleChange: a, handleBlur: o } = FS();
  return /* @__PURE__ */ P.jsx(P.Fragment, { children: t({
    value: r[e],
    onChange: (s) => a(e, s),
    onBlur: () => o(e),
    error: i[e] ? n[e] : void 0,
    touched: i[e] || !1
  }) });
}, WS = Oe.forwardRef(
  ({ children: e, required: t, ...r }, n) => /* @__PURE__ */ P.jsxs("label", { ref: n, ...r, children: [
    e,
    t && /* @__PURE__ */ P.jsx("span", { "aria-label": "required", children: " *" })
  ] })
);
WS.displayName = "FormLabel";
const KS = Oe.forwardRef(
  ({ error: e, children: t, ...r }, n) => /* @__PURE__ */ P.jsx("div", { ref: n, ...r, "aria-invalid": !!e, children: t })
);
KS.displayName = "FormControl";
const VS = Oe.forwardRef(
  ({ children: e, ...t }, r) => /* @__PURE__ */ P.jsx("div", { ref: r, role: "alert", ...t, children: e })
);
VS.displayName = "FormError";
const GS = Oe.forwardRef(
  ({ children: e, ...t }, r) => /* @__PURE__ */ P.jsx("div", { ref: r, ...t, children: e })
);
GS.displayName = "FormDescription";
const HS = "Autocomplete-module__container___70Ur9", YS = "Autocomplete-module__inputWrapper___Er4ih", US = "Autocomplete-module__tags___jqW1R", qS = "Autocomplete-module__tag___zcmvR", XS = "Autocomplete-module__tagRemove___Q9slV", ZS = "Autocomplete-module__clearButton___1Yf0C", QS = "Autocomplete-module__dropdown___A9XVI", JS = "Autocomplete-module__list___HFwJM", ej = "Autocomplete-module__option___cZsvO", tj = "Autocomplete-module__highlighted___GrmoZ", rj = "Autocomplete-module__selected___q4Ba5", nj = "Autocomplete-module__disabled___JwOO2", ij = "Autocomplete-module__loading___5CF3N", aj = "Autocomplete-module__empty___T8PsT", oj = "Autocomplete-module__createOption___SDp3i", Et = {
  container: HS,
  inputWrapper: YS,
  tags: US,
  tag: qS,
  tagRemove: XS,
  clearButton: ZS,
  dropdown: QS,
  list: JS,
  option: ej,
  highlighted: tj,
  selected: rj,
  disabled: nj,
  loading: ij,
  empty: aj,
  createOption: oj
}, sj = Oe.forwardRef(
  ({
    options: e,
    value: t,
    onChange: r,
    onSearch: n,
    multiple: i = !1,
    freeSolo: a = !1,
    loading: o = !1,
    disabled: s = !1,
    placeholder: l = "Search...",
    className: u,
    renderOption: c
  }, d) => {
    var q;
    const [f, h] = ee(!1), [p, v] = ee(""), [m, y] = ee(e), [_, O] = ee(-1), [b, x] = ee(!1), [w, E] = ee(null), S = Z(null), k = Z(null), C = Z(), I = bt(() => t ? Array.isArray(t) ? t : [t] : [], [t]), j = Q(
      async (R) => {
        if (v(R), n)
          x(!0), C.current && clearTimeout(C.current), C.current = setTimeout(async () => {
            try {
              const J = await n(R);
              y(J);
            } catch (J) {
              console.error("Search error:", J), y([]);
            } finally {
              x(!1);
            }
          }, 300);
        else {
          const J = e.filter(
            (ae) => ae.label.toLowerCase().includes(R.toLowerCase())
          );
          y(J);
        }
        O(-1);
      },
      [e, n]
    ), M = Q(
      (R) => {
        if (i) {
          const ae = I.some((be) => be.value === R.value) ? I.filter((be) => be.value !== R.value) : [...I, R];
          r == null || r(ae), v("");
        } else
          r == null || r(R), v(R.label), h(!1);
      },
      [i, I, r]
    ), $ = Q(
      (R) => {
        if (!f) {
          (R.key === "ArrowDown" || R.key === "ArrowUp") && h(!0);
          return;
        }
        switch (R.key) {
          case "ArrowDown":
            R.preventDefault(), O(
              (J) => J < m.length - 1 ? J + 1 : J
            );
            break;
          case "ArrowUp":
            R.preventDefault(), O((J) => J > 0 ? J - 1 : -1);
            break;
          case "Enter":
            R.preventDefault(), _ >= 0 ? M(m[_]) : a && p && M({ value: p, label: p });
            break;
          case "Escape":
            R.preventDefault(), h(!1);
            break;
        }
      },
      [f, m, _, a, p, M]
    );
    se(() => {
      const R = (J) => {
        w && !w.contains(J.target) && h(!1);
      };
      return document.addEventListener("mousedown", R), () => document.removeEventListener("mousedown", R);
    }, [w]);
    const z = () => {
      h(!0), !p && !n && y(e);
    }, Y = () => {
      i ? r == null || r([]) : r == null || r(void 0), v("");
    }, U = (R) => {
      const J = I.filter((ae) => ae.value !== R);
      r == null || r(J);
    }, ie = Q((R) => {
      E(R), d && typeof d == "function" && d(R);
    }, [d]);
    return /* @__PURE__ */ P.jsxs(
      "div",
      {
        ref: ie,
        className: G(Et.container, u),
        children: [
          /* @__PURE__ */ P.jsxs("div", { className: Et.inputWrapper, children: [
            i && I.length > 0 && /* @__PURE__ */ P.jsx("div", { className: Et.tags, children: I.map((R) => /* @__PURE__ */ P.jsxs("div", { className: Et.tag, children: [
              /* @__PURE__ */ P.jsx("span", { children: R.label }),
              /* @__PURE__ */ P.jsx(
                "button",
                {
                  type: "button",
                  className: Et.tagRemove,
                  onClick: () => U(R.value),
                  "aria-label": `Remove ${R.label}`,
                  children: "×"
                }
              )
            ] }, R.value)) }),
            /* @__PURE__ */ P.jsx(
              _c,
              {
                ref: S,
                type: "text",
                value: p,
                onChange: (R) => j(R.target.value),
                onKeyDown: $,
                onFocus: z,
                placeholder: l,
                disabled: s,
                "aria-autocomplete": "list",
                "aria-expanded": f,
                "aria-controls": "autocomplete-listbox"
              }
            ),
            p && /* @__PURE__ */ P.jsx(
              "button",
              {
                type: "button",
                className: Et.clearButton,
                onClick: Y,
                "aria-label": "Clear",
                children: "✕"
              }
            )
          ] }),
          f && ur(
            /* @__PURE__ */ P.jsx(
              "div",
              {
                ref: k,
                id: "autocomplete-listbox",
                role: "listbox",
                className: Et.dropdown,
                style: {
                  top: S.current ? S.current.getBoundingClientRect().bottom + window.scrollY : 0,
                  left: S.current ? S.current.getBoundingClientRect().left + window.scrollX : 0,
                  width: (q = S.current) == null ? void 0 : q.offsetWidth
                },
                children: b || o ? /* @__PURE__ */ P.jsx("div", { className: Et.loading, children: /* @__PURE__ */ P.jsx("span", { children: "Loading..." }) }) : m.length === 0 ? /* @__PURE__ */ P.jsx("div", { className: Et.empty, children: a && p ? /* @__PURE__ */ P.jsxs(P.Fragment, { children: [
                  /* @__PURE__ */ P.jsx("p", { children: "No results found" }),
                  /* @__PURE__ */ P.jsxs(
                    "button",
                    {
                      type: "button",
                      className: Et.createOption,
                      onClick: () => M({ value: p, label: p }),
                      children: [
                        'Create "',
                        p,
                        '"'
                      ]
                    }
                  )
                ] }) : /* @__PURE__ */ P.jsx("p", { children: "No options available" }) }) : /* @__PURE__ */ P.jsx("ul", { className: Et.list, children: m.map((R, J) => /* @__PURE__ */ P.jsx(
                  "li",
                  {
                    role: "option",
                    "aria-selected": I.some((ae) => ae.value === R.value),
                    className: G(Et.option, {
                      [Et.highlighted]: J === _,
                      [Et.selected]: I.some(
                        (ae) => ae.value === R.value
                      ),
                      [Et.disabled]: R.disabled
                    }),
                    onClick: () => !R.disabled && M(R),
                    children: c ? c(R) : R.label
                  },
                  R.value
                )) })
              }
            ),
            document.body
          )
        ]
      }
    );
  }
);
sj.displayName = "Autocomplete";
const py = 6048e5, lj = 864e5, uj = 6e4, cj = 36e5, dj = 1e3, Xf = Symbol.for("constructDateFrom");
function Je(e, t) {
  return typeof e == "function" ? e(t) : e && typeof e == "object" && Xf in e ? e[Xf](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function Le(e, t) {
  return Je(t || e, e);
}
function my(e, t, r) {
  const n = Le(e, r == null ? void 0 : r.in);
  return isNaN(t) ? Je((r == null ? void 0 : r.in) || e, NaN) : (t && n.setDate(n.getDate() + t), n);
}
function vy(e, t, r) {
  const n = Le(e, r == null ? void 0 : r.in);
  if (isNaN(t)) return Je(e, NaN);
  if (!t)
    return n;
  const i = n.getDate(), a = Je(e, n.getTime());
  a.setMonth(n.getMonth() + t + 1, 0);
  const o = a.getDate();
  return i >= o ? a : (n.setFullYear(
    a.getFullYear(),
    a.getMonth(),
    i
  ), n);
}
let fj = {};
function Pi() {
  return fj;
}
function mn(e, t) {
  var s, l, u, c;
  const r = Pi(), n = (t == null ? void 0 : t.weekStartsOn) ?? ((l = (s = t == null ? void 0 : t.locale) == null ? void 0 : s.options) == null ? void 0 : l.weekStartsOn) ?? r.weekStartsOn ?? ((c = (u = r.locale) == null ? void 0 : u.options) == null ? void 0 : c.weekStartsOn) ?? 0, i = Le(e, t == null ? void 0 : t.in), a = i.getDay(), o = (a < n ? 7 : 0) + a - n;
  return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
function mi(e, t) {
  return mn(e, { ...t, weekStartsOn: 1 });
}
function yy(e, t) {
  const r = Le(e, t == null ? void 0 : t.in), n = r.getFullYear(), i = Je(r, 0);
  i.setFullYear(n + 1, 0, 4), i.setHours(0, 0, 0, 0);
  const a = mi(i), o = Je(r, 0);
  o.setFullYear(n, 0, 4), o.setHours(0, 0, 0, 0);
  const s = mi(o);
  return r.getTime() >= a.getTime() ? n + 1 : r.getTime() >= s.getTime() ? n : n - 1;
}
function go(e) {
  const t = Le(e), r = new Date(
    Date.UTC(
      t.getFullYear(),
      t.getMonth(),
      t.getDate(),
      t.getHours(),
      t.getMinutes(),
      t.getSeconds(),
      t.getMilliseconds()
    )
  );
  return r.setUTCFullYear(t.getFullYear()), +e - +r;
}
function gs(e, ...t) {
  const r = Je.bind(
    null,
    t.find((n) => typeof n == "object")
  );
  return t.map(r);
}
function _o(e, t) {
  const r = Le(e, t == null ? void 0 : t.in);
  return r.setHours(0, 0, 0, 0), r;
}
function hj(e, t, r) {
  const [n, i] = gs(
    r == null ? void 0 : r.in,
    e,
    t
  ), a = _o(n), o = _o(i), s = +a - go(a), l = +o - go(o);
  return Math.round((s - l) / lj);
}
function pj(e, t) {
  const r = yy(e, t), n = Je(e, 0);
  return n.setFullYear(r, 0, 4), n.setHours(0, 0, 0, 0), mi(n);
}
function Ga(e, t, r) {
  const [n, i] = gs(
    r == null ? void 0 : r.in,
    e,
    t
  );
  return +_o(n) == +_o(i);
}
function mj(e) {
  return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function gy(e) {
  return !(!mj(e) && typeof e != "number" || isNaN(+Le(e)));
}
function vj(e, t) {
  const r = Le(e, t == null ? void 0 : t.in), n = r.getMonth();
  return r.setFullYear(r.getFullYear(), n + 1, 0), r.setHours(23, 59, 59, 999), r;
}
function yj(e, t) {
  const [r, n] = gs(e, t.start, t.end);
  return { start: r, end: n };
}
function gj(e, t) {
  const { start: r, end: n } = yj(t == null ? void 0 : t.in, e);
  let i = +r > +n;
  const a = i ? +r : +n, o = i ? n : r;
  o.setHours(0, 0, 0, 0);
  let s = 1;
  const l = [];
  for (; +o <= a; )
    l.push(Je(r, o)), o.setDate(o.getDate() + s), o.setHours(0, 0, 0, 0);
  return i ? l.reverse() : l;
}
function _j(e, t) {
  const r = Le(e, t == null ? void 0 : t.in);
  return r.setDate(1), r.setHours(0, 0, 0, 0), r;
}
function bj(e, t) {
  const r = Le(e, t == null ? void 0 : t.in);
  return r.setFullYear(r.getFullYear(), 0, 1), r.setHours(0, 0, 0, 0), r;
}
const wj = {
  lessThanXSeconds: {
    one: "less than a second",
    other: "less than {{count}} seconds"
  },
  xSeconds: {
    one: "1 second",
    other: "{{count}} seconds"
  },
  halfAMinute: "half a minute",
  lessThanXMinutes: {
    one: "less than a minute",
    other: "less than {{count}} minutes"
  },
  xMinutes: {
    one: "1 minute",
    other: "{{count}} minutes"
  },
  aboutXHours: {
    one: "about 1 hour",
    other: "about {{count}} hours"
  },
  xHours: {
    one: "1 hour",
    other: "{{count}} hours"
  },
  xDays: {
    one: "1 day",
    other: "{{count}} days"
  },
  aboutXWeeks: {
    one: "about 1 week",
    other: "about {{count}} weeks"
  },
  xWeeks: {
    one: "1 week",
    other: "{{count}} weeks"
  },
  aboutXMonths: {
    one: "about 1 month",
    other: "about {{count}} months"
  },
  xMonths: {
    one: "1 month",
    other: "{{count}} months"
  },
  aboutXYears: {
    one: "about 1 year",
    other: "about {{count}} years"
  },
  xYears: {
    one: "1 year",
    other: "{{count}} years"
  },
  overXYears: {
    one: "over 1 year",
    other: "over {{count}} years"
  },
  almostXYears: {
    one: "almost 1 year",
    other: "almost {{count}} years"
  }
}, xj = (e, t, r) => {
  let n;
  const i = wj[e];
  return typeof i == "string" ? n = i : t === 1 ? n = i.one : n = i.other.replace("{{count}}", t.toString()), r != null && r.addSuffix ? r.comparison && r.comparison > 0 ? "in " + n : n + " ago" : n;
};
function Dl(e) {
  return (t = {}) => {
    const r = t.width ? String(t.width) : e.defaultWidth;
    return e.formats[r] || e.formats[e.defaultWidth];
  };
}
const Oj = {
  full: "EEEE, MMMM do, y",
  long: "MMMM do, y",
  medium: "MMM d, y",
  short: "MM/dd/yyyy"
}, Pj = {
  full: "h:mm:ss a zzzz",
  long: "h:mm:ss a z",
  medium: "h:mm:ss a",
  short: "h:mm a"
}, Ej = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, Aj = {
  date: Dl({
    formats: Oj,
    defaultWidth: "full"
  }),
  time: Dl({
    formats: Pj,
    defaultWidth: "full"
  }),
  dateTime: Dl({
    formats: Ej,
    defaultWidth: "full"
  })
}, Sj = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: "P"
}, jj = (e, t, r, n) => Sj[e];
function Bi(e) {
  return (t, r) => {
    const n = r != null && r.context ? String(r.context) : "standalone";
    let i;
    if (n === "formatting" && e.formattingValues) {
      const o = e.defaultFormattingWidth || e.defaultWidth, s = r != null && r.width ? String(r.width) : o;
      i = e.formattingValues[s] || e.formattingValues[o];
    } else {
      const o = e.defaultWidth, s = r != null && r.width ? String(r.width) : e.defaultWidth;
      i = e.values[s] || e.values[o];
    }
    const a = e.argumentCallback ? e.argumentCallback(t) : t;
    return i[a];
  };
}
const kj = {
  narrow: ["B", "A"],
  abbreviated: ["BC", "AD"],
  wide: ["Before Christ", "Anno Domini"]
}, Tj = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
}, Cj = {
  narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  abbreviated: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ],
  wide: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ]
}, Dj = {
  narrow: ["S", "M", "T", "W", "T", "F", "S"],
  short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  wide: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ]
}, Ij = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  }
}, Mj = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  }
}, Nj = (e, t) => {
  const r = Number(e), n = r % 100;
  if (n > 20 || n < 10)
    switch (n % 10) {
      case 1:
        return r + "st";
      case 2:
        return r + "nd";
      case 3:
        return r + "rd";
    }
  return r + "th";
}, $j = {
  ordinalNumber: Nj,
  era: Bi({
    values: kj,
    defaultWidth: "wide"
  }),
  quarter: Bi({
    values: Tj,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: Bi({
    values: Cj,
    defaultWidth: "wide"
  }),
  day: Bi({
    values: Dj,
    defaultWidth: "wide"
  }),
  dayPeriod: Bi({
    values: Ij,
    defaultWidth: "wide",
    formattingValues: Mj,
    defaultFormattingWidth: "wide"
  })
};
function zi(e) {
  return (t, r = {}) => {
    const n = r.width, i = n && e.matchPatterns[n] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
    if (!a)
      return null;
    const o = a[0], s = n && e.parsePatterns[n] || e.parsePatterns[e.defaultParseWidth], l = Array.isArray(s) ? Rj(s, (d) => d.test(o)) : (
      // [TODO] -- I challenge you to fix the type
      Lj(s, (d) => d.test(o))
    );
    let u;
    u = e.valueCallback ? e.valueCallback(l) : l, u = r.valueCallback ? (
      // [TODO] -- I challenge you to fix the type
      r.valueCallback(u)
    ) : u;
    const c = t.slice(o.length);
    return { value: u, rest: c };
  };
}
function Lj(e, t) {
  for (const r in e)
    if (Object.prototype.hasOwnProperty.call(e, r) && t(e[r]))
      return r;
}
function Rj(e, t) {
  for (let r = 0; r < e.length; r++)
    if (t(e[r]))
      return r;
}
function Bj(e) {
  return (t, r = {}) => {
    const n = t.match(e.matchPattern);
    if (!n) return null;
    const i = n[0], a = t.match(e.parsePattern);
    if (!a) return null;
    let o = e.valueCallback ? e.valueCallback(a[0]) : a[0];
    o = r.valueCallback ? r.valueCallback(o) : o;
    const s = t.slice(i.length);
    return { value: o, rest: s };
  };
}
const zj = /^(\d+)(th|st|nd|rd)?/i, Fj = /\d+/i, Wj = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i
}, Kj = {
  any: [/^b/i, /^(a|c)/i]
}, Vj = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i
}, Gj = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, Hj = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
}, Yj = {
  narrow: [
    /^j/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ],
  any: [
    /^ja/i,
    /^f/i,
    /^mar/i,
    /^ap/i,
    /^may/i,
    /^jun/i,
    /^jul/i,
    /^au/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ]
}, Uj = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
}, qj = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
}, Xj = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
}, Zj = {
  any: {
    am: /^a/i,
    pm: /^p/i,
    midnight: /^mi/i,
    noon: /^no/i,
    morning: /morning/i,
    afternoon: /afternoon/i,
    evening: /evening/i,
    night: /night/i
  }
}, Qj = {
  ordinalNumber: Bj({
    matchPattern: zj,
    parsePattern: Fj,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: zi({
    matchPatterns: Wj,
    defaultMatchWidth: "wide",
    parsePatterns: Kj,
    defaultParseWidth: "any"
  }),
  quarter: zi({
    matchPatterns: Vj,
    defaultMatchWidth: "wide",
    parsePatterns: Gj,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: zi({
    matchPatterns: Hj,
    defaultMatchWidth: "wide",
    parsePatterns: Yj,
    defaultParseWidth: "any"
  }),
  day: zi({
    matchPatterns: Uj,
    defaultMatchWidth: "wide",
    parsePatterns: qj,
    defaultParseWidth: "any"
  }),
  dayPeriod: zi({
    matchPatterns: Xj,
    defaultMatchWidth: "any",
    parsePatterns: Zj,
    defaultParseWidth: "any"
  })
}, _y = {
  code: "en-US",
  formatDistance: xj,
  formatLong: Aj,
  formatRelative: jj,
  localize: $j,
  match: Qj,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
};
function Jj(e, t) {
  const r = Le(e, t == null ? void 0 : t.in);
  return hj(r, bj(r)) + 1;
}
function by(e, t) {
  const r = Le(e, t == null ? void 0 : t.in), n = +mi(r) - +pj(r);
  return Math.round(n / py) + 1;
}
function wc(e, t) {
  var c, d, f, h;
  const r = Le(e, t == null ? void 0 : t.in), n = r.getFullYear(), i = Pi(), a = (t == null ? void 0 : t.firstWeekContainsDate) ?? ((d = (c = t == null ? void 0 : t.locale) == null ? void 0 : c.options) == null ? void 0 : d.firstWeekContainsDate) ?? i.firstWeekContainsDate ?? ((h = (f = i.locale) == null ? void 0 : f.options) == null ? void 0 : h.firstWeekContainsDate) ?? 1, o = Je((t == null ? void 0 : t.in) || e, 0);
  o.setFullYear(n + 1, 0, a), o.setHours(0, 0, 0, 0);
  const s = mn(o, t), l = Je((t == null ? void 0 : t.in) || e, 0);
  l.setFullYear(n, 0, a), l.setHours(0, 0, 0, 0);
  const u = mn(l, t);
  return +r >= +s ? n + 1 : +r >= +u ? n : n - 1;
}
function ek(e, t) {
  var s, l, u, c;
  const r = Pi(), n = (t == null ? void 0 : t.firstWeekContainsDate) ?? ((l = (s = t == null ? void 0 : t.locale) == null ? void 0 : s.options) == null ? void 0 : l.firstWeekContainsDate) ?? r.firstWeekContainsDate ?? ((c = (u = r.locale) == null ? void 0 : u.options) == null ? void 0 : c.firstWeekContainsDate) ?? 1, i = wc(e, t), a = Je((t == null ? void 0 : t.in) || e, 0);
  return a.setFullYear(i, 0, n), a.setHours(0, 0, 0, 0), mn(a, t);
}
function wy(e, t) {
  const r = Le(e, t == null ? void 0 : t.in), n = +mn(r, t) - +ek(r, t);
  return Math.round(n / py) + 1;
}
function we(e, t) {
  const r = e < 0 ? "-" : "", n = Math.abs(e).toString().padStart(t, "0");
  return r + n;
}
const nn = {
  // Year
  y(e, t) {
    const r = e.getFullYear(), n = r > 0 ? r : 1 - r;
    return we(t === "yy" ? n % 100 : n, t.length);
  },
  // Month
  M(e, t) {
    const r = e.getMonth();
    return t === "M" ? String(r + 1) : we(r + 1, 2);
  },
  // Day of the month
  d(e, t) {
    return we(e.getDate(), t.length);
  },
  // AM or PM
  a(e, t) {
    const r = e.getHours() / 12 >= 1 ? "pm" : "am";
    switch (t) {
      case "a":
      case "aa":
        return r.toUpperCase();
      case "aaa":
        return r;
      case "aaaaa":
        return r[0];
      case "aaaa":
      default:
        return r === "am" ? "a.m." : "p.m.";
    }
  },
  // Hour [1-12]
  h(e, t) {
    return we(e.getHours() % 12 || 12, t.length);
  },
  // Hour [0-23]
  H(e, t) {
    return we(e.getHours(), t.length);
  },
  // Minute
  m(e, t) {
    return we(e.getMinutes(), t.length);
  },
  // Second
  s(e, t) {
    return we(e.getSeconds(), t.length);
  },
  // Fraction of second
  S(e, t) {
    const r = t.length, n = e.getMilliseconds(), i = Math.trunc(
      n * Math.pow(10, r - 3)
    );
    return we(i, t.length);
  }
}, ii = {
  midnight: "midnight",
  noon: "noon",
  morning: "morning",
  afternoon: "afternoon",
  evening: "evening",
  night: "night"
}, Zf = {
  // Era
  G: function(e, t, r) {
    const n = e.getFullYear() > 0 ? 1 : 0;
    switch (t) {
      case "G":
      case "GG":
      case "GGG":
        return r.era(n, { width: "abbreviated" });
      case "GGGGG":
        return r.era(n, { width: "narrow" });
      case "GGGG":
      default:
        return r.era(n, { width: "wide" });
    }
  },
  // Year
  y: function(e, t, r) {
    if (t === "yo") {
      const n = e.getFullYear(), i = n > 0 ? n : 1 - n;
      return r.ordinalNumber(i, { unit: "year" });
    }
    return nn.y(e, t);
  },
  // Local week-numbering year
  Y: function(e, t, r, n) {
    const i = wc(e, n), a = i > 0 ? i : 1 - i;
    if (t === "YY") {
      const o = a % 100;
      return we(o, 2);
    }
    return t === "Yo" ? r.ordinalNumber(a, { unit: "year" }) : we(a, t.length);
  },
  // ISO week-numbering year
  R: function(e, t) {
    const r = yy(e);
    return we(r, t.length);
  },
  // Extended year. This is a single number designating the year of this calendar system.
  // The main difference between `y` and `u` localizers are B.C. years:
  // | Year | `y` | `u` |
  // |------|-----|-----|
  // | AC 1 |   1 |   1 |
  // | BC 1 |   1 |   0 |
  // | BC 2 |   2 |  -1 |
  // Also `yy` always returns the last two digits of a year,
  // while `uu` pads single digit years to 2 characters and returns other years unchanged.
  u: function(e, t) {
    const r = e.getFullYear();
    return we(r, t.length);
  },
  // Quarter
  Q: function(e, t, r) {
    const n = Math.ceil((e.getMonth() + 1) / 3);
    switch (t) {
      case "Q":
        return String(n);
      case "QQ":
        return we(n, 2);
      case "Qo":
        return r.ordinalNumber(n, { unit: "quarter" });
      case "QQQ":
        return r.quarter(n, {
          width: "abbreviated",
          context: "formatting"
        });
      case "QQQQQ":
        return r.quarter(n, {
          width: "narrow",
          context: "formatting"
        });
      case "QQQQ":
      default:
        return r.quarter(n, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone quarter
  q: function(e, t, r) {
    const n = Math.ceil((e.getMonth() + 1) / 3);
    switch (t) {
      case "q":
        return String(n);
      case "qq":
        return we(n, 2);
      case "qo":
        return r.ordinalNumber(n, { unit: "quarter" });
      case "qqq":
        return r.quarter(n, {
          width: "abbreviated",
          context: "standalone"
        });
      case "qqqqq":
        return r.quarter(n, {
          width: "narrow",
          context: "standalone"
        });
      case "qqqq":
      default:
        return r.quarter(n, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // Month
  M: function(e, t, r) {
    const n = e.getMonth();
    switch (t) {
      case "M":
      case "MM":
        return nn.M(e, t);
      case "Mo":
        return r.ordinalNumber(n + 1, { unit: "month" });
      case "MMM":
        return r.month(n, {
          width: "abbreviated",
          context: "formatting"
        });
      case "MMMMM":
        return r.month(n, {
          width: "narrow",
          context: "formatting"
        });
      case "MMMM":
      default:
        return r.month(n, { width: "wide", context: "formatting" });
    }
  },
  // Stand-alone month
  L: function(e, t, r) {
    const n = e.getMonth();
    switch (t) {
      case "L":
        return String(n + 1);
      case "LL":
        return we(n + 1, 2);
      case "Lo":
        return r.ordinalNumber(n + 1, { unit: "month" });
      case "LLL":
        return r.month(n, {
          width: "abbreviated",
          context: "standalone"
        });
      case "LLLLL":
        return r.month(n, {
          width: "narrow",
          context: "standalone"
        });
      case "LLLL":
      default:
        return r.month(n, { width: "wide", context: "standalone" });
    }
  },
  // Local week of year
  w: function(e, t, r, n) {
    const i = wy(e, n);
    return t === "wo" ? r.ordinalNumber(i, { unit: "week" }) : we(i, t.length);
  },
  // ISO week of year
  I: function(e, t, r) {
    const n = by(e);
    return t === "Io" ? r.ordinalNumber(n, { unit: "week" }) : we(n, t.length);
  },
  // Day of the month
  d: function(e, t, r) {
    return t === "do" ? r.ordinalNumber(e.getDate(), { unit: "date" }) : nn.d(e, t);
  },
  // Day of year
  D: function(e, t, r) {
    const n = Jj(e);
    return t === "Do" ? r.ordinalNumber(n, { unit: "dayOfYear" }) : we(n, t.length);
  },
  // Day of week
  E: function(e, t, r) {
    const n = e.getDay();
    switch (t) {
      case "E":
      case "EE":
      case "EEE":
        return r.day(n, {
          width: "abbreviated",
          context: "formatting"
        });
      case "EEEEE":
        return r.day(n, {
          width: "narrow",
          context: "formatting"
        });
      case "EEEEEE":
        return r.day(n, {
          width: "short",
          context: "formatting"
        });
      case "EEEE":
      default:
        return r.day(n, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Local day of week
  e: function(e, t, r, n) {
    const i = e.getDay(), a = (i - n.weekStartsOn + 8) % 7 || 7;
    switch (t) {
      case "e":
        return String(a);
      case "ee":
        return we(a, 2);
      case "eo":
        return r.ordinalNumber(a, { unit: "day" });
      case "eee":
        return r.day(i, {
          width: "abbreviated",
          context: "formatting"
        });
      case "eeeee":
        return r.day(i, {
          width: "narrow",
          context: "formatting"
        });
      case "eeeeee":
        return r.day(i, {
          width: "short",
          context: "formatting"
        });
      case "eeee":
      default:
        return r.day(i, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone local day of week
  c: function(e, t, r, n) {
    const i = e.getDay(), a = (i - n.weekStartsOn + 8) % 7 || 7;
    switch (t) {
      case "c":
        return String(a);
      case "cc":
        return we(a, t.length);
      case "co":
        return r.ordinalNumber(a, { unit: "day" });
      case "ccc":
        return r.day(i, {
          width: "abbreviated",
          context: "standalone"
        });
      case "ccccc":
        return r.day(i, {
          width: "narrow",
          context: "standalone"
        });
      case "cccccc":
        return r.day(i, {
          width: "short",
          context: "standalone"
        });
      case "cccc":
      default:
        return r.day(i, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // ISO day of week
  i: function(e, t, r) {
    const n = e.getDay(), i = n === 0 ? 7 : n;
    switch (t) {
      case "i":
        return String(i);
      case "ii":
        return we(i, t.length);
      case "io":
        return r.ordinalNumber(i, { unit: "day" });
      case "iii":
        return r.day(n, {
          width: "abbreviated",
          context: "formatting"
        });
      case "iiiii":
        return r.day(n, {
          width: "narrow",
          context: "formatting"
        });
      case "iiiiii":
        return r.day(n, {
          width: "short",
          context: "formatting"
        });
      case "iiii":
      default:
        return r.day(n, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM or PM
  a: function(e, t, r) {
    const i = e.getHours() / 12 >= 1 ? "pm" : "am";
    switch (t) {
      case "a":
      case "aa":
        return r.dayPeriod(i, {
          width: "abbreviated",
          context: "formatting"
        });
      case "aaa":
        return r.dayPeriod(i, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "aaaaa":
        return r.dayPeriod(i, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaa":
      default:
        return r.dayPeriod(i, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM, PM, midnight, noon
  b: function(e, t, r) {
    const n = e.getHours();
    let i;
    switch (n === 12 ? i = ii.noon : n === 0 ? i = ii.midnight : i = n / 12 >= 1 ? "pm" : "am", t) {
      case "b":
      case "bb":
        return r.dayPeriod(i, {
          width: "abbreviated",
          context: "formatting"
        });
      case "bbb":
        return r.dayPeriod(i, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "bbbbb":
        return r.dayPeriod(i, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbb":
      default:
        return r.dayPeriod(i, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // in the morning, in the afternoon, in the evening, at night
  B: function(e, t, r) {
    const n = e.getHours();
    let i;
    switch (n >= 17 ? i = ii.evening : n >= 12 ? i = ii.afternoon : n >= 4 ? i = ii.morning : i = ii.night, t) {
      case "B":
      case "BB":
      case "BBB":
        return r.dayPeriod(i, {
          width: "abbreviated",
          context: "formatting"
        });
      case "BBBBB":
        return r.dayPeriod(i, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBB":
      default:
        return r.dayPeriod(i, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Hour [1-12]
  h: function(e, t, r) {
    if (t === "ho") {
      let n = e.getHours() % 12;
      return n === 0 && (n = 12), r.ordinalNumber(n, { unit: "hour" });
    }
    return nn.h(e, t);
  },
  // Hour [0-23]
  H: function(e, t, r) {
    return t === "Ho" ? r.ordinalNumber(e.getHours(), { unit: "hour" }) : nn.H(e, t);
  },
  // Hour [0-11]
  K: function(e, t, r) {
    const n = e.getHours() % 12;
    return t === "Ko" ? r.ordinalNumber(n, { unit: "hour" }) : we(n, t.length);
  },
  // Hour [1-24]
  k: function(e, t, r) {
    let n = e.getHours();
    return n === 0 && (n = 24), t === "ko" ? r.ordinalNumber(n, { unit: "hour" }) : we(n, t.length);
  },
  // Minute
  m: function(e, t, r) {
    return t === "mo" ? r.ordinalNumber(e.getMinutes(), { unit: "minute" }) : nn.m(e, t);
  },
  // Second
  s: function(e, t, r) {
    return t === "so" ? r.ordinalNumber(e.getSeconds(), { unit: "second" }) : nn.s(e, t);
  },
  // Fraction of second
  S: function(e, t) {
    return nn.S(e, t);
  },
  // Timezone (ISO-8601. If offset is 0, output is always `'Z'`)
  X: function(e, t, r) {
    const n = e.getTimezoneOffset();
    if (n === 0)
      return "Z";
    switch (t) {
      case "X":
        return Jf(n);
      case "XXXX":
      case "XX":
        return Tn(n);
      case "XXXXX":
      case "XXX":
      default:
        return Tn(n, ":");
    }
  },
  // Timezone (ISO-8601. If offset is 0, output is `'+00:00'` or equivalent)
  x: function(e, t, r) {
    const n = e.getTimezoneOffset();
    switch (t) {
      case "x":
        return Jf(n);
      case "xxxx":
      case "xx":
        return Tn(n);
      case "xxxxx":
      case "xxx":
      default:
        return Tn(n, ":");
    }
  },
  // Timezone (GMT)
  O: function(e, t, r) {
    const n = e.getTimezoneOffset();
    switch (t) {
      case "O":
      case "OO":
      case "OOO":
        return "GMT" + Qf(n, ":");
      case "OOOO":
      default:
        return "GMT" + Tn(n, ":");
    }
  },
  // Timezone (specific non-location)
  z: function(e, t, r) {
    const n = e.getTimezoneOffset();
    switch (t) {
      case "z":
      case "zz":
      case "zzz":
        return "GMT" + Qf(n, ":");
      case "zzzz":
      default:
        return "GMT" + Tn(n, ":");
    }
  },
  // Seconds timestamp
  t: function(e, t, r) {
    const n = Math.trunc(+e / 1e3);
    return we(n, t.length);
  },
  // Milliseconds timestamp
  T: function(e, t, r) {
    return we(+e, t.length);
  }
};
function Qf(e, t = "") {
  const r = e > 0 ? "-" : "+", n = Math.abs(e), i = Math.trunc(n / 60), a = n % 60;
  return a === 0 ? r + String(i) : r + String(i) + t + we(a, 2);
}
function Jf(e, t) {
  return e % 60 === 0 ? (e > 0 ? "-" : "+") + we(Math.abs(e) / 60, 2) : Tn(e, t);
}
function Tn(e, t = "") {
  const r = e > 0 ? "-" : "+", n = Math.abs(e), i = we(Math.trunc(n / 60), 2), a = we(n % 60, 2);
  return r + i + t + a;
}
const eh = (e, t) => {
  switch (e) {
    case "P":
      return t.date({ width: "short" });
    case "PP":
      return t.date({ width: "medium" });
    case "PPP":
      return t.date({ width: "long" });
    case "PPPP":
    default:
      return t.date({ width: "full" });
  }
}, xy = (e, t) => {
  switch (e) {
    case "p":
      return t.time({ width: "short" });
    case "pp":
      return t.time({ width: "medium" });
    case "ppp":
      return t.time({ width: "long" });
    case "pppp":
    default:
      return t.time({ width: "full" });
  }
}, tk = (e, t) => {
  const r = e.match(/(P+)(p+)?/) || [], n = r[1], i = r[2];
  if (!i)
    return eh(e, t);
  let a;
  switch (n) {
    case "P":
      a = t.dateTime({ width: "short" });
      break;
    case "PP":
      a = t.dateTime({ width: "medium" });
      break;
    case "PPP":
      a = t.dateTime({ width: "long" });
      break;
    case "PPPP":
    default:
      a = t.dateTime({ width: "full" });
      break;
  }
  return a.replace("{{date}}", eh(n, t)).replace("{{time}}", xy(i, t));
}, fu = {
  p: xy,
  P: tk
}, rk = /^D+$/, nk = /^Y+$/, ik = ["D", "DD", "YY", "YYYY"];
function Oy(e) {
  return rk.test(e);
}
function Py(e) {
  return nk.test(e);
}
function hu(e, t, r) {
  const n = ak(e, t, r);
  if (console.warn(n), ik.includes(e)) throw new RangeError(n);
}
function ak(e, t, r) {
  const n = e[0] === "Y" ? "years" : "days of the month";
  return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${n} to the input \`${r}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
const ok = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, sk = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, lk = /^'([^]*?)'?$/, uk = /''/g, ck = /[a-zA-Z]/;
function Fi(e, t, r) {
  var c, d, f, h;
  const n = Pi(), i = n.locale ?? _y, a = n.firstWeekContainsDate ?? ((d = (c = n.locale) == null ? void 0 : c.options) == null ? void 0 : d.firstWeekContainsDate) ?? 1, o = n.weekStartsOn ?? ((h = (f = n.locale) == null ? void 0 : f.options) == null ? void 0 : h.weekStartsOn) ?? 0, s = Le(e, r == null ? void 0 : r.in);
  if (!gy(s))
    throw new RangeError("Invalid time value");
  let l = t.match(sk).map((p) => {
    const v = p[0];
    if (v === "p" || v === "P") {
      const m = fu[v];
      return m(p, i.formatLong);
    }
    return p;
  }).join("").match(ok).map((p) => {
    if (p === "''")
      return { isToken: !1, value: "'" };
    const v = p[0];
    if (v === "'")
      return { isToken: !1, value: dk(p) };
    if (Zf[v])
      return { isToken: !0, value: p };
    if (v.match(ck))
      throw new RangeError(
        "Format string contains an unescaped latin alphabet character `" + v + "`"
      );
    return { isToken: !1, value: p };
  });
  i.localize.preprocessor && (l = i.localize.preprocessor(s, l));
  const u = {
    firstWeekContainsDate: a,
    weekStartsOn: o,
    locale: i
  };
  return l.map((p) => {
    if (!p.isToken) return p.value;
    const v = p.value;
    (Py(v) || Oy(v)) && hu(v, t, String(e));
    const m = Zf[v[0]];
    return m(s, v, i.localize, u);
  }).join("");
}
function dk(e) {
  const t = e.match(lk);
  return t ? t[1].replace(uk, "'") : e;
}
function fk() {
  return Object.assign({}, Pi());
}
function hk(e, t) {
  const r = Le(e, t == null ? void 0 : t.in).getDay();
  return r === 0 ? 7 : r;
}
function pk(e, t) {
  const r = mk(t) ? new t(0) : Je(t, 0);
  return r.setFullYear(e.getFullYear(), e.getMonth(), e.getDate()), r.setHours(
    e.getHours(),
    e.getMinutes(),
    e.getSeconds(),
    e.getMilliseconds()
  ), r;
}
function mk(e) {
  var t;
  return typeof e == "function" && ((t = e.prototype) == null ? void 0 : t.constructor) === e;
}
const vk = 10;
class Ey {
  constructor() {
    W(this, "subPriority", 0);
  }
  validate(t, r) {
    return !0;
  }
}
class yk extends Ey {
  constructor(t, r, n, i, a) {
    super(), this.value = t, this.validateValue = r, this.setValue = n, this.priority = i, a && (this.subPriority = a);
  }
  validate(t, r) {
    return this.validateValue(t, this.value, r);
  }
  set(t, r, n) {
    return this.setValue(t, r, this.value, n);
  }
}
class gk extends Ey {
  constructor(r, n) {
    super();
    W(this, "priority", vk);
    W(this, "subPriority", -1);
    this.context = r || ((i) => Je(n, i));
  }
  set(r, n) {
    return n.timestampIsSet ? r : Je(r, pk(r, this.context));
  }
}
class pe {
  run(t, r, n, i) {
    const a = this.parse(t, r, n, i);
    return a ? {
      setter: new yk(
        a.value,
        this.validate,
        this.set,
        this.priority,
        this.subPriority
      ),
      rest: a.rest
    } : null;
  }
  validate(t, r, n) {
    return !0;
  }
}
class _k extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 140);
    W(this, "incompatibleTokens", ["R", "u", "t", "T"]);
  }
  parse(r, n, i) {
    switch (n) {
      case "G":
      case "GG":
      case "GGG":
        return i.era(r, { width: "abbreviated" }) || i.era(r, { width: "narrow" });
      case "GGGGG":
        return i.era(r, { width: "narrow" });
      case "GGGG":
      default:
        return i.era(r, { width: "wide" }) || i.era(r, { width: "abbreviated" }) || i.era(r, { width: "narrow" });
    }
  }
  set(r, n, i) {
    return n.era = i, r.setFullYear(i, 0, 1), r.setHours(0, 0, 0, 0), r;
  }
}
const Xe = {
  month: /^(1[0-2]|0?\d)/,
  // 0 to 12
  date: /^(3[0-1]|[0-2]?\d)/,
  // 0 to 31
  dayOfYear: /^(36[0-6]|3[0-5]\d|[0-2]?\d?\d)/,
  // 0 to 366
  week: /^(5[0-3]|[0-4]?\d)/,
  // 0 to 53
  hour23h: /^(2[0-3]|[0-1]?\d)/,
  // 0 to 23
  hour24h: /^(2[0-4]|[0-1]?\d)/,
  // 0 to 24
  hour11h: /^(1[0-1]|0?\d)/,
  // 0 to 11
  hour12h: /^(1[0-2]|0?\d)/,
  // 0 to 12
  minute: /^[0-5]?\d/,
  // 0 to 59
  second: /^[0-5]?\d/,
  // 0 to 59
  singleDigit: /^\d/,
  // 0 to 9
  twoDigits: /^\d{1,2}/,
  // 0 to 99
  threeDigits: /^\d{1,3}/,
  // 0 to 999
  fourDigits: /^\d{1,4}/,
  // 0 to 9999
  anyDigitsSigned: /^-?\d+/,
  singleDigitSigned: /^-?\d/,
  // 0 to 9, -0 to -9
  twoDigitsSigned: /^-?\d{1,2}/,
  // 0 to 99, -0 to -99
  threeDigitsSigned: /^-?\d{1,3}/,
  // 0 to 999, -0 to -999
  fourDigitsSigned: /^-?\d{1,4}/
  // 0 to 9999, -0 to -9999
}, br = {
  basicOptionalMinutes: /^([+-])(\d{2})(\d{2})?|Z/,
  basic: /^([+-])(\d{2})(\d{2})|Z/,
  basicOptionalSeconds: /^([+-])(\d{2})(\d{2})((\d{2}))?|Z/,
  extended: /^([+-])(\d{2}):(\d{2})|Z/,
  extendedOptionalSeconds: /^([+-])(\d{2}):(\d{2})(:(\d{2}))?|Z/
};
function Ze(e, t) {
  return e && {
    value: t(e.value),
    rest: e.rest
  };
}
function $e(e, t) {
  const r = t.match(e);
  return r ? {
    value: parseInt(r[0], 10),
    rest: t.slice(r[0].length)
  } : null;
}
function wr(e, t) {
  const r = t.match(e);
  if (!r)
    return null;
  if (r[0] === "Z")
    return {
      value: 0,
      rest: t.slice(1)
    };
  const n = r[1] === "+" ? 1 : -1, i = r[2] ? parseInt(r[2], 10) : 0, a = r[3] ? parseInt(r[3], 10) : 0, o = r[5] ? parseInt(r[5], 10) : 0;
  return {
    value: n * (i * cj + a * uj + o * dj),
    rest: t.slice(r[0].length)
  };
}
function Ay(e) {
  return $e(Xe.anyDigitsSigned, e);
}
function Ve(e, t) {
  switch (e) {
    case 1:
      return $e(Xe.singleDigit, t);
    case 2:
      return $e(Xe.twoDigits, t);
    case 3:
      return $e(Xe.threeDigits, t);
    case 4:
      return $e(Xe.fourDigits, t);
    default:
      return $e(new RegExp("^\\d{1," + e + "}"), t);
  }
}
function bo(e, t) {
  switch (e) {
    case 1:
      return $e(Xe.singleDigitSigned, t);
    case 2:
      return $e(Xe.twoDigitsSigned, t);
    case 3:
      return $e(Xe.threeDigitsSigned, t);
    case 4:
      return $e(Xe.fourDigitsSigned, t);
    default:
      return $e(new RegExp("^-?\\d{1," + e + "}"), t);
  }
}
function xc(e) {
  switch (e) {
    case "morning":
      return 4;
    case "evening":
      return 17;
    case "pm":
    case "noon":
    case "afternoon":
      return 12;
    case "am":
    case "midnight":
    case "night":
    default:
      return 0;
  }
}
function Sy(e, t) {
  const r = t > 0, n = r ? t : 1 - t;
  let i;
  if (n <= 50)
    i = e || 100;
  else {
    const a = n + 50, o = Math.trunc(a / 100) * 100, s = e >= a % 100;
    i = e + o - (s ? 100 : 0);
  }
  return r ? i : 1 - i;
}
function jy(e) {
  return e % 400 === 0 || e % 4 === 0 && e % 100 !== 0;
}
class bk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 130);
    W(this, "incompatibleTokens", ["Y", "R", "u", "w", "I", "i", "e", "c", "t", "T"]);
  }
  parse(r, n, i) {
    const a = (o) => ({
      year: o,
      isTwoDigitYear: n === "yy"
    });
    switch (n) {
      case "y":
        return Ze(Ve(4, r), a);
      case "yo":
        return Ze(
          i.ordinalNumber(r, {
            unit: "year"
          }),
          a
        );
      default:
        return Ze(Ve(n.length, r), a);
    }
  }
  validate(r, n) {
    return n.isTwoDigitYear || n.year > 0;
  }
  set(r, n, i) {
    const a = r.getFullYear();
    if (i.isTwoDigitYear) {
      const s = Sy(
        i.year,
        a
      );
      return r.setFullYear(s, 0, 1), r.setHours(0, 0, 0, 0), r;
    }
    const o = !("era" in n) || n.era === 1 ? i.year : 1 - i.year;
    return r.setFullYear(o, 0, 1), r.setHours(0, 0, 0, 0), r;
  }
}
class wk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 130);
    W(this, "incompatibleTokens", [
      "y",
      "R",
      "u",
      "Q",
      "q",
      "M",
      "L",
      "I",
      "d",
      "D",
      "i",
      "t",
      "T"
    ]);
  }
  parse(r, n, i) {
    const a = (o) => ({
      year: o,
      isTwoDigitYear: n === "YY"
    });
    switch (n) {
      case "Y":
        return Ze(Ve(4, r), a);
      case "Yo":
        return Ze(
          i.ordinalNumber(r, {
            unit: "year"
          }),
          a
        );
      default:
        return Ze(Ve(n.length, r), a);
    }
  }
  validate(r, n) {
    return n.isTwoDigitYear || n.year > 0;
  }
  set(r, n, i, a) {
    const o = wc(r, a);
    if (i.isTwoDigitYear) {
      const l = Sy(
        i.year,
        o
      );
      return r.setFullYear(
        l,
        0,
        a.firstWeekContainsDate
      ), r.setHours(0, 0, 0, 0), mn(r, a);
    }
    const s = !("era" in n) || n.era === 1 ? i.year : 1 - i.year;
    return r.setFullYear(s, 0, a.firstWeekContainsDate), r.setHours(0, 0, 0, 0), mn(r, a);
  }
}
class xk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 130);
    W(this, "incompatibleTokens", [
      "G",
      "y",
      "Y",
      "u",
      "Q",
      "q",
      "M",
      "L",
      "w",
      "d",
      "D",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(r, n) {
    return bo(n === "R" ? 4 : n.length, r);
  }
  set(r, n, i) {
    const a = Je(r, 0);
    return a.setFullYear(i, 0, 4), a.setHours(0, 0, 0, 0), mi(a);
  }
}
class Ok extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 130);
    W(this, "incompatibleTokens", ["G", "y", "Y", "R", "w", "I", "i", "e", "c", "t", "T"]);
  }
  parse(r, n) {
    return bo(n === "u" ? 4 : n.length, r);
  }
  set(r, n, i) {
    return r.setFullYear(i, 0, 1), r.setHours(0, 0, 0, 0), r;
  }
}
class Pk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 120);
    W(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "M",
      "L",
      "w",
      "I",
      "d",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(r, n, i) {
    switch (n) {
      case "Q":
      case "QQ":
        return Ve(n.length, r);
      case "Qo":
        return i.ordinalNumber(r, { unit: "quarter" });
      case "QQQ":
        return i.quarter(r, {
          width: "abbreviated",
          context: "formatting"
        }) || i.quarter(r, {
          width: "narrow",
          context: "formatting"
        });
      case "QQQQQ":
        return i.quarter(r, {
          width: "narrow",
          context: "formatting"
        });
      case "QQQQ":
      default:
        return i.quarter(r, {
          width: "wide",
          context: "formatting"
        }) || i.quarter(r, {
          width: "abbreviated",
          context: "formatting"
        }) || i.quarter(r, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  validate(r, n) {
    return n >= 1 && n <= 4;
  }
  set(r, n, i) {
    return r.setMonth((i - 1) * 3, 1), r.setHours(0, 0, 0, 0), r;
  }
}
class Ek extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 120);
    W(this, "incompatibleTokens", [
      "Y",
      "R",
      "Q",
      "M",
      "L",
      "w",
      "I",
      "d",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(r, n, i) {
    switch (n) {
      case "q":
      case "qq":
        return Ve(n.length, r);
      case "qo":
        return i.ordinalNumber(r, { unit: "quarter" });
      case "qqq":
        return i.quarter(r, {
          width: "abbreviated",
          context: "standalone"
        }) || i.quarter(r, {
          width: "narrow",
          context: "standalone"
        });
      case "qqqqq":
        return i.quarter(r, {
          width: "narrow",
          context: "standalone"
        });
      case "qqqq":
      default:
        return i.quarter(r, {
          width: "wide",
          context: "standalone"
        }) || i.quarter(r, {
          width: "abbreviated",
          context: "standalone"
        }) || i.quarter(r, {
          width: "narrow",
          context: "standalone"
        });
    }
  }
  validate(r, n) {
    return n >= 1 && n <= 4;
  }
  set(r, n, i) {
    return r.setMonth((i - 1) * 3, 1), r.setHours(0, 0, 0, 0), r;
  }
}
class Ak extends pe {
  constructor() {
    super(...arguments);
    W(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "Q",
      "L",
      "w",
      "I",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
    W(this, "priority", 110);
  }
  parse(r, n, i) {
    const a = (o) => o - 1;
    switch (n) {
      case "M":
        return Ze(
          $e(Xe.month, r),
          a
        );
      case "MM":
        return Ze(Ve(2, r), a);
      case "Mo":
        return Ze(
          i.ordinalNumber(r, {
            unit: "month"
          }),
          a
        );
      case "MMM":
        return i.month(r, {
          width: "abbreviated",
          context: "formatting"
        }) || i.month(r, { width: "narrow", context: "formatting" });
      case "MMMMM":
        return i.month(r, {
          width: "narrow",
          context: "formatting"
        });
      case "MMMM":
      default:
        return i.month(r, { width: "wide", context: "formatting" }) || i.month(r, {
          width: "abbreviated",
          context: "formatting"
        }) || i.month(r, { width: "narrow", context: "formatting" });
    }
  }
  validate(r, n) {
    return n >= 0 && n <= 11;
  }
  set(r, n, i) {
    return r.setMonth(i, 1), r.setHours(0, 0, 0, 0), r;
  }
}
class Sk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 110);
    W(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "Q",
      "M",
      "w",
      "I",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(r, n, i) {
    const a = (o) => o - 1;
    switch (n) {
      case "L":
        return Ze(
          $e(Xe.month, r),
          a
        );
      case "LL":
        return Ze(Ve(2, r), a);
      case "Lo":
        return Ze(
          i.ordinalNumber(r, {
            unit: "month"
          }),
          a
        );
      case "LLL":
        return i.month(r, {
          width: "abbreviated",
          context: "standalone"
        }) || i.month(r, { width: "narrow", context: "standalone" });
      case "LLLLL":
        return i.month(r, {
          width: "narrow",
          context: "standalone"
        });
      case "LLLL":
      default:
        return i.month(r, { width: "wide", context: "standalone" }) || i.month(r, {
          width: "abbreviated",
          context: "standalone"
        }) || i.month(r, { width: "narrow", context: "standalone" });
    }
  }
  validate(r, n) {
    return n >= 0 && n <= 11;
  }
  set(r, n, i) {
    return r.setMonth(i, 1), r.setHours(0, 0, 0, 0), r;
  }
}
function jk(e, t, r) {
  const n = Le(e, r == null ? void 0 : r.in), i = wy(n, r) - t;
  return n.setDate(n.getDate() - i * 7), Le(n, r == null ? void 0 : r.in);
}
class kk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 100);
    W(this, "incompatibleTokens", [
      "y",
      "R",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "I",
      "d",
      "D",
      "i",
      "t",
      "T"
    ]);
  }
  parse(r, n, i) {
    switch (n) {
      case "w":
        return $e(Xe.week, r);
      case "wo":
        return i.ordinalNumber(r, { unit: "week" });
      default:
        return Ve(n.length, r);
    }
  }
  validate(r, n) {
    return n >= 1 && n <= 53;
  }
  set(r, n, i, a) {
    return mn(jk(r, i, a), a);
  }
}
function Tk(e, t, r) {
  const n = Le(e, r == null ? void 0 : r.in), i = by(n, r) - t;
  return n.setDate(n.getDate() - i * 7), n;
}
class Ck extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 100);
    W(this, "incompatibleTokens", [
      "y",
      "Y",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "w",
      "d",
      "D",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(r, n, i) {
    switch (n) {
      case "I":
        return $e(Xe.week, r);
      case "Io":
        return i.ordinalNumber(r, { unit: "week" });
      default:
        return Ve(n.length, r);
    }
  }
  validate(r, n) {
    return n >= 1 && n <= 53;
  }
  set(r, n, i) {
    return mi(Tk(r, i));
  }
}
const Dk = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], Ik = [
  31,
  29,
  31,
  30,
  31,
  30,
  31,
  31,
  30,
  31,
  30,
  31
];
class Mk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 90);
    W(this, "subPriority", 1);
    W(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "Q",
      "w",
      "I",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(r, n, i) {
    switch (n) {
      case "d":
        return $e(Xe.date, r);
      case "do":
        return i.ordinalNumber(r, { unit: "date" });
      default:
        return Ve(n.length, r);
    }
  }
  validate(r, n) {
    const i = r.getFullYear(), a = jy(i), o = r.getMonth();
    return a ? n >= 1 && n <= Ik[o] : n >= 1 && n <= Dk[o];
  }
  set(r, n, i) {
    return r.setDate(i), r.setHours(0, 0, 0, 0), r;
  }
}
class Nk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 90);
    W(this, "subpriority", 1);
    W(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "Q",
      "M",
      "L",
      "w",
      "I",
      "d",
      "E",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(r, n, i) {
    switch (n) {
      case "D":
      case "DD":
        return $e(Xe.dayOfYear, r);
      case "Do":
        return i.ordinalNumber(r, { unit: "date" });
      default:
        return Ve(n.length, r);
    }
  }
  validate(r, n) {
    const i = r.getFullYear();
    return jy(i) ? n >= 1 && n <= 366 : n >= 1 && n <= 365;
  }
  set(r, n, i) {
    return r.setMonth(0, i), r.setHours(0, 0, 0, 0), r;
  }
}
function Oc(e, t, r) {
  var d, f, h, p;
  const n = Pi(), i = (r == null ? void 0 : r.weekStartsOn) ?? ((f = (d = r == null ? void 0 : r.locale) == null ? void 0 : d.options) == null ? void 0 : f.weekStartsOn) ?? n.weekStartsOn ?? ((p = (h = n.locale) == null ? void 0 : h.options) == null ? void 0 : p.weekStartsOn) ?? 0, a = Le(e, r == null ? void 0 : r.in), o = a.getDay(), l = (t % 7 + 7) % 7, u = 7 - i, c = t < 0 || t > 6 ? t - (o + u) % 7 : (l + u) % 7 - (o + u) % 7;
  return my(a, c, r);
}
class $k extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 90);
    W(this, "incompatibleTokens", ["D", "i", "e", "c", "t", "T"]);
  }
  parse(r, n, i) {
    switch (n) {
      case "E":
      case "EE":
      case "EEE":
        return i.day(r, {
          width: "abbreviated",
          context: "formatting"
        }) || i.day(r, { width: "short", context: "formatting" }) || i.day(r, { width: "narrow", context: "formatting" });
      case "EEEEE":
        return i.day(r, {
          width: "narrow",
          context: "formatting"
        });
      case "EEEEEE":
        return i.day(r, { width: "short", context: "formatting" }) || i.day(r, { width: "narrow", context: "formatting" });
      case "EEEE":
      default:
        return i.day(r, { width: "wide", context: "formatting" }) || i.day(r, {
          width: "abbreviated",
          context: "formatting"
        }) || i.day(r, { width: "short", context: "formatting" }) || i.day(r, { width: "narrow", context: "formatting" });
    }
  }
  validate(r, n) {
    return n >= 0 && n <= 6;
  }
  set(r, n, i, a) {
    return r = Oc(r, i, a), r.setHours(0, 0, 0, 0), r;
  }
}
class Lk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 90);
    W(this, "incompatibleTokens", [
      "y",
      "R",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "I",
      "d",
      "D",
      "E",
      "i",
      "c",
      "t",
      "T"
    ]);
  }
  parse(r, n, i, a) {
    const o = (s) => {
      const l = Math.floor((s - 1) / 7) * 7;
      return (s + a.weekStartsOn + 6) % 7 + l;
    };
    switch (n) {
      case "e":
      case "ee":
        return Ze(Ve(n.length, r), o);
      case "eo":
        return Ze(
          i.ordinalNumber(r, {
            unit: "day"
          }),
          o
        );
      case "eee":
        return i.day(r, {
          width: "abbreviated",
          context: "formatting"
        }) || i.day(r, { width: "short", context: "formatting" }) || i.day(r, { width: "narrow", context: "formatting" });
      case "eeeee":
        return i.day(r, {
          width: "narrow",
          context: "formatting"
        });
      case "eeeeee":
        return i.day(r, { width: "short", context: "formatting" }) || i.day(r, { width: "narrow", context: "formatting" });
      case "eeee":
      default:
        return i.day(r, { width: "wide", context: "formatting" }) || i.day(r, {
          width: "abbreviated",
          context: "formatting"
        }) || i.day(r, { width: "short", context: "formatting" }) || i.day(r, { width: "narrow", context: "formatting" });
    }
  }
  validate(r, n) {
    return n >= 0 && n <= 6;
  }
  set(r, n, i, a) {
    return r = Oc(r, i, a), r.setHours(0, 0, 0, 0), r;
  }
}
class Rk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 90);
    W(this, "incompatibleTokens", [
      "y",
      "R",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "I",
      "d",
      "D",
      "E",
      "i",
      "e",
      "t",
      "T"
    ]);
  }
  parse(r, n, i, a) {
    const o = (s) => {
      const l = Math.floor((s - 1) / 7) * 7;
      return (s + a.weekStartsOn + 6) % 7 + l;
    };
    switch (n) {
      case "c":
      case "cc":
        return Ze(Ve(n.length, r), o);
      case "co":
        return Ze(
          i.ordinalNumber(r, {
            unit: "day"
          }),
          o
        );
      case "ccc":
        return i.day(r, {
          width: "abbreviated",
          context: "standalone"
        }) || i.day(r, { width: "short", context: "standalone" }) || i.day(r, { width: "narrow", context: "standalone" });
      case "ccccc":
        return i.day(r, {
          width: "narrow",
          context: "standalone"
        });
      case "cccccc":
        return i.day(r, { width: "short", context: "standalone" }) || i.day(r, { width: "narrow", context: "standalone" });
      case "cccc":
      default:
        return i.day(r, { width: "wide", context: "standalone" }) || i.day(r, {
          width: "abbreviated",
          context: "standalone"
        }) || i.day(r, { width: "short", context: "standalone" }) || i.day(r, { width: "narrow", context: "standalone" });
    }
  }
  validate(r, n) {
    return n >= 0 && n <= 6;
  }
  set(r, n, i, a) {
    return r = Oc(r, i, a), r.setHours(0, 0, 0, 0), r;
  }
}
function Bk(e, t, r) {
  const n = Le(e, r == null ? void 0 : r.in), i = hk(n, r), a = t - i;
  return my(n, a, r);
}
class zk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 90);
    W(this, "incompatibleTokens", [
      "y",
      "Y",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "w",
      "d",
      "D",
      "E",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(r, n, i) {
    const a = (o) => o === 0 ? 7 : o;
    switch (n) {
      case "i":
      case "ii":
        return Ve(n.length, r);
      case "io":
        return i.ordinalNumber(r, { unit: "day" });
      case "iii":
        return Ze(
          i.day(r, {
            width: "abbreviated",
            context: "formatting"
          }) || i.day(r, {
            width: "short",
            context: "formatting"
          }) || i.day(r, {
            width: "narrow",
            context: "formatting"
          }),
          a
        );
      case "iiiii":
        return Ze(
          i.day(r, {
            width: "narrow",
            context: "formatting"
          }),
          a
        );
      case "iiiiii":
        return Ze(
          i.day(r, {
            width: "short",
            context: "formatting"
          }) || i.day(r, {
            width: "narrow",
            context: "formatting"
          }),
          a
        );
      case "iiii":
      default:
        return Ze(
          i.day(r, {
            width: "wide",
            context: "formatting"
          }) || i.day(r, {
            width: "abbreviated",
            context: "formatting"
          }) || i.day(r, {
            width: "short",
            context: "formatting"
          }) || i.day(r, {
            width: "narrow",
            context: "formatting"
          }),
          a
        );
    }
  }
  validate(r, n) {
    return n >= 1 && n <= 7;
  }
  set(r, n, i) {
    return r = Bk(r, i), r.setHours(0, 0, 0, 0), r;
  }
}
class Fk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 80);
    W(this, "incompatibleTokens", ["b", "B", "H", "k", "t", "T"]);
  }
  parse(r, n, i) {
    switch (n) {
      case "a":
      case "aa":
      case "aaa":
        return i.dayPeriod(r, {
          width: "abbreviated",
          context: "formatting"
        }) || i.dayPeriod(r, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaaa":
        return i.dayPeriod(r, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaa":
      default:
        return i.dayPeriod(r, {
          width: "wide",
          context: "formatting"
        }) || i.dayPeriod(r, {
          width: "abbreviated",
          context: "formatting"
        }) || i.dayPeriod(r, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(r, n, i) {
    return r.setHours(xc(i), 0, 0, 0), r;
  }
}
class Wk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 80);
    W(this, "incompatibleTokens", ["a", "B", "H", "k", "t", "T"]);
  }
  parse(r, n, i) {
    switch (n) {
      case "b":
      case "bb":
      case "bbb":
        return i.dayPeriod(r, {
          width: "abbreviated",
          context: "formatting"
        }) || i.dayPeriod(r, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbbb":
        return i.dayPeriod(r, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbb":
      default:
        return i.dayPeriod(r, {
          width: "wide",
          context: "formatting"
        }) || i.dayPeriod(r, {
          width: "abbreviated",
          context: "formatting"
        }) || i.dayPeriod(r, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(r, n, i) {
    return r.setHours(xc(i), 0, 0, 0), r;
  }
}
class Kk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 80);
    W(this, "incompatibleTokens", ["a", "b", "t", "T"]);
  }
  parse(r, n, i) {
    switch (n) {
      case "B":
      case "BB":
      case "BBB":
        return i.dayPeriod(r, {
          width: "abbreviated",
          context: "formatting"
        }) || i.dayPeriod(r, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBBB":
        return i.dayPeriod(r, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBB":
      default:
        return i.dayPeriod(r, {
          width: "wide",
          context: "formatting"
        }) || i.dayPeriod(r, {
          width: "abbreviated",
          context: "formatting"
        }) || i.dayPeriod(r, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(r, n, i) {
    return r.setHours(xc(i), 0, 0, 0), r;
  }
}
class Vk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 70);
    W(this, "incompatibleTokens", ["H", "K", "k", "t", "T"]);
  }
  parse(r, n, i) {
    switch (n) {
      case "h":
        return $e(Xe.hour12h, r);
      case "ho":
        return i.ordinalNumber(r, { unit: "hour" });
      default:
        return Ve(n.length, r);
    }
  }
  validate(r, n) {
    return n >= 1 && n <= 12;
  }
  set(r, n, i) {
    const a = r.getHours() >= 12;
    return a && i < 12 ? r.setHours(i + 12, 0, 0, 0) : !a && i === 12 ? r.setHours(0, 0, 0, 0) : r.setHours(i, 0, 0, 0), r;
  }
}
class Gk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 70);
    W(this, "incompatibleTokens", ["a", "b", "h", "K", "k", "t", "T"]);
  }
  parse(r, n, i) {
    switch (n) {
      case "H":
        return $e(Xe.hour23h, r);
      case "Ho":
        return i.ordinalNumber(r, { unit: "hour" });
      default:
        return Ve(n.length, r);
    }
  }
  validate(r, n) {
    return n >= 0 && n <= 23;
  }
  set(r, n, i) {
    return r.setHours(i, 0, 0, 0), r;
  }
}
class Hk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 70);
    W(this, "incompatibleTokens", ["h", "H", "k", "t", "T"]);
  }
  parse(r, n, i) {
    switch (n) {
      case "K":
        return $e(Xe.hour11h, r);
      case "Ko":
        return i.ordinalNumber(r, { unit: "hour" });
      default:
        return Ve(n.length, r);
    }
  }
  validate(r, n) {
    return n >= 0 && n <= 11;
  }
  set(r, n, i) {
    return r.getHours() >= 12 && i < 12 ? r.setHours(i + 12, 0, 0, 0) : r.setHours(i, 0, 0, 0), r;
  }
}
class Yk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 70);
    W(this, "incompatibleTokens", ["a", "b", "h", "H", "K", "t", "T"]);
  }
  parse(r, n, i) {
    switch (n) {
      case "k":
        return $e(Xe.hour24h, r);
      case "ko":
        return i.ordinalNumber(r, { unit: "hour" });
      default:
        return Ve(n.length, r);
    }
  }
  validate(r, n) {
    return n >= 1 && n <= 24;
  }
  set(r, n, i) {
    const a = i <= 24 ? i % 24 : i;
    return r.setHours(a, 0, 0, 0), r;
  }
}
class Uk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 60);
    W(this, "incompatibleTokens", ["t", "T"]);
  }
  parse(r, n, i) {
    switch (n) {
      case "m":
        return $e(Xe.minute, r);
      case "mo":
        return i.ordinalNumber(r, { unit: "minute" });
      default:
        return Ve(n.length, r);
    }
  }
  validate(r, n) {
    return n >= 0 && n <= 59;
  }
  set(r, n, i) {
    return r.setMinutes(i, 0, 0), r;
  }
}
class qk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 50);
    W(this, "incompatibleTokens", ["t", "T"]);
  }
  parse(r, n, i) {
    switch (n) {
      case "s":
        return $e(Xe.second, r);
      case "so":
        return i.ordinalNumber(r, { unit: "second" });
      default:
        return Ve(n.length, r);
    }
  }
  validate(r, n) {
    return n >= 0 && n <= 59;
  }
  set(r, n, i) {
    return r.setSeconds(i, 0), r;
  }
}
class Xk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 30);
    W(this, "incompatibleTokens", ["t", "T"]);
  }
  parse(r, n) {
    const i = (a) => Math.trunc(a * Math.pow(10, -n.length + 3));
    return Ze(Ve(n.length, r), i);
  }
  set(r, n, i) {
    return r.setMilliseconds(i), r;
  }
}
class Zk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 10);
    W(this, "incompatibleTokens", ["t", "T", "x"]);
  }
  parse(r, n) {
    switch (n) {
      case "X":
        return wr(
          br.basicOptionalMinutes,
          r
        );
      case "XX":
        return wr(br.basic, r);
      case "XXXX":
        return wr(
          br.basicOptionalSeconds,
          r
        );
      case "XXXXX":
        return wr(
          br.extendedOptionalSeconds,
          r
        );
      case "XXX":
      default:
        return wr(br.extended, r);
    }
  }
  set(r, n, i) {
    return n.timestampIsSet ? r : Je(
      r,
      r.getTime() - go(r) - i
    );
  }
}
class Qk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 10);
    W(this, "incompatibleTokens", ["t", "T", "X"]);
  }
  parse(r, n) {
    switch (n) {
      case "x":
        return wr(
          br.basicOptionalMinutes,
          r
        );
      case "xx":
        return wr(br.basic, r);
      case "xxxx":
        return wr(
          br.basicOptionalSeconds,
          r
        );
      case "xxxxx":
        return wr(
          br.extendedOptionalSeconds,
          r
        );
      case "xxx":
      default:
        return wr(br.extended, r);
    }
  }
  set(r, n, i) {
    return n.timestampIsSet ? r : Je(
      r,
      r.getTime() - go(r) - i
    );
  }
}
class Jk extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 40);
    W(this, "incompatibleTokens", "*");
  }
  parse(r) {
    return Ay(r);
  }
  set(r, n, i) {
    return [Je(r, i * 1e3), { timestampIsSet: !0 }];
  }
}
class eT extends pe {
  constructor() {
    super(...arguments);
    W(this, "priority", 20);
    W(this, "incompatibleTokens", "*");
  }
  parse(r) {
    return Ay(r);
  }
  set(r, n, i) {
    return [Je(r, i), { timestampIsSet: !0 }];
  }
}
const tT = {
  G: new _k(),
  y: new bk(),
  Y: new wk(),
  R: new xk(),
  u: new Ok(),
  Q: new Pk(),
  q: new Ek(),
  M: new Ak(),
  L: new Sk(),
  w: new kk(),
  I: new Ck(),
  d: new Mk(),
  D: new Nk(),
  E: new $k(),
  e: new Lk(),
  c: new Rk(),
  i: new zk(),
  a: new Fk(),
  b: new Wk(),
  B: new Kk(),
  h: new Vk(),
  H: new Gk(),
  K: new Hk(),
  k: new Yk(),
  m: new Uk(),
  s: new qk(),
  S: new Xk(),
  X: new Zk(),
  x: new Qk(),
  t: new Jk(),
  T: new eT()
}, rT = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, nT = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, iT = /^'([^]*?)'?$/, aT = /''/g, oT = /\S/, sT = /[a-zA-Z]/;
function lT(e, t, r, n) {
  var m, y, _, O;
  const i = () => Je(r, NaN), a = fk(), o = a.locale ?? _y, s = a.firstWeekContainsDate ?? ((y = (m = a.locale) == null ? void 0 : m.options) == null ? void 0 : y.firstWeekContainsDate) ?? 1, l = a.weekStartsOn ?? ((O = (_ = a.locale) == null ? void 0 : _.options) == null ? void 0 : O.weekStartsOn) ?? 0;
  if (!t)
    return e ? i() : Le(r, n == null ? void 0 : n.in);
  const u = {
    firstWeekContainsDate: s,
    weekStartsOn: l,
    locale: o
  }, c = [new gk(n == null ? void 0 : n.in, r)], d = t.match(nT).map((b) => {
    const x = b[0];
    if (x in fu) {
      const w = fu[x];
      return w(b, o.formatLong);
    }
    return b;
  }).join("").match(rT), f = [];
  for (let b of d) {
    Py(b) && hu(b, t, e), Oy(b) && hu(b, t, e);
    const x = b[0], w = tT[x];
    if (w) {
      const { incompatibleTokens: E } = w;
      if (Array.isArray(E)) {
        const k = f.find(
          (C) => E.includes(C.token) || C.token === x
        );
        if (k)
          throw new RangeError(
            `The format string mustn't contain \`${k.fullToken}\` and \`${b}\` at the same time`
          );
      } else if (w.incompatibleTokens === "*" && f.length > 0)
        throw new RangeError(
          `The format string mustn't contain \`${b}\` and any other token at the same time`
        );
      f.push({ token: x, fullToken: b });
      const S = w.run(
        e,
        b,
        o.match,
        u
      );
      if (!S)
        return i();
      c.push(S.setter), e = S.rest;
    } else {
      if (x.match(sT))
        throw new RangeError(
          "Format string contains an unescaped latin alphabet character `" + x + "`"
        );
      if (b === "''" ? b = "'" : x === "'" && (b = uT(b)), e.indexOf(b) === 0)
        e = e.slice(b.length);
      else
        return i();
    }
  }
  if (e.length > 0 && oT.test(e))
    return i();
  const h = c.map((b) => b.priority).sort((b, x) => x - b).filter((b, x, w) => w.indexOf(b) === x).map(
    (b) => c.filter((x) => x.priority === b).sort((x, w) => w.subPriority - x.subPriority)
  ).map((b) => b[0]);
  let p = Le(r, n == null ? void 0 : n.in);
  if (isNaN(+p)) return i();
  const v = {};
  for (const b of h) {
    if (!b.validate(p, u))
      return i();
    const x = b.set(p, v, u);
    Array.isArray(x) ? (p = x[0], Object.assign(v, x[1])) : p = x;
  }
  return p;
}
function uT(e) {
  return e.match(iT)[1].replace(aT, "'");
}
function cT(e, t, r) {
  const [n, i] = gs(
    r == null ? void 0 : r.in,
    e,
    t
  );
  return n.getFullYear() === i.getFullYear() && n.getMonth() === i.getMonth();
}
function dT(e, t, r) {
  return vy(e, -1, r);
}
const fT = "DatePicker-module__container___lGTSn", hT = "DatePicker-module__calendar___ICXhS", pT = "DatePicker-module__header___mefTN", mT = "DatePicker-module__monthYear___XDhc0", vT = "DatePicker-module__weekdays___uKbM5", yT = "DatePicker-module__weekday___H5lIj", gT = "DatePicker-module__days___wc0mc", _T = "DatePicker-module__day___U03J2", bT = "DatePicker-module__disabled___MrwJa", wT = "DatePicker-module__selected___RnlS9", xT = "DatePicker-module__otherMonth___aOsfn", rr = {
  container: fT,
  calendar: hT,
  header: pT,
  monthYear: mT,
  weekdays: vT,
  weekday: yT,
  days: gT,
  day: _T,
  disabled: bT,
  selected: wT,
  otherMonth: xT
}, OT = Oe.forwardRef(
  ({
    value: e,
    onChange: t,
    mode: r = "single",
    format: n = "yyyy-MM-dd",
    minDate: i,
    maxDate: a,
    disabledDates: o = [],
    disabledDaysOfWeek: s = [],
    placeholder: l = "Select date...",
    disabled: u = !1,
    className: c
  }, d) => {
    var S;
    const [f, h] = ee(!1), [p, v] = ee(/* @__PURE__ */ new Date()), m = Z(null), y = Z(null);
    ya(d, () => y.current);
    const _ = Oe.useMemo(() => {
      if (e) {
        if (Array.isArray(e)) {
          if (r === "range" && e.length === 2)
            return `${Fi(e[0], n)} - ${Fi(e[1], n)}`;
          if (r === "multiple" && e.length > 0)
            return e.map((k) => Fi(k, n)).join(", ");
        } else if (e instanceof Date)
          return Fi(e, n);
      }
      return "";
    }, [e, n, r]), O = Q(
      (k) => !!(i && k < i || a && k > a || s.includes(k.getDay()) || o.some((C) => Ga(C, k))),
      [i, a, s, o]
    ), b = Q(
      (k) => {
        if (!O(k)) {
          if (r === "single") {
            const C = new Date(k);
            t == null || t(C), h(!1);
          } else if (r === "range") {
            const C = Array.isArray(e) ? e : [];
            if (C.length === 0)
              t == null || t([new Date(k)]);
            else if (C.length === 1) {
              const [I] = C, [j, M] = k < I ? [new Date(k), new Date(I)] : [new Date(I), new Date(k)];
              t == null || t([j, M]), h(!1);
            } else
              t == null || t([new Date(k)]);
          } else if (r === "multiple") {
            const C = Array.isArray(e) ? e : [];
            if (C.some((j) => Ga(j, k))) {
              const j = C.filter((M) => !Ga(M, k));
              t == null || t(j);
            } else {
              const j = [...C, new Date(k)];
              t == null || t(j);
            }
          }
        }
      },
      [r, e, t, O]
    ), x = (k) => {
      const C = k.target.value;
      if (!C) {
        r === "single" ? t == null || t(void 0) : t == null || t([]);
        return;
      }
      try {
        const I = lT(C, n, /* @__PURE__ */ new Date());
        gy(I) && b(I);
      } catch {
      }
    };
    se(() => {
      const k = (C) => {
        y.current && !y.current.contains(C.target) && h(!1);
      };
      return document.addEventListener("mousedown", k), () => document.removeEventListener("mousedown", k);
    }, []);
    const w = gj({
      start: _j(p),
      end: vj(p)
    }), E = Array.isArray(e) ? e : e ? [e] : [];
    return /* @__PURE__ */ P.jsxs(
      "div",
      {
        ref: y,
        className: G(rr.container, c),
        children: [
          /* @__PURE__ */ P.jsx(
            _c,
            {
              ref: m,
              type: "text",
              value: _,
              onChange: x,
              onFocus: () => !u && h(!0),
              placeholder: l,
              disabled: u,
              readOnly: !1
            }
          ),
          f && ur(
            /* @__PURE__ */ P.jsxs(
              "div",
              {
                className: rr.calendar,
                style: {
                  top: m.current ? m.current.getBoundingClientRect().bottom + window.scrollY : 0,
                  left: m.current ? m.current.getBoundingClientRect().left + window.scrollX : 0,
                  width: (S = m.current) == null ? void 0 : S.offsetWidth
                },
                children: [
                  /* @__PURE__ */ P.jsxs("div", { className: rr.header, children: [
                    /* @__PURE__ */ P.jsx(
                      cn,
                      {
                        size: "sm",
                        variant: "ghost",
                        onClick: () => v(dT(p)),
                        children: "←"
                      }
                    ),
                    /* @__PURE__ */ P.jsx("span", { className: rr.monthYear, children: Fi(p, "MMMM yyyy") }),
                    /* @__PURE__ */ P.jsx(
                      cn,
                      {
                        size: "sm",
                        variant: "ghost",
                        onClick: () => v(vy(p, 1)),
                        children: "→"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ P.jsx("div", { className: rr.weekdays, children: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((k) => /* @__PURE__ */ P.jsx("div", { className: rr.weekday, children: k }, k)) }),
                  /* @__PURE__ */ P.jsx("div", { className: rr.days, children: w.map((k) => {
                    const C = O(k), I = E.some((M) => Ga(M, k)), j = cT(k, p);
                    return /* @__PURE__ */ P.jsx(
                      "button",
                      {
                        type: "button",
                        className: G(rr.day, {
                          [rr.disabled]: C,
                          [rr.selected]: I,
                          [rr.otherMonth]: !j
                        }),
                        onClick: () => b(k),
                        disabled: C,
                        children: k.getDate()
                      },
                      k.toISOString()
                    );
                  }) })
                ]
              }
            ),
            document.body
          )
        ]
      }
    );
  }
);
OT.displayName = "DatePicker";
const PT = "Drawer-module__drawer___WqK1d", ET = "Drawer-module__left___xi3nD", AT = "Drawer-module__right___-oX-6", ST = "Drawer-module__top___7rGCn", jT = "Drawer-module__bottom___zd-25", kT = "Drawer-module__temporary___cwsk2", TT = "Drawer-module__slideInLeft___yb0xG", CT = "Drawer-module__slideInRight___-mqFH", DT = "Drawer-module__slideInTop___BoMlY", IT = "Drawer-module__slideInBottom___MaQ6c", MT = "Drawer-module__permanent___IFLJ6", NT = "Drawer-module__hidden___NgwdP", $T = "Drawer-module__overlay___hcG1G", LT = "Drawer-module__fadeIn___z-CGM", RT = "Drawer-module__closeButton___e-OYT", Mr = {
  drawer: PT,
  left: ET,
  right: AT,
  top: ST,
  bottom: jT,
  temporary: kT,
  slideInLeft: TT,
  slideInRight: CT,
  slideInTop: DT,
  slideInBottom: IT,
  permanent: MT,
  hidden: NT,
  overlay: $T,
  fadeIn: LT,
  closeButton: RT
}, BT = Oe.forwardRef(
  ({
    open: e,
    onOpenChange: t,
    position: r = "left",
    mode: n = "temporary",
    width: i = 300,
    children: a,
    className: o
  }, s) => (se(() => {
    if (e && n === "temporary")
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = "";
      };
  }, [e, n]), se(() => {
    if (!e) return;
    const l = (u) => {
      u.key === "Escape" && n === "temporary" && t(!1);
    };
    return document.addEventListener("keydown", l), () => document.removeEventListener("keydown", l);
  }, [e, n, t]), n === "permanent" || !e ? /* @__PURE__ */ P.jsx(
    "div",
    {
      ref: s,
      className: G(Mr.drawer, Mr[r], o, {
        [Mr.permanent]: n === "permanent",
        [Mr.hidden]: !e && n !== "permanent"
      }),
      style: { width: typeof i == "number" ? `${i}px` : i },
      children: a
    }
  ) : ur(
    /* @__PURE__ */ P.jsxs(P.Fragment, { children: [
      /* @__PURE__ */ P.jsx(
        "div",
        {
          className: Mr.overlay,
          onClick: () => t(!1)
        }
      ),
      /* @__PURE__ */ P.jsxs(
        "div",
        {
          ref: s,
          className: G(Mr.drawer, Mr[r], Mr.temporary, o),
          style: { width: typeof i == "number" ? `${i}px` : i },
          children: [
            /* @__PURE__ */ P.jsx("div", { className: Mr.closeButton, children: /* @__PURE__ */ P.jsx(
              cn,
              {
                size: "sm",
                variant: "ghost",
                onClick: () => t(!1),
                children: "✕"
              }
            ) }),
            a
          ]
        }
      )
    ] }),
    document.body
  ))
);
BT.displayName = "Drawer";
const zT = "Stepper-module__stepper___w3qjQ", FT = "Stepper-module__horizontal___USHT1", WT = "Stepper-module__vertical___d4mOs", KT = "Stepper-module__step___s2nqL", VT = "Stepper-module__stepButton___wGd6O", GT = "Stepper-module__stepIcon___YQHNq", HT = "Stepper-module__active___kL-CH", YT = "Stepper-module__completed___gcFHM", UT = "Stepper-module__error___C40-l", qT = "Stepper-module__stepLabel___N6nuy", XT = "Stepper-module__stepContent___OdFOr", gr = {
  stepper: zT,
  horizontal: FT,
  vertical: WT,
  step: KT,
  stepButton: VT,
  stepIcon: GT,
  active: HT,
  completed: YT,
  error: UT,
  stepLabel: qT,
  stepContent: XT
}, ky = Ne(void 0), ZT = Oe.forwardRef(
  ({
    children: e,
    activeStep: t,
    onStepChange: r,
    linear: n = !1,
    orientation: i = "horizontal",
    onValidate: a
  }, o) => {
    const [s, l] = ee(/* @__PURE__ */ new Set()), [u, c] = ee(/* @__PURE__ */ new Set()), f = {
      activeStep: t,
      completedSteps: s,
      errorSteps: u,
      onStepChange: async (h) => {
        if (n && h > t) {
          if (a && !await a(t)) {
            c((v) => /* @__PURE__ */ new Set([...v, t]));
            return;
          }
          l((p) => /* @__PURE__ */ new Set([...p, t]));
        }
        r == null || r(h);
      }
    };
    return /* @__PURE__ */ P.jsx(ky.Provider, { value: f, children: /* @__PURE__ */ P.jsx(
      "div",
      {
        ref: o,
        className: G(gr.stepper, gr[i]),
        role: "navigation",
        "aria-label": "Steps",
        children: e
      }
    ) });
  }
);
ZT.displayName = "Stepper";
const QT = () => {
  const e = He(ky);
  if (!e)
    throw new Error("useStepper must be used within a Stepper component");
  return e;
}, JT = ({ children: e, label: t, index: r, icon: n }) => {
  const { activeStep: i, completedSteps: a, errorSteps: o, onStepChange: s } = QT(), l = r === i, u = a.has(r), c = o.has(r);
  return /* @__PURE__ */ P.jsxs(
    "div",
    {
      className: G(gr.step, {
        [gr.active]: l,
        [gr.completed]: u,
        [gr.error]: c
      }),
      children: [
        /* @__PURE__ */ P.jsxs(
          "button",
          {
            className: gr.stepButton,
            onClick: () => s(r),
            "aria-current": l ? "step" : void 0,
            children: [
              /* @__PURE__ */ P.jsx("div", { className: gr.stepIcon, children: n || /* @__PURE__ */ P.jsx("span", { children: u ? "✓" : c ? "✕" : r + 1 }) }),
              /* @__PURE__ */ P.jsx("span", { className: gr.stepLabel, children: t })
            ]
          }
        ),
        l && /* @__PURE__ */ P.jsx("div", { className: gr.stepContent, children: e })
      ]
    }
  );
};
JT.displayName = "Step";
const eC = "DataTable-module__container___O7ynG", tC = "DataTable-module__tableWrapper___BzoJE", rC = "DataTable-module__table___oL4Dz", nC = "DataTable-module__header___QgdCY", iC = "DataTable-module__sortable___0cS-S", aC = "DataTable-module__headerContent___3TmVX", oC = "DataTable-module__sortIcon___G82sx", sC = "DataTable-module__loading___o14rI", lC = "DataTable-module__empty___s0Jz2", uC = "DataTable-module__pagination___EKLsi", cC = "DataTable-module__pageInfo___afgZc", nr = {
  container: eC,
  tableWrapper: tC,
  table: rC,
  header: nC,
  sortable: iC,
  headerContent: aC,
  sortIcon: oC,
  loading: sC,
  empty: lC,
  pagination: uC,
  pageInfo: cC
}, dC = Oe.forwardRef(
  ({
    data: e,
    columns: t,
    sortable: r = !0,
    filterable: n = !0,
    pagination: i = !0,
    pageSize: a = 10,
    loading: o = !1,
    className: s
  }, l) => {
    const [u, c] = ee(null), [d, f] = ee("asc"), [h, p] = ee(0), v = bt(() => u ? [...e].sort((O, b) => {
      const x = t.find((S) => S.id === u);
      if (!x) return 0;
      const w = typeof x.accessor == "function" ? x.accessor(O) : O[x.accessor], E = typeof x.accessor == "function" ? x.accessor(b) : b[x.accessor];
      return w < E ? d === "asc" ? -1 : 1 : w > E ? d === "asc" ? 1 : -1 : 0;
    }) : e, [e, u, d, t]), m = bt(() => {
      if (!i) return v;
      const O = h * a;
      return v.slice(O, O + a);
    }, [v, h, a, i]), y = Math.ceil(v.length / a), _ = (O) => {
      u === O ? f(d === "asc" ? "desc" : "asc") : (c(O), f("asc"));
    };
    return /* @__PURE__ */ P.jsxs("div", { ref: l, className: G(nr.container, s), children: [
      /* @__PURE__ */ P.jsx("div", { className: nr.tableWrapper, children: /* @__PURE__ */ P.jsxs("table", { className: nr.table, role: "table", children: [
        /* @__PURE__ */ P.jsx("thead", { children: /* @__PURE__ */ P.jsx("tr", { role: "row", children: t.map((O) => /* @__PURE__ */ P.jsx(
          "th",
          {
            role: "columnheader",
            style: { width: O.width },
            className: G(nr.header, {
              [nr.sortable]: r && O.sortable !== !1
            }),
            onClick: () => r && O.sortable !== !1 && _(O.id),
            children: /* @__PURE__ */ P.jsxs("div", { className: nr.headerContent, children: [
              O.header,
              r && O.sortable !== !1 && u === O.id && /* @__PURE__ */ P.jsx("span", { className: nr.sortIcon, children: d === "asc" ? "↑" : "↓" })
            ] })
          },
          O.id
        )) }) }),
        /* @__PURE__ */ P.jsx("tbody", { children: o ? /* @__PURE__ */ P.jsx("tr", { children: /* @__PURE__ */ P.jsx("td", { colSpan: t.length, className: nr.loading, children: "Loading..." }) }) : m.length === 0 ? /* @__PURE__ */ P.jsx("tr", { children: /* @__PURE__ */ P.jsx("td", { colSpan: t.length, className: nr.empty, children: "No data available" }) }) : m.map((O, b) => /* @__PURE__ */ P.jsx("tr", { role: "row", children: t.map((x) => /* @__PURE__ */ P.jsx("td", { role: "cell", children: typeof x.accessor == "function" ? x.accessor(O) : String(O[x.accessor]) }, x.id)) }, b)) })
      ] }) }),
      i && y > 1 && /* @__PURE__ */ P.jsxs("div", { className: nr.pagination, children: [
        /* @__PURE__ */ P.jsx(
          cn,
          {
            size: "sm",
            variant: "outline",
            onClick: () => p(0),
            disabled: h === 0,
            children: "First"
          }
        ),
        /* @__PURE__ */ P.jsx(
          cn,
          {
            size: "sm",
            variant: "outline",
            onClick: () => p(Math.max(0, h - 1)),
            disabled: h === 0,
            children: "Prev"
          }
        ),
        /* @__PURE__ */ P.jsxs("span", { className: nr.pageInfo, children: [
          "Page ",
          h + 1,
          " of ",
          y
        ] }),
        /* @__PURE__ */ P.jsx(
          cn,
          {
            size: "sm",
            variant: "outline",
            onClick: () => p(Math.min(y - 1, h + 1)),
            disabled: h === y - 1,
            children: "Next"
          }
        ),
        /* @__PURE__ */ P.jsx(
          cn,
          {
            size: "sm",
            variant: "outline",
            onClick: () => p(y - 1),
            disabled: h === y - 1,
            children: "Last"
          }
        )
      ] })
    ] });
  }
);
dC.displayName = "DataTable";
function Ty(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var i = e.length;
    for (t = 0; t < i; t++) e[t] && (r = Ty(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function de() {
  for (var e, t, r = 0, n = "", i = arguments.length; r < i; r++) (e = arguments[r]) && (t = Ty(e)) && (n && (n += " "), n += t);
  return n;
}
var fC = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"];
function Pc(e) {
  if (typeof e != "string")
    return !1;
  var t = fC;
  return t.includes(e);
}
var hC = [
  "aria-activedescendant",
  "aria-atomic",
  "aria-autocomplete",
  "aria-busy",
  "aria-checked",
  "aria-colcount",
  "aria-colindex",
  "aria-colspan",
  "aria-controls",
  "aria-current",
  "aria-describedby",
  "aria-details",
  "aria-disabled",
  "aria-errormessage",
  "aria-expanded",
  "aria-flowto",
  "aria-haspopup",
  "aria-hidden",
  "aria-invalid",
  "aria-keyshortcuts",
  "aria-label",
  "aria-labelledby",
  "aria-level",
  "aria-live",
  "aria-modal",
  "aria-multiline",
  "aria-multiselectable",
  "aria-orientation",
  "aria-owns",
  "aria-placeholder",
  "aria-posinset",
  "aria-pressed",
  "aria-readonly",
  "aria-relevant",
  "aria-required",
  "aria-roledescription",
  "aria-rowcount",
  "aria-rowindex",
  "aria-rowspan",
  "aria-selected",
  "aria-setsize",
  "aria-sort",
  "aria-valuemax",
  "aria-valuemin",
  "aria-valuenow",
  "aria-valuetext",
  "className",
  "color",
  "height",
  "id",
  "lang",
  "max",
  "media",
  "method",
  "min",
  "name",
  "style",
  /*
   * removed 'type' SVGElementPropKey because we do not currently use any SVG elements
   * that can use it, and it conflicts with the recharts prop 'type'
   * https://github.com/recharts/recharts/pull/3327
   * https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/type
   */
  // 'type',
  "target",
  "width",
  "role",
  "tabIndex",
  "accentHeight",
  "accumulate",
  "additive",
  "alignmentBaseline",
  "allowReorder",
  "alphabetic",
  "amplitude",
  "arabicForm",
  "ascent",
  "attributeName",
  "attributeType",
  "autoReverse",
  "azimuth",
  "baseFrequency",
  "baselineShift",
  "baseProfile",
  "bbox",
  "begin",
  "bias",
  "by",
  "calcMode",
  "capHeight",
  "clip",
  "clipPath",
  "clipPathUnits",
  "clipRule",
  "colorInterpolation",
  "colorInterpolationFilters",
  "colorProfile",
  "colorRendering",
  "contentScriptType",
  "contentStyleType",
  "cursor",
  "cx",
  "cy",
  "d",
  "decelerate",
  "descent",
  "diffuseConstant",
  "direction",
  "display",
  "divisor",
  "dominantBaseline",
  "dur",
  "dx",
  "dy",
  "edgeMode",
  "elevation",
  "enableBackground",
  "end",
  "exponent",
  "externalResourcesRequired",
  "fill",
  "fillOpacity",
  "fillRule",
  "filter",
  "filterRes",
  "filterUnits",
  "floodColor",
  "floodOpacity",
  "focusable",
  "fontFamily",
  "fontSize",
  "fontSizeAdjust",
  "fontStretch",
  "fontStyle",
  "fontVariant",
  "fontWeight",
  "format",
  "from",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyphName",
  "glyphOrientationHorizontal",
  "glyphOrientationVertical",
  "glyphRef",
  "gradientTransform",
  "gradientUnits",
  "hanging",
  "horizAdvX",
  "horizOriginX",
  "href",
  "ideographic",
  "imageRendering",
  "in2",
  "in",
  "intercept",
  "k1",
  "k2",
  "k3",
  "k4",
  "k",
  "kernelMatrix",
  "kernelUnitLength",
  "kerning",
  "keyPoints",
  "keySplines",
  "keyTimes",
  "lengthAdjust",
  "letterSpacing",
  "lightingColor",
  "limitingConeAngle",
  "local",
  "markerEnd",
  "markerHeight",
  "markerMid",
  "markerStart",
  "markerUnits",
  "markerWidth",
  "mask",
  "maskContentUnits",
  "maskUnits",
  "mathematical",
  "mode",
  "numOctaves",
  "offset",
  "opacity",
  "operator",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "overlinePosition",
  "overlineThickness",
  "paintOrder",
  "panose1",
  "pathLength",
  "patternContentUnits",
  "patternTransform",
  "patternUnits",
  "pointerEvents",
  "pointsAtX",
  "pointsAtY",
  "pointsAtZ",
  "preserveAlpha",
  "preserveAspectRatio",
  "primitiveUnits",
  "r",
  "radius",
  "refX",
  "refY",
  "renderingIntent",
  "repeatCount",
  "repeatDur",
  "requiredExtensions",
  "requiredFeatures",
  "restart",
  "result",
  "rotate",
  "rx",
  "ry",
  "seed",
  "shapeRendering",
  "slope",
  "spacing",
  "specularConstant",
  "specularExponent",
  "speed",
  "spreadMethod",
  "startOffset",
  "stdDeviation",
  "stemh",
  "stemv",
  "stitchTiles",
  "stopColor",
  "stopOpacity",
  "strikethroughPosition",
  "strikethroughThickness",
  "string",
  "stroke",
  "strokeDasharray",
  "strokeDashoffset",
  "strokeLinecap",
  "strokeLinejoin",
  "strokeMiterlimit",
  "strokeOpacity",
  "strokeWidth",
  "surfaceScale",
  "systemLanguage",
  "tableValues",
  "targetX",
  "targetY",
  "textAnchor",
  "textDecoration",
  "textLength",
  "textRendering",
  "to",
  "transform",
  "u1",
  "u2",
  "underlinePosition",
  "underlineThickness",
  "unicode",
  "unicodeBidi",
  "unicodeRange",
  "unitsPerEm",
  "vAlphabetic",
  "values",
  "vectorEffect",
  "version",
  "vertAdvY",
  "vertOriginX",
  "vertOriginY",
  "vHanging",
  "vIdeographic",
  "viewTarget",
  "visibility",
  "vMathematical",
  "widths",
  "wordSpacing",
  "writingMode",
  "x1",
  "x2",
  "x",
  "xChannelSelector",
  "xHeight",
  "xlinkActuate",
  "xlinkArcrole",
  "xlinkHref",
  "xlinkRole",
  "xlinkShow",
  "xlinkTitle",
  "xlinkType",
  "xmlBase",
  "xmlLang",
  "xmlns",
  "xmlnsXlink",
  "xmlSpace",
  "y1",
  "y2",
  "y",
  "yChannelSelector",
  "z",
  "zoomAndPan",
  "ref",
  "key",
  "angle"
], pC = new Set(hC);
function Cy(e) {
  return typeof e != "string" ? !1 : pC.has(e);
}
function Dy(e) {
  return typeof e == "string" && e.startsWith("data-");
}
function jt(e) {
  if (typeof e != "object" || e === null)
    return {};
  var t = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && (Cy(r) || Dy(r)) && (t[r] = e[r]);
  return t;
}
function Vn(e) {
  if (e == null)
    return null;
  if (/* @__PURE__ */ Wt(e) && typeof e.props == "object" && e.props !== null) {
    var t = e.props;
    return jt(t);
  }
  return typeof e == "object" && !Array.isArray(e) ? jt(e) : null;
}
function xt(e) {
  var t = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && (Cy(r) || Dy(r) || Pc(r)) && (t[r] = e[r]);
  return t;
}
function mC(e) {
  return e == null ? null : /* @__PURE__ */ Wt(e) ? xt(e.props) : typeof e == "object" && !Array.isArray(e) ? xt(e) : null;
}
var vC = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];
function pu() {
  return pu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, pu.apply(null, arguments);
}
function yC(e, t) {
  if (e == null) return {};
  var r, n, i = gC(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function gC(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var Ec = /* @__PURE__ */ re((e, t) => {
  var {
    children: r,
    width: n,
    height: i,
    viewBox: a,
    className: o,
    style: s,
    title: l,
    desc: u
  } = e, c = yC(e, vC), d = a || {
    width: n,
    height: i,
    x: 0,
    y: 0
  }, f = de("recharts-surface", o);
  return /* @__PURE__ */ g.createElement("svg", pu({}, xt(c), {
    className: f,
    width: n,
    height: i,
    style: s,
    viewBox: "".concat(d.x, " ").concat(d.y, " ").concat(d.width, " ").concat(d.height),
    ref: t
  }), /* @__PURE__ */ g.createElement("title", null, l), /* @__PURE__ */ g.createElement("desc", null, u), r);
}), _C = ["children", "className"];
function mu() {
  return mu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, mu.apply(null, arguments);
}
function bC(e, t) {
  if (e == null) return {};
  var r, n, i = wC(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function wC(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var Ge = /* @__PURE__ */ g.forwardRef((e, t) => {
  var {
    children: r,
    className: n
  } = e, i = bC(e, _C), a = de("recharts-layer", n);
  return /* @__PURE__ */ g.createElement("g", mu({
    className: a
  }, xt(i), {
    ref: t
  }), r);
}), Iy = /* @__PURE__ */ Ne(null), xC = () => He(Iy);
function je(e) {
  return function() {
    return e;
  };
}
const My = Math.cos, wo = Math.sin, cr = Math.sqrt, xo = Math.PI, _s = 2 * xo, vu = Math.PI, yu = 2 * vu, Cn = 1e-6, OC = yu - Cn;
function Ny(e) {
  this._ += e[0];
  for (let t = 1, r = e.length; t < r; ++t)
    this._ += arguments[t] + e[t];
}
function PC(e) {
  let t = Math.floor(e);
  if (!(t >= 0)) throw new Error(`invalid digits: ${e}`);
  if (t > 15) return Ny;
  const r = 10 ** t;
  return function(n) {
    this._ += n[0];
    for (let i = 1, a = n.length; i < a; ++i)
      this._ += Math.round(arguments[i] * r) / r + n[i];
  };
}
class EC {
  constructor(t) {
    this._x0 = this._y0 = // start of current subpath
    this._x1 = this._y1 = null, this._ = "", this._append = t == null ? Ny : PC(t);
  }
  moveTo(t, r) {
    this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +r}`;
  }
  closePath() {
    this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
  }
  lineTo(t, r) {
    this._append`L${this._x1 = +t},${this._y1 = +r}`;
  }
  quadraticCurveTo(t, r, n, i) {
    this._append`Q${+t},${+r},${this._x1 = +n},${this._y1 = +i}`;
  }
  bezierCurveTo(t, r, n, i, a, o) {
    this._append`C${+t},${+r},${+n},${+i},${this._x1 = +a},${this._y1 = +o}`;
  }
  arcTo(t, r, n, i, a) {
    if (t = +t, r = +r, n = +n, i = +i, a = +a, a < 0) throw new Error(`negative radius: ${a}`);
    let o = this._x1, s = this._y1, l = n - t, u = i - r, c = o - t, d = s - r, f = c * c + d * d;
    if (this._x1 === null)
      this._append`M${this._x1 = t},${this._y1 = r}`;
    else if (f > Cn) if (!(Math.abs(d * l - u * c) > Cn) || !a)
      this._append`L${this._x1 = t},${this._y1 = r}`;
    else {
      let h = n - o, p = i - s, v = l * l + u * u, m = h * h + p * p, y = Math.sqrt(v), _ = Math.sqrt(f), O = a * Math.tan((vu - Math.acos((v + f - m) / (2 * y * _))) / 2), b = O / _, x = O / y;
      Math.abs(b - 1) > Cn && this._append`L${t + b * c},${r + b * d}`, this._append`A${a},${a},0,0,${+(d * h > c * p)},${this._x1 = t + x * l},${this._y1 = r + x * u}`;
    }
  }
  arc(t, r, n, i, a, o) {
    if (t = +t, r = +r, n = +n, o = !!o, n < 0) throw new Error(`negative radius: ${n}`);
    let s = n * Math.cos(i), l = n * Math.sin(i), u = t + s, c = r + l, d = 1 ^ o, f = o ? i - a : a - i;
    this._x1 === null ? this._append`M${u},${c}` : (Math.abs(this._x1 - u) > Cn || Math.abs(this._y1 - c) > Cn) && this._append`L${u},${c}`, n && (f < 0 && (f = f % yu + yu), f > OC ? this._append`A${n},${n},0,1,${d},${t - s},${r - l}A${n},${n},0,1,${d},${this._x1 = u},${this._y1 = c}` : f > Cn && this._append`A${n},${n},0,${+(f >= vu)},${d},${this._x1 = t + n * Math.cos(a)},${this._y1 = r + n * Math.sin(a)}`);
  }
  rect(t, r, n, i) {
    this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +r}h${n = +n}v${+i}h${-n}Z`;
  }
  toString() {
    return this._;
  }
}
function Ac(e) {
  let t = 3;
  return e.digits = function(r) {
    if (!arguments.length) return t;
    if (r == null)
      t = null;
    else {
      const n = Math.floor(r);
      if (!(n >= 0)) throw new RangeError(`invalid digits: ${r}`);
      t = n;
    }
    return e;
  }, () => new EC(t);
}
function Sc(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function $y(e) {
  this._context = e;
}
$y.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
      default:
        this._context.lineTo(e, t);
        break;
    }
  }
};
function bs(e) {
  return new $y(e);
}
function Ly(e) {
  return e[0];
}
function Ry(e) {
  return e[1];
}
function By(e, t) {
  var r = je(!0), n = null, i = bs, a = null, o = Ac(s);
  e = typeof e == "function" ? e : e === void 0 ? Ly : je(e), t = typeof t == "function" ? t : t === void 0 ? Ry : je(t);
  function s(l) {
    var u, c = (l = Sc(l)).length, d, f = !1, h;
    for (n == null && (a = i(h = o())), u = 0; u <= c; ++u)
      !(u < c && r(d = l[u], u, l)) === f && ((f = !f) ? a.lineStart() : a.lineEnd()), f && a.point(+e(d, u, l), +t(d, u, l));
    if (h) return a = null, h + "" || null;
  }
  return s.x = function(l) {
    return arguments.length ? (e = typeof l == "function" ? l : je(+l), s) : e;
  }, s.y = function(l) {
    return arguments.length ? (t = typeof l == "function" ? l : je(+l), s) : t;
  }, s.defined = function(l) {
    return arguments.length ? (r = typeof l == "function" ? l : je(!!l), s) : r;
  }, s.curve = function(l) {
    return arguments.length ? (i = l, n != null && (a = i(n)), s) : i;
  }, s.context = function(l) {
    return arguments.length ? (l == null ? n = a = null : a = i(n = l), s) : n;
  }, s;
}
function Ha(e, t, r) {
  var n = null, i = je(!0), a = null, o = bs, s = null, l = Ac(u);
  e = typeof e == "function" ? e : e === void 0 ? Ly : je(+e), t = typeof t == "function" ? t : je(t === void 0 ? 0 : +t), r = typeof r == "function" ? r : r === void 0 ? Ry : je(+r);
  function u(d) {
    var f, h, p, v = (d = Sc(d)).length, m, y = !1, _, O = new Array(v), b = new Array(v);
    for (a == null && (s = o(_ = l())), f = 0; f <= v; ++f) {
      if (!(f < v && i(m = d[f], f, d)) === y)
        if (y = !y)
          h = f, s.areaStart(), s.lineStart();
        else {
          for (s.lineEnd(), s.lineStart(), p = f - 1; p >= h; --p)
            s.point(O[p], b[p]);
          s.lineEnd(), s.areaEnd();
        }
      y && (O[f] = +e(m, f, d), b[f] = +t(m, f, d), s.point(n ? +n(m, f, d) : O[f], r ? +r(m, f, d) : b[f]));
    }
    if (_) return s = null, _ + "" || null;
  }
  function c() {
    return By().defined(i).curve(o).context(a);
  }
  return u.x = function(d) {
    return arguments.length ? (e = typeof d == "function" ? d : je(+d), n = null, u) : e;
  }, u.x0 = function(d) {
    return arguments.length ? (e = typeof d == "function" ? d : je(+d), u) : e;
  }, u.x1 = function(d) {
    return arguments.length ? (n = d == null ? null : typeof d == "function" ? d : je(+d), u) : n;
  }, u.y = function(d) {
    return arguments.length ? (t = typeof d == "function" ? d : je(+d), r = null, u) : t;
  }, u.y0 = function(d) {
    return arguments.length ? (t = typeof d == "function" ? d : je(+d), u) : t;
  }, u.y1 = function(d) {
    return arguments.length ? (r = d == null ? null : typeof d == "function" ? d : je(+d), u) : r;
  }, u.lineX0 = u.lineY0 = function() {
    return c().x(e).y(t);
  }, u.lineY1 = function() {
    return c().x(e).y(r);
  }, u.lineX1 = function() {
    return c().x(n).y(t);
  }, u.defined = function(d) {
    return arguments.length ? (i = typeof d == "function" ? d : je(!!d), u) : i;
  }, u.curve = function(d) {
    return arguments.length ? (o = d, a != null && (s = o(a)), u) : o;
  }, u.context = function(d) {
    return arguments.length ? (d == null ? a = s = null : s = o(a = d), u) : a;
  }, u;
}
class zy {
  constructor(t, r) {
    this._context = t, this._x = r;
  }
  areaStart() {
    this._line = 0;
  }
  areaEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  }
  point(t, r) {
    switch (t = +t, r = +r, this._point) {
      case 0: {
        this._point = 1, this._line ? this._context.lineTo(t, r) : this._context.moveTo(t, r);
        break;
      }
      case 1:
        this._point = 2;
      default: {
        this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + t) / 2, this._y0, this._x0, r, t, r) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + r) / 2, t, this._y0, t, r);
        break;
      }
    }
    this._x0 = t, this._y0 = r;
  }
}
function AC(e) {
  return new zy(e, !0);
}
function SC(e) {
  return new zy(e, !1);
}
const jc = {
  draw(e, t) {
    const r = cr(t / xo);
    e.moveTo(r, 0), e.arc(0, 0, r, 0, _s);
  }
}, jC = {
  draw(e, t) {
    const r = cr(t / 5) / 2;
    e.moveTo(-3 * r, -r), e.lineTo(-r, -r), e.lineTo(-r, -3 * r), e.lineTo(r, -3 * r), e.lineTo(r, -r), e.lineTo(3 * r, -r), e.lineTo(3 * r, r), e.lineTo(r, r), e.lineTo(r, 3 * r), e.lineTo(-r, 3 * r), e.lineTo(-r, r), e.lineTo(-3 * r, r), e.closePath();
  }
}, Fy = cr(1 / 3), kC = Fy * 2, TC = {
  draw(e, t) {
    const r = cr(t / kC), n = r * Fy;
    e.moveTo(0, -r), e.lineTo(n, 0), e.lineTo(0, r), e.lineTo(-n, 0), e.closePath();
  }
}, CC = {
  draw(e, t) {
    const r = cr(t), n = -r / 2;
    e.rect(n, n, r, r);
  }
}, DC = 0.8908130915292852, Wy = wo(xo / 10) / wo(7 * xo / 10), IC = wo(_s / 10) * Wy, MC = -My(_s / 10) * Wy, NC = {
  draw(e, t) {
    const r = cr(t * DC), n = IC * r, i = MC * r;
    e.moveTo(0, -r), e.lineTo(n, i);
    for (let a = 1; a < 5; ++a) {
      const o = _s * a / 5, s = My(o), l = wo(o);
      e.lineTo(l * r, -s * r), e.lineTo(s * n - l * i, l * n + s * i);
    }
    e.closePath();
  }
}, Il = cr(3), $C = {
  draw(e, t) {
    const r = -cr(t / (Il * 3));
    e.moveTo(0, r * 2), e.lineTo(-Il * r, -r), e.lineTo(Il * r, -r), e.closePath();
  }
}, Ht = -0.5, Yt = cr(3) / 2, gu = 1 / cr(12), LC = (gu / 2 + 1) * 3, RC = {
  draw(e, t) {
    const r = cr(t / LC), n = r / 2, i = r * gu, a = n, o = r * gu + r, s = -a, l = o;
    e.moveTo(n, i), e.lineTo(a, o), e.lineTo(s, l), e.lineTo(Ht * n - Yt * i, Yt * n + Ht * i), e.lineTo(Ht * a - Yt * o, Yt * a + Ht * o), e.lineTo(Ht * s - Yt * l, Yt * s + Ht * l), e.lineTo(Ht * n + Yt * i, Ht * i - Yt * n), e.lineTo(Ht * a + Yt * o, Ht * o - Yt * a), e.lineTo(Ht * s + Yt * l, Ht * l - Yt * s), e.closePath();
  }
};
function BC(e, t) {
  let r = null, n = Ac(i);
  e = typeof e == "function" ? e : je(e || jc), t = typeof t == "function" ? t : je(t === void 0 ? 64 : +t);
  function i() {
    let a;
    if (r || (r = a = n()), e.apply(this, arguments).draw(r, +t.apply(this, arguments)), a) return r = null, a + "" || null;
  }
  return i.type = function(a) {
    return arguments.length ? (e = typeof a == "function" ? a : je(a), i) : e;
  }, i.size = function(a) {
    return arguments.length ? (t = typeof a == "function" ? a : je(+a), i) : t;
  }, i.context = function(a) {
    return arguments.length ? (r = a ?? null, i) : r;
  }, i;
}
function Oo() {
}
function Po(e, t, r) {
  e._context.bezierCurveTo(
    (2 * e._x0 + e._x1) / 3,
    (2 * e._y0 + e._y1) / 3,
    (e._x0 + 2 * e._x1) / 3,
    (e._y0 + 2 * e._y1) / 3,
    (e._x0 + 4 * e._x1 + t) / 6,
    (e._y0 + 4 * e._y1 + r) / 6
  );
}
function Ky(e) {
  this._context = e;
}
Ky.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 3:
        Po(this, this._x1, this._y1);
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
      default:
        Po(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function zC(e) {
  return new Ky(e);
}
function Vy(e) {
  this._context = e;
}
Vy.prototype = {
  areaStart: Oo,
  areaEnd: Oo,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x2, this._y2), this._context.closePath();
        break;
      }
      case 2: {
        this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4);
        break;
      }
    }
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._x2 = e, this._y2 = t;
        break;
      case 1:
        this._point = 2, this._x3 = e, this._y3 = t;
        break;
      case 2:
        this._point = 3, this._x4 = e, this._y4 = t, this._context.moveTo((this._x0 + 4 * this._x1 + e) / 6, (this._y0 + 4 * this._y1 + t) / 6);
        break;
      default:
        Po(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function FC(e) {
  return new Vy(e);
}
function Gy(e) {
  this._context = e;
}
Gy.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        var r = (this._x0 + 4 * this._x1 + e) / 6, n = (this._y0 + 4 * this._y1 + t) / 6;
        this._line ? this._context.lineTo(r, n) : this._context.moveTo(r, n);
        break;
      case 3:
        this._point = 4;
      default:
        Po(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function WC(e) {
  return new Gy(e);
}
function Hy(e) {
  this._context = e;
}
Hy.prototype = {
  areaStart: Oo,
  areaEnd: Oo,
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    this._point && this._context.closePath();
  },
  point: function(e, t) {
    e = +e, t = +t, this._point ? this._context.lineTo(e, t) : (this._point = 1, this._context.moveTo(e, t));
  }
};
function KC(e) {
  return new Hy(e);
}
function th(e) {
  return e < 0 ? -1 : 1;
}
function rh(e, t, r) {
  var n = e._x1 - e._x0, i = t - e._x1, a = (e._y1 - e._y0) / (n || i < 0 && -0), o = (r - e._y1) / (i || n < 0 && -0), s = (a * i + o * n) / (n + i);
  return (th(a) + th(o)) * Math.min(Math.abs(a), Math.abs(o), 0.5 * Math.abs(s)) || 0;
}
function nh(e, t) {
  var r = e._x1 - e._x0;
  return r ? (3 * (e._y1 - e._y0) / r - t) / 2 : t;
}
function Ml(e, t, r) {
  var n = e._x0, i = e._y0, a = e._x1, o = e._y1, s = (a - n) / 3;
  e._context.bezierCurveTo(n + s, i + s * t, a - s, o - s * r, a, o);
}
function Eo(e) {
  this._context = e;
}
Eo.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
      case 3:
        Ml(this, this._t0, nh(this, this._t0));
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    var r = NaN;
    if (e = +e, t = +t, !(e === this._x1 && t === this._y1)) {
      switch (this._point) {
        case 0:
          this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3, Ml(this, nh(this, r = rh(this, e, t)), r);
          break;
        default:
          Ml(this, this._t0, r = rh(this, e, t));
          break;
      }
      this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t, this._t0 = r;
    }
  }
};
function Yy(e) {
  this._context = new Uy(e);
}
(Yy.prototype = Object.create(Eo.prototype)).point = function(e, t) {
  Eo.prototype.point.call(this, t, e);
};
function Uy(e) {
  this._context = e;
}
Uy.prototype = {
  moveTo: function(e, t) {
    this._context.moveTo(t, e);
  },
  closePath: function() {
    this._context.closePath();
  },
  lineTo: function(e, t) {
    this._context.lineTo(t, e);
  },
  bezierCurveTo: function(e, t, r, n, i, a) {
    this._context.bezierCurveTo(t, e, n, r, a, i);
  }
};
function VC(e) {
  return new Eo(e);
}
function GC(e) {
  return new Yy(e);
}
function qy(e) {
  this._context = e;
}
qy.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = [], this._y = [];
  },
  lineEnd: function() {
    var e = this._x, t = this._y, r = e.length;
    if (r)
      if (this._line ? this._context.lineTo(e[0], t[0]) : this._context.moveTo(e[0], t[0]), r === 2)
        this._context.lineTo(e[1], t[1]);
      else
        for (var n = ih(e), i = ih(t), a = 0, o = 1; o < r; ++a, ++o)
          this._context.bezierCurveTo(n[0][a], i[0][a], n[1][a], i[1][a], e[o], t[o]);
    (this._line || this._line !== 0 && r === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
  },
  point: function(e, t) {
    this._x.push(+e), this._y.push(+t);
  }
};
function ih(e) {
  var t, r = e.length - 1, n, i = new Array(r), a = new Array(r), o = new Array(r);
  for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < r - 1; ++t) i[t] = 1, a[t] = 4, o[t] = 4 * e[t] + 2 * e[t + 1];
  for (i[r - 1] = 2, a[r - 1] = 7, o[r - 1] = 8 * e[r - 1] + e[r], t = 1; t < r; ++t) n = i[t] / a[t - 1], a[t] -= n, o[t] -= n * o[t - 1];
  for (i[r - 1] = o[r - 1] / a[r - 1], t = r - 2; t >= 0; --t) i[t] = (o[t] - i[t + 1]) / a[t];
  for (a[r - 1] = (e[r] + i[r - 1]) / 2, t = 0; t < r - 1; ++t) a[t] = 2 * e[t + 1] - i[t + 1];
  return [i, a];
}
function HC(e) {
  return new qy(e);
}
function ws(e, t) {
  this._context = e, this._t = t;
}
ws.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = this._y = NaN, this._point = 0;
  },
  lineEnd: function() {
    0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
      default: {
        if (this._t <= 0)
          this._context.lineTo(this._x, t), this._context.lineTo(e, t);
        else {
          var r = this._x * (1 - this._t) + e * this._t;
          this._context.lineTo(r, this._y), this._context.lineTo(r, t);
        }
        break;
      }
    }
    this._x = e, this._y = t;
  }
};
function YC(e) {
  return new ws(e, 0.5);
}
function UC(e) {
  return new ws(e, 0);
}
function qC(e) {
  return new ws(e, 1);
}
function Gn(e, t) {
  if ((o = e.length) > 1)
    for (var r = 1, n, i, a = e[t[0]], o, s = a.length; r < o; ++r)
      for (i = a, a = e[t[r]], n = 0; n < s; ++n)
        a[n][1] += a[n][0] = isNaN(i[n][1]) ? i[n][0] : i[n][1];
}
function _u(e) {
  for (var t = e.length, r = new Array(t); --t >= 0; ) r[t] = t;
  return r;
}
function XC(e, t) {
  return e[t];
}
function ZC(e) {
  const t = [];
  return t.key = e, t;
}
function QC() {
  var e = je([]), t = _u, r = Gn, n = XC;
  function i(a) {
    var o = Array.from(e.apply(this, arguments), ZC), s, l = o.length, u = -1, c;
    for (const d of a)
      for (s = 0, ++u; s < l; ++s)
        (o[s][u] = [0, +n(d, o[s].key, u, a)]).data = d;
    for (s = 0, c = Sc(t(o)); s < l; ++s)
      o[c[s]].index = s;
    return r(o, c), o;
  }
  return i.keys = function(a) {
    return arguments.length ? (e = typeof a == "function" ? a : je(Array.from(a)), i) : e;
  }, i.value = function(a) {
    return arguments.length ? (n = typeof a == "function" ? a : je(+a), i) : n;
  }, i.order = function(a) {
    return arguments.length ? (t = a == null ? _u : typeof a == "function" ? a : je(Array.from(a)), i) : t;
  }, i.offset = function(a) {
    return arguments.length ? (r = a ?? Gn, i) : r;
  }, i;
}
function JC(e, t) {
  if ((n = e.length) > 0) {
    for (var r, n, i = 0, a = e[0].length, o; i < a; ++i) {
      for (o = r = 0; r < n; ++r) o += e[r][i][1] || 0;
      if (o) for (r = 0; r < n; ++r) e[r][i][1] /= o;
    }
    Gn(e, t);
  }
}
function eD(e, t) {
  if ((i = e.length) > 0) {
    for (var r = 0, n = e[t[0]], i, a = n.length; r < a; ++r) {
      for (var o = 0, s = 0; o < i; ++o) s += e[o][r][1] || 0;
      n[r][1] += n[r][0] = -s / 2;
    }
    Gn(e, t);
  }
}
function tD(e, t) {
  if (!(!((o = e.length) > 0) || !((a = (i = e[t[0]]).length) > 0))) {
    for (var r = 0, n = 1, i, a, o; n < a; ++n) {
      for (var s = 0, l = 0, u = 0; s < o; ++s) {
        for (var c = e[t[s]], d = c[n][1] || 0, f = c[n - 1][1] || 0, h = (d - f) / 2, p = 0; p < s; ++p) {
          var v = e[t[p]], m = v[n][1] || 0, y = v[n - 1][1] || 0;
          h += m - y;
        }
        l += d, u += h * d;
      }
      i[n - 1][1] += i[n - 1][0] = r, l && (r -= u / l);
    }
    i[n - 1][1] += i[n - 1][0] = r, Gn(e, t);
  }
}
var xs = {}, Xy = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    return r === "__proto__";
  }
  e.isUnsafeProperty = t;
})(Xy);
var kc = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    switch (typeof r) {
      case "number":
      case "symbol":
        return !1;
      case "string":
        return r.includes(".") || r.includes("[") || r.includes("]");
    }
  }
  e.isDeepKey = t;
})(kc);
var Os = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    var n;
    return typeof r == "string" || typeof r == "symbol" ? r : Object.is((n = r == null ? void 0 : r.valueOf) == null ? void 0 : n.call(r), -0) ? "-0" : String(r);
  }
  e.toKey = t;
})(Os);
var Ps = {}, Zy = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    if (r == null)
      return "";
    if (typeof r == "string")
      return r;
    if (Array.isArray(r))
      return r.map(t).join(",");
    const n = String(r);
    return n === "0" && Object.is(Number(r), -0) ? "-0" : n;
  }
  e.toString = t;
})(Zy);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Zy, r = Os;
  function n(i) {
    if (Array.isArray(i))
      return i.map(r.toKey);
    if (typeof i == "symbol")
      return [i];
    i = t.toString(i);
    const a = [], o = i.length;
    if (o === 0)
      return a;
    let s = 0, l = "", u = "", c = !1;
    for (i.charCodeAt(0) === 46 && (a.push(""), s++); s < o; ) {
      const d = i[s];
      u ? d === "\\" && s + 1 < o ? (s++, l += i[s]) : d === u ? u = "" : l += d : c ? d === '"' || d === "'" ? u = d : d === "]" ? (c = !1, a.push(l), l = "") : l += d : d === "[" ? (c = !0, l && (a.push(l), l = "")) : d === "." ? l && (a.push(l), l = "") : l += d, s++;
    }
    return l && a.push(l), a;
  }
  e.toPath = n;
})(Ps);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Xy, r = kc, n = Os, i = Ps;
  function a(s, l, u) {
    if (s == null)
      return u;
    switch (typeof l) {
      case "string": {
        if (t.isUnsafeProperty(l))
          return u;
        const c = s[l];
        return c === void 0 ? r.isDeepKey(l) ? a(s, i.toPath(l), u) : u : c;
      }
      case "number":
      case "symbol": {
        typeof l == "number" && (l = n.toKey(l));
        const c = s[l];
        return c === void 0 ? u : c;
      }
      default: {
        if (Array.isArray(l))
          return o(s, l, u);
        if (Object.is(l == null ? void 0 : l.valueOf(), -0) ? l = "-0" : l = String(l), t.isUnsafeProperty(l))
          return u;
        const c = s[l];
        return c === void 0 ? u : c;
      }
    }
  }
  function o(s, l, u) {
    if (l.length === 0)
      return u;
    let c = s;
    for (let d = 0; d < l.length; d++) {
      if (c == null || t.isUnsafeProperty(l[d]))
        return u;
      c = c[l[d]];
    }
    return c === void 0 ? u : c;
  }
  e.get = a;
})(xs);
var rD = xs.get;
const Hn = /* @__PURE__ */ bn(rD);
var nD = 4;
function fn(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : nD, r = 10 ** t, n = Math.round(e * r) / r;
  return Object.is(n, -0) ? 0 : n;
}
function We(e) {
  for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++)
    r[n - 1] = arguments[n];
  return e.reduce((i, a, o) => {
    var s = r[o - 1];
    return typeof s == "string" ? i + s + a : s !== void 0 ? i + fn(s) + a : i + a;
  }, "");
}
var dt = (e) => e === 0 ? 0 : e > 0 ? 1 : -1, sr = (e) => typeof e == "number" && e != +e, Yn = (e) => typeof e == "string" && e.indexOf("%") === e.length - 1, F = (e) => (typeof e == "number" || e instanceof Number) && !sr(e), Ar = (e) => F(e) || typeof e == "string", iD = 0, ta = (e) => {
  var t = ++iD;
  return "".concat(e || "").concat(t);
}, _t = function(t, r) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0, i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
  if (!F(t) && typeof t != "string")
    return n;
  var a;
  if (Yn(t)) {
    if (r == null)
      return n;
    var o = t.indexOf("%");
    a = r * parseFloat(t.slice(0, o)) / 100;
  } else
    a = +t;
  return sr(a) && (a = n), i && r != null && a > r && (a = r), a;
}, Qy = (e) => {
  if (!Array.isArray(e))
    return !1;
  for (var t = e.length, r = {}, n = 0; n < t; n++)
    if (!r[String(e[n])])
      r[String(e[n])] = !0;
    else
      return !0;
  return !1;
};
function ge(e, t, r) {
  return F(e) && F(t) ? fn(e + r * (t - e)) : t;
}
function Jy(e, t, r) {
  if (!(!e || !e.length))
    return e.find((n) => n && (typeof t == "function" ? t(n) : Hn(n, t)) === r);
}
var Me = (e) => e === null || typeof e > "u", ga = (e) => Me(e) ? e : "".concat(e.charAt(0).toUpperCase()).concat(e.slice(1));
function It(e) {
  return e != null;
}
function wn() {
}
var aD = ["type", "size", "sizeType"];
function bu() {
  return bu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, bu.apply(null, arguments);
}
function ah(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function oh(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ah(Object(r), !0).forEach(function(n) {
      oD(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ah(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function oD(e, t, r) {
  return (t = sD(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function sD(e) {
  var t = lD(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function lD(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function uD(e, t) {
  if (e == null) return {};
  var r, n, i = cD(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function cD(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var eg = {
  symbolCircle: jc,
  symbolCross: jC,
  symbolDiamond: TC,
  symbolSquare: CC,
  symbolStar: NC,
  symbolTriangle: $C,
  symbolWye: RC
}, dD = Math.PI / 180, fD = (e) => {
  var t = "symbol".concat(ga(e));
  return eg[t] || jc;
}, hD = (e, t, r) => {
  if (t === "area")
    return e;
  switch (r) {
    case "cross":
      return 5 * e * e / 9;
    case "diamond":
      return 0.5 * e * e / Math.sqrt(3);
    case "square":
      return e * e;
    case "star": {
      var n = 18 * dD;
      return 1.25 * e * e * (Math.tan(n) - Math.tan(n * 2) * Math.tan(n) ** 2);
    }
    case "triangle":
      return Math.sqrt(3) * e * e / 4;
    case "wye":
      return (21 - 10 * Math.sqrt(3)) * e * e / 8;
    default:
      return Math.PI * e * e / 4;
  }
}, pD = (e, t) => {
  eg["symbol".concat(ga(e))] = t;
}, Tc = (e) => {
  var {
    type: t = "circle",
    size: r = 64,
    sizeType: n = "area"
  } = e, i = uD(e, aD), a = oh(oh({}, i), {}, {
    type: t,
    size: r,
    sizeType: n
  }), o = "circle";
  typeof t == "string" && (o = t);
  var s = () => {
    var f = fD(o), h = BC().type(f).size(hD(r, n, o)), p = h();
    if (p !== null)
      return p;
  }, {
    className: l,
    cx: u,
    cy: c
  } = a, d = xt(a);
  return F(u) && F(c) && F(r) ? /* @__PURE__ */ g.createElement("path", bu({}, d, {
    className: de("recharts-symbols", l),
    transform: "translate(".concat(u, ", ").concat(c, ")"),
    d: s()
  })) : null;
};
Tc.registerSymbol = pD;
var tg = (e) => "radius" in e && "startAngle" in e && "endAngle" in e, Cc = (e, t) => {
  if (!e || typeof e == "function" || typeof e == "boolean")
    return null;
  var r = e;
  if (/* @__PURE__ */ Wt(e) && (r = e.props), typeof r != "object" && typeof r != "function")
    return null;
  var n = {};
  return Object.keys(r).forEach((i) => {
    Pc(i) && (n[i] = (a) => r[i](r, a));
  }), n;
}, mD = (e, t, r) => (n) => (e(t, r, n), null), _a = (e, t, r) => {
  if (e === null || typeof e != "object" && typeof e != "function")
    return null;
  var n = null;
  return Object.keys(e).forEach((i) => {
    var a = e[i];
    Pc(i) && typeof a == "function" && (n || (n = {}), n[i] = mD(a, t, r));
  }), n;
};
function sh(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function vD(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? sh(Object(r), !0).forEach(function(n) {
      yD(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : sh(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function yD(e, t, r) {
  return (t = gD(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function gD(e) {
  var t = _D(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function _D(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Ye(e, t) {
  var r = vD({}, e), n = t, i = Object.keys(t), a = i.reduce((o, s) => (o[s] === void 0 && n[s] !== void 0 && (o[s] = n[s]), o), r);
  return a;
}
function Ao() {
  return Ao = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Ao.apply(null, arguments);
}
function lh(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function bD(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? lh(Object(r), !0).forEach(function(n) {
      wD(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : lh(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function wD(e, t, r) {
  return (t = xD(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function xD(e) {
  var t = OD(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function OD(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var qt = 32, PD = {
  align: "center",
  iconSize: 14,
  inactiveColor: "#ccc",
  layout: "horizontal",
  verticalAlign: "middle"
};
function ED(e) {
  var {
    data: t,
    iconType: r,
    inactiveColor: n
  } = e, i = qt / 2, a = qt / 6, o = qt / 3, s = t.inactive ? n : t.color, l = r ?? t.type;
  if (l === "none")
    return null;
  if (l === "plainline") {
    var u;
    return /* @__PURE__ */ g.createElement("line", {
      strokeWidth: 4,
      fill: "none",
      stroke: s,
      strokeDasharray: (u = t.payload) === null || u === void 0 ? void 0 : u.strokeDasharray,
      x1: 0,
      y1: i,
      x2: qt,
      y2: i,
      className: "recharts-legend-icon"
    });
  }
  if (l === "line")
    return /* @__PURE__ */ g.createElement("path", {
      strokeWidth: 4,
      fill: "none",
      stroke: s,
      d: "M0,".concat(i, "h").concat(o, `
            A`).concat(a, ",").concat(a, ",0,1,1,").concat(2 * o, ",").concat(i, `
            H`).concat(qt, "M").concat(2 * o, ",").concat(i, `
            A`).concat(a, ",").concat(a, ",0,1,1,").concat(o, ",").concat(i),
      className: "recharts-legend-icon"
    });
  if (l === "rect")
    return /* @__PURE__ */ g.createElement("path", {
      stroke: "none",
      fill: s,
      d: "M0,".concat(qt / 8, "h").concat(qt, "v").concat(qt * 3 / 4, "h").concat(-qt, "z"),
      className: "recharts-legend-icon"
    });
  if (/* @__PURE__ */ g.isValidElement(t.legendIcon)) {
    var c = bD({}, t);
    return delete c.legendIcon, /* @__PURE__ */ g.cloneElement(t.legendIcon, c);
  }
  return /* @__PURE__ */ g.createElement(Tc, {
    fill: s,
    cx: i,
    cy: i,
    size: qt,
    sizeType: "diameter",
    type: l
  });
}
function AD(e) {
  var {
    payload: t,
    iconSize: r,
    layout: n,
    formatter: i,
    inactiveColor: a,
    iconType: o
  } = e, s = {
    x: 0,
    y: 0,
    width: qt,
    height: qt
  }, l = {
    display: n === "horizontal" ? "inline-block" : "block",
    marginRight: 10
  }, u = {
    display: "inline-block",
    verticalAlign: "middle",
    marginRight: 4
  };
  return t.map((c, d) => {
    var f = c.formatter || i, h = de({
      "recharts-legend-item": !0,
      ["legend-item-".concat(d)]: !0,
      inactive: c.inactive
    });
    if (c.type === "none")
      return null;
    var p = c.inactive ? a : c.color, v = f ? f(c.value, c, d) : c.value;
    return /* @__PURE__ */ g.createElement("li", Ao({
      className: h,
      style: l,
      key: "legend-item-".concat(d)
    }, _a(e, c, d)), /* @__PURE__ */ g.createElement(Ec, {
      width: r,
      height: r,
      viewBox: s,
      style: u,
      "aria-label": "".concat(v, " legend icon")
    }, /* @__PURE__ */ g.createElement(ED, {
      data: c,
      iconType: o,
      inactiveColor: a
    })), /* @__PURE__ */ g.createElement("span", {
      className: "recharts-legend-item-text",
      style: {
        color: p
      }
    }, v));
  });
}
var SD = (e) => {
  var t = Ye(e, PD), {
    payload: r,
    layout: n,
    align: i
  } = t;
  if (!r || !r.length)
    return null;
  var a = {
    padding: 0,
    margin: 0,
    textAlign: n === "horizontal" ? i : "left"
  };
  return /* @__PURE__ */ g.createElement("ul", {
    className: "recharts-default-legend",
    style: a
  }, /* @__PURE__ */ g.createElement(AD, Ao({}, t, {
    payload: r
  })));
}, rg = {}, ng = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r, n) {
    const i = /* @__PURE__ */ new Map();
    for (let a = 0; a < r.length; a++) {
      const o = r[a], s = n(o, a, r);
      i.has(s) || i.set(s, o);
    }
    return Array.from(i.values());
  }
  e.uniqBy = t;
})(ng);
var ig = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r, n) {
    return function(...i) {
      return r.apply(this, i.slice(0, n));
    };
  }
  e.ary = t;
})(ig);
var Dc = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    return r;
  }
  e.identity = t;
})(Dc);
var ag = {}, Es = {}, og = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    return Number.isSafeInteger(r) && r >= 0;
  }
  e.isLength = t;
})(og);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = og;
  function r(n) {
    return n != null && typeof n != "function" && t.isLength(n.length);
  }
  e.isArrayLike = r;
})(Es);
var sg = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    return typeof r == "object" && r !== null;
  }
  e.isObjectLike = t;
})(sg);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Es, r = sg;
  function n(i) {
    return r.isObjectLike(i) && t.isArrayLike(i);
  }
  e.isArrayLikeObject = n;
})(ag);
var lg = {}, ug = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = xs;
  function r(n) {
    return function(i) {
      return t.get(i, n);
    };
  }
  e.property = r;
})(ug);
var cg = {}, Ic = {}, dg = {}, Mc = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    return r !== null && (typeof r == "object" || typeof r == "function");
  }
  e.isObject = t;
})(Mc);
var Nc = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    return r == null || typeof r != "object" && typeof r != "function";
  }
  e.isPrimitive = t;
})(Nc);
var $c = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r, n) {
    return r === n || Number.isNaN(r) && Number.isNaN(n);
  }
  e.isEqualsSameValueZero = t;
})($c);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Mc, r = Nc, n = $c;
  function i(c, d, f) {
    return typeof f != "function" ? i(c, d, () => {
    }) : a(c, d, function h(p, v, m, y, _, O) {
      const b = f(p, v, m, y, _, O);
      return b !== void 0 ? !!b : a(p, v, h, O);
    }, /* @__PURE__ */ new Map());
  }
  function a(c, d, f, h) {
    if (d === c)
      return !0;
    switch (typeof d) {
      case "object":
        return o(c, d, f, h);
      case "function":
        return Object.keys(d).length > 0 ? a(c, { ...d }, f, h) : n.isEqualsSameValueZero(c, d);
      default:
        return t.isObject(c) ? typeof d == "string" ? d === "" : !0 : n.isEqualsSameValueZero(c, d);
    }
  }
  function o(c, d, f, h) {
    if (d == null)
      return !0;
    if (Array.isArray(d))
      return l(c, d, f, h);
    if (d instanceof Map)
      return s(c, d, f, h);
    if (d instanceof Set)
      return u(c, d, f, h);
    const p = Object.keys(d);
    if (c == null || r.isPrimitive(c))
      return p.length === 0;
    if (p.length === 0)
      return !0;
    if (h != null && h.has(d))
      return h.get(d) === c;
    h == null || h.set(d, c);
    try {
      for (let v = 0; v < p.length; v++) {
        const m = p[v];
        if (!r.isPrimitive(c) && !(m in c) || d[m] === void 0 && c[m] !== void 0 || d[m] === null && c[m] !== null || !f(c[m], d[m], m, c, d, h))
          return !1;
      }
      return !0;
    } finally {
      h == null || h.delete(d);
    }
  }
  function s(c, d, f, h) {
    if (d.size === 0)
      return !0;
    if (!(c instanceof Map))
      return !1;
    for (const [p, v] of d.entries()) {
      const m = c.get(p);
      if (f(m, v, p, c, d, h) === !1)
        return !1;
    }
    return !0;
  }
  function l(c, d, f, h) {
    if (d.length === 0)
      return !0;
    if (!Array.isArray(c))
      return !1;
    const p = /* @__PURE__ */ new Set();
    for (let v = 0; v < d.length; v++) {
      const m = d[v];
      let y = !1;
      for (let _ = 0; _ < c.length; _++) {
        if (p.has(_))
          continue;
        const O = c[_];
        let b = !1;
        if (f(O, m, v, c, d, h) && (b = !0), b) {
          p.add(_), y = !0;
          break;
        }
      }
      if (!y)
        return !1;
    }
    return !0;
  }
  function u(c, d, f, h) {
    return d.size === 0 ? !0 : c instanceof Set ? l([...c], [...d], f, h) : !1;
  }
  e.isMatchWith = i, e.isSetMatch = u;
})(dg);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = dg;
  function r(n, i) {
    return t.isMatchWith(n, i, () => {
    });
  }
  e.isMatch = r;
})(Ic);
var fg = {}, Lc = {}, hg = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    return Object.getOwnPropertySymbols(r).filter((n) => Object.prototype.propertyIsEnumerable.call(r, n));
  }
  e.getSymbols = t;
})(hg);
var As = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    return r == null ? r === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(r);
  }
  e.getTag = t;
})(As);
var Rc = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = "[object RegExp]", r = "[object String]", n = "[object Number]", i = "[object Boolean]", a = "[object Arguments]", o = "[object Symbol]", s = "[object Date]", l = "[object Map]", u = "[object Set]", c = "[object Array]", d = "[object Function]", f = "[object ArrayBuffer]", h = "[object Object]", p = "[object Error]", v = "[object DataView]", m = "[object Uint8Array]", y = "[object Uint8ClampedArray]", _ = "[object Uint16Array]", O = "[object Uint32Array]", b = "[object BigUint64Array]", x = "[object Int8Array]", w = "[object Int16Array]", E = "[object Int32Array]", S = "[object BigInt64Array]", k = "[object Float32Array]", C = "[object Float64Array]";
  e.argumentsTag = a, e.arrayBufferTag = f, e.arrayTag = c, e.bigInt64ArrayTag = S, e.bigUint64ArrayTag = b, e.booleanTag = i, e.dataViewTag = v, e.dateTag = s, e.errorTag = p, e.float32ArrayTag = k, e.float64ArrayTag = C, e.functionTag = d, e.int16ArrayTag = w, e.int32ArrayTag = E, e.int8ArrayTag = x, e.mapTag = l, e.numberTag = n, e.objectTag = h, e.regexpTag = t, e.setTag = u, e.stringTag = r, e.symbolTag = o, e.uint16ArrayTag = _, e.uint32ArrayTag = O, e.uint8ArrayTag = m, e.uint8ClampedArrayTag = y;
})(Rc);
var pg = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    return ArrayBuffer.isView(r) && !(r instanceof DataView);
  }
  e.isTypedArray = t;
})(pg);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = hg, r = As, n = Rc, i = Nc, a = pg;
  function o(c, d) {
    return s(c, void 0, c, /* @__PURE__ */ new Map(), d);
  }
  function s(c, d, f, h = /* @__PURE__ */ new Map(), p = void 0) {
    const v = p == null ? void 0 : p(c, d, f, h);
    if (v !== void 0)
      return v;
    if (i.isPrimitive(c))
      return c;
    if (h.has(c))
      return h.get(c);
    if (Array.isArray(c)) {
      const m = new Array(c.length);
      h.set(c, m);
      for (let y = 0; y < c.length; y++)
        m[y] = s(c[y], y, f, h, p);
      return Object.hasOwn(c, "index") && (m.index = c.index), Object.hasOwn(c, "input") && (m.input = c.input), m;
    }
    if (c instanceof Date)
      return new Date(c.getTime());
    if (c instanceof RegExp) {
      const m = new RegExp(c.source, c.flags);
      return m.lastIndex = c.lastIndex, m;
    }
    if (c instanceof Map) {
      const m = /* @__PURE__ */ new Map();
      h.set(c, m);
      for (const [y, _] of c)
        m.set(y, s(_, y, f, h, p));
      return m;
    }
    if (c instanceof Set) {
      const m = /* @__PURE__ */ new Set();
      h.set(c, m);
      for (const y of c)
        m.add(s(y, void 0, f, h, p));
      return m;
    }
    if (typeof Buffer < "u" && Buffer.isBuffer(c))
      return c.subarray();
    if (a.isTypedArray(c)) {
      const m = new (Object.getPrototypeOf(c)).constructor(c.length);
      h.set(c, m);
      for (let y = 0; y < c.length; y++)
        m[y] = s(c[y], y, f, h, p);
      return m;
    }
    if (c instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && c instanceof SharedArrayBuffer)
      return c.slice(0);
    if (c instanceof DataView) {
      const m = new DataView(c.buffer.slice(0), c.byteOffset, c.byteLength);
      return h.set(c, m), l(m, c, f, h, p), m;
    }
    if (typeof File < "u" && c instanceof File) {
      const m = new File([c], c.name, {
        type: c.type
      });
      return h.set(c, m), l(m, c, f, h, p), m;
    }
    if (typeof Blob < "u" && c instanceof Blob) {
      const m = new Blob([c], { type: c.type });
      return h.set(c, m), l(m, c, f, h, p), m;
    }
    if (c instanceof Error) {
      const m = new c.constructor();
      return h.set(c, m), m.message = c.message, m.name = c.name, m.stack = c.stack, m.cause = c.cause, l(m, c, f, h, p), m;
    }
    if (c instanceof Boolean) {
      const m = new Boolean(c.valueOf());
      return h.set(c, m), l(m, c, f, h, p), m;
    }
    if (c instanceof Number) {
      const m = new Number(c.valueOf());
      return h.set(c, m), l(m, c, f, h, p), m;
    }
    if (c instanceof String) {
      const m = new String(c.valueOf());
      return h.set(c, m), l(m, c, f, h, p), m;
    }
    if (typeof c == "object" && u(c)) {
      const m = Object.create(Object.getPrototypeOf(c));
      return h.set(c, m), l(m, c, f, h, p), m;
    }
    return c;
  }
  function l(c, d, f = c, h, p) {
    const v = [...Object.keys(d), ...t.getSymbols(d)];
    for (let m = 0; m < v.length; m++) {
      const y = v[m], _ = Object.getOwnPropertyDescriptor(c, y);
      (_ == null || _.writable) && (c[y] = s(d[y], y, f, h, p));
    }
  }
  function u(c) {
    switch (r.getTag(c)) {
      case n.argumentsTag:
      case n.arrayTag:
      case n.arrayBufferTag:
      case n.dataViewTag:
      case n.booleanTag:
      case n.dateTag:
      case n.float32ArrayTag:
      case n.float64ArrayTag:
      case n.int8ArrayTag:
      case n.int16ArrayTag:
      case n.int32ArrayTag:
      case n.mapTag:
      case n.numberTag:
      case n.objectTag:
      case n.regexpTag:
      case n.setTag:
      case n.stringTag:
      case n.symbolTag:
      case n.uint8ArrayTag:
      case n.uint8ClampedArrayTag:
      case n.uint16ArrayTag:
      case n.uint32ArrayTag:
        return !0;
      default:
        return !1;
    }
  }
  e.cloneDeepWith = o, e.cloneDeepWithImpl = s, e.copyProperties = l;
})(Lc);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Lc;
  function r(n) {
    return t.cloneDeepWithImpl(n, void 0, n, /* @__PURE__ */ new Map(), void 0);
  }
  e.cloneDeep = r;
})(fg);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Ic, r = fg;
  function n(i) {
    return i = r.cloneDeep(i), (a) => t.isMatch(a, i);
  }
  e.matches = n;
})(cg);
var mg = {}, vg = {}, yg = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Lc, r = As, n = Rc;
  function i(a, o) {
    return t.cloneDeepWith(a, (s, l, u, c) => {
      const d = o == null ? void 0 : o(s, l, u, c);
      if (d !== void 0)
        return d;
      if (typeof a == "object") {
        if (r.getTag(a) === n.objectTag && typeof a.constructor != "function") {
          const f = {};
          return c.set(a, f), t.copyProperties(f, a, u, c), f;
        }
        switch (Object.prototype.toString.call(a)) {
          case n.numberTag:
          case n.stringTag:
          case n.booleanTag: {
            const f = new a.constructor(a == null ? void 0 : a.valueOf());
            return t.copyProperties(f, a), f;
          }
          case n.argumentsTag: {
            const f = {};
            return t.copyProperties(f, a), f.length = a.length, f[Symbol.iterator] = a[Symbol.iterator], f;
          }
          default:
            return;
        }
      }
    });
  }
  e.cloneDeepWith = i;
})(yg);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = yg;
  function r(n) {
    return t.cloneDeepWith(n);
  }
  e.cloneDeep = r;
})(vg);
var gg = {}, Bc = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = /^(?:0|[1-9]\d*)$/;
  function r(n, i = Number.MAX_SAFE_INTEGER) {
    switch (typeof n) {
      case "number":
        return Number.isInteger(n) && n >= 0 && n < i;
      case "symbol":
        return !1;
      case "string":
        return t.test(n);
    }
  }
  e.isIndex = r;
})(Bc);
var _g = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = As;
  function r(n) {
    return n !== null && typeof n == "object" && t.getTag(n) === "[object Arguments]";
  }
  e.isArguments = r;
})(_g);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = kc, r = Bc, n = _g, i = Ps;
  function a(o, s) {
    let l;
    if (Array.isArray(s) ? l = s : typeof s == "string" && t.isDeepKey(s) && (o == null ? void 0 : o[s]) == null ? l = i.toPath(s) : l = [s], l.length === 0)
      return !1;
    let u = o;
    for (let c = 0; c < l.length; c++) {
      const d = l[c];
      if ((u == null || !Object.hasOwn(u, d)) && !((Array.isArray(u) || n.isArguments(u)) && r.isIndex(d) && d < u.length))
        return !1;
      u = u[d];
    }
    return !0;
  }
  e.has = a;
})(gg);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Ic, r = Os, n = vg, i = xs, a = gg;
  function o(s, l) {
    switch (typeof s) {
      case "object": {
        Object.is(s == null ? void 0 : s.valueOf(), -0) && (s = "-0");
        break;
      }
      case "number": {
        s = r.toKey(s);
        break;
      }
    }
    return l = n.cloneDeep(l), function(u) {
      const c = i.get(u, s);
      return c === void 0 ? a.has(u, s) : l === void 0 ? c === void 0 : t.isMatch(c, l);
    };
  }
  e.matchesProperty = o;
})(mg);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Dc, r = ug, n = cg, i = mg;
  function a(o) {
    if (o == null)
      return t.identity;
    switch (typeof o) {
      case "function":
        return o;
      case "object":
        return Array.isArray(o) && o.length === 2 ? i.matchesProperty(o[0], o[1]) : n.matches(o);
      case "string":
      case "symbol":
      case "number":
        return r.property(o);
    }
  }
  e.iteratee = a;
})(lg);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = ng, r = ig, n = Dc, i = ag, a = lg;
  function o(s, l = n.identity) {
    return i.isArrayLikeObject(s) ? t.uniqBy(Array.from(s), r.ary(a.iteratee(l), 1)) : [];
  }
  e.uniqBy = o;
})(rg);
var jD = rg.uniqBy;
const uh = /* @__PURE__ */ bn(jD);
function bg(e, t, r) {
  return t === !0 ? uh(e, r) : typeof t == "function" ? uh(e, t) : e;
}
var wu = { exports: {} }, Nl = {}, Ya = { exports: {} }, $l = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ch;
function kD() {
  if (ch) return $l;
  ch = 1;
  var e = Oe;
  function t(d, f) {
    return d === f && (d !== 0 || 1 / d === 1 / f) || d !== d && f !== f;
  }
  var r = typeof Object.is == "function" ? Object.is : t, n = e.useState, i = e.useEffect, a = e.useLayoutEffect, o = e.useDebugValue;
  function s(d, f) {
    var h = f(), p = n({ inst: { value: h, getSnapshot: f } }), v = p[0].inst, m = p[1];
    return a(
      function() {
        v.value = h, v.getSnapshot = f, l(v) && m({ inst: v });
      },
      [d, h, f]
    ), i(
      function() {
        return l(v) && m({ inst: v }), d(function() {
          l(v) && m({ inst: v });
        });
      },
      [d]
    ), o(h), h;
  }
  function l(d) {
    var f = d.getSnapshot;
    d = d.value;
    try {
      var h = f();
      return !r(d, h);
    } catch {
      return !0;
    }
  }
  function u(d, f) {
    return f();
  }
  var c = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? u : s;
  return $l.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : c, $l;
}
var Ll = {};
/**
 * @license React
 * use-sync-external-store-shim.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var dh;
function TD() {
  return dh || (dh = 1, process.env.NODE_ENV !== "production" && function() {
    function e(h, p) {
      return h === p && (h !== 0 || 1 / h === 1 / p) || h !== h && p !== p;
    }
    function t(h, p) {
      c || i.startTransition === void 0 || (c = !0, console.error(
        "You are using an outdated, pre-release alpha of React 18 that does not support useSyncExternalStore. The use-sync-external-store shim will not work correctly. Upgrade to a newer pre-release."
      ));
      var v = p();
      if (!d) {
        var m = p();
        a(v, m) || (console.error(
          "The result of getSnapshot should be cached to avoid an infinite loop"
        ), d = !0);
      }
      m = o({
        inst: { value: v, getSnapshot: p }
      });
      var y = m[0].inst, _ = m[1];
      return l(
        function() {
          y.value = v, y.getSnapshot = p, r(y) && _({ inst: y });
        },
        [h, v, p]
      ), s(
        function() {
          return r(y) && _({ inst: y }), h(function() {
            r(y) && _({ inst: y });
          });
        },
        [h]
      ), u(v), v;
    }
    function r(h) {
      var p = h.getSnapshot;
      h = h.value;
      try {
        var v = p();
        return !a(h, v);
      } catch {
        return !0;
      }
    }
    function n(h, p) {
      return p();
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var i = Oe, a = typeof Object.is == "function" ? Object.is : e, o = i.useState, s = i.useEffect, l = i.useLayoutEffect, u = i.useDebugValue, c = !1, d = !1, f = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? n : t;
    Ll.useSyncExternalStore = i.useSyncExternalStore !== void 0 ? i.useSyncExternalStore : f, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  }()), Ll;
}
var fh;
function wg() {
  return fh || (fh = 1, process.env.NODE_ENV === "production" ? Ya.exports = kD() : Ya.exports = TD()), Ya.exports;
}
/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hh;
function CD() {
  if (hh) return Nl;
  hh = 1;
  var e = Oe, t = wg();
  function r(u, c) {
    return u === c && (u !== 0 || 1 / u === 1 / c) || u !== u && c !== c;
  }
  var n = typeof Object.is == "function" ? Object.is : r, i = t.useSyncExternalStore, a = e.useRef, o = e.useEffect, s = e.useMemo, l = e.useDebugValue;
  return Nl.useSyncExternalStoreWithSelector = function(u, c, d, f, h) {
    var p = a(null);
    if (p.current === null) {
      var v = { hasValue: !1, value: null };
      p.current = v;
    } else v = p.current;
    p = s(
      function() {
        function y(w) {
          if (!_) {
            if (_ = !0, O = w, w = f(w), h !== void 0 && v.hasValue) {
              var E = v.value;
              if (h(E, w))
                return b = E;
            }
            return b = w;
          }
          if (E = b, n(O, w)) return E;
          var S = f(w);
          return h !== void 0 && h(E, S) ? (O = w, E) : (O = w, b = S);
        }
        var _ = !1, O, b, x = d === void 0 ? null : d;
        return [
          function() {
            return y(c());
          },
          x === null ? void 0 : function() {
            return y(x());
          }
        ];
      },
      [c, d, f, h]
    );
    var m = i(u, p[0], p[1]);
    return o(
      function() {
        v.hasValue = !0, v.value = m;
      },
      [m]
    ), l(m), m;
  }, Nl;
}
var Rl = {};
/**
 * @license React
 * use-sync-external-store-shim/with-selector.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ph;
function DD() {
  return ph || (ph = 1, process.env.NODE_ENV !== "production" && function() {
    function e(u, c) {
      return u === c && (u !== 0 || 1 / u === 1 / c) || u !== u && c !== c;
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var t = Oe, r = wg(), n = typeof Object.is == "function" ? Object.is : e, i = r.useSyncExternalStore, a = t.useRef, o = t.useEffect, s = t.useMemo, l = t.useDebugValue;
    Rl.useSyncExternalStoreWithSelector = function(u, c, d, f, h) {
      var p = a(null);
      if (p.current === null) {
        var v = { hasValue: !1, value: null };
        p.current = v;
      } else v = p.current;
      p = s(
        function() {
          function y(w) {
            if (!_) {
              if (_ = !0, O = w, w = f(w), h !== void 0 && v.hasValue) {
                var E = v.value;
                if (h(E, w))
                  return b = E;
              }
              return b = w;
            }
            if (E = b, n(O, w))
              return E;
            var S = f(w);
            return h !== void 0 && h(E, S) ? (O = w, E) : (O = w, b = S);
          }
          var _ = !1, O, b, x = d === void 0 ? null : d;
          return [
            function() {
              return y(c());
            },
            x === null ? void 0 : function() {
              return y(x());
            }
          ];
        },
        [c, d, f, h]
      );
      var m = i(u, p[0], p[1]);
      return o(
        function() {
          v.hasValue = !0, v.value = m;
        },
        [m]
      ), l(m), m;
    }, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  }()), Rl;
}
process.env.NODE_ENV === "production" ? wu.exports = CD() : wu.exports = DD();
var ID = wu.exports, zc = /* @__PURE__ */ Ne(null), MD = (e) => e, ke = () => {
  var e = He(zc);
  return e ? e.store.dispatch : MD;
}, fo = () => {
}, ND = () => fo, $D = (e, t) => e === t;
function H(e) {
  var t = He(zc), r = bt(() => t ? (n) => {
    if (n != null)
      return e(n);
  } : fo, [t, e]);
  return ID.useSyncExternalStoreWithSelector(t ? t.subscription.addNestedSub : ND, t ? t.store.getState : fo, t ? t.store.getState : fo, r, $D);
}
var LD = (e, t, r) => {
  if (t.length === 1 && t[0] === r) {
    let n = !1;
    try {
      const i = {};
      e(i) === i && (n = !0);
    } catch {
    }
    if (n) {
      let i;
      try {
        throw new Error();
      } catch (a) {
        ({ stack: i } = a);
      }
      console.warn(
        `The result function returned its own inputs without modification. e.g
\`createSelector([state => state.todos], todos => todos)\`
This could lead to inefficient memoization and unnecessary re-renders.
Ensure transformation logic is in the result function, and extraction logic is in the input selectors.`,
        { stack: i }
      );
    }
  }
}, RD = (e, t, r) => {
  const { memoize: n, memoizeOptions: i } = t, { inputSelectorResults: a, inputSelectorResultsCopy: o } = e, s = n(() => ({}), ...i);
  if (!(s.apply(null, a) === s.apply(null, o))) {
    let u;
    try {
      throw new Error();
    } catch (c) {
      ({ stack: u } = c);
    }
    console.warn(
      `An input selector returned a different result when passed same arguments.
This means your output selector will likely run more frequently than intended.
Avoid returning a new reference inside your input selector, e.g.
\`createSelector([state => state.todos.map(todo => todo.id)], todoIds => todoIds.length)\``,
      {
        arguments: r,
        firstInputs: a,
        secondInputs: o,
        stack: u
      }
    );
  }
}, BD = {
  inputStabilityCheck: "once",
  identityFunctionCheck: "once"
};
function zD(e, t = `expected a function, instead received ${typeof e}`) {
  if (typeof e != "function")
    throw new TypeError(t);
}
function FD(e, t = `expected an object, instead received ${typeof e}`) {
  if (typeof e != "object")
    throw new TypeError(t);
}
function WD(e, t = "expected all items to be functions, instead received the following types: ") {
  if (!e.every((r) => typeof r == "function")) {
    const r = e.map(
      (n) => typeof n == "function" ? `function ${n.name || "unnamed"}()` : typeof n
    ).join(", ");
    throw new TypeError(`${t}[${r}]`);
  }
}
var mh = (e) => Array.isArray(e) ? e : [e];
function KD(e) {
  const t = Array.isArray(e[0]) ? e[0] : e;
  return WD(
    t,
    "createSelector expects all input-selectors to be functions, but received the following types: "
  ), t;
}
function vh(e, t) {
  const r = [], { length: n } = e;
  for (let i = 0; i < n; i++)
    r.push(e[i].apply(null, t));
  return r;
}
var VD = (e, t) => {
  const { identityFunctionCheck: r, inputStabilityCheck: n } = {
    ...BD,
    ...t
  };
  return {
    identityFunctionCheck: {
      shouldRun: r === "always" || r === "once" && e,
      run: LD
    },
    inputStabilityCheck: {
      shouldRun: n === "always" || n === "once" && e,
      run: RD
    }
  };
}, GD = class {
  constructor(e) {
    this.value = e;
  }
  deref() {
    return this.value;
  }
}, HD = typeof WeakRef < "u" ? WeakRef : GD, YD = 0, yh = 1;
function Ua() {
  return {
    s: YD,
    v: void 0,
    o: null,
    p: null
  };
}
function xg(e, t = {}) {
  let r = Ua();
  const { resultEqualityCheck: n } = t;
  let i, a = 0;
  function o() {
    var d;
    let s = r;
    const { length: l } = arguments;
    for (let f = 0, h = l; f < h; f++) {
      const p = arguments[f];
      if (typeof p == "function" || typeof p == "object" && p !== null) {
        let v = s.o;
        v === null && (s.o = v = /* @__PURE__ */ new WeakMap());
        const m = v.get(p);
        m === void 0 ? (s = Ua(), v.set(p, s)) : s = m;
      } else {
        let v = s.p;
        v === null && (s.p = v = /* @__PURE__ */ new Map());
        const m = v.get(p);
        m === void 0 ? (s = Ua(), v.set(p, s)) : s = m;
      }
    }
    const u = s;
    let c;
    if (s.s === yh)
      c = s.v;
    else if (c = e.apply(null, arguments), a++, n) {
      const f = ((d = i == null ? void 0 : i.deref) == null ? void 0 : d.call(i)) ?? i;
      f != null && n(f, c) && (c = f, a !== 0 && a--), i = typeof c == "object" && c !== null || typeof c == "function" ? new HD(c) : c;
    }
    return u.s = yh, u.v = c, c;
  }
  return o.clearCache = () => {
    r = Ua(), o.resetResultsCount();
  }, o.resultsCount = () => a, o.resetResultsCount = () => {
    a = 0;
  }, o;
}
function UD(e, ...t) {
  const r = typeof e == "function" ? {
    memoize: e,
    memoizeOptions: t
  } : e, n = (...i) => {
    let a = 0, o = 0, s, l = {}, u = i.pop();
    typeof u == "object" && (l = u, u = i.pop()), zD(
      u,
      `createSelector expects an output function after the inputs, but received: [${typeof u}]`
    );
    const c = {
      ...r,
      ...l
    }, {
      memoize: d,
      memoizeOptions: f = [],
      argsMemoize: h = xg,
      argsMemoizeOptions: p = [],
      devModeChecks: v = {}
    } = c, m = mh(f), y = mh(p), _ = KD(i), O = d(function() {
      return a++, u.apply(
        null,
        arguments
      );
    }, ...m);
    let b = !0;
    const x = h(function() {
      o++;
      const E = vh(
        _,
        arguments
      );
      if (s = O.apply(null, E), process.env.NODE_ENV !== "production") {
        const { identityFunctionCheck: S, inputStabilityCheck: k } = VD(b, v);
        if (S.shouldRun && S.run(
          u,
          E,
          s
        ), k.shouldRun) {
          const C = vh(
            _,
            arguments
          );
          k.run(
            { inputSelectorResults: E, inputSelectorResultsCopy: C },
            { memoize: d, memoizeOptions: m },
            arguments
          );
        }
        b && (b = !1);
      }
      return s;
    }, ...y);
    return Object.assign(x, {
      resultFunc: u,
      memoizedResultFunc: O,
      dependencies: _,
      dependencyRecomputations: () => o,
      resetDependencyRecomputations: () => {
        o = 0;
      },
      lastResult: () => s,
      recomputations: () => a,
      resetRecomputations: () => {
        a = 0;
      },
      memoize: d,
      argsMemoize: h
    });
  };
  return Object.assign(n, {
    withTypes: () => n
  }), n;
}
var T = /* @__PURE__ */ UD(xg), qD = Object.assign(
  (e, t = T) => {
    FD(
      e,
      `createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`
    );
    const r = Object.keys(e), n = r.map(
      (a) => e[a]
    );
    return t(
      n,
      (...a) => a.reduce((o, s, l) => (o[r[l]] = s, o), {})
    );
  },
  { withTypes: () => qD }
), Og = {}, Pg = {}, Eg = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(n) {
    return typeof n == "symbol" ? 1 : n === null ? 2 : n === void 0 ? 3 : n !== n ? 4 : 0;
  }
  const r = (n, i, a) => {
    if (n !== i) {
      const o = t(n), s = t(i);
      if (o === s && o === 0) {
        if (n < i)
          return a === "desc" ? 1 : -1;
        if (n > i)
          return a === "desc" ? -1 : 1;
      }
      return a === "desc" ? s - o : o - s;
    }
    return 0;
  };
  e.compareValues = r;
})(Eg);
var Ag = {}, Fc = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    return typeof r == "symbol" || r instanceof Symbol;
  }
  e.isSymbol = t;
})(Fc);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Fc, r = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function i(a, o) {
    return Array.isArray(a) ? !1 : typeof a == "number" || typeof a == "boolean" || a == null || t.isSymbol(a) ? !0 : typeof a == "string" && (n.test(a) || !r.test(a)) || o != null && Object.hasOwn(o, a);
  }
  e.isKey = i;
})(Ag);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Eg, r = Ag, n = Ps;
  function i(a, o, s, l) {
    if (a == null)
      return [];
    s = l ? void 0 : s, Array.isArray(a) || (a = Object.values(a)), Array.isArray(o) || (o = o == null ? [null] : [o]), o.length === 0 && (o = [null]), Array.isArray(s) || (s = s == null ? [] : [s]), s = s.map((h) => String(h));
    const u = (h, p) => {
      let v = h;
      for (let m = 0; m < p.length && v != null; ++m)
        v = v[p[m]];
      return v;
    }, c = (h, p) => p == null || h == null ? p : typeof h == "object" && "key" in h ? Object.hasOwn(p, h.key) ? p[h.key] : u(p, h.path) : typeof h == "function" ? h(p) : Array.isArray(h) ? u(p, h) : typeof p == "object" ? p[h] : p, d = o.map((h) => (Array.isArray(h) && h.length === 1 && (h = h[0]), h == null || typeof h == "function" || Array.isArray(h) || r.isKey(h) ? h : { key: h, path: n.toPath(h) }));
    return a.map((h) => ({
      original: h,
      criteria: d.map((p) => c(p, h))
    })).slice().sort((h, p) => {
      for (let v = 0; v < d.length; v++) {
        const m = t.compareValues(h.criteria[v], p.criteria[v], s[v]);
        if (m !== 0)
          return m;
      }
      return 0;
    }).map((h) => h.original);
  }
  e.orderBy = i;
})(Pg);
var Sg = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r, n = 1) {
    const i = [], a = Math.floor(n), o = (s, l) => {
      for (let u = 0; u < s.length; u++) {
        const c = s[u];
        Array.isArray(c) && l < a ? o(c, l + 1) : i.push(c);
      }
    };
    return o(r, 0), i;
  }
  e.flatten = t;
})(Sg);
var Wc = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Bc, r = Es, n = Mc, i = $c;
  function a(o, s, l) {
    return n.isObject(l) && (typeof s == "number" && r.isArrayLike(l) && t.isIndex(s) && s < l.length || typeof s == "string" && s in l) ? i.isEqualsSameValueZero(l[s], o) : !1;
  }
  e.isIterateeCall = a;
})(Wc);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Pg, r = Sg, n = Wc;
  function i(a, ...o) {
    const s = o.length;
    return s > 1 && n.isIterateeCall(a, o[0], o[1]) ? o = [] : s > 2 && n.isIterateeCall(o[0], o[1], o[2]) && (o = [o[0]]), t.orderBy(a, r.flatten(o), ["asc"]);
  }
  e.sortBy = i;
})(Og);
var XD = Og.sortBy;
const Ss = /* @__PURE__ */ bn(XD);
var jg = (e) => e.legend.settings, ZD = (e) => e.legend.size, QD = (e) => e.legend.payload, JD = T([QD, jg], (e, t) => {
  var {
    itemSorter: r
  } = t, n = e.flat(1);
  return r ? Ss(n, r) : n;
});
function eI() {
  return H(JD);
}
var qa = 1;
function kg() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], [t, r] = ee({
    height: 0,
    left: 0,
    top: 0,
    width: 0
  }), n = Q(
    (i) => {
      if (i != null) {
        var a = i.getBoundingClientRect(), o = {
          height: a.height,
          left: a.left,
          top: a.top,
          width: a.width
        };
        (Math.abs(o.height - t.height) > qa || Math.abs(o.left - t.left) > qa || Math.abs(o.top - t.top) > qa || Math.abs(o.width - t.width) > qa) && r({
          height: o.height,
          left: o.left,
          top: o.top,
          width: o.width
        });
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t.width, t.height, t.top, t.left, ...e]
  );
  return [t, n];
}
function mt(e) {
  return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var tI = typeof Symbol == "function" && Symbol.observable || "@@observable", gh = tI, Bl = () => Math.random().toString(36).substring(7).split("").join("."), rI = {
  INIT: `@@redux/INIT${/* @__PURE__ */ Bl()}`,
  REPLACE: `@@redux/REPLACE${/* @__PURE__ */ Bl()}`,
  PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${Bl()}`
}, Bn = rI;
function ba(e) {
  if (typeof e != "object" || e === null)
    return !1;
  let t = e;
  for (; Object.getPrototypeOf(t) !== null; )
    t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function nI(e) {
  if (e === void 0)
    return "undefined";
  if (e === null)
    return "null";
  const t = typeof e;
  switch (t) {
    case "boolean":
    case "string":
    case "number":
    case "symbol":
    case "function":
      return t;
  }
  if (Array.isArray(e))
    return "array";
  if (oI(e))
    return "date";
  if (aI(e))
    return "error";
  const r = iI(e);
  switch (r) {
    case "Symbol":
    case "Promise":
    case "WeakMap":
    case "WeakSet":
    case "Map":
    case "Set":
      return r;
  }
  return Object.prototype.toString.call(e).slice(8, -1).toLowerCase().replace(/\s/g, "");
}
function iI(e) {
  return typeof e.constructor == "function" ? e.constructor.name : null;
}
function aI(e) {
  return e instanceof Error || typeof e.message == "string" && e.constructor && typeof e.constructor.stackTraceLimit == "number";
}
function oI(e) {
  return e instanceof Date ? !0 : typeof e.toDateString == "function" && typeof e.getDate == "function" && typeof e.setDate == "function";
}
function an(e) {
  let t = typeof e;
  return process.env.NODE_ENV !== "production" && (t = nI(e)), t;
}
function Tg(e, t, r) {
  if (typeof e != "function")
    throw new Error(process.env.NODE_ENV === "production" ? mt(2) : `Expected the root reducer to be a function. Instead, received: '${an(e)}'`);
  if (typeof t == "function" && typeof r == "function" || typeof r == "function" && typeof arguments[3] == "function")
    throw new Error(process.env.NODE_ENV === "production" ? mt(0) : "It looks like you are passing several store enhancers to createStore(). This is not supported. Instead, compose them together to a single function. See https://redux.js.org/tutorials/fundamentals/part-4-store#creating-a-store-with-enhancers for an example.");
  if (typeof t == "function" && typeof r > "u" && (r = t, t = void 0), typeof r < "u") {
    if (typeof r != "function")
      throw new Error(process.env.NODE_ENV === "production" ? mt(1) : `Expected the enhancer to be a function. Instead, received: '${an(r)}'`);
    return r(Tg)(e, t);
  }
  let n = e, i = t, a = /* @__PURE__ */ new Map(), o = a, s = 0, l = !1;
  function u() {
    o === a && (o = /* @__PURE__ */ new Map(), a.forEach((m, y) => {
      o.set(y, m);
    }));
  }
  function c() {
    if (l)
      throw new Error(process.env.NODE_ENV === "production" ? mt(3) : "You may not call store.getState() while the reducer is executing. The reducer has already received the state as an argument. Pass it down from the top reducer instead of reading it from the store.");
    return i;
  }
  function d(m) {
    if (typeof m != "function")
      throw new Error(process.env.NODE_ENV === "production" ? mt(4) : `Expected the listener to be a function. Instead, received: '${an(m)}'`);
    if (l)
      throw new Error(process.env.NODE_ENV === "production" ? mt(5) : "You may not call store.subscribe() while the reducer is executing. If you would like to be notified after the store has been updated, subscribe from a component and invoke store.getState() in the callback to access the latest state. See https://redux.js.org/api/store#subscribelistener for more details.");
    let y = !0;
    u();
    const _ = s++;
    return o.set(_, m), function() {
      if (y) {
        if (l)
          throw new Error(process.env.NODE_ENV === "production" ? mt(6) : "You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api/store#subscribelistener for more details.");
        y = !1, u(), o.delete(_), a = null;
      }
    };
  }
  function f(m) {
    if (!ba(m))
      throw new Error(process.env.NODE_ENV === "production" ? mt(7) : `Actions must be plain objects. Instead, the actual type was: '${an(m)}'. You may need to add middleware to your store setup to handle dispatching other values, such as 'redux-thunk' to handle dispatching functions. See https://redux.js.org/tutorials/fundamentals/part-4-store#middleware and https://redux.js.org/tutorials/fundamentals/part-6-async-logic#using-the-redux-thunk-middleware for examples.`);
    if (typeof m.type > "u")
      throw new Error(process.env.NODE_ENV === "production" ? mt(8) : 'Actions may not have an undefined "type" property. You may have misspelled an action type string constant.');
    if (typeof m.type != "string")
      throw new Error(process.env.NODE_ENV === "production" ? mt(17) : `Action "type" property must be a string. Instead, the actual type was: '${an(m.type)}'. Value was: '${m.type}' (stringified)`);
    if (l)
      throw new Error(process.env.NODE_ENV === "production" ? mt(9) : "Reducers may not dispatch actions.");
    try {
      l = !0, i = n(i, m);
    } finally {
      l = !1;
    }
    return (a = o).forEach((_) => {
      _();
    }), m;
  }
  function h(m) {
    if (typeof m != "function")
      throw new Error(process.env.NODE_ENV === "production" ? mt(10) : `Expected the nextReducer to be a function. Instead, received: '${an(m)}`);
    n = m, f({
      type: Bn.REPLACE
    });
  }
  function p() {
    const m = d;
    return {
      /**
       * The minimal observable subscription method.
       * @param observer Any object that can be used as an observer.
       * The observer object should have a `next` method.
       * @returns An object with an `unsubscribe` method that can
       * be used to unsubscribe the observable from the store, and prevent further
       * emission of values from the observable.
       */
      subscribe(y) {
        if (typeof y != "object" || y === null)
          throw new Error(process.env.NODE_ENV === "production" ? mt(11) : `Expected the observer to be an object. Instead, received: '${an(y)}'`);
        function _() {
          const b = y;
          b.next && b.next(c());
        }
        return _(), {
          unsubscribe: m(_)
        };
      },
      [gh]() {
        return this;
      }
    };
  }
  return f({
    type: Bn.INIT
  }), {
    dispatch: f,
    subscribe: d,
    getState: c,
    replaceReducer: h,
    [gh]: p
  };
}
function _h(e) {
  typeof console < "u" && typeof console.error == "function" && console.error(e);
  try {
    throw new Error(e);
  } catch {
  }
}
function sI(e, t, r, n) {
  const i = Object.keys(t), a = r && r.type === Bn.INIT ? "preloadedState argument passed to createStore" : "previous state received by the reducer";
  if (i.length === 0)
    return "Store does not have a valid reducer. Make sure the argument passed to combineReducers is an object whose values are reducers.";
  if (!ba(e))
    return `The ${a} has unexpected type of "${an(e)}". Expected argument to be an object with the following keys: "${i.join('", "')}"`;
  const o = Object.keys(e).filter((s) => !t.hasOwnProperty(s) && !n[s]);
  if (o.forEach((s) => {
    n[s] = !0;
  }), !(r && r.type === Bn.REPLACE) && o.length > 0)
    return `Unexpected ${o.length > 1 ? "keys" : "key"} "${o.join('", "')}" found in ${a}. Expected to find one of the known reducer keys instead: "${i.join('", "')}". Unexpected keys will be ignored.`;
}
function lI(e) {
  Object.keys(e).forEach((t) => {
    const r = e[t];
    if (typeof r(void 0, {
      type: Bn.INIT
    }) > "u")
      throw new Error(process.env.NODE_ENV === "production" ? mt(12) : `The slice reducer for key "${t}" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`);
    if (typeof r(void 0, {
      type: Bn.PROBE_UNKNOWN_ACTION()
    }) > "u")
      throw new Error(process.env.NODE_ENV === "production" ? mt(13) : `The slice reducer for key "${t}" returned undefined when probed with a random type. Don't try to handle '${Bn.INIT}' or other actions in "redux/*" namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined, but can be null.`);
  });
}
function Cg(e) {
  const t = Object.keys(e), r = {};
  for (let o = 0; o < t.length; o++) {
    const s = t[o];
    process.env.NODE_ENV !== "production" && typeof e[s] > "u" && _h(`No reducer provided for key "${s}"`), typeof e[s] == "function" && (r[s] = e[s]);
  }
  const n = Object.keys(r);
  let i;
  process.env.NODE_ENV !== "production" && (i = {});
  let a;
  try {
    lI(r);
  } catch (o) {
    a = o;
  }
  return function(s = {}, l) {
    if (a)
      throw a;
    if (process.env.NODE_ENV !== "production") {
      const d = sI(s, r, l, i);
      d && _h(d);
    }
    let u = !1;
    const c = {};
    for (let d = 0; d < n.length; d++) {
      const f = n[d], h = r[f], p = s[f], v = h(p, l);
      if (typeof v > "u") {
        const m = l && l.type;
        throw new Error(process.env.NODE_ENV === "production" ? mt(14) : `When called with an action of type ${m ? `"${String(m)}"` : "(unknown type)"}, the slice reducer for key "${f}" returned undefined. To ignore an action, you must explicitly return the previous state. If you want this reducer to hold no value, you can return null instead of undefined.`);
      }
      c[f] = v, u = u || v !== p;
    }
    return u = u || n.length !== Object.keys(s).length, u ? c : s;
  };
}
function So(...e) {
  return e.length === 0 ? (t) => t : e.length === 1 ? e[0] : e.reduce((t, r) => (...n) => t(r(...n)));
}
function uI(...e) {
  return (t) => (r, n) => {
    const i = t(r, n);
    let a = () => {
      throw new Error(process.env.NODE_ENV === "production" ? mt(15) : "Dispatching while constructing your middleware is not allowed. Other middleware would not be applied to this dispatch.");
    };
    const o = {
      getState: i.getState,
      dispatch: (l, ...u) => a(l, ...u)
    }, s = e.map((l) => l(o));
    return a = So(...s)(i.dispatch), {
      ...i,
      dispatch: a
    };
  };
}
function Kc(e) {
  return ba(e) && "type" in e && typeof e.type == "string";
}
var Dg = Symbol.for("immer-nothing"), bh = Symbol.for("immer-draftable"), kt = Symbol.for("immer-state"), cI = process.env.NODE_ENV !== "production" ? [
  // All error codes, starting by 0:
  function(e) {
    return `The plugin for '${e}' has not been loaded into Immer. To enable the plugin, import and call \`enable${e}()\` when initializing your application.`;
  },
  function(e) {
    return `produce can only be called on things that are draftable: plain objects, arrays, Map, Set or classes that are marked with '[immerable]: true'. Got '${e}'`;
  },
  "This object has been frozen and should not be mutated",
  function(e) {
    return "Cannot use a proxy that has been revoked. Did you pass an object from inside an immer function to an async process? " + e;
  },
  "An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.",
  "Immer forbids circular references",
  "The first or second argument to `produce` must be a function",
  "The third argument to `produce` must be a function or undefined",
  "First argument to `createDraft` must be a plain object, an array, or an immerable object",
  "First argument to `finishDraft` must be a draft returned by `createDraft`",
  function(e) {
    return `'current' expects a draft, got: ${e}`;
  },
  "Object.defineProperty() cannot be used on an Immer draft",
  "Object.setPrototypeOf() cannot be used on an Immer draft",
  "Immer only supports deleting array indices",
  "Immer only supports setting array indices and the 'length' property",
  function(e) {
    return `'original' expects a draft, got: ${e}`;
  }
  // Note: if more errors are added, the errorOffset in Patches.ts should be increased
  // See Patches.ts for additional errors
] : [];
function Bt(e, ...t) {
  if (process.env.NODE_ENV !== "production") {
    const r = cI[e], n = Mn(r) ? r.apply(null, t) : r;
    throw new Error(`[Immer] ${n}`);
  }
  throw new Error(
    `[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`
  );
}
var Ft = Object, vi = Ft.getPrototypeOf, jo = "constructor", js = "prototype", xu = "configurable", ko = "enumerable", ho = "writable", ra = "value", Kr = (e) => !!e && !!e[kt];
function lr(e) {
  var t;
  return e ? Ig(e) || Ts(e) || !!e[bh] || !!((t = e[jo]) != null && t[bh]) || Cs(e) || Ds(e) : !1;
}
var dI = Ft[js][jo].toString(), wh = /* @__PURE__ */ new WeakMap();
function Ig(e) {
  if (!e || !Vc(e))
    return !1;
  const t = vi(e);
  if (t === null || t === Ft[js])
    return !0;
  const r = Ft.hasOwnProperty.call(t, jo) && t[jo];
  if (r === Object)
    return !0;
  if (!Mn(r))
    return !1;
  let n = wh.get(r);
  return n === void 0 && (n = Function.toString.call(r), wh.set(r, n)), n === dI;
}
function ks(e, t, r = !0) {
  wa(e) === 0 ? (r ? Reflect.ownKeys(e) : Ft.keys(e)).forEach((i) => {
    t(i, e[i], e);
  }) : e.forEach((n, i) => t(i, n, e));
}
function wa(e) {
  const t = e[kt];
  return t ? t.type_ : Ts(e) ? 1 : Cs(e) ? 2 : Ds(e) ? 3 : 0;
}
var xh = (e, t, r = wa(e)) => r === 2 ? e.has(t) : Ft[js].hasOwnProperty.call(e, t), Ou = (e, t, r = wa(e)) => (
  // @ts-ignore
  r === 2 ? e.get(t) : e[t]
), To = (e, t, r, n = wa(e)) => {
  n === 2 ? e.set(t, r) : n === 3 ? e.add(r) : e[t] = r;
};
function fI(e, t) {
  return e === t ? e !== 0 || 1 / e === 1 / t : e !== e && t !== t;
}
var Ts = Array.isArray, Cs = (e) => e instanceof Map, Ds = (e) => e instanceof Set, Vc = (e) => typeof e == "object", Mn = (e) => typeof e == "function", zl = (e) => typeof e == "boolean";
function hI(e) {
  const t = +e;
  return Number.isInteger(t) && String(t) === e;
}
var Nr = (e) => e.copy_ || e.base_, Gc = (e) => e.modified_ ? e.copy_ : e.base_;
function Pu(e, t) {
  if (Cs(e))
    return new Map(e);
  if (Ds(e))
    return new Set(e);
  if (Ts(e))
    return Array[js].slice.call(e);
  const r = Ig(e);
  if (t === !0 || t === "class_only" && !r) {
    const n = Ft.getOwnPropertyDescriptors(e);
    delete n[kt];
    let i = Reflect.ownKeys(n);
    for (let a = 0; a < i.length; a++) {
      const o = i[a], s = n[o];
      s[ho] === !1 && (s[ho] = !0, s[xu] = !0), (s.get || s.set) && (n[o] = {
        [xu]: !0,
        [ho]: !0,
        // could live with !!desc.set as well here...
        [ko]: s[ko],
        [ra]: e[o]
      });
    }
    return Ft.create(vi(e), n);
  } else {
    const n = vi(e);
    if (n !== null && r)
      return { ...e };
    const i = Ft.create(n);
    return Ft.assign(i, e);
  }
}
function Hc(e, t = !1) {
  return Is(e) || Kr(e) || !lr(e) || (wa(e) > 1 && Ft.defineProperties(e, {
    set: Xa,
    add: Xa,
    clear: Xa,
    delete: Xa
  }), Ft.freeze(e), t && ks(
    e,
    (r, n) => {
      Hc(n, !0);
    },
    !1
  )), e;
}
function pI() {
  Bt(2);
}
var Xa = {
  [ra]: pI
};
function Is(e) {
  return e === null || !Vc(e) ? !0 : Ft.isFrozen(e);
}
var Co = "MapSet", Eu = "Patches", Oh = "ArrayMethods", Mg = {};
function Un(e) {
  const t = Mg[e];
  return t || Bt(0, e), t;
}
var Ph = (e) => !!Mg[e], na, Ng = () => na, mI = (e, t) => ({
  drafts_: [],
  parent_: e,
  immer_: t,
  // Whenever the modified draft contains a draft from another scope, we
  // need to prevent auto-freezing so the unowned draft can be finalized.
  canAutoFreeze_: !0,
  unfinalizedDrafts_: 0,
  handledSet_: /* @__PURE__ */ new Set(),
  processedForPatches_: /* @__PURE__ */ new Set(),
  mapSetPlugin_: Ph(Co) ? Un(Co) : void 0,
  arrayMethodsPlugin_: Ph(Oh) ? Un(Oh) : void 0
});
function Eh(e, t) {
  t && (e.patchPlugin_ = Un(Eu), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
}
function Au(e) {
  Su(e), e.drafts_.forEach(vI), e.drafts_ = null;
}
function Su(e) {
  e === na && (na = e.parent_);
}
var Ah = (e) => na = mI(na, e);
function vI(e) {
  const t = e[kt];
  t.type_ === 0 || t.type_ === 1 ? t.revoke_() : t.revoked_ = !0;
}
function Sh(e, t) {
  t.unfinalizedDrafts_ = t.drafts_.length;
  const r = t.drafts_[0];
  if (e !== void 0 && e !== r) {
    r[kt].modified_ && (Au(t), Bt(4)), lr(e) && (e = jh(t, e));
    const { patchPlugin_: i } = t;
    i && i.generateReplacementPatches_(
      r[kt].base_,
      e,
      t
    );
  } else
    e = jh(t, r);
  return yI(t, e, !0), Au(t), t.patches_ && t.patchListener_(t.patches_, t.inversePatches_), e !== Dg ? e : void 0;
}
function jh(e, t) {
  if (Is(t))
    return t;
  const r = t[kt];
  if (!r)
    return Do(t, e.handledSet_, e);
  if (!Ms(r, e))
    return t;
  if (!r.modified_)
    return r.base_;
  if (!r.finalized_) {
    const { callbacks_: n } = r;
    if (n)
      for (; n.length > 0; )
        n.pop()(e);
    Rg(r, e);
  }
  return r.copy_;
}
function yI(e, t, r = !1) {
  !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && Hc(t, r);
}
function $g(e) {
  e.finalized_ = !0, e.scope_.unfinalizedDrafts_--;
}
var Ms = (e, t) => e.scope_ === t, gI = [];
function Lg(e, t, r, n) {
  const i = Nr(e), a = e.type_;
  if (n !== void 0 && Ou(i, n, a) === t) {
    To(i, n, r, a);
    return;
  }
  if (!e.draftLocations_) {
    const s = e.draftLocations_ = /* @__PURE__ */ new Map();
    ks(i, (l, u) => {
      if (Kr(u)) {
        const c = s.get(u) || [];
        c.push(l), s.set(u, c);
      }
    });
  }
  const o = e.draftLocations_.get(t) ?? gI;
  for (const s of o)
    To(i, s, r, a);
}
function _I(e, t, r) {
  e.callbacks_.push(function(i) {
    var s;
    const a = t;
    if (!a || !Ms(a, i))
      return;
    (s = i.mapSetPlugin_) == null || s.fixSetContents(a);
    const o = Gc(a);
    Lg(e, a.draft_ ?? a, o, r), Rg(a, i);
  });
}
function Rg(e, t) {
  var n;
  if (e.modified_ && !e.finalized_ && (e.type_ === 3 || e.type_ === 1 && e.allIndicesReassigned_ || (((n = e.assigned_) == null ? void 0 : n.size) ?? 0) > 0)) {
    const { patchPlugin_: i } = t;
    if (i) {
      const a = i.getPath(e);
      a && i.generatePatches_(e, a, t);
    }
    $g(e);
  }
}
function bI(e, t, r) {
  const { scope_: n } = e;
  if (Kr(r)) {
    const i = r[kt];
    Ms(i, n) && i.callbacks_.push(function() {
      po(e);
      const o = Gc(i);
      Lg(e, r, o, t);
    });
  } else lr(r) && e.callbacks_.push(function() {
    const a = Nr(e);
    e.type_ === 3 ? a.has(r) && Do(r, n.handledSet_, n) : Ou(a, t, e.type_) === r && n.drafts_.length > 1 && (e.assigned_.get(t) ?? !1) === !0 && e.copy_ && Do(
      Ou(e.copy_, t, e.type_),
      n.handledSet_,
      n
    );
  });
}
function Do(e, t, r) {
  return !r.immer_.autoFreeze_ && r.unfinalizedDrafts_ < 1 || Kr(e) || t.has(e) || !lr(e) || Is(e) || (t.add(e), ks(e, (n, i) => {
    if (Kr(i)) {
      const a = i[kt];
      if (Ms(a, r)) {
        const o = Gc(a);
        To(e, n, o, e.type_), $g(a);
      }
    } else lr(i) && Do(i, t, r);
  })), e;
}
function wI(e, t) {
  const r = Ts(e), n = {
    type_: r ? 1 : 0,
    // Track which produce call this is associated with.
    scope_: t ? t.scope_ : Ng(),
    // True for both shallow and deep changes.
    modified_: !1,
    // Used during finalization.
    finalized_: !1,
    // Track which properties have been assigned (true) or deleted (false).
    // actually instantiated in `prepareCopy()`
    assigned_: void 0,
    // The parent draft state.
    parent_: t,
    // The base state.
    base_: e,
    // The base proxy.
    draft_: null,
    // set below
    // The base copy with any updated values.
    copy_: null,
    // Called by the `produce` function.
    revoke_: null,
    isManual_: !1,
    // `callbacks` actually gets assigned in `createProxy`
    callbacks_: void 0
  };
  let i = n, a = Io;
  r && (i = [n], a = ia);
  const { revoke: o, proxy: s } = Proxy.revocable(i, a);
  return n.draft_ = s, n.revoke_ = o, [s, n];
}
var Io = {
  get(e, t) {
    if (t === kt)
      return e;
    let r = e.scope_.arrayMethodsPlugin_;
    const n = e.type_ === 1 && typeof t == "string";
    if (n && r != null && r.isArrayOperationMethod(t))
      return r.createMethodInterceptor(e, t);
    const i = Nr(e);
    if (!xh(i, t, e.type_))
      return xI(e, i, t);
    const a = i[t];
    if (e.finalized_ || !lr(a) || n && e.operationMethod && (r != null && r.isMutatingArrayMethod(
      e.operationMethod
    )) && hI(t))
      return a;
    if (a === Fl(e.base_, t)) {
      po(e);
      const o = e.type_ === 1 ? +t : t, s = ku(e.scope_, a, e, o);
      return e.copy_[o] = s;
    }
    return a;
  },
  has(e, t) {
    return t in Nr(e);
  },
  ownKeys(e) {
    return Reflect.ownKeys(Nr(e));
  },
  set(e, t, r) {
    const n = Bg(Nr(e), t);
    if (n != null && n.set)
      return n.set.call(e.draft_, r), !0;
    if (!e.modified_) {
      const i = Fl(Nr(e), t), a = i == null ? void 0 : i[kt];
      if (a && a.base_ === r)
        return e.copy_[t] = r, e.assigned_.set(t, !1), !0;
      if (fI(r, i) && (r !== void 0 || xh(e.base_, t, e.type_)))
        return !0;
      po(e), ju(e);
    }
    return e.copy_[t] === r && // special case: handle new props with value 'undefined'
    (r !== void 0 || t in e.copy_) || // special case: NaN
    Number.isNaN(r) && Number.isNaN(e.copy_[t]) || (e.copy_[t] = r, e.assigned_.set(t, !0), bI(e, t, r)), !0;
  },
  deleteProperty(e, t) {
    return po(e), Fl(e.base_, t) !== void 0 || t in e.base_ ? (e.assigned_.set(t, !1), ju(e)) : e.assigned_.delete(t), e.copy_ && delete e.copy_[t], !0;
  },
  // Note: We never coerce `desc.value` into an Immer draft, because we can't make
  // the same guarantee in ES5 mode.
  getOwnPropertyDescriptor(e, t) {
    const r = Nr(e), n = Reflect.getOwnPropertyDescriptor(r, t);
    return n && {
      [ho]: !0,
      [xu]: e.type_ !== 1 || t !== "length",
      [ko]: n[ko],
      [ra]: r[t]
    };
  },
  defineProperty() {
    Bt(11);
  },
  getPrototypeOf(e) {
    return vi(e.base_);
  },
  setPrototypeOf() {
    Bt(12);
  }
}, ia = {};
for (let e in Io) {
  let t = Io[e];
  ia[e] = function() {
    const r = arguments;
    return r[0] = r[0][0], t.apply(this, r);
  };
}
ia.deleteProperty = function(e, t) {
  return process.env.NODE_ENV !== "production" && isNaN(parseInt(t)) && Bt(13), ia.set.call(this, e, t, void 0);
};
ia.set = function(e, t, r) {
  return process.env.NODE_ENV !== "production" && t !== "length" && isNaN(parseInt(t)) && Bt(14), Io.set.call(this, e[0], t, r, e[0]);
};
function Fl(e, t) {
  const r = e[kt];
  return (r ? Nr(r) : e)[t];
}
function xI(e, t, r) {
  var i;
  const n = Bg(t, r);
  return n ? ra in n ? n[ra] : (
    // This is a very special case, if the prop is a getter defined by the
    // prototype, we should invoke it with the draft as context!
    (i = n.get) == null ? void 0 : i.call(e.draft_)
  ) : void 0;
}
function Bg(e, t) {
  if (!(t in e))
    return;
  let r = vi(e);
  for (; r; ) {
    const n = Object.getOwnPropertyDescriptor(r, t);
    if (n)
      return n;
    r = vi(r);
  }
}
function ju(e) {
  e.modified_ || (e.modified_ = !0, e.parent_ && ju(e.parent_));
}
function po(e) {
  e.copy_ || (e.assigned_ = /* @__PURE__ */ new Map(), e.copy_ = Pu(
    e.base_,
    e.scope_.immer_.useStrictShallowCopy_
  ));
}
var OI = class {
  constructor(t) {
    this.autoFreeze_ = !0, this.useStrictShallowCopy_ = !1, this.useStrictIteration_ = !1, this.produce = (r, n, i) => {
      if (Mn(r) && !Mn(n)) {
        const o = n;
        n = r;
        const s = this;
        return function(u = o, ...c) {
          return s.produce(u, (d) => n.call(this, d, ...c));
        };
      }
      Mn(n) || Bt(6), i !== void 0 && !Mn(i) && Bt(7);
      let a;
      if (lr(r)) {
        const o = Ah(this), s = ku(o, r, void 0);
        let l = !0;
        try {
          a = n(s), l = !1;
        } finally {
          l ? Au(o) : Su(o);
        }
        return Eh(o, i), Sh(a, o);
      } else if (!r || !Vc(r)) {
        if (a = n(r), a === void 0 && (a = r), a === Dg && (a = void 0), this.autoFreeze_ && Hc(a, !0), i) {
          const o = [], s = [];
          Un(Eu).generateReplacementPatches_(r, a, {
            patches_: o,
            inversePatches_: s
          }), i(o, s);
        }
        return a;
      } else
        Bt(1, r);
    }, this.produceWithPatches = (r, n) => {
      if (Mn(r))
        return (s, ...l) => this.produceWithPatches(s, (u) => r(u, ...l));
      let i, a;
      return [this.produce(r, n, (s, l) => {
        i = s, a = l;
      }), i, a];
    }, zl(t == null ? void 0 : t.autoFreeze) && this.setAutoFreeze(t.autoFreeze), zl(t == null ? void 0 : t.useStrictShallowCopy) && this.setUseStrictShallowCopy(t.useStrictShallowCopy), zl(t == null ? void 0 : t.useStrictIteration) && this.setUseStrictIteration(t.useStrictIteration);
  }
  createDraft(t) {
    lr(t) || Bt(8), Kr(t) && (t = or(t));
    const r = Ah(this), n = ku(r, t, void 0);
    return n[kt].isManual_ = !0, Su(r), n;
  }
  finishDraft(t, r) {
    const n = t && t[kt];
    (!n || !n.isManual_) && Bt(9);
    const { scope_: i } = n;
    return Eh(i, r), Sh(void 0, i);
  }
  /**
   * Pass true to automatically freeze all copies created by Immer.
   *
   * By default, auto-freezing is enabled.
   */
  setAutoFreeze(t) {
    this.autoFreeze_ = t;
  }
  /**
   * Pass true to enable strict shallow copy.
   *
   * By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
   */
  setUseStrictShallowCopy(t) {
    this.useStrictShallowCopy_ = t;
  }
  /**
   * Pass false to use faster iteration that skips non-enumerable properties
   * but still handles symbols for compatibility.
   *
   * By default, strict iteration is enabled (includes all own properties).
   */
  setUseStrictIteration(t) {
    this.useStrictIteration_ = t;
  }
  shouldUseStrictIteration() {
    return this.useStrictIteration_;
  }
  applyPatches(t, r) {
    let n;
    for (n = r.length - 1; n >= 0; n--) {
      const a = r[n];
      if (a.path.length === 0 && a.op === "replace") {
        t = a.value;
        break;
      }
    }
    n > -1 && (r = r.slice(n + 1));
    const i = Un(Eu).applyPatches_;
    return Kr(t) ? i(t, r) : this.produce(
      t,
      (a) => i(a, r)
    );
  }
};
function ku(e, t, r, n) {
  const [i, a] = Cs(t) ? Un(Co).proxyMap_(t, r) : Ds(t) ? Un(Co).proxySet_(t, r) : wI(t, r);
  return ((r == null ? void 0 : r.scope_) ?? Ng()).drafts_.push(i), a.callbacks_ = (r == null ? void 0 : r.callbacks_) ?? [], a.key_ = n, r && n !== void 0 ? _I(r, a, n) : a.callbacks_.push(function(l) {
    var c;
    (c = l.mapSetPlugin_) == null || c.fixSetContents(a);
    const { patchPlugin_: u } = l;
    a.modified_ && u && u.generatePatches_(a, [], l);
  }), i;
}
function or(e) {
  return Kr(e) || Bt(10, e), zg(e);
}
function zg(e) {
  if (!lr(e) || Is(e))
    return e;
  const t = e[kt];
  let r, n = !0;
  if (t) {
    if (!t.modified_)
      return t.base_;
    t.finalized_ = !0, r = Pu(e, t.scope_.immer_.useStrictShallowCopy_), n = t.scope_.immer_.shouldUseStrictIteration();
  } else
    r = Pu(e, !0);
  return ks(
    r,
    (i, a) => {
      To(r, i, zg(a));
    },
    n
  ), t && (t.finalized_ = !1), r;
}
var PI = new OI(), Fg = PI.produce;
function Wg(e) {
  return ({ dispatch: r, getState: n }) => (i) => (a) => typeof a == "function" ? a(r, n, e) : i(a);
}
var EI = Wg(), AI = Wg, SI = typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function() {
  if (arguments.length !== 0)
    return typeof arguments[0] == "object" ? So : So.apply(null, arguments);
}, jI = (e) => e && typeof e.match == "function";
function Jt(e, t) {
  function r(...n) {
    if (t) {
      let i = t(...n);
      if (!i)
        throw new Error(process.env.NODE_ENV === "production" ? he(0) : "prepareAction did not return an object");
      return {
        type: e,
        payload: i.payload,
        ..."meta" in i && {
          meta: i.meta
        },
        ..."error" in i && {
          error: i.error
        }
      };
    }
    return {
      type: e,
      payload: n[0]
    };
  }
  return r.toString = () => `${e}`, r.type = e, r.match = (n) => Kc(n) && n.type === e, r;
}
function kI(e) {
  return typeof e == "function" && "type" in e && // hasMatchFunction only wants Matchers but I don't see the point in rewriting it
  jI(e);
}
function TI(e) {
  const t = e ? `${e}`.split("/") : [], r = t[t.length - 1] || "actionCreator";
  return `Detected an action creator with type "${e || "unknown"}" being dispatched. 
Make sure you're calling the action creator before dispatching, i.e. \`dispatch(${r}())\` instead of \`dispatch(${r})\`. This is necessary even if the action has no payload.`;
}
function CI(e = {}) {
  if (process.env.NODE_ENV === "production")
    return () => (r) => (n) => r(n);
  const {
    isActionCreator: t = kI
  } = e;
  return () => (r) => (n) => (t(n) && console.warn(TI(n.type)), r(n));
}
function Kg(e, t) {
  let r = 0;
  return {
    measureTime(n) {
      const i = Date.now();
      try {
        return n();
      } finally {
        const a = Date.now();
        r += a - i;
      }
    },
    warnIfExceeded() {
      r > e && console.warn(`${t} took ${r}ms, which is more than the warning threshold of ${e}ms. 
If your state or actions are very large, you may want to disable the middleware as it might cause too much of a slowdown in development mode. See https://redux-toolkit.js.org/api/getDefaultMiddleware for instructions.
It is disabled in production builds, so you don't need to worry about that.`);
    }
  };
}
var Vg = class Zi extends Array {
  constructor(...t) {
    super(...t), Object.setPrototypeOf(this, Zi.prototype);
  }
  static get [Symbol.species]() {
    return Zi;
  }
  concat(...t) {
    return super.concat.apply(this, t);
  }
  prepend(...t) {
    return t.length === 1 && Array.isArray(t[0]) ? new Zi(...t[0].concat(this)) : new Zi(...t.concat(this));
  }
};
function kh(e) {
  return lr(e) ? Fg(e, () => {
  }) : e;
}
function Za(e, t, r) {
  return e.has(t) ? e.get(t) : e.set(t, r(t)).get(t);
}
function DI(e) {
  return typeof e != "object" || e == null || Object.isFrozen(e);
}
function II(e, t, r) {
  const n = Gg(e, t, r);
  return {
    detectMutations() {
      return Hg(e, t, n, r);
    }
  };
}
function Gg(e, t = [], r, n = "", i = /* @__PURE__ */ new Set()) {
  const a = {
    value: r
  };
  if (!e(r) && !i.has(r)) {
    i.add(r), a.children = {};
    const o = t.length > 0;
    for (const s in r) {
      const l = n ? n + "." + s : s;
      o && t.some((c) => c instanceof RegExp ? c.test(l) : l === c) || (a.children[s] = Gg(e, t, r[s], l));
    }
  }
  return a;
}
function Hg(e, t = [], r, n, i = !1, a = "") {
  const o = r ? r.value : void 0, s = o === n;
  if (i && !s && !Number.isNaN(n))
    return {
      wasMutated: !0,
      path: a
    };
  if (e(o) || e(n))
    return {
      wasMutated: !1
    };
  const l = {};
  for (let c in r.children)
    l[c] = !0;
  for (let c in n)
    l[c] = !0;
  const u = t.length > 0;
  for (let c in l) {
    const d = a ? a + "." + c : c;
    if (u && t.some((p) => p instanceof RegExp ? p.test(d) : d === p))
      continue;
    const f = Hg(e, t, r.children[c], n[c], s, d);
    if (f.wasMutated)
      return f;
  }
  return {
    wasMutated: !1
  };
}
function MI(e = {}) {
  if (process.env.NODE_ENV === "production")
    return () => (t) => (r) => t(r);
  {
    let t = function(s, l, u, c) {
      return JSON.stringify(s, r(l, c), u);
    }, r = function(s, l) {
      let u = [], c = [];
      return l || (l = function(d, f) {
        return u[0] === f ? "[Circular ~]" : "[Circular ~." + c.slice(0, u.indexOf(f)).join(".") + "]";
      }), function(d, f) {
        if (u.length > 0) {
          var h = u.indexOf(this);
          ~h ? u.splice(h + 1) : u.push(this), ~h ? c.splice(h, 1 / 0, d) : c.push(d), ~u.indexOf(f) && (f = l.call(this, d, f));
        } else u.push(f);
        return s == null ? f : s.call(this, d, f);
      };
    }, {
      isImmutable: n = DI,
      ignoredPaths: i,
      warnAfter: a = 32
    } = e;
    const o = II.bind(null, n, i);
    return ({
      getState: s
    }) => {
      let l = s(), u = o(l), c;
      return (d) => (f) => {
        const h = Kg(a, "ImmutableStateInvariantMiddleware");
        h.measureTime(() => {
          if (l = s(), c = u.detectMutations(), u = o(l), c.wasMutated)
            throw new Error(process.env.NODE_ENV === "production" ? he(19) : `A state mutation was detected between dispatches, in the path '${c.path || ""}'.  This may cause incorrect behavior. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`);
        });
        const p = d(f);
        return h.measureTime(() => {
          if (l = s(), c = u.detectMutations(), u = o(l), c.wasMutated)
            throw new Error(process.env.NODE_ENV === "production" ? he(20) : `A state mutation was detected inside a dispatch, in the path: ${c.path || ""}. Take a look at the reducer(s) handling the action ${t(f)}. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`);
        }), h.warnIfExceeded(), p;
      };
    };
  }
}
function Yg(e) {
  const t = typeof e;
  return e == null || t === "string" || t === "boolean" || t === "number" || Array.isArray(e) || ba(e);
}
function Tu(e, t = "", r = Yg, n, i = [], a) {
  let o;
  if (!r(e))
    return {
      keyPath: t || "<root>",
      value: e
    };
  if (typeof e != "object" || e === null || a != null && a.has(e)) return !1;
  const s = n != null ? n(e) : Object.entries(e), l = i.length > 0;
  for (const [u, c] of s) {
    const d = t ? t + "." + u : u;
    if (!(l && i.some((h) => h instanceof RegExp ? h.test(d) : d === h))) {
      if (!r(c))
        return {
          keyPath: d,
          value: c
        };
      if (typeof c == "object" && (o = Tu(c, d, r, n, i, a), o))
        return o;
    }
  }
  return a && Ug(e) && a.add(e), !1;
}
function Ug(e) {
  if (!Object.isFrozen(e)) return !1;
  for (const t of Object.values(e))
    if (!(typeof t != "object" || t === null) && !Ug(t))
      return !1;
  return !0;
}
function NI(e = {}) {
  if (process.env.NODE_ENV === "production")
    return () => (t) => (r) => t(r);
  {
    const {
      isSerializable: t = Yg,
      getEntries: r,
      ignoredActions: n = [],
      ignoredActionPaths: i = ["meta.arg", "meta.baseQueryMeta"],
      ignoredPaths: a = [],
      warnAfter: o = 32,
      ignoreState: s = !1,
      ignoreActions: l = !1,
      disableCache: u = !1
    } = e, c = !u && WeakSet ? /* @__PURE__ */ new WeakSet() : void 0;
    return (d) => (f) => (h) => {
      if (!Kc(h))
        return f(h);
      const p = f(h), v = Kg(o, "SerializableStateInvariantMiddleware");
      return !l && !(n.length && n.indexOf(h.type) !== -1) && v.measureTime(() => {
        const m = Tu(h, "", t, r, i, c);
        if (m) {
          const {
            keyPath: y,
            value: _
          } = m;
          console.error(`A non-serializable value was detected in an action, in the path: \`${y}\`. Value:`, _, `
Take a look at the logic that dispatched this action: `, h, `
(See https://redux.js.org/faq/actions#why-should-type-be-a-string-or-at-least-serializable-why-should-my-action-types-be-constants)`, `
(To allow non-serializable values see: https://redux-toolkit.js.org/usage/usage-guide#working-with-non-serializable-data)`);
        }
      }), s || (v.measureTime(() => {
        const m = d.getState(), y = Tu(m, "", t, r, a, c);
        if (y) {
          const {
            keyPath: _,
            value: O
          } = y;
          console.error(`A non-serializable value was detected in the state, in the path: \`${_}\`. Value:`, O, `
Take a look at the reducer(s) handling this action type: ${h.type}.
(See https://redux.js.org/faq/organizing-state#can-i-put-functions-promises-or-other-non-serializable-items-in-my-store-state)`);
        }
      }), v.warnIfExceeded()), p;
    };
  }
}
function Qa(e) {
  return typeof e == "boolean";
}
var $I = () => function(t) {
  const {
    thunk: r = !0,
    immutableCheck: n = !0,
    serializableCheck: i = !0,
    actionCreatorCheck: a = !0
  } = t ?? {};
  let o = new Vg();
  if (r && (Qa(r) ? o.push(EI) : o.push(AI(r.extraArgument))), process.env.NODE_ENV !== "production") {
    if (n) {
      let s = {};
      Qa(n) || (s = n), o.unshift(MI(s));
    }
    if (i) {
      let s = {};
      Qa(i) || (s = i), o.push(NI(s));
    }
    if (a) {
      let s = {};
      Qa(a) || (s = a), o.unshift(CI(s));
    }
  }
  return o;
}, qg = "RTK_autoBatch", De = () => (e) => ({
  payload: e,
  meta: {
    [qg]: !0
  }
}), Th = (e) => (t) => {
  setTimeout(t, e);
}, Xg = (e = {
  type: "raf"
}) => (t) => (...r) => {
  const n = t(...r);
  let i = !0, a = !1, o = !1;
  const s = /* @__PURE__ */ new Set(), l = e.type === "tick" ? queueMicrotask : e.type === "raf" ? (
    // requestAnimationFrame won't exist in SSR environments. Fall back to a vague approximation just to keep from erroring.
    typeof window < "u" && window.requestAnimationFrame ? window.requestAnimationFrame : Th(10)
  ) : e.type === "callback" ? e.queueNotification : Th(e.timeout), u = () => {
    o = !1, a && (a = !1, s.forEach((c) => c()));
  };
  return Object.assign({}, n, {
    // Override the base `store.subscribe` method to keep original listeners
    // from running if we're delaying notifications
    subscribe(c) {
      const d = () => i && c(), f = n.subscribe(d);
      return s.add(c), () => {
        f(), s.delete(c);
      };
    },
    // Override the base `store.dispatch` method so that we can check actions
    // for the `shouldAutoBatch` flag and determine if batching is active
    dispatch(c) {
      var d;
      try {
        return i = !((d = c == null ? void 0 : c.meta) != null && d[qg]), a = !i, a && (o || (o = !0, l(u))), n.dispatch(c);
      } finally {
        i = !0;
      }
    }
  });
}, LI = (e) => function(r) {
  const {
    autoBatch: n = !0
  } = r ?? {};
  let i = new Vg(e);
  return n && i.push(Xg(typeof n == "object" ? n : void 0)), i;
};
function RI(e) {
  const t = $I(), {
    reducer: r = void 0,
    middleware: n,
    devTools: i = !0,
    duplicateMiddlewareCheck: a = !0,
    preloadedState: o = void 0,
    enhancers: s = void 0
  } = e || {};
  let l;
  if (typeof r == "function")
    l = r;
  else if (ba(r))
    l = Cg(r);
  else
    throw new Error(process.env.NODE_ENV === "production" ? he(1) : "`reducer` is a required argument, and must be a function or an object of functions that can be passed to combineReducers");
  if (process.env.NODE_ENV !== "production" && n && typeof n != "function")
    throw new Error(process.env.NODE_ENV === "production" ? he(2) : "`middleware` field must be a callback");
  let u;
  if (typeof n == "function") {
    if (u = n(t), process.env.NODE_ENV !== "production" && !Array.isArray(u))
      throw new Error(process.env.NODE_ENV === "production" ? he(3) : "when using a middleware builder function, an array of middleware must be returned");
  } else
    u = t();
  if (process.env.NODE_ENV !== "production" && u.some((v) => typeof v != "function"))
    throw new Error(process.env.NODE_ENV === "production" ? he(4) : "each middleware provided to configureStore must be a function");
  if (process.env.NODE_ENV !== "production" && a) {
    let v = /* @__PURE__ */ new Set();
    u.forEach((m) => {
      if (v.has(m))
        throw new Error(process.env.NODE_ENV === "production" ? he(42) : "Duplicate middleware references found when creating the store. Ensure that each middleware is only included once.");
      v.add(m);
    });
  }
  let c = So;
  i && (c = SI({
    // Enable capture of stack traces for dispatched Redux actions
    trace: process.env.NODE_ENV !== "production",
    ...typeof i == "object" && i
  }));
  const d = uI(...u), f = LI(d);
  if (process.env.NODE_ENV !== "production" && s && typeof s != "function")
    throw new Error(process.env.NODE_ENV === "production" ? he(5) : "`enhancers` field must be a callback");
  let h = typeof s == "function" ? s(f) : f();
  if (process.env.NODE_ENV !== "production" && !Array.isArray(h))
    throw new Error(process.env.NODE_ENV === "production" ? he(6) : "`enhancers` callback must return an array");
  if (process.env.NODE_ENV !== "production" && h.some((v) => typeof v != "function"))
    throw new Error(process.env.NODE_ENV === "production" ? he(7) : "each enhancer provided to configureStore must be a function");
  process.env.NODE_ENV !== "production" && u.length && !h.includes(d) && console.error("middlewares were provided, but middleware enhancer was not included in final enhancers - make sure to call `getDefaultEnhancers`");
  const p = c(...h);
  return Tg(l, o, p);
}
function Zg(e) {
  const t = {}, r = [];
  let n;
  const i = {
    addCase(a, o) {
      if (process.env.NODE_ENV !== "production") {
        if (r.length > 0)
          throw new Error(process.env.NODE_ENV === "production" ? he(26) : "`builder.addCase` should only be called before calling `builder.addMatcher`");
        if (n)
          throw new Error(process.env.NODE_ENV === "production" ? he(27) : "`builder.addCase` should only be called before calling `builder.addDefaultCase`");
      }
      const s = typeof a == "string" ? a : a.type;
      if (!s)
        throw new Error(process.env.NODE_ENV === "production" ? he(28) : "`builder.addCase` cannot be called with an empty action type");
      if (s in t)
        throw new Error(process.env.NODE_ENV === "production" ? he(29) : `\`builder.addCase\` cannot be called with two reducers for the same action type '${s}'`);
      return t[s] = o, i;
    },
    addAsyncThunk(a, o) {
      if (process.env.NODE_ENV !== "production" && n)
        throw new Error(process.env.NODE_ENV === "production" ? he(43) : "`builder.addAsyncThunk` should only be called before calling `builder.addDefaultCase`");
      return o.pending && (t[a.pending.type] = o.pending), o.rejected && (t[a.rejected.type] = o.rejected), o.fulfilled && (t[a.fulfilled.type] = o.fulfilled), o.settled && r.push({
        matcher: a.settled,
        reducer: o.settled
      }), i;
    },
    addMatcher(a, o) {
      if (process.env.NODE_ENV !== "production" && n)
        throw new Error(process.env.NODE_ENV === "production" ? he(30) : "`builder.addMatcher` should only be called before calling `builder.addDefaultCase`");
      return r.push({
        matcher: a,
        reducer: o
      }), i;
    },
    addDefaultCase(a) {
      if (process.env.NODE_ENV !== "production" && n)
        throw new Error(process.env.NODE_ENV === "production" ? he(31) : "`builder.addDefaultCase` can only be called once");
      return n = a, i;
    }
  };
  return e(i), [t, r, n];
}
function BI(e) {
  return typeof e == "function";
}
function zI(e, t) {
  if (process.env.NODE_ENV !== "production" && typeof t == "object")
    throw new Error(process.env.NODE_ENV === "production" ? he(8) : "The object notation for `createReducer` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createReducer");
  let [r, n, i] = Zg(t), a;
  if (BI(e))
    a = () => kh(e());
  else {
    const s = kh(e);
    a = () => s;
  }
  function o(s = a(), l) {
    let u = [r[l.type], ...n.filter(({
      matcher: c
    }) => c(l)).map(({
      reducer: c
    }) => c)];
    return u.filter((c) => !!c).length === 0 && (u = [i]), u.reduce((c, d) => {
      if (d)
        if (Kr(c)) {
          const h = d(c, l);
          return h === void 0 ? c : h;
        } else {
          if (lr(c))
            return Fg(c, (f) => d(f, l));
          {
            const f = d(c, l);
            if (f === void 0) {
              if (c === null)
                return c;
              throw Error("A case reducer on a non-draftable value must not return undefined");
            }
            return f;
          }
        }
      return c;
    }, s);
  }
  return o.getInitialState = a, o;
}
var FI = "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW", WI = (e = 21) => {
  let t = "", r = e;
  for (; r--; )
    t += FI[Math.random() * 64 | 0];
  return t;
}, KI = /* @__PURE__ */ Symbol.for("rtk-slice-createasyncthunk");
function VI(e, t) {
  return `${e}/${t}`;
}
function GI({
  creators: e
} = {}) {
  var r;
  const t = (r = e == null ? void 0 : e.asyncThunk) == null ? void 0 : r[KI];
  return function(i) {
    const {
      name: a,
      reducerPath: o = a
    } = i;
    if (!a)
      throw new Error(process.env.NODE_ENV === "production" ? he(11) : "`name` is a required option for createSlice");
    typeof process < "u" && process.env.NODE_ENV === "development" && i.initialState === void 0 && console.error("You must provide an `initialState` value that is not `undefined`. You may have misspelled `initialState`");
    const s = (typeof i.reducers == "function" ? i.reducers(YI()) : i.reducers) || {}, l = Object.keys(s), u = {
      sliceCaseReducersByName: {},
      sliceCaseReducersByType: {},
      actionCreators: {},
      sliceMatchers: []
    }, c = {
      addCase(b, x) {
        const w = typeof b == "string" ? b : b.type;
        if (!w)
          throw new Error(process.env.NODE_ENV === "production" ? he(12) : "`context.addCase` cannot be called with an empty action type");
        if (w in u.sliceCaseReducersByType)
          throw new Error(process.env.NODE_ENV === "production" ? he(13) : "`context.addCase` cannot be called with two reducers for the same action type: " + w);
        return u.sliceCaseReducersByType[w] = x, c;
      },
      addMatcher(b, x) {
        return u.sliceMatchers.push({
          matcher: b,
          reducer: x
        }), c;
      },
      exposeAction(b, x) {
        return u.actionCreators[b] = x, c;
      },
      exposeCaseReducer(b, x) {
        return u.sliceCaseReducersByName[b] = x, c;
      }
    };
    l.forEach((b) => {
      const x = s[b], w = {
        reducerName: b,
        type: VI(a, b),
        createNotation: typeof i.reducers == "function"
      };
      qI(x) ? ZI(w, x, c, t) : UI(w, x, c);
    });
    function d() {
      if (process.env.NODE_ENV !== "production" && typeof i.extraReducers == "object")
        throw new Error(process.env.NODE_ENV === "production" ? he(14) : "The object notation for `createSlice.extraReducers` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createSlice");
      const [b = {}, x = [], w = void 0] = typeof i.extraReducers == "function" ? Zg(i.extraReducers) : [i.extraReducers], E = {
        ...b,
        ...u.sliceCaseReducersByType
      };
      return zI(i.initialState, (S) => {
        for (let k in E)
          S.addCase(k, E[k]);
        for (let k of u.sliceMatchers)
          S.addMatcher(k.matcher, k.reducer);
        for (let k of x)
          S.addMatcher(k.matcher, k.reducer);
        w && S.addDefaultCase(w);
      });
    }
    const f = (b) => b, h = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new WeakMap();
    let v;
    function m(b, x) {
      return v || (v = d()), v(b, x);
    }
    function y() {
      return v || (v = d()), v.getInitialState();
    }
    function _(b, x = !1) {
      function w(S) {
        let k = S[b];
        if (typeof k > "u") {
          if (x)
            k = Za(p, w, y);
          else if (process.env.NODE_ENV !== "production")
            throw new Error(process.env.NODE_ENV === "production" ? he(15) : "selectSlice returned undefined for an uninjected slice reducer");
        }
        return k;
      }
      function E(S = f) {
        const k = Za(h, x, () => /* @__PURE__ */ new WeakMap());
        return Za(k, S, () => {
          const C = {};
          for (const [I, j] of Object.entries(i.selectors ?? {}))
            C[I] = HI(j, S, () => Za(p, S, y), x);
          return C;
        });
      }
      return {
        reducerPath: b,
        getSelectors: E,
        get selectors() {
          return E(w);
        },
        selectSlice: w
      };
    }
    const O = {
      name: a,
      reducer: m,
      actions: u.actionCreators,
      caseReducers: u.sliceCaseReducersByName,
      getInitialState: y,
      ..._(o),
      injectInto(b, {
        reducerPath: x,
        ...w
      } = {}) {
        const E = x ?? o;
        return b.inject({
          reducerPath: E,
          reducer: m
        }, w), {
          ...O,
          ..._(E, !0)
        };
      }
    };
    return O;
  };
}
function HI(e, t, r, n) {
  function i(a, ...o) {
    let s = t(a);
    if (typeof s > "u") {
      if (n)
        s = r();
      else if (process.env.NODE_ENV !== "production")
        throw new Error(process.env.NODE_ENV === "production" ? he(16) : "selectState returned undefined for an uninjected slice reducer");
    }
    return e(s, ...o);
  }
  return i.unwrapped = e, i;
}
var Nt = /* @__PURE__ */ GI();
function YI() {
  function e(t, r) {
    return {
      _reducerDefinitionType: "asyncThunk",
      payloadCreator: t,
      ...r
    };
  }
  return e.withTypes = () => e, {
    reducer(t) {
      return Object.assign({
        // hack so the wrapping function has the same name as the original
        // we need to create a wrapper so the `reducerDefinitionType` is not assigned to the original
        [t.name](...r) {
          return t(...r);
        }
      }[t.name], {
        _reducerDefinitionType: "reducer"
        /* reducer */
      });
    },
    preparedReducer(t, r) {
      return {
        _reducerDefinitionType: "reducerWithPrepare",
        prepare: t,
        reducer: r
      };
    },
    asyncThunk: e
  };
}
function UI({
  type: e,
  reducerName: t,
  createNotation: r
}, n, i) {
  let a, o;
  if ("reducer" in n) {
    if (r && !XI(n))
      throw new Error(process.env.NODE_ENV === "production" ? he(17) : "Please use the `create.preparedReducer` notation for prepared action creators with the `create` notation.");
    a = n.reducer, o = n.prepare;
  } else
    a = n;
  i.addCase(e, a).exposeCaseReducer(t, a).exposeAction(t, o ? Jt(e, o) : Jt(e));
}
function qI(e) {
  return e._reducerDefinitionType === "asyncThunk";
}
function XI(e) {
  return e._reducerDefinitionType === "reducerWithPrepare";
}
function ZI({
  type: e,
  reducerName: t
}, r, n, i) {
  if (!i)
    throw new Error(process.env.NODE_ENV === "production" ? he(18) : "Cannot use `create.asyncThunk` in the built-in `createSlice`. Use `buildCreateSlice({ creators: { asyncThunk: asyncThunkCreator } })` to create a customised version of `createSlice`.");
  const {
    payloadCreator: a,
    fulfilled: o,
    pending: s,
    rejected: l,
    settled: u,
    options: c
  } = r, d = i(e, a, c);
  n.exposeAction(t, d), o && n.addCase(d.fulfilled, o), s && n.addCase(d.pending, s), l && n.addCase(d.rejected, l), u && n.addMatcher(d.settled, u), n.exposeCaseReducer(t, {
    fulfilled: o || Ja,
    pending: s || Ja,
    rejected: l || Ja,
    settled: u || Ja
  });
}
function Ja() {
}
var QI = "task", Qg = "listener", Jg = "completed", Yc = "cancelled", JI = `task-${Yc}`, eM = `task-${Jg}`, Cu = `${Qg}-${Yc}`, tM = `${Qg}-${Jg}`, Ns = class {
  constructor(e) {
    W(this, "name", "TaskAbortError");
    W(this, "message");
    this.code = e, this.message = `${QI} ${Yc} (reason: ${e})`;
  }
}, Uc = (e, t) => {
  if (typeof e != "function")
    throw new TypeError(process.env.NODE_ENV === "production" ? he(32) : `${t} is not a function`);
}, Mo = () => {
}, e_ = (e, t = Mo) => (e.catch(t), e), t_ = (e, t) => (e.addEventListener("abort", t, {
  once: !0
}), () => e.removeEventListener("abort", t)), zn = (e) => {
  if (e.aborted)
    throw new Ns(e.reason);
};
function r_(e, t) {
  let r = Mo;
  return new Promise((n, i) => {
    const a = () => i(new Ns(e.reason));
    if (e.aborted) {
      a();
      return;
    }
    r = t_(e, a), t.finally(() => r()).then(n, i);
  }).finally(() => {
    r = Mo;
  });
}
var rM = async (e, t) => {
  try {
    return await Promise.resolve(), {
      status: "ok",
      value: await e()
    };
  } catch (r) {
    return {
      status: r instanceof Ns ? "cancelled" : "rejected",
      error: r
    };
  } finally {
    t == null || t();
  }
}, No = (e) => (t) => e_(r_(e, t).then((r) => (zn(e), r))), n_ = (e) => {
  const t = No(e);
  return (r) => t(new Promise((n) => setTimeout(n, r)));
}, {
  assign: fi
} = Object, Ch = {}, xa = "listenerMiddleware", nM = (e, t) => {
  const r = (n) => t_(e, () => n.abort(e.reason));
  return (n, i) => {
    Uc(n, "taskExecutor");
    const a = new AbortController();
    r(a);
    const o = rM(async () => {
      zn(e), zn(a.signal);
      const s = await n({
        pause: No(a.signal),
        delay: n_(a.signal),
        signal: a.signal
      });
      return zn(a.signal), s;
    }, () => a.abort(eM));
    return i != null && i.autoJoin && t.push(o.catch(Mo)), {
      result: No(e)(o),
      cancel() {
        a.abort(JI);
      }
    };
  };
}, iM = (e, t) => {
  const r = async (n, i) => {
    zn(t);
    let a = () => {
    };
    const s = [new Promise((l, u) => {
      let c = e({
        predicate: n,
        effect: (d, f) => {
          f.unsubscribe(), l([d, f.getState(), f.getOriginalState()]);
        }
      });
      a = () => {
        c(), u();
      };
    })];
    i != null && s.push(new Promise((l) => setTimeout(l, i, null)));
    try {
      const l = await r_(t, Promise.race(s));
      return zn(t), l;
    } finally {
      a();
    }
  };
  return (n, i) => e_(r(n, i));
}, i_ = (e) => {
  let {
    type: t,
    actionCreator: r,
    matcher: n,
    predicate: i,
    effect: a
  } = e;
  if (t)
    i = Jt(t).match;
  else if (r)
    t = r.type, i = r.match;
  else if (n)
    i = n;
  else if (!i) throw new Error(process.env.NODE_ENV === "production" ? he(21) : "Creating or removing a listener requires one of the known fields for matching an action");
  return Uc(a, "options.listener"), {
    predicate: i,
    type: t,
    effect: a
  };
}, a_ = /* @__PURE__ */ fi((e) => {
  const {
    type: t,
    predicate: r,
    effect: n
  } = i_(e);
  return {
    id: WI(),
    effect: n,
    type: t,
    predicate: r,
    pending: /* @__PURE__ */ new Set(),
    unsubscribe: () => {
      throw new Error(process.env.NODE_ENV === "production" ? he(22) : "Unsubscribe not initialized");
    }
  };
}, {
  withTypes: () => a_
}), Dh = (e, t) => {
  const {
    type: r,
    effect: n,
    predicate: i
  } = i_(t);
  return Array.from(e.values()).find((a) => (typeof r == "string" ? a.type === r : a.predicate === i) && a.effect === n);
}, Du = (e) => {
  e.pending.forEach((t) => {
    t.abort(Cu);
  });
}, aM = (e, t) => () => {
  for (const r of t.keys())
    Du(r);
  e.clear();
}, Ih = (e, t, r) => {
  try {
    e(t, r);
  } catch (n) {
    setTimeout(() => {
      throw n;
    }, 0);
  }
}, o_ = /* @__PURE__ */ fi(/* @__PURE__ */ Jt(`${xa}/add`), {
  withTypes: () => o_
}), oM = /* @__PURE__ */ Jt(`${xa}/removeAll`), s_ = /* @__PURE__ */ fi(/* @__PURE__ */ Jt(`${xa}/remove`), {
  withTypes: () => s_
}), sM = (...e) => {
  console.error(`${xa}/error`, ...e);
}, Oa = (e = {}) => {
  const t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), n = (h) => {
    const p = r.get(h) ?? 0;
    r.set(h, p + 1);
  }, i = (h) => {
    const p = r.get(h) ?? 1;
    p === 1 ? r.delete(h) : r.set(h, p - 1);
  }, {
    extra: a,
    onError: o = sM
  } = e;
  Uc(o, "onError");
  const s = (h) => (h.unsubscribe = () => t.delete(h.id), t.set(h.id, h), (p) => {
    h.unsubscribe(), p != null && p.cancelActive && Du(h);
  }), l = (h) => {
    const p = Dh(t, h) ?? a_(h);
    return s(p);
  };
  fi(l, {
    withTypes: () => l
  });
  const u = (h) => {
    const p = Dh(t, h);
    return p && (p.unsubscribe(), h.cancelActive && Du(p)), !!p;
  };
  fi(u, {
    withTypes: () => u
  });
  const c = async (h, p, v, m) => {
    const y = new AbortController(), _ = iM(l, y.signal), O = [];
    try {
      h.pending.add(y), n(h), await Promise.resolve(h.effect(
        p,
        // Use assign() rather than ... to avoid extra helper functions added to bundle
        fi({}, v, {
          getOriginalState: m,
          condition: (b, x) => _(b, x).then(Boolean),
          take: _,
          delay: n_(y.signal),
          pause: No(y.signal),
          extra: a,
          signal: y.signal,
          fork: nM(y.signal, O),
          unsubscribe: h.unsubscribe,
          subscribe: () => {
            t.set(h.id, h);
          },
          cancelActiveListeners: () => {
            h.pending.forEach((b, x, w) => {
              b !== y && (b.abort(Cu), w.delete(b));
            });
          },
          cancel: () => {
            y.abort(Cu), h.pending.delete(y);
          },
          throwIfCancelled: () => {
            zn(y.signal);
          }
        })
      ));
    } catch (b) {
      b instanceof Ns || Ih(o, b, {
        raisedBy: "effect"
      });
    } finally {
      await Promise.all(O), y.abort(tM), i(h), h.pending.delete(y);
    }
  }, d = aM(t, r);
  return {
    middleware: (h) => (p) => (v) => {
      if (!Kc(v))
        return p(v);
      if (o_.match(v))
        return l(v.payload);
      if (oM.match(v)) {
        d();
        return;
      }
      if (s_.match(v))
        return u(v.payload);
      let m = h.getState();
      const y = () => {
        if (m === Ch)
          throw new Error(process.env.NODE_ENV === "production" ? he(23) : `${xa}: getOriginalState can only be called synchronously`);
        return m;
      };
      let _;
      try {
        if (_ = p(v), t.size > 0) {
          const O = h.getState(), b = Array.from(t.values());
          for (const x of b) {
            let w = !1;
            try {
              w = x.predicate(v, O, m);
            } catch (E) {
              w = !1, Ih(o, E, {
                raisedBy: "predicate"
              });
            }
            w && c(x, v, h, y);
          }
        }
      } finally {
        m = Ch;
      }
      return _;
    },
    startListening: l,
    stopListening: u,
    clearListeners: d
  };
};
function he(e) {
  return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var lM = {
  layoutType: "horizontal",
  width: 0,
  height: 0,
  margin: {
    top: 5,
    right: 5,
    bottom: 5,
    left: 5
  },
  scale: 1
}, l_ = Nt({
  name: "chartLayout",
  initialState: lM,
  reducers: {
    setLayout(e, t) {
      e.layoutType = t.payload;
    },
    setChartSize(e, t) {
      e.width = t.payload.width, e.height = t.payload.height;
    },
    setMargin(e, t) {
      var r, n, i, a;
      e.margin.top = (r = t.payload.top) !== null && r !== void 0 ? r : 0, e.margin.right = (n = t.payload.right) !== null && n !== void 0 ? n : 0, e.margin.bottom = (i = t.payload.bottom) !== null && i !== void 0 ? i : 0, e.margin.left = (a = t.payload.left) !== null && a !== void 0 ? a : 0;
    },
    setScale(e, t) {
      e.scale = t.payload;
    }
  }
}), {
  setMargin: uM,
  setLayout: cM,
  setChartSize: dM,
  setScale: fM
} = l_.actions, hM = l_.reducer;
function u_(e, t, r) {
  return Array.isArray(e) && e && t + r !== 0 ? e.slice(t, r + 1) : e;
}
function oe(e) {
  return Number.isFinite(e);
}
function Sr(e) {
  return typeof e == "number" && e > 0 && Number.isFinite(e);
}
function Mh(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ui(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Mh(Object(r), !0).forEach(function(n) {
      pM(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Mh(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function pM(e, t, r) {
  return (t = mM(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function mM(e) {
  var t = vM(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function vM(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function _e(e, t, r) {
  return Me(e) || Me(t) ? r : Ar(t) ? Hn(e, t, r) : typeof t == "function" ? t(e) : r;
}
var yM = (e, t, r) => {
  if (t && r) {
    var {
      width: n,
      height: i
    } = r, {
      align: a,
      verticalAlign: o,
      layout: s
    } = t;
    if ((s === "vertical" || s === "horizontal" && o === "middle") && a !== "center" && F(e[a]))
      return ui(ui({}, e), {}, {
        [a]: e[a] + (n || 0)
      });
    if ((s === "horizontal" || s === "vertical" && a === "center") && o !== "middle" && F(e[o]))
      return ui(ui({}, e), {}, {
        [o]: e[o] + (i || 0)
      });
  }
  return e;
}, dr = (e, t) => e === "horizontal" && t === "xAxis" || e === "vertical" && t === "yAxis" || e === "centric" && t === "angleAxis" || e === "radial" && t === "radiusAxis", c_ = (e, t, r, n) => {
  if (n)
    return e.map((s) => s.coordinate);
  var i, a, o = e.map((s) => (s.coordinate === t && (i = !0), s.coordinate === r && (a = !0), s.coordinate));
  return i || o.push(t), a || o.push(r), o;
}, d_ = (e, t, r) => {
  if (!e)
    return null;
  var {
    duplicateDomain: n,
    type: i,
    range: a,
    scale: o,
    realScaleType: s,
    isCategorical: l,
    categoricalDomain: u,
    tickCount: c,
    ticks: d,
    niceTicks: f,
    axisType: h
  } = e;
  if (!o)
    return null;
  var p = s === "scaleBand" && o.bandwidth ? o.bandwidth() / 2 : 2, v = i === "category" && o.bandwidth ? o.bandwidth() / p : 0;
  if (v = h === "angleAxis" && a && a.length >= 2 ? dt(a[0] - a[1]) * 2 * v : v, d || f) {
    var m = (d || f || []).map((y, _) => {
      var O = n ? n.indexOf(y) : y, b = o.map(O);
      return oe(b) ? {
        // If the scaleContent is not a number, the coordinate will be NaN.
        // That could be the case for example with a PointScale and a string as domain.
        coordinate: b + v,
        value: y,
        offset: v,
        index: _
      } : null;
    }).filter(It);
    return m;
  }
  return l && u ? u.map((y, _) => {
    var O = o.map(y);
    return oe(O) ? {
      coordinate: O + v,
      value: y,
      index: _,
      offset: v
    } : null;
  }).filter(It) : o.ticks && c != null ? o.ticks(c).map((y, _) => {
    var O = o.map(y);
    return oe(O) ? {
      coordinate: O + v,
      value: y,
      index: _,
      offset: v
    } : null;
  }).filter(It) : o.domain().map((y, _) => {
    var O = o.map(y);
    return oe(O) ? {
      coordinate: O + v,
      // @ts-expect-error can't use Date as an index
      value: n ? n[y] : y,
      index: _,
      offset: v
    } : null;
  }).filter(It);
}, gM = (e, t) => {
  if (!t || t.length !== 2 || !F(t[0]) || !F(t[1]))
    return e;
  var r = Math.min(t[0], t[1]), n = Math.max(t[0], t[1]), i = [e[0], e[1]];
  return (!F(e[0]) || e[0] < r) && (i[0] = r), (!F(e[1]) || e[1] > n) && (i[1] = n), i[0] > n && (i[0] = n), i[1] < r && (i[1] = r), i;
}, _M = (e) => {
  var t, r = e.length;
  if (!(r <= 0)) {
    var n = (t = e[0]) === null || t === void 0 ? void 0 : t.length;
    if (!(n == null || n <= 0))
      for (var i = 0; i < n; ++i)
        for (var a = 0, o = 0, s = 0; s < r; ++s) {
          var l = e[s], u = l == null ? void 0 : l[i];
          if (u != null) {
            var c = u[1], d = u[0], f = sr(c) ? d : c;
            f >= 0 ? (u[0] = a, a += f, u[1] = a) : (u[0] = o, o += f, u[1] = o);
          }
        }
  }
}, bM = (e) => {
  var t, r = e.length;
  if (!(r <= 0)) {
    var n = (t = e[0]) === null || t === void 0 ? void 0 : t.length;
    if (!(n == null || n <= 0))
      for (var i = 0; i < n; ++i)
        for (var a = 0, o = 0; o < r; ++o) {
          var s = e[o], l = s == null ? void 0 : s[i];
          if (l != null) {
            var u = sr(l[1]) ? l[0] : l[1];
            u >= 0 ? (l[0] = a, a += u, l[1] = a) : (l[0] = 0, l[1] = 0);
          }
        }
  }
}, wM = {
  sign: _M,
  // @ts-expect-error definitelytyped types are incorrect
  expand: JC,
  // @ts-expect-error definitelytyped types are incorrect
  none: Gn,
  // @ts-expect-error definitelytyped types are incorrect
  silhouette: eD,
  // @ts-expect-error definitelytyped types are incorrect
  wiggle: tD,
  positive: bM
}, xM = (e, t, r) => {
  var n, i = (n = wM[r]) !== null && n !== void 0 ? n : Gn, a = QC().keys(t).value((s, l) => Number(_e(s, l, 0))).order(_u).offset(i), o = a(e);
  return o.forEach((s, l) => {
    s.forEach((u, c) => {
      var d = _e(e[c], t[l], 0);
      Array.isArray(d) && d.length === 2 && F(d[0]) && F(d[1]) && (u[0] = d[0], u[1] = d[1]);
    });
  }), o;
};
function f_(e) {
  return e == null ? void 0 : String(e);
}
function $o(e) {
  var {
    axis: t,
    ticks: r,
    bandSize: n,
    entry: i,
    index: a,
    dataKey: o
  } = e;
  if (t.type === "category") {
    if (!t.allowDuplicatedCategory && t.dataKey && !Me(i[t.dataKey])) {
      var s = Jy(r, "value", i[t.dataKey]);
      if (s)
        return s.coordinate + n / 2;
    }
    return r != null && r[a] ? r[a].coordinate + n / 2 : null;
  }
  var l = _e(i, Me(o) ? t.dataKey : o), u = t.scale.map(l);
  return F(u) ? u : null;
}
var Nh = (e) => {
  var {
    axis: t,
    ticks: r,
    offset: n,
    bandSize: i,
    entry: a,
    index: o
  } = e;
  if (t.type === "category")
    return r[o] ? r[o].coordinate + n : null;
  var s = _e(a, t.dataKey, t.scale.domain()[o]);
  if (Me(s))
    return null;
  var l = t.scale.map(s);
  return F(l) ? l - i / 2 + n : null;
}, OM = (e) => {
  var {
    numericAxis: t
  } = e, r = t.scale.domain();
  if (t.type === "number") {
    var n = Math.min(r[0], r[1]), i = Math.max(r[0], r[1]);
    return n <= 0 && i >= 0 ? 0 : i < 0 ? i : n;
  }
  return r[0];
}, PM = (e) => {
  var t = e.flat(2).filter(F);
  return [Math.min(...t), Math.max(...t)];
}, EM = (e) => [e[0] === 1 / 0 ? 0 : e[0], e[1] === -1 / 0 ? 0 : e[1]], AM = (e, t, r) => {
  if (e != null)
    return EM(Object.keys(e).reduce((n, i) => {
      var a = e[i];
      if (!a)
        return n;
      var {
        stackedData: o
      } = a, s = o.reduce((l, u) => {
        var c = u_(u, t, r), d = PM(c);
        return !oe(d[0]) || !oe(d[1]) ? l : [Math.min(l[0], d[0]), Math.max(l[1], d[1])];
      }, [1 / 0, -1 / 0]);
      return [Math.min(s[0], n[0]), Math.max(s[1], n[1])];
    }, [1 / 0, -1 / 0]));
}, $h = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, Lh = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, vn = (e, t, r) => {
  if (e && e.scale && e.scale.bandwidth) {
    var n = e.scale.bandwidth();
    if (!r || n > 0)
      return n;
  }
  if (e && t && t.length >= 2) {
    for (var i = Ss(t, (c) => c.coordinate), a = 1 / 0, o = 1, s = i.length; o < s; o++) {
      var l = i[o], u = i[o - 1];
      a = Math.min(((l == null ? void 0 : l.coordinate) || 0) - ((u == null ? void 0 : u.coordinate) || 0), a);
    }
    return a === 1 / 0 ? 0 : a;
  }
  return r ? void 0 : 0;
};
function Rh(e) {
  var {
    tooltipEntrySettings: t,
    dataKey: r,
    payload: n,
    value: i,
    name: a
  } = e;
  return ui(ui({}, t), {}, {
    dataKey: r,
    payload: n,
    value: i,
    name: a
  });
}
function xn(e, t) {
  if (e)
    return String(e);
  if (typeof t == "string")
    return t;
}
var SM = (e, t) => {
  if (t === "horizontal")
    return e.chartX;
  if (t === "vertical")
    return e.chartY;
}, jM = (e, t) => t === "centric" ? e.angle : e.radius, Xr = (e) => e.layout.width, Zr = (e) => e.layout.height, kM = (e) => e.layout.scale, h_ = (e) => e.layout.margin, $s = T((e) => e.cartesianAxis.xAxis, (e) => Object.values(e)), Ls = T((e) => e.cartesianAxis.yAxis, (e) => Object.values(e)), p_ = "data-recharts-item-index", m_ = "data-recharts-item-id", Pa = 60;
function Bh(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function eo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Bh(Object(r), !0).forEach(function(n) {
      TM(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Bh(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function TM(e, t, r) {
  return (t = CM(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function CM(e) {
  var t = DM(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function DM(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var IM = (e) => e.brush.height;
function MM(e) {
  var t = Ls(e);
  return t.reduce((r, n) => {
    if (n.orientation === "left" && !n.mirror && !n.hide) {
      var i = typeof n.width == "number" ? n.width : Pa;
      return r + i;
    }
    return r;
  }, 0);
}
function NM(e) {
  var t = Ls(e);
  return t.reduce((r, n) => {
    if (n.orientation === "right" && !n.mirror && !n.hide) {
      var i = typeof n.width == "number" ? n.width : Pa;
      return r + i;
    }
    return r;
  }, 0);
}
function $M(e) {
  var t = $s(e);
  return t.reduce((r, n) => n.orientation === "top" && !n.mirror && !n.hide ? r + n.height : r, 0);
}
function LM(e) {
  var t = $s(e);
  return t.reduce((r, n) => n.orientation === "bottom" && !n.mirror && !n.hide ? r + n.height : r, 0);
}
var at = T([Xr, Zr, h_, IM, MM, NM, $M, LM, jg, ZD], (e, t, r, n, i, a, o, s, l, u) => {
  var c = {
    left: (r.left || 0) + i,
    right: (r.right || 0) + a
  }, d = {
    top: (r.top || 0) + o,
    bottom: (r.bottom || 0) + s
  }, f = eo(eo({}, d), c), h = f.bottom;
  f.bottom += n, f = yM(f, l, u);
  var p = e - f.left - f.right, v = t - f.top - f.bottom;
  return eo(eo({
    brushBottom: h
  }, f), {}, {
    // never return negative values for height and width
    width: Math.max(p, 0),
    height: Math.max(v, 0)
  });
}), RM = T(at, (e) => ({
  x: e.left,
  y: e.top,
  width: e.width,
  height: e.height
})), qc = T(Xr, Zr, (e, t) => ({
  x: 0,
  y: 0,
  width: e,
  height: t
})), BM = /* @__PURE__ */ Ne(null), ft = () => He(BM) != null, Rs = (e) => e.brush, Bs = T([Rs, at, h_], (e, t, r) => ({
  height: e.height,
  x: F(e.x) ? e.x : t.left,
  y: F(e.y) ? e.y : t.top + t.height + t.brushBottom - ((r == null ? void 0 : r.bottom) || 0),
  width: F(e.width) ? e.width : t.width
})), v_ = {}, y_ = {}, g_ = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r, n, { signal: i, edges: a } = {}) {
    let o, s = null;
    const l = a != null && a.includes("leading"), u = a == null || a.includes("trailing"), c = () => {
      s !== null && (r.apply(o, s), o = void 0, s = null);
    }, d = () => {
      u && c(), v();
    };
    let f = null;
    const h = () => {
      f != null && clearTimeout(f), f = setTimeout(() => {
        f = null, d();
      }, n);
    }, p = () => {
      f !== null && (clearTimeout(f), f = null);
    }, v = () => {
      p(), o = void 0, s = null;
    }, m = () => {
      c();
    }, y = function(..._) {
      if (i != null && i.aborted)
        return;
      o = this, s = _;
      const O = f == null;
      h(), l && O && c();
    };
    return y.schedule = h, y.cancel = v, y.flush = m, i == null || i.addEventListener("abort", v, { once: !0 }), y;
  }
  e.debounce = t;
})(g_);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = g_;
  function r(n, i = 0, a = {}) {
    typeof a != "object" && (a = {});
    const { leading: o = !1, trailing: s = !0, maxWait: l } = a, u = Array(2);
    o && (u[0] = "leading"), s && (u[1] = "trailing");
    let c, d = null;
    const f = t.debounce(function(...v) {
      c = n.apply(this, v), d = null;
    }, i, { edges: u }), h = function(...v) {
      return l != null && (d === null && (d = Date.now()), Date.now() - d >= l) ? (c = n.apply(this, v), d = Date.now(), f.cancel(), f.schedule(), c) : (f.apply(this, v), c);
    }, p = () => (f.flush(), c);
    return h.cancel = f.cancel, h.flush = p, h;
  }
  e.debounce = r;
})(y_);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = y_;
  function r(n, i = 0, a = {}) {
    const { leading: o = !0, trailing: s = !0 } = a;
    return t.debounce(n, i, {
      leading: o,
      maxWait: i,
      trailing: s
    });
  }
  e.throttle = r;
})(v_);
var zM = v_.throttle;
const FM = /* @__PURE__ */ bn(zM);
var Lo = function(t, r) {
  for (var n = arguments.length, i = new Array(n > 2 ? n - 2 : 0), a = 2; a < n; a++)
    i[a - 2] = arguments[a];
  if (typeof console < "u" && console.warn && (r === void 0 && console.warn("LogUtils requires an error message argument"), !t))
    if (r === void 0)
      console.warn("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
    else {
      var o = 0;
      console.warn(r.replace(/%s/g, () => i[o++]));
    }
}, Or = {
  width: "100%",
  height: "100%",
  debounce: 0,
  minWidth: 0,
  initialDimension: {
    width: -1,
    height: -1
  }
}, __ = (e, t, r) => {
  var {
    width: n = Or.width,
    height: i = Or.height,
    aspect: a,
    maxHeight: o
  } = r, s = Yn(n) ? e : Number(n), l = Yn(i) ? t : Number(i);
  return a && a > 0 && (s ? l = s / a : l && (s = l * a), o && l != null && l > o && (l = o)), {
    calculatedWidth: s,
    calculatedHeight: l
  };
}, WM = {
  width: 0,
  height: 0,
  overflow: "visible"
}, KM = {
  width: 0,
  overflowX: "visible"
}, VM = {
  height: 0,
  overflowY: "visible"
}, GM = {}, HM = (e) => {
  var {
    width: t,
    height: r
  } = e, n = Yn(t), i = Yn(r);
  return n && i ? WM : n ? KM : i ? VM : GM;
};
function YM(e) {
  var {
    width: t,
    height: r,
    aspect: n
  } = e, i = t, a = r;
  return i === void 0 && a === void 0 ? (i = Or.width, a = Or.height) : i === void 0 ? i = n && n > 0 ? void 0 : Or.width : a === void 0 && (a = n && n > 0 ? void 0 : Or.height), {
    width: i,
    height: a
  };
}
function Iu() {
  return Iu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Iu.apply(null, arguments);
}
function zh(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Fh(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? zh(Object(r), !0).forEach(function(n) {
      UM(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : zh(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function UM(e, t, r) {
  return (t = qM(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function qM(e) {
  var t = XM(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function XM(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var b_ = /* @__PURE__ */ Ne(Or.initialDimension);
function ZM(e) {
  return Sr(e.width) && Sr(e.height);
}
function w_(e) {
  var {
    children: t,
    width: r,
    height: n
  } = e, i = bt(() => ({
    width: r,
    height: n
  }), [r, n]);
  return ZM(i) ? /* @__PURE__ */ g.createElement(b_.Provider, {
    value: i
  }, t) : null;
}
var Xc = () => He(b_), QM = /* @__PURE__ */ re((e, t) => {
  var {
    aspect: r,
    initialDimension: n = Or.initialDimension,
    width: i,
    height: a,
    /*
     * default min-width to 0 if not specified - 'auto' causes issues with flexbox
     * https://github.com/recharts/recharts/issues/172
     */
    minWidth: o = Or.minWidth,
    minHeight: s,
    maxHeight: l,
    children: u,
    debounce: c = Or.debounce,
    id: d,
    className: f,
    onResize: h,
    style: p = {}
  } = e, v = Z(null), m = Z();
  m.current = h, ya(t, () => v.current);
  var [y, _] = ee({
    containerWidth: n.width,
    containerHeight: n.height
  }), O = Q((S, k) => {
    _((C) => {
      var I = Math.round(S), j = Math.round(k);
      return C.containerWidth === I && C.containerHeight === j ? C : {
        containerWidth: I,
        containerHeight: j
      };
    });
  }, []);
  se(() => {
    if (v.current == null || typeof ResizeObserver > "u")
      return wn;
    var S = (j) => {
      var M, $ = j[0];
      if ($ != null) {
        var {
          width: z,
          height: Y
        } = $.contentRect;
        O(z, Y), (M = m.current) === null || M === void 0 || M.call(m, z, Y);
      }
    };
    c > 0 && (S = FM(S, c, {
      trailing: !0,
      leading: !1
    }));
    var k = new ResizeObserver(S), {
      width: C,
      height: I
    } = v.current.getBoundingClientRect();
    return O(C, I), k.observe(v.current), () => {
      k.disconnect();
    };
  }, [O, c]);
  var {
    containerWidth: b,
    containerHeight: x
  } = y;
  Lo(!r || r > 0, "The aspect(%s) must be greater than zero.", r);
  var {
    calculatedWidth: w,
    calculatedHeight: E
  } = __(b, x, {
    width: i,
    height: a,
    aspect: r,
    maxHeight: l
  });
  return Lo(w != null && w > 0 || E != null && E > 0, `The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`, w, E, i, a, o, s, r), /* @__PURE__ */ g.createElement("div", {
    id: d ? "".concat(d) : void 0,
    className: de("recharts-responsive-container", f),
    style: Fh(Fh({}, p), {}, {
      width: i,
      height: a,
      minWidth: o,
      minHeight: s,
      maxHeight: l
    }),
    ref: v
  }, /* @__PURE__ */ g.createElement("div", {
    style: HM({
      width: i,
      height: a
    })
  }, /* @__PURE__ */ g.createElement(w_, {
    width: w,
    height: E
  }, u)));
}), zs = /* @__PURE__ */ re((e, t) => {
  var r = Xc();
  if (Sr(r.width) && Sr(r.height))
    return e.children;
  var {
    width: n,
    height: i
  } = YM({
    width: e.width,
    height: e.height,
    aspect: e.aspect
  }), {
    calculatedWidth: a,
    calculatedHeight: o
  } = __(void 0, void 0, {
    width: n,
    height: i,
    aspect: e.aspect,
    maxHeight: e.maxHeight
  });
  return F(a) && F(o) ? /* @__PURE__ */ g.createElement(w_, {
    width: a,
    height: o
  }, e.children) : /* @__PURE__ */ g.createElement(QM, Iu({}, e, {
    width: n,
    height: i,
    ref: t
  }));
});
function Zc(e) {
  if (e)
    return {
      x: e.x,
      y: e.y,
      upperWidth: "upperWidth" in e ? e.upperWidth : e.width,
      lowerWidth: "lowerWidth" in e ? e.lowerWidth : e.width,
      width: e.width,
      height: e.height
    };
}
var Fs = () => {
  var e, t = ft(), r = H(RM), n = H(Bs), i = (e = H(Rs)) === null || e === void 0 ? void 0 : e.padding;
  return !t || !n || !i ? r : {
    width: n.width - i.left - i.right,
    height: n.height - i.top - i.bottom,
    x: i.left,
    y: i.top
  };
}, JM = {
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  width: 0,
  height: 0,
  brushBottom: 0
}, x_ = () => {
  var e;
  return (e = H(at)) !== null && e !== void 0 ? e : JM;
}, Qc = () => H(Xr), Jc = () => H(Zr), eN = () => H((e) => e.layout.margin), ue = (e) => e.layout.layoutType, On = () => H(ue), ed = () => {
  var e = On();
  if (e === "horizontal" || e === "vertical")
    return e;
}, O_ = (e) => {
  var t = e.layout.layoutType;
  if (t === "centric" || t === "radial")
    return t;
}, tN = () => {
  var e = On();
  return e !== void 0;
}, Ea = (e) => {
  var t = ke(), r = ft(), {
    width: n,
    height: i
  } = e, a = Xc(), o = n, s = i;
  return a && (o = a.width > 0 ? a.width : n, s = a.height > 0 ? a.height : i), se(() => {
    !r && Sr(o) && Sr(s) && t(dM({
      width: o,
      height: s
    }));
  }, [t, r, o, s]), null;
}, P_ = Symbol.for("immer-nothing"), Wh = Symbol.for("immer-draftable"), Kt = Symbol.for("immer-state"), rN = process.env.NODE_ENV !== "production" ? [
  // All error codes, starting by 0:
  function(e) {
    return `The plugin for '${e}' has not been loaded into Immer. To enable the plugin, import and call \`enable${e}()\` when initializing your application.`;
  },
  function(e) {
    return `produce can only be called on things that are draftable: plain objects, arrays, Map, Set or classes that are marked with '[immerable]: true'. Got '${e}'`;
  },
  "This object has been frozen and should not be mutated",
  function(e) {
    return "Cannot use a proxy that has been revoked. Did you pass an object from inside an immer function to an async process? " + e;
  },
  "An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.",
  "Immer forbids circular references",
  "The first or second argument to `produce` must be a function",
  "The third argument to `produce` must be a function or undefined",
  "First argument to `createDraft` must be a plain object, an array, or an immerable object",
  "First argument to `finishDraft` must be a draft returned by `createDraft`",
  function(e) {
    return `'current' expects a draft, got: ${e}`;
  },
  "Object.defineProperty() cannot be used on an Immer draft",
  "Object.setPrototypeOf() cannot be used on an Immer draft",
  "Immer only supports deleting array indices",
  "Immer only supports setting array indices and the 'length' property",
  function(e) {
    return `'original' expects a draft, got: ${e}`;
  }
  // Note: if more errors are added, the errorOffset in Patches.ts should be increased
  // See Patches.ts for additional errors
] : [];
function Dt(e, ...t) {
  if (process.env.NODE_ENV !== "production") {
    const r = rN[e], n = typeof r == "function" ? r.apply(null, t) : r;
    throw new Error(`[Immer] ${n}`);
  }
  throw new Error(
    `[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`
  );
}
var aa = Object.getPrototypeOf;
function yi(e) {
  return !!e && !!e[Kt];
}
function qn(e) {
  var t;
  return e ? E_(e) || Array.isArray(e) || !!e[Wh] || !!((t = e.constructor) != null && t[Wh]) || Aa(e) || Ks(e) : !1;
}
var nN = Object.prototype.constructor.toString(), Kh = /* @__PURE__ */ new WeakMap();
function E_(e) {
  if (!e || typeof e != "object")
    return !1;
  const t = Object.getPrototypeOf(e);
  if (t === null || t === Object.prototype)
    return !0;
  const r = Object.hasOwnProperty.call(t, "constructor") && t.constructor;
  if (r === Object)
    return !0;
  if (typeof r != "function")
    return !1;
  let n = Kh.get(r);
  return n === void 0 && (n = Function.toString.call(r), Kh.set(r, n)), n === nN;
}
function Ro(e, t, r = !0) {
  Ws(e) === 0 ? (r ? Reflect.ownKeys(e) : Object.keys(e)).forEach((i) => {
    t(i, e[i], e);
  }) : e.forEach((n, i) => t(i, n, e));
}
function Ws(e) {
  const t = e[Kt];
  return t ? t.type_ : Array.isArray(e) ? 1 : Aa(e) ? 2 : Ks(e) ? 3 : 0;
}
function Mu(e, t) {
  return Ws(e) === 2 ? e.has(t) : Object.prototype.hasOwnProperty.call(e, t);
}
function A_(e, t, r) {
  const n = Ws(e);
  n === 2 ? e.set(t, r) : n === 3 ? e.add(r) : e[t] = r;
}
function iN(e, t) {
  return e === t ? e !== 0 || 1 / e === 1 / t : e !== e && t !== t;
}
function Aa(e) {
  return e instanceof Map;
}
function Ks(e) {
  return e instanceof Set;
}
function Dn(e) {
  return e.copy_ || e.base_;
}
function Nu(e, t) {
  if (Aa(e))
    return new Map(e);
  if (Ks(e))
    return new Set(e);
  if (Array.isArray(e))
    return Array.prototype.slice.call(e);
  const r = E_(e);
  if (t === !0 || t === "class_only" && !r) {
    const n = Object.getOwnPropertyDescriptors(e);
    delete n[Kt];
    let i = Reflect.ownKeys(n);
    for (let a = 0; a < i.length; a++) {
      const o = i[a], s = n[o];
      s.writable === !1 && (s.writable = !0, s.configurable = !0), (s.get || s.set) && (n[o] = {
        configurable: !0,
        writable: !0,
        // could live with !!desc.set as well here...
        enumerable: s.enumerable,
        value: e[o]
      });
    }
    return Object.create(aa(e), n);
  } else {
    const n = aa(e);
    if (n !== null && r)
      return { ...e };
    const i = Object.create(n);
    return Object.assign(i, e);
  }
}
function td(e, t = !1) {
  return Vs(e) || yi(e) || !qn(e) || (Ws(e) > 1 && Object.defineProperties(e, {
    set: to,
    add: to,
    clear: to,
    delete: to
  }), Object.freeze(e), t && Object.values(e).forEach((r) => td(r, !0))), e;
}
function aN() {
  Dt(2);
}
var to = {
  value: aN
};
function Vs(e) {
  return e === null || typeof e != "object" ? !0 : Object.isFrozen(e);
}
var oN = {};
function Xn(e) {
  const t = oN[e];
  return t || Dt(0, e), t;
}
var oa;
function S_() {
  return oa;
}
function sN(e, t) {
  return {
    drafts_: [],
    parent_: e,
    immer_: t,
    // Whenever the modified draft contains a draft from another scope, we
    // need to prevent auto-freezing so the unowned draft can be finalized.
    canAutoFreeze_: !0,
    unfinalizedDrafts_: 0
  };
}
function Vh(e, t) {
  t && (Xn("Patches"), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
}
function $u(e) {
  Lu(e), e.drafts_.forEach(lN), e.drafts_ = null;
}
function Lu(e) {
  e === oa && (oa = e.parent_);
}
function Gh(e) {
  return oa = sN(oa, e);
}
function lN(e) {
  const t = e[Kt];
  t.type_ === 0 || t.type_ === 1 ? t.revoke_() : t.revoked_ = !0;
}
function Hh(e, t) {
  t.unfinalizedDrafts_ = t.drafts_.length;
  const r = t.drafts_[0];
  return e !== void 0 && e !== r ? (r[Kt].modified_ && ($u(t), Dt(4)), qn(e) && (e = Bo(t, e), t.parent_ || zo(t, e)), t.patches_ && Xn("Patches").generateReplacementPatches_(
    r[Kt].base_,
    e,
    t.patches_,
    t.inversePatches_
  )) : e = Bo(t, r, []), $u(t), t.patches_ && t.patchListener_(t.patches_, t.inversePatches_), e !== P_ ? e : void 0;
}
function Bo(e, t, r) {
  if (Vs(t))
    return t;
  const n = e.immer_.shouldUseStrictIteration(), i = t[Kt];
  if (!i)
    return Ro(
      t,
      (a, o) => Yh(e, i, t, a, o, r),
      n
    ), t;
  if (i.scope_ !== e)
    return t;
  if (!i.modified_)
    return zo(e, i.base_, !0), i.base_;
  if (!i.finalized_) {
    i.finalized_ = !0, i.scope_.unfinalizedDrafts_--;
    const a = i.copy_;
    let o = a, s = !1;
    i.type_ === 3 && (o = new Set(a), a.clear(), s = !0), Ro(
      o,
      (l, u) => Yh(
        e,
        i,
        a,
        l,
        u,
        r,
        s
      ),
      n
    ), zo(e, a, !1), r && e.patches_ && Xn("Patches").generatePatches_(
      i,
      r,
      e.patches_,
      e.inversePatches_
    );
  }
  return i.copy_;
}
function Yh(e, t, r, n, i, a, o) {
  if (i == null || typeof i != "object" && !o)
    return;
  const s = Vs(i);
  if (!(s && !o)) {
    if (process.env.NODE_ENV !== "production" && i === r && Dt(5), yi(i)) {
      const l = a && t && t.type_ !== 3 && // Set objects are atomic since they have no keys.
      !Mu(t.assigned_, n) ? a.concat(n) : void 0, u = Bo(e, i, l);
      if (A_(r, n, u), yi(u))
        e.canAutoFreeze_ = !1;
      else
        return;
    } else o && r.add(i);
    if (qn(i) && !s) {
      if (!e.immer_.autoFreeze_ && e.unfinalizedDrafts_ < 1 || t && t.base_ && t.base_[n] === i && s)
        return;
      Bo(e, i), (!t || !t.scope_.parent_) && typeof n != "symbol" && (Aa(r) ? r.has(n) : Object.prototype.propertyIsEnumerable.call(r, n)) && zo(e, i);
    }
  }
}
function zo(e, t, r = !1) {
  !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && td(t, r);
}
function uN(e, t) {
  const r = Array.isArray(e), n = {
    type_: r ? 1 : 0,
    // Track which produce call this is associated with.
    scope_: t ? t.scope_ : S_(),
    // True for both shallow and deep changes.
    modified_: !1,
    // Used during finalization.
    finalized_: !1,
    // Track which properties have been assigned (true) or deleted (false).
    assigned_: {},
    // The parent draft state.
    parent_: t,
    // The base state.
    base_: e,
    // The base proxy.
    draft_: null,
    // set below
    // The base copy with any updated values.
    copy_: null,
    // Called by the `produce` function.
    revoke_: null,
    isManual_: !1
  };
  let i = n, a = rd;
  r && (i = [n], a = sa);
  const { revoke: o, proxy: s } = Proxy.revocable(i, a);
  return n.draft_ = s, n.revoke_ = o, s;
}
var rd = {
  get(e, t) {
    if (t === Kt)
      return e;
    const r = Dn(e);
    if (!Mu(r, t))
      return cN(e, r, t);
    const n = r[t];
    return e.finalized_ || !qn(n) ? n : n === Wl(e.base_, t) ? (Kl(e), e.copy_[t] = Bu(n, e)) : n;
  },
  has(e, t) {
    return t in Dn(e);
  },
  ownKeys(e) {
    return Reflect.ownKeys(Dn(e));
  },
  set(e, t, r) {
    const n = j_(Dn(e), t);
    if (n != null && n.set)
      return n.set.call(e.draft_, r), !0;
    if (!e.modified_) {
      const i = Wl(Dn(e), t), a = i == null ? void 0 : i[Kt];
      if (a && a.base_ === r)
        return e.copy_[t] = r, e.assigned_[t] = !1, !0;
      if (iN(r, i) && (r !== void 0 || Mu(e.base_, t)))
        return !0;
      Kl(e), Ru(e);
    }
    return e.copy_[t] === r && // special case: handle new props with value 'undefined'
    (r !== void 0 || t in e.copy_) || // special case: NaN
    Number.isNaN(r) && Number.isNaN(e.copy_[t]) || (e.copy_[t] = r, e.assigned_[t] = !0), !0;
  },
  deleteProperty(e, t) {
    return Wl(e.base_, t) !== void 0 || t in e.base_ ? (e.assigned_[t] = !1, Kl(e), Ru(e)) : delete e.assigned_[t], e.copy_ && delete e.copy_[t], !0;
  },
  // Note: We never coerce `desc.value` into an Immer draft, because we can't make
  // the same guarantee in ES5 mode.
  getOwnPropertyDescriptor(e, t) {
    const r = Dn(e), n = Reflect.getOwnPropertyDescriptor(r, t);
    return n && {
      writable: !0,
      configurable: e.type_ !== 1 || t !== "length",
      enumerable: n.enumerable,
      value: r[t]
    };
  },
  defineProperty() {
    Dt(11);
  },
  getPrototypeOf(e) {
    return aa(e.base_);
  },
  setPrototypeOf() {
    Dt(12);
  }
}, sa = {};
Ro(rd, (e, t) => {
  sa[e] = function() {
    return arguments[0] = arguments[0][0], t.apply(this, arguments);
  };
});
sa.deleteProperty = function(e, t) {
  return process.env.NODE_ENV !== "production" && isNaN(parseInt(t)) && Dt(13), sa.set.call(this, e, t, void 0);
};
sa.set = function(e, t, r) {
  return process.env.NODE_ENV !== "production" && t !== "length" && isNaN(parseInt(t)) && Dt(14), rd.set.call(this, e[0], t, r, e[0]);
};
function Wl(e, t) {
  const r = e[Kt];
  return (r ? Dn(r) : e)[t];
}
function cN(e, t, r) {
  var i;
  const n = j_(t, r);
  return n ? "value" in n ? n.value : (
    // This is a very special case, if the prop is a getter defined by the
    // prototype, we should invoke it with the draft as context!
    (i = n.get) == null ? void 0 : i.call(e.draft_)
  ) : void 0;
}
function j_(e, t) {
  if (!(t in e))
    return;
  let r = aa(e);
  for (; r; ) {
    const n = Object.getOwnPropertyDescriptor(r, t);
    if (n)
      return n;
    r = aa(r);
  }
}
function Ru(e) {
  e.modified_ || (e.modified_ = !0, e.parent_ && Ru(e.parent_));
}
function Kl(e) {
  e.copy_ || (e.copy_ = Nu(
    e.base_,
    e.scope_.immer_.useStrictShallowCopy_
  ));
}
var dN = class {
  constructor(e) {
    this.autoFreeze_ = !0, this.useStrictShallowCopy_ = !1, this.useStrictIteration_ = !0, this.produce = (t, r, n) => {
      if (typeof t == "function" && typeof r != "function") {
        const a = r;
        r = t;
        const o = this;
        return function(l = a, ...u) {
          return o.produce(l, (c) => r.call(this, c, ...u));
        };
      }
      typeof r != "function" && Dt(6), n !== void 0 && typeof n != "function" && Dt(7);
      let i;
      if (qn(t)) {
        const a = Gh(this), o = Bu(t, void 0);
        let s = !0;
        try {
          i = r(o), s = !1;
        } finally {
          s ? $u(a) : Lu(a);
        }
        return Vh(a, n), Hh(i, a);
      } else if (!t || typeof t != "object") {
        if (i = r(t), i === void 0 && (i = t), i === P_ && (i = void 0), this.autoFreeze_ && td(i, !0), n) {
          const a = [], o = [];
          Xn("Patches").generateReplacementPatches_(t, i, a, o), n(a, o);
        }
        return i;
      } else
        Dt(1, t);
    }, this.produceWithPatches = (t, r) => {
      if (typeof t == "function")
        return (o, ...s) => this.produceWithPatches(o, (l) => t(l, ...s));
      let n, i;
      return [this.produce(t, r, (o, s) => {
        n = o, i = s;
      }), n, i];
    }, typeof (e == null ? void 0 : e.autoFreeze) == "boolean" && this.setAutoFreeze(e.autoFreeze), typeof (e == null ? void 0 : e.useStrictShallowCopy) == "boolean" && this.setUseStrictShallowCopy(e.useStrictShallowCopy), typeof (e == null ? void 0 : e.useStrictIteration) == "boolean" && this.setUseStrictIteration(e.useStrictIteration);
  }
  createDraft(e) {
    qn(e) || Dt(8), yi(e) && (e = fN(e));
    const t = Gh(this), r = Bu(e, void 0);
    return r[Kt].isManual_ = !0, Lu(t), r;
  }
  finishDraft(e, t) {
    const r = e && e[Kt];
    (!r || !r.isManual_) && Dt(9);
    const { scope_: n } = r;
    return Vh(n, t), Hh(void 0, n);
  }
  /**
   * Pass true to automatically freeze all copies created by Immer.
   *
   * By default, auto-freezing is enabled.
   */
  setAutoFreeze(e) {
    this.autoFreeze_ = e;
  }
  /**
   * Pass true to enable strict shallow copy.
   *
   * By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
   */
  setUseStrictShallowCopy(e) {
    this.useStrictShallowCopy_ = e;
  }
  /**
   * Pass false to use faster iteration that skips non-enumerable properties
   * but still handles symbols for compatibility.
   *
   * By default, strict iteration is enabled (includes all own properties).
   */
  setUseStrictIteration(e) {
    this.useStrictIteration_ = e;
  }
  shouldUseStrictIteration() {
    return this.useStrictIteration_;
  }
  applyPatches(e, t) {
    let r;
    for (r = t.length - 1; r >= 0; r--) {
      const i = t[r];
      if (i.path.length === 0 && i.op === "replace") {
        e = i.value;
        break;
      }
    }
    r > -1 && (t = t.slice(r + 1));
    const n = Xn("Patches").applyPatches_;
    return yi(e) ? n(e, t) : this.produce(
      e,
      (i) => n(i, t)
    );
  }
};
function Bu(e, t) {
  const r = Aa(e) ? Xn("MapSet").proxyMap_(e, t) : Ks(e) ? Xn("MapSet").proxySet_(e, t) : uN(e, t);
  return (t ? t.scope_ : S_()).drafts_.push(r), r;
}
function fN(e) {
  return yi(e) || Dt(10, e), k_(e);
}
function k_(e) {
  if (!qn(e) || Vs(e))
    return e;
  const t = e[Kt];
  let r, n = !0;
  if (t) {
    if (!t.modified_)
      return t.base_;
    t.finalized_ = !0, r = Nu(e, t.scope_.immer_.useStrictShallowCopy_), n = t.scope_.immer_.shouldUseStrictIteration();
  } else
    r = Nu(e, !0);
  return Ro(
    r,
    (i, a) => {
      A_(r, i, k_(a));
    },
    n
  ), t && (t.finalized_ = !1), r;
}
var hN = new dN();
hN.produce;
var pN = {
  settings: {
    layout: "horizontal",
    align: "center",
    verticalAlign: "middle",
    itemSorter: "value"
  },
  size: {
    width: 0,
    height: 0
  },
  payload: []
}, T_ = Nt({
  name: "legend",
  initialState: pN,
  reducers: {
    setLegendSize(e, t) {
      e.size.width = t.payload.width, e.size.height = t.payload.height;
    },
    setLegendSettings(e, t) {
      e.settings.align = t.payload.align, e.settings.layout = t.payload.layout, e.settings.verticalAlign = t.payload.verticalAlign, e.settings.itemSorter = t.payload.itemSorter;
    },
    addLegendPayload: {
      reducer(e, t) {
        e.payload.push(t.payload);
      },
      prepare: De()
    },
    replaceLegendPayload: {
      reducer(e, t) {
        var {
          prev: r,
          next: n
        } = t.payload, i = or(e).payload.indexOf(r);
        i > -1 && (e.payload[i] = n);
      },
      prepare: De()
    },
    removeLegendPayload: {
      reducer(e, t) {
        var r = or(e).payload.indexOf(t.payload);
        r > -1 && e.payload.splice(r, 1);
      },
      prepare: De()
    }
  }
}), {
  setLegendSize: Uh,
  setLegendSettings: mN,
  addLegendPayload: C_,
  replaceLegendPayload: D_,
  removeLegendPayload: I_
} = T_.actions, vN = T_.reducer, yN = ["contextPayload"];
function zu() {
  return zu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, zu.apply(null, arguments);
}
function qh(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function gi(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? qh(Object(r), !0).forEach(function(n) {
      gN(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : qh(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function gN(e, t, r) {
  return (t = _N(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function _N(e) {
  var t = bN(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function bN(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function wN(e, t) {
  if (e == null) return {};
  var r, n, i = xN(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function xN(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function ON(e) {
  return e.value;
}
function PN(e) {
  var {
    contextPayload: t
  } = e, r = wN(e, yN), n = bg(t, e.payloadUniqBy, ON), i = gi(gi({}, r), {}, {
    payload: n
  });
  return /* @__PURE__ */ g.isValidElement(e.content) ? /* @__PURE__ */ g.cloneElement(e.content, i) : typeof e.content == "function" ? /* @__PURE__ */ g.createElement(e.content, i) : /* @__PURE__ */ g.createElement(SD, i);
}
function EN(e, t, r, n, i, a) {
  var {
    layout: o,
    align: s,
    verticalAlign: l
  } = t, u, c;
  return (!e || (e.left === void 0 || e.left === null) && (e.right === void 0 || e.right === null)) && (s === "center" && o === "vertical" ? u = {
    left: ((n || 0) - a.width) / 2
  } : u = s === "right" ? {
    right: r && r.right || 0
  } : {
    left: r && r.left || 0
  }), (!e || (e.top === void 0 || e.top === null) && (e.bottom === void 0 || e.bottom === null)) && (l === "middle" ? c = {
    top: ((i || 0) - a.height) / 2
  } : c = l === "bottom" ? {
    bottom: r && r.bottom || 0
  } : {
    top: r && r.top || 0
  }), gi(gi({}, u), c);
}
function AN(e) {
  var t = ke();
  return se(() => {
    t(mN(e));
  }, [t, e]), null;
}
function SN(e) {
  var t = ke();
  return se(() => (t(Uh(e)), () => {
    t(Uh({
      width: 0,
      height: 0
    }));
  }), [t, e]), null;
}
function jN(e, t, r, n) {
  return e === "vertical" && t != null ? {
    height: t
  } : e === "horizontal" ? {
    width: r || n
  } : null;
}
var kN = {
  align: "center",
  iconSize: 14,
  inactiveColor: "#ccc",
  itemSorter: "value",
  layout: "horizontal",
  verticalAlign: "bottom"
};
function Sa(e) {
  var t = Ye(e, kN), r = eI(), n = xC(), i = eN(), {
    width: a,
    height: o,
    wrapperStyle: s,
    portal: l
  } = t, [u, c] = kg([r]), d = Qc(), f = Jc();
  if (d == null || f == null)
    return null;
  var h = d - ((i == null ? void 0 : i.left) || 0) - ((i == null ? void 0 : i.right) || 0), p = jN(t.layout, o, a, h), v = l ? s : gi(gi({
    position: "absolute",
    width: (p == null ? void 0 : p.width) || a || "auto",
    height: (p == null ? void 0 : p.height) || o || "auto"
  }, EN(s, t, i, d, f, u)), s), m = l ?? n;
  if (m == null || r == null)
    return null;
  var y = /* @__PURE__ */ g.createElement("div", {
    className: "recharts-legend-wrapper",
    style: v,
    ref: c
  }, /* @__PURE__ */ g.createElement(AN, {
    layout: t.layout,
    align: t.align,
    verticalAlign: t.verticalAlign,
    itemSorter: t.itemSorter
  }), !l && /* @__PURE__ */ g.createElement(SN, {
    width: u.width,
    height: u.height
  }), /* @__PURE__ */ g.createElement(PN, zu({}, t, p, {
    margin: i,
    chartWidth: d,
    chartHeight: f,
    contextPayload: r
  })));
  return /* @__PURE__ */ ur(y, m);
}
Sa.displayName = "Legend";
function Fu() {
  return Fu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Fu.apply(null, arguments);
}
function Xh(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Wi(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Xh(Object(r), !0).forEach(function(n) {
      TN(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Xh(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function TN(e, t, r) {
  return (t = CN(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function CN(e) {
  var t = DN(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function DN(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function IN(e) {
  return Array.isArray(e) && Ar(e[0]) && Ar(e[1]) ? e.join(" ~ ") : e;
}
var ai = {
  separator: " : ",
  contentStyle: {
    margin: 0,
    padding: 10,
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    whiteSpace: "nowrap"
  },
  itemStyle: {
    display: "block",
    paddingTop: 4,
    paddingBottom: 4,
    color: "#000"
  },
  labelStyle: {},
  accessibilityLayer: !1
}, MN = (e) => {
  var {
    separator: t = ai.separator,
    contentStyle: r,
    itemStyle: n,
    labelStyle: i = ai.labelStyle,
    payload: a,
    formatter: o,
    itemSorter: s,
    wrapperClassName: l,
    labelClassName: u,
    label: c,
    labelFormatter: d,
    accessibilityLayer: f = ai.accessibilityLayer
  } = e, h = () => {
    if (a && a.length) {
      var x = {
        padding: 0,
        margin: 0
      }, w = (s ? Ss(a, s) : a).map((E, S) => {
        if (E.type === "none")
          return null;
        var k = E.formatter || o || IN, {
          value: C,
          name: I
        } = E, j = C, M = I;
        if (k) {
          var $ = k(C, I, E, S, a);
          if (Array.isArray($))
            [j, M] = $;
          else if ($ != null)
            j = $;
          else
            return null;
        }
        var z = Wi(Wi({}, ai.itemStyle), {}, {
          color: E.color || ai.itemStyle.color
        }, n);
        return /* @__PURE__ */ g.createElement("li", {
          className: "recharts-tooltip-item",
          key: "tooltip-item-".concat(S),
          style: z
        }, Ar(M) ? /* @__PURE__ */ g.createElement("span", {
          className: "recharts-tooltip-item-name"
        }, M) : null, Ar(M) ? /* @__PURE__ */ g.createElement("span", {
          className: "recharts-tooltip-item-separator"
        }, t) : null, /* @__PURE__ */ g.createElement("span", {
          className: "recharts-tooltip-item-value"
        }, j), /* @__PURE__ */ g.createElement("span", {
          className: "recharts-tooltip-item-unit"
        }, E.unit || ""));
      });
      return /* @__PURE__ */ g.createElement("ul", {
        className: "recharts-tooltip-item-list",
        style: x
      }, w);
    }
    return null;
  }, p = Wi(Wi({}, ai.contentStyle), r), v = Wi({
    margin: 0
  }, i), m = !Me(c), y = m ? c : "", _ = de("recharts-default-tooltip", l), O = de("recharts-tooltip-label", u);
  m && d && a !== void 0 && a !== null && (y = d(c, a));
  var b = f ? {
    role: "status",
    "aria-live": "assertive"
  } : {};
  return /* @__PURE__ */ g.createElement("div", Fu({
    className: _,
    style: p
  }, b), /* @__PURE__ */ g.createElement("p", {
    className: O,
    style: v
  }, /* @__PURE__ */ g.isValidElement(y) ? y : "".concat(y)), h());
}, Ki = "recharts-tooltip-wrapper", NN = {
  visibility: "hidden"
};
function $N(e) {
  var {
    coordinate: t,
    translateX: r,
    translateY: n
  } = e;
  return de(Ki, {
    ["".concat(Ki, "-right")]: F(r) && t && F(t.x) && r >= t.x,
    ["".concat(Ki, "-left")]: F(r) && t && F(t.x) && r < t.x,
    ["".concat(Ki, "-bottom")]: F(n) && t && F(t.y) && n >= t.y,
    ["".concat(Ki, "-top")]: F(n) && t && F(t.y) && n < t.y
  });
}
function Zh(e) {
  var {
    allowEscapeViewBox: t,
    coordinate: r,
    key: n,
    offset: i,
    position: a,
    reverseDirection: o,
    tooltipDimension: s,
    viewBox: l,
    viewBoxDimension: u
  } = e;
  if (a && F(a[n]))
    return a[n];
  var c = r[n] - s - (i > 0 ? i : 0), d = r[n] + i;
  if (t[n])
    return o[n] ? c : d;
  var f = l[n];
  if (f == null)
    return 0;
  if (o[n]) {
    var h = c, p = f;
    return h < p ? Math.max(d, f) : Math.max(c, f);
  }
  if (u == null)
    return 0;
  var v = d + s, m = f + u;
  return v > m ? Math.max(c, f) : Math.max(d, f);
}
function LN(e) {
  var {
    translateX: t,
    translateY: r,
    useTranslate3d: n
  } = e;
  return {
    transform: n ? "translate3d(".concat(t, "px, ").concat(r, "px, 0)") : "translate(".concat(t, "px, ").concat(r, "px)")
  };
}
function RN(e) {
  var {
    allowEscapeViewBox: t,
    coordinate: r,
    offsetTop: n,
    offsetLeft: i,
    position: a,
    reverseDirection: o,
    tooltipBox: s,
    useTranslate3d: l,
    viewBox: u
  } = e, c, d, f;
  return s.height > 0 && s.width > 0 && r ? (d = Zh({
    allowEscapeViewBox: t,
    coordinate: r,
    key: "x",
    offset: i,
    position: a,
    reverseDirection: o,
    tooltipDimension: s.width,
    viewBox: u,
    viewBoxDimension: u.width
  }), f = Zh({
    allowEscapeViewBox: t,
    coordinate: r,
    key: "y",
    offset: n,
    position: a,
    reverseDirection: o,
    tooltipDimension: s.height,
    viewBox: u,
    viewBoxDimension: u.height
  }), c = LN({
    translateX: d,
    translateY: f,
    useTranslate3d: l
  })) : c = NN, {
    cssProperties: c,
    cssClasses: $N({
      translateX: d,
      translateY: f,
      coordinate: r
    })
  };
}
function Qh(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ro(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Qh(Object(r), !0).forEach(function(n) {
      Wu(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Qh(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Wu(e, t, r) {
  return (t = BN(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function BN(e) {
  var t = zN(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function zN(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
class FN extends gc {
  constructor() {
    super(...arguments), Wu(this, "state", {
      dismissed: !1,
      dismissedAtCoordinate: {
        x: 0,
        y: 0
      }
    }), Wu(this, "handleKeyDown", (t) => {
      if (t.key === "Escape") {
        var r, n, i, a;
        this.setState({
          dismissed: !0,
          dismissedAtCoordinate: {
            x: (r = (n = this.props.coordinate) === null || n === void 0 ? void 0 : n.x) !== null && r !== void 0 ? r : 0,
            y: (i = (a = this.props.coordinate) === null || a === void 0 ? void 0 : a.y) !== null && i !== void 0 ? i : 0
          }
        });
      }
    });
  }
  componentDidMount() {
    document.addEventListener("keydown", this.handleKeyDown);
  }
  componentWillUnmount() {
    document.removeEventListener("keydown", this.handleKeyDown);
  }
  componentDidUpdate() {
    var t, r;
    this.state.dismissed && (((t = this.props.coordinate) === null || t === void 0 ? void 0 : t.x) !== this.state.dismissedAtCoordinate.x || ((r = this.props.coordinate) === null || r === void 0 ? void 0 : r.y) !== this.state.dismissedAtCoordinate.y) && (this.state.dismissed = !1);
  }
  render() {
    var {
      active: t,
      allowEscapeViewBox: r,
      animationDuration: n,
      animationEasing: i,
      children: a,
      coordinate: o,
      hasPayload: s,
      isAnimationActive: l,
      offset: u,
      position: c,
      reverseDirection: d,
      useTranslate3d: f,
      viewBox: h,
      wrapperStyle: p,
      lastBoundingBox: v,
      innerRef: m,
      hasPortalFromProps: y
    } = this.props, _ = typeof u == "number" ? u : u.x, O = typeof u == "number" ? u : u.y, {
      cssClasses: b,
      cssProperties: x
    } = RN({
      allowEscapeViewBox: r,
      coordinate: o,
      offsetLeft: _,
      offsetTop: O,
      position: c,
      reverseDirection: d,
      tooltipBox: {
        height: v.height,
        width: v.width
      },
      useTranslate3d: f,
      viewBox: h
    }), w = y ? {} : ro(ro({
      transition: l && t ? "transform ".concat(n, "ms ").concat(i) : void 0
    }, x), {}, {
      pointerEvents: "none",
      visibility: !this.state.dismissed && t && s ? "visible" : "hidden",
      position: "absolute",
      top: 0,
      left: 0
    }), E = ro(ro({}, w), {}, {
      visibility: !this.state.dismissed && t && s ? "visible" : "hidden"
    }, p);
    return (
      // This element allow listening to the `Escape` key. See https://github.com/recharts/recharts/pull/2925
      /* @__PURE__ */ g.createElement("div", {
        // @ts-expect-error typescript library does not recognize xmlns attribute, but it's required for an HTML chunk inside SVG.
        xmlns: "http://www.w3.org/1999/xhtml",
        tabIndex: -1,
        className: b,
        style: E,
        ref: m
      }, a)
    );
  }
}
var M_ = () => {
  var e;
  return (e = H((t) => t.rootProps.accessibilityLayer)) !== null && e !== void 0 ? e : !0;
};
function Ku() {
  return Ku = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Ku.apply(null, arguments);
}
function Jh(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ep(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Jh(Object(r), !0).forEach(function(n) {
      WN(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Jh(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function WN(e, t, r) {
  return (t = KN(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function KN(e) {
  var t = VN(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function VN(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var tp = {
  curveBasisClosed: FC,
  curveBasisOpen: WC,
  curveBasis: zC,
  curveBumpX: AC,
  curveBumpY: SC,
  curveLinearClosed: KC,
  curveLinear: bs,
  curveMonotoneX: VC,
  curveMonotoneY: GC,
  curveNatural: HC,
  curveStep: YC,
  curveStepAfter: qC,
  curveStepBefore: UC
}, Fo = (e) => oe(e.x) && oe(e.y), rp = (e) => e.base != null && Fo(e.base) && Fo(e), Vi = (e) => e.x, Gi = (e) => e.y, GN = (e, t) => {
  if (typeof e == "function")
    return e;
  var r = "curve".concat(ga(e));
  if ((r === "curveMonotone" || r === "curveBump") && t) {
    var n = tp["".concat(r).concat(t === "vertical" ? "Y" : "X")];
    if (n)
      return n;
  }
  return tp[r] || bs;
}, np = {
  connectNulls: !1,
  type: "linear"
}, HN = (e) => {
  var {
    type: t = np.type,
    points: r = [],
    baseLine: n,
    layout: i,
    connectNulls: a = np.connectNulls
  } = e, o = GN(t, i), s = a ? r.filter(Fo) : r;
  if (Array.isArray(n)) {
    var l, u = r.map((p, v) => ep(ep({}, p), {}, {
      base: n[v]
    }));
    i === "vertical" ? l = Ha().y(Gi).x1(Vi).x0((p) => p.base.x) : l = Ha().x(Vi).y1(Gi).y0((p) => p.base.y);
    var c = l.defined(rp).curve(o), d = a ? u.filter(rp) : u;
    return c(d);
  }
  var f;
  i === "vertical" && F(n) ? f = Ha().y(Gi).x1(Vi).x0(n) : F(n) ? f = Ha().x(Vi).y1(Gi).y0(n) : f = By().x(Vi).y(Gi);
  var h = f.defined(Fo).curve(o);
  return h(s);
}, hi = (e) => {
  var {
    className: t,
    points: r,
    path: n,
    pathRef: i
  } = e, a = On();
  if ((!r || !r.length) && !n)
    return null;
  var o = {
    type: e.type,
    points: e.points,
    baseLine: e.baseLine,
    layout: e.layout || a,
    connectNulls: e.connectNulls
  }, s = r && r.length ? HN(o) : n;
  return /* @__PURE__ */ g.createElement("path", Ku({}, jt(e), Cc(e), {
    className: de("recharts-curve", t),
    d: s === null ? void 0 : s,
    ref: i
  }));
}, YN = ["x", "y", "top", "left", "width", "height", "className"];
function Vu() {
  return Vu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Vu.apply(null, arguments);
}
function ip(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function UN(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ip(Object(r), !0).forEach(function(n) {
      qN(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ip(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function qN(e, t, r) {
  return (t = XN(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function XN(e) {
  var t = ZN(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function ZN(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function QN(e, t) {
  if (e == null) return {};
  var r, n, i = JN(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function JN(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var e2 = (e, t, r, n, i, a) => "M".concat(e, ",").concat(i, "v").concat(n, "M").concat(a, ",").concat(t, "h").concat(r), t2 = (e) => {
  var {
    x: t = 0,
    y: r = 0,
    top: n = 0,
    left: i = 0,
    width: a = 0,
    height: o = 0,
    className: s
  } = e, l = QN(e, YN), u = UN({
    x: t,
    y: r,
    top: n,
    left: i,
    width: a,
    height: o
  }, l);
  return !F(t) || !F(r) || !F(a) || !F(o) || !F(n) || !F(i) ? null : /* @__PURE__ */ g.createElement("path", Vu({}, xt(u), {
    className: de("recharts-cross", s),
    d: e2(t, r, a, o, n, i)
  }));
};
function r2(e, t, r, n) {
  var i = n / 2;
  return {
    stroke: "none",
    fill: "#ccc",
    x: e === "horizontal" ? t.x - i : r.left + 0.5,
    y: e === "horizontal" ? r.top + 0.5 : t.y - i,
    width: e === "horizontal" ? n : r.width - 1,
    height: e === "horizontal" ? r.height - 1 : n
  };
}
function ap(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function op(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ap(Object(r), !0).forEach(function(n) {
      n2(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ap(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function n2(e, t, r) {
  return (t = i2(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function i2(e) {
  var t = a2(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function a2(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var o2 = (e) => e.replace(/([A-Z])/g, (t) => "-".concat(t.toLowerCase())), N_ = (e, t, r) => e.map((n) => "".concat(o2(n), " ").concat(t, "ms ").concat(r)).join(","), s2 = (e, t) => [Object.keys(e), Object.keys(t)].reduce((r, n) => r.filter((i) => n.includes(i))), la = (e, t) => Object.keys(t).reduce((r, n) => op(op({}, r), {}, {
  [n]: e(n, t[n])
}), {});
function sp(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function it(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? sp(Object(r), !0).forEach(function(n) {
      l2(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : sp(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function l2(e, t, r) {
  return (t = u2(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function u2(e) {
  var t = c2(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function c2(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Wo = (e, t, r) => e + (t - e) * r, Gu = (e) => {
  var {
    from: t,
    to: r
  } = e;
  return t !== r;
}, $_ = (e, t, r) => {
  var n = la((i, a) => {
    if (Gu(a)) {
      var [o, s] = e(a.from, a.to, a.velocity);
      return it(it({}, a), {}, {
        from: o,
        velocity: s
      });
    }
    return a;
  }, t);
  return r < 1 ? la((i, a) => Gu(a) && n[i] != null ? it(it({}, a), {}, {
    velocity: Wo(a.velocity, n[i].velocity, r),
    from: Wo(a.from, n[i].from, r)
  }) : a, t) : $_(e, n, r - 1);
};
function d2(e, t, r, n, i, a) {
  var o, s = n.reduce((f, h) => it(it({}, f), {}, {
    [h]: {
      from: e[h],
      velocity: 0,
      to: t[h]
    }
  }), {}), l = () => la((f, h) => h.from, s), u = () => !Object.values(s).filter(Gu).length, c = null, d = (f) => {
    o || (o = f);
    var h = f - o, p = h / r.dt;
    s = $_(r, s, p), i(it(it(it({}, e), t), l())), o = f, u() || (c = a.setTimeout(d));
  };
  return () => (c = a.setTimeout(d), () => {
    var f;
    (f = c) === null || f === void 0 || f();
  });
}
function f2(e, t, r, n, i, a, o) {
  var s = null, l = i.reduce((d, f) => {
    var h = e[f], p = t[f];
    return h == null || p == null ? d : it(it({}, d), {}, {
      [f]: [h, p]
    });
  }, {}), u, c = (d) => {
    u || (u = d);
    var f = (d - u) / n, h = la((v, m) => Wo(...m, r(f)), l);
    if (a(it(it(it({}, e), t), h)), f < 1)
      s = o.setTimeout(c);
    else {
      var p = la((v, m) => Wo(...m, r(1)), l);
      a(it(it(it({}, e), t), p));
    }
  };
  return () => (s = o.setTimeout(c), () => {
    var d;
    (d = s) === null || d === void 0 || d();
  });
}
const h2 = (e, t, r, n, i, a) => {
  var o = s2(e, t);
  return r == null ? () => (i(it(it({}, e), t)), () => {
  }) : r.isStepper === !0 ? d2(e, t, r, o, i, a) : f2(e, t, r, n, o, i, a);
};
var Ko = 1e-4, L_ = (e, t) => [0, 3 * e, 3 * t - 6 * e, 3 * e - 3 * t + 1], R_ = (e, t) => e.map((r, n) => r * t ** n).reduce((r, n) => r + n), lp = (e, t) => (r) => {
  var n = L_(e, t);
  return R_(n, r);
}, p2 = (e, t) => (r) => {
  var n = L_(e, t), i = [...n.map((a, o) => a * o).slice(1), 0];
  return R_(i, r);
}, m2 = (e) => {
  var t, r = e.split("(");
  if (r.length !== 2 || r[0] !== "cubic-bezier")
    return null;
  var n = (t = r[1]) === null || t === void 0 || (t = t.split(")")[0]) === null || t === void 0 ? void 0 : t.split(",");
  if (n == null || n.length !== 4)
    return null;
  var i = n.map((a) => parseFloat(a));
  return [i[0], i[1], i[2], i[3]];
}, v2 = function() {
  for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
    r[n] = arguments[n];
  if (r.length === 1)
    switch (r[0]) {
      case "linear":
        return [0, 0, 1, 1];
      case "ease":
        return [0.25, 0.1, 0.25, 1];
      case "ease-in":
        return [0.42, 0, 1, 1];
      case "ease-out":
        return [0.42, 0, 0.58, 1];
      case "ease-in-out":
        return [0, 0, 0.58, 1];
      default: {
        var i = m2(r[0]);
        if (i)
          return i;
      }
    }
  return r.length === 4 ? r : [0, 0, 1, 1];
}, y2 = (e, t, r, n) => {
  var i = lp(e, r), a = lp(t, n), o = p2(e, r), s = (u) => u > 1 ? 1 : u < 0 ? 0 : u, l = (u) => {
    for (var c = u > 1 ? 1 : u, d = c, f = 0; f < 8; ++f) {
      var h = i(d) - c, p = o(d);
      if (Math.abs(h - c) < Ko || p < Ko)
        return a(d);
      d = s(d - h / p);
    }
    return a(d);
  };
  return l.isStepper = !1, l;
}, up = function() {
  return y2(...v2(...arguments));
}, g2 = function() {
  var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, {
    stiff: r = 100,
    damping: n = 8,
    dt: i = 17
  } = t, a = (o, s, l) => {
    var u = -(o - s) * r, c = l * n, d = l + (u - c) * i / 1e3, f = l * i / 1e3 + o;
    return Math.abs(f - s) < Ko && Math.abs(d) < Ko ? [s, 0] : [f, d];
  };
  return a.isStepper = !0, a.dt = i, a;
}, _2 = (e) => {
  if (typeof e == "string")
    switch (e) {
      case "ease":
      case "ease-in-out":
      case "ease-out":
      case "ease-in":
      case "linear":
        return up(e);
      case "spring":
        return g2();
      default:
        if (e.split("(")[0] === "cubic-bezier")
          return up(e);
    }
  return typeof e == "function" ? e : null;
};
function b2(e) {
  var t, r = () => null, n = !1, i = null, a = (o) => {
    if (!n) {
      if (Array.isArray(o)) {
        if (!o.length)
          return;
        var s = o, [l, ...u] = s;
        if (typeof l == "number") {
          i = e.setTimeout(a.bind(null, u), l);
          return;
        }
        a(l), i = e.setTimeout(a.bind(null, u));
        return;
      }
      typeof o == "string" && (t = o, r(t)), typeof o == "object" && (t = o, r(t)), typeof o == "function" && o();
    }
  };
  return {
    stop: () => {
      n = !0;
    },
    start: (o) => {
      n = !1, i && (i(), i = null), a(o);
    },
    subscribe: (o) => (r = o, () => {
      r = () => null;
    }),
    getTimeoutController: () => e
  };
}
class w2 {
  setTimeout(t) {
    var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = performance.now(), i = null, a = (o) => {
      o - n >= r ? t(o) : typeof requestAnimationFrame == "function" && (i = requestAnimationFrame(a));
    };
    return i = requestAnimationFrame(a), () => {
      i != null && cancelAnimationFrame(i);
    };
  }
}
function x2() {
  return b2(new w2());
}
var O2 = /* @__PURE__ */ Ne(x2);
function P2(e, t) {
  var r = He(O2);
  return bt(() => t ?? r(e), [e, t, r]);
}
var E2 = () => !(typeof window < "u" && window.document && window.document.createElement && window.setTimeout), ja = {
  isSsr: E2()
}, A2 = {
  begin: 0,
  duration: 1e3,
  easing: "ease",
  isActive: !0,
  canBegin: !0,
  onAnimationEnd: () => {
  },
  onAnimationStart: () => {
  }
}, cp = {
  t: 0
}, Vl = {
  t: 1
};
function Ei(e) {
  var t = Ye(e, A2), {
    isActive: r,
    canBegin: n,
    duration: i,
    easing: a,
    begin: o,
    onAnimationEnd: s,
    onAnimationStart: l,
    children: u
  } = t, c = r === "auto" ? !ja.isSsr : r, d = P2(t.animationId, t.animationManager), [f, h] = ee(c ? cp : Vl), p = Z(null);
  return se(() => {
    c || h(Vl);
  }, [c]), se(() => {
    if (!c || !n)
      return wn;
    var v = h2(cp, Vl, _2(a), i, h, d.getTimeoutController()), m = () => {
      p.current = v();
    };
    return d.start([l, o, m, i, s]), () => {
      d.stop(), p.current && p.current(), s();
    };
  }, [c, n, i, a, o, l, s, d]), u(f.t);
}
function Ai(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "animation-", r = Z(ta(t)), n = Z(e);
  return n.current !== e && (r.current = ta(t), n.current = e), r.current;
}
var S2 = ["radius"], j2 = ["radius"], dp, fp, hp, pp, mp, vp, yp, gp, _p, bp;
function wp(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function xp(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? wp(Object(r), !0).forEach(function(n) {
      k2(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : wp(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function k2(e, t, r) {
  return (t = T2(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function T2(e) {
  var t = C2(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function C2(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Vo() {
  return Vo = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Vo.apply(null, arguments);
}
function Op(e, t) {
  if (e == null) return {};
  var r, n, i = D2(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function D2(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function hr(e, t) {
  return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var Pp = (e, t, r, n, i) => {
  var a = fn(r), o = fn(n), s = Math.min(Math.abs(a) / 2, Math.abs(o) / 2), l = o >= 0 ? 1 : -1, u = a >= 0 ? 1 : -1, c = o >= 0 && a >= 0 || o < 0 && a < 0 ? 1 : 0, d;
  if (s > 0 && Array.isArray(i)) {
    for (var f = [0, 0, 0, 0], h = 0, p = 4; h < p; h++) {
      var v, m = (v = i[h]) !== null && v !== void 0 ? v : 0;
      f[h] = m > s ? s : m;
    }
    d = We(dp || (dp = hr(["M", ",", ""])), e, t + l * f[0]), f[0] > 0 && (d += We(fp || (fp = hr(["A ", ",", ",0,0,", ",", ",", ""])), f[0], f[0], c, e + u * f[0], t)), d += We(hp || (hp = hr(["L ", ",", ""])), e + r - u * f[1], t), f[1] > 0 && (d += We(pp || (pp = hr(["A ", ",", ",0,0,", `,
        `, ",", ""])), f[1], f[1], c, e + r, t + l * f[1])), d += We(mp || (mp = hr(["L ", ",", ""])), e + r, t + n - l * f[2]), f[2] > 0 && (d += We(vp || (vp = hr(["A ", ",", ",0,0,", `,
        `, ",", ""])), f[2], f[2], c, e + r - u * f[2], t + n)), d += We(yp || (yp = hr(["L ", ",", ""])), e + u * f[3], t + n), f[3] > 0 && (d += We(gp || (gp = hr(["A ", ",", ",0,0,", `,
        `, ",", ""])), f[3], f[3], c, e, t + n - l * f[3])), d += "Z";
  } else if (s > 0 && i === +i && i > 0) {
    var y = Math.min(s, i);
    d = We(_p || (_p = hr(["M ", ",", `
            A `, ",", ",0,0,", ",", ",", `
            L `, ",", `
            A `, ",", ",0,0,", ",", ",", `
            L `, ",", `
            A `, ",", ",0,0,", ",", ",", `
            L `, ",", `
            A `, ",", ",0,0,", ",", ",", " Z"])), e, t + l * y, y, y, c, e + u * y, t, e + r - u * y, t, y, y, c, e + r, t + l * y, e + r, t + n - l * y, y, y, c, e + r - u * y, t + n, e + u * y, t + n, y, y, c, e, t + n - l * y);
  } else
    d = We(bp || (bp = hr(["M ", ",", " h ", " v ", " h ", " Z"])), e, t, r, n, -r);
  return d;
}, Ep = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  radius: 0,
  isAnimationActive: !1,
  isUpdateAnimationActive: !1,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease"
}, B_ = (e) => {
  var t = Ye(e, Ep), r = Z(null), [n, i] = ee(-1);
  se(() => {
    if (r.current && r.current.getTotalLength)
      try {
        var U = r.current.getTotalLength();
        U && i(U);
      } catch {
      }
  }, []);
  var {
    x: a,
    y: o,
    width: s,
    height: l,
    radius: u,
    className: c
  } = t, {
    animationEasing: d,
    animationDuration: f,
    animationBegin: h,
    isAnimationActive: p,
    isUpdateAnimationActive: v
  } = t, m = Z(s), y = Z(l), _ = Z(a), O = Z(o), b = bt(() => ({
    x: a,
    y: o,
    width: s,
    height: l,
    radius: u
  }), [a, o, s, l, u]), x = Ai(b, "rectangle-");
  if (a !== +a || o !== +o || s !== +s || l !== +l || s === 0 || l === 0)
    return null;
  var w = de("recharts-rectangle", c);
  if (!v) {
    var E = xt(t), {
      radius: S
    } = E, k = Op(E, S2);
    return /* @__PURE__ */ g.createElement("path", Vo({}, k, {
      x: fn(a),
      y: fn(o),
      width: fn(s),
      height: fn(l),
      radius: typeof u == "number" ? u : void 0,
      className: w,
      d: Pp(a, o, s, l, u)
    }));
  }
  var C = m.current, I = y.current, j = _.current, M = O.current, $ = "0px ".concat(n === -1 ? 1 : n, "px"), z = "".concat(n, "px 0px"), Y = N_(["strokeDasharray"], f, typeof d == "string" ? d : Ep.animationEasing);
  return /* @__PURE__ */ g.createElement(Ei, {
    animationId: x,
    key: x,
    canBegin: n > 0,
    duration: f,
    easing: d,
    isActive: v,
    begin: h
  }, (U) => {
    var ie = ge(C, s, U), q = ge(I, l, U), R = ge(j, a, U), J = ge(M, o, U);
    r.current && (m.current = ie, y.current = q, _.current = R, O.current = J);
    var ae;
    p ? U > 0 ? ae = {
      transition: Y,
      strokeDasharray: z
    } : ae = {
      strokeDasharray: $
    } : ae = {
      strokeDasharray: z
    };
    var be = xt(t), {
      radius: Be
    } = be, $t = Op(be, j2);
    return /* @__PURE__ */ g.createElement("path", Vo({}, $t, {
      radius: typeof u == "number" ? u : void 0,
      className: w,
      d: Pp(R, J, ie, q, u),
      ref: r,
      style: xp(xp({}, ae), t.style)
    }));
  });
};
function Ap(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Sp(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ap(Object(r), !0).forEach(function(n) {
      I2(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ap(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function I2(e, t, r) {
  return (t = M2(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function M2(e) {
  var t = N2(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function N2(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Go = Math.PI / 180, $2 = (e) => e * 180 / Math.PI, rt = (e, t, r, n) => ({
  x: e + Math.cos(-Go * n) * r,
  y: t + Math.sin(-Go * n) * r
}), z_ = function(t, r) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  };
  return Math.min(Math.abs(t - (n.left || 0) - (n.right || 0)), Math.abs(r - (n.top || 0) - (n.bottom || 0))) / 2;
}, L2 = (e, t) => {
  var {
    x: r,
    y: n
  } = e, {
    x: i,
    y: a
  } = t;
  return Math.sqrt((r - i) ** 2 + (n - a) ** 2);
}, R2 = (e, t) => {
  var {
    x: r,
    y: n
  } = e, {
    cx: i,
    cy: a
  } = t, o = L2({
    x: r,
    y: n
  }, {
    x: i,
    y: a
  });
  if (o <= 0)
    return {
      radius: o,
      angle: 0
    };
  var s = (r - i) / o, l = Math.acos(s);
  return n > a && (l = 2 * Math.PI - l), {
    radius: o,
    angle: $2(l),
    angleInRadian: l
  };
}, B2 = (e) => {
  var {
    startAngle: t,
    endAngle: r
  } = e, n = Math.floor(t / 360), i = Math.floor(r / 360), a = Math.min(n, i);
  return {
    startAngle: t - a * 360,
    endAngle: r - a * 360
  };
}, z2 = (e, t) => {
  var {
    startAngle: r,
    endAngle: n
  } = t, i = Math.floor(r / 360), a = Math.floor(n / 360), o = Math.min(i, a);
  return e + o * 360;
}, F2 = (e, t) => {
  var {
    chartX: r,
    chartY: n
  } = e, {
    radius: i,
    angle: a
  } = R2({
    x: r,
    y: n
  }, t), {
    innerRadius: o,
    outerRadius: s
  } = t;
  if (i < o || i > s || i === 0)
    return null;
  var {
    startAngle: l,
    endAngle: u
  } = B2(t), c = a, d;
  if (l <= u) {
    for (; c > u; )
      c -= 360;
    for (; c < l; )
      c += 360;
    d = c >= l && c <= u;
  } else {
    for (; c > l; )
      c -= 360;
    for (; c < u; )
      c += 360;
    d = c >= u && c <= l;
  }
  return d ? Sp(Sp({}, t), {}, {
    radius: i,
    angle: z2(c, t)
  }) : null;
};
function F_(e) {
  var {
    cx: t,
    cy: r,
    radius: n,
    startAngle: i,
    endAngle: a
  } = e, o = rt(t, r, n, i), s = rt(t, r, n, a);
  return {
    points: [o, s],
    cx: t,
    cy: r,
    radius: n,
    startAngle: i,
    endAngle: a
  };
}
var jp, kp, Tp, Cp, Dp, Ip, Mp;
function Hu() {
  return Hu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Hu.apply(null, arguments);
}
function Nn(e, t) {
  return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var W2 = (e, t) => {
  var r = dt(t - e), n = Math.min(Math.abs(t - e), 359.999);
  return r * n;
}, no = (e) => {
  var {
    cx: t,
    cy: r,
    radius: n,
    angle: i,
    sign: a,
    isExternal: o,
    cornerRadius: s,
    cornerIsExternal: l
  } = e, u = s * (o ? 1 : -1) + n, c = Math.asin(s / u) / Go, d = l ? i : i + a * c, f = rt(t, r, u, d), h = rt(t, r, n, d), p = l ? i - a * c : i, v = rt(t, r, u * Math.cos(c * Go), p);
  return {
    center: f,
    circleTangency: h,
    lineTangency: v,
    theta: c
  };
}, W_ = (e) => {
  var {
    cx: t,
    cy: r,
    innerRadius: n,
    outerRadius: i,
    startAngle: a,
    endAngle: o
  } = e, s = W2(a, o), l = a + s, u = rt(t, r, i, a), c = rt(t, r, i, l), d = We(jp || (jp = Nn(["M ", ",", `
    A `, ",", `,0,
    `, ",", `,
    `, ",", `
  `])), u.x, u.y, i, i, +(Math.abs(s) > 180), +(a > l), c.x, c.y);
  if (n > 0) {
    var f = rt(t, r, n, a), h = rt(t, r, n, l);
    d += We(kp || (kp = Nn(["L ", ",", `
            A `, ",", `,0,
            `, ",", `,
            `, ",", " Z"])), h.x, h.y, n, n, +(Math.abs(s) > 180), +(a <= l), f.x, f.y);
  } else
    d += We(Tp || (Tp = Nn(["L ", ",", " Z"])), t, r);
  return d;
}, K2 = (e) => {
  var {
    cx: t,
    cy: r,
    innerRadius: n,
    outerRadius: i,
    cornerRadius: a,
    forceCornerRadius: o,
    cornerIsExternal: s,
    startAngle: l,
    endAngle: u
  } = e, c = dt(u - l), {
    circleTangency: d,
    lineTangency: f,
    theta: h
  } = no({
    cx: t,
    cy: r,
    radius: i,
    angle: l,
    sign: c,
    cornerRadius: a,
    cornerIsExternal: s
  }), {
    circleTangency: p,
    lineTangency: v,
    theta: m
  } = no({
    cx: t,
    cy: r,
    radius: i,
    angle: u,
    sign: -c,
    cornerRadius: a,
    cornerIsExternal: s
  }), y = s ? Math.abs(l - u) : Math.abs(l - u) - h - m;
  if (y < 0)
    return o ? We(Cp || (Cp = Nn(["M ", ",", `
        a`, ",", ",0,0,1,", `,0
        a`, ",", ",0,0,1,", `,0
      `])), f.x, f.y, a, a, a * 2, a, a, -a * 2) : W_({
      cx: t,
      cy: r,
      innerRadius: n,
      outerRadius: i,
      startAngle: l,
      endAngle: u
    });
  var _ = We(Dp || (Dp = Nn(["M ", ",", `
    A`, ",", ",0,0,", ",", ",", `
    A`, ",", ",0,", ",", ",", ",", `
    A`, ",", ",0,0,", ",", ",", `
  `])), f.x, f.y, a, a, +(c < 0), d.x, d.y, i, i, +(y > 180), +(c < 0), p.x, p.y, a, a, +(c < 0), v.x, v.y);
  if (n > 0) {
    var {
      circleTangency: O,
      lineTangency: b,
      theta: x
    } = no({
      cx: t,
      cy: r,
      radius: n,
      angle: l,
      sign: c,
      isExternal: !0,
      cornerRadius: a,
      cornerIsExternal: s
    }), {
      circleTangency: w,
      lineTangency: E,
      theta: S
    } = no({
      cx: t,
      cy: r,
      radius: n,
      angle: u,
      sign: -c,
      isExternal: !0,
      cornerRadius: a,
      cornerIsExternal: s
    }), k = s ? Math.abs(l - u) : Math.abs(l - u) - x - S;
    if (k < 0 && a === 0)
      return "".concat(_, "L").concat(t, ",").concat(r, "Z");
    _ += We(Ip || (Ip = Nn(["L", ",", `
      A`, ",", ",0,0,", ",", ",", `
      A`, ",", ",0,", ",", ",", ",", `
      A`, ",", ",0,0,", ",", ",", "Z"])), E.x, E.y, a, a, +(c < 0), w.x, w.y, n, n, +(k > 180), +(c > 0), O.x, O.y, a, a, +(c < 0), b.x, b.y);
  } else
    _ += We(Mp || (Mp = Nn(["L", ",", "Z"])), t, r);
  return _;
}, V2 = {
  cx: 0,
  cy: 0,
  innerRadius: 0,
  outerRadius: 0,
  startAngle: 0,
  endAngle: 0,
  cornerRadius: 0,
  forceCornerRadius: !1,
  cornerIsExternal: !1
}, K_ = (e) => {
  var t = Ye(e, V2), {
    cx: r,
    cy: n,
    innerRadius: i,
    outerRadius: a,
    cornerRadius: o,
    forceCornerRadius: s,
    cornerIsExternal: l,
    startAngle: u,
    endAngle: c,
    className: d
  } = t;
  if (a < i || u === c)
    return null;
  var f = de("recharts-sector", d), h = a - i, p = _t(o, h, 0, !0), v;
  return p > 0 && Math.abs(u - c) < 360 ? v = K2({
    cx: r,
    cy: n,
    innerRadius: i,
    outerRadius: a,
    cornerRadius: Math.min(p, h / 2),
    forceCornerRadius: s,
    cornerIsExternal: l,
    startAngle: u,
    endAngle: c
  }) : v = W_({
    cx: r,
    cy: n,
    innerRadius: i,
    outerRadius: a,
    startAngle: u,
    endAngle: c
  }), /* @__PURE__ */ g.createElement("path", Hu({}, xt(t), {
    className: f,
    d: v
  }));
};
function G2(e, t, r) {
  if (e === "horizontal")
    return [{
      x: t.x,
      y: r.top
    }, {
      x: t.x,
      y: r.top + r.height
    }];
  if (e === "vertical")
    return [{
      x: r.left,
      y: t.y
    }, {
      x: r.left + r.width,
      y: t.y
    }];
  if (tg(t)) {
    if (e === "centric") {
      var {
        cx: n,
        cy: i,
        innerRadius: a,
        outerRadius: o,
        angle: s
      } = t, l = rt(n, i, a, s), u = rt(n, i, o, s);
      return [{
        x: l.x,
        y: l.y
      }, {
        x: u.x,
        y: u.y
      }];
    }
    return F_(t);
  }
}
var V_ = {}, G_ = {}, H_ = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Fc;
  function r(n) {
    return t.isSymbol(n) ? NaN : Number(n);
  }
  e.toNumber = r;
})(H_);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = H_;
  function r(n) {
    return n ? (n = t.toNumber(n), n === 1 / 0 || n === -1 / 0 ? (n < 0 ? -1 : 1) * Number.MAX_VALUE : n === n ? n : 0) : n === 0 ? n : 0;
  }
  e.toFinite = r;
})(G_);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = Wc, r = G_;
  function n(i, a, o) {
    o && typeof o != "number" && t.isIterateeCall(i, a, o) && (a = o = void 0), i = r.toFinite(i), a === void 0 ? (a = i, i = 0) : a = r.toFinite(a), o = o === void 0 ? i < a ? 1 : -1 : r.toFinite(o);
    const s = Math.max(Math.ceil((a - i) / (o || 1)), 0), l = new Array(s);
    for (let u = 0; u < s; u++)
      l[u] = i, i += o;
    return l;
  }
  e.range = n;
})(V_);
var H2 = V_.range;
const Y_ = /* @__PURE__ */ bn(H2);
function hn(e, t) {
  return e == null || t == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Y2(e, t) {
  return e == null || t == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function nd(e) {
  let t, r, n;
  e.length !== 2 ? (t = hn, r = (s, l) => hn(e(s), l), n = (s, l) => e(s) - l) : (t = e === hn || e === Y2 ? e : U2, r = e, n = e);
  function i(s, l, u = 0, c = s.length) {
    if (u < c) {
      if (t(l, l) !== 0) return c;
      do {
        const d = u + c >>> 1;
        r(s[d], l) < 0 ? u = d + 1 : c = d;
      } while (u < c);
    }
    return u;
  }
  function a(s, l, u = 0, c = s.length) {
    if (u < c) {
      if (t(l, l) !== 0) return c;
      do {
        const d = u + c >>> 1;
        r(s[d], l) <= 0 ? u = d + 1 : c = d;
      } while (u < c);
    }
    return u;
  }
  function o(s, l, u = 0, c = s.length) {
    const d = i(s, l, u, c - 1);
    return d > u && n(s[d - 1], l) > -n(s[d], l) ? d - 1 : d;
  }
  return { left: i, center: o, right: a };
}
function U2() {
  return 0;
}
function U_(e) {
  return e === null ? NaN : +e;
}
function* q2(e, t) {
  for (let r of e)
    r != null && (r = +r) >= r && (yield r);
}
const X2 = nd(hn), ka = X2.right;
nd(U_).center;
class Np extends Map {
  constructor(t, r = J2) {
    if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: r } }), t != null) for (const [n, i] of t) this.set(n, i);
  }
  get(t) {
    return super.get($p(this, t));
  }
  has(t) {
    return super.has($p(this, t));
  }
  set(t, r) {
    return super.set(Z2(this, t), r);
  }
  delete(t) {
    return super.delete(Q2(this, t));
  }
}
function $p({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) ? e.get(n) : r;
}
function Z2({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) ? e.get(n) : (e.set(n, r), r);
}
function Q2({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) && (r = e.get(n), e.delete(n)), r;
}
function J2(e) {
  return e !== null && typeof e == "object" ? e.valueOf() : e;
}
function e$(e = hn) {
  if (e === hn) return q_;
  if (typeof e != "function") throw new TypeError("compare is not a function");
  return (t, r) => {
    const n = e(t, r);
    return n || n === 0 ? n : (e(r, r) === 0) - (e(t, t) === 0);
  };
}
function q_(e, t) {
  return (e == null || !(e >= e)) - (t == null || !(t >= t)) || (e < t ? -1 : e > t ? 1 : 0);
}
const t$ = Math.sqrt(50), r$ = Math.sqrt(10), n$ = Math.sqrt(2);
function Ho(e, t, r) {
  const n = (t - e) / Math.max(0, r), i = Math.floor(Math.log10(n)), a = n / Math.pow(10, i), o = a >= t$ ? 10 : a >= r$ ? 5 : a >= n$ ? 2 : 1;
  let s, l, u;
  return i < 0 ? (u = Math.pow(10, -i) / o, s = Math.round(e * u), l = Math.round(t * u), s / u < e && ++s, l / u > t && --l, u = -u) : (u = Math.pow(10, i) * o, s = Math.round(e / u), l = Math.round(t / u), s * u < e && ++s, l * u > t && --l), l < s && 0.5 <= r && r < 2 ? Ho(e, t, r * 2) : [s, l, u];
}
function Yu(e, t, r) {
  if (t = +t, e = +e, r = +r, !(r > 0)) return [];
  if (e === t) return [e];
  const n = t < e, [i, a, o] = n ? Ho(t, e, r) : Ho(e, t, r);
  if (!(a >= i)) return [];
  const s = a - i + 1, l = new Array(s);
  if (n)
    if (o < 0) for (let u = 0; u < s; ++u) l[u] = (a - u) / -o;
    else for (let u = 0; u < s; ++u) l[u] = (a - u) * o;
  else if (o < 0) for (let u = 0; u < s; ++u) l[u] = (i + u) / -o;
  else for (let u = 0; u < s; ++u) l[u] = (i + u) * o;
  return l;
}
function Uu(e, t, r) {
  return t = +t, e = +e, r = +r, Ho(e, t, r)[2];
}
function qu(e, t, r) {
  t = +t, e = +e, r = +r;
  const n = t < e, i = n ? Uu(t, e, r) : Uu(e, t, r);
  return (n ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function Lp(e, t) {
  let r;
  for (const n of e)
    n != null && (r < n || r === void 0 && n >= n) && (r = n);
  return r;
}
function Rp(e, t) {
  let r;
  for (const n of e)
    n != null && (r > n || r === void 0 && n >= n) && (r = n);
  return r;
}
function X_(e, t, r = 0, n = 1 / 0, i) {
  if (t = Math.floor(t), r = Math.floor(Math.max(0, r)), n = Math.floor(Math.min(e.length - 1, n)), !(r <= t && t <= n)) return e;
  for (i = i === void 0 ? q_ : e$(i); n > r; ) {
    if (n - r > 600) {
      const l = n - r + 1, u = t - r + 1, c = Math.log(l), d = 0.5 * Math.exp(2 * c / 3), f = 0.5 * Math.sqrt(c * d * (l - d) / l) * (u - l / 2 < 0 ? -1 : 1), h = Math.max(r, Math.floor(t - u * d / l + f)), p = Math.min(n, Math.floor(t + (l - u) * d / l + f));
      X_(e, t, h, p, i);
    }
    const a = e[t];
    let o = r, s = n;
    for (Hi(e, r, t), i(e[n], a) > 0 && Hi(e, r, n); o < s; ) {
      for (Hi(e, o, s), ++o, --s; i(e[o], a) < 0; ) ++o;
      for (; i(e[s], a) > 0; ) --s;
    }
    i(e[r], a) === 0 ? Hi(e, r, s) : (++s, Hi(e, s, n)), s <= t && (r = s + 1), t <= s && (n = s - 1);
  }
  return e;
}
function Hi(e, t, r) {
  const n = e[t];
  e[t] = e[r], e[r] = n;
}
function i$(e, t, r) {
  if (e = Float64Array.from(q2(e)), !(!(n = e.length) || isNaN(t = +t))) {
    if (t <= 0 || n < 2) return Rp(e);
    if (t >= 1) return Lp(e);
    var n, i = (n - 1) * t, a = Math.floor(i), o = Lp(X_(e, a).subarray(0, a + 1)), s = Rp(e.subarray(a + 1));
    return o + (s - o) * (i - a);
  }
}
function a$(e, t, r = U_) {
  if (!(!(n = e.length) || isNaN(t = +t))) {
    if (t <= 0 || n < 2) return +r(e[0], 0, e);
    if (t >= 1) return +r(e[n - 1], n - 1, e);
    var n, i = (n - 1) * t, a = Math.floor(i), o = +r(e[a], a, e), s = +r(e[a + 1], a + 1, e);
    return o + (s - o) * (i - a);
  }
}
function o$(e, t, r) {
  e = +e, t = +t, r = (i = arguments.length) < 2 ? (t = e, e = 0, 1) : i < 3 ? 1 : +r;
  for (var n = -1, i = Math.max(0, Math.ceil((t - e) / r)) | 0, a = new Array(i); ++n < i; )
    a[n] = e + n * r;
  return a;
}
function tr(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(e);
      break;
    default:
      this.range(t).domain(e);
      break;
  }
  return this;
}
function Qr(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1: {
      typeof e == "function" ? this.interpolator(e) : this.range(e);
      break;
    }
    default: {
      this.domain(e), typeof t == "function" ? this.interpolator(t) : this.range(t);
      break;
    }
  }
  return this;
}
const Xu = Symbol("implicit");
function id() {
  var e = new Np(), t = [], r = [], n = Xu;
  function i(a) {
    let o = e.get(a);
    if (o === void 0) {
      if (n !== Xu) return n;
      e.set(a, o = t.push(a) - 1);
    }
    return r[o % r.length];
  }
  return i.domain = function(a) {
    if (!arguments.length) return t.slice();
    t = [], e = new Np();
    for (const o of a)
      e.has(o) || e.set(o, t.push(o) - 1);
    return i;
  }, i.range = function(a) {
    return arguments.length ? (r = Array.from(a), i) : r.slice();
  }, i.unknown = function(a) {
    return arguments.length ? (n = a, i) : n;
  }, i.copy = function() {
    return id(t, r).unknown(n);
  }, tr.apply(i, arguments), i;
}
function ad() {
  var e = id().unknown(void 0), t = e.domain, r = e.range, n = 0, i = 1, a, o, s = !1, l = 0, u = 0, c = 0.5;
  delete e.unknown;
  function d() {
    var f = t().length, h = i < n, p = h ? i : n, v = h ? n : i;
    a = (v - p) / Math.max(1, f - l + u * 2), s && (a = Math.floor(a)), p += (v - p - a * (f - l)) * c, o = a * (1 - l), s && (p = Math.round(p), o = Math.round(o));
    var m = o$(f).map(function(y) {
      return p + a * y;
    });
    return r(h ? m.reverse() : m);
  }
  return e.domain = function(f) {
    return arguments.length ? (t(f), d()) : t();
  }, e.range = function(f) {
    return arguments.length ? ([n, i] = f, n = +n, i = +i, d()) : [n, i];
  }, e.rangeRound = function(f) {
    return [n, i] = f, n = +n, i = +i, s = !0, d();
  }, e.bandwidth = function() {
    return o;
  }, e.step = function() {
    return a;
  }, e.round = function(f) {
    return arguments.length ? (s = !!f, d()) : s;
  }, e.padding = function(f) {
    return arguments.length ? (l = Math.min(1, u = +f), d()) : l;
  }, e.paddingInner = function(f) {
    return arguments.length ? (l = Math.min(1, f), d()) : l;
  }, e.paddingOuter = function(f) {
    return arguments.length ? (u = +f, d()) : u;
  }, e.align = function(f) {
    return arguments.length ? (c = Math.max(0, Math.min(1, f)), d()) : c;
  }, e.copy = function() {
    return ad(t(), [n, i]).round(s).paddingInner(l).paddingOuter(u).align(c);
  }, tr.apply(d(), arguments);
}
function Z_(e) {
  var t = e.copy;
  return e.padding = e.paddingOuter, delete e.paddingInner, delete e.paddingOuter, e.copy = function() {
    return Z_(t());
  }, e;
}
function s$() {
  return Z_(ad.apply(null, arguments).paddingInner(1));
}
function od(e, t, r) {
  e.prototype = t.prototype = r, r.constructor = e;
}
function Q_(e, t) {
  var r = Object.create(e.prototype);
  for (var n in t) r[n] = t[n];
  return r;
}
function Ta() {
}
var ua = 0.7, Yo = 1 / ua, pi = "\\s*([+-]?\\d+)\\s*", ca = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Er = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", l$ = /^#([0-9a-f]{3,8})$/, u$ = new RegExp(`^rgb\\(${pi},${pi},${pi}\\)$`), c$ = new RegExp(`^rgb\\(${Er},${Er},${Er}\\)$`), d$ = new RegExp(`^rgba\\(${pi},${pi},${pi},${ca}\\)$`), f$ = new RegExp(`^rgba\\(${Er},${Er},${Er},${ca}\\)$`), h$ = new RegExp(`^hsl\\(${ca},${Er},${Er}\\)$`), p$ = new RegExp(`^hsla\\(${ca},${Er},${Er},${ca}\\)$`), Bp = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
od(Ta, da, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: zp,
  // Deprecated! Use color.formatHex.
  formatHex: zp,
  formatHex8: m$,
  formatHsl: v$,
  formatRgb: Fp,
  toString: Fp
});
function zp() {
  return this.rgb().formatHex();
}
function m$() {
  return this.rgb().formatHex8();
}
function v$() {
  return J_(this).formatHsl();
}
function Fp() {
  return this.rgb().formatRgb();
}
function da(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = l$.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? Wp(t) : r === 3 ? new Mt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? io(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? io(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = u$.exec(e)) ? new Mt(t[1], t[2], t[3], 1) : (t = c$.exec(e)) ? new Mt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = d$.exec(e)) ? io(t[1], t[2], t[3], t[4]) : (t = f$.exec(e)) ? io(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = h$.exec(e)) ? Gp(t[1], t[2] / 100, t[3] / 100, 1) : (t = p$.exec(e)) ? Gp(t[1], t[2] / 100, t[3] / 100, t[4]) : Bp.hasOwnProperty(e) ? Wp(Bp[e]) : e === "transparent" ? new Mt(NaN, NaN, NaN, 0) : null;
}
function Wp(e) {
  return new Mt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function io(e, t, r, n) {
  return n <= 0 && (e = t = r = NaN), new Mt(e, t, r, n);
}
function y$(e) {
  return e instanceof Ta || (e = da(e)), e ? (e = e.rgb(), new Mt(e.r, e.g, e.b, e.opacity)) : new Mt();
}
function Zu(e, t, r, n) {
  return arguments.length === 1 ? y$(e) : new Mt(e, t, r, n ?? 1);
}
function Mt(e, t, r, n) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +n;
}
od(Mt, Zu, Q_(Ta, {
  brighter(e) {
    return e = e == null ? Yo : Math.pow(Yo, e), new Mt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ua : Math.pow(ua, e), new Mt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Mt(Fn(this.r), Fn(this.g), Fn(this.b), Uo(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Kp,
  // Deprecated! Use color.formatHex.
  formatHex: Kp,
  formatHex8: g$,
  formatRgb: Vp,
  toString: Vp
}));
function Kp() {
  return `#${$n(this.r)}${$n(this.g)}${$n(this.b)}`;
}
function g$() {
  return `#${$n(this.r)}${$n(this.g)}${$n(this.b)}${$n((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Vp() {
  const e = Uo(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Fn(this.r)}, ${Fn(this.g)}, ${Fn(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Uo(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Fn(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function $n(e) {
  return e = Fn(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Gp(e, t, r, n) {
  return n <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new ar(e, t, r, n);
}
function J_(e) {
  if (e instanceof ar) return new ar(e.h, e.s, e.l, e.opacity);
  if (e instanceof Ta || (e = da(e)), !e) return new ar();
  if (e instanceof ar) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, n = e.b / 255, i = Math.min(t, r, n), a = Math.max(t, r, n), o = NaN, s = a - i, l = (a + i) / 2;
  return s ? (t === a ? o = (r - n) / s + (r < n) * 6 : r === a ? o = (n - t) / s + 2 : o = (t - r) / s + 4, s /= l < 0.5 ? a + i : 2 - a - i, o *= 60) : s = l > 0 && l < 1 ? 0 : o, new ar(o, s, l, e.opacity);
}
function _$(e, t, r, n) {
  return arguments.length === 1 ? J_(e) : new ar(e, t, r, n ?? 1);
}
function ar(e, t, r, n) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +n;
}
od(ar, _$, Q_(Ta, {
  brighter(e) {
    return e = e == null ? Yo : Math.pow(Yo, e), new ar(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ua : Math.pow(ua, e), new ar(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, n = r + (r < 0.5 ? r : 1 - r) * t, i = 2 * r - n;
    return new Mt(
      Gl(e >= 240 ? e - 240 : e + 120, i, n),
      Gl(e, i, n),
      Gl(e < 120 ? e + 240 : e - 120, i, n),
      this.opacity
    );
  },
  clamp() {
    return new ar(Hp(this.h), ao(this.s), ao(this.l), Uo(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Uo(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Hp(this.h)}, ${ao(this.s) * 100}%, ${ao(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Hp(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function ao(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Gl(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const sd = (e) => () => e;
function b$(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function w$(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(n) {
    return Math.pow(e + n * t, r);
  };
}
function x$(e) {
  return (e = +e) == 1 ? eb : function(t, r) {
    return r - t ? w$(t, r, e) : sd(isNaN(t) ? r : t);
  };
}
function eb(e, t) {
  var r = t - e;
  return r ? b$(e, r) : sd(isNaN(e) ? t : e);
}
const Yp = function e(t) {
  var r = x$(t);
  function n(i, a) {
    var o = r((i = Zu(i)).r, (a = Zu(a)).r), s = r(i.g, a.g), l = r(i.b, a.b), u = eb(i.opacity, a.opacity);
    return function(c) {
      return i.r = o(c), i.g = s(c), i.b = l(c), i.opacity = u(c), i + "";
    };
  }
  return n.gamma = e, n;
}(1);
function O$(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, n = t.slice(), i;
  return function(a) {
    for (i = 0; i < r; ++i) n[i] = e[i] * (1 - a) + t[i] * a;
    return n;
  };
}
function P$(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function E$(e, t) {
  var r = t ? t.length : 0, n = e ? Math.min(r, e.length) : 0, i = new Array(n), a = new Array(r), o;
  for (o = 0; o < n; ++o) i[o] = Si(e[o], t[o]);
  for (; o < r; ++o) a[o] = t[o];
  return function(s) {
    for (o = 0; o < n; ++o) a[o] = i[o](s);
    return a;
  };
}
function A$(e, t) {
  var r = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(n) {
    return r.setTime(e * (1 - n) + t * n), r;
  };
}
function qo(e, t) {
  return e = +e, t = +t, function(r) {
    return e * (1 - r) + t * r;
  };
}
function S$(e, t) {
  var r = {}, n = {}, i;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (i in t)
    i in e ? r[i] = Si(e[i], t[i]) : n[i] = t[i];
  return function(a) {
    for (i in r) n[i] = r[i](a);
    return n;
  };
}
var Qu = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Hl = new RegExp(Qu.source, "g");
function j$(e) {
  return function() {
    return e;
  };
}
function k$(e) {
  return function(t) {
    return e(t) + "";
  };
}
function T$(e, t) {
  var r = Qu.lastIndex = Hl.lastIndex = 0, n, i, a, o = -1, s = [], l = [];
  for (e = e + "", t = t + ""; (n = Qu.exec(e)) && (i = Hl.exec(t)); )
    (a = i.index) > r && (a = t.slice(r, a), s[o] ? s[o] += a : s[++o] = a), (n = n[0]) === (i = i[0]) ? s[o] ? s[o] += i : s[++o] = i : (s[++o] = null, l.push({ i: o, x: qo(n, i) })), r = Hl.lastIndex;
  return r < t.length && (a = t.slice(r), s[o] ? s[o] += a : s[++o] = a), s.length < 2 ? l[0] ? k$(l[0].x) : j$(t) : (t = l.length, function(u) {
    for (var c = 0, d; c < t; ++c) s[(d = l[c]).i] = d.x(u);
    return s.join("");
  });
}
function Si(e, t) {
  var r = typeof t, n;
  return t == null || r === "boolean" ? sd(t) : (r === "number" ? qo : r === "string" ? (n = da(t)) ? (t = n, Yp) : T$ : t instanceof da ? Yp : t instanceof Date ? A$ : P$(t) ? O$ : Array.isArray(t) ? E$ : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? S$ : qo)(e, t);
}
function ld(e, t) {
  return e = +e, t = +t, function(r) {
    return Math.round(e * (1 - r) + t * r);
  };
}
function C$(e, t) {
  t === void 0 && (t = e, e = Si);
  for (var r = 0, n = t.length - 1, i = t[0], a = new Array(n < 0 ? 0 : n); r < n; ) a[r] = e(i, i = t[++r]);
  return function(o) {
    var s = Math.max(0, Math.min(n - 1, Math.floor(o *= n)));
    return a[s](o - s);
  };
}
function D$(e) {
  return function() {
    return e;
  };
}
function Xo(e) {
  return +e;
}
var Up = [0, 1];
function St(e) {
  return e;
}
function Ju(e, t) {
  return (t -= e = +e) ? function(r) {
    return (r - e) / t;
  } : D$(isNaN(t) ? NaN : 0.5);
}
function I$(e, t) {
  var r;
  return e > t && (r = e, e = t, t = r), function(n) {
    return Math.max(e, Math.min(t, n));
  };
}
function M$(e, t, r) {
  var n = e[0], i = e[1], a = t[0], o = t[1];
  return i < n ? (n = Ju(i, n), a = r(o, a)) : (n = Ju(n, i), a = r(a, o)), function(s) {
    return a(n(s));
  };
}
function N$(e, t, r) {
  var n = Math.min(e.length, t.length) - 1, i = new Array(n), a = new Array(n), o = -1;
  for (e[n] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++o < n; )
    i[o] = Ju(e[o], e[o + 1]), a[o] = r(t[o], t[o + 1]);
  return function(s) {
    var l = ka(e, s, 1, n) - 1;
    return a[l](i[l](s));
  };
}
function Ca(e, t) {
  return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
}
function Gs() {
  var e = Up, t = Up, r = Si, n, i, a, o = St, s, l, u;
  function c() {
    var f = Math.min(e.length, t.length);
    return o !== St && (o = I$(e[0], e[f - 1])), s = f > 2 ? N$ : M$, l = u = null, d;
  }
  function d(f) {
    return f == null || isNaN(f = +f) ? a : (l || (l = s(e.map(n), t, r)))(n(o(f)));
  }
  return d.invert = function(f) {
    return o(i((u || (u = s(t, e.map(n), qo)))(f)));
  }, d.domain = function(f) {
    return arguments.length ? (e = Array.from(f, Xo), c()) : e.slice();
  }, d.range = function(f) {
    return arguments.length ? (t = Array.from(f), c()) : t.slice();
  }, d.rangeRound = function(f) {
    return t = Array.from(f), r = ld, c();
  }, d.clamp = function(f) {
    return arguments.length ? (o = f ? !0 : St, c()) : o !== St;
  }, d.interpolate = function(f) {
    return arguments.length ? (r = f, c()) : r;
  }, d.unknown = function(f) {
    return arguments.length ? (a = f, d) : a;
  }, function(f, h) {
    return n = f, i = h, c();
  };
}
function ud() {
  return Gs()(St, St);
}
function $$(e) {
  return Math.abs(e = Math.round(e)) >= 1e21 ? e.toLocaleString("en").replace(/,/g, "") : e.toString(10);
}
function Zo(e, t) {
  if (!isFinite(e) || e === 0) return null;
  var r = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e"), n = e.slice(0, r);
  return [
    n.length > 1 ? n[0] + n.slice(2) : n,
    +e.slice(r + 1)
  ];
}
function _i(e) {
  return e = Zo(Math.abs(e)), e ? e[1] : NaN;
}
function L$(e, t) {
  return function(r, n) {
    for (var i = r.length, a = [], o = 0, s = e[0], l = 0; i > 0 && s > 0 && (l + s + 1 > n && (s = Math.max(1, n - l)), a.push(r.substring(i -= s, i + s)), !((l += s + 1) > n)); )
      s = e[o = (o + 1) % e.length];
    return a.reverse().join(t);
  };
}
function R$(e) {
  return function(t) {
    return t.replace(/[0-9]/g, function(r) {
      return e[+r];
    });
  };
}
var B$ = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function fa(e) {
  if (!(t = B$.exec(e))) throw new Error("invalid format: " + e);
  var t;
  return new cd({
    fill: t[1],
    align: t[2],
    sign: t[3],
    symbol: t[4],
    zero: t[5],
    width: t[6],
    comma: t[7],
    precision: t[8] && t[8].slice(1),
    trim: t[9],
    type: t[10]
  });
}
fa.prototype = cd.prototype;
function cd(e) {
  this.fill = e.fill === void 0 ? " " : e.fill + "", this.align = e.align === void 0 ? ">" : e.align + "", this.sign = e.sign === void 0 ? "-" : e.sign + "", this.symbol = e.symbol === void 0 ? "" : e.symbol + "", this.zero = !!e.zero, this.width = e.width === void 0 ? void 0 : +e.width, this.comma = !!e.comma, this.precision = e.precision === void 0 ? void 0 : +e.precision, this.trim = !!e.trim, this.type = e.type === void 0 ? "" : e.type + "";
}
cd.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function z$(e) {
  e: for (var t = e.length, r = 1, n = -1, i; r < t; ++r)
    switch (e[r]) {
      case ".":
        n = i = r;
        break;
      case "0":
        n === 0 && (n = r), i = r;
        break;
      default:
        if (!+e[r]) break e;
        n > 0 && (n = 0);
        break;
    }
  return n > 0 ? e.slice(0, n) + e.slice(i + 1) : e;
}
var Qo;
function F$(e, t) {
  var r = Zo(e, t);
  if (!r) return Qo = void 0, e.toPrecision(t);
  var n = r[0], i = r[1], a = i - (Qo = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, o = n.length;
  return a === o ? n : a > o ? n + new Array(a - o + 1).join("0") : a > 0 ? n.slice(0, a) + "." + n.slice(a) : "0." + new Array(1 - a).join("0") + Zo(e, Math.max(0, t + a - 1))[0];
}
function qp(e, t) {
  var r = Zo(e, t);
  if (!r) return e + "";
  var n = r[0], i = r[1];
  return i < 0 ? "0." + new Array(-i).join("0") + n : n.length > i + 1 ? n.slice(0, i + 1) + "." + n.slice(i + 1) : n + new Array(i - n.length + 2).join("0");
}
const Xp = {
  "%": (e, t) => (e * 100).toFixed(t),
  b: (e) => Math.round(e).toString(2),
  c: (e) => e + "",
  d: $$,
  e: (e, t) => e.toExponential(t),
  f: (e, t) => e.toFixed(t),
  g: (e, t) => e.toPrecision(t),
  o: (e) => Math.round(e).toString(8),
  p: (e, t) => qp(e * 100, t),
  r: qp,
  s: F$,
  X: (e) => Math.round(e).toString(16).toUpperCase(),
  x: (e) => Math.round(e).toString(16)
};
function Zp(e) {
  return e;
}
var Qp = Array.prototype.map, Jp = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function W$(e) {
  var t = e.grouping === void 0 || e.thousands === void 0 ? Zp : L$(Qp.call(e.grouping, Number), e.thousands + ""), r = e.currency === void 0 ? "" : e.currency[0] + "", n = e.currency === void 0 ? "" : e.currency[1] + "", i = e.decimal === void 0 ? "." : e.decimal + "", a = e.numerals === void 0 ? Zp : R$(Qp.call(e.numerals, String)), o = e.percent === void 0 ? "%" : e.percent + "", s = e.minus === void 0 ? "−" : e.minus + "", l = e.nan === void 0 ? "NaN" : e.nan + "";
  function u(d, f) {
    d = fa(d);
    var h = d.fill, p = d.align, v = d.sign, m = d.symbol, y = d.zero, _ = d.width, O = d.comma, b = d.precision, x = d.trim, w = d.type;
    w === "n" ? (O = !0, w = "g") : Xp[w] || (b === void 0 && (b = 12), x = !0, w = "g"), (y || h === "0" && p === "=") && (y = !0, h = "0", p = "=");
    var E = (f && f.prefix !== void 0 ? f.prefix : "") + (m === "$" ? r : m === "#" && /[boxX]/.test(w) ? "0" + w.toLowerCase() : ""), S = (m === "$" ? n : /[%p]/.test(w) ? o : "") + (f && f.suffix !== void 0 ? f.suffix : ""), k = Xp[w], C = /[defgprs%]/.test(w);
    b = b === void 0 ? 6 : /[gprs]/.test(w) ? Math.max(1, Math.min(21, b)) : Math.max(0, Math.min(20, b));
    function I(j) {
      var M = E, $ = S, z, Y, U;
      if (w === "c")
        $ = k(j) + $, j = "";
      else {
        j = +j;
        var ie = j < 0 || 1 / j < 0;
        if (j = isNaN(j) ? l : k(Math.abs(j), b), x && (j = z$(j)), ie && +j == 0 && v !== "+" && (ie = !1), M = (ie ? v === "(" ? v : s : v === "-" || v === "(" ? "" : v) + M, $ = (w === "s" && !isNaN(j) && Qo !== void 0 ? Jp[8 + Qo / 3] : "") + $ + (ie && v === "(" ? ")" : ""), C) {
          for (z = -1, Y = j.length; ++z < Y; )
            if (U = j.charCodeAt(z), 48 > U || U > 57) {
              $ = (U === 46 ? i + j.slice(z + 1) : j.slice(z)) + $, j = j.slice(0, z);
              break;
            }
        }
      }
      O && !y && (j = t(j, 1 / 0));
      var q = M.length + j.length + $.length, R = q < _ ? new Array(_ - q + 1).join(h) : "";
      switch (O && y && (j = t(R + j, R.length ? _ - $.length : 1 / 0), R = ""), p) {
        case "<":
          j = M + j + $ + R;
          break;
        case "=":
          j = M + R + j + $;
          break;
        case "^":
          j = R.slice(0, q = R.length >> 1) + M + j + $ + R.slice(q);
          break;
        default:
          j = R + M + j + $;
          break;
      }
      return a(j);
    }
    return I.toString = function() {
      return d + "";
    }, I;
  }
  function c(d, f) {
    var h = Math.max(-8, Math.min(8, Math.floor(_i(f) / 3))) * 3, p = Math.pow(10, -h), v = u((d = fa(d), d.type = "f", d), { suffix: Jp[8 + h / 3] });
    return function(m) {
      return v(p * m);
    };
  }
  return {
    format: u,
    formatPrefix: c
  };
}
var oo, dd, tb;
K$({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function K$(e) {
  return oo = W$(e), dd = oo.format, tb = oo.formatPrefix, oo;
}
function V$(e) {
  return Math.max(0, -_i(Math.abs(e)));
}
function G$(e, t) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(_i(t) / 3))) * 3 - _i(Math.abs(e)));
}
function H$(e, t) {
  return e = Math.abs(e), t = Math.abs(t) - e, Math.max(0, _i(t) - _i(e)) + 1;
}
function rb(e, t, r, n) {
  var i = qu(e, t, r), a;
  switch (n = fa(n ?? ",f"), n.type) {
    case "s": {
      var o = Math.max(Math.abs(e), Math.abs(t));
      return n.precision == null && !isNaN(a = G$(i, o)) && (n.precision = a), tb(n, o);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      n.precision == null && !isNaN(a = H$(i, Math.max(Math.abs(e), Math.abs(t)))) && (n.precision = a - (n.type === "e"));
      break;
    }
    case "f":
    case "%": {
      n.precision == null && !isNaN(a = V$(i)) && (n.precision = a - (n.type === "%") * 2);
      break;
    }
  }
  return dd(n);
}
function Pn(e) {
  var t = e.domain;
  return e.ticks = function(r) {
    var n = t();
    return Yu(n[0], n[n.length - 1], r ?? 10);
  }, e.tickFormat = function(r, n) {
    var i = t();
    return rb(i[0], i[i.length - 1], r ?? 10, n);
  }, e.nice = function(r) {
    r == null && (r = 10);
    var n = t(), i = 0, a = n.length - 1, o = n[i], s = n[a], l, u, c = 10;
    for (s < o && (u = o, o = s, s = u, u = i, i = a, a = u); c-- > 0; ) {
      if (u = Uu(o, s, r), u === l)
        return n[i] = o, n[a] = s, t(n);
      if (u > 0)
        o = Math.floor(o / u) * u, s = Math.ceil(s / u) * u;
      else if (u < 0)
        o = Math.ceil(o * u) / u, s = Math.floor(s * u) / u;
      else
        break;
      l = u;
    }
    return e;
  }, e;
}
function nb() {
  var e = ud();
  return e.copy = function() {
    return Ca(e, nb());
  }, tr.apply(e, arguments), Pn(e);
}
function ib(e) {
  var t;
  function r(n) {
    return n == null || isNaN(n = +n) ? t : n;
  }
  return r.invert = r, r.domain = r.range = function(n) {
    return arguments.length ? (e = Array.from(n, Xo), r) : e.slice();
  }, r.unknown = function(n) {
    return arguments.length ? (t = n, r) : t;
  }, r.copy = function() {
    return ib(e).unknown(t);
  }, e = arguments.length ? Array.from(e, Xo) : [0, 1], Pn(r);
}
function ab(e, t) {
  e = e.slice();
  var r = 0, n = e.length - 1, i = e[r], a = e[n], o;
  return a < i && (o = r, r = n, n = o, o = i, i = a, a = o), e[r] = t.floor(i), e[n] = t.ceil(a), e;
}
function em(e) {
  return Math.log(e);
}
function tm(e) {
  return Math.exp(e);
}
function Y$(e) {
  return -Math.log(-e);
}
function U$(e) {
  return -Math.exp(-e);
}
function q$(e) {
  return isFinite(e) ? +("1e" + e) : e < 0 ? 0 : e;
}
function X$(e) {
  return e === 10 ? q$ : e === Math.E ? Math.exp : (t) => Math.pow(e, t);
}
function Z$(e) {
  return e === Math.E ? Math.log : e === 10 && Math.log10 || e === 2 && Math.log2 || (e = Math.log(e), (t) => Math.log(t) / e);
}
function rm(e) {
  return (t, r) => -e(-t, r);
}
function fd(e) {
  const t = e(em, tm), r = t.domain;
  let n = 10, i, a;
  function o() {
    return i = Z$(n), a = X$(n), r()[0] < 0 ? (i = rm(i), a = rm(a), e(Y$, U$)) : e(em, tm), t;
  }
  return t.base = function(s) {
    return arguments.length ? (n = +s, o()) : n;
  }, t.domain = function(s) {
    return arguments.length ? (r(s), o()) : r();
  }, t.ticks = (s) => {
    const l = r();
    let u = l[0], c = l[l.length - 1];
    const d = c < u;
    d && ([u, c] = [c, u]);
    let f = i(u), h = i(c), p, v;
    const m = s == null ? 10 : +s;
    let y = [];
    if (!(n % 1) && h - f < m) {
      if (f = Math.floor(f), h = Math.ceil(h), u > 0) {
        for (; f <= h; ++f)
          for (p = 1; p < n; ++p)
            if (v = f < 0 ? p / a(-f) : p * a(f), !(v < u)) {
              if (v > c) break;
              y.push(v);
            }
      } else for (; f <= h; ++f)
        for (p = n - 1; p >= 1; --p)
          if (v = f > 0 ? p / a(-f) : p * a(f), !(v < u)) {
            if (v > c) break;
            y.push(v);
          }
      y.length * 2 < m && (y = Yu(u, c, m));
    } else
      y = Yu(f, h, Math.min(h - f, m)).map(a);
    return d ? y.reverse() : y;
  }, t.tickFormat = (s, l) => {
    if (s == null && (s = 10), l == null && (l = n === 10 ? "s" : ","), typeof l != "function" && (!(n % 1) && (l = fa(l)).precision == null && (l.trim = !0), l = dd(l)), s === 1 / 0) return l;
    const u = Math.max(1, n * s / t.ticks().length);
    return (c) => {
      let d = c / a(Math.round(i(c)));
      return d * n < n - 0.5 && (d *= n), d <= u ? l(c) : "";
    };
  }, t.nice = () => r(ab(r(), {
    floor: (s) => a(Math.floor(i(s))),
    ceil: (s) => a(Math.ceil(i(s)))
  })), t;
}
function ob() {
  const e = fd(Gs()).domain([1, 10]);
  return e.copy = () => Ca(e, ob()).base(e.base()), tr.apply(e, arguments), e;
}
function nm(e) {
  return function(t) {
    return Math.sign(t) * Math.log1p(Math.abs(t / e));
  };
}
function im(e) {
  return function(t) {
    return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
  };
}
function hd(e) {
  var t = 1, r = e(nm(t), im(t));
  return r.constant = function(n) {
    return arguments.length ? e(nm(t = +n), im(t)) : t;
  }, Pn(r);
}
function sb() {
  var e = hd(Gs());
  return e.copy = function() {
    return Ca(e, sb()).constant(e.constant());
  }, tr.apply(e, arguments);
}
function am(e) {
  return function(t) {
    return t < 0 ? -Math.pow(-t, e) : Math.pow(t, e);
  };
}
function Q$(e) {
  return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function J$(e) {
  return e < 0 ? -e * e : e * e;
}
function pd(e) {
  var t = e(St, St), r = 1;
  function n() {
    return r === 1 ? e(St, St) : r === 0.5 ? e(Q$, J$) : e(am(r), am(1 / r));
  }
  return t.exponent = function(i) {
    return arguments.length ? (r = +i, n()) : r;
  }, Pn(t);
}
function md() {
  var e = pd(Gs());
  return e.copy = function() {
    return Ca(e, md()).exponent(e.exponent());
  }, tr.apply(e, arguments), e;
}
function eL() {
  return md.apply(null, arguments).exponent(0.5);
}
function om(e) {
  return Math.sign(e) * e * e;
}
function tL(e) {
  return Math.sign(e) * Math.sqrt(Math.abs(e));
}
function lb() {
  var e = ud(), t = [0, 1], r = !1, n;
  function i(a) {
    var o = tL(e(a));
    return isNaN(o) ? n : r ? Math.round(o) : o;
  }
  return i.invert = function(a) {
    return e.invert(om(a));
  }, i.domain = function(a) {
    return arguments.length ? (e.domain(a), i) : e.domain();
  }, i.range = function(a) {
    return arguments.length ? (e.range((t = Array.from(a, Xo)).map(om)), i) : t.slice();
  }, i.rangeRound = function(a) {
    return i.range(a).round(!0);
  }, i.round = function(a) {
    return arguments.length ? (r = !!a, i) : r;
  }, i.clamp = function(a) {
    return arguments.length ? (e.clamp(a), i) : e.clamp();
  }, i.unknown = function(a) {
    return arguments.length ? (n = a, i) : n;
  }, i.copy = function() {
    return lb(e.domain(), t).round(r).clamp(e.clamp()).unknown(n);
  }, tr.apply(i, arguments), Pn(i);
}
function ub() {
  var e = [], t = [], r = [], n;
  function i() {
    var o = 0, s = Math.max(1, t.length);
    for (r = new Array(s - 1); ++o < s; ) r[o - 1] = a$(e, o / s);
    return a;
  }
  function a(o) {
    return o == null || isNaN(o = +o) ? n : t[ka(r, o)];
  }
  return a.invertExtent = function(o) {
    var s = t.indexOf(o);
    return s < 0 ? [NaN, NaN] : [
      s > 0 ? r[s - 1] : e[0],
      s < r.length ? r[s] : e[e.length - 1]
    ];
  }, a.domain = function(o) {
    if (!arguments.length) return e.slice();
    e = [];
    for (let s of o) s != null && !isNaN(s = +s) && e.push(s);
    return e.sort(hn), i();
  }, a.range = function(o) {
    return arguments.length ? (t = Array.from(o), i()) : t.slice();
  }, a.unknown = function(o) {
    return arguments.length ? (n = o, a) : n;
  }, a.quantiles = function() {
    return r.slice();
  }, a.copy = function() {
    return ub().domain(e).range(t).unknown(n);
  }, tr.apply(a, arguments);
}
function cb() {
  var e = 0, t = 1, r = 1, n = [0.5], i = [0, 1], a;
  function o(l) {
    return l != null && l <= l ? i[ka(n, l, 0, r)] : a;
  }
  function s() {
    var l = -1;
    for (n = new Array(r); ++l < r; ) n[l] = ((l + 1) * t - (l - r) * e) / (r + 1);
    return o;
  }
  return o.domain = function(l) {
    return arguments.length ? ([e, t] = l, e = +e, t = +t, s()) : [e, t];
  }, o.range = function(l) {
    return arguments.length ? (r = (i = Array.from(l)).length - 1, s()) : i.slice();
  }, o.invertExtent = function(l) {
    var u = i.indexOf(l);
    return u < 0 ? [NaN, NaN] : u < 1 ? [e, n[0]] : u >= r ? [n[r - 1], t] : [n[u - 1], n[u]];
  }, o.unknown = function(l) {
    return arguments.length && (a = l), o;
  }, o.thresholds = function() {
    return n.slice();
  }, o.copy = function() {
    return cb().domain([e, t]).range(i).unknown(a);
  }, tr.apply(Pn(o), arguments);
}
function db() {
  var e = [0.5], t = [0, 1], r, n = 1;
  function i(a) {
    return a != null && a <= a ? t[ka(e, a, 0, n)] : r;
  }
  return i.domain = function(a) {
    return arguments.length ? (e = Array.from(a), n = Math.min(e.length, t.length - 1), i) : e.slice();
  }, i.range = function(a) {
    return arguments.length ? (t = Array.from(a), n = Math.min(e.length, t.length - 1), i) : t.slice();
  }, i.invertExtent = function(a) {
    var o = t.indexOf(a);
    return [e[o - 1], e[o]];
  }, i.unknown = function(a) {
    return arguments.length ? (r = a, i) : r;
  }, i.copy = function() {
    return db().domain(e).range(t).unknown(r);
  }, tr.apply(i, arguments);
}
const Yl = /* @__PURE__ */ new Date(), Ul = /* @__PURE__ */ new Date();
function ot(e, t, r, n) {
  function i(a) {
    return e(a = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+a)), a;
  }
  return i.floor = (a) => (e(a = /* @__PURE__ */ new Date(+a)), a), i.ceil = (a) => (e(a = new Date(a - 1)), t(a, 1), e(a), a), i.round = (a) => {
    const o = i(a), s = i.ceil(a);
    return a - o < s - a ? o : s;
  }, i.offset = (a, o) => (t(a = /* @__PURE__ */ new Date(+a), o == null ? 1 : Math.floor(o)), a), i.range = (a, o, s) => {
    const l = [];
    if (a = i.ceil(a), s = s == null ? 1 : Math.floor(s), !(a < o) || !(s > 0)) return l;
    let u;
    do
      l.push(u = /* @__PURE__ */ new Date(+a)), t(a, s), e(a);
    while (u < a && a < o);
    return l;
  }, i.filter = (a) => ot((o) => {
    if (o >= o) for (; e(o), !a(o); ) o.setTime(o - 1);
  }, (o, s) => {
    if (o >= o)
      if (s < 0) for (; ++s <= 0; )
        for (; t(o, -1), !a(o); )
          ;
      else for (; --s >= 0; )
        for (; t(o, 1), !a(o); )
          ;
  }), r && (i.count = (a, o) => (Yl.setTime(+a), Ul.setTime(+o), e(Yl), e(Ul), Math.floor(r(Yl, Ul))), i.every = (a) => (a = Math.floor(a), !isFinite(a) || !(a > 0) ? null : a > 1 ? i.filter(n ? (o) => n(o) % a === 0 : (o) => i.count(0, o) % a === 0) : i)), i;
}
const Jo = ot(() => {
}, (e, t) => {
  e.setTime(+e + t);
}, (e, t) => t - e);
Jo.every = (e) => (e = Math.floor(e), !isFinite(e) || !(e > 0) ? null : e > 1 ? ot((t) => {
  t.setTime(Math.floor(t / e) * e);
}, (t, r) => {
  t.setTime(+t + r * e);
}, (t, r) => (r - t) / e) : Jo);
Jo.range;
const Rr = 1e3, Qt = Rr * 60, Br = Qt * 60, Vr = Br * 24, vd = Vr * 7, sm = Vr * 30, ql = Vr * 365, Ln = ot((e) => {
  e.setTime(e - e.getMilliseconds());
}, (e, t) => {
  e.setTime(+e + t * Rr);
}, (e, t) => (t - e) / Rr, (e) => e.getUTCSeconds());
Ln.range;
const yd = ot((e) => {
  e.setTime(e - e.getMilliseconds() - e.getSeconds() * Rr);
}, (e, t) => {
  e.setTime(+e + t * Qt);
}, (e, t) => (t - e) / Qt, (e) => e.getMinutes());
yd.range;
const gd = ot((e) => {
  e.setUTCSeconds(0, 0);
}, (e, t) => {
  e.setTime(+e + t * Qt);
}, (e, t) => (t - e) / Qt, (e) => e.getUTCMinutes());
gd.range;
const _d = ot((e) => {
  e.setTime(e - e.getMilliseconds() - e.getSeconds() * Rr - e.getMinutes() * Qt);
}, (e, t) => {
  e.setTime(+e + t * Br);
}, (e, t) => (t - e) / Br, (e) => e.getHours());
_d.range;
const bd = ot((e) => {
  e.setUTCMinutes(0, 0, 0);
}, (e, t) => {
  e.setTime(+e + t * Br);
}, (e, t) => (t - e) / Br, (e) => e.getUTCHours());
bd.range;
const Da = ot(
  (e) => e.setHours(0, 0, 0, 0),
  (e, t) => e.setDate(e.getDate() + t),
  (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * Qt) / Vr,
  (e) => e.getDate() - 1
);
Da.range;
const Hs = ot((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / Vr, (e) => e.getUTCDate() - 1);
Hs.range;
const fb = ot((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / Vr, (e) => Math.floor(e / Vr));
fb.range;
function Jn(e) {
  return ot((t) => {
    t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0);
  }, (t, r) => {
    t.setDate(t.getDate() + r * 7);
  }, (t, r) => (r - t - (r.getTimezoneOffset() - t.getTimezoneOffset()) * Qt) / vd);
}
const Ys = Jn(0), es = Jn(1), rL = Jn(2), nL = Jn(3), bi = Jn(4), iL = Jn(5), aL = Jn(6);
Ys.range;
es.range;
rL.range;
nL.range;
bi.range;
iL.range;
aL.range;
function ei(e) {
  return ot((t) => {
    t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0);
  }, (t, r) => {
    t.setUTCDate(t.getUTCDate() + r * 7);
  }, (t, r) => (r - t) / vd);
}
const Us = ei(0), ts = ei(1), oL = ei(2), sL = ei(3), wi = ei(4), lL = ei(5), uL = ei(6);
Us.range;
ts.range;
oL.range;
sL.range;
wi.range;
lL.range;
uL.range;
const wd = ot((e) => {
  e.setDate(1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
  e.setMonth(e.getMonth() + t);
}, (e, t) => t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12, (e) => e.getMonth());
wd.range;
const xd = ot((e) => {
  e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCMonth(e.getUTCMonth() + t);
}, (e, t) => t.getUTCMonth() - e.getUTCMonth() + (t.getUTCFullYear() - e.getUTCFullYear()) * 12, (e) => e.getUTCMonth());
xd.range;
const Gr = ot((e) => {
  e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
  e.setFullYear(e.getFullYear() + t);
}, (e, t) => t.getFullYear() - e.getFullYear(), (e) => e.getFullYear());
Gr.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : ot((t) => {
  t.setFullYear(Math.floor(t.getFullYear() / e) * e), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
}, (t, r) => {
  t.setFullYear(t.getFullYear() + r * e);
});
Gr.range;
const Hr = ot((e) => {
  e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCFullYear(e.getUTCFullYear() + t);
}, (e, t) => t.getUTCFullYear() - e.getUTCFullYear(), (e) => e.getUTCFullYear());
Hr.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : ot((t) => {
  t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
}, (t, r) => {
  t.setUTCFullYear(t.getUTCFullYear() + r * e);
});
Hr.range;
function hb(e, t, r, n, i, a) {
  const o = [
    [Ln, 1, Rr],
    [Ln, 5, 5 * Rr],
    [Ln, 15, 15 * Rr],
    [Ln, 30, 30 * Rr],
    [a, 1, Qt],
    [a, 5, 5 * Qt],
    [a, 15, 15 * Qt],
    [a, 30, 30 * Qt],
    [i, 1, Br],
    [i, 3, 3 * Br],
    [i, 6, 6 * Br],
    [i, 12, 12 * Br],
    [n, 1, Vr],
    [n, 2, 2 * Vr],
    [r, 1, vd],
    [t, 1, sm],
    [t, 3, 3 * sm],
    [e, 1, ql]
  ];
  function s(u, c, d) {
    const f = c < u;
    f && ([u, c] = [c, u]);
    const h = d && typeof d.range == "function" ? d : l(u, c, d), p = h ? h.range(u, +c + 1) : [];
    return f ? p.reverse() : p;
  }
  function l(u, c, d) {
    const f = Math.abs(c - u) / d, h = nd(([, , m]) => m).right(o, f);
    if (h === o.length) return e.every(qu(u / ql, c / ql, d));
    if (h === 0) return Jo.every(Math.max(qu(u, c, d), 1));
    const [p, v] = o[f / o[h - 1][2] < o[h][2] / f ? h - 1 : h];
    return p.every(v);
  }
  return [s, l];
}
const [cL, dL] = hb(Hr, xd, Us, fb, bd, gd), [fL, hL] = hb(Gr, wd, Ys, Da, _d, yd);
function Xl(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
    return t.setFullYear(e.y), t;
  }
  return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function Zl(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
    return t.setUTCFullYear(e.y), t;
  }
  return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function Yi(e, t, r) {
  return { y: e, m: t, d: r, H: 0, M: 0, S: 0, L: 0 };
}
function pL(e) {
  var t = e.dateTime, r = e.date, n = e.time, i = e.periods, a = e.days, o = e.shortDays, s = e.months, l = e.shortMonths, u = Ui(i), c = qi(i), d = Ui(a), f = qi(a), h = Ui(o), p = qi(o), v = Ui(s), m = qi(s), y = Ui(l), _ = qi(l), O = {
    a: U,
    A: ie,
    b: q,
    B: R,
    c: null,
    d: hm,
    e: hm,
    f: LL,
    g: YL,
    G: qL,
    H: ML,
    I: NL,
    j: $L,
    L: pb,
    m: RL,
    M: BL,
    p: J,
    q: ae,
    Q: vm,
    s: ym,
    S: zL,
    u: FL,
    U: WL,
    V: KL,
    w: VL,
    W: GL,
    x: null,
    X: null,
    y: HL,
    Y: UL,
    Z: XL,
    "%": mm
  }, b = {
    a: be,
    A: Be,
    b: $t,
    B: Lt,
    c: null,
    d: pm,
    e: pm,
    f: eR,
    g: cR,
    G: fR,
    H: ZL,
    I: QL,
    j: JL,
    L: vb,
    m: tR,
    M: rR,
    p: Ae,
    q: Vt,
    Q: vm,
    s: ym,
    S: nR,
    u: iR,
    U: aR,
    V: oR,
    w: sR,
    W: lR,
    x: null,
    X: null,
    y: uR,
    Y: dR,
    Z: hR,
    "%": mm
  }, x = {
    a: C,
    A: I,
    b: j,
    B: M,
    c: $,
    d: dm,
    e: dm,
    f: TL,
    g: cm,
    G: um,
    H: fm,
    I: fm,
    j: AL,
    L: kL,
    m: EL,
    M: SL,
    p: k,
    q: PL,
    Q: DL,
    s: IL,
    S: jL,
    u: _L,
    U: bL,
    V: wL,
    w: gL,
    W: xL,
    x: z,
    X: Y,
    y: cm,
    Y: um,
    Z: OL,
    "%": CL
  };
  O.x = w(r, O), O.X = w(n, O), O.c = w(t, O), b.x = w(r, b), b.X = w(n, b), b.c = w(t, b);
  function w(D, X) {
    return function(ne) {
      var N = [], et = -1, B = 0, ze = D.length, Ce, Rt, $i;
      for (ne instanceof Date || (ne = /* @__PURE__ */ new Date(+ne)); ++et < ze; )
        D.charCodeAt(et) === 37 && (N.push(D.slice(B, et)), (Rt = lm[Ce = D.charAt(++et)]) != null ? Ce = D.charAt(++et) : Rt = Ce === "e" ? " " : "0", ($i = X[Ce]) && (Ce = $i(ne, Rt)), N.push(Ce), B = et + 1);
      return N.push(D.slice(B, et)), N.join("");
    };
  }
  function E(D, X) {
    return function(ne) {
      var N = Yi(1900, void 0, 1), et = S(N, D, ne += "", 0), B, ze;
      if (et != ne.length) return null;
      if ("Q" in N) return new Date(N.Q);
      if ("s" in N) return new Date(N.s * 1e3 + ("L" in N ? N.L : 0));
      if (X && !("Z" in N) && (N.Z = 0), "p" in N && (N.H = N.H % 12 + N.p * 12), N.m === void 0 && (N.m = "q" in N ? N.q : 0), "V" in N) {
        if (N.V < 1 || N.V > 53) return null;
        "w" in N || (N.w = 1), "Z" in N ? (B = Zl(Yi(N.y, 0, 1)), ze = B.getUTCDay(), B = ze > 4 || ze === 0 ? ts.ceil(B) : ts(B), B = Hs.offset(B, (N.V - 1) * 7), N.y = B.getUTCFullYear(), N.m = B.getUTCMonth(), N.d = B.getUTCDate() + (N.w + 6) % 7) : (B = Xl(Yi(N.y, 0, 1)), ze = B.getDay(), B = ze > 4 || ze === 0 ? es.ceil(B) : es(B), B = Da.offset(B, (N.V - 1) * 7), N.y = B.getFullYear(), N.m = B.getMonth(), N.d = B.getDate() + (N.w + 6) % 7);
      } else ("W" in N || "U" in N) && ("w" in N || (N.w = "u" in N ? N.u % 7 : "W" in N ? 1 : 0), ze = "Z" in N ? Zl(Yi(N.y, 0, 1)).getUTCDay() : Xl(Yi(N.y, 0, 1)).getDay(), N.m = 0, N.d = "W" in N ? (N.w + 6) % 7 + N.W * 7 - (ze + 5) % 7 : N.w + N.U * 7 - (ze + 6) % 7);
      return "Z" in N ? (N.H += N.Z / 100 | 0, N.M += N.Z % 100, Zl(N)) : Xl(N);
    };
  }
  function S(D, X, ne, N) {
    for (var et = 0, B = X.length, ze = ne.length, Ce, Rt; et < B; ) {
      if (N >= ze) return -1;
      if (Ce = X.charCodeAt(et++), Ce === 37) {
        if (Ce = X.charAt(et++), Rt = x[Ce in lm ? X.charAt(et++) : Ce], !Rt || (N = Rt(D, ne, N)) < 0) return -1;
      } else if (Ce != ne.charCodeAt(N++))
        return -1;
    }
    return N;
  }
  function k(D, X, ne) {
    var N = u.exec(X.slice(ne));
    return N ? (D.p = c.get(N[0].toLowerCase()), ne + N[0].length) : -1;
  }
  function C(D, X, ne) {
    var N = h.exec(X.slice(ne));
    return N ? (D.w = p.get(N[0].toLowerCase()), ne + N[0].length) : -1;
  }
  function I(D, X, ne) {
    var N = d.exec(X.slice(ne));
    return N ? (D.w = f.get(N[0].toLowerCase()), ne + N[0].length) : -1;
  }
  function j(D, X, ne) {
    var N = y.exec(X.slice(ne));
    return N ? (D.m = _.get(N[0].toLowerCase()), ne + N[0].length) : -1;
  }
  function M(D, X, ne) {
    var N = v.exec(X.slice(ne));
    return N ? (D.m = m.get(N[0].toLowerCase()), ne + N[0].length) : -1;
  }
  function $(D, X, ne) {
    return S(D, t, X, ne);
  }
  function z(D, X, ne) {
    return S(D, r, X, ne);
  }
  function Y(D, X, ne) {
    return S(D, n, X, ne);
  }
  function U(D) {
    return o[D.getDay()];
  }
  function ie(D) {
    return a[D.getDay()];
  }
  function q(D) {
    return l[D.getMonth()];
  }
  function R(D) {
    return s[D.getMonth()];
  }
  function J(D) {
    return i[+(D.getHours() >= 12)];
  }
  function ae(D) {
    return 1 + ~~(D.getMonth() / 3);
  }
  function be(D) {
    return o[D.getUTCDay()];
  }
  function Be(D) {
    return a[D.getUTCDay()];
  }
  function $t(D) {
    return l[D.getUTCMonth()];
  }
  function Lt(D) {
    return s[D.getUTCMonth()];
  }
  function Ae(D) {
    return i[+(D.getUTCHours() >= 12)];
  }
  function Vt(D) {
    return 1 + ~~(D.getUTCMonth() / 3);
  }
  return {
    format: function(D) {
      var X = w(D += "", O);
      return X.toString = function() {
        return D;
      }, X;
    },
    parse: function(D) {
      var X = E(D += "", !1);
      return X.toString = function() {
        return D;
      }, X;
    },
    utcFormat: function(D) {
      var X = w(D += "", b);
      return X.toString = function() {
        return D;
      }, X;
    },
    utcParse: function(D) {
      var X = E(D += "", !0);
      return X.toString = function() {
        return D;
      }, X;
    }
  };
}
var lm = { "-": "", _: " ", 0: "0" }, ht = /^\s*\d+/, mL = /^%/, vL = /[\\^$*+?|[\]().{}]/g;
function fe(e, t, r) {
  var n = e < 0 ? "-" : "", i = (n ? -e : e) + "", a = i.length;
  return n + (a < r ? new Array(r - a + 1).join(t) + i : i);
}
function yL(e) {
  return e.replace(vL, "\\$&");
}
function Ui(e) {
  return new RegExp("^(?:" + e.map(yL).join("|") + ")", "i");
}
function qi(e) {
  return new Map(e.map((t, r) => [t.toLowerCase(), r]));
}
function gL(e, t, r) {
  var n = ht.exec(t.slice(r, r + 1));
  return n ? (e.w = +n[0], r + n[0].length) : -1;
}
function _L(e, t, r) {
  var n = ht.exec(t.slice(r, r + 1));
  return n ? (e.u = +n[0], r + n[0].length) : -1;
}
function bL(e, t, r) {
  var n = ht.exec(t.slice(r, r + 2));
  return n ? (e.U = +n[0], r + n[0].length) : -1;
}
function wL(e, t, r) {
  var n = ht.exec(t.slice(r, r + 2));
  return n ? (e.V = +n[0], r + n[0].length) : -1;
}
function xL(e, t, r) {
  var n = ht.exec(t.slice(r, r + 2));
  return n ? (e.W = +n[0], r + n[0].length) : -1;
}
function um(e, t, r) {
  var n = ht.exec(t.slice(r, r + 4));
  return n ? (e.y = +n[0], r + n[0].length) : -1;
}
function cm(e, t, r) {
  var n = ht.exec(t.slice(r, r + 2));
  return n ? (e.y = +n[0] + (+n[0] > 68 ? 1900 : 2e3), r + n[0].length) : -1;
}
function OL(e, t, r) {
  var n = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(r, r + 6));
  return n ? (e.Z = n[1] ? 0 : -(n[2] + (n[3] || "00")), r + n[0].length) : -1;
}
function PL(e, t, r) {
  var n = ht.exec(t.slice(r, r + 1));
  return n ? (e.q = n[0] * 3 - 3, r + n[0].length) : -1;
}
function EL(e, t, r) {
  var n = ht.exec(t.slice(r, r + 2));
  return n ? (e.m = n[0] - 1, r + n[0].length) : -1;
}
function dm(e, t, r) {
  var n = ht.exec(t.slice(r, r + 2));
  return n ? (e.d = +n[0], r + n[0].length) : -1;
}
function AL(e, t, r) {
  var n = ht.exec(t.slice(r, r + 3));
  return n ? (e.m = 0, e.d = +n[0], r + n[0].length) : -1;
}
function fm(e, t, r) {
  var n = ht.exec(t.slice(r, r + 2));
  return n ? (e.H = +n[0], r + n[0].length) : -1;
}
function SL(e, t, r) {
  var n = ht.exec(t.slice(r, r + 2));
  return n ? (e.M = +n[0], r + n[0].length) : -1;
}
function jL(e, t, r) {
  var n = ht.exec(t.slice(r, r + 2));
  return n ? (e.S = +n[0], r + n[0].length) : -1;
}
function kL(e, t, r) {
  var n = ht.exec(t.slice(r, r + 3));
  return n ? (e.L = +n[0], r + n[0].length) : -1;
}
function TL(e, t, r) {
  var n = ht.exec(t.slice(r, r + 6));
  return n ? (e.L = Math.floor(n[0] / 1e3), r + n[0].length) : -1;
}
function CL(e, t, r) {
  var n = mL.exec(t.slice(r, r + 1));
  return n ? r + n[0].length : -1;
}
function DL(e, t, r) {
  var n = ht.exec(t.slice(r));
  return n ? (e.Q = +n[0], r + n[0].length) : -1;
}
function IL(e, t, r) {
  var n = ht.exec(t.slice(r));
  return n ? (e.s = +n[0], r + n[0].length) : -1;
}
function hm(e, t) {
  return fe(e.getDate(), t, 2);
}
function ML(e, t) {
  return fe(e.getHours(), t, 2);
}
function NL(e, t) {
  return fe(e.getHours() % 12 || 12, t, 2);
}
function $L(e, t) {
  return fe(1 + Da.count(Gr(e), e), t, 3);
}
function pb(e, t) {
  return fe(e.getMilliseconds(), t, 3);
}
function LL(e, t) {
  return pb(e, t) + "000";
}
function RL(e, t) {
  return fe(e.getMonth() + 1, t, 2);
}
function BL(e, t) {
  return fe(e.getMinutes(), t, 2);
}
function zL(e, t) {
  return fe(e.getSeconds(), t, 2);
}
function FL(e) {
  var t = e.getDay();
  return t === 0 ? 7 : t;
}
function WL(e, t) {
  return fe(Ys.count(Gr(e) - 1, e), t, 2);
}
function mb(e) {
  var t = e.getDay();
  return t >= 4 || t === 0 ? bi(e) : bi.ceil(e);
}
function KL(e, t) {
  return e = mb(e), fe(bi.count(Gr(e), e) + (Gr(e).getDay() === 4), t, 2);
}
function VL(e) {
  return e.getDay();
}
function GL(e, t) {
  return fe(es.count(Gr(e) - 1, e), t, 2);
}
function HL(e, t) {
  return fe(e.getFullYear() % 100, t, 2);
}
function YL(e, t) {
  return e = mb(e), fe(e.getFullYear() % 100, t, 2);
}
function UL(e, t) {
  return fe(e.getFullYear() % 1e4, t, 4);
}
function qL(e, t) {
  var r = e.getDay();
  return e = r >= 4 || r === 0 ? bi(e) : bi.ceil(e), fe(e.getFullYear() % 1e4, t, 4);
}
function XL(e) {
  var t = e.getTimezoneOffset();
  return (t > 0 ? "-" : (t *= -1, "+")) + fe(t / 60 | 0, "0", 2) + fe(t % 60, "0", 2);
}
function pm(e, t) {
  return fe(e.getUTCDate(), t, 2);
}
function ZL(e, t) {
  return fe(e.getUTCHours(), t, 2);
}
function QL(e, t) {
  return fe(e.getUTCHours() % 12 || 12, t, 2);
}
function JL(e, t) {
  return fe(1 + Hs.count(Hr(e), e), t, 3);
}
function vb(e, t) {
  return fe(e.getUTCMilliseconds(), t, 3);
}
function eR(e, t) {
  return vb(e, t) + "000";
}
function tR(e, t) {
  return fe(e.getUTCMonth() + 1, t, 2);
}
function rR(e, t) {
  return fe(e.getUTCMinutes(), t, 2);
}
function nR(e, t) {
  return fe(e.getUTCSeconds(), t, 2);
}
function iR(e) {
  var t = e.getUTCDay();
  return t === 0 ? 7 : t;
}
function aR(e, t) {
  return fe(Us.count(Hr(e) - 1, e), t, 2);
}
function yb(e) {
  var t = e.getUTCDay();
  return t >= 4 || t === 0 ? wi(e) : wi.ceil(e);
}
function oR(e, t) {
  return e = yb(e), fe(wi.count(Hr(e), e) + (Hr(e).getUTCDay() === 4), t, 2);
}
function sR(e) {
  return e.getUTCDay();
}
function lR(e, t) {
  return fe(ts.count(Hr(e) - 1, e), t, 2);
}
function uR(e, t) {
  return fe(e.getUTCFullYear() % 100, t, 2);
}
function cR(e, t) {
  return e = yb(e), fe(e.getUTCFullYear() % 100, t, 2);
}
function dR(e, t) {
  return fe(e.getUTCFullYear() % 1e4, t, 4);
}
function fR(e, t) {
  var r = e.getUTCDay();
  return e = r >= 4 || r === 0 ? wi(e) : wi.ceil(e), fe(e.getUTCFullYear() % 1e4, t, 4);
}
function hR() {
  return "+0000";
}
function mm() {
  return "%";
}
function vm(e) {
  return +e;
}
function ym(e) {
  return Math.floor(+e / 1e3);
}
var oi, gb, _b;
pR({
  dateTime: "%x, %X",
  date: "%-m/%-d/%Y",
  time: "%-I:%M:%S %p",
  periods: ["AM", "PM"],
  days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
});
function pR(e) {
  return oi = pL(e), gb = oi.format, oi.parse, _b = oi.utcFormat, oi.utcParse, oi;
}
function mR(e) {
  return new Date(e);
}
function vR(e) {
  return e instanceof Date ? +e : +/* @__PURE__ */ new Date(+e);
}
function Od(e, t, r, n, i, a, o, s, l, u) {
  var c = ud(), d = c.invert, f = c.domain, h = u(".%L"), p = u(":%S"), v = u("%I:%M"), m = u("%I %p"), y = u("%a %d"), _ = u("%b %d"), O = u("%B"), b = u("%Y");
  function x(w) {
    return (l(w) < w ? h : s(w) < w ? p : o(w) < w ? v : a(w) < w ? m : n(w) < w ? i(w) < w ? y : _ : r(w) < w ? O : b)(w);
  }
  return c.invert = function(w) {
    return new Date(d(w));
  }, c.domain = function(w) {
    return arguments.length ? f(Array.from(w, vR)) : f().map(mR);
  }, c.ticks = function(w) {
    var E = f();
    return e(E[0], E[E.length - 1], w ?? 10);
  }, c.tickFormat = function(w, E) {
    return E == null ? x : u(E);
  }, c.nice = function(w) {
    var E = f();
    return (!w || typeof w.range != "function") && (w = t(E[0], E[E.length - 1], w ?? 10)), w ? f(ab(E, w)) : c;
  }, c.copy = function() {
    return Ca(c, Od(e, t, r, n, i, a, o, s, l, u));
  }, c;
}
function yR() {
  return tr.apply(Od(fL, hL, Gr, wd, Ys, Da, _d, yd, Ln, gb).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
}
function gR() {
  return tr.apply(Od(cL, dL, Hr, xd, Us, Hs, bd, gd, Ln, _b).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments);
}
function qs() {
  var e = 0, t = 1, r, n, i, a, o = St, s = !1, l;
  function u(d) {
    return d == null || isNaN(d = +d) ? l : o(i === 0 ? 0.5 : (d = (a(d) - r) * i, s ? Math.max(0, Math.min(1, d)) : d));
  }
  u.domain = function(d) {
    return arguments.length ? ([e, t] = d, r = a(e = +e), n = a(t = +t), i = r === n ? 0 : 1 / (n - r), u) : [e, t];
  }, u.clamp = function(d) {
    return arguments.length ? (s = !!d, u) : s;
  }, u.interpolator = function(d) {
    return arguments.length ? (o = d, u) : o;
  };
  function c(d) {
    return function(f) {
      var h, p;
      return arguments.length ? ([h, p] = f, o = d(h, p), u) : [o(0), o(1)];
    };
  }
  return u.range = c(Si), u.rangeRound = c(ld), u.unknown = function(d) {
    return arguments.length ? (l = d, u) : l;
  }, function(d) {
    return a = d, r = d(e), n = d(t), i = r === n ? 0 : 1 / (n - r), u;
  };
}
function En(e, t) {
  return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown());
}
function bb() {
  var e = Pn(qs()(St));
  return e.copy = function() {
    return En(e, bb());
  }, Qr.apply(e, arguments);
}
function wb() {
  var e = fd(qs()).domain([1, 10]);
  return e.copy = function() {
    return En(e, wb()).base(e.base());
  }, Qr.apply(e, arguments);
}
function xb() {
  var e = hd(qs());
  return e.copy = function() {
    return En(e, xb()).constant(e.constant());
  }, Qr.apply(e, arguments);
}
function Pd() {
  var e = pd(qs());
  return e.copy = function() {
    return En(e, Pd()).exponent(e.exponent());
  }, Qr.apply(e, arguments);
}
function _R() {
  return Pd.apply(null, arguments).exponent(0.5);
}
function Ob() {
  var e = [], t = St;
  function r(n) {
    if (n != null && !isNaN(n = +n)) return t((ka(e, n, 1) - 1) / (e.length - 1));
  }
  return r.domain = function(n) {
    if (!arguments.length) return e.slice();
    e = [];
    for (let i of n) i != null && !isNaN(i = +i) && e.push(i);
    return e.sort(hn), r;
  }, r.interpolator = function(n) {
    return arguments.length ? (t = n, r) : t;
  }, r.range = function() {
    return e.map((n, i) => t(i / (e.length - 1)));
  }, r.quantiles = function(n) {
    return Array.from({ length: n + 1 }, (i, a) => i$(e, a / n));
  }, r.copy = function() {
    return Ob(t).domain(e);
  }, Qr.apply(r, arguments);
}
function Xs() {
  var e = 0, t = 0.5, r = 1, n = 1, i, a, o, s, l, u = St, c, d = !1, f;
  function h(v) {
    return isNaN(v = +v) ? f : (v = 0.5 + ((v = +c(v)) - a) * (n * v < n * a ? s : l), u(d ? Math.max(0, Math.min(1, v)) : v));
  }
  h.domain = function(v) {
    return arguments.length ? ([e, t, r] = v, i = c(e = +e), a = c(t = +t), o = c(r = +r), s = i === a ? 0 : 0.5 / (a - i), l = a === o ? 0 : 0.5 / (o - a), n = a < i ? -1 : 1, h) : [e, t, r];
  }, h.clamp = function(v) {
    return arguments.length ? (d = !!v, h) : d;
  }, h.interpolator = function(v) {
    return arguments.length ? (u = v, h) : u;
  };
  function p(v) {
    return function(m) {
      var y, _, O;
      return arguments.length ? ([y, _, O] = m, u = C$(v, [y, _, O]), h) : [u(0), u(0.5), u(1)];
    };
  }
  return h.range = p(Si), h.rangeRound = p(ld), h.unknown = function(v) {
    return arguments.length ? (f = v, h) : f;
  }, function(v) {
    return c = v, i = v(e), a = v(t), o = v(r), s = i === a ? 0 : 0.5 / (a - i), l = a === o ? 0 : 0.5 / (o - a), n = a < i ? -1 : 1, h;
  };
}
function Pb() {
  var e = Pn(Xs()(St));
  return e.copy = function() {
    return En(e, Pb());
  }, Qr.apply(e, arguments);
}
function Eb() {
  var e = fd(Xs()).domain([0.1, 1, 10]);
  return e.copy = function() {
    return En(e, Eb()).base(e.base());
  }, Qr.apply(e, arguments);
}
function Ab() {
  var e = hd(Xs());
  return e.copy = function() {
    return En(e, Ab()).constant(e.constant());
  }, Qr.apply(e, arguments);
}
function Ed() {
  var e = pd(Xs());
  return e.copy = function() {
    return En(e, Ed()).exponent(e.exponent());
  }, Qr.apply(e, arguments);
}
function bR() {
  return Ed.apply(null, arguments).exponent(0.5);
}
const Qi = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  scaleBand: ad,
  scaleDiverging: Pb,
  scaleDivergingLog: Eb,
  scaleDivergingPow: Ed,
  scaleDivergingSqrt: bR,
  scaleDivergingSymlog: Ab,
  scaleIdentity: ib,
  scaleImplicit: Xu,
  scaleLinear: nb,
  scaleLog: ob,
  scaleOrdinal: id,
  scalePoint: s$,
  scalePow: md,
  scaleQuantile: ub,
  scaleQuantize: cb,
  scaleRadial: lb,
  scaleSequential: bb,
  scaleSequentialLog: wb,
  scaleSequentialPow: Pd,
  scaleSequentialQuantile: Ob,
  scaleSequentialSqrt: _R,
  scaleSequentialSymlog: xb,
  scaleSqrt: eL,
  scaleSymlog: sb,
  scaleThreshold: db,
  scaleTime: yR,
  scaleUtc: gR,
  tickFormat: rb
}, Symbol.toStringTag, { value: "Module" }));
var Jr = (e) => e.chartData, Zs = T([Jr], (e) => {
  var t = e.chartData != null ? e.chartData.length - 1 : 0;
  return {
    chartData: e.chartData,
    computedData: e.computedData,
    dataEndIndex: t,
    dataStartIndex: 0
  };
}), Ad = (e, t, r, n) => n ? Zs(e) : Jr(e), Sb = (e, t, r) => r ? Zs(e) : Jr(e);
function Yr(e) {
  if (Array.isArray(e) && e.length === 2) {
    var [t, r] = e;
    if (oe(t) && oe(r))
      return !0;
  }
  return !1;
}
function gm(e, t, r) {
  return r ? e : [Math.min(e[0], t[0]), Math.max(e[1], t[1])];
}
function jb(e, t) {
  if (t && typeof e != "function" && Array.isArray(e) && e.length === 2) {
    var [r, n] = e, i, a;
    if (oe(r))
      i = r;
    else if (typeof r == "function")
      return;
    if (oe(n))
      a = n;
    else if (typeof n == "function")
      return;
    var o = [i, a];
    if (Yr(o))
      return o;
  }
}
function wR(e, t, r) {
  if (!(!r && t == null)) {
    if (typeof e == "function" && t != null)
      try {
        var n = e(t, r);
        if (Yr(n))
          return gm(n, t, r);
      } catch {
      }
    if (Array.isArray(e) && e.length === 2) {
      var [i, a] = e, o, s;
      if (i === "auto")
        t != null && (o = Math.min(...t));
      else if (F(i))
        o = i;
      else if (typeof i == "function")
        try {
          t != null && (o = i(t == null ? void 0 : t[0]));
        } catch {
        }
      else if (typeof i == "string" && $h.test(i)) {
        var l = $h.exec(i);
        if (l == null || l[1] == null || t == null)
          o = void 0;
        else {
          var u = +l[1];
          o = t[0] - u;
        }
      } else
        o = t == null ? void 0 : t[0];
      if (a === "auto")
        t != null && (s = Math.max(...t));
      else if (F(a))
        s = a;
      else if (typeof a == "function")
        try {
          t != null && (s = a(t == null ? void 0 : t[1]));
        } catch {
        }
      else if (typeof a == "string" && Lh.test(a)) {
        var c = Lh.exec(a);
        if (c == null || c[1] == null || t == null)
          s = void 0;
        else {
          var d = +c[1];
          s = t[1] + d;
        }
      } else
        s = t == null ? void 0 : t[1];
      var f = [o, s];
      if (Yr(f))
        return t == null ? f : gm(f, t, r);
    }
  }
}
var ji = 1e9, xR = {
  // These values must be integers within the stated ranges (inclusive).
  // Most of these values can be changed during run-time using `Decimal.config`.
  // The maximum number of significant digits of the result of a calculation or base conversion.
  // E.g. `Decimal.config({ precision: 20 });`
  precision: 20,
  // 1 to MAX_DIGITS
  // The rounding mode used by default by `toInteger`, `toDecimalPlaces`, `toExponential`,
  // `toFixed`, `toPrecision` and `toSignificantDigits`.
  //
  // ROUND_UP         0 Away from zero.
  // ROUND_DOWN       1 Towards zero.
  // ROUND_CEIL       2 Towards +Infinity.
  // ROUND_FLOOR      3 Towards -Infinity.
  // ROUND_HALF_UP    4 Towards nearest neighbour. If equidistant, up.
  // ROUND_HALF_DOWN  5 Towards nearest neighbour. If equidistant, down.
  // ROUND_HALF_EVEN  6 Towards nearest neighbour. If equidistant, towards even neighbour.
  // ROUND_HALF_CEIL  7 Towards nearest neighbour. If equidistant, towards +Infinity.
  // ROUND_HALF_FLOOR 8 Towards nearest neighbour. If equidistant, towards -Infinity.
  //
  // E.g.
  // `Decimal.rounding = 4;`
  // `Decimal.rounding = Decimal.ROUND_HALF_UP;`
  rounding: 4,
  // 0 to 8
  // The exponent value at and beneath which `toString` returns exponential notation.
  // JavaScript numbers: -7
  toExpNeg: -7,
  // 0 to -MAX_E
  // The exponent value at and above which `toString` returns exponential notation.
  // JavaScript numbers: 21
  toExpPos: 21,
  // 0 to MAX_E
  // The natural logarithm of 10.
  // 115 digits
  LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
}, jd, Ie = !0, er = "[DecimalError] ", Wn = er + "Invalid argument: ", Sd = er + "Exponent out of range: ", ki = Math.floor, In = Math.pow, OR = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, zt, ct = 1e7, Te = 7, kb = 9007199254740991, rs = ki(kb / Te), V = {};
V.absoluteValue = V.abs = function() {
  var e = new this.constructor(this);
  return e.s && (e.s = 1), e;
};
V.comparedTo = V.cmp = function(e) {
  var t, r, n, i, a = this;
  if (e = new a.constructor(e), a.s !== e.s) return a.s || -e.s;
  if (a.e !== e.e) return a.e > e.e ^ a.s < 0 ? 1 : -1;
  for (n = a.d.length, i = e.d.length, t = 0, r = n < i ? n : i; t < r; ++t)
    if (a.d[t] !== e.d[t]) return a.d[t] > e.d[t] ^ a.s < 0 ? 1 : -1;
  return n === i ? 0 : n > i ^ a.s < 0 ? 1 : -1;
};
V.decimalPlaces = V.dp = function() {
  var e = this, t = e.d.length - 1, r = (t - e.e) * Te;
  if (t = e.d[t], t) for (; t % 10 == 0; t /= 10) r--;
  return r < 0 ? 0 : r;
};
V.dividedBy = V.div = function(e) {
  return Fr(this, new this.constructor(e));
};
V.dividedToIntegerBy = V.idiv = function(e) {
  var t = this, r = t.constructor;
  return Ee(Fr(t, new r(e), 0, 1), r.precision);
};
V.equals = V.eq = function(e) {
  return !this.cmp(e);
};
V.exponent = function() {
  return nt(this);
};
V.greaterThan = V.gt = function(e) {
  return this.cmp(e) > 0;
};
V.greaterThanOrEqualTo = V.gte = function(e) {
  return this.cmp(e) >= 0;
};
V.isInteger = V.isint = function() {
  return this.e > this.d.length - 2;
};
V.isNegative = V.isneg = function() {
  return this.s < 0;
};
V.isPositive = V.ispos = function() {
  return this.s > 0;
};
V.isZero = function() {
  return this.s === 0;
};
V.lessThan = V.lt = function(e) {
  return this.cmp(e) < 0;
};
V.lessThanOrEqualTo = V.lte = function(e) {
  return this.cmp(e) < 1;
};
V.logarithm = V.log = function(e) {
  var t, r = this, n = r.constructor, i = n.precision, a = i + 5;
  if (e === void 0)
    e = new n(10);
  else if (e = new n(e), e.s < 1 || e.eq(zt)) throw Error(er + "NaN");
  if (r.s < 1) throw Error(er + (r.s ? "NaN" : "-Infinity"));
  return r.eq(zt) ? new n(0) : (Ie = !1, t = Fr(ha(r, a), ha(e, a), a), Ie = !0, Ee(t, i));
};
V.minus = V.sub = function(e) {
  var t = this;
  return e = new t.constructor(e), t.s == e.s ? Db(t, e) : Tb(t, (e.s = -e.s, e));
};
V.modulo = V.mod = function(e) {
  var t, r = this, n = r.constructor, i = n.precision;
  if (e = new n(e), !e.s) throw Error(er + "NaN");
  return r.s ? (Ie = !1, t = Fr(r, e, 0, 1).times(e), Ie = !0, r.minus(t)) : Ee(new n(r), i);
};
V.naturalExponential = V.exp = function() {
  return Cb(this);
};
V.naturalLogarithm = V.ln = function() {
  return ha(this);
};
V.negated = V.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s || 0, e;
};
V.plus = V.add = function(e) {
  var t = this;
  return e = new t.constructor(e), t.s == e.s ? Tb(t, e) : Db(t, (e.s = -e.s, e));
};
V.precision = V.sd = function(e) {
  var t, r, n, i = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Wn + e);
  if (t = nt(i) + 1, n = i.d.length - 1, r = n * Te + 1, n = i.d[n], n) {
    for (; n % 10 == 0; n /= 10) r--;
    for (n = i.d[0]; n >= 10; n /= 10) r++;
  }
  return e && t > r ? t : r;
};
V.squareRoot = V.sqrt = function() {
  var e, t, r, n, i, a, o, s = this, l = s.constructor;
  if (s.s < 1) {
    if (!s.s) return new l(0);
    throw Error(er + "NaN");
  }
  for (e = nt(s), Ie = !1, i = Math.sqrt(+s), i == 0 || i == 1 / 0 ? (t = Pr(s.d), (t.length + e) % 2 == 0 && (t += "0"), i = Math.sqrt(t), e = ki((e + 1) / 2) - (e < 0 || e % 2), i == 1 / 0 ? t = "5e" + e : (t = i.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + e), n = new l(t)) : n = new l(i.toString()), r = l.precision, i = o = r + 3; ; )
    if (a = n, n = a.plus(Fr(s, a, o + 2)).times(0.5), Pr(a.d).slice(0, o) === (t = Pr(n.d)).slice(0, o)) {
      if (t = t.slice(o - 3, o + 1), i == o && t == "4999") {
        if (Ee(a, r + 1, 0), a.times(a).eq(s)) {
          n = a;
          break;
        }
      } else if (t != "9999")
        break;
      o += 4;
    }
  return Ie = !0, Ee(n, r);
};
V.times = V.mul = function(e) {
  var t, r, n, i, a, o, s, l, u, c = this, d = c.constructor, f = c.d, h = (e = new d(e)).d;
  if (!c.s || !e.s) return new d(0);
  for (e.s *= c.s, r = c.e + e.e, l = f.length, u = h.length, l < u && (a = f, f = h, h = a, o = l, l = u, u = o), a = [], o = l + u, n = o; n--; ) a.push(0);
  for (n = u; --n >= 0; ) {
    for (t = 0, i = l + n; i > n; )
      s = a[i] + h[n] * f[i - n - 1] + t, a[i--] = s % ct | 0, t = s / ct | 0;
    a[i] = (a[i] + t) % ct | 0;
  }
  for (; !a[--o]; ) a.pop();
  return t ? ++r : a.shift(), e.d = a, e.e = r, Ie ? Ee(e, d.precision) : e;
};
V.toDecimalPlaces = V.todp = function(e, t) {
  var r = this, n = r.constructor;
  return r = new n(r), e === void 0 ? r : (jr(e, 0, ji), t === void 0 ? t = n.rounding : jr(t, 0, 8), Ee(r, e + nt(r) + 1, t));
};
V.toExponential = function(e, t) {
  var r, n = this, i = n.constructor;
  return e === void 0 ? r = Zn(n, !0) : (jr(e, 0, ji), t === void 0 ? t = i.rounding : jr(t, 0, 8), n = Ee(new i(n), e + 1, t), r = Zn(n, !0, e + 1)), r;
};
V.toFixed = function(e, t) {
  var r, n, i = this, a = i.constructor;
  return e === void 0 ? Zn(i) : (jr(e, 0, ji), t === void 0 ? t = a.rounding : jr(t, 0, 8), n = Ee(new a(i), e + nt(i) + 1, t), r = Zn(n.abs(), !1, e + nt(n) + 1), i.isneg() && !i.isZero() ? "-" + r : r);
};
V.toInteger = V.toint = function() {
  var e = this, t = e.constructor;
  return Ee(new t(e), nt(e) + 1, t.rounding);
};
V.toNumber = function() {
  return +this;
};
V.toPower = V.pow = function(e) {
  var t, r, n, i, a, o, s = this, l = s.constructor, u = 12, c = +(e = new l(e));
  if (!e.s) return new l(zt);
  if (s = new l(s), !s.s) {
    if (e.s < 1) throw Error(er + "Infinity");
    return s;
  }
  if (s.eq(zt)) return s;
  if (n = l.precision, e.eq(zt)) return Ee(s, n);
  if (t = e.e, r = e.d.length - 1, o = t >= r, a = s.s, o) {
    if ((r = c < 0 ? -c : c) <= kb) {
      for (i = new l(zt), t = Math.ceil(n / Te + 4), Ie = !1; r % 2 && (i = i.times(s), bm(i.d, t)), r = ki(r / 2), r !== 0; )
        s = s.times(s), bm(s.d, t);
      return Ie = !0, e.s < 0 ? new l(zt).div(i) : Ee(i, n);
    }
  } else if (a < 0) throw Error(er + "NaN");
  return a = a < 0 && e.d[Math.max(t, r)] & 1 ? -1 : 1, s.s = 1, Ie = !1, i = e.times(ha(s, n + u)), Ie = !0, i = Cb(i), i.s = a, i;
};
V.toPrecision = function(e, t) {
  var r, n, i = this, a = i.constructor;
  return e === void 0 ? (r = nt(i), n = Zn(i, r <= a.toExpNeg || r >= a.toExpPos)) : (jr(e, 1, ji), t === void 0 ? t = a.rounding : jr(t, 0, 8), i = Ee(new a(i), e, t), r = nt(i), n = Zn(i, e <= r || r <= a.toExpNeg, e)), n;
};
V.toSignificantDigits = V.tosd = function(e, t) {
  var r = this, n = r.constructor;
  return e === void 0 ? (e = n.precision, t = n.rounding) : (jr(e, 1, ji), t === void 0 ? t = n.rounding : jr(t, 0, 8)), Ee(new n(r), e, t);
};
V.toString = V.valueOf = V.val = V.toJSON = V[Symbol.for("nodejs.util.inspect.custom")] = function() {
  var e = this, t = nt(e), r = e.constructor;
  return Zn(e, t <= r.toExpNeg || t >= r.toExpPos);
};
function Tb(e, t) {
  var r, n, i, a, o, s, l, u, c = e.constructor, d = c.precision;
  if (!e.s || !t.s)
    return t.s || (t = new c(e)), Ie ? Ee(t, d) : t;
  if (l = e.d, u = t.d, o = e.e, i = t.e, l = l.slice(), a = o - i, a) {
    for (a < 0 ? (n = l, a = -a, s = u.length) : (n = u, i = o, s = l.length), o = Math.ceil(d / Te), s = o > s ? o + 1 : s + 1, a > s && (a = s, n.length = 1), n.reverse(); a--; ) n.push(0);
    n.reverse();
  }
  for (s = l.length, a = u.length, s - a < 0 && (a = s, n = u, u = l, l = n), r = 0; a; )
    r = (l[--a] = l[a] + u[a] + r) / ct | 0, l[a] %= ct;
  for (r && (l.unshift(r), ++i), s = l.length; l[--s] == 0; ) l.pop();
  return t.d = l, t.e = i, Ie ? Ee(t, d) : t;
}
function jr(e, t, r) {
  if (e !== ~~e || e < t || e > r)
    throw Error(Wn + e);
}
function Pr(e) {
  var t, r, n, i = e.length - 1, a = "", o = e[0];
  if (i > 0) {
    for (a += o, t = 1; t < i; t++)
      n = e[t] + "", r = Te - n.length, r && (a += sn(r)), a += n;
    o = e[t], n = o + "", r = Te - n.length, r && (a += sn(r));
  } else if (o === 0)
    return "0";
  for (; o % 10 === 0; ) o /= 10;
  return a + o;
}
var Fr = /* @__PURE__ */ function() {
  function e(n, i) {
    var a, o = 0, s = n.length;
    for (n = n.slice(); s--; )
      a = n[s] * i + o, n[s] = a % ct | 0, o = a / ct | 0;
    return o && n.unshift(o), n;
  }
  function t(n, i, a, o) {
    var s, l;
    if (a != o)
      l = a > o ? 1 : -1;
    else
      for (s = l = 0; s < a; s++)
        if (n[s] != i[s]) {
          l = n[s] > i[s] ? 1 : -1;
          break;
        }
    return l;
  }
  function r(n, i, a) {
    for (var o = 0; a--; )
      n[a] -= o, o = n[a] < i[a] ? 1 : 0, n[a] = o * ct + n[a] - i[a];
    for (; !n[0] && n.length > 1; ) n.shift();
  }
  return function(n, i, a, o) {
    var s, l, u, c, d, f, h, p, v, m, y, _, O, b, x, w, E, S, k = n.constructor, C = n.s == i.s ? 1 : -1, I = n.d, j = i.d;
    if (!n.s) return new k(n);
    if (!i.s) throw Error(er + "Division by zero");
    for (l = n.e - i.e, E = j.length, x = I.length, h = new k(C), p = h.d = [], u = 0; j[u] == (I[u] || 0); ) ++u;
    if (j[u] > (I[u] || 0) && --l, a == null ? _ = a = k.precision : o ? _ = a + (nt(n) - nt(i)) + 1 : _ = a, _ < 0) return new k(0);
    if (_ = _ / Te + 2 | 0, u = 0, E == 1)
      for (c = 0, j = j[0], _++; (u < x || c) && _--; u++)
        O = c * ct + (I[u] || 0), p[u] = O / j | 0, c = O % j | 0;
    else {
      for (c = ct / (j[0] + 1) | 0, c > 1 && (j = e(j, c), I = e(I, c), E = j.length, x = I.length), b = E, v = I.slice(0, E), m = v.length; m < E; ) v[m++] = 0;
      S = j.slice(), S.unshift(0), w = j[0], j[1] >= ct / 2 && ++w;
      do
        c = 0, s = t(j, v, E, m), s < 0 ? (y = v[0], E != m && (y = y * ct + (v[1] || 0)), c = y / w | 0, c > 1 ? (c >= ct && (c = ct - 1), d = e(j, c), f = d.length, m = v.length, s = t(d, v, f, m), s == 1 && (c--, r(d, E < f ? S : j, f))) : (c == 0 && (s = c = 1), d = j.slice()), f = d.length, f < m && d.unshift(0), r(v, d, m), s == -1 && (m = v.length, s = t(j, v, E, m), s < 1 && (c++, r(v, E < m ? S : j, m))), m = v.length) : s === 0 && (c++, v = [0]), p[u++] = c, s && v[0] ? v[m++] = I[b] || 0 : (v = [I[b]], m = 1);
      while ((b++ < x || v[0] !== void 0) && _--);
    }
    return p[0] || p.shift(), h.e = l, Ee(h, o ? a + nt(h) + 1 : a);
  };
}();
function Cb(e, t) {
  var r, n, i, a, o, s, l = 0, u = 0, c = e.constructor, d = c.precision;
  if (nt(e) > 16) throw Error(Sd + nt(e));
  if (!e.s) return new c(zt);
  for (Ie = !1, s = d, o = new c(0.03125); e.abs().gte(0.1); )
    e = e.times(o), u += 5;
  for (n = Math.log(In(2, u)) / Math.LN10 * 2 + 5 | 0, s += n, r = i = a = new c(zt), c.precision = s; ; ) {
    if (i = Ee(i.times(e), s), r = r.times(++l), o = a.plus(Fr(i, r, s)), Pr(o.d).slice(0, s) === Pr(a.d).slice(0, s)) {
      for (; u--; ) a = Ee(a.times(a), s);
      return c.precision = d, t == null ? (Ie = !0, Ee(a, d)) : a;
    }
    a = o;
  }
}
function nt(e) {
  for (var t = e.e * Te, r = e.d[0]; r >= 10; r /= 10) t++;
  return t;
}
function Ql(e, t, r) {
  if (t > e.LN10.sd())
    throw Ie = !0, r && (e.precision = r), Error(er + "LN10 precision limit exceeded");
  return Ee(new e(e.LN10), t);
}
function sn(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function ha(e, t) {
  var r, n, i, a, o, s, l, u, c, d = 1, f = 10, h = e, p = h.d, v = h.constructor, m = v.precision;
  if (h.s < 1) throw Error(er + (h.s ? "NaN" : "-Infinity"));
  if (h.eq(zt)) return new v(0);
  if (t == null ? (Ie = !1, u = m) : u = t, h.eq(10))
    return t == null && (Ie = !0), Ql(v, u);
  if (u += f, v.precision = u, r = Pr(p), n = r.charAt(0), a = nt(h), Math.abs(a) < 15e14) {
    for (; n < 7 && n != 1 || n == 1 && r.charAt(1) > 3; )
      h = h.times(e), r = Pr(h.d), n = r.charAt(0), d++;
    a = nt(h), n > 1 ? (h = new v("0." + r), a++) : h = new v(n + "." + r.slice(1));
  } else
    return l = Ql(v, u + 2, m).times(a + ""), h = ha(new v(n + "." + r.slice(1)), u - f).plus(l), v.precision = m, t == null ? (Ie = !0, Ee(h, m)) : h;
  for (s = o = h = Fr(h.minus(zt), h.plus(zt), u), c = Ee(h.times(h), u), i = 3; ; ) {
    if (o = Ee(o.times(c), u), l = s.plus(Fr(o, new v(i), u)), Pr(l.d).slice(0, u) === Pr(s.d).slice(0, u))
      return s = s.times(2), a !== 0 && (s = s.plus(Ql(v, u + 2, m).times(a + ""))), s = Fr(s, new v(d), u), v.precision = m, t == null ? (Ie = !0, Ee(s, m)) : s;
    s = l, i += 2;
  }
}
function _m(e, t) {
  var r, n, i;
  for ((r = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (n = t.search(/e/i)) > 0 ? (r < 0 && (r = n), r += +t.slice(n + 1), t = t.substring(0, n)) : r < 0 && (r = t.length), n = 0; t.charCodeAt(n) === 48; ) ++n;
  for (i = t.length; t.charCodeAt(i - 1) === 48; ) --i;
  if (t = t.slice(n, i), t) {
    if (i -= n, r = r - n - 1, e.e = ki(r / Te), e.d = [], n = (r + 1) % Te, r < 0 && (n += Te), n < i) {
      for (n && e.d.push(+t.slice(0, n)), i -= Te; n < i; ) e.d.push(+t.slice(n, n += Te));
      t = t.slice(n), n = Te - t.length;
    } else
      n -= i;
    for (; n--; ) t += "0";
    if (e.d.push(+t), Ie && (e.e > rs || e.e < -rs)) throw Error(Sd + r);
  } else
    e.s = 0, e.e = 0, e.d = [0];
  return e;
}
function Ee(e, t, r) {
  var n, i, a, o, s, l, u, c, d = e.d;
  for (o = 1, a = d[0]; a >= 10; a /= 10) o++;
  if (n = t - o, n < 0)
    n += Te, i = t, u = d[c = 0];
  else {
    if (c = Math.ceil((n + 1) / Te), a = d.length, c >= a) return e;
    for (u = a = d[c], o = 1; a >= 10; a /= 10) o++;
    n %= Te, i = n - Te + o;
  }
  if (r !== void 0 && (a = In(10, o - i - 1), s = u / a % 10 | 0, l = t < 0 || d[c + 1] !== void 0 || u % a, l = r < 4 ? (s || l) && (r == 0 || r == (e.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (r == 4 || l || r == 6 && // Check whether the digit to the left of the rounding digit is odd.
  (n > 0 ? i > 0 ? u / In(10, o - i) : 0 : d[c - 1]) % 10 & 1 || r == (e.s < 0 ? 8 : 7))), t < 1 || !d[0])
    return l ? (a = nt(e), d.length = 1, t = t - a - 1, d[0] = In(10, (Te - t % Te) % Te), e.e = ki(-t / Te) || 0) : (d.length = 1, d[0] = e.e = e.s = 0), e;
  if (n == 0 ? (d.length = c, a = 1, c--) : (d.length = c + 1, a = In(10, Te - n), d[c] = i > 0 ? (u / In(10, o - i) % In(10, i) | 0) * a : 0), l)
    for (; ; )
      if (c == 0) {
        (d[0] += a) == ct && (d[0] = 1, ++e.e);
        break;
      } else {
        if (d[c] += a, d[c] != ct) break;
        d[c--] = 0, a = 1;
      }
  for (n = d.length; d[--n] === 0; ) d.pop();
  if (Ie && (e.e > rs || e.e < -rs))
    throw Error(Sd + nt(e));
  return e;
}
function Db(e, t) {
  var r, n, i, a, o, s, l, u, c, d, f = e.constructor, h = f.precision;
  if (!e.s || !t.s)
    return t.s ? t.s = -t.s : t = new f(e), Ie ? Ee(t, h) : t;
  if (l = e.d, d = t.d, n = t.e, u = e.e, l = l.slice(), o = u - n, o) {
    for (c = o < 0, c ? (r = l, o = -o, s = d.length) : (r = d, n = u, s = l.length), i = Math.max(Math.ceil(h / Te), s) + 2, o > i && (o = i, r.length = 1), r.reverse(), i = o; i--; ) r.push(0);
    r.reverse();
  } else {
    for (i = l.length, s = d.length, c = i < s, c && (s = i), i = 0; i < s; i++)
      if (l[i] != d[i]) {
        c = l[i] < d[i];
        break;
      }
    o = 0;
  }
  for (c && (r = l, l = d, d = r, t.s = -t.s), s = l.length, i = d.length - s; i > 0; --i) l[s++] = 0;
  for (i = d.length; i > o; ) {
    if (l[--i] < d[i]) {
      for (a = i; a && l[--a] === 0; ) l[a] = ct - 1;
      --l[a], l[i] += ct;
    }
    l[i] -= d[i];
  }
  for (; l[--s] === 0; ) l.pop();
  for (; l[0] === 0; l.shift()) --n;
  return l[0] ? (t.d = l, t.e = n, Ie ? Ee(t, h) : t) : new f(0);
}
function Zn(e, t, r) {
  var n, i = nt(e), a = Pr(e.d), o = a.length;
  return t ? (r && (n = r - o) > 0 ? a = a.charAt(0) + "." + a.slice(1) + sn(n) : o > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (i < 0 ? "e" : "e+") + i) : i < 0 ? (a = "0." + sn(-i - 1) + a, r && (n = r - o) > 0 && (a += sn(n))) : i >= o ? (a += sn(i + 1 - o), r && (n = r - i - 1) > 0 && (a = a + "." + sn(n))) : ((n = i + 1) < o && (a = a.slice(0, n) + "." + a.slice(n)), r && (n = r - o) > 0 && (i + 1 === o && (a += "."), a += sn(n))), e.s < 0 ? "-" + a : a;
}
function bm(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function Ib(e) {
  var t, r, n;
  function i(a) {
    var o = this;
    if (!(o instanceof i)) return new i(a);
    if (o.constructor = i, a instanceof i) {
      o.s = a.s, o.e = a.e, o.d = (a = a.d) ? a.slice() : a;
      return;
    }
    if (typeof a == "number") {
      if (a * 0 !== 0)
        throw Error(Wn + a);
      if (a > 0)
        o.s = 1;
      else if (a < 0)
        a = -a, o.s = -1;
      else {
        o.s = 0, o.e = 0, o.d = [0];
        return;
      }
      if (a === ~~a && a < 1e7) {
        o.e = 0, o.d = [a];
        return;
      }
      return _m(o, a.toString());
    } else if (typeof a != "string")
      throw Error(Wn + a);
    if (a.charCodeAt(0) === 45 ? (a = a.slice(1), o.s = -1) : o.s = 1, OR.test(a)) _m(o, a);
    else throw Error(Wn + a);
  }
  if (i.prototype = V, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.clone = Ib, i.config = i.set = PR, e === void 0 && (e = {}), e)
    for (n = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], t = 0; t < n.length; ) e.hasOwnProperty(r = n[t++]) || (e[r] = this[r]);
  return i.config(e), i;
}
function PR(e) {
  if (!e || typeof e != "object")
    throw Error(er + "Object expected");
  var t, r, n, i = [
    "precision",
    1,
    ji,
    "rounding",
    0,
    8,
    "toExpNeg",
    -1 / 0,
    0,
    "toExpPos",
    0,
    1 / 0
  ];
  for (t = 0; t < i.length; t += 3)
    if ((n = e[r = i[t]]) !== void 0)
      if (ki(n) === n && n >= i[t + 1] && n <= i[t + 2]) this[r] = n;
      else throw Error(Wn + r + ": " + n);
  if ((n = e[r = "LN10"]) !== void 0)
    if (n == Math.LN10) this[r] = new this(n);
    else throw Error(Wn + r + ": " + n);
  return this;
}
var jd = Ib(xR);
zt = new jd(1);
const xe = jd;
function Mb(e) {
  var t;
  return e === 0 ? t = 1 : t = Math.floor(new xe(e).abs().log(10).toNumber()) + 1, t;
}
function Nb(e, t, r) {
  for (var n = new xe(e), i = 0, a = []; n.lt(t) && i < 1e5; )
    a.push(n.toNumber()), n = n.add(r), i++;
  return a;
}
var $b = (e) => {
  var [t, r] = e, [n, i] = [t, r];
  return t > r && ([n, i] = [r, t]), [n, i];
}, Lb = (e, t, r) => {
  if (e.lte(0))
    return new xe(0);
  var n = Mb(e.toNumber()), i = new xe(10).pow(n), a = e.div(i), o = n !== 1 ? 0.05 : 0.1, s = new xe(Math.ceil(a.div(o).toNumber())).add(r).mul(o), l = s.mul(i);
  return t ? new xe(l.toNumber()) : new xe(Math.ceil(l.toNumber()));
}, ER = (e, t, r) => {
  var n = new xe(1), i = new xe(e);
  if (!i.isint() && r) {
    var a = Math.abs(e);
    a < 1 ? (n = new xe(10).pow(Mb(e) - 1), i = new xe(Math.floor(i.div(n).toNumber())).mul(n)) : a > 1 && (i = new xe(Math.floor(e)));
  } else e === 0 ? i = new xe(Math.floor((t - 1) / 2)) : r || (i = new xe(Math.floor(e)));
  for (var o = Math.floor((t - 1) / 2), s = [], l = 0; l < t; l++)
    s.push(i.add(new xe(l - o).mul(n)).toNumber());
  return s;
}, Rb = function(t, r, n, i) {
  var a = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0;
  if (!Number.isFinite((r - t) / (n - 1)))
    return {
      step: new xe(0),
      tickMin: new xe(0),
      tickMax: new xe(0)
    };
  var o = Lb(new xe(r).sub(t).div(n - 1), i, a), s;
  t <= 0 && r >= 0 ? s = new xe(0) : (s = new xe(t).add(r).div(2), s = s.sub(new xe(s).mod(o)));
  var l = Math.ceil(s.sub(t).div(o).toNumber()), u = Math.ceil(new xe(r).sub(s).div(o).toNumber()), c = l + u + 1;
  return c > n ? Rb(t, r, n, i, a + 1) : (c < n && (u = r > 0 ? u + (n - c) : u, l = r > 0 ? l : l + (n - c)), {
    step: o,
    tickMin: s.sub(new xe(l).mul(o)),
    tickMax: s.add(new xe(u).mul(o))
  });
}, AR = function(t) {
  var [r, n] = t, i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6, a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, o = Math.max(i, 2), [s, l] = $b([r, n]);
  if (s === -1 / 0 || l === 1 / 0) {
    var u = l === 1 / 0 ? [s, ...Array(i - 1).fill(1 / 0)] : [...Array(i - 1).fill(-1 / 0), l];
    return r > n ? u.reverse() : u;
  }
  if (s === l)
    return ER(s, i, a);
  var {
    step: c,
    tickMin: d,
    tickMax: f
  } = Rb(s, l, o, a, 0), h = Nb(d, f.add(new xe(0.1).mul(c)), c);
  return r > n ? h.reverse() : h;
}, SR = function(t, r) {
  var [n, i] = t, a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, [o, s] = $b([n, i]);
  if (o === -1 / 0 || s === 1 / 0)
    return [n, i];
  if (o === s)
    return [o];
  var l = Math.max(r, 2), u = Lb(new xe(s).sub(o).div(l - 1), a, 0), c = [...Nb(new xe(o), new xe(s), u), s];
  return a === !1 && (c = c.map((d) => Math.round(d))), n > i ? c.reverse() : c;
}, Bb = (e) => e.rootProps.maxBarSize, jR = (e) => e.rootProps.barGap, zb = (e) => e.rootProps.barCategoryGap, kR = (e) => e.rootProps.barSize, Ia = (e) => e.rootProps.stackOffset, Fb = (e) => e.rootProps.reverseStackOrder, kd = (e) => e.options.chartName, Td = (e) => e.rootProps.syncId, Wb = (e) => e.rootProps.syncMethod, Cd = (e) => e.options.eventEmitter, TR = (e) => e.rootProps.baseValue, Qe = {
  /**
   * CartesianGrid and PolarGrid
   */
  grid: -100,
  /**
   * Background of Bar and RadialBar.
   * This is not visible by default but can be enabled by setting background={true} on Bar or RadialBar.
   */
  barBackground: -50,
  /*
   * other chart elements or custom elements without specific zIndex
   * render in here, at zIndex 0
   */
  /**
   * Area, Pie, Radar, and ReferenceArea
   */
  area: 100,
  /**
   * Cursor is embedded inside Tooltip and controlled by it.
   * The Tooltip itself has a separate portal and is not included in the zIndex system;
   * Cursor is the decoration inside the chart area. CursorRectangle is a rectangle box.
   * It renders below bar so that in a stacked bar chart the cursor rectangle does not hide the other bars.
   */
  cursorRectangle: 200,
  /**
   * Bar and RadialBar
   */
  bar: 300,
  /**
   * Line and ReferenceLine, and ErrorBor
   */
  line: 400,
  /**
   * XAxis and YAxis and PolarAngleAxis and PolarRadiusAxis ticks and lines and children
   */
  axis: 500,
  /**
   * Scatter and ReferenceDot,
   * and Dots of Line and Area and Radar if they have dot=true
   */
  scatter: 600,
  /**
   * Hovering over a Bar or RadialBar renders a highlight rectangle
   */
  activeBar: 1e3,
  /**
   * Cursor is embedded inside Tooltip and controlled by it.
   * The Tooltip itself has a separate portal and is not included in the zIndex system;
   * Cursor is the decoration inside the chart area, usually a cross or a box.
   * CursorLine is a line cursor rendered in Line, Area, Scatter, Radar charts.
   * It renders above the Line and Scatter so that it is always visible.
   * It renders below active dot so that the dot is always visible and shows the current point.
   * We're also assuming that the active dot is small enough that it does not fully cover the cursor line.
   *
   * This also applies to the radial cursor in RadialBarChart.
   */
  cursorLine: 1100,
  /**
   * Hovering over a Point in Line, Area, Scatter, Radar renders a highlight dot
   */
  activeDot: 1200,
  /**
   * LabelList and Label, including Axis labels
   */
  label: 2e3
}, kn = {
  allowDecimals: !1,
  // if I set this to false then Tooltip synchronisation stops working in Radar, wtf
  allowDataOverflow: !1,
  angleAxisId: 0,
  reversed: !1,
  scale: "auto",
  tick: !0,
  type: "auto"
}, pr = {
  allowDataOverflow: !1,
  allowDecimals: !1,
  allowDuplicatedCategory: !0,
  includeHidden: !1,
  radiusAxisId: 0,
  reversed: !1,
  scale: "auto",
  tick: !0,
  tickCount: 5,
  type: "auto"
}, Qs = (e, t) => {
  if (!(!e || !t))
    return e != null && e.reversed ? [t[1], t[0]] : t;
};
function Js(e, t, r) {
  if (r !== "auto")
    return r;
  if (e != null)
    return dr(e, t) ? "category" : "number";
}
function wm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ns(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? wm(Object(r), !0).forEach(function(n) {
      CR(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : wm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function CR(e, t, r) {
  return (t = DR(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function DR(e) {
  var t = IR(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function IR(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var xm = {
  allowDataOverflow: kn.allowDataOverflow,
  allowDecimals: kn.allowDecimals,
  allowDuplicatedCategory: !1,
  // defaultPolarAngleAxisProps.allowDuplicatedCategory has it set to true but the actual axis rendering ignores the prop because reasons,
  dataKey: void 0,
  domain: void 0,
  id: kn.angleAxisId,
  includeHidden: !1,
  name: void 0,
  reversed: kn.reversed,
  scale: kn.scale,
  tick: kn.tick,
  tickCount: void 0,
  ticks: void 0,
  type: kn.type,
  unit: void 0
}, Om = {
  allowDataOverflow: pr.allowDataOverflow,
  allowDecimals: pr.allowDecimals,
  allowDuplicatedCategory: pr.allowDuplicatedCategory,
  dataKey: void 0,
  domain: void 0,
  id: pr.radiusAxisId,
  includeHidden: pr.includeHidden,
  name: void 0,
  reversed: pr.reversed,
  scale: pr.scale,
  tick: pr.tick,
  tickCount: pr.tickCount,
  ticks: void 0,
  type: pr.type,
  unit: void 0
}, MR = (e, t) => {
  if (t != null)
    return e.polarAxis.angleAxis[t];
}, Dd = T([MR, O_], (e, t) => {
  var r;
  if (e != null)
    return e;
  var n = (r = Js(t, "angleAxis", xm.type)) !== null && r !== void 0 ? r : "category";
  return ns(ns({}, xm), {}, {
    type: n
  });
}), NR = (e, t) => e.polarAxis.radiusAxis[t], Id = T([NR, O_], (e, t) => {
  var r;
  if (e != null)
    return e;
  var n = (r = Js(t, "radiusAxis", Om.type)) !== null && r !== void 0 ? r : "category";
  return ns(ns({}, Om), {}, {
    type: n
  });
}), el = (e) => e.polarOptions, Md = T([Xr, Zr, at], z_), Kb = T([el, Md], (e, t) => {
  if (e != null)
    return _t(e.innerRadius, t, 0);
}), Vb = T([el, Md], (e, t) => {
  if (e != null)
    return _t(e.outerRadius, t, t * 0.8);
}), $R = (e) => {
  if (e == null)
    return [0, 0];
  var {
    startAngle: t,
    endAngle: r
  } = e;
  return [t, r];
}, Gb = T([el], $R);
T([Dd, Gb], Qs);
var Hb = T([Md, Kb, Vb], (e, t, r) => {
  if (!(e == null || t == null || r == null))
    return [t, r];
});
T([Id, Hb], Qs);
var Yb = T([ue, el, Kb, Vb, Xr, Zr], (e, t, r, n, i, a) => {
  if (!(e !== "centric" && e !== "radial" || t == null || r == null || n == null)) {
    var {
      cx: o,
      cy: s,
      startAngle: l,
      endAngle: u
    } = t;
    return {
      cx: _t(o, i, i / 2),
      cy: _t(s, a, a / 2),
      innerRadius: r,
      outerRadius: n,
      startAngle: l,
      endAngle: u,
      clockWise: !1
      // this property look useful, why not use it?
    };
  }
}), Re = (e, t) => t, Ma = (e, t, r) => r;
function tl(e) {
  return e == null ? void 0 : e.id;
}
function Ub(e, t, r) {
  var {
    chartData: n = []
  } = t, {
    allowDuplicatedCategory: i,
    dataKey: a
  } = r, o = /* @__PURE__ */ new Map();
  return e.forEach((s) => {
    var l, u = (l = s.data) !== null && l !== void 0 ? l : n;
    if (!(u == null || u.length === 0)) {
      var c = tl(s);
      u.forEach((d, f) => {
        var h = a == null || i ? f : String(_e(d, a, null)), p = _e(d, s.dataKey, 0), v;
        o.has(h) ? v = o.get(h) : v = {}, Object.assign(v, {
          [c]: p
        }), o.set(h, v);
      });
    }
  }), Array.from(o.values());
}
function rl(e) {
  return "stackId" in e && e.stackId != null && e.dataKey != null;
}
var nl = (e, t) => e === t ? !0 : e == null || t == null ? !1 : e[0] === t[0] && e[1] === t[1];
function il(e, t) {
  return Array.isArray(e) && Array.isArray(t) && e.length === 0 && t.length === 0 ? !0 : e === t;
}
function LR(e, t) {
  if (e.length === t.length) {
    for (var r = 0; r < e.length; r++)
      if (e[r] !== t[r])
        return !1;
    return !0;
  }
  return !1;
}
var pt = (e) => {
  var t = ue(e);
  return t === "horizontal" ? "xAxis" : t === "vertical" ? "yAxis" : t === "centric" ? "angleAxis" : "radiusAxis";
}, Ti = (e) => e.tooltip.settings.axisId;
function RR(e) {
  if (e in Qi)
    return Qi[e]();
  var t = "scale".concat(ga(e));
  if (t in Qi)
    return Qi[t]();
}
function Pm(e) {
  var t = e.ticks, r = e.bandwidth, n = e.range(), i = [Math.min(...n), Math.max(...n)];
  return {
    domain: () => e.domain(),
    range: function(a) {
      function o() {
        return a.apply(this, arguments);
      }
      return o.toString = function() {
        return a.toString();
      }, o;
    }(() => i),
    rangeMin: () => i[0],
    rangeMax: () => i[1],
    isInRange(a) {
      var o = i[0], s = i[1];
      return o <= s ? a >= o && a <= s : a >= s && a <= o;
    },
    bandwidth: r ? () => r.call(e) : void 0,
    ticks: t ? (a) => t.call(e, a) : void 0,
    map: (a, o) => {
      var s = e(a);
      if (s != null) {
        if (e.bandwidth && o !== null && o !== void 0 && o.position) {
          var l = e.bandwidth();
          switch (o.position) {
            case "middle":
              s += l / 2;
              break;
            case "end":
              s += l;
              break;
          }
        }
        return s;
      }
    }
  };
}
function Em(e, t, r) {
  if (typeof e == "function")
    return Pm(e.copy().domain(t).range(r));
  if (e != null) {
    var n = RR(e);
    if (n != null)
      return n.domain(t).range(r), Pm(n);
  }
}
var qb = (e, t) => {
  if (t != null)
    switch (e) {
      case "linear": {
        if (!Yr(t)) {
          for (var r, n, i = 0; i < t.length; i++) {
            var a = t[i];
            oe(a) && ((r === void 0 || a < r) && (r = a), (n === void 0 || a > n) && (n = a));
          }
          return r !== void 0 && n !== void 0 ? [r, n] : void 0;
        }
        return t;
      }
      default:
        return t;
    }
};
function Am(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function is(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Am(Object(r), !0).forEach(function(n) {
      BR(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Am(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function BR(e, t, r) {
  return (t = zR(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function zR(e) {
  var t = FR(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function FR(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ec = [0, "auto"], lt = {
  allowDataOverflow: !1,
  allowDecimals: !0,
  allowDuplicatedCategory: !0,
  angle: 0,
  dataKey: void 0,
  domain: void 0,
  height: 30,
  hide: !0,
  id: 0,
  includeHidden: !1,
  interval: "preserveEnd",
  minTickGap: 5,
  mirror: !1,
  name: void 0,
  orientation: "bottom",
  padding: {
    left: 0,
    right: 0
  },
  reversed: !1,
  scale: "auto",
  tick: !0,
  tickCount: 5,
  tickFormatter: void 0,
  ticks: void 0,
  type: "category",
  unit: void 0
}, Xb = (e, t) => e.cartesianAxis.xAxis[t], en = (e, t) => {
  var r = Xb(e, t);
  return r ?? lt;
}, ut = {
  allowDataOverflow: !1,
  allowDecimals: !0,
  allowDuplicatedCategory: !0,
  angle: 0,
  dataKey: void 0,
  domain: ec,
  hide: !0,
  id: 0,
  includeHidden: !1,
  interval: "preserveEnd",
  minTickGap: 5,
  mirror: !1,
  name: void 0,
  orientation: "left",
  padding: {
    top: 0,
    bottom: 0
  },
  reversed: !1,
  scale: "auto",
  tick: !0,
  tickCount: 5,
  tickFormatter: void 0,
  ticks: void 0,
  type: "number",
  unit: void 0,
  width: Pa
}, Zb = (e, t) => e.cartesianAxis.yAxis[t], tn = (e, t) => {
  var r = Zb(e, t);
  return r ?? ut;
}, WR = {
  domain: [0, "auto"],
  includeHidden: !1,
  reversed: !1,
  allowDataOverflow: !1,
  allowDuplicatedCategory: !1,
  dataKey: void 0,
  id: 0,
  name: "",
  range: [64, 64],
  scale: "auto",
  type: "number",
  unit: ""
}, Nd = (e, t) => {
  var r = e.cartesianAxis.zAxis[t];
  return r ?? WR;
}, Ue = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return en(e, r);
    case "yAxis":
      return tn(e, r);
    case "zAxis":
      return Nd(e, r);
    case "angleAxis":
      return Dd(e, r);
    case "radiusAxis":
      return Id(e, r);
    default:
      throw new Error("Unexpected axis type: ".concat(t));
  }
}, KR = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return en(e, r);
    case "yAxis":
      return tn(e, r);
    default:
      throw new Error("Unexpected axis type: ".concat(t));
  }
}, Ci = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return en(e, r);
    case "yAxis":
      return tn(e, r);
    case "angleAxis":
      return Dd(e, r);
    case "radiusAxis":
      return Id(e, r);
    default:
      throw new Error("Unexpected axis type: ".concat(t));
  }
}, Qb = (e) => e.graphicalItems.cartesianItems.some((t) => t.type === "bar") || e.graphicalItems.polarItems.some((t) => t.type === "radialBar");
function $d(e, t) {
  return (r) => {
    switch (e) {
      case "xAxis":
        return "xAxisId" in r && r.xAxisId === t;
      case "yAxis":
        return "yAxisId" in r && r.yAxisId === t;
      case "zAxis":
        return "zAxisId" in r && r.zAxisId === t;
      case "angleAxis":
        return "angleAxisId" in r && r.angleAxisId === t;
      case "radiusAxis":
        return "radiusAxisId" in r && r.radiusAxisId === t;
      default:
        return !1;
    }
  };
}
var Na = (e) => e.graphicalItems.cartesianItems, VR = T([Re, Ma], $d), Ld = (e, t, r) => e.filter(r).filter((n) => (t == null ? void 0 : t.includeHidden) === !0 ? !0 : !n.hide), $a = T([Na, Ue, VR], Ld, {
  memoizeOptions: {
    resultEqualityCheck: il
  }
}), Jb = T([$a], (e) => e.filter((t) => t.type === "area" || t.type === "bar").filter(rl)), e0 = (e) => e.filter((t) => !("stackId" in t) || t.stackId === void 0), GR = T([$a], e0), Rd = (e) => e.map((t) => t.data).filter(Boolean).flat(1), HR = T([$a], Rd, {
  memoizeOptions: {
    resultEqualityCheck: il
  }
}), Bd = (e, t) => {
  var {
    chartData: r = [],
    dataStartIndex: n,
    dataEndIndex: i
  } = t;
  return e.length > 0 ? e : r.slice(n, i + 1);
}, zd = T([HR, Ad], Bd), Fd = (e, t, r) => (t == null ? void 0 : t.dataKey) != null ? e.map((n) => ({
  value: _e(n, t.dataKey)
})) : r.length > 0 ? r.map((n) => n.dataKey).flatMap((n) => e.map((i) => ({
  value: _e(i, n)
}))) : e.map((n) => ({
  value: n
})), al = T([zd, Ue, $a], Fd);
function t0(e, t) {
  switch (e) {
    case "xAxis":
      return t.direction === "x";
    case "yAxis":
      return t.direction === "y";
    default:
      return !1;
  }
}
function mo(e) {
  if (Ar(e) || e instanceof Date) {
    var t = Number(e);
    if (oe(t))
      return t;
  }
}
function Sm(e) {
  if (Array.isArray(e)) {
    var t = [mo(e[0]), mo(e[1])];
    return Yr(t) ? t : void 0;
  }
  var r = mo(e);
  if (r != null)
    return [r, r];
}
function Ur(e) {
  return e.map(mo).filter(It);
}
function YR(e, t, r) {
  return !r || typeof t != "number" || sr(t) ? [] : r.length ? Ur(r.flatMap((n) => {
    var i = _e(e, n.dataKey), a, o;
    if (Array.isArray(i) ? [a, o] = i : a = o = i, !(!oe(a) || !oe(o)))
      return [t - a, t + o];
  })) : [];
}
var st = (e) => {
  var t = pt(e), r = Ti(e);
  return Ci(e, t, r);
}, La = T([st], (e) => e == null ? void 0 : e.dataKey), UR = T([Jb, Ad, st], Ub), r0 = (e, t, r, n) => {
  var i = {}, a = t.reduce((o, s) => {
    if (s.stackId == null)
      return o;
    var l = o[s.stackId];
    return l == null && (l = []), l.push(s), o[s.stackId] = l, o;
  }, i);
  return Object.fromEntries(Object.entries(a).map((o) => {
    var [s, l] = o, u = n ? [...l].reverse() : l, c = u.map(tl);
    return [s, {
      // @ts-expect-error getStackedData requires that the input is array of objects, Recharts does not test for that
      stackedData: xM(e, c, r),
      graphicalItems: u
    }];
  }));
}, as = T([UR, Jb, Ia, Fb], r0), n0 = (e, t, r, n) => {
  var {
    dataStartIndex: i,
    dataEndIndex: a
  } = t;
  if (n == null && r !== "zAxis") {
    var o = AM(e, i, a);
    if (!(o != null && o[0] === 0 && o[1] === 0))
      return o;
  }
}, qR = T([Ue], (e) => e.allowDataOverflow), Wd = (e) => {
  var t;
  if (e == null || !("domain" in e))
    return ec;
  if (e.domain != null)
    return e.domain;
  if ("ticks" in e && e.ticks != null) {
    if (e.type === "number") {
      var r = Ur(e.ticks);
      return [Math.min(...r), Math.max(...r)];
    }
    if (e.type === "category")
      return e.ticks.map(String);
  }
  return (t = e == null ? void 0 : e.domain) !== null && t !== void 0 ? t : ec;
}, Kd = T([Ue], Wd), Vd = T([Kd, qR], jb), XR = T([as, Jr, Re, Vd], n0, {
  memoizeOptions: {
    resultEqualityCheck: nl
  }
}), ol = (e) => e.errorBars, ZR = (e, t, r) => e.flatMap((n) => t[n.id]).filter(Boolean).filter((n) => t0(r, n)), os = function() {
  for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
    r[n] = arguments[n];
  var i = r.filter(Boolean);
  if (i.length !== 0) {
    var a = i.flat(), o = Math.min(...a), s = Math.max(...a);
    return [o, s];
  }
}, Gd = (e, t, r, n, i) => {
  var a, o;
  if (r.length > 0 && e.forEach((s) => {
    r.forEach((l) => {
      var u, c, d = (u = n[l.id]) === null || u === void 0 ? void 0 : u.filter((y) => t0(i, y)), f = _e(s, (c = t.dataKey) !== null && c !== void 0 ? c : l.dataKey), h = YR(s, f, d);
      if (h.length >= 2) {
        var p = Math.min(...h), v = Math.max(...h);
        (a == null || p < a) && (a = p), (o == null || v > o) && (o = v);
      }
      var m = Sm(f);
      m != null && (a = a == null ? m[0] : Math.min(a, m[0]), o = o == null ? m[1] : Math.max(o, m[1]));
    });
  }), (t == null ? void 0 : t.dataKey) != null && e.forEach((s) => {
    var l = Sm(_e(s, t.dataKey));
    l != null && (a = a == null ? l[0] : Math.min(a, l[0]), o = o == null ? l[1] : Math.max(o, l[1]));
  }), oe(a) && oe(o))
    return [a, o];
}, QR = T([zd, Ue, GR, ol, Re], Gd, {
  memoizeOptions: {
    resultEqualityCheck: nl
  }
});
function JR(e) {
  var {
    value: t
  } = e;
  if (Ar(t) || t instanceof Date)
    return t;
}
var eB = (e, t, r) => {
  var n = e.map(JR).filter((i) => i != null);
  return r && (t.dataKey == null || t.allowDuplicatedCategory && Qy(n)) ? Y_(0, e.length) : t.allowDuplicatedCategory ? n : Array.from(new Set(n));
}, i0 = (e) => e.referenceElements.dots, Di = (e, t, r) => e.filter((n) => n.ifOverflow === "extendDomain").filter((n) => t === "xAxis" ? n.xAxisId === r : n.yAxisId === r), tB = T([i0, Re, Ma], Di), a0 = (e) => e.referenceElements.areas, rB = T([a0, Re, Ma], Di), o0 = (e) => e.referenceElements.lines, nB = T([o0, Re, Ma], Di), s0 = (e, t) => {
  if (e != null) {
    var r = Ur(e.map((n) => t === "xAxis" ? n.x : n.y));
    if (r.length !== 0)
      return [Math.min(...r), Math.max(...r)];
  }
}, iB = T(tB, Re, s0), l0 = (e, t) => {
  if (e != null) {
    var r = Ur(e.flatMap((n) => [t === "xAxis" ? n.x1 : n.y1, t === "xAxis" ? n.x2 : n.y2]));
    if (r.length !== 0)
      return [Math.min(...r), Math.max(...r)];
  }
}, aB = T([rB, Re], l0);
function oB(e) {
  var t;
  if (e.x != null)
    return Ur([e.x]);
  var r = (t = e.segment) === null || t === void 0 ? void 0 : t.map((n) => n.x);
  return r == null || r.length === 0 ? [] : Ur(r);
}
function sB(e) {
  var t;
  if (e.y != null)
    return Ur([e.y]);
  var r = (t = e.segment) === null || t === void 0 ? void 0 : t.map((n) => n.y);
  return r == null || r.length === 0 ? [] : Ur(r);
}
var u0 = (e, t) => {
  if (e != null) {
    var r = e.flatMap((n) => t === "xAxis" ? oB(n) : sB(n));
    if (r.length !== 0)
      return [Math.min(...r), Math.max(...r)];
  }
}, lB = T([nB, Re], u0), uB = T(iB, lB, aB, (e, t, r) => os(e, r, t)), Hd = (e, t, r, n, i, a, o, s) => {
  if (r != null)
    return r;
  var l = o === "vertical" && s === "xAxis" || o === "horizontal" && s === "yAxis", u = l ? os(n, a, i) : os(a, i);
  return wR(t, u, e.allowDataOverflow);
}, cB = T([Ue, Kd, Vd, XR, QR, uB, ue, Re], Hd, {
  memoizeOptions: {
    resultEqualityCheck: nl
  }
}), dB = [0, 1], Yd = (e, t, r, n, i, a, o) => {
  if (!((e == null || r == null || r.length === 0) && o === void 0)) {
    var {
      dataKey: s,
      type: l
    } = e, u = dr(t, a);
    if (u && s == null) {
      var c;
      return Y_(0, (c = r == null ? void 0 : r.length) !== null && c !== void 0 ? c : 0);
    }
    return l === "category" ? eB(n, e, u) : i === "expand" ? dB : o;
  }
}, Ud = T([Ue, ue, zd, al, Ia, Re, cB], Yd);
function fB(e) {
  return e in Qi;
}
var c0 = (e, t, r) => {
  if (e != null) {
    var {
      scale: n,
      type: i
    } = e;
    if (n === "auto")
      return i === "category" && r && (r.indexOf("LineChart") >= 0 || r.indexOf("AreaChart") >= 0 || r.indexOf("ComposedChart") >= 0 && !t) ? "point" : i === "category" ? "band" : "linear";
    if (typeof n == "string") {
      var a = "scale".concat(ga(n));
      return fB(a) ? a : "point";
    }
  }
}, An = T([Ue, Qb, kd], c0);
function qd(e, t, r, n) {
  if (!(r == null || n == null))
    return typeof e.scale == "function" ? Em(e.scale, r, n) : Em(t, r, n);
}
var Xd = (e, t, r) => {
  var n = Wd(t);
  if (!(r !== "auto" && r !== "linear")) {
    if (t != null && t.tickCount && Array.isArray(n) && (n[0] === "auto" || n[1] === "auto") && Yr(e))
      return AR(e, t.tickCount, t.allowDecimals);
    if (t != null && t.tickCount && t.type === "number" && Yr(e))
      return SR(e, t.tickCount, t.allowDecimals);
  }
}, Zd = T([Ud, Ci, An], Xd), Qd = (e, t, r, n) => {
  if (
    /*
     * Angle axis for some reason uses nice ticks when rendering axis tick labels,
     * but doesn't use nice ticks for extending domain like all the other axes do.
     * Not really sure why? Is there a good reason,
     * or is it just because someone added support for nice ticks to the other axes and forgot this one?
     */
    n !== "angleAxis" && (e == null ? void 0 : e.type) === "number" && Yr(t) && Array.isArray(r) && r.length > 0
  ) {
    var i, a, o = t[0], s = (i = r[0]) !== null && i !== void 0 ? i : 0, l = t[1], u = (a = r[r.length - 1]) !== null && a !== void 0 ? a : 0;
    return [Math.min(o, s), Math.max(l, u)];
  }
  return t;
}, hB = T([Ue, Ud, Zd, Re], Qd), pB = T(al, Ue, (e, t) => {
  if (!(!t || t.type !== "number")) {
    var r = 1 / 0, n = Array.from(Ur(e.map((d) => d.value))).sort((d, f) => d - f), i = n[0], a = n[n.length - 1];
    if (i == null || a == null)
      return 1 / 0;
    var o = a - i;
    if (o === 0)
      return 1 / 0;
    for (var s = 0; s < n.length - 1; s++) {
      var l = n[s], u = n[s + 1];
      if (!(l == null || u == null)) {
        var c = u - l;
        r = Math.min(r, c);
      }
    }
    return r / o;
  }
}), d0 = T(pB, ue, zb, at, (e, t, r, n, i) => i, (e, t, r, n, i) => {
  if (!oe(e))
    return 0;
  var a = t === "vertical" ? n.height : n.width;
  if (i === "gap")
    return e * a / 2;
  if (i === "no-gap") {
    var o = _t(r, e * a), s = e * a / 2;
    return s - o - (s - o) / a * o;
  }
  return 0;
}), mB = (e, t, r) => {
  var n = en(e, t);
  return n == null || typeof n.padding != "string" ? 0 : d0(e, "xAxis", t, r, n.padding);
}, vB = (e, t, r) => {
  var n = tn(e, t);
  return n == null || typeof n.padding != "string" ? 0 : d0(e, "yAxis", t, r, n.padding);
}, yB = T(en, mB, (e, t) => {
  var r, n;
  if (e == null)
    return {
      left: 0,
      right: 0
    };
  var {
    padding: i
  } = e;
  return typeof i == "string" ? {
    left: t,
    right: t
  } : {
    left: ((r = i.left) !== null && r !== void 0 ? r : 0) + t,
    right: ((n = i.right) !== null && n !== void 0 ? n : 0) + t
  };
}), gB = T(tn, vB, (e, t) => {
  var r, n;
  if (e == null)
    return {
      top: 0,
      bottom: 0
    };
  var {
    padding: i
  } = e;
  return typeof i == "string" ? {
    top: t,
    bottom: t
  } : {
    top: ((r = i.top) !== null && r !== void 0 ? r : 0) + t,
    bottom: ((n = i.bottom) !== null && n !== void 0 ? n : 0) + t
  };
}), _B = T([at, yB, Bs, Rs, (e, t, r) => r], (e, t, r, n, i) => {
  var {
    padding: a
  } = n;
  return i ? [a.left, r.width - a.right] : [e.left + t.left, e.left + e.width - t.right];
}), bB = T([at, ue, gB, Bs, Rs, (e, t, r) => r], (e, t, r, n, i, a) => {
  var {
    padding: o
  } = i;
  return a ? [n.height - o.bottom, o.top] : t === "horizontal" ? [e.top + e.height - r.bottom, e.top + r.top] : [e.top + r.top, e.top + e.height - r.bottom];
}), Ra = (e, t, r, n) => {
  var i;
  switch (t) {
    case "xAxis":
      return _B(e, r, n);
    case "yAxis":
      return bB(e, r, n);
    case "zAxis":
      return (i = Nd(e, r)) === null || i === void 0 ? void 0 : i.range;
    case "angleAxis":
      return Gb(e);
    case "radiusAxis":
      return Hb(e, r);
    default:
      return;
  }
}, f0 = T([Ue, Ra], Qs), wB = T([An, hB], qb), sl = T([Ue, An, wB, f0], qd);
T([$a, ol, Re], ZR);
function h0(e, t) {
  return e.id < t.id ? -1 : e.id > t.id ? 1 : 0;
}
var ll = (e, t) => t, ul = (e, t, r) => r, xB = T($s, ll, ul, (e, t, r) => e.filter((n) => n.orientation === t).filter((n) => n.mirror === r).sort(h0)), OB = T(Ls, ll, ul, (e, t, r) => e.filter((n) => n.orientation === t).filter((n) => n.mirror === r).sort(h0)), p0 = (e, t) => ({
  width: e.width,
  height: t.height
}), PB = (e, t) => {
  var r = typeof t.width == "number" ? t.width : Pa;
  return {
    width: r,
    height: e.height
  };
}, m0 = T(at, en, p0), EB = (e, t, r) => {
  switch (t) {
    case "top":
      return e.top;
    case "bottom":
      return r - e.bottom;
    default:
      return 0;
  }
}, AB = (e, t, r) => {
  switch (t) {
    case "left":
      return e.left;
    case "right":
      return r - e.right;
    default:
      return 0;
  }
}, SB = T(Zr, at, xB, ll, ul, (e, t, r, n, i) => {
  var a = {}, o;
  return r.forEach((s) => {
    var l = p0(t, s);
    o == null && (o = EB(t, n, e));
    var u = n === "top" && !i || n === "bottom" && i;
    a[s.id] = o - Number(u) * l.height, o += (u ? -1 : 1) * l.height;
  }), a;
}), jB = T(Xr, at, OB, ll, ul, (e, t, r, n, i) => {
  var a = {}, o;
  return r.forEach((s) => {
    var l = PB(t, s);
    o == null && (o = AB(t, n, e));
    var u = n === "left" && !i || n === "right" && i;
    a[s.id] = o - Number(u) * l.width, o += (u ? -1 : 1) * l.width;
  }), a;
}), kB = (e, t) => {
  var r = en(e, t);
  if (r != null)
    return SB(e, r.orientation, r.mirror);
}, TB = T([at, en, kB, (e, t) => t], (e, t, r, n) => {
  if (t != null) {
    var i = r == null ? void 0 : r[n];
    return i == null ? {
      x: e.left,
      y: 0
    } : {
      x: e.left,
      y: i
    };
  }
}), CB = (e, t) => {
  var r = tn(e, t);
  if (r != null)
    return jB(e, r.orientation, r.mirror);
}, DB = T([at, tn, CB, (e, t) => t], (e, t, r, n) => {
  if (t != null) {
    var i = r == null ? void 0 : r[n];
    return i == null ? {
      x: 0,
      y: e.top
    } : {
      x: i,
      y: e.top
    };
  }
}), v0 = T(at, tn, (e, t) => {
  var r = typeof t.width == "number" ? t.width : Pa;
  return {
    width: r,
    height: e.height
  };
}), jm = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return m0(e, r).width;
    case "yAxis":
      return v0(e, r).height;
    default:
      return;
  }
}, y0 = (e, t, r, n) => {
  if (r != null) {
    var {
      allowDuplicatedCategory: i,
      type: a,
      dataKey: o
    } = r, s = dr(e, n), l = t.map((u) => u.value);
    if (o && s && a === "category" && i && Qy(l))
      return l;
  }
}, Jd = T([ue, al, Ue, Re], y0), g0 = (e, t, r, n) => {
  if (!(r == null || r.dataKey == null)) {
    var {
      type: i,
      scale: a
    } = r, o = dr(e, n);
    if (o && (i === "number" || a !== "auto"))
      return t.map((s) => s.value);
  }
}, ef = T([ue, al, Ci, Re], g0), km = T([ue, KR, An, sl, Jd, ef, Ra, Zd, Re], (e, t, r, n, i, a, o, s, l) => {
  if (t != null) {
    var u = dr(e, l);
    return {
      angle: t.angle,
      interval: t.interval,
      minTickGap: t.minTickGap,
      orientation: t.orientation,
      tick: t.tick,
      tickCount: t.tickCount,
      tickFormatter: t.tickFormatter,
      ticks: t.ticks,
      type: t.type,
      unit: t.unit,
      axisType: l,
      categoricalDomain: a,
      duplicateDomain: i,
      isCategorical: u,
      niceTicks: s,
      range: o,
      realScaleType: r,
      scale: n
    };
  }
}), IB = (e, t, r, n, i, a, o, s, l) => {
  if (!(t == null || n == null)) {
    var u = dr(e, l), {
      type: c,
      ticks: d,
      tickCount: f
    } = t, h = (
      // @ts-expect-error This is testing for `scaleBand` but for band axis the type is reported as `band` so this looks like a dead code with a workaround elsewhere?
      r === "scaleBand" && typeof n.bandwidth == "function" ? n.bandwidth() / 2 : 2
    ), p = c === "category" && n.bandwidth ? n.bandwidth() / h : 0;
    p = l === "angleAxis" && a != null && a.length >= 2 ? dt(a[0] - a[1]) * 2 * p : p;
    var v = d || i;
    return v ? v.map((m, y) => {
      var _ = o ? o.indexOf(m) : m, O = n.map(_);
      return oe(O) ? {
        index: y,
        coordinate: O + p,
        value: m,
        offset: p
      } : null;
    }).filter(It) : u && s ? s.map((m, y) => {
      var _ = n.map(m);
      return oe(_) ? {
        coordinate: _ + p,
        value: m,
        index: y,
        offset: p
      } : null;
    }).filter(It) : n.ticks ? n.ticks(f).map((m, y) => {
      var _ = n.map(m);
      return oe(_) ? {
        coordinate: _ + p,
        value: m,
        index: y,
        offset: p
      } : null;
    }).filter(It) : n.domain().map((m, y) => {
      var _ = n.map(m);
      return oe(_) ? {
        coordinate: _ + p,
        // @ts-expect-error can't use Date as index
        value: o ? o[m] : m,
        index: y,
        offset: p
      } : null;
    }).filter(It);
  }
}, _0 = T([ue, Ci, An, sl, Zd, Ra, Jd, ef, Re], IB), MB = (e, t, r, n, i, a, o) => {
  if (!(t == null || r == null || n == null || n[0] === n[1])) {
    var s = dr(e, o), {
      tickCount: l
    } = t, u = 0;
    return u = o === "angleAxis" && (n == null ? void 0 : n.length) >= 2 ? dt(n[0] - n[1]) * 2 * u : u, s && a ? a.map((c, d) => {
      var f = r.map(c);
      return oe(f) ? {
        coordinate: f + u,
        value: c,
        index: d,
        offset: u
      } : null;
    }).filter(It) : r.ticks ? r.ticks(l).map((c, d) => {
      var f = r.map(c);
      return oe(f) ? {
        coordinate: f + u,
        value: c,
        index: d,
        offset: u
      } : null;
    }).filter(It) : r.domain().map((c, d) => {
      var f = r.map(c);
      return oe(f) ? {
        coordinate: f + u,
        // @ts-expect-error can't use unknown as index
        value: i ? i[c] : c,
        index: d,
        offset: u
      } : null;
    }).filter(It);
  }
}, kr = T([ue, Ci, sl, Ra, Jd, ef, Re], MB), Tr = T(Ue, sl, (e, t) => {
  if (!(e == null || t == null))
    return is(is({}, e), {}, {
      scale: t
    });
}), NB = T([Ue, An, Ud, f0], qd);
T((e, t, r) => Nd(e, r), NB, (e, t) => {
  if (!(e == null || t == null))
    return is(is({}, e), {}, {
      scale: t
    });
});
var $B = T([ue, $s, Ls], (e, t, r) => {
  switch (e) {
    case "horizontal":
      return t.some((n) => n.reversed) ? "right-to-left" : "left-to-right";
    case "vertical":
      return r.some((n) => n.reversed) ? "bottom-to-top" : "top-to-bottom";
    case "centric":
    case "radial":
      return "left-to-right";
    default:
      return;
  }
}), b0 = (e) => e.options.defaultTooltipEventType, w0 = (e) => e.options.validateTooltipEventTypes;
function x0(e, t, r) {
  if (e == null)
    return t;
  var n = e ? "axis" : "item";
  return r == null ? t : r.includes(n) ? n : t;
}
function tf(e, t) {
  var r = b0(e), n = w0(e);
  return x0(t, r, n);
}
function LB(e) {
  return H((t) => tf(t, e));
}
var O0 = (e, t) => {
  var r, n = Number(t);
  if (!(sr(n) || t == null))
    return n >= 0 ? e == null || (r = e[n]) === null || r === void 0 ? void 0 : r.value : void 0;
}, RB = (e) => e.tooltip.settings, un = {
  active: !1,
  index: null,
  dataKey: void 0,
  graphicalItemId: void 0,
  coordinate: void 0
}, BB = {
  itemInteraction: {
    click: un,
    hover: un
  },
  axisInteraction: {
    click: un,
    hover: un
  },
  keyboardInteraction: un,
  syncInteraction: {
    active: !1,
    index: null,
    dataKey: void 0,
    label: void 0,
    coordinate: void 0,
    sourceViewBox: void 0,
    graphicalItemId: void 0
  },
  tooltipItemPayloads: [],
  settings: {
    shared: void 0,
    trigger: "hover",
    axisId: 0,
    active: !1,
    defaultIndex: void 0
  }
}, P0 = Nt({
  name: "tooltip",
  initialState: BB,
  reducers: {
    addTooltipEntrySettings: {
      reducer(e, t) {
        e.tooltipItemPayloads.push(t.payload);
      },
      prepare: De()
    },
    replaceTooltipEntrySettings: {
      reducer(e, t) {
        var {
          prev: r,
          next: n
        } = t.payload, i = or(e).tooltipItemPayloads.indexOf(r);
        i > -1 && (e.tooltipItemPayloads[i] = n);
      },
      prepare: De()
    },
    removeTooltipEntrySettings: {
      reducer(e, t) {
        var r = or(e).tooltipItemPayloads.indexOf(t.payload);
        r > -1 && e.tooltipItemPayloads.splice(r, 1);
      },
      prepare: De()
    },
    setTooltipSettingsState(e, t) {
      e.settings = t.payload;
    },
    setActiveMouseOverItemIndex(e, t) {
      e.syncInteraction.active = !1, e.keyboardInteraction.active = !1, e.itemInteraction.hover.active = !0, e.itemInteraction.hover.index = t.payload.activeIndex, e.itemInteraction.hover.dataKey = t.payload.activeDataKey, e.itemInteraction.hover.graphicalItemId = t.payload.activeGraphicalItemId, e.itemInteraction.hover.coordinate = t.payload.activeCoordinate;
    },
    mouseLeaveChart(e) {
      e.itemInteraction.hover.active = !1, e.axisInteraction.hover.active = !1;
    },
    mouseLeaveItem(e) {
      e.itemInteraction.hover.active = !1;
    },
    setActiveClickItemIndex(e, t) {
      e.syncInteraction.active = !1, e.itemInteraction.click.active = !0, e.keyboardInteraction.active = !1, e.itemInteraction.click.index = t.payload.activeIndex, e.itemInteraction.click.dataKey = t.payload.activeDataKey, e.itemInteraction.click.graphicalItemId = t.payload.activeGraphicalItemId, e.itemInteraction.click.coordinate = t.payload.activeCoordinate;
    },
    setMouseOverAxisIndex(e, t) {
      e.syncInteraction.active = !1, e.axisInteraction.hover.active = !0, e.keyboardInteraction.active = !1, e.axisInteraction.hover.index = t.payload.activeIndex, e.axisInteraction.hover.dataKey = t.payload.activeDataKey, e.axisInteraction.hover.coordinate = t.payload.activeCoordinate;
    },
    setMouseClickAxisIndex(e, t) {
      e.syncInteraction.active = !1, e.keyboardInteraction.active = !1, e.axisInteraction.click.active = !0, e.axisInteraction.click.index = t.payload.activeIndex, e.axisInteraction.click.dataKey = t.payload.activeDataKey, e.axisInteraction.click.coordinate = t.payload.activeCoordinate;
    },
    setSyncInteraction(e, t) {
      e.syncInteraction = t.payload;
    },
    setKeyboardInteraction(e, t) {
      e.keyboardInteraction.active = t.payload.active, e.keyboardInteraction.index = t.payload.activeIndex, e.keyboardInteraction.coordinate = t.payload.activeCoordinate;
    }
  }
}), {
  addTooltipEntrySettings: zB,
  replaceTooltipEntrySettings: FB,
  removeTooltipEntrySettings: WB,
  setTooltipSettingsState: KB,
  setActiveMouseOverItemIndex: E0,
  mouseLeaveItem: VB,
  mouseLeaveChart: A0,
  setActiveClickItemIndex: GB,
  setMouseOverAxisIndex: S0,
  setMouseClickAxisIndex: HB,
  setSyncInteraction: tc,
  setKeyboardInteraction: rc
} = P0.actions, YB = P0.reducer;
function Tm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function so(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Tm(Object(r), !0).forEach(function(n) {
      UB(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Tm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function UB(e, t, r) {
  return (t = qB(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function qB(e) {
  var t = XB(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function XB(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function ZB(e, t, r) {
  return t === "axis" ? r === "click" ? e.axisInteraction.click : e.axisInteraction.hover : r === "click" ? e.itemInteraction.click : e.itemInteraction.hover;
}
function QB(e) {
  return e.index != null;
}
var j0 = (e, t, r, n) => {
  if (t == null)
    return un;
  var i = ZB(e, t, r);
  if (i == null)
    return un;
  if (i.active)
    return i;
  if (e.keyboardInteraction.active)
    return e.keyboardInteraction;
  if (e.syncInteraction.active && e.syncInteraction.index != null)
    return e.syncInteraction;
  var a = e.settings.active === !0;
  if (QB(i)) {
    if (a)
      return so(so({}, i), {}, {
        active: !0
      });
  } else if (n != null)
    return {
      active: !0,
      coordinate: void 0,
      dataKey: void 0,
      index: n,
      graphicalItemId: void 0
    };
  return so(so({}, un), {}, {
    coordinate: i.coordinate
  });
};
function JB(e) {
  if (typeof e == "number")
    return Number.isFinite(e) ? e : void 0;
  if (e instanceof Date) {
    var t = e.valueOf();
    return Number.isFinite(t) ? t : void 0;
  }
  var r = Number(e);
  return Number.isFinite(r) ? r : void 0;
}
function ez(e, t) {
  var r = JB(e), n = t[0], i = t[1];
  if (r === void 0)
    return !1;
  var a = Math.min(n, i), o = Math.max(n, i);
  return r >= a && r <= o;
}
function tz(e, t, r) {
  if (r == null || t == null)
    return !0;
  var n = _e(e, t);
  return n == null || !Yr(r) ? !0 : ez(n, r);
}
var rf = (e, t, r, n) => {
  var i = e == null ? void 0 : e.index;
  if (i == null)
    return null;
  var a = Number(i);
  if (!oe(a))
    return i;
  var o = 0, s = 1 / 0;
  t.length > 0 && (s = t.length - 1);
  var l = Math.max(o, Math.min(a, s)), u = t[l];
  return u == null || tz(u, r, n) ? String(l) : null;
}, k0 = (e, t, r, n, i, a, o) => {
  if (a != null) {
    var s = o[0], l = s == null ? void 0 : s.getPosition(a);
    if (l != null)
      return l;
    var u = i == null ? void 0 : i[Number(a)];
    if (u)
      switch (r) {
        case "horizontal":
          return {
            x: u.coordinate,
            y: (n.top + t) / 2
          };
        default:
          return {
            x: (n.left + e) / 2,
            y: u.coordinate
          };
      }
  }
}, T0 = (e, t, r, n) => {
  if (t === "axis")
    return e.tooltipItemPayloads;
  if (e.tooltipItemPayloads.length === 0)
    return [];
  var i;
  if (r === "hover" ? i = e.itemInteraction.hover.graphicalItemId : i = e.itemInteraction.click.graphicalItemId, i == null && n != null) {
    var a = e.tooltipItemPayloads[0];
    return a != null ? [a] : [];
  }
  return e.tooltipItemPayloads.filter((o) => {
    var s;
    return ((s = o.settings) === null || s === void 0 ? void 0 : s.graphicalItemId) === i;
  });
}, C0 = (e) => e.options.tooltipPayloadSearcher, Ii = (e) => e.tooltip;
function Cm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Dm(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Cm(Object(r), !0).forEach(function(n) {
      rz(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Cm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function rz(e, t, r) {
  return (t = nz(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function nz(e) {
  var t = iz(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function iz(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function az(e, t) {
  return e ?? t;
}
var D0 = (e, t, r, n, i, a, o) => {
  if (!(t == null || a == null)) {
    var {
      chartData: s,
      computedData: l,
      dataStartIndex: u,
      dataEndIndex: c
    } = r, d = [];
    return e.reduce((f, h) => {
      var p, {
        dataDefinedOnItem: v,
        settings: m
      } = h, y = az(v, s), _ = Array.isArray(y) ? u_(y, u, c) : y, O = (p = m == null ? void 0 : m.dataKey) !== null && p !== void 0 ? p : n, b = m == null ? void 0 : m.nameKey, x;
      if (n && Array.isArray(_) && /*
       * findEntryInArray won't work for Scatter because Scatter provides an array of arrays
       * as tooltip payloads and findEntryInArray is not prepared to handle that.
       * Sad but also ScatterChart only allows 'item' tooltipEventType
       * and also this is only a problem if there are multiple Scatters and each has its own data array
       * so let's fix that some other time.
       */
      !Array.isArray(_[0]) && /*
       * If the tooltipEventType is 'axis', we should search for the dataKey in the sliced data
       * because thanks to allowDuplicatedCategory=false, the order of elements in the array
       * no longer matches the order of elements in the original data
       * and so we need to search by the active dataKey + label rather than by index.
       *
       * The same happens if multiple graphical items are present in the chart
       * and each of them has its own data array. Those arrays get concatenated
       * and again the tooltip index no longer matches the original data.
       *
       * On the other hand the tooltipEventType 'item' should always search by index
       * because we get the index from interacting over the individual elements
       * which is always accurate, irrespective of the allowDuplicatedCategory setting.
       */
      o === "axis" ? x = Jy(_, n, i) : x = a(_, t, l, b), Array.isArray(x))
        x.forEach((E) => {
          var S = Dm(Dm({}, m), {}, {
            // @ts-expect-error we're assuming that item has name and unit properties
            name: E.name,
            // @ts-expect-error we're assuming that item has name and unit properties
            unit: E.unit,
            // color and fill are erased to keep 100% the identical behaviour to recharts 2.x - but there's nothing stopping us from returning them here. It's technically a breaking change.
            color: void 0,
            // color and fill are erased to keep 100% the identical behaviour to recharts 2.x - but there's nothing stopping us from returning them here. It's technically a breaking change.
            fill: void 0
          });
          f.push(Rh({
            tooltipEntrySettings: S,
            // @ts-expect-error we're assuming that item has name and unit properties
            dataKey: E.dataKey,
            // @ts-expect-error we're assuming that item has name and unit properties
            payload: E.payload,
            // @ts-expect-error getValueByDataKey does not validate the output type
            value: _e(E.payload, E.dataKey),
            // @ts-expect-error we're assuming that item has name and unit properties
            name: E.name
          }));
        });
      else {
        var w;
        f.push(Rh({
          tooltipEntrySettings: m,
          dataKey: O,
          payload: x,
          // @ts-expect-error getValueByDataKey does not validate the output type
          value: _e(x, O),
          // @ts-expect-error getValueByDataKey does not validate the output type
          name: (w = _e(x, b)) !== null && w !== void 0 ? w : m == null ? void 0 : m.name
        }));
      }
      return f;
    }, d);
  }
}, nf = T([st, Qb, kd], c0), oz = T([(e) => e.graphicalItems.cartesianItems, (e) => e.graphicalItems.polarItems], (e, t) => [...e, ...t]), sz = T([pt, Ti], $d), Mi = T([oz, st, sz], Ld, {
  memoizeOptions: {
    resultEqualityCheck: il
  }
}), lz = T([Mi], (e) => e.filter(rl)), uz = T([Mi], Rd, {
  memoizeOptions: {
    resultEqualityCheck: il
  }
}), Ni = T([uz, Jr], Bd), cz = T([lz, Jr, st], Ub), af = T([Ni, st, Mi], Fd), I0 = T([st], Wd), dz = T([st], (e) => e.allowDataOverflow), M0 = T([I0, dz], jb), fz = T([Mi], (e) => e.filter(rl)), hz = T([cz, fz, Ia, Fb], r0), pz = T([hz, Jr, pt, M0], n0), mz = T([Mi], e0), vz = T([Ni, st, mz, ol, pt], Gd, {
  memoizeOptions: {
    resultEqualityCheck: nl
  }
}), yz = T([i0, pt, Ti], Di), gz = T([yz, pt], s0), _z = T([a0, pt, Ti], Di), bz = T([_z, pt], l0), wz = T([o0, pt, Ti], Di), xz = T([wz, pt], u0), Oz = T([gz, xz, bz], os), Pz = T([st, I0, M0, pz, vz, Oz, ue, pt], Hd), Ba = T([st, ue, Ni, af, Ia, pt, Pz], Yd), Ez = T([Ba, st, nf], Xd), Az = T([st, Ba, Ez, pt], Qd), N0 = (e) => {
  var t = pt(e), r = Ti(e), n = !1;
  return Ra(e, t, r, n);
}, $0 = T([st, N0], Qs), L0 = T([st, nf, Az, $0], qd), Sz = T([ue, af, st, pt], y0), jz = T([ue, af, st, pt], g0), kz = (e, t, r, n, i, a, o, s) => {
  if (t) {
    var {
      type: l
    } = t, u = dr(e, s);
    if (n) {
      var c = r === "scaleBand" && n.bandwidth ? n.bandwidth() / 2 : 2, d = l === "category" && n.bandwidth ? n.bandwidth() / c : 0;
      return d = s === "angleAxis" && i != null && (i == null ? void 0 : i.length) >= 2 ? dt(i[0] - i[1]) * 2 * d : d, u && o ? o.map((f, h) => {
        var p = n.map(f);
        return oe(p) ? {
          coordinate: p + d,
          value: f,
          index: h,
          offset: d
        } : null;
      }).filter(It) : n.domain().map((f, h) => {
        var p = n.map(f);
        return oe(p) ? {
          coordinate: p + d,
          // @ts-expect-error can't use Date as an index
          value: a ? a[f] : f,
          index: h,
          offset: d
        } : null;
      }).filter(It);
    }
  }
}, rn = T([ue, st, nf, L0, N0, Sz, jz, pt], kz), of = T([b0, w0, RB], (e, t, r) => x0(r.shared, e, t)), R0 = (e) => e.tooltip.settings.trigger, sf = (e) => e.tooltip.settings.defaultIndex, za = T([Ii, of, R0, sf], j0), yn = T([za, Ni, La, Ba], rf), B0 = T([rn, yn], O0), lf = T([za], (e) => {
  if (e)
    return e.dataKey;
}), Tz = T([za], (e) => {
  if (e)
    return e.graphicalItemId;
}), z0 = T([Ii, of, R0, sf], T0), Cz = T([Xr, Zr, ue, at, rn, sf, z0], k0), Dz = T([za, Cz], (e, t) => e != null && e.coordinate ? e.coordinate : t), Iz = T([za], (e) => {
  var t;
  return (t = e == null ? void 0 : e.active) !== null && t !== void 0 ? t : !1;
}), Mz = T([z0, yn, Jr, La, B0, C0, of], D0), Nz = T([Mz], (e) => {
  if (e != null) {
    var t = e.map((r) => r.payload).filter((r) => r != null);
    return Array.from(new Set(t));
  }
});
function Im(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Mm(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Im(Object(r), !0).forEach(function(n) {
      $z(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Im(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function $z(e, t, r) {
  return (t = Lz(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Lz(e) {
  var t = Rz(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Rz(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Bz = () => H(st), zz = () => {
  var e = Bz(), t = H(rn), r = H(L0);
  return vn(!e || !r ? void 0 : Mm(Mm({}, e), {}, {
    scale: r
  }), t);
};
function Nm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function si(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Nm(Object(r), !0).forEach(function(n) {
      Fz(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Nm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Fz(e, t, r) {
  return (t = Wz(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Wz(e) {
  var t = Kz(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Kz(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Vz = (e, t, r, n) => {
  var i = t.find((a) => a && a.index === r);
  if (i) {
    if (e === "horizontal")
      return {
        x: i.coordinate,
        y: n.chartY
      };
    if (e === "vertical")
      return {
        x: n.chartX,
        y: i.coordinate
      };
  }
  return {
    x: 0,
    y: 0
  };
}, Gz = (e, t, r, n) => {
  var i = t.find((u) => u && u.index === r);
  if (i) {
    if (e === "centric") {
      var a = i.coordinate, {
        radius: o
      } = n;
      return si(si(si({}, n), rt(n.cx, n.cy, o, a)), {}, {
        angle: a,
        radius: o
      });
    }
    var s = i.coordinate, {
      angle: l
    } = n;
    return si(si(si({}, n), rt(n.cx, n.cy, s, l)), {}, {
      angle: l,
      radius: s
    });
  }
  return {
    angle: 0,
    clockWise: !1,
    cx: 0,
    cy: 0,
    endAngle: 0,
    innerRadius: 0,
    outerRadius: 0,
    radius: 0,
    startAngle: 0,
    x: 0,
    y: 0
  };
};
function Hz(e, t) {
  var {
    chartX: r,
    chartY: n
  } = e;
  return r >= t.left && r <= t.left + t.width && n >= t.top && n <= t.top + t.height;
}
var F0 = (e, t, r, n, i) => {
  var a, o = (a = t == null ? void 0 : t.length) !== null && a !== void 0 ? a : 0;
  if (o <= 1 || e == null)
    return 0;
  if (n === "angleAxis" && i != null && Math.abs(Math.abs(i[1] - i[0]) - 360) <= 1e-6)
    for (var s = 0; s < o; s++) {
      var l, u, c, d, f, h = s > 0 ? (l = r[s - 1]) === null || l === void 0 ? void 0 : l.coordinate : (u = r[o - 1]) === null || u === void 0 ? void 0 : u.coordinate, p = (c = r[s]) === null || c === void 0 ? void 0 : c.coordinate, v = s >= o - 1 ? (d = r[0]) === null || d === void 0 ? void 0 : d.coordinate : (f = r[s + 1]) === null || f === void 0 ? void 0 : f.coordinate, m = void 0;
      if (!(h == null || p == null || v == null))
        if (dt(p - h) !== dt(v - p)) {
          var y = [];
          if (dt(v - p) === dt(i[1] - i[0])) {
            m = v;
            var _ = p + i[1] - i[0];
            y[0] = Math.min(_, (_ + h) / 2), y[1] = Math.max(_, (_ + h) / 2);
          } else {
            m = h;
            var O = v + i[1] - i[0];
            y[0] = Math.min(p, (O + p) / 2), y[1] = Math.max(p, (O + p) / 2);
          }
          var b = [Math.min(p, (m + p) / 2), Math.max(p, (m + p) / 2)];
          if (e > b[0] && e <= b[1] || e >= y[0] && e <= y[1]) {
            var x;
            return (x = r[s]) === null || x === void 0 ? void 0 : x.index;
          }
        } else {
          var w = Math.min(h, v), E = Math.max(h, v);
          if (e > (w + p) / 2 && e <= (E + p) / 2) {
            var S;
            return (S = r[s]) === null || S === void 0 ? void 0 : S.index;
          }
        }
    }
  else if (t)
    for (var k = 0; k < o; k++) {
      var C = t[k];
      if (C != null) {
        var I = t[k + 1], j = t[k - 1];
        if (k === 0 && I != null && e <= (C.coordinate + I.coordinate) / 2 || k === o - 1 && j != null && e > (C.coordinate + j.coordinate) / 2 || k > 0 && k < o - 1 && j != null && I != null && e > (C.coordinate + j.coordinate) / 2 && e <= (C.coordinate + I.coordinate) / 2)
          return C.index;
      }
    }
  return -1;
}, W0 = () => H(kd), uf = (e, t) => t, K0 = (e, t, r) => r, cf = (e, t, r, n) => n, Yz = T(rn, (e) => Ss(e, (t) => t.coordinate)), df = T([Ii, uf, K0, cf], j0), ff = T([df, Ni, La, Ba], rf), Uz = (e, t, r) => {
  if (t != null) {
    var n = Ii(e);
    return t === "axis" ? r === "hover" ? n.axisInteraction.hover.dataKey : n.axisInteraction.click.dataKey : r === "hover" ? n.itemInteraction.hover.dataKey : n.itemInteraction.click.dataKey;
  }
}, V0 = T([Ii, uf, K0, cf], T0), ss = T([Xr, Zr, ue, at, rn, cf, V0], k0), qz = T([df, ss], (e, t) => {
  var r;
  return (r = e.coordinate) !== null && r !== void 0 ? r : t;
}), G0 = T([rn, ff], O0), Xz = T([V0, ff, Jr, La, G0, C0, uf], D0), Zz = T([df, ff], (e, t) => ({
  isActive: e.active && t != null,
  activeIndex: t
})), Qz = (e, t, r, n, i, a, o) => {
  if (!(!e || !r || !n || !i) && Hz(e, o)) {
    var s = SM(e, t), l = F0(s, a, i, r, n), u = Vz(t, i, l, e);
    return {
      activeIndex: String(l),
      activeCoordinate: u
    };
  }
}, Jz = (e, t, r, n, i, a, o) => {
  if (!(!e || !n || !i || !a || !r)) {
    var s = F2(e, r);
    if (s) {
      var l = jM(s, t), u = F0(l, o, a, n, i), c = Gz(t, a, u, s);
      return {
        activeIndex: String(u),
        activeCoordinate: c
      };
    }
  }
}, eF = (e, t, r, n, i, a, o, s) => {
  if (!(!e || !t || !n || !i || !a))
    return t === "horizontal" || t === "vertical" ? Qz(e, t, n, i, a, o, s) : Jz(e, t, r, n, i, a, o);
}, tF = T((e) => e.zIndex.zIndexMap, (e, t) => t, (e, t, r) => r, (e, t, r) => {
  if (t != null) {
    var n = e[t];
    if (n != null)
      return r ? n.panoramaElement : n.element;
  }
}), rF = T((e) => e.zIndex.zIndexMap, (e) => {
  var t = Object.keys(e).map((n) => parseInt(n, 10)).concat(Object.values(Qe)), r = Array.from(new Set(t));
  return r.sort((n, i) => n - i);
}, {
  memoizeOptions: {
    resultEqualityCheck: LR
  }
});
function $m(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Lm(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? $m(Object(r), !0).forEach(function(n) {
      nF(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : $m(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function nF(e, t, r) {
  return (t = iF(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function iF(e) {
  var t = aF(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function aF(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var oF = {}, sF = {
  zIndexMap: Object.values(Qe).reduce((e, t) => Lm(Lm({}, e), {}, {
    [t]: {
      element: void 0,
      panoramaElement: void 0,
      consumers: 0
    }
  }), oF)
}, lF = new Set(Object.values(Qe));
function uF(e) {
  return lF.has(e);
}
var H0 = Nt({
  name: "zIndex",
  initialState: sF,
  reducers: {
    registerZIndexPortal: {
      reducer: (e, t) => {
        var {
          zIndex: r
        } = t.payload;
        e.zIndexMap[r] ? e.zIndexMap[r].consumers += 1 : e.zIndexMap[r] = {
          consumers: 1,
          element: void 0,
          panoramaElement: void 0
        };
      },
      prepare: De()
    },
    unregisterZIndexPortal: {
      reducer: (e, t) => {
        var {
          zIndex: r
        } = t.payload;
        e.zIndexMap[r] && (e.zIndexMap[r].consumers -= 1, e.zIndexMap[r].consumers <= 0 && !uF(r) && delete e.zIndexMap[r]);
      },
      prepare: De()
    },
    registerZIndexPortalElement: {
      reducer: (e, t) => {
        var {
          zIndex: r,
          element: n,
          isPanorama: i
        } = t.payload;
        e.zIndexMap[r] ? i ? e.zIndexMap[r].panoramaElement = n : e.zIndexMap[r].element = n : e.zIndexMap[r] = {
          consumers: 0,
          element: i ? void 0 : n,
          panoramaElement: i ? n : void 0
        };
      },
      prepare: De()
    },
    unregisterZIndexPortalElement: {
      reducer: (e, t) => {
        var {
          zIndex: r
        } = t.payload;
        e.zIndexMap[r] && (t.payload.isPanorama ? e.zIndexMap[r].panoramaElement = void 0 : e.zIndexMap[r].element = void 0);
      },
      prepare: De()
    }
  }
}), {
  registerZIndexPortal: cF,
  unregisterZIndexPortal: dF,
  registerZIndexPortalElement: fF,
  unregisterZIndexPortalElement: hF
} = H0.actions, pF = H0.reducer;
function Tt(e) {
  var {
    zIndex: t,
    children: r
  } = e, n = tN(), i = n && t !== void 0 && t !== 0, a = ft(), o = ke();
  wt(() => i ? (o(cF({
    zIndex: t
  })), () => {
    o(dF({
      zIndex: t
    }));
  }) : wn, [o, t, i]);
  var s = H((l) => tF(l, t, a));
  return i ? s ? /* @__PURE__ */ ur(r, s) : null : r;
}
function nc() {
  return nc = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, nc.apply(null, arguments);
}
function Rm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function lo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Rm(Object(r), !0).forEach(function(n) {
      mF(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Rm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function mF(e, t, r) {
  return (t = vF(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function vF(e) {
  var t = yF(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function yF(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function gF(e) {
  var {
    cursor: t,
    cursorComp: r,
    cursorProps: n
  } = e;
  return /* @__PURE__ */ Wt(t) ? /* @__PURE__ */ Oi(t, n) : /* @__PURE__ */ ty(r, n);
}
function _F(e) {
  var t, {
    coordinate: r,
    payload: n,
    index: i,
    offset: a,
    tooltipAxisBandSize: o,
    layout: s,
    cursor: l,
    tooltipEventType: u,
    chartName: c
  } = e, d = r, f = n, h = i;
  if (!l || !d || c !== "ScatterChart" && u !== "axis")
    return null;
  var p, v, m;
  if (c === "ScatterChart")
    p = d, v = t2, m = Qe.cursorLine;
  else if (c === "BarChart")
    p = r2(s, d, a, o), v = B_, m = Qe.cursorRectangle;
  else if (s === "radial" && tg(d)) {
    var {
      cx: y,
      cy: _,
      radius: O,
      startAngle: b,
      endAngle: x
    } = F_(d);
    p = {
      cx: y,
      cy: _,
      startAngle: b,
      endAngle: x,
      innerRadius: O,
      outerRadius: O
    }, v = K_, m = Qe.cursorLine;
  } else
    p = {
      points: G2(s, d, a)
    }, v = hi, m = Qe.cursorLine;
  var w = typeof l == "object" && "className" in l ? l.className : void 0, E = lo(lo(lo(lo({
    stroke: "#ccc",
    pointerEvents: "none"
  }, a), p), Vn(l)), {}, {
    payload: f,
    payloadIndex: h,
    className: de("recharts-tooltip-cursor", w)
  });
  return /* @__PURE__ */ g.createElement(Tt, {
    zIndex: (t = e.zIndex) !== null && t !== void 0 ? t : m
  }, /* @__PURE__ */ g.createElement(gF, {
    cursor: l,
    cursorComp: v,
    cursorProps: E
  }));
}
function bF(e) {
  var t = zz(), r = x_(), n = On(), i = W0();
  return t == null || r == null || n == null || i == null ? null : /* @__PURE__ */ g.createElement(_F, nc({}, e, {
    offset: r,
    layout: n,
    tooltipAxisBandSize: t,
    chartName: i
  }));
}
var Y0 = /* @__PURE__ */ Ne(null), wF = () => He(Y0), U0 = { exports: {} };
(function(e) {
  var t = Object.prototype.hasOwnProperty, r = "~";
  function n() {
  }
  Object.create && (n.prototype = /* @__PURE__ */ Object.create(null), new n().__proto__ || (r = !1));
  function i(l, u, c) {
    this.fn = l, this.context = u, this.once = c || !1;
  }
  function a(l, u, c, d, f) {
    if (typeof c != "function")
      throw new TypeError("The listener must be a function");
    var h = new i(c, d || l, f), p = r ? r + u : u;
    return l._events[p] ? l._events[p].fn ? l._events[p] = [l._events[p], h] : l._events[p].push(h) : (l._events[p] = h, l._eventsCount++), l;
  }
  function o(l, u) {
    --l._eventsCount === 0 ? l._events = new n() : delete l._events[u];
  }
  function s() {
    this._events = new n(), this._eventsCount = 0;
  }
  s.prototype.eventNames = function() {
    var u = [], c, d;
    if (this._eventsCount === 0) return u;
    for (d in c = this._events)
      t.call(c, d) && u.push(r ? d.slice(1) : d);
    return Object.getOwnPropertySymbols ? u.concat(Object.getOwnPropertySymbols(c)) : u;
  }, s.prototype.listeners = function(u) {
    var c = r ? r + u : u, d = this._events[c];
    if (!d) return [];
    if (d.fn) return [d.fn];
    for (var f = 0, h = d.length, p = new Array(h); f < h; f++)
      p[f] = d[f].fn;
    return p;
  }, s.prototype.listenerCount = function(u) {
    var c = r ? r + u : u, d = this._events[c];
    return d ? d.fn ? 1 : d.length : 0;
  }, s.prototype.emit = function(u, c, d, f, h, p) {
    var v = r ? r + u : u;
    if (!this._events[v]) return !1;
    var m = this._events[v], y = arguments.length, _, O;
    if (m.fn) {
      switch (m.once && this.removeListener(u, m.fn, void 0, !0), y) {
        case 1:
          return m.fn.call(m.context), !0;
        case 2:
          return m.fn.call(m.context, c), !0;
        case 3:
          return m.fn.call(m.context, c, d), !0;
        case 4:
          return m.fn.call(m.context, c, d, f), !0;
        case 5:
          return m.fn.call(m.context, c, d, f, h), !0;
        case 6:
          return m.fn.call(m.context, c, d, f, h, p), !0;
      }
      for (O = 1, _ = new Array(y - 1); O < y; O++)
        _[O - 1] = arguments[O];
      m.fn.apply(m.context, _);
    } else {
      var b = m.length, x;
      for (O = 0; O < b; O++)
        switch (m[O].once && this.removeListener(u, m[O].fn, void 0, !0), y) {
          case 1:
            m[O].fn.call(m[O].context);
            break;
          case 2:
            m[O].fn.call(m[O].context, c);
            break;
          case 3:
            m[O].fn.call(m[O].context, c, d);
            break;
          case 4:
            m[O].fn.call(m[O].context, c, d, f);
            break;
          default:
            if (!_) for (x = 1, _ = new Array(y - 1); x < y; x++)
              _[x - 1] = arguments[x];
            m[O].fn.apply(m[O].context, _);
        }
    }
    return !0;
  }, s.prototype.on = function(u, c, d) {
    return a(this, u, c, d, !1);
  }, s.prototype.once = function(u, c, d) {
    return a(this, u, c, d, !0);
  }, s.prototype.removeListener = function(u, c, d, f) {
    var h = r ? r + u : u;
    if (!this._events[h]) return this;
    if (!c)
      return o(this, h), this;
    var p = this._events[h];
    if (p.fn)
      p.fn === c && (!f || p.once) && (!d || p.context === d) && o(this, h);
    else {
      for (var v = 0, m = [], y = p.length; v < y; v++)
        (p[v].fn !== c || f && !p[v].once || d && p[v].context !== d) && m.push(p[v]);
      m.length ? this._events[h] = m.length === 1 ? m[0] : m : o(this, h);
    }
    return this;
  }, s.prototype.removeAllListeners = function(u) {
    var c;
    return u ? (c = r ? r + u : u, this._events[c] && o(this, c)) : (this._events = new n(), this._eventsCount = 0), this;
  }, s.prototype.off = s.prototype.removeListener, s.prototype.addListener = s.prototype.on, s.prefixed = r, s.EventEmitter = s, e.exports = s;
})(U0);
var xF = U0.exports;
const OF = /* @__PURE__ */ bn(xF);
var pa = new OF(), ic = "recharts.syncEvent.tooltip", Bm = "recharts.syncEvent.brush", cl = (e, t) => {
  if (t && Array.isArray(e)) {
    var r = Number.parseInt(t, 10);
    if (!sr(r))
      return e[r];
  }
}, PF = {
  chartName: "",
  tooltipPayloadSearcher: () => {
  },
  eventEmitter: void 0,
  defaultTooltipEventType: "axis"
}, q0 = Nt({
  name: "options",
  initialState: PF,
  reducers: {
    createEventEmitter: (e) => {
      e.eventEmitter == null && (e.eventEmitter = Symbol("rechartsEventEmitter"));
    }
  }
}), EF = q0.reducer, {
  createEventEmitter: AF
} = q0.actions;
function SF(e) {
  return e.tooltip.syncInteraction;
}
var jF = {
  chartData: void 0,
  computedData: void 0,
  dataStartIndex: 0,
  dataEndIndex: 0
}, X0 = Nt({
  name: "chartData",
  initialState: jF,
  reducers: {
    setChartData(e, t) {
      if (e.chartData = t.payload, t.payload == null) {
        e.dataStartIndex = 0, e.dataEndIndex = 0;
        return;
      }
      t.payload.length > 0 && e.dataEndIndex !== t.payload.length - 1 && (e.dataEndIndex = t.payload.length - 1);
    },
    setComputedData(e, t) {
      e.computedData = t.payload;
    },
    setDataStartEndIndexes(e, t) {
      var {
        startIndex: r,
        endIndex: n
      } = t.payload;
      r != null && (e.dataStartIndex = r), n != null && (e.dataEndIndex = n);
    }
  }
}), {
  setChartData: zm,
  setDataStartEndIndexes: kF,
  setComputedData: _5
} = X0.actions, TF = X0.reducer, CF = ["x", "y"];
function Fm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function li(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Fm(Object(r), !0).forEach(function(n) {
      DF(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Fm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function DF(e, t, r) {
  return (t = IF(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function IF(e) {
  var t = MF(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function MF(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function NF(e, t) {
  if (e == null) return {};
  var r, n, i = $F(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function $F(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function LF() {
  var e = H(Td), t = H(Cd), r = ke(), n = H(Wb), i = H(rn), a = On(), o = Fs(), s = H((l) => l.rootProps.className);
  se(() => {
    if (e == null)
      return wn;
    var l = (u, c, d) => {
      if (t !== d && e === u) {
        if (n === "index") {
          var f;
          if (o && c !== null && c !== void 0 && (f = c.payload) !== null && f !== void 0 && f.coordinate && c.payload.sourceViewBox) {
            var h = c.payload.coordinate, {
              x: p,
              y: v
            } = h, m = NF(h, CF), {
              x: y,
              y: _,
              width: O,
              height: b
            } = c.payload.sourceViewBox, x = li(li({}, m), {}, {
              x: o.x + (O ? (p - y) / O : 0) * o.width,
              y: o.y + (b ? (v - _) / b : 0) * o.height
            });
            r(li(li({}, c), {}, {
              payload: li(li({}, c.payload), {}, {
                coordinate: x
              })
            }));
          } else
            r(c);
          return;
        }
        if (i != null) {
          var w;
          if (typeof n == "function") {
            var E = {
              activeTooltipIndex: c.payload.index == null ? void 0 : Number(c.payload.index),
              isTooltipActive: c.payload.active,
              activeIndex: c.payload.index == null ? void 0 : Number(c.payload.index),
              activeLabel: c.payload.label,
              activeDataKey: c.payload.dataKey,
              activeCoordinate: c.payload.coordinate
            }, S = n(i, E);
            w = i[S];
          } else n === "value" && (w = i.find((Y) => String(Y.value) === c.payload.label));
          var {
            coordinate: k
          } = c.payload;
          if (w == null || c.payload.active === !1 || k == null || o == null) {
            r(tc({
              active: !1,
              coordinate: void 0,
              dataKey: void 0,
              index: null,
              label: void 0,
              sourceViewBox: void 0,
              graphicalItemId: void 0
            }));
            return;
          }
          var {
            x: C,
            y: I
          } = k, j = Math.min(C, o.x + o.width), M = Math.min(I, o.y + o.height), $ = {
            x: a === "horizontal" ? w.coordinate : j,
            y: a === "horizontal" ? M : w.coordinate
          }, z = tc({
            active: c.payload.active,
            coordinate: $,
            dataKey: c.payload.dataKey,
            index: String(w.index),
            label: c.payload.label,
            sourceViewBox: c.payload.sourceViewBox,
            graphicalItemId: c.payload.graphicalItemId
          });
          r(z);
        }
      }
    };
    return pa.on(ic, l), () => {
      pa.off(ic, l);
    };
  }, [s, r, t, e, n, i, a, o]);
}
function RF() {
  var e = H(Td), t = H(Cd), r = ke();
  se(() => {
    if (e == null)
      return wn;
    var n = (i, a, o) => {
      t !== o && e === i && r(kF(a));
    };
    return pa.on(Bm, n), () => {
      pa.off(Bm, n);
    };
  }, [r, t, e]);
}
function BF() {
  var e = ke();
  se(() => {
    e(AF());
  }, [e]), LF(), RF();
}
function zF(e, t, r, n, i, a) {
  var o = H((h) => Uz(h, e, t)), s = H(Cd), l = H(Td), u = H(Wb), c = H(SF), d = c == null ? void 0 : c.active, f = Fs();
  se(() => {
    if (!d && l != null && s != null) {
      var h = tc({
        active: a,
        coordinate: r,
        dataKey: o,
        index: i,
        label: typeof n == "number" ? String(n) : n,
        sourceViewBox: f,
        graphicalItemId: void 0
      });
      pa.emit(ic, l, h, s);
    }
  }, [d, r, o, i, n, s, l, u, a, f]);
}
function Wm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Km(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Wm(Object(r), !0).forEach(function(n) {
      FF(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Wm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function FF(e, t, r) {
  return (t = WF(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function WF(e) {
  var t = KF(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function KF(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function VF(e) {
  return e.dataKey;
}
function GF(e, t) {
  return /* @__PURE__ */ g.isValidElement(e) ? /* @__PURE__ */ g.cloneElement(e, t) : typeof e == "function" ? /* @__PURE__ */ g.createElement(e, t) : /* @__PURE__ */ g.createElement(MN, t);
}
var Vm = [], HF = {
  allowEscapeViewBox: {
    x: !1,
    y: !1
  },
  animationDuration: 400,
  animationEasing: "ease",
  axisId: 0,
  contentStyle: {},
  cursor: !0,
  filterNull: !0,
  includeHidden: !1,
  isAnimationActive: "auto",
  itemSorter: "name",
  itemStyle: {},
  labelStyle: {},
  offset: 10,
  reverseDirection: {
    x: !1,
    y: !1
  },
  separator: " : ",
  trigger: "hover",
  useTranslate3d: !1,
  wrapperStyle: {}
};
function dl(e) {
  var t, r, n = Ye(e, HF), {
    active: i,
    allowEscapeViewBox: a,
    animationDuration: o,
    animationEasing: s,
    content: l,
    filterNull: u,
    isAnimationActive: c,
    offset: d,
    payloadUniqBy: f,
    position: h,
    reverseDirection: p,
    useTranslate3d: v,
    wrapperStyle: m,
    cursor: y,
    shared: _,
    trigger: O,
    defaultIndex: b,
    portal: x,
    axisId: w
  } = n, E = ke(), S = typeof b == "number" ? String(b) : b;
  se(() => {
    E(KB({
      shared: _,
      trigger: O,
      axisId: w,
      active: i,
      defaultIndex: S
    }));
  }, [E, _, O, w, i, S]);
  var k = Fs(), C = M_(), I = LB(_), {
    activeIndex: j,
    isActive: M
  } = (t = H((Ae) => Zz(Ae, I, O, S))) !== null && t !== void 0 ? t : {}, $ = H((Ae) => Xz(Ae, I, O, S)), z = H((Ae) => G0(Ae, I, O, S)), Y = H((Ae) => qz(Ae, I, O, S)), U = $, ie = wF(), q = (r = i ?? M) !== null && r !== void 0 ? r : !1, [R, J] = kg([U, q]), ae = I === "axis" ? z : void 0;
  zF(I, O, Y, ae, j, q);
  var be = x ?? ie;
  if (be == null || k == null || I == null)
    return null;
  var Be = U ?? Vm;
  q || (Be = Vm), u && Be.length && (Be = bg(Be.filter((Ae) => Ae.value != null && (Ae.hide !== !0 || n.includeHidden)), f, VF));
  var $t = Be.length > 0, Lt = /* @__PURE__ */ g.createElement(FN, {
    allowEscapeViewBox: a,
    animationDuration: o,
    animationEasing: s,
    isAnimationActive: c,
    active: q,
    coordinate: Y,
    hasPayload: $t,
    offset: d,
    position: h,
    reverseDirection: p,
    useTranslate3d: v,
    viewBox: k,
    wrapperStyle: m,
    lastBoundingBox: R,
    innerRef: J,
    hasPortalFromProps: !!x
  }, GF(l, Km(Km({}, n), {}, {
    payload: Be,
    label: ae,
    active: q,
    activeIndex: j,
    coordinate: Y,
    accessibilityLayer: C
  })));
  return /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ ur(Lt, be), q && /* @__PURE__ */ g.createElement(bF, {
    cursor: y,
    tooltipEventType: I,
    coordinate: Y,
    payload: Be,
    index: j
  }));
}
var Fa = (e) => null;
Fa.displayName = "Cell";
function YF(e, t, r) {
  return (t = UF(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function UF(e) {
  var t = qF(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function qF(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
class XF {
  constructor(t) {
    YF(this, "cache", /* @__PURE__ */ new Map()), this.maxSize = t;
  }
  get(t) {
    var r = this.cache.get(t);
    return r !== void 0 && (this.cache.delete(t), this.cache.set(t, r)), r;
  }
  set(t, r) {
    if (this.cache.has(t))
      this.cache.delete(t);
    else if (this.cache.size >= this.maxSize) {
      var n = this.cache.keys().next().value;
      n != null && this.cache.delete(n);
    }
    this.cache.set(t, r);
  }
  clear() {
    this.cache.clear();
  }
  size() {
    return this.cache.size;
  }
}
function Gm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ZF(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Gm(Object(r), !0).forEach(function(n) {
      QF(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Gm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function QF(e, t, r) {
  return (t = JF(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function JF(e) {
  var t = eW(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function eW(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var tW = {
  cacheSize: 2e3,
  enableCache: !0
}, Z0 = ZF({}, tW), Hm = new XF(Z0.cacheSize), rW = {
  position: "absolute",
  top: "-20000px",
  left: 0,
  padding: 0,
  margin: 0,
  border: "none",
  whiteSpace: "pre"
}, Ym = "recharts_measurement_span";
function nW(e, t) {
  var r = t.fontSize || "", n = t.fontFamily || "", i = t.fontWeight || "", a = t.fontStyle || "", o = t.letterSpacing || "", s = t.textTransform || "";
  return "".concat(e, "|").concat(r, "|").concat(n, "|").concat(i, "|").concat(a, "|").concat(o, "|").concat(s);
}
var Um = (e, t) => {
  try {
    var r = document.getElementById(Ym);
    r || (r = document.createElement("span"), r.setAttribute("id", Ym), r.setAttribute("aria-hidden", "true"), document.body.appendChild(r)), Object.assign(r.style, rW, t), r.textContent = "".concat(e);
    var n = r.getBoundingClientRect();
    return {
      width: n.width,
      height: n.height
    };
  } catch {
    return {
      width: 0,
      height: 0
    };
  }
}, ea = function(t) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  if (t == null || ja.isSsr)
    return {
      width: 0,
      height: 0
    };
  if (!Z0.enableCache)
    return Um(t, r);
  var n = nW(t, r), i = Hm.get(n);
  if (i)
    return i;
  var a = Um(t, r);
  return Hm.set(n, a), a;
}, Q0;
function iW(e, t, r) {
  return (t = aW(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function aW(e) {
  var t = oW(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function oW(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var qm = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, Xm = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, sW = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/, lW = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/, uW = {
  cm: 96 / 2.54,
  mm: 96 / 25.4,
  pt: 96 / 72,
  pc: 96 / 6,
  in: 96,
  Q: 96 / (2.54 * 40),
  px: 1
}, cW = ["cm", "mm", "pt", "pc", "in", "Q", "px"];
function dW(e) {
  return cW.includes(e);
}
var ci = "NaN";
function fW(e, t) {
  return e * uW[t];
}
class vt {
  static parse(t) {
    var r, [, n, i] = (r = lW.exec(t)) !== null && r !== void 0 ? r : [];
    return n == null ? vt.NaN : new vt(parseFloat(n), i ?? "");
  }
  constructor(t, r) {
    this.num = t, this.unit = r, this.num = t, this.unit = r, sr(t) && (this.unit = ""), r !== "" && !sW.test(r) && (this.num = NaN, this.unit = ""), dW(r) && (this.num = fW(t, r), this.unit = "px");
  }
  add(t) {
    return this.unit !== t.unit ? new vt(NaN, "") : new vt(this.num + t.num, this.unit);
  }
  subtract(t) {
    return this.unit !== t.unit ? new vt(NaN, "") : new vt(this.num - t.num, this.unit);
  }
  multiply(t) {
    return this.unit !== "" && t.unit !== "" && this.unit !== t.unit ? new vt(NaN, "") : new vt(this.num * t.num, this.unit || t.unit);
  }
  divide(t) {
    return this.unit !== "" && t.unit !== "" && this.unit !== t.unit ? new vt(NaN, "") : new vt(this.num / t.num, this.unit || t.unit);
  }
  toString() {
    return "".concat(this.num).concat(this.unit);
  }
  isNaN() {
    return sr(this.num);
  }
}
Q0 = vt;
iW(vt, "NaN", new Q0(NaN, ""));
function J0(e) {
  if (e == null || e.includes(ci))
    return ci;
  for (var t = e; t.includes("*") || t.includes("/"); ) {
    var r, [, n, i, a] = (r = qm.exec(t)) !== null && r !== void 0 ? r : [], o = vt.parse(n ?? ""), s = vt.parse(a ?? ""), l = i === "*" ? o.multiply(s) : o.divide(s);
    if (l.isNaN())
      return ci;
    t = t.replace(qm, l.toString());
  }
  for (; t.includes("+") || /.-\d+(?:\.\d+)?/.test(t); ) {
    var u, [, c, d, f] = (u = Xm.exec(t)) !== null && u !== void 0 ? u : [], h = vt.parse(c ?? ""), p = vt.parse(f ?? ""), v = d === "+" ? h.add(p) : h.subtract(p);
    if (v.isNaN())
      return ci;
    t = t.replace(Xm, v.toString());
  }
  return t;
}
var Zm = /\(([^()]*)\)/;
function hW(e) {
  for (var t = e, r; (r = Zm.exec(t)) != null; ) {
    var [, n] = r;
    t = t.replace(Zm, J0(n));
  }
  return t;
}
function pW(e) {
  var t = e.replace(/\s+/g, "");
  return t = hW(t), t = J0(t), t;
}
function mW(e) {
  try {
    return pW(e);
  } catch {
    return ci;
  }
}
function Jl(e) {
  var t = mW(e.slice(5, -1));
  return t === ci ? "" : t;
}
var vW = ["x", "y", "lineHeight", "capHeight", "fill", "scaleToFit", "textAnchor", "verticalAnchor"], yW = ["dx", "dy", "angle", "className", "breakAll"];
function ac() {
  return ac = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, ac.apply(null, arguments);
}
function Qm(e, t) {
  if (e == null) return {};
  var r, n, i = gW(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function gW(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var ew = /[ \f\n\r\t\v\u2028\u2029]+/, tw = (e) => {
  var {
    children: t,
    breakAll: r,
    style: n
  } = e;
  try {
    var i = [];
    Me(t) || (r ? i = t.toString().split("") : i = t.toString().split(ew));
    var a = i.map((s) => ({
      word: s,
      width: ea(s, n).width
    })), o = r ? 0 : ea(" ", n).width;
    return {
      wordsWithComputedWidth: a,
      spaceWidth: o
    };
  } catch {
    return null;
  }
};
function _W(e) {
  return e === "start" || e === "middle" || e === "end" || e === "inherit";
}
var rw = (e, t, r, n) => e.reduce((i, a) => {
  var {
    word: o,
    width: s
  } = a, l = i[i.length - 1];
  if (l && s != null && (t == null || n || l.width + s + r < Number(t)))
    l.words.push(o), l.width += s + r;
  else {
    var u = {
      words: [o],
      width: s
    };
    i.push(u);
  }
  return i;
}, []), nw = (e) => e.reduce((t, r) => t.width > r.width ? t : r), bW = "…", Jm = (e, t, r, n, i, a, o, s) => {
  var l = e.slice(0, t), u = tw({
    breakAll: r,
    style: n,
    children: l + bW
  });
  if (!u)
    return [!1, []];
  var c = rw(u.wordsWithComputedWidth, a, o, s), d = c.length > i || nw(c).width > Number(a);
  return [d, c];
}, wW = (e, t, r, n, i) => {
  var {
    maxLines: a,
    children: o,
    style: s,
    breakAll: l
  } = e, u = F(a), c = String(o), d = rw(t, n, r, i);
  if (!u || i)
    return d;
  var f = d.length > a || nw(d).width > Number(n);
  if (!f)
    return d;
  for (var h = 0, p = c.length - 1, v = 0, m; h <= p && v <= c.length - 1; ) {
    var y = Math.floor((h + p) / 2), _ = y - 1, [O, b] = Jm(c, _, l, s, a, n, r, i), [x] = Jm(c, y, l, s, a, n, r, i);
    if (!O && !x && (h = y + 1), O && x && (p = y - 1), !O && x) {
      m = b;
      break;
    }
    v++;
  }
  return m || d;
}, ev = (e) => {
  var t = Me(e) ? [] : e.toString().split(ew);
  return [{
    words: t,
    width: void 0
  }];
}, xW = (e) => {
  var {
    width: t,
    scaleToFit: r,
    children: n,
    style: i,
    breakAll: a,
    maxLines: o
  } = e;
  if ((t || r) && !ja.isSsr) {
    var s, l, u = tw({
      breakAll: a,
      children: n,
      style: i
    });
    if (u) {
      var {
        wordsWithComputedWidth: c,
        spaceWidth: d
      } = u;
      s = c, l = d;
    } else
      return ev(n);
    return wW({
      breakAll: a,
      children: n,
      maxLines: o,
      style: i
    }, s, l, t, !!r);
  }
  return ev(n);
}, iw = "#808080", OW = {
  angle: 0,
  breakAll: !1,
  // Magic number from d3
  capHeight: "0.71em",
  fill: iw,
  lineHeight: "1em",
  scaleToFit: !1,
  textAnchor: "start",
  // Maintain compat with existing charts / default SVG behavior
  verticalAnchor: "end",
  x: 0,
  y: 0
}, fl = /* @__PURE__ */ re((e, t) => {
  var r = Ye(e, OW), {
    x: n,
    y: i,
    lineHeight: a,
    capHeight: o,
    fill: s,
    scaleToFit: l,
    textAnchor: u,
    verticalAnchor: c
  } = r, d = Qm(r, vW), f = bt(() => xW({
    breakAll: d.breakAll,
    children: d.children,
    maxLines: d.maxLines,
    scaleToFit: l,
    style: d.style,
    width: d.width
  }), [d.breakAll, d.children, d.maxLines, l, d.style, d.width]), {
    dx: h,
    dy: p,
    angle: v,
    className: m,
    breakAll: y
  } = d, _ = Qm(d, yW);
  if (!Ar(n) || !Ar(i) || f.length === 0)
    return null;
  var O = Number(n) + (F(h) ? h : 0), b = Number(i) + (F(p) ? p : 0);
  if (!oe(O) || !oe(b))
    return null;
  var x;
  switch (c) {
    case "start":
      x = Jl("calc(".concat(o, ")"));
      break;
    case "middle":
      x = Jl("calc(".concat((f.length - 1) / 2, " * -").concat(a, " + (").concat(o, " / 2))"));
      break;
    default:
      x = Jl("calc(".concat(f.length - 1, " * -").concat(a, ")"));
      break;
  }
  var w = [], E = f[0];
  if (l && E != null) {
    var S = E.width, {
      width: k
    } = d;
    w.push("scale(".concat(F(k) && F(S) ? k / S : 1, ")"));
  }
  return v && w.push("rotate(".concat(v, ", ").concat(O, ", ").concat(b, ")")), w.length && (_.transform = w.join(" ")), /* @__PURE__ */ g.createElement("text", ac({}, xt(_), {
    ref: t,
    x: O,
    y: b,
    className: de("recharts-text", m),
    textAnchor: u,
    fill: s.includes("url") ? iw : s
  }), f.map((C, I) => {
    var j = C.words.join(y ? "" : " ");
    return (
      // duplicate words will cause duplicate keys which is why we add the array index here
      /* @__PURE__ */ g.createElement("tspan", {
        x: O,
        dy: I === 0 ? x : a,
        key: "".concat(j, "-").concat(I)
      }, j)
    );
  }));
});
fl.displayName = "Text";
function tv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function mr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? tv(Object(r), !0).forEach(function(n) {
      PW(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : tv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function PW(e, t, r) {
  return (t = EW(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function EW(e) {
  var t = AW(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function AW(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var SW = (e) => {
  var {
    viewBox: t,
    position: r,
    offset: n = 0,
    parentViewBox: i
  } = e, {
    x: a,
    y: o,
    height: s,
    upperWidth: l,
    lowerWidth: u
  } = Zc(t), c = a, d = a + (l - u) / 2, f = (c + d) / 2, h = (l + u) / 2, p = c + l / 2, v = s >= 0 ? 1 : -1, m = v * n, y = v > 0 ? "end" : "start", _ = v > 0 ? "start" : "end", O = l >= 0 ? 1 : -1, b = O * n, x = O > 0 ? "end" : "start", w = O > 0 ? "start" : "end", E = i;
  if (r === "top") {
    var S = {
      x: c + l / 2,
      y: o - m,
      horizontalAnchor: "middle",
      verticalAnchor: y
    };
    return E && (S.height = Math.max(o - E.y, 0), S.width = l), S;
  }
  if (r === "bottom") {
    var k = {
      x: d + u / 2,
      y: o + s + m,
      horizontalAnchor: "middle",
      verticalAnchor: _
    };
    return E && (k.height = Math.max(E.y + E.height - (o + s), 0), k.width = u), k;
  }
  if (r === "left") {
    var C = {
      x: f - b,
      y: o + s / 2,
      horizontalAnchor: x,
      verticalAnchor: "middle"
    };
    return E && (C.width = Math.max(C.x - E.x, 0), C.height = s), C;
  }
  if (r === "right") {
    var I = {
      x: f + h + b,
      y: o + s / 2,
      horizontalAnchor: w,
      verticalAnchor: "middle"
    };
    return E && (I.width = Math.max(E.x + E.width - I.x, 0), I.height = s), I;
  }
  var j = E ? {
    width: h,
    height: s
  } : {};
  return r === "insideLeft" ? mr({
    x: f + b,
    y: o + s / 2,
    horizontalAnchor: w,
    verticalAnchor: "middle"
  }, j) : r === "insideRight" ? mr({
    x: f + h - b,
    y: o + s / 2,
    horizontalAnchor: x,
    verticalAnchor: "middle"
  }, j) : r === "insideTop" ? mr({
    x: c + l / 2,
    y: o + m,
    horizontalAnchor: "middle",
    verticalAnchor: _
  }, j) : r === "insideBottom" ? mr({
    x: d + u / 2,
    y: o + s - m,
    horizontalAnchor: "middle",
    verticalAnchor: y
  }, j) : r === "insideTopLeft" ? mr({
    x: c + b,
    y: o + m,
    horizontalAnchor: w,
    verticalAnchor: _
  }, j) : r === "insideTopRight" ? mr({
    x: c + l - b,
    y: o + m,
    horizontalAnchor: x,
    verticalAnchor: _
  }, j) : r === "insideBottomLeft" ? mr({
    x: d + b,
    y: o + s - m,
    horizontalAnchor: w,
    verticalAnchor: y
  }, j) : r === "insideBottomRight" ? mr({
    x: d + u - b,
    y: o + s - m,
    horizontalAnchor: x,
    verticalAnchor: y
  }, j) : r && typeof r == "object" && (F(r.x) || Yn(r.x)) && (F(r.y) || Yn(r.y)) ? mr({
    x: a + _t(r.x, h),
    y: o + _t(r.y, s),
    horizontalAnchor: "end",
    verticalAnchor: "end"
  }, j) : mr({
    x: p,
    y: o + s / 2,
    horizontalAnchor: "middle",
    verticalAnchor: "middle"
  }, j);
}, jW = ["labelRef"], kW = ["content"];
function rv(e, t) {
  if (e == null) return {};
  var r, n, i = TW(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function TW(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function nv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ji(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? nv(Object(r), !0).forEach(function(n) {
      CW(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : nv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function CW(e, t, r) {
  return (t = DW(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function DW(e) {
  var t = IW(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function IW(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function $r() {
  return $r = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, $r.apply(null, arguments);
}
var aw = /* @__PURE__ */ Ne(null), MW = (e) => {
  var {
    x: t,
    y: r,
    upperWidth: n,
    lowerWidth: i,
    width: a,
    height: o,
    children: s
  } = e, l = bt(() => ({
    x: t,
    y: r,
    upperWidth: n,
    lowerWidth: i,
    width: a,
    height: o
  }), [t, r, n, i, a, o]);
  return /* @__PURE__ */ g.createElement(aw.Provider, {
    value: l
  }, s);
}, ow = () => {
  var e = He(aw), t = Fs();
  return e || (t ? Zc(t) : void 0);
}, NW = /* @__PURE__ */ Ne(null), $W = () => {
  var e = He(NW), t = H(Yb);
  return e || t;
}, LW = (e) => {
  var {
    value: t,
    formatter: r
  } = e, n = Me(e.children) ? t : e.children;
  return typeof r == "function" ? r(n) : n;
}, hf = (e) => e != null && typeof e == "function", RW = (e, t) => {
  var r = dt(t - e), n = Math.min(Math.abs(t - e), 360);
  return r * n;
}, BW = (e, t, r, n, i) => {
  var {
    offset: a,
    className: o
  } = e, {
    cx: s,
    cy: l,
    innerRadius: u,
    outerRadius: c,
    startAngle: d,
    endAngle: f,
    clockWise: h
  } = i, p = (u + c) / 2, v = RW(d, f), m = v >= 0 ? 1 : -1, y, _;
  switch (t) {
    case "insideStart":
      y = d + m * a, _ = h;
      break;
    case "insideEnd":
      y = f - m * a, _ = !h;
      break;
    case "end":
      y = f + m * a, _ = h;
      break;
    default:
      throw new Error("Unsupported position ".concat(t));
  }
  _ = v <= 0 ? _ : !_;
  var O = rt(s, l, p, y), b = rt(s, l, p, y + (_ ? 1 : -1) * 359), x = "M".concat(O.x, ",").concat(O.y, `
    A`).concat(p, ",").concat(p, ",0,1,").concat(_ ? 0 : 1, `,
    `).concat(b.x, ",").concat(b.y), w = Me(e.id) ? ta("recharts-radial-line-") : e.id;
  return /* @__PURE__ */ g.createElement("text", $r({}, n, {
    dominantBaseline: "central",
    className: de("recharts-radial-bar-label", o)
  }), /* @__PURE__ */ g.createElement("defs", null, /* @__PURE__ */ g.createElement("path", {
    id: w,
    d: x
  })), /* @__PURE__ */ g.createElement("textPath", {
    xlinkHref: "#".concat(w)
  }, r));
}, zW = (e, t, r) => {
  var {
    cx: n,
    cy: i,
    innerRadius: a,
    outerRadius: o,
    startAngle: s,
    endAngle: l
  } = e, u = (s + l) / 2;
  if (r === "outside") {
    var {
      x: c,
      y: d
    } = rt(n, i, o + t, u);
    return {
      x: c,
      y: d,
      textAnchor: c >= n ? "start" : "end",
      verticalAnchor: "middle"
    };
  }
  if (r === "center")
    return {
      x: n,
      y: i,
      textAnchor: "middle",
      verticalAnchor: "middle"
    };
  if (r === "centerTop")
    return {
      x: n,
      y: i,
      textAnchor: "middle",
      verticalAnchor: "start"
    };
  if (r === "centerBottom")
    return {
      x: n,
      y: i,
      textAnchor: "middle",
      verticalAnchor: "end"
    };
  var f = (a + o) / 2, {
    x: h,
    y: p
  } = rt(n, i, f, u);
  return {
    x: h,
    y: p,
    textAnchor: "middle",
    verticalAnchor: "middle"
  };
}, vo = (e) => e != null && "cx" in e && F(e.cx), FW = {
  angle: 0,
  offset: 5,
  zIndex: Qe.label,
  position: "middle",
  textBreakAll: !1
};
function WW(e) {
  if (!vo(e))
    return e;
  var {
    cx: t,
    cy: r,
    outerRadius: n
  } = e, i = n * 2;
  return {
    x: t - n,
    y: r - n,
    width: i,
    upperWidth: i,
    lowerWidth: i,
    height: i
  };
}
function ln(e) {
  var t = Ye(e, FW), {
    viewBox: r,
    parentViewBox: n,
    position: i,
    value: a,
    children: o,
    content: s,
    className: l = "",
    textBreakAll: u,
    labelRef: c
  } = t, d = $W(), f = ow(), h = i === "center" ? f : d ?? f, p, v, m;
  r == null ? p = h : vo(r) ? p = r : p = Zc(r);
  var y = WW(p);
  if (!p || Me(a) && Me(o) && !/* @__PURE__ */ Wt(s) && typeof s != "function")
    return null;
  var _ = Ji(Ji({}, t), {}, {
    viewBox: p
  });
  if (/* @__PURE__ */ Wt(s)) {
    var {
      labelRef: O
    } = _, b = rv(_, jW);
    return /* @__PURE__ */ Oi(s, b);
  }
  if (typeof s == "function") {
    var {
      content: x
    } = _, w = rv(_, kW);
    if (v = /* @__PURE__ */ ty(s, w), /* @__PURE__ */ Wt(v))
      return v;
  } else
    v = LW(t);
  var E = xt(t);
  if (vo(p)) {
    if (i === "insideStart" || i === "insideEnd" || i === "end")
      return BW(t, i, v, E, p);
    m = zW(p, t.offset, t.position);
  } else {
    if (!y)
      return null;
    var S = SW({
      viewBox: y,
      position: i,
      offset: t.offset,
      parentViewBox: vo(n) ? void 0 : n
    });
    m = Ji(Ji({
      x: S.x,
      y: S.y,
      textAnchor: S.horizontalAnchor,
      verticalAnchor: S.verticalAnchor
    }, S.width !== void 0 ? {
      width: S.width
    } : {}), S.height !== void 0 ? {
      height: S.height
    } : {});
  }
  return /* @__PURE__ */ g.createElement(Tt, {
    zIndex: t.zIndex
  }, /* @__PURE__ */ g.createElement(fl, $r({
    ref: c,
    className: de("recharts-label", l)
  }, E, m, {
    /*
     * textAnchor is decided by default based on the `position`
     * but we allow overriding via props for precise control.
     */
    textAnchor: _W(E.textAnchor) ? E.textAnchor : m.textAnchor,
    breakAll: u
  }), v));
}
ln.displayName = "Label";
var KW = (e, t, r) => {
  if (!e)
    return null;
  var n = {
    viewBox: t,
    labelRef: r
  };
  return e === !0 ? /* @__PURE__ */ g.createElement(ln, $r({
    key: "label-implicit"
  }, n)) : Ar(e) ? /* @__PURE__ */ g.createElement(ln, $r({
    key: "label-implicit",
    value: e
  }, n)) : /* @__PURE__ */ Wt(e) ? e.type === ln ? /* @__PURE__ */ Oi(e, Ji({
    key: "label-implicit"
  }, n)) : /* @__PURE__ */ g.createElement(ln, $r({
    key: "label-implicit",
    content: e
  }, n)) : hf(e) ? /* @__PURE__ */ g.createElement(ln, $r({
    key: "label-implicit",
    content: e
  }, n)) : e && typeof e == "object" ? /* @__PURE__ */ g.createElement(ln, $r({}, e, {
    key: "label-implicit"
  }, n)) : null;
};
function VW(e) {
  var {
    label: t,
    labelRef: r
  } = e, n = ow();
  return KW(t, n, r) || null;
}
var sw = {}, lw = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    return r[r.length - 1];
  }
  e.last = t;
})(lw);
var uw = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    return Array.isArray(r) ? r : Array.from(r);
  }
  e.toArray = t;
})(uw);
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  const t = lw, r = uw, n = Es;
  function i(a) {
    if (n.isArrayLike(a))
      return t.last(r.toArray(a));
  }
  e.last = i;
})(sw);
var GW = sw.last;
const HW = /* @__PURE__ */ bn(GW);
var YW = ["valueAccessor"], UW = ["dataKey", "clockWise", "id", "textBreakAll", "zIndex"];
function ls() {
  return ls = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, ls.apply(null, arguments);
}
function iv(e, t) {
  if (e == null) return {};
  var r, n, i = qW(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function qW(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var XW = (e) => Array.isArray(e.value) ? HW(e.value) : e.value, cw = /* @__PURE__ */ Ne(void 0), pf = cw.Provider, dw = /* @__PURE__ */ Ne(void 0), ZW = dw.Provider;
function QW() {
  return He(cw);
}
function JW() {
  return He(dw);
}
function yo(e) {
  var {
    valueAccessor: t = XW
  } = e, r = iv(e, YW), {
    dataKey: n,
    clockWise: i,
    id: a,
    textBreakAll: o,
    zIndex: s
  } = r, l = iv(r, UW), u = QW(), c = JW(), d = u || c;
  return !d || !d.length ? null : /* @__PURE__ */ g.createElement(Tt, {
    zIndex: s ?? Qe.label
  }, /* @__PURE__ */ g.createElement(Ge, {
    className: "recharts-label-list"
  }, d.map((f, h) => {
    var p, v = Me(n) ? t(f, h) : _e(f.payload, n), m = Me(a) ? {} : {
      id: "".concat(a, "-").concat(h)
    };
    return /* @__PURE__ */ g.createElement(ln, ls({
      key: "label-".concat(h)
    }, xt(f), l, m, {
      /*
       * Prefer to use the explicit fill from LabelList props.
       * Only in an absence of that, fall back to the fill of the entry.
       * The entry fill can be quite difficult to see especially in Bar, Pie, RadialBar in inside positions.
       * On the other hand it's quite convenient in Scatter, Line, or when the position is outside the Bar, Pie filled shapes.
       */
      fill: (p = r.fill) !== null && p !== void 0 ? p : f.fill,
      parentViewBox: f.parentViewBox,
      value: v,
      textBreakAll: o,
      viewBox: f.viewBox,
      index: h,
      zIndex: 0
    }));
  })));
}
yo.displayName = "LabelList";
function hl(e) {
  var {
    label: t
  } = e;
  return t ? t === !0 ? /* @__PURE__ */ g.createElement(yo, {
    key: "labelList-implicit"
  }) : /* @__PURE__ */ g.isValidElement(t) || hf(t) ? /* @__PURE__ */ g.createElement(yo, {
    key: "labelList-implicit",
    content: t
  }) : typeof t == "object" ? /* @__PURE__ */ g.createElement(yo, ls({
    key: "labelList-implicit"
  }, t, {
    type: String(t.type)
  })) : null : null;
}
function oc() {
  return oc = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, oc.apply(null, arguments);
}
var fw = (e) => {
  var {
    cx: t,
    cy: r,
    r: n,
    className: i
  } = e, a = de("recharts-dot", i);
  return F(t) && F(r) && F(n) ? /* @__PURE__ */ g.createElement("circle", oc({}, jt(e), Cc(e), {
    className: a,
    cx: t,
    cy: r,
    r: n
  })) : null;
}, hw = (e) => e.graphicalItems.polarItems, e3 = T([Re, Ma], $d), pl = T([hw, Ue, e3], Ld), t3 = T([pl], Rd), ml = T([t3, Zs], Bd), r3 = T([ml, Ue, pl], Fd);
T([ml, Ue, pl], (e, t, r) => r.length > 0 ? e.flatMap((n) => r.flatMap((i) => {
  var a, o = _e(n, (a = t.dataKey) !== null && a !== void 0 ? a : i.dataKey);
  return {
    value: o,
    errorDomain: []
    // polar charts do not have error bars
  };
})).filter(Boolean) : (t == null ? void 0 : t.dataKey) != null ? e.map((n) => ({
  value: _e(n, t.dataKey),
  errorDomain: []
})) : e.map((n) => ({
  value: n,
  errorDomain: []
})));
var av = () => {
}, n3 = T([ml, Ue, pl, ol, Re], Gd), i3 = T([Ue, Kd, Vd, av, n3, av, ue, Re], Hd), pw = T([Ue, ue, ml, r3, Ia, Re, i3], Yd), a3 = T([pw, Ci, An], Xd), o3 = T([Ue, pw, a3, Re], Qd);
T([An, o3], qb);
var s3 = {
  radiusAxis: {},
  angleAxis: {}
}, mw = Nt({
  name: "polarAxis",
  initialState: s3,
  reducers: {
    addRadiusAxis(e, t) {
      e.radiusAxis[t.payload.id] = t.payload;
    },
    removeRadiusAxis(e, t) {
      delete e.radiusAxis[t.payload.id];
    },
    addAngleAxis(e, t) {
      e.angleAxis[t.payload.id] = t.payload;
    },
    removeAngleAxis(e, t) {
      delete e.angleAxis[t.payload.id];
    }
  }
}), {
  addRadiusAxis: b5,
  removeRadiusAxis: w5,
  addAngleAxis: x5,
  removeAngleAxis: O5
} = mw.actions, l3 = mw.reducer;
function vw(e) {
  return e && typeof e == "object" && "className" in e && typeof e.className == "string" ? e.className : "";
}
function ov(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function sv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ov(Object(r), !0).forEach(function(n) {
      u3(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ov(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function u3(e, t, r) {
  return (t = c3(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function c3(e) {
  var t = d3(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function d3(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var f3 = (e, t) => t, mf = T([hw, f3], (e, t) => e.filter((r) => r.type === "pie").find((r) => r.id === t)), h3 = [], vf = (e, t, r) => (r == null ? void 0 : r.length) === 0 ? h3 : r, yw = T([Zs, mf, vf], (e, t, r) => {
  var {
    chartData: n
  } = e;
  if (t != null) {
    var i;
    if ((t == null ? void 0 : t.data) != null && t.data.length > 0 ? i = t.data : i = n, (!i || !i.length) && r != null && (i = r.map((a) => sv(sv({}, t.presentationProps), a.props))), i != null)
      return i;
  }
}), p3 = T([yw, mf, vf], (e, t, r) => {
  if (!(e == null || t == null))
    return e.map((n, i) => {
      var a, o = _e(n, t.nameKey, t.name), s;
      return r != null && (a = r[i]) !== null && a !== void 0 && (a = a.props) !== null && a !== void 0 && a.fill ? s = r[i].props.fill : typeof n == "object" && n != null && "fill" in n ? s = n.fill : s = t.fill, {
        value: xn(o, t.dataKey),
        color: s,
        // @ts-expect-error we need a better typing for our data inputs
        payload: n,
        type: t.legendType
      };
    });
}), m3 = T([yw, mf, vf, at], (e, t, r, n) => {
  if (!(t == null || e == null))
    return pK({
      offset: n,
      pieSettings: t,
      displayedData: e,
      cells: r
    });
}), sc = { exports: {} }, ve = {};
/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lv;
function v3() {
  if (lv) return ve;
  lv = 1;
  var e = Symbol.for("react.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), i = Symbol.for("react.profiler"), a = Symbol.for("react.provider"), o = Symbol.for("react.context"), s = Symbol.for("react.server_context"), l = Symbol.for("react.forward_ref"), u = Symbol.for("react.suspense"), c = Symbol.for("react.suspense_list"), d = Symbol.for("react.memo"), f = Symbol.for("react.lazy"), h = Symbol.for("react.offscreen"), p;
  p = Symbol.for("react.module.reference");
  function v(m) {
    if (typeof m == "object" && m !== null) {
      var y = m.$$typeof;
      switch (y) {
        case e:
          switch (m = m.type, m) {
            case r:
            case i:
            case n:
            case u:
            case c:
              return m;
            default:
              switch (m = m && m.$$typeof, m) {
                case s:
                case o:
                case l:
                case f:
                case d:
                case a:
                  return m;
                default:
                  return y;
              }
          }
        case t:
          return y;
      }
    }
  }
  return ve.ContextConsumer = o, ve.ContextProvider = a, ve.Element = e, ve.ForwardRef = l, ve.Fragment = r, ve.Lazy = f, ve.Memo = d, ve.Portal = t, ve.Profiler = i, ve.StrictMode = n, ve.Suspense = u, ve.SuspenseList = c, ve.isAsyncMode = function() {
    return !1;
  }, ve.isConcurrentMode = function() {
    return !1;
  }, ve.isContextConsumer = function(m) {
    return v(m) === o;
  }, ve.isContextProvider = function(m) {
    return v(m) === a;
  }, ve.isElement = function(m) {
    return typeof m == "object" && m !== null && m.$$typeof === e;
  }, ve.isForwardRef = function(m) {
    return v(m) === l;
  }, ve.isFragment = function(m) {
    return v(m) === r;
  }, ve.isLazy = function(m) {
    return v(m) === f;
  }, ve.isMemo = function(m) {
    return v(m) === d;
  }, ve.isPortal = function(m) {
    return v(m) === t;
  }, ve.isProfiler = function(m) {
    return v(m) === i;
  }, ve.isStrictMode = function(m) {
    return v(m) === n;
  }, ve.isSuspense = function(m) {
    return v(m) === u;
  }, ve.isSuspenseList = function(m) {
    return v(m) === c;
  }, ve.isValidElementType = function(m) {
    return typeof m == "string" || typeof m == "function" || m === r || m === i || m === n || m === u || m === c || m === h || typeof m == "object" && m !== null && (m.$$typeof === f || m.$$typeof === d || m.$$typeof === a || m.$$typeof === o || m.$$typeof === l || m.$$typeof === p || m.getModuleId !== void 0);
  }, ve.typeOf = v, ve;
}
var ye = {};
/**
 * @license React
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var uv;
function y3() {
  return uv || (uv = 1, process.env.NODE_ENV !== "production" && function() {
    var e = Symbol.for("react.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), i = Symbol.for("react.profiler"), a = Symbol.for("react.provider"), o = Symbol.for("react.context"), s = Symbol.for("react.server_context"), l = Symbol.for("react.forward_ref"), u = Symbol.for("react.suspense"), c = Symbol.for("react.suspense_list"), d = Symbol.for("react.memo"), f = Symbol.for("react.lazy"), h = Symbol.for("react.offscreen"), p = !1, v = !1, m = !1, y = !1, _ = !1, O;
    O = Symbol.for("react.module.reference");
    function b(B) {
      return !!(typeof B == "string" || typeof B == "function" || B === r || B === i || _ || B === n || B === u || B === c || y || B === h || p || v || m || typeof B == "object" && B !== null && (B.$$typeof === f || B.$$typeof === d || B.$$typeof === a || B.$$typeof === o || B.$$typeof === l || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      B.$$typeof === O || B.getModuleId !== void 0));
    }
    function x(B) {
      if (typeof B == "object" && B !== null) {
        var ze = B.$$typeof;
        switch (ze) {
          case e:
            var Ce = B.type;
            switch (Ce) {
              case r:
              case i:
              case n:
              case u:
              case c:
                return Ce;
              default:
                var Rt = Ce && Ce.$$typeof;
                switch (Rt) {
                  case s:
                  case o:
                  case l:
                  case f:
                  case d:
                  case a:
                    return Rt;
                  default:
                    return ze;
                }
            }
          case t:
            return ze;
        }
      }
    }
    var w = o, E = a, S = e, k = l, C = r, I = f, j = d, M = t, $ = i, z = n, Y = u, U = c, ie = !1, q = !1;
    function R(B) {
      return ie || (ie = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 18+.")), !1;
    }
    function J(B) {
      return q || (q = !0, console.warn("The ReactIs.isConcurrentMode() alias has been deprecated, and will be removed in React 18+.")), !1;
    }
    function ae(B) {
      return x(B) === o;
    }
    function be(B) {
      return x(B) === a;
    }
    function Be(B) {
      return typeof B == "object" && B !== null && B.$$typeof === e;
    }
    function $t(B) {
      return x(B) === l;
    }
    function Lt(B) {
      return x(B) === r;
    }
    function Ae(B) {
      return x(B) === f;
    }
    function Vt(B) {
      return x(B) === d;
    }
    function D(B) {
      return x(B) === t;
    }
    function X(B) {
      return x(B) === i;
    }
    function ne(B) {
      return x(B) === n;
    }
    function N(B) {
      return x(B) === u;
    }
    function et(B) {
      return x(B) === c;
    }
    ye.ContextConsumer = w, ye.ContextProvider = E, ye.Element = S, ye.ForwardRef = k, ye.Fragment = C, ye.Lazy = I, ye.Memo = j, ye.Portal = M, ye.Profiler = $, ye.StrictMode = z, ye.Suspense = Y, ye.SuspenseList = U, ye.isAsyncMode = R, ye.isConcurrentMode = J, ye.isContextConsumer = ae, ye.isContextProvider = be, ye.isElement = Be, ye.isForwardRef = $t, ye.isFragment = Lt, ye.isLazy = Ae, ye.isMemo = Vt, ye.isPortal = D, ye.isProfiler = X, ye.isStrictMode = ne, ye.isSuspense = N, ye.isSuspenseList = et, ye.isValidElementType = b, ye.typeOf = x;
  }()), ye;
}
process.env.NODE_ENV === "production" ? sc.exports = v3() : sc.exports = y3();
var g3 = sc.exports, cv = (e) => typeof e == "string" ? e : e ? e.displayName || e.name || "Component" : "", dv = null, eu = null, gw = (e) => {
  if (e === dv && Array.isArray(eu))
    return eu;
  var t = [];
  return zx.forEach(e, (r) => {
    Me(r) || (g3.isFragment(r) ? t = t.concat(gw(r.props.children)) : t.push(r));
  }), eu = t, dv = e, t;
};
function yf(e, t) {
  var r = [], n = [];
  return Array.isArray(t) ? n = t.map((i) => cv(i)) : n = [cv(t)], gw(e).forEach((i) => {
    var a = Hn(i, "type.displayName") || Hn(i, "type.name");
    a && n.indexOf(a) !== -1 && r.push(i);
  }), r;
}
var gf = (e) => e && typeof e == "object" && "clipDot" in e ? !!e.clipDot : !0, _w = {};
(function(e) {
  Object.defineProperty(e, Symbol.toStringTag, { value: "Module" });
  function t(r) {
    var i;
    if (typeof r != "object" || r == null)
      return !1;
    if (Object.getPrototypeOf(r) === null)
      return !0;
    if (Object.prototype.toString.call(r) !== "[object Object]") {
      const a = r[Symbol.toStringTag];
      return a == null || !((i = Object.getOwnPropertyDescriptor(r, Symbol.toStringTag)) != null && i.writable) ? !1 : r.toString() === `[object ${a}]`;
    }
    let n = r;
    for (; Object.getPrototypeOf(n) !== null; )
      n = Object.getPrototypeOf(n);
    return Object.getPrototypeOf(r) === n;
  }
  e.isPlainObject = t;
})(_w);
var _3 = _w.isPlainObject;
const b3 = /* @__PURE__ */ bn(_3);
var fv, hv, pv, mv, vv;
function yv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function gv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? yv(Object(r), !0).forEach(function(n) {
      w3(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : yv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function w3(e, t, r) {
  return (t = x3(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function x3(e) {
  var t = O3(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function O3(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function us() {
  return us = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, us.apply(null, arguments);
}
function Xi(e, t) {
  return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var _v = (e, t, r, n, i) => {
  var a = r - n, o;
  return o = We(fv || (fv = Xi(["M ", ",", ""])), e, t), o += We(hv || (hv = Xi(["L ", ",", ""])), e + r, t), o += We(pv || (pv = Xi(["L ", ",", ""])), e + r - a / 2, t + i), o += We(mv || (mv = Xi(["L ", ",", ""])), e + r - a / 2 - n, t + i), o += We(vv || (vv = Xi(["L ", ",", " Z"])), e, t), o;
}, P3 = {
  x: 0,
  y: 0,
  upperWidth: 0,
  lowerWidth: 0,
  height: 0,
  isUpdateAnimationActive: !1,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease"
}, E3 = (e) => {
  var t = Ye(e, P3), {
    x: r,
    y: n,
    upperWidth: i,
    lowerWidth: a,
    height: o,
    className: s
  } = t, {
    animationEasing: l,
    animationDuration: u,
    animationBegin: c,
    isUpdateAnimationActive: d
  } = t, f = Z(null), [h, p] = ee(-1), v = Z(i), m = Z(a), y = Z(o), _ = Z(r), O = Z(n), b = Ai(e, "trapezoid-");
  if (se(() => {
    if (f.current && f.current.getTotalLength)
      try {
        var $ = f.current.getTotalLength();
        $ && p($);
      } catch {
      }
  }, []), r !== +r || n !== +n || i !== +i || a !== +a || o !== +o || i === 0 && a === 0 || o === 0)
    return null;
  var x = de("recharts-trapezoid", s);
  if (!d)
    return /* @__PURE__ */ g.createElement("g", null, /* @__PURE__ */ g.createElement("path", us({}, xt(t), {
      className: x,
      d: _v(r, n, i, a, o)
    })));
  var w = v.current, E = m.current, S = y.current, k = _.current, C = O.current, I = "0px ".concat(h === -1 ? 1 : h, "px"), j = "".concat(h, "px 0px"), M = N_(["strokeDasharray"], u, l);
  return /* @__PURE__ */ g.createElement(Ei, {
    animationId: b,
    key: b,
    canBegin: h > 0,
    duration: u,
    easing: l,
    isActive: d,
    begin: c
  }, ($) => {
    var z = ge(w, i, $), Y = ge(E, a, $), U = ge(S, o, $), ie = ge(k, r, $), q = ge(C, n, $);
    f.current && (v.current = z, m.current = Y, y.current = U, _.current = ie, O.current = q);
    var R = $ > 0 ? {
      transition: M,
      strokeDasharray: j
    } : {
      strokeDasharray: I
    };
    return /* @__PURE__ */ g.createElement("path", us({}, xt(t), {
      className: x,
      d: _v(ie, q, z, Y, U),
      ref: f,
      style: gv(gv({}, R), t.style)
    }));
  });
}, A3 = ["option", "shapeType", "activeClassName"];
function S3(e, t) {
  if (e == null) return {};
  var r, n, i = j3(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function j3(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function bv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function cs(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? bv(Object(r), !0).forEach(function(n) {
      k3(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : bv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function k3(e, t, r) {
  return (t = T3(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function T3(e) {
  var t = C3(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function C3(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function D3(e, t) {
  return cs(cs({}, t), e);
}
function I3(e, t) {
  return e === "symbols";
}
function wv(e) {
  var {
    shapeType: t,
    elementProps: r
  } = e;
  switch (t) {
    case "rectangle":
      return /* @__PURE__ */ g.createElement(B_, r);
    case "trapezoid":
      return /* @__PURE__ */ g.createElement(E3, r);
    case "sector":
      return /* @__PURE__ */ g.createElement(K_, r);
    case "symbols":
      if (I3(t))
        return /* @__PURE__ */ g.createElement(Tc, r);
      break;
    case "curve":
      return /* @__PURE__ */ g.createElement(hi, r);
    default:
      return null;
  }
}
function M3(e) {
  return /* @__PURE__ */ Wt(e) ? e.props : e;
}
function _f(e) {
  var {
    option: t,
    shapeType: r,
    activeClassName: n = "recharts-active-shape"
  } = e, i = S3(e, A3), a;
  if (/* @__PURE__ */ Wt(t))
    a = /* @__PURE__ */ Oi(t, cs(cs({}, i), M3(t)));
  else if (typeof t == "function")
    a = t(i, i.index);
  else if (b3(t) && typeof t != "boolean") {
    var o = D3(t, i);
    a = /* @__PURE__ */ g.createElement(wv, {
      shapeType: r,
      elementProps: o
    });
  } else {
    var s = i;
    a = /* @__PURE__ */ g.createElement(wv, {
      shapeType: r,
      elementProps: s
    });
  }
  return i.isActive ? /* @__PURE__ */ g.createElement(Ge, {
    className: n
  }, a) : a;
}
var bf = (e, t, r) => {
  var n = ke();
  return (i, a) => (o) => {
    e == null || e(i, a, o), n(E0({
      activeIndex: String(a),
      activeDataKey: t,
      activeCoordinate: i.tooltipPosition,
      activeGraphicalItemId: r
    }));
  };
}, wf = (e) => {
  var t = ke();
  return (r, n) => (i) => {
    e == null || e(r, n, i), t(VB());
  };
}, xf = (e, t, r) => {
  var n = ke();
  return (i, a) => (o) => {
    e == null || e(i, a, o), n(GB({
      activeIndex: String(a),
      activeDataKey: t,
      activeCoordinate: i.tooltipPosition,
      activeGraphicalItemId: r
    }));
  };
};
function vl(e) {
  var {
    tooltipEntrySettings: t
  } = e, r = ke(), n = ft(), i = Z(null);
  return wt(() => {
    n || (i.current === null ? r(zB(t)) : i.current !== t && r(FB({
      prev: i.current,
      next: t
    })), i.current = t);
  }, [t, r, n]), wt(() => () => {
    i.current && (r(WB(i.current)), i.current = null);
  }, [r]), null;
}
function Of(e) {
  var {
    legendPayload: t
  } = e, r = ke(), n = ft(), i = Z(null);
  return wt(() => {
    n || (i.current === null ? r(C_(t)) : i.current !== t && r(D_({
      prev: i.current,
      next: t
    })), i.current = t);
  }, [r, n, t]), wt(() => () => {
    i.current && (r(I_(i.current)), i.current = null);
  }, [r]), null;
}
function N3(e) {
  var {
    legendPayload: t
  } = e, r = ke(), n = H(ue), i = Z(null);
  return wt(() => {
    n !== "centric" && n !== "radial" || (i.current === null ? r(C_(t)) : i.current !== t && r(D_({
      prev: i.current,
      next: t
    })), i.current = t);
  }, [r, n, t]), wt(() => () => {
    i.current && (r(I_(i.current)), i.current = null);
  }, [r]), null;
}
var tu, $3 = () => {
  var [e] = g.useState(() => ta("uid-"));
  return e;
}, L3 = (tu = g.useId) !== null && tu !== void 0 ? tu : $3;
function R3(e, t) {
  var r = L3();
  return t || (e ? "".concat(e, "-").concat(r) : r);
}
var B3 = /* @__PURE__ */ Ne(void 0), yl = (e) => {
  var {
    id: t,
    type: r,
    children: n
  } = e, i = R3("recharts-".concat(r), t);
  return /* @__PURE__ */ g.createElement(B3.Provider, {
    value: i
  }, n(i));
}, z3 = {
  cartesianItems: [],
  polarItems: []
}, bw = Nt({
  name: "graphicalItems",
  initialState: z3,
  reducers: {
    addCartesianGraphicalItem: {
      reducer(e, t) {
        e.cartesianItems.push(t.payload);
      },
      prepare: De()
    },
    replaceCartesianGraphicalItem: {
      reducer(e, t) {
        var {
          prev: r,
          next: n
        } = t.payload, i = or(e).cartesianItems.indexOf(r);
        i > -1 && (e.cartesianItems[i] = n);
      },
      prepare: De()
    },
    removeCartesianGraphicalItem: {
      reducer(e, t) {
        var r = or(e).cartesianItems.indexOf(t.payload);
        r > -1 && e.cartesianItems.splice(r, 1);
      },
      prepare: De()
    },
    addPolarGraphicalItem: {
      reducer(e, t) {
        e.polarItems.push(t.payload);
      },
      prepare: De()
    },
    removePolarGraphicalItem: {
      reducer(e, t) {
        var r = or(e).polarItems.indexOf(t.payload);
        r > -1 && e.polarItems.splice(r, 1);
      },
      prepare: De()
    }
  }
}), {
  addCartesianGraphicalItem: F3,
  replaceCartesianGraphicalItem: W3,
  removeCartesianGraphicalItem: K3,
  addPolarGraphicalItem: V3,
  removePolarGraphicalItem: G3
} = bw.actions, H3 = bw.reducer, Y3 = (e) => {
  var t = ke(), r = Z(null);
  return wt(() => {
    r.current === null ? t(F3(e)) : r.current !== e && t(W3({
      prev: r.current,
      next: e
    })), r.current = e;
  }, [t, e]), wt(() => () => {
    r.current && (t(K3(r.current)), r.current = null);
  }, [t]), null;
}, Pf = /* @__PURE__ */ ry(Y3);
function U3(e) {
  var t = ke();
  return wt(() => (t(V3(e)), () => {
    t(G3(e));
  }), [t, e]), null;
}
var q3 = ["key"], X3 = ["onMouseEnter", "onClick", "onMouseLeave"], Z3 = ["id"], Q3 = ["id"];
function xv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ke(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? xv(Object(r), !0).forEach(function(n) {
      J3(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : xv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function J3(e, t, r) {
  return (t = eK(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function eK(e) {
  var t = tK(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function tK(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function gn() {
  return gn = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, gn.apply(null, arguments);
}
function gl(e, t) {
  if (e == null) return {};
  var r, n, i = rK(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function rK(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function nK(e) {
  var t = bt(() => yf(e.children, Fa), [e.children]), r = H((n) => p3(n, e.id, t));
  return r == null ? null : /* @__PURE__ */ g.createElement(N3, {
    legendPayload: r
  });
}
var iK = /* @__PURE__ */ g.memo((e) => {
  var {
    dataKey: t,
    nameKey: r,
    sectors: n,
    stroke: i,
    strokeWidth: a,
    fill: o,
    name: s,
    hide: l,
    tooltipType: u,
    id: c
  } = e, d = {
    dataDefinedOnItem: n.map((f) => f.tooltipPayload),
    getPosition: (f) => {
      var h;
      return (h = n[Number(f)]) === null || h === void 0 ? void 0 : h.tooltipPosition;
    },
    settings: {
      stroke: i,
      strokeWidth: a,
      fill: o,
      dataKey: t,
      nameKey: r,
      name: xn(s, t),
      hide: l,
      type: u,
      color: o,
      unit: "",
      // why doesn't Pie support unit?
      graphicalItemId: c
    }
  };
  return /* @__PURE__ */ g.createElement(vl, {
    tooltipEntrySettings: d
  });
}), aK = (e, t) => e > t ? "start" : e < t ? "end" : "middle", oK = (e, t, r) => _t(typeof t == "function" ? t(e) : t, r, r * 0.8), sK = (e, t, r) => {
  var {
    top: n,
    left: i,
    width: a,
    height: o
  } = t, s = z_(a, o), l = i + _t(e.cx, a, a / 2), u = n + _t(e.cy, o, o / 2), c = _t(e.innerRadius, s, 0), d = oK(r, e.outerRadius, s), f = e.maxRadius || Math.sqrt(a * a + o * o) / 2;
  return {
    cx: l,
    cy: u,
    innerRadius: c,
    outerRadius: d,
    maxRadius: f
  };
}, lK = (e, t) => {
  var r = dt(t - e), n = Math.min(Math.abs(t - e), 360);
  return r * n;
}, uK = (e, t) => {
  if (/* @__PURE__ */ g.isValidElement(e))
    return /* @__PURE__ */ g.cloneElement(e, t);
  if (typeof e == "function")
    return e(t);
  var r = de("recharts-pie-label-line", typeof e != "boolean" ? e.className : ""), {
    key: n
  } = t, i = gl(t, q3);
  return /* @__PURE__ */ g.createElement(hi, gn({}, i, {
    type: "linear",
    className: r
  }));
}, cK = (e, t, r) => {
  if (/* @__PURE__ */ g.isValidElement(e))
    return /* @__PURE__ */ g.cloneElement(e, t);
  var n = r;
  if (typeof e == "function" && (n = e(t), /* @__PURE__ */ g.isValidElement(n)))
    return n;
  var i = de("recharts-pie-label-text", vw(e));
  return /* @__PURE__ */ g.createElement(fl, gn({}, t, {
    alignmentBaseline: "middle",
    className: i
  }), n);
};
function dK(e) {
  var {
    sectors: t,
    props: r,
    showLabels: n
  } = e, {
    label: i,
    labelLine: a,
    dataKey: o
  } = r;
  if (!n || !i || !t)
    return null;
  var s = jt(r), l = Vn(i), u = Vn(a), c = typeof i == "object" && "offsetRadius" in i && typeof i.offsetRadius == "number" && i.offsetRadius || 20, d = t.map((f, h) => {
    var p = (f.startAngle + f.endAngle) / 2, v = rt(f.cx, f.cy, f.outerRadius + c, p), m = Ke(Ke(Ke(Ke({}, s), f), {}, {
      // @ts-expect-error customLabelProps is contributing unknown props
      stroke: "none"
    }, l), {}, {
      index: h,
      textAnchor: aK(v.x, f.cx)
    }, v), y = Ke(Ke(Ke(Ke({}, s), f), {}, {
      // @ts-expect-error customLabelLineProps is contributing unknown props
      fill: "none",
      // @ts-expect-error customLabelLineProps is contributing unknown props
      stroke: f.fill
    }, u), {}, {
      index: h,
      points: [rt(f.cx, f.cy, f.outerRadius, p), v],
      key: "line"
    });
    return /* @__PURE__ */ g.createElement(Tt, {
      zIndex: Qe.label,
      key: "label-".concat(f.startAngle, "-").concat(f.endAngle, "-").concat(f.midAngle, "-").concat(h)
    }, /* @__PURE__ */ g.createElement(Ge, null, a && uK(a, y), cK(i, m, _e(f, o))));
  });
  return /* @__PURE__ */ g.createElement(Ge, {
    className: "recharts-pie-labels"
  }, d);
}
function fK(e) {
  var {
    sectors: t,
    props: r,
    showLabels: n
  } = e, {
    label: i
  } = r;
  return typeof i == "object" && i != null && "position" in i ? /* @__PURE__ */ g.createElement(hl, {
    label: i
  }) : /* @__PURE__ */ g.createElement(dK, {
    sectors: t,
    props: r,
    showLabels: n
  });
}
function hK(e) {
  var {
    sectors: t,
    activeShape: r,
    inactiveShape: n,
    allOtherPieProps: i,
    shape: a,
    id: o
  } = e, s = H(yn), l = H(lf), u = H(Tz), {
    onMouseEnter: c,
    onClick: d,
    onMouseLeave: f
  } = i, h = gl(i, X3), p = bf(c, i.dataKey, o), v = wf(f), m = xf(d, i.dataKey, o);
  return t == null || t.length === 0 ? null : /* @__PURE__ */ g.createElement(g.Fragment, null, t.map((y, _) => {
    if ((y == null ? void 0 : y.startAngle) === 0 && (y == null ? void 0 : y.endAngle) === 0 && t.length !== 1) return null;
    var O = u == null || u === o, b = String(_) === s && (l == null || i.dataKey === l) && O, x = s ? n : null, w = r && b ? r : x, E = Ke(Ke({}, y), {}, {
      stroke: y.stroke,
      tabIndex: -1,
      [p_]: _,
      [m_]: o
    });
    return /* @__PURE__ */ g.createElement(Ge, gn({
      key: "sector-".concat(y == null ? void 0 : y.startAngle, "-").concat(y == null ? void 0 : y.endAngle, "-").concat(y.midAngle, "-").concat(_),
      tabIndex: -1,
      className: "recharts-pie-sector"
    }, _a(h, y, _), {
      // @ts-expect-error the types need a bit of attention
      onMouseEnter: p(y, _),
      onMouseLeave: v(y, _),
      onClick: m(y, _)
    }), /* @__PURE__ */ g.createElement(_f, gn({
      option: a ?? w,
      index: _,
      shapeType: "sector",
      isActive: b
    }, E)));
  }));
}
function pK(e) {
  var t, {
    pieSettings: r,
    displayedData: n,
    cells: i,
    offset: a
  } = e, {
    cornerRadius: o,
    startAngle: s,
    endAngle: l,
    dataKey: u,
    nameKey: c,
    tooltipType: d
  } = r, f = Math.abs(r.minAngle), h = lK(s, l), p = Math.abs(h), v = n.length <= 1 ? 0 : (t = r.paddingAngle) !== null && t !== void 0 ? t : 0, m = n.filter((w) => _e(w, u, 0) !== 0).length, y = (p >= 360 ? m : m - 1) * v, _ = p - m * f - y, O = n.reduce((w, E) => {
    var S = _e(E, u, 0);
    return w + (F(S) ? S : 0);
  }, 0), b;
  if (O > 0) {
    var x;
    b = n.map((w, E) => {
      var S = _e(w, u, 0), k = _e(w, c, E), C = sK(r, a, w), I = (F(S) ? S : 0) / O, j, M = Ke(Ke({}, w), i && i[E] && i[E].props);
      E ? j = x.endAngle + dt(h) * v * (S !== 0 ? 1 : 0) : j = s;
      var $ = j + dt(h) * ((S !== 0 ? f : 0) + I * _), z = (j + $) / 2, Y = (C.innerRadius + C.outerRadius) / 2, U = [{
        name: k,
        value: S,
        payload: M,
        dataKey: u,
        type: d,
        graphicalItemId: r.id
      }], ie = rt(C.cx, C.cy, Y, z);
      return x = Ke(Ke(Ke(Ke({}, r.presentationProps), {}, {
        percent: I,
        cornerRadius: typeof o == "string" ? parseFloat(o) : o,
        name: k,
        tooltipPayload: U,
        midAngle: z,
        middleRadius: Y,
        tooltipPosition: ie
      }, M), C), {}, {
        value: S,
        dataKey: u,
        startAngle: j,
        endAngle: $,
        payload: M,
        paddingAngle: dt(h) * v
      }), x;
    });
  }
  return b;
}
function mK(e) {
  var {
    showLabels: t,
    sectors: r,
    children: n
  } = e, i = bt(() => !t || !r ? [] : r.map((a) => ({
    value: a.value,
    payload: a.payload,
    clockWise: !1,
    parentViewBox: void 0,
    viewBox: {
      cx: a.cx,
      cy: a.cy,
      innerRadius: a.innerRadius,
      outerRadius: a.outerRadius,
      startAngle: a.startAngle,
      endAngle: a.endAngle,
      clockWise: !1
    },
    fill: a.fill
  })), [r, t]);
  return /* @__PURE__ */ g.createElement(ZW, {
    value: t ? i : void 0
  }, n);
}
function vK(e) {
  var {
    props: t,
    previousSectorsRef: r,
    id: n
  } = e, {
    sectors: i,
    isAnimationActive: a,
    animationBegin: o,
    animationDuration: s,
    animationEasing: l,
    activeShape: u,
    inactiveShape: c,
    onAnimationStart: d,
    onAnimationEnd: f
  } = t, h = Ai(t, "recharts-pie-"), p = r.current, [v, m] = ee(!1), y = Q(() => {
    typeof f == "function" && f(), m(!1);
  }, [f]), _ = Q(() => {
    typeof d == "function" && d(), m(!0);
  }, [d]);
  return /* @__PURE__ */ g.createElement(mK, {
    showLabels: !v,
    sectors: i
  }, /* @__PURE__ */ g.createElement(Ei, {
    animationId: h,
    begin: o,
    duration: s,
    isActive: a,
    easing: l,
    onAnimationStart: _,
    onAnimationEnd: y,
    key: h
  }, (O) => {
    var b, x = [], w = i && i[0], E = (b = w == null ? void 0 : w.startAngle) !== null && b !== void 0 ? b : 0;
    return i == null || i.forEach((S, k) => {
      var C = p && p[k], I = k > 0 ? Hn(S, "paddingAngle", 0) : 0;
      if (C) {
        var j = ge(C.endAngle - C.startAngle, S.endAngle - S.startAngle, O), M = Ke(Ke({}, S), {}, {
          startAngle: E + I,
          endAngle: E + j + I
        });
        x.push(M), E = M.endAngle;
      } else {
        var {
          endAngle: $,
          startAngle: z
        } = S, Y = ge(0, $ - z, O), U = Ke(Ke({}, S), {}, {
          startAngle: E + I,
          endAngle: E + Y + I
        });
        x.push(U), E = U.endAngle;
      }
    }), r.current = x, /* @__PURE__ */ g.createElement(Ge, null, /* @__PURE__ */ g.createElement(hK, {
      sectors: x,
      activeShape: u,
      inactiveShape: c,
      allOtherPieProps: t,
      shape: t.shape,
      id: n
    }));
  }), /* @__PURE__ */ g.createElement(fK, {
    showLabels: !v,
    sectors: i,
    props: t
  }), t.children);
}
var yK = {
  animationBegin: 400,
  animationDuration: 1500,
  animationEasing: "ease",
  cx: "50%",
  cy: "50%",
  dataKey: "value",
  endAngle: 360,
  fill: "#808080",
  hide: !1,
  innerRadius: 0,
  isAnimationActive: "auto",
  label: !1,
  labelLine: !0,
  legendType: "rect",
  minAngle: 0,
  nameKey: "name",
  outerRadius: "80%",
  paddingAngle: 0,
  rootTabIndex: 0,
  startAngle: 0,
  stroke: "#fff",
  zIndex: Qe.area
};
function gK(e) {
  var {
    id: t
  } = e, r = gl(e, Z3), {
    hide: n,
    className: i,
    rootTabIndex: a
  } = e, o = bt(() => yf(e.children, Fa), [e.children]), s = H((c) => m3(c, t, o)), l = Z(null), u = de("recharts-pie", i);
  return n || s == null ? (l.current = null, /* @__PURE__ */ g.createElement(Ge, {
    tabIndex: a,
    className: u
  })) : /* @__PURE__ */ g.createElement(Tt, {
    zIndex: e.zIndex
  }, /* @__PURE__ */ g.createElement(iK, {
    dataKey: e.dataKey,
    nameKey: e.nameKey,
    sectors: s,
    stroke: e.stroke,
    strokeWidth: e.strokeWidth,
    fill: e.fill,
    name: e.name,
    hide: e.hide,
    tooltipType: e.tooltipType,
    id: t
  }), /* @__PURE__ */ g.createElement(Ge, {
    tabIndex: a,
    className: u
  }, /* @__PURE__ */ g.createElement(vK, {
    props: Ke(Ke({}, r), {}, {
      sectors: s
    }),
    previousSectorsRef: l,
    id: t
  })));
}
function ww(e) {
  var t = Ye(e, yK), {
    id: r
  } = t, n = gl(t, Q3), i = jt(n);
  return /* @__PURE__ */ g.createElement(yl, {
    id: r,
    type: "pie"
  }, (a) => /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(U3, {
    type: "pie",
    id: a,
    data: n.data,
    dataKey: n.dataKey,
    hide: n.hide,
    angleAxisId: 0,
    radiusAxisId: 0,
    name: n.name,
    nameKey: n.nameKey,
    tooltipType: n.tooltipType,
    legendType: n.legendType,
    fill: n.fill,
    cx: n.cx,
    cy: n.cy,
    startAngle: n.startAngle,
    endAngle: n.endAngle,
    paddingAngle: n.paddingAngle,
    minAngle: n.minAngle,
    innerRadius: n.innerRadius,
    outerRadius: n.outerRadius,
    cornerRadius: n.cornerRadius,
    presentationProps: i,
    maxRadius: t.maxRadius
  }), /* @__PURE__ */ g.createElement(nK, gn({}, n, {
    id: a
  })), /* @__PURE__ */ g.createElement(gK, gn({}, n, {
    id: a
  }))));
}
ww.displayName = "Pie";
var _K = ["points"];
function Ov(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ru(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ov(Object(r), !0).forEach(function(n) {
      bK(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ov(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function bK(e, t, r) {
  return (t = wK(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function wK(e) {
  var t = xK(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function xK(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function ds() {
  return ds = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, ds.apply(null, arguments);
}
function OK(e, t) {
  if (e == null) return {};
  var r, n, i = PK(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function PK(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function EK(e) {
  var {
    option: t,
    dotProps: r,
    className: n
  } = e;
  if (/* @__PURE__ */ Wt(t))
    return /* @__PURE__ */ Oi(t, r);
  if (typeof t == "function")
    return t(r);
  var i = de(n, typeof t != "boolean" ? t.className : ""), a = r ?? {}, {
    points: o
  } = a, s = OK(a, _K);
  return /* @__PURE__ */ g.createElement(fw, ds({}, s, {
    className: i
  }));
}
function AK(e, t) {
  return e == null ? !1 : t ? !0 : e.length === 1;
}
function xw(e) {
  var {
    points: t,
    dot: r,
    className: n,
    dotClassName: i,
    dataKey: a,
    baseProps: o,
    needClip: s,
    clipPathId: l,
    zIndex: u = Qe.scatter
  } = e;
  if (!AK(t, r))
    return null;
  var c = gf(r), d = mC(r), f = t.map((p, v) => {
    var m, y, _ = ru(ru(ru({
      r: 3
    }, o), d), {}, {
      index: v,
      cx: (m = p.x) !== null && m !== void 0 ? m : void 0,
      cy: (y = p.y) !== null && y !== void 0 ? y : void 0,
      dataKey: a,
      value: p.value,
      payload: p.payload,
      points: t
    });
    return /* @__PURE__ */ g.createElement(EK, {
      key: "dot-".concat(v),
      option: r,
      dotProps: _,
      className: i
    });
  }), h = {};
  return s && l != null && (h.clipPath = "url(#clipPath-".concat(c ? "" : "dots-").concat(l, ")")), /* @__PURE__ */ g.createElement(Tt, {
    zIndex: u
  }, /* @__PURE__ */ g.createElement(Ge, ds({
    className: n
  }, h), f));
}
function Pv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ev(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Pv(Object(r), !0).forEach(function(n) {
      SK(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Pv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function SK(e, t, r) {
  return (t = jK(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function jK(e) {
  var t = kK(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function kK(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ow = 0, TK = {
  xAxis: {},
  yAxis: {},
  zAxis: {}
}, Pw = Nt({
  name: "cartesianAxis",
  initialState: TK,
  reducers: {
    addXAxis: {
      reducer(e, t) {
        e.xAxis[t.payload.id] = t.payload;
      },
      prepare: De()
    },
    replaceXAxis: {
      reducer(e, t) {
        var {
          prev: r,
          next: n
        } = t.payload;
        e.xAxis[r.id] !== void 0 && (r.id !== n.id && delete e.xAxis[r.id], e.xAxis[n.id] = n);
      },
      prepare: De()
    },
    removeXAxis: {
      reducer(e, t) {
        delete e.xAxis[t.payload.id];
      },
      prepare: De()
    },
    addYAxis: {
      reducer(e, t) {
        e.yAxis[t.payload.id] = t.payload;
      },
      prepare: De()
    },
    replaceYAxis: {
      reducer(e, t) {
        var {
          prev: r,
          next: n
        } = t.payload;
        e.yAxis[r.id] !== void 0 && (r.id !== n.id && delete e.yAxis[r.id], e.yAxis[n.id] = n);
      },
      prepare: De()
    },
    removeYAxis: {
      reducer(e, t) {
        delete e.yAxis[t.payload.id];
      },
      prepare: De()
    },
    addZAxis: {
      reducer(e, t) {
        e.zAxis[t.payload.id] = t.payload;
      },
      prepare: De()
    },
    replaceZAxis: {
      reducer(e, t) {
        var {
          prev: r,
          next: n
        } = t.payload;
        e.zAxis[r.id] !== void 0 && (r.id !== n.id && delete e.zAxis[r.id], e.zAxis[n.id] = n);
      },
      prepare: De()
    },
    removeZAxis: {
      reducer(e, t) {
        delete e.zAxis[t.payload.id];
      },
      prepare: De()
    },
    updateYAxisWidth(e, t) {
      var {
        id: r,
        width: n
      } = t.payload, i = e.yAxis[r];
      if (i) {
        var a, o = i.widthHistory || [];
        if (o.length === 3 && o[0] === o[2] && n === o[1] && n !== i.width && Math.abs(n - ((a = o[0]) !== null && a !== void 0 ? a : 0)) <= 1)
          return;
        var s = [...o, n].slice(-3);
        e.yAxis[r] = Ev(Ev({}, i), {}, {
          width: n,
          widthHistory: s
        });
      }
    }
  }
}), {
  addXAxis: CK,
  replaceXAxis: DK,
  removeXAxis: IK,
  addYAxis: MK,
  replaceYAxis: NK,
  removeYAxis: $K,
  addZAxis: P5,
  replaceZAxis: E5,
  removeZAxis: A5,
  updateYAxisWidth: LK
} = Pw.actions, RK = Pw.reducer, BK = T([at], (e) => ({
  top: e.top,
  bottom: e.bottom,
  left: e.left,
  right: e.right
})), zK = T([BK, Xr, Zr], (e, t, r) => {
  if (!(!e || t == null || r == null))
    return {
      x: e.left,
      y: e.top,
      width: Math.max(0, t - e.left - e.right),
      height: Math.max(0, r - e.top - e.bottom)
    };
}), _l = () => H(zK), FK = () => H(Nz);
function Av(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function nu(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Av(Object(r), !0).forEach(function(n) {
      WK(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Av(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function WK(e, t, r) {
  return (t = KK(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function KK(e) {
  var t = VK(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function VK(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var GK = (e) => {
  var {
    point: t,
    childIndex: r,
    mainColor: n,
    activeDot: i,
    dataKey: a,
    clipPath: o
  } = e;
  if (i === !1 || t.x == null || t.y == null)
    return null;
  var s = {
    index: r,
    dataKey: a,
    cx: t.x,
    cy: t.y,
    r: 4,
    fill: n ?? "none",
    strokeWidth: 2,
    stroke: "#fff",
    payload: t.payload,
    value: t.value
  }, l = nu(nu(nu({}, s), Vn(i)), Cc(i)), u;
  return /* @__PURE__ */ Wt(i) ? u = /* @__PURE__ */ Oi(i, l) : typeof i == "function" ? u = i(l) : u = /* @__PURE__ */ g.createElement(fw, l), /* @__PURE__ */ g.createElement(Ge, {
    className: "recharts-active-dot",
    clipPath: o
  }, u);
};
function lc(e) {
  var {
    points: t,
    mainColor: r,
    activeDot: n,
    itemDataKey: i,
    clipPath: a,
    zIndex: o = Qe.activeDot
  } = e, s = H(yn), l = FK();
  if (t == null || l == null)
    return null;
  var u = t.find((c) => l.includes(c.payload));
  return Me(u) ? null : /* @__PURE__ */ g.createElement(Tt, {
    zIndex: o
  }, /* @__PURE__ */ g.createElement(GK, {
    point: u,
    childIndex: Number(s),
    mainColor: r,
    dataKey: i,
    activeDot: n,
    clipPath: a
  }));
}
var Sv = (e, t, r) => {
  var n = r ?? e;
  if (!Me(n))
    return _t(n, t, 0);
}, HK = (e, t, r) => {
  var n = {}, i = e.filter(rl), a = e.filter((u) => u.stackId == null), o = i.reduce((u, c) => {
    var d = u[c.stackId];
    return d == null && (d = []), d.push(c), u[c.stackId] = d, u;
  }, n), s = Object.entries(o).map((u) => {
    var c, [d, f] = u, h = f.map((v) => v.dataKey), p = Sv(t, r, (c = f[0]) === null || c === void 0 ? void 0 : c.barSize);
    return {
      stackId: d,
      dataKeys: h,
      barSize: p
    };
  }), l = a.map((u) => {
    var c = [u.dataKey].filter((f) => f != null), d = Sv(t, r, u.barSize);
    return {
      stackId: void 0,
      dataKeys: c,
      barSize: d
    };
  });
  return [...s, ...l];
};
function jv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function uo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? jv(Object(r), !0).forEach(function(n) {
      YK(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : jv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function YK(e, t, r) {
  return (t = UK(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function UK(e) {
  var t = qK(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function qK(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function XK(e, t, r, n, i) {
  var a, o = n.length;
  if (!(o < 1)) {
    var s = _t(e, r, 0, !0), l, u = [];
    if (oe((a = n[0]) === null || a === void 0 ? void 0 : a.barSize)) {
      var c = !1, d = r / o, f = n.reduce((_, O) => _ + (O.barSize || 0), 0);
      f += (o - 1) * s, f >= r && (f -= (o - 1) * s, s = 0), f >= r && d > 0 && (c = !0, d *= 0.9, f = o * d);
      var h = (r - f) / 2 >> 0, p = {
        offset: h - s,
        size: 0
      };
      l = n.reduce((_, O) => {
        var b, x = {
          stackId: O.stackId,
          dataKeys: O.dataKeys,
          position: {
            offset: p.offset + p.size + s,
            size: c ? d : (b = O.barSize) !== null && b !== void 0 ? b : 0
          }
        }, w = [..._, x];
        return p = x.position, w;
      }, u);
    } else {
      var v = _t(t, r, 0, !0);
      r - 2 * v - (o - 1) * s <= 0 && (s = 0);
      var m = (r - 2 * v - (o - 1) * s) / o;
      m > 1 && (m >>= 0);
      var y = oe(i) ? Math.min(m, i) : m;
      l = n.reduce((_, O, b) => [..._, {
        stackId: O.stackId,
        dataKeys: O.dataKeys,
        position: {
          offset: v + (m + s) * b + (m - y) / 2,
          size: y
        }
      }], u);
    }
    return l;
  }
}
var ZK = (e, t, r, n, i, a, o) => {
  var s = Me(o) ? t : o, l = XK(r, n, i !== a ? i : a, e, s);
  return i !== a && l != null && (l = l.map((u) => uo(uo({}, u), {}, {
    position: uo(uo({}, u.position), {}, {
      offset: u.position.offset - i / 2
    })
  }))), l;
}, QK = (e, t) => {
  var r = tl(t);
  if (!(!e || r == null || t == null)) {
    var {
      stackId: n
    } = t;
    if (n != null) {
      var i = e[n];
      if (i) {
        var {
          stackedData: a
        } = i;
        if (a)
          return a.find((o) => o.key === r);
      }
    }
  }
}, JK = (e, t) => {
  if (!(e == null || t == null)) {
    var r = e.find((n) => n.stackId === t.stackId && t.dataKey != null && n.dataKeys.includes(t.dataKey));
    if (r != null)
      return r.position;
  }
};
function eV(e, t) {
  return e && typeof e == "object" && "zIndex" in e && typeof e.zIndex == "number" && oe(e.zIndex) ? e.zIndex : t;
}
var Ew = (e) => {
  var {
    chartData: t
  } = e, r = ke(), n = ft();
  return se(() => n ? () => {
  } : (r(zm(t)), () => {
    r(zm(void 0));
  }), [t, r, n]), null;
}, kv = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  padding: {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  }
}, Aw = Nt({
  name: "brush",
  initialState: kv,
  reducers: {
    setBrushSettings(e, t) {
      return t.payload == null ? kv : t.payload;
    }
  }
}), {
  setBrushSettings: S5
} = Aw.actions, tV = Aw.reducer;
function rV(e) {
  return (e % 180 + 180) % 180;
}
var nV = function(t) {
  var {
    width: r,
    height: n
  } = t, i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, a = rV(i), o = a * Math.PI / 180, s = Math.atan(n / r), l = o > s && o < Math.PI - s ? n / Math.sin(o) : r / Math.cos(o);
  return Math.abs(l);
}, iV = {
  dots: [],
  areas: [],
  lines: []
}, Sw = Nt({
  name: "referenceElements",
  initialState: iV,
  reducers: {
    addDot: (e, t) => {
      e.dots.push(t.payload);
    },
    removeDot: (e, t) => {
      var r = or(e).dots.findIndex((n) => n === t.payload);
      r !== -1 && e.dots.splice(r, 1);
    },
    addArea: (e, t) => {
      e.areas.push(t.payload);
    },
    removeArea: (e, t) => {
      var r = or(e).areas.findIndex((n) => n === t.payload);
      r !== -1 && e.areas.splice(r, 1);
    },
    addLine: (e, t) => {
      e.lines.push(t.payload);
    },
    removeLine: (e, t) => {
      var r = or(e).lines.findIndex((n) => n === t.payload);
      r !== -1 && e.lines.splice(r, 1);
    }
  }
}), {
  addDot: j5,
  removeDot: k5,
  addArea: T5,
  removeArea: C5,
  addLine: D5,
  removeLine: I5
} = Sw.actions, aV = Sw.reducer, oV = /* @__PURE__ */ Ne(void 0), sV = (e) => {
  var {
    children: t
  } = e, [r] = ee("".concat(ta("recharts"), "-clip")), n = _l();
  if (n == null)
    return null;
  var {
    x: i,
    y: a,
    width: o,
    height: s
  } = n;
  return /* @__PURE__ */ g.createElement(oV.Provider, {
    value: r
  }, /* @__PURE__ */ g.createElement("defs", null, /* @__PURE__ */ g.createElement("clipPath", {
    id: r
  }, /* @__PURE__ */ g.createElement("rect", {
    x: i,
    y: a,
    height: s,
    width: o
  }))), t);
};
function jw(e, t) {
  if (t < 1)
    return [];
  if (t === 1)
    return e;
  for (var r = [], n = 0; n < e.length; n += t) {
    var i = e[n];
    i !== void 0 && r.push(i);
  }
  return r;
}
function lV(e, t, r) {
  var n = {
    width: e.width + t.width,
    height: e.height + t.height
  };
  return nV(n, r);
}
function uV(e, t, r) {
  var n = r === "width", {
    x: i,
    y: a,
    width: o,
    height: s
  } = e;
  return t === 1 ? {
    start: n ? i : a,
    end: n ? i + o : a + s
  } : {
    start: n ? i + o : a + s,
    end: n ? i : a
  };
}
function ma(e, t, r, n, i) {
  if (e * t < e * n || e * t > e * i)
    return !1;
  var a = r();
  return e * (t - e * a / 2 - n) >= 0 && e * (t + e * a / 2 - i) <= 0;
}
function cV(e, t) {
  return jw(e, t + 1);
}
function dV(e, t, r, n, i) {
  for (var a = (n || []).slice(), {
    start: o,
    end: s
  } = t, l = 0, u = 1, c = o, d = function() {
    var p = n == null ? void 0 : n[l];
    if (p === void 0)
      return {
        v: jw(n, u)
      };
    var v = l, m, y = () => (m === void 0 && (m = r(p, v)), m), _ = p.coordinate, O = l === 0 || ma(e, _, y, c, s);
    O || (l = 0, c = o, u += 1), O && (c = _ + e * (y() / 2 + i), l += u);
  }, f; u <= a.length; )
    if (f = d(), f) return f.v;
  return [];
}
function fV(e, t, r, n, i) {
  var a = (n || []).slice(), o = a.length;
  if (o === 0)
    return [];
  for (var {
    start: s,
    end: l
  } = t, u = 1; u <= o; u++) {
    for (var c = (o - 1) % u, d = s, f = !0, h = function() {
      var b = n[v];
      if (b == null)
        return 0;
      var x = v, w, E = () => (w === void 0 && (w = r(b, x)), w), S = b.coordinate, k = v === c || ma(e, S, E, d, l);
      if (!k)
        return f = !1, 1;
      k && (d = S + e * (E() / 2 + i));
    }, p, v = c; v < o && (p = h(), !(p !== 0 && p === 1)); v += u)
      ;
    if (f) {
      for (var m = [], y = c; y < o; y += u) {
        var _ = n[y];
        _ != null && m.push(_);
      }
      return m;
    }
  }
  return [];
}
function Tv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function yt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Tv(Object(r), !0).forEach(function(n) {
      hV(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Tv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function hV(e, t, r) {
  return (t = pV(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function pV(e) {
  var t = mV(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function mV(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function vV(e, t, r, n, i) {
  for (var a = (n || []).slice(), o = a.length, {
    start: s
  } = t, {
    end: l
  } = t, u = function(f) {
    var h = a[f];
    if (h == null)
      return 1;
    var p = h, v, m = () => (v === void 0 && (v = r(h, f)), v);
    if (f === o - 1) {
      var y = e * (p.coordinate + e * m() / 2 - l);
      a[f] = p = yt(yt({}, p), {}, {
        tickCoord: y > 0 ? p.coordinate - y * e : p.coordinate
      });
    } else
      a[f] = p = yt(yt({}, p), {}, {
        tickCoord: p.coordinate
      });
    if (p.tickCoord != null) {
      var _ = ma(e, p.tickCoord, m, s, l);
      _ && (l = p.tickCoord - e * (m() / 2 + i), a[f] = yt(yt({}, p), {}, {
        isShow: !0
      }));
    }
  }, c = o - 1; c >= 0; c--)
    u(c);
  return a;
}
function yV(e, t, r, n, i, a) {
  var o = (n || []).slice(), s = o.length, {
    start: l,
    end: u
  } = t;
  if (a) {
    var c = n[s - 1];
    if (c != null) {
      var d = r(c, s - 1), f = e * (c.coordinate + e * d / 2 - u);
      if (o[s - 1] = c = yt(yt({}, c), {}, {
        tickCoord: f > 0 ? c.coordinate - f * e : c.coordinate
      }), c.tickCoord != null) {
        var h = ma(e, c.tickCoord, () => d, l, u);
        h && (u = c.tickCoord - e * (d / 2 + i), o[s - 1] = yt(yt({}, c), {}, {
          isShow: !0
        }));
      }
    }
  }
  for (var p = a ? s - 1 : s, v = function(_) {
    var O = o[_];
    if (O == null)
      return 1;
    var b = O, x, w = () => (x === void 0 && (x = r(O, _)), x);
    if (_ === 0) {
      var E = e * (b.coordinate - e * w() / 2 - l);
      o[_] = b = yt(yt({}, b), {}, {
        tickCoord: E < 0 ? b.coordinate - E * e : b.coordinate
      });
    } else
      o[_] = b = yt(yt({}, b), {}, {
        tickCoord: b.coordinate
      });
    if (b.tickCoord != null) {
      var S = ma(e, b.tickCoord, w, l, u);
      S && (l = b.tickCoord + e * (w() / 2 + i), o[_] = yt(yt({}, b), {}, {
        isShow: !0
      }));
    }
  }, m = 0; m < p; m++)
    v(m);
  return o;
}
function Ef(e, t, r) {
  var {
    tick: n,
    ticks: i,
    viewBox: a,
    minTickGap: o,
    orientation: s,
    interval: l,
    tickFormatter: u,
    unit: c,
    angle: d
  } = e;
  if (!i || !i.length || !n)
    return [];
  if (F(l) || ja.isSsr) {
    var f;
    return (f = cV(i, F(l) ? l : 0)) !== null && f !== void 0 ? f : [];
  }
  var h = [], p = s === "top" || s === "bottom" ? "width" : "height", v = c && p === "width" ? ea(c, {
    fontSize: t,
    letterSpacing: r
  }) : {
    width: 0,
    height: 0
  }, m = (x, w) => {
    var E = typeof u == "function" ? u(x.value, w) : x.value;
    return p === "width" ? lV(ea(E, {
      fontSize: t,
      letterSpacing: r
    }), v, d) : ea(E, {
      fontSize: t,
      letterSpacing: r
    })[p];
  }, y = i[0], _ = i[1], O = i.length >= 2 && y != null && _ != null ? dt(_.coordinate - y.coordinate) : 1, b = uV(a, O, p);
  return l === "equidistantPreserveStart" ? dV(O, b, m, i, o) : l === "equidistantPreserveEnd" ? fV(O, b, m, i, o) : (l === "preserveStart" || l === "preserveStartEnd" ? h = yV(O, b, m, i, o, l === "preserveStartEnd") : h = vV(O, b, m, i, o), h.filter((x) => x.isShow));
}
var gV = (e) => {
  var {
    ticks: t,
    label: r,
    labelGapWithTick: n = 5,
    // Default gap between label and tick
    tickSize: i = 0,
    tickMargin: a = 0
  } = e, o = 0;
  if (t) {
    Array.from(t).forEach((c) => {
      if (c) {
        var d = c.getBoundingClientRect();
        d.width > o && (o = d.width);
      }
    });
    var s = r ? r.getBoundingClientRect().width : 0, l = i + a, u = o + l + s + (r ? n : 0);
    return Math.round(u);
  }
  return 0;
}, _V = ["axisLine", "width", "height", "className", "hide", "ticks", "axisType"];
function bV(e, t) {
  if (e == null) return {};
  var r, n, i = wV(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function wV(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Qn() {
  return Qn = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Qn.apply(null, arguments);
}
function Cv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Fe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Cv(Object(r), !0).forEach(function(n) {
      xV(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Cv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function xV(e, t, r) {
  return (t = OV(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function OV(e) {
  var t = PV(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function PV(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Wr = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  viewBox: {
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  // The orientation of axis
  orientation: "bottom",
  // The ticks
  ticks: [],
  stroke: "#666",
  tickLine: !0,
  axisLine: !0,
  tick: !0,
  mirror: !1,
  minTickGap: 5,
  // The width or height of tick
  tickSize: 6,
  tickMargin: 2,
  interval: "preserveEnd",
  zIndex: Qe.axis
};
function EV(e) {
  var {
    x: t,
    y: r,
    width: n,
    height: i,
    orientation: a,
    mirror: o,
    axisLine: s,
    otherSvgProps: l
  } = e;
  if (!s)
    return null;
  var u = Fe(Fe(Fe({}, l), jt(s)), {}, {
    fill: "none"
  });
  if (a === "top" || a === "bottom") {
    var c = +(a === "top" && !o || a === "bottom" && o);
    u = Fe(Fe({}, u), {}, {
      x1: t,
      y1: r + c * i,
      x2: t + n,
      y2: r + c * i
    });
  } else {
    var d = +(a === "left" && !o || a === "right" && o);
    u = Fe(Fe({}, u), {}, {
      x1: t + d * n,
      y1: r,
      x2: t + d * n,
      y2: r + i
    });
  }
  return /* @__PURE__ */ g.createElement("line", Qn({}, u, {
    className: de("recharts-cartesian-axis-line", Hn(s, "className"))
  }));
}
function AV(e, t, r, n, i, a, o, s, l) {
  var u, c, d, f, h, p, v = s ? -1 : 1, m = e.tickSize || o, y = F(e.tickCoord) ? e.tickCoord : e.coordinate;
  switch (a) {
    case "top":
      u = c = e.coordinate, f = r + +!s * i, d = f - v * m, p = d - v * l, h = y;
      break;
    case "left":
      d = f = e.coordinate, c = t + +!s * n, u = c - v * m, h = u - v * l, p = y;
      break;
    case "right":
      d = f = e.coordinate, c = t + +s * n, u = c + v * m, h = u + v * l, p = y;
      break;
    default:
      u = c = e.coordinate, f = r + +s * i, d = f + v * m, p = d + v * l, h = y;
      break;
  }
  return {
    line: {
      x1: u,
      y1: d,
      x2: c,
      y2: f
    },
    tick: {
      x: h,
      y: p
    }
  };
}
function SV(e, t) {
  switch (e) {
    case "left":
      return t ? "start" : "end";
    case "right":
      return t ? "end" : "start";
    default:
      return "middle";
  }
}
function jV(e, t) {
  switch (e) {
    case "left":
    case "right":
      return "middle";
    case "top":
      return t ? "start" : "end";
    default:
      return t ? "end" : "start";
  }
}
function kV(e) {
  var {
    option: t,
    tickProps: r,
    value: n
  } = e, i, a = de(r.className, "recharts-cartesian-axis-tick-value");
  if (/* @__PURE__ */ g.isValidElement(t))
    i = /* @__PURE__ */ g.cloneElement(t, Fe(Fe({}, r), {}, {
      className: a
    }));
  else if (typeof t == "function")
    i = t(Fe(Fe({}, r), {}, {
      className: a
    }));
  else {
    var o = "recharts-cartesian-axis-tick-value";
    typeof t != "boolean" && (o = de(o, vw(t))), i = /* @__PURE__ */ g.createElement(fl, Qn({}, r, {
      className: o
    }), n);
  }
  return i;
}
var TV = /* @__PURE__ */ re((e, t) => {
  var {
    ticks: r = [],
    tick: n,
    tickLine: i,
    stroke: a,
    tickFormatter: o,
    unit: s,
    padding: l,
    tickTextProps: u,
    orientation: c,
    mirror: d,
    x: f,
    y: h,
    width: p,
    height: v,
    tickSize: m,
    tickMargin: y,
    fontSize: _,
    letterSpacing: O,
    getTicksConfig: b,
    events: x,
    axisType: w
  } = e, E = Ef(Fe(Fe({}, b), {}, {
    ticks: r
  }), _, O), S = SV(c, d), k = jV(c, d), C = jt(b), I = Vn(n), j = {};
  typeof i == "object" && (j = i);
  var M = Fe(Fe({}, C), {}, {
    fill: "none"
  }, j), $ = E.map((U) => Fe({
    entry: U
  }, AV(U, f, h, p, v, c, m, d, y))), z = $.map((U) => {
    var {
      entry: ie,
      line: q
    } = U;
    return /* @__PURE__ */ g.createElement(Ge, {
      className: "recharts-cartesian-axis-tick",
      key: "tick-".concat(ie.value, "-").concat(ie.coordinate, "-").concat(ie.tickCoord)
    }, i && /* @__PURE__ */ g.createElement("line", Qn({}, M, q, {
      className: de("recharts-cartesian-axis-tick-line", Hn(i, "className"))
    })));
  }), Y = $.map((U, ie) => {
    var q, R, {
      entry: J,
      tick: ae
    } = U, be = Fe(Fe(Fe(Fe({
      verticalAnchor: k
    }, C), {}, {
      textAnchor: S,
      stroke: "none",
      fill: a
    }, ae), {}, {
      index: ie,
      payload: J,
      visibleTicksCount: E.length,
      tickFormatter: o,
      padding: l
    }, u), {}, {
      angle: (q = (R = u == null ? void 0 : u.angle) !== null && R !== void 0 ? R : C.angle) !== null && q !== void 0 ? q : 0
    }), Be = Fe(Fe({}, be), I);
    return /* @__PURE__ */ g.createElement(Ge, Qn({
      className: "recharts-cartesian-axis-tick-label",
      key: "tick-label-".concat(J.value, "-").concat(J.coordinate, "-").concat(J.tickCoord)
    }, _a(x, J, ie)), n && /* @__PURE__ */ g.createElement(kV, {
      option: n,
      tickProps: Be,
      value: "".concat(typeof o == "function" ? o(J.value, ie) : J.value).concat(s || "")
    }));
  });
  return /* @__PURE__ */ g.createElement("g", {
    className: "recharts-cartesian-axis-ticks recharts-".concat(w, "-ticks")
  }, Y.length > 0 && /* @__PURE__ */ g.createElement(Tt, {
    zIndex: Qe.label
  }, /* @__PURE__ */ g.createElement("g", {
    className: "recharts-cartesian-axis-tick-labels recharts-".concat(w, "-tick-labels"),
    ref: t
  }, Y)), z.length > 0 && /* @__PURE__ */ g.createElement("g", {
    className: "recharts-cartesian-axis-tick-lines recharts-".concat(w, "-tick-lines")
  }, z));
}), CV = /* @__PURE__ */ re((e, t) => {
  var {
    axisLine: r,
    width: n,
    height: i,
    className: a,
    hide: o,
    ticks: s,
    axisType: l
  } = e, u = bV(e, _V), [c, d] = ee(""), [f, h] = ee(""), p = Z(null);
  ya(t, () => ({
    getCalculatedWidth: () => {
      var m;
      return gV({
        ticks: p.current,
        label: (m = e.labelRef) === null || m === void 0 ? void 0 : m.current,
        labelGapWithTick: 5,
        tickSize: e.tickSize,
        tickMargin: e.tickMargin
      });
    }
  }));
  var v = Q((m) => {
    if (m) {
      var y = m.getElementsByClassName("recharts-cartesian-axis-tick-value");
      p.current = y;
      var _ = y[0];
      if (_) {
        var O = window.getComputedStyle(_), b = O.fontSize, x = O.letterSpacing;
        (b !== c || x !== f) && (d(b), h(x));
      }
    }
  }, [c, f]);
  return o || n != null && n <= 0 || i != null && i <= 0 ? null : /* @__PURE__ */ g.createElement(Tt, {
    zIndex: e.zIndex
  }, /* @__PURE__ */ g.createElement(Ge, {
    className: de("recharts-cartesian-axis", a)
  }, /* @__PURE__ */ g.createElement(EV, {
    x: e.x,
    y: e.y,
    width: n,
    height: i,
    orientation: e.orientation,
    mirror: e.mirror,
    axisLine: r,
    otherSvgProps: jt(e)
  }), /* @__PURE__ */ g.createElement(TV, {
    ref: v,
    axisType: l,
    events: u,
    fontSize: c,
    getTicksConfig: e,
    height: e.height,
    letterSpacing: f,
    mirror: e.mirror,
    orientation: e.orientation,
    padding: e.padding,
    stroke: e.stroke,
    tick: e.tick,
    tickFormatter: e.tickFormatter,
    tickLine: e.tickLine,
    tickMargin: e.tickMargin,
    tickSize: e.tickSize,
    tickTextProps: e.tickTextProps,
    ticks: s,
    unit: e.unit,
    width: e.width,
    x: e.x,
    y: e.y
  }), /* @__PURE__ */ g.createElement(MW, {
    x: e.x,
    y: e.y,
    width: e.width,
    height: e.height,
    lowerWidth: e.width,
    upperWidth: e.width
  }, /* @__PURE__ */ g.createElement(VW, {
    label: e.label,
    labelRef: e.labelRef
  }), e.children)));
}), Af = /* @__PURE__ */ g.forwardRef((e, t) => {
  var r = Ye(e, Wr);
  return /* @__PURE__ */ g.createElement(CV, Qn({}, r, {
    ref: t
  }));
});
Af.displayName = "CartesianAxis";
var DV = ["x1", "y1", "x2", "y2", "key"], IV = ["offset"], MV = ["xAxisId", "yAxisId"], NV = ["xAxisId", "yAxisId"];
function Dv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function gt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Dv(Object(r), !0).forEach(function(n) {
      $V(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Dv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function $V(e, t, r) {
  return (t = LV(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function LV(e) {
  var t = RV(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function RV(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Rn() {
  return Rn = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Rn.apply(null, arguments);
}
function fs(e, t) {
  if (e == null) return {};
  var r, n, i = BV(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function BV(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var zV = (e) => {
  var {
    fill: t
  } = e;
  if (!t || t === "none")
    return null;
  var {
    fillOpacity: r,
    x: n,
    y: i,
    width: a,
    height: o,
    ry: s
  } = e;
  return /* @__PURE__ */ g.createElement("rect", {
    x: n,
    y: i,
    ry: s,
    width: a,
    height: o,
    stroke: "none",
    fill: t,
    fillOpacity: r,
    className: "recharts-cartesian-grid-bg"
  });
};
function kw(e) {
  var {
    option: t,
    lineItemProps: r
  } = e, n;
  if (/* @__PURE__ */ g.isValidElement(t))
    n = /* @__PURE__ */ g.cloneElement(t, r);
  else if (typeof t == "function")
    n = t(r);
  else {
    var i, {
      x1: a,
      y1: o,
      x2: s,
      y2: l,
      key: u
    } = r, c = fs(r, DV), d = (i = jt(c)) !== null && i !== void 0 ? i : {}, {
      offset: f
    } = d, h = fs(d, IV);
    n = /* @__PURE__ */ g.createElement("line", Rn({}, h, {
      x1: a,
      y1: o,
      x2: s,
      y2: l,
      fill: "none",
      key: u
    }));
  }
  return n;
}
function FV(e) {
  var {
    x: t,
    width: r,
    horizontal: n = !0,
    horizontalPoints: i
  } = e;
  if (!n || !i || !i.length)
    return null;
  var {
    xAxisId: a,
    yAxisId: o
  } = e, s = fs(e, MV), l = i.map((u, c) => {
    var d = gt(gt({}, s), {}, {
      x1: t,
      y1: u,
      x2: t + r,
      y2: u,
      key: "line-".concat(c),
      index: c
    });
    return /* @__PURE__ */ g.createElement(kw, {
      key: "line-".concat(c),
      option: n,
      lineItemProps: d
    });
  });
  return /* @__PURE__ */ g.createElement("g", {
    className: "recharts-cartesian-grid-horizontal"
  }, l);
}
function WV(e) {
  var {
    y: t,
    height: r,
    vertical: n = !0,
    verticalPoints: i
  } = e;
  if (!n || !i || !i.length)
    return null;
  var {
    xAxisId: a,
    yAxisId: o
  } = e, s = fs(e, NV), l = i.map((u, c) => {
    var d = gt(gt({}, s), {}, {
      x1: u,
      y1: t,
      x2: u,
      y2: t + r,
      key: "line-".concat(c),
      index: c
    });
    return /* @__PURE__ */ g.createElement(kw, {
      option: n,
      lineItemProps: d,
      key: "line-".concat(c)
    });
  });
  return /* @__PURE__ */ g.createElement("g", {
    className: "recharts-cartesian-grid-vertical"
  }, l);
}
function KV(e) {
  var {
    horizontalFill: t,
    fillOpacity: r,
    x: n,
    y: i,
    width: a,
    height: o,
    horizontalPoints: s,
    horizontal: l = !0
  } = e;
  if (!l || !t || !t.length || s == null)
    return null;
  var u = s.map((d) => Math.round(d + i - i)).sort((d, f) => d - f);
  i !== u[0] && u.unshift(0);
  var c = u.map((d, f) => {
    var h = u[f + 1], p = h == null, v = p ? i + o - d : h - d;
    if (v <= 0)
      return null;
    var m = f % t.length;
    return /* @__PURE__ */ g.createElement("rect", {
      key: "react-".concat(f),
      y: d,
      x: n,
      height: v,
      width: a,
      stroke: "none",
      fill: t[m],
      fillOpacity: r,
      className: "recharts-cartesian-grid-bg"
    });
  });
  return /* @__PURE__ */ g.createElement("g", {
    className: "recharts-cartesian-gridstripes-horizontal"
  }, c);
}
function VV(e) {
  var {
    vertical: t = !0,
    verticalFill: r,
    fillOpacity: n,
    x: i,
    y: a,
    width: o,
    height: s,
    verticalPoints: l
  } = e;
  if (!t || !r || !r.length)
    return null;
  var u = l.map((d) => Math.round(d + i - i)).sort((d, f) => d - f);
  i !== u[0] && u.unshift(0);
  var c = u.map((d, f) => {
    var h = u[f + 1], p = h == null, v = p ? i + o - d : h - d;
    if (v <= 0)
      return null;
    var m = f % r.length;
    return /* @__PURE__ */ g.createElement("rect", {
      key: "react-".concat(f),
      x: d,
      y: a,
      width: v,
      height: s,
      stroke: "none",
      fill: r[m],
      fillOpacity: n,
      className: "recharts-cartesian-grid-bg"
    });
  });
  return /* @__PURE__ */ g.createElement("g", {
    className: "recharts-cartesian-gridstripes-vertical"
  }, c);
}
var GV = (e, t) => {
  var {
    xAxis: r,
    width: n,
    height: i,
    offset: a
  } = e;
  return c_(Ef(gt(gt(gt({}, Wr), r), {}, {
    ticks: d_(r),
    viewBox: {
      x: 0,
      y: 0,
      width: n,
      height: i
    }
  })), a.left, a.left + a.width, t);
}, HV = (e, t) => {
  var {
    yAxis: r,
    width: n,
    height: i,
    offset: a
  } = e;
  return c_(Ef(gt(gt(gt({}, Wr), r), {}, {
    ticks: d_(r),
    viewBox: {
      x: 0,
      y: 0,
      width: n,
      height: i
    }
  })), a.top, a.top + a.height, t);
}, YV = {
  horizontal: !0,
  vertical: !0,
  // The ordinates of horizontal grid lines
  horizontalPoints: [],
  // The abscissas of vertical grid lines
  verticalPoints: [],
  stroke: "#ccc",
  fill: "none",
  // The fill of colors of grid lines
  verticalFill: [],
  horizontalFill: [],
  xAxisId: 0,
  yAxisId: 0,
  syncWithTicks: !1,
  zIndex: Qe.grid
};
function bl(e) {
  var t = Qc(), r = Jc(), n = x_(), i = gt(gt({}, Ye(e, YV)), {}, {
    x: F(e.x) ? e.x : n.left,
    y: F(e.y) ? e.y : n.top,
    width: F(e.width) ? e.width : n.width,
    height: F(e.height) ? e.height : n.height
  }), {
    xAxisId: a,
    yAxisId: o,
    x: s,
    y: l,
    width: u,
    height: c,
    syncWithTicks: d,
    horizontalValues: f,
    verticalValues: h
  } = i, p = ft(), v = H((k) => km(k, "xAxis", a, p)), m = H((k) => km(k, "yAxis", o, p));
  if (!Sr(u) || !Sr(c) || !F(s) || !F(l))
    return null;
  var y = i.verticalCoordinatesGenerator || GV, _ = i.horizontalCoordinatesGenerator || HV, {
    horizontalPoints: O,
    verticalPoints: b
  } = i;
  if ((!O || !O.length) && typeof _ == "function") {
    var x = f && f.length, w = _({
      yAxis: m ? gt(gt({}, m), {}, {
        ticks: x ? f : m.ticks
      }) : void 0,
      width: t ?? u,
      height: r ?? c,
      offset: n
    }, x ? !0 : d);
    Lo(Array.isArray(w), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(typeof w, "]")), Array.isArray(w) && (O = w);
  }
  if ((!b || !b.length) && typeof y == "function") {
    var E = h && h.length, S = y({
      xAxis: v ? gt(gt({}, v), {}, {
        ticks: E ? h : v.ticks
      }) : void 0,
      width: t ?? u,
      height: r ?? c,
      offset: n
    }, E ? !0 : d);
    Lo(Array.isArray(S), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(typeof S, "]")), Array.isArray(S) && (b = S);
  }
  return /* @__PURE__ */ g.createElement(Tt, {
    zIndex: i.zIndex
  }, /* @__PURE__ */ g.createElement("g", {
    className: "recharts-cartesian-grid"
  }, /* @__PURE__ */ g.createElement(zV, {
    fill: i.fill,
    fillOpacity: i.fillOpacity,
    x: i.x,
    y: i.y,
    width: i.width,
    height: i.height,
    ry: i.ry
  }), /* @__PURE__ */ g.createElement(KV, Rn({}, i, {
    horizontalPoints: O
  })), /* @__PURE__ */ g.createElement(VV, Rn({}, i, {
    verticalPoints: b
  })), /* @__PURE__ */ g.createElement(FV, Rn({}, i, {
    offset: n,
    horizontalPoints: O,
    xAxis: v,
    yAxis: m
  })), /* @__PURE__ */ g.createElement(WV, Rn({}, i, {
    offset: n,
    verticalPoints: b,
    xAxis: v,
    yAxis: m
  }))));
}
bl.displayName = "CartesianGrid";
var UV = {}, Tw = Nt({
  name: "errorBars",
  initialState: UV,
  reducers: {
    addErrorBar: (e, t) => {
      var {
        itemId: r,
        errorBar: n
      } = t.payload;
      e[r] || (e[r] = []), e[r].push(n);
    },
    replaceErrorBar: (e, t) => {
      var {
        itemId: r,
        prev: n,
        next: i
      } = t.payload;
      e[r] && (e[r] = e[r].map((a) => a.dataKey === n.dataKey && a.direction === n.direction ? i : a));
    },
    removeErrorBar: (e, t) => {
      var {
        itemId: r,
        errorBar: n
      } = t.payload;
      e[r] && (e[r] = e[r].filter((i) => i.dataKey !== n.dataKey || i.direction !== n.direction));
    }
  }
}), {
  addErrorBar: M5,
  replaceErrorBar: N5,
  removeErrorBar: $5
} = Tw.actions, qV = Tw.reducer, XV = ["children"];
function ZV(e, t) {
  if (e == null) return {};
  var r, n, i = QV(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function QV(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var JV = {
  data: [],
  xAxisId: "xAxis-0",
  yAxisId: "yAxis-0",
  dataPointFormatter: () => ({
    x: 0,
    y: 0,
    value: 0
  }),
  errorBarOffset: 0
}, e4 = /* @__PURE__ */ Ne(JV);
function Cw(e) {
  var {
    children: t
  } = e, r = ZV(e, XV);
  return /* @__PURE__ */ g.createElement(e4.Provider, {
    value: r
  }, t);
}
function wl(e, t) {
  var r, n, i = H((u) => en(u, e)), a = H((u) => tn(u, t)), o = (r = i == null ? void 0 : i.allowDataOverflow) !== null && r !== void 0 ? r : lt.allowDataOverflow, s = (n = a == null ? void 0 : a.allowDataOverflow) !== null && n !== void 0 ? n : ut.allowDataOverflow, l = o || s;
  return {
    needClip: l,
    needClipX: o,
    needClipY: s
  };
}
function Sf(e) {
  var {
    xAxisId: t,
    yAxisId: r,
    clipPathId: n
  } = e, i = _l(), {
    needClipX: a,
    needClipY: o,
    needClip: s
  } = wl(t, r);
  if (!s || !i)
    return null;
  var {
    x: l,
    y: u,
    width: c,
    height: d
  } = i;
  return /* @__PURE__ */ g.createElement("clipPath", {
    id: "clipPath-".concat(n)
  }, /* @__PURE__ */ g.createElement("rect", {
    x: a ? l : l - c / 2,
    y: o ? u : u - d / 2,
    width: a ? c : c * 2,
    height: o ? d : d * 2
  }));
}
var Dw = (e, t, r, n) => Tr(e, "xAxis", t, n), Iw = (e, t, r, n) => kr(e, "xAxis", t, n), Mw = (e, t, r, n) => Tr(e, "yAxis", r, n), Nw = (e, t, r, n) => kr(e, "yAxis", r, n), t4 = T([ue, Dw, Mw, Iw, Nw], (e, t, r, n, i) => dr(e, "xAxis") ? vn(t, n, !1) : vn(r, i, !1)), r4 = (e, t, r, n, i) => i;
function n4(e) {
  return e.type === "line";
}
var i4 = T([Na, r4], (e, t) => e.filter(n4).find((r) => r.id === t)), a4 = T([ue, Dw, Mw, Iw, Nw, i4, t4, Ad], (e, t, r, n, i, a, o, s) => {
  var {
    chartData: l,
    dataStartIndex: u,
    dataEndIndex: c
  } = s;
  if (!(a == null || t == null || r == null || n == null || i == null || n.length === 0 || i.length === 0 || o == null || e !== "horizontal" && e !== "vertical")) {
    var {
      dataKey: d,
      data: f
    } = a, h;
    if (f != null && f.length > 0 ? h = f : h = l == null ? void 0 : l.slice(u, c + 1), h != null)
      return K4({
        layout: e,
        xAxis: t,
        yAxis: r,
        xAxisTicks: n,
        yAxisTicks: i,
        dataKey: d,
        bandSize: o,
        displayedData: h
      });
  }
});
function $w(e) {
  var t = Vn(e), r = 3, n = 2;
  if (t != null) {
    var {
      r: i,
      strokeWidth: a
    } = t, o = Number(i), s = Number(a);
    return (Number.isNaN(o) || o < 0) && (o = r), (Number.isNaN(s) || s < 0) && (s = n), {
      r: o,
      strokeWidth: s
    };
  }
  return {
    r,
    strokeWidth: n
  };
}
var iu = {};
/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Iv;
function o4() {
  if (Iv) return iu;
  Iv = 1;
  var e = Oe;
  function t(l, u) {
    return l === u && (l !== 0 || 1 / l === 1 / u) || l !== l && u !== u;
  }
  var r = typeof Object.is == "function" ? Object.is : t, n = e.useSyncExternalStore, i = e.useRef, a = e.useEffect, o = e.useMemo, s = e.useDebugValue;
  return iu.useSyncExternalStoreWithSelector = function(l, u, c, d, f) {
    var h = i(null);
    if (h.current === null) {
      var p = { hasValue: !1, value: null };
      h.current = p;
    } else p = h.current;
    h = o(
      function() {
        function m(x) {
          if (!y) {
            if (y = !0, _ = x, x = d(x), f !== void 0 && p.hasValue) {
              var w = p.value;
              if (f(w, x))
                return O = w;
            }
            return O = x;
          }
          if (w = O, r(_, x)) return w;
          var E = d(x);
          return f !== void 0 && f(w, E) ? (_ = x, w) : (_ = x, O = E);
        }
        var y = !1, _, O, b = c === void 0 ? null : c;
        return [
          function() {
            return m(u());
          },
          b === null ? void 0 : function() {
            return m(b());
          }
        ];
      },
      [u, c, d, f]
    );
    var v = n(l, h[0], h[1]);
    return a(
      function() {
        p.hasValue = !0, p.value = v;
      },
      [v]
    ), s(v), v;
  }, iu;
}
var au = {};
/**
 * @license React
 * use-sync-external-store-with-selector.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Mv;
function s4() {
  return Mv || (Mv = 1, process.env.NODE_ENV !== "production" && function() {
    function e(l, u) {
      return l === u && (l !== 0 || 1 / l === 1 / u) || l !== l && u !== u;
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var t = Oe, r = typeof Object.is == "function" ? Object.is : e, n = t.useSyncExternalStore, i = t.useRef, a = t.useEffect, o = t.useMemo, s = t.useDebugValue;
    au.useSyncExternalStoreWithSelector = function(l, u, c, d, f) {
      var h = i(null);
      if (h.current === null) {
        var p = { hasValue: !1, value: null };
        h.current = p;
      } else p = h.current;
      h = o(
        function() {
          function m(x) {
            if (!y) {
              if (y = !0, _ = x, x = d(x), f !== void 0 && p.hasValue) {
                var w = p.value;
                if (f(w, x))
                  return O = w;
              }
              return O = x;
            }
            if (w = O, r(_, x))
              return w;
            var E = d(x);
            return f !== void 0 && f(w, E) ? (_ = x, w) : (_ = x, O = E);
          }
          var y = !1, _, O, b = c === void 0 ? null : c;
          return [
            function() {
              return m(u());
            },
            b === null ? void 0 : function() {
              return m(b());
            }
          ];
        },
        [u, c, d, f]
      );
      var v = n(l, h[0], h[1]);
      return a(
        function() {
          p.hasValue = !0, p.value = v;
        },
        [v]
      ), s(v), v;
    }, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  }()), au;
}
process.env.NODE_ENV === "production" ? o4() : s4();
function l4(e) {
  e();
}
function u4() {
  let e = null, t = null;
  return {
    clear() {
      e = null, t = null;
    },
    notify() {
      l4(() => {
        let r = e;
        for (; r; )
          r.callback(), r = r.next;
      });
    },
    get() {
      const r = [];
      let n = e;
      for (; n; )
        r.push(n), n = n.next;
      return r;
    },
    subscribe(r) {
      let n = !0;
      const i = t = {
        callback: r,
        next: null,
        prev: t
      };
      return i.prev ? i.prev.next = i : e = i, function() {
        !n || e === null || (n = !1, i.next ? i.next.prev = i.prev : t = i.prev, i.prev ? i.prev.next = i.next : e = i.next);
      };
    }
  };
}
var Nv = {
  notify() {
  },
  get: () => []
};
function c4(e, t) {
  let r, n = Nv, i = 0, a = !1;
  function o(v) {
    c();
    const m = n.subscribe(v);
    let y = !1;
    return () => {
      y || (y = !0, m(), d());
    };
  }
  function s() {
    n.notify();
  }
  function l() {
    p.onStateChange && p.onStateChange();
  }
  function u() {
    return a;
  }
  function c() {
    i++, r || (r = e.subscribe(l), n = u4());
  }
  function d() {
    i--, r && i === 0 && (r(), r = void 0, n.clear(), n = Nv);
  }
  function f() {
    a || (a = !0, c());
  }
  function h() {
    a && (a = !1, d());
  }
  const p = {
    addNestedSub: o,
    notifyNestedSubs: s,
    handleChangeWrapper: l,
    isSubscribed: u,
    trySubscribe: f,
    tryUnsubscribe: h,
    getListeners: () => n
  };
  return p;
}
var d4 = () => typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u", f4 = /* @__PURE__ */ d4(), h4 = () => typeof navigator < "u" && navigator.product === "ReactNative", p4 = /* @__PURE__ */ h4(), m4 = () => f4 || p4 ? g.useLayoutEffect : g.useEffect, v4 = /* @__PURE__ */ m4();
function $v(e, t) {
  return e === t ? e !== 0 || t !== 0 || 1 / e === 1 / t : e !== e && t !== t;
}
function y4(e, t) {
  if ($v(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  const r = Object.keys(e), n = Object.keys(t);
  if (r.length !== n.length) return !1;
  for (let i = 0; i < r.length; i++)
    if (!Object.prototype.hasOwnProperty.call(t, r[i]) || !$v(e[r[i]], t[r[i]]))
      return !1;
  return !0;
}
var ou = /* @__PURE__ */ Symbol.for("react-redux-context"), su = typeof globalThis < "u" ? globalThis : (
  /* fall back to a per-module scope (pre-8.1 behaviour) if `globalThis` is not available */
  {}
);
function g4() {
  if (!g.createContext) return {};
  const e = su[ou] ?? (su[ou] = /* @__PURE__ */ new Map());
  let t = e.get(g.createContext);
  return t || (t = g.createContext(
    null
  ), process.env.NODE_ENV !== "production" && (t.displayName = "ReactRedux"), e.set(g.createContext, t)), t;
}
var _4 = /* @__PURE__ */ g4();
function b4(e) {
  const { children: t, context: r, serverState: n, store: i } = e, a = g.useMemo(() => {
    const l = c4(i), u = {
      store: i,
      subscription: l,
      getServerState: n ? () => n : void 0
    };
    if (process.env.NODE_ENV === "production")
      return u;
    {
      const { identityFunctionCheck: c = "once", stabilityCheck: d = "once" } = e;
      return /* @__PURE__ */ Object.assign(u, {
        stabilityCheck: d,
        identityFunctionCheck: c
      });
    }
  }, [i, n]), o = g.useMemo(() => i.getState(), [i]);
  v4(() => {
    const { subscription: l } = a;
    return l.onStateChange = l.notifyNestedSubs, l.trySubscribe(), o !== i.getState() && l.notifyNestedSubs(), () => {
      l.tryUnsubscribe(), l.onStateChange = void 0;
    };
  }, [a, o]);
  const s = r || _4;
  return /* @__PURE__ */ g.createElement(s.Provider, { value: a }, t);
}
var w4 = b4, x4 = /* @__PURE__ */ new Set([
  "axisLine",
  "tickLine",
  "activeBar",
  "activeDot",
  "activeLabel",
  "activeShape",
  "allowEscapeViewBox",
  "background",
  "cursor",
  "dot",
  "label",
  "line",
  "margin",
  "padding",
  "position",
  "shape",
  "style",
  "tick",
  "wrapperStyle",
  // radius can be an array of 4 numbers, easy to compare shallowly
  "radius"
]);
function O4(e, t) {
  return e == null && t == null ? !0 : typeof e == "number" && typeof t == "number" ? e === t || e !== e && t !== t : e === t;
}
function Wa(e, t) {
  var r = /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)]);
  for (var n of r)
    if (x4.has(n)) {
      if (e[n] == null && t[n] == null)
        continue;
      if (!y4(e[n], t[n]))
        return !1;
    } else if (!O4(e[n], t[n]))
      return !1;
  return !0;
}
var P4 = ["id"], E4 = ["type", "layout", "connectNulls", "needClip", "shape"], A4 = ["activeDot", "animateNewValues", "animationBegin", "animationDuration", "animationEasing", "connectNulls", "dot", "hide", "isAnimationActive", "label", "legendType", "xAxisId", "yAxisId", "id"];
function va() {
  return va = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, va.apply(null, arguments);
}
function Lv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function _r(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Lv(Object(r), !0).forEach(function(n) {
      S4(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Lv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function S4(e, t, r) {
  return (t = j4(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function j4(e) {
  var t = k4(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function k4(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function jf(e, t) {
  if (e == null) return {};
  var r, n, i = T4(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function T4(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var C4 = (e) => {
  var {
    dataKey: t,
    name: r,
    stroke: n,
    legendType: i,
    hide: a
  } = e;
  return [{
    inactive: a,
    dataKey: t,
    type: i,
    color: n,
    value: xn(r, t),
    payload: e
  }];
}, D4 = /* @__PURE__ */ g.memo((e) => {
  var {
    dataKey: t,
    data: r,
    stroke: n,
    strokeWidth: i,
    fill: a,
    name: o,
    hide: s,
    unit: l,
    tooltipType: u,
    id: c
  } = e, d = {
    dataDefinedOnItem: r,
    getPosition: wn,
    settings: {
      stroke: n,
      strokeWidth: i,
      fill: a,
      dataKey: t,
      nameKey: void 0,
      name: xn(o, t),
      hide: s,
      type: u,
      color: n,
      unit: l,
      graphicalItemId: c
    }
  };
  return /* @__PURE__ */ g.createElement(vl, {
    tooltipEntrySettings: d
  });
}), Lw = (e, t) => "".concat(t, "px ").concat(e - t, "px");
function I4(e, t) {
  for (var r = e.length % 2 !== 0 ? [...e, 0] : e, n = [], i = 0; i < t; ++i)
    n = [...n, ...r];
  return n;
}
var M4 = (e, t, r) => {
  var n = r.reduce((h, p) => h + p);
  if (!n)
    return Lw(t, e);
  for (var i = Math.floor(e / n), a = e % n, o = t - e, s = [], l = 0, u = 0; l < r.length; u += (c = r[l]) !== null && c !== void 0 ? c : 0, ++l) {
    var c, d = r[l];
    if (d != null && u + d > a) {
      s = [...r.slice(0, l), a - u];
      break;
    }
  }
  var f = s.length % 2 === 0 ? [0, o] : [o];
  return [...I4(r, i), ...s, ...f].map((h) => "".concat(h, "px")).join(", ");
};
function N4(e) {
  var {
    clipPathId: t,
    points: r,
    props: n
  } = e, {
    dot: i,
    dataKey: a,
    needClip: o
  } = n, {
    id: s
  } = n, l = jf(n, P4), u = jt(l);
  return /* @__PURE__ */ g.createElement(xw, {
    points: r,
    dot: i,
    className: "recharts-line-dots",
    dotClassName: "recharts-line-dot",
    dataKey: a,
    baseProps: u,
    needClip: o,
    clipPathId: t
  });
}
function $4(e) {
  var {
    showLabels: t,
    children: r,
    points: n
  } = e, i = bt(() => n == null ? void 0 : n.map((a) => {
    var o, s, l = {
      x: (o = a.x) !== null && o !== void 0 ? o : 0,
      y: (s = a.y) !== null && s !== void 0 ? s : 0,
      width: 0,
      lowerWidth: 0,
      upperWidth: 0,
      height: 0
    };
    return _r(_r({}, l), {}, {
      value: a.value,
      payload: a.payload,
      viewBox: l,
      /*
       * Line is not passing parentViewBox to the LabelList so the labels can escape - looks like a bug, should we pass parentViewBox?
       * Or should this just be the root chart viewBox?
       */
      parentViewBox: void 0,
      fill: void 0
    });
  }), [n]);
  return /* @__PURE__ */ g.createElement(pf, {
    value: t ? i : void 0
  }, r);
}
function Rv(e) {
  var {
    clipPathId: t,
    pathRef: r,
    points: n,
    strokeDasharray: i,
    props: a
  } = e, {
    type: o,
    layout: s,
    connectNulls: l,
    needClip: u,
    shape: c
  } = a, d = jf(a, E4), f = _r(_r({}, xt(d)), {}, {
    fill: "none",
    className: "recharts-line-curve",
    clipPath: u ? "url(#clipPath-".concat(t, ")") : void 0,
    points: n,
    type: o,
    layout: s,
    connectNulls: l,
    strokeDasharray: i ?? a.strokeDasharray
  });
  return /* @__PURE__ */ g.createElement(g.Fragment, null, (n == null ? void 0 : n.length) > 1 && /* @__PURE__ */ g.createElement(_f, va({
    shapeType: "curve",
    option: c
  }, f, {
    pathRef: r
  })), /* @__PURE__ */ g.createElement(N4, {
    points: n,
    clipPathId: t,
    props: a
  }));
}
function L4(e) {
  try {
    return e && e.getTotalLength && e.getTotalLength() || 0;
  } catch {
    return 0;
  }
}
function R4(e) {
  var {
    clipPathId: t,
    props: r,
    pathRef: n,
    previousPointsRef: i,
    longestAnimatedLengthRef: a
  } = e, {
    points: o,
    strokeDasharray: s,
    isAnimationActive: l,
    animationBegin: u,
    animationDuration: c,
    animationEasing: d,
    animateNewValues: f,
    width: h,
    height: p,
    onAnimationEnd: v,
    onAnimationStart: m
  } = r, y = i.current, _ = Ai(o, "recharts-line-"), O = Z(_), [b, x] = ee(!1), w = !b, E = Q(() => {
    typeof v == "function" && v(), x(!1);
  }, [v]), S = Q(() => {
    typeof m == "function" && m(), x(!0);
  }, [m]), k = L4(n.current), C = Z(0);
  O.current !== _ && (C.current = a.current, O.current = _);
  var I = C.current;
  return /* @__PURE__ */ g.createElement($4, {
    points: o,
    showLabels: w
  }, r.children, /* @__PURE__ */ g.createElement(Ei, {
    animationId: _,
    begin: u,
    duration: c,
    isActive: l,
    easing: d,
    onAnimationEnd: E,
    onAnimationStart: S,
    key: _
  }, (j) => {
    var M = ge(I, k + I, j), $ = Math.min(M, k), z;
    if (l)
      if (s) {
        var Y = "".concat(s).split(/[,\s]+/gim).map((q) => parseFloat(q));
        z = M4($, k, Y);
      } else
        z = Lw(k, $);
    else
      z = s == null ? void 0 : String(s);
    if (j > 0 && k > 0 && (i.current = o, a.current = Math.max(a.current, $)), y) {
      var U = y.length / o.length, ie = j === 1 ? o : o.map((q, R) => {
        var J = Math.floor(R * U);
        if (y[J]) {
          var ae = y[J];
          return _r(_r({}, q), {}, {
            x: ge(ae.x, q.x, j),
            y: ge(ae.y, q.y, j)
          });
        }
        return f ? _r(_r({}, q), {}, {
          x: ge(h * 2, q.x, j),
          y: ge(p / 2, q.y, j)
        }) : _r(_r({}, q), {}, {
          x: q.x,
          y: q.y
        });
      });
      return i.current = ie, /* @__PURE__ */ g.createElement(Rv, {
        props: r,
        points: ie,
        clipPathId: t,
        pathRef: n,
        strokeDasharray: z
      });
    }
    return /* @__PURE__ */ g.createElement(Rv, {
      props: r,
      points: o,
      clipPathId: t,
      pathRef: n,
      strokeDasharray: z
    });
  }), /* @__PURE__ */ g.createElement(hl, {
    label: r.label
  }));
}
function B4(e) {
  var {
    clipPathId: t,
    props: r
  } = e, n = Z(null), i = Z(0), a = Z(null);
  return /* @__PURE__ */ g.createElement(R4, {
    props: r,
    clipPathId: t,
    previousPointsRef: n,
    longestAnimatedLengthRef: i,
    pathRef: a
  });
}
var z4 = (e, t) => {
  var r, n;
  return {
    x: (r = e.x) !== null && r !== void 0 ? r : void 0,
    y: (n = e.y) !== null && n !== void 0 ? n : void 0,
    value: e.value,
    // @ts-expect-error getValueByDataKey does not validate the output type
    errorVal: _e(e.payload, t)
  };
};
class F4 extends Fx {
  render() {
    var {
      hide: t,
      dot: r,
      points: n,
      className: i,
      xAxisId: a,
      yAxisId: o,
      top: s,
      left: l,
      width: u,
      height: c,
      id: d,
      needClip: f,
      zIndex: h
    } = this.props;
    if (t)
      return null;
    var p = de("recharts-line", i), v = d, {
      r: m,
      strokeWidth: y
    } = $w(r), _ = gf(r), O = m * 2 + y, b = f ? "url(#clipPath-".concat(_ ? "" : "dots-").concat(v, ")") : void 0;
    return /* @__PURE__ */ g.createElement(Tt, {
      zIndex: h
    }, /* @__PURE__ */ g.createElement(Ge, {
      className: p
    }, f && /* @__PURE__ */ g.createElement("defs", null, /* @__PURE__ */ g.createElement(Sf, {
      clipPathId: v,
      xAxisId: a,
      yAxisId: o
    }), !_ && /* @__PURE__ */ g.createElement("clipPath", {
      id: "clipPath-dots-".concat(v)
    }, /* @__PURE__ */ g.createElement("rect", {
      x: l - O / 2,
      y: s - O / 2,
      width: u + O,
      height: c + O
    }))), /* @__PURE__ */ g.createElement(Cw, {
      xAxisId: a,
      yAxisId: o,
      data: n,
      dataPointFormatter: z4,
      errorBarOffset: 0
    }, /* @__PURE__ */ g.createElement(B4, {
      props: this.props,
      clipPathId: v
    }))), /* @__PURE__ */ g.createElement(lc, {
      activeDot: this.props.activeDot,
      points: n,
      mainColor: this.props.stroke,
      itemDataKey: this.props.dataKey,
      clipPath: b
    }));
  }
}
var Rw = {
  activeDot: !0,
  animateNewValues: !0,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease",
  connectNulls: !1,
  dot: !0,
  fill: "#fff",
  hide: !1,
  isAnimationActive: "auto",
  label: !1,
  legendType: "line",
  stroke: "#3182bd",
  strokeWidth: 1,
  xAxisId: 0,
  yAxisId: 0,
  zIndex: Qe.line,
  type: "linear"
};
function W4(e) {
  var t = Ye(e, Rw), {
    activeDot: r,
    animateNewValues: n,
    animationBegin: i,
    animationDuration: a,
    animationEasing: o,
    connectNulls: s,
    dot: l,
    hide: u,
    isAnimationActive: c,
    label: d,
    legendType: f,
    xAxisId: h,
    yAxisId: p,
    id: v
  } = t, m = jf(t, A4), {
    needClip: y
  } = wl(h, p), _ = _l(), O = On(), b = ft(), x = H((C) => a4(C, h, p, b, v));
  if (O !== "horizontal" && O !== "vertical" || x == null || _ == null)
    return null;
  var {
    height: w,
    width: E,
    x: S,
    y: k
  } = _;
  return /* @__PURE__ */ g.createElement(F4, va({}, m, {
    id: v,
    connectNulls: s,
    dot: l,
    activeDot: r,
    animateNewValues: n,
    animationBegin: i,
    animationDuration: a,
    animationEasing: o,
    isAnimationActive: c,
    hide: u,
    label: d,
    legendType: f,
    xAxisId: h,
    yAxisId: p,
    points: x,
    layout: O,
    height: w,
    width: E,
    left: S,
    top: k,
    needClip: y
  }));
}
function K4(e) {
  var {
    layout: t,
    xAxis: r,
    yAxis: n,
    xAxisTicks: i,
    yAxisTicks: a,
    dataKey: o,
    bandSize: s,
    displayedData: l
  } = e;
  return l.map((u, c) => {
    var d = _e(u, o);
    if (t === "horizontal") {
      var f = $o({
        axis: r,
        ticks: i,
        bandSize: s,
        entry: u,
        index: c
      }), h = Me(d) ? null : n.scale.map(d);
      return {
        x: f,
        y: h ?? null,
        value: d,
        payload: u
      };
    }
    var p = Me(d) ? null : r.scale.map(d), v = $o({
      axis: n,
      ticks: a,
      bandSize: s,
      entry: u,
      index: c
    });
    return p == null || v == null ? null : {
      x: p,
      y: v,
      value: d,
      payload: u
    };
  }).filter(Boolean);
}
function V4(e) {
  var t = Ye(e, Rw), r = ft();
  return /* @__PURE__ */ g.createElement(yl, {
    id: t.id,
    type: "line"
  }, (n) => /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(Of, {
    legendPayload: C4(t)
  }), /* @__PURE__ */ g.createElement(D4, {
    dataKey: t.dataKey,
    data: t.data,
    stroke: t.stroke,
    strokeWidth: t.strokeWidth,
    fill: t.fill,
    name: t.name,
    hide: t.hide,
    unit: t.unit,
    tooltipType: t.tooltipType,
    id: n
  }), /* @__PURE__ */ g.createElement(Pf, {
    type: "line",
    id: n,
    data: t.data,
    xAxisId: t.xAxisId,
    yAxisId: t.yAxisId,
    zAxisId: 0,
    dataKey: t.dataKey,
    hide: t.hide,
    isPanorama: r
  }), /* @__PURE__ */ g.createElement(W4, va({}, t, {
    id: n
  }))));
}
var Bw = /* @__PURE__ */ g.memo(V4, Wa);
Bw.displayName = "Line";
function Cr(e, t) {
  var r, n;
  return (r = (n = e.graphicalItems.cartesianItems.find((i) => i.id === t)) === null || n === void 0 ? void 0 : n.xAxisId) !== null && r !== void 0 ? r : Ow;
}
function Dr(e, t) {
  var r, n;
  return (r = (n = e.graphicalItems.cartesianItems.find((i) => i.id === t)) === null || n === void 0 ? void 0 : n.yAxisId) !== null && r !== void 0 ? r : Ow;
}
var zw = (e, t, r) => Tr(e, "xAxis", Cr(e, t), r), Fw = (e, t, r) => kr(e, "xAxis", Cr(e, t), r), Ww = (e, t, r) => Tr(e, "yAxis", Dr(e, t), r), Kw = (e, t, r) => kr(e, "yAxis", Dr(e, t), r), G4 = T([ue, zw, Ww, Fw, Kw], (e, t, r, n, i) => dr(e, "xAxis") ? vn(t, n, !1) : vn(r, i, !1)), H4 = (e, t) => t, Vw = T([Na, H4], (e, t) => e.filter((r) => r.type === "area").find((r) => r.id === t)), Gw = (e) => {
  var t = ue(e), r = dr(t, "xAxis");
  return r ? "yAxis" : "xAxis";
}, Y4 = (e, t) => {
  var r = Gw(e);
  return r === "yAxis" ? Dr(e, t) : Cr(e, t);
}, U4 = (e, t, r) => as(e, Gw(e), Y4(e, t), r), q4 = T([Vw, U4], (e, t) => {
  var r;
  if (!(e == null || t == null)) {
    var {
      stackId: n
    } = e, i = tl(e);
    if (!(n == null || i == null)) {
      var a = (r = t[n]) === null || r === void 0 ? void 0 : r.stackedData, o = a == null ? void 0 : a.find((s) => s.key === i);
      if (o != null)
        return o.map((s) => [s[0], s[1]]);
    }
  }
}), X4 = T([ue, zw, Ww, Fw, Kw, q4, Sb, G4, Vw, TR], (e, t, r, n, i, a, o, s, l, u) => {
  var {
    chartData: c,
    dataStartIndex: d,
    dataEndIndex: f
  } = o;
  if (!(l == null || e !== "horizontal" && e !== "vertical" || t == null || r == null || n == null || i == null || n.length === 0 || i.length === 0 || s == null)) {
    var {
      data: h
    } = l, p;
    if (h && h.length > 0 ? p = h : p = c == null ? void 0 : c.slice(d, f + 1), p != null)
      return mG({
        layout: e,
        xAxis: t,
        yAxis: r,
        xAxisTicks: n,
        yAxisTicks: i,
        dataStartIndex: d,
        areaSettings: l,
        stackedData: a,
        displayedData: p,
        chartBaseValue: u,
        bandSize: s
      });
  }
}), Z4 = ["id"], Q4 = ["activeDot", "animationBegin", "animationDuration", "animationEasing", "connectNulls", "dot", "fill", "fillOpacity", "hide", "isAnimationActive", "legendType", "stroke", "xAxisId", "yAxisId"];
function Kn() {
  return Kn = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Kn.apply(null, arguments);
}
function Hw(e, t) {
  if (e == null) return {};
  var r, n, i = J4(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function J4(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Bv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function di(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Bv(Object(r), !0).forEach(function(n) {
      eG(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Bv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function eG(e, t, r) {
  return (t = tG(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function tG(e) {
  var t = rG(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function rG(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function hs(e, t) {
  return e && e !== "none" ? e : t;
}
var nG = (e) => {
  var {
    dataKey: t,
    name: r,
    stroke: n,
    fill: i,
    legendType: a,
    hide: o
  } = e;
  return [{
    inactive: o,
    dataKey: t,
    type: a,
    color: hs(n, i),
    value: xn(r, t),
    payload: e
  }];
}, iG = /* @__PURE__ */ g.memo((e) => {
  var {
    dataKey: t,
    data: r,
    stroke: n,
    strokeWidth: i,
    fill: a,
    name: o,
    hide: s,
    unit: l,
    tooltipType: u,
    id: c
  } = e, d = {
    dataDefinedOnItem: r,
    getPosition: wn,
    settings: {
      stroke: n,
      strokeWidth: i,
      fill: a,
      dataKey: t,
      nameKey: void 0,
      name: xn(o, t),
      hide: s,
      type: u,
      color: hs(n, a),
      unit: l,
      graphicalItemId: c
    }
  };
  return /* @__PURE__ */ g.createElement(vl, {
    tooltipEntrySettings: d
  });
});
function aG(e) {
  var {
    clipPathId: t,
    points: r,
    props: n
  } = e, {
    needClip: i,
    dot: a,
    dataKey: o
  } = n, s = jt(n);
  return /* @__PURE__ */ g.createElement(xw, {
    points: r,
    dot: a,
    className: "recharts-area-dots",
    dotClassName: "recharts-area-dot",
    dataKey: o,
    baseProps: s,
    needClip: i,
    clipPathId: t
  });
}
function oG(e) {
  var {
    showLabels: t,
    children: r,
    points: n
  } = e, i = n.map((a) => {
    var o, s, l = {
      x: (o = a.x) !== null && o !== void 0 ? o : 0,
      y: (s = a.y) !== null && s !== void 0 ? s : 0,
      width: 0,
      lowerWidth: 0,
      upperWidth: 0,
      height: 0
    };
    return di(di({}, l), {}, {
      value: a.value,
      payload: a.payload,
      parentViewBox: void 0,
      viewBox: l,
      fill: void 0
    });
  });
  return /* @__PURE__ */ g.createElement(pf, {
    value: t ? i : void 0
  }, r);
}
function zv(e) {
  var {
    points: t,
    baseLine: r,
    needClip: n,
    clipPathId: i,
    props: a
  } = e, {
    layout: o,
    type: s,
    stroke: l,
    connectNulls: u,
    isRange: c
  } = a, {
    id: d
  } = a, f = Hw(a, Z4), h = jt(f), p = xt(f);
  return /* @__PURE__ */ g.createElement(g.Fragment, null, (t == null ? void 0 : t.length) > 1 && /* @__PURE__ */ g.createElement(Ge, {
    clipPath: n ? "url(#clipPath-".concat(i, ")") : void 0
  }, /* @__PURE__ */ g.createElement(hi, Kn({}, p, {
    id: d,
    points: t,
    connectNulls: u,
    type: s,
    baseLine: r,
    layout: o,
    stroke: "none",
    className: "recharts-area-area"
  })), l !== "none" && /* @__PURE__ */ g.createElement(hi, Kn({}, h, {
    className: "recharts-area-curve",
    layout: o,
    type: s,
    connectNulls: u,
    fill: "none",
    points: t
  })), l !== "none" && c && /* @__PURE__ */ g.createElement(hi, Kn({}, h, {
    className: "recharts-area-curve",
    layout: o,
    type: s,
    connectNulls: u,
    fill: "none",
    points: r
  }))), /* @__PURE__ */ g.createElement(aG, {
    points: t,
    props: f,
    clipPathId: i
  }));
}
function sG(e) {
  var t, r, {
    alpha: n,
    baseLine: i,
    points: a,
    strokeWidth: o
  } = e, s = (t = a[0]) === null || t === void 0 ? void 0 : t.y, l = (r = a[a.length - 1]) === null || r === void 0 ? void 0 : r.y;
  if (!oe(s) || !oe(l))
    return null;
  var u = n * Math.abs(s - l), c = Math.max(...a.map((d) => d.x || 0));
  return F(i) ? c = Math.max(i, c) : i && Array.isArray(i) && i.length && (c = Math.max(...i.map((d) => d.x || 0), c)), F(c) ? /* @__PURE__ */ g.createElement("rect", {
    x: 0,
    y: s < l ? s : s - u,
    width: c + (o ? parseInt("".concat(o), 10) : 1),
    height: Math.floor(u)
  }) : null;
}
function lG(e) {
  var t, r, {
    alpha: n,
    baseLine: i,
    points: a,
    strokeWidth: o
  } = e, s = (t = a[0]) === null || t === void 0 ? void 0 : t.x, l = (r = a[a.length - 1]) === null || r === void 0 ? void 0 : r.x;
  if (!oe(s) || !oe(l))
    return null;
  var u = n * Math.abs(s - l), c = Math.max(...a.map((d) => d.y || 0));
  return F(i) ? c = Math.max(i, c) : i && Array.isArray(i) && i.length && (c = Math.max(...i.map((d) => d.y || 0), c)), F(c) ? /* @__PURE__ */ g.createElement("rect", {
    x: s < l ? s : s - u,
    y: 0,
    width: u,
    height: Math.floor(c + (o ? parseInt("".concat(o), 10) : 1))
  }) : null;
}
function uG(e) {
  var {
    alpha: t,
    layout: r,
    points: n,
    baseLine: i,
    strokeWidth: a
  } = e;
  return r === "vertical" ? /* @__PURE__ */ g.createElement(sG, {
    alpha: t,
    points: n,
    baseLine: i,
    strokeWidth: a
  }) : /* @__PURE__ */ g.createElement(lG, {
    alpha: t,
    points: n,
    baseLine: i,
    strokeWidth: a
  });
}
function cG(e) {
  var {
    needClip: t,
    clipPathId: r,
    props: n,
    previousPointsRef: i,
    previousBaselineRef: a
  } = e, {
    points: o,
    baseLine: s,
    isAnimationActive: l,
    animationBegin: u,
    animationDuration: c,
    animationEasing: d,
    onAnimationStart: f,
    onAnimationEnd: h
  } = n, p = bt(() => ({
    points: o,
    baseLine: s
  }), [o, s]), v = Ai(p, "recharts-area-"), m = ed(), [y, _] = ee(!1), O = !y, b = Q(() => {
    typeof h == "function" && h(), _(!1);
  }, [h]), x = Q(() => {
    typeof f == "function" && f(), _(!0);
  }, [f]);
  if (m == null)
    return null;
  var w = i.current, E = a.current;
  return /* @__PURE__ */ g.createElement(oG, {
    showLabels: O,
    points: o
  }, n.children, /* @__PURE__ */ g.createElement(Ei, {
    animationId: v,
    begin: u,
    duration: c,
    isActive: l,
    easing: d,
    onAnimationEnd: b,
    onAnimationStart: x,
    key: v
  }, (S) => {
    if (w) {
      var k = w.length / o.length, C = (
        /*
         * Here it is important that at the very end of the animation, on the last frame,
         * we render the original points without any interpolation.
         * This is needed because the code above is checking for reference equality to decide if the animation should run
         * and if we create a new array instance (even if the numbers were the same)
         * then we would break animations.
         */
        S === 1 ? o : o.map((j, M) => {
          var $ = Math.floor(M * k);
          if (w[$]) {
            var z = w[$];
            return di(di({}, j), {}, {
              x: ge(z.x, j.x, S),
              y: ge(z.y, j.y, S)
            });
          }
          return j;
        })
      ), I;
      return F(s) ? I = ge(E, s, S) : Me(s) || sr(s) ? I = ge(E, 0, S) : I = s.map((j, M) => {
        var $ = Math.floor(M * k);
        if (Array.isArray(E) && E[$]) {
          var z = E[$];
          return di(di({}, j), {}, {
            x: ge(z.x, j.x, S),
            y: ge(z.y, j.y, S)
          });
        }
        return j;
      }), S > 0 && (i.current = C, a.current = I), /* @__PURE__ */ g.createElement(zv, {
        points: C,
        baseLine: I,
        needClip: t,
        clipPathId: r,
        props: n
      });
    }
    return S > 0 && (i.current = o, a.current = s), /* @__PURE__ */ g.createElement(Ge, null, l && /* @__PURE__ */ g.createElement("defs", null, /* @__PURE__ */ g.createElement("clipPath", {
      id: "animationClipPath-".concat(r)
    }, /* @__PURE__ */ g.createElement(uG, {
      alpha: S,
      points: o,
      baseLine: s,
      layout: m,
      strokeWidth: n.strokeWidth
    }))), /* @__PURE__ */ g.createElement(Ge, {
      clipPath: "url(#animationClipPath-".concat(r, ")")
    }, /* @__PURE__ */ g.createElement(zv, {
      points: o,
      baseLine: s,
      needClip: t,
      clipPathId: r,
      props: n
    })));
  }), /* @__PURE__ */ g.createElement(hl, {
    label: n.label
  }));
}
function dG(e) {
  var {
    needClip: t,
    clipPathId: r,
    props: n
  } = e, i = Z(null), a = Z();
  return /* @__PURE__ */ g.createElement(cG, {
    needClip: t,
    clipPathId: r,
    props: n,
    previousPointsRef: i,
    previousBaselineRef: a
  });
}
class fG extends gc {
  render() {
    var {
      hide: t,
      dot: r,
      points: n,
      className: i,
      top: a,
      left: o,
      needClip: s,
      xAxisId: l,
      yAxisId: u,
      width: c,
      height: d,
      id: f,
      baseLine: h,
      zIndex: p
    } = this.props;
    if (t)
      return null;
    var v = de("recharts-area", i), m = f, {
      r: y,
      strokeWidth: _
    } = $w(r), O = gf(r), b = y * 2 + _, x = s ? "url(#clipPath-".concat(O ? "" : "dots-").concat(m, ")") : void 0;
    return /* @__PURE__ */ g.createElement(Tt, {
      zIndex: p
    }, /* @__PURE__ */ g.createElement(Ge, {
      className: v
    }, s && /* @__PURE__ */ g.createElement("defs", null, /* @__PURE__ */ g.createElement(Sf, {
      clipPathId: m,
      xAxisId: l,
      yAxisId: u
    }), !O && /* @__PURE__ */ g.createElement("clipPath", {
      id: "clipPath-dots-".concat(m)
    }, /* @__PURE__ */ g.createElement("rect", {
      x: o - b / 2,
      y: a - b / 2,
      width: c + b,
      height: d + b
    }))), /* @__PURE__ */ g.createElement(dG, {
      needClip: s,
      clipPathId: m,
      props: this.props
    })), /* @__PURE__ */ g.createElement(lc, {
      points: n,
      mainColor: hs(this.props.stroke, this.props.fill),
      itemDataKey: this.props.dataKey,
      activeDot: this.props.activeDot,
      clipPath: x
    }), this.props.isRange && Array.isArray(h) && /* @__PURE__ */ g.createElement(lc, {
      points: h,
      mainColor: hs(this.props.stroke, this.props.fill),
      itemDataKey: this.props.dataKey,
      activeDot: this.props.activeDot,
      clipPath: x
    }));
  }
}
var Yw = {
  activeDot: !0,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease",
  connectNulls: !1,
  dot: !1,
  fill: "#3182bd",
  fillOpacity: 0.6,
  hide: !1,
  isAnimationActive: "auto",
  legendType: "line",
  stroke: "#3182bd",
  strokeWidth: 1,
  type: "linear",
  label: !1,
  xAxisId: 0,
  yAxisId: 0,
  zIndex: Qe.area
};
function hG(e) {
  var t, r = Ye(e, Yw), {
    activeDot: n,
    animationBegin: i,
    animationDuration: a,
    animationEasing: o,
    connectNulls: s,
    dot: l,
    fill: u,
    fillOpacity: c,
    hide: d,
    isAnimationActive: f,
    legendType: h,
    stroke: p,
    xAxisId: v,
    yAxisId: m
  } = r, y = Hw(r, Q4), _ = On(), O = W0(), {
    needClip: b
  } = wl(v, m), x = ft(), {
    points: w,
    isRange: E,
    baseLine: S
  } = (t = H(($) => X4($, e.id, x))) !== null && t !== void 0 ? t : {}, k = _l();
  if (_ !== "horizontal" && _ !== "vertical" || k == null || O !== "AreaChart" && O !== "ComposedChart")
    return null;
  var {
    height: C,
    width: I,
    x: j,
    y: M
  } = k;
  return !w || !w.length ? null : /* @__PURE__ */ g.createElement(fG, Kn({}, y, {
    activeDot: n,
    animationBegin: i,
    animationDuration: a,
    animationEasing: o,
    baseLine: S,
    connectNulls: s,
    dot: l,
    fill: u,
    fillOpacity: c,
    height: C,
    hide: d,
    layout: _,
    isAnimationActive: f === "auto" ? !ja.isSsr : f,
    isRange: E,
    legendType: h,
    needClip: b,
    points: w,
    stroke: p,
    width: I,
    left: j,
    top: M,
    xAxisId: v,
    yAxisId: m
  }));
}
var pG = (e, t, r, n, i) => {
  var a = r ?? t;
  if (F(a))
    return a;
  var o = e === "horizontal" ? i : n, s = o.scale.domain();
  if (o.type === "number") {
    var l = Math.max(s[0], s[1]), u = Math.min(s[0], s[1]);
    return a === "dataMin" ? u : a === "dataMax" || l < 0 ? l : Math.max(Math.min(s[0], s[1]), 0);
  }
  return a === "dataMin" ? s[0] : a === "dataMax" ? s[1] : s[0];
};
function mG(e) {
  var {
    areaSettings: {
      connectNulls: t,
      baseValue: r,
      dataKey: n
    },
    stackedData: i,
    layout: a,
    chartBaseValue: o,
    xAxis: s,
    yAxis: l,
    displayedData: u,
    dataStartIndex: c,
    xAxisTicks: d,
    yAxisTicks: f,
    bandSize: h
  } = e, p = i && i.length, v = pG(a, o, r, s, l), m = a === "horizontal", y = !1, _ = u.map((b, x) => {
    var w, E, S, k;
    if (p)
      k = i[c + x];
    else {
      var C = _e(b, n);
      Array.isArray(C) ? (k = C, y = !0) : k = [v, C];
    }
    var I = (w = (E = k) === null || E === void 0 ? void 0 : E[1]) !== null && w !== void 0 ? w : null, j = I == null || p && !t && _e(b, n) == null;
    if (m) {
      var M;
      return {
        x: $o({
          axis: s,
          ticks: d,
          bandSize: h,
          entry: b,
          index: x
        }),
        y: j ? null : (M = l.scale.map(I)) !== null && M !== void 0 ? M : null,
        value: k,
        payload: b
      };
    }
    return {
      x: j ? null : (S = s.scale.map(I)) !== null && S !== void 0 ? S : null,
      y: $o({
        axis: l,
        ticks: f,
        bandSize: h,
        entry: b,
        index: x
      }),
      value: k,
      payload: b
    };
  }), O;
  return p || y ? O = _.map((b) => {
    var x, w = Array.isArray(b.value) ? b.value[0] : null;
    if (m) {
      var E;
      return {
        x: b.x,
        y: w != null && b.y != null && (E = l.scale.map(w)) !== null && E !== void 0 ? E : null,
        payload: b.payload
      };
    }
    return {
      x: w != null && (x = s.scale.map(w)) !== null && x !== void 0 ? x : null,
      y: b.y,
      payload: b.payload
    };
  }) : O = m ? l.scale.map(v) : s.scale.map(v), {
    points: _,
    baseLine: O ?? 0,
    isRange: y
  };
}
function vG(e) {
  var t = Ye(e, Yw), r = ft();
  return /* @__PURE__ */ g.createElement(yl, {
    id: t.id,
    type: "area"
  }, (n) => /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(Of, {
    legendPayload: nG(t)
  }), /* @__PURE__ */ g.createElement(iG, {
    dataKey: t.dataKey,
    data: t.data,
    stroke: t.stroke,
    strokeWidth: t.strokeWidth,
    fill: t.fill,
    name: t.name,
    hide: t.hide,
    unit: t.unit,
    tooltipType: t.tooltipType,
    id: n
  }), /* @__PURE__ */ g.createElement(Pf, {
    type: "area",
    id: n,
    data: t.data,
    dataKey: t.dataKey,
    xAxisId: t.xAxisId,
    yAxisId: t.yAxisId,
    zAxisId: 0,
    stackId: f_(t.stackId),
    hide: t.hide,
    barSize: void 0,
    baseValue: t.baseValue,
    isPanorama: r,
    connectNulls: t.connectNulls
  }), /* @__PURE__ */ g.createElement(hG, Kn({}, t, {
    id: n
  }))));
}
var Uw = /* @__PURE__ */ g.memo(vG, Wa);
Uw.displayName = "Area";
var yG = process.env.NODE_ENV === "production", lu = "Invariant failed";
function gG(e, t) {
  if (yG)
    throw new Error(lu);
  var r = typeof t == "function" ? t() : t, n = r ? "".concat(lu, ": ").concat(r) : lu;
  throw new Error(n);
}
function uc() {
  return uc = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, uc.apply(null, arguments);
}
function ps(e) {
  return /* @__PURE__ */ g.createElement(_f, uc({
    shapeType: "rectangle",
    activeClassName: "recharts-active-bar"
  }, e));
}
var _G = function(t) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return (n, i) => {
    if (F(t)) return t;
    var a = F(n) || Me(n);
    return a ? t(n, i) : (a || gG(!1, "minPointSize callback function received a value with type of ".concat(typeof n, ". Currently only numbers or null/undefined are supported.")), r);
  };
}, bG = (e, t, r) => r, wG = (e, t) => t, Ka = T([Na, wG], (e, t) => e.filter((r) => r.type === "bar").find((r) => r.id === t)), xG = T([Ka], (e) => e == null ? void 0 : e.maxBarSize), OG = (e, t, r, n) => n, PG = T([ue, Na, Cr, Dr, bG], (e, t, r, n, i) => t.filter((a) => e === "horizontal" ? a.xAxisId === r : a.yAxisId === n).filter((a) => a.isPanorama === i).filter((a) => a.hide === !1).filter((a) => a.type === "bar")), EG = (e, t, r) => {
  var n = ue(e), i = Cr(e, t), a = Dr(e, t);
  if (!(i == null || a == null))
    return n === "horizontal" ? as(e, "yAxis", a, r) : as(e, "xAxis", i, r);
}, AG = (e, t) => {
  var r = ue(e), n = Cr(e, t), i = Dr(e, t);
  if (!(n == null || i == null))
    return r === "horizontal" ? jm(e, "xAxis", n) : jm(e, "yAxis", i);
}, SG = T([PG, kR, AG], HK), jG = (e, t, r) => {
  var n, i, a = Ka(e, t);
  if (a == null)
    return 0;
  var o = Cr(e, t), s = Dr(e, t);
  if (o == null || s == null)
    return 0;
  var l = ue(e), u = Bb(e), {
    maxBarSize: c
  } = a, d = Me(c) ? u : c, f, h;
  return l === "horizontal" ? (f = Tr(e, "xAxis", o, r), h = kr(e, "xAxis", o, r)) : (f = Tr(e, "yAxis", s, r), h = kr(e, "yAxis", s, r)), (n = (i = vn(f, h, !0)) !== null && i !== void 0 ? i : d) !== null && n !== void 0 ? n : 0;
}, qw = (e, t, r) => {
  var n = ue(e), i = Cr(e, t), a = Dr(e, t);
  if (!(i == null || a == null)) {
    var o, s;
    return n === "horizontal" ? (o = Tr(e, "xAxis", i, r), s = kr(e, "xAxis", i, r)) : (o = Tr(e, "yAxis", a, r), s = kr(e, "yAxis", a, r)), vn(o, s);
  }
}, kG = T([SG, Bb, jR, zb, jG, qw, xG], ZK), TG = (e, t, r) => {
  var n = Cr(e, t);
  if (n != null)
    return Tr(e, "xAxis", n, r);
}, CG = (e, t, r) => {
  var n = Dr(e, t);
  if (n != null)
    return Tr(e, "yAxis", n, r);
}, DG = (e, t, r) => {
  var n = Cr(e, t);
  if (n != null)
    return kr(e, "xAxis", n, r);
}, IG = (e, t, r) => {
  var n = Dr(e, t);
  if (n != null)
    return kr(e, "yAxis", n, r);
}, MG = T([kG, Ka], JK), NG = T([EG, Ka], QK), $G = T([at, qc, TG, CG, DG, IG, MG, ue, Sb, qw, NG, Ka, OG], (e, t, r, n, i, a, o, s, l, u, c, d, f) => {
  var {
    chartData: h,
    dataStartIndex: p,
    dataEndIndex: v
  } = l;
  if (!(d == null || o == null || t == null || s !== "horizontal" && s !== "vertical" || r == null || n == null || i == null || a == null || u == null)) {
    var {
      data: m
    } = d, y;
    if (m != null && m.length > 0 ? y = m : y = h == null ? void 0 : h.slice(p, v + 1), y != null)
      return cH({
        layout: s,
        barSettings: d,
        pos: o,
        parentViewBox: t,
        bandSize: u,
        xAxis: r,
        yAxis: n,
        xAxisTicks: i,
        yAxisTicks: a,
        stackedData: c,
        displayedData: y,
        offset: e,
        cells: f,
        dataStartIndex: p
      });
  }
}), LG = ["index"];
function cc() {
  return cc = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, cc.apply(null, arguments);
}
function RG(e, t) {
  if (e == null) return {};
  var r, n, i = BG(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function BG(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var Xw = /* @__PURE__ */ Ne(void 0), zG = (e) => {
  var t = He(Xw);
  if (t != null)
    return t.stackId;
  if (e != null)
    return f_(e);
}, FG = (e, t) => "recharts-bar-stack-clip-path-".concat(e, "-").concat(t), WG = (e) => {
  var t = He(Xw);
  if (t != null) {
    var {
      stackId: r
    } = t;
    return "url(#".concat(FG(r, e), ")");
  }
}, Zw = (e) => {
  var {
    index: t
  } = e, r = RG(e, LG), n = WG(t);
  return /* @__PURE__ */ g.createElement(Ge, cc({
    className: "recharts-bar-stack-layer",
    clipPath: n
  }, r));
}, KG = ["onMouseEnter", "onMouseLeave", "onClick"], VG = ["value", "background", "tooltipPosition"], GG = ["id"], HG = ["onMouseEnter", "onClick", "onMouseLeave"];
function qr() {
  return qr = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, qr.apply(null, arguments);
}
function Fv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function At(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Fv(Object(r), !0).forEach(function(n) {
      YG(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Fv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function YG(e, t, r) {
  return (t = UG(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function UG(e) {
  var t = qG(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function qG(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function ms(e, t) {
  if (e == null) return {};
  var r, n, i = XG(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function XG(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var ZG = (e) => {
  var {
    dataKey: t,
    name: r,
    fill: n,
    legendType: i,
    hide: a
  } = e;
  return [{
    inactive: a,
    dataKey: t,
    type: i,
    color: n,
    value: xn(r, t),
    payload: e
  }];
}, QG = /* @__PURE__ */ g.memo((e) => {
  var {
    dataKey: t,
    stroke: r,
    strokeWidth: n,
    fill: i,
    name: a,
    hide: o,
    unit: s,
    tooltipType: l,
    id: u
  } = e, c = {
    dataDefinedOnItem: void 0,
    getPosition: wn,
    settings: {
      stroke: r,
      strokeWidth: n,
      fill: i,
      dataKey: t,
      nameKey: void 0,
      name: xn(a, t),
      hide: o,
      type: l,
      color: i,
      unit: s,
      graphicalItemId: u
    }
  };
  return /* @__PURE__ */ g.createElement(vl, {
    tooltipEntrySettings: c
  });
});
function JG(e) {
  var t = H(yn), {
    data: r,
    dataKey: n,
    background: i,
    allOtherBarProps: a
  } = e, {
    onMouseEnter: o,
    onMouseLeave: s,
    onClick: l
  } = a, u = ms(a, KG), c = bf(o, n, a.id), d = wf(s), f = xf(l, n, a.id);
  if (!i || r == null)
    return null;
  var h = Vn(i);
  return /* @__PURE__ */ g.createElement(Tt, {
    zIndex: eV(i, Qe.barBackground)
  }, r.map((p, v) => {
    var {
      value: m,
      background: y,
      tooltipPosition: _
    } = p, O = ms(p, VG);
    if (!y)
      return null;
    var b = c(p, v), x = d(p, v), w = f(p, v), E = At(At(At(At(At({
      option: i,
      isActive: String(v) === t
    }, O), {}, {
      // @ts-expect-error backgroundProps is contributing unknown props
      fill: "#eee"
    }, y), h), _a(u, p, v)), {}, {
      onMouseEnter: b,
      onMouseLeave: x,
      onClick: w,
      dataKey: n,
      index: v,
      className: "recharts-bar-background-rectangle"
    });
    return /* @__PURE__ */ g.createElement(ps, qr({
      key: "background-bar-".concat(v)
    }, E));
  }));
}
function eH(e) {
  var {
    showLabels: t,
    children: r,
    rects: n
  } = e, i = n == null ? void 0 : n.map((a) => {
    var o = {
      x: a.x,
      y: a.y,
      width: a.width,
      lowerWidth: a.width,
      upperWidth: a.width,
      height: a.height
    };
    return At(At({}, o), {}, {
      value: a.value,
      payload: a.payload,
      parentViewBox: a.parentViewBox,
      viewBox: o,
      fill: a.fill
    });
  });
  return /* @__PURE__ */ g.createElement(pf, {
    value: t ? i : void 0
  }, r);
}
function tH(e) {
  var {
    shape: t,
    activeBar: r,
    baseProps: n,
    entry: i,
    index: a,
    dataKey: o
  } = e, s = H(yn), l = H(lf), u = r && String(a) === s && (l == null || o === l), c = u ? r : t;
  return u ? /* @__PURE__ */ g.createElement(Tt, {
    zIndex: Qe.activeBar
  }, /* @__PURE__ */ g.createElement(Zw, {
    index: a
  }, /* @__PURE__ */ g.createElement(ps, qr({}, n, {
    name: String(n.name)
  }, i, {
    isActive: u,
    option: c,
    index: a,
    dataKey: o
  })))) : /* @__PURE__ */ g.createElement(ps, qr({}, n, {
    name: String(n.name)
  }, i, {
    isActive: u,
    option: c,
    index: a,
    dataKey: o
  }));
}
function rH(e) {
  var {
    shape: t,
    baseProps: r,
    entry: n,
    index: i,
    dataKey: a
  } = e;
  return /* @__PURE__ */ g.createElement(ps, qr({}, r, {
    name: String(r.name)
  }, n, {
    isActive: !1,
    option: t,
    index: i,
    dataKey: a
  }));
}
function nH(e) {
  var t, {
    data: r,
    props: n
  } = e, i = (t = jt(n)) !== null && t !== void 0 ? t : {}, {
    id: a
  } = i, o = ms(i, GG), {
    shape: s,
    dataKey: l,
    activeBar: u
  } = n, {
    onMouseEnter: c,
    onClick: d,
    onMouseLeave: f
  } = n, h = ms(n, HG), p = bf(c, l, a), v = wf(f), m = xf(d, l, a);
  return r ? /* @__PURE__ */ g.createElement(g.Fragment, null, r.map((y, _) => /* @__PURE__ */ g.createElement(Zw, qr({
    index: _,
    key: "rectangle-".concat(y == null ? void 0 : y.x, "-").concat(y == null ? void 0 : y.y, "-").concat(y == null ? void 0 : y.value, "-").concat(_),
    className: "recharts-bar-rectangle"
  }, _a(h, y, _), {
    // @ts-expect-error BarRectangleItem type definition says it's missing properties, but I can see them present in debugger!
    onMouseEnter: p(y, _),
    onMouseLeave: v(y, _),
    onClick: m(y, _)
  }), u ? /* @__PURE__ */ g.createElement(tH, {
    shape: s,
    activeBar: u,
    baseProps: o,
    entry: y,
    index: _,
    dataKey: l
  }) : (
    /*
     * If the `activeBar` prop is falsy, then let's call the variant without hooks.
     * Using the `selectActiveTooltipIndex` selector is usually fast
     * but in charts with large-ish amount of data even the few nanoseconds add up to a noticeable jank.
     * If the activeBar is false then we don't need to know which index is active - because we won't use it anyway.
     * So let's just skip the hooks altogether. That way, React can skip rendering the component,
     * and can skip the tree reconciliation for its children too.
     * Because we can't call hooks conditionally, we need to have a separate component for that.
     */
    /* @__PURE__ */ g.createElement(rH, {
      shape: s,
      baseProps: o,
      entry: y,
      index: _,
      dataKey: l
    })
  )))) : null;
}
function iH(e) {
  var {
    props: t,
    previousRectanglesRef: r
  } = e, {
    data: n,
    layout: i,
    isAnimationActive: a,
    animationBegin: o,
    animationDuration: s,
    animationEasing: l,
    onAnimationEnd: u,
    onAnimationStart: c
  } = t, d = r.current, f = Ai(t, "recharts-bar-"), [h, p] = ee(!1), v = !h, m = Q(() => {
    typeof u == "function" && u(), p(!1);
  }, [u]), y = Q(() => {
    typeof c == "function" && c(), p(!0);
  }, [c]);
  return /* @__PURE__ */ g.createElement(eH, {
    showLabels: v,
    rects: n
  }, /* @__PURE__ */ g.createElement(Ei, {
    animationId: f,
    begin: o,
    duration: s,
    isActive: a,
    easing: l,
    onAnimationEnd: m,
    onAnimationStart: y,
    key: f
  }, (_) => {
    var O = _ === 1 ? n : n == null ? void 0 : n.map((b, x) => {
      var w = d && d[x];
      if (w)
        return At(At({}, b), {}, {
          x: ge(w.x, b.x, _),
          y: ge(w.y, b.y, _),
          width: ge(w.width, b.width, _),
          height: ge(w.height, b.height, _)
        });
      if (i === "horizontal") {
        var E = ge(0, b.height, _), S = ge(b.stackedBarStart, b.y, _);
        return At(At({}, b), {}, {
          y: S,
          height: E
        });
      }
      var k = ge(0, b.width, _), C = ge(b.stackedBarStart, b.x, _);
      return At(At({}, b), {}, {
        width: k,
        x: C
      });
    });
    return _ > 0 && (r.current = O ?? null), O == null ? null : /* @__PURE__ */ g.createElement(Ge, null, /* @__PURE__ */ g.createElement(nH, {
      props: t,
      data: O
    }));
  }), /* @__PURE__ */ g.createElement(hl, {
    label: t.label
  }), t.children);
}
function aH(e) {
  var t = Z(null);
  return /* @__PURE__ */ g.createElement(iH, {
    previousRectanglesRef: t,
    props: e
  });
}
var Qw = 0, oH = (e, t) => {
  var r = Array.isArray(e.value) ? e.value[1] : e.value;
  return {
    x: e.x,
    y: e.y,
    value: r,
    // @ts-expect-error getValueByDataKey does not validate the output type
    errorVal: _e(e, t)
  };
};
class sH extends gc {
  render() {
    var {
      hide: t,
      data: r,
      dataKey: n,
      className: i,
      xAxisId: a,
      yAxisId: o,
      needClip: s,
      background: l,
      id: u
    } = this.props;
    if (t || r == null)
      return null;
    var c = de("recharts-bar", i), d = u;
    return /* @__PURE__ */ g.createElement(Ge, {
      className: c,
      id: u
    }, s && /* @__PURE__ */ g.createElement("defs", null, /* @__PURE__ */ g.createElement(Sf, {
      clipPathId: d,
      xAxisId: a,
      yAxisId: o
    })), /* @__PURE__ */ g.createElement(Ge, {
      className: "recharts-bar-rectangles",
      clipPath: s ? "url(#clipPath-".concat(d, ")") : void 0
    }, /* @__PURE__ */ g.createElement(JG, {
      data: r,
      dataKey: n,
      background: l,
      allOtherBarProps: this.props
    }), /* @__PURE__ */ g.createElement(aH, this.props)));
  }
}
var lH = {
  activeBar: !1,
  animationBegin: 0,
  animationDuration: 400,
  animationEasing: "ease",
  background: !1,
  hide: !1,
  isAnimationActive: "auto",
  label: !1,
  legendType: "rect",
  minPointSize: Qw,
  xAxisId: 0,
  yAxisId: 0,
  zIndex: Qe.bar
};
function uH(e) {
  var {
    xAxisId: t,
    yAxisId: r,
    hide: n,
    legendType: i,
    minPointSize: a,
    activeBar: o,
    animationBegin: s,
    animationDuration: l,
    animationEasing: u,
    isAnimationActive: c
  } = e, {
    needClip: d
  } = wl(t, r), f = On(), h = ft(), p = yf(e.children, Fa), v = H((_) => $G(_, e.id, h, p));
  if (f !== "vertical" && f !== "horizontal")
    return null;
  var m, y = v == null ? void 0 : v[0];
  return y == null || y.height == null || y.width == null ? m = 0 : m = f === "vertical" ? y.height / 2 : y.width / 2, /* @__PURE__ */ g.createElement(Cw, {
    xAxisId: t,
    yAxisId: r,
    data: v,
    dataPointFormatter: oH,
    errorBarOffset: m
  }, /* @__PURE__ */ g.createElement(sH, qr({}, e, {
    layout: f,
    needClip: d,
    data: v,
    xAxisId: t,
    yAxisId: r,
    hide: n,
    legendType: i,
    minPointSize: a,
    activeBar: o,
    animationBegin: s,
    animationDuration: l,
    animationEasing: u,
    isAnimationActive: c
  })));
}
function cH(e) {
  var {
    layout: t,
    barSettings: {
      dataKey: r,
      minPointSize: n
    },
    pos: i,
    bandSize: a,
    xAxis: o,
    yAxis: s,
    xAxisTicks: l,
    yAxisTicks: u,
    stackedData: c,
    displayedData: d,
    offset: f,
    cells: h,
    parentViewBox: p,
    dataStartIndex: v
  } = e, m = t === "horizontal" ? s : o, y = c ? m.scale.domain() : null, _ = OM({
    numericAxis: m
  }), O = m.scale.map(_);
  return d.map((b, x) => {
    var w, E, S, k, C, I;
    if (c) {
      var j = c[x + v];
      if (j == null)
        return null;
      w = gM(j, y);
    } else
      w = _e(b, r), Array.isArray(w) || (w = [_, w]);
    var M = _G(n, Qw)(w[1], x);
    if (t === "horizontal") {
      var $, z = s.scale.map(w[0]), Y = s.scale.map(w[1]);
      if (z == null || Y == null)
        return null;
      E = Nh({
        axis: o,
        ticks: l,
        bandSize: a,
        offset: i.offset,
        entry: b,
        index: x
      }), S = ($ = Y ?? z) !== null && $ !== void 0 ? $ : void 0, k = i.size;
      var U = z - Y;
      if (C = sr(U) ? 0 : U, I = {
        x: E,
        y: f.top,
        width: k,
        height: f.height
      }, Math.abs(M) > 0 && Math.abs(C) < Math.abs(M)) {
        var ie = dt(C || M) * (Math.abs(M) - Math.abs(C));
        S -= ie, C += ie;
      }
    } else {
      var q = o.scale.map(w[0]), R = o.scale.map(w[1]);
      if (q == null || R == null)
        return null;
      if (E = q, S = Nh({
        axis: s,
        ticks: u,
        bandSize: a,
        offset: i.offset,
        entry: b,
        index: x
      }), k = R - q, C = i.size, I = {
        x: f.left,
        y: S,
        width: f.width,
        height: C
      }, Math.abs(M) > 0 && Math.abs(k) < Math.abs(M)) {
        var J = dt(k || M) * (Math.abs(M) - Math.abs(k));
        k += J;
      }
    }
    if (E == null || S == null || k == null || C == null)
      return null;
    var ae = At(At({}, b), {}, {
      stackedBarStart: O,
      x: E,
      y: S,
      width: k,
      height: C,
      value: c ? w : w[1],
      payload: b,
      background: I,
      tooltipPosition: {
        x: E + k / 2,
        y: S + C / 2
      },
      parentViewBox: p
    }, h && h[x] && h[x].props);
    return ae;
  }).filter(Boolean);
}
function dH(e) {
  var t = Ye(e, lH), r = zG(t.stackId), n = ft();
  return /* @__PURE__ */ g.createElement(yl, {
    id: t.id,
    type: "bar"
  }, (i) => /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(Of, {
    legendPayload: ZG(t)
  }), /* @__PURE__ */ g.createElement(QG, {
    dataKey: t.dataKey,
    stroke: t.stroke,
    strokeWidth: t.strokeWidth,
    fill: t.fill,
    name: t.name,
    hide: t.hide,
    unit: t.unit,
    tooltipType: t.tooltipType,
    id: i
  }), /* @__PURE__ */ g.createElement(Pf, {
    type: "bar",
    id: i,
    data: void 0,
    xAxisId: t.xAxisId,
    yAxisId: t.yAxisId,
    zAxisId: 0,
    dataKey: t.dataKey,
    stackId: r,
    hide: t.hide,
    barSize: t.barSize,
    minPointSize: t.minPointSize,
    maxBarSize: t.maxBarSize,
    isPanorama: n
  }), /* @__PURE__ */ g.createElement(Tt, {
    zIndex: t.zIndex
  }, /* @__PURE__ */ g.createElement(uH, qr({}, t, {
    id: i
  })))));
}
var Jw = /* @__PURE__ */ g.memo(dH, Wa);
Jw.displayName = "Bar";
var fH = ["domain", "range"], hH = ["domain", "range"];
function Wv(e, t) {
  if (e == null) return {};
  var r, n, i = pH(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function pH(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Kv(e, t) {
  return e === t ? !0 : Array.isArray(e) && e.length === 2 && Array.isArray(t) && t.length === 2 ? e[0] === t[0] && e[1] === t[1] : !1;
}
function ex(e, t) {
  if (e === t)
    return !0;
  var {
    domain: r,
    range: n
  } = e, i = Wv(e, fH), {
    domain: a,
    range: o
  } = t, s = Wv(t, hH);
  return !Kv(r, a) || !Kv(n, o) ? !1 : Wa(i, s);
}
var mH = ["type"], vH = ["dangerouslySetInnerHTML", "ticks", "scale"], yH = ["id", "scale"];
function dc() {
  return dc = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, dc.apply(null, arguments);
}
function Vv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Gv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Vv(Object(r), !0).forEach(function(n) {
      gH(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Vv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function gH(e, t, r) {
  return (t = _H(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function _H(e) {
  var t = bH(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function bH(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function fc(e, t) {
  if (e == null) return {};
  var r, n, i = wH(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function wH(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function xH(e) {
  var t = ke(), r = Z(null), n = ed(), {
    type: i
  } = e, a = fc(e, mH), o = Js(n, "xAxis", i), s = bt(() => {
    if (o != null)
      return Gv(Gv({}, a), {}, {
        type: o
      });
  }, [a, o]);
  return wt(() => {
    s != null && (r.current === null ? t(CK(s)) : r.current !== s && t(DK({
      prev: r.current,
      next: s
    })), r.current = s);
  }, [s, t]), wt(() => () => {
    r.current && (t(IK(r.current)), r.current = null);
  }, [t]), null;
}
var OH = (e) => {
  var {
    xAxisId: t,
    className: r
  } = e, n = H(qc), i = ft(), a = "xAxis", o = H((y) => _0(y, a, t, i)), s = H((y) => m0(y, t)), l = H((y) => TB(y, t)), u = H((y) => Xb(y, t));
  if (s == null || l == null || u == null)
    return null;
  var {
    dangerouslySetInnerHTML: c,
    ticks: d,
    scale: f
  } = e, h = fc(e, vH), {
    id: p,
    scale: v
  } = u, m = fc(u, yH);
  return /* @__PURE__ */ g.createElement(Af, dc({}, h, m, {
    x: l.x,
    y: l.y,
    width: s.width,
    height: s.height,
    className: de("recharts-".concat(a, " ").concat(a), r),
    viewBox: n,
    ticks: o,
    axisType: a
  }));
}, PH = {
  allowDataOverflow: lt.allowDataOverflow,
  allowDecimals: lt.allowDecimals,
  allowDuplicatedCategory: lt.allowDuplicatedCategory,
  angle: lt.angle,
  axisLine: Wr.axisLine,
  height: lt.height,
  hide: !1,
  includeHidden: lt.includeHidden,
  interval: lt.interval,
  label: !1,
  minTickGap: lt.minTickGap,
  mirror: lt.mirror,
  orientation: lt.orientation,
  padding: lt.padding,
  reversed: lt.reversed,
  scale: lt.scale,
  tick: lt.tick,
  tickCount: lt.tickCount,
  tickLine: Wr.tickLine,
  tickSize: Wr.tickSize,
  type: lt.type,
  xAxisId: 0
}, EH = (e) => {
  var t = Ye(e, PH);
  return /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(xH, {
    allowDataOverflow: t.allowDataOverflow,
    allowDecimals: t.allowDecimals,
    allowDuplicatedCategory: t.allowDuplicatedCategory,
    angle: t.angle,
    dataKey: t.dataKey,
    domain: t.domain,
    height: t.height,
    hide: t.hide,
    id: t.xAxisId,
    includeHidden: t.includeHidden,
    interval: t.interval,
    minTickGap: t.minTickGap,
    mirror: t.mirror,
    name: t.name,
    orientation: t.orientation,
    padding: t.padding,
    reversed: t.reversed,
    scale: t.scale,
    tick: t.tick,
    tickCount: t.tickCount,
    tickFormatter: t.tickFormatter,
    ticks: t.ticks,
    type: t.type,
    unit: t.unit
  }), /* @__PURE__ */ g.createElement(OH, t));
}, xl = /* @__PURE__ */ g.memo(EH, ex);
xl.displayName = "XAxis";
var AH = ["type"], SH = ["dangerouslySetInnerHTML", "ticks", "scale"], jH = ["id", "scale"];
function hc() {
  return hc = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, hc.apply(null, arguments);
}
function Hv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Yv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Hv(Object(r), !0).forEach(function(n) {
      kH(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Hv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function kH(e, t, r) {
  return (t = TH(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function TH(e) {
  var t = CH(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function CH(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function pc(e, t) {
  if (e == null) return {};
  var r, n, i = DH(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function DH(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function IH(e) {
  var t = ke(), r = Z(null), n = ed(), {
    type: i
  } = e, a = pc(e, AH), o = Js(n, "yAxis", i), s = bt(() => {
    if (o != null)
      return Yv(Yv({}, a), {}, {
        type: o
      });
  }, [o, a]);
  return wt(() => {
    s != null && (r.current === null ? t(MK(s)) : r.current !== s && t(NK({
      prev: r.current,
      next: s
    })), r.current = s);
  }, [s, t]), wt(() => () => {
    r.current && (t($K(r.current)), r.current = null);
  }, [t]), null;
}
function MH(e) {
  var {
    yAxisId: t,
    className: r,
    width: n,
    label: i
  } = e, a = Z(null), o = Z(null), s = H(qc), l = ft(), u = ke(), c = "yAxis", d = H((w) => v0(w, t)), f = H((w) => DB(w, t)), h = H((w) => _0(w, c, t, l)), p = H((w) => Zb(w, t));
  if (wt(() => {
    if (!(n !== "auto" || !d || hf(i) || /* @__PURE__ */ Wt(i) || p == null)) {
      var w = a.current;
      if (w) {
        var E = w.getCalculatedWidth();
        Math.round(d.width) !== Math.round(E) && u(LK({
          id: t,
          width: E
        }));
      }
    }
  }, [
    // The dependency on cartesianAxisRef.current is not needed because useLayoutEffect will run after every render.
    // The ref will be populated by then.
    // To re-run this effect when ticks change, we can depend on the ticks array from the store.
    h,
    d,
    u,
    i,
    t,
    n,
    p
  ]), d == null || f == null || p == null)
    return null;
  var {
    dangerouslySetInnerHTML: v,
    ticks: m,
    scale: y
  } = e, _ = pc(e, SH), {
    id: O,
    scale: b
  } = p, x = pc(p, jH);
  return /* @__PURE__ */ g.createElement(Af, hc({}, _, x, {
    ref: a,
    labelRef: o,
    x: f.x,
    y: f.y,
    tickTextProps: n === "auto" ? {
      width: void 0
    } : {
      width: n
    },
    width: d.width,
    height: d.height,
    className: de("recharts-".concat(c, " ").concat(c), r),
    viewBox: s,
    ticks: h,
    axisType: c
  }));
}
var NH = {
  allowDataOverflow: ut.allowDataOverflow,
  allowDecimals: ut.allowDecimals,
  allowDuplicatedCategory: ut.allowDuplicatedCategory,
  angle: ut.angle,
  axisLine: Wr.axisLine,
  hide: !1,
  includeHidden: ut.includeHidden,
  interval: ut.interval,
  label: !1,
  minTickGap: ut.minTickGap,
  mirror: ut.mirror,
  orientation: ut.orientation,
  padding: ut.padding,
  reversed: ut.reversed,
  scale: ut.scale,
  tick: ut.tick,
  tickCount: ut.tickCount,
  tickLine: Wr.tickLine,
  tickSize: Wr.tickSize,
  type: ut.type,
  width: ut.width,
  yAxisId: 0
}, $H = (e) => {
  var t = Ye(e, NH);
  return /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(IH, {
    interval: t.interval,
    id: t.yAxisId,
    scale: t.scale,
    type: t.type,
    domain: t.domain,
    allowDataOverflow: t.allowDataOverflow,
    dataKey: t.dataKey,
    allowDuplicatedCategory: t.allowDuplicatedCategory,
    allowDecimals: t.allowDecimals,
    tickCount: t.tickCount,
    padding: t.padding,
    includeHidden: t.includeHidden,
    reversed: t.reversed,
    ticks: t.ticks,
    width: t.width,
    orientation: t.orientation,
    mirror: t.mirror,
    hide: t.hide,
    unit: t.unit,
    name: t.name,
    angle: t.angle,
    minTickGap: t.minTickGap,
    tick: t.tick,
    tickFormatter: t.tickFormatter
  }), /* @__PURE__ */ g.createElement(MH, t));
}, Ol = /* @__PURE__ */ g.memo($H, ex);
Ol.displayName = "YAxis";
var LH = (e, t) => t, kf = T([LH, ue, Yb, pt, $0, rn, Yz, at], eF), Tf = (e) => {
  var t = e.currentTarget.getBoundingClientRect(), r = t.width / e.currentTarget.offsetWidth, n = t.height / e.currentTarget.offsetHeight;
  return {
    /*
     * Here it's important to use:
     * - event.clientX and event.clientY to get the mouse position relative to the viewport, including scroll.
     * - pageX and pageY are not used because they are relative to the whole document, and ignore scroll.
     * - rect.left and rect.top are used to get the position of the chart relative to the viewport.
     * - offsetX and offsetY are not used because they are relative to the offset parent
     *  which may or may not be the same as the clientX and clientY, depending on the position of the chart in the DOM
     *  and surrounding element styles. CSS position: relative, absolute, fixed, will change the offset parent.
     * - scaleX and scaleY are necessary for when the chart element is scaled using CSS `transform: scale(N)`.
     */
    chartX: Math.round((e.clientX - t.left) / r),
    chartY: Math.round((e.clientY - t.top) / n)
  };
}, tx = Jt("mouseClick"), rx = Oa();
rx.startListening({
  actionCreator: tx,
  effect: (e, t) => {
    var r = e.payload, n = kf(t.getState(), Tf(r));
    (n == null ? void 0 : n.activeIndex) != null && t.dispatch(HB({
      activeIndex: n.activeIndex,
      activeDataKey: void 0,
      activeCoordinate: n.activeCoordinate
    }));
  }
});
var mc = Jt("mouseMove"), nx = Oa(), co = null;
nx.startListening({
  actionCreator: mc,
  effect: (e, t) => {
    var r = e.payload;
    co !== null && cancelAnimationFrame(co);
    var n = Tf(r);
    co = requestAnimationFrame(() => {
      var i = t.getState(), a = tf(i, i.tooltip.settings.shared);
      if (a === "axis") {
        var o = kf(i, n);
        (o == null ? void 0 : o.activeIndex) != null ? t.dispatch(S0({
          activeIndex: o.activeIndex,
          activeDataKey: void 0,
          activeCoordinate: o.activeCoordinate
        })) : t.dispatch(A0());
      }
      co = null;
    });
  }
});
function RH(e, t) {
  return t instanceof HTMLElement ? "HTMLElement <".concat(t.tagName, ' class="').concat(t.className, '">') : t === window ? "global.window" : e === "children" && typeof t == "object" && t !== null ? "<<CHILDREN>>" : t;
}
var Uv = {
  accessibilityLayer: !0,
  barCategoryGap: "10%",
  barGap: 4,
  barSize: void 0,
  className: void 0,
  maxBarSize: void 0,
  stackOffset: "none",
  syncId: void 0,
  syncMethod: "index",
  baseValue: void 0,
  reverseStackOrder: !1
}, ix = Nt({
  name: "rootProps",
  initialState: Uv,
  reducers: {
    updateOptions: (e, t) => {
      var r;
      e.accessibilityLayer = t.payload.accessibilityLayer, e.barCategoryGap = t.payload.barCategoryGap, e.barGap = (r = t.payload.barGap) !== null && r !== void 0 ? r : Uv.barGap, e.barSize = t.payload.barSize, e.maxBarSize = t.payload.maxBarSize, e.stackOffset = t.payload.stackOffset, e.syncId = t.payload.syncId, e.syncMethod = t.payload.syncMethod, e.className = t.payload.className, e.baseValue = t.payload.baseValue, e.reverseStackOrder = t.payload.reverseStackOrder;
    }
  }
}), BH = ix.reducer, {
  updateOptions: zH
} = ix.actions, FH = null, WH = {
  updatePolarOptions: (e, t) => t.payload
}, ax = Nt({
  name: "polarOptions",
  initialState: FH,
  reducers: WH
}), {
  updatePolarOptions: KH
} = ax.actions, VH = ax.reducer, ox = Jt("keyDown"), sx = Jt("focus"), Cf = Oa();
Cf.startListening({
  actionCreator: ox,
  effect: (e, t) => {
    var r = t.getState(), n = r.rootProps.accessibilityLayer !== !1;
    if (n) {
      var {
        keyboardInteraction: i
      } = r.tooltip, a = e.payload;
      if (!(a !== "ArrowRight" && a !== "ArrowLeft" && a !== "Enter")) {
        var o = rf(i, Ni(r), La(r), Ba(r)), s = o == null ? -1 : Number(o);
        if (!(!Number.isFinite(s) || s < 0)) {
          var l = rn(r);
          if (a === "Enter") {
            var u = ss(r, "axis", "hover", String(i.index));
            t.dispatch(rc({
              active: !i.active,
              activeIndex: i.index,
              activeCoordinate: u
            }));
            return;
          }
          var c = $B(r), d = c === "left-to-right" ? 1 : -1, f = a === "ArrowRight" ? 1 : -1, h = s + f * d;
          if (!(l == null || h >= l.length || h < 0)) {
            var p = ss(r, "axis", "hover", String(h));
            t.dispatch(rc({
              active: !0,
              activeIndex: h.toString(),
              activeCoordinate: p
            }));
          }
        }
      }
    }
  }
});
Cf.startListening({
  actionCreator: sx,
  effect: (e, t) => {
    var r = t.getState(), n = r.rootProps.accessibilityLayer !== !1;
    if (n) {
      var {
        keyboardInteraction: i
      } = r.tooltip;
      if (!i.active && i.index == null) {
        var a = "0", o = ss(r, "axis", "hover", String(a));
        t.dispatch(rc({
          active: !0,
          activeIndex: a,
          activeCoordinate: o
        }));
      }
    }
  }
});
var Ut = Jt("externalEvent"), lx = Oa(), uu = /* @__PURE__ */ new Map();
lx.startListening({
  actionCreator: Ut,
  effect: (e, t) => {
    var {
      handler: r,
      reactEvent: n
    } = e.payload;
    if (r != null) {
      n.persist();
      var i = n.type, a = uu.get(i);
      a !== void 0 && cancelAnimationFrame(a);
      var o = requestAnimationFrame(() => {
        try {
          var s = t.getState(), l = {
            activeCoordinate: Dz(s),
            activeDataKey: lf(s),
            activeIndex: yn(s),
            activeLabel: B0(s),
            activeTooltipIndex: yn(s),
            isTooltipActive: Iz(s)
          };
          r(l, n);
        } finally {
          uu.delete(i);
        }
      });
      uu.set(i, o);
    }
  }
});
var GH = T([Ii], (e) => e.tooltipItemPayloads), HH = T([GH, (e, t) => t, (e, t, r) => r], (e, t, r) => {
  if (t != null) {
    var n = e.find((a) => a.settings.graphicalItemId === r);
    if (n != null) {
      var {
        getPosition: i
      } = n;
      if (i != null)
        return i(t);
    }
  }
}), ux = Jt("touchMove"), cx = Oa();
cx.startListening({
  actionCreator: ux,
  effect: (e, t) => {
    var r = e.payload;
    if (!(r.touches == null || r.touches.length === 0)) {
      var n = t.getState(), i = tf(n, n.tooltip.settings.shared);
      if (i === "axis") {
        var a = r.touches[0];
        if (a == null)
          return;
        var o = kf(n, Tf({
          clientX: a.clientX,
          clientY: a.clientY,
          currentTarget: r.currentTarget
        }));
        (o == null ? void 0 : o.activeIndex) != null && t.dispatch(S0({
          activeIndex: o.activeIndex,
          activeDataKey: void 0,
          activeCoordinate: o.activeCoordinate
        }));
      } else if (i === "item") {
        var s, l = r.touches[0];
        if (document.elementFromPoint == null || l == null)
          return;
        var u = document.elementFromPoint(l.clientX, l.clientY);
        if (!u || !u.getAttribute)
          return;
        var c = u.getAttribute(p_), d = (s = u.getAttribute(m_)) !== null && s !== void 0 ? s : void 0, f = Mi(n).find((v) => v.id === d);
        if (c == null || f == null || d == null)
          return;
        var {
          dataKey: h
        } = f, p = HH(n, c, d);
        t.dispatch(E0({
          activeDataKey: h,
          activeIndex: c,
          activeCoordinate: p,
          activeGraphicalItemId: d
        }));
      }
    }
  }
});
var YH = Cg({
  brush: tV,
  cartesianAxis: RK,
  chartData: TF,
  errorBars: qV,
  graphicalItems: H3,
  layout: hM,
  legend: vN,
  options: EF,
  polarAxis: l3,
  polarOptions: VH,
  referenceElements: aV,
  rootProps: BH,
  tooltip: YB,
  zIndex: pF
}), UH = function(t) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "Chart";
  return RI({
    reducer: YH,
    // redux-toolkit v1 types are unhappy with the preloadedState type. Remove the `as any` when bumping to v2
    preloadedState: t,
    // @ts-expect-error redux-toolkit v1 types are unhappy with the middleware array. Remove this comment when bumping to v2
    middleware: (n) => {
      var i;
      return n({
        serializableCheck: !1,
        immutableCheck: !["commonjs", "es6", "production"].includes((i = "es6") !== null && i !== void 0 ? i : "")
      }).concat([rx.middleware, nx.middleware, Cf.middleware, lx.middleware, cx.middleware]);
    },
    /*
     * I can't find out how to satisfy typescript here.
     * We return `EnhancerArray<[StoreEnhancer<{}, {}>, StoreEnhancer]>` from this function,
     * but the types say we should return `EnhancerArray<StoreEnhancer<{}, {}>`.
     * Looks like it's badly inferred generics, but it won't allow me to provide the correct type manually either.
     * So let's just ignore the error for now.
     */
    // @ts-expect-error mismatched generics
    enhancers: (n) => {
      var i = n;
      return typeof n == "function" && (i = n()), i.concat(Xg({
        type: "raf"
      }));
    },
    devTools: {
      serialize: {
        replacer: RH
      },
      name: "recharts-".concat(r)
    }
  });
};
function dx(e) {
  var {
    preloadedState: t,
    children: r,
    reduxStoreName: n
  } = e, i = ft(), a = Z(null);
  if (i)
    return r;
  a.current == null && (a.current = UH(t, n));
  var o = zc;
  return /* @__PURE__ */ g.createElement(w4, {
    context: o,
    store: a.current
  }, r);
}
function qH(e) {
  var {
    layout: t,
    margin: r
  } = e, n = ke(), i = ft();
  return se(() => {
    i || (n(cM(t)), n(uM(r)));
  }, [n, i, t, r]), null;
}
var fx = /* @__PURE__ */ ry(qH, Wa);
function hx(e) {
  var t = ke();
  return se(() => {
    t(zH(e));
  }, [t, e]), null;
}
function qv(e) {
  var {
    zIndex: t,
    isPanorama: r
  } = e, n = Z(null), i = ke();
  return wt(() => (n.current && i(fF({
    zIndex: t,
    element: n.current,
    isPanorama: r
  })), () => {
    i(hF({
      zIndex: t,
      isPanorama: r
    }));
  }), [i, t, r]), /* @__PURE__ */ g.createElement("g", {
    tabIndex: -1,
    ref: n
  });
}
function Xv(e) {
  var {
    children: t,
    isPanorama: r
  } = e, n = H(rF);
  if (!n || n.length === 0)
    return t;
  var i = n.filter((o) => o < 0), a = n.filter((o) => o > 0);
  return /* @__PURE__ */ g.createElement(g.Fragment, null, i.map((o) => /* @__PURE__ */ g.createElement(qv, {
    key: o,
    zIndex: o,
    isPanorama: r
  })), t, a.map((o) => /* @__PURE__ */ g.createElement(qv, {
    key: o,
    zIndex: o,
    isPanorama: r
  })));
}
var XH = ["children"];
function ZH(e, t) {
  if (e == null) return {};
  var r, n, i = QH(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function QH(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function vs() {
  return vs = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, vs.apply(null, arguments);
}
var JH = {
  width: "100%",
  height: "100%",
  /*
   * display: block is necessary here because the default for an SVG is display: inline,
   * which in some browsers (Chrome) adds a little bit of extra space above and below the SVG
   * to make space for the descender of letters like "g" and "y". This throws off the height calculation
   * and causes the container to grow indefinitely on each render with responsive=true.
   * Display: block removes that extra space.
   *
   * Interestingly, Firefox does not have this problem, but it doesn't hurt to add the style anyway.
   */
  display: "block"
}, eY = /* @__PURE__ */ re((e, t) => {
  var r = Qc(), n = Jc(), i = M_();
  if (!Sr(r) || !Sr(n))
    return null;
  var {
    children: a,
    otherAttributes: o,
    title: s,
    desc: l
  } = e, u, c;
  return o != null && (typeof o.tabIndex == "number" ? u = o.tabIndex : u = i ? 0 : void 0, typeof o.role == "string" ? c = o.role : c = i ? "application" : void 0), /* @__PURE__ */ g.createElement(Ec, vs({}, o, {
    title: s,
    desc: l,
    role: c,
    tabIndex: u,
    width: r,
    height: n,
    style: JH,
    ref: t
  }), a);
}), tY = (e) => {
  var {
    children: t
  } = e, r = H(Bs);
  if (!r)
    return null;
  var {
    width: n,
    height: i,
    y: a,
    x: o
  } = r;
  return /* @__PURE__ */ g.createElement(Ec, {
    width: n,
    height: i,
    x: o,
    y: a
  }, t);
}, Zv = /* @__PURE__ */ re((e, t) => {
  var {
    children: r
  } = e, n = ZH(e, XH), i = ft();
  return i ? /* @__PURE__ */ g.createElement(tY, null, /* @__PURE__ */ g.createElement(Xv, {
    isPanorama: !0
  }, r)) : /* @__PURE__ */ g.createElement(eY, vs({
    ref: t
  }, n), /* @__PURE__ */ g.createElement(Xv, {
    isPanorama: !1
  }, r));
});
function rY() {
  var e = ke(), [t, r] = ee(null), n = H(kM);
  return se(() => {
    if (t != null) {
      var i = t.getBoundingClientRect(), a = i.width / t.offsetWidth;
      oe(a) && a !== n && e(fM(a));
    }
  }, [t, e, n]), r;
}
function Qv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function nY(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Qv(Object(r), !0).forEach(function(n) {
      iY(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Qv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function iY(e, t, r) {
  return (t = aY(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function aY(e) {
  var t = oY(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function oY(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function pn() {
  return pn = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, pn.apply(null, arguments);
}
var sY = () => (BF(), null);
function ys(e) {
  if (typeof e == "number")
    return e;
  if (typeof e == "string") {
    var t = parseFloat(e);
    if (!Number.isNaN(t))
      return t;
  }
  return 0;
}
var lY = /* @__PURE__ */ re((e, t) => {
  var r, n, i = Z(null), [a, o] = ee({
    containerWidth: ys((r = e.style) === null || r === void 0 ? void 0 : r.width),
    containerHeight: ys((n = e.style) === null || n === void 0 ? void 0 : n.height)
  }), s = Q((u, c) => {
    o((d) => {
      var f = Math.round(u), h = Math.round(c);
      return d.containerWidth === f && d.containerHeight === h ? d : {
        containerWidth: f,
        containerHeight: h
      };
    });
  }, []), l = Q((u) => {
    if (typeof t == "function" && t(u), u != null && typeof ResizeObserver < "u") {
      var {
        width: c,
        height: d
      } = u.getBoundingClientRect();
      s(c, d);
      var f = (p) => {
        var v = p[0];
        if (v != null) {
          var {
            width: m,
            height: y
          } = v.contentRect;
          s(m, y);
        }
      }, h = new ResizeObserver(f);
      h.observe(u), i.current = h;
    }
  }, [t, s]);
  return se(() => () => {
    var u = i.current;
    u != null && u.disconnect();
  }, [s]), /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(Ea, {
    width: a.containerWidth,
    height: a.containerHeight
  }), /* @__PURE__ */ g.createElement("div", pn({
    ref: l
  }, e)));
}), uY = /* @__PURE__ */ re((e, t) => {
  var {
    width: r,
    height: n
  } = e, [i, a] = ee({
    containerWidth: ys(r),
    containerHeight: ys(n)
  }), o = Q((l, u) => {
    a((c) => {
      var d = Math.round(l), f = Math.round(u);
      return c.containerWidth === d && c.containerHeight === f ? c : {
        containerWidth: d,
        containerHeight: f
      };
    });
  }, []), s = Q((l) => {
    if (typeof t == "function" && t(l), l != null) {
      var {
        width: u,
        height: c
      } = l.getBoundingClientRect();
      o(u, c);
    }
  }, [t, o]);
  return /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(Ea, {
    width: i.containerWidth,
    height: i.containerHeight
  }), /* @__PURE__ */ g.createElement("div", pn({
    ref: s
  }, e)));
}), cY = /* @__PURE__ */ re((e, t) => {
  var {
    width: r,
    height: n
  } = e;
  return /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(Ea, {
    width: r,
    height: n
  }), /* @__PURE__ */ g.createElement("div", pn({
    ref: t
  }, e)));
}), dY = /* @__PURE__ */ re((e, t) => {
  var {
    width: r,
    height: n
  } = e;
  return typeof r == "string" || typeof n == "string" ? /* @__PURE__ */ g.createElement(uY, pn({}, e, {
    ref: t
  })) : typeof r == "number" && typeof n == "number" ? /* @__PURE__ */ g.createElement(cY, pn({}, e, {
    width: r,
    height: n,
    ref: t
  })) : /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(Ea, {
    width: r,
    height: n
  }), /* @__PURE__ */ g.createElement("div", pn({
    ref: t
  }, e)));
});
function fY(e) {
  return e ? lY : dY;
}
var hY = /* @__PURE__ */ re((e, t) => {
  var {
    children: r,
    className: n,
    height: i,
    onClick: a,
    onContextMenu: o,
    onDoubleClick: s,
    onMouseDown: l,
    onMouseEnter: u,
    onMouseLeave: c,
    onMouseMove: d,
    onMouseUp: f,
    onTouchEnd: h,
    onTouchMove: p,
    onTouchStart: v,
    style: m,
    width: y,
    responsive: _,
    dispatchTouchEvents: O = !0
  } = e, b = Z(null), x = ke(), [w, E] = ee(null), [S, k] = ee(null), C = rY(), I = Xc(), j = (I == null ? void 0 : I.width) > 0 ? I.width : y, M = (I == null ? void 0 : I.height) > 0 ? I.height : i, $ = Q((D) => {
    C(D), typeof t == "function" && t(D), E(D), k(D), D != null && (b.current = D);
  }, [C, t, E, k]), z = Q((D) => {
    x(tx(D)), x(Ut({
      handler: a,
      reactEvent: D
    }));
  }, [x, a]), Y = Q((D) => {
    x(mc(D)), x(Ut({
      handler: u,
      reactEvent: D
    }));
  }, [x, u]), U = Q((D) => {
    x(A0()), x(Ut({
      handler: c,
      reactEvent: D
    }));
  }, [x, c]), ie = Q((D) => {
    x(mc(D)), x(Ut({
      handler: d,
      reactEvent: D
    }));
  }, [x, d]), q = Q(() => {
    x(sx());
  }, [x]), R = Q((D) => {
    x(ox(D.key));
  }, [x]), J = Q((D) => {
    x(Ut({
      handler: o,
      reactEvent: D
    }));
  }, [x, o]), ae = Q((D) => {
    x(Ut({
      handler: s,
      reactEvent: D
    }));
  }, [x, s]), be = Q((D) => {
    x(Ut({
      handler: l,
      reactEvent: D
    }));
  }, [x, l]), Be = Q((D) => {
    x(Ut({
      handler: f,
      reactEvent: D
    }));
  }, [x, f]), $t = Q((D) => {
    x(Ut({
      handler: v,
      reactEvent: D
    }));
  }, [x, v]), Lt = Q((D) => {
    O && x(ux(D)), x(Ut({
      handler: p,
      reactEvent: D
    }));
  }, [x, O, p]), Ae = Q((D) => {
    x(Ut({
      handler: h,
      reactEvent: D
    }));
  }, [x, h]), Vt = fY(_);
  return /* @__PURE__ */ g.createElement(Y0.Provider, {
    value: w
  }, /* @__PURE__ */ g.createElement(Iy.Provider, {
    value: S
  }, /* @__PURE__ */ g.createElement(Vt, {
    width: j ?? (m == null ? void 0 : m.width),
    height: M ?? (m == null ? void 0 : m.height),
    className: de("recharts-wrapper", n),
    style: nY({
      position: "relative",
      cursor: "default",
      width: j,
      height: M
    }, m),
    onClick: z,
    onContextMenu: J,
    onDoubleClick: ae,
    onFocus: q,
    onKeyDown: R,
    onMouseDown: be,
    onMouseEnter: Y,
    onMouseLeave: U,
    onMouseMove: ie,
    onMouseUp: Be,
    onTouchEnd: Ae,
    onTouchMove: Lt,
    onTouchStart: $t,
    ref: $
  }, /* @__PURE__ */ g.createElement(sY, null), r)));
}), pY = ["width", "height", "responsive", "children", "className", "style", "compact", "title", "desc"];
function mY(e, t) {
  if (e == null) return {};
  var r, n, i = vY(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function vY(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var px = /* @__PURE__ */ re((e, t) => {
  var {
    width: r,
    height: n,
    responsive: i,
    children: a,
    className: o,
    style: s,
    compact: l,
    title: u,
    desc: c
  } = e, d = mY(e, pY), f = jt(d);
  return l ? /* @__PURE__ */ g.createElement(g.Fragment, null, /* @__PURE__ */ g.createElement(Ea, {
    width: r,
    height: n
  }), /* @__PURE__ */ g.createElement(Zv, {
    otherAttributes: f,
    title: u,
    desc: c
  }, a)) : /* @__PURE__ */ g.createElement(hY, {
    className: o,
    style: s,
    width: r,
    height: n,
    responsive: i ?? !1,
    onClick: e.onClick,
    onMouseLeave: e.onMouseLeave,
    onMouseEnter: e.onMouseEnter,
    onMouseMove: e.onMouseMove,
    onMouseDown: e.onMouseDown,
    onMouseUp: e.onMouseUp,
    onContextMenu: e.onContextMenu,
    onDoubleClick: e.onDoubleClick,
    onTouchStart: e.onTouchStart,
    onTouchMove: e.onTouchMove,
    onTouchEnd: e.onTouchEnd
  }, /* @__PURE__ */ g.createElement(Zv, {
    otherAttributes: f,
    title: u,
    desc: c,
    ref: t
  }, /* @__PURE__ */ g.createElement(sV, null, a)));
});
function vc() {
  return vc = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, vc.apply(null, arguments);
}
var yY = {
  top: 5,
  right: 5,
  bottom: 5,
  left: 5
}, gY = {
  accessibilityLayer: !0,
  barCategoryGap: "10%",
  barGap: 4,
  layout: "horizontal",
  margin: yY,
  responsive: !1,
  reverseStackOrder: !1,
  stackOffset: "none",
  syncMethod: "index"
}, Df = /* @__PURE__ */ re(function(t, r) {
  var n, i = Ye(t.categoricalChartProps, gY), {
    chartName: a,
    defaultTooltipEventType: o,
    validateTooltipEventTypes: s,
    tooltipPayloadSearcher: l,
    categoricalChartProps: u
  } = t, c = {
    chartName: a,
    defaultTooltipEventType: o,
    validateTooltipEventTypes: s,
    tooltipPayloadSearcher: l,
    eventEmitter: void 0
  };
  return /* @__PURE__ */ g.createElement(dx, {
    preloadedState: {
      options: c
    },
    reduxStoreName: (n = u.id) !== null && n !== void 0 ? n : a
  }, /* @__PURE__ */ g.createElement(Ew, {
    chartData: u.data
  }), /* @__PURE__ */ g.createElement(fx, {
    layout: i.layout,
    margin: i.margin
  }), /* @__PURE__ */ g.createElement(hx, {
    baseValue: i.baseValue,
    accessibilityLayer: i.accessibilityLayer,
    barCategoryGap: i.barCategoryGap,
    maxBarSize: i.maxBarSize,
    stackOffset: i.stackOffset,
    barGap: i.barGap,
    barSize: i.barSize,
    syncId: i.syncId,
    syncMethod: i.syncMethod,
    className: i.className,
    reverseStackOrder: i.reverseStackOrder
  }), /* @__PURE__ */ g.createElement(px, vc({}, i, {
    ref: r
  })));
}), _Y = ["axis"], bY = /* @__PURE__ */ re((e, t) => /* @__PURE__ */ g.createElement(Df, {
  chartName: "LineChart",
  defaultTooltipEventType: "axis",
  validateTooltipEventTypes: _Y,
  tooltipPayloadSearcher: cl,
  categoricalChartProps: e,
  ref: t
})), wY = ["axis", "item"], xY = /* @__PURE__ */ re((e, t) => /* @__PURE__ */ g.createElement(Df, {
  chartName: "BarChart",
  defaultTooltipEventType: "axis",
  validateTooltipEventTypes: wY,
  tooltipPayloadSearcher: cl,
  categoricalChartProps: e,
  ref: t
}));
function OY(e) {
  var t = ke();
  return se(() => {
    t(KH(e));
  }, [t, e]), null;
}
var PY = ["layout"];
function yc() {
  return yc = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, yc.apply(null, arguments);
}
function EY(e, t) {
  if (e == null) return {};
  var r, n, i = AY(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (n = 0; n < a.length; n++) r = a[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
  }
  return i;
}
function AY(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var SY = {
  top: 5,
  right: 5,
  bottom: 5,
  left: 5
}, mx = {
  accessibilityLayer: !0,
  stackOffset: "none",
  barCategoryGap: "10%",
  barGap: 4,
  margin: SY,
  reverseStackOrder: !1,
  syncMethod: "index",
  layout: "radial",
  responsive: !1,
  cx: "50%",
  cy: "50%",
  innerRadius: 0,
  outerRadius: "80%"
}, jY = /* @__PURE__ */ re(function(t, r) {
  var n, i = Ye(t.categoricalChartProps, mx), {
    layout: a
  } = i, o = EY(i, PY), {
    chartName: s,
    defaultTooltipEventType: l,
    validateTooltipEventTypes: u,
    tooltipPayloadSearcher: c
  } = t, d = {
    chartName: s,
    defaultTooltipEventType: l,
    validateTooltipEventTypes: u,
    tooltipPayloadSearcher: c,
    eventEmitter: void 0
  };
  return /* @__PURE__ */ g.createElement(dx, {
    preloadedState: {
      options: d
    },
    reduxStoreName: (n = i.id) !== null && n !== void 0 ? n : s
  }, /* @__PURE__ */ g.createElement(Ew, {
    chartData: i.data
  }), /* @__PURE__ */ g.createElement(fx, {
    layout: a,
    margin: i.margin
  }), /* @__PURE__ */ g.createElement(hx, {
    baseValue: void 0,
    accessibilityLayer: i.accessibilityLayer,
    barCategoryGap: i.barCategoryGap,
    maxBarSize: i.maxBarSize,
    stackOffset: i.stackOffset,
    barGap: i.barGap,
    barSize: i.barSize,
    syncId: i.syncId,
    syncMethod: i.syncMethod,
    className: i.className,
    reverseStackOrder: i.reverseStackOrder
  }), /* @__PURE__ */ g.createElement(OY, {
    cx: i.cx,
    cy: i.cy,
    startAngle: i.startAngle,
    endAngle: i.endAngle,
    innerRadius: i.innerRadius,
    outerRadius: i.outerRadius
  }), /* @__PURE__ */ g.createElement(px, yc({}, o, {
    ref: r
  })));
});
function Jv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ey(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Jv(Object(r), !0).forEach(function(n) {
      kY(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Jv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function kY(e, t, r) {
  return (t = TY(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function TY(e) {
  var t = CY(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function CY(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var DY = ["item"], IY = ey(ey({}, mx), {}, {
  layout: "centric",
  startAngle: 0,
  endAngle: 360
}), MY = /* @__PURE__ */ re((e, t) => {
  var r = Ye(e, IY);
  return /* @__PURE__ */ g.createElement(jY, {
    chartName: "PieChart",
    defaultTooltipEventType: "item",
    validateTooltipEventTypes: DY,
    tooltipPayloadSearcher: cl,
    categoricalChartProps: r,
    ref: t
  });
}), NY = ["axis"], $Y = /* @__PURE__ */ re((e, t) => /* @__PURE__ */ g.createElement(Df, {
  chartName: "AreaChart",
  defaultTooltipEventType: "axis",
  validateTooltipEventTypes: NY,
  tooltipPayloadSearcher: cl,
  categoricalChartProps: e,
  ref: t
}));
const LY = "Charts-module__container___Pjf9A", _n = {
  container: LY
}, Pl = [
  "#2563eb",
  "#dc2626",
  "#16a34a",
  "#ea580c",
  "#7c3aed",
  "#0891b2"
], RY = Oe.forwardRef(
  ({
    data: e,
    xKey: t,
    yKey: r,
    height: n = 300,
    showGrid: i = !0,
    showTooltip: a = !0,
    showLegend: o = !0,
    colors: s = Pl,
    className: l
  }, u) => {
    const c = Array.isArray(r) ? r : [r];
    return !Array.isArray(e) || e.length === 0 ? /* @__PURE__ */ P.jsx(
      "div",
      {
        ref: u,
        className: G(_n.container, l),
        style: { height: `${n}px`, display: "flex", alignItems: "center", justifyContent: "center" },
        children: /* @__PURE__ */ P.jsx("p", { style: { color: "var(--color-muted)", textAlign: "center" }, children: "No data available" })
      }
    ) : /* @__PURE__ */ P.jsx(
      "div",
      {
        ref: u,
        className: G(_n.container, l),
        style: { height: `${n}px` },
        children: /* @__PURE__ */ P.jsx(zs, { width: "100%", height: "100%", children: /* @__PURE__ */ P.jsxs(bY, { data: e, margin: { top: 5, right: 30, left: 0, bottom: 5 }, children: [
          i && /* @__PURE__ */ P.jsx(bl, { strokeDasharray: "3 3" }),
          /* @__PURE__ */ P.jsx(xl, { dataKey: t }),
          /* @__PURE__ */ P.jsx(Ol, {}),
          a && /* @__PURE__ */ P.jsx(dl, {}),
          o && /* @__PURE__ */ P.jsx(Sa, {}),
          c.map((d, f) => /* @__PURE__ */ P.jsx(
            Bw,
            {
              type: "monotone",
              dataKey: d,
              stroke: s[f % s.length],
              dot: !1
            },
            d
          ))
        ] }) })
      }
    );
  }
);
RY.displayName = "LineChart";
const BY = Oe.forwardRef(
  ({
    data: e,
    xKey: t,
    yKey: r,
    height: n = 300,
    showGrid: i = !0,
    showTooltip: a = !0,
    showLegend: o = !0,
    colors: s = Pl,
    className: l
  }, u) => {
    const c = Array.isArray(r) ? r : [r];
    return !Array.isArray(e) || e.length === 0 ? /* @__PURE__ */ P.jsx(
      "div",
      {
        ref: u,
        className: G(_n.container, l),
        style: { height: `${n}px`, display: "flex", alignItems: "center", justifyContent: "center" },
        children: /* @__PURE__ */ P.jsx("p", { style: { color: "var(--color-muted)", textAlign: "center" }, children: "No data available" })
      }
    ) : /* @__PURE__ */ P.jsx(
      "div",
      {
        ref: u,
        className: G(_n.container, l),
        style: { height: `${n}px` },
        children: /* @__PURE__ */ P.jsx(zs, { width: "100%", height: "100%", children: /* @__PURE__ */ P.jsxs(xY, { data: e, margin: { top: 5, right: 30, left: 0, bottom: 5 }, children: [
          i && /* @__PURE__ */ P.jsx(bl, { strokeDasharray: "3 3" }),
          /* @__PURE__ */ P.jsx(xl, { dataKey: t }),
          /* @__PURE__ */ P.jsx(Ol, {}),
          a && /* @__PURE__ */ P.jsx(dl, {}),
          o && /* @__PURE__ */ P.jsx(Sa, {}),
          c.map((d, f) => /* @__PURE__ */ P.jsx(
            Jw,
            {
              dataKey: d,
              fill: s[f % s.length]
            },
            d
          ))
        ] }) })
      }
    );
  }
);
BY.displayName = "BarChart";
const zY = Oe.forwardRef(
  ({
    data: e,
    dataKey: t,
    nameKey: r,
    height: n = 300,
    showTooltip: i = !0,
    showLegend: a = !0,
    colors: o = Pl,
    className: s
  }, l) => !Array.isArray(e) || e.length === 0 ? /* @__PURE__ */ P.jsx(
    "div",
    {
      ref: l,
      className: G(_n.container, s),
      style: { height: `${n}px`, display: "flex", alignItems: "center", justifyContent: "center" },
      children: /* @__PURE__ */ P.jsx("p", { style: { color: "var(--color-muted)", textAlign: "center" }, children: "No data available" })
    }
  ) : /* @__PURE__ */ P.jsx(
    "div",
    {
      ref: l,
      className: G(_n.container, s),
      style: { height: `${n}px` },
      children: /* @__PURE__ */ P.jsx(zs, { width: "100%", height: "100%", children: /* @__PURE__ */ P.jsxs(MY, { margin: { top: 5, right: 30, left: 0, bottom: 5 }, children: [
        /* @__PURE__ */ P.jsx(
          ww,
          {
            data: e,
            dataKey: t,
            nameKey: r,
            cx: "50%",
            cy: "50%",
            outerRadius: 80,
            children: e.map((u, c) => /* @__PURE__ */ P.jsx(Fa, { fill: o[c % o.length] }, `cell-${c}`))
          }
        ),
        i && /* @__PURE__ */ P.jsx(dl, {}),
        a && /* @__PURE__ */ P.jsx(Sa, {})
      ] }) })
    }
  )
);
zY.displayName = "PieChart";
const FY = Oe.forwardRef(
  ({
    data: e,
    xKey: t,
    yKey: r,
    height: n = 300,
    showGrid: i = !0,
    showTooltip: a = !0,
    showLegend: o = !0,
    colors: s = Pl,
    className: l
  }, u) => {
    const c = Array.isArray(r) ? r : [r];
    return !Array.isArray(e) || e.length === 0 ? /* @__PURE__ */ P.jsx(
      "div",
      {
        ref: u,
        className: G(_n.container, l),
        style: { height: `${n}px`, display: "flex", alignItems: "center", justifyContent: "center" },
        children: /* @__PURE__ */ P.jsx("p", { style: { color: "var(--color-muted)", textAlign: "center" }, children: "No data available" })
      }
    ) : /* @__PURE__ */ P.jsx(
      "div",
      {
        ref: u,
        className: G(_n.container, l),
        style: { height: `${n}px` },
        children: /* @__PURE__ */ P.jsx(zs, { width: "100%", height: "100%", children: /* @__PURE__ */ P.jsxs($Y, { data: e, margin: { top: 5, right: 30, left: 0, bottom: 5 }, children: [
          i && /* @__PURE__ */ P.jsx(bl, { strokeDasharray: "3 3" }),
          /* @__PURE__ */ P.jsx(xl, { dataKey: t }),
          /* @__PURE__ */ P.jsx(Ol, {}),
          a && /* @__PURE__ */ P.jsx(dl, {}),
          o && /* @__PURE__ */ P.jsx(Sa, {}),
          c.map((d, f) => /* @__PURE__ */ P.jsx(
            Uw,
            {
              type: "monotone",
              dataKey: d,
              fill: s[f % s.length],
              stroke: s[f % s.length],
              fillOpacity: 0.6
            },
            d
          ))
        ] }) })
      }
    );
  }
);
FY.displayName = "AreaChart";
export {
  h5 as Accordion,
  v5 as AccordionContent,
  p5 as AccordionItem,
  m5 as AccordionTrigger,
  t5 as Alert,
  n5 as AlertDescription,
  r5 as AlertTitle,
  FY as AreaChart,
  sj as Autocomplete,
  e5 as Badge,
  BY as BarChart,
  cn as Button,
  DO as Card,
  MO as CardBody,
  NO as CardFooter,
  IO as CardHeader,
  ZY as Checkbox,
  dC as DataTable,
  OT as DatePicker,
  BT as Drawer,
  ZA as Flex,
  zS as Form,
  KS as FormControl,
  GS as FormDescription,
  VS as FormError,
  y5 as FormField,
  WS as FormLabel,
  o5 as Grid,
  s5 as GridItem,
  u1 as Heading,
  _c as Input,
  f1 as Label,
  RY as LineChart,
  YY as Modal,
  qY as ModalBody,
  XY as ModalFooter,
  UY as ModalHeader,
  zY as PieChart,
  DS as Popover,
  OP as Radio,
  QY as RadioGroup,
  C1 as Select,
  l5 as Stack,
  JT as Step,
  ZT as Stepper,
  JY as Switch,
  u5 as Tabs,
  f5 as TabsContent,
  c5 as TabsList,
  d5 as TabsTrigger,
  d1 as Text,
  GY as ThemeProvider,
  a5 as ToastProvider,
  PS as Tooltip,
  FS as useFormContext,
  QT as useStepper,
  HY as useTheme,
  i5 as useToast
};
//# sourceMappingURL=ui-kit.es.js.map
