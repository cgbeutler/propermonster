<script lang="ts">
  import type { Snippet } from 'svelte';
  import { location } from './router';
  import { modals } from 'svelte-modals';
  import NavMenu from './NavMenu.svelte';
  import NavModal from './NavModal.svelte';

  let { children }: { children: Snippet } = $props();

  let viewWidth = $state(0);
</script>

<svelte:window bind:innerWidth={viewWidth} />

<div class="horizontal">
  {#if $location !== '/'}
    {#if viewWidth >= 1000}
      <div class="nav-embed">
        <NavMenu />
      </div>
    {:else}
      <button id="nav-button" onclick={() => modals.open(NavModal)}>
        <img src="/img/ProperMonster2.png" alt="Proper Monster" height="100px" />
      </button>
    {/if}
  {/if}

  <div class:float-right={$location !== '/' && viewWidth >= 1000}>
    {@render children()}
  </div>
</div>

<style>
  .horizontal {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content: center;
    width: 100%;
    height: 100%;
    max-height: 100vh;
    max-width: 100vw;
    overflow: auto;
  }

  .nav-embed {
    display: block;
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    align-self: flex-start;
    /* float: left; */
    height: 100vh;
    min-height: 100vh;
    max-height: 100vh;
    min-width: 200px;
    max-width: 90vw;
    margin-right: 0;
    padding: 0;
    border-right: 0;
    z-index: 10;
    /* display: flex; */
    /* justify-content: left; */
    /* align-items: flex-start; */
  }

  .float-right {
    flex-grow: 1;
    flex-shrink: 1;
    /* margin-left: 300px; */
  }

  #nav-button {
    position: absolute;
    left: 0;
    top: 0;
    display: block;
    float: left;
    width: 100px;
    height: 100px;
    background-color: transparent;
    border: none;
    outline: none;
    margin: 5px;
    padding: 0px;
    transform-origin: 10% 70%;
    transform: translate(6px, 8px) scaleX(-1) rotate(-38deg);
    animation-name: peek;
    animation-duration: 2s;
    animation-iteration-count: 1;
  }

  #nav-button:focus,
  #nav-button:focus-visible,
  #nav-button:active {
    outline: none;
    box-shadow: none;
  }

  @keyframes peek {
    0% { transform: translate(-50px, -20px) scaleX(-1) rotate(0deg); }
    100% { transform: translate(6px, 8px) scaleX(-1) rotate(-38deg); }
  }
</style>
