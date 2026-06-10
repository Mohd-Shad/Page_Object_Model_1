import { Page } from "@playwright/test";

export class LandingPage {
  readonly page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToLoginPage(): Promise<void> {
    await this.page.goto("https://www.demoblaze.com/");
  }
}
