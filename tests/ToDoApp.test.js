import { test, expect } from '@playwright/test';

test.use({ headless: false }); 

test('Add a new task to the To-Do App', async ({ page }) => {
  await page.goto('https://bug-test-swart.vercel.app/');

  await page.getByRole('textbox', { name: 'Task description' }).fill('Test TO DO APP');
  await page.locator('form').getByRole('combobox').selectOption('Personal');
  await page.getByRole('radio', { name: 'Low' }).check();
  await page.locator('div').filter({ hasText: /^Due Date$/ }).getByRole('textbox').click();
  await page.getByRole('option', { name: 'Choose Sunday, November 16th,' }).click();
  await page.getByRole('button', { name: 'Add Task' }).click();

  await expect(page.getByText('Test TO DO APP')).toBeVisible(); 
});

// 🔹 Edit Task Test
test('Edit an existing task in the To-Do App', async ({ page }) => {
  await page.goto('https://bug-test-swart.vercel.app/');

  // Add a task first 
  await page.getByRole('textbox', { name: 'Task description' }).fill('Task to Edit');
  await page.locator('form').getByRole('combobox').selectOption('Work');
  await page.getByRole('radio', { name: 'Medium' }).check();
  await page.getByRole('button', { name: 'Add Task' }).click();

  // Edit the task
  await page.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('list').getByRole('combobox').selectOption('Shopping');
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByText('Task to Edit')).toBeVisible(); 

});

test('Delete a task from the To-Do App', async ({ page }) => {
  await page.goto('https://bug-test-swart.vercel.app/');

  // Add a task first (setup)
  await page.getByRole('textbox', { name: 'Task description' }).fill('Task to Delete');
  await page.locator('form').getByRole('combobox').selectOption('Other');
  await page.getByRole('radio', { name: 'High' }).check();
  await page.getByRole('button', { name: 'Add Task' }).click();

  // Delete the task
  await page.getByRole('button', { name: 'Delete' }).click();

});