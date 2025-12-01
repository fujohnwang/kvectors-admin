<script>
  import { onMount } from 'svelte';
  import { collectionsStore, selectedCollection } from '../stores/collections';
  import { listCollections, createCollection } from '../services/api';
  import CreateCollectionModal from './CreateCollectionModal.svelte';
  
  let collections = [];
  let loading = false;
  let showCreateModal = false;
  let currentCollection = null;
  
  collectionsStore.subscribe(value => {
    collections = value;
  });

  selectedCollection.subscribe(value => {
    currentCollection = value;
  });

  async function loadCollections() {
    loading = true;
    try {
      const result = await listCollections();
      collectionsStore.set(result || []);
    } catch (error) {
      console.error('加载集合失败:', error.message || error);
      collectionsStore.set([]);
    } finally {
      loading = false;
    }
  }

  function selectCollection(collection) {
    selectedCollection.set(collection);
  }

  function openCreateModal() {
    showCreateModal = true;
  }

  function closeCreateModal() {
    showCreateModal = false;
  }

  async function handleCreateCollection(event) {
    const config = event.detail;
    try {
      await createCollection(config);
      await loadCollections();
      closeCreateModal();
    } catch (error) {
      console.error('创建集合失败:', error.message || error);
      alert('创建集合失败: ' + (error.message || '未知错误'));
    }
  }

  onMount(() => {
    loadCollections();
  });
</script>

<div class="h-full flex flex-col p-4">
  <div class="flex justify-between items-center mb-4">
    <h2 class="text-xl font-bold">向量集合</h2>
    <button class="btn btn-primary btn-sm" on:click={openCreateModal}>
      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
      </svg>
      新建
    </button>
  </div>

  {#if loading}
    <div class="flex justify-center py-12">
      <span class="loading loading-spinner loading-lg"></span>
    </div>
  {:else if collections.length === 0}
    <div class="text-center py-12 text-base-content/60">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto mb-4 text-base-content/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
      </svg>
      <p class="font-semibold mb-1">暂无集合</p>
      <p class="text-sm">点击"新建"创建第一个集合</p>
    </div>
  {:else}
    <div class="flex-1 overflow-y-auto">
      <ul class="menu bg-base-200 rounded-box">
        {#each collections as collection}
          <li>
            <button 
              on:click={() => selectCollection(collection)}
              class:active={currentCollection === collection}
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
              {collection}
            </button>
          </li>
        {/each}
      </ul>
    </div>
  {/if}

  <div class="mt-4 pt-4 border-t border-base-300">
    <button class="btn btn-sm btn-ghost w-full" on:click={loadCollections}>
      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
      刷新列表
    </button>
  </div>
</div>

{#if showCreateModal}
  <CreateCollectionModal on:create={handleCreateCollection} on:close={closeCreateModal} />
{/if}
