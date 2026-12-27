<script lang="ts">
  type Base = 2 | 8 | 10 | 16;
  type Mode = 'converter' | 'practice';
  type PracticeType = 'all' | '10to2' | '2to8' | '2to16' | '16to10' | '8to2';

  let mode = $state<Mode>('converter');

  // Converter state
  let inputBase = $state<Base>(10);
  let inputVal = $state('106');

  const VALID_REGEX: Record<Base, RegExp> = {
    2: /^[01]+$/,
    8: /^[0-7]+$/,
    10: /^[0-9]+$/,
    16: /^[0-9A-Fa-f]+$/,
  };

  let cleaned = $derived(inputVal.trim().replace(/\s+/g, '').toUpperCase());
  let parsedDec = $derived.by<number | null>(() => {
    if (!cleaned || !VALID_REGEX[inputBase].test(cleaned)) return null;
    const n = parseInt(cleaned, inputBase);
    if (!Number.isSafeInteger(n) || n < 0 || n > 1048575) return null;
    return n;
  });

  let binStr = $derived(parsedDec === null ? '' : parsedDec.toString(2));
  let octStr = $derived(parsedDec === null ? '' : parsedDec.toString(8));
  let decStr = $derived(parsedDec === null ? '' : parsedDec.toString(10));
  let hexStr = $derived(parsedDec === null ? '' : parsedDec.toString(16).toUpperCase());

  function groupBits(bin: string, size: 3 | 4): Array<{ bits: string; digit: string }> {
    if (!bin) return [];
    const padLen = (size - (bin.length % size)) % size;
    const padded = '0'.repeat(padLen) + bin;
    const groups: Array<{ bits: string; digit: string }> = [];
    for (let i = 0; i < padded.length; i += size) {
      const chunk = padded.slice(i, i + size);
      const digit = parseInt(chunk, 2).toString(size === 3 ? 8 : 16).toUpperCase();
      groups.push({ bits: chunk, digit });
    }
    return groups;
  }

  let triads = $derived(groupBits(binStr, 3));
  let tetrads = $derived(groupBits(binStr, 4));

  let divisionSteps = $derived.by(() => {
    if (parsedDec === null) return [];
    if (parsedDec === 0) return [{ n: 0, q: 0, r: 0 }];
    const steps: Array<{ n: number; q: number; r: number }> = [];
    let cur = parsedDec;
    while (cur > 0) {
      const q = Math.floor(cur / 2);
      const r = cur % 2;
      steps.push({ n: cur, q, r });
      cur = q;
    }
    return steps;
  });

  let expandedTerms = $derived.by(() => {
    if (parsedDec === null) return [];
    const digits = cleaned.split('');
    return digits.map((ch, idx) => {
      const pow = digits.length - 1 - idx;
      const val = parseInt(ch, inputBase);
      return { ch, val, pow, term: val * Math.pow(inputBase, pow) };
    });
  });

  // Practice state
  interface PracticeTask {
    fromBase: Base;
    toBase: Base;
    promptValue: string;
    answer: string;
    hint: string;
    decValue: number;
  }

  let practiceFilter = $state<PracticeType>('all');
  let userAnswer = $state('');
  let feedback = $state<'idle' | 'correct' | 'wrong'>('idle');
  let correctCount = $state(0);
  let totalCount = $state(0);
  let streak = $state(0);

  function randInt(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function makeTask(kind: PracticeType): PracticeTask {
    const types: Array<Exclude<PracticeType, 'all'>> = ['10to2', '2to8', '2to16', '16to10', '8to2'];
    const chosen = kind === 'all' ? types[randInt(0, types.length - 1)] : kind;

    if (chosen === '10to2') {
      const n = randInt(13, 127);
      return {
        fromBase: 10,
        toBase: 2,
        promptValue: String(n),
        answer: n.toString(2),
        hint: `Последовательно дели ${n} на 2 и запиши остатки снизу вверх.`,
        decValue: n,
      };
    }
    if (chosen === '2to8') {
      const n = randInt(32, 511);
      const b = n.toString(2);
      return {
        fromBase: 2,
        toBase: 8,
        promptValue: b,
        answer: n.toString(8),
        hint: 'Разбей двоичное число справа налево по 3 бита (триады).',
        decValue: n,
      };
    }
    if (chosen === '2to16') {
      const n = randInt(40, 1023);
      const b = n.toString(2);
      return {
        fromBase: 2,
        toBase: 16,
        promptValue: b,
        answer: n.toString(16).toUpperCase(),
        hint: 'Разбей двоичное число справа налево по 4 бита (тетрады).',
        decValue: n,
      };
    }
    if (chosen === '16to10') {
      const n = randInt(26, 255);
      return {
        fromBase: 16,
        toBase: 10,
        promptValue: n.toString(16).toUpperCase(),
        answer: String(n),
        hint: 'Запиши развёрнутую форму по степеням 16 (A=10, B=11, C=12, D=13, E=14, F=15).',
        decValue: n,
      };
    }
    const n = randInt(16, 255);
    return {
      fromBase: 8,
      toBase: 2,
      promptValue: n.toString(8),
      answer: n.toString(2),
      hint: 'Замени каждую восьмеричную цифру соответствующей триадой (ведущие нули в начале можно опустить).',
      decValue: n,
    };
  }

  let task = $state<PracticeTask>(makeTask('all'));

  function nextTask(kind: PracticeType = practiceFilter) {
    practiceFilter = kind;
    task = makeTask(kind);
    userAnswer = '';
    feedback = 'idle';
  }

  function checkAnswer(e: SubmitEvent) {
    e.preventDefault();
    if (!userAnswer.trim() || feedback !== 'idle') return;
    const norm = userAnswer.trim().replace(/\s+/g, '').replace(/^0+(?=.)/, '').toUpperCase();
    totalCount += 1;
    if (norm === task.answer) {
      feedback = 'correct';
      correctCount += 1;
      streak += 1;
    } else {
      feedback = 'wrong';
      streak = 0;
    }
  }
</script>

<div class="trainer-shell">
  <div class="trainer-tabs" role="tablist" aria-label="Режим тренажёра систем счисления">
    <button
      type="button"
      role="tab"
      aria-selected={mode === 'converter'}
      class="filter-pill"
      class:active={mode === 'converter'}
      onclick={() => { mode = 'converter'; }}
    >
      Конвертер с пошаговым разбором
    </button>
    <button
      type="button"
      role="tab"
      aria-selected={mode === 'practice'}
      class="filter-pill"
      class:active={mode === 'practice'}
      onclick={() => { mode = 'practice'; }}
    >
      Экзаменационная практика
    </button>
  </div>

  {#if mode === 'converter'}
    <div class="trainer-panel">
      <div class="ns-controls">
        <div class="ns-field">
          <label for="nsInput">Число (до 1 048 575<sub>10</sub>)</label>
          <input
            id="nsInput"
            type="text"
            class="trainer-input mono"
            bind:value={inputVal}
            placeholder="Например: 106 или E275"
            autocomplete="off"
          />
        </div>
        <div class="ns-field">
          <span class="ns-label">Исходное основание</span>
          <div class="ns-base-group" role="group" aria-label="Выбор основания">
            {#each [2, 8, 10, 16] as b}
              <button
                type="button"
                class="btn"
                class:btn-active={inputBase === b}
                onclick={() => {
                  const prev = parsedDec;
                  inputBase = b as Base;
                  if (prev !== null) inputVal = prev.toString(b).toUpperCase();
                }}
              >
                {b}-ная
              </button>
            {/each}
          </div>
        </div>
      </div>

      <div class="ns-presets">
        <span class="ns-preset-label">Примеры из учебника:</span>
        <button type="button" class="chip chip-btn" onclick={() => { inputBase = 10; inputVal = '87'; }}>87<sub>10</sub></button>
        <button type="button" class="chip chip-btn" onclick={() => { inputBase = 2; inputVal = '1100010101111'; }}>1100010101111<sub>2</sub></button>
        <button type="button" class="chip chip-btn" onclick={() => { inputBase = 16; inputVal = '5AF'; }}>5AF<sub>16</sub></button>
        <button type="button" class="chip chip-btn" onclick={() => { inputBase = 16; inputVal = 'E275'; }}>E275<sub>16</sub></button>
      </div>

      {#if parsedDec === null}
        <div class="callout callout-warn">
          <strong class="label">Некорректная запись:</strong> для {inputBase}-ной системы допустимы только её цифры (и целое число не больше <code>1 048 575</code>).
        </div>
      {:else}
        <div class="ns-results-grid">
          <div class="ns-result-box" class:highlight={inputBase === 2}>
            <span class="ns-result-head">Двоичная (основание 2)</span>
            <code class="ns-result-val">{binStr}<sub>2</sub></code>
          </div>
          <div class="ns-result-box" class:highlight={inputBase === 8}>
            <span class="ns-result-head">Восьмеричная (основание 8)</span>
            <code class="ns-result-val">{octStr}<sub>8</sub></code>
          </div>
          <div class="ns-result-box" class:highlight={inputBase === 10}>
            <span class="ns-result-head">Десятичная (основание 10)</span>
            <code class="ns-result-val">{decStr}<sub>10</sub></code>
          </div>
          <div class="ns-result-box" class:highlight={inputBase === 16}>
            <span class="ns-result-head">Шестнадцатеричная (основание 16)</span>
            <code class="ns-result-val">{hexStr}<sub>16</sub></code>
          </div>
        </div>

        <div class="ns-breakdown">
          <h3>1. Развёрнутая форма ({cleaned}<sub>{inputBase}</sub> → 10-ная)</h3>
          <div class="path-box">
            {cleaned}<sub>{inputBase}</sub> =
            {#each expandedTerms as t, i}
              {i > 0 ? ' + ' : ''}{t.val}·{inputBase}<sup>{t.pow}</sup>
            {/each}
            = {decStr}<sub>10</sub>
          </div>

          <h3>2. Группировка битов справа налево (триады и тетрады)</h3>
          <div class="bit-groups-block">
            <div class="bit-row">
              <span class="bit-row-label">2 → 8 (триады по 3 бита):</span>
              <div class="bit-cells">
                {#each triads as g}
                  <div class="bit-cell bit-cell--info">
                    <span class="bit-bits">{g.bits}</span>
                    <span class="bit-digit">{g.digit}</span>
                  </div>
                {/each}
                <span class="bit-eq">= <strong>{octStr}<sub>8</sub></strong></span>
              </div>
            </div>

            <div class="bit-row">
              <span class="bit-row-label">2 → 16 (тетрады по 4 бита):</span>
              <div class="bit-cells">
                {#each tetrads as g}
                  <div class="bit-cell bit-cell--alt">
                    <span class="bit-bits">{g.bits}</span>
                    <span class="bit-digit">{g.digit}</span>
                  </div>
                {/each}
                <span class="bit-eq">= <strong>{hexStr}<sub>16</sub></strong></span>
              </div>
            </div>
          </div>

          {#if divisionSteps.length <= 16}
            <h3>3. Деление на 2 (10 → 2, остатки снизу вверх)</h3>
            <div class="table-scroll">
              <table>
                <thead>
                  <tr><th>Делимое</th><th>Частное (÷ 2)</th><th>Остаток (бит)</th></tr>
                </thead>
                <tbody>
                  {#each divisionSteps as s}
                    <tr>
                      <td><code>{s.n}</code></td>
                      <td><code>{s.q}</code></td>
                      <td><strong class="hl">{s.r}</strong></td>
                    </tr>
                  {/each}
                </tbody>
              </table>
            </div>
          {/if}
        </div>
      {/if}
    </div>
  {:else}
    <div class="trainer-panel">
      <div class="practice-topbar">
        <div class="practice-filters">
          {#each [
            ['all', 'Все типы'],
            ['10to2', '10 → 2'],
            ['2to8', '2 → 8'],
            ['2to16', '2 → 16'],
            ['16to10', '16 → 10'],
            ['8to2', '8 → 2'],
          ] as [id, label]}
            <button
              type="button"
              class="btn btn-sm"
              class:btn-active={practiceFilter === id}
              onclick={() => nextTask(id as PracticeType)}
            >
              {label}
            </button>
          {/each}
        </div>
        <div class="practice-stats">
          <span>Верно: <strong>{correctCount} / {totalCount}</strong></span>
          <span>Серия: <strong>{streak}</strong></span>
        </div>
      </div>

      <div class="practice-card">
        <div class="practice-question">
          Переведи число <code class="practice-num">{task.promptValue}<sub>{task.fromBase}</sub></code> в <strong>{task.toBase}-ную</strong> систему счисления:
        </div>

        <form class="practice-form" onsubmit={checkAnswer}>
          <input
            type="text"
            class="trainer-input mono"
            bind:value={userAnswer}
            placeholder={`Ответ в ${task.toBase}-ной системе`}
            disabled={feedback !== 'idle'}
            autocomplete="off"
          />
          {#if feedback === 'idle'}
            <button type="submit" class="btn btn-primary">Проверить</button>
          {:else}
            <button type="button" class="btn btn-primary" onclick={() => nextTask()}>Следующая задача →</button>
          {/if}
        </form>

        {#if feedback === 'correct'}
          <div class="callout callout-pos">
            <strong class="label">Верно!</strong> <code>{task.promptValue}<sub>{task.fromBase}</sub> = {task.answer}<sub>{task.toBase}</sub></code> (в десятичной: <code>{task.decValue}<sub>10</sub></code>).
          </div>
        {:else if feedback === 'wrong'}
          <div class="box-rose">
            <div class="box-title">Неверно — правильный ответ: <code>{task.answer}<sub>{task.toBase}</sub></code></div>
            <p style="margin: 0 0 6px;">{task.hint}</p>
            <p style="margin: 0; font-size: 0.875rem;">
              Промежуточная проверка: <code>{task.decValue}<sub>10</sub> = {task.decValue.toString(2)}<sub>2</sub> = {task.decValue.toString(8)}<sub>8</sub> = {task.decValue.toString(16).toUpperCase()}<sub>16</sub></code>.
            </p>
          </div>
        {:else}
          <p class="practice-hint">Подсказка: {task.hint}</p>
        {/if}
      </div>
    </div>
  {/if}
</div>
