# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> Check added product is present in cart
- Location: tests\login.spec.ts:27:5

# Error details

```
Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - 'heading "Error: Server Error" [level=1] [ref=e2]'
  - heading "The service you requested is not available yet. Please try again in 30 seconds." [level=2] [ref=e3]:
    - text: The service you requested is not available yet.
    - paragraph [ref=e4]: Please try again in 30 seconds.
  - heading [level=2]
```