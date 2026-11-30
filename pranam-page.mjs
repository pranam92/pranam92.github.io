var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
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

// node_modules/react/cjs/react-jsx-runtime.production.js
var require_react_jsx_runtime_production = __commonJS({
  "node_modules/react/cjs/react-jsx-runtime.production.js"(exports) {
    "use strict";
    var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element");
    var REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment");
    function jsxProd(type, config, maybeKey) {
      var key = null;
      void 0 !== maybeKey && (key = "" + maybeKey);
      void 0 !== config.key && (key = "" + config.key);
      if ("key" in config) {
        maybeKey = {};
        for (var propName in config)
          "key" !== propName && (maybeKey[propName] = config[propName]);
      } else maybeKey = config;
      config = maybeKey.ref;
      return {
        $$typeof: REACT_ELEMENT_TYPE,
        type,
        key,
        ref: void 0 !== config ? config : null,
        props: maybeKey
      };
    }
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsx = jsxProd;
    exports.jsxs = jsxProd;
  }
});

// node_modules/react/cjs/react.production.js
var require_react_production = __commonJS({
  "node_modules/react/cjs/react.production.js"(exports) {
    "use strict";
    var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element");
    var REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal");
    var REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment");
    var REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode");
    var REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler");
    var REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer");
    var REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context");
    var REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref");
    var REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense");
    var REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo");
    var REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy");
    var REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity");
    var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
    function getIteratorFn(maybeIterable) {
      if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
      maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
      return "function" === typeof maybeIterable ? maybeIterable : null;
    }
    var ReactNoopUpdateQueue = {
      isMounted: function() {
        return false;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    };
    var assign = Object.assign;
    var emptyObject = {};
    function Component(props, context, updater) {
      this.props = props;
      this.context = context;
      this.refs = emptyObject;
      this.updater = updater || ReactNoopUpdateQueue;
    }
    Component.prototype.isReactComponent = {};
    Component.prototype.setState = function(partialState, callback) {
      if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, partialState, callback, "setState");
    };
    Component.prototype.forceUpdate = function(callback) {
      this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
    };
    function ComponentDummy() {
    }
    ComponentDummy.prototype = Component.prototype;
    function PureComponent(props, context, updater) {
      this.props = props;
      this.context = context;
      this.refs = emptyObject;
      this.updater = updater || ReactNoopUpdateQueue;
    }
    var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
    pureComponentPrototype.constructor = PureComponent;
    assign(pureComponentPrototype, Component.prototype);
    pureComponentPrototype.isPureReactComponent = true;
    var isArrayImpl = Array.isArray;
    function noop() {
    }
    var ReactSharedInternals = { H: null, A: null, T: null, S: null };
    var hasOwnProperty = Object.prototype.hasOwnProperty;
    function ReactElement(type, key, props) {
      var refProp = props.ref;
      return {
        $$typeof: REACT_ELEMENT_TYPE,
        type,
        key,
        ref: void 0 !== refProp ? refProp : null,
        props
      };
    }
    function cloneAndReplaceKey(oldElement, newKey) {
      return ReactElement(oldElement.type, newKey, oldElement.props);
    }
    function isValidElement(object) {
      return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    function escape(key) {
      var escaperLookup = { "=": "=0", ":": "=2" };
      return "$" + key.replace(/[=:]/g, function(match) {
        return escaperLookup[match];
      });
    }
    var userProvidedKeyEscapeRegex = /\/+/g;
    function getElementKey(element, index) {
      return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
    }
    function resolveThenable(thenable) {
      switch (thenable.status) {
        case "fulfilled":
          return thenable.value;
        case "rejected":
          throw thenable.reason;
        default:
          switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(
            function(fulfilledValue) {
              "pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
            },
            function(error) {
              "pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
            }
          )), thenable.status) {
            case "fulfilled":
              return thenable.value;
            case "rejected":
              throw thenable.reason;
          }
      }
      throw thenable;
    }
    function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
      var type = typeof children;
      if ("undefined" === type || "boolean" === type) children = null;
      var invokeCallback = false;
      if (null === children) invokeCallback = true;
      else
        switch (type) {
          case "bigint":
          case "string":
          case "number":
            invokeCallback = true;
            break;
          case "object":
            switch (children.$$typeof) {
              case REACT_ELEMENT_TYPE:
              case REACT_PORTAL_TYPE:
                invokeCallback = true;
                break;
              case REACT_LAZY_TYPE:
                return invokeCallback = children._init, mapIntoArray(
                  invokeCallback(children._payload),
                  array,
                  escapedPrefix,
                  nameSoFar,
                  callback
                );
            }
        }
      if (invokeCallback)
        return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
          return c;
        })) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(
          callback,
          escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(
            userProvidedKeyEscapeRegex,
            "$&/"
          ) + "/") + invokeCallback
        )), array.push(callback)), 1;
      invokeCallback = 0;
      var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
      if (isArrayImpl(children))
        for (var i = 0; i < children.length; i++)
          nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(
            nameSoFar,
            array,
            escapedPrefix,
            type,
            callback
          );
      else if (i = getIteratorFn(children), "function" === typeof i)
        for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done; )
          nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(
            nameSoFar,
            array,
            escapedPrefix,
            type,
            callback
          );
      else if ("object" === type) {
        if ("function" === typeof children.then)
          return mapIntoArray(
            resolveThenable(children),
            array,
            escapedPrefix,
            nameSoFar,
            callback
          );
        array = String(children);
        throw Error(
          "Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead."
        );
      }
      return invokeCallback;
    }
    function mapChildren(children, func, context) {
      if (null == children) return children;
      var result = [], count = 0;
      mapIntoArray(children, result, "", "", function(child) {
        return func.call(context, child, count++);
      });
      return result;
    }
    function lazyInitializer(payload) {
      if (-1 === payload._status) {
        var ctor = payload._result;
        ctor = ctor();
        ctor.then(
          function(moduleObject) {
            if (0 === payload._status || -1 === payload._status)
              payload._status = 1, payload._result = moduleObject;
          },
          function(error) {
            if (0 === payload._status || -1 === payload._status)
              payload._status = 2, payload._result = error;
          }
        );
        -1 === payload._status && (payload._status = 0, payload._result = ctor);
      }
      if (1 === payload._status) return payload._result.default;
      throw payload._result;
    }
    var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
      if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
        var event = new window.ErrorEvent("error", {
          bubbles: true,
          cancelable: true,
          message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
          error
        });
        if (!window.dispatchEvent(event)) return;
      } else if ("object" === typeof process && "function" === typeof process.emit) {
        process.emit("uncaughtException", error);
        return;
      }
      console.error(error);
    };
    var Children = {
      map: mapChildren,
      forEach: function(children, forEachFunc, forEachContext) {
        mapChildren(
          children,
          function() {
            forEachFunc.apply(this, arguments);
          },
          forEachContext
        );
      },
      count: function(children) {
        var n = 0;
        mapChildren(children, function() {
          n++;
        });
        return n;
      },
      toArray: function(children) {
        return mapChildren(children, function(child) {
          return child;
        }) || [];
      },
      only: function(children) {
        if (!isValidElement(children))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return children;
      }
    };
    exports.Activity = REACT_ACTIVITY_TYPE;
    exports.Children = Children;
    exports.Component = Component;
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.Profiler = REACT_PROFILER_TYPE;
    exports.PureComponent = PureComponent;
    exports.StrictMode = REACT_STRICT_MODE_TYPE;
    exports.Suspense = REACT_SUSPENSE_TYPE;
    exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
    exports.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(size) {
        return ReactSharedInternals.H.useMemoCache(size);
      }
    };
    exports.cache = function(fn) {
      return function() {
        return fn.apply(null, arguments);
      };
    };
    exports.cacheSignal = function() {
      return null;
    };
    exports.cloneElement = function(element, config, children) {
      if (null === element || void 0 === element)
        throw Error(
          "The argument must be a React element, but you passed " + element + "."
        );
      var props = assign({}, element.props), key = element.key;
      if (null != config)
        for (propName in void 0 !== config.key && (key = "" + config.key), config)
          !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
      var propName = arguments.length - 2;
      if (1 === propName) props.children = children;
      else if (1 < propName) {
        for (var childArray = Array(propName), i = 0; i < propName; i++)
          childArray[i] = arguments[i + 2];
        props.children = childArray;
      }
      return ReactElement(element.type, key, props);
    };
    exports.createContext = function(defaultValue) {
      defaultValue = {
        $$typeof: REACT_CONTEXT_TYPE,
        _currentValue: defaultValue,
        _currentValue2: defaultValue,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      };
      defaultValue.Provider = defaultValue;
      defaultValue.Consumer = {
        $$typeof: REACT_CONSUMER_TYPE,
        _context: defaultValue
      };
      return defaultValue;
    };
    exports.createElement = function(type, config, children) {
      var propName, props = {}, key = null;
      if (null != config)
        for (propName in void 0 !== config.key && (key = "" + config.key), config)
          hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
      var childrenLength = arguments.length - 2;
      if (1 === childrenLength) props.children = children;
      else if (1 < childrenLength) {
        for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++)
          childArray[i] = arguments[i + 2];
        props.children = childArray;
      }
      if (type && type.defaultProps)
        for (propName in childrenLength = type.defaultProps, childrenLength)
          void 0 === props[propName] && (props[propName] = childrenLength[propName]);
      return ReactElement(type, key, props);
    };
    exports.createRef = function() {
      return { current: null };
    };
    exports.forwardRef = function(render) {
      return { $$typeof: REACT_FORWARD_REF_TYPE, render };
    };
    exports.isValidElement = isValidElement;
    exports.lazy = function(ctor) {
      return {
        $$typeof: REACT_LAZY_TYPE,
        _payload: { _status: -1, _result: ctor },
        _init: lazyInitializer
      };
    };
    exports.memo = function(type, compare) {
      return {
        $$typeof: REACT_MEMO_TYPE,
        type,
        compare: void 0 === compare ? null : compare
      };
    };
    exports.startTransition = function(scope) {
      var prevTransition = ReactSharedInternals.T, currentTransition = {};
      ReactSharedInternals.T = currentTransition;
      try {
        var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
        null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
        "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
      } catch (error) {
        reportGlobalError(error);
      } finally {
        null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
      }
    };
    exports.unstable_useCacheRefresh = function() {
      return ReactSharedInternals.H.useCacheRefresh();
    };
    exports.use = function(usable) {
      return ReactSharedInternals.H.use(usable);
    };
    exports.useActionState = function(action, initialState, permalink) {
      return ReactSharedInternals.H.useActionState(action, initialState, permalink);
    };
    exports.useCallback = function(callback, deps) {
      return ReactSharedInternals.H.useCallback(callback, deps);
    };
    exports.useContext = function(Context) {
      return ReactSharedInternals.H.useContext(Context);
    };
    exports.useDebugValue = function() {
    };
    exports.useDeferredValue = function(value, initialValue) {
      return ReactSharedInternals.H.useDeferredValue(value, initialValue);
    };
    exports.useEffect = function(create, deps) {
      return ReactSharedInternals.H.useEffect(create, deps);
    };
    exports.useEffectEvent = function(callback) {
      return ReactSharedInternals.H.useEffectEvent(callback);
    };
    exports.useId = function() {
      return ReactSharedInternals.H.useId();
    };
    exports.useImperativeHandle = function(ref, create, deps) {
      return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
    };
    exports.useInsertionEffect = function(create, deps) {
      return ReactSharedInternals.H.useInsertionEffect(create, deps);
    };
    exports.useLayoutEffect = function(create, deps) {
      return ReactSharedInternals.H.useLayoutEffect(create, deps);
    };
    exports.useMemo = function(create, deps) {
      return ReactSharedInternals.H.useMemo(create, deps);
    };
    exports.useOptimistic = function(passthrough, reducer) {
      return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
    };
    exports.useReducer = function(reducer, initialArg, init) {
      return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
    };
    exports.useRef = function(initialValue) {
      return ReactSharedInternals.H.useRef(initialValue);
    };
    exports.useState = function(initialState) {
      return ReactSharedInternals.H.useState(initialState);
    };
    exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
      return ReactSharedInternals.H.useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot
      );
    };
    exports.useTransition = function() {
      return ReactSharedInternals.H.useTransition();
    };
    exports.version = "19.2.6";
  }
});

