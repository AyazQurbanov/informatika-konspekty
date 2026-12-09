window.registerTopic({
  id: 'glava2-sistemy-schisleniya',
  order: 2,
  category: 'Разделы 1–4',
  title: 'Глава 2. Системы счисления',
  summary: 'Непозиционные (римская) и позиционные системы счисления, двоичная, восьмеричная, шестнадцатеричная, триады и тетрады, развёрнутая форма и переводы между системами.',
  tags: ['системы счисления', 'непозиционные', 'позиционные', 'римская система', 'основание', 'разряд', 'развёрнутая форма', 'научная запись', 'двоичная', 'бит', 'восьмеричная', 'триады', 'шестнадцатеричная', 'тетрады', 'перевод систем'],
  definitionHtml: '<strong>Система счисления</strong> — это <span class="recall">способ записи и наименования чисел с помощью специальных символов (цифр)</span>. По принципу записи системы счисления делятся на <strong>непозиционные</strong> и <strong>позиционные</strong>.',
  sections: [
    {
      id: '2-1-nonpositional',
      shortTitle: '2.1. Непозиционные с.с.',
      title: '2.1. Непозиционные системы счисления (Римская система)',
      html: `
        <p><strong>Число</strong> — количественная характеристика величины, а <strong>цифры</strong> — символы для записи числа. В <strong>непозиционных</strong> системах счисления <strong class="recall">«вес» (значение) цифры не зависит от её позиции</strong> в записи числа. Например, в числе <code>III = 3</code> каждый символ <code>I</code> означает <code>1</code>. Такие системы использовали древние египтяне, греки и римляне.</p>

        <h3>Римская система счисления</h3>
        <table>
          <thead>
            <tr>
              <th style="text-align:center;">Цифра</th>
              <th style="text-align:center;">I</th>
              <th style="text-align:center;">V</th>
              <th style="text-align:center;">X</th>
              <th style="text-align:center;">L</th>
              <th style="text-align:center;">C</th>
              <th style="text-align:center;">D</th>
              <th style="text-align:center;">M</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Значение</strong></td>
              <td style="text-align:center;"><strong class="recall">1</strong></td>
              <td style="text-align:center;"><strong class="recall">5</strong></td>
              <td style="text-align:center;"><strong class="recall">10</strong></td>
              <td style="text-align:center;"><strong class="recall">50</strong></td>
              <td style="text-align:center;"><strong class="recall">100</strong></td>
              <td style="text-align:center;"><strong class="recall">500</strong></td>
              <td style="text-align:center;"><strong class="recall">1000</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="box-blue">
          <div class="box-title">Правила записи римских чисел (принцип «в конец и в начало»)</div>
          <ul style="margin: 0; padding-left: 20px;">
            <li><strong>Сложение:</strong> если цифры идут в порядке <strong>убывания слева направо</strong>, их значения складываются (<code>VI = 5 + 1 = 6</code>, <code>XV = 10 + 5 = 15</code>).</li>
            <li><strong>Вычитание:</strong> если меньшая цифра (<code>I</code>, <code>X</code> или <code>C</code>) стоит <strong>перед большей</strong>, она вычитается из большей (<code>IV = 5 − 1 = 4</code>, <code>IX = 10 − 1 = 9</code>, <code>XL = 40</code>, <code>XC = 90</code>, <code>CD = 400</code>, <code>CM = 900</code>).</li>
            <li><strong>Ограничения повторений:</strong> знаки <strong class="hl recall">V, L, D</strong> (5, 50, 500) используются в числе <strong>не более 1 раза</strong>; остальные цифры (<code>I, X, C, M</code>) не пишутся подряд <strong>более 3 раз</strong> (4 раза подряд — ошибка).</li>
          </ul>
        </div>

        <div class="callout callout-info">
          <strong>Примеры перевода:</strong><br>
          <code>MMXXIII</code> = 1000 + 1000 + 10 + 10 + 1 + 1 + 1 = <strong>2023</strong><br>
          <code>MCMXCVIII</code> = 1000 + (1000 − 100) + (100 − 10) + 5 + 3 = <strong>1998</strong><br>
          <strong>1983</strong> = 1000 + 900 + 80 + 3 = <code>MCMLXXXIII</code>
        </div>
      `
    },
    {
      id: '2-2-positional',
      shortTitle: '2.2. Позиционные с.с.',
      title: '2.2. Позиционные системы счисления и развёрнутая форма',
      html: `
        <p>В <strong>позиционных</strong> системах счисления <strong class="recall">значение («вес») каждой цифры зависит от её места (позиции) в числе</strong>. Например, в числе <code>555</code> первая пятёрка означает 500, вторая — 50, третья — 5. Главные преимущества — простота вычислений и ограниченное число символов.</p>
        <ul>
          <li><strong>Разряд</strong> — позиция цифры в записи числа (нумеруется справа налево, начиная с <code>0</code> для целой части).</li>
          <li><strong>Основание системы счисления</strong> — <span class="recall">количество цифр (символов)</span> в её алфавите. Если основание больше <code>10</code>, к цифрам <code>0–9</code> добавляют заглавные латинские буквы (<code>A, B, C...</code>). Основание пишут в нижнем индексе: <code>13<sub>10</sub></code>, <code>15<sub>8</sub></code>, <code>1101<sub>2</sub></code>.</li>
        </ul>

        <h3>Основные позиционные системы счисления</h3>
        <table>
          <thead>
            <tr>
              <th>Система счисления</th>
              <th style="text-align:center;">Основание</th>
              <th>Алфавит (цифры)</th>
              <th>Область применения</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Двоичная</strong></td><td style="text-align:center;"><strong class="recall">2</strong></td><td><code>0, 1</code></td><td>Компьютерная техника (основная)</td></tr>
            <tr><td><strong>Восьмеричная</strong></td><td style="text-align:center;"><strong class="recall">8</strong></td><td><code>0, 1, 2, 3, 4, 5, 6, 7</code></td><td>Компьютерная техника</td></tr>
            <tr><td><strong>Десятичная</strong></td><td style="text-align:center;"><strong class="recall">10</strong></td><td><code>0, 1, 2, 3, 4, 5, 6, 7, 8, 9</code></td><td>Повседневная жизнь</td></tr>
            <tr><td><strong>Двенадцатеричная</strong></td><td style="text-align:center;"><strong class="recall">12</strong></td><td><code>0–9, A, B</code></td><td>Счёт дюжинами, время</td></tr>
            <tr><td><strong>Шестнадцатеричная</strong></td><td style="text-align:center;"><strong class="recall">16</strong></td><td><code>0–9, A, B, C, D, E, F</code></td><td>Компьютерная техника, коды цветов, адреса памяти</td></tr>
          </tbody>
        </table>

        <div class="box-green">
          <div class="box-title">Три важных свойства позиционных систем</div>
          <ol style="margin: 0; padding-left: 20px;">
            <li><strong>Основание любой системы счисления в ней самой всегда записывается как <code class="hl recall">10</code></strong> (<code>10<sub>2</sub> = 2<sub>10</sub></code>, <code>10<sub>8</sub> = 8<sub>10</sub></code>, <code>10<sub>16</sub> = 16<sub>10</sub></code>).</li>
            <li><strong>Сравнение чисел:</strong> выравнивают количество разрядов, дописывая ведущие нули слева, и сравнивают цифры слева направо.</li>
            <li><strong>Арифметика:</strong> достаточно таблиц сложения и умножения однозначных цифр (например, в троичной с.с.: <code>1 + 2 = 10<sub>3</sub></code>, <code>2 + 2 = 11<sub>3</sub></code>, <code>2 × 2 = 11<sub>3</sub></code>).</li>
          </ol>
        </div>

        <h3>Развёрнутая форма записи числа</h3>
        <div class="path-box">A<sub>q</sub> = a<sub>n−1</sub> · q<sup>n−1</sup> + a<sub>n−2</sub> · q<sup>n−2</sup> + … + a<sub>1</sub> · q<sup>1</sup> + a<sub>0</sub> · q<sup>0</sup></div>
        <ul>
          <li><code>8564<sub>10</sub> = 8·10<sup>3</sup> + 5·10<sup>2</sup> + 6·10<sup>1</sup> + 4·10<sup>0</sup></code></li>
          <li><code>5AF<sub>16</sub> = 5·16<sup>2</sup> + 10·16<sup>1</sup> + 15·16<sup>0</sup> = 1280 + 160 + 15 = 1455<sub>10</sub></code></li>
          <li><strong>Задача на нахождение основания:</strong> <code>1001<sub>n</sub> = 65<sub>10</sub></code> ⇒ <code>1·n<sup>3</sup> + 0·n<sup>2</sup> + 0·n<sup>1</sup> + 1·n<sup>0</sup> = 65</code> ⇒ <code>n<sup>3</sup> = 64</code> ⇒ <strong class="recall">n = 4</strong>.</li>
        </ul>

        <h3>Научная (экспоненциальная) форма записи</h3>
        <p>Используется для очень больших и очень малых чисел с помощью степеней <code>10</code> (в компьютере обозначается буквой <code>E</code> — <em>экспоненциал</em>):</p>
        <ul>
          <li><code>1356936892 = 1,356936892 × 10<sup>9</sup></code> (число атомов водорода во Вселенной ≈ <code>1,7 × 10<sup>77</sup></code>);</li>
          <li><code>0,3569 × 10<sup>3</sup> = 356,9</code>; <code>3569 × 10<sup>−2</sup> = 35,69</code>.</li>
        </ul>
      `
    },
    {
      id: '2-3-binary',
      shortTitle: '2.3. Двоичная с.с.',
      title: '2.3. Двоичная система счисления',
      html: `
        <p><strong>Двоичная система счисления</strong> (основание <code>2</code>, цифры <code>0</code> и <code>1</code>) — <strong>наименьшая возможная</strong> позиционная система счисления. Символы <code>0</code> и <code>1</code> называют <strong class="hl recall">битами</strong> (от англ. <em>binary digit</em> — двоичная цифра).</p>
        <p>Она лежит в основе всех компьютеров, поскольку <strong>2 состояния</strong> легко и надёжно реализуются двумя уровнями напряжения (<em>есть ток — 1, нет тока — 0</em>); реализация 10 уровней резко усложнила бы схемы и снизила скорость работы.</p>
        <div class="callout callout-pos">
          <strong>Правило комбинаций:</strong> добавление <strong>1 бита</strong> удваивает число возможных комбинаций. С помощью <code>k</code> битов можно закодировать <strong class="hl recall">2<sup>k</sup></strong> различных чисел/символов (например, <code>6</code> битов дают <code>2<sup>6</sup> = 64</code> комбинации).
        </div>

        <h3>Арифметика и первые 16 натуральных чисел</h3>
        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">Сложение и умножение в 2-ной с.с.</div>
            <ul style="margin: 0; padding-left: 18px;">
              <li><code>0 + 0 = 0</code></li>
              <li><code>0 + 1 = 1</code>, <code>1 + 0 = 1</code></li>
              <li><strong class="hl recall">1 + 1 = 10<sub>2</sub></strong> (0 пишем, 1 переносим)</li>
              <li><code>0 × 0 = 0</code>, <code>0 × 1 = 0</code>, <code>1 × 0 = 0</code></li>
              <li><code>1 × 1 = 1</code></li>
            </ul>
            <p style="margin-top: 10px; font-size: 14px;">
              <em>Примеры:</em><br>
              <code>1001<sub>2</sub> + 1101<sub>2</sub> = 10110<sub>2</sub></code><br>
              <code>1001<sub>2</sub> × 1101<sub>2</sub> = 1110101<sub>2</sub></code><br>
              <code>101<sub>2</sub> + 12<sub>10</sub> = 101<sub>2</sub> + 1100<sub>2</sub> = 10001<sub>2</sub></code>
            </p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Числа от 1 до 16</div>
            <table style="margin: 0;">
              <thead>
                <tr><th>10-ная</th><th>2-ная</th><th>10-ная</th><th>2-ная</th></tr>
              </thead>
              <tbody>
                <tr><td>1</td><td><code>1</code></td><td>9</td><td><code>1001</code></td></tr>
                <tr><td>2</td><td><code>10</code></td><td>10</td><td><code>1010</code></td></tr>
                <tr><td>3</td><td><code>11</code></td><td>11</td><td><code>1011</code></td></tr>
                <tr><td>4</td><td><code>100</code></td><td>12</td><td><code>1100</code></td></tr>
                <tr><td>5</td><td><code>101</code></td><td>13</td><td><code>1101</code></td></tr>
                <tr><td>6</td><td><code>110</code></td><td>14</td><td><code>1110</code></td></tr>
                <tr><td>7</td><td><code>111</code></td><td>15</td><td><code>1111</code></td></tr>
                <tr><td>8</td><td><code>1000</code></td><td>16</td><td><code>10000</code></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `
    },
    {
      id: '2-4-octal',
      shortTitle: '2.4. Восьмеричная с.с.',
      title: '2.4. Восьмеричная система счисления (Триады)',
      html: `
        <p><strong>Восьмеричная система счисления</strong> имеет основание <code>8</code> и использует цифры <code>0, 1, 2, 3, 4, 5, 6, 7</code>. Числа в ней (как и в двоичной) читают по цифрам: <code>10<sub>8</sub></code> — «один ноль», <code>11<sub>8</sub></code> — «один один» (не «десять» и «одиннадцать»).</p>
        <p><strong>Опорные значения:</strong> <code>8<sub>10</sub> = 10<sub>8</sub></code>, <code>16<sub>10</sub> = 20<sub>8</sub></code>, <code>24<sub>10</sub> = 30<sub>8</sub></code>, <code>32<sub>10</sub> = 40<sub>8</sub></code>, <code>64<sub>10</sub> = 100<sub>8</sub></code>, <code>128<sub>10</sub> = 200<sub>8</sub></code>, <code>512<sub>10</sub> = 1000<sub>8</sub></code>.</p>

        <h3>Таблица триад (8 = 2<sup>3</sup> ⇒ 1 восьмеричная цифра = 3 бита)</h3>
        <table>
          <thead>
            <tr>
              <th>8-ная</th>
              <th style="text-align:center;">0</th><th style="text-align:center;">1</th><th style="text-align:center;">2</th><th style="text-align:center;">3</th>
              <th style="text-align:center;">4</th><th style="text-align:center;">5</th><th style="text-align:center;">6</th><th style="text-align:center;">7</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Триада (2-ная)</strong></td>
              <td style="text-align:center;"><code>000</code></td><td style="text-align:center;"><code>001</code></td><td style="text-align:center;"><code>010</code></td><td style="text-align:center;"><code>011</code></td>
              <td style="text-align:center;"><code>100</code></td><td style="text-align:center;"><code>101</code></td><td style="text-align:center;"><code>110</code></td><td style="text-align:center;"><code>111</code></td>
            </tr>
          </tbody>
        </table>

        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">Перевод 2 → 8</span>
            <p>Разбиваем двоичное число <strong>справа налево по 3 бита</strong> (в левой группе при нехватке дописываем нули) и заменяем каждую триаду цифрой:</p>
            <p><code>1100010101111<sub>2</sub></code> = <code>001 100 010 101 111</code> = <strong class="recall">14257<sub>8</sub></strong></p>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Перевод 8 → 2</span>
            <p>Каждую восьмеричную цифру заменяем соответствующей <strong>триадой</strong> (ведущие нули в начале можно отбросить):</p>
            <p><code>62035<sub>8</sub></code> = <code>110 010 000 011 101</code> = <strong class="recall">110010000011101<sub>2</sub></strong></p>
          </div>
        </div>
      `
    },
    {
      id: '2-5-hex',
      shortTitle: '2.5. Шестнадцатеричная с.с.',
      title: '2.5. Шестнадцатеричная система счисления (Тетрады)',
      html: `
        <p><strong>Шестнадцатеричная система счисления</strong> (основание <code>16</code>) использует 10 арабских цифр <code>0–9</code> и 6 латинских букв: <strong class="recall">A = 10, B = 11, C = 12, D = 13, E = 14, F = 15</strong>.</p>
        <div class="box-purple">
          <div class="box-title">Связь с байтом (важно для тестов!)</div>
          <p style="margin: 0;">Поскольку <code>16 = 2<sup>4</sup></code>, одна шестнадцатеричная цифра кодируется <strong>4 битами (тетрадой)</strong>. Значит, в <strong>1 байте (8 бит)</strong> помещаются ровно <strong class="hl recall">две шестнадцатеричные цифры</strong> (от <code>00<sub>16</sub> = 0</code> до <code>FF<sub>16</sub> = 255</code>, всего <code>256</code> значений).</p>
        </div>

        <h3>Таблица тетрад (16 = 2<sup>4</sup>)</h3>
        <table>
          <thead>
            <tr><th>10-ная</th><th>16-ная</th><th>Тетрада</th><th>10-ная</th><th>16-ная</th><th>Тетрада</th></tr>
          </thead>
          <tbody>
            <tr><td>0</td><td><code>0</code></td><td><code>0000</code></td><td>8</td><td><code>8</code></td><td><code>1000</code></td></tr>
            <tr><td>1</td><td><code>1</code></td><td><code>0001</code></td><td>9</td><td><code>9</code></td><td><code>1001</code></td></tr>
            <tr><td>2</td><td><code>2</code></td><td><code>0010</code></td><td>10</td><td><strong><code>A</code></strong></td><td><code>1010</code></td></tr>
            <tr><td>3</td><td><code>3</code></td><td><code>0011</code></td><td>11</td><td><strong><code>B</code></strong></td><td><code>1011</code></td></tr>
            <tr><td>4</td><td><code>4</code></td><td><code>0100</code></td><td>12</td><td><strong><code>C</code></strong></td><td><code>1100</code></td></tr>
            <tr><td>5</td><td><code>5</code></td><td><code>0101</code></td><td>13</td><td><strong><code>D</code></strong></td><td><code>1101</code></td></tr>
            <tr><td>6</td><td><code>6</code></td><td><code>0110</code></td><td>14</td><td><strong><code>E</code></strong></td><td><code>1110</code></td></tr>
            <tr><td>7</td><td><code>7</code></td><td><code>0111</code></td><td>15</td><td><strong><code>F</code></strong></td><td><code>1111</code></td></tr>
          </tbody>
        </table>

        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-a">Перевод 2 → 16</span>
            <p>Разбиваем число <strong>справа налево по 4 бита</strong> (при нехватке слева дописываем нули):</p>
            <p><code>1110001001110101<sub>2</sub></code> = <code>1110 0010 0111 0101</code> = <strong class="recall">E275<sub>16</sub></strong></p>
          </div>
          <div class="compare-card">
            <span class="tag tag-b">Перевод 16 → 2</span>
            <p>Каждую цифру заменяем соответствующей <strong>тетрадой</strong>:</p>
            <p><code>4A2C<sub>16</sub></code> = <code>0100 1010 0010 1100</code> = <strong class="recall">100101000101100<sub>2</sub></strong></p>
          </div>
        </div>

        <h3>Таблица степеней 2, 8 и 16</h3>
        <figure class="diagram-figure">
          <svg viewBox="0 0 640 220" role="img" aria-label="Схема быстрого перевода двоичного числа через триады и тетрады">
            <text x="16" y="24" font-size="14" class="svg-title">Быстрый перевод: группировка битов справа налево</text>

            <!-- Row 1: Triads 2 -> 8 -->
            <text x="16" y="54" font-size="12" class="svg-muted">2 → 8 (триады по 3 бита, слева дописываем нули):</text>
            <g class="svg-node">
              <rect x="16" y="64" width="96" height="30" rx="6" class="svg-box-info"/>
              <text x="64" y="84" text-anchor="middle" font-size="14" class="svg-mono" fill="var(--semantic-info)">001</text>
              <text x="64" y="114" text-anchor="middle" font-size="15" class="svg-mono" fill="var(--text-heading)">1</text>
            </g>
            <g class="svg-node">
              <rect x="122" y="64" width="96" height="30" rx="6" class="svg-box-pos"/>
              <text x="170" y="84" text-anchor="middle" font-size="14" class="svg-mono" fill="var(--semantic-pos)">100</text>
              <text x="170" y="114" text-anchor="middle" font-size="15" class="svg-mono" fill="var(--text-heading)">4</text>
            </g>
            <g class="svg-node">
              <rect x="228" y="64" width="96" height="30" rx="6" class="svg-box-info"/>
              <text x="276" y="84" text-anchor="middle" font-size="14" class="svg-mono" fill="var(--semantic-info)">010</text>
              <text x="276" y="114" text-anchor="middle" font-size="15" class="svg-mono" fill="var(--text-heading)">2</text>
            </g>
            <g class="svg-node">
              <rect x="334" y="64" width="96" height="30" rx="6" class="svg-box-pos"/>
              <text x="382" y="84" text-anchor="middle" font-size="14" class="svg-mono" fill="var(--semantic-pos)">101</text>
              <text x="382" y="114" text-anchor="middle" font-size="15" class="svg-mono" fill="var(--text-heading)">5</text>
            </g>
            <g class="svg-node">
              <rect x="440" y="64" width="96" height="30" rx="6" class="svg-box-info"/>
              <text x="488" y="84" text-anchor="middle" font-size="14" class="svg-mono" fill="var(--semantic-info)">111</text>
              <text x="488" y="114" text-anchor="middle" font-size="15" class="svg-mono" fill="var(--text-heading)">7</text>
            </g>
            <text x="554" y="114" font-size="14" class="svg-mono" fill="var(--accent)">= 14257₈</text>

            <!-- Row 2: Tetrads 2 -> 16 -->
            <text x="16" y="148" font-size="12" class="svg-muted">2 → 16 (тетрады по 4 бита — ровно полбайта):</text>
            <g class="svg-node">
              <rect x="16" y="158" width="122" height="30" rx="6" class="svg-box-alt"/>
              <text x="77" y="178" text-anchor="middle" font-size="14" class="svg-mono" fill="var(--semantic-alt)">1110</text>
              <text x="77" y="208" text-anchor="middle" font-size="15" class="svg-mono" fill="var(--text-heading)">E (14)</text>
            </g>
            <g class="svg-node">
              <rect x="148" y="158" width="122" height="30" rx="6" class="svg-box-warn"/>
              <text x="209" y="178" text-anchor="middle" font-size="14" class="svg-mono" fill="var(--semantic-warn)">0010</text>
              <text x="209" y="208" text-anchor="middle" font-size="15" class="svg-mono" fill="var(--text-heading)">2</text>
            </g>
            <g class="svg-node">
              <rect x="280" y="158" width="122" height="30" rx="6" class="svg-box-alt"/>
              <text x="341" y="178" text-anchor="middle" font-size="14" class="svg-mono" fill="var(--semantic-alt)">0111</text>
              <text x="341" y="208" text-anchor="middle" font-size="15" class="svg-mono" fill="var(--text-heading)">7</text>
            </g>
            <g class="svg-node">
              <rect x="412" y="158" width="122" height="30" rx="6" class="svg-box-warn"/>
              <text x="473" y="178" text-anchor="middle" font-size="14" class="svg-mono" fill="var(--semantic-warn)">0101</text>
              <text x="473" y="208" text-anchor="middle" font-size="15" class="svg-mono" fill="var(--text-heading)">5</text>
            </g>
            <text x="550" y="208" font-size="14" class="svg-mono" fill="var(--accent)">= E275₁₆</text>
          </svg>
          <figcaption>Разбиение всегда ведётся справа налево: 3 бита дают одну восьмеричную цифру (8 = 2³), а 4 бита — одну шестнадцатеричную (16 = 2⁴).</figcaption>
        </figure>
        <table>
          <thead>
            <tr><th>Степень</th><th>2<sup>n</sup></th><th>8<sup>n</sup></th><th>16<sup>n</sup></th></tr>
          </thead>
          <tbody>
            <tr><td>n = 1</td><td><code>2</code> (<code>10<sub>2</sub></code>)</td><td><code>8</code> (<code>10<sub>8</sub></code>)</td><td><code>16</code> (<code>10<sub>16</sub></code>)</td></tr>
            <tr><td>n = 2</td><td><code>4</code> (<code>100<sub>2</sub></code>)</td><td><code>64</code> (<code>100<sub>8</sub></code>)</td><td><code>256</code> (<code>100<sub>16</sub></code>)</td></tr>
            <tr><td>n = 3</td><td><code>8</code> (<code>1000<sub>2</sub></code>)</td><td><code>512</code> (<code>1000<sub>8</sub></code>)</td><td><code>4096</code> (<code>1000<sub>16</sub></code>)</td></tr>
            <tr><td>n = 4</td><td><code>16</code> (<code>10000<sub>2</sub></code>)</td><td><code>4096</code> (<code>10000<sub>8</sub></code>)</td><td><code>65536</code> (<code>10000<sub>16</sub></code>)</td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: '2-6-conversions',
      shortTitle: '2.6. Переводы между с.с.',
      title: '2.6. Переход из одной системы счисления в другую',
      html: `
        <div class="grid-2">
          <div class="box-blue">
            <div class="box-title">1. Из любой с.с. в десятичную (p → 10)</div>
            <p>Записываем число в <strong>развёрнутой форме</strong> по степеням основания <code>p</code> и вычисляем сумму в десятичной системе:</p>
            <ul style="margin: 0; padding-left: 18px;">
              <li><code>1101010<sub>2</sub></code> = 1·2<sup>6</sup> + 1·2<sup>5</sup> + 0·2<sup>4</sup> + 1·2<sup>3</sup> + 0·2<sup>2</sup> + 1·2<sup>1</sup> + 0·2<sup>0</sup> = 64 + 32 + 8 + 2 = <strong class="recall">106<sub>10</sub></strong></li>
              <li><code>435<sub>7</sub></code> = 4·7<sup>2</sup> + 3·7<sup>1</sup> + 5·7<sup>0</sup> = 196 + 21 + 5 = <strong class="recall">222<sub>10</sub></strong></li>
            </ul>
          </div>
          <div class="box-green">
            <div class="box-title">2. Из десятичной в любую с.с. (10 → p)</div>
            <p>Последовательно <strong>делим число на основание p</strong> нацело, пока частное не станет равно <code>0</code>. Затем записываем остатки <strong class="hl recall">в обратном порядке (с последнего к первому)</strong>:</p>
            <ul style="margin: 0; padding-left: 18px;">
              <li><code>87<sub>10</sub> → 2</code>: остатки 1, 1, 1, 0, 1, 0, 1 (снизу вверх) ⇒ <strong class="recall">1010111<sub>2</sub></strong></li>
              <li><code>8765<sub>10</sub> → 8</code>: делим на 8 ⇒ <strong class="recall">21075<sub>8</sub></strong></li>
            </ul>
          </div>
        </div>

        <h3>3. Перевод между произвольными системами (p → q)</h3>
        <div class="flow-chain" aria-label="Схема перевода через десятичную систему">
          <span class="flow-node">Система p</span>
          <span class="flow-arrow">→</span>
          <span class="flow-node flow-node--accent">Десятичная (10)</span>
          <span class="flow-arrow">→</span>
          <span class="flow-node">Система q</span>
        </div>
        <p>Если основания <code>p</code> и <code>q</code> не являются степенями двойки (например, <code>6 → 2</code> или <code>5 → 7</code>), перевод выполняют в <strong>два шага</strong>: сначала переводят число в <strong>десятичную</strong> систему (развёрнутой формой), а затем из десятичной — в систему <code>q</code> (делением на <code>q</code>).</p>
        <div class="callout callout-warn">
          <strong>Быстрый переход <code>8 ↔ 16</code>:</strong> удобнее идти не через десятичную, а через <strong>двоичную</strong> систему (<code>8 → триады → 2 → тетрады → 16</code> и обратно).
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'В чём главное отличие позиционных систем счисления от непозиционных? Какие римские цифры нельзя повторять больше одного раза?',
      a: 'В <strong>позиционных</strong> значение («вес») цифры зависит от её позиции (разряда), в <strong>непозиционных</strong> — не зависит. В римской системе знаки <strong>V (5), L (50), D (500)</strong> используются не более 1 раза.'
    },
    {
      q: 'Как в любой позиционной системе счисления записывается её собственное основание?',
      a: 'Всегда как <strong><code>10</code></strong> (например, <code>10<sub>2</sub> = 2<sub>10</sub></code>, <code>10<sub>8</sub> = 8<sub>10</sub></code>, <code>10<sub>16</sub> = 16<sub>10</sub></code>).'
    },
    {
      q: 'Сколько различных комбинаций можно закодировать с помощью k битов? Чему равно 2<sup>6</sup>?',
      a: '<strong>2<sup>k</sup></strong> комбинаций (каждый новый бит удваивает число вариантов). Для 6 битов: <strong>2<sup>6</sup> = 64</strong>.'
    },
    {
      q: 'Как быстро перевести число из двоичной системы в восьмеричную и в шестнадцатеричную?',
      a: 'Разбить двоичную запись <strong>справа налево</strong>: для 8-ной — по <strong>3 бита (триады)</strong>, для 16-ной — по <strong>4 бита (тетрады)</strong>, при необходимости дописав нули слева.'
    },
    {
      q: 'Сколько шестнадцатеричных цифр помещается в 1 байте и какой диапазон значений они покрывают?',
      a: 'Ровно <strong>2 шестнадцатеричные цифры</strong> (по 4 бита каждая = 8 бит), от <code>00<sub>16</sub></code> (0) до <code>FF<sub>16</sub></code> (255) — всего <strong>256 значений</strong>.'
    },
    {
      q: 'Какой алгоритм применяется для перевода числа из десятичной системы в систему с основанием p, и как переводят между произвольными системами p → q?',
      a: 'Для <code>10 → p</code>: последовательно делить на <code>p</code> до частного 0 и записать остатки <strong>с последнего к первому</strong>. Для <code>p → q</code>: через промежуточную <strong>десятичную систему</strong> (<code>p → 10 → q</code>).'
    }
  ]
});
