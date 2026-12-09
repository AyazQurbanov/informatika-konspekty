window.registerTopic({
  id: 'tablichny-redaktor-excel',
  order: 90,
  category: 'Раздел 9. Excel',
  title: 'Электронные таблицы Microsoft Excel',
  summary: 'Устройство рабочей книги и листа, адреса и диапазоны, форматы ячеек, формулы, относительные/абсолютные/смешанные ссылки, функции, даты и время, диаграммы, моделирование и тренды (R²).',
  tags: ['excel', 'электронные таблицы', 'рабочая книга', 'рабочий лист', 'ячейка', 'диапазон', 'xfd', 'формат ячеек', 'формулы', 'ссылки', 'абсолютная ссылка', 'относительная ссылка', 'смешанная ссылка', 'sum', 'average', 'max', 'min', 'count', 'row', 'column', 'date', 'time', 'диаграмма', 'гистограмма', 'круговая диаграмма', 'легенда', 'ряд', 'моделирование', 'регрессия', 'тренд', 'экстраполяция', 'коэффициент детерминации'],
  definitionHtml: '<strong>Microsoft Excel</strong> — табличный процессор из пакета Microsoft Office для <span class="recall">создания электронных таблиц, автоматизации расчётов, построения диаграмм и компьютерного моделирования</span>.',
  sections: [
    {
      id: '9-1-structure',
      shortTitle: '9.1. Окно, книга и размер листа',
      title: '9.1. Назначение Excel, устройство книги и размер рабочего листа',
      html: `
        <p><strong>Microsoft Excel</strong> применяется для составления отчётных таблиц, выполнения расчётов в делопроизводстве и бухгалтерии, построения графиков и диаграмм.</p>
        <ul>
          <li><strong>Рабочая книга (книга)</strong> — файл Excel, который может содержать несколько <strong>рабочих листов</strong> (<code>Sheet1, Sheet2, Sheet3…</code>). Новые листы можно добавлять, а переключение между ними выполняется щелчком по ярлыку листа внизу окна.</li>
          <li><strong>Рабочий лист</strong> — отдельная электронная таблица, состоящая из <strong>строк</strong> (нумеруются числами с <code>1</code>) и <strong>столбцов</strong> (обозначаются латинскими буквами: <code>A, B, …, Z, AA, AB, …, AZ, …</code>).</li>
        </ul>

        <div class="box-blue">
          <div class="box-title">Способы запуска Microsoft Excel</div>
          <ol style="margin: 0; padding-left: 20px;">
            <li>Щёлкнуть по программе Excel в Главном меню (<strong>Пуск</strong>).</li>
            <li>Щёлкнуть по значку Excel на панели быстрого запуска (Панель задач).</li>
            <li>Двойной щелчок по ярлыку Excel на Рабочем столе или по значку программы в её папке.</li>
            <li>Двойной щелчок по значку любого существующего файла Excel.</li>
          </ol>
        </div>

        <h3>Основные элементы окна Excel</h3>
        <table>
          <thead>
            <tr><th style="width: 30%;">Элемент окна</th><th>Назначение</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Строка заголовка</strong></td><td>Показывает имя открытой рабочей книги (например, <code>Book1 - Microsoft Excel</code>) и кнопки управления окном (свернуть, развернуть, закрыть).</td></tr>
            <tr><td><strong>Панель быстрого доступа</strong></td><td>Содержит часто используемые команды (Сохранить, Отменить, Повторить и др.).</td></tr>
            <tr><td><strong>Лента (вкладки)</strong></td><td><code>File, Home, Insert, Page Layout, Formulas, Data, Review, View</code>; внутри каждой вкладки команды объединены в группы (на <code>Home</code>: <code>Clipboard, Font, Alignment, Number, Styles, Cells, Editing</code>).</td></tr>
            <tr><td><strong>Поле имени (адрес ячейки)</strong></td><td>Отображает адрес (ссылку) активной ячейки (например, <code>A1</code>).</td></tr>
            <tr><td><strong>Строка формул</strong></td><td>Находится справа от поля имени; показывает содержимое активной ячейки и служит для ввода/редактирования данных, формул и функций (значок <code>✓</code> подтверждает ввод).</td></tr>
            <tr><td><strong>Рабочая область</strong></td><td>Сетка ячеек с заголовками столбцов сверху, номерами строк слева и ярлыками листов снизу.</td></tr>
            <tr><td><strong>Полосы прокрутки и строка состояния</strong></td><td>Перемещение по листу; отображение сведений о текущем режиме и выделенных данных.</td></tr>
          </tbody>
        </table>

        <div class="box-purple">
          <div class="box-title">Размер рабочего листа и вставка ячеек</div>
          <ul style="margin: 0; padding-left: 20px;">
            <li>В современных версиях Excel 1 рабочий лист содержит <strong class="hl recall">1 048 576 строк</strong> и <strong class="hl recall">16 384 столбца</strong> (последний столбец — <code class="hl recall">XFD</code>).</li>
            <li>Всего на одном листе: <code>1 048 576 × 16 384 =</code> <strong>17 179 869 184</strong> ячейки.</li>
            <li><strong>Важно:</strong> при вставке новых ячеек, строк или столбцов <strong class="recall">размер листа не увеличивается</strong> — существующие ячейки сдвигаются вправо или вниз, а общее число строк и столбцов остаётся фиксированным.</li>
          </ul>
        </div>
      `
    },
    {
      id: '9-2-cells-ranges',
      shortTitle: '9.2. Ячейки, диапазоны и выделение',
      title: '9.2. Ячейка, адрес, диапазон, подсчёт ячеек и выделение',
      html: `
        <ul>
          <li><strong>Ячейка</strong> — место пересечения столбца и строки, в котором хранятся данные.</li>
          <li><strong>Адрес ячейки (ссылка)</strong> — буква столбца + номер строки (сначала столбец, затем строка): <code>B4</code>, <code>C8</code>, <code>BE27</code>.</li>
          <li><strong>Активная (текущая) ячейка</strong> — выделенная ячейка в жирной рамке. Если выделена группа ячеек, активной остаётся <strong>первая выделенная</strong>; ввод с клавиатуры идёт именно в неё.</li>
          <li><strong>Диапазон</strong> — прямоугольная группа смежных ячеек (строка, столбец, прямоугольник; одну ячейку тоже можно считать диапазоном). Задаётся адресами первой и последней ячеек через <strong>двоеточие</strong>: <code>A1:C5</code>, <code>K12:M20</code>.</li>
          <li><strong>Точка с запятой (<code>;</code>)</strong> разделяет отдельные аргументы (несколько диапазонов или ячеек) внутри функции: <code>=SUM(A5:C5;E8:H14)</code>.</li>
        </ul>

        <h3>Выделение и навигация с клавиатуры</h3>
        <figure class="diagram-figure">
          <svg viewBox="0 0 640 215" role="img" aria-label="Сетка Excel: активная ячейка B2 и прямоугольный диапазон D2:F4">
            <text x="16" y="22" font-size="13.5" class="svg-title">Ячейка B2 и прямоугольный диапазон D2:F4</text>
            <!-- Column headers -->
            <g font-size="12" text-anchor="middle" class="svg-mono" fill="var(--text-muted)">
              <rect x="64" y="34" width="90" height="24" class="svg-box"/><text x="109" y="50">A</text>
              <rect x="154" y="34" width="90" height="24" class="svg-box"/><text x="199" y="50">B</text>
              <rect x="244" y="34" width="90" height="24" class="svg-box"/><text x="289" y="50">C</text>
              <rect x="334" y="34" width="90" height="24" class="svg-box"/><text x="379" y="50">D</text>
              <rect x="424" y="34" width="90" height="24" class="svg-box"/><text x="469" y="50">E</text>
              <rect x="514" y="34" width="90" height="24" class="svg-box"/><text x="559" y="50">F</text>
            </g>
            <!-- Row headers + base grid -->
            <g font-size="12" text-anchor="middle" class="svg-mono" fill="var(--text-muted)">
              <rect x="24" y="58" width="40" height="28" class="svg-box"/><text x="44" y="76">1</text>
              <rect x="24" y="86" width="40" height="28" class="svg-box"/><text x="44" y="104">2</text>
              <rect x="24" y="114" width="40" height="28" class="svg-box"/><text x="44" y="132">3</text>
              <rect x="24" y="142" width="40" height="28" class="svg-box"/><text x="44" y="160">4</text>
              <rect x="24" y="170" width="40" height="28" class="svg-box"/><text x="44" y="188">5</text>
            </g>
            <!-- Grid lines -->
            <rect x="64" y="58" width="540" height="140" class="svg-box-surface"/>
            <g stroke="var(--border-subtle)" stroke-width="1">
              <line x1="154" y1="58" x2="154" y2="198"/><line x1="244" y1="58" x2="244" y2="198"/>
              <line x1="334" y1="58" x2="334" y2="198"/><line x1="424" y1="58" x2="424" y2="198"/>
              <line x1="514" y1="58" x2="514" y2="198"/>
              <line x1="64" y1="86" x2="604" y2="86"/><line x1="64" y1="114" x2="604" y2="114"/>
              <line x1="64" y1="142" x2="604" y2="142"/><line x1="64" y1="170" x2="604" y2="170"/>
            </g>
            <!-- Active cell B2 -->
            <g class="svg-node">
              <rect x="154" y="86" width="90" height="28" class="svg-box-info" stroke="var(--semantic-info)" stroke-width="2.2"/>
              <text x="199" y="105" text-anchor="middle" font-size="13" class="svg-mono" fill="var(--semantic-info)">B2</text>
              <rect x="240" y="110" width="7" height="7" fill="var(--semantic-info)"/>
            </g>
            <!-- Range D2:F4 -->
            <g class="svg-node">
              <rect x="334" y="86" width="270" height="84" class="svg-box-pos" stroke="var(--semantic-pos)" stroke-width="2.2"/>
              <text x="469" y="124" text-anchor="middle" font-size="14" class="svg-mono" fill="var(--semantic-pos)">D2:F4</text>
              <text x="469" y="146" text-anchor="middle" font-size="11.5" fill="var(--semantic-pos)">3 строки × 3 столбца = 9 ячеек</text>
            </g>
          </svg>
          <figcaption>B2 — одна активная ячейка (с маркером заполнения в правом нижнем углу); D2:F4 — прямоугольный диапазон через двоеточие.</figcaption>
        </figure>
        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">Способы выделения</div>
            <ul style="margin: 0; padding-left: 18px;">
              <li><strong>Одну ячейку</strong> — щелчок мышью.</li>
              <li><strong>Смежный диапазон</strong> — протянуть мышью или <kbd>Shift</kbd> + стрелки.</li>
              <li><strong>Несмежные ячейки / диапазоны</strong> — выделять, удерживая <kbd>Ctrl</kbd>.</li>
              <li><strong>Всю строку / столбец</strong> — щелчок по номеру строки / букве столбца.</li>
              <li><strong>Весь лист</strong> — кнопка в левом верхнем углу сетки или <kbd>Ctrl</kbd>+<kbd>A</kbd>.</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">Клавиши при вводе и правке</div>
            <ul style="margin: 0; padding-left: 18px;">
              <li><kbd>Enter</kbd> или <kbd>↓</kbd> — подтвердить ввод и перейти на ячейку <strong>вниз</strong>.</li>
              <li><kbd>Tab</kbd> или <kbd>→</kbd> — подтвердить и перейти на ячейку <strong>вправо</strong>.</li>
              <li><kbd>Esc</kbd> — отменить текущий ввод до подтверждения.</li>
              <li><kbd>Delete</kbd> — удалить содержимое выделенной ячейки.</li>
              <li><strong>Редактирование:</strong> двойной щелчок по ячейке или щелчок в строке формул.</li>
            </ul>
          </div>
        </div>

        <h3>Как посчитать число строк, столбцов и ячеек в диапазоне</h3>
        <div class="box-green">
          <div class="box-title">Формулы расчёта размера диапазона</div>
          <div class="path-box">Строки = последняя − первая + 1 &nbsp;|&nbsp; Столбцы = последний − первый + 1 &nbsp;|&nbsp; Ячейки = Строки × Столбцы</div>
          <p style="margin: 8px 0 0;">Буквы столбцов переводят в номера (<code>A = 1, B = 2, C = 3, D = 4, E = 5…</code>). <strong class="recall">Единицу (+1) прибавляют обязательно</strong>, так как учитываются и первая, и последняя границы.</p>
          <p style="margin: 6px 0 0;"><em>Пример для <code>B2:E6</code>:</em> строк <code>6 − 2 + 1 = 5</code>; столбцов <code>E(5) − B(2) + 1 = 4</code>; всего ячеек <code>5 × 4 =</code> <strong class="hl recall">20</strong>.</p>
        </div>

        <table>
          <thead>
            <tr><th style="width: 22%;">Функция</th><th>Назначение</th><th style="width: 30%;">Пример и результат</th></tr>
          </thead>
          <tbody>
            <tr><td><code>ROW</code></td><td>Возвращает номер строки указанной ячейки</td><td><code>=ROW(A5)</code> → <strong>5</strong></td></tr>
            <tr><td><code>COLUMN</code></td><td>Возвращает номер столбца указанной ячейки</td><td><code>=COLUMN(C7)</code> → <strong>3</strong></td></tr>
            <tr><td><code>ROWS</code></td><td>Считает количество строк в диапазоне</td><td><code>=ROWS(A1:C5)</code> → <strong>5</strong></td></tr>
            <tr><td><code>COLUMNS</code></td><td>Считает количество столбцов в диапазоне</td><td><code>=COLUMNS(A1:C5)</code> → <strong>3</strong></td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: '9-3-formats',
      shortTitle: '9.3. Типы данных и форматы',
      title: '9.3. Ввод данных, выравнивание и форматы ячеек',
      html: `
        <p>Новый ввод в выделенную ячейку <strong>заменяет</strong> её прежнее содержимое. По умолчанию <strong class="recall">числа выравниваются по правому краю, а текст — по левому</strong>. Даты и время, введённые в распознаваемом виде, Excel хранит как числовые значения.</p>
        <p><strong>Формат ячейки</strong> задаёт, как значение <em>отображается</em> на экране (изменение формата не меняет само хранимое число). Диалоговое окно <strong>Format Cells</strong> (стрелка в углу группы <code>Home → Number</code> или контекстное меню ячейки) содержит 6 вкладок: <code>Number, Alignment, Font, Border, Fill, Protection</code>.</p>

        <table>
          <thead>
            <tr><th style="width: 26%;">Формат (Category)</th><th>Для чего используется и особенности</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>General</strong> (Общий)</td><td>Установлен <strong>по умолчанию</strong>. Числа отображаются как введены; если число не помещается в ячейку, оно округляется или выводится в экспоненциальной форме.</td></tr>
            <tr><td><strong>Number</strong> (Числовой)</td><td>Основной формат чисел: позволяет задать число знаков после запятой (<code>Decimal places</code>), разделитель разрядов (<code>1000 Separator</code>) и вид отрицательных чисел.</td></tr>
            <tr><td><strong>Currency</strong> (Денежный)</td><td>Денежные суммы с обозначением валюты рядом с числом и заданным числом знаков после запятой.</td></tr>
            <tr><td><strong>Accounting</strong> (Финансовый)</td><td>Финансовый формат с выравниванием знаков валюты и десятичных разделителей по столбцу.</td></tr>
            <tr><td><strong>Short Date / Long Date</strong></td><td>Краткое или длинное отображение даты.</td></tr>
            <tr><td><strong>Time</strong> (Время)</td><td>Отображение числового значения как времени суток по выбранному стандарту.</td></tr>
            <tr><td><strong>Percentage</strong> (Процентный)</td><td>Умножает значение ячейки на <code>100</code> и добавляет знак <code>%</code> (например, <code>0,25</code> → <strong class="recall">25%</strong>).</td></tr>
            <tr><td><strong>Fraction</strong> (Дробный)</td><td>Отображает число в виде обыкновенной дроби.</td></tr>
            <tr><td><strong>Text</strong> (Текстовый)</td><td>Содержимое воспринимается как текст, даже если состоит из цифр. <strong class="hl recall">Число в текстовом формате не участвует в вычислениях!</strong></td></tr>
          </tbody>
        </table>

        <div class="callout callout-info">
          <strong>Как один и тот же код <code>44654</code> читается в разных форматах:</strong><br>
          • В <code>Text</code> — последовательность символов <code>4, 4, 6, 5, 4</code>;<br>
          • В <code>Number</code> — число <strong>44 654</strong>;<br>
          • В <code>Date</code> — <strong>03 апреля 2022 года</strong> (в Excel отсчёт дат начинается с <strong class="recall">01.01.1900</strong>, и до <code>03.04.2022</code> прошло ровно <code>44654</code> дня).
        </div>
      `
    },
    {
      id: '9-4-formulas-refs',
      shortTitle: '9.4. Формулы и ссылки',
      title: '9.4. Формулы, копирование и три вида ссылок',
      html: `
        <p><strong>Формула</strong> — выражение для вычислений, которое <strong class="hl recall">всегда начинается со знака равенства <code>=</code></strong> (иначе Excel воспримет ввод как обычный текст). В ячейке отображается <strong>результат</strong>, а сама формула видна в <strong>строке формул</strong>. При изменении исходных ячеек результат <strong>пересчитывается автоматически</strong>.</p>
        <p><strong>Арифметические операторы:</strong> <code>+</code> (сложение), <code>−</code> (вычитание), <code>*</code> (умножение), <code>/</code> (деление), <code>^</code> (возведение в степень). Примеры: <code>=A1+B1</code>, <code>=C3*D3</code>, <code>=(A1+B1)/2</code>, <code>=A1^2</code>.</p>
        <p><strong>Копирование формулы маркером заполнения:</strong> навести курсор на маленький квадратик в правом нижнем углу выделенной ячейки (курсор станет <code>+</code>) и протянуть вдоль столбца или строки.</p>

        <h3>Три вида ссылок (адресов ячеек в формулах)</h3>
        <table>
          <thead>
            <tr><th style="width: 24%;">Вид ссылки</th><th style="width: 20%;">Запись</th><th>Поведение при копировании формулы</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Относительная</strong><br><em>(по умолчанию)</em></td>
              <td><code>A1</code>, <code>E3</code>, <code>KK3</code></td>
              <td><span class="recall">Меняются и столбец, и строка</span> пропорционально сдвигу формулы. Например, <code>=C3*D3</code> в <code>E3</code> при копировании в <code>E4</code> станет <code>=C4*D4</code>.</td>
            </tr>
            <tr>
              <td><strong>Абсолютная</strong></td>
              <td><code>$A$1</code>, <code>$D$7</code></td>
              <td><strong class="hl recall">Не меняется вообще</strong> — закреплены и столбец, и строка (знак <code>$</code> стоит перед обеими частями).</td>
            </tr>
            <tr>
              <td><strong>Смешанная</strong></td>
              <td><code>$A1</code> или <code>A$1</code></td>
              <td>Закреплена <strong>только одна часть</strong>: в <code>$A1</code> закреплён столбец <code>A</code> (строка меняется), в <code>A$1</code> закреплена строка <code>1</code> (столбец меняется).</td>
            </tr>
          </tbody>
        </table>

        <div class="callout callout-warn">
          <strong>Правило знака <code>$</code>:</strong> знак <code>$</code> всегда ставится <strong class="recall">ПЕРЕД</strong> той частью адреса, которую нужно закрепить (перед буквой столбца и/или перед номером строки), а не после неё!
        </div>

        <figure class="diagram-figure">
          <svg viewBox="0 0 640 190" role="img" aria-label="Три вида ссылок в Excel: относительная, абсолютная и смешанная">
            <text x="16" y="22" font-size="13.5" class="svg-title">Три вида ссылок при копировании формулы</text>
            <g class="svg-node">
              <rect x="16" y="36" width="608" height="44" rx="9" class="svg-box-info"/>
              <text x="32" y="55" font-size="12" font-weight="700" fill="var(--semantic-info)">ОТНОСИТЕЛЬНАЯ</text>
              <text x="32" y="72" font-size="11" class="svg-muted">Столбец и строка меняются при копировании</text>
              <text x="410" y="65" font-size="18" class="svg-mono" fill="var(--semantic-info)">A1</text>
              <text x="480" y="64" font-size="11.5" class="svg-muted">→ B2, C3…</text>
            </g>
            <g class="svg-node">
              <rect x="16" y="88" width="608" height="44" rx="9" class="svg-box-pos"/>
              <text x="32" y="107" font-size="12" font-weight="700" fill="var(--semantic-pos)">АБСОЛЮТНАЯ</text>
              <text x="32" y="124" font-size="11" class="svg-muted">Закреплены и столбец, и строка — не меняется</text>
              <text x="410" y="117" font-size="18" class="svg-mono" fill="var(--semantic-pos)">$A$1</text>
              <text x="480" y="116" font-size="11.5" class="svg-muted">→ всегда $A$1</text>
            </g>
            <g class="svg-node">
              <rect x="16" y="140" width="608" height="44" rx="9" class="svg-box-warn"/>
              <text x="32" y="159" font-size="12" font-weight="700" fill="var(--semantic-warn)">СМЕШАННАЯ</text>
              <text x="32" y="176" font-size="11" class="svg-muted">Закреплена только одна часть адреса</text>
              <text x="410" y="169" font-size="17" class="svg-mono" fill="var(--semantic-warn)">$A1 &nbsp; A$1</text>
              <text x="530" y="168" font-size="11" class="svg-muted">стлб / стр</text>
            </g>
          </svg>
          <figcaption>Знак $ «замораживает» только ту координату, которая идёт сразу после него.</figcaption>
        </figure>

        <div class="box-blue">
          <div class="box-title">Пример копирования формулы со ссылкой на курс валюты (<code>=$A$1*E3</code>)</div>
          <p style="margin: 0 0 6px;">В ячейке <code>A1</code> хранится курс <code>8,6169</code>, а в столбце <code>E</code> — стоимость товаров. В <code>F3</code> вводим <code>=$A$1*E3</code> и протягиваем вниз до <code>F6</code>:</p>
          <ul style="margin: 0; padding-left: 20px;">
            <li><code>F3</code>: <code>=$A$1*E3</code> &nbsp;→&nbsp; <code>F4</code>: <code>=$A$1*E4</code> &nbsp;→&nbsp; <code>F5</code>: <code>=$A$1*E5</code> &nbsp;→&nbsp; <code>F6</code>: <code>=$A$1*E6</code></li>
          </ul>
          <p style="margin: 6px 0 0; font-size: 14px;">Абсолютная ссылка <code>$A$1</code> остаётся неизменной, а относительная <code>E3</code> смещается вниз вместе со строкой.</p>
        </div>
      `
    },
    {
      id: '9-5-functions',
      shortTitle: '9.5. Функции и пустые ячейки',
      title: '9.5. Встроенные функции, аргументы и поведение пустых ячеек',
      html: `
        <p><strong>Функция</strong> — заранее подготовленная формула, выполняющая вычисление по указанным аргументам (числам, ссылкам или диапазонам). Вставить функцию можно вручную после знака <code>=</code>, через кнопку <strong>Insert Function (<code>fx</code>)</strong> на строке формул / вкладке <code>Formulas</code> (с выбором категории: <em>Math &amp; Trig</em>, статистические, логические, финансовые и др.) или кнопкой <strong>Автосумма (<code>Σ AutoSum</code>)</strong> на вкладке <code>Home</code>.</p>

        <h3>Основные статистические и математические функции</h3>
        <table>
          <thead>
            <tr><th style="width: 24%;">Функция</th><th>Что делает</th><th style="width: 34%;">Пример</th></tr>
          </thead>
          <tbody>
            <tr><td><code>SUM</code></td><td>Сумма числовых значений</td><td><code>=SUM(E3:E6)</code></td></tr>
            <tr><td><code>AVERAGE</code></td><td>Среднее арифметическое</td><td><code>=AVERAGE(A1:A10)</code></td></tr>
            <tr><td><code>MAX</code></td><td>Наибольшее значение</td><td><code>=MAX(A1:A10)</code></td></tr>
            <tr><td><code>MIN</code></td><td>Наименьшее значение</td><td><code>=MIN(A1:A10)</code></td></tr>
            <tr><td><code>COUNT</code></td><td><strong class="recall">Количество ячеек, содержащих числа</strong></td><td><code>=COUNT(A1:A10)</code></td></tr>
            <tr><td><code>SQRT</code>, <code>ABS</code>, <code>PI()</code>, <code>SIN</code>, <code>COS</code></td><td>Корень <code>√x</code>, модуль <code>|x|</code>, число <code>π</code>, синус и косинус (угол в <strong>радианах</strong>: <code>град × PI()/180</code>)</td><td><code>=SQRT(A1)+COS(A1)+PI()*ABS(A1)</code></td></tr>
          </tbody>
        </table>

        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">Как работает COUNT</span>
            <ul style="margin: 0; padding-left: 18px;">
              <li>Считает <strong>только числовые ячейки</strong>.</li>
              <li>Пустая ячейка — <strong>НЕ считается</strong>.</li>
              <li>Ячейка с текстом (напр. <code>A</code>) — <strong>НЕ считается</strong>.</li>
              <li>Число <strong class="hl recall">0 считается</strong> числом и учитывается!</li>
            </ul>
            <p style="margin: 8px 0 0; font-size: 14px;"><em>Пример:</em> <code>A1=7</code>, <code>A2</code> пустая, <code>A3="A"</code>, <code>A4=0</code> ⇒ <code>=COUNT(A1:A4)</code> вернёт <strong class="recall">2</strong> (только <code>7</code> и <code>0</code>).</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Пустые ячейки и аргументы через «;»</span>
            <ul style="margin: 0; padding-left: 18px;">
              <li>В обычной арифметической формуле пустая ячейка участвует как <code>0</code> (<code>A1=7</code>, <code>B1</code> пустая ⇒ <code>=A1+B1</code> даст <code>7</code>).</li>
              <li><code>SUM</code> пропускает пустые и текстовые ячейки, но учитывает числовой <code>0</code>.</li>
              <li><code>=SUM(A5:C5;E8:H14)</code> обрабатывает 2 диапазона: <code>3</code> ячейки (<code>A5:C5</code>) + <code>4×7 = 28</code> ячеек (<code>E8:H14</code>) = <strong>31 ячейка</strong>.</li>
            </ul>
          </div>
        </div>
        <p style="font-size: 14px; color: var(--text-muted);"><em>Примечание:</em> разделителем аргументов в русскоязычных настройках служит точка с запятой <code>;</code> (в англоязычных региональных настройках Excel — запятая <code>,</code>).</p>
      `
    },
    {
      id: '9-6-datetime',
      shortTitle: '9.6. Даты и время',
      title: '9.6. Вычисления с датами и временем',
      html: `
        <div class="box-purple">
          <div class="box-title">Как Excel хранит дату и время</div>
          <ul style="margin: 0; padding-left: 20px;">
            <li><strong>Дата</strong> — <strong class="hl recall">целая часть числа</strong> (порядковый номер дня, начиная с <code>01.01.1900</code>).</li>
            <li><strong>Время</strong> — <strong class="hl recall">дробная часть суток</strong> (например, <code>12:00</code> = <code>0,5</code> суток; <code>06:00</code> = <code>0,25</code>).</li>
            <li>Поэтому даты и время можно напрямую <strong>складывать и вычитать</strong>!</li>
          </ul>
        </div>

        <h3>Типовые операции с датой и временем</h3>
        <table>
          <thead>
            <tr><th style="width: 34%;">Формула</th><th style="width: 24%;">Результат</th><th>Пояснение</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><code>=DATE(2026;7;6)-DATE(2025;11;6)</code></td>
              <td><strong>242</strong> (дня)</td>
              <td>Разность двух дат даёт точное количество дней между ними.</td>
            </tr>
            <tr>
              <td><code>=DATE(2025;11;6)+30</code></td>
              <td><strong>06.12.2025</strong></td>
              <td>Прибавление целого числа сдвигает дату вперёд на это число дней (вычитание — назад).</td>
            </tr>
            <tr>
              <td><code>=DATE(2026;7;6)-TIME(12;0;0)</code></td>
              <td><strong class="recall">05.07.2026 12:00</strong></td>
              <td>У «чистой» даты время считается <code>00:00</code>; минус 12 часов (половина суток) переносит на полдень предыдущего дня.</td>
            </tr>
            <tr>
              <td><code>06.07.2026 15:00 − 2:00</code></td>
              <td><strong>06.07.2026 13:00</strong></td>
              <td>Если в ячейке уже есть и дата, и время, вычитается указанный промежуток.</td>
            </tr>
          </tbody>
        </table>

        <figure class="diagram-figure">
          <svg viewBox="0 0 640 160" role="img" aria-label="Как Excel хранит и вычитает дату и время">
            <text x="16" y="22" font-size="13.5" class="svg-title">Дата — целая часть числа, время — дробная часть суток</text>
            <g class="svg-node">
              <rect x="16" y="38" width="232" height="44" rx="9" class="svg-box-info"/>
              <text x="132" y="57" text-anchor="middle" font-size="12.5" class="svg-mono" fill="var(--semantic-info)">06.07.2026 00:00</text>
              <text x="132" y="74" text-anchor="middle" font-size="11" class="svg-muted">целое число дней (начало суток)</text>
            </g>
            <g class="svg-node">
              <rect x="262" y="45" width="116" height="30" rx="15" class="svg-box-warn"/>
              <text x="320" y="65" text-anchor="middle" font-size="12" class="svg-mono" fill="var(--semantic-warn)">− 12:00 (0,5)</text>
            </g>
            <g class="svg-node">
              <rect x="392" y="38" width="232" height="44" rx="9" class="svg-box-pos"/>
              <text x="508" y="57" text-anchor="middle" font-size="12.5" class="svg-mono" fill="var(--semantic-pos)">05.07.2026 12:00</text>
              <text x="508" y="74" text-anchor="middle" font-size="11" class="svg-muted">полдень предыдущего дня</text>
            </g>
            <!-- Timeline bar -->
            <line x1="40" y1="122" x2="600" y2="122" stroke="var(--border-strong)" stroke-width="2"/>
            <circle cx="90" cy="122" r="5" fill="var(--text-muted)"/>
            <text x="90" y="144" text-anchor="middle" font-size="11" class="svg-mono" fill="var(--text-muted)">05.07 00:00</text>
            <circle cx="320" cy="122" r="6" fill="var(--semantic-pos)"/>
            <text x="320" y="144" text-anchor="middle" font-size="11.5" class="svg-mono" fill="var(--semantic-pos)">05.07 12:00</text>
            <circle cx="550" cy="122" r="6" fill="var(--semantic-info)"/>
            <text x="550" y="144" text-anchor="middle" font-size="11.5" class="svg-mono" fill="var(--semantic-info)">06.07 00:00</text>
            <path d="M544 114 Q435 92 328 114" fill="none" stroke="var(--accent-secondary)" stroke-width="2" stroke-dasharray="4 3"/>
            <polygon points="324,115 335,109 334,119" fill="var(--accent-secondary)"/>
          </svg>
          <figcaption>Вычитание 12 часов (0,5 суток) из чистой даты сдвигает значение на полдень предыдущего дня.</figcaption>
        </figure>

        <div class="callout callout-warn">
          <strong>Важное правило отображения:</strong><br>
          1) Если у ячейки стоит формат только даты, время <code>12:00</code> может быть <strong>скрыто</strong> (покажет <code>05.07.2026</code>), хотя остаётся внутри значения — выберите формат даты и времени (например, <code>dd.mm.yyyy hh:mm</code>).<br>
          2) Если результат вычисления даты/времени отобразился как обычное число или десятичная дробь — это <strong>не ошибка</strong>, нужно просто сменить формат ячейки на <code>Date</code> или <code>Time</code>.
        </div>
      `
    },
    {
      id: '9-7-charts',
      shortTitle: '9.7. Диаграммы и их элементы',
      title: '9.7. Диаграммы, их основные типы и элементы',
      html: `
        <p><strong>Диаграмма</strong> — <span class="recall">основное средство графического представления табличных данных</span>. Она нагляднее таблицы с числами и показывает динамику или соотношение величин. Строится через вкладку <strong><code>Insert → Charts</code></strong> (<code>Column, Line, Pie, Bar, Area, Scatter, Other Charts</code>).</p>

        <h3>Три основных типа диаграмм</h3>
        <div class="grid-3">
          <div class="subcard">
            <div class="subcard-title">1. Гистограмма</div>
            <p>Столбчатая (<code>Column</code>) или полосовая (<code>Bar</code>) диаграмма из вертикальных/горизонтальных столбиков, длина которых пропорциональна значениям. Удобна для сравнения величин.</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">2. Линейная (<code>Line</code>)</div>
            <p>Числовые значения изображаются точками, соединёнными линиями. Удобна для отслеживания <strong>динамики изменения</strong> данных.</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">3. Круговая (<code>Pie</code>)</div>
            <p>Показывает <strong>доли (проценты)</strong> каждого значения в общей сумме в виде секторов круга. <strong class="hl recall">Отображает только 1 ряд данных!</strong></p>
          </div>
        </div>

        <h3>Пять основных элементов диаграммы</h3>
        <figure class="diagram-figure">
          <svg viewBox="0 0 640 220" role="img" aria-label="Элементы гистограммы Excel: заголовок, область построения, оси, сетка, ряд и легенда">
            <!-- Chart outer frame -->
            <rect x="12" y="10" width="616" height="200" rx="10" class="svg-box-surface"/>
            <!-- Title -->
            <rect x="176" y="20" width="248" height="24" rx="6" class="svg-box-accent"/>
            <text x="300" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-heading)">1. Заголовок диаграммы</text>
            <!-- Plot area -->
            <rect x="76" y="54" width="388" height="122" rx="4" class="svg-box"/>
            <text x="380" y="70" font-size="10.5" class="svg-muted">2. Область построения</text>
            <!-- Horizontal gridlines -->
            <g stroke="var(--border-default)" stroke-dasharray="3 3" stroke-width="1">
              <line x1="76" y1="84" x2="464" y2="84"/>
              <line x1="76" y1="114" x2="464" y2="114"/>
              <line x1="76" y1="144" x2="464" y2="144"/>
            </g>
            <!-- Axes -->
            <line x1="76" y1="54" x2="76" y2="176" stroke="var(--text-heading)" stroke-width="1.8"/>
            <line x1="76" y1="176" x2="464" y2="176" stroke="var(--text-heading)" stroke-width="1.8"/>
            <text x="38" y="120" text-anchor="middle" font-size="11" font-weight="600" class="svg-muted" transform="rotate(-90 38 120)">4. Ось Y</text>
            <text x="270" y="198" text-anchor="middle" font-size="11" font-weight="600" class="svg-muted">4. Ось X (категории I – V)</text>
            <!-- Bars (Series) -->
            <g class="svg-node">
              <rect x="102" y="78" width="44" height="98" rx="4" fill="var(--accent)" opacity="0.88"/>
              <rect x="172" y="88" width="44" height="88" rx="4" fill="var(--accent)" opacity="0.88"/>
              <rect x="242" y="98" width="44" height="78" rx="4" fill="var(--accent)" opacity="0.88"/>
              <rect x="312" y="138" width="44" height="38" rx="4" fill="var(--accent)" opacity="0.88"/>
              <rect x="382" y="144" width="44" height="32" rx="4" fill="var(--accent)" opacity="0.88"/>
            </g>
            <text x="270" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-ink)">5. Ряд данных (один цвет)</text>
            <!-- Legend -->
            <g class="svg-node">
              <rect x="480" y="74" width="134" height="76" rx="8" class="svg-box-info"/>
              <text x="547" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--semantic-info)">3. Легенда</text>
              <rect x="494" y="106" width="14" height="10" rx="2" fill="var(--accent)"/>
              <text x="514" y="115" font-size="10.5" class="svg-text">Ряд 1</text>
              <rect x="494" y="124" width="14" height="10" rx="2" fill="var(--accent-secondary)"/>
              <text x="514" y="133" font-size="10.5" class="svg-text">Ряд 2</text>
            </g>
          </svg>
          <figcaption>На диаграмме обязательно есть хотя бы один ряд данных; по умолчанию показаны только горизонтальные линии сетки.</figcaption>
        </figure>
        <table>
          <thead>
            <tr><th style="width: 26%;">Элемент</th><th>Назначение и особенности</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>1. Заголовок</strong></td><td>Имя диаграммы, описывает её содержание; размещается сверху и задаётся пользователем.</td></tr>
            <tr><td><strong>2. Область построения</strong></td><td>Ограничена осями и содержит ряды данных; для удобства анализа на неё накладывают сетку.</td></tr>
            <tr><td><strong>3. Легенда</strong></td><td>Область с <strong>условными обозначениями</strong> (цветами) различных рядов данных на диаграмме.</td></tr>
            <tr><td><strong>4. Оси и Сетка</strong></td><td>В 2D-диаграммах: вертикальная ось <code>Y</code> и горизонтальная ось <code>X</code> (в круговой осей нет). По умолчанию показаны только <strong class="recall">горизонтальные линии сетки</strong> (вертикальные можно включить отдельно).</td></tr>
            <tr><td><strong>5. Ряд данных</strong></td><td>Последовательность значений из столбца или строки, выделенная <strong>одним цветом</strong>. На диаграмме должен быть минимум 1 ряд; <strong>во всех видах, кроме круговой</strong>, рядов может быть несколько.</td></tr>
          </tbody>
        </table>

        <div class="box-green">
          <div class="box-title">Построение и настройка диаграммы</div>
          <ol style="margin: 0; padding-left: 20px;">
            <li>Выделить диапазон таблицы вместе с <strong>заголовками строк</strong> (слева) и <strong>заголовками столбцов</strong> (сверху).</li>
            <li>Открыть <code>Insert → Charts</code>, выбрать тип (например, <code>Pie → 2-D Pie / 3-D Pie</code>).</li>
            <li>Если часть подписей скрыта — увеличить размер диаграммы. При выделении диаграммы появляются 3 контекстные вкладки: <strong class="recall"><code>Design</code></strong> (дизайн), <strong class="recall"><code>Layout</code></strong> (макет) и <strong class="recall"><code>Format</code></strong> (формат).</li>
          </ol>
        </div>
      `
    },
    {
      id: '9-8-modeling',
      shortTitle: '9.8. Моделирование и тренды (R²)',
      title: '9.8. Компьютерное и статистическое моделирование, тренды и R²',
      html: `
        <p>Электронные таблицы позволяют строить математические модели и проводить вычислительные эксперименты без программирования.</p>

        <h3>Примеры математического моделирования в Excel</h3>
        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">Объём конуса</span>
            <p>Модель: <code>V = 1/3 · π · r² · h</code>. Радиус <code>r = 3</code> в <code>A2</code>, высоты <code>h = 1..10</code> в <code>B4:B13</code>.</p>
            <p>Формула в <code>C4</code>: <code>=1/3*PI()*$A$2*$A$2*B4</code> (копируется вниз до <code>C13</code>). График строится через <code>Insert → Charts → Scatter → Scatter with Smooth Lines and Markers</code>.</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Динамика эпидемии</span>
            <p>Модель: <code>X<sub>t+1</sub> = K·X<sub>t</sub>·S<sub>t</sub></code>, <code>S<sub>t+1</sub> = S<sub>t</sub> − X<sub>t+1</sub></code> (<code>K = 0,0001</code> в <code>A2</code>; день 1: <code>X₁ = 50</code>, <code>S₁ = 20000</code>).</p>
            <p>Формулы: <code>D3</code> = <code>=$A$2*D2*E2</code>, <code>E3</code> = <code>=E2-D3</code> (для целых чисел: <code>Format Cells → Number → Decimal places = 0</code>). Пик на <strong>9-й день</strong> (<code>3972</code>), спад к 13-му дню (<code>105</code>).</p>
          </div>
        </div>

        <h3>Моделирование на основе статистических данных</h3>
        <p><strong>Статистические данные</strong> всегда являются приближёнными и усреднёнными (для достоверности их должно быть много). <strong>Прогноз</strong> — научно-обоснованное суждение о будущих состояниях объекта и сроках их наступления.</p>
        <ul>
          <li><strong>Регрессионная модель</strong> — найденная по экспериментальным точкам простая функция зависимости с минимальными отклонениями от таблицы.</li>
          <li><strong>Тренд</strong> — <span class="recall">графическая линия регрессионной модели</span> на диаграмме.</li>
          <li><strong>Восстановление значения</strong> — расчёт прогноза <strong class="recall">внутри</strong> экспериментального интервала независимой переменной.</li>
          <li><strong>Экстраполяция</strong> — расчёт прогноза <strong class="hl recall">за пределами</strong> экспериментальных данных.</li>
        </ul>

        <div class="box-blue">
          <div class="box-title">Пакет анализа и построение линии тренда в Excel</div>
          <ul style="margin: 0; padding-left: 20px;">
            <li><strong>Установка Пакета анализа:</strong> <code>File → Options → Add-Ins</code> → выбрать <strong class="recall">Analysis ToolPak</strong> → <code>Go</code> → отметить флажком <code>Analysis ToolPak</code> → <code>OK</code>.</li>
            <li><strong>Построение тренда:</strong> построить точечную диаграмму (<code>Insert → Charts → Scatter → Scatter with only Markers</code>), выбрать макет <code>Design → Chart Layouts → Layout1</code>, затем <code>Layout → Trendline → More Trendline Options…</code></li>
            <li><strong>Типы трендов (<code>Format Trendline</code>):</strong> <code>Exponential</code>, <code>Linear</code>, <code>Logarithmic</code>, <code>Polynomial</code> (указывается степень <code>Order</code>), <code>Power</code>, <code>Moving Average</code> (<code>Period</code>).</li>
            <li>Чтобы вывести формулу и точность на график, отмечают флажки: <strong class="recall"><code>Display Equation on chart</code></strong> и <strong class="recall"><code>Display R-squared value on chart</code></strong>.</li>
          </ul>
        </div>

        <div class="box-purple">
          <div class="box-title">Коэффициент детерминации R² (достоверность аппроксимации)</div>
          <p style="margin: 0;">Значение <code>R²</code> лежит в пределах <strong class="hl recall">от 0 до 1</strong> и показывает, насколько удачна регрессионная модель:</p>
          <ul style="margin: 6px 0 0; padding-left: 20px;">
            <li><strong><code>R² = 1</code></strong> — идеальное совпадение функции с табличными данными;</li>
            <li><strong><code>R² = 0</code></strong> — тип регрессионной модели выбран крайне неудачно;</li>
            <li><strong>Правило:</strong> <strong class="recall">чем ближе <code>R²</code> к 1</strong> (например, <code>R² = 0,9999</code>), тем выше точность модели и надёжнее прогноз.</li>
          </ul>
        </div>

        <figure class="diagram-figure">
          <svg viewBox="0 0 640 195" role="img" aria-label="Регрессионная модель: тренд, восстановление значения, экстраполяция и коэффициент R²">
            <text x="16" y="22" font-size="13.5" class="svg-title">Тренд, восстановление значения и экстраполяция</text>
            <!-- Zones -->
            <rect x="52" y="38" width="350" height="122" rx="4" class="svg-box-info" opacity="0.55"/>
            <text x="227" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="var(--semantic-info)">Экспериментальный интервал (восстановление)</text>
            <rect x="402" y="38" width="198" height="122" rx="4" class="svg-box-warn" opacity="0.55"/>
            <text x="501" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="var(--semantic-warn)">Экстраполяция (прогноз →)</text>
            <!-- Axes -->
            <line x1="52" y1="160" x2="604" y2="160" stroke="var(--text-heading)" stroke-width="1.6"/>
            <line x1="52" y1="38" x2="52" y2="160" stroke="var(--text-heading)" stroke-width="1.6"/>
            <line x1="402" y1="38" x2="402" y2="160" stroke="var(--border-strong)" stroke-width="1.4" stroke-dasharray="4 4"/>
            <!-- Trendline -->
            <path d="M72 146 Q240 124 402 88" fill="none" stroke="var(--accent)" stroke-width="2.6"/>
            <path d="M402 88 Q495 66 576 46" fill="none" stroke="var(--accent-secondary)" stroke-width="2.6" stroke-dasharray="7 4"/>
            <!-- Experimental dots -->
            <g fill="var(--text-heading)">
              <circle cx="84" cy="144" r="4"/><circle cx="136" cy="136" r="4"/>
              <circle cx="192" cy="131" r="4"/><circle cx="248" cy="120" r="4"/>
              <circle cx="304" cy="109" r="4"/><circle cx="356" cy="99" r="4"/>
              <circle cx="396" cy="89" r="4"/>
            </g>
            <!-- Extrapolated forecast dot -->
            <circle cx="532" cy="56" r="5" fill="var(--accent-secondary)"/>
            <text x="532" y="77" text-anchor="middle" font-size="11" class="svg-mono" fill="var(--semantic-warn)">прогноз</text>
            <!-- R^2 badge -->
            <rect x="74" y="70" width="118" height="32" rx="7" class="svg-box-pos"/>
            <text x="133" y="91" text-anchor="middle" font-size="12.5" class="svg-mono" fill="var(--semantic-pos)">R² = 0,9999</text>
            <text x="328" y="180" text-anchor="middle" font-size="11" class="svg-muted">Независимая переменная (например, годы 1951–2021 → прогноз на будущее)</text>
          </svg>
          <figcaption>Точки почти лежат на линии тренда (R² близко к 1), поэтому модель пригодна для восстановления промежуточных значений и экстраполяции вперёд.</figcaption>
        </figure>
      `
    }
  ],
  quiz: [
    {
      q: 'Сколько строк, столбцов и ячеек содержит современный рабочий лист Excel, как называется последний столбец и меняется ли размер листа при вставке ячеек?',
      a: '<strong>1 048 576 строк</strong> и <strong>16 384 столбца</strong> (последний столбец — <code>XFD</code>), всего <strong>17 179 869 184</strong> ячейки. При вставке ячеек размер листа <strong>не увеличивается</strong> — существующие ячейки сдвигаются.'
    },
    {
      q: 'Сколько ячеек в диапазоне B2:E6 и какие функции возвращают номер строки и количество столбцов?',
      a: 'Строк: <code>6 − 2 + 1 = 5</code>; столбцов: <code>E(5) − B(2) + 1 = 4</code>; всего <code>5 × 4 = 20</code> ячеек. Номер строки — <code>ROW</code>, количество столбцов — <code>COLUMNS</code>.'
    },
    {
      q: 'В чём отличие относительной (A1), абсолютной ($A$1) и смешанных ($A1, A$1) ссылок? Что произойдёт с формулой =$A$1*E3 при копировании из F3 в F6?',
      a: 'Относительная меняется по строкам и столбцам, абсолютная не меняется, смешанная закрепляет только часть перед которой стоит <code>$</code>. В <code>F6</code> получится <code>=$A$1*E6</code>.'
    },
    {
      q: 'Что вернёт =COUNT(A1:A4), если A1 = 7, A2 пустая, A3 = "A", A4 = 0? Как ведут себя числа в текстовом формате (Text)?',
      a: '<code>COUNT</code> вернёт <strong>2</strong> (считает только числа: <code>7</code> и <code>0</code>; пустые и текст не считает). Число в формате <code>Text</code> воспринимается как текст и <strong>не участвует в вычислениях</strong>.'
    },
    {
      q: 'Как Excel хранит даты и время, и что получится в результате =DATE(2026;7;6)-TIME(12;0;0)?',
      a: 'Дата — <strong>целое число</strong> (отсчёт с <code>01.01.1900</code>), время — <strong>дробная часть суток</strong>. Вычитание 12 часов из начала дня даст <strong>05.07.2026 12:00</strong>.'
    },
    {
      q: 'Какой тип диаграммы может отображать только один ряд данных? Какие 3 контекстные вкладки появляются при выделении диаграммы?',
      a: 'Только 1 ряд данных — <strong>круговая диаграмма (Pie)</strong>. При выделении диаграммы появляются вкладки <strong>Design</strong>, <strong>Layout</strong> и <strong>Format</strong>.'
    },
    {
      q: 'В чём разница между восстановлением значения и экстраполяцией в регрессионной модели, и что такое тренд?',
      a: '<strong>Тренд</strong> — графическая линия регрессионной модели. <strong>Восстановление значения</strong> — прогноз <em>внутри</em> интервала экспериментальных данных, <strong>экстраполяция</strong> — <em>за его пределами</em>.'
    },
    {
      q: 'В каком диапазоне лежит коэффициент детерминации R² и что означает значение R² близкое к 1?',
      a: '<code>R²</code> лежит в интервале <strong>от 0 до 1</strong>. Чем ближе <code>R²</code> к <strong>1</strong>, тем точнее регрессионная модель описывает данные и тем надёжнее прогноз (<code>0</code> — крайне неудачная модель).'
    }
  ]
});
