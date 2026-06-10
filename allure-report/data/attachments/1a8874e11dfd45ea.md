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
  - text:            X 
  - navigation [ref=e2]:
    - generic [ref=e3]:
      - link "PRODUCT STORE" [ref=e4]:
        - /url: index.html
        - img [ref=e5]
        - text: PRODUCT STORE
      - list [ref=e7]:
        - listitem [ref=e8]:
          - link "Home (current)" [ref=e9]:
            - /url: index.html
            - text: Home
            - generic [ref=e10]: (current)
        - listitem [ref=e11]:
          - link "Contact" [ref=e12]:
            - /url: "#"
        - listitem [ref=e13]:
          - link "About us" [ref=e14]:
            - /url: "#"
        - listitem [ref=e15]:
          - link "Cart" [ref=e16]:
            - /url: "#"
        - listitem
        - listitem [ref=e17]:
          - link "Log out" [ref=e18]:
            - /url: "#"
        - listitem [ref=e19]:
          - link "Welcome pavanol" [ref=e20]:
            - /url: "#"
        - listitem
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
        - rowgroup [ref=e33]:
          - row "Iphone 6 32gb 790 Delete" [ref=e34]:
            - cell [ref=e35]:
              - img [ref=e36]
            - cell "Iphone 6 32gb" [ref=e37]
            - cell "790" [ref=e38]
            - cell "Delete" [ref=e39]:
              - link "Delete" [ref=e40]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e41]:
            - cell [ref=e42]:
              - img [ref=e43]
            - cell "Iphone 6 32gb" [ref=e44]
            - cell "790" [ref=e45]
            - cell "Delete" [ref=e46]:
              - link "Delete" [ref=e47]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e48]:
            - cell [ref=e49]:
              - img [ref=e50]
            - cell "Iphone 6 32gb" [ref=e51]
            - cell "790" [ref=e52]
            - cell "Delete" [ref=e53]:
              - link "Delete" [ref=e54]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e55]:
            - cell [ref=e56]:
              - img [ref=e57]
            - cell "Iphone 6 32gb" [ref=e58]
            - cell "790" [ref=e59]
            - cell "Delete" [ref=e60]:
              - link "Delete" [ref=e61]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e62]:
            - cell [ref=e63]:
              - img [ref=e64]
            - cell "Iphone 6 32gb" [ref=e65]
            - cell "790" [ref=e66]
            - cell "Delete" [ref=e67]:
              - link "Delete" [ref=e68]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e69]:
            - cell [ref=e70]:
              - img [ref=e71]
            - cell "Iphone 6 32gb" [ref=e72]
            - cell "790" [ref=e73]
            - cell "Delete" [ref=e74]:
              - link "Delete" [ref=e75]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e76]:
            - cell [ref=e77]:
              - img [ref=e78]
            - cell "Iphone 6 32gb" [ref=e79]
            - cell "790" [ref=e80]
            - cell "Delete" [ref=e81]:
              - link "Delete" [ref=e82]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e83]:
            - cell [ref=e84]:
              - img [ref=e85]
            - cell "Iphone 6 32gb" [ref=e86]
            - cell "790" [ref=e87]
            - cell "Delete" [ref=e88]:
              - link "Delete" [ref=e89]:
                - /url: "#"
    - generic [ref=e90]:
      - heading "Total" [level=2] [ref=e91]
      - heading "6320" [level=3] [ref=e94]
      - button "Place Order" [ref=e95]
  - generic [ref=e97]:
    - generic [ref=e100]:
      - heading "About Us" [level=4] [ref=e101]
      - paragraph [ref=e102]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=e105]:
      - heading "Get in Touch" [level=4] [ref=e106]
      - paragraph [ref=e107]: "Address: 2390 El Camino Real"
      - paragraph [ref=e108]: "Phone: +440 123456"
      - paragraph [ref=e109]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=e113]:
      - img [ref=e114]
      - text: PRODUCT STORE
  - contentinfo [ref=e115]:
    - paragraph [ref=e116]: Copyright © Product Store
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