/** pathname이 base 경로이거나 그 아래인가 (`/` 는 정확히 `/`만) */
export const isUnder = (pathname: string, base: string) =>
  pathname === base || (base !== '/' && pathname.startsWith(`${base}/`));
