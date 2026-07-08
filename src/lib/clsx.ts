/** Tiny classnames helper — filters falsy values and joins with a space. */
export function clsx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}
