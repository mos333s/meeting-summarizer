import { test, expect } from '@playwright/test';

test('happy path: analyzes transcript and displays summary and tasks', async ({ page }) => {
  await page.route('**/meetings/analyze', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        title: 'Синхронизация команды',
        summary: 'Обсудили план релиза и распределили задачи.',
        keyPoints: ['Релиз в пятницу'],
        actionItems: [
          {
            task: 'Настроить CI/CD',
            assignee: 'Иван',
            deadline: 'Четверг',
            priority: 'high',
          },
        ],
      }),
    });
  });

  await page.goto('/');

  await page.getByRole('textbox').fill('Иван: Настрою CI/CD до четверга, релиз в пятницу.');
  await page.getByRole('button', { name: /анализ/i }).click();

  await expect(page.getByText('Результат')).toBeVisible();
  await expect(page.getByText('Синхронизация команды')).toBeVisible();
  await expect(page.getByText('Настроить CI/CD')).toBeVisible();
  await expect(page.getByText('Высокий')).toBeVisible();
});