// node_modules/react/cjs/react.development.js
var require_react_development = __commonJS({
  "node_modules/react/cjs/react.development.js"(exports, module) {
    "use strict";
    "production" !== process.env.NODE_ENV && (function() {
      function defineDeprecationWarning(methodName, info) {
        Object.defineProperty(Component.prototype, methodName, {
          get: function() {
            console.warn(
              "%s(...) is deprecated in plain JavaScript React classes. %s",
              info[0],
              info[1]
            );
          }
        });
      }
      function getIteratorFn(maybeIterable) {
        if (null === maybeIterable || "object" !== typeof maybeIterable)
          return null;
        maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
        return "function" === typeof maybeIterable ? maybeIterable : null;
      }
      function warnNoop(publicInstance, callerName) {
        publicInstance = (publicInstance = publicInstance.constructor) && (publicInstance.displayName || publicInstance.name) || "ReactClass";
        var warningKey = publicInstance + "." + callerName;
        didWarnStateUpdateForUnmountedComponent[warningKey] || (console.error(
          "Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.",
          callerName,
          publicInstance
        ), didWarnStateUpdateForUnmountedComponent[warningKey] = true);
      }
      function Component(props, context, updater) {
        this.props = props;
        this.context = context;
        this.refs = emptyObject;
        this.updater = updater || ReactNoopUpdateQueue;
      }
      function ComponentDummy() {
      }
      function PureComponent(props, context, updater) {
        this.props = props;
        this.context = context;
        this.refs = emptyObject;
        this.updater = updater || ReactNoopUpdateQueue;
      }
      function noop() {
      }
      function testStringCoercion(value) {
        return "" + value;
      }
      function checkKeyStringCoercion(value) {
        try {
          testStringCoercion(value);
          var JSCompiler_inline_result = false;
        } catch (e) {
          JSCompiler_inline_result = true;
        }
        if (JSCompiler_inline_result) {
          JSCompiler_inline_result = console;
          var JSCompiler_temp_const = JSCompiler_inline_result.error;
          var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
          JSCompiler_temp_const.call(
            JSCompiler_inline_result,
            "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
            JSCompiler_inline_result$jscomp$0
          );
          return testStringCoercion(value);
        }
      }
      function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type)
          return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch (type) {
          case REACT_FRAGMENT_TYPE:
            return "Fragment";
          case REACT_PROFILER_TYPE:
            return "Profiler";
          case REACT_STRICT_MODE_TYPE:
            return "StrictMode";
          case REACT_SUSPENSE_TYPE:
            return "Suspense";
          case REACT_SUSPENSE_LIST_TYPE:
            return "SuspenseList";
          case REACT_ACTIVITY_TYPE:
            return "Activity";
        }
        if ("object" === typeof type)
          switch ("number" === typeof type.tag && console.error(
            "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
          ), type.$$typeof) {
            case REACT_PORTAL_TYPE:
              return "Portal";
            case REACT_CONTEXT_TYPE:
              return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
              return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
              var innerType = type.render;
              type = type.displayName;
              type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
              return type;
            case REACT_MEMO_TYPE:
              return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
              innerType = type._payload;
              type = type._init;
              try {
                return getComponentNameFromType(type(innerType));
              } catch (x) {
              }
          }
        return null;
      }
      function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE)
          return "<...>";
        try {
          var name = getComponentNameFromType(type);
          return name ? "<" + name + ">" : "<...>";
        } catch (x) {
          return "<...>";
        }
      }
      function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
      }
      function UnknownOwner() {
        return Error("react-stack-top-frame");
      }
      function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
          var getter = Object.getOwnPropertyDescriptor(config, "key").get;
          if (getter && getter.isReactWarning) return false;
        }
        return void 0 !== config.key;
      }
      function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
          specialPropKeyWarningShown || (specialPropKeyWarningShown = true, console.error(
            "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
            displayName
          ));
        }
        warnAboutAccessingKey.isReactWarning = true;
        Object.defineProperty(props, "key", {
          get: warnAboutAccessingKey,
          configurable: true
        });
      }
      function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = true, console.error(
          "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
        ));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
      }
      function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
          $$typeof: REACT_ELEMENT_TYPE,
          type,
          key,
          props,
          _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
          enumerable: false,
          get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", { enumerable: false, value: null });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: null
        });
        Object.defineProperty(type, "_debugStack", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
      }
      function cloneAndReplaceKey(oldElement, newKey) {
        newKey = ReactElement(
          oldElement.type,
          newKey,
          oldElement.props,
          oldElement._owner,
          oldElement._debugStack,
          oldElement._debugTask
        );
        oldElement._store && (newKey._store.validated = oldElement._store.validated);
        return newKey;
      }
      function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
      }
      function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
      }
      function escape(key) {
        var escaperLookup = { "=": "=0", ":": "=2" };
        return "$" + key.replace(/[=:]/g, function(match) {
          return escaperLookup[match];
        });
      }
      function getElementKey(element, index) {
        return "object" === typeof element && null !== element && null != element.key ? (checkKeyStringCoercion(element.key), escape("" + element.key)) : index.toString(36);
      }
      function resolveThenable(thenable) {
        switch (thenable.status) {
          case "fulfilled":
            return thenable.value;
          case "rejected":
            throw thenable.reason;
          default:
            switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(
              function(fulfilledValue) {
                "pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
              },
              function(error) {
                "pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
              }
            )), thenable.status) {
              case "fulfilled":
                return thenable.value;
              case "rejected":
                throw thenable.reason;
            }
        }
        throw thenable;
      }
      function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
        var type = typeof children;
        if ("undefined" === type || "boolean" === type) children = null;
        var invokeCallback = false;
        if (null === children) invokeCallback = true;
        else
          switch (type) {
            case "bigint":
            case "string":
            case "number":
              invokeCallback = true;
              break;
            case "object":
              switch (children.$$typeof) {
                case REACT_ELEMENT_TYPE:
                case REACT_PORTAL_TYPE:
                  invokeCallback = true;
                  break;
                case REACT_LAZY_TYPE:
                  return invokeCallback = children._init, mapIntoArray(
                    invokeCallback(children._payload),
                    array,
                    escapedPrefix,
                    nameSoFar,
                    callback
                  );
              }
          }
        if (invokeCallback) {
          invokeCallback = children;
          callback = callback(invokeCallback);
          var childKey = "" === nameSoFar ? "." + getElementKey(invokeCallback, 0) : nameSoFar;
          isArrayImpl(callback) ? (escapedPrefix = "", null != childKey && (escapedPrefix = childKey.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
            return c;
          })) : null != callback && (isValidElement(callback) && (null != callback.key && (invokeCallback && invokeCallback.key === callback.key || checkKeyStringCoercion(callback.key)), escapedPrefix = cloneAndReplaceKey(
            callback,
            escapedPrefix + (null == callback.key || invokeCallback && invokeCallback.key === callback.key ? "" : ("" + callback.key).replace(
              userProvidedKeyEscapeRegex,
              "$&/"
            ) + "/") + childKey
          ), "" !== nameSoFar && null != invokeCallback && isValidElement(invokeCallback) && null == invokeCallback.key && invokeCallback._store && !invokeCallback._store.validated && (escapedPrefix._store.validated = 2), callback = escapedPrefix), array.push(callback));
          return 1;
        }
        invokeCallback = 0;
        childKey = "" === nameSoFar ? "." : nameSoFar + ":";
        if (isArrayImpl(children))
          for (var i = 0; i < children.length; i++)
            nameSoFar = children[i], type = childKey + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(
              nameSoFar,
              array,
              escapedPrefix,
              type,
              callback
            );
        else if (i = getIteratorFn(children), "function" === typeof i)
          for (i === children.entries && (didWarnAboutMaps || console.warn(
            "Using Maps as children is not supported. Use an array of keyed ReactElements instead."
          ), didWarnAboutMaps = true), children = i.call(children), i = 0; !(nameSoFar = children.next()).done; )
            nameSoFar = nameSoFar.value, type = childKey + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(
              nameSoFar,
              array,
              escapedPrefix,
              type,
              callback
            );
        else if ("object" === type) {
          if ("function" === typeof children.then)
            return mapIntoArray(
              resolveThenable(children),
              array,
              escapedPrefix,
              nameSoFar,
              callback
            );
          array = String(children);
          throw Error(
            "Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead."
          );
        }
        return invokeCallback;
      }
      function mapChildren(children, func, context) {
        if (null == children) return children;
        var result = [], count = 0;
        mapIntoArray(children, result, "", "", function(child) {
          return func.call(context, child, count++);
        });
        return result;
      }
      function lazyInitializer(payload) {
        if (-1 === payload._status) {
          var ioInfo = payload._ioInfo;
          null != ioInfo && (ioInfo.start = ioInfo.end = performance.now());
          ioInfo = payload._result;
          var thenable = ioInfo();
          thenable.then(
            function(moduleObject) {
              if (0 === payload._status || -1 === payload._status) {
                payload._status = 1;
                payload._result = moduleObject;
                var _ioInfo = payload._ioInfo;
                null != _ioInfo && (_ioInfo.end = performance.now());
                void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
              }
            },
            function(error) {
              if (0 === payload._status || -1 === payload._status) {
                payload._status = 2;
                payload._result = error;
                var _ioInfo2 = payload._ioInfo;
                null != _ioInfo2 && (_ioInfo2.end = performance.now());
                void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
              }
            }
          );
          ioInfo = payload._ioInfo;
          if (null != ioInfo) {
            ioInfo.value = thenable;
            var displayName = thenable.displayName;
            "string" === typeof displayName && (ioInfo.name = displayName);
          }
          -1 === payload._status && (payload._status = 0, payload._result = thenable);
        }
        if (1 === payload._status)
          return ioInfo = payload._result, void 0 === ioInfo && console.error(
            "lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?",
            ioInfo
          ), "default" in ioInfo || console.error(
            "lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))",
            ioInfo
          ), ioInfo.default;
        throw payload._result;
      }
      function resolveDispatcher() {
        var dispatcher = ReactSharedInternals.H;
        null === dispatcher && console.error(
          "Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."
        );
        return dispatcher;
      }
      function releaseAsyncTransition() {
        ReactSharedInternals.asyncTransitions--;
      }
      function enqueueTask(task) {
        if (null === enqueueTaskImpl)
          try {
            var requireString = ("require" + Math.random()).slice(0, 7);
            enqueueTaskImpl = (module && module[requireString]).call(
              module,
              "timers"
            ).setImmediate;
          } catch (_err) {
            enqueueTaskImpl = function(callback) {
              false === didWarnAboutMessageChannel && (didWarnAboutMessageChannel = true, "undefined" === typeof MessageChannel && console.error(
                "This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."
              ));
              var channel = new MessageChannel();
              channel.port1.onmessage = callback;
              channel.port2.postMessage(void 0);
            };
          }
        return enqueueTaskImpl(task);
      }
      function aggregateErrors(errors) {
        return 1 < errors.length && "function" === typeof AggregateError ? new AggregateError(errors) : errors[0];
      }
      function popActScope(prevActQueue, prevActScopeDepth) {
        prevActScopeDepth !== actScopeDepth - 1 && console.error(
          "You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "
        );
        actScopeDepth = prevActScopeDepth;
      }
      function recursivelyFlushAsyncActWork(returnValue, resolve, reject) {
        var queue = ReactSharedInternals.actQueue;
        if (null !== queue)
          if (0 !== queue.length)
            try {
              flushActQueue(queue);
              enqueueTask(function() {
                return recursivelyFlushAsyncActWork(returnValue, resolve, reject);
              });
              return;
            } catch (error) {
              ReactSharedInternals.thrownErrors.push(error);
            }
          else ReactSharedInternals.actQueue = null;
        0 < ReactSharedInternals.thrownErrors.length ? (queue = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, reject(queue)) : resolve(returnValue);
      }
      function flushActQueue(queue) {
        if (!isFlushing) {
          isFlushing = true;
          var i = 0;
          try {
            for (; i < queue.length; i++) {
              var callback = queue[i];
              do {
                ReactSharedInternals.didUsePromise = false;
                var continuation = callback(false);
                if (null !== continuation) {
                  if (ReactSharedInternals.didUsePromise) {
                    queue[i] = callback;
                    queue.splice(0, i);
                    return;
                  }
                  callback = continuation;
                } else break;
              } while (1);
            }
            queue.length = 0;
          } catch (error) {
            queue.splice(0, i + 1), ReactSharedInternals.thrownErrors.push(error);
          } finally {
            isFlushing = false;
          }
        }
      }
      "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
      var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = /* @__PURE__ */ Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo"), REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator, didWarnStateUpdateForUnmountedComponent = {}, ReactNoopUpdateQueue = {
        isMounted: function() {
          return false;
        },
        enqueueForceUpdate: function(publicInstance) {
          warnNoop(publicInstance, "forceUpdate");
        },
        enqueueReplaceState: function(publicInstance) {
          warnNoop(publicInstance, "replaceState");
        },
        enqueueSetState: function(publicInstance) {
          warnNoop(publicInstance, "setState");
        }
      }, assign = Object.assign, emptyObject = {};
      Object.freeze(emptyObject);
      Component.prototype.isReactComponent = {};
      Component.prototype.setState = function(partialState, callback) {
        if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState)
          throw Error(
            "takes an object of state variables to update or a function which returns an object of state variables."
          );
        this.updater.enqueueSetState(this, partialState, callback, "setState");
      };
      Component.prototype.forceUpdate = function(callback) {
        this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
      };
      var deprecatedAPIs = {
        isMounted: [
          "isMounted",
          "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."
        ],
        replaceState: [
          "replaceState",
          "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."
        ]
      };
      for (fnName in deprecatedAPIs)
        deprecatedAPIs.hasOwnProperty(fnName) && defineDeprecationWarning(fnName, deprecatedAPIs[fnName]);
      ComponentDummy.prototype = Component.prototype;
      deprecatedAPIs = PureComponent.prototype = new ComponentDummy();
      deprecatedAPIs.constructor = PureComponent;
      assign(deprecatedAPIs, Component.prototype);
      deprecatedAPIs.isPureReactComponent = true;
      var isArrayImpl = Array.isArray, REACT_CLIENT_REFERENCE = /* @__PURE__ */ Symbol.for("react.client.reference"), ReactSharedInternals = {
        H: null,
        A: null,
        T: null,
        S: null,
        actQueue: null,
        asyncTransitions: 0,
        isBatchingLegacy: false,
        didScheduleLegacyUpdate: false,
        didUsePromise: false,
        thrownErrors: [],
        getCurrentStack: null,
        recentlyCreatedOwnerStacks: 0
      }, hasOwnProperty = Object.prototype.hasOwnProperty, createTask = console.createTask ? console.createTask : function() {
        return null;
      };
      deprecatedAPIs = {
        react_stack_bottom_frame: function(callStackForError) {
          return callStackForError();
        }
      };
      var specialPropKeyWarningShown, didWarnAboutOldJSXRuntime;
      var didWarnAboutElementRef = {};
      var unknownOwnerDebugStack = deprecatedAPIs.react_stack_bottom_frame.bind(
        deprecatedAPIs,
        UnknownOwner
      )();
      var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
      var didWarnAboutMaps = false, userProvidedKeyEscapeRegex = /\/+/g, reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
        if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
          var event = new window.ErrorEvent("error", {
            bubbles: true,
            cancelable: true,
            message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
            error
          });
          if (!window.dispatchEvent(event)) return;
        } else if ("object" === typeof process && "function" === typeof process.emit) {
          process.emit("uncaughtException", error);
          return;
        }
        console.error(error);
      }, didWarnAboutMessageChannel = false, enqueueTaskImpl = null, actScopeDepth = 0, didWarnNoAwaitAct = false, isFlushing = false, queueSeveralMicrotasks = "function" === typeof queueMicrotask ? function(callback) {
        queueMicrotask(function() {
          return queueMicrotask(callback);
        });
      } : enqueueTask;
      deprecatedAPIs = Object.freeze({
        __proto__: null,
        c: function(size) {
          return resolveDispatcher().useMemoCache(size);
        }
      });
      var fnName = {
        map: mapChildren,
        forEach: function(children, forEachFunc, forEachContext) {
          mapChildren(
            children,
            function() {
              forEachFunc.apply(this, arguments);
            },
            forEachContext
          );
        },
        count: function(children) {
          var n = 0;
          mapChildren(children, function() {
            n++;
          });
          return n;
        },
        toArray: function(children) {
          return mapChildren(children, function(child) {
            return child;
          }) || [];
        },
        only: function(children) {
          if (!isValidElement(children))
            throw Error(
              "React.Children.only expected to receive a single React element child."
            );
          return children;
        }
      };
      exports.Activity = REACT_ACTIVITY_TYPE;
      exports.Children = fnName;
      exports.Component = Component;
      exports.Fragment = REACT_FRAGMENT_TYPE;
      exports.Profiler = REACT_PROFILER_TYPE;
      exports.PureComponent = PureComponent;
      exports.StrictMode = REACT_STRICT_MODE_TYPE;
      exports.Suspense = REACT_SUSPENSE_TYPE;
      exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
      exports.__COMPILER_RUNTIME = deprecatedAPIs;
      exports.act = function(callback) {
        var prevActQueue = ReactSharedInternals.actQueue, prevActScopeDepth = actScopeDepth;
        actScopeDepth++;
        var queue = ReactSharedInternals.actQueue = null !== prevActQueue ? prevActQueue : [], didAwaitActCall = false;
        try {
          var result = callback();
        } catch (error) {
          ReactSharedInternals.thrownErrors.push(error);
        }
        if (0 < ReactSharedInternals.thrownErrors.length)
          throw popActScope(prevActQueue, prevActScopeDepth), callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
        if (null !== result && "object" === typeof result && "function" === typeof result.then) {
          var thenable = result;
          queueSeveralMicrotasks(function() {
            didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = true, console.error(
              "You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"
            ));
          });
          return {
            then: function(resolve, reject) {
              didAwaitActCall = true;
              thenable.then(
                function(returnValue) {
                  popActScope(prevActQueue, prevActScopeDepth);
                  if (0 === prevActScopeDepth) {
                    try {
                      flushActQueue(queue), enqueueTask(function() {
                        return recursivelyFlushAsyncActWork(
                          returnValue,
                          resolve,
                          reject
                        );
                      });
                    } catch (error$0) {
                      ReactSharedInternals.thrownErrors.push(error$0);
                    }
                    if (0 < ReactSharedInternals.thrownErrors.length) {
                      var _thrownError = aggregateErrors(
                        ReactSharedInternals.thrownErrors
                      );
                      ReactSharedInternals.thrownErrors.length = 0;
                      reject(_thrownError);
                    }
                  } else resolve(returnValue);
                },
                function(error) {
                  popActScope(prevActQueue, prevActScopeDepth);
                  0 < ReactSharedInternals.thrownErrors.length ? (error = aggregateErrors(
                    ReactSharedInternals.thrownErrors
                  ), ReactSharedInternals.thrownErrors.length = 0, reject(error)) : reject(error);
                }
              );
            }
          };
        }
        var returnValue$jscomp$0 = result;
        popActScope(prevActQueue, prevActScopeDepth);
        0 === prevActScopeDepth && (flushActQueue(queue), 0 !== queue.length && queueSeveralMicrotasks(function() {
          didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = true, console.error(
            "A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"
          ));
        }), ReactSharedInternals.actQueue = null);
        if (0 < ReactSharedInternals.thrownErrors.length)
          throw callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
        return {
          then: function(resolve, reject) {
            didAwaitActCall = true;
            0 === prevActScopeDepth ? (ReactSharedInternals.actQueue = queue, enqueueTask(function() {
              return recursivelyFlushAsyncActWork(
                returnValue$jscomp$0,
                resolve,
                reject
              );
            })) : resolve(returnValue$jscomp$0);
          }
        };
      };
      exports.cache = function(fn) {
        return function() {
          return fn.apply(null, arguments);
        };
      };
      exports.cacheSignal = function() {
        return null;
      };
      exports.captureOwnerStack = function() {
        var getCurrentStack = ReactSharedInternals.getCurrentStack;
        return null === getCurrentStack ? null : getCurrentStack();
      };
      exports.cloneElement = function(element, config, children) {
        if (null === element || void 0 === element)
          throw Error(
            "The argument must be a React element, but you passed " + element + "."
          );
        var props = assign({}, element.props), key = element.key, owner = element._owner;
        if (null != config) {
          var JSCompiler_inline_result;
          a: {
            if (hasOwnProperty.call(config, "ref") && (JSCompiler_inline_result = Object.getOwnPropertyDescriptor(
              config,
              "ref"
            ).get) && JSCompiler_inline_result.isReactWarning) {
              JSCompiler_inline_result = false;
              break a;
            }
            JSCompiler_inline_result = void 0 !== config.ref;
          }
          JSCompiler_inline_result && (owner = getOwner());
          hasValidKey(config) && (checkKeyStringCoercion(config.key), key = "" + config.key);
          for (propName in config)
            !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
        }
        var propName = arguments.length - 2;
        if (1 === propName) props.children = children;
        else if (1 < propName) {
          JSCompiler_inline_result = Array(propName);
          for (var i = 0; i < propName; i++)
            JSCompiler_inline_result[i] = arguments[i + 2];
          props.children = JSCompiler_inline_result;
        }
        props = ReactElement(
          element.type,
          key,
          props,
          owner,
          element._debugStack,
          element._debugTask
        );
        for (key = 2; key < arguments.length; key++)
          validateChildKeys(arguments[key]);
        return props;
      };
      exports.createContext = function(defaultValue) {
        defaultValue = {
          $$typeof: REACT_CONTEXT_TYPE,
          _currentValue: defaultValue,
          _currentValue2: defaultValue,
          _threadCount: 0,
          Provider: null,
          Consumer: null
        };
        defaultValue.Provider = defaultValue;
        defaultValue.Consumer = {
          $$typeof: REACT_CONSUMER_TYPE,
          _context: defaultValue
        };
        defaultValue._currentRenderer = null;
        defaultValue._currentRenderer2 = null;
        return defaultValue;
      };
      exports.createElement = function(type, config, children) {
        for (var i = 2; i < arguments.length; i++)
          validateChildKeys(arguments[i]);
        i = {};
        var key = null;
        if (null != config)
          for (propName in didWarnAboutOldJSXRuntime || !("__self" in config) || "key" in config || (didWarnAboutOldJSXRuntime = true, console.warn(
            "Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform"
          )), hasValidKey(config) && (checkKeyStringCoercion(config.key), key = "" + config.key), config)
            hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (i[propName] = config[propName]);
        var childrenLength = arguments.length - 2;
        if (1 === childrenLength) i.children = children;
        else if (1 < childrenLength) {
          for (var childArray = Array(childrenLength), _i = 0; _i < childrenLength; _i++)
            childArray[_i] = arguments[_i + 2];
          Object.freeze && Object.freeze(childArray);
          i.children = childArray;
        }
        if (type && type.defaultProps)
          for (propName in childrenLength = type.defaultProps, childrenLength)
            void 0 === i[propName] && (i[propName] = childrenLength[propName]);
        key && defineKeyPropWarningGetter(
          i,
          "function" === typeof type ? type.displayName || type.name || "Unknown" : type
        );
        var propName = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        return ReactElement(
          type,
          key,
          i,
          getOwner(),
          propName ? Error("react-stack-top-frame") : unknownOwnerDebugStack,
          propName ? createTask(getTaskName(type)) : unknownOwnerDebugTask
        );
      };
      exports.createRef = function() {
        var refObject = { current: null };
        Object.seal(refObject);
        return refObject;
      };
      exports.forwardRef = function(render) {
        null != render && render.$$typeof === REACT_MEMO_TYPE ? console.error(
          "forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...))."
        ) : "function" !== typeof render ? console.error(
          "forwardRef requires a render function but was given %s.",
          null === render ? "null" : typeof render
        ) : 0 !== render.length && 2 !== render.length && console.error(
          "forwardRef render functions accept exactly two parameters: props and ref. %s",
          1 === render.length ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined."
        );
        null != render && null != render.defaultProps && console.error(
          "forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?"
        );
        var elementType = { $$typeof: REACT_FORWARD_REF_TYPE, render }, ownName;
        Object.defineProperty(elementType, "displayName", {
          enumerable: false,
          configurable: true,
          get: function() {
            return ownName;
          },
          set: function(name) {
            ownName = name;
            render.name || render.displayName || (Object.defineProperty(render, "name", { value: name }), render.displayName = name);
          }
        });
        return elementType;
      };
      exports.isValidElement = isValidElement;
      exports.lazy = function(ctor) {
        ctor = { _status: -1, _result: ctor };
        var lazyType = {
          $$typeof: REACT_LAZY_TYPE,
          _payload: ctor,
          _init: lazyInitializer
        }, ioInfo = {
          name: "lazy",
          start: -1,
          end: -1,
          value: null,
          owner: null,
          debugStack: Error("react-stack-top-frame"),
          debugTask: console.createTask ? console.createTask("lazy()") : null
        };
        ctor._ioInfo = ioInfo;
        lazyType._debugInfo = [{ awaited: ioInfo }];
        return lazyType;
      };
      exports.memo = function(type, compare) {
        null == type && console.error(
          "memo: The first argument must be a component. Instead received: %s",
          null === type ? "null" : typeof type
        );
        compare = {
          $$typeof: REACT_MEMO_TYPE,
          type,
          compare: void 0 === compare ? null : compare
        };
        var ownName;
        Object.defineProperty(compare, "displayName", {
          enumerable: false,
          configurable: true,
          get: function() {
            return ownName;
          },
          set: function(name) {
            ownName = name;
            type.name || type.displayName || (Object.defineProperty(type, "name", { value: name }), type.displayName = name);
          }
        });
        return compare;
      };
      exports.startTransition = function(scope) {
        var prevTransition = ReactSharedInternals.T, currentTransition = {};
        currentTransition._updatedFibers = /* @__PURE__ */ new Set();
        ReactSharedInternals.T = currentTransition;
        try {
          var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
          null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
          "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && (ReactSharedInternals.asyncTransitions++, returnValue.then(releaseAsyncTransition, releaseAsyncTransition), returnValue.then(noop, reportGlobalError));
        } catch (error) {
          reportGlobalError(error);
        } finally {
          null === prevTransition && currentTransition._updatedFibers && (scope = currentTransition._updatedFibers.size, currentTransition._updatedFibers.clear(), 10 < scope && console.warn(
            "Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."
          )), null !== prevTransition && null !== currentTransition.types && (null !== prevTransition.types && prevTransition.types !== currentTransition.types && console.error(
            "We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."
          ), prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
        }
      };
      exports.unstable_useCacheRefresh = function() {
        return resolveDispatcher().useCacheRefresh();
      };
      exports.use = function(usable) {
        return resolveDispatcher().use(usable);
      };
      exports.useActionState = function(action, initialState, permalink) {
        return resolveDispatcher().useActionState(
          action,
          initialState,
          permalink
        );
      };
      exports.useCallback = function(callback, deps) {
        return resolveDispatcher().useCallback(callback, deps);
      };
      exports.useContext = function(Context) {
        var dispatcher = resolveDispatcher();
        Context.$$typeof === REACT_CONSUMER_TYPE && console.error(
          "Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"
        );
        return dispatcher.useContext(Context);
      };
      exports.useDebugValue = function(value, formatterFn) {
        return resolveDispatcher().useDebugValue(value, formatterFn);
      };
      exports.useDeferredValue = function(value, initialValue) {
        return resolveDispatcher().useDeferredValue(value, initialValue);
      };
      exports.useEffect = function(create, deps) {
        null == create && console.warn(
          "React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        );
        return resolveDispatcher().useEffect(create, deps);
      };
      exports.useEffectEvent = function(callback) {
        return resolveDispatcher().useEffectEvent(callback);
      };
      exports.useId = function() {
        return resolveDispatcher().useId();
      };
      exports.useImperativeHandle = function(ref, create, deps) {
        return resolveDispatcher().useImperativeHandle(ref, create, deps);
      };
      exports.useInsertionEffect = function(create, deps) {
        null == create && console.warn(
          "React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        );
        return resolveDispatcher().useInsertionEffect(create, deps);
      };
      exports.useLayoutEffect = function(create, deps) {
        null == create && console.warn(
          "React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        );
        return resolveDispatcher().useLayoutEffect(create, deps);
      };
      exports.useMemo = function(create, deps) {
        return resolveDispatcher().useMemo(create, deps);
      };
      exports.useOptimistic = function(passthrough, reducer) {
        return resolveDispatcher().useOptimistic(passthrough, reducer);
      };
      exports.useReducer = function(reducer, initialArg, init) {
        return resolveDispatcher().useReducer(reducer, initialArg, init);
      };
      exports.useRef = function(initialValue) {
        return resolveDispatcher().useRef(initialValue);
      };
      exports.useState = function(initialState) {
        return resolveDispatcher().useState(initialState);
      };
      exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
        return resolveDispatcher().useSyncExternalStore(
          subscribe,
          getSnapshot,
          getServerSnapshot
        );
      };
      exports.useTransition = function() {
        return resolveDispatcher().useTransition();
      };
      exports.version = "19.2.6";
      "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    })();
  }
});

