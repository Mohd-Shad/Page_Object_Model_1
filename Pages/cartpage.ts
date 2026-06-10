import { test, expect, Page } from "@playwright/test";

export class CartPage {
  readonly page;
  readonly cart_items;

  constructor(page: Page) {
    this.page = page;
    this.cart_items = page.locator("//tbody[@id='tbodyid']//tr//td[2]");
  }

  async verifyProductInCart(productName: string): Promise<void> {
    console.log("verifyProductInCart started");
    const cartItems = await this.cart_items.all();
    let productFound = false;
    for (const item of cartItems) {
      const text = (await item.innerText()).trim();
      if (text === productName) {
        productFound = true;
        console.log(text);
        break;
      }
    }
    console.log(productFound);
    expect(productFound).toBeTruthy();
  }
}
