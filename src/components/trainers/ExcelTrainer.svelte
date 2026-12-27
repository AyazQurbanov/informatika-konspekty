<script lang="ts">
  type Tab = 'refs' | 'funcs';

  interface RefTask {
    id: number;
    fromCol: number; // 0=A..4=E
    fromRow: number; // 1..5
    toCol: number;
    toRow: number;
    formula: string;
    expected: string;
    explanation: string;
  }

  interface FuncTask {
    id: number;
    grid: Array<Array<string>>; // 4 rows x 4 cols (A1:D4)
    formula: string;
    expected: string;
    explanation: string;
  }

  const COLS = ['A', 'B', 'C', 'D', 'E'];

  const REF_TASKS: RefTask[] = [
    {
      id: 1,
      fromCol: 4, fromRow: 2, toCol: 4, toRow: 5,
      formula: '=$A$1*D2',
      expected: '=$A$1*D5',
      explanation: 'Абсолютная ссылка $A$1 не меняется; относительная D2 сдвигается на +3 строки → D5.',
    },
    {
      id: 2,
      fromCol: 2, fromRow: 2, toCol: 4, toRow: 4,
      formula: '=A2+B$1',
      expected: '=C4+D$1',
      explanation: 'Сдвиг: +2 столбца и +2 строки. A2 → C4; в B$1 строка 1 закреплена ($1), меняется только столбец B → D.',
    },
    {
      id: 3,
      fromCol: 1, fromRow: 3, toCol: 3, toRow: 5,
      formula: '=$A3*B$2',
      expected: '=$A5*D$2',
      explanation: 'Сдвиг: +2 столбца, +2 строки. В $A3 столбец A закреплён ($A), строка 3 → 5. В B$2 строка 2 закреплена ($2), столбец B → D.',
    },
    {
      id: 4,
      fromCol: 3, fromRow: 4, toCol: 1, toRow: 2,
      formula: '=C4-$A$2',
      expected: '=A2-$A$2',
      explanation: 'Сдвиг: −2 столбца, −2 строки. C4 → A2; абсолютная ссылка $A$2 остаётся без изменений.',
    },
    {
      id: 5,
      fromCol: 2, fromRow: 1, toCol: 4, toRow: 3,
      formula: '=B1+$B1+B$1+$B$1',
      expected: '=D3+$B3+D$1+$B$1',
      explanation: 'Сдвиг: +2 столбца, +2 строки. B1→D3 (оба), $B1→$B3 (только строка), B$1→D$1 (только столбец), $B$1→$B$1 (заморожены оба).',
    },
  ];

  const FUNC_TASKS: FuncTask[] = [
    {
      id: 1,
      grid: [
        ['7', '10', 'A', '4'],
        ['', '0', '5', ''],
        ['A', '2', '0', '8'],
        ['0', '6', 'текст', '12'],
      ],
      formula: '=COUNT(A1:A4)',
      expected: '2',
      explanation: 'COUNT считает только числовые ячейки: A1=7 и A4=0 (число 0 считается!). Пустая A2 и текст "A" в A3 не считаются → 2.',
    },
    {
      id: 2,
      grid: [
        ['7', '10', 'A', '4'],
        ['', '0', '5', ''],
        ['A', '2', '0', '8'],
        ['0', '6', 'текст', '12'],
      ],
      formula: '=SUM(B1:B4)',
      expected: '18',
      explanation: 'SUM складывает числовые значения диапазона B1:B4: 10 + 0 + 2 + 6 = 18.',
    },
    {
      id: 3,
      grid: [
        ['7', '10', 'A', '4'],
        ['', '0', '5', ''],
        ['A', '2', '0', '8'],
        ['0', '6', 'текст', '12'],
      ],
      formula: '=AVERAGE(D1:D4)',
      expected: '8',
      explanation: 'В D1:D4 три числовые ячейки (4, 8, 12) и одна пустая D2 (пустая не участвует в делителе!): (4 + 8 + 12) / 3 = 8.',
    },
    {
      id: 4,
      grid: [
        ['7', '10', 'A', '4'],
        ['', '0', '5', ''],
        ['A', '2', '0', '8'],
        ['0', '6', 'текст', '12'],
      ],
      formula: '=MAX(A1:D1)+MIN(B1:B4)',
      expected: '10',
      explanation: 'MAX(A1:D1) игнорирует текст "A" → максимум 10. MIN(B1:B4) = 0. Итог: 10 + 0 = 10.',
    },
    {
      id: 5,
      grid: [
        ['7', '10', 'A', '4'],
        ['', '0', '5', ''],
        ['A', '2', '0', '8'],
        ['0', '6', 'текст', '12'],
      ],
      formula: '=ROWS(B2:D4)*COLUMNS(B2:D4)',
      expected: '9',
      explanation: 'Строк: 4 − 2 + 1 = 3. Столбцов: D(4) − B(2) + 1 = 3. Всего ячеек: 3 × 3 = 9.',
    },
    {
      id: 6,
      grid: [
        ['7', '10', 'A', '4'],
        ['', '0', '5', ''],
        ['A', '2', '0', '8'],
        ['0', '6', 'текст', '12'],
      ],
      formula: '=A1+A2',
      expected: '7',
      explanation: 'В обычной арифметической формуле пустая ячейка A2 участвует как 0: 7 + 0 = 7.',
    },
  ];

  let tab = $state<Tab>('refs');
  let refIdx = $state(0);
  let refInput = $state('');
  let refStatus = $state<'idle' | 'correct' | 'wrong'>('idle');
  let refScore = $state(0);

  let funcIdx = $state(0);
  let funcInput = $state('');
  let funcStatus = $state<'idle' | 'correct' | 'wrong'>('idle');
  let funcScore = $state(0);

  let currentRef = $derived(REF_TASKS[refIdx]);
  let currentFunc = $derived(FUNC_TASKS[funcIdx]);

  function cellName(col: number, row: number) {
    return `${COLS[col]}${row}`;
  }

  function checkRef(e: SubmitEvent) {
    e.preventDefault();
    if (!refInput.trim() || refStatus !== 'idle') return;
    const norm = refInput.trim().replace(/\s+/g, '').toUpperCase();
    const want = currentRef.expected.toUpperCase();
    if (norm === want || `=${norm}` === want) {
      refStatus = 'correct';
      refScore += 1;
    } else {
      refStatus = 'wrong';
    }
  }

  function selectRef(idx: number) {
    refIdx = idx;
    refInput = '';
    refStatus = 'idle';
  }

  function checkFunc(e: SubmitEvent) {
    e.preventDefault();
    if (!funcInput.trim() || funcStatus !== 'idle') return;
    const norm = funcInput.trim().replace(',', '.');
    if (norm === currentFunc.expected) {
      funcStatus = 'correct';
      funcScore += 1;
    } else {
      funcStatus = 'wrong';
    }
  }

  function selectFunc(idx: number) {
    funcIdx = idx;
    funcInput = '';
    funcStatus = 'idle';
  }
