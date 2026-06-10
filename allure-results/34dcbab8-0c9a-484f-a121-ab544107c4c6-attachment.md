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
  - text:             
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
        - listitem
        - listitem [ref=e17]:
          - link "Log out" [ref=e18] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e19]:
          - link "Welcome pavanol" [ref=e20] [cursor=pointer]:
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
              - link "Delete" [ref=e40] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e41]:
            - cell [ref=e42]:
              - img [ref=e43]
            - cell "Iphone 6 32gb" [ref=e44]
            - cell "790" [ref=e45]
            - cell "Delete" [ref=e46]:
              - link "Delete" [ref=e47] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e48]:
            - cell [ref=e49]:
              - img [ref=e50]
            - cell "Iphone 6 32gb" [ref=e51]
            - cell "790" [ref=e52]
            - cell "Delete" [ref=e53]:
              - link "Delete" [ref=e54] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e55]:
            - cell [ref=e56]:
              - img [ref=e57]
            - cell "Iphone 6 32gb" [ref=e58]
            - cell "790" [ref=e59]
            - cell "Delete" [ref=e60]:
              - link "Delete" [ref=e61] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e62]:
            - cell [ref=e63]:
              - img [ref=e64]
            - cell "Iphone 6 32gb" [ref=e65]
            - cell "790" [ref=e66]
            - cell "Delete" [ref=e67]:
              - link "Delete" [ref=e68] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e69]:
            - cell [ref=e70]:
              - img [ref=e71]
            - cell "Iphone 6 32gb" [ref=e72]
            - cell "790" [ref=e73]
            - cell "Delete" [ref=e74]:
              - link "Delete" [ref=e75] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e76]:
            - cell [ref=e77]:
              - img [ref=e78]
            - cell "Iphone 6 32gb" [ref=e79]
            - cell "790" [ref=e80]
            - cell "Delete" [ref=e81]:
              - link "Delete" [ref=e82] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e83]:
            - cell [ref=e84]:
              - img [ref=e85]
            - cell "Iphone 6 32gb" [ref=e86]
            - cell "790" [ref=e87]
            - cell "Delete" [ref=e88]:
              - link "Delete" [ref=e89] [cursor=pointer]:
                - /url: "#"
          - row "Sony vaio i5 790 Delete" [ref=e90]:
            - cell [ref=e91]:
              - img [ref=e92]
            - cell "Sony vaio i5" [ref=e93]
            - cell "790" [ref=e94]
            - cell "Delete" [ref=e95]:
              - link "Delete" [ref=e96] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e97]:
            - cell [ref=e98]:
              - img [ref=e99]
            - cell "Iphone 6 32gb" [ref=e100]
            - cell "790" [ref=e101]
            - cell "Delete" [ref=e102]:
              - link "Delete" [ref=e103] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e104]:
            - cell [ref=e105]:
              - img [ref=e106]
            - cell "Iphone 6 32gb" [ref=e107]
            - cell "790" [ref=e108]
            - cell "Delete" [ref=e109]:
              - link "Delete" [ref=e110] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e111]:
            - cell [ref=e112]:
              - img [ref=e113]
            - cell "Iphone 6 32gb" [ref=e114]
            - cell "790" [ref=e115]
            - cell "Delete" [ref=e116]:
              - link "Delete" [ref=e117] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e118]:
            - cell [ref=e119]:
              - img [ref=e120]
            - cell "Iphone 6 32gb" [ref=e121]
            - cell "790" [ref=e122]
            - cell "Delete" [ref=e123]:
              - link "Delete" [ref=e124] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e125]:
            - cell [ref=e126]:
              - img [ref=e127]
            - cell "Iphone 6 32gb" [ref=e128]
            - cell "790" [ref=e129]
            - cell "Delete" [ref=e130]:
              - link "Delete" [ref=e131] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e132]:
            - cell [ref=e133]:
              - img [ref=e134]
            - cell "Iphone 6 32gb" [ref=e135]
            - cell "790" [ref=e136]
            - cell "Delete" [ref=e137]:
              - link "Delete" [ref=e138] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e139]:
            - cell [ref=e140]:
              - img [ref=e141]
            - cell "Iphone 6 32gb" [ref=e142]
            - cell "790" [ref=e143]
            - cell "Delete" [ref=e144]:
              - link "Delete" [ref=e145] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e146]:
            - cell [ref=e147]:
              - img [ref=e148]
            - cell "Iphone 6 32gb" [ref=e149]
            - cell "790" [ref=e150]
            - cell "Delete" [ref=e151]:
              - link "Delete" [ref=e152] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e153]:
            - cell [ref=e154]:
              - img [ref=e155]
            - cell "Iphone 6 32gb" [ref=e156]
            - cell "790" [ref=e157]
            - cell "Delete" [ref=e158]:
              - link "Delete" [ref=e159] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e160]:
            - cell [ref=e161]:
              - img [ref=e162]
            - cell "Iphone 6 32gb" [ref=e163]
            - cell "790" [ref=e164]
            - cell "Delete" [ref=e165]:
              - link "Delete" [ref=e166] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e167]:
            - cell [ref=e168]:
              - img [ref=e169]
            - cell "Iphone 6 32gb" [ref=e170]
            - cell "790" [ref=e171]
            - cell "Delete" [ref=e172]:
              - link "Delete" [ref=e173] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e174]:
            - cell [ref=e175]:
              - img [ref=e176]
            - cell "Iphone 6 32gb" [ref=e177]
            - cell "790" [ref=e178]
            - cell "Delete" [ref=e179]:
              - link "Delete" [ref=e180] [cursor=pointer]:
                - /url: "#"
          - row "Nexus 6 650 Delete" [ref=e181]:
            - cell [ref=e182]:
              - img [ref=e183]
            - cell "Nexus 6" [ref=e184]
            - cell "650" [ref=e185]
            - cell "Delete" [ref=e186]:
              - link "Delete" [ref=e187] [cursor=pointer]:
                - /url: "#"
          - row "Sony vaio i5 790 Delete" [ref=e188]:
            - cell [ref=e189]:
              - img [ref=e190]
            - cell "Sony vaio i5" [ref=e191]
            - cell "790" [ref=e192]
            - cell "Delete" [ref=e193]:
              - link "Delete" [ref=e194] [cursor=pointer]:
                - /url: "#"
          - row "Sony vaio i5 790 Delete" [ref=e195]:
            - cell [ref=e196]:
              - img [ref=e197]
            - cell "Sony vaio i5" [ref=e198]
            - cell "790" [ref=e199]
            - cell "Delete" [ref=e200]:
              - link "Delete" [ref=e201] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e202]:
            - cell [ref=e203]:
              - img [ref=e204]
            - cell "Iphone 6 32gb" [ref=e205]
            - cell "790" [ref=e206]
            - cell "Delete" [ref=e207]:
              - link "Delete" [ref=e208] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e209]:
            - cell [ref=e210]:
              - img [ref=e211]
            - cell "Iphone 6 32gb" [ref=e212]
            - cell "790" [ref=e213]
            - cell "Delete" [ref=e214]:
              - link "Delete" [ref=e215] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e216]:
            - cell [ref=e217]:
              - img [ref=e218]
            - cell "Iphone 6 32gb" [ref=e219]
            - cell "790" [ref=e220]
            - cell "Delete" [ref=e221]:
              - link "Delete" [ref=e222] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e223]:
            - cell [ref=e224]:
              - img [ref=e225]
            - cell "Iphone 6 32gb" [ref=e226]
            - cell "790" [ref=e227]
            - cell "Delete" [ref=e228]:
              - link "Delete" [ref=e229] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e230]:
            - cell [ref=e231]:
              - img [ref=e232]
            - cell "Iphone 6 32gb" [ref=e233]
            - cell "790" [ref=e234]
            - cell "Delete" [ref=e235]:
              - link "Delete" [ref=e236] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e237]:
            - cell [ref=e238]:
              - img [ref=e239]
            - cell "Iphone 6 32gb" [ref=e240]
            - cell "790" [ref=e241]
            - cell "Delete" [ref=e242]:
              - link "Delete" [ref=e243] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e244]:
            - cell [ref=e245]:
              - img [ref=e246]
            - cell "Iphone 6 32gb" [ref=e247]
            - cell "790" [ref=e248]
            - cell "Delete" [ref=e249]:
              - link "Delete" [ref=e250] [cursor=pointer]:
                - /url: "#"
          - row "Nokia lumia 1520 820 Delete" [ref=e251]:
            - cell [ref=e252]:
              - img [ref=e253]
            - cell "Nokia lumia 1520" [ref=e254]
            - cell "820" [ref=e255]
            - cell "Delete" [ref=e256]:
              - link "Delete" [ref=e257] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e258]:
            - cell [ref=e259]:
              - img [ref=e260]
            - cell "Iphone 6 32gb" [ref=e261]
            - cell "790" [ref=e262]
            - cell "Delete" [ref=e263]:
              - link "Delete" [ref=e264] [cursor=pointer]:
                - /url: "#"
          - row "Nexus 6 650 Delete" [ref=e265]:
            - cell [ref=e266]:
              - img [ref=e267]
            - cell "Nexus 6" [ref=e268]
            - cell "650" [ref=e269]
            - cell "Delete" [ref=e270]:
              - link "Delete" [ref=e271] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e272]:
            - cell [ref=e273]:
              - img [ref=e274]
            - cell "Iphone 6 32gb" [ref=e275]
            - cell "790" [ref=e276]
            - cell "Delete" [ref=e277]:
              - link "Delete" [ref=e278] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e279]:
            - cell [ref=e280]:
              - img [ref=e281]
            - cell "Iphone 6 32gb" [ref=e282]
            - cell "790" [ref=e283]
            - cell "Delete" [ref=e284]:
              - link "Delete" [ref=e285] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e286]:
            - cell [ref=e287]:
              - img [ref=e288]
            - cell "Iphone 6 32gb" [ref=e289]
            - cell "790" [ref=e290]
            - cell "Delete" [ref=e291]:
              - link "Delete" [ref=e292] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e293]:
            - cell [ref=e294]:
              - img [ref=e295]
            - cell "Iphone 6 32gb" [ref=e296]
            - cell "790" [ref=e297]
            - cell "Delete" [ref=e298]:
              - link "Delete" [ref=e299] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e300]:
            - cell [ref=e301]:
              - img [ref=e302]
            - cell "Iphone 6 32gb" [ref=e303]
            - cell "790" [ref=e304]
            - cell "Delete" [ref=e305]:
              - link "Delete" [ref=e306] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e307]:
            - cell [ref=e308]:
              - img [ref=e309]
            - cell "Iphone 6 32gb" [ref=e310]
            - cell "790" [ref=e311]
            - cell "Delete" [ref=e312]:
              - link "Delete" [ref=e313] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e314]:
            - cell [ref=e315]:
              - img [ref=e316]
            - cell "Iphone 6 32gb" [ref=e317]
            - cell "790" [ref=e318]
            - cell "Delete" [ref=e319]:
              - link "Delete" [ref=e320] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e321]:
            - cell [ref=e322]:
              - img [ref=e323]
            - cell "Iphone 6 32gb" [ref=e324]
            - cell "790" [ref=e325]
            - cell "Delete" [ref=e326]:
              - link "Delete" [ref=e327] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e328]:
            - cell [ref=e329]:
              - img [ref=e330]
            - cell "Iphone 6 32gb" [ref=e331]
            - cell "790" [ref=e332]
            - cell "Delete" [ref=e333]:
              - link "Delete" [ref=e334] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e335]:
            - cell [ref=e336]:
              - img [ref=e337]
            - cell "Iphone 6 32gb" [ref=e338]
            - cell "790" [ref=e339]
            - cell "Delete" [ref=e340]:
              - link "Delete" [ref=e341] [cursor=pointer]:
                - /url: "#"
          - row "Iphone 6 32gb 790 Delete" [ref=e342]:
            - cell [ref=e343]:
              - img [ref=e344]
            - cell "Iphone 6 32gb" [ref=e345]
            - cell "790" [ref=e346]
            - cell "Delete" [ref=e347]:
              - link "Delete" [ref=e348] [cursor=pointer]:
                - /url: "#"
    - generic [ref=e349]:
      - heading "Total" [level=2] [ref=e350]
      - heading "35300" [level=3] [ref=e353]
      - button "Place Order" [ref=e354]
  - generic [ref=e356]:
    - generic [ref=e359]:
      - heading "About Us" [level=4] [ref=e360]
      - paragraph [ref=e361]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=e364]:
      - heading "Get in Touch" [level=4] [ref=e365]
      - paragraph [ref=e366]: "Address: 2390 El Camino Real"
      - paragraph [ref=e367]: "Phone: +440 123456"
      - paragraph [ref=e368]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=e372]:
      - img [ref=e373]
      - text: PRODUCT STORE
  - contentinfo [ref=e374]:
    - paragraph [ref=e375]: Copyright © Product Store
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