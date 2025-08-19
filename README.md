# Amazon Cypress Assignment

Two tests:
- **Test Case 1**: Search iPhone → add to cart → print price
- **Test Case 2**: Search Galaxy → add to cart → print price


## Highlights
- Robust against Amazon’s dynamic DOM
- Reusable Page Object + Commands pattern
- Works on both local and LambdaTest grid
- Parallel execution without paid cloud services

## Tech
- Cypress v13.x (JS)
- Page Objects + custom commands
- Robust selectors with fallbacks + comments
- Parallel execution (local via 2 processes; LambdaTest via cloud grid)

## Prerequisites
- Node.js v18+ (recommended)
- npm v9+

## Project Structure
- `cypress/e2e/` → Test Cases (`iphone.cy.js`, `galaxy.cy.js`)
- `cypress/pages/` → Page Objects
- `cypress/support/commands.js` → Custom Commands
- `cypress/support/utils` → Helper Functions
- `lambdatest-config.json` → LambdaTest run configuration
- `cypress.config.js` → Cypress configuration

## Setup

### Cloning Repository
```bash
git clone https://github.com/Inderjeet0007/lambdatest-amazon-cypress-assignment.git
cd lambdatest-amazon-cypress-assignment
```

### Install Dependencies
```bash
npm i
```

## Run on amazon.in
```bash
npx cypress run
```

## Open interactive runner
```bash
npm run open
```

## Parallel execution (Additional Requirement)
Local parallel via two Node processes:
```bash
npm run test:parallel-local
```
> This launches `iphone.cy.js` and `galaxy.cy.js` concurrently for true parallelism without needing Cypress Cloud.

## Resilience helpers
- `acceptCookiesIfPresent` and `closeAnyModalIfPresent` handle common banners/popups (cookies, warranty, attach sheet).
- `extractPriceText` normalizes price across different templates.

## Test Artifacts
- Screenshots: `cypress/screenshots/`
- Videos: `cypress/videos/`

## Run on LambdaTest

- Create an account at https://www.lambdatest.com

- Export creds:<br/>

  Once exported (via terminal), we don't need to add `lambdatest_auth` block in `lambdatest-config.json` file.
```
export LT_USERNAME=your_username
export LT_ACCESS_KEY=your_access_key
```

- Install CLI and run:
```
npm run lt:run
```
- Adjust parallels in `lambdatest-config.json` if needed.
- Results will appear in your LambdaTest dashboard.

## My LambdaTest build
Publically shareable link generated via API (valid for 7 days):<br/>
[https://automation.lambdatest.com/share?shareId=7WGO0FQA4RR327LCYZULPL20QHDLYUZBVXA67125EPI4OTUJMNQVM88NC5SZF178&isThemeEnabled=true](https://automation.lambdatest.com/share?shareId=7WGO0FQA4RR327LCYZULPL20QHDLYUZBVXA67125EPI4OTUJMNQVM88NC5SZF178&isThemeEnabled=true)