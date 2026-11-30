/**
 * Lets a page change wait until the new page is on screen. Next.js navigates
 * inside a React transition, so the new route commits a moment after
 * `router.push`. TransitionLink needs that moment: the View Transition takes
 * its "after" snapshot when its callback's promise settles. `PathWatcher` in
 * the site shell reports every committed pathname here.
 */
const waiting = new Map<string, Array<() => void>>();

export function pathCommitted(pathname: string) {
  const resolvers = waiting.get(pathname);
  if (!resolvers) return;
  waiting.delete(pathname);
  resolvers.forEach((r) => r());
}

/** Resolves once `pathname` has committed, or after `timeout` ms regardless. */
export function waitForPath(pathname: string, timeout = 3000) {
  return new Promise<void>((resolve) => {
    const list = waiting.get(pathname) ?? [];
    list.push(resolve);
    waiting.set(pathname, list);
    window.setTimeout(resolve, timeout);
  });
}
