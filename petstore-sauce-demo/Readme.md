# Playwright API & UI Test Framework

# Overview

This project is a **test automation framework built with Playwright and TypeScript**.
It demonstrates both **API testing** and **UI testing** using modern automation practices such as:

* Page Object Model (POM)
* Fixtures for dependency injection
* Schema validation for API responses
* Allure reporting
* Separate test projects for API and UI

The framework tests two systems:

* PetStore API for API lifecycle testing
* SauceDemo for UI user flows

---

# Project Structure

project-root
│
├── fixtures
│   ├── apiFixture.ts
│   └── uiFixture.ts
│
├── pages
│   ├── loginPage.ts
│   ├── inventoryPage.ts
│   └── cartPage.ts
│
├── tests
│   ├── api
│   │   └── petTest.spec.ts
│   └── ui
│       ├── loginAndCheckout.spec.ts
│       ├── cartBadge.spec.ts
│       └── invalidLogin.spec.ts
│
├── schemas
│   └── petSchema.json
│
├── utils
│   └── schemaValidator.ts
│
├── playwright.config.ts
├── package.json
└── README.md


---

# Features

# API Testing

The API tests validate the **full lifecycle of a Pet resource**:

1. Create Pet
2. Get Pet
3. Update Pet
4. Delete Pet

Additional validations include:

* Response status checks
* JSON schema validation
* Dynamic test data generation

Example lifecycle test:

CREATE → GET → UPDATE → DELETE


---

# UI Testing

The UI tests automate user journeys including:

* Successful login
* Invalid login validation
* Adding products to cart
* Checkout flow
* Cart badge updates

The framework uses the Page Object Model to keep tests clean and maintainable.

Example flow tested:
Login → Add Product → Open Cart → Checkout

---

# Technologies Used

* Playwright
* TypeScript
* Node.js
* Allure Reporting
* AJV (JSON Schema Validation)

---

# Installation

Clone the repository:


git clone <repo-url>
cd project


Install dependencies:

npm install


Install Playwright browsers:

npx playwright install


---

# Running Tests

Run all tests:

npx playwright test


Run API tests only:
npx playwright test --project="API Tests"

Run UI tests only:

npx playwright test --project="UI Tests"

Run a specific test file:

npx playwright test tests/api/petTest.spec.ts


Run tests in UI mode:

npx playwright test --ui


---

# Test Reports

# HTML Report

After running tests:

npx playwright show-report


---

# Allure Report

Generate report:


npx allure generate ./allure-results --clean


Open report:


npx allure open


---

# Best Practices Implemented

* Page Object Model for UI
* Fixtures for reusable setup
* Clean separation of API and UI tests
* JSON schema validation
* Randomized test data
* Independent test execution

---

# Example Test Scenarios

# API

* Pet lifecycle with schema validation

# UI

* Login and checkout flow
* Invalid login validation
* Cart badge update verification

---

# Future Improvements

Possible enhancements:

* CI/CD pipeline integration
* Test data management
* Environment configuration
* Visual regression testing
* Parallel execution optimization

---

# Author

Automation framework created as part of a Playwright testing exercise demonstrating both API and UI automation skills.