</script>

<div class="trainer-shell">
  <div class="trainer-tabs" role="tablist" aria-label="Режим тренажёра Excel">
    <button
      type="button"
      role="tab"
      aria-selected={tab === 'refs'}
      class="filter-pill"
      class:active={tab === 'refs'}
      onclick={() => { tab = 'refs'; }}
    >
      Копирование ссылок ($A$1)
    </button>
    <button
      type="button"
      role="tab"
      aria-selected={tab === 'funcs'}
      class="filter-pill"
      class:active={tab === 'funcs'}
      onclick={() => { tab = 'funcs'; }}
    >
      Функции и ловушки (COUNT, SUM, AVERAGE)
    </button>
  </div>

  {#if tab === 'refs'}
    <div class="trainer-panel">
      <div class="practice-topbar">
        <div class="practice-filters">
          {#each REF_TASKS as t, i}
            <button
              type="button"
              class="btn btn-sm"
              class:btn-active={refIdx === i}
              onclick={() => selectRef(i)}
            >
              Задача {i + 1}
            </button>
          {/each}
        </div>
        <div class="practice-stats">
          <span>Решено верно: <strong>{refScore}</strong></span>
        </div>
      </div>

      <p class="practice-question">
        В ячейке <code>{cellName(currentRef.fromCol, currentRef.fromRow)}</code> записана формула
        <code class="practice-num">{currentRef.formula}</code>. Какой вид она примет после копирования в ячейку
        <code>{cellName(currentRef.toCol, currentRef.toRow)}</code>?
      </p>

      <div class="table-scroll">
        <table class="excel-grid">
          <thead>
            <tr>
              <th class="excel-corner"></th>
              {#each COLS as col}
                <th style="text-align:center;">{col}</th>
              {/each}
            </tr>
          </thead>
          <tbody>
            {#each [1, 2, 3, 4, 5] as r}
              <tr>
                <th class="excel-row-head">{r}</th>
                {#each COLS as _c, cIdx}
                  {@const isFrom = cIdx === currentRef.fromCol && r === currentRef.fromRow}
                  {@const isTo = cIdx === currentRef.toCol && r === currentRef.toRow}
                  <td class:excel-from={isFrom} class:excel-to={isTo}>
                    {#if isFrom}
                      <code>{currentRef.formula}</code>
                    {:else if isTo}
                      <code>{refStatus === 'idle' ? '?' : currentRef.expected}</code>
                    {:else}
                      <span class="excel-empty">·</span>
                    {/if}
                  </td>
                {/each}
              </tr>
            {/each}
          </tbody>
        </table>
      </div>

      <div class="excel-shift-meta">
        <span>Сдвиг столбца: <strong>{currentRef.toCol - currentRef.fromCol >= 0 ? `+${currentRef.toCol - currentRef.fromCol}` : currentRef.toCol - currentRef.fromCol}</strong></span>
        <span>Сдвиг строки: <strong>{currentRef.toRow - currentRef.fromRow >= 0 ? `+${currentRef.toRow - currentRef.fromRow}` : currentRef.toRow - currentRef.fromRow}</strong></span>
      </div>

      <form class="practice-form" onsubmit={checkRef}>
        <input
          type="text"
          class="trainer-input mono"
          bind:value={refInput}
          placeholder="Например: =$A$1*D5"
          disabled={refStatus !== 'idle'}
          autocomplete="off"
        />
        {#if refStatus === 'idle'}
          <button type="submit" class="btn btn-primary">Проверить</button>
        {:else}
          <button type="button" class="btn btn-primary" onclick={() => selectRef((refIdx + 1) % REF_TASKS.length)}>
            Следующая задача →
          </button>
        {/if}
      </form>

      {#if refStatus === 'correct'}
        <div class="callout callout-pos">
          <strong class="label">Верно!</strong> {currentRef.explanation}
        </div>
      {:else if refStatus === 'wrong'}
        <div class="box-rose">
          <div class="box-title">Неверно — правильная формула: <code>{currentRef.expected}</code></div>
          <p style="margin: 0;">{currentRef.explanation}</p>
        </div>
      {/if}
    </div>
  {:else}
    <div class="trainer-panel">
      <div class="practice-topbar">
        <div class="practice-filters">
          {#each FUNC_TASKS as _t, i}
            <button
              type="button"
              class="btn btn-sm"
              class:btn-active={funcIdx === i}
              onclick={() => selectFunc(i)}
            >
              Задача {i + 1}
            </button>
          {/each}
        </div>
        <div class="practice-stats">
          <span>Решено верно: <strong>{funcScore}</strong></span>
        </div>
      </div>

      <div class="table-scroll">
        <table class="excel-grid">
          <thead>
            <tr>
              <th class="excel-corner"></th>
              <th style="text-align:center;">A</th>
              <th style="text-align:center;">B</th>
              <th style="text-align:center;">C</th>
              <th style="text-align:center;">D</th>
            </tr>
          </thead>
          <tbody>
            {#each currentFunc.grid as row, rIdx}
              <tr>
                <th class="excel-row-head">{rIdx + 1}</th>
                {#each row as cell}
                  <td style="text-align:center;">
                    {#if cell === ''}
                      <span class="excel-empty">(пусто)</span>
                    {:else}
                      <code>{cell}</code>
                    {/if}
                  </td>
                {/each}
              </tr>
            {/each}
          </tbody>
        </table>
      </div>

      <p class="practice-question">
        Что вернёт формула <code class="practice-num">{currentFunc.formula}</code> для таблицы выше?
      </p>

      <form class="practice-form" onsubmit={checkFunc}>
        <input
          type="text"
          class="trainer-input mono"
          bind:value={funcInput}
          placeholder="Введи числовой результат"
          disabled={funcStatus !== 'idle'}
          autocomplete="off"
        />
        {#if funcStatus === 'idle'}
          <button type="submit" class="btn btn-primary">Проверить</button>
        {:else}
          <button type="button" class="btn btn-primary" onclick={() => selectFunc((funcIdx + 1) % FUNC_TASKS.length)}>
            Следующая задача →
          </button>
        {/if}
      </form>

      {#if funcStatus === 'correct'}
        <div class="callout callout-pos">
          <strong class="label">Верно!</strong> {currentFunc.explanation}
        </div>
      {:else if funcStatus === 'wrong'}
        <div class="box-rose">
          <div class="box-title">Неверно — правильный результат: <code>{currentFunc.expected}</code></div>
          <p style="margin: 0;">{currentFunc.explanation}</p>
        </div>
      {/if}
    </div>
  {/if}
</div>
