<script>
  import { logout, authStore } from '../stores/auth';
  
  let username = '';
  
  authStore.subscribe(value => {
    username = value.username || '';
  });

  function handleLogout() {
    logout();
  }

  function changeTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }
</script>

<div class="navbar bg-base-100 border-b border-primary/20 backdrop-blur-sm">
  <div class="flex-1">
    <a href="/" class="btn btn-ghost text-xl font-bold">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
      <span class="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        KVectors
      </span>
      <span class="text-base-content/60 text-sm ml-1">Admin</span>
    </a>
  </div>
  <div class="flex-none gap-2">
    <div class="dropdown dropdown-end">
      <button tabindex="0" role="button" class="btn btn-ghost gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
        <span class="hidden sm:inline">主题</span>
      </button>
      <ul tabindex="0" role="menu" class="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-200 rounded-box w-52 border border-primary/20">
        <li><button on:click={() => changeTheme('kvectors')}>KVectors (默认)</button></li>
        <li><button on:click={() => changeTheme('business')}>Business</button></li>
        <li><button on:click={() => changeTheme('synthwave')}>Synthwave</button></li>
        <li><button on:click={() => changeTheme('cyberpunk')}>Cyberpunk</button></li>
        <li><button on:click={() => changeTheme('dark')}>Dark</button></li>
      </ul>
    </div>
    
    <div class="dropdown dropdown-end">
      <button tabindex="0" role="button" class="btn btn-ghost btn-circle avatar placeholder">
        <div class="bg-gradient-to-br from-primary to-secondary text-base-100 rounded-full w-10 glow-sm">
          <span class="text-xl font-bold">{username ? username.charAt(0).toUpperCase() : 'U'}</span>
        </div>
      </button>
      <ul tabindex="0" role="menu" class="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-200 rounded-box w-52 border border-primary/20">
        <li class="menu-title">
          <span>{username}</span>
        </li>
        <li><button on:click={handleLogout}>退出登录</button></li>
      </ul>
    </div>
  </div>
</div>
