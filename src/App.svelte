<script>
  import { onMount } from 'svelte';
  import Login from './components/Login.svelte';
  import Dashboard from './components/Dashboard.svelte';
  import { authStore } from './stores/auth';

  let isAuthenticated = false;

  authStore.subscribe(value => {
    isAuthenticated = value.isAuthenticated;
  });
</script>

<main class="min-h-screen bg-base-200">
  {#if isAuthenticated}
    <Dashboard />
  {:else}
    <Login />
  {/if}
</main>
