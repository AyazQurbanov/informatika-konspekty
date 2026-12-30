<script lang="ts">
  type Tab = 'tracer' | 'practice';

  interface TraceStep {
    line: number;
    action: string;
    condition?: string;
    vars: Record<string, string | number>;
    output?: string;
  }

  interface TraceDemo {
    id: string;
    title: string;
    badge: string;
    summary: string;
    codeLines: string[];
    steps: TraceStep[];
    finalSummary: string;
  }

  const DEMOS: TraceDemo[] = [
    {
      id: 'linear-74',
      title: 'Линейное присваивание (§ 11.2, Пример 3)',
      badge: 'Линейный',
      summary: 'Каждая команда «=» вычисляет правую часть и перезаписывает переменную слева.',
      codeLines: [
        '1. a = 5',
        '2. a = 3 · a + 7',
        '3. b = a + 4',
        '4. c = a + 2 · b',
        '5. вывод c',
      ],
      steps: [
        { line: 0, action: 'Присваиваем a = 5', vars: { a: 5, b: '—', c: '—' } },
        { line: 1, action: 'a = 3·5 + 7 = 22 (старое a=5 затирается)', vars: { a: 22, b: '—', c: '—' } },
        { line: 2, action: 'b = 22 + 4 = 26', vars: { a: 22, b: 26, c: '—' } },
        { line: 3, action: 'c = 22 + 2·26 = 74', vars: { a: 22, b: 26, c: 74 } },
        { line: 4, action: 'Выводим результат c', vars: { a: 22, b: 26, c: 74 }, output: '74' },
      ],
      finalSummary: 'Итог: c = 74 (выполнено ровно 5 линейных шагов без пропусков и повторов).',
    },
    {
      id: 'loop-18',
      title: 'Цикл с предусловием (§ 11.3, Пример 3)',
      badge: 'Цикл',
      summary: 'Пока условие b < 16 истинно, удваиваем b и увеличиваем a на 2.',
      codeLines: [
        '1. a = 12; b = 2',
        '2. пока (b < 16):',
        '3.   b = b · 2; a = a + 2',
        '4. вывод a',
      ],
      steps: [
        { line: 0, action: 'Подготовка цикла: a = 12, b = 2', vars: { a: 12, b: 2, проходов: 0 } },
        { line: 1, action: 'Проверка условия', condition: '2 < 16 → да', vars: { a: 12, b: 2, проходов: 0 } },
        { line: 2, action: 'Тело (проход 1): b = 2·2 = 4, a = 12+2 = 14', vars: { a: 14, b: 4, проходов: 1 } },
        { line: 1, action: 'Проверка условия', condition: '4 < 16 → да', vars: { a: 14, b: 4, проходов: 1 } },
        { line: 2, action: 'Тело (проход 2): b = 4·2 = 8, a = 14+2 = 16', vars: { a: 16, b: 8, проходов: 2 } },
        { line: 1, action: 'Проверка условия', condition: '8 < 16 → да', vars: { a: 16, b: 8, проходов: 2 } },
        { line: 2, action: 'Тело (проход 3): b = 8·2 = 16, a = 16+2 = 18', vars: { a: 18, b: 16, проходов: 3 } },
        { line: 1, action: 'Проверка условия', condition: '16 < 16 → нет (выход!)', vars: { a: 18, b: 16, проходов: 3 } },
        { line: 3, action: 'Выводим a = 18', vars: { a: 18, b: 16, проходов: 3 }, output: '18' },
      ],
      finalSummary: 'Тело цикла выполнилось 3 раза; итоговое значение a = 18.',
    },
    {
      id: 'euclid-4',
      title: 'Алгоритм Евклида: НОД(32, 108) (§ 11.3, № 4)',
      badge: 'Цикл + ветвл.',
      summary: 'Пока a ≠ b, из большего числа вычитаем меньшее — в конце оба числа равны НОД.',
      codeLines: [
        '1. a = 32; b = 108',
        '2. пока (a ≠ b):',
        '3.   если a > b → a = a − b, иначе b = b − a',
        '4. вывод a',
      ],
      steps: [
        { line: 0, action: 'Старт: a = 32, b = 108', vars: { a: 32, b: 108 } },
        { line: 2, action: '32 < 108 → b = 108 − 32 = 76', condition: '32 ≠ 108 (да)', vars: { a: 32, b: 76 } },
        { line: 2, action: '32 < 76 → b = 76 − 32 = 44', condition: '32 ≠ 76 (да)', vars: { a: 32, b: 44 } },
        { line: 2, action: '32 < 44 → b = 44 − 32 = 12', condition: '32 ≠ 44 (да)', vars: { a: 32, b: 12 } },
        { line: 2, action: '32 > 12 → a = 32 − 12 = 20', condition: '32 ≠ 12 (да)', vars: { a: 20, b: 12 } },
        { line: 2, action: '20 > 12 → a = 20 − 12 = 8', condition: '20 ≠ 12 (да)', vars: { a: 8, b: 12 } },
        { line: 2, action: '8 < 12 → b = 12 − 8 = 4', condition: '8 ≠ 12 (да)', vars: { a: 8, b: 4 } },
        { line: 2, action: '8 > 4 → a = 8 − 4 = 4', condition: '8 ≠ 4 (да)', vars: { a: 4, b: 4 } },
        { line: 1, action: 'a = b (4 = 4) → выход из цикла', condition: '4 ≠ 4 (нет)', vars: { a: 4, b: 4 } },
        { line: 3, action: 'Выводим a = 4', vars: { a: 4, b: 4 }, output: '4' },
      ],
      finalSummary: 'Итог: a = НОД(32, 108) = 4.',
    },
    {
      id: 'bakalavr-5',
      title: 'Печать «БАКАЛАВР» (Обобщающие, № 3)',
      badge: 'Счётчик',
      summary: 'После начальных замен a = a + b и b = b − a проверяем, сколько раз выполнится цикл a ≥ b.',
      codeLines: [
        '1. a = 1; b = 6',
        '2. a = a + b; b = b − a',
        '3. пока (a ≥ b):',
        '4.   вывод "БАКАЛАВР"; a = a − 1; b = b + 1',
        '5. Конец',
      ],
      steps: [
        { line: 0, action: 'Начало: a = 1, b = 6', vars: { a: 1, b: 6, печатей: 0 } },
        { line: 1, action: 'a = 1 + 6 = 7; затем b = 6 − 7 = −1', vars: { a: 7, b: -1, печатей: 0 } },
        { line: 3, action: '7 ≥ −1 (да) → печать №1; a = 6, b = 0', condition: '7 ≥ −1 (да)', vars: { a: 6, b: 0, печатей: 1 }, output: 'БАКАЛАВР (1)' },
        { line: 3, action: '6 ≥ 0 (да) → печать №2; a = 5, b = 1', condition: '6 ≥ 0 (да)', vars: { a: 5, b: 1, печатей: 2 }, output: 'БАКАЛАВР (2)' },
        { line: 3, action: '5 ≥ 1 (да) → печать №3; a = 4, b = 2', condition: '5 ≥ 1 (да)', vars: { a: 4, b: 2, печатей: 3 }, output: 'БАКАЛАВР (3)' },
        { line: 3, action: '4 ≥ 2 (да) → печать №4; a = 3, b = 3', condition: '4 ≥ 2 (да)', vars: { a: 3, b: 3, печатей: 4 }, output: 'БАКАЛАВР (4)' },
        { line: 3, action: '3 ≥ 3 (да!) → печать №5; a = 2, b = 4', condition: '3 ≥ 3 (да)', vars: { a: 2, b: 4, печатей: 5 }, output: 'БАКАЛАВР (5)' },
        { line: 4, action: '2 ≥ 4 (нет) → Конец', condition: '2 ≥ 4 (нет)', vars: { a: 2, b: 4, печатей: 5 } },
      ],
      finalSummary: 'Слово «БАКАЛАВР» будет напечатано ровно 5 раз (не забываем случай равенства 3 ≥ 3!).',
    },
  ];

  interface PracticeItem {
    id: number;
    source: string;
    prompt: string;
    code?: string;
    expected: string;
    options?: string[];
    explanation: string;
  }

  const PRACTICE_ITEMS: PracticeItem[] = [
    {
      id: 1,
      source: '§ 11.1, № 2',
      prompt: 'Какое из перечисленных понятий НЕ является свойством алгоритма?',
      options: ['Дискретность', 'Результативность', 'Объективность', 'Определённость', 'Массовость'],
      expected: 'Объективность',
      explanation: 'Объективность — свойство информации (Глава 1). У алгоритма ровно 4 свойства: дискретность, определённость, массовость и результативность.',
    },
    {
      id: 2,
      source: '§ 11.2, № 1',
      prompt: 'Какая геометрическая фигура НЕ используется в блок-схемах алгоритмов?',
      options: ['Ромб', 'Трапеция', 'Прямоугольник', 'Параллелограмм', 'Скруглённый прямоугольник'],
      expected: 'Трапеция',
      explanation: 'В блок-схемах используются скруглённый прямоугольник (Начало/Конец), параллелограмм (ввод/вывод), прямоугольник (действие), ромб (условие) и шестиугольник (цикл). Трапеция не используется.',
    },
    {
      id: 3,
      source: '§ 11.2, № 5',
      prompt: 'Найди значение переменной z после выполнения линейного фрагмента:',
      code: 'x = 2\ny = 2 · x + 3\nx = x + y\nz = 2 · y − x',
      expected: '5',
      explanation: 'x = 2 → y = 2·2 + 3 = 7 → x = 2 + 7 = 9 → z = 2·7 − 9 = 5.',
    },
    {
      id: 4,
      source: '§ 11.3, № 2',
      prompt: 'Введены A = 2, B = 3, C = 4. Чему равно F?',
      code: 'если A = B:\n  A = A + C; F = B + C\nиначе если B > C:\n  B = B + C; F = A + B\nиначе:\n  A = A + B; F = A + C',
      expected: '9',
      explanation: 'A = B (2 = 3) — нет; B > C (3 > 4) — нет → выполняется третья ветвь: A = 2 + 3 = 5, затем F = 5 + 4 = 9.',
    },
    {
      id: 5,
      source: '§ 11.3, № 3',
      prompt: 'Чему будет равно a после выполнения цикла?',
      code: 'a = 1; b = 0\nпока (b ≠ 4):\n  b = b + 1\n  a = a · 2\nвывод a',
      expected: '16',
      explanation: 'b=1 → a=2; b=2 → a=4; b=3 → a=8; b=4 → a=16; далее b=4 (выход) → 16.',
    },
    {
      id: 6,
      source: 'Обобщающие, № 1',
      prompt: 'Дано X = 2, Y = 2. Чему равно X после завершения цикла?',
      code: 'пока (X ≤ Y):\n  X = X + X · Y\n  Y = Y + 5\nвывод X',
      expected: '48',
      explanation: 'Шаг 1 (2 ≤ 2, да): X = 2 + 2·2 = 6, Y = 7. Шаг 2 (6 ≤ 7, да): X = 6 + 6·7 = 48, Y = 12. Шаг 3 (48 ≤ 12, нет) → X = 48.',
    },
    {
      id: 7,
      source: 'Обобщающие, № 6',
      prompt: 'После выполнения фрагмента переменная B стала равна 10. Чему было равно исходное A?',
      code: 'B = A + 4\nA = 20 − B\nB = A − B   // итог: B = 10',
      expected: '1',
      explanation: 'B₁ = A₀ + 4; A₁ = 20 − (A₀ + 4) = 16 − A₀; B₂ = (16 − A₀) − (A₀ + 4) = 12 − 2·A₀ = 10 ⇒ 2·A₀ = 2 ⇒ A₀ = 1.',
    },
    {
      id: 8,
      source: 'Обобщающие, № 9',
      prompt: 'Алгоритм: пока X < Y выполнять X = 2·X и Y = Y + 5. Чему будет равно Y на выходе при X = 2, Y = 10?',
      code: 'ввод X = 2, Y = 10\nпока (X < Y):\n  X = 2 · X\n  Y = Y + 5\nвывод Y',
      expected: '30',
      explanation: '(2,10)→(4,15)→(8,20)→(16,25)→(32,30). При 32 < 30 условие ложно → выход, Y = 30.',
    },
  ];

  let tab = $state<Tab>('tracer');
  let demoIdx = $state(0);
  let stepIdx = $state(0);

  let currentDemo = $derived(DEMOS[demoIdx]);
  let currentStep = $derived(currentDemo.steps[stepIdx]);
  let visibleHistory = $derived(currentDemo.steps.slice(0, stepIdx + 1));
  let isFinished = $derived(stepIdx >= currentDemo.steps.length - 1);

  function selectDemo(i: number) {
    demoIdx = i;
    stepIdx = 0;
  }

  let pIdx = $state(0);
  let pInput = $state('');
  let pStatus = $state<'idle' | 'correct' | 'wrong'>('idle');
  let pScore = $state(0);
  let currentP = $derived(PRACTICE_ITEMS[pIdx]);

  function selectPractice(i: number) {
    pIdx = i;
    pInput = '';
    pStatus = 'idle';
  }

  function submitChoice(val: string) {
    if (pStatus !== 'idle') return;
    pInput = val;
    if (val.trim().toLowerCase() === currentP.expected.toLowerCase()) {
      pStatus = 'correct';
      pScore += 1;
    } else {
      pStatus = 'wrong';
    }
  }

  function submitText(e: SubmitEvent) {
    e.preventDefault();
    if (!pInput.trim() || pStatus !== 'idle') return;
    submitChoice(pInput.trim());
  }
