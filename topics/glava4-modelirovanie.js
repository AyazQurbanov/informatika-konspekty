window.registerTopic({
  id: 'glava4-modelirovanie',
  order: 4,
  category: 'Разделы 1–4',
  title: 'Глава 4. Моделирование',
  summary: 'Классификация моделей (статические/динамические, материальные/информационные), таблицы («объект–свойство», «объект–объект»), графы и матрицы, деревья и 5 этапов компьютерного моделирования.',
  tags: ['моделирование', 'модель', 'прототип', 'статические', 'динамические', 'материальные', 'информационные модели', 'таблица', 'объект-свойство', 'объект-объект', 'граф', 'диграф', 'матрица смежности', 'весовая матрица', 'дерево', 'компьютерное моделирование', 'формализация', 'адекватность'],
  definitionHtml: '<strong>Модель</strong> — объект, искусственно созданный с целью <span class="recall">упрощённого представления реального объекта, процесса или события</span>. Процесс создания модели называется <strong>моделированием</strong>.',
  sections: [
    {
      id: '4-1-models',
      shortTitle: '4.1. Модели и классификация',
      title: '4.1. Модели и их классификация. Информационные модели',
      html: `
        <p><strong>Оригинал (прототип)</strong> — реальный объект, модель которого создаётся. Модель не является абсолютной копией прототипа: она отражает лишь исследуемые особенности (напр., прототип — Земля, модель — глобус). Для одного объекта можно создать несколько моделей (человек → робот, удостоверение личности, памятник, манекен).</p>

        <div class="box-blue">
          <div class="box-title">Когда применяется моделирование (4 случая)</div>
          <ol style="margin: 0; padding-left: 20px;">
            <li><strong>При отсутствии прототипа</strong> (древние города, вымершие животные).</li>
            <li><strong>Исследование оригинала опасно или слишком дорого</strong> (ядерный реактор, скафандры).</li>
            <li><strong>Невозможность непосредственного исследования</strong> (Солнечная система, атомы, геологические процессы).</li>
            <li><strong>Проверка свойств до производства</strong> (проектирование самолётов, автомобилей).</li>
          </ol>
        </div>

        <h3>Классификация моделей</h3>
        <table>
          <thead>
            <tr><th style="width: 26%;">Признак деления</th><th>Виды моделей и примеры</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>По областям применения</strong></td>
              <td>
                • <strong>Учебные</strong> (наглядные пособия, симуляторы);<br>
                • <strong>Игровые</strong> (экономические, военные, деловые игры);<br>
                • <strong>Научно-технические</strong> (стенд испытания электроники);<br>
                • <strong>Испытательные</strong> (увеличенные/уменьшённые копии для прогноза);<br>
                • <strong>Имитационные</strong> (подражают реальности, эксперимент повторяют).
              </td>
            </tr>
            <tr>
              <td><strong>По фактору времени</strong></td>
              <td>
                • <strong class="recall">Статические</strong> — свойства со временем <strong>не меняются</strong> (<em>справка о медобследовании</em>).<br>
                • <strong class="recall">Динамические</strong> — свойства со временем <strong>меняются</strong> (<em>медицинская карта в поликлинике</em>).
              </td>
            </tr>
            <tr>
              <td><strong>По форме представления</strong></td>
              <td>
                • <strong class="recall">Материальные</strong> — изготовлены из реальных материалов (<em>модель ДНК, самолёта, макет Девичьей башни, кристаллическая решётка</em>).<br>
                • <strong class="recall">Информационные</strong> — в виде информации (нельзя потрогать): <strong>словесное описание, таблица, схема, рисунок</strong>.
              </td>
            </tr>
          </tbody>
        </table>
      `
    },
    {
      id: '4-2-tables',
      shortTitle: '4.2. Табличная модель',
      title: '4.2. Табличная информационная модель',
      html: `
        <p><strong>Таблица</strong> — представление сведений об объекте в виде прямоугольной сетки. Элементы: <strong>строка</strong> (в т. ч. <em>строка заголовка</em>), <strong>столбец</strong>, <strong>ячейка</strong> (пересечение строки и столбца). Преимущества: наглядность, компактность, лёгкость обозрения.</p>

        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">Тип «объект–свойство»</span>
            <p style="margin: 0 0 6px;">Описывает объекты с <strong class="recall">одинаковым набором свойств</strong>.</p>
            <p style="margin: 0; font-size: 13.5px; color: var(--text-muted);">Примеры: расписание автобусов, табло вылетов авиарейсов.</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Тип «объект–объект»</span>
            <p style="margin: 0 0 6px;">Отражает <strong class="recall">связь между различными объектами</strong>.</p>
            <p style="margin: 0; font-size: 13.5px; color: var(--text-muted);">Пример: таблица расстояний между городами (Баку, Сумгаит, Ширван, Гянджа).</p>
          </div>
        </div>

        <div class="callout callout-info">
          <strong class="label">Применение в задачах:</strong> логические таблицы (в каждой строке и столбце — ровно один «+»), поиск кратчайшего пути по таблице расстояний, пошаговые таблицы состояний (задачи на переливания).
        </div>
      `
    },
    {
      id: '4-3-graphs',
      shortTitle: '4.3. Графы и матрицы',
      title: '4.3. Информационная модель на графах',
      html: `
        <p><strong>Граф</strong> — структура из произвольно соединённых объектов. Используется для описания сложных систем и связей.</p>

        <table>
          <thead>
            <tr><th style="width: 30%;">Термин</th><th>Значение</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Вершины</strong></td><td>Объекты, составляющие граф (нумеруются или обозначаются буквами)</td></tr>
            <tr><td><strong>Рёбра</strong></td><td>Линии, соединяющие вершины (ненаправленные связи)</td></tr>
            <tr><td><strong>Петля</strong></td><td>Ребро, выходящее из вершины и <span class="recall">возвращающееся в ту же вершину</span></td></tr>
            <tr><td><strong>Изолированная вершина</strong></td><td>Вершина, <span class="recall">не имеющая рёбер</span> с другими вершинами</td></tr>
            <tr><td><strong>Путь (маршрут)</strong></td><td>Последовательность рёбер, где конец одного — начало следующего</td></tr>
            <tr><td><strong>Цикл</strong></td><td><span class="recall">Замкнутый путь</span></td></tr>
            <tr><td><strong>Связный граф</strong></td><td>Граф, в котором <span class="recall">любые две вершины соединены путём</span></td></tr>
            <tr><td><strong>Дуги и ориентированный граф (диграф)</strong></td><td><strong>Дуги</strong> — линии со стрелкой (направлением); <strong>диграф</strong> — граф, все линии которого являются дугами (напр., схема переливания групп крови I–IV)</td></tr>
            <tr><td><strong>Взвешенный граф</strong></td><td>Граф, каждому ребру (дуге) которого задано числовое значение — <strong class="recall">вес</strong> (напр., расстояние)</td></tr>
          </tbody>
        </table>

        <h3>3 способа хранения графов в памяти компьютера</h3>
        <div class="grid-3">
          <div class="subcard">
            <div class="subcard-title">Список смежности</div>
            <p>Для каждой вершины перечислены все вершины, соединённые с ней.</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Матрица смежности (n × n)</div>
            <p><code>1</code> — ребро есть, <code>0</code> — нет. Петля даёт <code>1</code> на главной диагонали; изолированная вершина — нулевые строка и столбец.</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Весовая матрица</div>
            <p>Для взвешенных графов: вместо единиц на пересечении записаны <strong>веса рёбер</strong>.</p>
          </div>
        </div>

        <div class="box-green">
          <div class="box-title">Формула подсчёта числа путей в ориентированном графе (без циклов)</div>
          <p style="margin: 0;">Для начальной вершины <code>N(A) = 1</code>. Если в вершину <code>R</code> ведут дуги из <code>X, Y, Z</code>, то <strong class="hl recall">N(R) = N(X) + N(Y) + N(Z)</strong>.</p>
        </div>
      `
    },
    {
      id: '4-4-trees',
      shortTitle: '4.4. Древовидная модель',
      title: '4.4. Древовидная информационная модель',
      html: `
        <p><strong>Дерево</strong> — особый вид графа с <strong>иерархической структурой</strong> («родитель–дитя») <strong class="hl recall">без циклов</strong>.</p>
        <ul>
          <li>В дереве <strong>нет циклов и петель</strong>.</li>
          <li>Между любыми двумя вершинами существует <strong class="recall">только один путь</strong>.</li>
          <li><strong>Корень</strong> — начальная (главная) вершина дерева.</li>
          <li><strong>Листья</strong> — конечные (последние) вершины дерева.</li>
          <li><strong>Путь</strong> — последовательность переходов от корня к нужному узлу.</li>
        </ul>
        <div class="callout callout-info">
          <strong class="label">Примеры:</strong> генеалогическое (родословное) дерево, олимпийская сетка турнира (¼ финала → ½ финала → Финал → Чемпион), дерево перебора вариантов (напр., из цифр 1, 4, 8 без повторения получается <code>3 × 2 × 1 = 6</code> трёхзначных чисел).
        </div>

        <figure class="diagram-figure">
          <svg viewBox="0 0 640 230" role="img" aria-label="Сравнение взвешенного графа с циклом и иерархического дерева без циклов">
            <!-- Left: Weighted Graph -->
            <rect x="8" y="8" width="304" height="214" rx="10" class="svg-box-surface"/>
            <text x="160" y="30" text-anchor="middle" font-size="13.5" class="svg-title">Взвешенный граф (есть цикл)</text>
            <!-- Edges -->
            <g stroke="var(--border-strong)" stroke-width="2">
              <line x1="76" y1="86" x2="210" y2="76"/>
              <line x1="76" y1="86" x2="112" y2="176"/>
              <line x1="210" y1="76" x2="226" y2="172"/>
              <line x1="112" y1="176" x2="226" y2="172"/>
              <line x1="76" y1="86" x2="226" y2="172" stroke="var(--accent)" stroke-dasharray="5 3"/>
            </g>
            <!-- Loop on A -->
            <path d="M58 76 C32 48, 86 42, 74 68" fill="none" stroke="var(--accent-secondary)" stroke-width="1.8"/>
            <text x="38" y="56" font-size="10.5" fill="var(--accent-secondary)">петля</text>
            <!-- Weights -->
            <g font-size="11.5" class="svg-mono" fill="var(--accent)">
              <text x="142" y="72">5</text>
              <text x="78" y="138">3</text>
              <text x="224" y="128">4</text>
              <text x="166" y="192">2</text>
              <text x="158" y="126">7</text>
            </g>
            <!-- Vertices -->
            <g class="svg-node"><circle cx="76" cy="86" r="16" class="svg-box-accent"/><text x="76" y="91" text-anchor="middle" font-size="13" class="svg-mono" fill="var(--text-heading)">A</text></g>
            <g class="svg-node"><circle cx="210" cy="76" r="16" class="svg-box-info"/><text x="210" y="81" text-anchor="middle" font-size="13" class="svg-mono" fill="var(--semantic-info)">B</text></g>
            <g class="svg-node"><circle cx="112" cy="176" r="16" class="svg-box-info"/><text x="112" y="181" text-anchor="middle" font-size="13" class="svg-mono" fill="var(--semantic-info)">C</text></g>
            <g class="svg-node"><circle cx="226" cy="172" r="16" class="svg-box-info"/><text x="226" y="177" text-anchor="middle" font-size="13" class="svg-mono" fill="var(--semantic-info)">D</text></g>
            <!-- Isolated vertex -->
            <g class="svg-node"><circle cx="278" cy="116" r="13" class="svg-box-warn"/><text x="278" y="120" text-anchor="middle" font-size="12" class="svg-mono" fill="var(--semantic-warn)">E</text></g>
            <text x="276" y="144" text-anchor="middle" font-size="10" class="svg-muted">изолир.</text>

            <!-- Right: Tree -->
            <rect x="328" y="8" width="304" height="214" rx="10" class="svg-box-surface"/>
            <text x="480" y="30" text-anchor="middle" font-size="13.5" class="svg-title">Дерево (без циклов и петель)</text>
            <g stroke="var(--border-strong)" stroke-width="2">
              <line x1="480" y1="68" x2="404" y2="122"/>
              <line x1="480" y1="68" x2="556" y2="122"/>
              <line x1="404" y1="122" x2="366" y2="178"/>
              <line x1="404" y1="122" x2="442" y2="178"/>
              <line x1="556" y1="122" x2="518" y2="178"/>
              <line x1="556" y1="122" x2="594" y2="178"/>
            </g>
            <g class="svg-node"><rect x="436" y="50" width="88" height="28" rx="14" class="svg-box-accent"/><text x="480" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-heading)">Корень</text></g>
            <g class="svg-node"><rect x="366" y="108" width="76" height="26" rx="8" class="svg-box-info"/><text x="404" y="125" text-anchor="middle" font-size="11.5" fill="var(--semantic-info)">Узел 1</text></g>
            <g class="svg-node"><rect x="518" y="108" width="76" height="26" rx="8" class="svg-box-info"/><text x="556" y="125" text-anchor="middle" font-size="11.5" fill="var(--semantic-info)">Узел 2</text></g>
            <g class="svg-node"><circle cx="366" cy="184" r="16" class="svg-box-pos"/><text x="366" y="188" text-anchor="middle" font-size="10.5" fill="var(--semantic-pos)">Лист</text></g>
            <g class="svg-node"><circle cx="442" cy="184" r="16" class="svg-box-pos"/><text x="442" y="188" text-anchor="middle" font-size="10.5" fill="var(--semantic-pos)">Лист</text></g>
            <g class="svg-node"><circle cx="518" cy="184" r="16" class="svg-box-pos"/><text x="518" y="188" text-anchor="middle" font-size="10.5" fill="var(--semantic-pos)">Лист</text></g>
            <g class="svg-node"><circle cx="594" cy="184" r="16" class="svg-box-pos"/><text x="594" y="188" text-anchor="middle" font-size="10.5" fill="var(--semantic-pos)">Лист</text></g>
          </svg>
          <figcaption>В графе допускаются циклы, петли и изолированные вершины; в дереве от корня до каждого листа ведёт ровно один путь.</figcaption>
        </figure>
      `
    },
    {
      id: '4-5-computer-modeling',
      shortTitle: '4.5. Компьютерное моделирование',
      title: '4.5. Компьютерное моделирование (5 этапов)',
      html: `
        <p><strong>Компьютерное моделирование</strong> — создание моделей с помощью компьютерной техники и специального или универсального ПО.</p>

        <div class="flow-chain" aria-label="Пять этапов компьютерного моделирования">
          <span class="flow-node">1. Описательная модель</span><span class="flow-arrow">→</span>
          <span class="flow-node">2. Формальная модель</span><span class="flow-arrow">→</span>
          <span class="flow-node flow-node--accent">3. Компьютерная модель</span><span class="flow-arrow">→</span>
          <span class="flow-node">4. Эксперимент</span><span class="flow-arrow">→</span>
          <span class="flow-node flow-node--accent">5. Анализ результатов</span>
        </div>

        <table>
          <thead>
            <tr><th style="width: 30%;">Этап</th><th>Суть этапа и ключевые понятия</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Описательная модель</strong></td>
              <td>Формулировка задачи на естественном языке, определение цели и выделение <strong>существенных свойств (параметров)</strong>.</td>
            </tr>
            <tr>
              <td><strong>2. Формальная модель</strong></td>
              <td><strong>Формализация</strong> — приведение свойств к формальному виду. Наиболее оптимальный язык для ПК — <strong class="recall">математический</strong> (формулы, уравнения, ограничения).</td>
            </tr>
            <tr>
              <td><strong>3. Компьютерная модель</strong></td>
              <td>Выбор программной среды: в среде программирования — <strong>программа</strong> (напр., на Python), в прикладных средах (таблицы, СУБД) — <strong>последовательность технологических приёмов</strong>.</td>
            </tr>
            <tr>
              <td><strong>4. Компьютерный эксперимент</strong></td>
              <td><strong>Тестирование модели</strong> (проверка правильности алгоритма и модели), изменение входных данных и получение результатов.</td>
            </tr>
            <tr>
              <td><strong>5. Анализ и корректировка</strong></td>
              <td>Проверка <strong class="hl recall">адекватности модели</strong> (степени соответствия модели оригиналу). Если результаты не отвечают цели — возврат на предыдущие этапы для корректировки.</td>
            </tr>
          </tbody>
        </table>
      `
    }
  ],
  quiz: [
    {
      q: 'Чем отличаются статические и динамические модели, а также материальные и информационные?',
      a: '<strong>Статические</strong> не меняются во времени (справка о медобследовании), <strong>динамические</strong> меняются (медкарта). <strong>Материальные</strong> сделаны из реальных материалов (глобус, модель ДНК), <strong>информационные</strong> — это текст, таблица, схема или рисунок.'
    },
    {
      q: 'В чём разница между таблицами «объект–свойство» и «объект–объект»?',
      a: '<strong>«Объект–свойство»</strong> описывает объекты с общим набором свойств (расписание рейсов); <strong>«объект–объект»</strong> отражает связи между разными объектами (таблица расстояний между городами).'
    },
    {
      q: 'Чем ориентированный граф (диграф) отличается от неориентированного, а весовая матрица — от матрицы смежности?',
      a: 'В <strong>диграфе</strong> все линии имеют направление (<strong>дуги</strong>). В <strong>матрице смежности</strong> стоят <code>1</code> и <code>0</code>, а в <strong>весовой матрице</strong> — числовые веса рёбер.'
    },
    {
      q: 'Как найти количество путей из начальной вершины A в конечную в ориентированном графе без циклов?',
      a: 'Задать <code>N(A) = 1</code> и для каждой следующей вершины <code>R</code> складывать значения вершин, из которых в неё входят дуги: <code>N(R) = N(X) + N(Y) + ...</code>'
    },
    {
      q: 'Какой граф называется деревом и каковы его главные свойства?',
      a: '<strong>Дерево</strong> — иерархический граф <strong>без циклов и петель</strong>; между любыми двумя вершинами ровно <strong>один путь</strong>; начальная вершина — <strong>корень</strong>, конечные — <strong>листья</strong>.'
    },
    {
      q: 'Назови 5 этапов компьютерного моделирования по порядку и объясни, что такое адекватность модели.',
      a: '1) Описательная модель → 2) Формальная модель → 3) Компьютерная модель → 4) Компьютерный эксперимент → 5) Анализ результатов.<br><strong>Адекватность</strong> — степень соответствия свойств и параметров модели оригиналу.'
    }
  ]
});
