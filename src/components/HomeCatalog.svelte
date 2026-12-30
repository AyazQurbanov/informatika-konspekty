<script lang="ts">
  import { onMount } from 'svelte';

  interface CatalogTopic {
    id: string;
    indexCode: string;
    category: string;
    title: string;
    summary: string;
    sectionsCount: number;
    quizCount: number;
    url: string;
  }

  interface TrainerCard {
    slug: string;
    title: string;
    badge: string;
    summary: string;
    url: string;
  }

  interface Props {
    topics: CatalogTopic[];
    categories: string[];
    trainers: TrainerCard[];
    trainersHubUrl: string;
  }

  let { topics, categories, trainers, trainersHubUrl }: Props = $props();

  let activeFilter = $state('ALL');
  let doneIds = $state<string[]>([]);

  function pluralRu(n: number, one: string, few: string, many: string) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  onMount(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('infa-site-done') || '[]');
      if (Array.isArray(saved)) doneIds = saved;
    } catch {}
  });

  let doneSet = $derived(new Set(doneIds));
  let doneCount = $derived(topics.filter((t) => doneSet.has(t.id)).length);
  let pct = $derived(topics.length ? Math.round((doneCount / topics.length) * 100) : 0);
  let totalQuiz = $derived(topics.reduce((sum, t) => sum + t.quizCount, 0));
  let nextTopic = $derived(topics.find((t) => !doneSet.has(t.id)) || topics[0]);

  let ctaLabel = $derived(
    !nextTopic
      ? 'Открыть конспекты'
      : doneCount === 0
        ? `Начать: «${nextTopic.title}»`
        : doneCount === topics.length
          ? 'Повторить курс с начала'
          : `Продолжить: «${nextTopic.title}»`
  );

  let grouped = $derived.by(() => {
    const out: Array<{ category: string; items: CatalogTopic[] }> = [];
    for (const cat of categories) {
      if (activeFilter !== 'ALL' && activeFilter !== cat) continue;
      const items = topics.filter((t) => t.category === cat);
      if (items.length) out.push({ category: cat, items });
    }
    return out;
  });
</script>

<section class="home-header">
  <h1>Справочник по информатике</h1>
  <p class="home-lead">
    Конспекты, схемы, таблицы, формулы, горячие клавиши, самопроверка и интерактивные тренажёры: информация, системы счисления, кодирование, моделирование, Hardware, Software, Windows, Word, Excel, Access и алгоритмы. Нажми <kbd>/</kbd> для быстрого поиска.
  </p>

  <div class="home-action-bar">
    <div class="home-cta-row">
      {#if nextTopic}
        <a class="btn btn-primary" href={nextTopic.url}>
          <span>{ctaLabel}</span>
          <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="13 6 19 12 13 18" />
          </svg>
        </a>
      {/if}
      <a class="btn" href={trainersHubUrl}>
        <span>Тренажёры ({trainers.length})</span>
      </a>
    </div>

    <div class="home-progress-inline" aria-label="Прогресс освоения курса">
      <div class="home-progress-text">
        <span>Изучено <strong>{doneCount} / {topics.length}</strong> ({pct}%)</span>
        <span class="home-progress-sep" aria-hidden="true">·</span>
        <span>{categories.length} {pluralRu(categories.length, 'раздел', 'раздела', 'разделов')}</span>
        <span class="home-progress-sep" aria-hidden="true">·</span>
        <span>{totalQuiz} {pluralRu(totalQuiz, 'вопрос', 'вопроса', 'вопросов')}</span>
      </div>
      <div class="home-progress-track" aria-hidden="true">
        <div class="home-progress-fill" style:transform={`scaleX(${topics.length ? doneCount / topics.length : 0})`}></div>
      </div>
    </div>
  </div>
</section>

<section class="trainers-strip" aria-label="Интерактивные тренажёры">
  <div class="catalog-section-head">
    <h2>Интерактивные тренажёры</h2>
    <a class="catalog-all-link" href={trainersHubUrl}>Все тренажёры →</a>
  </div>
  <div class="trainers-ledger">
    {#each trainers as tr (tr.slug)}
      <a class="trainer-row-link" href={tr.url}>
        <span class="trainer-badge">{tr.badge}</span>
        <div class="trainer-row-body">
          <span class="trainer-row-title">{tr.title}</span>
          <span class="trainer-row-summary">{tr.summary}</span>
        </div>
        <span class="topic-row-arrow" aria-hidden="true">
          <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>
        </span>
      </a>
    {/each}
  </div>
</section>

<div class="filter-strip" role="tablist" aria-label="Фильтр по разделам">
  <button
    type="button"
    role="tab"
    aria-selected={activeFilter === 'ALL'}
    class="filter-pill"
    class:active={activeFilter === 'ALL'}
    onclick={() => { activeFilter = 'ALL'; }}
  >
    <span>Все разделы</span>
    <span class="filter-count">{topics.length}</span>
  </button>
  {#each categories as cat}
    {@const count = topics.filter((t) => t.category === cat).length}
    <button
      type="button"
      role="tab"
      aria-selected={activeFilter === cat}
      class="filter-pill"
      class:active={activeFilter === cat}
      onclick={() => { activeFilter = cat; }}
    >
      <span>{cat}</span>
      <span class="filter-count">{count}</span>
    </button>
  {/each}
</div>

{#each grouped as section (section.category)}
  <section class="catalog-section">
    <div class="catalog-section-head">
      <h2>{section.category}</h2>
      <span class="catalog-count">
        {section.items.length} {pluralRu(section.items.length, 'тема', 'темы', 'тем')}
      </span>
    </div>
    <div class="topic-list">
      {#each section.items as t (t.id)}
        {@const isDone = doneSet.has(t.id)}
        <a class="topic-row-card" href={t.url}>
          <span class="topic-row-index" aria-hidden="true">{t.indexCode}</span>
          <div class="topic-row-main">
            <div class="topic-row-top">
              <span class="topic-row-title">{t.title}</span>
              {#if isDone}
                <span class="status-pill-done">
                  <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  <span>Изучено</span>
                </span>
              {/if}
            </div>
            <p class="topic-row-summary">{t.summary}</p>
          </div>
          <div class="topic-row-meta">
            <span class="meta-stat">Разделов: <strong>{t.sectionsCount}</strong></span>
            <span class="meta-stat">Вопросов: <strong>{t.quizCount}</strong></span>
            <span class="topic-row-arrow" aria-hidden="true">
              <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>
            </span>
          </div>
        </a>
      {/each}
    </div>
  </section>
{/each}
