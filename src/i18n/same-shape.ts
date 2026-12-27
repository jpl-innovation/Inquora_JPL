/** The same keys with words of any language in them. A missing word in English stops the build. */
export type Same<T> = T extends string
  ? string
  : T extends number | boolean | null | undefined
    ? T
    : T extends (...args: infer A) => infer R
      ? (...args: A) => Same<R>
      : { [K in keyof T]: Same<T[K]> };
