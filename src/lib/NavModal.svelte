<script lang="ts">
  import { fly } from 'svelte/transition';
  import { modals } from 'svelte-modals';
  import NavMenu from './NavMenu.svelte';

  let { isOpen }: { isOpen: boolean } = $props();

  let viewWidth = $state(0);

  $effect(() => {
    if (isOpen && viewWidth >= 1000) {
      modals.close();
    }
  });
</script>

<svelte:window bind:innerWidth={viewWidth} />

{#if isOpen}
  <div role="dialog" class="modal" transition:fly={{ x: -100 }}>
    <NavMenu />
  </div>
{/if}

<style>
  .modal {
    position: fixed;
    z-index: 10;
    top: 0;
    bottom: 0;
    right: 0;
    left: 0;
    display: flex;
    justify-content: left;
    align-items: flex-start;
    height: 100vh;
    min-height: 100vh;
    max-height: 100vh;

    /* allow click-through to backdrop */
    pointer-events: none;
  }
</style>
