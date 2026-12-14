<script lang="ts">
  import type { Snippet } from 'svelte';
  import { location, navigate } from './router';
  import type { GetPropsParams } from './Helpers/routing-types';

  let {
    to,
    getProps,
    children,
  }: {
    to: string;
    getProps?: (params: GetPropsParams) => Record<string, any>;
    children: Snippet;
  } = $props();

  const isCurrent = $derived($location === to);
  const isPartiallyCurrent = $derived(to !== '/' && $location.startsWith(to));

  function onClick(event: MouseEvent) {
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
    navigate(to);
  }
</script>

<a
  href={to}
  onclick={onClick}
  {...getProps?.({ location: { pathname: $location }, href: to, isPartiallyCurrent, isCurrent })}
>{@render children()}</a>
