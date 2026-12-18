# Лабораторна робота № 8 — варіант 6

Кожан Віталій Васильович, 4 курс, спеціальність 121 «Інженерія програмного забезпечення».

Swag Labs: компонент кошика в шапці (лічильник, перехід, Reset App State).
Рефакторинг лабораторних № 6 і № 7: Page Object Model, компоненти, фікстури,
storageState і відтворювані дані Faker.

## Запуск на Windows у PowerShell (VS Code)

Відкрийте папку `qa-automation-lab8` (ту, де package.json).

```powershell
npm install
npx playwright install chromium
npm run measure
npm run typecheck
npx playwright test --list
npx playwright test --workers=4 --repeat-each=5
npx playwright show-report
```

Очікуваний обсяг: 13 основних сценаріїв × 5 повторень = 65 перевірок,
плюс 1 підготовчий тест setup (66 тестів разом за відсутності збоїв).
Це розрахунок запланованих запусків, не підтверджений результат прогону.

Лише варіант 6 (три сценарії, setup запуститься автоматично):

```powershell
npx playwright test cart-header.spec.ts --headed
```

Якщо порт 9323 зайнятий:

```powershell
npx playwright show-report --port 9324
```

У разі потреби перевірте трасування: `npx playwright show-report`, відкрийте
невдалий тест і Trace. Файли .auth, test-results, playwright-report не комітьте.

## Лабораторна № 7 (додаткова конфігурація)

Оригінальний стенд №7 — The Internet, а не Swag Labs. Його 17 сценаріїв
рефакторинговано в `tests/lab7` і винесено в незалежну конфігурацію.
У ній не використовується сесія Swag Labs.

```powershell
npm run test:lab7
npm run test:lab7:stable
npx playwright show-report playwright-report-lab7 --port 9325
```

Тест iframe зберігає початкову вимогу редагування; якщо редактор на
зовнішньому стенді став read-only, тест чесно повідомить про дефект.
Тести лабораторної №6 з навмисною помилкою (діагностика trace)
та штучними паузами залишено лише в `baseline/lab6` для вимірювань.
Сценарій повільного входу відтворено з автоматичним очікуванням.

## Скріншоти до звіту

1. Вивід `npm run measure` із порівнянням до та після.
2. Дерево проєкту у VS Code (папки tests/pages, components, fixtures, data).
3. Термінал із результатом `npx playwright test --workers=4 --repeat-each=5`.
4. HTML-звіт: розгорніть cart-header.spec.ts та три сценарії.
5. За бажанням — результати додаткового стенда лабораторної №7.

Зробіть скріншоти після виконання команд на власному ПК; у Word позначені місця.
Посилання на власний GitHub-репозиторій додайте на останніх сторінках звіту.
