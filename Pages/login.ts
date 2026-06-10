import { test, expect, Page } from "@playwright/test";

export class LoginPage {
  readonly page;
  readonly login_link;
  readonly username_textbox;
  readonly password_textbox;
  readonly login_button;
  readonly welcome_user_text;

  constructor(page: Page) {
    this.page = page;
    this.login_link = page.locator('a:has-text("Log in")');
    this.username_textbox = page.locator('[id="loginusername"]');
    this.password_textbox = page.locator('[id="loginpassword"]');
    this.login_button = page.locator('button:has-text("Log in")');
    this.welcome_user_text = page.locator("#nameofuser");
  }

  async login(username: string, password: string) {
    await this.login_link.click();
    await this.username_textbox.fill(username);
    await this.password_textbox.fill(password);
    await this.login_button.click();
    await expect.soft(this.welcome_user_text).toContainText("Welcome pavanol");
  }
}
