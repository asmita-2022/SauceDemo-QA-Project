# SauceDemo QA Testing Project

## 1. Project Introduction

This is a final-year QA Testing Project completed as part of the Bachelor of Information Management (BIM) program.

The project focuses on testing the SauceDemo (Swag Labs) web application through manual testing, API testing, performance testing, UI automation, API automation, and hybrid testing.

**Application:** SauceDemo (Swag Labs)  
**Website:** https://www.saucedemo.com/  
**API:** ReqRes  
**Automation Tool:** Playwright

## 2. Project Objectives

- To understand and apply software testing concepts and methodologies.
- To identify defects and verify application functionality through manual and automated testing.
- To perform API and performance testing using appropriate testing tools.
- To develop practical QA documentation and automation skills.

## 3. Testing Scope

The following SauceDemo modules were selected for manual and UI automation testing:

- Login
- Products
- Shopping Cart
- Checkout

## 4. Testing Activities

### Task 1: Test Plan

Prepared a test plan covering project introduction, application overview, objectives, scope, testing strategy, environment, tools, and responsibilities.

### Task 2: Test Scenarios

Prepared positive, negative, validation, boundary, edge, and UI testing scenarios.

### Task 3: Test Cases and RTM

Created detailed test cases and a Requirement Traceability Matrix (RTM) to map requirements to test cases.

### Task 4: Manual Testing and Bug Reporting

Executed manual test cases and documented defects with reproduction steps, expected results, actual results, severity, and priority.

**Manual Testing Summary:**
- Total Test Cases: 51
- Passed: 45
- Failed: 6
- Not Executed: 0
- Pass Rate: 88.24%

### Task 5: API Testing using Postman

Performed API testing using the ReqRes public API.

Activities included:
- GET, POST, PUT, PATCH, and DELETE requests.
- Positive and negative testing.
- Authentication and authorization testing.
- Response status, body, and header validation.
- Postman collection and environment setup.

### Task 6: Performance Testing using JMeter

Performed a controlled performance test on a ReqRes API endpoint using Apache JMeter.

**Test Configuration:**
- Virtual Users: 2
- Ramp-up Period: 5 seconds
- Test Duration: 30 seconds
- Total Samples: 10

**Performance Results:**
- Average Response Time: 484 ms
- Minimum Response Time: 318 ms
- Maximum Response Time: 856 ms
- Error Percentage: 0%

### Task 7: UI Automation using Playwright

Developed a Playwright automation framework using JavaScript.

Activities included:
- Page Object Model (POM).
- Reusable page classes and locators.
- Login, Products, Cart, and Checkout automation.
- Positive and negative test scenarios.
- Cross-browser execution using Chromium, Firefox, and WebKit.

**Results:** 14 unique UI test cases, with 42 successful executions across three browsers.

### Task 8: API Automation using Playwright

Automated API testing using the ReqRes public API.

Activities included:
- GET request validation.
- Invalid and missing API key testing.
- Response content type validation.
- Product response structure validation.
- Pagination validation.
- Product record validation.

**Results:** 8 test cases passed.

### Task 9: Hybrid UI and API Testing

Created a combined Playwright workflow to execute API and UI checks together.

Activities included:
- ReqRes API response validation.
- SauceDemo valid login verification.
- Inventory page and product visibility verification.
- Locked-out user login validation.
- Combined API and UI execution.

**Results:** 2 hybrid test cases passed.

Note: ReqRes and SauceDemo are separate applications. The hybrid tests demonstrate API and UI validation within the same workflow; ReqRes data is not integrated into SauceDemo.

## 5. Testing Tools and Technologies

- Manual Testing
- Jira
- Postman
- Apache JMeter
- Playwright
- JavaScript
- Node.js
- Visual Studio Code
- Git and GitHub
- Microsoft Word and Excel

## 6. Project Folder Structure

```text
SauceDemo-QA-Project/
│
├── automation/
│   ├── pages/
│   ├── tests/
│   │   ├── api/
│   │   └── hybrid/
│   ├── test-data/
│   ├── evidence/
│   ├── report/
│   ├── scenerios/
│   ├── playwright.config.js
│   ├── package.json
│   └── .gitignore
│
├── documentation/
│   ├── test-plan/
│   ├── test-scenarios/
│   ├── test-cases/
│   ├── rtm/
│   ├── bug-reports/
│   └── execution-reports/
│
├── postman/
│   ├── Collection/
│   ├── Environment/
│   ├── evidence/
│   ├── reports/
│   └── scenarios/
│
├── jmeter/
│   ├── performance-test.jmx
│   ├── evidence/
│   └── results/
│
└── README.md
```

## 7. How to Run UI and API Automation

1. Install Node.js.
2. Clone or download this repository.
3. Open the `automation` folder in the terminal.
4. Install project dependencies:

```bash
npm install
```

5. Install Playwright browsers:

```bash
npx playwright install
```

6. Set the ReqRes public API key in the `REQRES_API_KEY` environment variable before running API and hybrid tests.
7. Run all tests:

```bash
npx playwright test
```

8. View the HTML report:

```bash
npx playwright show-report
```

Never commit actual API keys or other credentials to GitHub.

## 8. Conclusion

This project provided practical experience in manual testing, API testing, performance testing, UI automation, API automation, and hybrid testing.

It also helped develop skills in test documentation, defect reporting, test execution, automation framework development, and version control using GitHub.