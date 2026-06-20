# Playwright QA Automation Project

This is a Playwright-based test automation project for QA testing.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in UI mode (interactive):
```bash
npm run test:ui
```

### Run tests in headed mode (show browser):
```bash
npm run test:headed
```

### Debug tests:
```bash
npm run test:debug
```

### Generate tests with Codegen:
```bash
npm run codegen
```

## Project Structure

```
├── tests/              # Test files
│   ├── example.spec.ts # Sample test file
├── playwright.config.ts # Playwright configuration
├── tsconfig.json       # TypeScript configuration
├── package.json        # Project dependencies
└── README.md           # This file
```

## Configuration

- **playwright.config.ts**: Configure test settings, browsers, reporters, and more
- **tsconfig.json**: TypeScript compiler options

## Test Reports

After running tests, view the HTML report:
```bash
npx playwright show-report
```

## Documentation

- [Playwright Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Test Configuration](https://playwright.dev/docs/test-configuration)

## Next Steps

1. Add your test files in the `tests/` directory
2. Update the `playwright.config.ts` for your specific needs
3. Configure base URL if testing a specific application
4. Set up CI/CD integration if needed

