import { test as base, expect } from '@playwright/test';
import { TodoPage } from '../pages/todopage';
import { LoginPage } from '../pages/loginpage';

type MyFixtures = {
  todoPage: TodoPage;
  loginPage: LoginPage;
};

export const test = base.extend<MyFixtures>({
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.navigate();
    await use(todoPage);
  },
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await use(loginPage);
  }
});

export { expect };
