<script lang="ts">
  interface CarRecord {
    id: number;
    номер: string;
    марка: string;
    цвет: string;
    год_выпуска: number;
    год_регистрации: number;
    владелец: string;
  }

  const DATASET: CarRecord[] = [
    { id: 1, номер: '10BD123', марка: 'BMW', цвет: 'черный', год_выпуска: 1999, год_регистрации: 2000, владелец: 'Гараев' },
    { id: 2, номер: '90AA405', марка: 'Mercedes', цвет: 'черный', год_выпуска: 2015, год_регистрации: 2019, владелец: 'Мамедов' },
    { id: 3, номер: '10CC312', марка: 'Mercedes', цвет: 'синий', год_выпуска: 2018, год_регистрации: 2020, владелец: 'Джалилли' },
    { id: 4, номер: '99KL078', марка: 'Audi', цвет: 'красный', год_выпуска: 2012, год_регистрации: 2017, владелец: 'Джамилли' },
    { id: 5, номер: '10EE309', марка: 'BMW', цвет: 'синий', год_выпуска: 2016, год_регистрации: 2021, владелец: 'Дадашев' },
    { id: 6, номер: '77MN550', марка: 'Toyota', цвет: 'белый', год_выпуска: 2020, год_регистрации: 2021, владелец: 'Алиев' },
    { id: 7, номер: '90XX834', марка: 'Mercedes', цвет: 'красный', год_выпуска: 2014, год_регистрации: 2018, владелец: 'Гасанов' },
    { id: 8, номер: '10ZZ901', марка: 'BMW', цвет: 'белый', год_выпуска: 2019, год_регистрации: 2020, владелец: 'Мамедов' },
  ];

  interface Preset {
    label: string;
    query: string;
  }

  const PRESETS: Preset[] = [
    { label: 'Все синие', query: 'цвет = "синий"' },
    { label: 'Чёрные Mercedes (AND)', query: 'марка = "Mercedes" AND цвет = "черный"' },
    { label: 'Не красные (NOT)', query: 'NOT (цвет = "красный")' },
    { label: 'Владелец на «Д» (*)', query: 'владелец Like "Д*"' },
    { label: 'Шаблон «?»', query: 'владелец = "Джа?илли"' },
    { label: 'Цифра 3 в номере', query: 'номер Like "*3*"' },
    { label: 'Арифметика (> 3 лет)', query: 'год_регистрации - год_выпуска > 3' },
    { label: 'Сложный (OR + AND)', query: '(марка = "Mercedes" OR марка = "BMW") AND (цвет = "черный" OR цвет = "синий")' },
  ];

  interface Challenge {
    title: string;
    description: string;
    expectedQuery: string;
  }

  const CHALLENGES: Challenge[] = [
    {
      title: 'Простой запрос',
      description: 'Выбери все автомобили синего цвета.',
      expectedQuery: 'цвет = "синий"',
    },
    {
      title: 'Шаблон «*»',
      description: 'Найди все машины, фамилия владельца которых начинается на букву «Д».',
      expectedQuery: 'владелец Like "Д*"',
    },
    {
      title: 'Шаблон «?»',
      description: 'Найди записи с владельцем «Джалилли» или «Джамилли» (отличается 1 буква).',
      expectedQuery: 'владелец = "Джа?илли"',
    },
    {
      title: 'Отрицание',
      description: 'Выбери все автомобили НЕ красного цвета (используй <> или NOT).',
      expectedQuery: 'цвет <> "красный"',
    },
    {
      title: 'Арифметика',
      description: 'Выбери автомобили, у которых между годом выпуска и годом регистрации прошло больше 3 лет.',
      expectedQuery: 'год_регистрации - год_выпуска > 3',
    },
    {
      title: 'Сложный запрос (OR + AND)',
      description: 'Выбери автомобили марки Mercedes или BMW, которые имеют чёрный или синий цвет.',
      expectedQuery: '(марка = "Mercedes" OR марка = "BMW") AND (цвет = "черный" OR цвет = "синий")',
    },
  ];

  // Safe recursive-descent Access query parser (no eval!)
  type Token =
    | { type: 'lparen' | 'rparen' | 'and' | 'or' | 'not' | 'like' | 'op' | 'arith'; val: string }
    | { type: 'str'; val: string }
    | { type: 'num'; val: number }
    | { type: 'ident'; val: string };

  function tokenize(src: string): Token[] {
    const tokens: Token[] = [];
    let i = 0;
    while (i < src.length) {
      const ch = src[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === '(') { tokens.push({ type: 'lparen', val: '(' }); i++; continue; }
      if (ch === ')') { tokens.push({ type: 'rparen', val: ')' }); i++; continue; }
      if (ch === '"' || ch === "'" || ch === '«') {
        const endCh = ch === '«' ? '»' : ch;
        i++;
        let s = '';
        while (i < src.length && src[i] !== endCh) { s += src[i++]; }
        if (i >= src.length) throw new Error('Незакрытые кавычки в строке');
        i++;
        tokens.push({ type: 'str', val: s });
        continue;
      }
      const two = src.slice(i, i + 2);
      if (two === '<>' || two === '>=' || two === '<=') {
        tokens.push({ type: 'op', val: two });
        i += 2;
        continue;
      }
      if (ch === '=' || ch === '>' || ch === '<') {
        tokens.push({ type: 'op', val: ch });
        i++;
        continue;
      }
      if (ch === '+' || ch === '-' || ch === '−') {
        tokens.push({ type: 'arith', val: ch === '−' ? '-' : ch });
        i++;
        continue;
      }
      if (/[0-9]/.test(ch)) {
        let num = '';
        while (i < src.length && /[0-9.]/.test(src[i])) num += src[i++];
        tokens.push({ type: 'num', val: Number(num) });
        continue;
      }
      if (/[A-Za-zА-Яа-яЁё_]/.test(ch)) {
        let id = '';
        while (i < src.length && /[A-Za-zА-Яа-яЁё0-9_]/.test(src[i])) id += src[i++];
        const low = id.toLowerCase();
        if (low === 'and') tokens.push({ type: 'and', val: 'AND' });
        else if (low === 'or') tokens.push({ type: 'or', val: 'OR' });
        else if (low === 'not') tokens.push({ type: 'not', val: 'NOT' });
        else if (low === 'like') tokens.push({ type: 'like', val: 'LIKE' });
        else tokens.push({ type: 'ident', val: low });
        continue;
      }
      throw new Error(`Неожиданный символ: «${ch}»`);
    }
    return tokens;
  }

  function resolveField(row: CarRecord, name: string): string | number {
    const map: Record<string, string | number> = {
      номер: row.номер,
      номер_знак: row.номер,
      марка: row.марка,
      цвет: row.цвет,
      год_выпуска: row.год_выпуска,
      дата_выпуска: row.год_выпуска,
      год_регистрации: row.год_регистрации,
      дата_регистрации: row.год_регистрации,
      владелец: row.владелец,
    };
    if (!(name in map)) {
      throw new Error(`Неизвестное поле: «${name}». Доступны: номер, марка, цвет, год_выпуска, год_регистрации, владелец.`);
    }
    return map[name];
  }

  function matchWildcard(value: string, pattern: string): boolean {
    const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.');
    return new RegExp(`^${escaped}$`, 'i').test(value);
  }

  function evaluateQuery(queryStr: string, rows: CarRecord[]): { rows: CarRecord[]; error: string | null } {
    const trimmed = queryStr.trim();
    if (!trimmed) return { rows, error: null };
    try {
      const tokens = tokenize(trimmed);
      const result: CarRecord[] = [];

      for (const row of rows) {
        let pos = 0;
        const peek = () => tokens[pos];
        const consume = () => tokens[pos++];

        const parseVal = (): string | number => {
          let left = parseAtomVal();
          while (peek()?.type === 'arith') {
            const op = consume().val;
            const right = parseAtomVal();
            const l = Number(left);
            const r = Number(right);
            left = op === '+' ? l + r : l - r;
          }
          return left;
        };

        const parseAtomVal = (): string | number => {
          const t = peek();
          if (!t) throw new Error('Ожидалось поле или значение');
          if (t.type === 'str') { consume(); return t.val; }
          if (t.type === 'num') { consume(); return t.val; }
          if (t.type === 'ident') { consume(); return resolveField(row, t.val); }
          throw new Error(`Неожиданный токен «${t.val}»`);
        };

        const parsePrimary = (): boolean => {
          const t = peek();
          if (!t) throw new Error('Незавершённое условие');
          if (t.type === 'not') {
            consume();
            return !parsePrimary();
          }
          if (t.type === 'lparen') {
            consume();
            const inner = parseOr();
            if (peek()?.type !== 'rparen') throw new Error('Отсутствует закрывающая скобка )');
            consume();
            return inner;
          }
          const left = parseVal();
          const opTok = peek();
          if (!opTok || (opTok.type !== 'op' && opTok.type !== 'like')) {
            throw new Error('Ожидался оператор (=, <>, >, <, >=, <= или Like)');
          }
          consume();
          const right = parseVal();
          const normStr = (v: string | number) => String(v).toLowerCase().replace(/ё/g, 'е');

          if (opTok.type === 'like') {
            return matchWildcard(normStr(left), normStr(right));
          }
          if (opTok.val === '=') {
            if (typeof right === 'string' && (right.includes('*') || right.includes('?'))) {
              return matchWildcard(normStr(left), normStr(right));
            }
            return typeof left === 'number' && typeof right === 'number'
              ? left === right
              : normStr(left) === normStr(right);
          }
          if (opTok.val === '<>') {
            return typeof left === 'number' && typeof right === 'number'
              ? left !== right
              : normStr(left) !== normStr(right);
          }
          const l = Number(left);
          const r = Number(right);
          if (opTok.val === '>') return l > r;
          if (opTok.val === '<') return l < r;
          if (opTok.val === '>=') return l >= r;
          if (opTok.val === '<=') return l <= r;
          return false;
        };

        const parseAnd = (): boolean => {
          let val = parsePrimary();
          while (peek()?.type === 'and') {
            consume();
            const rhs = parsePrimary();
            val = val && rhs;
          }
          return val;
        };

        const parseOr = (): boolean => {
          let val = parseAnd();
          while (peek()?.type === 'or') {
            consume();
            const rhs = parseAnd();
            val = val || rhs;
          }
          return val;
        };

        const ok = parseOr();
        if (pos < tokens.length) throw new Error(`Лишняя часть выражения начиная с «${tokens[pos].val}»`);
        if (ok) result.push(row);
      }

      return { rows: result, error: null };
    } catch (err) {
      return { rows: [], error: err instanceof Error ? err.message : 'Ошибка синтаксиса' };
    }
  }

  let mode = $state<'sandbox' | 'challenge'>('sandbox');
  let query = $state('марка = "Mercedes" AND цвет = "черный"');
  let activeRowIdx = $state(0);
  let challengeIdx = $state(0);
  let showSolution = $state(false);

  function pluralRecords(n: number): string {
    const m10 = n % 10;
    const m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return `${n} подходящая запись`;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} подходящие записи`;
    return `${n} подходящих записей`;
  }

  let evalResult = $derived(evaluateQuery(query, DATASET));
  let filtered = $derived(evalResult.rows);

  $effect(() => {
    if (filtered.length === 0) activeRowIdx = 0;
    else if (activeRowIdx >= filtered.length) activeRowIdx = filtered.length - 1;
  });

  let currentChallenge = $derived(CHALLENGES[challengeIdx]);
  let challengeSolved = $derived.by(() => {
    if (mode !== 'challenge' || evalResult.error || !query.trim()) return false;
    const want = evaluateQuery(currentChallenge.expectedQuery, DATASET).rows.map((r) => r.id).join(',');
    const got = filtered.map((r) => r.id).join(',');
    return want === got;
  });
</script>

<div class="trainer-shell">
  <div class="trainer-tabs" role="tablist" aria-label="Режим песочницы Access">
    <button
      type="button"
      role="tab"
      aria-selected={mode === 'sandbox'}
      class="filter-pill"
      class:active={mode === 'sandbox'}
      onclick={() => { mode = 'sandbox'; }}
    >
      Свободная песочница
    </button>
    <button
      type="button"
      role="tab"
      aria-selected={mode === 'challenge'}
      class="filter-pill"
      class:active={mode === 'challenge'}
      onclick={() => { mode = 'challenge'; query = ''; showSolution = false; }}
    >
      Задачи по запросам ({CHALLENGES.length})
    </button>
  </div>

  <div class="trainer-panel">
    {#if mode === 'sandbox'}
      <div class="ns-presets">
        <span class="ns-preset-label">Готовые примеры:</span>
        {#each PRESETS as p}
          <button type="button" class="chip chip-btn" onclick={() => { query = p.query; activeRowIdx = 0; }}>
            {p.label}
          </button>
        {/each}
        <button type="button" class="chip chip-btn" onclick={() => { query = ''; activeRowIdx = 0; }}>
          Показать все (сброс)
        </button>
      </div>
    {:else}
      <div class="practice-topbar">
        <div class="practice-filters">
          {#each CHALLENGES as _c, i}
            <button
              type="button"
              class="btn btn-sm"
              class:btn-active={challengeIdx === i}
              onclick={() => { challengeIdx = i; query = ''; showSolution = false; }}
            >
              Задача {i + 1}
            </button>
          {/each}
        </div>
        <button type="button" class="btn btn-sm" onclick={() => { showSolution = !showSolution; }}>
          {showSolution ? 'Скрыть решение' : 'Показать решение'}
        </button>
      </div>
      <div class="box-blue" style="margin-bottom: 12px;">
        <div class="box-title">{currentChallenge.title}</div>
        <p style="margin: 0;">{currentChallenge.description}</p>
        {#if showSolution}
          <p style="margin: 8px 0 0; font-size: 0.875rem;">
            Эталонный запрос: <code>{currentChallenge.expectedQuery}</code>
          </p>
        {/if}
      </div>
    {/if}

    <div class="ns-field" style="margin-bottom: 12px;">
      <label for="accessQueryInput">Условие запроса (поля: <code>номер</code>, <code>марка</code>, <code>цвет</code>, <code>год_выпуска</code>, <code>год_регистрации</code>, <code>владелец</code>)</label>
      <input
        id="accessQueryInput"
        type="text"
        class="trainer-input mono"
        bind:value={query}
        placeholder='Например: марка = "BMW" AND цвет = "синий"'
        autocomplete="off"
      />
    </div>

    {#if evalResult.error}
      <div class="callout callout-warn">
        <strong class="label">Ошибка запроса:</strong> {evalResult.error}
      </div>
    {:else if mode === 'challenge' && challengeSolved}
      <div class="callout callout-pos">
        <strong class="label">Задача решена!</strong> Отобрано ровно {pluralRecords(filtered.length)}.
        <button
          type="button"
          class="btn btn-sm"
          style="margin-left: 10px;"
          onclick={() => { challengeIdx = (challengeIdx + 1) % CHALLENGES.length; query = ''; showSolution = false; }}
        >
          Следующая →
        </button>
      </div>
    {/if}

    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th>#ID</th>
            <th>номер</th>
            <th>марка</th>
            <th>цвет</th>
            <th>год_выпуска</th>
            <th>год_регистрации</th>
            <th>владелец</th>
          </tr>
        </thead>
        <tbody>
          {#if filtered.length === 0}
            <tr>
              <td colspan="7" style="text-align:center; color: var(--text-muted); padding: 20px;">
                Нет записей, соответствующих условию запроса.
              </td>
            </tr>
          {:else}
            {#each filtered as row, i (row.id)}
              <tr
                class:access-row-active={i === activeRowIdx}
                onclick={() => { activeRowIdx = i; }}
                style="cursor: pointer;"
              >
                <td><code>{row.id}</code></td>
                <td><code>{row.номер}</code></td>
                <td><strong>{row.марка}</strong></td>
                <td>{row.цвет}</td>
                <td><code>{row.год_выпуска}</code></td>
                <td><code>{row.год_регистрации}</code></td>
                <td>{row.владелец}</td>
              </tr>
            {/each}
          {/if}
        </tbody>
      </table>
    </div>

    <!-- Live Access Record Navigation Bar -->
    <div class="access-nav-bar" aria-label="Интерактивная панель навигации записей Access">
      <span class="access-nav-label">Record:</span>
      <button type="button" class="access-nav-btn" disabled={filtered.length === 0 || activeRowIdx === 0} onclick={() => { activeRowIdx = 0; }} title="Первая запись">|◀</button>
      <button type="button" class="access-nav-btn" disabled={filtered.length === 0 || activeRowIdx === 0} onclick={() => { activeRowIdx = Math.max(0, activeRowIdx - 1); }} title="Предыдущая запись">◀</button>
      <span class="access-nav-counter">
        {filtered.length === 0 ? '0 of 0' : `${activeRowIdx + 1} of ${filtered.length}`}
      </span>
      <button type="button" class="access-nav-btn" disabled={filtered.length === 0 || activeRowIdx >= filtered.length - 1} onclick={() => { activeRowIdx = Math.min(filtered.length - 1, activeRowIdx + 1); }} title="Следующая запись">▶</button>
      <button type="button" class="access-nav-btn" disabled={filtered.length === 0 || activeRowIdx >= filtered.length - 1} onclick={() => { activeRowIdx = filtered.length - 1; }} title="Последняя запись">▶|</button>
      <span class="access-nav-filter" class:filtered={query.trim().length > 0}>
        {query.trim() ? `Filtered (${filtered.length} из ${DATASET.length})` : 'Unfiltered'}
      </span>
    </div>
  </div>
</div>
