<script>
  import { createEventDispatcher } from 'svelte';
  import { addVector, queryVectors } from '../services/api';
  
  export let collection;
  
  let activeTab = 'add';
  let loading = false;
  
  // Add Vector
  let vectorInput = '';
  let rid = '';
  let meta = '';
  let addResult = '';
  
  // Query Vector
  let queryVectorInput = '';
  let threshold = 0.7;
  let topK = 10;
  let queryResults = [];

  async function handleAddVector() {
    if (!vectorInput || !rid) return;
    
    loading = true;
    addResult = '';
    try {
      const vector = JSON.parse(vectorInput);
      if (!Array.isArray(vector) || vector.length === 0) {
        addResult = '添加失败: 向量必须是非空数组';
        loading = false;
        return;
      }
      const numVector = vector.map(v => parseFloat(v)).filter(v => !isNaN(v));
      if (numVector.length !== vector.length) {
        addResult = '添加失败: 向量包含非数字值';
        loading = false;
        return;
      }
      const result = await addVector(collection, numVector, rid, meta || null);
      addResult = '添加成功: ' + result.message;
      vectorInput = '';
      rid = '';
      meta = '';
    } catch (error) {
      if (error instanceof SyntaxError) {
        addResult = '添加失败: JSON 格式错误';
      } else {
        addResult = '添加失败: ' + (error.message || '未知错误');
      }
    } finally {
      loading = false;
    }
  }

  async function handleQuery() {
    if (!queryVectorInput) return;
    
    loading = true;
    queryResults = [];
    try {
      const vector = JSON.parse(queryVectorInput);
      if (!Array.isArray(vector) || vector.length === 0) {
        console.error('查询失败: 向量必须是非空数组');
        loading = false;
        return;
      }
      const numVector = vector.map(v => parseFloat(v)).filter(v => !isNaN(v));
      if (numVector.length !== vector.length) {
        console.error('查询失败: 向量包含非数字值');
        loading = false;
        return;
      }
      const result = await queryVectors(collection, numVector, threshold, topK);
      queryResults = result.results || [];
    } catch (error) {
      if (error instanceof SyntaxError) {
        console.error('查询失败: JSON 格式错误');
      } else {
        console.error('查询失败:', error.message || error);
      }
    } finally {
      loading = false;
    }
  }
</script>

