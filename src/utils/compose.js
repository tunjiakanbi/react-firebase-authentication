// Minimal replacement for recompose's compose(): compose(f, g)(C) === f(g(C))
export const compose = (...fns) => (Component) =>
  fns.reduceRight((wrapped, fn) => fn(wrapped), Component);