// node_modules/react/index.js
var require_react = __commonJS({
  "node_modules/react/index.js"(exports, module) {
    "use strict";
    if (process.env.NODE_ENV === "production") {
      module.exports = require_react_production();
    } else {
      module.exports = require_react_development();
    }
  }
});

// node_modules/react/cjs/react-jsx-runtime.development.js
var require_react_jsx_runtime_development = __commonJS({
  "node_modules/react/cjs/react-jsx-runtime.development.js"(exports) {
    "use strict";
    "production" !== process.env.NODE_ENV && (function() {
      function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type)
          return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch (type) {
          case REACT_FRAGMENT_TYPE:
            return "Fragment";
          case REACT_PROFILER_TYPE:
            return "Profiler";
          case REACT_STRICT_MODE_TYPE:
            return "StrictMode";
          case REACT_SUSPENSE_TYPE:
            return "Suspense";
          case REACT_SUSPENSE_LIST_TYPE:
            return "SuspenseList";
          case REACT_ACTIVITY_TYPE:
            return "Activity";
        }
        if ("object" === typeof type)
          switch ("number" === typeof type.tag && console.error(
            "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
          ), type.$$typeof) {
            case REACT_PORTAL_TYPE:
              return "Portal";
            case REACT_CONTEXT_TYPE:
              return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
              return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
              var innerType = type.render;
              type = type.displayName;
              type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
              return type;
            case REACT_MEMO_TYPE:
              return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
              innerType = type._payload;
              type = type._init;
              try {
                return getComponentNameFromType(type(innerType));
              } catch (x) {
              }
          }
        return null;
      }
      function testStringCoercion(value) {
        return "" + value;
      }
      function checkKeyStringCoercion(value) {
        try {
          testStringCoercion(value);
          var JSCompiler_inline_result = false;
        } catch (e) {
          JSCompiler_inline_result = true;
        }
        if (JSCompiler_inline_result) {
          JSCompiler_inline_result = console;
          var JSCompiler_temp_const = JSCompiler_inline_result.error;
          var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
          JSCompiler_temp_const.call(
            JSCompiler_inline_result,
            "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
            JSCompiler_inline_result$jscomp$0
          );
          return testStringCoercion(value);
        }
      }
      function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE)
          return "<...>";
        try {
          var name = getComponentNameFromType(type);
          return name ? "<" + name + ">" : "<...>";
        } catch (x) {
          return "<...>";
        }
      }
      function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
      }
      function UnknownOwner() {
        return Error("react-stack-top-frame");
      }
      function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
          var getter = Object.getOwnPropertyDescriptor(config, "key").get;
          if (getter && getter.isReactWarning) return false;
        }
        return void 0 !== config.key;
      }
      function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
          specialPropKeyWarningShown || (specialPropKeyWarningShown = true, console.error(
            "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
            displayName
          ));
        }
        warnAboutAccessingKey.isReactWarning = true;
        Object.defineProperty(props, "key", {
          get: warnAboutAccessingKey,
          configurable: true
        });
      }
      function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = true, console.error(
          "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
        ));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
      }
      function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
          $$typeof: REACT_ELEMENT_TYPE,
          type,
          key,
          props,
          _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
          enumerable: false,
          get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", { enumerable: false, value: null });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: null
        });
        Object.defineProperty(type, "_debugStack", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
      }
      function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children)
          if (isStaticChildren)
            if (isArrayImpl(children)) {
              for (isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)
                validateChildKeys(children[isStaticChildren]);
              Object.freeze && Object.freeze(children);
            } else
              console.error(
                "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
              );
          else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
          children = getComponentNameFromType(type);
          var keys = Object.keys(config).filter(function(k) {
            return "key" !== k;
          });
          isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
          didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error(
            'A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />',
            isStaticChildren,
            children,
            keys,
            children
          ), didWarnAboutKeySpread[children + isStaticChildren] = true);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
          maybeKey = {};
          for (var propName in config)
            "key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(
          maybeKey,
          "function" === typeof type ? type.displayName || type.name || "Unknown" : type
        );
        return ReactElement(
          type,
          children,
          maybeKey,
          getOwner(),
          debugStack,
          debugTask
        );
      }
      function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
      }
      function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
      }
      var React = require_react(), REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = /* @__PURE__ */ Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo"), REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity"), REACT_CLIENT_REFERENCE = /* @__PURE__ */ Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
      };
      React = {
        react_stack_bottom_frame: function(callStackForError) {
          return callStackForError();
        }
      };
      var specialPropKeyWarningShown;
      var didWarnAboutElementRef = {};
      var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(
        React,
        UnknownOwner
      )();
      var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
      var didWarnAboutKeySpread = {};
      exports.Fragment = REACT_FRAGMENT_TYPE;
      exports.jsx = function(type, config, maybeKey) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        return jsxDEVImpl(
          type,
          config,
          maybeKey,
          false,
          trackActualOwner ? Error("react-stack-top-frame") : unknownOwnerDebugStack,
          trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
        );
      };
      exports.jsxs = function(type, config, maybeKey) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        return jsxDEVImpl(
          type,
          config,
          maybeKey,
          true,
          trackActualOwner ? Error("react-stack-top-frame") : unknownOwnerDebugStack,
          trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
        );
      };
    })();
  }
});

