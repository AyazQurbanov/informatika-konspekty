<script lang="ts">
  import { onMount } from 'svelte';

  interface SearchItem {
    id: string;
    title: string;
    category: string;
    url: string;
    text: string;
  }

  interface Props {
    indexUrl: string;
  }

  let { indexUrl }: Props = $props();

  let query = $state('');
  let open = $state(false);
  let loading = $state(false);
  let items = $state<SearchItem[] | null>(null);
  let selectedIdx = $state(0);
  let inputEl: HTMLInputElement | undefined = $state();

  async function ensureIndex() {
    if (items !== null || loading) return;
    loading = true;
    try {
      const res = await fetch(indexUrl);
      if (res.ok) {
        items = await res.json();
      } else {
        items = [];
      }
    } catch {
      items = [];
    } finally {
      loading = false;
    }
  }

  function escapeRegExp(s: string) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  interface MatchEntry {
    item: SearchItem;
    parts: Array<{ text: string; hit: boolean }>;
  }

  let results = $derived.by<MatchEntry[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q || !items) return [];
    const re = new RegExp(`(${escapeRegExp(q)})`, 'gi');
    const out: MatchEntry[] = [];

    for (const item of items) {
      const lower = item.text.toLowerCase();
      const pos = lower.indexOf(q);
      if (pos === -1) continue;
      const start = Math.max(0, pos - 65);
      const end = Math.min(item.text.length, pos + q.length + 115);
      const slice = (start > 0 ? '…' : '') + item.text.slice(start, end) + (end < item.text.length ? '…' : '');
      const parts = slice.split(re).map((text, idx) => ({ text, hit: idx % 2 === 1 }));
      out.push({ item, parts });
    }
    return out;
  });

  $effect(() => {
    void results.length;
    selectedIdx = 0;
  });

  function openSearch() {
    open = true;
    ensureIndex();
    requestAnimationFrame(() => {
      inputEl?.focus();
      inputEl?.select();
    });
  }

  function closeSearch() {
    open = false;
    query = '';
  }

  function handleKeydown(e: KeyboardEvent) {
    if (!open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSearch();
    } else if (e.key === 'ArrowDown' && results.length > 0) {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % results.length;
    } else if (e.key === 'ArrowUp' && results.length > 0) {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + results.length) % results.length;
    } else if (e.key === 'Enter' && results[selectedIdx]) {
      e.preventDefault();
      window.location.href = results[selectedIdx].item.url;
    }
  }

  onMount(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if ((e.key === '/' && !inInput) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        openSearch();
      }
    };

    const mobileBtn = document.getElementById('mobileSearchBtn');
    const onMobileClick = () => openSearch();

    document.addEventListener('keydown', onGlobalKey);
    mobileBtn?.addEventListener('click', onMobileClick);

    return () => {
      document.removeEventListener('keydown', onGlobalKey);
      mobileBtn?.removeEventListener('click', onMobileClick);
    };
  });
</script>

<div class="sidebar-search">
  <button
    type="button"
    class="search-trigger"
    onclick={openSearch}
    aria-label="Открыть поиск по терминам"
  >
    <svg class="icon icon-sm search-trigger-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
      <circle cx="11" cy="11" r="7.5" />
      <line x1="20.5" y1="20.5" x2="16.5" y2="16.5" />
    </svg>
    <span class="search-trigger-label">Поиск по терминам…</span>
    <span class="search-kbd" aria-hidden="true">/</span>
  </button>
</div>

{#if open}
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <div
    class="search-backdrop"
    role="dialog"
    aria-modal="true"
    aria-label="Поиск по справочнику"
    tabindex="-1"
    onkeydown={handleKeydown}
    onclick={(e) => { if (e.target === e.currentTarget) closeSearch(); }}
  >
    <div class="search-modal">
      <div class="search-modal-head">
        <svg class="icon icon-sm search-modal-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
          <circle cx="11" cy="11" r="7.5" />
          <line x1="20.5" y1="20.5" x2="16.5" y2="16.5" />
        </svg>
        <input
          bind:this={inputEl}
          bind:value={query}
          oninput={ensureIndex}
          type="search"
          id="searchInput"
          class="search-modal-input"
          placeholder="Введи термин, команду или формулу (RAM, $A$1, Like, Undo)…"
          aria-label="Поиск по терминам"
          autocomplete="off"
        />
        {#if query}
          <button type="button" class="btn btn-sm" id="clearSearchBtn" onclick={() => { query = ''; inputEl?.focus(); }}>
            Очистить
          </button>
        {/if}
        <button type="button" class="btn btn-sm" onclick={closeSearch} aria-label="Закрыть поиск">
          Esc
        </button>
      </div>

      <div class="search-modal-body">
        {#if loading}
          <p class="search-status">Загрузка индекса…</p>
        {:else if !query.trim()}
          <div class="search-hints">
            <p>Быстрые запросы по курсу:</p>
            <div class="chips">
              {#each ['RAM', 'Хартли', 'триады', '$A$1', 'COUNT', 'Long Integer', '67 of 83', 'Ctrl + J'] as hint}
                <button type="button" class="chip chip-btn" onclick={() => { query = hint; inputEl?.focus(); }}>
                  {hint}
                </button>
              {/each}
            </div>
          </div>
        {:else if results.length === 0}
          <div class="search-empty">
            <h3>Ничего не нашлось по запросу «{query.trim()}»</h3>
            <p>Попробуй ввести термин, расширение или клавишу (например: «RAM», «кластер», «AutoNumber», «Prolog»).</p>
            <button type="button" class="btn" id="emptyResetBtn" onclick={() => { query = ''; inputEl?.focus(); }}>
              Сбросить запрос
            </button>
          </div>
        {:else}
          <div class="search-meta-bar">
            <span>Найдено тем: <strong class="search-count">{results.length}</strong></span>
            <span class="search-keys-hint"><kbd>↑</kbd> <kbd>↓</kbd> выбор · <kbd>Enter</kbd> открыть</span>
          </div>
          <div class="search-results-list">
            {#each results as entry, i (entry.item.id)}
              <a
                href={entry.item.url}
                class="search-result-item"
                class:selected={i === selectedIdx}
                onmouseenter={() => { selectedIdx = i; }}
              >
                <div class="search-result-head">
                  <span class="search-result-title">{entry.item.title}</span>
                  <span class="search-result-cat">{entry.item.category}</span>
                </div>
                <p class="search-result-snippet">
                  {#each entry.parts as part}
                    {#if part.hit}<mark>{part.text}</mark>{:else}{part.text}{/if}
                  {/each}
                </p>
              </a>
            {/each}
          </div>
        {/if}
      </div>
    </div>
  </div>
{/if}
