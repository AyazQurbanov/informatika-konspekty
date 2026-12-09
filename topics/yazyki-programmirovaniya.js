window.registerTopic({
  id: 'yazyki-programmirovaniya',
  order: 60,
  category: 'Конспекты по информатике',
  title: '6. Классификация языков программирования',
  summary: 'Более 4000 языков, языки специального и общего назначения, а также группировка языков по 6 областям применения (от крупных систем и науки до ИИ и сценариев).',
  tags: ['языки программирования', 'fortran', 'cobol', 'prolog', 'lisp', 'java', 'python', 'pascal', 'c++', 'basic', 'visual basic', 'maple', 'perl', 'javascript', 'искусственный интеллект'],
  definitionHtml: 'В мире насчитывается <strong>более 4000 языков программирования</strong>. Единого «лучшего» языка нет — выбор зависит от задачи. Все языки делятся на <strong class="recall">языки специального назначения</strong> и <strong class="recall">языки общего назначения</strong>.',
  sections: [
    {
      id: 'two-categories',
      shortTitle: 'Специального и общего назначения',
      title: 'Две главные категории языков программирования',
      html: `
        <p>Помимо самих языков, для разработки применяются специальные среды (например, <code>Visual Basic</code>) и специализированное ПО (например, <code>Maple</code>).</p>

        <div class="compare-grid">
          <div class="box-purple" style="margin-bottom: 0;">
            <div class="box-title">1. Языки специального назначения</div>
            <p style="margin: 0 0 8px;">Содержат готовые средства для узких задач, поэтому их обычно изучают уже на рабочем месте:</p>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><code>FORTRAN</code> — <span class="recall">математика</span></li>
              <li><code>COBOL</code> — <span class="recall">банковская сфера</span></li>
              <li><code>Prolog</code>, <code>LISP</code> — <span class="recall">искусственный интеллект</span></li>
              <li><code>Java</code> — <span class="recall">программы для Интернета</span></li>
            </ul>
          </div>
          <div class="box-green" style="margin-bottom: 0;">
            <div class="box-title">2. Языки общего назначения</div>
            <p style="margin: 0 0 8px;">Универсальны и подходят практически для любых задач — их полезно изучать заранее:</p>
            <div class="chips">
              <span class="chip recall">Basic</span>
              <span class="chip recall">Pascal</span>
              <span class="chip recall">C++</span>
              <span class="chip recall">Python</span>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'by-domain',
      shortTitle: '6 областей применения',
      title: 'Группировка языков по назначению (6 областей)',
      html: `
        <table>
          <thead>
            <tr><th style="width: 36%;">Область применения</th><th>Языки и инструменты</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Крупные и сложные программы</strong> (общего назначения)</td>
              <td><span class="recall">PL/I, C, C++, Pascal, Python, Modula-2, Ada, Java, C#</span></td>
            </tr>
            <tr>
              <td><strong>Небольшие программы</strong> (общего назначения)</td>
              <td><span class="recall">BASIC, Visual Basic, Pascal, Python</span></td>
            </tr>
            <tr>
              <td><strong>Математика, наука и инженерия</strong></td>
              <td><span class="recall">FORTRAN, APL, Maple</span> <em>(а также языки общего назначения)</em></td>
            </tr>
            <tr>
              <td><strong>Коммерческая обработка данных</strong></td>
              <td><span class="recall">COBOL, RPG</span></td>
            </tr>
            <tr>
              <td><strong>Искусственный интеллект и сложная логика</strong></td>
              <td><span class="recall">LISP, Prolog</span></td>
            </tr>
            <tr>
              <td><strong>Работа со строками и сценариями</strong></td>
              <td><span class="recall">SNOBOL, REXX, Awk, Perl, Python, VBScript, JavaScript</span></td>
            </tr>
          </tbody>
        </table>
      `
    }
  ],
  quiz: [
    {
      q: 'На какие две большие категории делятся все языки программирования?',
      a: 'На <strong>языки специального назначения</strong> (узкие задачи) и <strong>языки общего назначения</strong> (универсальные).'
    },
    {
      q: 'Для каких областей предназначены: FORTRAN, COBOL, LISP и Prolog?',
      a: '• <strong>FORTRAN</strong> — математика, наука и инженерия;<br>• <strong>COBOL</strong> — банковская сфера и коммерческая обработка данных;<br>• <strong>LISP и Prolog</strong> — искусственный интеллект и сложная логика.'
    },
    {
      q: 'Какие языки подходят для работы со строками и сценариями?',
      a: '<code>SNOBOL, REXX, Awk, Perl, Python, VBScript, JavaScript</code>.'
    },
    {
      q: 'Назови примеры языков общего назначения для крупных и сложных программ.',
      a: '<code>PL/I, C, C++, Pascal, Python, Modula-2, Ada, Java, C#</code>.'
    }
  ]
});