</script>

<div class="trainer-shell">
  <div class="trainer-tabs" role="tablist" aria-label="Режим тренажёра алгоритмов">
    <button
      type="button"
      role="tab"
      aria-selected={tab === 'tracer'}
      class="filter-pill"
      class:active={tab === 'tracer'}
      onclick={() => { tab = 'tracer'; }}
    >
      Пошаговая трассировка (4 схемы)
    </button>
    <button
      type="button"
      role="tab"
      aria-selected={tab === 'practice'}
      class="filter-pill"
      class:active={tab === 'practice'}
      onclick={() => { tab = 'practice'; }}
    >
      Практикум Главы 11 ({PRACTICE_ITEMS.length} задач)
    </button>
  </div>

  {#if tab === 'tracer'}
    <div class="trainer-panel">
      <div class="practice-topbar">
        <div class="practice-filters">
          {#each DEMOS as d, i}
            <button
              type="button"
              class="btn btn-sm"
              class:btn-active={demoIdx === i}
              onclick={() => selectDemo(i)}
            >
              {i + 1}. {d.badge}
            </button>
          {/each}
        </div>
        <div class="practice-stats">
          <span>Шаг: <strong>{stepIdx + 1} / {currentDemo.steps.length}</strong></span>
        </div>
      </div>

      <h3 style="margin: 0 0 6px;">{currentDemo.title}</h3>
      <p style="margin: 0 0 14px; font-size: 0.875rem; color: var(--text-muted);">{currentDemo.summary}</p>

      <div class="grid-2" style="align-items: start;">
        <div class="trace-code-box">
          <div class="trace-box-head">Шаги алгоритма</div>
          {#each currentDemo.codeLines as line, i}
            <div class="trace-code-line" class:active={currentStep.line === i}>
              <code>{line}</code>
            </div>
          {/each}
        </div>

        <div class="trace-state-box">
          <div class="trace-box-head">Текущее состояние переменных</div>
          <div class="trace-vars-grid">
            {#each Object.entries(currentStep.vars) as [k, v]}
              <div class="trace-var-cell">
                <span class="trace-var-name">{k}</span>
                <strong class="trace-var-val">{v}</strong>
              </div>
            {/each}
          </div>
          <p class="trace-action-note">
            <strong>Действие:</strong> {currentStep.action}
            {#if currentStep.condition}
              <br /><span class="badge" style="margin-top: 6px;">Условие: {currentStep.condition}</span>
            {/if}
          </p>
        </div>
      </div>

      <div class="practice-filters" style="margin-bottom: 16px;">
        <button
          type="button"
          class="btn btn-primary"
          disabled={isFinished}
          onclick={() => { if (!isFinished) stepIdx += 1; }}
        >
          Следующий шаг →
        </button>
        <button
          type="button"
          class="btn"
          disabled={isFinished}
          onclick={() => { stepIdx = currentDemo.steps.length - 1; }}
        >
          До конца
        </button>
        <button
          type="button"
          class="btn"
          disabled={stepIdx === 0}
          onclick={() => { stepIdx = 0; }}
        >
          Сброс
        </button>
      </div>

      {#if isFinished}
        <div class="callout callout-pos" style="margin-top: 0;">
          <strong class="label">Завершено!</strong> {currentDemo.finalSummary}
        </div>
      {/if}

      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>№</th>
              <th>Действие / Условие</th>
              {#each Object.keys(currentDemo.steps[0].vars) as k}
                <th><code>{k}</code></th>
              {/each}
              <th>Вывод</th>
            </tr>
          </thead>
          <tbody>
            {#each visibleHistory as st, idx}
              <tr class:access-row-active={idx === stepIdx}>
                <td><code>{idx + 1}</code></td>
                <td>{st.action}</td>
                {#each Object.values(st.vars) as v}
                  <td><code>{v}</code></td>
                {/each}
                <td>{st.output ? st.output : '—'}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  {:else}
    <div class="trainer-panel">
      <div class="practice-topbar">
        <div class="practice-filters">
          {#each PRACTICE_ITEMS as _p, i}
            <button
              type="button"
              class="btn btn-sm"
              class:btn-active={pIdx === i}
              onclick={() => selectPractice(i)}
            >
              № {i + 1}
            </button>
          {/each}
        </div>
        <div class="practice-stats">
          <span>Источник: <strong>{currentP.source}</strong></span>
          <span>Верно: <strong>{pScore}</strong></span>
        </div>
      </div>

      <p class="practice-question">{currentP.prompt}</p>

      {#if currentP.code}
        <pre class="trace-pre"><code>{currentP.code}</code></pre>
      {/if}

      {#if currentP.options}
        <div class="practice-filters" style="margin-bottom: 16px;">
          {#each currentP.options as opt}
            <button
              type="button"
              class="btn"
              class:btn-done={pStatus !== 'idle' && opt === currentP.expected}
              class:btn-warn-outline={pStatus === 'wrong' && opt === pInput}
              disabled={pStatus !== 'idle'}
              onclick={() => submitChoice(opt)}
            >
              {opt}
            </button>
          {/each}
        </div>
        {#if pStatus !== 'idle'}
          <button
            type="button"
            class="btn btn-primary"
            style="margin-bottom: 14px;"
            onclick={() => selectPractice((pIdx + 1) % PRACTICE_ITEMS.length)}
          >
            Следующая задача →
          </button>
        {/if}
      {:else}
        <form class="practice-form" onsubmit={submitText}>
          <input
            type="text"
            class="trainer-input mono"
            bind:value={pInput}
            placeholder="Введи числовой ответ"
            disabled={pStatus !== 'idle'}
            autocomplete="off"
          />
          {#if pStatus === 'idle'}
            <button type="submit" class="btn btn-primary">Проверить</button>
          {:else}
            <button
              type="button"
              class="btn btn-primary"
              onclick={() => selectPractice((pIdx + 1) % PRACTICE_ITEMS.length)}
            >
              Следующая задача →
            </button>
          {/if}
        </form>
      {/if}

      {#if pStatus === 'correct'}
        <div class="callout callout-pos">
          <strong class="label">Верно!</strong> {currentP.explanation}
        </div>
      {:else if pStatus === 'wrong'}
        <div class="box-rose">
          <div class="box-title">Неверно — правильный ответ: <code>{currentP.expected}</code></div>
          <p style="margin: 0;">{currentP.explanation}</p>
        </div>
      {/if}
    </div>
  {/if}
</div>
