# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> Check added product is present in cart
- Location: tests\login.spec.ts:27:5

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - text:            
  - navigation [ref=e2]:
    - generic [ref=e3]:
      - link "PRODUCT STORE" [ref=e4] [cursor=pointer]:
        - /url: index.html
        - img [ref=e5]
        - text: PRODUCT STORE
      - list [ref=e7]:
        - listitem [ref=e8]:
          - link "Home (current)" [ref=e9] [cursor=pointer]:
            - /url: index.html
            - text: Home
            - generic [ref=e10]: (current)
        - listitem [ref=e11]:
          - link "Contact" [ref=e12] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e13]:
          - link "About us" [ref=e14] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e15]:
          - link "Cart" [ref=e16] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e17]:
          - link "Log in" [ref=e18] [cursor=pointer]:
            - /url: "#"
        - listitem
        - listitem
        - listitem [ref=e19]:
          - link "Sign up" [ref=e20] [cursor=pointer]:
            - /url: "#"
  - generic [ref=e22]:
    - generic [ref=e23]:
      - heading "Products" [level=2] [ref=e24]
      - table [ref=e26]:
        - rowgroup [ref=e27]:
          - row "Pic Title Price x" [ref=e28]:
            - columnheader "Pic" [ref=e29]
            - columnheader "Title" [ref=e30]
            - columnheader "Price" [ref=e31]
            - columnheader "x" [ref=e32]
        - rowgroup
    - generic [ref=e33]:
      - heading "Total" [level=2] [ref=e34]
      - generic:
        - generic:
          - heading [level=3]
      - button "Place Order" [ref=e35]
  - generic [ref=e37]:
    - generic [ref=e40]:
      - heading "About Us" [level=4] [ref=e41]
      - paragraph [ref=e42]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=e45]:
      - heading "Get in Touch" [level=4] [ref=e46]
      - paragraph [ref=e47]: "Address: 2390 El Camino Real"
      - paragraph [ref=e48]: "Phone: +440 123456"
      - paragraph [ref=e49]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=e53]:
      - img [ref=e54]
      - text: PRODUCT STORE
  - contentinfo [ref=e55]:
    - paragraph [ref=e56]: Copyright © Product Store
```

# Test source

```ts
  1  | import { test, expect, Page } from "@playwright/test";
  2  | 
  3  | export class CartPage {
  4  |   readonly page;
  5  |   readonly cart_items;
  6  | 
  7  |   constructor(page: Page) {
  8  |     this.page = page;
  9  |     this.cart_items = page.locator("//tbody[@id='tbodyid']//tr//td[2]");
  10 |   }
  11 | 
  12 |   async verifyProductInCart(productName: string): Promise<void> {
  13 |     console.log("verifyProductInCart started");
  14 |     const cartItems = await this.cart_items.all();
  15 |     let productFound = false;
  16 |     for (const item of cartItems) {
  17 |       const text = (await item.innerText()).trim();
  18 |       if (text === productName) {
  19 |         productFound = true;
  20 |         console.log(text);
  21 |         break;
  22 |       }
  23 |     }
  24 |     console.log(productFound);
> 25 |     expect(productFound).toBeTruthy();
     |                          ^ Error: expect(received).toBeTruthy()
  26 |   }
  27 | }
  28 | 
```