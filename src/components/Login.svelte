<script>
  import { login } from '../stores/auth';
  
  let username = '';
  let password = '';
  let error = '';

  function handleLogin() {
    error = '';
    if (!username || !password) {
      error = '请输入用户名和密码';
      return;
    }
    
    const success = login(username, password);
    if (!success) {
      error = '登录失败';
    }
  }
</script>

<div class="hero min-h-screen bg-base-100 relative overflow-hidden">
  <!-- 背景装饰 -->
  <div class="absolute inset-0 opacity-20">
    <div class="absolute top-20 left-20 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
    <div class="absolute bottom-20 right-20 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
  </div>
  
  <div class="hero-content flex-col relative z-10">
    <div class="text-center mb-8">
      <div class="flex items-center justify-center gap-3 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-primary glow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
      <h1 class="text-6xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
        KVectors
      </h1>
      <p class="text-xl text-base-content/80 font-light">向量数据库管理平台</p>
      <div class="flex gap-2 justify-center mt-4 text-xs text-base-content/50">
        <span class="px-2 py-1 rounded border border-primary/30">AI-Powered</span>
        <span class="px-2 py-1 rounded border border-secondary/30">High Performance</span>
        <span class="px-2 py-1 rounded border border-accent/30">Scalable</span>
      </div>
    </div>
    
    <div class="card w-96 bg-base-200 shadow-2xl border border-primary/20">
      <div class="card-body">
        <h2 class="card-title justify-center mb-4 text-2xl">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
          </svg>
          登录系统
        </h2>
        
        {#if error}
          <div class="alert alert-error">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{error}</span>
          </div>
        {/if}

        <div class="form-control">
          <label class="label" for="username">
            <span class="label-text font-semibold">用户名</span>
          </label>
          <input 
            id="username"
            type="text" 
            placeholder="输入用户名" 
            class="input input-bordered input-primary" 
            bind:value={username}
            on:keypress={(e) => e.key === 'Enter' && handleLogin()}
          />
        </div>

        <div class="form-control">
          <label class="label" for="password">
            <span class="label-text font-semibold">密码</span>
          </label>
          <input 
            id="password"
            type="password" 
            placeholder="输入密码" 
            class="input input-bordered input-primary" 
            bind:value={password}
            on:keypress={(e) => e.key === 'Enter' && handleLogin()}
          />
        </div>

        <div class="form-control mt-6">
          <button class="btn btn-primary btn-lg" on:click={handleLogin}>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            登录
          </button>
        </div>
        
        <div class="text-center mt-4 text-xs text-base-content/50">
          演示模式：任意用户名和密码均可登录
        </div>
      </div>
    </div>
  </div>
</div>
