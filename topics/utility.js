window.registerTopic({
  id: 'utility',
  order: 50,
  category: 'Конспекты по информатике',
  title: '5. Служебные программы (утилиты)',
  summary: 'Устройство жёсткого диска (дорожки, сектор 512 байт, кластер 4 КБ), битые сектора и ScanDisk, фрагментация и Disk Defragmenter, Disk Cleanup и Task Manager.',
  tags: ['утилиты', 'служебные программы', 'сектор', 'кластер', 'bad sectors', 'scandisk', 'фрагментация', 'дефрагментация', 'disk defragmenter', 'disk cleanup', 'task manager', 'диспетчер задач'],
  definitionHtml: '<strong>Служебные программы (утилиты)</strong> предназначены для <span class="recall">обслуживания, проверки и настройки компьютера</span>. Особое внимание уделяется жёсткому диску, от состояния которого напрямую зависит быстродействие ПК.',
  sections: [
    {
      id: 'disk-structure',
      shortTitle: 'Диск, сектор и кластер',
      title: 'Устройство диска и проверка ошибок (ScanDisk)',
      html: `
        <p>Поверхность жёсткого диска разделена на круговые <strong>дорожки</strong>, а дорожки при форматировании делятся на <strong>сектора</strong>.</p>

        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">Сектор</div>
            <p>Наименьший участок памяти на диске фиксированного размера (обычно <strong class="hl recall">512 байт</strong>), с которого считываются или куда записываются данные.</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Кластер</div>
            <p>Группа секторов (обычно <strong class="hl recall">4 КБ</strong>), с которой работает ОС, так как отдельных секторов миллиарды. Любой файл занимает <strong class="recall">целое число кластеров</strong>.</p>
          </div>
        </div>

        <div class="box-rose">
          <div class="box-title">Битые сектора (bad sectors) и ScanDisk</div>
          <p style="margin: 0;">Из-за механических повреждений или сбоев появляются <strong>плохие (битые) сектора</strong> (<code>bad sectors</code>). ОС не может хранить в них данные, а при попадании части файла выдаёт ошибку чтения (<code>File system error</code>). Для поиска и исправления ошибок диска в Windows применяется утилита <strong class="hl recall">ScanDisk</strong>.</p>
        </div>
      `
    },
    {
      id: 'defragmentation',
      shortTitle: 'Фрагментация и дефрагментация',
      title: 'Фрагментация и дефрагментация (Disk Defragmenter)',
      html: `
        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-warn">Фрагментация</span>
            <p style="margin: 0 0 6px;">Когда на заполненном диске не хватает цельной области, файл разбивается на части и записывается в разрозненные мелкие участки (бывает и в ОЗУ).</p>
            <p style="margin: 0; color: var(--text-muted); font-size: 14px;"><strong>Последствие:</strong> компьютер работает <strong class="recall">медленнее</strong>, так как поиск разбросанных частей занимает больше времени.</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Дефрагментация</span>
            <p style="margin: 0 0 6px;">Процесс перезаписи фрагментов файлов в <strong class="recall">оптимальном последовательном порядке</strong>.</p>
            <p style="margin: 0; color: var(--text-muted); font-size: 14px;"><strong>Утилита в Windows:</strong> <strong class="hl recall">Disk Defragmenter</strong>.</p>
          </div>
        </div>
      `
    },
    {
      id: 'cleanup-taskmgr',
      shortTitle: 'Disk Cleanup и Task Manager',
      title: 'Очистка диска и завершение зависших программ',
      html: `
        <table>
          <thead>
            <tr><th style="width: 30%;">Утилита</th><th>Назначение и рекомендации</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong><code>Disk Cleanup</code></strong><br>(Очистка диска)</td>
              <td>Удаляет ненужные и временные файлы (например, оставшиеся после просмотра сайтов). Рекомендуется запускать <strong class="hl recall">минимум раз в месяц</strong>. На вкладке <code>More Options</code> можно удалить неиспользуемые компоненты системы и лишние программы.</td>
            </tr>
            <tr>
              <td><strong><code>Task Manager</code></strong><br>(Диспетчер задач)</td>
              <td>Принудительно закрывает зависшие программы, не отвечающие на команды.<br>
                <span style="color: var(--semantic-danger);"><strong>Важно:</strong> все несохранённые данные при этом теряются, поэтому при работе с важным документом стоит подождать несколько минут, дав ОС шанс устранить сбой самостоятельно.</span>
              </td>
            </tr>
          </tbody>
        </table>
      `
    }
  ],
  quiz: [
    {
      q: 'Чем сектор отличается от кластера и каков их обычный размер?',
      a: '<strong>Сектор</strong> — минимальный участок диска (обычно <strong>512 байт</strong>). <strong>Кластер</strong> — группа секторов (обычно <strong>4 КБ</strong>), с которой работает ОС; любой файл занимает целое число кластеров.'
    },
    {
      q: 'Какая утилита Windows ищет и исправляет битые сектора (bad sectors)?',
      a: 'Утилита <strong>ScanDisk</strong>.'
    },
    {
      q: 'Что такое фрагментация, как она влияет на ПК и какая утилита её устраняет?',
      a: '<strong>Фрагментация</strong> — запись частей одного файла в разрозненные участки диска; она замедляет работу ПК. Устраняется дефрагментацией в утилите <strong>Disk Defragmenter</strong>.'
    },
    {
      q: 'Как часто рекомендуется запускать Disk Cleanup и что даёт вкладка More Options?',
      a: 'Минимум <strong>раз в месяц</strong>; на вкладке <code>More Options</code> можно удалить неиспользуемые системные компоненты и лишние программы.'
    },
    {
      q: 'Почему при зависании важного документа не стоит сразу закрывать программу через Task Manager?',
      a: 'Принудительное закрытие через <code>Task Manager</code> приводит к <strong>потере всех несохранённых данных</strong> — лучше подождать несколько минут, дав ОС шанс устранить сбой.'
    }
  ]
});
