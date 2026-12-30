
import { test, expect } from '../fixtures';

test.describe('Todo Negative Scenarios', () => {

  test('Empty todo should not be created', async ({
    todoPage
  }) => {

    await todoPage.todoInput.fill('');

    await todoPage.todoInput.press('Enter');

    await expect(todoPage.todoItems).toHaveCount(0);

  });

  test('Todo input should reject whitespace-only value', async ({
    todoPage
  }) => {

    await todoPage.todoInput.fill('   ');

    await todoPage.todoInput.press('Enter');

    await expect(todoPage.todoItems).toHaveCount(0);

  });

});
