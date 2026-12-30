
import { test, expect } from '../fixtures';

test.describe('Todo Positive Scenarios', () => {

  test('User should successfully add a todo', async ({
    todoPage
  }) => {

    await todoPage.addTodo('Buy groceries');

    await todoPage.verifyTodoVisible('Buy groceries');

  });

  test('User should successfully complete a todo', async ({
    todoPage
  }) => {

    await todoPage.addTodo('Complete Playwright framework');

    await todoPage.completeTodo(
      'Complete Playwright framework'
    );

    await todoPage.verifyTodoCompleted(
      'Complete Playwright framework'
    );

  });

});
