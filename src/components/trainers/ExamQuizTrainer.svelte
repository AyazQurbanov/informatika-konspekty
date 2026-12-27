<script lang="ts">
  interface QuizCard {
    id: string;
    topicId: string;
    topicTitle: string;
    category: string;
    q: string;
    a: string;
  }

  interface Props {
    questions: QuizCard[];
    categories: string[];
  }

  let { questions, categories }: Props = $props();

  let selectedCat = $state('ALL');
  let deckLimit = $state<number>(10);
  let stage = $state<'setup' | 'running' | 'done'>('setup');

  let deck = $state<QuizCard[]>([]);
  let idx = $state(0);
  let revealed = $state(false);
  let knownIds = $state<string[]>([]);
  let retryCards = $state<QuizCard[]>([]);

  let pool = $derived(
    selectedCat === 'ALL' ? questions : questions.filter((q) => q.category === selectedCat)
  );

  function shuffle<T>(arr: T[]): T[] {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startSession(customDeck?: QuizCard[]) {
    const source = customDeck ?? shuffle(pool).slice(0, deckLimit === 0 ? pool.length : Math.min(deckLimit, pool.length));
    deck = source;
    idx = 0;
    revealed = false;
    knownIds = [];
    retryCards = [];
    stage = 'running';
  }

  function grade(knew: boolean) {
    const cur = deck[idx];
    if (!cur) return;
    if (knew) knownIds = [...knownIds, cur.id];
    else retryCards = [...retryCards, cur];

    if (idx + 1 < deck.length) {
      idx += 1;
      revealed = false;
    } else {
      stage = 'done';
    }
  }

  let currentCard = $derived(deck[idx]);
  let pctDone = $derived(deck.length ? Math.round(((idx + (stage === 'done' ? 1 : 0)) / deck.length) * 100) : 0);
</script>

<div class="trainer-shell">
  {#if stage === 'setup'}
    <div class="trainer-panel">
      <div class="ns-field" style="margin-bottom: 16px;">
        <span class="ns-label">1. Выбери разделы курса</span>
        <div class="filter-strip" style="margin-bottom: 0;">
          <button
            type="button"
            class="filter-pill"
            class:active={selectedCat === 'ALL'}
            onclick={() => { selectedCat = 'ALL'; }}
          >
            <span>Все разделы</span>
            <span class="filter-count">{questions.length}</span>
          </button>
          {#each categories as cat}
            {@const count = questions.filter((q) => q.category === cat).length}
            <button
              type="button"
              class="filter-pill"
              class:active={selectedCat === cat}
              onclick={() => { selectedCat = cat; }}
            >
              <span>{cat}</span>
              <span class="filter-count">{count}</span>
            </button>
          {/each}
        </div>
      </div>

      <div class="ns-field" style="margin-bottom: 20px;">
        <span class="ns-label">2. Количество вопросов в билете</span>
        <div class="practice-filters">
          {#each [10, 20, 0] as n}
            <button
              type="button"
              class="btn"
              class:btn-active={deckLimit === n}
              onclick={() => { deckLimit = n; }}
            >
              {n === 0 ? `Все (${pool.length})` : `${Math.min(n, pool.length)} вопросов`}
            </button>
          {/each}
        </div>
      </div>

      <button type="button" class="btn btn-primary" onclick={() => startSession()} disabled={pool.length === 0}>
        Начать экзамен ({deckLimit === 0 ? pool.length : Math.min(deckLimit, pool.length)} вопр.) →
      </button>
    </div>
  {:else if stage === 'running' && currentCard}
    <div class="trainer-panel">
      <div class="practice-topbar">
        <div class="practice-stats">
          <span>Вопрос <strong>{idx + 1} / {deck.length}</strong></span>
          <span>Уверенно: <strong>{knownIds.length}</strong></span>
          <span>На повтор: <strong>{retryCards.length}</strong></span>
        </div>
        <button type="button" class="btn btn-sm" onclick={() => { stage = 'setup'; }}>
          Завершить
        </button>
      </div>

      <div class="home-progress-track" style="margin-bottom: 18px;" aria-hidden="true">
        <div class="home-progress-fill" style:transform={`scaleX(${deck.length ? (idx + 1) / deck.length : 0})`}></div>
      </div>

      <div class="exam-card">
        <div class="exam-card-meta">
          <span class="search-result-cat">{currentCard.category}</span>
          <span class="exam-card-topic">{currentCard.topicTitle}</span>
        </div>

        <div class="exam-card-q">{@html currentCard.q}</div>

        {#if revealed}
          <div class="exam-card-a">
            <div class="box-title" style="color: var(--accent);">Ответ по конспекту</div>
            <div>{@html currentCard.a}</div>
          </div>
          <div class="exam-grade-row">
            <button type="button" class="btn btn-done" onclick={() => grade(true)}>
              Знал уверенно
            </button>
            <button type="button" class="btn btn-warn-outline" onclick={() => grade(false)}>
              Повторить позже
            </button>
          </div>
        {:else}
          <button type="button" class="btn btn-primary" onclick={() => { revealed = true; }}>
            Показать ответ
          </button>
        {/if}
      </div>
    </div>
  {:else}
    <div class="trainer-panel">
      <div class="box-green" style="margin-bottom: 16px;">
        <div class="box-title">Сессия завершена</div>
        <p style="margin: 0;">
          Уверенно: <strong>{knownIds.length}</strong> из <strong>{deck.length}</strong>
          ({deck.length ? Math.round((knownIds.length / deck.length) * 100) : 0}%).
          На повторение осталось: <strong>{retryCards.length}</strong>.
        </p>
      </div>

      <div class="practice-filters">
        {#if retryCards.length > 0}
          <button type="button" class="btn btn-primary" onclick={() => startSession(shuffle(retryCards))}>
            Повторить сложные ({retryCards.length}) →
          </button>
        {/if}
        <button type="button" class="btn" onclick={() => startSession()}>
          Новый билет
        </button>
        <button type="button" class="btn" onclick={() => { stage = 'setup'; }}>
          Выбрать разделы
        </button>
      </div>
    </div>
  {/if}
</div>
