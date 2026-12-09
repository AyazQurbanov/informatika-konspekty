window.registerTopic({
  id: 'osnovy-windows',
  order: 70,
  category: 'Раздел 7. Windows',
  title: 'Основы работы в ОС Windows',
  summary: 'Рабочий стол, мышь и меню, файлы и папки (255 символов, расширения), дерево и путь к файлу, окна, поиск и ярлыки, 8 категорий Control Panel, звук (АЦП/ЦАП), энергосбережение, учётные записи и TeamViewer.',
  tags: ['windows', 'рабочий стол', 'мышь', 'меню', 'файлы', 'папки', 'расширения', 'путь к файлу', 'дерево', 'окна', 'screen saver', 'ярлык', 'control panel', 'панель управления', 'звук', 'ацп', 'цап', 'sleep', 'hibernate', 'учётные записи', 'teamviewer'],
  definitionHtml: '<strong>Операционная система</strong> — комплекс утилит-посредников между пользователем и компьютером. В этом конспекте собраны все 11 ключевых разделов работы в ОС <strong>Windows</strong>.',
  sections: [
    {
      id: 'desktop-mouse-menu',
      shortTitle: '1. Рабочий стол, мышь, меню',
      title: '1. Рабочий стол, мышь и меню',
      html: `
        <p><strong>Рабочий стол</strong> — экран, появляющийся после запуска компьютера. Основные элементы:</p>
        <ul>
          <li><strong>Значки</strong> — небольшие картинки для быстрого доступа к программам, документам и папкам.</li>
          <li><strong>Панель задач</strong> — полоса в нижней части экрана.</li>
          <li><strong>Область уведомлений</strong> — правый угол панели задач (время, раскладка клавиатуры и др.).</li>
        </ul>
        <p>Фон рабочего стола можно менять — расположение значков при этом <strong>не нарушается</strong>.</p>

        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">Работа с мышью</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Указатель мыши</strong> — стрелка на экране, повторяющая движения мыши.</li>
              <li><strong>Щелчок (ЛКМ)</strong> — <span class="recall">выделяет объект</span>.</li>
              <li><strong>Двойной щелчок (ЛКМ)</strong> — <span class="recall">открывает</span> программу, папку или документ.</li>
              <li><strong>Щелчок правой кнопкой (ПКМ)</strong> — открывает <span class="recall">контекстное меню</span>.</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">Меню</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Главное меню</strong> открывается кнопкой <code>Start (Пуск)</code> — запуск программ и доступ к последним документам.</li>
              <li><strong>Подменю (вложенное меню)</strong> — стрелка справа от пункта; цепочку команд пишут так: <code>File → Close</code>.</li>
              <li><strong>Галочка (✓)</strong> перед пунктом — данный вариант <span class="recall">активен</span> (например, язык клавиатуры).</li>
            </ul>
          </div>
        </div>
      `
    },
    {
      id: 'files-folders',
      shortTitle: '2. Файлы и папки',
      title: '2. Файлы и папки',
      html: `
        <p><strong>Файл</strong> — закодированная информация (текст, рисунок, звук, видео, программа), хранящаяся под определённым именем на электронном носителе. Параметры: <strong>имя</strong>, <strong>размер</strong> (КБ, МБ и др.), <strong>дата и время создания</strong>.</p>

        <div class="box-warn">
          <div class="box-title">Правила имени файла</div>
          <ul style="margin: 0; padding-left: 20px;">
            <li>Две части через точку: <code>собственное_имя.расширение</code> (например, <code>BAY.DOC</code>).</li>
            <li>Регистр букв <strong>не важен</strong>; максимальная длина — <strong class="hl recall">255 символов</strong>.</li>
            <li>Запрещённые символы: <code class="recall">* / : &lt; &gt; ? \ | "</code> (в расширении также запрещена точка).</li>
          </ul>
        </div>

        <table>
          <thead>
            <tr><th style="width: 36%;">Расширение (тип файла)</th><th>Вид документа</th></tr>
          </thead>
          <tbody>
            <tr><td><code>doc, docx, txt</code></td><td><span class="recall">Текстовый файл</span></td></tr>
            <tr><td><code>bmp, jpg, png</code></td><td><span class="recall">Графический файл</span></td></tr>
            <tr><td><code>avi, mpg, flv</code></td><td><span class="recall">Видеофайл</span></td></tr>
            <tr><td><code>wav, mp3</code></td><td><span class="recall">Звуковой файл</span></td></tr>
            <tr><td><code>ppt, pptx</code></td><td><span class="recall">Файл презентации</span></td></tr>
            <tr><td><code>exe</code></td><td><span class="recall">Исполняемый файл (программа)</span></td></tr>
          </tbody>
        </table>

        <p><strong>Папка</strong> упорядочивает файлы; внутри можно создавать вложенные папки в любом количестве. Расширение у папок обычно не используется, а размер папки равен <strong>сумме размеров</strong> всех её файлов и подпапок. Основные действия: <em>создать, переместить, переименовать, удалить</em>.</p>

        <div class="callout callout-info">
          <strong class="label">Особые системные папки:</strong>
          <code>Computer (Компьютер)</code> — доступ ко всем дискам и устройствам;
          <code>Recycle Bin (Корзина)</code> — хранение удалённых объектов;
          <strong>Личная папка пользователя</strong> — для документов пользователя.
        </div>
      `
    },
    {
      id: 'tree-path',
      shortTitle: '3. Дерево и путь к файлу',
      title: '3. Древовидная структура и путь к файлу',
      html: `
        <ul>
          <li>Иерархические данные («родители — дети») представляют в виде <strong>дерева</strong>, изображаемого в информатике <strong>«корнем вверх»</strong>.</li>
          <li><strong>Вершины (узлы)</strong> — объекты; <strong>рёбра (ветви)</strong> — связи; <strong>корень</strong> — исходная вершина (в файловой системе — диск, например <code>C:</code>).</li>
          <li>Между любыми двумя элементами дерева существует <strong class="recall">только один путь</strong>.</li>
          <li><strong>Путь к файлу</strong> — имя диска и цепочка папок через <code>\</code>. Вместе с именем и расширением это <strong>полное имя файла</strong>.</li>
        </ul>

        <div class="path-box" aria-label="Пример полного имени файла">
          C:\Энциклопедия\Наука\Информатика\LOGO.pdf
        </div>

        <figure class="diagram-figure">
          <svg viewBox="0 0 640 205" role="img" aria-label="Разбор полного имени файла и дерева каталогов">
            <text x="16" y="22" font-size="13.5" class="svg-title">Анатомия полного имени файла и дерево папок</text>
            <!-- Path chips -->
            <g class="svg-node">
              <rect x="16" y="38" width="60" height="32" rx="6" class="svg-box-accent"/>
              <text x="46" y="59" text-anchor="middle" font-size="13" class="svg-mono" fill="var(--text-heading)">C:\</text>
              <text x="46" y="88" text-anchor="middle" font-size="11" class="svg-muted">Диск</text>
            </g>
            <g class="svg-node">
              <rect x="86" y="38" width="326" height="32" rx="6" class="svg-box-info"/>
              <text x="249" y="59" text-anchor="middle" font-size="13" class="svg-mono" fill="var(--semantic-info)">Энциклопедия\Наука\Информатика\</text>
              <text x="249" y="88" text-anchor="middle" font-size="11" class="svg-muted">Цепочка вложенных папок (путь)</text>
            </g>
            <g class="svg-node">
              <rect x="422" y="38" width="96" height="32" rx="6" class="svg-box-pos"/>
              <text x="470" y="59" text-anchor="middle" font-size="13" class="svg-mono" fill="var(--semantic-pos)">LOGO</text>
              <text x="470" y="88" text-anchor="middle" font-size="11" class="svg-muted">Имя файла</text>
            </g>
            <g class="svg-node">
              <rect x="526" y="38" width="94" height="32" rx="6" class="svg-box-warn"/>
              <text x="573" y="59" text-anchor="middle" font-size="13" class="svg-mono" fill="var(--semantic-warn)">.pdf</text>
              <text x="573" y="88" text-anchor="middle" font-size="11" class="svg-muted">Расширение</text>
            </g>
            <!-- Mini tree below -->
            <line x1="88" y1="120" x2="210" y2="120" stroke="var(--border-strong)" stroke-width="1.8"/>
            <line x1="210" y1="120" x2="344" y2="120" stroke="var(--border-strong)" stroke-width="1.8"/>
            <line x1="344" y1="120" x2="494" y2="120" stroke="var(--border-strong)" stroke-width="1.8"/>
            <line x1="210" y1="120" x2="210" y2="170" stroke="var(--border-default)" stroke-width="1.5" stroke-dasharray="4 3"/>
            <line x1="210" y1="170" x2="250" y2="170" stroke="var(--border-default)" stroke-width="1.5" stroke-dasharray="4 3"/>
            <rect x="24" y="106" width="66" height="28" rx="6" class="svg-box-accent"/><text x="57" y="124" text-anchor="middle" font-size="11.5" class="svg-mono" fill="var(--text-heading)">Корень C:</text>
            <rect x="132" y="106" width="110" height="28" rx="6" class="svg-box-info"/><text x="187" y="124" text-anchor="middle" font-size="11" fill="var(--semantic-info)">Энциклопедия</text>
            <rect x="272" y="106" width="90" height="28" rx="6" class="svg-box-info"/><text x="317" y="124" text-anchor="middle" font-size="11" fill="var(--semantic-info)">Наука</text>
            <rect x="390" y="106" width="106" height="28" rx="6" class="svg-box-info"/><text x="443" y="124" text-anchor="middle" font-size="11" fill="var(--semantic-info)">Информатика</text>
            <rect x="522" y="106" width="98" height="28" rx="6" class="svg-box-pos"/><text x="571" y="124" text-anchor="middle" font-size="11.5" class="svg-mono" fill="var(--semantic-pos)">LOGO.pdf</text>
            <rect x="252" y="156" width="112" height="26" rx="6" class="svg-box"/><text x="308" y="173" text-anchor="middle" font-size="10.5" class="svg-muted">Другая папка…</text>
          </svg>
          <figcaption>Полное имя файла однозначно задаёт единственный путь от корня диска (C:\) до конкретного файла.</figcaption>
        </figure>
      `
    },
    {
      id: 'windows',
      shortTitle: '4. Окна',
      title: '4. Окна',
      html: `
        <p><strong>Окно</strong> — прямоугольная рамка на экране для работы с программой, документом или папкой (отсюда название ОС <em>Windows</em> — «окна»).</p>
        <p><strong>Основные элементы окна:</strong> рамка окна, строка заголовка (название объекта), кнопки управления (<em>свернуть, развернуть, «Закрыть»</em>), строка меню, рабочая область и полосы прокрутки (если содержимое не помещается целиком).</p>
        <p><strong>Управление окном:</strong> окно можно перемещать, сворачивать в кнопку на панели задач (и восстанавливать щелчком), закрывать и менять размер (навести указатель на границу или угол рамки до появления двусторонней стрелки и потянуть с зажатой левой кнопкой мыши).</p>
      `
    },
    {
      id: 'desktop-setup',
      shortTitle: '5. Настройка рабочего стола',
      title: '5. Настройка рабочего стола',
      html: `
        <p>Главные параметры рабочего стола — расположение значков, фон экрана и <strong>хранитель экрана (<code>Screen Saver</code>)</strong> — программа, при простое выключающая экран или показывающая анимацию (исчезает при нажатии клавиши или движении мыши).</p>
        <p>Упорядочить значки можно через контекстное меню (<strong>ПКМ</strong> на пустом месте рабочего стола):</p>
        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">View (Вид)</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Размер: <code>Large / Medium / Small icons</code></li>
              <li><code>Auto arrange icons</code> — авторасстановка (вручную двигать нельзя)</li>
              <li><code>Align icons to grid</code> — выравнивание по невидимой сетке</li>
              <li><code>Show desktop icons</code> и <code>Show desktop gadgets</code></li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">Sort by (Сортировка)</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>По имени (<code>Name</code>)</li>
              <li>По размеру (<code>Size</code>)</li>
              <li>По типу (<code>Item type</code>)</li>
              <li>По дате изменения (<code>Date modified</code>)</li>
            </ul>
          </div>
        </div>
        <div class="callout callout-warn">
          <strong class="label">Важно различать:</strong>
          <strong>Sort</strong> (сортировка) задаёт порядок по критерию;
          <strong>Arrange</strong> (упорядочивание) автоматически распределяет значки;
          <strong>Align</strong> (выравнивание) привязывает их к сетке.
        </div>
      `
    },
    {
      id: 'search-shortcuts',
      shortTitle: '6. Поиск и ярлыки',
      title: '6. Поиск файлов и ярлыки',
      html: `
        <p>Поиск Windows находит файлы и папки по имени (или его части), слову внутри файла, дате, типу (расширению) или размеру:</p>
        <ul>
          <li><strong>Через меню <code>Start</code>:</strong> результаты обновляются с каждым введённым символом.</li>
          <li><strong>Через поле поиска в окне папки:</strong> фильтрует текущую папку; доступны фильтры <code>Date modified</code> и <code>Size</code>.</li>
        </ul>

        <div class="box-purple">
          <div class="box-title">Ярлык (Shortcut)</div>
          <p style="margin: 0 0 8px;"><strong>Ярлык</strong> — файл-ссылка с адресом исходного файла или программы (отличается <strong>стрелкой в нижнем углу значка</strong>). При удалении ярлыка <strong class="recall">сам файл не удаляется</strong>.</p>
          <p style="margin: 0;">Как найти оригинал: <code>ПКМ по ярлыку → Properties (Свойства)</code> → путь в строке <strong class="recall">Target (Объект)</strong>, а кнопка <strong class="recall">Open File Location</strong> открывает папку с оригиналом.</p>
        </div>
      `
    },
    {
      id: 'control-panel',
      shortTitle: '7. Панель управления',
      title: '7. Панель управления (Control Panel — 8 категорий Windows 7)',
      html: `
        <p>Открывается через <code>Start</code>. В списке <code>View by</code> можно выбрать показ по категориям (<code>Category</code>) или единым списком (<code>Large / Small icons</code>). Настройка раскладки клавиатуры позволяет вводить символы разных языков и переключаться через языковую панель.</p>

        <table>
          <thead>
            <tr><th style="width: 36%;">Категория</th><th>Что настраивается</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>1. Система и безопасность</strong><br><code>System and Security</code></td><td>Диагностика проблем, защита и обновления Windows, сведения о системе, архивация и восстановление, электропитание</td></tr>
            <tr><td><strong>2. Сеть и Интернет</strong><br><code>Network and Internet</code></td><td>Локальные сети и Интернет, настройки Internet Explorer</td></tr>
            <tr><td><strong>3. Оборудование и звук</strong><br><code>Hardware and Sound</code></td><td>Мышь, принтеры, монитор, видеокарта, звук, энергосбережение и автозапуск дисков</td></tr>
            <tr><td><strong>4. Программы</strong><br><code>Programs</code></td><td>Удаление/изменение программ и компонентов Windows, программы по умолчанию, гаджеты (погода, курсы валют)</td></tr>
            <tr><td><strong>5. Учётные записи и семейная безопасность</strong><br><code>User Accounts and Family Safety</code></td><td>Управление учётными записями и родительский контроль</td></tr>
            <tr><td><strong>6. Оформление и персонализация</strong><br><code>Appearance and Personalization</code></td><td>Меню Start, панель задач, внешний вид рабочего стола, окон и папок</td></tr>
            <tr><td><strong>7. Часы, язык и регион</strong><br><code>Clock, Language and Region</code></td><td>Дата, время, часовой пояс, язык системы и региональные стандарты</td></tr>
            <tr><td><strong>8. Специальные возможности</strong><br><code>Ease of Access</code></td><td>Адаптация системы при нарушениях зрения, слуха или двигательных функций</td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'sound',
      shortTitle: '8. Управление звуком',
      title: '8. Управление звуком',
      html: `
        <p>Аудиосистема компьютера включает три основных компонента:</p>
        <ul>
          <li><strong>Звуковая карта (<code>sound card</code>)</strong> — встроенная или отдельная плата; выводит цифровой стереозвук (<strong class="hl recall">ЦАП / DAC</strong>) и оцифровывает записываемый звук (<strong class="hl recall">АЦП / ADC</strong>).</li>
          <li><strong>Звуковые колонки (<code>speakers</code>)</strong> — подключаются к выходу звуковой карты, усиливают и воспроизводят звук (в отличие от простейшего встроенного динамика системного блока).</li>
          <li><strong>Микрофон (<code>microphone</code>)</strong> — устройство ввода звука, преобразующее акустические волны в электрические сигналы (часто встроен в наушники).</li>
        </ul>

        <div class="flow-chain" aria-label="Путь звукового сигнала в компьютере">
          <span class="flow-node">Акустические волны</span><span class="flow-arrow">→</span>
          <span class="flow-node">Микрофон</span><span class="flow-arrow">→</span>
          <span class="flow-node">Эл. сигналы</span><span class="flow-arrow">→</span>
          <span class="flow-node flow-node--accent">АЦП (ADC)</span><span class="flow-arrow">→</span>
          <span class="flow-node">Процессор / Память</span><span class="flow-arrow">→</span>
          <span class="flow-node flow-node--accent">ЦАП (DAC)</span><span class="flow-arrow">→</span>
          <span class="flow-node">Эл. сигналы</span><span class="flow-arrow">→</span>
          <span class="flow-node">Колонки</span><span class="flow-arrow">→</span>
          <span class="flow-node">Акустические волны</span>
        </div>

        <p>Настройка выполняется в <code>Hardware and Sound → Sound</code>. <strong>Распознавание речи (<code>Speech Recognition</code>)</strong> позволяет диктовать текст и управлять ПК голосом; настройка идёт в <strong>3 этапа</strong>: настройка микрофона, обучение правилам команд и обучение компьютера понимать ваш голос.</p>
      `
    },
    {
      id: 'power',
      shortTitle: '9. Энергосбережение',
      title: '9. Управление энергосбережением компьютера',
      html: `
        <table>
          <thead>
            <tr><th style="width: 28%;">Режим</th><th>Особенности работы</th><th style="width: 24%;">Потребление энергии</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Спящий режим</strong><br><code>Sleep</code></td>
              <td>Отключаются диски, программы остаются в <strong class="recall">ОЗУ</strong>; возобновление почти мгновенное</td>
              <td><strong class="hl recall">7–10%</strong> от мощности системы</td>
            </tr>
            <tr>
              <td><strong>Гибернация</strong><br><code>Hibernate</code></td>
              <td>ПК полностью отключается, данные сохраняются <strong class="recall">в файл на диске</strong>; выход медленнее</td>
              <td><strong class="hl recall">5–10 Вт</strong></td>
            </tr>
            <tr>
              <td><strong>Полное выключение</strong><br><code>Shutdown</code></td>
              <td>Выход из системы, несохранённые данные теряются; требуется новая загрузка</td>
              <td><strong class="hl recall">4–5 Вт</strong></td>
            </tr>
          </tbody>
        </table>
        <p>Настройки задаются в <code>Hardware and Sound → Power Options</code> (дополнительные планы — <code>Show additional plans</code>; большинству подходит <code>Power Save</code>). На ноутбуках и ПК с <code>UPS</code> столбцы разделены: <code>On battery</code> (рекомендуется <strong>1–2 минуты</strong> до сна) и <code>Plugged in</code>.</p>
      `
    },
    {
      id: 'accounts',
      shortTitle: '10. Учётные записи',
      title: '10. Учётные записи пользователей и семейная безопасность',
      html: `
        <p>Windows — многопользовательская ОС: каждая учётная запись (<code>user account</code>) предоставляет собственный рабочий стол, меню <code>Start</code>, настройки и изолированные личные файлы.</p>
        <div class="grid-3">
          <div class="subcard">
            <div class="subcard-title">Administrator</div>
            <p>Полный контроль над системой и всеми учётными записями.</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Standard</div>
            <p>Обычная работа и запуск программ без прав на системные изменения (установку ПО).</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Guest</div>
            <p>Временный доступ под единым общим именем <code>Guest</code>.</p>
          </div>
        </div>

        <div class="callout callout-pos">
          <strong class="label">Рекомендация безопасности:</strong> создайте две учётные записи (администратора и стандартную) и повседневно работайте под <strong class="recall">стандартной</strong>, чтобы снизить ущерб от вредоносного ПО. <strong>Родительский контроль</strong> ограничивает нежелательные сайты и время работы по дням и часам.
        </div>
      `
    },
    {
      id: 'remote',
      shortTitle: '11. Удалённое управление',
      title: '11. Удалённое управление компьютером',
      html: `
        <p>Программы удалённого управления позволяют работать за другим ПК через Интернет или локальную сеть — для помощи пользователям, удалённой работы или администрирования серверов. Примеры: <span class="recall">TeamViewer, AeroAdmin, LiteManager, Radmin, RemotePC, Splashtop</span>.</p>
        <ul>
          <li><strong>Идентификация в <code>TeamViewer</code>:</strong> при первом запуске по характеристикам оборудования создаётся постоянный уникальный код (<strong>ID</strong>).</li>
          <li><strong>Безопасность:</strong> все соединения <strong>зашифрованы</strong>; при каждом запуске генерируется новый временный пароль.</li>
          <li><strong>Постоянный доступ:</strong> для регулярного управления своим ПК можно настроить постоянный личный пароль, не меняющийся после перезагрузки.</li>
        </ul>
      `
    }
  ],
  quiz: [
    {
      q: 'Какова максимальная длина имени файла в Windows и какие символы запрещены?',
      a: 'Максимальная длина — <strong>255 символов</strong>. Запрещённые символы: <code>* / : &lt; &gt; ? \ | "</code> (а в расширении также точка).'
    },
    {
      q: 'Что произойдёт с оригинальным файлом, если удалить его ярлык? Как найти папку оригинала?',
      a: 'Оригинальный файл <strong>не удалится</strong>. Найти оригинал: <code>ПКМ → Properties</code> → строка <code>Target</code> или кнопка <code>Open File Location</code>.'
    },
    {
      q: 'В чём разница между АЦП (ADC) и ЦАП (DAC) в звуковой карте?',
      a: '<strong>АЦП (ADC)</strong> оцифровывает входной сигнал с микрофона для процессора, а <strong>ЦАП (DAC)</strong> преобразует цифровой звук обратно в электрический сигнал для колонок.'
    },
    {
      q: 'Чем отличаются Sleep, Hibernate и Shutdown (где данные и сколько энергии потребляют)?',
      a: '• <strong>Sleep:</strong> данные в ОЗУ, мгновенный выход, <strong>7–10%</strong> мощности.<br>• <strong>Hibernate:</strong> данные в файле на диске, выход медленнее, <strong>5–10 Вт</strong>.<br>• <strong>Shutdown:</strong> несохранённые данные теряются, <strong>4–5 Вт</strong>.'
    },
    {
      q: 'Чем различаются Sort, Arrange и Align для значков рабочего стола?',
      a: '<strong>Sort</strong> задаёт порядок по критерию (имя/размер/тип/дата), <strong>Arrange</strong> автоматически распределяет значки, <strong>Align</strong> привязывает их к сетке.'
    },
    {
      q: 'Почему в Windows рекомендуется повседневно работать под учётной записью Standard, а не Administrator?',
      a: 'Стандартная запись не даёт прав на системные изменения и установку программ, что значительно снижает ущерб при заражении вредоносным ПО.'
    }
  ]
});
