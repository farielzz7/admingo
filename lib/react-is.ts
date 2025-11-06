const REACT_ELEMENT_TYPE = Symbol.for('react.element')
const REACT_PORTAL_TYPE = Symbol.for('react.portal')
const REACT_FRAGMENT_TYPE = Symbol.for('react.fragment')
const REACT_STRICT_MODE_TYPE = Symbol.for('react.strict_mode')
const REACT_PROFILER_TYPE = Symbol.for('react.profiler')
const REACT_PROVIDER_TYPE = Symbol.for('react.provider')
const REACT_CONTEXT_TYPE = Symbol.for('react.context')
const REACT_SERVER_CONTEXT_TYPE = Symbol.for('react.server_context')
const REACT_FORWARD_REF_TYPE = Symbol.for('react.forward_ref')
const REACT_SUSPENSE_TYPE = Symbol.for('react.suspense')
const REACT_SUSPENSE_LIST_TYPE = Symbol.for('react.suspense_list')
const REACT_MEMO_TYPE = Symbol.for('react.memo')
const REACT_LAZY_TYPE = Symbol.for('react.lazy')
const REACT_SCOPE_TYPE = Symbol.for('react.scope')
const REACT_SERVER_COMPONENT_TYPE = Symbol.for('react.server_component')
const REACT_CONTEXT_PROVIDER_TYPE = REACT_PROVIDER_TYPE

// The `react-is` package exposes detection helpers that examine React elements
// at runtime. For the dashboard we only require a subset of that behaviour, but
// we implement the same public API surface so downstream dependencies like
// `recharts` can rely on it.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function typeOf(object: any) {
  if (typeof object === 'object' && object !== null) {
    const $$typeof = object.$$typeof

    switch ($$typeof) {
      case REACT_ELEMENT_TYPE: {
        const type = object.type

        switch (type) {
          case REACT_FRAGMENT_TYPE:
          case REACT_PROFILER_TYPE:
          case REACT_STRICT_MODE_TYPE:
          case REACT_SUSPENSE_TYPE:
          case REACT_SUSPENSE_LIST_TYPE:
            return type
          default: {
            const $$typeofType = type && type.$$typeof
            switch ($$typeofType) {
              case REACT_CONTEXT_TYPE:
              case REACT_SERVER_CONTEXT_TYPE:
              case REACT_FORWARD_REF_TYPE:
              case REACT_LAZY_TYPE:
              case REACT_MEMO_TYPE:
              case REACT_SCOPE_TYPE:
              case REACT_PROVIDER_TYPE:
                return $$typeofType
              default:
                return $$typeof
            }
          }
        }
      }
      case REACT_PORTAL_TYPE:
        return $$typeof
    }
  }

  return undefined
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isElement(object: any) {
  return (
    typeof object === 'object' &&
    object !== null &&
    object.$$typeof === REACT_ELEMENT_TYPE
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isPortal(object: any) {
  return typeOf(object) === REACT_PORTAL_TYPE
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isFragment(object: any) {
  return typeOf(object) === REACT_FRAGMENT_TYPE
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isStrictMode(object: any) {
  return typeOf(object) === REACT_STRICT_MODE_TYPE
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isProfiler(object: any) {
  return typeOf(object) === REACT_PROFILER_TYPE
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isSuspense(object: any) {
  return typeOf(object) === REACT_SUSPENSE_TYPE
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isSuspenseList(object: any) {
  return typeOf(object) === REACT_SUSPENSE_LIST_TYPE
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isMemo(object: any) {
  return typeOf(object) === REACT_MEMO_TYPE
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isLazy(object: any) {
  return typeOf(object) === REACT_LAZY_TYPE
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isForwardRef(object: any) {
  return typeOf(object) === REACT_FORWARD_REF_TYPE
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isScope(object: any) {
  return typeOf(object) === REACT_SCOPE_TYPE
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isServerComponent(object: any) {
  return typeOf(object) === REACT_SERVER_COMPONENT_TYPE
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isContextConsumer(object: any) {
  return typeOf(object) === REACT_CONTEXT_TYPE
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isContextProvider(object: any) {
  return typeOf(object) === REACT_CONTEXT_PROVIDER_TYPE
}

function isValidElementType(type: unknown) {
  if (typeof type === 'string' || typeof type === 'function') {
    return true
  }

  if (typeof type === 'object' && type !== null) {
    const $$typeof = (type as { $$typeof?: symbol }).$$typeof

    return (
      $$typeof === REACT_LAZY_TYPE ||
      $$typeof === REACT_MEMO_TYPE ||
      $$typeof === REACT_PROVIDER_TYPE ||
      $$typeof === REACT_CONTEXT_TYPE ||
      $$typeof === REACT_FORWARD_REF_TYPE ||
      $$typeof === REACT_SCOPE_TYPE ||
      $$typeof === REACT_SERVER_COMPONENT_TYPE
    )
  }

  return false
}

export {
  typeOf,
  isElement,
  isFragment,
  isProfiler,
  isPortal,
  isStrictMode,
  isSuspense,
  isSuspenseList,
  isMemo,
  isLazy,
  isForwardRef,
  isScope,
  isServerComponent,
  isContextConsumer,
  isContextProvider,
  isValidElementType,
}

export default {
  typeOf,
  isElement,
  isFragment,
  isProfiler,
  isPortal,
  isStrictMode,
  isSuspense,
  isSuspenseList,
  isMemo,
  isLazy,
  isForwardRef,
  isScope,
  isServerComponent,
  isContextConsumer,
  isContextProvider,
  isValidElementType,
}