// node_modules/react/jsx-runtime.js
var require_jsx_runtime = __commonJS({
  "node_modules/react/jsx-runtime.js"(exports, module) {
    "use strict";
    if (process.env.NODE_ENV === "production") {
      module.exports = require_react_jsx_runtime_production();
    } else {
      module.exports = require_react_jsx_runtime_development();
    }
  }
});

// app/team.json
var team_default = [
  {
    title: "Lab Manager",
    members: [
      {
        name: "Cynthia Rong",
        degree: "",
        href: "https://www.linkedin.com/in/cynthia-rong/",
        image: "/team-cynthia-rong.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_0151f2be04ba42ecaa3d83321a6a649f~mv2.jpg/v1/fill/w_184,h_184,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/cynthia-rong.jpg"
      }
    ]
  },
  {
    title: "Postdocs",
    members: [
      {
        name: "Lin Zhao",
        degree: "PhD",
        href: "https://www.linkedin.com/in/lin-zhao-ph-d-b0249924a/",
        image: "/team-lin-zhao.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_e00bcde80de14bf186a2d4686730f5d5~mv2.jpeg/v1/crop/x_301,y_0,w_2642,h_2649/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Zhaolin%20photo%20for%20website.jpeg"
      },
      {
        name: "Liz Mahood",
        degree: "PhD",
        href: "https://www.linkedin.com/in/elizabethmahood/",
        image: "/team-liz-mahood.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_981594a14b4c4eab8d0f1c4d7404a194~mv2.jpg/v1/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/liz-mahood.jpg"
      },
      {
        name: "Ryan Chow",
        degree: "MD PhD",
        href: "https://www.linkedin.com/in/ryan-chow-48387581/",
        image: "/team-ryan-chow.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_3ce9e76f39eb478ca30c8d8db372fb5f~mv2.jpg/v1/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/ryan-chow.jpg"
      },
      {
        name: "Yinuo Zhang",
        degree: "PhD",
        href: "https://www.linkedin.com/in/yinuozhang98/",
        image: "/team-yinuo-zhang.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_1b1f5b07a74e4b84884721e774ce85a9~mv2.jpg/v1/crop/x_177,y_25,w_552,h_553/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/yinuo-photo_edited.jpg"
      }
    ]
  },
  {
    title: "PhD Students",
    members: [
      {
        name: "Lauren Hong",
        degree: "",
        href: "https://www.linkedin.com/in/lauren-hong-387847174/",
        image: "/team-lauren-hong.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_2ac106f557984946a04194a9f9378089~mv2.jpg/v1/crop/x_166,y_154,w_842,h_844/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/460182168_884477796649181_6772262966124204201_n.jpg"
      },
      {
        name: "Sophie Vincoff",
        degree: "",
        href: "https://www.linkedin.com/in/sophia-vincoff-185192146/",
        image: "/team-sophie-vincoff.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_f85f83f2f84e4747bf77db1d06353de3~mv2.jpg/v1/crop/x_413,y_564,w_728,h_727/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/sophie.jpg"
      },
      {
        name: "Tian Wang",
        degree: "",
        href: "https://www.chatterjeelab.com/",
        image: "/team-tian-wang.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_797d7330ac8542fe8bd9f19a07bf4bda~mv2.jpg/v1/crop/x_248,y_401,w_1015,h_1014/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/459420410_1582157042675967_4612086312510024069_n.jpg"
      },
      {
        name: "Meg Taylor",
        degree: "",
        href: "https://www.linkedin.com/in/megthescientist/",
        image: "/team-meg-taylor.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_89fb443af5924725bfafbae68e699e99~mv2.jpg/v1/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/meg-taylor.jpg"
      },
      {
        name: "Tong Chen",
        degree: "",
        href: "https://www.linkedin.com/in/tong-chen-86b7172a0/",
        image: "/team-tong-chen.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_3c3da8e6716a449799d0ccea54606b41~mv2.jpg/v1/crop/x_69,y_0,w_1903,h_1903/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/456348936_8836897773006365_5807445588104376799_n.jpg"
      },
      {
        name: "Aastha Pal",
        degree: "",
        href: "https://www.linkedin.com/in/aasthapal/",
        image: "/team-aastha-pal.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_52108455f3854191ac3e8b1d70bc5f1f~mv2.jpeg/v1/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/aastha.jpeg"
      },
      {
        name: "Rosie Zhang",
        degree: "",
        href: "https://www.linkedin.com/in/rosie-zhang-9051b2206/",
        image: "/team-rosie-zhang.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_84d9f59715c449929b2dc00b58c6e578~mv2.jpeg/v1/crop/x_65,y_28,w_637,h_637/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/rosie.jpeg"
      }
    ]
  },
  {
    title: "Masters Students",
    members: [
      {
        name: "Sumi Kimura",
        degree: "",
        href: "https://www.linkedin.com/in/sumi-kimura-364527262/",
        image: "/team-sumi-kimura.png",
        sourceImage: "https://static.wixstatic.com/media/e77831_24dd2556ec954df6be02d77f77edecab~mv2.png/v1/crop/x_556,y_819,w_515,h_515/fill/w_180,h_180,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/96EB77B5-7229-4109-BCC7-78F729207ACA.png"
      }
    ]
  },
  {
    title: "Undergraduate Students",
    members: [
      {
        name: "Sophia Tang",
        degree: "",
        href: "https://www.linkedin.com/in/sophia-tang-05",
        image: "/team-sophia-tang.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_18fd861f0ef741d9807c95d180bcc9b4~mv2.jpg/v1/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/sophia-tang.jpg"
      },
      {
        name: "Shrey Goel",
        degree: "",
        href: "https://www.linkedin.com/in/shrey-goel-998b15263/",
        image: "/team-shrey-goel.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_6d27f39028824bb1992ce0e84adbb4fe~mv2.jpeg/v1/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/1674855145525.jpeg"
      },
      {
        name: "Divya Srijay",
        degree: "",
        href: "https://www.linkedin.com/in/divya-srijay-720984292/",
        image: "/team-divya-srijay.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_57a6d021d1a84ee8ac6cf4a82a28abf8~mv2.jpg/v1/crop/x_92,y_92,w_541,h_541/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/divya_edited.jpg"
      },
      {
        name: "Bobo Li",
        degree: "",
        href: "https://www.linkedin.com/in/bobo-li-109a94263/",
        image: "/team-bobo-li.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_b4669409cdff4f6bbac94384d3336ea2~mv2.jpg/v1/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/bobo-li.jpg"
      },
      {
        name: "Fiona Yan",
        degree: "",
        href: "https://www.linkedin.com/in/fiona-yan-699521197/",
        image: "/team-fiona-yan.png",
        sourceImage: "https://static.wixstatic.com/media/e77831_344f56f2bf3741b4b9087d0d254ff960~mv2.png/v1/fill/w_180,h_180,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/fiona.png"
      },
      {
        name: "Navya Nori",
        degree: "",
        href: "https://www.linkedin.com/in/navya-nori-95438534a",
        image: "/team-navya-nori.jpg",
        sourceImage: "https://static.wixstatic.com/media/e77831_336e553f504840a4846a23fb3b8a50b7~mv2.jpeg/v1/crop/x_179,y_125,w_442,h_442/fill/w_180,h_180,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/navya.jpeg"
      }
    ]
  }
];

