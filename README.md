# Playwright API Automation Framework

A professional API Automation Testing Framework built with **Playwright and TypeScript**, designed for REST API testing with reusable architecture, structured test organization, response validation, authentication testing, and continuous integration using GitHub Actions.

The framework uses [DummyJSON](https://dummyjson.com/) as the API testing environment.

## Key Features

- Reusable API Client for HTTP request handling.
- Custom Playwright fixtures for API test setup.
- Centralized API endpoint management.
- Environment-based configuration using dotenv.
- Organized test suites following modular architecture.
- Positive and negative API testing scenarios.
- Response status, headers, structure, and data type validation.
- Authentication testing using Bearer token.
- Playwright HTML test reporting.
- Automated CI pipeline using GitHub Actions.

## Tech Stack

| Technology | Purpose |
|---|---|
| Playwright | API automation and test execution |
| TypeScript | Programming language |
| Node.js | Runtime environment |
| dotenv | Environment configuration |
| Git & GitHub | Version control |
| GitHub Actions | Continuous Integration |

## Project Structure

```text
API Automation Testing Framework/
│
├── .github/
│   └── workflows/
│       └── api-tests.yml
│
├── api/
│   ├── clients/
│   │   └── apiClient.ts
│   └── endpoints/
│       └── endpoints.ts
│
├── config/
│   └── environment.ts
│
├── tests/
│   └── api/
│       ├── products/
│       │   └── products.spec.ts
│       ├── users/
│       │   └── users.spec.ts
│       ├── carts/
│       │   └── carts.spec.ts
│       └── auth/
│           └── auth.spec.ts
│
├── utils/
│   └── apiFixtures.ts
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

## API Test Coverage

The framework currently covers the following API modules:

### 1. Products API
- Retrieve all products.
- Search products using a keyword.
- Retrieve a product by ID.
- Validate empty search results.
- Validate product response structure and data types.
- Verify product price is positive.

### 2. Users API
- Retrieve all users.
- Retrieve user details by ID.
- Search users using a keyword.
- Validate empty search results.
- Validate user response structure and data types.

### 3. Carts API
- Retrieve all carts.
- Retrieve cart details by ID.
- Validate cart response structure and data types.
- Create a new cart.
- Update an existing cart.

### 4. Authentication API
- Login using valid credentials.
- Validate login failure with invalid credentials.
- Validate login response structure and data types.
- Validate login failure when required credentials are missing.
- Retrieve authenticated user details using a Bearer token.

## Installation & Setup

### Prerequisites

- Node.js
- npm
- Git

### Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd API Automation Testing Framework
```

### Install Dependencies

```bash
npm ci
```

### Install Playwright Browsers

```bash
npx playwright install
```

## Environment Configuration

Create a `.env` file in the project root directory.

```env
API_BASE_URL=https://dummyjson.com
```

The framework uses environment variables through `dotenv`.

The `.env` file is excluded from version control. Use `.env.example` as a reference.

## Running Tests

### Run All API Tests

```bash
npx playwright test
```

### Run Specific Module

```bash
npx playwright test tests/api/products
npx playwright test tests/api/users
npx playwright test tests/api/carts
npx playwright test tests/api/auth
```

### Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### Generate TypeScript Compilation Check

```bash
npx tsc --noEmit
```

## Test Reporting

The framework uses Playwright's built-in HTML reporter.

After test execution, generate the report using:

```bash
npx playwright show-report
```

The HTML report provides test execution details, including passed and failed tests.

## Continuous Integration

GitHub Actions is configured to automatically execute API tests on:

- Push events to the `main` branch.
- Pull requests targeting the `main` branch.
- Manual workflow execution.

The CI pipeline performs:

1. Repository checkout.
2. Node.js setup.
3. Dependency installation.
4. Playwright browser installation.
5. API test execution.
6. Uploading Playwright HTML reports and test results as workflow artifacts.

Workflow configuration:

`.github/workflows/api-tests.yml`

## Learning & Implementation Highlights

This project demonstrates practical experience with:

- REST API automation.
- HTTP methods: GET, POST, PUT, PATCH, DELETE.
- Reusable API client architecture.
- Playwright fixtures.
- TypeScript-based test development.
- Authentication and token handling.
- Positive and negative test scenarios.
- API response validation.
- CI automation using GitHub Actions.

## Future Enhancements

- Schema validation.
- Advanced data-driven testing.
- Enhanced test data management.
- Additional API modules and edge-case coverage.

---

**Author:** Touseef

**Project:** Playwright API Automation Framework
