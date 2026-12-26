window.registerTopic({
  id: 'bazy-dannykh-access',
  order: 100,
  category: 'Раздел 10. Access',
  title: 'Базы данных и СУБД Microsoft Access',
  summary: 'Таблица, поле, запись и атрибут, 4 модели данных, первичный ключ и связи, СУБД Access vs Excel, типы данных (Short/Long Text, Long Integer), запросы и Like, формы, сортировка, фильтры, панель навигации записей и отчёты.',
  tags: [
    'база данных', 'бд', 'database', 'субд', 'access', 'microsoft access',
    'таблица', 'запись', 'record', 'поле', 'field', 'атрибут', 'значение поля', 'имя поля', 'тип данных', 'data type',
    'модель данных', 'иерархическая', 'сетевая', 'реляционная', 'объектно-ориентированная', 'классы', 'методы', 'наследование',
    'первичный ключ', 'primary key', 'not null', 'один к одному', 'один ко многим', 'многие ко многим', 'промежуточная таблица',
    'mysql', 'postgresql', 'oracle', 'yukon', 'openoffice base', 'sql server',
    'short text', 'long text', '255', '65535', 'long integer', 'integer', 'autonumber', 'счётчик', 'memo', 'hyperlink',
    'undo', 'запрос', 'query', 'шаблон', 'like', 'простой запрос', 'сложный запрос', 'and', 'or', 'not',
    'форма', 'datasheet view', 'form view', 'поиск', 'find', 'сортировка', 'sort', 'ascending', 'descending', 'группировка',
    'фильтр', 'filter', 'панель навигации', '67 of 83', 'отчёт', 'report', 'табличный отчёт', 'свободная форма', 'вычисляемое поле'
  ],
  definitionHtml: '<strong>База данных (БД, англ. <code>database</code>)</strong> — это <span class="recall">организованная совокупность данных (информации), в которой данные и их описание хранятся вместе</span> для упорядоченного хранения, быстрого поиска, редактирования, обработки, печати и совместного использования.',
  sections: [
    {
      id: '10-1-basics',
      shortTitle: '10.1. БД, таблица, запись и поле',
      title: '10.1. Основные понятия: база данных, таблица, запись, поле и атрибут',
      html: `
        <p>Для упорядоченного хранения и поиска информации на компьютере используют специальные программные системы — <strong>базы данных (БД)</strong>. Хранение данных в БД облегчает их поиск, редактирование, печать и совместное использование.</p>
        <ul>
          <li><strong>Таблица</strong> — <strong class="hl recall">основной объект базы данных</strong>. В самой простой БД содержится минимум <strong>1 таблица</strong>, в серьёзных — десятки и тысячи.</li>
          <li><strong>Запись (строка, англ. <code>Record</code>)</strong> — строка таблицы, содержащая полную информацию об <strong class="recall">одном объекте</strong> (например, об одном автомобиле или ученике). Каждая таблица состоит из записей.</li>
          <li><strong>Поле (столбец, англ. <code>Field</code>)</strong> — столбец таблицы, описывающий <strong class="recall">одно свойство (характеристику)</strong> объекта. <strong>Атрибут</strong> — характеристика объекта; в реляционной таблице атрибут представлен названием столбца.</li>
          <li><strong>Значение поля</strong> — конкретная информация <strong class="recall">в ячейке на пересечении строки и столбца</strong> (например, вся строка <code>Али | 16 | Баку</code> — это <em>запись</em>, <code>Город</code> — <em>поле</em>, а <code>«Баку»</code> — <em>значение поля</em>).</li>
          <li><strong>Свойства поля и тип данных (<code>Data Type</code>):</strong> каждое поле задаётся <strong class="recall">именем поля</strong> и <strong>типом данных</strong> (определяет, какие значения можно хранить в столбце), а в Access также имеет свойства — <strong class="recall">размер, формат и обязательность заполнения</strong>.</li>
        </ul>

        <div class="callout callout-info">
          <strong class="label">Однородность поля:</strong> значения одного поля в разных записях могут различаться, но обязаны соответствовать <strong>одному типу данных</strong> — в одном столбце (напр. <code>Возраст</code>) хранят только числа, а не вперемешку числа, даты и произвольный текст.
        </div>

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
            <text x="134" y="46" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--semantic-info)">Имя поля (атрибут)</text>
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
            <text x="600" y="129" font-size="10.5" class="svg-muted">(Record)</text>

            <!-- Field label bottom -->
            <line x1="134" y1="136" x2="134" y2="156" stroke="var(--semantic-info)" stroke-width="1.6"/>
            <text x="134" y="172" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--semantic-info)">Поле (Field) — 1 свойство</text>
            <text x="412" y="172" text-anchor="middle" font-size="11" class="svg-muted">Ячейка на пересечении — значение поля</text>
          </svg>
          <figcaption>Строки таблицы называются записями (описывают один объект), столбцы — полями (одна характеристика), а содержимое ячейки — значением поля.</figcaption>
        </figure>
      `
    },
    {
      id: '10-2-models',
      shortTitle: '10.2. Четыре модели данных',
      title: '10.2. Модель данных и 4 типа моделей БД',
      html: `
        <p><strong>Модель данных</strong> — <span class="recall">способ организации данных и связей между ними</span> (взаимосвязанный по определённым правилам набор данных). Основной этап создания БД — разработка структуры записи и построение модели данных.</p>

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
            <p>Основные понятия: <strong class="recall">уровень, элемент и связи</strong>. Данные расположены в вершинах <strong>дерева</strong> (как семейное дерево или структура папок).</p>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>У дерева только <strong class="hl recall">одна корневая вершина</strong> (на 1-м верхнем уровне).</li>
              <li>Каждая вершина нижнего уровня подчиняется <strong>только одной</strong> вершине верхнего уровня.</li>
              <li>От корня к любой записи ведёт <strong class="recall">единственный путь</strong> (напр. <code>A → B3 → C4</code>).</li>
              <li><em>Ограничение:</em> удобна для строгой подчинённости, но <strong>плохо подходит</strong>, если у объекта несколько «родителей».</li>
              <li><em>Примеры:</em> Факультет → Группа → Студент; <code>страна → область → город → нас. пункт</code>; <code>школа → класс → ученик</code>.</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">2. Сетевая модель</div>
            <p><strong class="recall">Каждый элемент может быть связан с любым другим элементом</strong> (структура графа, похожа на паутину или сеть Интернета).</p>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>В отличие от дерева, связи <strong>не ограничиваются одним родителем</strong>.</li>
              <li><em>Примеры:</em> студенты ↔ научные работы (один студент участвует в нескольких работах, и одну работу ведут несколько студентов); ученики ↔ кружки.</li>
            </ul>
          </div>
        </div>

        <div class="box-green">
          <div class="box-title">3. Реляционная модель (англ. <code>relation</code> — отношение, связь) — 5 свойств таблицы</div>
          <p style="margin: 0 0 8px;">Данные представлены в виде <strong>двумерной таблицы (двумерного массива)</strong>. Практически во всех современных БД используется именно реляционная модель. Любая реляционная таблица обязана обладать 5 свойствами:</p>
          <ol style="margin: 0; padding-left: 20px;">
            <li>Каждый элемент (ячейка) таблицы — это <strong class="hl recall">только один элемент данных</strong> (нельзя писать несколько значений в одной ячейке).</li>
            <li>Все столбцы <strong class="recall">однородны</strong> — значения в столбце одного типа (числовой, символьный и т.д.) и формата/длины.</li>
            <li>Каждый столбец имеет <strong class="recall">уникальное (неповторимое) имя</strong> (в таблице не может быть двух одинаковых по назначению или имени столбцов; нежелательно дублировать имена и между разными таблицами).</li>
            <li>Таблица <strong class="recall">не может содержать одинаковые строки</strong> (записи не дублируются).</li>
            <li>Строки и столбцы могут располагаться в <strong class="recall">произвольном порядке</strong> — перестановка строк или столбцов сама по себе не меняет смысл таблицы.</li>
          </ol>
        </div>

        <div class="box-purple">
          <div class="box-title">4. Объектно-ориентированная модель данных</div>
          <p style="margin: 0 0 6px;">Первый стандарт принят в <strong class="hl recall">1993 году</strong>. Главное отличие от реляционной модели — <strong class="recall">возможность создания и использования пользовательских (новых) типов данных</strong>.</p>
          <p style="margin: 0; font-size: 14px;">Хранит данные как <strong>объекты</strong>, объединяющие <strong class="recall">состояние (данные) и поведение (операции)</strong>; использует <strong>классы, свойства, методы, наследование</strong> и связи между объектами. В упрощённом учебном сравнении сочетает отдельные черты иерархической (структура) и сетевой (связи) моделей, но не сводится к их механической смеси.</p>
        </div>
      `
    },
    {
      id: '10-3-keys-relations',
      shortTitle: '10.3. Первичный ключ и связи',
      title: '10.3. Первичный ключ и связи между таблицами',
      html: `
        <p><strong>Реляционная база данных</strong> — это база данных, таблицы которой связаны между собой, что помогает не повторять одни и те же сведения во многих местах. Например, в БД <em>«Художники Азербайджана»</em> данные разделены на две связанные таблицы — <code>"Художники"</code> и <code>"Произведения"</code>.</p>

        <div class="callout callout-warn">
          <strong class="label">Типовая ошибка (нарушение 1-го свойства):</strong> нельзя записывать в одну ячейку сразу несколько значений — например, перечислять три картины <em>«Утро на Абшероне», «Кероглу», «Девичья башня»</em> в одной строке напротив фамилии <em>Таир Салахов</em>. Для картин создают отдельную связанную таблицу!
        </div>

        <h3>Первичный ключ (Primary Key)</h3>
        <ul>
          <li><strong>Первичный ключ (<code>primary key</code>)</strong> — <span class="recall">поле или набор полей, однозначно идентифицирующий каждую запись таблицы</span> (например, <code>Код художника</code>, <code>Код произведения</code>, <code>Серия и номер диплома</code>).</li>
          <li><strong>Два обязательных правила первичного ключа:</strong>
            <br>1) значения ключа <strong class="hl recall">должны быть уникальными</strong> (без повторов);
            <br>2) первичный ключ <strong class="hl recall">не должен быть пустым</strong> (<code>NOT NULL</code>).
          </li>
          <li>Каждая таблица реляционной БД <strong>должна иметь первичный ключ</strong>; на схемах ключевое поле обозначается символом <code class="hl recall">#</code> или <strong>значком ключа</strong>.</li>
          <li>Записи в таблице <strong class="recall">автоматически упорядочиваются</strong> относительно первичного ключа.</li>
          <li>Ключ может быть <strong>простым</strong> (1 поле, удобнее всего тип <code>Счётчик / AutoNumber</code>) или <strong>составным</strong> (сразу 2 и более поля, например <code>ГеографическаяШирота</code> + <code>ГеографическаяДолгота</code>). Работать с простым ключом значительно проще.</li>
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
              <text x="410" y="133" font-size="12" class="svg-mono" fill="var(--semantic-warn)">Код художника (ссылка)</text>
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
              <td>Многие записи первой связаны со многими записями второй. Напрямую <strong class="hl recall">не разрешается</strong> — на практике её реализуют <strong class="recall">через дополнительную промежуточную таблицу</strong>.</td>
            </tr>
          </tbody>
        </table>

        <div class="callout callout-info">
          <strong class="label">Правила связывания и ввода:</strong> связанные поля в главной (ведущей / родительской) и подчинённой (дочерней) таблицах <strong class="recall">не обязательно</strong> должны иметь одинаковые имена, но <strong class="hl recall">обязательно должны быть совместимы по типу данных</strong> (одинаковые имена просто помогают не запутаться). Заполнять связанные таблицы нужно <strong>сначала главную, затем — подчинённую</strong>.
        </div>
      `
    },
    {
      id: '10-4-dbms-access',
      shortTitle: '10.4. СУБД и Access vs Excel',
      title: '10.4. СУБД и отличия Microsoft Access от Microsoft Excel',
      html: `
        <p>Создать БД на компьютере можно двумя способами: 1) с помощью языков программирования (<code>Basic</code>, <code>Pascal</code>, <code>C++</code> — для опытных программистов); 2) в среде специальной программы — <strong>СУБД</strong>.</p>
        <p><strong>Система управления базами данных (СУБД)</strong> — <span class="recall">набор программных средств для создания, хранения, изменения, поиска и обработки данных в базе данных</span>.</p>

        <div class="box-blue">
          <div class="box-title">Основные функции СУБД</div>
          <ol style="margin: 0; padding-left: 20px;">
            <li><span class="recall">Создание структуры базы данных</span>;</li>
            <li><span class="recall">Заполнение (добавление) и редактирование данных</span> в БД;</li>
            <li><span class="recall">Поиск, отбор, сортировка и обработка информации</span>;</li>
            <li><strong class="recall">Визуализация (представление и вывод) информации</strong> — оформление данных в нужной форме и отправка на устройство вывода.</li>
          </ol>
        </div>

        <p><strong>Популярные СУБД:</strong></p>
        <div class="chips" style="margin-bottom: 12px;">
          <span class="chip">Microsoft Access (MS Office)</span>
          <span class="chip">MySQL</span>
          <span class="chip">PostgreSQL</span>
          <span class="chip">Oracle</span>
          <span class="chip">Microsoft SQL Server (Yukon)</span>
          <span class="chip">OpenOffice Base</span>
        </div>
        <p style="font-size: 14px; color: var(--text-muted);"><em>Примечание:</em> <strong>Yukon</strong> — историческое кодовое название версии <code>Microsoft SQL Server 2005</code> (а не отдельная современная СУБД), а <strong>OpenOffice Base</strong> (Open Office Database) — приложение для работы с БД, способное использовать разные движки. БД <strong>Microsoft Access</strong> может содержать <strong>тысячи таблиц</strong>, а количество записей ограничено <strong class="recall">свободным местом на жёстком диске</strong>.</p>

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
              <td>Одновременно могут работать <strong class="recall">десятки пользователей</strong> (при правильной организации общего доступа), видя изменения друг друга.</td>
              <td>Локальная книга не предназначена для одновременной многопользовательской БД.</td>
            </tr>
            <tr>
              <td><strong>4. Сохранение данных</strong></td>
              <td>Изменения текущей <strong>записи</strong> сохраняются <strong class="hl recall">автоматически</strong> при переходе к другой записи или её закрытии; <em>сам объект БД</em> (структуру таблицы, формы, запроса) при изменении всё же сохраняют.</td>
              <td>Для сохранения введённых данных требуется вручную выполнять команду <code>Save</code>.</td>
            </tr>
            <tr>
              <td><strong>5. Типы в столбце</strong></td>
              <td>Жёсткая структура: в одном столбце <strong class="recall">не могут храниться данные разного типа</strong>.</td>
              <td>В одном столбце можно смешивать текст, числа, даты.</td>
            </tr>
            <tr>
              <td><strong>6. Вычисления</strong></td>
              <td>Произвольные вычисления прямо в хранимых полях таблицы <strong class="hl recall">невозможны</strong> — результаты получают через <strong>запросы, вычисляемые поля, формы или отчёты</strong> <em>(это особенность архитектуры, а не преимущество перед Excel)</em>.</td>
              <td>Формулы и вычисления вводятся непосредственно в ячейки таблицы.</td>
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
        <p><strong>Таблицы</strong> — основа БД, где хранится вся информация. Перед созданием таблицы определяют её назначение, набор полей, их имена и типы данных. Каждая таблица имеет <strong>неповторимое имя</strong>, каждое поле описывает <strong>одно свойство объекта</strong> и имеет короткое понятное <strong>уникальное имя</strong> (как имя переменной). В каждом поле хранятся данные <strong>только одного типа</strong>.</p>

        <h3>8 основных типов данных в Microsoft Access (старые и новые названия)</h3>
        <table>
          <thead>
            <tr><th style="width: 28%;">Тип (новые / старые версии)</th><th style="width: 20%;">Название (рус.)</th><th>Назначение, лимиты и особенности</th></tr>
          </thead>
          <tbody>
            <tr><td><code>Short Text</code> <em>(раньше <code>Text</code>)</em></td><td><strong>Короткий текст</strong></td><td>Имена, адреса, коды; максимальная длина — <strong class="hl recall">255 символов</strong> (можно задать меньше, напр. <code>20</code> или <code>10</code>).</td></tr>
            <tr><td><code>Long Text</code> <em>(раньше <code>Memo / MEMO</code>)</em></td><td><strong class="recall">Длинный текст</strong></td><td>Большие тексты и примечания: через интерфейс до <strong class="recall">65 535 символов</strong> (программно до <strong>~1 ГБ</strong>; формы/отчёты отображают до <strong>64 000</strong> символов).</td></tr>
            <tr><td><code>Number</code></td><td><strong>Числовой</strong></td><td>Числа для вычислений. Стандартный размер поля по умолчанию — <code class="hl recall">Long Integer</code> (Длинное целое); также бывает <code>Integer</code>, <code>Decimal</code> и др.</td></tr>
            <tr><td><code>Date/Time</code></td><td><strong>Дата/Время</strong></td><td>Даты и время суток.</td></tr>
            <tr><td><code>AutoNumber</code></td><td><strong class="hl recall">Счётчик</strong></td><td>Автоматически создаваемый уникальный номер; самый удобный <strong>простой первичный ключ</strong>.</td></tr>
            <tr><td><code>Yes/No</code></td><td><strong>Логический</strong></td><td>Логическое значение (Да / Нет, Истина / Ложь).</td></tr>
            <tr><td><code>Hyperlink</code></td><td><strong>Гиперссылка</strong></td><td>Адрес веб-страницы или другого ресурса (напр. <code>.al</code>, <code>.ad</code>, <code>.at</code>).</td></tr>
            <tr><td><code>Currency</code></td><td><strong>Денежный</strong></td><td>Денежные суммы с фиксированной точностью.</td></tr>
          </tbody>
        </table>

        <div class="callout callout-warn">
          <strong class="label">Экзаменационная ловушка (<code>Integer</code> / <code>Long Integer</code>):</strong> <code>Integer</code> и <code>Long Integer</code> — это <strong class="hl recall">НЕ отдельные основные типы данных</strong>, а <strong>размер (подтип) числового поля</strong>! Тип данных называется <code>Number</code>, а <code>Long Integer</code> (Длинное целое) — его размер по умолчанию.
        </div>

        <div class="box-blue">
          <div class="box-title">Пример проектирования БД «Map» (Карта — 3 связанные таблицы)</div>
          <ul style="margin: 0; padding-left: 20px;">
            <li><strong>«Материки»:</strong> <code># КодМатерика</code> (AutoNumber), <code>НазваниеМатерика</code> (Short Text), <code>ПлощадьМатерика</code> (Number).</li>
            <li><strong>«Страны»:</strong> <code># КодСтраны</code> (AutoNumber), <code>НазваниеСтраны</code> (Short Text, <code>20</code>), <code>ГосударственноеУстройство</code> (Short Text, <code>20</code>), <code>ДенежнаяЕдиница</code> (Short Text, <code>10</code>), <code>ПлощадьСтраны</code> (Number, <code>Decimal</code>), <code>ИнтернетАдрес</code> (Hyperlink).</li>
            <li><strong>«Населённые пункты»:</strong> <code># КодПункта</code> (AutoNumber), <code>НазваниеПункта</code> (Short Text, <code>20</code>), <code>ГеографическаяШирота</code> и <code>ГеографическаяДолгота</code> (Number, <code>Decimal</code>), <code>ТипПункта</code> (Short Text, <code>10</code>), <code>Население</code> (Number, <code>Decimal</code>).</li>
          </ul>
        </div>

        <h3>Выделение и удаление записей</h3>
        <ul>
          <li><strong>Выделить 1 запись:</strong> щёлкнуть по <strong>маркеру строки (выделения)</strong> слева от записи.</li>
          <li><strong>Выделить несколько записей подряд:</strong> удерживать клавишу <kbd>Shift</kbd> и щёлкнуть по маркеру конечной строки.</li>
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
      title: '10.6. Запросы, операторы сравнения, шаблоны и логические выражения',
      html: `
        <p><strong>Запрос (англ. <code>Query</code>)</strong> — объект Access, позволяющий <span class="recall">выбирать, сортировать, группировать и обрабатывать данные по заданным условиям</span> из <strong>одной или нескольких таблиц</strong>. Результат запроса — <strong>итоговая таблица</strong>; набор правил записи запросов называют <strong>языком запросов (<code>query language</code>)</strong>.</p>
        <p style="font-size: 14px; color: var(--text-muted);">Обычно запрос только показывает выборку, <strong>не изменяя исходные записи</strong>, однако специальные виды запросов (запросы на изменение) <strong>могут изменять данные</strong> в таблицах.</p>

        <h3>Операторы сравнения и шаблоны (образцы)</h3>
        <table>
          <thead>
            <tr><th style="width: 18%;">Оператор</th><th style="width: 34%;">Значение</th><th>Пример использования</th></tr>
          </thead>
          <tbody>
            <tr><td><code>=</code></td><td>Равно</td><td><code>Город = "Баку"</code>, <code>цвет = "синий"</code></td></tr>
            <tr><td><code>&lt;&gt;</code></td><td>Не равно</td><td><code>цвет &lt;&gt; "красный"</code></td></tr>
            <tr><td><code>&gt;</code> / <code>&lt;</code></td><td>Больше / Меньше</td><td><code>Возраст &gt; 16</code>, <code>дата_регистрации − дата_выпуска &gt; 3</code></td></tr>
            <tr><td><code>&gt;=</code> / <code>&lt;=</code></td><td>Больше или равно / Меньше или равно</td><td><code>Возраст &gt;= 16</code></td></tr>
            <tr><td><code class="hl recall">?</code></td><td><strong>Ровно один</strong> произвольный символ</td><td><code>владелец = "Джа?илли"</code> → «Джалилли», «Джамилли»</td></tr>
            <tr><td><code class="hl recall">*</code></td><td><strong>Любое количество</strong> символов (включая 0)</td><td><code>Like "Д*"</code> (начинается на «Д»), <code>Like "*3*"</code> (содержит цифру 3)</td></tr>
          </tbody>
        </table>
        <p style="font-size: 14px; color: var(--text-muted);"><em>Примечание:</em> в реальном Access шаблоны с <code>*</code> и <code>?</code> обычно пишутся с оператором <code class="recall">Like</code> (напр. <code>Like "Д*"</code>, <code>Like "*3*"</code>), а в школьных задачах часто сокращают до <code>владелец = "Д*"</code> — синтаксис зависит от режима и настроек Access.</p>

        <h3>Простые и сложные запросы (логические операторы)</h3>
        <ul>
          <li><strong>Простой запрос</strong> — выборка только по <strong class="recall">одному полю / условию</strong> (напр. <code>Город = "Баку"</code>, <code>владелец = "Мамедов"</code>).</li>
          <li><strong>Сложный запрос</strong> — выборка по <strong class="recall">нескольким условиям</strong> с помощью логических операторов <code>AND</code>, <code>OR</code>, <code>NOT</code>.</li>
        </ul>

        <table>
          <thead>
            <tr><th style="width: 18%;">Оператор</th><th style="width: 30%;">Правило истинности</th><th>Примеры запросов</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><code>AND</code> (И)</td>
              <td>Истинны <strong>оба</strong> условия одновременно</td>
              <td><code>Город = "Баку" AND Возраст &gt; 16</code><br><code>марка = "Mercedes" and цвет = "черный"</code></td>
            </tr>
            <tr>
              <td><code>OR</code> (ИЛИ)</td>
              <td>Истинно <strong>хотя бы одно</strong> условие</td>
              <td><code>Город = "Баку" OR Город = "Гянджа"</code></td>
            </tr>
            <tr>
              <td><code>NOT</code> (НЕ)</td>
              <td><strong>Отрицает</strong> условие</td>
              <td><code>NOT (Цвет = "красный")</code> (эквивалентно <code>Цвет &lt;&gt; "красный"</code>)</td>
            </tr>
            <tr>
              <td><code>OR</code> + <code>AND</code></td>
              <td>Комбинация со скобками</td>
              <td><code>(марка = "Mercedes" or марка = "BMW") and (цвет = "черный" or цвет = "синий")</code></td>
            </tr>
          </tbody>
        </table>
      `
    },
    {
      id: '10-7-forms-search-sort',
      shortTitle: '10.7. Формы, поиск, сортировка, фильтр',
      title: '10.7. Формы (Form), поиск (Find), сортировка (Sort) и фильтрация (Filter)',
      html: `
        <p><strong>Форма (<code>Form</code>)</strong> — объект БД для удобного ввода, просмотра, редактирования и (при наличии прав) удаления данных без прямого входа в таблицу. Форма может содержать <strong>текстовые поля, списки, флажки, кнопки и подписи</strong>; её поля связываются с полями <strong>таблицы или запроса</strong>, а введённые данные сразу попадают в базовую таблицу. Форма может показывать <strong>одну или несколько записей</strong>.</p>

        <h3>Режим таблицы vs Режим формы</h3>
        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">Datasheet View (режим таблицы)</span>
            <p style="margin: 0;">Выводит данные в виде строк и столбцов (как электронная таблица). Позволяет видеть <strong>все записи одновременно</strong>, удобно для быстрого обзора и массовой правки.</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Form View (режим формы)</span>
            <p style="margin: 0;">Отображает данные в виде <strong>электронного бланка</strong> (удобно работать с отдельной записью, поля можно размещать свободно). Новую запись добавляют в конце или кнопкой <code>New (Blank) Record</code>.</p>
          </div>
        </div>

        <div class="box-green">
          <div class="box-title">4 причины использовать формы для ввода данных</div>
          <ol style="margin: 0; padding-left: 20px;">
            <li>Прямой доступ операторов ввода непосредственно к таблицам <strong>нежелателен</strong>.</li>
            <li>Несколько разных форм для одной таблицы позволяют <strong class="recall">разделить обязанности и организовать интерфейс для разных пользователей</strong>.</li>
            <li>Облегчают ввод больших объёмов: снижается утомляемость и выполняется <strong class="recall">проверка данных в процессе ввода</strong>.</li>
            <li>Если электронная форма повторяет вид <strong>бумажного бланка</strong>, количество ошибок падает в несколько раз.</li>
          </ol>
        </div>

        <h3>Поиск (Find), Сортировка (Sort) и Фильтр (Filter)</h3>
        <table>
          <thead>
            <tr><th style="width: 24%;">Команда</th><th>Как работает и важные нюансы</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Поиск (<code>Find</code>)</strong></td>
              <td>Ищет конкретное значение/текст в выбранном поле и переходит к нужной записи. Работает <strong class="recall">в режиме таблиц и в режиме форм</strong>; сам по себе <strong class="recall">не скрывает остальные записи</strong>.</td>
            </tr>
            <tr>
              <td><strong>Сортировка (<code>Sort</code>)</strong></td>
              <td>Меняет порядок отображения записей, <strong class="recall">не удаляя и не изменяя сами данные</strong>:<br>
                • <strong><code>Ascending</code> (по возрастанию):</strong> числа от меньшего к большему, текст по алфавиту (цифры, знаки, буквы), даты от ранних к поздним;<br>
                • <strong><code>Descending</code> (по убыванию):</strong> обратный порядок.<br>
                Одинаковые значения поля оказываются рядом — это <strong class="recall">группировка записей</strong> (напр. по полю <em>Пол</em>). Работа ведётся <strong>по всей таблице</strong>.
              </td>
            </tr>
            <tr>
              <td><strong>Фильтр (<code>Filter</code>)</strong></td>
              <td>Показывает только записи, удовлетворяющие условию (по <strong>выделенному значению</strong> или по <strong>условию</strong>), а остальные <strong class="recall">временно скрывает («отсеивает»)</strong>. <strong>Не удаляет скрытые строки</strong> и не меняет исходные данные — после снятия фильтра снова видны все записи.</td>
            </tr>
          </tbody>
        </table>

        <div class="callout callout-warn">
          <strong class="label">Ограничение MS Access:</strong> сортировку можно проводить <strong class="hl recall">только по одному полю</strong> — каждая новая сортировка <strong>заменяет (удаляет) результаты предыдущей</strong>! Если нужно упорядочить по нескольким полям (например, по школам, а внутри школ — по алфавиту), применяют <strong>фильтр</strong> или запрос.
        </div>
      `
    },
    {
      id: '10-8-navigation',
      shortTitle: '10.8. Панель навигации записей',
      title: '10.8. Панель навигации записей (Record) и сравнение Find / Sort / Filter / Query',
      html: `
        <p>Внизу окна таблицы или формы в Microsoft Access расположена <strong>панель навигации записей</strong>, например <code>Record: 67 of 83</code> («Запись: 67 из 83»). Это означает, что открыта 67-я запись из 83.</p>

        <div class="callout callout-warn">
          <strong class="label">Важно не перепутать:</strong> число в поле <code>67 of 83</code> — это <strong class="hl recall">порядковый номер записи в текущем наборе</strong> (с учётом текущей сортировки/фильтра), а <strong>НЕ значение какого-либо поля таблицы</strong> (например, <code>ID</code>)!
        </div>

        <figure class="diagram-figure">
          <svg viewBox="0 0 640 164" role="img" aria-label="Панель навигации записей Microsoft Access с обозначением всех кнопок">
            <text x="16" y="22" font-size="13" class="svg-title">Панель навигации записей внизу таблицы или формы Access</text>

            <!-- Bar container -->
            <rect x="20" y="64" width="600" height="36" rx="2" class="svg-box-surface"/>
            <text x="58" y="86" text-anchor="middle" font-size="11.5" font-weight="600" class="svg-muted">Record:</text>

            <!-- Buttons -->
            <g class="svg-node">
              <rect x="92" y="70" width="32" height="24" rx="2" class="svg-box-info"/>
              <text x="108" y="86" text-anchor="middle" font-size="12" class="svg-mono" fill="var(--semantic-info)">|◀</text>

              <rect x="128" y="70" width="30" height="24" rx="2" class="svg-box"/>
              <text x="143" y="86" text-anchor="middle" font-size="12" class="svg-mono" fill="var(--text-heading)">◀</text>

              <rect x="164" y="70" width="84" height="24" rx="2" class="svg-box-accent"/>
              <text x="206" y="86" text-anchor="middle" font-size="11.5" class="svg-mono" fill="var(--accent)">67 of 83</text>

              <rect x="254" y="70" width="30" height="24" rx="2" class="svg-box"/>
              <text x="269" y="86" text-anchor="middle" font-size="12" class="svg-mono" fill="var(--text-heading)">▶</text>

              <rect x="288" y="70" width="32" height="24" rx="2" class="svg-box-info"/>
              <text x="304" y="86" text-anchor="middle" font-size="12" class="svg-mono" fill="var(--semantic-info)">▶|</text>

              <rect x="326" y="70" width="36" height="24" rx="2" class="svg-box-pos"/>
              <text x="344" y="86" text-anchor="middle" font-size="12" class="svg-mono" fill="var(--semantic-pos)">▶*</text>

              <rect x="372" y="70" width="96" height="24" rx="2" class="svg-box-warn"/>
              <text x="420" y="86" text-anchor="middle" font-size="11" class="svg-mono" fill="var(--semantic-warn)">Filter</text>

              <rect x="476" y="70" width="134" height="24" rx="2" class="svg-box"/>
              <text x="490" y="86" font-size="11" class="svg-muted">Search…</text>
            </g>

            <!-- Top callouts -->
            <line x1="108" y1="68" x2="108" y2="50" stroke="var(--semantic-info)" stroke-width="1.3"/>
            <text x="108" y="45" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--semantic-info)">Первая</text>

            <line x1="206" y1="68" x2="206" y2="50" stroke="var(--accent)" stroke-width="1.3"/>
            <text x="206" y="45" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--accent)">№ тек. / всего</text>

            <line x1="304" y1="68" x2="304" y2="50" stroke="var(--semantic-info)" stroke-width="1.3"/>
            <text x="304" y="45" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--semantic-info)">Последняя</text>

            <line x1="420" y1="68" x2="420" y2="50" stroke="var(--semantic-warn)" stroke-width="1.3"/>
            <text x="420" y="45" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--semantic-warn)">Вкл/выкл фильтр</text>

            <!-- Bottom callouts -->
            <line x1="143" y1="96" x2="143" y2="118" stroke="var(--border-strong)" stroke-width="1.3"/>
            <text x="143" y="132" text-anchor="middle" font-size="10.5" class="svg-muted">Предыдущая</text>

            <line x1="269" y1="96" x2="269" y2="118" stroke="var(--border-strong)" stroke-width="1.3"/>
            <text x="269" y="132" text-anchor="middle" font-size="10.5" class="svg-muted">Следующая</text>

            <line x1="344" y1="96" x2="344" y2="118" stroke="var(--semantic-pos)" stroke-width="1.3"/>
            <text x="360" y="132" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--semantic-pos)">Новая пустая</text>

            <line x1="543" y1="96" x2="543" y2="118" stroke="var(--border-strong)" stroke-width="1.3"/>
            <text x="543" y="132" text-anchor="middle" font-size="10.5" class="svg-muted">Быстрый поиск</text>

            <text x="320" y="154" text-anchor="middle" font-size="10.5" class="svg-muted">Мнемоника: треугольник = направление, вертикальная черта = край списка (|◀ первая, ▶| последняя)</text>
          </svg>
          <figcaption>Элементы панели навигации записей в MS Access. Вертикальная черта рядом с треугольником всегда обозначает границу (начало или конец) набора записей.</figcaption>
        </figure>

        <table>
          <thead>
            <tr><th style="width: 28%;">Элемент панели</th><th>Назначение</th></tr>
          </thead>
          <tbody>
            <tr><td><code>|◀</code> (стрелка и черта слева)</td><td>Перейти к <strong class="recall">первой записи</strong>.</td></tr>
            <tr><td><code>◀</code> (стрелка влево)</td><td>Перейти к <strong>предыдущей записи</strong>.</td></tr>
            <tr><td>Поле <code>67 of 83</code></td><td>Показывает <strong class="recall">порядковый номер текущей записи и общее число записей</strong> в наборе.</td></tr>
            <tr><td><code>▶</code> (стрелка вправо)</td><td>Перейти к <strong>следующей записи</strong>.</td></tr>
            <tr><td><code>▶|</code> (стрелка и черта справа)</td><td>Перейти к <strong class="recall">последней записи</strong>.</td></tr>
            <tr><td><code>▶*</code> / <code>★ New</code></td><td>Создать <strong class="recall">новую пустую запись</strong> для ввода данных.</td></tr>
            <tr><td><code>Filter</code> (значок фильтра)</td><td>Показывает, применён ли фильтр; позволяет включить или снять его.</td></tr>
            <tr><td><code>Search</code> (Поиск)</td><td>Быстро найти совпадение по введённому тексту.</td></tr>
          </tbody>
        </table>

        <h3>Сравнение команд: Find vs Sort vs Filter vs Query</h3>
        <table>
          <thead>
            <tr><th style="width: 22%;">Инструмент</th><th>Для чего нужен и что делает с таблицей</th></tr>
          </thead>
          <tbody>
            <tr><td><code>Find</code> (Поиск)</td><td>Находит отдельное конкретное значение и переводит курсор; <strong>не скрывает</strong> остальные записи.</td></tr>
            <tr><td><code>Sort</code> (Сортировка)</td><td>Упорядочивает записи (по 1 полю); <strong>вся таблица остаётся видимой</strong>.</td></tr>
            <tr><td><code>Filter</code> (Фильтр)</td><td>Временно оставляет на экране только подходящие по условию записи (остальные скрывает, <strong>не удаляя</strong>).</td></tr>
            <tr><td><code>Query</code> (Запрос)</td><td>Выполняет сложную выборку по нескольким условиям и таблицам, вычисления и обработку.</td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: '10-9-reports',
      shortTitle: '10.9. Отчёты и 4 объекта Access',
      title: '10.9. Отчёты (Report) и система объектов базы данных',
      html: `
        <p><strong>Отчёт (<code>Report</code>)</strong> — <span class="recall">форматированное представление данных, выводимое на экран, принтер или в файл</span>. Отчёт предназначен прежде всего для подготовки аккуратного итогового документа (напр. <em>списка учеников по классам, ведомости оценок, перечня заказов</em>) и вывода на печать — для <strong>повседневного ввода данных отчёт не используется</strong>.</p>

        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">Табличный отчёт</span>
            <p style="margin: 0;">Напечатанная упорядоченная таблица: каждая строка — запись, столбцы — поля исходной таблицы или <strong>вычисляемые поля</strong>. Удобен для печати списков.</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Отчёт в свободной форме</span>
            <p style="margin: 0;">Создаётся СУБД <strong class="recall">автоматически для каждой таблицы</strong>; поля располагаются свободно / <strong>вертикально</strong> (удобно для бланков, писем и почтовых этикеток). Макет настраивается в <strong>Конструкторе отчётов</strong>.</p>
          </div>
        </div>

        <ul>
          <li><strong>Основа отчётов:</strong> источником может быть <strong class="recall">таблица или запрос</strong>.</li>
          <li><strong>Оформление и итоги:</strong> поддерживают <strong>заголовки, колонтитулы, нумерацию страниц</strong>, а также позволяют сортировать, <strong>группировать записи</strong> и <strong class="recall">подводить итоги (количество, сумму, среднее значение)</strong> по группам или по всему отчёту.</li>
          <li><strong>Инструменты:</strong> создавать отчёты удобно с помощью <strong class="recall">Мастера</strong>, а детально корректировать — в <strong class="recall">режиме конструктора</strong>.</li>
          <li><strong>Главное отличие от формы:</strong> <strong class="recall">форма</strong> — для ввода и просмотра данных; <strong class="recall">отчёт</strong> — для форматированного представления и печати.</li>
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
      q: 'Что является основным объектом базы данных, и чем отличаются запись (Record), поле (Field / атрибут) и значение поля?',
      a: 'Основной объект БД — <strong>таблица</strong>. <strong>Запись</strong> — строка таблицы (один объект); <strong>поле (атрибут)</strong> — столбец (одна характеристика, задаётся именем, типом данных, размером, форматом и обязательностью); <strong>значение поля</strong> — конкретные данные в ячейке на пересечении строки и столбца.'
    },
    {
      q: 'Назови 4 типа моделей данных. Чем объектно-ориентированная модель (1993 г.) принципиально отличается от реляционной?',
      a: '<strong>Иерархическая, сетевая, реляционная, объектно-ориентированная.</strong> ОО-модель позволяет создавать <strong>новые (пользовательские) типы данных</strong> и хранит данные как объекты, объединяющие <strong>состояние (данные) и поведение (операции)</strong> — классы, свойства, методы и наследование.'
    },
    {
      q: 'Перечисли 5 обязательных свойств реляционной таблицы и два жёстких требования к первичному ключу (#).',
      a: 'Свойства: 1) 1 значение в ячейке; 2) однородные столбцы; 3) уникальные имена столбцов; 4) нет одинаковых строк; 5) произвольный порядок строк и столбцов. <strong>Первичный ключ (<code>#</code>)</strong> должен быть <strong>уникальным</strong> и <strong>не может быть пустым (<code>NOT NULL</code>)</strong>; записи автоматически упорядочиваются по нему.'
    },
    {
      q: 'Назови 4 типа связей между таблицами, как на практике реализуют «многие ко многим» (∞:∞) и что требуется от связанных полей?',
      a: '<code>1:1</code>, <code>1:∞</code>, <code>∞:1</code>, <code>∞:∞</code>. Связь <strong><code>∞:∞</code></strong> напрямую не разрешается — её реализуют через <strong>дополнительную промежуточную таблицу</strong>. Связанные поля не обязаны иметь одинаковые имена, но <strong>обязаны быть совместимы по типу данных</strong>.'
    },
    {
      q: 'Назови ключевые отличия Microsoft Access от Excel, включая нюанс с автосохранением и вычислениями.',
      a: 'В <strong>Access</strong> есть реляционные связи, миллионы записей, совместная работа десятков пользователей и строгая типизация столбца. Изменения <strong>записи</strong> сохраняются <strong>автоматически</strong> (но сам объект БД при изменении структуры сохраняют отдельно), а вычисления делают через <strong>запросы, вычисляемые поля, формы или отчёты</strong>.'
    },
    {
      q: 'Какова максимальная длина Short Text (Text) и Long Text (Memo)? Является ли Long Integer отдельным типом данных?',
      a: '<code>Short Text</code> — до <strong>255 символов</strong>. <code>Long Text</code> (Memo) — до <strong>65 535</strong> символов в интерфейсе (формы/отчёты показывают до <strong>64 000</strong>, программно до <strong>~1 ГБ</strong>). <code>Integer</code> и <code>Long Integer</code> — <strong>НЕ отдельные типы</strong>, а <strong>размер</strong> числового поля <code>Number</code> (по умолчанию <code>Long Integer</code>).'
    },
    {
      q: 'Можно ли отменить удаление записи командой Undo? В чём разница шаблонов «?» и «*» (Like) и простых/сложных запросов?',
      a: 'Восстановить удалённые записи командой <strong><code>Undo</code> невозможно</strong>. <code>?</code> заменяет <strong>1 символ</strong>, <code>*</code> — <strong>любое число символов</strong> (в Access часто <code>Like "Д*"</code>). Простой запрос проверяет одно поле, сложный — несколько условий через <code>AND</code>, <code>OR</code>, <code>NOT</code> и операторы <code>=</code>, <code>&lt;&gt;</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>.'
    },
    {
      q: 'Что означает надпись «Record: 67 of 83» на панели навигации и чем отличаются кнопки |◀, ◀, ▶, ▶| и ▶*?',
      a: 'Открыта <strong>67-я запись из 83</strong> в текущем наборе — это <strong>порядковый номер</strong>, а НЕ значение поля/ID. Вертикальная черта означает край списка: <code>|◀</code> — первая запись, <code>◀</code> — предыдущая, <code>▶</code> — следующая, <code>▶|</code> — последняя, <code>▶*</code> — создать новую пустую запись.'
    },
    {
      q: 'Чем различаются Find, Sort (Ascending/Descending), Filter и Query? По скольким полям сортирует MS Access?',
      a: '<code>Find</code> находит значение и не скрывает строки; <code>Sort</code> упорядочивает всю таблицу (в MS Access <strong>только по 1 полю</strong> — новая сортировка заменяет старую); <code>Filter</code> временно скрывает неподходящие строки, <strong>не удаляя их</strong>; <code>Query</code> делает сложные выборки и расчёты из одной или нескольких таблиц.'
    },
    {
      q: 'В чём главное отличие отчёта (Report) от формы (Form), какие 2 вида отчётов бывают и какие итоги они умеют считать?',
      a: '<strong>Форма</strong> служит для ввода и просмотра данных; <strong>отчёт</strong> — для форматированного представления и печати (не для повседневного ввода). Виды: <strong>табличный</strong> и <strong>свободной формы</strong> (создаётся в Мастере, правится в Конструкторе); умеют группировать и считать <strong>количество, сумму и среднее</strong>.'
    }
  ]
});