// app/publications.json
var publications_default = [
  {
    id: "snooppi",
    name: "SNOOPPI",
    title: "SNOOPPI: a sequence-normalized database of on- and off-target protein-protein interactions",
    authors: "Sophia Vincoff and ",
    venue: "Bioinformatics, 2026",
    paper: "https://doi.org/10.1093/bioinformatics/btag736",
    code: "https://huggingface.co/datasets/ChatterjeeLab/SNOOPPI",
    animated: true
  },
  {
    id: "allogen",
    name: "AlloGen",
    title: "AlloGen: Conformation-Selective Binder Design with Differential State Scoring",
    authors: "H. Cao, A. Pal, S. Kimura, Y. Kim, J. Zhang, P. A. Heng and ",
    venue: "NeurIPS 2026",
    paper: "https://openreview.net/forum?id=bTUx4Fn7Ul",
    code: "https://huggingface.co/ChatterjeeLab/AlloGen",
    animated: true
  },
  {
    id: "entangledsbm",
    name: "EntangledSBM",
    title: "Entangled Schr\xF6dinger Bridge Matching",
    authors: "Sophia Tang, Yinuo Zhang and ",
    venue: "NeurIPS 2026",
    paper: "https://openreview.net/forum?id=eVo3hEvMmt",
    code: "https://huggingface.co/ChatterjeeLab/EntangledSBM",
    animated: true
  },
  {
    id: "cupofmoca",
    name: "CupOFMoCA",
    title: "CupOFMoCA: Coupled Objective-Guided Discrete Flows for Molecular Conjugate Assembly",
    authors: "R. Zhang, Z. Li, J. Gu and ",
    venue: "NeurIPS 2026",
    paper: "https://openreview.net/forum?id=629AZsasM7",
    code: "https://huggingface.co/ChatterjeeLab/CupOFMoCA",
    animated: true
  },
  {
    id: "pcomole",
    name: "pCoMole",
    title: "pCoMole: Pareto-Constrained Molecule Editing with Discrete Flows",
    authors: "T. Chen, M. Holsman, L. Zhao, Y. Zhang and ",
    venue: "NeurIPS 2026",
    paper: "https://openreview.net/forum?id=IUuHJ0x69N",
    code: "https://huggingface.co/ChatterjeeLab/pCoMole",
    animated: true
  },
  {
    id: "expanding-flow-maps",
    name: "Expanding Flow Maps",
    title: "Expanding Flow Maps",
    authors: "Sophia Tang and ",
    venue: "NeurIPS 2026",
    paper: "https://openreview.net/forum?id=3aX1lzdpqZ",
    code: "https://github.com/sophtang/ExpandingFlowMaps",
    animated: true
  },
  {
    id: "td3b",
    name: "TD3B",
    title: "TD3B: Transition-Directed Discrete Diffusion for Allosteric Binder Generation",
    authors: "H. Cao, A. Pal, S. Tang, Y. Zhang, J. Zhang, P. A. Heng and ",
    venue: "ICML 2026",
    award: "Spotlight",
    paper: "https://arxiv.org/abs/2605.09810",
    code: "https://huggingface.co/ChatterjeeLab/TD3B",
    animated: true
  },
  {
    id: "peptiverse",
    name: "PeptiVerse",
    title: "PeptiVerse: A unified platform for therapeutic peptide property prediction",
    authors: "Y. Zhang, S. Tang, T. Chen, E. Mahood, S. Vincoff and ",
    venue: "Nature Communications, 2026",
    paper: "https://www.nature.com/articles/s41467-026-74167-w",
    code: "https://huggingface.co/ChatterjeeLab/PeptiVerse",
    animated: true
  },
  {
    id: "branchsbm",
    name: "BranchSBM",
    title: "Branched Schr\xF6dinger Bridge Matching",
    authors: "Sophia Tang, Yinuo Zhang, Alexander Tong and ",
    venue: "ICLR 2026",
    paper: "https://openreview.net/forum?id=ctq8BfUXWz",
    code: "https://huggingface.co/ChatterjeeLab/BranchSBM",
    animated: true
  },
  {
    id: "pepmlm",
    name: "PepMLM",
    title: "Target sequence-conditioned design of peptide binders using masked language modeling",
    authors: "T. Chen, Z. Quinn, M. Dumas, \u2026, ",
    venue: "Nature Biotechnology, 2026",
    paper: "https://www.nature.com/articles/s41587-025-02761-2",
    code: "https://huggingface.co/ChatterjeeLab/PepMLM-650M",
    animated: false
  }
];

