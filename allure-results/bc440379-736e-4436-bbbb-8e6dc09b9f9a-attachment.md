# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> Login test
- Location: tests\login.spec.ts:7:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('#nameofuser')
Expected substring: "Welcome pavanol"
Received string:    ""

Call log:
  - Expect "soft toContainText" with timeout 5000ms
  - waiting for locator('#nameofuser')
    2 × locator resolved to <a href="#" id="nameofuser" class="nav-link"></a>
      - unexpected value ""
    - waiting for" https://www.demoblaze.com/" navigation to finish...
    - navigated to "https://www.demoblaze.com/"
    4 × locator resolved to <a href="#" id="nameofuser" class="nav-link"></a>
      - unexpected value ""

```

```yaml
- navigation:
  - link "PRODUCT STORE":
    - /url: index.html
    - img
    - text: PRODUCT STORE
  - list:
    - listitem:
      - link "Home (current)":
        - /url: index.html
    - listitem:
      - link "Contact":
        - /url: "#"
    - listitem:
      - link "About us":
        - /url: "#"
    - listitem:
      - link "Cart":
        - /url: cart.html
    - listitem:
      - link "Log in":
        - /url: "#"
    - listitem
    - listitem
    - listitem:
      - link "Sign up":
        - /url: "#"
  - list:
    - listitem
    - listitem
    - listitem
  - img "First slide"
  - button "Previous"
  - button "Next"
- link "CATEGORIES":
  - /url: ""
- link "Phones":
  - /url: "#"
- link "Laptops":
  - /url: "#"
- link "Monitors":
  - /url: "#"
- list:
  - listitem:
    - button "Previous"
  - listitem:
    - button "Next"
- heading "About Us" [level=4]
- paragraph: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
- heading "Get in Touch" [level=4]
- paragraph: "Address: 2390 El Camino Real"
- paragraph: "Phone: +440 123456"
- paragraph: "Email: demo@blazemeter.com"
- heading "PRODUCT STORE" [level=4]:
  - img
  - text: PRODUCT STORE
- contentinfo:
  - paragraph: Copyright © Product Store
```

# Test source

```ts
  1  | import { test, expect, Page } from "@playwright/test";
  2  | 
  3  | export class LoginPage {
  4  |   //Here we are defining the locators for the login page and also the method to perform the login action.
  5  |   readonly page;
  6  |   readonly login_link;
  7  |   readonly username_textbox;
  8  |   readonly password_textbox;
  9  |   readonly login_button;
  10 |   readonly welcome_user_text;
  11 | 
  12 |   constructor(page: Page) {
  13 |     this.page = page;
  14 |     //this.login_link = page.locator("a#login");
  15 |     //this.login_link = page.locator("#login");
  16 |     //this.login_link = page.locator("id=login");
  17 |     //this.login_link = page,locator('[id="login"]');
  18 |     //this.login_link = page.locator('a[id="login"]');
  19 |     //this.login_link = page.locator('//a[@id="login"]');
  20 | 
  21 |     // Here we accessing the elements using the locator.
  22 | 
  23 |     this.login_link = page.locator('a:has-text("Log in")');
  24 |     this.username_textbox = page.locator('[id="loginusername"]');
  25 |     this.password_textbox = page.locator('[id="loginpassword"]');
  26 |     this.login_button = page.locator('button:has-text("Log in")');
  27 |     this.welcome_user_text = page.locator("#nameofuser");
  28 |   }
  29 | 
  30 |   async login(username: string, password: string) {
  31 |     // Here we are performing the login action by using the locators which we have defined in the constructor.
  32 |     await this.login_link.click();
  33 |     await this.username_textbox.fill(username);
  34 |     await this.password_textbox.fill(password);
  35 |     await this.login_button.click();
  36 |     // await expect(
  37 |     //   this.page.getByRole("link", { name: "Welcome pavanol" }),
  38 |     // ).toBeVisible();
> 39 |     await expect.soft(this.welcome_user_text).toContainText("Welcome pavanol");
     |                                               ^ Error: expect(locator).toContainText(expected) failed
  40 |   }
  41 | }
  42 | 
```