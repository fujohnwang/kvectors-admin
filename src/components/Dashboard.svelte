<script>
  import { onMount } from 'svelte';
  import Navbar from './Navbar.svelte';
  import CollectionList from './CollectionList.svelte';
  import CollectionDetail from './CollectionDetail.svelte';
  import { selectedCollection } from '../stores/collections';
  
  let currentCollection = null;
  
  selectedCollection.subscribe(value => {
    currentCollection = value;
  });
</script>

<div class="flex flex-col h-screen bg-base-100">
  <Navbar />
  
  <div class="flex-1 flex overflow-hidden">
    <aside class="w-80 bg-base-200 border-r border-primary/20 overflow-y-auto">
      <CollectionList />
    </aside>
    
    <main class="flex-1 overflow-y-auto bg-base-100">
      {#if currentCollection}
        <CollectionDetail collection={currentCollection} />
      {:else}
        <div class="flex items-center justify-center h-full">
          <div class="text-center">
            <div class="relative inline-block mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-24 w-24 text-primary glow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h2 class="text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              欢迎使用 KVectors Admin
            </h2>
            <p class="text-base-content/60 text-lg">请从左侧选择或创建一个向量集合</p>
            <div class="mt-8 flex gap-2 justify-center text-sm text-base-content/40">
              <span class="px-3 py-1 rounded-full border border-primary/30">向量存储</span>
              <span class="px-3 py-1 rounded-full border border-secondary/30">相似度搜索</span>
              <span class="px-3 py-1 rounded-full border border-accent/30">高性能</span>
            </div>
          </div>
        </div>
      {/if}
    </main>
  </div>
</div>