// app/Publications.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function Publications() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "publications-panel", "aria-labelledby": "publications-heading", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "publications-header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "publications-heading", children: "Recent Publications" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "motion-toggle", type: "button", "aria-pressed": "false", hidden: true, children: "Pause animations" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "publications-scroll", tabIndex: 0, role: "region", "aria-label": "Recent publications, scroll to browse all ten papers", children: publications_default.map((paper) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: "publication", "data-paper": paper.id, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "publication-preview", href: paper.paper, target: "_blank", rel: "noreferrer", "aria-label": `Read ${paper.name}`, children: paper.animated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", { "data-src": `/papers/${paper.id}.mp4`, poster: `/papers/${paper.id}.jpg`, muted: true, loop: true, playsInline: true, preload: "none", "aria-label": `${paper.name} research animation` }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: `/papers/${paper.id}.jpg`, alt: `${paper.name} research overview`, loading: "lazy" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "publication-info", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "publication-title-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: paper.paper, target: "_blank", rel: "noreferrer", children: paper.title }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { className: "publication-logo", src: `/papers/${paper.id}-logo.png`, alt: "", loading: "lazy", width: "44", height: "44" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "publication-authors", children: [
          paper.authors,
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pranam Chatterjee" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "publication-venue", children: [
          paper.venue,
          paper.award && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "publication-award", children: paper.award })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "publication-links", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: paper.paper, target: "_blank", rel: "noreferrer", "aria-label": `${paper.name}: paper`, children: "Paper" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: paper.code, target: "_blank", rel: "noreferrer", "aria-label": `${paper.name}: code`, children: "Code" })
        ] })
      ] })
    ] }, paper.id)) })
  ] });
}

