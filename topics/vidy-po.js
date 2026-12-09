window.registerTopic({
  id: 'vidy-po',
  order: 60,
  category: 'Раздел 6. Software',
  title: 'Виды программного обеспечения',
  summary: 'Три класса ПО (системные, прикладные, инструментарии программирования), роль ОС и драйверов, схема взаимодействия уровней и правовой статус программ.',
  tags: ['программное обеспечение', 'по', 'системные программы', 'операционная система', 'утилиты', 'драйверы', 'прикладные программы', 'субд', 'инструментарии программирования', 'alplogo'],
  definitionHtml: '<strong>Программное обеспечение (ПО)</strong> — это <span class="recall">совокупность всех установленных на компьютере программ</span>, определяющих реакцию компьютера на действия пользователя, вывод изображения и звука, а также передачу данных.',
  sections: [
    {
      id: 'three-types',
      shortTitle: 'Три вида ПО',
      title: 'Классификация программного обеспечения (3 вида)',
      html: `
        <p>По назначению ПО делят на три вида (инструментарии программирования иногда также относят к системным программам):</p>

        <div class="box-blue">
          <div class="box-title">1. Системные программы</div>
          <p style="margin: 0 0 8px;">Управляют работой всех устройств компьютера, хранением и передачей данных. Включают две группы:</p>
          <ul style="margin: 0; padding-left: 20px;">
            <li><strong>Операционная система (ОС)</strong> — основа системного ПО; запускается сразу при включении, связывает устройства, обеспечивает диалог с пользователем и запуск программ (<em class="recall">Windows, Mac OS, Android, Linux</em>).</li>
            <li><strong>Служебные программы (утилиты)</strong> — дополняют ОС и решают технические задачи: <span class="recall">антивирусы, архиваторы, программы диагностики и драйверы</span> (программы управления устройствами).</li>
          </ul>
        </div>

        <div class="box-green">
          <div class="box-title">2. Прикладные программы (самый многочисленный класс ПО)</div>
          <p style="margin: 0 0 8px;">Решают конкретные задачи пользователя:</p>
          <table>
            <thead>
              <tr><th style="width: 38%;">Категория</th><th>Примеры программ</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Графические редакторы</strong></td><td><span class="recall">Paint, TuxPaint, Photoshop</span></td></tr>
              <tr><td><strong>Текстовые редакторы</strong></td><td><span class="recall">Microsoft Word, OpenOffice Writer, WordPad</span></td></tr>
              <tr><td><strong>Программы для презентаций</strong></td><td><span class="recall">PowerPoint, OpenOffice Impress</span></td></tr>
              <tr><td><strong>Электронные таблицы</strong></td><td><span class="recall">Excel, OpenOffice Calc</span></td></tr>
              <tr><td><strong>Издательские системы</strong></td><td><span class="recall">QuarkXPress, Scribus, Adobe InDesign</span></td></tr>
              <tr><td><strong>СУБД</strong> (системы управления базами данных)</td><td><span class="recall">MS Access, MySQL, Oracle</span></td></tr>
              <tr><td><strong>Веб-браузеры</strong></td><td><span class="recall">Google Chrome, Mozilla Firefox, MS Internet Explorer</span></td></tr>
              <tr><td><strong>Игры и обучающие программы</strong></td><td>Развлекательные и образовательные приложения</td></tr>
            </tbody>
          </table>
        </div>

        <div class="box-purple">
          <div class="box-title">3. Инструментарии программирования</div>
          <p style="margin: 0;">Средства для создания системных и прикладных программ на языках <span class="recall">Basic, Pascal, C++, Python</span>; в обучении также широко применяется язык <strong>LOGO</strong> (например, <strong class="recall">ALPLogo</strong>).</p>
        </div>
      `
    },
    {
      id: 'layers-license',
      shortTitle: 'Уровни и правовой статус',
      title: 'Взаимодействие уровней и правовой статус ПО',
      html: `
        <p>В архитектуре компьютера аппаратные и программные уровни связаны последовательно:</p>

        <div class="flow-chain" aria-label="Уровни взаимодействия компьютера и пользователя">
          <span class="flow-node">Аппаратное обеспечение</span>
          <span class="flow-arrow">↔</span>
          <span class="flow-node flow-node--accent">Системные программы</span>
          <span class="flow-arrow">↔</span>
          <span class="flow-node">Инструментарии программирования</span>
          <span class="flow-arrow">↔</span>
          <span class="flow-node flow-node--accent">Прикладные программы</span>
          <span class="flow-arrow">↔</span>
          <span class="flow-node">Пользователь</span>
        </div>

        <div class="callout callout-info">
          <strong class="label">Запомни положение уровней:</strong> ближе всего к «железу» находятся <strong class="recall">системные программы</strong>, а ближе всего к человеку — <strong class="recall">прикладные программы</strong>.
        </div>

        <figure class="diagram-figure">
          <svg viewBox="0 0 640 210" role="img" aria-label="Слои архитектуры от аппаратного обеспечения до пользователя">
            <text x="320" y="22" text-anchor="middle" font-size="13.5" class="svg-title">Слои взаимодействия: от «железа» к пользователю</text>
            <g class="svg-node">
              <rect x="24" y="34" width="592" height="164" rx="14" class="svg-box-pos"/>
              <text x="320" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="var(--semantic-pos)">Пользователь → Прикладное ПО (Word, Excel, браузеры, игры)</text>
            </g>
            <g class="svg-node">
              <rect x="64" y="66" width="512" height="118" rx="12" class="svg-box-alt"/>
              <text x="320" y="87" text-anchor="middle" font-size="12" font-weight="700" fill="var(--semantic-alt)">Инструментарии программирования (Python, C++, Pascal, ALPLogo)</text>
            </g>
            <g class="svg-node">
              <rect x="112" y="98" width="416" height="74" rx="10" class="svg-box-info"/>
              <text x="320" y="119" text-anchor="middle" font-size="12" font-weight="700" fill="var(--semantic-info)">Системное ПО (ОС Windows/Linux, драйверы, утилиты)</text>
            </g>
            <g class="svg-node">
              <rect x="176" y="130" width="288" height="32" rx="8" class="svg-box-accent"/>
              <text x="320" y="151" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text-heading)">Аппаратное обеспечение (Hardware)</text>
            </g>
          </svg>
          <figcaption>Каждый внешний слой опирается на внутренний: прикладные программы работают с «железом» через системное ПО и драйверы.</figcaption>
        </figure>

        <div class="callout callout-warn">
          <strong class="label">Правовой статус ПО:</strong> создание программ требует больших затрат труда и времени, поэтому использование платного ПО без оплаты <strong>незаконно</strong>. При этом растёт количество свободно распространяемых программ (<em class="recall">OpenOffice Writer, OpenOffice Impress, ALPLogo</em>), которые активно применяются в школах.
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'На какие три вида делят программное обеспечение по назначению?',
      a: '1) <strong>Системные программы</strong> (ОС + утилиты/драйверы);<br>2) <strong>Прикладные программы</strong> (самый многочисленный класс);<br>3) <strong>Инструментарии программирования</strong>.'
    },
    {
      q: 'Что такое драйверы и к какому виду ПО они относятся?',
      a: '<strong>Драйверы</strong> — это программы управления устройствами; относятся к <strong>служебным (системным) программам</strong>.'
    },
    {
      q: 'Приведи примеры издательских систем и СУБД из конспекта.',
      a: '<strong>Издательские системы:</strong> QuarkXPress, Scribus, Adobe InDesign.<br><strong>СУБД:</strong> MS Access, MySQL, Oracle.'
    },
    {
      q: 'Какой уровень ПО ближе всего к «железу», а какой — к пользователю?',
      a: 'Ближе всего к «железу» — <strong>системные программы</strong>; ближе всего к человеку — <strong>прикладные программы</strong>.'
    }
  ]
});
