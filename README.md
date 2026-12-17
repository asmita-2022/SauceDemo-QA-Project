# SauceDemo QA Testing Project

## 1. Project Introduction

The **SauceDemo QA Testing Project** is a software quality assurance project focused on testing the SauceDemo (Swag Labs) web application.

The project covers manual testing, API testing, performance testing, and automation testing to evaluate the application's functionality, reliability, and overall quality.

The main purpose of this project is to apply practical software testing concepts and techniques through different testing tools and approaches.

## 2. Project Objectives

- To identify defects and verify the functionality of the application.
- To perform manual, API, performance, and automation testing.
- To prepare test documentation and maintain testing evidence.
- To evaluate application behavior across different testing scenarios and browsers.

## 3. Application Under Test

**Application:** SauceDemo (Swag Labs)  
**Website:** https://www.saucedemo.com/

### Modules Covered

1. Login
2. Products
3. Shopping Cart
4. Checkout

## 4. Testing Types and Tools

| Testing Type | Tools Used |
|---|---|
| Manual Testing | Test Plan, Test Scenarios, Test Cases, RTM |
| API Testing | Postman, ReqRes API |
| Performance Testing | Apache JMeter |
| Automation Testing | Playwright |
| Version Control | Git and GitHub |
| Code Editor | Visual Studio Code |

## 5. Project Activities

### Manual Testing
- Prepared a Test Plan.
- Identified test scenarios for the selected modules.
- Designed and executed 51 test cases.
- Prepared a Requirements Traceability Matrix (RTM).
- Documented identified defects.
- Prepared a Test Execution Report.

### API Testing – Postman
- Performed GET, POST, PUT, PATCH, and DELETE operations.
- Conducted negative testing.
- Tested API authentication and authorization.
- Added response assertions.
- Prepared API test scenarios and execution reports.

**API Practice Application:** ReqRes

### Performance Testing – JMeter
- Created a JMeter Test Plan.
- Configured HTTP requests and request headers.
- Used 2 virtual users with a 5-second ramp-up and 30-second duration.
- Added response code and response body assertions.
- Analyzed response time, throughput, and error percentage.
- Exported performance results and prepared a report.

### Automation Testing – Playwright
- Developed a Page Object Model (POM) structure.
- Automated Login, Products, Shopping Cart, and Checkout scenarios.
- Used reusable test data and page classes.
- Configured Chromium, Firefox, and WebKit.
- Implemented assertions, retries, screenshots, traces, and HTML reporting.

## 6. Test Execution Summary

### Manual Testing

| Description | Result |
|---|---:|
| Total Test Cases | 51 |
| Passed | 45 |
| Failed | 6 |
| Not Executed | 0 |
| Pass Percentage | 88.24% |

### Automation Testing

| Description | Result |
|---|---:|
| Unique Automated Test Cases | 14 |
| Browsers | 3 |
| Total Executions | 42 |
| Passed | 42 |
| Failed | 0 |

The final automation execution completed successfully across Chromium, Firefox, and WebKit.

### Performance Testing

| Metric | Result |
|---|---:|
| Virtual Users | 2 |
| Total Samples | 10 |
| Average Response Time | 484 ms |
| Minimum Response Time | 318 ms |
| Maximum Response Time | 856 ms |
| Error Percentage | 0% |
| Throughput | 0.3996 requests/sec |

*Note: Performance testing was conducted as a small, controlled test.*

## 7. Project Folder Structure

```text
SauceDemo-QA-Project/
│
├── documentation/
│   ├── bug-reports/
│   ├── execution-reports/
│   ├── rtm/
│   ├── test-cases/
│   ├── test-plan/
│   └── test-scenarios/
│
├── postman/
│   ├── Collection/
│   ├── Environment/
│   ├── evidence/
│   ├── reports/
│   ├── scenarios/
│   └── api-collection.json
│
├── jmeter/
│   ├── evidence/
│   ├── results/
│   └── performance-test.jmx
│
├── automation/
│   ├── evidence/
│   ├── pages/
│   ├── report/
│   ├── test-data/
│   ├── tests/
│   ├── playwright.config.js
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

## 8. How to Run Automation Tests

1. Clone the repository:

```bash
git clone https://github.com/asmita-2022/SauceDemo-QA-Project.git
```

2. Navigate to the automation directory:

```bash
cd SauceDemo-QA-Project/automation
```

3. Install dependencies:

```bash
npm install
```

4. Install Playwright browsers if needed:

```bash
npx playwright install
```

5. Run all automation tests:

```bash
npx playwright test
```

6. View the HTML report:

```bash
npx playwright show-report
```

## 9. Conclusion

This project provided practical experience in software quality assurance through manual testing, API testing, performance testing, and automation testing.

It helped develop skills in test planning, test case design, defect reporting, API validation, performance analysis, automation framework development, and cross-browser testing.

The project also demonstrates the use of different testing tools and the importance of maintaining proper testing documentation and evidence.

---

**Project Repository:** [SauceDemo QA Testing Project](https://github.com/asmita-2022/SauceDemo-QA-Project)

**Project Type:** Academic QA Testing Project
