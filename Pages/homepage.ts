import { test, expect, Page } from "@playwright/test";

export class HomePage {
  readonly page;
  readonly product_list;
  readonly add_to_cart_button;
  readonly cart_link;

  constructor(page: Page) {
    this.page = page;
    this.product_list = page.locator(".card-title a");
    this.add_to_cart_button = page.locator('a:has-text("Add to cart")');
    this.cart_link = page.locator('[id="cartur"]');
  }

  // async addProductToCart(productName: string): Promise<void> {
  //   const productLocator = this.product_list.filter({ hasText: productName });
  //   await productLocator.click();
  //   await this.add_to_cart_button.click();
  //   this.page.on("dialog", async (dialog) => {
  //     await dialog.accept();
  //   });
  // }

  async addProductToCart(productName: string): Promise<void> {
    const productList = await this.product_list.all(); //Get an array of all the products on the home page using the locator which we have defined in the constructor. and convert it to an array using the $$ method. and stored it in a variable called productList.
    for (const product of productList) {
      const text = (await product.innerText()).trim(); // Use innerText() instead of textContent() and trim whitespace
      if (productName === text) {
        console.log(text);
        await product.click();
        break;
      }
    }
    await this.add_to_cart_button.click();
    this.page.on("dialog", async (dialog) => {
      await dialog.accept();
    });
  }

  async navigateToCart(): Promise<void> {
    await this.cart_link.click();
  }
}