// app/page.tsx
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var metadata = {
  title: "Pranam Chatterjee",
  description: "Pranam Chatterjee is an Assistant Professor of Bioengineering and Computer and Information Science at the University of Pennsylvania."
};
var links = [
  {
    label: "Lab",
    href: "https://www.chatterjeelab.com/",
    icon: "/lab-logo.png",
    imageClass: "lab-logo-icon"
  },
  {
    label: "Email",
    href: "mailto:pranam@upenn.edu",
    icon: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg"
  },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=XExgv9YAAAAJ&sortby=pubdate",
    icon: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Scholar_logo.svg"
  },
  {
    label: "Hugging Face",
    href: "https://huggingface.co/ChatterjeeLab",
    icon: "/hugging-face.png"
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pranamanam/",
    icon: "https://upload.wikimedia.org/wikipedia/commons/8/81/LinkedIn_icon.svg"
  },
  {
    label: "X",
    href: "https://x.com/pranamanam",
    icon: "https://upload.wikimedia.org/wikipedia/commons/c/ce/X_logo_2023.svg"
  },
  {
    label: "Full CV",
    href: "/pranam-chatterjee-cv.pdf",
    textIcon: "CV"
  }
];
function Home() {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("main", { className: "page-shell", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "generative-backdrop", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("canvas", { className: "gb-band gb-primary" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("canvas", { className: "gb-band gb-echo" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("nav", { className: "top-nav", "aria-label": "Primary navigation", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "nav-links", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "#about", children: "About" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.chatterjeelab.com/", target: "_blank", rel: "noreferrer", children: "Lab" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "/pranam-chatterjee-cv.pdf", target: "_blank", rel: "noreferrer", children: "CV" })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "profile", id: "about", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "profile-copy", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "bio", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
            "Hi! I am an Assistant Professor of Bioengineering and Computer and Information Science and the Africk-Lesley Distinguished Scholar of Innovation in Engineering at the University of Pennsylvania. My laboratory, the",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.chatterjeelab.com/", target: "_blank", rel: "noreferrer", children: "Programmable Biology Group" }),
            ", develops discrete generative models for biological sequence design, and experimentally validates and translates the molecules we generate, going all the way from",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://openreview.net/forum?id=3aX1lzdpqZ", target: "_blank", rel: "noreferrer", children: "theoretical formulations" }),
            " through to",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.biorxiv.org/content/10.64898/2026.08.24.746873v1", target: "_blank", rel: "noreferrer", children: "high throughput screens" }),
            " and ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("em", { children: "in vivo" }),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.science.org/doi/10.1126/sciadv.aec8271", target: "_blank", rel: "noreferrer", children: "animal models" }),
            "!"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
            "I received my SB (2016), SM (2018), and PhD (2020) at MIT, where I designed",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://news.mit.edu/2020/nature-inspired-crispr-enzymes-expansive-genome-editing-0519", target: "_blank", rel: "noreferrer", children: "new CRISPR proteins" }),
            " via bioinformatics algorithms for broad-scale genome editing, many of which are being translated to",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.science.org/doi/10.1126/science.adg6518", target: "_blank", rel: "noreferrer", children: "treat genetic diseases" }),
            ". I subsequently completed a fellowship at Harvard, where I developed",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.sciencedirect.com/science/article/pii/S2667237521001375", target: "_blank", rel: "noreferrer", children: "algorithms to prioritize transcription factors" }),
            " for",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.embopress.org/doi/full/10.1038/s44319-025-00371-2", target: "_blank", rel: "noreferrer", children: "ovarian cell engineering" }),
            ". These engineered cells have now enabled improved IVF protocols in the clinic, leading to the",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.forbes.com/sites/alexyork/2024/12/16/this-next-generation-ivf-startup-facilitated-the-birth-of-a-baby-for-the-first-time/", target: "_blank", rel: "noreferrer", children: "healthy births of numerous infants" }),
            "."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
            "I started my own lab at Duke in 2022, where we shifted focus to developing language models, such as",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.science.org/doi/10.1126/sciadv.adr8638", target: "_blank", rel: "noreferrer", children: "PepPrCLIP" }),
            " and",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.nature.com/articles/s41587-025-02761-2", target: "_blank", rel: "noreferrer", children: "PepMLM" }),
            ", that ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("em", { children: "de novo" }),
            " design peptides capable of binding and degrading undruggable, disordered disease targets, such as oncogenic fusion proteins, viral phosphoproteins, and neurodegenerative protein aggregates. We\u2019ve further used these models to design peptide-guided",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.nature.com/articles/s41467-025-58872-6", target: "_blank", rel: "noreferrer", children: "stabilizers" }),
            ",",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://openreview.net/forum?id=oD42Rpe90j", target: "_blank", rel: "noreferrer", children: "phosphatases" }),
            " and",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.biorxiv.org/content/10.64898/2026.08.24.746873v1", target: "_blank", rel: "noreferrer", children: "high-throughput perturbation screens" }),
            " for programmable proteome editing."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
            "Over the past few years, my students and I have been expanding sequence modeling from target-focused peptide design into multi-objective guidance for discrete diffusion (",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://openreview.net/forum?id=FQoy1Y1Hd8", target: "_blank", rel: "noreferrer", children: "PepTune" }),
            ",",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://arxiv.org/abs/2509.25171", target: "_blank", rel: "noreferrer", children: "TR2-D2" }),
            ",",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://arxiv.org/abs/2606.13565", target: "_blank", rel: "noreferrer", children: "A2D2" }),
            ") and discrete flow matching (",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://openreview.net/forum?id=8YIMLoHP9J", target: "_blank", rel: "noreferrer", children: "MOG-DFM" }),
            ",",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://arxiv.org/abs/2510.00352", target: "_blank", rel: "noreferrer", children: "AReUReDi" }),
            "). We\u2019ve applied our discrete diffusion formulations to",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://arxiv.org/abs/2605.31296", target: "_blank", rel: "noreferrer", children: "mRNA design" }),
            ",",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://openreview.net/forum?id=RNuC8Nj6rD", target: "_blank", rel: "noreferrer", children: "agonist peptide design" }),
            ",",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://openreview.net/forum?id=0cPAO03FYj", target: "_blank", rel: "noreferrer", children: "small molecule design" }),
            ", and even",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.biorxiv.org/content/10.1101/2025.07.10.664242v1", target: "_blank", rel: "noreferrer", children: "molecules that sequester heavy metals" }),
            ", and our discrete flow matching methods for",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.biorxiv.org/content/10.1101/2024.07.31.606098v2", target: "_blank", rel: "noreferrer", children: "motif-specific" }),
            " and",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://openreview.net/forum?id=qN3sOnGDmK", target: "_blank", rel: "noreferrer", children: "isoform-specific" }),
            " peptide design, as well as",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://openreview.net/forum?id=629AZsasM7", target: "_blank", rel: "noreferrer", children: "molecular conjugate assembly" }),
            " and",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://openreview.net/forum?id=zQJ0Ll2IR5", target: "_blank", rel: "noreferrer", children: "escape-proof antiviral design" }),
            "."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
            "Most recently, inspired in part by our success using protein language models to design molecules, we\u2019ve sought to incorporate biologically-inspired reference processes into generation by developing Schr\xF6dinger Bridge Matching formulations, such as",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://openreview.net/forum?id=ctq8BfUXWz", target: "_blank", rel: "noreferrer", children: "BranchSBM" }),
            ",",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://openreview.net/forum?id=eVo3hEvMmt", target: "_blank", rel: "noreferrer", children: "EntangledSBM" }),
            ", and",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://openreview.net/forum?id=oXq76l0g15", target: "_blank", rel: "noreferrer", children: "MadSBM" }),
            ". Finally, we are broadening potential reference dynamics through pLMs specialized for",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.nature.com/articles/s41592-025-02656-9", target: "_blank", rel: "noreferrer", children: "post-translationally modified proteins" }),
            " and",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.nature.com/articles/s41467-025-56745-6", target: "_blank", rel: "noreferrer", children: "fusion oncoproteins" }),
            "."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
            "Complementary to my research program, I have worked to bring computer science and biology closer together. Through organizing AIxBio workshops at ICLR, ICML, and NeurIPS, such as",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.gembio.ai/", target: "_blank", rel: "noreferrer", children: "GEM" }),
            ",",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.simbiochem.com/", target: "_blank", rel: "noreferrer", children: "SimBioChem" }),
            ", and",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://bento-neurips.github.io/", target: "_blank", rel: "noreferrer", children: "BeNTo" }),
            ", I have helped create venues where machine learning researchers and experimental biologists identify shared challenges and develop new collaborations. I have also developed innovative coursework at Penn (",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.coursicle.com/penn/courses/BE/3060/", target: "_blank", rel: "noreferrer", children: "BE 3060" }),
            " and",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://cis6270.github.io/", target: "_blank", rel: "noreferrer", children: "CIS 6270" }),
            ") introducing undergraduates, graduate students, and even high school students to this emerging field. Finally, I translate these research advances beyond academia through the founding of several companies, including",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.gametogen.com/", target: "_blank", rel: "noreferrer", children: "Gameto" }),
            " (",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.bloomberg.com/news/articles/2026-10-27/ferring-signs-1-4-billion-deal-to-buy-gameto-egg-freezing-startup", target: "_blank", rel: "noreferrer", children: "acquired by Ferring Pharmaceuticals" }),
            "),",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://ubiquitx.com/", target: "_blank", rel: "noreferrer", children: "UbiquiTx" }),
            ",",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.atombioworks.com/", target: "_blank", rel: "noreferrer", children: "AtomBioworks" }),
            ", and",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.koshasciences.com/", target: "_blank", rel: "noreferrer", children: "Kosha Sciences" }),
            ", which advance fertility technologies, mRNA medicines, and programmable peptide therapeutics. In total, my goal is to develop the core computer science foundations for biological design, translate these algorithms to useful molecules academically and commercially, while also doing great science in fun, supportive, and collaborative environments!"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
            "Feel free to ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.nature.com/articles/s41587-025-02951-y", target: "_blank", rel: "noreferrer", children: "read more" }),
            " about my journey and ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "mailto:pranam@upenn.edu", children: "reach out" }),
            " to collaborate or learn more about our work!"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Publications, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("aside", { className: "profile-side", "aria-label": "Photo and links", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { className: "headshot", src: "/pranam-headshot.jpeg", alt: "Pranam Chatterjee" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "profile-identity", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { className: "profile-name", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.nature.com/articles/s41587-025-02951-y", target: "_blank", rel: "noreferrer", children: "Pranam Chatterjee" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "side-appointment", children: [
            "Assistant Professor",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://be.engineering.upenn.edu/", target: "_blank", rel: "noreferrer", children: "Department of Bioengineering" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
            "and",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.cis.upenn.edu/", target: "_blank", rel: "noreferrer", children: "Department of Computer and Information Science" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "side-scholar", children: [
            "Africk-Lesley Distinguished Scholar of Innovation in Engineering",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: "https://www.upenn.edu/", target: "_blank", rel: "noreferrer", children: "University of Pennsylvania" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "icon-links", children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "a",
          {
            className: "icon-link",
            href: link.href,
            target: link.href.startsWith("mailto:") ? void 0 : "_blank",
            rel: link.href.startsWith("mailto:") ? void 0 : "noreferrer",
            "aria-label": link.label,
            title: link.label,
            children: link.icon ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { className: link.imageClass, src: link.icon, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: link.textIcon })
          },
          link.label
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "sidebar-details", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "sidebar-section", "aria-labelledby": "contact-heading", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: "contact-heading", children: "Contact information" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("address", { children: [
              "One uCity Square, Room 1012",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
              "25 North 38th Street",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
              "Philadelphia, PA 19104"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { className: "phone-link", href: "tel:+17064422715", children: "Phone: +1 706 442 2715" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "sidebar-section courses", "aria-labelledby": "courses-heading", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: "courses-heading", children: "Courses" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: "https://www.coursicle.com/penn/courses/BE/3060/", target: "_blank", rel: "noreferrer", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "BE 3060" }),
              "Cell Engineering"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: "https://cis6270.github.io/", target: "_blank", rel: "noreferrer", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "CIS 6270" }),
              "Discrete Generative Models"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "sidebar-section students", "aria-labelledby": "students-heading", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: "students-heading", children: "Current Students" }),
            team_default.map((group) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "student-group", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: group.title }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { children: group.members.map((member) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "student-link", href: member.href, target: "_blank", rel: "noreferrer", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: member.image, alt: "", width: "40", height: "40", loading: "lazy", decoding: "async" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                  member.name,
                  member.degree ? `, ${member.degree}` : ""
                ] })
              ] }) }, member.name)) })
            ] }, group.title))
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("footer", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "\xA9 2026 Pranam Chatterjee" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "University of Pennsylvania" })
    ] })
  ] });
}
export {
  Home as default,
  metadata
};
/*! Bundled license information:

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.development.js:
  (**
   * @license React
   * react.development.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.development.js:
  (**
   * @license React
   * react-jsx-runtime.development.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
