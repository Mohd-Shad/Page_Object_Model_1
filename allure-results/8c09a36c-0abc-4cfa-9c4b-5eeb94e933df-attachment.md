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
          - row "Iphone 6 32gb 790 Delete" [ref=e90]:
            - cell [ref=e91]:
              - img [ref=e92]
            - cell "Iphone 6 32gb" [ref=e93]
            - cell "790" [ref=e94]
            - cell "Delete" [ref=e95]:
              - link "Delete" [ref=e96]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e97]:
            - cell [ref=e98]:
              - img [ref=e99]
            - cell "Iphone 6 32gb" [ref=e100]
            - cell "790" [ref=e101]
            - cell "Delete" [ref=e102]:
              - link "Delete" [ref=e103]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e104]:
            - cell [ref=e105]:
              - img [ref=e106]
            - cell "Iphone 6 32gb" [ref=e107]
            - cell "790" [ref=e108]
            - cell "Delete" [ref=e109]:
              - link "Delete" [ref=e110]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e111]:
            - cell [ref=e112]:
              - img [ref=e113]
            - cell "Iphone 6 32gb" [ref=e114]
            - cell "790" [ref=e115]
            - cell "Delete" [ref=e116]:
              - link "Delete" [ref=e117]:
                - /url: "#"
          - row "Sony vaio i5 790 Delete" [ref=e118]:
            - cell [ref=e119]:
              - img [ref=e120]
            - cell "Sony vaio i5" [ref=e121]
            - cell "790" [ref=e122]
            - cell "Delete" [ref=e123]:
              - link "Delete" [ref=e124]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e125]:
            - cell [ref=e126]:
              - img [ref=e127]
            - cell "Iphone 6 32gb" [ref=e128]
            - cell "790" [ref=e129]
            - cell "Delete" [ref=e130]:
              - link "Delete" [ref=e131]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e132]:
            - cell [ref=e133]:
              - img [ref=e134]
            - cell "Iphone 6 32gb" [ref=e135]
            - cell "790" [ref=e136]
            - cell "Delete" [ref=e137]:
              - link "Delete" [ref=e138]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e139]:
            - cell [ref=e140]:
              - img [ref=e141]
            - cell "Iphone 6 32gb" [ref=e142]
            - cell "790" [ref=e143]
            - cell "Delete" [ref=e144]:
              - link "Delete" [ref=e145]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e146]:
            - cell [ref=e147]:
              - img [ref=e148]
            - cell "Iphone 6 32gb" [ref=e149]
            - cell "790" [ref=e150]
            - cell "Delete" [ref=e151]:
              - link "Delete" [ref=e152]:
                - /url: "#"
          - row "Nexus 6 650 Delete" [ref=e153]:
            - cell [ref=e154]:
              - img [ref=e155]
            - cell "Nexus 6" [ref=e156]
            - cell "650" [ref=e157]
            - cell "Delete" [ref=e158]:
              - link "Delete" [ref=e159]:
                - /url: "#"
          - row "Sony vaio i5 790 Delete" [ref=e160]:
            - cell [ref=e161]:
              - img [ref=e162]
            - cell "Sony vaio i5" [ref=e163]
            - cell "790" [ref=e164]
            - cell "Delete" [ref=e165]:
              - link "Delete" [ref=e166]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e167]:
            - cell [ref=e168]:
              - img [ref=e169]
            - cell "Iphone 6 32gb" [ref=e170]
            - cell "790" [ref=e171]
            - cell "Delete" [ref=e172]:
              - link "Delete" [ref=e173]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e174]:
            - cell [ref=e175]:
              - img [ref=e176]
            - cell "Iphone 6 32gb" [ref=e177]
            - cell "790" [ref=e178]
            - cell "Delete" [ref=e179]:
              - link "Delete" [ref=e180]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e181]:
            - cell [ref=e182]:
              - img [ref=e183]
            - cell "Iphone 6 32gb" [ref=e184]
            - cell "790" [ref=e185]
            - cell "Delete" [ref=e186]:
              - link "Delete" [ref=e187]:
                - /url: "#"
          - row "Sony vaio i5 790 Delete" [ref=e188]:
            - cell [ref=e189]:
              - img [ref=e190]
            - cell "Sony vaio i5" [ref=e191]
            - cell "790" [ref=e192]
            - cell "Delete" [ref=e193]:
              - link "Delete" [ref=e194]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e195]:
            - cell [ref=e196]:
              - img [ref=e197]
            - cell "Iphone 6 32gb" [ref=e198]
            - cell "790" [ref=e199]
            - cell "Delete" [ref=e200]:
              - link "Delete" [ref=e201]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e202]:
            - cell [ref=e203]:
              - img [ref=e204]
            - cell "Iphone 6 32gb" [ref=e205]
            - cell "790" [ref=e206]
            - cell "Delete" [ref=e207]:
              - link "Delete" [ref=e208]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e209]:
            - cell [ref=e210]:
              - img [ref=e211]
            - cell "Iphone 6 32gb" [ref=e212]
            - cell "790" [ref=e213]
            - cell "Delete" [ref=e214]:
              - link "Delete" [ref=e215]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e216]:
            - cell [ref=e217]:
              - img [ref=e218]
            - cell "Iphone 6 32gb" [ref=e219]
            - cell "790" [ref=e220]
            - cell "Delete" [ref=e221]:
              - link "Delete" [ref=e222]:
                - /url: "#"
    - generic [ref=e223]:
      - heading "Total" [level=2] [ref=e224]
      - heading "21190" [level=3] [ref=e227]
      - button "Place Order" [ref=e228]
  - generic [ref=e230]:
    - generic [ref=e233]:
      - heading "About Us" [level=4] [ref=e234]
      - paragraph [ref=e235]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=e238]:
      - heading "Get in Touch" [level=4] [ref=e239]
      - paragraph [ref=e240]: "Address: 2390 El Camino Real"
      - paragraph [ref=e241]: "Phone: +440 123456"
      - paragraph [ref=e242]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=e246]:
      - img [ref=e247]
      - text: PRODUCT STORE
  - contentinfo [ref=e248]:
    - paragraph [ref=e249]: Copyright © Product Store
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