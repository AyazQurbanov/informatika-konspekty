window.registerTopic({
  id: 'glava3-kodirovanie',
  order: 3,
  category: 'Разделы 1–4',
  title: 'Глава 3. Кодирование и количество информации',
  summary: 'Код и кодирование, единицы измерения, ASCII и Unicode, формула Хартли, компьютерная графика (растр, вектор, Paint), глубина цвета, RGB/CMYK, звук и видео.',
  tags: ['кодирование', 'код', 'декодирование', 'бит', 'байт', 'килобайт', 'ascii', 'unicode', 'хартли', 'количество информации', 'алфавитный подход', 'растровая графика', 'векторная графика', 'пиксель', 'paint', 'rgb', 'cmyk', 'true color', 'high color', 'дискретизация', 'ацп', 'цап', 'mp3', 'wav', 'midi', 'видео'],
  definitionHtml: '<strong>Кодирование</strong> — это <span class="recall">перевод информации из одной формы представления в другую с помощью системы условных обозначений (кодов)</span>. Обратный процесс называется <strong>декодированием</strong>.',
  sections: [
    {
      id: '3-1-code',
      shortTitle: '3.1. Код и кодирование',
      title: '3.1. Код, кодирование и языки',
      html: `
        <ul>
          <li><strong>Код</strong> — набор условных обозначений для представления информации.</li>
          <li><strong>Правило кодирования</strong> — заранее установленная договорённость о том, как следует понимать символы.</li>
          <li><strong>Декодирование</strong> — восстановление исходной информации из кода (для него необходимо знать и код, и правила кодирования).</li>
        </ul>

        <h3>Естественные и формальные языки</h3>
        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">Естественные языки</span>
            <p>Обычные разговорные (устные и письменные) языки общения людей (азербайджанский, русский, английский и др.).</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Формальные языки</span>
            <p>Специальные языки со строгим <strong>алфавитом</strong> и правилами (<strong>синтаксисом</strong>): <span class="recall">музыкальные ноты, математический язык, языки программирования</span>.</p>
          </div>
        </div>
        <p>Следует различать <strong>алфавит языка</strong> (исходные символы) и <strong>алфавит кодирования</strong> (символы, которыми кодируют; в компьютере это двоичный алфавит — <code>0</code> и <code>1</code>).</p>
        <div class="callout callout-info">
          <strong>Пример декодирования:</strong> если задан код <code>И = 000</code>, <code>В = 001</code>, <code>А = 010</code>, <code>С = 100</code>, <code>М = 110</code>, то последовательность <code>110 010 100 100 000 001</code> расшифровывается как слово <strong class="recall">МАССИВ</strong>.
        </div>
      `
    },
    {
      id: '3-2-binary-text',
      shortTitle: '3.2. Единицы, ASCII и Unicode',
      title: '3.2. Двоичное кодирование, единицы измерения и кодирование текста',
      html: `
        <p>В компьютере <strong>все виды данных</strong> (числа, текст, графика, звук, видео) хранятся и обрабатываются в <strong>двоичном коде</strong>, поскольку технически проще и надёжнее реализовать 2 состояния элемента, чем 10.</p>

        <h3>Единицы измерения информации</h3>
        <table>
          <thead>
            <tr><th>Единица</th><th>Через предыдущую</th><th>Через байты / биты (степень 2)</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>1 бит</strong></td><td>Наименьшая единица</td><td><code>0</code> или <code>1</code></td></tr>
            <tr><td><strong>1 байт</strong></td><td><strong class="hl recall">8 бит</strong></td><td><code>2<sup>3</sup></code> бит</td></tr>
            <tr><td><strong>1 Кбайт</strong></td><td><strong class="recall">1024 байт</strong></td><td><code>2<sup>10</sup></code> байт = <code>2<sup>13</sup></code> бит</td></tr>
            <tr><td><strong>1 Мбайт</strong></td><td><strong class="recall">1024 Кбайт</strong></td><td><code>2<sup>20</sup></code> байт = <code>2<sup>23</sup></code> бит</td></tr>
            <tr><td><strong>1 Гбайт</strong></td><td><strong class="recall">1024 Мбайт</strong></td><td><code>2<sup>30</sup></code> байт = <code>2<sup>33</sup></code> бит</td></tr>
            <tr><td><strong>1 Тбайт</strong></td><td><strong class="recall">1024 Гбайт</strong></td><td><code>2<sup>40</sup></code> байт = <code>2<sup>43</sup></code> бит</td></tr>
          </tbody>
        </table>

        <h3>Стандарты кодирования текста: ASCII и Unicode</h3>
        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">ASCII</span>
            <p><em>American Standard Code for Information Interchange</em></p>
            <ul style="margin: 0; padding-left: 18px;">
              <li>На 1 символ: <strong class="hl recall">1 байт = 8 бит</strong>.</li>
              <li>Всего символов: <strong>2<sup>8</sup> = 256</strong>.</li>
              <li><strong>0–127</strong> (<code>00000000–01111111</code>): управляющие символы, цифры, знаки препинания, английский алфавит.</li>
              <li><strong>128–255</strong> (<code>10000000–11111111</code>): национальные алфавиты, математические и графические символы.</li>
              <li>Для компактности коды записывают в 16-ной с.с. (например, <code>"z"</code> №122 = <code>01111010<sub>2</sub> = 7A<sub>16</sub></code>).</li>
            </ul>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Unicode</span>
            <p><em>Международный единый стандарт</em></p>
            <ul style="margin: 0; padding-left: 18px;">
              <li>На 1 символ: <strong class="hl recall">2 байта = 16 бит</strong>.</li>
              <li>Всего символов: <strong>2<sup>16</sup> = 65 536</strong>.</li>
              <li>Позволяет в одном документе одновременно хранить символы <strong>всех языков мира</strong>, математические и специальные знаки.</li>
            </ul>
          </div>
        </div>

        <div class="box-blue">
          <div class="box-title">Формулы расчёта объёма текста</div>
          <div class="path-box">n = p · s · m &nbsp;|&nbsp; V<sub>ASCII</sub> = n · 1 байт &nbsp;|&nbsp; V<sub>Unicode</sub> = n · 2 байта</div>
          <p style="margin: 6px 0 0;">где <code>p</code> — страницы, <code>s</code> — строки на странице, <code>m</code> — символы в строке. <strong>Важно:</strong> если кодировка в условии не указана, по умолчанию считают <strong class="recall">1 символ = 8 бит (1 байт)</strong>. <strong>Пробелы и знаки препинания обязательно считаются символами!</strong></p>
        </div>

        <div class="callout callout-info">
          <strong>Типовые задачи:</strong><br>
          • Фраза <code>"Computer Science"</code> содержит <strong>16 символов</strong> (с пробелом) ⇒ в ASCII занимает <strong>16 байт</strong> (128 бит).<br>
          • <code>0,25 Кбайт</code> в ASCII = <code>0,25 × 1024</code> = <strong>256 символов</strong>.<br>
          • Текст объёмом <code>400 Кбайт</code> в Unicode на 100 страницах по 32 строки: <code>400 × 1024 / 2 = 204 800</code> символов ⇒ <code>204 800 / (100 × 32)</code> = <strong>64 символа</strong> в строке.
        </div>
      `
    },
    {
      id: '3-3-amount',
      shortTitle: '3.3. Количество информации',
      title: '3.3. Определение количества информации (Формула Хартли)',
      html: `
        <p><strong class="hl recall">1 бит</strong> — это количество информации, уменьшающее неопределённость знаний о событии ровно <strong>в 2 раза</strong>.</p>
        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">Содержательный подход</span>
            <p>Оценивает информацию с точки зрения <strong>смысла и новизны</strong> для конкретного человека (субъективен).</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Алфавитный подход (главный)</span>
            <p><strong>Смысл сообщения не учитывается</strong>, все символы алфавита считаются равновозможными. Опирается на <strong>мощность алфавита (N)</strong> — число символов в нём (двоичный = 2, азербайджанский = 32).</p>
          </div>
        </div>

        <div class="box-purple">
          <div class="box-title">Формула Хартли и объём сообщения</div>
          <div class="path-box">N = 2<sup>i</sup> &nbsp;(i = log<sub>2</sub> N) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; V = M · i = M · log<sub>2</sub> N</div>
          <ul style="margin: 8px 0 0; padding-left: 20px;">
            <li><code>N</code> — мощность алфавита (число символов/сигналов), <code>i</code> — информационный вес 1 символа (в битах), <code>M</code> — длина сообщения (число символов).</li>
            <li><strong>Если <code>N</code> не является точной степенью двойки</strong>, то <code>i</code> всегда <strong class="hl recall">округляют в большую сторону</strong> по неравенству <code>2<sup>i−1</sup> &lt; N ≤ 2<sup>i</sup></code>.</li>
          </ul>
        </div>

        <div class="callout callout-pos">
          <strong>Примеры решения:</strong><br>
          • Английский алфавит (<code>N = 26</code>): <code>2<sup>4</sup> = 16 &lt; 26 ≤ 32 = 2<sup>5</sup></code> ⇒ вес одного символа <strong class="recall">i = 5 бит</strong>.<br>
          • Нужно передать <code>50</code> разных сигналов с помощью световых диодов (вкл/выкл): <code>2<sup>5</sup> = 32 &lt; 50 ≤ 64 = 2<sup>6</sup></code> ⇒ понадобится <strong class="recall">6 ламп</strong>.<br>
          • Сообщение из <code>4096</code> символов занимает <code>2 Кбайт</code>: <code>V = 2 × 1024 × 8 = 16 384 бит</code> ⇒ <code>i = 16 384 / 4096 = 4 бита</code> ⇒ мощность алфавита <code>N = 2<sup>4</sup> =</code> <strong class="recall">16 символов</strong>.
        </div>
      `
    },
    {
      id: '3-4-graphics',
      shortTitle: '3.4. Компьютерная графика',
      title: '3.4. Области применения, виды графики и редактор Paint',
      html: `
        <h3>6 областей применения компьютерной графики</h3>
        <div class="chips">
          <span class="chip">1. Научная графика</span>
          <span class="chip">2. Деловая (графики и диаграммы)</span>
          <span class="chip">3. Конструкторская (CAD — computer-aided design)</span>
          <span class="chip">4. Распознавание образов</span>
          <span class="chip">5. Изобразительное искусство</span>
          <span class="chip">6. Виртуальная реальность</span>
        </div>

        <p style="margin-top: 12px;"><strong>Классификации компьютерной графики:</strong></p>
        <ul>
          <li>По способу формирования изображения: <strong class="recall">растровая, векторная и фрактальная</strong>.</li>
          <li>По размерности пространства: <strong>2D</strong> (двумерная) и <strong>3D</strong> (трёхмерная; школьный учебный 3D-редактор — <code>SketchUp</code>).</li>
        </ul>

        <h3>Растровая vs Векторная графика</h3>
        <table>
          <thead>
            <tr>
              <th style="width: 22%;">Критерий</th>
              <th style="width: 39%;">Растровая графика</th>
              <th style="width: 39%;">Векторная графика</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Основа изображения</strong></td>
              <td><strong>Растр</strong> (прямоугольная сетка) из <strong class="recall">пикселей</strong> (<em>PICture’S ELement</em> — точка с координатами и цветом).</td>
              <td>Линии и <strong>графические примитивы</strong> (прямая, прямоугольник, треугольник, окружность, эллипс, сфера), заданные <strong class="recall">математическими формулами</strong>.</td>
            </tr>
            <tr>
              <td><strong>Слои и объекты</strong></td>
              <td>Единая мозаика точек (в простых редакторах без отдельных объектов).</td>
              <td>Каждый примитив лежит на <strong>отдельном слое</strong> (число слоёв = числу объектов); операции <code>Group</code> / <code>Ungroup</code>.</td>
            </tr>
            <tr>
              <td><strong>Преимущества</strong></td>
              <td>Высокая <strong>фотореалистичность</strong>, точная передача плавных оттенков и фотографий.</td>
              <td><strong class="recall">Масштабирование без потери качества</strong>, малый объём файла, простой перевод в растр.</td>
            </tr>
            <tr>
              <td><strong>Недостатки</strong></td>
              <td><strong>Большой объём файла</strong>; при увеличении возникает ступенчатость (потеря качества).</td>
              <td>Трудно передать фотореалистичные изображения и плавные переходы цветов (подходит для схем и планов).</td>
            </tr>
            <tr>
              <td><strong>Редакторы</strong></td>
              <td><em>Paint, Paint.NET, Adobe Photoshop, Corel Painter, Corel Photo-Paint, GIMP, TuxPaint, StarOffice Image</em>.</td>
              <td><em>CorelDraw, Adobe Illustrator, Adobe Freehand, Adobe Flash, Inkscape, OpenOffice.org Draw, Skencil</em>.</td>
            </tr>
          </tbody>
        </table>

        <h3>Основные растровые форматы файлов</h3>
        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">BMP, JPEG, TIFF</div>
            <ul style="margin: 0; padding-left: 18px;">
              <li><code>BMP</code> — основной формат Windows (без сжатия: монохромный, 16-цветный, 256-цветный, 24-битный).</li>
              <li><code>JPEG / JPG</code> — сжатый формат для фотографий и веба.</li>
              <li><code>TIFF</code> — полиграфический растровый формат высокого качества.</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">GIF и PNG</div>
            <ul style="margin: 0; padding-left: 18px;">
              <li><code>GIF</code> — поддерживает максимум <strong class="hl recall">256 цветов</strong>, но умеет хранить <strong>анимацию и прозрачность</strong>.</li>
              <li><code>PNG</code> — поддерживает <strong>прозрачность фона</strong> и сжатие без потерь, широко используется в интернете.</li>
            </ul>
          </div>
        </div>

        <div class="box-green">
          <div class="box-title">Работа в растровом редакторе Paint (по учебнику)</div>
          <ul style="margin: 0; padding-left: 20px;">
            <li><strong>Элементы окна:</strong> Строка заголовка, Строка меню, Инструменты, Палитра, Рабочая область.</li>
            <li><strong>Попиксельное рисование:</strong> инструмент <em>Карандаш (Pencil)</em> + сетка <code>View → Gridlines</code>.</li>
            <li><strong>Клавиши и операции:</strong> <kbd>Shift</kbd> — строго вертикальные, горизонтальные и диагональные линии; <kbd>Delete</kbd> — удалить выделенную область; <kbd>Ctrl</kbd> + перетаскивание — копирование фрагмента.</li>
            <li><strong>Команды:</strong> <code>Rotate</code> (поворот), <code>Skew</code> (наклон внутри <code>Resize and Skew</code>), <code>Transparent Selection</code> (прозрачное выделение без фона).</li>
            <li><strong>Свойства файла (<code>Image Properties</code>):</strong> формат файла, разрешение (число пикселей), ширина и высота.</li>
          </ul>
        </div>
      `
    },
    {
      id: '3-5-media-coding',
      shortTitle: '3.5. Графика, звук, видео',
      title: '3.5. Кодирование графической, звуковой и видеоинформации',
      html: `
        <h3>Кодирование графики и глубина цвета</h3>
        <p>Графическое изображение преобразуется в цифровую форму с помощью <strong>дискретизации (метода мозаики)</strong>. <strong>Глубина цвета (n)</strong> — количество битов, выделяемое на кодирование цвета <strong>одного пикселя</strong>.</p>
        <div class="path-box">N = 2<sup>n</sup> (число цветов в палитре) &nbsp;&nbsp;|&nbsp;&nbsp; V = a · b · n (объём изображения в битах)</div>

        <table>
          <thead>
            <tr><th>Глубина цвета (n)</th><th>Название режима</th><th>Количество цветов (N = 2<sup>n</sup>)</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>1 бит</strong></td><td>Монохромный (чёрно-белый)</td><td><code>2</code></td></tr>
            <tr><td><strong>8 бит</strong> (1 байт)</td><td>Индексированный (GIF и др.)</td><td><code>256</code></td></tr>
            <tr><td><strong>16 бит</strong> (2 байта)</td><td><strong class="recall">High Color</strong></td><td><code>65 536</code></td></tr>
            <tr><td><strong>24 бита</strong> (3 байта)</td><td><strong class="hl recall">True Color</strong> (RGB)</td><td><code>16 777 216</code></td></tr>
          </tbody>
        </table>

        <h3>Цветовые модели: RGB и CMYK</h3>
        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">RGB (для экранов)</span>
            <p><strong>Red, Green, Blue</strong> (красный, зелёный, синий). На каждый канал отводится по <code>8 бит</code> (0–255) ⇒ всего <strong>24 бита</strong> (True Color).</p>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Чёрный: <code>(0, 0, 0)</code> = <code>#000000</code></li>
              <li>Белый: <code>(255, 255, 255)</code> = <code>#FFFFFF</code></li>
              <li>Красный: <code>#FF0000</code> | Лаймовый: <code>#00FF00</code> | Зелёный: <code>#008000</code> | Синий: <code>#0000FF</code></li>
              <li>Жёлтый: <code>#FFFF00</code> | Бирюзовый: <code>#00FFFF</code> | Пурпурный: <code>#FF00FF</code></li>
              <li>Серый: <code>#808080</code> | Золотой: <code>#FFD700</code> | Оранжевый: <code>#FFA500</code></li>
            </ul>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">CMYK (для печати)</span>
            <p><strong>Cyan, Magenta, Yellow, blacK</strong> (бирюзовый, пурпурный, жёлтый, чёрный). Основана на <strong>поглощении света красками</strong> на бумаге:</p>
            <ul style="margin: 0; padding-left: 18px;">
              <li><strong>Бирюзовый (C)</strong> = Белый − Красный</li>
              <li><strong>Пурпурный (M)</strong> = Белый − Зелёный</li>
              <li><strong>Жёлтый (Y)</strong> = Белый − Синий</li>
              <li><strong>Чёрный (K)</strong> добавляют для глубокого чёрного цвета и экономии цветных чернил.</li>
            </ul>
          </div>
        </div>

        <figure class="diagram-figure">
          <svg viewBox="0 0 640 225" role="img" aria-label="Сравнение цветовых моделей RGB для экранов и CMYK для печати">
            <!-- RGB panel -->
            <rect x="10" y="10" width="300" height="205" rx="12" fill="#0d1619" stroke="var(--border-default)" stroke-width="1.2"/>
            <text x="160" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#e8f3f2">RGB — экран (излучение)</text>
            <g style="mix-blend-mode: screen;">
              <circle cx="132" cy="108" r="46" fill="#ff2a2a"/>
              <circle cx="188" cy="108" r="46" fill="#1fe046"/>
              <circle cx="160" cy="152" r="46" fill="#2563ff"/>
            </g>
            <text x="96" y="100" font-size="12" font-weight="700" fill="#ffffff">R</text>
            <text x="214" y="100" font-size="12" font-weight="700" fill="#ffffff">G</text>
            <text x="156" y="182" font-size="12" font-weight="700" fill="#ffffff">B</text>
            <text x="160" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d1619">Белый</text>
            <text x="160" y="206" text-anchor="middle" font-size="11" fill="#8eaab0">#000000 чёрный → #FFFFFF белый</text>

            <!-- CMYK panel -->
            <rect x="330" y="10" width="300" height="205" rx="12" fill="#ffffff" stroke="var(--border-default)" stroke-width="1.2"/>
            <text x="480" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0e2427">CMYK — печать (поглощение)</text>
            <g style="mix-blend-mode: multiply;">
              <circle cx="452" cy="108" r="46" fill="#00d5ff"/>
              <circle cx="508" cy="108" r="46" fill="#ff2ea6"/>
              <circle cx="480" cy="152" r="46" fill="#ffe600"/>
            </g>
            <text x="416" y="100" font-size="12" font-weight="700" fill="#0e2427">C</text>
            <text x="534" y="100" font-size="12" font-weight="700" fill="#0e2427">M</text>
            <text x="476" y="182" font-size="12" font-weight="700" fill="#0e2427">Y</text>
            <text x="480" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">K (чёрн.)</text>
            <text x="480" y="206" text-anchor="middle" font-size="11" fill="#466065">Краски на белой бумаге гасят свет</text>
          </svg>
          <figcaption>Сложение лучей в RGB (монитор) даёт белый цвет; наложение красок в CMYK (принтер) поглощает свет и даёт чёрный.</figcaption>
        </figure>

        <div class="callout callout-info">
          <strong>Примеры задач на графику:</strong><br>
          • Рисунок <code>10 × 10</code> пикселей, палитра <code>256</code> цветов (<code>n = 8 бит</code>): <code>V = 10 × 10 × 8 =</code> <strong>800 бит</strong> (100 байт).<br>
          • Рисунок <code>32 × 32</code> пикселей занимает <code>512 байт</code>: <code>n = (512 × 8) / (32 × 32) = 4 бита</code> ⇒ <code>N = 2<sup>4</sup> =</code> <strong>16 цветов</strong>.<br>
          • Фото <code>2048 × 1536</code> в режиме RGB (24 бита = 3 байта): <code>2048 × 1536 × 3 / 1024<sup>2</sup> =</code> <strong>9 Мбайт</strong>.
        </div>

        <h3>Кодирование звуковой информации</h3>
        <p>Непрерывная звуковая волна подвергается <strong>дискретизации</strong> — разбивается на равные малые интервалы времени (<code>0, T, 2T, 3T…</code>) с измерением амплитуды на каждом шаге.</p>
        <div class="flow-chain" aria-label="Схема записи и воспроизведения звука">
          <span class="flow-node">Микрофон</span>
          <span class="flow-arrow">→</span>
          <span class="flow-node flow-node--accent">ADC (АЦП)</span>
          <span class="flow-arrow">→</span>
          <span class="flow-node">Аудиокодек (файл)</span>
          <span class="flow-arrow">→</span>
          <span class="flow-node flow-node--accent">DAC (ЦАП)</span>
          <span class="flow-arrow">→</span>
          <span class="flow-node">Динамики</span>
        </div>
        <ul>
          <li><strong>Аудиокодеки</strong> бывают <strong>с сохранением качества</strong> (без потерь) и <strong>с потерей качества</strong> (сильное сжатие).</li>
          <li><strong>Форматы звука:</strong> <code>MIDI</code> (команды управления музыкальными инструментами и синтеза), <code>WAV</code> (запись звуковой волны, стандартные системные звуки Windows), <code>MP3</code> (<em>MPEG 1 Audio Layer 3</em> — сжатый качественный звук).</li>
        </ul>

        <figure class="diagram-figure">
          <svg viewBox="0 0 640 190" role="img" aria-label="Дискретизация аналоговой звуковой волны в ступенчатый цифровой сигнал">
            <text x="16" y="22" font-size="13.5" class="svg-title">Дискретизация звука (АЦП): непрерывная волна → цифровые отсчёты</text>
            <!-- Axes -->
            <line x1="48" y1="152" x2="610" y2="152" stroke="var(--border-strong)" stroke-width="1.5"/>
            <line x1="48" y1="38" x2="48" y2="152" stroke="var(--border-strong)" stroke-width="1.5"/>
            <text x="14" y="50" font-size="11" class="svg-muted">Ампл.</text>
            <text x="576" y="170" font-size="11" class="svg-muted">Время t</text>
            <!-- Vertical T grid -->
            <g stroke="var(--border-subtle)" stroke-dasharray="3 3" stroke-width="1">
              <line x1="110" y1="42" x2="110" y2="152"/><line x1="172" y1="42" x2="172" y2="152"/>
              <line x1="234" y1="42" x2="234" y2="152"/><line x1="296" y1="42" x2="296" y2="152"/>
              <line x1="358" y1="42" x2="358" y2="152"/><line x1="420" y1="42" x2="420" y2="152"/>
              <line x1="482" y1="42" x2="482" y2="152"/><line x1="544" y1="42" x2="544" y2="152"/>
            </g>
            <!-- Stepped digital signal -->
            <path d="M48 118 H110 V76 H172 V54 H234 V82 H296 V126 H358 V142 H420 V106 H482 V68 H544 V94 H596"
                  fill="none" stroke="var(--accent)" stroke-width="2.4"/>
            <!-- Smooth analog wave -->
            <path d="M48 118 C85 88, 125 46, 185 52 C245 58, 285 138, 355 142 C425 146, 465 62, 525 68 C555 72, 575 88, 596 102"
                  fill="none" stroke="var(--accent-secondary)" stroke-width="2" stroke-dasharray="6 4"/>
            <!-- Sample dots -->
            <g fill="var(--accent)">
              <circle cx="48" cy="118" r="3.5"/><circle cx="110" cy="76" r="3.5"/><circle cx="172" cy="54" r="3.5"/>
              <circle cx="234" cy="82" r="3.5"/><circle cx="296" cy="126" r="3.5"/><circle cx="358" cy="142" r="3.5"/>
              <circle cx="420" cy="106" r="3.5"/><circle cx="482" cy="68" r="3.5"/><circle cx="544" cy="94" r="3.5"/>
            </g>
            <!-- Time labels -->
            <g font-size="11" text-anchor="middle" class="svg-mono" fill="var(--text-muted)">
              <text x="48" y="168">0</text><text x="110" y="168">T</text><text x="172" y="168">2T</text>
              <text x="234" y="168">3T</text><text x="296" y="168">4T</text><text x="358" y="168">5T</text>
              <text x="420" y="168">6T</text><text x="482" y="168">7T</text><text x="544" y="168">8T</text>
            </g>
            <!-- Legend -->
            <line x1="420" y1="20" x2="444" y2="20" stroke="var(--accent-secondary)" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="450" y="24" font-size="11" class="svg-muted">аналог</text>
            <line x1="508" y1="20" x2="532" y2="20" stroke="var(--accent)" stroke-width="2.4"/>
            <text x="538" y="24" font-size="11" class="svg-muted">цифра (АЦП)</text>
          </svg>
          <figcaption>Чем меньше шаг дискретизации T (выше частота), тем ближе ступенчатый цифровой сигнал к исходной звуковой волне.</figcaption>
        </figure>

        <h3>Кодирование видеоинформации</h3>
        <p>Видеосигнал разделяется на <strong>звуковую</strong> и <strong>графическую</strong> составляющие, которые кодируются отдельно и затем синхронно объединяются. Видео состоит из быстрой смены неподвижных кадров: <strong class="hl recall">25 кадров/сек</strong> — стандартная съёмка и телевидение; <strong class="hl recall">30 кадров/сек</strong> — широкоэкранное видео.</p>
      `
    }
  ],
  quiz: [
    {
      q: 'Сколько байт и бит занимает 1 символ в кодировках ASCII и Unicode, и сколько всего символов они позволяют закодировать?',
      a: '<strong>ASCII:</strong> 1 байт (8 бит), <strong>256</strong> символов (2<sup>8</sup>). <strong>Unicode:</strong> 2 байта (16 бит), <strong>65 536</strong> символов (2<sup>16</sup>).'
    },
    {
      q: 'Что такое 1 бит по определению и как звучит формула Хартли? Как поступать, если мощность алфавита N не является степенью 2?',
      a: '<strong>1 бит</strong> уменьшает неопределённость знаний в 2 раза. Формула Хартли: <strong>N = 2<sup>i</sup></strong> (<code>V = M · i</code>). Если N не степень 2, значение <code>i</code> всегда <strong>округляют в большую сторону</strong> (<code>2<sup>i−1</sup> &lt; N ≤ 2<sup>i</sup></code>).'
    },
    {
      q: 'В чём главное отличие растровой графики от векторной? Какой формат растра ограничен 256 цветами, но поддерживает анимацию?',
      a: '<strong>Растровая</strong> состоит из сетки пикселей (фотореалистична, но теряет качество при увеличении). <strong>Векторная</strong> строится из математических примитивов (масштабируется без потерь, малый объём). 256 цветов + анимация и прозрачность — формат <strong>GIF</strong>.'
    },
    {
      q: 'Назови глубину цвета и число цветов для режимов High Color и True Color.',
      a: '<strong>High Color:</strong> 16 бит (2 байта) = <strong>65 536 цветов</strong>. <strong>True Color:</strong> 24 бита (3 байта) = <strong>16 777 216 цветов</strong>.'
    },
    {
      q: 'Где применяются цветовые модели RGB и CMYK, и какие шестнадцатеричные коды у чёрного и белого цветов в RGB?',
      a: '<strong>RGB</strong> — для экранов (излучение света); <strong>CMYK</strong> — для печати (поглощение света красками). Чёрный — <code>#000000</code>, белый — <code>#FFFFFF</code>.'
    },
    {
      q: 'Какие преобразователи (АЦП и ЦАП) участвуют в записи и воспроизведении звука, и сколько кадров в секунду в обычном и широкоэкранном видео?',
      a: 'Запись: Микрофон → <strong>ADC (АЦП)</strong> → Кодек; вывод: <strong>DAC (ЦАП)</strong> → Динамики. Видео: <strong>25 кадров/сек</strong> (обычная съёмка / ТВ) и <strong>30 кадров/сек</strong> (широкоэкранное).'
    }
  ]
});
