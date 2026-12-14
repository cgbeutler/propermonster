<script lang="ts">
  import { fade } from 'svelte/transition';
  import { Modals, modals } from 'svelte-modals';
  import NavBar from './lib/NavBar.svelte';
  import { location } from './lib/router';

  import NotFound from './routes/NotFound.svelte';
  import Home from './routes/Home.svelte';
  import AgeRoller from './routes/ageroller/AgeRoller.svelte';
  import EyeRoller from './routes/eyeroller/EyeRoller.svelte';
  import PoolRoller from './routes/poolroller/PoolRoller.svelte';
  import PoweredRoller from './routes/poweredroller/PoweredRoller.svelte';
  import PlaytestRoller from './routes/playtestroller/PlaytestRoller.svelte';

  function onKeyPress(event: KeyboardEvent) {
    if (event.repeat) return;
    if (event.key === 'Escape') {
      modals.close();
      event.preventDefault();
    }
  }
</script>

<Modals>
  {#snippet backdrop(ms)}
    <!-- svelte-ignore a11y_no_static_element_interactions, a11y_click_events_have_key_events -->
    <div
      class="backdrop"
      role="presentation"
      transition:fade
      onclick={() => ms.close()}
      onkeypress={onKeyPress}
    ></div>
  {/snippet}
</Modals>

{#if $location === '/'}
  <Home />
{:else}
  <NavBar>
    {#if $location.startsWith('/poolroller')}
      <PoolRoller />
    {:else if $location.startsWith('/poweredroller')}
      <PoweredRoller />
    {:else if $location.startsWith('/ageroller')}
      <AgeRoller />
    {:else if $location.startsWith('/eyeroller')}
      <EyeRoller />
    {:else if $location.startsWith('/playtestroller')}
      <PlaytestRoller />
    {:else}
      <NotFound />
    {/if}
  </NavBar>
{/if}

<style>
  .backdrop {
    position: fixed;
    z-index: 9;
    top: 0;
    bottom: 0;
    right: 0;
    left: 0;
    background: rgba(0, 0, 0, 0.5);
  }
</style>
