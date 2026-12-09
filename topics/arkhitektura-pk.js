window.registerTopic({
  id: 'arkhitektura-pk',
  order: 20,
  category: 'Конспекты по информатике',
  title: '2. Основы информатики и архитектура ПК',
  summary: 'Hardware / Software / Brainware, концепция Джона фон Неймана, системный блок и CPU, внутренняя и внешняя память, энергозависимость и устройства ввода-вывода.',
  tags: ['информатика', 'hardware', 'software', 'brainware', 'фон нейман', 'cpu', 'алу', 'уу', 'ram', 'rom', 'bios', 'кэш', 'vram', 'hdd', 'ssd', 'cd-rom', 'клавиатура', 'сканер', 'dpi', 'монитор', 'принтер', 'cps', 'ppm'],
  definitionHtml: 'Информатика опирается на три ключевые составляющие: <strong class="recall">Hardware</strong> (аппаратное обеспечение), <strong class="recall">Software</strong> (программное обеспечение) и <strong class="recall">Brainware</strong> (алгоритмы и языки программирования).',
  sections: [
    {
      id: 'foundations',
      shortTitle: 'Три основы и фон Нейман',
      title: 'Три составляющие информатики и концепция Джона фон Неймана',
      html: `
        <div class="grid-3">
          <div class="subcard">
            <div class="subcard-title">Hardware</div>
            <p>Аппаратное обеспечение («железо» компьютера).</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Software</div>
            <p>Программное обеспечение (все установленные программы).</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Brainware</div>
            <p>Алгоритмы и языки программирования.</p>
          </div>
        </div>

        <div class="box-blue">
          <div class="box-title">Концепция Джона фон Неймана (5 базовых устройств)</div>
          <p style="margin: 0 0 8px;">Согласно архитектуре Джона фон Неймана, для корректной работы компьютера необходимы 5 базовых устройств:</p>
          <ol style="margin: 0; padding-left: 20px;">
            <li><span class="recall">Устройство ввода</span></li>
            <li><span class="recall">Устройство вывода</span></li>
            <li><span class="recall">Устройство управления</span></li>
            <li><span class="recall">Устройство обработки</span></li>
            <li><span class="recall">Устройство хранения</span></li>
          </ol>
        </div>

        <div class="callout callout-info">
          <strong class="label">Базовый состав настольного ПК:</strong> <span class="recall">монитор, клавиатура, системный блок</span>.
        </div>
      `
    },
    {
      id: 'system-unit',
      shortTitle: 'Системный блок и CPU',
      title: 'Системный блок и центральный процессор (CPU)',
      html: `
        <table>
          <thead>
            <tr><th style="width: 30%;">Компонент</th><th>Назначение и состав</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Материнская (системная) плата</strong></td>
              <td>Основная плата компьютера; называется материнской, так как является <span class="recall">связующим звеном для всех компонентов</span>.</td>
            </tr>
            <tr>
              <td><strong>CPU (Central Processing Unit)</strong></td>
              <td>Центральный процессор. Включает два главных блока:<br>
                • <strong class="hl recall">АЛУ</strong> — арифметико-логическое устройство;<br>
                • <strong class="hl recall">УУ</strong> — устройство управления.
              </td>
            </tr>
            <tr>
              <td><strong>Видеоадаптер (видеокарта)</strong></td>
              <td>Формирует и выводит готовое изображение на экран монитора; оснащается собственной видеопамятью (<code>VRAM</code>).</td>
            </tr>
          </tbody>
        </table>

        <h3>Основные характеристики процессора (CPU)</h3>
        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">Тактовая частота (ГГц / GHz)</div>
            <p>Количество простых операций, выполняемых <span class="recall">за такт (в секунду)</span>.</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Разрядность (32 или 64 бита)</div>
            <p>Количество битов, которые процессор обрабатывает <span class="recall">одновременно</span>.</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Объём кэш-памяти</div>
            <p>Размер сверхбыстрого буфера для ускорения доступа к данным.</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Количество ядер</div>
            <p>Число независимых вычислительных блоков внутри процессора.</p>
          </div>
        </div>
      `
    },
    {
      id: 'memory',
      shortTitle: 'Память компьютера',
      title: 'Внутренняя и внешняя память компьютера',
      html: `
        <h3>Внутренняя память</h3>
        <table>
          <thead>
            <tr><th style="width: 28%;">Вид памяти</th><th>Особенности и назначение</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Постоянная память (<code>ROM</code>)</strong></td>
              <td>Хранит <strong>BIOS</strong> (<em>Basic Input-Output System</em>), которая при включении компьютера <span class="recall">загружает ОС в оперативную память</span>.</td>
            </tr>
            <tr>
              <td><strong>Оперативная память (<code>RAM</code>)</strong></td>
              <td><em>Random Access Memory</em> — временная память для данных и файлов запущенных программ. При выключении питания <strong class="hl recall">информация стирается</strong>.</td>
            </tr>
            <tr>
              <td><strong>Кэш-память</strong></td>
              <td>Небольшая, но сверхбыстрая память, ускоряющая обращение процессора к <code>RAM</code>. На материнской плате между CPU и RAM может располагаться кэш второго уровня.</td>
            </tr>
            <tr>
              <td><strong>Регистровая память</strong></td>
              <td><strong class="recall">Самая быстрая память</strong>, расположенная внутри процессора (в регистрах); используется непосредственно при обработке данных в CPU.</td>
            </tr>
            <tr>
              <td><strong>Видеопамять (<code>VRAM</code>)</strong></td>
              <td>Память видеоадаптера для обработки и хранения графической информации.</td>
            </tr>
          </tbody>
        </table>

        <div class="flow-chain" aria-label="Схема взаимодействия процессора и памяти">
          <span class="flow-node flow-node--accent">CPU (регистры)</span>
          <span class="flow-arrow">↔</span>
          <span class="flow-node">Кэш-память</span>
          <span class="flow-arrow">↔</span>
          <span class="flow-node">RAM (ОЗУ)</span>
        </div>

        <h3>Внешняя память</h3>
        <table>
          <thead>
            <tr><th style="width: 28%;">Носитель</th><th>Характеристики</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>HDD (Hard Disk Drive)</strong></td><td>Жёсткий диск — внутри находятся <span class="recall">магнитные диски</span>.</td></tr>
            <tr><td><strong>SSD</strong></td><td>Твердотельный накопитель; работает <span class="recall">быстрее HDD</span> и может подключаться напрямую к материнской плате.</td></tr>
            <tr>
              <td><strong>Оптические диски (CD, DVD)</strong></td>
              <td>
                • <code>CD-ROM</code> (<em>Read Only Memory</em>) — <span class="recall">только для чтения</span>;<br>
                • <code>CD-R</code> — запись <span class="recall">только один раз</span>;<br>
                • <code>CD-RW</code> — можно <span class="recall">стирать и перезаписывать</span> повторно.
              </td>
            </tr>
            <tr><td><strong>Flash-disk</strong></td><td>Флеш-накопитель.</td></tr>
          </tbody>
        </table>

        <h3>Классификация памяти по энергозависимости</h3>
        <div class="compare-grid">
          <div class="box-rose" style="margin-bottom: 0;">
            <div class="box-title">Энергозависимая (очищается без питания)</div>
            <p style="margin: 0;"><span class="recall">Оперативная (RAM), кэш-память, регистровая память и видеопамять (VRAM)</span>.</p>
          </div>
          <div class="box-green" style="margin-bottom: 0;">
            <div class="box-title">Энергонезависимая (данные сохраняются)</div>
            <p style="margin: 0;"><span class="recall">Постоянная память (ROM) и вся внешняя память</span> (HDD, SSD, CD/DVD, Flash).</p>
          </div>
        </div>
      `
    },
    {
      id: 'io-devices',
      shortTitle: 'Устройства ввода и вывода',
      title: 'Устройства ввода и вывода',
      html: `
        <h3>Устройства ввода</h3>
        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">Клавиатура (5 групп клавиш)</div>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Функциональные (<kbd>F1</kbd>–<kbd>F12</kbd>)</li>
              <li>Буквенно-цифровые</li>
              <li>Вспомогательно-цифровая панель (цифровой блок)</li>
              <li>Клавиши управления курсором</li>
              <li>Служебные клавиши</li>
            </ol>
          </div>
          <div class="subcard">
            <div class="subcard-title">Сканер</div>
            <p>Преобразует бумажные документы в цифровой (<strong>растровый</strong>) вид. Характеристики:</p>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>размер рабочей области;</li>
              <li>разрешение — в <strong class="hl recall">DPI</strong> (<em>dots per inch</em> — точек на дюйм);</li>
              <li>время сканирования.</li>
            </ul>
          </div>
        </div>

        <h3>Устройства вывода</h3>
        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">Монитор</div>
            <p><strong>Виды:</strong> <code>CRT</code> (ЭЛТ — электронно-лучевая трубка), <code>LCD</code> (жидкокристаллический), <code>LED</code> (ЖК со светодиодной подсветкой).</p>
            <p><strong>Показатели:</strong></p>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>разрешающая способность — число пикселей (например, <code>1024 × 768</code>);</li>
              <li>диагональ в дюймах (<strong class="hl recall">1 дюйм = 2,54 см</strong>).</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">Принтер (обычно форматы А3 и А4)</div>
            <p><strong>Ударные:</strong></p>
            <ul style="margin: 0 0 8px; padding-left: 18px; font-size: 14px;">
              <li><strong>матричный</strong> — скорость в <strong class="hl recall">CPS</strong> (<em>Characters Per Second</em> — символов в секунду).</li>
            </ul>
            <p><strong>Безударные:</strong></p>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>струйный</strong> (распыляет чернила) — скорость в <strong class="hl recall">PPM</strong> (<em>Pages Per Minute</em> — страниц в минуту);</li>
              <li><strong>лазерный</strong> (порошковый тонер) — скорость также в <strong class="hl recall">PPM</strong>.</li>
            </ul>
          </div>
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'Назови 5 базовых устройств компьютера по концепции Джона фон Неймана.',
      a: 'Устройство <strong>ввода</strong>, устройство <strong>вывода</strong>, устройство <strong>управления</strong>, устройство <strong>обработки</strong> и устройство <strong>хранения</strong>.'
    },
    {
      q: 'Из каких двух главных блоков состоит CPU и каковы 4 его основные характеристики?',
      a: 'Блоки: <strong>АЛУ</strong> (арифметико-логическое устройство) и <strong>УУ</strong> (устройство управления).<br>Характеристики: <strong>тактовая частота (ГГц)</strong>, <strong>разрядность (32/64 бита)</strong>, <strong>объём кэш-памяти</strong> и <strong>количество ядер</strong>.'
    },
    {
      q: 'Какие виды памяти энергозависимы, а какие энергонезависимы? Какая память самая быстрая?',
      a: '<strong>Энергозависимые:</strong> RAM, кэш-память, регистровая память, VRAM.<br><strong>Энергонезависимые:</strong> ROM (BIOS) и вся внешняя память (HDD, SSD, CD/DVD, Flash).<br><strong>Самая быстрая:</strong> регистровая память (внутри CPU).'
    },
    {
      q: 'Чем отличаются диски CD-ROM, CD-R и CD-RW?',
      a: '<code>CD-ROM</code> — только для чтения; <code>CD-R</code> — однократная запись; <code>CD-RW</code> — многократное стирание и перезапись.'
    },
    {
      q: 'В каких единицах измеряются: разрешение сканера, скорость матричного принтера, скорость лазерного/струйного принтера и сколько см в 1 дюйме?',
      a: 'Сканер — <strong>DPI</strong>; матричный принтер — <strong>CPS</strong>; струйный и лазерный — <strong>PPM</strong>; <strong>1 дюйм = 2,54 см</strong>.'
    }
  ]
});
