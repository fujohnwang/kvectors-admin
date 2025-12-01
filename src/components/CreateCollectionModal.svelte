<script>
  import { createEventDispatcher } from 'svelte';
  
  const dispatch = createEventDispatcher();
  
  let name = '';
  let indexType = 'ANN';
  let compress = 'NEVER';
  let similarityAlg = 'COSINE';
  let transient = false;

  function handleCreate() {
    if (!name) return;
    
    dispatch('create', {
      name,
      indexType,
      compress,
      similarityAlg,
      transient
    });
  }

  function handleClose() {
    dispatch('close');
  }
</script>

<div class="modal modal-open">
  <div class="modal-box max-w-2xl">
    <h3 class="font-bold text-2xl mb-6">创建新集合</h3>
    
    <div class="grid grid-cols-2 gap-6">
      <div class="col-span-2">
        <div class="form-control">
          <label class="label" for="name">
            <span class="label-text font-semibold">集合名称</span>
            <span class="label-text-alt text-error">*必填</span>
          </label>
          <input 
            id="name"
            type="text" 
            placeholder="例如: user_embeddings" 
            class="input input-bordered input-lg" 
            bind:value={name}
          />
        </div>
      </div>

      <div class="form-control">
        <label class="label" for="indexType">
          <span class="label-text font-semibold">索引类型</span>
        </label>
        <select id="indexType" class="select select-bordered" bind:value={indexType}>
          <option value="NO">NO - 无索引</option>
          <option value="ANN">ANN - 近似最近邻</option>
        </select>
        <label class="label">
          <span class="label-text-alt">ANN 适合大规模数据查询</span>
        </label>
      </div>

      <div class="form-control">
        <label class="label" for="compress">
          <span class="label-text font-semibold">压缩方式</span>
        </label>
        <select id="compress" class="select select-bordered" bind:value={compress}>
          <option value="NEVER">NEVER - 不压缩</option>
          <option value="ZSTD">ZSTD - 高压缩率</option>
          <option value="LZ4">LZ4 - 快速压缩</option>
        </select>
        <label class="label">
          <span class="label-text-alt">压缩可节省存储空间</span>
        </label>
      </div>

      <div class="form-control">
        <label class="label" for="similarityAlg">
          <span class="label-text font-semibold">相似度算法</span>
        </label>
        <select id="similarityAlg" class="select select-bordered" bind:value={similarityAlg}>
          <option value="COSINE">COSINE - 余弦相似度</option>
          <option value="DOT_PRODUCT">DOT_PRODUCT - 点积</option>
          <option value="EUCLIDEAN">EUCLIDEAN - 欧氏距离</option>
        </select>
        <label class="label">
          <span class="label-text-alt">选择适合的相似度计算方法</span>
        </label>
      </div>

      <div class="form-control">
        <label class="label cursor-pointer justify-start gap-4">
          <input type="checkbox" class="checkbox checkbox-primary" bind:checked={transient} />
          <div>
            <span class="label-text font-semibold">临时集合</span>
            <p class="text-xs text-base-content/60 mt-1">重启后数据不会持久化</p>
          </div>
        </label>
      </div>
    </div>

    <div class="modal-action mt-8">
      <button class="btn btn-ghost" on:click={handleClose}>取消</button>
      <button class="btn btn-primary btn-lg" on:click={handleCreate} disabled={!name}>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        创建集合
      </button>
    </div>
  </div>
</div>
