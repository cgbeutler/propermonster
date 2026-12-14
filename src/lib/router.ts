// Minimal History-API router for Svelte 5. Handles this app's flat, static
// routes: a reactive pathname store, client-side navigation, and a link action
// that intercepts plain anchor clicks.
import { writable, type Readable } from 'svelte/store';

const pathnameStore = writable(window.location.pathname);

window.addEventListener('popstate', () => {
  pathnameStore.set(window.location.pathname);
});

export const location: Readable<string> = pathnameStore;

export function navigate(to: string, replace = false) {
  if (replace) window.history.replaceState({}, '', to);
  else window.history.pushState({}, '', to);
  pathnameStore.set(window.location.pathname);
}

export function link(node: HTMLAnchorElement) {
  const onClick = (event: MouseEvent) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(node.getAttribute('href') ?? '/');
  };
  node.addEventListener('click', onClick);
  return {
    destroy() {
      node.removeEventListener('click', onClick);
    },
  };
}
