import { test, expect } from "@playwright/test";
import { LandingPage } from "../Pages/landingpage";
import { LoginPage } from "../Pages/login";
import { HomePage } from "../Pages/homepage";
import { CartPage } from "../Pages/cartpage";

test("Login test", async ({ page }) => {
  const landingPage = new LandingPage(page);
  await landingPage.navigateToLoginPage();

  const login = new LoginPage(page);
  await login.login("pavanol", "test@123");
});

test("Add to cart test", async ({ page }) => {
  const landingPage = new LandingPage(page);
  await landingPage.navigateToLoginPage();

  const login = new LoginPage(page);
  await login.login("pavanol", "test@123");

  const homePage = new HomePage(page);
  await homePage.addProductToCart("Nexus 6");
  await homePage.navigateToCart();
});

test("Check added product is present in cart", async ({ page }) => {
  const landingPage = new LandingPage(page);
  await landingPage.navigateToLoginPage();

  const login = new LoginPage(page);
  await login.login("pavanol", "test@123");

  const homePage = new HomePage(page);
  await homePage.addProductToCart("Nokia lumia 1520");
  await homePage.navigateToCart();

  const cartPage = new CartPage(page);
  await cartPage.verifyProductInCart("Nokia lumia 1520");
});
