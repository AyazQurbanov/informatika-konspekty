window.registerTopic({
  id: 'bazy-dannykh-access',
  order: 100,
  category: 'Раздел 10. Access',
  title: 'Базы данных и СУБД Microsoft Access',
  summary: 'Таблица, поле и запись, 4 модели данных, первичный ключ и связи между таблицами, СУБД Access vs Excel, 8 типов данных, запросы с шаблонами и логикой, формы, сортировка, фильтры и отчёты.',
  tags: [
    'база данных', 'бд', 'database', 'субд', 'access', 'microsoft access',
    'таблица', 'запись', 'поле', 'имя поля', 'тип данных', 'модель данных',
    'иерархическая', 'сетевая', 'реляционная', 'объектно-ориентированная',
    'первичный ключ', 'primary key', 'один к одному', 'один ко многим', 'многие ко многим',
    'mysql', 'postgresql', 'oracle', 'autonumber', 'счётчик', 'memo', 'hyperlink',
    'undo', 'запрос', 'query', 'шаблон', 'простой запрос', 'сложный запрос', 'and', 'or', 'not',
    'форма', 'datasheet view', 'поиск', 'find', 'сортировка', 'sort', 'группировка',
    'фильтр', 'filter', 'отчёт', 'report', 'табличный отчёт', 'свободная форма'
  ],
  definitionHtml: '<strong>База данных (БД, англ. <code>database</code>)</strong> — это <span class="recall">организованная совокупность данных (информации), в которой данные и их описание хранятся вместе</span> для быстрого поиска, обработки и печати.',
  sections: [
    {
      id: '10-1-basics',
      shortTitle: '10.1. БД, таблица, запись и поле',
      title: '10.1. Основные понятия: база данных, таблица, запись и поле',
      html: `
        <p>Для упорядоченного хранения и поиска информации на компьютере используют специальные программные системы — <strong>базы данных (БД)</strong>. Хранение данных в БД облегчает их поиск, обработку, печать и совместное использование.</p>
        <ul>
          <li><strong>Таблица</strong> — <strong class="hl recall">основной объект базы данных</strong>. В самой простой БД содержится минимум <strong>1 таблица</strong>, в серьёзных — десятки и тысячи.</li>
          <li><strong>Запись (строка)</strong> — строка таблицы, содержащая полную информацию об <strong class="recall">одном объекте</strong> (например, об одном автомобиле). Каждая таблица состоит из записей.</li>
          <li><strong>Поле (столбец)</strong> — столбец таблицы, содержащий информацию об <strong class="recall">одной характеристике (свойстве)</strong> объекта. Каждая запись состоит из полей.</li>
          <li><strong>Характеристики поля:</strong> каждое поле задаётся <strong class="recall">именем поля</strong> (в первой строке) и <strong class="recall">типом данных</strong> (текстовый, числовой, дата, время, денежный и др.).</li>
        </ul>

        <h3>Пример таблицы БД автоинспекции (6 полей)</h3>
        <table>
          <thead>
            <tr>
              <th>Номер</th>
              <th>Марка</th>
              <th>Цвет</th>
              <th>Год выпуска</th>
              <th>Год регистрации</th>
              <th>Владелец</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>10БD123</code></td>
              <td><code>"BMW"</code></td>
              <td>Чёрный</td>
              <td>1999</td>
              <td>2000</td>
              <td>Гараев А.</td>
            </tr>
          </tbody>
        </table>

        <figure class="diagram-figure">
          <svg viewBox="0 0 640 192" role="img" aria-label="Структура таблицы базы данных: имена полей, поле-столбец и запись-строка">
            <text x="16" y="22" font-size="13" class="svg-title">Анатомия таблицы БД: поле (столбец) и запись (строка)</text>
            <!-- Field callout top -->
            <text x="134" y="46" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--semantic-info)">Имя поля</text>
            <line x1="134" y1="51" x2="134" y2="68" stroke="var(--semantic-info)" stroke-width="1.6"/>
            <polygon points="134,71 129,63 139,63" fill="var(--semantic-info)"/>

            <!-- Table header -->
            <rect x="24" y="72" width="52" height="30" rx="2" class="svg-box"/>
            <text x="50" y="91" text-anchor="middle" font-size="11.5" class="svg-mono" fill="var(--text-muted)">№</text>

            <rect x="76" y="72" width="116" height="30" rx="2" class="svg-box-info"/>
            <text x="134" y="91" text-anchor="middle" font-size="12" font-weight="700" fill="var(--semantic-info)">Номер</text>

            <rect x="192" y="72" width="90" height="30" rx="2" class="svg-box"/>
            <text x="237" y="91" text-anchor="middle" font-size="12" font-weight="600" class="svg-text">Марка</text>

            <rect x="282" y="72" width="84" height="30" rx="2" class="svg-box"/>
            <text x="324" y="91" text-anchor="middle" font-size="12" font-weight="600" class="svg-text">Цвет</text>

            <rect x="366" y="72" width="92" height="30" rx="2" class="svg-box"/>
            <text x="412" y="91" text-anchor="middle" font-size="12" font-weight="600" class="svg-text">Год вып.</text>

            <rect x="458" y="72" width="116" height="30" rx="2" class="svg-box"/>
            <text x="516" y="91" text-anchor="middle" font-size="12" font-weight="600" class="svg-text">Владелец</text>

            <!-- Data row 1 (highlighted as Record) -->
            <g class="svg-node">
              <rect x="24" y="102" width="550" height="32" rx="2" class="svg-box-accent"/>
              <line x1="76" y1="102" x2="76" y2="134" stroke="var(--border-default)" stroke-width="1"/>
              <line x1="192" y1="102" x2="192" y2="134" stroke="var(--border-default)" stroke-width="1"/>
              <line x1="282" y1="102" x2="282" y2="134" stroke="var(--border-default)" stroke-width="1"/>
              <line x1="366" y1="102" x2="366" y2="134" stroke="var(--border-default)" stroke-width="1"/>
              <line x1="458" y1="102" x2="458" y2="134" stroke="var(--border-default)" stroke-width="1"/>
              <text x="50" y="122" text-anchor="middle" font-size="12" class="svg-mono" fill="var(--accent)">1</text>
              <text x="134" y="122" text-anchor="middle" font-size="12" class="svg-mono" fill="var(--text-heading)">10БD123</text>
              <text x="237" y="122" text-anchor="middle" font-size="12" class="svg-text">"BMW"</text>
              <text x="324" y="122" text-anchor="middle" font-size="12" class="svg-text">Чёрный</text>
              <text x="412" y="122" text-anchor="middle" font-size="12" class="svg-mono" fill="var(--text-heading)">1999</text>
              <text x="516" y="122" text-anchor="middle" font-size="12" class="svg-text">Гараев А.</text>
            </g>

            <!-- Column outline for Field -->
            <rect x="76" y="72" width="116" height="62" rx="2" fill="none" stroke="var(--semantic-info)" stroke-width="2" stroke-dasharray="4 3"/>

            <!-- Record label right -->
            <line x1="578" y1="118" x2="594" y2="118" stroke="var(--accent)" stroke-width="1.8"/>
            <text x="600" y="115" font-size="11.5" font-weight="700" fill="var(--accent)">Запись</text>
            <text x="600" y="129" font-size="10.5" class="svg-muted">(строка)</text>

            <!-- Field label bottom -->
            <line x1="134" y1="136" x2="134" y2="156" stroke="var(--semantic-info)" stroke-width="1.6"/>
            <text x="134" y="172" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--semantic-info)">Поле (столбец) — 1 свойство</text>
            <text x="412" y="172" text-anchor="middle" font-size="11" class="svg-muted">Основной этап создания БД — разработка структуры записи</text>
          </svg>
          <figcaption>Строки таблицы называются записями (описывают один объект), а столбцы — полями (описывают одну характеристику всех объектов).</figcaption>
        </figure>
      `
    },
    {
      id: '10-2-models',
      shortTitle: '10.2. Четыре модели данных',
      title: '10.2. Модель данных и 4 типа моделей БД',
      html: `
        <p><strong>Модель данных</strong> — <span class="recall">взаимосвязанный по определённым правилам набор данных</span> (информационная модель базы данных). Основной этап создания БД — разработка структуры записи и построение модели данных.</p>

        <div class="chips" style="margin-bottom: 16px;">
          <span class="chip">1. Иерархическая</span>
          <span class="chip">2. Сетевая</span>
          <span class="chip">3. Реляционная</span>
          <span class="chip">4. Объектно-ориентированная</span>
        </div>

        <figure class="diagram-figure">
          <svg viewBox="0 0 640 206" role="img" aria-label="Сравнение трёх структурных моделей данных: иерархической, сетевой и реляционной">
            <text x="16" y="22" font-size="13" class="svg-title">Три классические структуры моделей данных</text>

            <!-- Panel 1: Hierarchical -->
            <rect x="14" y="34" width="194" height="160" rx="2" class="svg-box-surface"/>
            <text x="111" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--semantic-info)">1. Иерархическая</text>
            <text x="111" y="69" text-anchor="middle" font-size="10.5" class="svg-muted">Дерево · 1 корень</text>
            <line x1="111" y1="100" x2="64" y2="122" stroke="var(--border-strong)" stroke-width="1.5"/>
            <line x1="111" y1="100" x2="158" y2="122" stroke="var(--border-strong)" stroke-width="1.5"/>
            <line x1="64" y1="142" x2="46" y2="164" stroke="var(--border-strong)" stroke-width="1.5"/>
            <line x1="64" y1="142" x2="84" y2="164" stroke="var(--border-strong)" stroke-width="1.5"/>
            <line x1="158" y1="142" x2="158" y2="164" stroke="var(--border-strong)" stroke-width="1.5"/>
            <g class="svg-node">
              <rect x="86" y="80" width="50" height="20" rx="2" class="svg-box-accent"/>
              <text x="111" y="94" text-anchor="middle" font-size="10.5" class="svg-mono" fill="var(--accent)">Корень</text>
              <rect x="42" y="122" width="44" height="20" rx="2" class="svg-box-info"/>
              <text x="64" y="136" text-anchor="middle" font-size="10.5" class="svg-mono" fill="var(--semantic-info)">Гр. 1</text>
              <rect x="136" y="122" width="44" height="20" rx="2" class="svg-box-info"/>
              <text x="158" y="136" text-anchor="middle" font-size="10.5" class="svg-mono" fill="var(--semantic-info)">Гр. 2</text>
              <rect x="30" y="164" width="32" height="18" rx="2" class="svg-box"/>
              <text x="46" y="177" text-anchor="middle" font-size="10" class="svg-mono" fill="var(--text-body)">С1</text>
              <rect x="68" y="164" width="32" height="18" rx="2" class="svg-box"/>
              <text x="84" y="177" text-anchor="middle" font-size="10" class="svg-mono" fill="var(--text-body)">С2</text>
              <rect x="142" y="164" width="32" height="18" rx="2" class="svg-box"/>
              <text x="158" y="177" text-anchor="middle" font-size="10" class="svg-mono" fill="var(--text-body)">С3</text>
            </g>

            <!-- Panel 2: Network -->
            <rect x="223" y="34" width="194" height="160" rx="2" class="svg-box-surface"/>
            <text x="320" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--semantic-alt)">2. Сетевая</text>
            <text x="320" y="69" text-anchor="middle" font-size="10.5" class="svg-muted">Граф · любые связи</text>
            <g stroke="var(--semantic-alt)" stroke-width="1.4" opacity="0.8">
              <line x1="270" y1="108" x2="256" y2="156"/>
              <line x1="270" y1="108" x2="320" y2="156"/>
              <line x1="320" y1="108" x2="256" y2="156"/>
              <line x1="320" y1="108" x2="382" y2="156"/>
              <line x1="370" y1="108" x2="320" y2="156"/>
              <line x1="370" y1="108" x2="382" y2="156"/>
            </g>
            <g class="svg-node">
              <rect x="248" y="88" width="44" height="20" rx="2" class="svg-box-alt"/>
              <text x="270" y="102" text-anchor="middle" font-size="10" class="svg-mono" fill="var(--semantic-alt)">Ст. 1</text>
              <rect x="298" y="88" width="44" height="20" rx="2" class="svg-box-alt"/>
              <text x="320" y="102" text-anchor="middle" font-size="10" class="svg-mono" fill="var(--semantic-alt)">Ст. 2</text>
              <rect x="348" y="88" width="44" height="20" rx="2" class="svg-box-alt"/>
              <text x="370" y="102" text-anchor="middle" font-size="10" class="svg-mono" fill="var(--semantic-alt)">Ст. 3</text>

              <rect x="234" y="156" width="44" height="20" rx="2" class="svg-box"/>
              <text x="256" y="170" text-anchor="middle" font-size="10" class="svg-mono" fill="var(--text-body)">Раб. 1</text>
              <rect x="298" y="156" width="44" height="20" rx="2" class="svg-box"/>
              <text x="320" y="170" text-anchor="middle" font-size="10" class="svg-mono" fill="var(--text-body)">Раб. 2</text>
              <rect x="360" y="156" width="44" height="20" rx="2" class="svg-box"/>
              <text x="382" y="170" text-anchor="middle" font-size="10" class="svg-mono" fill="var(--text-body)">Раб. 3</text>
            </g>

            <!-- Panel 3: Relational -->
            <rect x="432" y="34" width="194" height="160" rx="2" class="svg-box-surface"/>
            <text x="529" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--semantic-pos)">3. Реляционная</text>
            <text x="529" y="69" text-anchor="middle" font-size="10.5" class="svg-muted">Двумерная таблица</text>
            <g class="svg-node">
              <rect x="448" y="84" width="162" height="24" rx="2" class="svg-box-pos"/>
              <text x="475" y="100" text-anchor="middle" font-size="10.5" class="svg-mono" fill="var(--semantic-pos)">#ID</text>
              <text x="529" y="100" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--semantic-pos)">Имя</text>
              <text x="583" y="100" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--semantic-pos)">Год</text>

              <rect x="448" y="108" width="162" height="72" rx="2" class="svg-box"/>
              <line x1="448" y1="132" x2="610" y2="132" stroke="var(--border-subtle)" stroke-width="1"/>
              <line x1="448" y1="156" x2="610" y2="156" stroke="var(--border-subtle)" stroke-width="1"/>
              <line x1="502" y1="84" x2="502" y2="180" stroke="var(--border-default)" stroke-width="1"/>
              <line x1="556" y1="84" x2="556" y2="180" stroke="var(--border-default)" stroke-width="1"/>

              <text x="475" y="124" text-anchor="middle" font-size="10.5" class="svg-mono" fill="var(--text-heading)">1</text>
              <text x="529" y="124" text-anchor="middle" font-size="10.5" class="svg-text">Саттар</text>
              <text x="583" y="124" text-anchor="middle" font-size="10.5" class="svg-mono" fill="var(--text-muted)">1909</text>

              <text x="475" y="148" text-anchor="middle" font-size="10.5" class="svg-mono" fill="var(--text-heading)">2</text>
              <text x="529" y="148" text-anchor="middle" font-size="10.5" class="svg-text">Тогрул</text>
              <text x="583" y="148" text-anchor="middle" font-size="10.5" class="svg-mono" fill="var(--text-muted)">1930</text>

              <text x="475" y="172" text-anchor="middle" font-size="10.5" class="svg-mono" fill="var(--text-heading)">3</text>
              <text x="529" y="172" text-anchor="middle" font-size="10.5" class="svg-text">Таир</text>
              <text x="583" y="172" text-anchor="middle" font-size="10.5" class="svg-mono" fill="var(--text-muted)">1928</text>
            </g>
          </svg>
          <figcaption>В иерархической модели у каждого элемента один «родитель», в сетевой возможны произвольные связи, а в реляционной данные хранятся в таблицах.</figcaption>
        </figure>

        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">1. Иерархическая модель</div>
            <p>Основные понятия: <strong class="recall">уровень, элемент и связи</strong>. Данные расположены в вершинах <strong>дерева</strong>.</p>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>У дерева только <strong class="hl recall">одна корневая вершина</strong> (на 1-м верхнем уровне).</li>
              <li>Каждая вершина нижнего уровня связана <strong>только с одной</strong> вершиной верхнего уровня.</li>
              <li>От корня к любой записи ведёт <strong class="recall">единственный путь</strong> (напр. <code>A → B3 → C4</code>).</li>
              <li><em>Пример (ВУЗ):</em> Факультет (Информатика) → Группа (<code>98795</code>) → Студент (<code>720201</code>).</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">2. Сетевая модель</div>
            <p><strong class="recall">Каждый элемент может быть связан с любым другим элементом</strong> (структура графа).</p>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Снимает ограничение дерева «один родитель».</li>
              <li><em>Пример (научные работы студентов):</em> один студент может участвовать в нескольких исследованиях, а несколько студентов — вести одну и ту же работу (Информатика, Физика, Математика, История).</li>
            </ul>
          </div>
        </div>

        <div class="box-green">
          <div class="box-title">3. Реляционная модель (англ. <code>relation</code> — отношение, связь) — 5 свойств таблицы</div>
          <p style="margin: 0 0 8px;">Данные представлены в виде <strong>двумерной таблицы (двумерного массива)</strong>. Практически во всех современных БД используется именно реляционная модель. Любая реляционная таблица обязана обладать 5 свойствами:</p>
          <ol style="margin: 0; padding-left: 20px;">
            <li>Каждый элемент (ячейка) таблицы — это <strong class="hl recall">только один элемент данных</strong> (нельзя писать несколько значений в одной ячейке).</li>
            <li>Все столбцы <strong class="recall">однородны</strong> — значения в столбце одного типа (числовой, символьный и т.д.) и формата/длины.</li>
            <li>Каждый столбец имеет <strong class="recall">уникальное (неповторимое) имя</strong> (в таблице не может быть двух одноимённых полей; нежелательно дублировать имена и между разными таблицами).</li>
            <li>Таблица <strong class="recall">не может содержать одинаковые строки</strong> (записи).</li>
            <li>Строки и столбцы могут располагаться в <strong class="recall">произвольном порядке</strong>.</li>
          </ol>
        </div>

        <div class="box-purple">
          <div class="box-title">4. Объектно-ориентированная модель данных</div>
          <p style="margin: 0;">Первый стандарт принят в <strong class="hl recall">1993 году</strong>. Главное отличие от реляционной модели — <strong class="recall">возможность создания и использования новых типов данных</strong>.</p>
        </div>
      `
    },
    {
      id: '10-3-keys-relations',
      shortTitle: '10.3. Первичный ключ и связи',
      title: '10.3. Первичный ключ и связи между таблицами',
      html: `
        <p><strong>Реляционная база данных</strong> — это база данных, таблицы которой связаны между собой. Например, в БД <em>«Художники Азербайджана»</em> данные разделены на две связанные таблицы — <code>"Художники"</code> и <code>"Произведения"</code>.</p>

        <div class="callout callout-warn">
          <strong class="label">Типовая ошибка (нарушение 1-го свойства):</strong> нельзя записывать в одну ячейку сразу несколько значений — например, перечислять три картины <em>«Утро на Абшероне», «Кероглу», «Девичья башня»</em> в одной строке напротив фамилии <em>Таир Салахов</em>. Для картин создают отдельную связанную таблицу!
        </div>

        <h3>Первичный ключ (Primary Key)</h3>
        <ul>
          <li><strong>Первичный ключ (<code>primary key</code>)</strong> — <span class="recall">особое уникальное поле таблицы</span>, однозначно определяющее каждую запись (например, <code>Код художника</code>, <code>Код произведения</code>, <code>Серия и номер диплома</code>).</li>
          <li>Каждая таблица реляционной БД <strong>должна иметь первичный ключ</strong>; ключевое поле обозначается знаком <code class="hl recall">#</code>.</li>
          <li>Записи в таблице <strong class="recall">автоматически упорядочиваются</strong> относительно первичного ключа.</li>
          <li>Ключ может быть <strong>простым</strong> (1 поле, удобнее всего тип <code>Счётчик</code>) или <strong>составным</strong> (сразу 2 и более поля, например <code>ГеографическаяШирота</code> + <code>ГеографическаяДолгота</code>). Работать с простым ключом значительно проще.</li>
        </ul>

        <figure class="diagram-figure">
          <svg viewBox="0 0 640 162" role="img" aria-label="Реляционная связь один ко многим между таблицами Художники и Произведения">
            <text x="16" y="22" font-size="13" class="svg-title">Схема реляционной связи «один ко многим» (1 : ∞)</text>

            <!-- Left table -->
            <g class="svg-node">
              <rect x="24" y="38" width="224" height="28" rx="2" class="svg-box-info"/>
              <text x="136" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--semantic-info)">Художники (ведущая)</text>
              <rect x="24" y="66" width="224" height="78" rx="2" class="svg-box-surface"/>
              <rect x="32" y="74" width="208" height="22" rx="2" class="svg-box-accent"/>
              <text x="42" y="89" font-size="12" class="svg-mono" fill="var(--accent)"># Код художника</text>
              <text x="42" y="114" font-size="12" class="svg-text">Художник (ФИО)</text>
              <text x="42" y="134" font-size="12" class="svg-text">Дата рождения</text>
            </g>

            <!-- Relationship line -->
            <line x1="248" y1="85" x2="316" y2="85" stroke="var(--accent)" stroke-width="2"/>
            <line x1="316" y1="85" x2="316" y2="130" stroke="var(--accent)" stroke-width="2"/>
            <line x1="316" y1="130" x2="386" y2="130" stroke="var(--accent)" stroke-width="2"/>
            <polygon points="390,130 381,125 381,135" fill="var(--accent)"/>
            <text x="262" y="78" font-size="13" class="svg-mono" fill="var(--accent)">1</text>
            <text x="366" y="123" font-size="15" class="svg-mono" fill="var(--accent-secondary)">∞</text>

            <!-- Right table -->
            <g class="svg-node">
              <rect x="392" y="38" width="224" height="28" rx="2" class="svg-box-pos"/>
              <text x="504" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--semantic-pos)">Произведения (подчинённая)</text>
              <rect x="392" y="66" width="224" height="78" rx="2" class="svg-box-surface"/>
              <rect x="400" y="74" width="208" height="22" rx="2" class="svg-box-pos"/>
              <text x="410" y="89" font-size="12" class="svg-mono" fill="var(--semantic-pos)"># Код произведения</text>
              <text x="410" y="113" font-size="12" class="svg-text">Наименование произведения</text>
              <rect x="400" y="119" width="208" height="21" rx="2" class="svg-box-warn"/>
              <text x="410" y="133" font-size="12" class="svg-mono" fill="var(--semantic-warn)">Код художника (связь)</text>
            </g>
          </svg>
          <figcaption>У одного художника может быть много произведений, но каждое произведение имеет одного автора. Во второй таблице хранится только числовой код вместо повтора ФИО.</figcaption>
        </figure>

        <h3>4 типа связей между таблицами</h3>
        <table>
          <thead>
            <tr><th style="width: 28%;">Тип связи</th><th style="width: 14%;">Запись</th><th>Суть и правила использования</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Один к одному</strong><br><em>(One-To-One)</em></td>
              <td><code>1 : 1</code></td>
              <td>Одна запись первой таблицы связана только с одной записью второй. Самая простая, используется <strong>редко</strong>.</td>
            </tr>
            <tr>
              <td><strong>Один ко многим</strong><br><em>(One-To-Many)</em></td>
              <td><code class="hl recall">1 : ∞</code></td>
              <td>Одна запись первой таблицы связана со многими записями второй (<em>основной тип</em>: 1 материк → много стран; 1 художник → много картин).</td>
            </tr>
            <tr>
              <td><strong>Многие к одному</strong><br><em>(Many-To-One)</em></td>
              <td><code>∞ : 1</code></td>
              <td>Несколько записей первой таблицы связаны с одной записью второй.</td>
            </tr>
            <tr>
              <td><strong>Многие ко многим</strong><br><em>(Many-To-Many)</em></td>
              <td><code>∞ : ∞</code></td>
              <td>Многие записи первой связаны со многими записями второй. Считается запутанной — <strong class="hl recall">использовать напрямую в БД не разрешается</strong>.</td>
            </tr>
          </tbody>
        </table>

        <div class="callout callout-info">
          <strong class="label">Правила связывания и ввода:</strong> связанные поля в ведущей и подчинённой таблицах <strong class="recall">не обязательно</strong> должны иметь одинаковые имена (но одинаковые имена помогают не запутаться). При заполнении данные вводят <strong>сначала в ведущую таблицу, затем — в подчинённую</strong>.
        </div>
      `
    },
    {
      id: '10-4-dbms-access',
      shortTitle: '10.4. СУБД и Access vs Excel',
      title: '10.4. СУБД и отличия Microsoft Access от Microsoft Excel',
      html: `
        <p>Создать БД на компьютере можно двумя способами: 1) с помощью языков программирования (<code>Basic</code>, <code>Pascal</code>, <code>C++</code> — для опытных программистов); 2) в среде специальной программы — <strong>СУБД</strong>.</p>
        <p><strong>Система управления базами данных (СУБД)</strong> — <span class="recall">набор программных средств, предназначенных для работы с базами данных с целью хранения и поиска информации</span>.</p>

        <div class="box-blue">
          <div class="box-title">4 основные функции СУБД</div>
          <ol style="margin: 0; padding-left: 20px;">
            <li><span class="recall">Создание структуры базы данных</span>;</li>
            <li><span class="recall">Заполнение базы данных</span>;</li>
            <li><span class="recall">Редактирование (изменение) информации</span> в БД;</li>
            <li><strong class="recall">Визуализация информации</strong> — отбор, сортировка, оформление данных в нужной форме и отправка их на устройство вывода.</li>
          </ol>
        </div>

        <p><strong>Популярные СУБД:</strong></p>
        <div class="chips" style="margin-bottom: 14px;">
          <span class="chip">Microsoft Access (MS Office)</span>
          <span class="chip">MySQL</span>
          <span class="chip">PostgreSQL</span>
          <span class="chip">Oracle</span>
          <span class="chip">Yukon (MS SQL Server)</span>
          <span class="chip">Open Office Database</span>
        </div>
        <p style="font-size: 14px; color: var(--text-muted);">БД <strong>Microsoft Access</strong> может содержать <strong>тысячи таблиц</strong>, а количество записей в каждой таблице ограничено только <strong class="recall">свободным местом на жёстком диске</strong>. Интерфейс MS Access отличается от других программ MS Office.</p>

        <h3>6 принципиальных отличий Microsoft Access от Microsoft Excel</h3>
        <table>
          <thead>
            <tr><th style="width: 24%;">Критерий</th><th style="width: 38%;">Microsoft Access (СУБД)</th><th style="width: 38%;">Microsoft Excel (таблицы)</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Реляционные связи</strong></td>
              <td><strong class="recall">Позволяет связывать таблицы</strong>, исключая дублирование данных и давая совместно использовать данные из разных таблиц.</td>
              <td>Не позволяет создавать реляционные связи между таблицами.</td>
            </tr>
            <tr>
              <td><strong>2. Объём данных</strong></td>
              <td>Хранит и быстро обрабатывает <strong class="recall">миллионы записей</strong>.</td>
              <td>Рассчитан на табличные расчёты ограниченного листа.</td>
            </tr>
            <tr>
              <td><strong>3. Совместная работа</strong></td>
              <td>Одновременно могут работать <strong class="recall">десятки пользователей</strong>, видя изменения друг друга.</td>
              <td>Локальная книга не предназначена для одновременной многопользовательской БД.</td>
            </tr>
            <tr>
              <td><strong>4. Сохранение данных</strong></td>
              <td>После редактирования текущей записи сохраняется <strong class="hl recall">автоматически</strong>.</td>
              <td>Требуется вручную выполнять команду <code>Save</code>.</td>
            </tr>
            <tr>
              <td><strong>5. Типы в столбце</strong></td>
              <td>Жёсткая структура: в одном столбце <strong class="recall">не могут храниться данные разного типа</strong>.</td>
              <td>В одном столбце можно смешивать текст, числа, даты.</td>
            </tr>
            <tr>
              <td><strong>6. Вычисления</strong></td>
              <td>Непосредственно в таблицах вычисления <strong class="hl recall">невозможны</strong> — для них используют <strong>запросы</strong>.</td>
              <td>Формулы и вычисления вводятся прямо в ячейки таблицы.</td>
            </tr>
          </tbody>
        </table>
      `
    },
    {
      id: '10-5-structure-types',
      shortTitle: '10.5. Структура, типы и удаление',
      title: '10.5. Проектирование таблицы, 8 типов данных Access и удаление записей',
      html: `
        <p><strong>Таблицы</strong> — основа БД, где хранится вся информация. Каждая таблица имеет <strong>неповторимое имя</strong>, а каждое поле внутри таблицы — <strong>уникальное имя</strong> (аналогично имени переменной: понятное и не слишком длинное). В каждом поле хранятся данные <strong>только одного типа</strong>.</p>

        <h3>8 основных типов данных в Microsoft Access</h3>
        <table>
          <thead>
            <tr><th style="width: 24%;">Тип (англ.)</th><th style="width: 22%;">Название (рус.)</th><th>Назначение и особенности</th></tr>
          </thead>
          <tbody>
            <tr><td><code>Text</code></td><td><strong>Текстовый</strong></td><td>Короткий текст с заданным размером поля (напр. <code>20</code> или <code>10</code> символов).</td></tr>
            <tr><td><code>Number</code></td><td><strong>Числовой</strong></td><td>Числовые значения (напр. размер <code>Decimal</code> — площадь, население, координаты).</td></tr>
            <tr><td><code>Date/Time</code></td><td><strong>Дата/Время</strong></td><td>Даты и время суток.</td></tr>
            <tr><td><code>AutoNumber</code></td><td><strong class="hl recall">Счётчик</strong></td><td>Автоматический уникальный номер записи; самый удобный <strong>простой первичный ключ</strong>.</td></tr>
            <tr><td><code>Yes/No</code></td><td><strong>Логический</strong></td><td>Логическое значение (Да / Нет, Истина / Ложь).</td></tr>
            <tr><td><code>Hyperlink</code></td><td><strong>Гиперссылка</strong></td><td>Ссылки на веб-ресурсы и адреса (напр. <code>.al</code>, <code>.ad</code>, <code>.at</code>).</td></tr>
            <tr><td><code>Currency</code></td><td><strong>Денежный</strong></td><td>Денежные суммы с фиксированной точностью.</td></tr>
            <tr><td><code>MEMO</code></td><td><strong class="recall">Поле MEMO</strong></td><td>Большие текстовые блоки и примечания.</td></tr>
          </tbody>
        </table>

        <div class="box-blue">
          <div class="box-title">Пример проектирования БД «Map» (Карта — 3 связанные таблицы)</div>
          <ul style="margin: 0; padding-left: 20px;">
            <li><strong>«Материки»:</strong> <code># КодМатерика</code> (Счётчик), <code>НазваниеМатерика</code> (Текстовый), <code>ПлощадьМатерика</code> (Числовой).</li>
            <li><strong>«Страны»:</strong> <code># КодСтраны</code> (Счётчик), <code>НазваниеСтраны</code> (Текстовый, <code>20</code>), <code>ГосударственноеУстройство</code> (Текстовый, <code>20</code>), <code>ДенежнаяЕдиница</code> (Текстовый, <code>10</code>), <code>ПлощадьСтраны</code> (Числовой, <code>Decimal</code>), <code>ИнтернетАдрес</code> (Гиперссылка).</li>
            <li><strong>«Населённые пункты»:</strong> <code># КодПункта</code> (Счётчик), <code>НазваниеПункта</code> (Текстовый, <code>20</code>), <code>ГеографическаяШирота</code> и <code>ГеографическаяДолгота</code> (Числовой, <code>Decimal</code>), <code>ТипПункта</code> (Текстовый, <code>10</code>), <code>Население</code> (Числовой, <code>Decimal</code>).</li>
          </ul>
        </div>

        <h3>Выделение и удаление записей</h3>
        <ul>
          <li><strong>Выделить 1 запись:</strong> щёлкнуть по <strong>маркеру выделения</strong> слева от строки.</li>
          <li><strong>Выделить несколько записей:</strong> удерживать клавишу <kbd>Shift</kbd> и щёлкнуть по маркеру нужной строки.</li>
          <li><strong>Удалить выделенные записи:</strong> нажать <kbd>Delete</kbd> или ПКМ → <code>Delete Record</code> (Access запросит подтверждение).</li>
        </ul>

        <div class="box-rose">
          <div class="box-title">Важно для тестов: отмена удаления (Undo)</div>
          <p style="margin: 0;"><strong class="hl recall">Восстановить удалённые записи с помощью команды <code>Undo</code> невозможно!</strong></p>
        </div>
      `
    },
    {
      id: '10-6-queries',
      shortTitle: '10.6. Запросы (Query)',
      title: '10.6. Запросы, шаблоны поиска и логические выражения',
      html: `
        <p><strong>Запрос (англ. <code>query</code>)</strong> — средство быстрого, удобного и безопасного доступа к нужной части данных. Для одной таблицы можно создать множество запросов; результатом выполнения запроса является <strong class="recall">итоговая таблица</strong>. Набор правил записи запросов называют <strong>языком запросов (<code>query language</code>)</strong>.</p>

        <h3>Шаблоны (образцы) при неточном поиске</h3>
        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">Знак вопроса <code>?</code></span>
            <p>Заменяет <strong class="hl recall">ровно один</strong> произвольный символ.</p>
            <p style="margin: 0;"><em>Пример:</em> <code>владелец = "Джа?илли"</code> найдёт и <em>«Джалилли»</em>, и <em>«Джамилли»</em>.</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Звёздочка <code>*</code></span>
            <p>Заменяет <strong class="hl recall">любое количество</strong> символов (включая ноль).</p>
            <p style="margin: 0;"><em>Примеры:</em> <code>владелец = "Д*"</code> (начинается на «Д»), <code>номер_знак = "*3*"</code> (содержит цифру 3).</p>
          </div>
        </div>

        <h3>Простые и сложные запросы</h3>
        <ul>
          <li><strong>Простой запрос</strong> — выборка только по <strong class="recall">одному полю</strong> (напр. <code>цвет = "синий"</code>, <code>владелец = "Мамедов"</code>).</li>
          <li><strong>Арифметика в запросе:</strong> допускаются вычисления, например <code>дата_регистрации − дата_выпуска &gt; 3</code> (автомобили старше 3 лет с даты выпуска).</li>
          <li><strong>Сложный запрос</strong> — выборка сразу по <strong class="recall">нескольким полям / условиям</strong> с помощью логических связок <code>and</code>, <code>or</code>, <code>not</code> и знака неравенства <code>&lt;&gt;</code>.</li>
        </ul>

        <table>
          <thead>
            <tr><th style="width: 20%;">Оператор</th><th style="width: 44%;">Пример запроса</th><th>Что будет отобрано</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><code>=</code></td>
              <td><code>цвет = "синий"</code></td>
              <td>Все синие автомобили.</td>
            </tr>
            <tr>
              <td><code>and</code> (И)</td>
              <td><code>марка = "Mercedes" and цвет = "черный"</code></td>
              <td>Только чёрные автомобили Mercedes (выполняются <strong>оба</strong> условия).</td>
            </tr>
            <tr>
              <td><code>&lt;&gt;</code> или <code>not</code></td>
              <td><code>цвет &lt;&gt; "красный"</code><br><code>not (цвет = "красный")</code></td>
              <td>Все автомобили <strong>не красного</strong> цвета (отрицание условия).</td>
            </tr>
            <tr>
              <td><code>or</code> + <code>and</code></td>
              <td><code>(марка = "Mercedes" or марка = "BMW") and (цвет = "черный" or цвет = "синий")</code></td>
              <td>Автомобили марки Mercedes или BMW, которые имеют чёрный или синий цвет.</td>
            </tr>
          </tbody>
        </table>
      `
    },
    {
      id: '10-7-forms-search-sort',
      shortTitle: '10.7. Формы, поиск, сортировка, фильтр',
      title: '10.7. Формы, поиск (Find), сортировка (Sort) и фильтрация (Filter)',
      html: `
        <h3>Режим таблицы vs Режим формы</h3>
        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">Режим таблицы (Datasheet View)</span>
            <p style="margin: 0;">Выводит данные в виде строк и столбцов (как электронная таблица). Позволяет видеть <strong>все записи одновременно</strong>, удобно для быстрого обзора и массовой правки.</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Режим формы (электронный бланк)</span>
            <p style="margin: 0;">В простейшем случае отображает <strong>одну запись</strong>, поля можно располагать свободно (не в одну строку). Новую запись добавляют в пустую строку в конце или кнопкой <code>New (Blank) record</code>.</p>
          </div>
        </div>

        <div class="box-green">
          <div class="box-title">4 причины использовать формы для ввода данных</div>
          <ol style="margin: 0; padding-left: 20px;">
            <li>Прямой доступ операторов ввода непосредственно к таблицам <strong>нежелателен</strong>.</li>
            <li>Несколько разных форм для одной таблицы позволяют <strong class="recall">разделить обязанности и защитить данные</strong>.</li>
            <li>Облегчают ввод больших объёмов: снижается утомляемость и выполняется <strong class="recall">проверка данных в процессе ввода</strong>.</li>
            <li>Если электронная форма повторяет вид <strong>бумажного бланка</strong>, количество ошибок падает в несколько раз.</li>
          </ol>
        </div>

        <h3>Поиск (Find), Сортировка (Sort) и Фильтр (Filter)</h3>
        <p>Для простых вопросов в Access применяют команды <code>Find</code>, <code>Sort</code> и <code>Filter</code> (а для сложных — <strong>запросы</strong>):</p>
        <table>
          <thead>
            <tr><th style="width: 24%;">Команда</th><th>Как работает и важные нюансы</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Поиск (<code>Find</code>)</strong></td>
              <td>Находит данные по заданному образцу. Работает <strong class="recall">как в режиме таблиц, так и в режиме форм</strong>.</td>
            </tr>
            <tr>
              <td><strong>Сортировка (<code>Sort</code>)</strong></td>
              <td>Упорядочивает записи <strong>по возрастанию</strong> или <strong>по убыванию</strong>:<br>
                • числа — от наименьшего отрицательного до наибольшего положительного;<br>
                • текст — по алфавиту (сначала числа, знаки, затем буквы);<br>
                • дата/время — в хронологическом порядке.<br>
                Одинаковые значения поля объединяются — это называется <strong class="recall">группировкой записей</strong> (напр. по полю <em>Пол</em>). Работа ведётся <strong>по всей таблице</strong>.
              </td>
            </tr>
            <tr>
              <td><strong>Фильтр (<code>Filter</code>)</strong></td>
              <td>Условие отбора: <strong class="recall">«пропускает»</strong> записи, удовлетворяющие условию, а остальные <strong class="recall">«отсеивает» (скрывает)</strong>.</td>
            </tr>
          </tbody>
        </table>

        <div class="callout callout-warn">
          <strong class="label">Ограничение MS Access:</strong> сортировку можно проводить <strong class="hl recall">только по одному полю</strong> — каждая новая сортировка <strong>удаляет результаты предыдущей</strong>! Если нужно упорядочить по нескольким полям (например, по школам, а внутри школ — по алфавиту), применяют <strong>фильтр</strong> или запрос.
        </div>
      `
    },
    {
      id: '10-8-reports',
      shortTitle: '10.8. Отчёты и 4 объекта Access',
      title: '10.8. Отчёты (Report) и система объектов базы данных',
      html: `
        <p><strong>Отчёт (<code>Report</code>)</strong> — <span class="recall">форматированное представление данных, выводимое на экран, принтер или в файл</span>. Отчёт можно рассматривать как <strong>аналог формы, но предназначенный для вывода на печать</strong> (результат работы отчёта — готовый бумажный документ).</p>

        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">Табличный отчёт</span>
            <p style="margin: 0;">Напечатанная упорядоченная таблица: каждая строка — запись, столбцы — поля исходной таблицы или <strong>вычисляемые поля</strong>. Удобен для печати списков.</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Отчёт в свободной форме</span>
            <p style="margin: 0;">Создаётся СУБД <strong class="recall">автоматически для каждой таблицы</strong>; поля располагаются <strong>вертикально</strong> (удобно для писем и почтовых этикеток). Макет можно менять вручную в <strong>Конструкторе отчётов</strong>.</p>
          </div>
        </div>

        <ul>
          <li><strong>Основа отчётов:</strong> могут строиться как на основе <strong class="recall">таблиц</strong>, так и на основе <strong class="recall">запросов</strong>.</li>
          <li><strong>Оформление и итоги:</strong> поддерживают <strong>колонтитулы</strong>, повторяющиеся заголовки, а также позволяют <strong>группировать информацию</strong> и <strong class="recall">подводить итоги</strong> по группам или по всей базе.</li>
          <li><strong>Инструменты:</strong> создавать отчёты удобнее с помощью <strong class="recall">Мастера</strong>, а корректировать — в <strong class="recall">режиме конструктора</strong>.</li>
        </ul>

        <figure class="diagram-figure">
          <svg viewBox="0 0 640 168" role="img" aria-label="Взаимодействие четырёх основных объектов Microsoft Access: таблицы, запросы, формы и отчёты">
            <defs>
              <marker id="arr-db" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0 1 L10 5 L0 9 z" fill="var(--accent)"/>
              </marker>
            </defs>
            <text x="16" y="22" font-size="13" class="svg-title">Четыре главных объекта Microsoft Access</text>

            <!-- Tables (core) -->
            <g class="svg-node">
              <rect x="20" y="54" width="144" height="72" rx="2" class="svg-box-accent"/>
              <text x="92" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent)">1. Таблицы</text>
              <text x="92" y="99" text-anchor="middle" font-size="10.5" class="svg-text">Хранение данных</text>
              <text x="92" y="114" text-anchor="middle" font-size="10" class="svg-muted">поля · записи · #ключ</text>
            </g>

            <!-- Queries (top middle) -->
            <g class="svg-node">
              <rect x="236" y="34" width="168" height="52" rx="2" class="svg-box-info"/>
              <text x="320" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--semantic-info)">2. Запросы (Query)</text>
              <text x="320" y="74" text-anchor="middle" font-size="10.5" class="svg-muted">отбор · шаблоны · расчёты</text>
            </g>

            <!-- Forms (bottom middle) -->
            <g class="svg-node">
              <rect x="236" y="102" width="168" height="52" rx="2" class="svg-box-pos"/>
              <text x="320" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--semantic-pos)">3. Формы (Form)</text>
              <text x="320" y="142" text-anchor="middle" font-size="10.5" class="svg-muted">электронный бланк ввода</text>
            </g>

            <!-- Reports (right) -->
            <g class="svg-node">
              <rect x="476" y="54" width="144" height="72" rx="2" class="svg-box-warn"/>
              <text x="548" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--semantic-warn)">4. Отчёты</text>
              <text x="548" y="99" text-anchor="middle" font-size="10.5" class="svg-text">Печать и итоги</text>
              <text x="548" y="114" text-anchor="middle" font-size="10" class="svg-muted">табличный / свободный</text>
            </g>

            <!-- Arrows -->
            <path d="M164 76 L230 60" fill="none" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr-db)"/>
            <path d="M164 106 L230 124" fill="none" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr-db)"/>
            <path d="M404 60 L470 78" fill="none" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr-db)"/>
            <path d="M164 90 L470 90" fill="none" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#arr-db)"/>
          </svg>
          <figcaption>Таблицы хранят данные, формы облегчают ввод, запросы отбирают и вычисляют, а отчёты (на базе таблиц или запросов) готовят итоги к печати.</figcaption>
        </figure>
      `
    }
  ],
  quiz: [
    {
      q: 'Что является основным объектом базы данных, и чем в таблице отличается запись от поля?',
      a: 'Основной объект БД — <strong>таблица</strong>. <strong>Запись</strong> — это строка таблицы (информация об одном объекте); <strong>поле</strong> — это столбец таблицы (одна характеристика объекта, задаётся именем и типом данных).'
    },
    {
      q: 'Назови 4 типа моделей данных. В чём главное отличие иерархической модели от сетевой, и когда принят первый стандарт объектно-ориентированной модели?',
      a: '<strong>Иерархическая, сетевая, реляционная, объектно-ориентированная.</strong> В иерархической (дерево) один корень и каждая нижняя вершина связана только с одной верхней; в сетевой любой элемент может быть связан с любым другим. Стандарт ОО-модели принят в <strong>1993 году</strong> (главное отличие — создание новых типов данных).'
    },
    {
      q: 'Перечисли 5 обязательных свойств реляционной таблицы и объясни роль первичного ключа (#).',
      a: '1) 1 значение в ячейке; 2) однородные столбцы (один тип и формат); 3) уникальные имена столбцов; 4) нет одинаковых строк; 5) произвольный порядок строк и столбцов. <strong>Первичный ключ (<code>#</code>)</strong> уникально идентифицирует запись и автоматически упорядочивает записи в таблице.'
    },
    {
      q: 'Назови 4 типа связей между таблицами и укажи, какой из них напрямую использовать в БД не разрешается.',
      a: '<code>1:1</code> (один к одному), <code>1:∞</code> (один ко многим), <code>∞:1</code> (многие к одному), <code>∞:∞</code> (многие ко многим). Напрямую не разрешается связь <strong>«многие ко многим» (<code>∞:∞</code>)</strong>.'
    },
    {
      q: 'Назови ключевые отличия Microsoft Access от Microsoft Excel (сохранение, связи, вычисления, типы данных).',
      a: 'В <strong>Access</strong> есть реляционные связи, работа с миллионами записей и десятками пользователей одновременно, записи сохраняются <strong>автоматически</strong>, в одном столбце строго <strong>один тип данных</strong>, а вычисления напрямую в таблице <strong>невозможны</strong> (для них используют запросы).'
    },
    {
      q: 'Перечисли 8 типов данных MS Access и скажи, можно ли отменить удаление записи командой Undo.',
      a: '<code>Text</code>, <code>Number</code>, <code>Date/Time</code>, <code>AutoNumber</code> (Счётчик), <code>Yes/No</code>, <code>Hyperlink</code>, <code>Currency</code>, <code>MEMO</code>. Восстановить удалённые записи командой <strong><code>Undo</code> невозможно</strong>!'
    },
    {
      q: 'В чём отличие шаблонов «?» и «*» в запросах, а также простых запросов от сложных?',
      a: '<code>?</code> заменяет <strong>1 произвольный символ</strong>, <code>*</code> — <strong>любое количество символов</strong>. <strong>Простой запрос</strong> фильтрует по одному полю, <strong>сложный</strong> — по нескольким условиям с помощью <code>and</code>, <code>or</code>, <code>not</code>, <code>&lt;&gt;</code>.'
    },
    {
      q: 'По скольким полям можно сортировать в MS Access за один раз, чем фильтр отличается от сортировки, и какие два вида отчётов существуют?',
      a: 'В MS Access сортировка идёт <strong>только по одному полю</strong> (новая удаляет предыдущую). При сортировке видна вся таблица, а <strong>фильтр</strong> пропускает нужные записи и скрывает остальные. Виды отчётов: <strong>табличный</strong> и <strong>в свободной форме</strong> (создаётся в Мастере, правится в Конструкторе).'
    }
  ]
});