<div class="h-full flex flex-col bg-base-100">
  <div class="border-b border-primary/20 bg-base-200 px-6 py-4">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-bold flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
          </svg>
          {collection}
        </h2>
        <p class="text-sm text-base-content/60 mt-1">向量集合管理</p>
      </div>
      <div class="tabs tabs-boxed bg-base-300 border border-primary/20">
        <button 
          class="tab" 
          class:tab-active={activeTab === 'add'}
          on:click={() => activeTab = 'add'}
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          添加向量
        </button>
        <button 
          class="tab" 
          class:tab-active={activeTab === 'query'}
          on:click={() => activeTab = 'query'}
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          查询向量
        </button>
      </div>
    </div>
  </div>
  
  <div class="flex-1 overflow-y-auto p-6">

    {#if activeTab === 'add'}
      <div class="grid grid-cols-2 gap-6 mt-4">
        <div class="space-y-4">
          <div class="form-control">
            <label class="label" for="vector">
              <span class="label-text font-semibold">向量 (JSON 数组)</span>
            </label>
            <textarea 
              id="vector"
              class="textarea textarea-bordered h-32 font-mono text-sm" 
              placeholder="[0.1, 0.2, 0.3, 0.4, 0.5]" 
              bind:value={vectorInput}
            ></textarea>
            <label class="label">
              <span class="label-text-alt">示例: [0.1, 0.2, 0.3]</span>
            </label>
          </div>

          <div class="form-control">
            <label class="label" for="rid">
              <span class="label-text font-semibold">记录ID</span>
            </label>
            <input 
              id="rid"
              type="text" 
              placeholder="唯一标识符" 
              class="input input-bordered" 
              bind:value={rid}
            />
          </div>

          <button 
            class="btn btn-primary w-full" 
            on:click={handleAddVector}
            disabled={loading || !vectorInput || !rid}
          >
            {#if loading}
              <span class="loading loading-spinner"></span>
            {/if}
            添加向量
          </button>
        </div>

        <div class="space-y-4">
          <div class="form-control">
            <label class="label" for="meta">
              <span class="label-text font-semibold">元数据 (JSON 格式，可选)</span>
            </label>
            <textarea 
              id="meta"
              class="textarea textarea-bordered h-48 font-mono text-sm" 
              placeholder='&#123;"key": "value", "description": "..."&#125;' 
              bind:value={meta}
            ></textarea>
            <label class="label">
              <span class="label-text-alt">可以存储任意 JSON 对象</span>
            </label>
          </div>

          {#if addResult}
            <div class="alert" class:alert-success={addResult.includes('成功')} class:alert-error={addResult.includes('失败')}>
              <span>{addResult}</span>
            </div>
          {/if}
        </div>
      </div>
    {:else}
      <div class="grid grid-cols-3 gap-6 mt-4">
        <div class="space-y-4">
          <div class="form-control">
            <label class="label" for="queryVector">
              <span class="label-text font-semibold">查询向量 (JSON 数组)</span>
            </label>
            <textarea 
              id="queryVector"
              class="textarea textarea-bordered h-32 font-mono text-sm" 
              placeholder="[0.1, 0.2, 0.3, 0.4, 0.5]" 
              bind:value={queryVectorInput}
            ></textarea>
            <label class="label">
              <span class="label-text-alt">示例: [0.1, 0.2, 0.3]</span>
            </label>
          </div>

          <div class="form-control">
            <label class="label" for="threshold">
              <span class="label-text font-semibold">相似度阈值</span>
            </label>
            <input 
              id="threshold"
              type="number" 
              step="0.01"
              min="0"
              max="1"
              class="input input-bordered" 
              bind:value={threshold}
            />
            <label class="label">
              <span class="label-text-alt">范围: 0.0 - 1.0</span>
            </label>
          </div>

          <div class="form-control">
            <label class="label" for="topK">
              <span class="label-text font-semibold">返回数量 (Top K)</span>
            </label>
            <input 
              id="topK"
              type="number" 
              min="1"
              max="100"
              class="input input-bordered" 
              bind:value={topK}
            />
            <label class="label">
              <span class="label-text-alt">最多返回的结果数</span>
            </label>
          </div>

          <button 
            class="btn btn-primary w-full btn-lg" 
            on:click={handleQuery}
            disabled={loading || !queryVectorInput}
          >
            {#if loading}
              <span class="loading loading-spinner"></span>
            {/if}
            执行查询
          </button>
        </div>

        <div class="col-span-2">
          <div class="form-control h-full">
            <label class="label">
              <span class="label-text font-semibold">查询结果</span>
              {#if queryResults.length > 0}
                <span class="label-text-alt">共 {queryResults.length} 条结果</span>
              {/if}
            </label>
            
            {#if loading}
              <div class="flex justify-center items-center h-96">
                <span class="loading loading-spinner loading-lg"></span>
              </div>
            {:else if queryResults.length > 0}
              <div class="overflow-auto h-96 border border-base-300 rounded-lg">
                <table class="table table-pin-rows table-zebra">
                  <thead>
                    <tr>
                      <th class="w-20">ID</th>
                      <th class="w-28">相似度分数</th>
                      <th>元数据</th>
                    </tr>
                  </thead>
                  <tbody>
                    {#each queryResults as result, index}
                      <tr>
                        <td>{result.id}</td>
                        <td>
                          <div class="flex items-center gap-2">
                            <span class="font-mono font-semibold">{result.score.toFixed(4)}</span>
                            <progress class="progress progress-primary w-16" value={result.score * 100} max="100"></progress>
                          </div>
                        </td>
                        <td>
                          <pre class="text-xs bg-base-200 p-2 rounded overflow-x-auto">{result.meta || 'N/A'}</pre>
                        </td>
                      </tr>
                    {/each}
                  </tbody>
                </table>
              </div>
            {:else}
              <div class="flex flex-col justify-center items-center h-96 border border-base-300 rounded-lg border-dashed">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-base-content/20 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <p class="text-base-content/60">输入查询向量并点击"执行查询"</p>
              </div>
            {/if}
          </div>
        </div>
      </div>
    {/if}
  </div>
</div>
