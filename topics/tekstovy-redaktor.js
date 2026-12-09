window.registerTopic({
  id: 'tekstovy-redaktor',
  order: 80,
  category: 'Раздел 8. Word',
  title: 'Текстовый редактор и работа с документами',
  summary: 'Этапы подготовки документа, 5 способов запуска, сохранение и печать, форматирование шрифта и абзаца (Ctrl+L/R/E/J), таблицы, диаграммы, рисунки и 3 способа ввода формул.',
  tags: ['текстовый редактор', 'ms word', 'openoffice writer', 'abiword', 'форматирование', 'шрифт', 'пункт', 'выравнивание', 'ctrl+s', 'ctrl+p', 'ctrl+l', 'ctrl+r', 'ctrl+e', 'ctrl+j', 'таблицы', 'диаграммы', 'обтекание', 'формулы', 'equation'],
  definitionHtml: '<strong>Текстовый редактор</strong> — программа для создания и обработки текстовых документов (<code>Microsoft Word</code>, <code>OpenOffice.org Writer</code>, <code>AbiWord</code>). Документ может содержать текст, рисунки, таблицы, диаграммы и формулы.',
  sections: [
    {
      id: 'editor-window',
      shortTitle: '1. Редактор и окно',
      title: '1. Текстовый редактор, документ и его окно',
      html: `
        <p>Подготовка документа проходит в четыре этапа:</p>
        <div class="flow-chain" aria-label="Четыре этапа подготовки документа">
          <span class="flow-node">1. Набор текста</span>
          <span class="flow-arrow">→</span>
          <span class="flow-node">2. Редактирование</span>
          <span class="flow-arrow">→</span>
          <span class="flow-node">3. Форматирование</span>
          <span class="flow-arrow">→</span>
          <span class="flow-node flow-node--accent">4. Сохранение / Печать</span>
        </div>

        <p><strong>Элементы главного окна редактора:</strong> строка заголовка, строка меню, стандартная панель инструментов, панель инструментов форматирования и рабочая область. <strong>Курсор</strong> — мигающая вертикальная чёрточка, указывающая место ввода нового символа (перемещается стрелками или мышью).</p>
      `
    },
    {
      id: 'launch-ways',
      shortTitle: '2. Способы запуска',
      title: '2. Способы запуска текстового редактора (программ)',
      html: `
        <ol>
          <li><strong>С рабочего стола</strong> — двойной щелчок по значку программы.</li>
          <li><strong>Из окна папки</strong> — открыть папку с программой и выполнить двойной щелчок по её значку.</li>
          <li><strong>Из Главного меню (<code>Start</code>)</strong> — найти название программы и нажать на него одним щелчком.</li>
          <li><strong>С панели быстрого запуска</strong> (на панели задач рядом с <code>Start</code>) — один щелчок по значку.</li>
          <li><strong>Через созданный файл</strong> — двойной щелчок по текстовому файлу автоматически открывает редактор.</li>
        </ol>
        <p style="font-size: 14px; color: var(--text-muted);">Если нужный файл находится глубоко во вложенных папках, для быстрого доступа на рабочем столе создают его <strong>ярлык (<code>shortcut</code>)</strong>.</p>
      `
    },
    {
      id: 'save-print',
      shortTitle: '3. Сохранение и печать',
      title: '3. Сохранение и печать документа',
      html: `
        <div class="grid-2">
          <div class="box-green" style="margin-bottom: 0;">
            <div class="box-title">Сохранение</div>
            <p style="margin: 0 0 8px;">Во время работы документ хранится во временной <strong>оперативной памяти (RAM)</strong>, которая очищается при отключении питания — поэтому его нужно регулярно сохранять на диск.</p>
            <p style="margin: 0;">Команда <code>File → Save</code>, кнопка дискеты или <kbd>Ctrl + S</kbd> → в окне <code>Save As</code> выбрать папку (<code>Save in</code>), ввести имя (<code>File name</code>, до <strong>255 символов</strong>, без <code>&lt; &gt; ? : " \ * / |</code>) → <code>Save</code>.</p>
          </div>
          <div class="box-blue" style="margin-bottom: 0;">
            <div class="box-title">Печать</div>
            <p style="margin: 0 0 8px;">Принтер должен быть подключён и включён.</p>
            <p style="margin: 0;">Выберите <code>File → Print</code> или нажмите <kbd>Ctrl + P</kbd> → при необходимости укажите принтер (<code>Select Printer</code>) и количество копий (<code>Number of copies</code>) → нажмите <code>OK / Print</code>.</p>
          </div>
        </div>
      `
    },
    {
      id: 'fonts',
      shortTitle: '4. Форматирование и шрифты',
      title: '4. Форматирование текста и шрифты',
      html: `
        <p><strong>Форматирование</strong> — изменение внешнего вида текста (само содержание при этом <strong>не меняется</strong>). Выполняется на панели Форматирование; отменить последнее действие можно кнопкой <code>Undo</code>.</p>

        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">Шрифт и его размер</div>
            <p>Набор символов единого дизайна (встроенные: <em>Times New Roman, Arial, Courier, Comic Sans MS, Tahoma, Verdana, Impact</em>).</p>
            <p>Размер измеряется в <strong>пунктах</strong> (<strong class="hl recall">1 пункт = 0,35 мм</strong>). Оформление: цвет (<code>Font Color</code>) и начертания — <strong>Bold (B)</strong>, <em>Italic (I)</em>, <u>Underline (U)</u>.</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Два вида шрифтов</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>С засечками</strong> (чёрточки на концах букв, облегчают чтение) — для больших блоков текста (<em class="recall">Times New Roman</em>).</li>
              <li><strong>Без засечек</strong> — лучше подходят для заголовков (<em class="recall">Arial</em>).</li>
            </ul>
          </div>
        </div>
      `
    },
    {
      id: 'paragraphs',
      shortTitle: '5. Форматирование абзаца',
      title: '5. Форматирование абзаца',
      html: `
        <p>Новый абзац создаётся нажатием клавиши <kbd>Enter</kbd>. Основные параметры абзаца — <strong>выравнивание</strong> и <strong>междустрочный интервал</strong>.</p>
        <table>
          <thead>
            <tr><th style="width: 30%;">Вид выравнивания</th><th style="width: 24%;">Горячие клавиши</th><th>Основное применение</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>По левому краю</strong></td><td><kbd class="recall">Ctrl + L</kbd></td><td>Обычный текст, списки</td></tr>
            <tr><td><strong>По правому краю</strong></td><td><kbd class="recall">Ctrl + R</kbd></td><td>Даты, подписи, числовые данные</td></tr>
            <tr><td><strong>По центру</strong></td><td><kbd class="recall">Ctrl + E</kbd></td><td>Заголовки и формулы</td></tr>
            <tr><td><strong>По ширине</strong></td><td><kbd class="recall">Ctrl + J</kbd></td><td>Основной текст документов</td></tr>
          </tbody>
        </table>
        <p><strong>Междустрочный интервал</strong> (<code>1.0, 1.5, 2.0, 2.5, 3.0</code> и др.) изменяется кнопкой <code>Line Spacing</code> на панели форматирования.</p>

        <figure class="diagram-figure">
          <svg viewBox="0 0 640 165" role="img" aria-label="Четыре вида выравнивания абзаца в текстовом редакторе">
            <text x="16" y="22" font-size="13.5" class="svg-title">Четыре способа выравнивания абзаца</text>
            <!-- Left -->
            <g class="svg-node">
              <rect x="16" y="36" width="142" height="114" rx="9" class="svg-box-surface"/>
              <text x="87" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-heading)">По левому краю</text>
              <text x="87" y="72" text-anchor="middle" font-size="10.5" class="svg-mono" fill="var(--accent)">Ctrl + L</text>
              <g fill="var(--border-strong)">
                <rect x="30" y="86" width="108" height="6" rx="3"/>
                <rect x="30" y="99" width="84" height="6" rx="3"/>
                <rect x="30" y="112" width="114" height="6" rx="3"/>
                <rect x="30" y="125" width="66" height="6" rx="3"/>
              </g>
            </g>
            <!-- Center -->
            <g class="svg-node">
              <rect x="172" y="36" width="142" height="114" rx="9" class="svg-box-surface"/>
              <text x="243" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-heading)">По центру</text>
              <text x="243" y="72" text-anchor="middle" font-size="10.5" class="svg-mono" fill="var(--accent)">Ctrl + E</text>
              <g fill="var(--border-strong)">
                <rect x="190" y="86" width="106" height="6" rx="3"/>
                <rect x="204" y="99" width="78" height="6" rx="3"/>
                <rect x="186" y="112" width="114" height="6" rx="3"/>
                <rect x="213" y="125" width="60" height="6" rx="3"/>
              </g>
            </g>
            <!-- Right -->
            <g class="svg-node">
              <rect x="328" y="36" width="142" height="114" rx="9" class="svg-box-surface"/>
              <text x="399" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-heading)">По правому краю</text>
              <text x="399" y="72" text-anchor="middle" font-size="10.5" class="svg-mono" fill="var(--accent)">Ctrl + R</text>
              <g fill="var(--border-strong)">
                <rect x="352" y="86" width="104" height="6" rx="3"/>
                <rect x="376" y="99" width="80" height="6" rx="3"/>
                <rect x="342" y="112" width="114" height="6" rx="3"/>
                <rect x="392" y="125" width="64" height="6" rx="3"/>
              </g>
            </g>
            <!-- Justify -->
            <g class="svg-node">
              <rect x="484" y="36" width="142" height="114" rx="9" class="svg-box-accent"/>
              <text x="555" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-heading)">По ширине</text>
              <text x="555" y="72" text-anchor="middle" font-size="10.5" class="svg-mono" fill="var(--accent)">Ctrl + J</text>
              <g fill="var(--accent)">
                <rect x="498" y="86" width="114" height="6" rx="3"/>
                <rect x="498" y="99" width="114" height="6" rx="3"/>
                <rect x="498" y="112" width="114" height="6" rx="3"/>
                <rect x="498" y="125" width="72" height="6" rx="3"/>
              </g>
            </g>
          </svg>
          <figcaption>Для основного текста документов чаще всего используют выравнивание по ширине (Ctrl + J), для заголовков — по центру (Ctrl + E).</figcaption>
        </figure>
      `
    },
    {
      id: 'tables',
      shortTitle: '6. Таблицы',
      title: '6. Таблицы в текстовом редакторе',
      html: `
        <ul>
          <li><strong>Создание:</strong> в OpenOffice.org Writer — <code>Table → Insert → Table</code> (<code>Columns</code> и <code>Rows</code>); в MS Word — <code>Insert → Table</code>.</li>
          <li><strong>Навигация:</strong> переход к следующей ячейке (и на новую строку) — клавиша <kbd class="recall">Tab</kbd>.</li>
          <li><strong>Редактирование структуры:</strong> добавление/удаление строк (<code>Table → Insert → Rows</code>, положение <code>Before / After</code>) и столбцов; объединение ячеек — <code>Table → Merge → Cells</code>; сортировка по алфавиту.</li>
          <li><strong>Оформление:</strong> заголовки — по центру, числа — по правому краю; в MS Word на панели <code>Table Tools</code> настраиваются границы (<code>Borders</code>) и заливка (<code>Shading</code>).</li>
        </ul>
      `
    },
    {
      id: 'charts',
      shortTitle: '7. Диаграммы',
      title: '7. Диаграммы в текстовом редакторе',
      html: `
        <p><strong>Диаграмма</strong> — графический способ представления числовых данных для наглядного сравнения величин (строятся на основе таблиц). Основные типы:</p>
        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">Круговая диаграмма</span>
            <p style="margin: 0;">Используется, когда сравниваемые величины являются <strong class="recall">частями одного целого</strong> (доли, проценты).</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Столбчатая диаграмма</span>
            <p style="margin: 0;">Для <strong class="recall">сравнения объектов</strong> или показа изменений за период времени (параллельные прямоугольники равной ширины, высота пропорциональна значениям на вертикальной оси).</p>
          </div>
        </div>
      `
    },
    {
      id: 'images',
      shortTitle: '8. Рисунки',
      title: '8. Рисунки и их размещение в документе',
      html: `
        <p>Панель рисования содержит набор геометрических фигур и инструментов оформления. В MS Word открывается через вкладку <code>Drawing Tools</code>, в OpenOffice.org Writer — на панели <code>Drawing</code>.</p>
        <p><strong>Расположение и обтекание в MS Word:</strong> двойной щелчок по рисунку открывает панель <code>Picture Tools</code>, где доступны два главных инструмента — <strong class="recall">Position</strong> (точное размещение на странице) и <strong class="recall">Text Wrapping</strong> (обтекание рисунка текстом).</p>
      `
    },
    {
      id: 'formulas',
      shortTitle: '9. Математические формулы',
      title: '9. Три способа ввода математических формул',
      html: `
        <table>
          <thead>
            <tr><th style="width: 30%;">Способ</th><th>Когда применять и как вызвать</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Клавиатура + индексы</strong></td>
              <td>Для простых выражений (<code>x³ − 3x² + 4x − 23 = 0</code>). В MS Word используются кнопки <strong class="recall">x²</strong> (верхний индекс) и <strong class="recall">x₂</strong> (нижний индекс).</td>
            </tr>
            <tr>
              <td><strong>2. Специальные символы</strong></td>
              <td>Для знаков, отсутствующих на клавиатуре (<code>sin(π + x) ≥ ½</code>, буква <code>λ</code> через шрифт <code>Symbol</code>): меню <code>Insert → Special Characters</code>.</td>
            </tr>
            <tr>
              <td><strong>3. Редактор формул</strong></td>
              <td>Для сложных выражений (обыкновенные дроби, корни, интегралы):<br>
                • <strong>OpenOffice.org Writer:</strong> <code>OpenOffice.org Math</code> (<code>Insert → Object → Formula</code> → окно <code>Formula Elements</code>, дробь <code>{&lt;?&gt;} over {&lt;?&gt;}</code>).<br>
                • <strong>MS Word:</strong> <code>Insert → Equation (π)</code> → панель <code>Equation Tools</code>: <code>Fraction</code> (дроби), <code>Script</code> (степени/индексы), <code>Radical</code> (корни), <code>Integral</code>.
              </td>
            </tr>
          </tbody>
        </table>
      `
    }
  ],
  quiz: [
    {
      q: 'Назови 4 этапа подготовки текстового документа в правильном порядке.',
      a: '<strong>Набор текста → Редактирование → Форматирование → Сохранение / Печать</strong>.'
    },
    {
      q: 'Чему равен 1 пункт шрифта и чем шрифт с засечками отличается от шрифта без засечек?',
      a: '<strong>1 пункт = 0,35 мм</strong>. Шрифты <strong>с засечками</strong> (<em>Times New Roman</em>) облегчают чтение больших текстов, а <strong>без засечек</strong> (<em>Arial</em>) лучше подходят для заголовков.'
    },
    {
      q: 'Назови горячие клавиши для выравнивания: по левому краю, по правому, по центру и по ширине.',
      a: 'Левый край — <kbd>Ctrl + L</kbd>, правый — <kbd>Ctrl + R</kbd>, по центру — <kbd>Ctrl + E</kbd>, по ширине — <kbd>Ctrl + J</kbd>.'
    },
    {
      q: 'Когда лучше строить круговую диаграмму, а когда — столбчатую?',
      a: '<strong>Круговую</strong> — когда величины являются частями одного целого (доли, проценты); <strong>столбчатую</strong> — для сравнения объектов или динамики за период времени.'
    },
    {
      q: 'Какие два главных инструмента MS Word отвечают за размещение рисунка на странице и его обтекание текстом?',
      a: '<strong>Position</strong> (размещение на странице) и <strong>Text Wrapping</strong> (обтекание текстом) на панели <code>Picture Tools</code>.'
    }
  ]
});
