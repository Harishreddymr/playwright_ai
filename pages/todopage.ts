
import { Page, Locator, expect } from '@playwright/test';

export class TodoPage {

  readonly page: Page;
  readonly todoInput: Locator;
  readonly todoItems: Locator;

  constructor(page: Page) {

    this.page = page;

    this.todoInput = page.getByPlaceholder(
      'What needs to be done?'
    );

    this.todoItems = page.locator('.todo-list li');
  }

  async navigate() {
    await this.page.goto('https://demo.playwright.dev/todomvc/');

  }

  async addTodo(todo: string) {

    await this.todoInput.fill(todo);

    await this.todoInput.press('Enter');
  }

  async verifyTodoVisible(todo: string) {

    await expect(
      this.page.getByText(todo, { exact: true })
    ).toBeVisible();
  }

  async completeTodo(todo: string) {

    const todoItem = this.todoItems.filter({
      hasText: todo
    });

    await todoItem
      .getByRole('checkbox', { name: 'Toggle Todo' })
      .press('Space');
  }

  async verifyTodoCompleted(todo: string) {

    const todoItem = this.todoItems.filter({
      hasText: todo
    });

    await expect(todoItem).toHaveClass(/completed/);
  }
}
